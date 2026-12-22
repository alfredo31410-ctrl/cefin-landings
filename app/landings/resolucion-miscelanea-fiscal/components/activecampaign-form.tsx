"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { campaign } from "../config";
import { consumeRegistrationAttempt, preserveRegistrationAttempt, trackConfirmedLead } from "../tracking";

type Status = "loading" | "ready" | "error";

export function ActiveCampaignForm() {
  const router = useRouter();
  const hostRef = useRef<HTMLDivElement>(null);
  const confirmedRef = useRef(false);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const { formId, embedUrl } = campaign.activeCampaign;
    const scriptSelector = `script[data-cefin-activecampaign-form="${formId}"]`;

    // El embed de ActiveCampaign puede dejar una instancia en document.body
    // durante Fast Refresh. Conservamos exclusivamente la instancia de este host.
    document.querySelectorAll(scriptSelector).forEach((node) => node.remove());
    document.querySelectorAll<HTMLElement>(`._form_${formId}`).forEach((node) => {
      if (!host.contains(node)) node.remove();
    });
    const placeholder = document.createElement("div");
    placeholder.className = `_form_${formId}`;
    host.replaceChildren(placeholder);
    let active = true;
    const script = document.createElement("script");
    script.src = embedUrl;
    script.async = true;
    script.charset = "utf-8";
    script.dataset.cefinActivecampaignForm = String(formId);

    const confirmSuccess = () => {
      if (confirmedRef.current) return;
      const form = host.querySelector<HTMLElement>(`#_form_${formId}_`);
      const thankYou = form?.querySelector<HTMLElement>("._form-thank-you");
      const content = form?.querySelector<HTMLElement>("._form-content");
      if (!thankYou?.textContent?.trim() || thankYou.style.display !== "block" || content?.style.display !== "none") return;
      confirmedRef.current = true;
      trackConfirmedLead((consumeRegistrationAttempt() ?? preserveRegistrationAttempt()).eventId);
      router.replace("/landings/resolucion-miscelanea-fiscal/gracias");
    };
    const captureExternalInstance = () => {
      const external = Array.from(document.querySelectorAll<HTMLElement>(`._form_${formId}`)).find(
        (node) => !host.contains(node),
      );
      if (external) host.replaceChildren(external);
    };
    const observer = new MutationObserver(() => {
      const form = host.querySelector<HTMLFormElement>(`form._form_${formId}`);
      if (form) {
        setStatus("ready");
        form.addEventListener("submit", preserveRegistrationAttempt, { capture: true, once: true });
        observer.observe(form, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] });
      }
      confirmSuccess();
    });
    const bodyObserver = new MutationObserver(() => captureExternalInstance());
    observer.observe(host, { childList: true, subtree: true });
    bodyObserver.observe(document.body, { childList: true, subtree: true });
    script.onload = () => { if (active && host.querySelector(`form._form_${formId}`)) setStatus("ready"); };
    script.onerror = () => { if (active) setStatus("error"); };
    document.body.appendChild(script);
    const timeout = window.setTimeout(() => { if (active && !host.querySelector(`form._form_${formId}`)) setStatus("error"); }, 12000);
    return () => {
      active = false;
      observer.disconnect();
      bodyObserver.disconnect();
      window.clearTimeout(timeout);
      script.remove();
      host.replaceChildren();
      document.querySelectorAll<HTMLElement>(`._form_${formId}`).forEach((node) => {
        if (!host.contains(node)) node.remove();
      });
    };
  }, [router]);

  return <>
    {status === "loading" && <p role="status">Cargando formulario seguro…</p>}
    {status === "error" && <div className="formError" role="alert">No pudimos cargar el formulario. Revisa tu conexión e inténtalo nuevamente.</div>}
    {/* ActiveCampaign administra este nodo; React no debe renderizar hijos aquí. */}
    <div ref={hostRef} aria-busy={status === "loading"} hidden={status === "error"} />
  </>;
}
