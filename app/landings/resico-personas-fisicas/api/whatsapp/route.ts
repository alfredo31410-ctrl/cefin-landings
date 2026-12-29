import { recordRotatingWhatsAppClick } from "@/lib/whatsapp-group-rotation";

const groups = [
  { name: "Grupo 3", url: "https://chat.whatsapp.com/JScX12cAUNWJQL9UiwjogD" },
  { name: "Grupo 1", url: "https://chat.whatsapp.com/Ig1O0288uag07ZKOEB6mlg" },
  { name: "Grupo 4", url: "https://chat.whatsapp.com/BHBhQXOSPYvAPHKIBGyPEP" },
  { name: "Grupo 2", url: "https://chat.whatsapp.com/Bjg75ObkwLp73hZlu4m77B" },
] as const;

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || ![new URL(request.url).origin, "https://cefin.mx", "https://www.cefin.mx"].includes(origin)) {
    return new Response("Origen no permitido", { status: 403 });
  }

  let destination: string = groups[0].url;
  try {
    const { group } = await recordRotatingWhatsAppClick({
      campaignKey: "resico-personas-fisicas",
      groups,
      clicksPerGroup: 500,
    });
    destination = group.url;
  } catch {
    console.error("RESICO: rotación no disponible, se usará el grupo 3.");
  }

  // WhatsApp debe recibir una navegación GET, nunca el POST del formulario.
  return new Response(null, {
    status: 303,
    headers: { Location: destination, "Cache-Control": "no-store" },
  });
}
