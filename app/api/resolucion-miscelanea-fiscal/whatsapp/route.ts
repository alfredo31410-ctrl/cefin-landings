import { NextRequest, NextResponse } from "next/server";
import { recordRotatingWhatsAppClick } from "@/lib/whatsapp-group-rotation";
import {
  RMF_2027_WHATSAPP_CLICKS_PER_GROUP,
  RMF_2027_WHATSAPP_GROUPS,
  RMF_2027_WHATSAPP_ROTATION_KEY,
} from "@/app/landings/resolucion-miscelanea-fiscal/whatsapp-groups";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const allowedOrigins = new Set([request.nextUrl.origin, "https://cefin.mx", "https://www.cefin.mx"]);
  if (!origin || !allowedOrigins.has(origin)) return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  if (!RMF_2027_WHATSAPP_GROUPS.length) return NextResponse.json({ error: "Los grupos oficiales aún no están configurados." }, { status: 503 });

  try {
    const result = await recordRotatingWhatsAppClick({
      campaignKey: RMF_2027_WHATSAPP_ROTATION_KEY,
      groups: RMF_2027_WHATSAPP_GROUPS,
      clicksPerGroup: RMF_2027_WHATSAPP_CLICKS_PER_GROUP,
    });
    return NextResponse.json({ url: result.group.url, groupNumber: RMF_2027_WHATSAPP_GROUPS[result.groupIndex].groupNumber }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Unable to assign RMF 2027 WhatsApp group.", error);
    return NextResponse.json({ error: "No se pudo preparar el acceso al grupo." }, { status: 503 });
  }
}
