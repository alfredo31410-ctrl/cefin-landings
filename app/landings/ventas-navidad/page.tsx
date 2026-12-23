"use client";

import { useState } from "react";
import styles from "./ventas-navidad.module.css";

type Program = {
  id: string;
  name: string;
  eyebrow: string;
  description: string;
  level: string;
  focus: string;
  featured?: boolean;
  url: string;
  tone: string;
};

const programs: Program[] = [
  {
    id: "ia",
    name: "M\u00e1ster IA",
    eyebrow: "Tecnolog\u00eda aplicada",
    description:
      "Convierte la inteligencia artificial en una ventaja concreta para tu despacho.",
    level: "Especializaci\u00f3n",
    focus: "IA y productividad",
    url: "https://pay.hotmart.com/S107816962P?off=row94rfv&checkoutMode=10",
    tone: "blue",
  },
  {
    id: "conta",
    name: "Academia de Contabilidad",
    eyebrow: "Dominio contable",
    description:
      "Una ruta clara para elevar tu pr\u00e1ctica con fundamentos y acompa\u00f1amiento.",
    level: "Formaci\u00f3n integral",
    focus: "Contabilidad",
    url: "https://pay.hotmart.com/J105150710D?off=ciu6d3oe&checkoutMode=10",
    tone: "red",
  },
  {
    id: "fiscal",
    name: "Actualizaci\u00f3n Fiscal 2027",
    eyebrow: "Decisiones seguras",
    description:
      "Entiende los cambios que definen una asesor\u00eda fiscal de alto nivel.",
    level: "Actualizaci\u00f3n",
    focus: "Fiscal",
    url: "https://pay.hotmart.com/B101110515N?checkoutMode=10",
    tone: "pine",
  },
  {
    id: "nomina",
    name: "N\u00f3mina Estrat\u00e9gica",
    eyebrow: "Operaci\u00f3n precisa",
    description:
      "Domina los procesos que mantienen a tus clientes y equipos en orden.",
    level: "Programa pr\u00e1ctico",
    focus: "N\u00f3mina",
    url: "https://pay.hotmart.com/F107061566L?off=rk750909&checkoutMode=10",
    tone: "burgundy",
  },
  {
    id: "mastermind",
    name: "Mastermind CEFIN",
    eyebrow: "C\u00edrculo privado",
    description:
      "La sala de decisi\u00f3n para profesionales que quieren crecer con visi\u00f3n y red.",
    level: "Experiencia premium",
    focus: "Estrategia y comunidad",
    featured: true,
    url: "https://pay.hotmart.com/I105503339V?off=7l62yrr2&checkoutMode=10",
    tone: "gold",
  },
  {
    id: "total",
    name: "CEFIN TOTAL",
    eyebrow: "Acceso sin l\u00edmites",
    description:
      "Tu acceso m\u00e1s completo al ecosistema de educaci\u00f3n profesional CEFIN.",
    level: "Colecci\u00f3n exclusiva",
    focus: "Desarrollo 360\u00b0",
    featured: true,
    url: "https://pay.hotmart.com/S108073964N?off=4xj2b7av&checkoutMode=10",
    tone: "black",
  },
];

function Gift({
  tone,
  exclusive = false,
  opening = false,
}: {
  tone: string;
  exclusive?: boolean;
  opening?: boolean;
}) {
  return (
    <div className={`${styles.gift} ${styles[tone]} ${exclusive ? styles.exclusiveGift : ""} ${opening ? styles.opening : ""}`} aria-hidden="true">
      <i />
      <b />
      <span />
    </div>
  );
}

