import type { Metadata } from "next";
import Link from "next/link";
import styles from "../reto.module.css";
import { AGENTE_FLUXI_ACTIVO, AGENTE_FLUXI_WHATSAPP_URL } from "../agente-fluxi";
import { WhatsAppRedirect } from "./whatsapp-redirect";
import { RetoThanksTracking } from "./thanks-tracking";

export const metadata: Metadata = {
  title: "Registro confirmado | Reto de Actualización Fiscal Total 2027 | CEFIN",
  description: "Tu registro al Reto de Actualización Fiscal Total 2027 fue confirmado.",
  robots: { index: false, follow: false },
};

export default function RetoGraciasPage() {
  return (
    <main className={styles.thanksPage}>
      <RetoThanksTracking />
      <header className={styles.thanksHeader}>
        <Link href="/landings/reto-actualizacion-total-fiscal-2027" className={styles.logo} aria-label="Volver a CEFIN">
          CEFIN<span>®</span>
        </Link>
        <span>Reto de Actualización Fiscal Total 2027</span>
      </header>
      <section className={styles.thanksGrid}>
        <div className={styles.thanksCopy}>
          <p className={styles.eyebrow}><i aria-hidden="true" /> Falta un paso importante</p>
          <h1>Tu registro aún<br /><em>no está completo.</em></h1>
          {AGENTE_FLUXI_ACTIVO ? (
            <>
              <p>
                Tus datos ya fueron recibidos. Para completar tu acceso al <strong>Reto de Actualización Fiscal Total 2027</strong>, <strong>escríbenos por WhatsApp</strong>: ahí te damos el enlace de tu grupo oficial, tu guía del reto y los avisos de cada sesión.
              </p>
              <a className={styles.whatsappAction} href={AGENTE_FLUXI_WHATSAPP_URL}>
                Recibir mi guía por WhatsApp
              </a>
              <p className={styles.whatsappNote}>Se abre tu WhatsApp con el mensaje listo: solo dale enviar.</p>
              <div className={styles.nextSteps}>
                <span>01</span><p><b>Formulario enviado</b>Tus datos ya quedaron registrados.</p>
                <span>02</span><p><b>Escríbenos por WhatsApp</b>Recibe el enlace de tu grupo, tu guía del reto y los avisos de cada sesión.</p>
              </div>
            </>
          ) : (
            <>
              <p>
                Tus datos ya fueron recibidos, pero es <strong>necesario que entres a los grupos oficiales de WhatsApp</strong> para completar tu acceso al <strong>Reto de Actualización Fiscal Total 2027</strong>. Ahí recibirás los enlaces de las sesiones y todos los avisos importantes.
              </p>
              <WhatsAppRedirect />
              <div className={styles.nextSteps}>
                <span>01</span><p><b>Formulario enviado</b>Tus datos ya quedaron registrados.</p>
                <span>02</span><p><b>Entra a los grupos de WhatsApp</b>Este paso es obligatorio para completar tu registro y recibir tu acceso al reto.</p>
              </div>
            </>
          )}
        </div>
        <aside className={styles.thanksVisual} aria-hidden="true">
          <p>2027</p>
          <strong>3<br />DÍAS</strong>
          <span>Prepárate antes<br />de que llegue enero.</span>
        </aside>
      </section>
    </main>
  );
}
