import { NextRequest, NextResponse } from "next/server";
import { recordWhatsAppClick } from "@/lib/academia-whatsapp-rotation";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const allowedOrigins = new Set([
    new URL(request.url).origin,
    "https://cefin.mx",
    "https://www.cefin.mx",
  ]);

  if (!origin || !allowedOrigins.has(origin)) {
    return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  }

  try {
    const result = await recordWhatsAppClick();

    return NextResponse.json(
      {
        groupName: result.group.name,
        groupNumber: result.groupIndex + 1,
        url: result.group.url,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Unable to record the WhatsApp group click.", error);
    return NextResponse.json(
      { error: "No se pudo preparar el acceso al grupo." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
