import type { WhatsAppGroup } from "@/lib/whatsapp-group-rotation";

export const RETO_WHATSAPP_CLICKS_PER_GROUP = 800;
export const RETO_WHATSAPP_ROTATION_KEY =
  "reto-actualizacion-total-fiscal-2027:v2";

// Add the remaining official groups here as they are created. The rotator will
// automatically advance to the next item after 800 redirects per group.
export const RETO_WHATSAPP_GROUPS = [
  {
    name: "Reto de Actualización Fiscal Total 2027 - Grupo 1",
    url: "https://chat.whatsapp.com/K9EzIP3OJJ1KQfSW5tHBrF",
  },
  {
    name: "Reto de Actualización Fiscal Total 2027 - Grupo 2",
    url: "https://chat.whatsapp.com/DqZcWpyAKxf6MnxPPF6WAP",
  },
  {
    name: "Reto de Actualización Fiscal Total 2027 - Grupo 3",
    url: "https://chat.whatsapp.com/BVYsNOkKt5fK0lnLffOPbR",
  },
  {
    name: "Reto de Actualización Fiscal Total 2027 - Grupo 4",
    url: "https://chat.whatsapp.com/EBTqzzLywpZDf1z8oEVP07",
  },
  {
    name: "Reto de Actualización Fiscal Total 2027 - Grupo 5",
    url: "https://chat.whatsapp.com/EBTqzzLywpZDf1z8oEVP07",
  },
] as const satisfies readonly WhatsAppGroup[];
