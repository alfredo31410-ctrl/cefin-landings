"use client";

import { useRef, useState } from "react";

export function WhatsAppRedirect({ enabled }: { enabled: boolean }) {
  const [isOpening, setIsOpening] = useState(false);
  const openingRef = useRef(false);

  async function openAssignedGroup() {
    if (!enabled || openingRef.current) return;
    openingRef.current = true;
    setIsOpening(true);
    try {
      const response = await fetch("/landings/resolucion-miscelanea-fiscal/api/whatsapp", { method: "POST", cache: "no-store" });
      const payload = await response.json() as { url?: string };
      if (response.ok && payload.url) window.location.assign(payload.url);
      else { openingRef.current = false; setIsOpening(false); }
    } catch { openingRef.current = false; setIsOpening(false); }
  }

  return <button type="button" onClick={openAssignedGroup} disabled={!enabled || isOpening} aria-disabled={!enabled || isOpening} title={enabled ? undefined : "El enlace oficial de WhatsApp está pendiente"} className="mt-7 flex min-h-14 w-full items-center justify-center rounded-2xl bg-[#25D366] px-6 text-sm font-black tracking-[.04em] text-[#063B1B] disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/45">{isOpening ? "ABRIENDO WHATSAPP…" : enabled ? "ENTRAR AL GRUPO DE WHATSAPP" : "GRUPO DE WHATSAPP PRÓXIMAMENTE"}</button>;
}
