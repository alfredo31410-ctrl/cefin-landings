"use client";

import { useEffect } from "react";
import { initializeMetaPixel, trackMetaEvent } from "@/lib/meta-pixel";

export const RETO_FORM_SUBMITTED_KEY = "cefin:reto-actualizacion-total-fiscal-2027:submitted";
export const RETO_LEAD_SENT_KEY = "cefin:reto-actualizacion-total-fiscal-2027:lead-sent";
const RETO_LANDING_VIEW_SENT_KEY = "cefin:reto-actualizacion-total-fiscal-2027:landing-view-sent";
let leadSentInMemory = false;
let landingEventsSentInMemory = false;

const payload = {
  content_name: "Reto de Actualización Fiscal Total 2027",
  content_category: "Reto gratuito en vivo",
  value: 0,
  currency: "MXN",
};

export function sendConfirmedLead() {
  if (leadSentInMemory) return;

  try {
    if (window.sessionStorage.getItem(RETO_LEAD_SENT_KEY) === "true") return;
    window.sessionStorage.setItem(RETO_LEAD_SENT_KEY, "true");
  } catch {
    // The registration flow must work even when browser storage is unavailable.
  }

  leadSentInMemory = true;
  trackMetaEvent("Lead", payload);
}

export function RetoTracking() {
  useEffect(() => {
    // We own these two events explicitly. Initializing without PageView avoids
    // a second automatic PageView, and session storage protects against remounts.
    initializeMetaPixel(undefined, { trackPageView: false });

    if (landingEventsSentInMemory) return;

    try {
      if (window.sessionStorage.getItem(RETO_LANDING_VIEW_SENT_KEY) === "true") return;
      window.sessionStorage.setItem(RETO_LANDING_VIEW_SENT_KEY, "true");
    } catch {
      // Tracking must never interrupt the page when storage is unavailable.
    }

    landingEventsSentInMemory = true;
    trackMetaEvent("PageView");
    trackMetaEvent("ViewContent", payload);
  }, []);

  return null;
}
