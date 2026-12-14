"use client";

import { useCallback, useRef, useState } from "react";
import { RETO_WHATSAPP_GROUPS } from "../whatsapp-groups";
import styles from "../reto.module.css";

const FALLBACK_WHATSAPP_URL = RETO_WHATSAPP_GROUPS[0].url;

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
      const payload = (await response.json()) as { url?: string };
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
