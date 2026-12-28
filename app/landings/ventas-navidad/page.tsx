"use client";

import { useEffect, useRef, useState } from "react";
import { initializeMetaPixel, META_CURRENCY, META_PIXEL_ID, trackMetaEvent } from "@/lib/meta-pixel";
import styles from "./ventas-navidad.module.css";

type Program = {
  price: number;
  months: number;
  installment: number;
  id: string;
  name: string;
  eyebrow: string;
  description: string;
  level: string;
  focus: string;
  featured?: boolean;
  url: string;
  goal: string;
  tone: string;
};

const programs: Program[] = [
  {
    id: "conta",
    price: 1987, months: 12, installment: 199.50,
    name: "Academia CEFIN de Contabilidad Básica con Inteligencia Artificial",
    eyebrow: "Bases contables",
    description: "Aprende los fundamentos de la contabilidad con apoyo de la inteligencia artificial.",
    level: "Academia",
    focus: "Contabilidad básica con IA",
    url: "https://pay.hotmart.com/K105150399H?off=d45hns03&checkoutMode=10",
    tone: "red",
    goal: "Quiero aprender contabilidad con IA",
  },
  {
    id: "jornada",
    price: 487, months: 3, installment: 172.14,
    name: "Reglas Para el Registro Electrónico de la Jornada Laboral",
    eyebrow: "Jornada laboral",
    description: "Conoce las reglas para registrar electrónicamente la jornada de trabajo.",
    level: "Capacitación",
    focus: "Registro electrónico de jornada",
    url: "https://pay.hotmart.com/E109006402A?off=1f4r4i1r&checkoutMode=10",
    tone: "burgundy",
    goal: "Quiero entender el registro de jornada",
  },
  {
    id: "ia",
    price: 2987, months: 12, installment: 299.90,
    name: "Fiscalathor IA - Fiscal",
    eyebrow: "Tecnología fiscal",
    description: "Explora cómo aplicar la inteligencia artificial al trabajo fiscal.",
    level: "Fiscalathor IA",
    focus: "IA aplicada al ámbito fiscal",
    url: "https://pay.hotmart.com/J104984629S?off=pdqpwjdf&checkoutMode=10",
    tone: "blue",
    goal: "Quiero aplicar IA en temas fiscales",
  },
  {
    id: "potencial",
    price: 3987, months: 12, installment: 400.30,
    name: "Potencial Contable Exponencial en Acción",
    eyebrow: "Desarrollo contable",
    description: "Lleva tus conocimientos contables a la práctica e impulsa tu desarrollo profesional.",
    level: "Programa",
    focus: "Práctica contable",
    url: "https://pay.hotmart.com/X107554696G?off=adfh8pve&checkoutMode=10",
    tone: "red",
    goal: "Quiero potenciar mi práctica contable",
  },
  {
    id: "mastermind",
    price: 14987, months: 12, installment: 1504.73,
    name: "Mastermind CEFIN",
    eyebrow: "Círculo privado",
    description: "Comparte estrategias y perspectivas con otros profesionales.",
    level: "Mastermind",
    focus: "Estrategia y comunidad",
    url: "https://pay.hotmart.com/Y109047549X?off=k4mxrtzc&checkoutMode=10",
    tone: "gold",
    goal: "Quiero crecer junto a otros profesionales",
    featured: true,
  },
  {
    id: "fiscal",
    price: 12487, months: 12, installment: 1253.72,
    name: "Estratega Fiscal CEFIN 2027",
    eyebrow: "Estrategia fiscal",
    description: "Prepara tu estrategia fiscal para 2027.",
    level: "Programa",
    focus: "Planeación fiscal 2027",
    url: "https://pay.hotmart.com/C107833962O?off=hcn8hfgy&checkoutMode=10",
    tone: "pine",
    goal: "Quiero planear mi estrategia fiscal para 2027",
  },
  {
    id: "total",
    price: 29870, months: 12, installment: 2999.01,
    name: "Membresía CEFIN Total",
    eyebrow: "Formación continua",
    description: "Continúa tu formación profesional con la membresía de CEFIN.",
    level: "Membresía",
    focus: "Formación profesional",
    url: "https://pay.hotmart.com/H104533716X?checkoutMode=10",
    tone: "black",
    goal: "Quiero formarme con una membresía",
    featured: true,
  },
];

