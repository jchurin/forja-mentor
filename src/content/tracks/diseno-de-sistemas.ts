import type { Lesson, Track } from "../types";
import parteA from "./diseno-de-sistemas/parte-a";
import parteB from "./diseno-de-sistemas/parte-b";
import parteC from "./diseno-de-sistemas/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./diseno-de-sistemas/. Plan: docs/curriculum/diseno-de-sistemas.md */
const order = [
  // Primeros pasos: pensar como diseñador
  "diseno-sistemas-que-es-disenar-un-sistema",
  "diseno-sistemas-requisitos-y-alcance",
  "diseno-sistemas-estimaciones-de-capacidad",
  "diseno-sistemas-latencia-y-percentiles",
  "diseno-sistemas-disponibilidad-y-puntos-de-falla",
  // Escalar la aplicación
  "diseno-sistemas-escalado-vertical-y-horizontal",
  "diseno-sistemas-balanceo-de-carga",
  "diseno-sistemas-cache-cache-aside",
  "diseno-sistemas-invalidacion-de-cache",
  "diseno-sistemas-cdn-y-archivos-estaticos",
  // Datos a escala
  "diseno-sistemas-elegir-la-base-de-datos",
  "diseno-sistemas-replicacion",
  "diseno-sistemas-particionado",
  "diseno-sistemas-cap-y-consistencia",
  // Comunicación entre servicios
  "diseno-sistemas-disenar-la-api",
  "diseno-sistemas-colas-y-eventos",
  "diseno-sistemas-entrega-e-idempotencia",
  // En producción
  "diseno-sistemas-resiliencia",
  "diseno-sistemas-observabilidad",
  "diseno-sistemas-seguridad-en-el-diseno",
  "diseno-sistemas-pruebas-de-carga-y-despliegues",
  "diseno-sistemas-caso-practico-acortador-de-urls",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "diseno-de-sistemas",
  title: "Diseño de sistemas desde cero",
  description:
    "Aprende a diseñar sistemas que aguantan millones de usuarios: requisitos, estimaciones, caché, bases de datos distribuidas, colas y producción, paso a paso.",
  kind: "diseno-sistemas",
  format: "guiado",
  icon: "🧩",
  skillIds: ["diseno-sistemas"],
  fastTrack: {
    fromSlug: "diseno-sistemas-elegir-la-base-de-datos",
    note: "Si ya trabajaste con servidores detrás de un balanceador y usaste caché, empieza por elegir la base de datos: desde ahí se ven datos distribuidos, consistencia, colas y producción.",
  },
  legacySlugs: {
    "diseno-de-sistemas-como-abordar-un-problema": "diseno-sistemas-que-es-disenar-un-sistema",
    "diseno-de-sistemas-escalabilidad-y-balanceo-de-carga": "diseno-sistemas-escalado-vertical-y-horizontal",
    "diseno-de-sistemas-cache": "diseno-sistemas-cache-cache-aside",
    "diseno-de-sistemas-bases-de-datos-a-escala": "diseno-sistemas-replicacion",
    "diseno-de-sistemas-colas-y-eventos": "diseno-sistemas-colas-y-eventos",
    "diseno-de-sistemas-caso-practico-acortador-de-urls": "diseno-sistemas-caso-practico-acortador-de-urls",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
