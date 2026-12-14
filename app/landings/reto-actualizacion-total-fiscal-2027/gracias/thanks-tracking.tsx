"use client";

import Script from "next/script";
import { useEffect } from "react";
import {
  getMetaPixelNoscriptUrl,
  getMetaPixelScript,
  trackMetaEvent,
} from "@/lib/meta-pixel";
import {
  RETO_LEAD_PENDING_KEY,
  retoTrackingPayload,
} from "../tracking";

const THANKS_VIEW_SENT_KEY = "cefin:reto-actualizacion-total-fiscal-2027:thanks-view-sent";
const LEAD_SENT_KEY = "cefin:reto-actualizacion-total-fiscal-2027:lead-sent";
const LEAD_TTL_MS = 10 * 60 * 1000;
let thanksEventsSentInMemory = false;

type PendingLead = { eventId: string; createdAt: number };

function consumePendingLead(): PendingLead | null {
  try {
    const serialized = window.sessionStorage.getItem(RETO_LEAD_PENDING_KEY);
    window.sessionStorage.removeItem(RETO_LEAD_PENDING_KEY);
    if (!serialized) return null;

    const pending = JSON.parse(serialized) as Partial<PendingLead>;
    const age = Date.now() - Number(pending.createdAt);
    if (
      typeof pending.eventId !== "string" ||
      !pending.eventId ||
      !Number.isFinite(age) ||
      age < 0 ||
      age > LEAD_TTL_MS
    ) return null;

    return pending as PendingLead;
  } catch {
    return null;
  }
}

export function RetoThanksTracking() {
  useEffect(() => {
    if (thanksEventsSentInMemory) return;
    thanksEventsSentInMemory = true;

    try {
      if (window.sessionStorage.getItem(THANKS_VIEW_SENT_KEY) !== "true") {
        window.sessionStorage.setItem(THANKS_VIEW_SENT_KEY, "true");
        trackMetaEvent("PageView");
      }
    } catch {
      trackMetaEvent("PageView");
    }

    const pendingLead = consumePendingLead();
    if (!pendingLead) return;

    try {
      if (window.sessionStorage.getItem(LEAD_SENT_KEY) === pendingLead.eventId) return;
      window.sessionStorage.setItem(LEAD_SENT_KEY, pendingLead.eventId);
    } catch {
      // The Meta queue still receives the confirmed conversion.
    }

    trackMetaEvent("Lead", retoTrackingPayload, { eventID: pendingLead.eventId });
  }, []);

  return (
    <>
      <Script
        id="meta-pixel-reto-actualizacion-total-fiscal-2027-thanks"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: getMetaPixelScript(undefined, { trackPageView: false }),
        }}
      />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={getMetaPixelNoscriptUrl()} height="1" width="1" style={{ display: "none" }} alt="" />
      </noscript>
    </>
  );
}
