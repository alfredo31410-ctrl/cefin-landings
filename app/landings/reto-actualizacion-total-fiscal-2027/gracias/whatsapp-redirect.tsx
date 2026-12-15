"use client";

import { useCallback, useRef, useState } from "react";
import { trackMetaCustomEventImmediate } from "@/lib/meta-pixel";
import { RETO_WHATSAPP_GROUPS } from "../whatsapp-groups";
import styles from "../reto.module.css";

const FALLBACK_WHATSAPP_URL = RETO_WHATSAPP_GROUPS[0].url;
const WHATSAPP_CLICK_SENT_KEY = "cefin:reto-actualizacion-total-fiscal-2027:whatsapp-click-sent";

export function WhatsAppRedirect() {
  const [isRedirecting, setIsRedirecting] = useState(false);
  const redirectingRef = useRef(false);

  const redirectToAssignedGroup = useCallback(async () => {
    if (redirectingRef.current) return;
    redirectingRef.current = true;
    setIsRedirecting(true);

    try {
      const response = await fetch(
        "/landings/reto-actualizacion-total-fiscal-2027/api/whatsapp",
        { method: "POST", cache: "no-store" },
      );
      const payload = (await response.json()) as { url?: string; groupNumber?: number };
      if (response.ok && payload.url) {
        try {
          if (window.sessionStorage.getItem(WHATSAPP_CLICK_SENT_KEY) !== "true") {
            window.sessionStorage.setItem(WHATSAPP_CLICK_SENT_KEY, "true");
            trackMetaCustomEventImmediate("JoinWhatsAppGroup", {
              content_name: "Reto de ActualizaciÃ³n Fiscal Total 2027",
              content_category: "Reto gratuito en vivo",
              group_number: payload.groupNumber,
            });
          }
        } catch {
          trackMetaCustomEventImmediate("JoinWhatsAppGroup", {
            content_name: "Reto de ActualizaciÃ³n Fiscal Total 2027",
            content_category: "Reto gratuito en vivo",
            group_number: payload.groupNumber,
          });
        }
      }
      window.location.assign(response.ok && payload.url ? payload.url : FALLBACK_WHATSAPP_URL);
    } catch {
      window.location.assign(FALLBACK_WHATSAPP_URL);
    }
  }, []);

  return (
    <>
      <button
        type="button"
        className={styles.whatsappAction}
        onClick={redirectToAssignedGroup}
        disabled={isRedirecting}
      >
        {isRedirecting ? "ABRIENDO WHATSAPP…" : "ENTRAR A LOS GRUPOS DE WHATSAPP"}
      </button>
      <p className={styles.whatsappNote}>Al hacer clic, se abrirá WhatsApp con tu grupo asignado.</p>
    </>
  );
}
