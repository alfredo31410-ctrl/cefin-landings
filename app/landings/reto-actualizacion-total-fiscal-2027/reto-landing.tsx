"use client";

import Image from "next/image";
import type { MouseEvent } from "react";
import { LeadForm } from "./lead-form";
import { RetoTracking } from "./tracking";
import styles from "./reto.module.css";

const topics = [
  ["01", "RESICO", "Analiza los cambios planteados y sus posibles implicaciones."],
  ["02", "IVA al 7%", "Comprende el estímulo y los escenarios que debes vigilar."],
  ["03", "Deducciones", "Identifica posibles efectos en deducciones y pérdidas fiscales."],
  ["04", "Estrategia", "Llega a 2027 con una ruta fiscal clara para tus clientes."],
];

function scrollToForm(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  document.getElementById("formulario")?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
  window.history.replaceState(null, "", "#formulario");
}

export default function RetoActualizacionFiscalLanding() {
  return (
    <main className={styles.page}>
      <RetoTracking />
      <section className={styles.hero} id="inicio">
        <header className={styles.header}>
          <a href="#inicio" className={styles.logo} aria-label="CEFIN, inicio">CEFIN<span>®</span></a>
          <a className={styles.headerAction} href="#formulario" onClick={scrollToForm}>REGISTRARME GRATIS <span aria-hidden="true">↘</span></a>
        </header>

        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><i aria-hidden="true" /> Reto en vivo · Acceso gratuito</p>
            <p className={styles.counter}><strong>03</strong> días para anticiparte a 2027</p>
            <h1>2027 está a la vuelta.<br /><em>Tu estrategia no debería esperar a enero.</em></h1>
            <p className={styles.lead}>
              Participa en el <strong>Reto de Actualización Fiscal Total 2027</strong> y entiende los cambios que podrían impactar a tus clientes antes de que lleguen las preguntas.
            </p>
            <div className={styles.sessionLine}>
              <span>11:00 a. m.</span><b>Hora CDMX</b><span>100% en vivo</span>
            </div>
            <a className={styles.primaryAction} href="#formulario" onClick={scrollToForm}>REGISTRARME GRATIS <span aria-hidden="true">→</span></a>
          </div>

          <aside className={styles.heroVisual} aria-label="Impartido por Alfredo Cobos">
            <div className={styles.year}>2027</div>
            <div className={styles.arc} />
            <Image src="/alfredo.png" alt="Alfredo Cobos" width={639} height={628} priority className={styles.alfredo} />
            <div className={styles.instructor}><span>Impartido por</span><strong>Alfredo<br />Cobos</strong><small>Contador público y maestro en impuestos</small></div>
          </aside>
        </div>
      </section>

      <section className={styles.tension}>
        <p className={styles.sectionLabel}>No llegues tarde a la conversación</p>
        <h2>Mientras otros esperan a enero, <em>tú puedes comenzar a prepararte hoy.</em></h2>
        <p>Conoce qué revisar y cómo orientar tu estrategia fiscal ante los escenarios propuestos para 2027.</p>
        <a className={styles.sectionAction} href="#formulario" onClick={scrollToForm}>REGISTRARME GRATIS <span aria-hidden="true">→</span></a>
      </section>

      <section className={styles.program} id="temario">
        <div className={styles.programIntro}>
          <p className={styles.sectionLabel}>Durante 3 días aprenderás a</p>
          <h2>Leer los cambios con criterio.<br /><em>Y actuar con anticipación.</em></h2>
          <p>Una actualización directa, práctica y enfocada en lo que puede mover tus decisiones fiscales.</p>
          <a className={styles.textAction} href="#formulario" onClick={scrollToForm}>REGISTRARME GRATIS <span aria-hidden="true">→</span></a>
        </div>
        <ol className={styles.topics}>
          {topics.map(([number, title, description]) => (
            <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></li>
          ))}
        </ol>
      </section>

      <section className={styles.registration} id="registro">
        <div className={styles.registrationCopy}>
          <p className={styles.sectionLabel}>Tu acceso no tiene costo</p>
          <h2>Prepárate antes de que el año te alcance.</h2>
          <p>Regístrate para recibir la información de acceso al reto y los avisos importantes.</p>
          <ul><li>3 sesiones en vivo</li><li>11:00 a. m. · Hora CDMX</li><li>Totalmente gratis</li></ul>
          <a className={styles.lightAction} href="#formulario" onClick={scrollToForm}>REGISTRARME GRATIS <span aria-hidden="true">→</span></a>
        </div>
        <div className={styles.formCard} id="formulario" tabIndex={-1}>
          <p className={styles.formKicker}>Asegura tu lugar</p>
          <h2>Registro gratuito</h2>
          <p>Completa tus datos para reservar tu acceso.</p>
          <LeadForm />
        </div>
      </section>

      <footer className={styles.footer}>
        <span>CEFIN® · Actualización Fiscal Total 2027</span>
        <a href="https://cefin.mx/privacidad" target="_blank" rel="noopener noreferrer">Aviso de privacidad</a>
      </footer>
    </main>
  );
}
