import { NextResponse } from "next/server";
import { recordRotatingWhatsAppClick } from "@/lib/whatsapp-group-rotation";
import {
  RETO_WHATSAPP_CLICKS_PER_GROUP,
  RETO_WHATSAPP_GROUPS,
  RETO_WHATSAPP_ROTATION_KEY,
} from "../whatsapp-groups";

export const dynamic = "force-dynamic";

// Link del grupo que entrega el agente de WhatsApp de Fluxi. Usa el mismo
// rotador (y el mismo contador) que el botón de la gracias, y responde con un
// 302 al grupo asignado. Si Redis falla, manda al primer grupo, igual que el
// botón de la gracias.
export async function GET() {
  let url: string = RETO_WHATSAPP_GROUPS[0].url;

  try {
    const result = await recordRotatingWhatsAppClick({
      campaignKey: RETO_WHATSAPP_ROTATION_KEY,
      groups: RETO_WHATSAPP_GROUPS,
      clicksPerGroup: RETO_WHATSAPP_CLICKS_PER_GROUP,
    });
    url = result.group.url;
  } catch (error) {
    console.error("Unable to assign a WhatsApp group for the fiscal challenge link.", error);
  }

  return NextResponse.redirect(url, {
    status: 302,
    headers: { "Cache-Control": "no-store" },
  });
}
