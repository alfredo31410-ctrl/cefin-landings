import type { WhatsAppGroup } from "@/lib/whatsapp-group-rotation";

export const RMF_2027_WHATSAPP_CLICKS_PER_GROUP = 1300;
export const RMF_2027_WHATSAPP_ROTATION_KEY = "resolucion-miscelanea-fiscal-2027:v1";

// El orden define la secuencia de asignación. Cada grupo recibe 1,300
// redirecciones antes de avanzar al siguiente.
export const RMF_2027_WHATSAPP_GROUPS = [
  { name: "RMF 2027 - Grupo 1", url: "https://chat.whatsapp.com/GUkEtJK0oigLL5hB40mJ5q" },
  { name: "RMF 2027 - Grupo 2", url: "https://chat.whatsapp.com/DoLBOCyGHUvFxZYYZzGDrk" },
  { name: "RMF 2027 - Grupo 3", url: "https://chat.whatsapp.com/E0BWqrwWd7H6tOTsugMF7e" },
  { name: "RMF 2027 - Grupo 4", url: "https://chat.whatsapp.com/LyfLMBOGAh8IkKomaebJ41" },
] as const satisfies readonly WhatsAppGroup[];
