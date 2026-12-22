import { NextResponse } from "next/server";
import { recordRotatingWhatsAppClick } from "@/lib/whatsapp-group-rotation";
import {
  RMF_2027_WHATSAPP_CLICKS_PER_GROUP,
  RMF_2027_WHATSAPP_GROUPS,
  RMF_2027_WHATSAPP_ROTATION_KEY,
} from "../whatsapp-groups";

export const dynamic = "force-dynamic";

// Link del grupo que entrega el agente de WhatsApp de Fluxi. Usa el mismo
// rotador (y el mismo contador) que el botón de la gracias, y responde con un
// 302 al grupo asignado. Si Redis falla, manda al primer grupo, igual que el
// botón de la gracias.
export async function GET() {
  let url: string = RMF_2027_WHATSAPP_GROUPS[0].url;

  try {
    const result = await recordRotatingWhatsAppClick({
      campaignKey: RMF_2027_WHATSAPP_ROTATION_KEY,
      groups: RMF_2027_WHATSAPP_GROUPS,
      clicksPerGroup: RMF_2027_WHATSAPP_CLICKS_PER_GROUP,
    });
    url = result.group.url;
  } catch (error) {
    console.error("Unable to assign a WhatsApp group for the RMF 2027 link.", error);
  }

  return NextResponse.redirect(url, {
    status: 302,
    headers: { "Cache-Control": "no-store" },
  });
}
