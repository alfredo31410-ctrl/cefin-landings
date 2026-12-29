import { getRedis } from "@/lib/campaign-redis";
import { programs } from "@/app/landings/ventas-navidad/programs";
import { parseCode } from "@/app/landings/ventas-navidad/tracking";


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
  const sources = [purchase.tracking?.source_sck, purchase.origin?.sck,
    purchase.tracking?.sck, purchase.sck, body.data.tracking?.source_sck];
  const origin = sources.map(parseCode).find(Boolean);
  const offer = purchase.offer?.code;
  const program = origin ? programs.find(p => p.id === origin.program) :
    programs.find(p => offer && new URL(p.url).searchParams.get("off") === offer);
  const expected = program && (new URL(program.url).searchParams.get("off") ||
    (program.id === "total" ? process.env.HOTMART_NAVIDAD_TOTAL_OFFER : undefined));
  const paid = purchase.full_price;
  const installments = Number(purchase.payment?.installments_number ?? 1);
  const validAmount = program && paid?.currency_value === "MXN" &&
    (paid.value === program.price || (installments === program.months &&
      paid.value === Math.round(program.installment * 100) * installments / 100));
  const reason = purchase.status !== "APPROVED" ? "status" :
    purchase.order_bump?.is_order_bump ? "order_bump" :
    Number(purchase.recurrence_number ?? 1) !== 1 ? "renewal" :
    !origin ? "source" :
    !expected || offer !== expected ? "offer" :
    !validAmount ? "amount" :
    origin.ad === "direct" ? "no_ad" : null;
  // Hotmart owns Purchase. Store one record per transaction, including unattributed sales.
  const producer = body.data.commissions?.find?.((c: { source: string }) => c.source === "PRODUCER");
  await getRedis().hsetnx(key, tx, JSON.stringify({
    status: reason ? "review" : "matched", reason, offer, installments,
    product: body.data.product?.id, program: program?.id, ad: origin?.ad,
    sourceState: origin ? "recognized" : sources.some(Boolean) ? "unknown" : "missing",
    amount: paid?.value, currency: paid?.currency_value, date: purchase.approved_date,
    commission: producer?.value, commissionCurrency: producer?.currency_value,
    convertedCommission: producer?.currency_conversion?.converted_value,
    convertedCurrency: producer?.currency_conversion?.converted_to_currency,
  }));
  return ok();
}