const money = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });
const deadline = Date.parse("2027-01-07T00:00:00-06:00");

function Countdown() {
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    function tick() {
      const left = Math.ceil((deadline - Date.now()) / 1000);
      setSeconds(Math.max(0, left));
      if (left <= 0) window.clearInterval(timer);
    }
    const timer = window.setInterval(tick, 1000);
    tick();
    return () => window.clearInterval(timer);
  }, []);
  if (seconds === null) return null;
  const clock = [3600, 60, 1].map((unit, index) =>
    String(Math.floor(seconds / unit) % (index ? 60 : 24)).padStart(2, "0")
  ).join(":");
  return <div className={styles.timer} role="timer">
    {seconds ? <>Tiempo restante · {Math.floor(seconds / 86400)} días · {clock}</> : "La promoción navideña terminó"}
  </div>;
}

function Price({ program: p, detail = false }: { program: Program; detail?: boolean }) {
  return (
    <div className={styles.price}>
      <small>PRECIO NAVIDEÑO · IVA INCLUIDO</small>
      <strong>{money.format(p.price)} MXN</strong>
      <span>O {p.months} pagos de {money.format(p.installment)} con tarjeta de crédito</span>
      {detail && <span>Total a plazos con financiamiento · {money.format(p.months * p.installment)} MXN</span>}
    </div>
  );
}

