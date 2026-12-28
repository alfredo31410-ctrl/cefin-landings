export type Program = {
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

export const programs: Program[] = [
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
