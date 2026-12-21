import Image from "next/image";
import { campaign } from "../config";
import styles from "../rmf.module.css";

export function HeroSection() {
  return <section className={styles.hero} aria-labelledby="hero-title">
    <header><strong>CEFIN</strong><a className={styles.headerCta} href="#registro-modal">REGÍSTRATE GRATIS</a></header>
    <div className={styles.heroGrid}><div><p className={styles.eyebrow}>CONTADORES DE MÉXICO · 2027</p><h1 id="hero-title">Resolución<br />Miscelánea<br /><em>Fiscal 2027</em></h1><p className={styles.lead}>Conoce los cambios de la RMF 2027 y comprende la importancia de analizarlos para tu ejercicio profesional.</p><div className={styles.event}><b>{campaign.date}</b><span>·</span><b>{campaign.time}</b><span>·</span><b>En línea y en vivo</b></div><p className={styles.question}>¿Conoces lo que establece una disposición fiscal o también sabes qué necesitas analizar antes de utilizar ese conocimiento?</p><a className={styles.heroCta} href="#registro-modal">QUIERO REGISTRARME GRATIS</a></div><div className={styles.heroPortrait}><Image src="/alfredo/DSC_5177-sin-fondo.webp" alt="Mtro. Alfredo Cobos" width={650} height={768} priority unoptimized sizes="(max-width: 900px) 72vw, 330px" /></div></div>
  </section>;
}
