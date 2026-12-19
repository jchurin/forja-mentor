import type { Lesson, Track } from "../types";
import parteA from "./kotlin/parte-a";
import parteB from "./kotlin/parte-b";
import parteC from "./kotlin/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./kotlin/. Plan: docs/curriculum/kotlin.md */
const order = [
  // Primeros pasos
  "kotlin-que-es-y-tu-primer-programa",
  "kotlin-val-var-y-tipos",
  "kotlin-if-when-y-bucles",
  "kotlin-funciones",
  "kotlin-null-safety",
  // Modelar con clases
  "kotlin-clases-y-propiedades",
  "kotlin-data-classes",
  "kotlin-sealed-enum-y-object",
  // Trabajar con datos
  "kotlin-lambdas-y-funciones-de-orden-superior",
  "kotlin-colecciones-list-set-map",
  "kotlin-operaciones-de-colecciones",
  "kotlin-funciones-de-extension",
  "kotlin-scope-functions",
  // Proyectos reales
  "kotlin-errores-y-excepciones",
  "kotlin-genericos-y-varianza",
  "kotlin-gradle-y-dependencias",
  "kotlin-interop-con-java",
  // Concurrencia con coroutines
  "kotlin-coroutines-suspend-launch-async",
  "kotlin-concurrencia-estructurada-y-cancelacion",
  "kotlin-flow-y-stateflow",
  // En producción
  "kotlin-testing-con-kotlin-test-y-mockk",
  "kotlin-seguridad",
  "kotlin-rendimiento-y-secuencias",
  "kotlin-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "kotlin",
  title: "Kotlin desde cero",
  description:
    "Aprende Kotlin sin experiencia previa: de tu primer programa a null safety, clases, colecciones, coroutines, tests y producción, paso a paso y con práctica.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🟣",
  skillIds: ["kotlin"],
  fastTrack: {
    fromSlug: "kotlin-null-safety",
    note: "Si ya programaste en Java, C# o TypeScript, empieza por null safety: la sintaxis básica se entiende sola y desde ahí aparece lo que hace distinto a Kotlin (tipos anulables, data classes, sealed, colecciones funcionales y coroutines).",
  },
  legacySlugs: {
    "kotlin-introduccion-y-herramientas": "kotlin-que-es-y-tu-primer-programa",
    "kotlin-tipos-y-null-safety": "kotlin-null-safety",
    "kotlin-funciones-lambdas-y-extensiones": "kotlin-lambdas-y-funciones-de-orden-superior",
    "kotlin-clases-data-sealed-y-object": "kotlin-clases-y-propiedades",
    "kotlin-colecciones-y-secuencias": "kotlin-colecciones-list-set-map",
    "kotlin-scope-functions-y-excepciones": "kotlin-scope-functions",
    "kotlin-interop-java-y-gradle-kotlin-dsl": "kotlin-interop-con-java",
    "kotlin-coroutines-y-flow": "kotlin-coroutines-suspend-launch-async",
    "kotlin-rendimiento-e-internals": "kotlin-rendimiento-y-secuencias",
    "kotlin-seguridad-y-produccion-ktor-android": "kotlin-seguridad",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