function christmasCheckout(program: Program) {
  const url = new URL(program.url);
  const params = new URLSearchParams(window.location.search);
  const ad = params.get("ad_id") ?? "";
  const source = params.get("utm_campaign") === "navidad26r2" && /^\d{5,24}$/.test(ad)
    ? ad : "direct";
  url.searchParams.set("sck", `nav26r2x${program.id}x${source}`);
  return url.href;
}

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
  const pageViewSent = useRef(false);
  useEffect(() => {
    if (pageViewSent.current) return;
    initializeMetaPixel(META_PIXEL_ID, { trackPageView: false });
    pageViewSent.current = true;
    trackMetaEvent("PageView");
  }, []);

  const [answer, setAnswer] = useState("mastermind");
  const [compare, setCompare] = useState(["mastermind", "total"]);
  const [selected, setSelected] = useState<Program | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const openingId = selected?.id;
  const [activeProgramIndex, setActiveProgramIndex] = useState(0);
  const activeProgram = programs[activeProgramIndex];
  const recommendation = programs.find((p) => p.id === answer) ?? programs[0];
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
    setSelected(program);
    dialog.current?.showModal();
    trackMetaEvent("ViewContent", {
      content_ids: [new URL(program.url).pathname.slice(1)],
      content_type: "product",
      content_name: program.name,
      value: program.price,
      currency: META_CURRENCY,
    });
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
            Esta Navidad,
            <br />
            <em>invierte en ti.</em>
          </h1>
          <p className={styles.lead}>
            Prepárate para 2027 con siete programas de contabilidad, impuestos e inteligencia artificial desde $487 MXN, IVA incluido.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primary} href="#programas">
              VER PRECIOS NAVIDEÑOS <span>&rarr;</span>
            </a>
            <p>
              Vigencia especial hasta
              <br />
              <strong>06 &middot; ENE &middot; 2027</strong>
            </p>
          </div>
          <Countdown />
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.arch}>
            <div className={styles.archIn}>
              <button className={styles.heroOpen} onClick={() => openProgram(activeProgram)} aria-label={`Abrir regalo de ${activeProgram.name}`} />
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
          <a className={styles.heroAllPrograms} href="#programas">VER LOS {programs.length} PROGRAMAS &rarr;</a>
        </div>
        <div className={styles.scroll}>
          DESLIZA PARA DESCUBRIR <i />
        </div>
      </section>

      <section id="programas" className={styles.catalog}>
        <header className={styles.sectionHead}>
          <p className={styles.kicker}>LA COLECCI&Oacute;N</p>
          <h2>
            Siete maneras de
            <br />
            <em>hacer que cuente.</em>
          </h2>
          <p>
            Abre un regalo para conocer el programa y sus opciones de pago. Compara dos para elegir el que más te convenga.
          </p>
        </header>
        <div className={styles.cards}>
          {programs.map((p, index) => (
            <article
              className={`${styles.card} ${p.featured ? styles.featured : ""}`}
              key={p.id}
              onClick={() => openProgram(p)}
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
              <Price program={p} />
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
                <button className={styles.open} aria-label={`Abrir regalo de ${p.name}`}>ABRIR REGALO →</button>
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
            Mastermind CEFIN y la Membresía CEFIN Total re&uacute;nen visi&oacute;n, formaci&oacute;n y una
            comunidad que avanza contigo.
          </p>
          <div className={styles.highlights}>
            {programs.filter(p => p.featured).map(p => (
              <button key={p.id} className={styles.primary} onClick={() => openProgram(p)}>{p.name} →</button>
            ))}
          </div>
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
            {programs.map(({ id: value, goal: label }) => (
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
          onClick={() => openProgram(recommendation)}
        >
          <p>TE RECOMENDAMOS</p>
          <Gift
            tone={recommendation.tone}
            exclusive={recommendation.featured}
            opening={openingId === recommendation.id}
          />
          <h3>{recommendation.name}</h3>
          <span>{recommendation.focus}</span>
          <Price program={recommendation} />
          <button className={styles.open}>ABRIR REGALO →</button>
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
          <p className={styles.compareIntro}>Selecciona hasta dos programas para comparar su precio, enfoque y objetivo. No es un carrito de compra.</p>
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
              <article key={p.id} onClick={() => openProgram(p)}>
                <Gift tone={p.tone} exclusive={p.featured} opening={openingId === p.id} />
                <p>{p.eyebrow}</p>
                <h3>{p.name}</h3>
                <dl>
                  <div>
                    <dt>ENFOQUE</dt>
                    <dd>{p.focus}</dd>
                  </div>
                  <div>
                    <dt>TIPO</dt>
                    <dd>{p.level}</dd>
                  </div>
                  <div>
                    <dt>OBJETIVO</dt>
                    <dd>{p.goal.replace(/^Quiero /, "")}</dd>
                  </div>
                </dl>
                <Price program={p} />
                <button className={styles.open}>VER OPCIONES DE PAGO →</button>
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
          <summary>¿Qué incluye el precio navideño?<b>+</b></summary>
          <p>El precio de contado está en pesos mexicanos e incluye IVA. Las mensualidades con tarjeta de crédito tienen un costo adicional. Al abrir cada regalo puedes consultar el total a plazos.</p>
        </details>
        <details>
          <summary>¿Dónde se realiza el pago?<b>+</b></summary>
          <p>Completa tu compra en Hotmart. Ahí podrás agregar tu RFC, elegir el método de pago y revisar el importe final antes de confirmar.</p>
        </details>
        <details>
          <summary>
            &iquest;Hasta cu&aacute;ndo est&aacute; vigente la colecci&oacute;n navide&ntilde;a?<b>+</b>
          </summary>
          <p>La selecci&oacute;n especial est&aacute; vigente hasta el 6 de enero de 2027.</p>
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
      <dialog ref={dialog} className={styles.offer} aria-labelledby="offer-title" onClose={() => setSelected(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        {selected && <div className={styles.panel}>
          <button className={styles.close} aria-label="Cerrar regalo" onClick={() => dialog.current?.close()}>×</button>
          <Gift tone={selected.tone} exclusive={selected.featured} opening />
          <h2 id="offer-title">{selected.name}</h2>
          <p>{selected.description}</p>
          <Price program={selected} detail />
          <a className={styles.primary} href={christmasCheckout(selected)}
            onClick={() => trackMetaEvent("InitiateCheckout", {
              content_ids: [new URL(selected.url).pathname.slice(1)],
              content_type: "product", content_name: selected.name,
              currency: META_CURRENCY, value: selected.price,
            })}>CONTINUAR A HOTMART →</a>
          <p>Revisa el total en Hotmart antes de confirmar tu compra.</p>
        </div>}
      </dialog>
    </main>
  );
}
