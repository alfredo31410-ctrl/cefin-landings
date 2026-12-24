"use client";

import Script from "next/script";
import { useEffect } from "react";
import { getMetaPixelScript, trackMetaEvent } from "@/lib/meta-pixel";
import { campaign } from "./config";

const attributionKey = "rmf2027Attribution";
const trackedPages = new Set<string>();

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
    const pageKey = `${window.location.pathname}:${window.location.search}`;
    if (!trackedPages.has(pageKey)) {
      trackedPages.add(pageKey);
      trackMetaEvent("PageView");
      if (!thanks) trackMetaEvent("ViewContent", { content_name: campaign.tracking.contentName, content_category: campaign.tracking.contentCategory, ...attribution() });
    }
    if (thanks) void consumePendingLead();
  }, [thanks]);

  return <Script id={`meta-pixel-${campaign.slug}`} strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: getMetaPixelScript(undefined, { trackPageView: false }) }} />;
}

const pendingKey = "rmf2027PendingLead";
let revision = 0;

export function clearPendingLead() {
  revision++;
  try { sessionStorage.removeItem(pendingKey); } catch { /* Storage is optional. */ }
}

export async function rememberSubmission(email: string) {
  const current = ++revision;
  if (!email) return;
  try {
    const bytes = new TextEncoder().encode(email.trim().toLowerCase());
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const emailHash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
    if (current === revision) {
      sessionStorage.setItem(pendingKey, JSON.stringify({ emailHash, createdAt: Date.now() }));
    }
  } catch { /* Storage must not block ActiveCampaign. */ }
}

async function consumePendingLead() {
  try {
    const raw = sessionStorage.getItem(pendingKey);
    if (!raw) return;
    sessionStorage.removeItem(pendingKey);
    const { emailHash, createdAt } = JSON.parse(raw);
    const age = Date.now() - createdAt;
    if (!Number.isFinite(age) || age < 0 || age > 10 * 60_000) return;
    const response = await fetch("/landings/resolucion-miscelanea-fiscal/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ emailHash }),
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) return;
    const { eventId } = await response.json();
    if (eventId) trackMetaEvent("Lead", {
      content_name: campaign.tracking.contentName,
      content_category: campaign.tracking.contentCategory,
      status: "confirmed",
      ...attribution(),
    }, { eventID: eventId });
  } catch { /* Tracking must never prevent access to WhatsApp. */ }
}
