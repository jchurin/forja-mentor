import type { Lesson, Track } from "../types";
import parteA from "./typescript/parte-a";
import parteB from "./typescript/parte-b";
import parteC from "./typescript/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/typescript.md */
const order = [
  // Primeros pasos
  "typescript-que-es-y-por-que",
  "typescript-tu-primer-proyecto",
  "typescript-tipos-basicos-e-inferencia",
  "typescript-funciones-tipadas",
  // Modelar datos
  "typescript-objetos-e-interfaces",
  "typescript-uniones-y-literales",
  "typescript-narrowing",
  "typescript-uniones-discriminadas",
  "typescript-any-unknown-y-aserciones",
  // Código reutilizable
  "typescript-genericos",
  "typescript-utility-types",
  "typescript-clases",
  "typescript-modulos-e-import-type",
  "typescript-archivos-de-declaracion",
  // Tipos avanzados
  "typescript-tipos-mapeados",
  "typescript-tipos-condicionales",
  "typescript-template-literal-types",
  "typescript-errores-como-valores-result",
  "typescript-branded-types",
  "typescript-maquinas-de-estado",
  // En producción
  "typescript-tsconfig-estricto",
  "typescript-validacion-en-runtime",
  "typescript-testing-y-ci",
  "typescript-migrar-desde-javascript",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "typescript",
  title: "TypeScript desde cero",
  description:
    "Aprende TypeScript sin experiencia previa: tipos, interfaces, uniones y genéricos, hasta validación, configuración estricta, testing y migración de proyectos reales.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🔷",
  skillIds: ["typescript"],
  fastTrack: {
    fromSlug: "typescript-genericos",
    note: "Si ya escribes TypeScript con interfaces, uniones y narrowing en el día a día, empieza por genéricos: desde ahí la ruta cubre módulos, tipos avanzados, patrones de diseño y producción.",
  },
  legacySlugs: {
    "typescript-por-que-y-tipos-basicos": "typescript-que-es-y-por-que",
    "typescript-inferencia-funciones-y-literales": "typescript-tipos-basicos-e-inferencia",
    "typescript-objetos-interfaces-y-clases": "typescript-objetos-e-interfaces",
    "typescript-uniones-narrowing-tipos-discriminados": "typescript-uniones-discriminadas",
    "typescript-genericos-y-utility-types": "typescript-genericos",
    "typescript-modulos-y-archivos-de-declaracion": "typescript-modulos-e-import-type",
    "typescript-tsconfig-y-modo-estricto": "typescript-tsconfig-estricto",
    "typescript-tipos-mapeados-condicionales-y-template-literals": "typescript-tipos-mapeados",
    "typescript-patrones-avanzados-de-diseno-con-tipos": "typescript-branded-types",
    "typescript-apis-type-safe-y-validacion-en-runtime": "typescript-validacion-en-runtime",
    "typescript-migrar-javascript-y-testing-de-tipos": "typescript-migrar-desde-javascript",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
