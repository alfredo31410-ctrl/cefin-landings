"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RETO_WHATSAPP_GROUPS } from "../whatsapp-groups";

const FALLBACK_WHATSAPP_URL = RETO_WHATSAPP_GROUPS[0].url;

export function WhatsAppRedirect() {
  const [seconds, setSeconds] = useState(4);
  const redirectingRef = useRef(false);

  const redirectToAssignedGroup = useCallback(async () => {
    if (redirectingRef.current) return;
    redirectingRef.current = true;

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

  useEffect(() => {
    const redirectTimer = window.setTimeout(redirectToAssignedGroup, 4000);

    const countdownTimer = window.setInterval(() => {
      setSeconds((current) => Math.max(current - 1, 0));
    }, 1000);

    return () => {
      window.clearTimeout(redirectTimer);
      window.clearInterval(countdownTimer);
    };
  }, [redirectToAssignedGroup]);

  return (
    <>
      <button type="button" className="mt-1 text-sm font-black text-[#ffc34d] underline underline-offset-4" onClick={redirectToAssignedGroup}>
        ENTRAR A LOS GRUPOS DE WHATSAPP AHORA
      </button>
      <p className="mt-4 text-sm font-bold text-white/65">Serás redirigido a WhatsApp en {seconds} segundos.</p>
    </>
  );
}
