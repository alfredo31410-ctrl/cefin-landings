"use client";

import { useEffect } from "react";
import { initializeMetaPixel, trackMetaEvent } from "@/lib/meta-pixel";

export const RETO_FORM_SUBMITTED_KEY = "cefin:reto-actualizacion-total-fiscal-2027:submitted";
export const RETO_LEAD_SENT_KEY = "cefin:reto-actualizacion-total-fiscal-2027:lead-sent";

const payload = {
  content_name: "Reto de Actualización Fiscal Total 2027",
  content_category: "Reto gratuito en vivo",
  value: 0,
  currency: "MXN",
};

export function sendConfirmedLead() {
  try {
    if (window.sessionStorage.getItem(RETO_LEAD_SENT_KEY) === "true") return;
    window.sessionStorage.setItem(RETO_LEAD_SENT_KEY, "true");
    trackMetaEvent("Lead", payload);
  } catch {
    // The registration flow must work even when browser storage is unavailable.
    trackMetaEvent("Lead", payload);
  }
}

export function RetoTracking() {
  useEffect(() => {
    initializeMetaPixel();
    trackMetaEvent("ViewContent", payload);
  }, []);

  return null;
}
