import { programs } from "../../programs";
import { checkoutCode } from "../../tracking";

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const program = programs.find(p => p.id === params.get("program"));
  if (!program) return new Response(null, { status: 404 });
  const checkout = new URL(program.url);
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
    "ad_id", "adset_id", "campaign_id", "fbclid", "placement"]) {
    const value = params.get(key);
    if (value) checkout.searchParams.set(key, value);
  }
  const ad = params.get("ad_id") ?? "";
  const source = params.get("utm_campaign") === "navidad26r2" && /^\d{5,24}$/.test(ad)
    ? ad : "direct";
  checkout.searchParams.set("sck", checkoutCode(program.id, source));
  return new Response(null, {
    status: 302,
    headers: { Location: checkout.href, "Cache-Control": "private, no-store" },
  });
}
