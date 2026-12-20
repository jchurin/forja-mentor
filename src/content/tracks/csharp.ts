import type { Lesson, Track } from "../types";
import parteA from "./csharp/parte-a";
import parteB from "./csharp/parte-b";
import parteC from "./csharp/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./csharp/. Plan: docs/curriculum/csharp.md */
const order = [
  // Primeros pasos
  "csharp-que-es-y-tu-primer-programa",
  "csharp-variables-y-tipos",
  "csharp-decisiones-y-bucles",
  "csharp-metodos",
  "csharp-arrays-y-listas",
  // Modelar datos
  "csharp-clases-y-objetos",
  "csharp-valor-y-referencia",
  "csharp-records-y-structs",
  "csharp-herencia-e-interfaces",
  "csharp-null-y-tipos-anulables",
  "csharp-pattern-matching",
  // Colecciones y LINQ
  "csharp-diccionarios-y-conjuntos",
  "csharp-genericos",
  "csharp-delegados-y-lambdas",
  "csharp-linq-primeros-pasos",
  "csharp-linq-ejecucion-diferida",
  // Programas robustos
  "csharp-excepciones",
  "csharp-using-y-recursos",
  "csharp-async-await-y-tasks",
  "csharp-cancelacion-y-concurrencia",
  // En producción
  "csharp-testing-con-xunit",
  "csharp-rendimiento-y-memoria",
  "csharp-seguridad",
  "csharp-del-codigo-a-produccion",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "csharp",
  title: "C# desde cero",
  description:
    "Aprende C# y .NET sin experiencia previa: de tu primer programa a clases, LINQ, async, tests, seguridad y despliegue, paso a paso y con práctica.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🟣",
  skillIds: ["csharp"],
  fastTrack: {
    fromSlug: "csharp-valor-y-referencia",
    note: "Si ya programas en otro lenguaje y conoces variables, bucles, métodos, listas y clases, empieza por tipos de valor y de referencia: desde ahí aparece lo propio de C#.",
  },
  legacySlugs: {
    "csharp-clr-y-sistema-de-tipos": "csharp-valor-y-referencia",
    "csharp-clases-structs-y-records": "csharp-records-y-structs",
    "csharp-genericos-y-colecciones": "csharp-genericos",
    "csharp-linq-a-fondo": "csharp-linq-ejecucion-diferida",
    "csharp-delegados-lambdas-y-eventos": "csharp-delegados-y-lambdas",
    "csharp-pattern-matching-y-nullable": "csharp-pattern-matching",
    "csharp-excepciones-e-idisposable": "csharp-excepciones",
    "csharp-span-memoria-y-rendimiento": "csharp-rendimiento-y-memoria",
    "csharp-seguridad-y-buenas-practicas": "csharp-seguridad",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