export default function VentasNavidad() {
  const [answer, setAnswer] = useState("crecer");
  const [compare, setCompare] = useState(["mastermind", "total"]);
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [activeProgramIndex, setActiveProgramIndex] = useState(0);
  const activeProgram = programs[activeProgramIndex];
  const recommendation = programs.find(
    (p) =>
      p.id ===
      (answer === "ia"
        ? "ia"
        : answer === "fiscal"
          ? "fiscal"
          : answer === "operar"
            ? "nomina"
            : "mastermind"),
  )!;
  const compared = programs.filter((p) => compare.includes(p.id));
  const toggleCompare = (id: string) =>
    setCompare((current) =>
      current.includes(id)
        ? current.filter((x) => x !== id)
        : current.length === 2
          ? [current[1], id]
          : [...current, id],
    );
  const openProgram = (program: Program) => {
    if (openingId) return;
    setOpeningId(program.id);
    window.setTimeout(() => window.location.assign(program.url), 480);
    window.setTimeout(() => setOpeningId(null), 900);
  };
  const moveHeroProgram = (direction: number) =>
    setActiveProgramIndex((current) => (current + direction + programs.length) % programs.length);
  return (
    <main className={styles.page}>
      <div className={styles.snow} aria-hidden="true" />
      <nav className={styles.nav}>
        <a className={styles.brand} href="#inicio">
          <span>CEFIN</span>
          <small>EDUCACI&Oacute;N PROFESIONAL</small>
        </a>
        <div className={styles.navLinks}>
          <a href="#programas">Programas</a>
          <a href="#encuentra">Encuentra el tuyo</a>
          <a href="#comparador">Comparar</a>
        </div>
        <a className={styles.navCta} href="#programas">
          VER COLECCI&Oacute;N
        </a>
      </nav>

      <section id="inicio" className={styles.hero}>
        <div className={styles.heroPhoto} aria-hidden="true" />
        <div className={styles.heroGlow} />
        <div className={`${styles.ornament} ${styles.o1}`} />
        <div className={`${styles.ornament} ${styles.o2}`} />
        <div className={`${styles.ornament} ${styles.o3}`} />
        <div className={styles.heroContent}>
          <p className={styles.kicker}>COLECCI&Oacute;N DE NAVIDAD &middot; 2026&mdash;2027</p>
          <h1>
            Regala a tu futuro
            <br />
            <em>algo extraordinario.</em>
          </h1>
          <p className={styles.lead}>
            Seis experiencias CEFIN para abrir nuevas posibilidades en tu
            carrera. La temporada para decidir en grande.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primary} href="#programas">
              DESCUBRIR PROGRAMAS <span>&rarr;</span>
            </a>
            <p>
              Vigencia especial hasta
              <br />
              <strong>06 &middot; ENE &middot; 2027</strong>
            </p>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.arch}>
            <div className={styles.archIn}>
              <Gift key={activeProgram.id} tone={activeProgram.tone} exclusive={activeProgram.featured} />
              <p className={styles.heroProgramLabel}>
                {activeProgram.eyebrow}
                <br />
                <b>{activeProgram.name}</b>
              </p>
            </div>
          </div>
          <div className={styles.sparkles}>* - * - *</div>
          <div className={styles.heroRoulette} aria-label="Selecciona un programa">
            <button className={styles.heroPrev} type="button" onClick={() => moveHeroProgram(-1)} aria-label="Programa anterior">&larr;</button>
            <span><b>0{activeProgramIndex + 1}</b> / 0{programs.length}</span>
            <button className={styles.heroNext} type="button" onClick={() => moveHeroProgram(1)} aria-label="Siguiente programa">&rarr;</button>
          </div>
          <a className={styles.heroAllPrograms} href="#programas">VER LOS 6 PROGRAMAS &rarr;</a>
        </div>
        <div className={styles.scroll}>
          DESLIZA PARA DESCUBRIR <i />
        </div>
      </section>

      <section id="programas" className={styles.catalog}>
        <header className={styles.sectionHead}>
          <p className={styles.kicker}>LA COLECCI&Oacute;N</p>
          <h2>
            Seis maneras de
            <br />
            <em>hacer que cuente.</em>
          </h2>
          <p>
            Cada programa es una invitaci&oacute;n a construir el siguiente nivel de tu
            trayectoria.
          </p>
        </header>
        <div className={styles.cards}>
          {programs.map((p, index) => (
            <article
              className={`${styles.card} ${p.featured ? styles.featured : ""}`}
              key={p.id}
              role="link"
              tabIndex={0}
              aria-label={`Conocer ${p.name}`}
              onClick={() => openProgram(p)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openProgram(p);
                }
              }}
            >
              <div className={styles.cardTop}>
                <span>0{index + 1}</span>
                <span>{p.eyebrow}</span>
              </div>
              <Gift tone={p.tone} exclusive={p.featured} opening={openingId === p.id} />
              <div className={styles.cardText}>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
              </div>
              <div className={styles.cardBottom}>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleCompare(p.id);
                  }}
                  className={compare.includes(p.id) ? styles.selected : ""}
                >
                  {compare.includes(p.id) ? "S\u00cd, EN COMPARADOR" : "+ COMPARAR"}
                </button>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) => event.stopPropagation()}
                >
                  CONOCER <b className={styles.externalArrow} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.exclusive}>
        <div className={styles.exclusivePhoto} aria-hidden="true" />
        <div className={styles.exclusiveContent}>
          <p className={styles.kicker}>UNA INVITACI&Oacute;N PRIVADA</p>
          <h2>
            Las grandes decisiones
            <br />
            merecen <em>la mesa correcta.</em>
          </h2>
          <p>
            Mastermind CEFIN y CEFIN TOTAL re&uacute;nen visi&oacute;n, formaci&oacute;n y una
            comunidad que avanza contigo.
          </p>
          <a
            className={styles.primary}
            href={programs.find((program) => program.id === "mastermind")?.url}
            target="_blank"
            rel="noreferrer"
          >
            DESCUBRIR MASTERMIND <span>&rarr;</span>
          </a>
        </div>
      </section>

      <section id="encuentra" className={styles.finder}>
        <div className={styles.finderDecor}>&#10022;</div>
        <div>
          <p className={styles.kicker}>RECOMENDADOR CEFIN</p>
          <h2>
            &iquest;Qu&eacute; quieres
            <br />
            <em>desenvolver este a&ntilde;o?</em>
          </h2>
          <p className={styles.finderIntro}>
            Elige el prop&oacute;sito que m&aacute;s se parece a tu siguiente paso.
          </p>
          <div className={styles.choices}>
            {[
              ["crecer", "Quiero acelerar mi crecimiento"],
              ["ia", "Quiero innovar con IA"],
              ["fiscal", "Quiero asesorar con certeza"],
              ["operar", "Quiero dominar mi operaci\u00f3n"],
            ].map(([value, label]) => (
              <button
                key={value}
                onClick={() => setAnswer(value)}
                className={answer === value ? styles.choiceActive : ""}
              >
                {label}
                <span>&rarr;</span>
              </button>
            ))}
          </div>
        </div>
        <aside
          className={styles.recommendation}
          role="link"
          tabIndex={0}
          aria-label={`Conocer ${recommendation.name}`}
          onClick={() => openProgram(recommendation)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              openProgram(recommendation);
            }
          }}
        >
          <p>TE RECOMENDAMOS</p>
          <Gift
            tone={recommendation.tone}
            exclusive={recommendation.featured}
            opening={openingId === recommendation.id}
          />
          <h3>{recommendation.name}</h3>
          <span>{recommendation.focus}</span>
          <a href={recommendation.url} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>
            VER EXPERIENCIA &rarr;
          </a>
        </aside>
      </section>

      <section id="comparador" className={styles.comparator}>
        <header className={styles.sectionHead}>
          <p className={styles.kicker}>ELIGE CON CLARIDAD</p>
          <h2>
            Tu siguiente decisi&oacute;n,
            <br />
            <em>lado a lado.</em>
          </h2>
          <p className={styles.compareIntro}>Selecciona hasta dos programas para comparar su enfoque, formato y perfil ideal. No es un carrito de compra.</p>
        </header>
        <div className={styles.comparePicker}>
          {programs.map((p) => (
            <button
              className={compare.includes(p.id) ? styles.picked : ""}
              onClick={() => toggleCompare(p.id)}
              key={p.id}
            >
              {compare.includes(p.id) ? "✓ SELECCIONADO" : "+ COMPARAR"} {p.name}
            </button>
          ))}
        </div>
        <p className={styles.compareCount}>{compare.length} de 2 programas seleccionados</p>
        {compared.length ? (
          <div className={styles.compareGrid}>
            {compared.map((p) => (
              <article key={p.id} role="link" tabIndex={0} aria-label={`Conocer ${p.name}`} onClick={() => openProgram(p)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openProgram(p); } }}>
                <Gift tone={p.tone} exclusive={p.featured} opening={openingId === p.id} />
                <p>{p.eyebrow}</p>
                <h3>{p.name}</h3>
                <dl>
                  <div>
                    <dt>ENFOQUE</dt>
                    <dd>{p.focus}</dd>
                  </div>
                  <div>
                    <dt>FORMATO</dt>
                    <dd>{p.level}</dd>
                  </div>
                  <div>
                    <dt>IDEAL PARA</dt>
                    <dd>Profesionales que deciden avanzar</dd>
                  </div>
                </dl>
                <a href={p.url} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>
                  ELEGIR ESTE PROGRAMA &rarr;
                </a>
              </article>
            ))}
            {compared.length < 2 ? (
              <div className={styles.compareEmpty}>
                <span>02</span>
                <h3>Elige otro programa</h3>
                <p>Selecciona una segunda experiencia para verla lado a lado con tu primera opción.</p>
              </div>
            ) : null}
          </div>
        ) : null}
      </section>

      <section className={styles.faq}>
        <p className={styles.kicker}>TODO LISTO PARA TI</p>
        <h2>
          Una inversi&oacute;n en ti
          <br />
          <em>siempre encuentra el momento.</em>
        </h2>
        <details>
          <summary>
            &iquest;Hasta cu&aacute;ndo est&aacute; vigente la colecci&oacute;n navide&ntilde;a?<b>+</b>
          </summary>
          <p>La selecci&oacute;n especial est&aacute; vigente hasta el 6 de enero de 2027.</p>
        </details>
        <details>
          <summary>
            &iquest;C&oacute;mo accedo al programa que elija?<b>+</b>
          </summary>
          <p>
            Al elegir tu programa ser&aacute;s dirigido al checkout seguro de Hotmart
            para completar tu inscripci&oacute;n.
          </p>
        </details>
        <details>
          <summary>
            &iquest;Puedo elegir m&aacute;s de una experiencia?<b>+</b>
          </summary>
          <p>
            S&iacute;. Cada programa cuenta con su propio checkout, para que construyas
            la ruta que necesitas.
          </p>
        </details>
      </section>
      <footer className={styles.footer}>
        <div className={styles.footerOrnament}>&#10022;</div>
        <p className={styles.kicker}>CEFIN &middot; EDUCACI&Oacute;N PROFESIONAL</p>
        <h2>
          El pr&oacute;ximo cap&iacute;tulo
          <br />
          empieza <em>hoy.</em>
        </h2>
        <a href="#programas" className={styles.primary}>
          EXPLORAR LA COLECCI&Oacute;N <span>&rarr;</span>
        </a>
        <p className={styles.legal}>
          Educaci&oacute;n profesional para quienes no dejan su futuro al azar.
          <br />&copy; CEFIN 2026 &middot; Promoci&oacute;n vigente hasta el 06 de enero de 2027.
        </p>
      </footer>
    </main>
  );
}
