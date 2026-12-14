// Interruptor del agente de WhatsApp de Fluxi para el reto.
//
// Apagado (false): la gracias funciona exactamente como hoy, con el botón que
// asigna un grupo con el rotador.
// Encendido (true): la gracias muestra un solo botón, «Recibir mi guía por
// WhatsApp», que abre el chat del agente con el mensaje ya escrito. El agente
// le entrega a cada persona el link del grupo (RETO_GRUPO_URL), que asigna el
// grupo con el mismo rotador.
//
// Se enciende solo cuando la línea del agente esté conectada y CEFIN dé su OK.
export const AGENTE_FLUXI_ACTIVO = false;

export const AGENTE_FLUXI_WHATSAPP_NUMBER = "19569488792";
export const AGENTE_FLUXI_MENSAJE =
  "Hola, me registré al Reto de Actualización Fiscal Total 2027";
export const AGENTE_FLUXI_WHATSAPP_URL = `https://wa.me/${AGENTE_FLUXI_WHATSAPP_NUMBER}?text=${encodeURIComponent(AGENTE_FLUXI_MENSAJE)}`;

// Link que el agente le da a cada persona. Responde con un 302 al grupo que
// toque según el rotador, así la rotación de 800 por grupo sigue igual.
export const RETO_GRUPO_URL =
  "https://cefin.mx/landings/reto-actualizacion-total-fiscal-2027/grupo";
