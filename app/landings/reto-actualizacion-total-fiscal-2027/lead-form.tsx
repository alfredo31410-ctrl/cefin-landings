"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { trackMetaCustomEvent } from "@/lib/meta-pixel";
import styles from "./reto.module.css";
import { RETO_FORM_SUBMITTED_KEY, preserveConfirmedLead } from "./tracking";

const FORM_ID = 431;
const FORM_CLASS = `_form_${FORM_ID}`;
const SCRIPT_ID = `activecampaign-reto-fiscal-${FORM_ID}`;
const FORM_START_SENT_KEY = "cefin:reto-actualizacion-total-fiscal-2027:form-start-sent";

export function LeadForm() {
  const router = useRouter();
  const mountRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);
  const formStartTrackedRef = useRef(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || initializedRef.current) return;
    initializedRef.current = true;
    mount.innerHTML = `<div class="${FORM_CLASS}"></div>`;

    const markSubmitted = (event: Event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement) || !form.closest(`.${FORM_CLASS}`) || !form.checkValidity()) return;
      try { window.sessionStorage.setItem(RETO_FORM_SUBMITTED_KEY, "true"); } catch { /* storage is optional */ }
      // ActiveCampaign may navigate straight to the configured thank-you URL
      // before its browser callback is available. Preserve the valid submit so
      // the thank-you page can send the single Lead conversion there.
      preserveConfirmedLead();
    };

    const trackFormStart = (event: FocusEvent) => {
      if (formStartTrackedRef.current) return;
      if (!(event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement || event.target instanceof HTMLTextAreaElement)) return;

      formStartTrackedRef.current = true;
      try {
        if (window.sessionStorage.getItem(FORM_START_SENT_KEY) === "true") return;
        window.sessionStorage.setItem(FORM_START_SENT_KEY, "true");
      } catch {
        // The in-memory guard still prevents duplicates on this page view.
      }

      trackMetaCustomEvent("FormStart", {
        content_name: "Reto de ActualizaciÃ³n Fiscal Total 2027",
        content_category: "Reto gratuito en vivo",
        form_id: FORM_ID,
      });
    };
    let confirmed = false;
    const confirmSuccessfulRegistration = (id: unknown) => {
      if (confirmed || String(id) !== String(FORM_ID)) return;
      confirmed = true;
      preserveConfirmedLead();
      router.replace("/landings/reto-actualizacion-total-fiscal-2027/gracias");
    };

    const activeCampaignWindow = window as Window & {
      _form_callback?: (...args: unknown[]) => void;
      _show_thank_you?: (...args: unknown[]) => void;
    };
    const previousCallback = activeCampaignWindow._form_callback;
    activeCampaignWindow._form_callback = (...args) => {
      previousCallback?.(...args);
      confirmSuccessfulRegistration(args[0]);
    };

    let originalThankYou: ((...args: unknown[]) => void) | undefined;
    let wrappedThankYou: ((...args: unknown[]) => void) | undefined;
    const installThankYouBridge = () => {
      const currentThankYou = activeCampaignWindow._show_thank_you;
      if (!currentThankYou || currentThankYou === wrappedThankYou) return;

      originalThankYou = currentThankYou;
      wrappedThankYou = (...args) => {
        originalThankYou?.(...args);
        confirmSuccessfulRegistration(args[0]);
      };
      activeCampaignWindow._show_thank_you = wrappedThankYou;
    };

    document.getElementById(SCRIPT_ID)?.remove();
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = `https://cefincapacitacion.activehosted.com/f/embed.php?id=${FORM_ID}`;
    script.async = true;
    script.charset = "utf-8";
    script.addEventListener("error", () => setFailed(true), { once: true });
    script.addEventListener("load", installThankYouBridge, { once: true });
    mount.addEventListener("submit", markSubmitted, true);
    mount.addEventListener("focusin", trackFormStart, true);
    document.body.appendChild(script);

    const observer = new MutationObserver(installThankYouBridge);
    observer.observe(mount, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mount.removeEventListener("submit", markSubmitted, true);
      mount.removeEventListener("focusin", trackFormStart, true);
      script.remove();
      if (activeCampaignWindow._form_callback !== previousCallback) {
        activeCampaignWindow._form_callback = previousCallback;
      }
      if (wrappedThankYou && activeCampaignWindow._show_thank_you === wrappedThankYou) {
        activeCampaignWindow._show_thank_you = originalThankYou;
      }
    };
  }, [router]);

  if (failed) return <p className={styles.formError}>No pudimos cargar el formulario. Actualiza la página e inténtalo de nuevo.</p>;
  return <div ref={mountRef} className={styles.activeCampaignForm} aria-label="Formulario de registro" />;
}
