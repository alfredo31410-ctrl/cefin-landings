import type { WhatsAppGroup } from "@/lib/whatsapp-group-rotation";

export const RMF_2027_WHATSAPP_CLICKS_PER_GROUP = 500;
export const RMF_2027_WHATSAPP_ROTATION_KEY = "resolucion-miscelanea-fiscal-2027:grupo-2:v1";

// Solo el Grupo 2 recibe nuevos registros.
export const RMF_2027_WHATSAPP_GROUPS = [
  { groupNumber: 2, name: "RMF 2027 - Grupo 2", url: "https://chat.whatsapp.com/LhAoXMAIVwE7mlxgv2PSxO" },
] as const satisfies readonly (WhatsAppGroup & { groupNumber: number })[];
