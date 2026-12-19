import type { Lesson, Track } from "../types";
import parteA from "./go/parte-a";
import parteB from "./go/parte-b";
import parteC from "./go/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./go/. Plan: docs/curriculum/go.md */
const order = [
  // Primeros pasos
  "go-que-es-y-tu-primer-programa",
  "go-modulos-y-paquetes",
  "go-variables-tipos-y-valor-cero",
  "go-decisiones-bucles-y-funciones",
  // Colecciones y texto
  "go-strings-bytes-y-runas",
  "go-slices-len-cap-y-append",
  "go-mapas",
  // Tus propios tipos
  "go-structs-y-metodos",
  "go-punteros-y-receptores",
  "go-interfaces-implicitas",
  "go-composicion-con-embedding",
  "go-genericos-e-iteradores",
  // Cuando algo falla
  "go-errores-como-valores-y-defer",
  "go-envolver-errores-is-y-as",
  // Concurrencia
  "go-goroutines-y-waitgroup",
  "go-canales-y-select",
  "go-mutex-atomicos-y-data-races",
  "go-context-cancelacion-y-plazos",
  // En producción
  "go-api-http-con-net-http",
  "go-middlewares-timeouts-y-apagado",
  "go-testing-tablas-httptest-y-fuzzing",
  "go-rendimiento-benchmarks-y-pprof",
  "go-seguridad",
  "go-del-codigo-a-produccion",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "go",
  title: "Go desde cero",
  description:
    "Aprende Go sin experiencia previa en el lenguaje: de tu primer programa a interfaces, errores, concurrencia y una API lista para producción, paso a paso.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🐹",
  skillIds: ["go"],
  fastTrack: {
    fromSlug: "go-slices-len-cap-y-append",
    note: "Si ya programas en otro lenguaje y tienes Go instalado, empieza por slices: desde ahí aparece lo propio de Go (aliasing, valor cero, interfaces implícitas, errores como valores y concurrencia).",
  },
  legacySlugs: {
    "go-toolchain-y-modulos": "go-modulos-y-paquetes",
    "go-tipos-variables-y-funciones": "go-variables-tipos-y-valor-cero",
    "go-slices-y-mapas-por-dentro": "go-slices-len-cap-y-append",
    "go-structs-metodos-y-punteros": "go-structs-y-metodos",
    "go-interfaces-y-embedding": "go-interfaces-implicitas",
    "go-manejo-de-errores": "go-errores-como-valores-y-defer",
    "go-servicios-http-con-net-http": "go-api-http-con-net-http",
    "go-goroutines-canales-y-select": "go-goroutines-y-waitgroup",
    "go-sync-y-context": "go-mutex-atomicos-y-data-races",
    "go-testing-benchmarks-fuzzing-y-pprof": "go-testing-tablas-httptest-y-fuzzing",
    "go-seguridad-y-produccion": "go-seguridad",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
