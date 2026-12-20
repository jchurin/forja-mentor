import type { Lesson, Track } from "../types";
import parteA from "./cpp/parte-a";
import parteB from "./cpp/parte-b";
import parteC from "./cpp/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/cpp.md. Cada lección vive en uno de los archivos de ./cpp/. */
const order = [
  // Primeros pasos
  "cpp-que-es-y-tu-primer-programa",
  "cpp-variables-tipos-e-inicializacion",
  "cpp-decisiones-bucles-y-entrada",
  "cpp-funciones-referencias-y-const",
  "cpp-archivos-headers-y-enlazado",
  // La biblioteca estándar
  "cpp-vector-y-string",
  "cpp-mapas-sets-y-otros-contenedores",
  "cpp-algoritmos-y-lambdas",
  // Objetos y recursos
  "cpp-clases-y-encapsulamiento",
  "cpp-raii-y-destructores",
  "cpp-punteros-y-memoria-dinamica",
  "cpp-punteros-inteligentes",
  "cpp-copia-movimiento-y-regla-de-cero",
  "cpp-herencia-y-polimorfismo",
  // Código genérico y errores
  "cpp-templates-y-concepts",
  "cpp-errores-excepciones-optional-expected",
  // Concurrencia
  "cpp-hilos-y-mutex",
  "cpp-atomics-y-condition-variables",
  // En producción
  "cpp-comportamiento-indefinido",
  "cpp-cmake-y-dependencias",
  "cpp-testing-con-googletest",
  "cpp-sanitizers-y-seguridad",
  "cpp-rendimiento-medir-y-optimizar",
  "cpp-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "cpp",
  title: "C++ desde cero",
  description:
    "Aprende C++ moderno sin experiencia previa: de tu primer programa a clases, memoria, la biblioteca estándar, concurrencia, tests y producción, paso a paso.",
  kind: "tecnologia",
  format: "guiado",
  icon: "⚙️",
  skillIds: ["cpp"],
  fastTrack: {
    fromSlug: "cpp-raii-y-destructores",
    note: "Si ya programaste en C o en C++ anterior a C++11, empieza por RAII: desde ahí aparece lo que define al C++ moderno (punteros inteligentes, movimiento, concepts, std::expected, std::jthread).",
  },
  legacySlugs: {
    "cpp-modelo-de-compilacion": "cpp-archivos-headers-y-enlazado",
    "cpp-tipos-referencias-y-const": "cpp-funciones-referencias-y-const",
    "cpp-clases-raii-regla-de-cero": "cpp-raii-y-destructores",
    "cpp-move-semantics": "cpp-copia-movimiento-y-regla-de-cero",
    "cpp-stl-contenedores-algoritmos-rangos": "cpp-vector-y-string",
    "cpp-lambdas-y-manejo-de-errores": "cpp-errores-excepciones-optional-expected",
    "cpp-concurrencia-threads-atomics-mutex": "cpp-hilos-y-mutex",
    "cpp-modelo-de-memoria-y-comportamiento-indefinido": "cpp-comportamiento-indefinido",
    "cpp-cmake-y-testing": "cpp-cmake-y-dependencias",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
