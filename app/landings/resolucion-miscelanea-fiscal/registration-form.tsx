"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { trackRegistration } from "./tracking";

type Status = "idle" | "sending" | "error";

export function RegistrationForm() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus("sending"); setMessage("");
    const data = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch("/api/resolucion-miscelanea-fiscal/registro", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message ?? "No pudimos procesar tu registro.");
      trackRegistration();
      router.push("/landings/resolucion-miscelanea-fiscal/gracias");
    } catch (error) {
      setStatus("error"); setMessage(error instanceof Error ? error.message : "No pudimos procesar tu registro.");
    }
  }

  return <form onSubmit={submit} className="grid gap-3" noValidate>
    <label>Nombre<input name="name" required autoComplete="name" placeholder="Tu nombre completo" /></label>
    <label>Correo electrónico<input name="email" required type="email" autoComplete="email" placeholder="tu@correo.com" /></label>
    <label>WhatsApp<input name="phone" required inputMode="tel" autoComplete="tel" pattern="[0-9+ ()-]{8,}" placeholder="10 dígitos" /></label>
    {status === "error" && <p role="alert" className="formError">{message}</p>}
    <button disabled={status === "sending"} type="submit">{status === "sending" ? "ENVIANDO…" : "QUIERO REGISTRARME GRATIS"}</button>
    <p className="terms">Al registrarte aceptas nuestro <a href="https://cefin.mx/privacidad" target="_blank" rel="noreferrer">aviso de privacidad</a>.</p>
  </form>;
}
