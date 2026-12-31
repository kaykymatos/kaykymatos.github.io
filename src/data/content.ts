import type { StaticImageData } from "next/image";
import eestock from "@/assets/projects/eestock.png";
import simuleinvest from "@/assets/projects/simuleinvest.webp";
import structbill from "@/assets/projects/structbill.webp";
import type { Locale } from "./translations";

export const links = {
  github: "https://github.com/kaykymatos",
  linkedin: "https://www.linkedin.com/in/kayky-matos-santana-0911991a6/",
  linktree: "https://linktr.ee/kaykymatos",
};

/** Career spans on a year axis. Boundaries without a month sit on 1 January. */
export const axis = { start: 2021, end: 2027 };

/** Same order as `translations.*.experience.entries` (newest first). */
export const roles = [
  {
    id: "cit",
    company: "CI&T",
    from: 2025.5,
    to: axis.end,
    stack: ["C#", ".NET", "RabbitMQ", "Redis", "Docker", "xUnit", "Git"],
  },
  { id: "senior", company: "Senior Sistemas S/A", from: 2022, to: 2025.5, stack: [] },
  { id: "tecklink", company: "Tecklink", from: 2021, to: 2022, stack: [] },
];

/** `entry` points into `translations.*.projects.entries`. */
export const projects: {
  id: "structbill" | "simuleinvest" | "eestock";
  entry: number;
  title: string;
  image: StaticImageData;
  fit: "cover" | "contain";
  tech: string[];
  demo: string | null;
  github: string | null;
}[] = [
  {
    id: "structbill",
    entry: 2,
    title: "StructBill",
    image: structbill,
    fit: "cover",
    tech: ["React", "TypeScript", "C#", ".NET", "QuestPDF"],
    demo: "https://structbill.onrender.com/",
    github: null,
  },
  {
    id: "simuleinvest",
    entry: 1,
    title: "SimuleInvest",
    image: simuleinvest,
    fit: "cover",
    tech: ["Angular", "TypeScript"],
    demo: "https://simuleinvest.onrender.com/",
    github: null,
  },
  {
    id: "eestock",
    entry: 0,
    title: "E-ESTOCK",
    image: eestock,
    fit: "contain",
    tech: ["ASP.NET Core", "C#", "SQL Server", "Bootstrap"],
    demo: null,
    github: "https://github.com/kaykymatos/TCC",
  },
];

/** Where each skill was used, only where the portfolio's own text says so. */
export const usedIn: Record<string, string[]> = {
  "React + TypeScript": ["StructBill"],
  "Angular + TypeScript": ["SimuleInvest"],
  Bootstrap: ["E-ESTOCK"],
  "C#": ["CI&T", "StructBill", "E-ESTOCK"],
  Git: ["CI&T"],
  Docker: ["CI&T"],
  Redis: ["CI&T"],
  RabbitMQ: ["CI&T"],
};

export const ui = {
  pt: {
    skip: "Pular para o conteúdo",
    theme: "Alternar tema claro e escuro",
    statement: "Construo o que acontece entre a requisição e a resposta.",
    now: "Agora",
    nowRole: "Analista de Sistemas Pleno na CI&T",
    today: "hoje",
    timeline: "Linha do tempo da carreira",
    stack: "Tecnologias",
    flowLabel: "Fluxo",
    flows: {
      structbill: ["Entrada", "Validação", "Descontos e taxas", "QuestPDF", "PDF"],
      simuleinvest: ["Parâmetros", "Cálculo", "Evolução do investimento"],
      eestock: ["View", "Controller", "Model", "SQL Server"],
    },
    wake: "A demo pode levar alguns segundos para iniciar.",
    usedIn: "Usado em",
    closing: "Vamos conversar.",
    backToTop: "Voltar ao topo",
  },
  en: {
    skip: "Skip to content",
    theme: "Toggle light and dark theme",
    statement: "I build what happens between the request and the response.",
    now: "Now",
    nowRole: "Mid-level Systems Analyst at CI&T",
    today: "today",
    timeline: "Career timeline",
    stack: "Technologies",
    flowLabel: "Flow",
    flows: {
      structbill: ["Input", "Validation", "Discounts and fees", "QuestPDF", "PDF"],
      simuleinvest: ["Parameters", "Calculation", "Investment growth"],
      eestock: ["View", "Controller", "Model", "SQL Server"],
    },
    wake: "The demo may take a few seconds to start.",
    usedIn: "Used in",
    closing: "Let's talk.",
    backToTop: "Back to top",
  },
  es: {
    skip: "Saltar al contenido",
    theme: "Alternar tema claro y oscuro",
    statement: "Construyo lo que ocurre entre la petición y la respuesta.",
    now: "Ahora",
    nowRole: "Analista de Sistemas Semi Senior en CI&T",
    today: "hoy",
    timeline: "Cronología profesional",
    stack: "Tecnologías",
    flowLabel: "Flujo",
    flows: {
      structbill: ["Entrada", "Validación", "Descuentos y tarifas", "QuestPDF", "PDF"],
      simuleinvest: ["Parámetros", "Cálculo", "Evolución de la inversión"],
      eestock: ["View", "Controller", "Model", "SQL Server"],
    },
    wake: "La demo puede tardar unos segundos en iniciar.",
    usedIn: "Usado en",
    closing: "Hablemos.",
    backToTop: "Volver arriba",
  },
} satisfies Record<Locale, unknown>;
