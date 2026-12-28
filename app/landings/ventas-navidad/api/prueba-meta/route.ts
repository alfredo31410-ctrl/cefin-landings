import { createHash } from "node:crypto";
import { META_PIXEL_ID } from "@/lib/meta-pixel";

const hash = (v: string) => createHash("sha256").update(v).digest("hex");
export async function POST(req: Request) {
  if (hash(req.headers.get("x-probe") ?? "") !== "8f3d7f70117315cd6d7f60c6e5324e1c75cad0cb6f26b5a34c42a556634aa458")
    return new Response(null, {status: 403});
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  const code = process.env.META_NAVIDAD_TEST_CODE?.trim();
  if (process.env.META_NAVIDAD_MODE !== "test" || !token || code !== "TEST52435" || META_PIXEL_ID.toString() !== "733425513099672")
    return Response.json({test: process.env.META_NAVIDAD_MODE === "test", token: !!token, codeMatches: code === "TEST52435"}, {status: 409});
  const id = "nav26-probe-8f3d7f70117315";
  const response = await fetch("https://graph.facebook.com/v25.0/" + META_PIXEL_ID + "/events", {
    method:"POST", headers:{Authorization:"Bearer " + token,"Content-Type":"application/json"},
    body:JSON.stringify({test_event_code:code,data:[{
      event_name:"CompraNavidad2026",event_time:Math.floor(Date.now()/1000),event_id:id,
      action_source:"website",event_source_url:"https://cefin.mx/landings/ventas-navidad",
      user_data:{external_id:[hash(id)]},
      custom_data:{currency:"MXN",value:487,campaign:"navidad26r2",content_ids:["jornada"],
        content_type:"product",offer_code:"1f4r4i1r",test_ad_id:"123456789",simulation:"yes"}
    }]})
  });
  const payload = await response.json();
  return Response.json({id,received:payload.events_received,error:payload.error?.code,
    subcode:payload.error?.error_subcode,trace:payload.fbtrace_id},{status:response.status});
}
