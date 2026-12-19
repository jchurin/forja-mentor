import type { Lesson, Track } from "../types";
import parteA from "./tailwind/parte-a";
import parteB from "./tailwind/parte-b";
import parteC from "./tailwind/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/tailwind.md. */
const order = [
  // Primeros pasos
  "tailwind-por-que-utilidades",
  "tailwind-instalacion-con-vite",
  "tailwind-espaciado-y-tamanos",
  "tailwind-tipografia",
  "tailwind-color-y-opacidad",
  "tailwind-valores-arbitrarios",
  // Ordenar la pantalla
  "tailwind-flexbox",
  "tailwind-grid",
  "tailwind-posicion-y-capas",
  // Todas las pantallas
  "tailwind-responsive-mobile-first",
  "tailwind-container-queries",
  // Interfaces que reaccionan
  "tailwind-hover-focus-y-estados",
  "tailwind-formularios-y-peer",
  "tailwind-group-has-y-aria",
  // Tu propio diseño
  "tailwind-tokens-con-theme",
  "tailwind-modo-oscuro",
  "tailwind-temas-y-tokens-semanticos",
  "tailwind-utilidades-y-variantes-propias",
  "tailwind-apply-capas-y-plugins",
  // Trabajo en equipo
  "tailwind-componentes-con-variantes",
  "tailwind-sistema-de-diseno",
  // En producción
  "tailwind-accesibilidad-foco-y-contraste",
  "tailwind-clases-dinamicas-y-source",
  "tailwind-en-produccion",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "tailwind",
  title: "Tailwind CSS desde cero",
  description:
    "Aprende a construir interfaces con Tailwind CSS v4 sin experiencia previa: utilidades, layouts, responsive, estados, temas y un sistema de diseño listo para un equipo.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🌊",
  skillIds: ["tailwind"],
  fastTrack: {
    fromSlug: "tailwind-tokens-con-theme",
    note: "Si ya maquetas con utilidades, breakpoints y variantes como hover: (aunque sea en la v3), empieza por @theme: la configuración CSS-first es lo que más cambió en la v4.",
  },
  legacySlugs: {
    "tailwind-filosofia-utility-first-e-instalacion": "tailwind-por-que-utilidades",
    "tailwind-espaciado-tipografia-y-color": "tailwind-espaciado-y-tamanos",
    "tailwind-flexbox-y-grid": "tailwind-flexbox",
    "tailwind-diseno-responsive-y-container-queries": "tailwind-responsive-mobile-first",
    "tailwind-variantes-de-estado": "tailwind-hover-focus-y-estados",
    "tailwind-modo-oscuro-y-temas": "tailwind-modo-oscuro",
    "tailwind-configuracion-css-first-con-theme": "tailwind-tokens-con-theme",
    "tailwind-utilidades-personalizadas-y-apply": "tailwind-utilidades-y-variantes-propias",
    "tailwind-componentes-y-sistemas-de-diseno": "tailwind-componentes-con-variantes",
    "tailwind-accesibilidad": "tailwind-accesibilidad-foco-y-contraste",
    "tailwind-rendimiento-y-buenas-practicas": "tailwind-clases-dinamicas-y-source",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
