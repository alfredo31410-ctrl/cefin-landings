"use client";

import Script from "next/script";
import { useEffect } from "react";
import { getMetaPixelScript, trackMetaEvent } from "@/lib/meta-pixel";
import { campaign } from "./config";

const attributionKey = "rmf2027Attribution";
const completionKey = "rmf2027Registration";

function attribution() {
  try {
    return JSON.parse(sessionStorage.getItem(attributionKey) ?? "{}") as Record<string, string>;
  } catch { return {}; }
}

export function CampaignTracking({ thanks = false }: { thanks?: boolean }) {
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const values = Object.fromEntries(["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].flatMap((key) => {
      const value = query.get(key);
      return value ? [[key, value]] : [];
    }));
    if (Object.keys(values).length) sessionStorage.setItem(attributionKey, JSON.stringify(values));
    trackMetaEvent("PageView");
    if (!thanks) trackMetaEvent("ViewContent", { content_name: campaign.tracking.contentName, content_category: campaign.tracking.contentCategory, ...attribution() });
  }, [thanks]);

  return <Script id={`meta-pixel-${campaign.slug}`} strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: getMetaPixelScript(undefined, { trackPageView: false }) }} />;
}

export function trackRegistration() {
  const eventId = `rmf-2027-${crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`}`;
  if (sessionStorage.getItem(completionKey)) return;
  sessionStorage.setItem(completionKey, eventId);
  trackMetaEvent("CompleteRegistration", { content_name: campaign.tracking.contentName, content_category: campaign.tracking.contentCategory, status: "confirmed", ...attribution() }, { eventID: eventId });
}
