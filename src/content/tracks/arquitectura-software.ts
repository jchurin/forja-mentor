import type { Lesson, Track } from "../types";
import parteA from "./arquitectura-software/parte-a";
import parteB from "./arquitectura-software/parte-b";
import parteC from "./arquitectura-software/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./arquitectura-software/. */
const order = [
  // Primeros pasos
  "arquitectura-que-es-la-arquitectura",
  "arquitectura-acoplamiento-y-cohesion",
  // Principios SOLID
  "arquitectura-responsabilidad-unica",
  "arquitectura-abierto-cerrado",
  "arquitectura-sustitucion-de-liskov",
  "arquitectura-segregacion-de-interfaces",
  "arquitectura-inversion-de-dependencias",
  // Patrones de diseño
  "arquitectura-patron-strategy-y-factory",
  "arquitectura-patron-adapter-y-decorator",
  "arquitectura-patron-observer-y-eventos",
  "arquitectura-patron-repository",
  // Organizar una aplicación
  "arquitectura-capas-de-una-aplicacion",
  "arquitectura-hexagonal-puertos-y-adaptadores",
  "arquitectura-raiz-de-composicion",
  "arquitectura-modelar-el-dominio",
  // Cuando el sistema crece
  "arquitectura-monolito-modular",
  "arquitectura-microservicios-y-sus-costos",
  // En un equipo real
  "arquitectura-testear-la-arquitectura",
  "arquitectura-seguridad-fronteras-de-confianza",
  "arquitectura-rendimiento-y-abstracciones",
  "arquitectura-decisiones-y-adr",
  "arquitectura-errores-comunes-y-evolucion",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "arquitectura-de-software",
  title: "Arquitectura de software desde cero",
  description:
    "Aprende a organizar código que se pueda cambiar sin miedo: acoplamiento, SOLID, patrones de diseño, capas, arquitectura hexagonal, monolitos y microservicios.",
  kind: "diseno-sistemas",
  format: "guiado",
  icon: "🏛️",
  skillIds: ["arquitectura"],
  fastTrack: {
    fromSlug: "arquitectura-capas-de-una-aplicacion",
    note: "Si ya aplicas SOLID y conoces Strategy, Adapter o Repository, empieza por las capas: desde ahí se arma la estructura completa de una aplicación y siguen las decisiones de equipo y de producción.",
  },
  legacySlugs: {
    "principios-solid-con-ejemplos": "arquitectura-responsabilidad-unica",
    "arquitectura-en-capas-y-arquitectura-limpia": "arquitectura-hexagonal-puertos-y-adaptadores",
    "patrones-de-diseno-que-si-vas-a-usar": "arquitectura-patron-strategy-y-factory",
    "monolito-vs-microservicios": "arquitectura-monolito-modular",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
