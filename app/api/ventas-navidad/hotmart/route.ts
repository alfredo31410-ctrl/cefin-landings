import { getRedis } from "@/lib/campaign-redis";
import { createHash } from "node:crypto";
import { META_PIXEL_ID } from "@/lib/meta-pixel";

const offers = new Map<string, [string | undefined, number]>([
  ["conta", ["d45hns03", 1987]],
  ["jornada", ["1f4r4i1r", 487]],
  ["ia", ["pdqpwjdf", 2987]],
  ["potencial", ["adfh8pve", 3987]],
  ["mastermind", ["k4mxrtzc", 14987]],
  ["fiscal", ["hcn8hfgy", 12487]],
  ["total", [process.env.HOTMART_NAVIDAD_TOTAL_OFFER, 29870]],
]);

export async function POST(request: Request) {
  const secret = process.env.HOTMART_NAVIDAD_HOTTOK;
  if (!secret || request.headers.get("x-hotmart-hottok") !== secret)
    return new Response(null, { status: 401 });
  const body = await request.json().catch(() => null);
  const purchase = body?.data?.purchase;
  const tx = purchase?.transaction;
  if (typeof tx !== "string" || !/^[A-Za-z0-9-]{1,80}$/.test(tx))
    return new Response(null, { status: 400 });

  const key = "nav26r2:payments";
  const ok = () => new Response(null, { status: 204 });
  if (["PURCHASE_REFUNDED", "PURCHASE_CHARGEBACK", "PURCHASE_CANCELED"].includes(body.event)) {
    // A reversal must win even when an approval is retried later.
    await getRedis().hset(key, { [tx]: { status: body.event } });
    return ok();
  }
  if (body.event !== "PURCHASE_APPROVED") return ok();
  const sck = purchase.tracking?.source_sck ?? purchase.origin?.sck ?? purchase.tracking?.sck ?? "";
  const match = /^nav26r2x([a-z]+)x(direct|\d{5,24})$/.exec(sck);
  const expected = match && offers.get(match[1]);
  const offer = purchase.offer?.code;
  if (!expected && !Array.from(offers.values()).some(([code]) => code && code === offer))
    return ok();
  const paid = purchase.full_price;
  const reason = purchase.status !== "APPROVED" ? "status" :
    !expected ? "source" :
    !expected[0] || offer !== expected[0] ? "offer" :
    purchase.order_bump?.is_order_bump ? "order_bump" :
    Number(purchase.recurrence_number ?? 1) !== 1 ? "renewal" :
    paid?.currency_value !== "MXN" || paid.value !== expected[1] ? "amount" :
    match?.[2] === "direct" ? "no_ad" : null;
  const redis = getRedis();
  const record = {
    status: reason ? "review" : "matched", reason, offer,
    product: body.data.product?.id, program: match?.[1], ad: match?.[2],
    amount: paid?.value, currency: paid?.currency_value, date: purchase.approved_date,
  };
  await redis.hsetnx(key, tx, JSON.stringify(record));
  if (reason || !match) return ok();

  const mode = process.env.META_NAVIDAD_MODE;
  if (mode !== "test" && mode !== "live") return ok();
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  const testCode = process.env.META_NAVIDAD_TEST_CODE;
  if (!token || (mode === "test" && !testCode)) return new Response(null, { status: 503 });
  const email = body.data.buyer?.email;
  const time = Math.floor(Number(purchase.approved_date) / 1000);
  if (typeof email !== "string" || !email.includes("@") || !Number.isSafeInteger(time) || time <= 0)
    return new Response(null, { status: 422 });

  // Preserve reversals and retry only the original approved transaction.
  const saved = await redis.hget<typeof record>(key, tx);
  if (saved?.status !== "matched" || saved.offer !== offer || saved.ad !== record.ad ||
      saved.amount !== record.amount || saved.date !== record.date) return ok();
  const sent = "nav26r2:meta:" + mode;
  if (await redis.hexists(sent, tx)) return ok();
  const eventId = createHash("sha256").update("nav26r2:" + mode + ":" + tx).digest("hex");
  try {
    const response = await fetch(`https://graph.facebook.com/v25.0/${META_PIXEL_ID}/events`, {
      method: "POST",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        ...(mode === "test" ? { test_event_code: testCode } : {}),
        data: [{
          event_name: "CompraNavidad2026", event_time: time, event_id: eventId,
          action_source: "website", event_source_url: "https://cefin.mx/landings/ventas-navidad",
          user_data: { em: [createHash("sha256").update(email.trim().toLowerCase()).digest("hex")] },
          custom_data: { currency: "MXN", value: paid.value, campaign: "navidad26r2",
            content_ids: [match[1]], content_type: "product", offer_code: offer },
        }],
      }),
    });
    if (!response.ok || (await response.json()).events_received !== 1)
      return new Response(null, { status: 502 });
    await redis.hset(sent, { [tx]: eventId });
  } catch {
    return new Response(null, { status: 503 });
  }
  return ok();
}
