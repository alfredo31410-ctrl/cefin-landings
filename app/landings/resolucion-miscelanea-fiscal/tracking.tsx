"use client";

import Script from "next/script";
import { useEffect } from "react";
import { getMetaPixelScript, trackMetaEvent } from "@/lib/meta-pixel";
import { campaign } from "./config";

const attributionKey = "rmf2027Attribution";
const completionKey = "rmf2027Lead";
const attemptKey = "rmf2027RegistrationAttempt";
const attemptTtlMs = 10 * 60 * 1000;
const trackedPages = new Set<string>();

type RegistrationAttempt = { eventId: string; createdAt: number };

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

    if (thanks) {
      const attempt = consumeRegistrationAttempt();
      if (attempt) trackConfirmedLead(attempt.eventId);
    }
  }, [thanks]);

  return <Script id={`meta-pixel-${campaign.slug}`} strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: getMetaPixelScript(undefined, { trackPageView: false }) }} />;
}

function createEventId() {
  return `rmf-2027-${crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`}`;
}

export function preserveRegistrationAttempt() {
  const attempt: RegistrationAttempt = { eventId: createEventId(), createdAt: Date.now() };
  try { sessionStorage.setItem(attemptKey, JSON.stringify(attempt)); } catch { /* Storage must not block ActiveCampaign. */ }
  return attempt;
}

export function consumeRegistrationAttempt(): RegistrationAttempt | null {
  try {
    const raw = sessionStorage.getItem(attemptKey);
    sessionStorage.removeItem(attemptKey);
    if (!raw) return null;
    const attempt = JSON.parse(raw) as Partial<RegistrationAttempt>;
    if (typeof attempt.eventId !== "string" || typeof attempt.createdAt !== "number") return null;
    return Date.now() - attempt.createdAt >= 0 && Date.now() - attempt.createdAt <= attemptTtlMs ? attempt as RegistrationAttempt : null;
  } catch { return null; }
}

export function trackConfirmedLead(eventId: string) {
  if (!eventId) return;
  try {
    if (sessionStorage.getItem(completionKey) === eventId) return;
    sessionStorage.setItem(completionKey, eventId);
  } catch { /* Meta tracking must not block the redirect. */ }
  trackMetaEvent("Lead", { content_name: campaign.tracking.contentName, content_category: campaign.tracking.contentCategory, status: "confirmed", ...attribution() }, { eventID: eventId });
}
