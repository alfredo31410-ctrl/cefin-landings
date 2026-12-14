"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./reto.module.css";
import { RETO_FORM_SUBMITTED_KEY, sendConfirmedLead } from "./tracking";

const FORM_ID = 431;
const FORM_CLASS = `_form_${FORM_ID}`;
const SCRIPT_ID = `activecampaign-reto-fiscal-${FORM_ID}`;

export function LeadForm() {
  const router = useRouter();
  const mountRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);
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
    };
    const originalThankYou = window._show_thank_you;
    window._show_thank_you = (...args) => {
      originalThankYou?.(...args);
      if (args[0] === String(FORM_ID)) {
        sendConfirmedLead();
        router.replace("/landings/reto-actualizacion-total-fiscal-2027/gracias");
      }
    };

    document.getElementById(SCRIPT_ID)?.remove();
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = `https://cefincapacitacion.activehosted.com/f/embed.php?id=${FORM_ID}`;
    script.async = true;
    script.charset = "utf-8";
    script.addEventListener("error", () => setFailed(true), { once: true });
    mount.addEventListener("submit", markSubmitted, true);
    document.body.appendChild(script);

    return () => {
      mount.removeEventListener("submit", markSubmitted, true);
      script.remove();
      if (window._show_thank_you !== originalThankYou) window._show_thank_you = originalThankYou;
    };
  }, [router]);

  if (failed) return <p className={styles.formError}>No pudimos cargar el formulario. Actualiza la página e inténtalo de nuevo.</p>;
  return <div ref={mountRef} className={styles.activeCampaignForm} aria-label="Formulario de registro" />;
}
