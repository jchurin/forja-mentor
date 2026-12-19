import type { Lesson, Track } from "../types";
import parteA from "./swift/parte-a";
import parteB from "./swift/parte-b";
import parteC from "./swift/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./swift/. Plan: docs/curriculum/swift.md */
const order = [
  // Primeros pasos
  "swift-que-es-y-tu-primer-programa",
  "swift-constantes-variables-y-tipos",
  "swift-decisiones-bucles-y-rangos",
  "swift-funciones-y-etiquetas",
  // Valores que pueden faltar
  "swift-opcionales-if-let",
  "swift-guard-y-encadenamiento-opcional",
  // Colecciones y texto
  "swift-arrays-y-sets",
  "swift-diccionarios",
  "swift-closures-map-filter-y-reduce",
  "swift-strings-y-caracteres",
  // Tus propios tipos
  "swift-structs-tipos-de-valor",
  "swift-clases-y-referencias",
  "swift-enums-con-valores-asociados",
  "swift-protocolos-contratos-y-extensiones",
  "swift-genericos-some-y-any",
  // Cuando algo falla
  "swift-errores-throws-y-do-catch",
  "swift-arc-y-ciclos-de-referencias",
  // Concurrencia
  "swift-async-await-y-tareas",
  "swift-actors-y-sendable",
  // Apps con SwiftUI
  "swift-swiftui-vistas-y-estado",
  "swift-swiftui-modelos-y-listas",
  // En producción
  "swift-paquetes-y-testing",
  "swift-seguridad-en-apps",
  "swift-rendimiento-y-publicacion",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "swift",
  title: "Swift desde cero",
  description:
    "Aprende Swift sin experiencia previa en el lenguaje: de tu primer programa a optionals, tipos propios, concurrencia segura, SwiftUI y una app lista para publicar.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🐦",
  skillIds: ["swift"],
  fastTrack: {
    fromSlug: "swift-opcionales-if-let",
    note: "Si ya programas en otro lenguaje, empieza por los optionals: desde ahí aparece lo propio de Swift (ausencia explícita, tipos de valor, enums con datos, protocolos, ARC y concurrencia comprobada por el compilador).",
  },
  legacySlugs: {
    "swift-introduccion-y-herramientas": "swift-que-es-y-tu-primer-programa",
    "swift-opcionales": "swift-opcionales-if-let",
    "swift-structs-clases-y-enums": "swift-structs-tipos-de-valor",
    "swift-protocolos-y-extensiones": "swift-protocolos-contratos-y-extensiones",
    "swift-closures-y-colecciones": "swift-closures-map-filter-y-reduce",
    "swift-manejo-de-errores": "swift-errores-throws-y-do-catch",
    "swift-swiftui-fundamentos": "swift-swiftui-vistas-y-estado",
    "swift-genericos-y-tipos-asociados": "swift-genericos-some-y-any",
    "swift-arc-y-gestion-de-memoria": "swift-arc-y-ciclos-de-referencias",
    "swift-concurrencia-async-await-y-actors": "swift-async-await-y-tareas",
    "swift-testing-y-swift-package-manager": "swift-paquetes-y-testing",
    "swift-seguridad-y-produccion": "swift-seguridad-en-apps",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
