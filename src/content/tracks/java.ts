import type { Lesson, Track } from "../types";
import parteA from "./java/parte-a";
import parteB from "./java/parte-b";
import parteC from "./java/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./java/. Plan: docs/curriculum/java.md */
const order = [
  // Primeros pasos
  "java-que-es-y-tu-primer-programa",
  "java-variables-y-tipos",
  "java-strings-y-texto",
  "java-decisiones-y-bucles",
  "java-metodos",
  // Pensar en objetos
  "java-clases-y-objetos",
  "java-interfaces-herencia-y-composicion",
  "java-records-e-igualdad",
  "java-sealed-y-pattern-matching",
  // Trabajar con datos
  "java-colecciones-list-set-map",
  "java-lambdas-y-referencias-a-metodos",
  "java-ordenar-colas-y-mapas-ordenados",
  "java-streams",
  "java-genericos",
  // Proyectos reales
  "java-excepciones",
  "java-archivos-y-try-with-resources",
  "java-maven-gradle-y-dependencias",
  // En producción
  "java-concurrencia-y-estado-compartido",
  "java-hilos-virtuales-y-completablefuture",
  "java-memoria-y-garbage-collection",
  "java-testing-junit-y-mockito",
  "java-rendimiento-medir-y-optimizar",
  "java-seguridad",
  "java-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "java",
  title: "Java desde cero",
  description:
    "Aprende Java sin experiencia previa: de tu primer programa a objetos, colecciones, streams, concurrencia, tests y producción, paso a paso y con práctica.",
  kind: "tecnologia",
  format: "guiado",
  icon: "☕",
  skillIds: ["java"],
  fastTrack: {
    fromSlug: "java-records-e-igualdad",
    note: "Si ya programaste en Java clásico o en otro lenguaje con clases (C#, Kotlin, TypeScript), empieza por records e igualdad: desde ahí aparece el Java moderno con tipos sellados, pattern matching y streams.",
  },
  legacySlugs: {
    "java-jvm-jdk-y-jit": "java-que-es-y-tu-primer-programa",
    "java-tipos-variables-y-control-de-flujo": "java-variables-y-tipos",
    "java-clases-objetos-y-poo": "java-clases-y-objetos",
    "java-maven-gradle-y-estructura-de-proyecto": "java-maven-gradle-y-dependencias",
    "java-interfaces-records-y-sealed": "java-sealed-y-pattern-matching",
    "java-genericos-y-colecciones": "java-colecciones-list-set-map",
    "java-streams-y-lambdas": "java-streams",
    "java-excepciones-e-io": "java-excepciones",
    "java-concurrencia-e-hilos-virtuales": "java-concurrencia-y-estado-compartido",
    "java-testing-junit-5-y-mockito": "java-testing-junit-y-mockito",
    "java-rendimiento-y-seguridad": "java-rendimiento-medir-y-optimizar",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
