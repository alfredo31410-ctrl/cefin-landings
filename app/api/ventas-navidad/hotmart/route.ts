import { getRedis } from "@/lib/campaign-redis";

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
  const sck = purchase.tracking?.source_sck ?? purchase.origin?.sck ?? "";
  const match = /^nav26r2x([a-z]+)x(direct|\d{5,24})$/.exec(sck);
  const expected = match && offers.get(match[1]);
  const offer = purchase.offer?.code;
  if (!expected && !Array.from(offers.values()).some(([code]) => code && code === offer))
    return ok();
  const paid = purchase.full_price;
  const reason = !expected ? "source" :
    !expected[0] || offer !== expected[0] ? "offer" :
    purchase.order_bump?.is_order_bump ? "order_bump" :
    Number(purchase.recurrence_number ?? 1) !== 1 ? "renewal" :
    paid?.currency_value !== "MXN" || paid.value !== expected[1] ? "amount" :
    match?.[2] === "direct" ? "no_ad" : null;
  await getRedis().hsetnx(key, tx, JSON.stringify({
    status: reason ? "review" : "matched", reason, offer,
    product: body.data.product?.id, program: match?.[1], ad: match?.[2],
    amount: paid?.value, currency: paid?.currency_value, date: purchase.approved_date,
  }));
  return ok();
}
