"use client";

import Script from "next/script";
import { useEffect } from "react";
import {
  getMetaPixelNoscriptUrl,
  getMetaPixelScript,
  trackMetaEvent,
} from "@/lib/meta-pixel";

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

  return (
    <>
      <Script
        id="meta-pixel-reto-actualizacion-total-fiscal-2027"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: getMetaPixelScript(undefined, { trackPageView: false }),
        }}
      />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getMetaPixelNoscriptUrl()}
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
        />
      </noscript>
    </>
  );
}
