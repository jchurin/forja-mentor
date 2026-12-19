import type { Lesson, Track } from "../types";
import parteA from "./dart/parte-a";
import parteB from "./dart/parte-b";
import parteC from "./dart/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./dart/. Plan: docs/curriculum/dart.md */
const order = [
  // Primeros pasos
  "dart-que-es-y-tu-primer-programa",
  "dart-variables-y-tipos",
  "dart-null-safety",
  "dart-decisiones-bucles-y-texto",
  // Funciones y colecciones
  "dart-funciones-y-parametros",
  "dart-funciones-como-valores-y-closures",
  "dart-list-set-y-map",
  "dart-transformar-colecciones",
  // Tus propios tipos
  "dart-clases-y-constructores",
  "dart-igualdad-const-y-factory",
  "dart-herencia-interfaces-y-mixins",
  "dart-extensiones-y-extension-types",
  "dart-genericos",
  // Dart 3 moderno
  "dart-records",
  "dart-patrones-y-switch",
  "dart-enums-y-sealed-classes",
  // Errores y asincronía
  "dart-excepciones",
  "dart-futures-y-async-await",
  "dart-streams",
  "dart-isolates",
  // En producción
  "dart-paquetes-pub-y-lints",
  "dart-testing",
  "dart-compilacion-y-rendimiento",
  "dart-seguridad-y-produccion",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "dart",
  title: "Dart desde cero",
  description:
    "Aprende Dart sin experiencia previa en el lenguaje: de tu primer programa a null safety, clases, records, patrones, async e isolates, listo para Flutter y producción.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🎯",
  skillIds: ["dart"],
  fastTrack: {
    fromSlug: "dart-null-safety",
    note: "Si ya programas en otro lenguaje tipado (Java, Kotlin, C#, TypeScript), empieza por null safety: desde ahí aparece lo propio de Dart (parámetros con nombre, collection if/for, mixins, records, patrones, sealed classes e isolates).",
  },
  legacySlugs: {
    "dart-tipos-y-null-safety": "dart-null-safety",
    "dart-funciones-y-closures": "dart-funciones-y-parametros",
    "dart-colecciones": "dart-list-set-y-map",
    "dart-clases-mixins-y-extensiones": "dart-clases-y-constructores",
    "dart-records-y-patrones": "dart-patrones-y-switch",
    "dart-sealed-classes": "dart-enums-y-sealed-classes",
    "dart-async-future-y-stream": "dart-futures-y-async-await",
    "dart-isolates-y-concurrencia": "dart-isolates",
    "dart-genericos-extension-types-y-rendimiento": "dart-genericos",
    "dart-paquetes-pub-y-testing": "dart-testing",
    "dart-flutter-y-produccion": "dart-seguridad-y-produccion",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
