import type { Lesson, Track } from "../types";
import parteA from "./sql-bases-de-datos/parte-a";
import parteB from "./sql-bases-de-datos/parte-b";
import parteC from "./sql-bases-de-datos/parte-c";

/**
 * Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./sql-bases-de-datos/.
 * Plan: docs/curriculum/sql-y-bases-de-datos-relacionales.md
 */
const order = [
  // Primeros pasos
  "sql-que-es-una-base-de-datos-relacional",
  "sql-select-where-y-order-by",
  "sql-null-el-valor-desconocido",
  // Diseñar tablas
  "sql-crear-tablas-tipos-y-claves",
  "sql-relaciones-y-claves-foraneas",
  "sql-normalizacion-un-hecho-un-lugar",
  // Combinar y resumir
  "sql-inner-join-combinar-tablas",
  "sql-left-join-y-filas-sin-pareja",
  "sql-group-by-y-agregaciones",
  "sql-having-y-agregacion-condicional",
  // Preguntas más difíciles
  "sql-subconsultas-y-ctes",
  "sql-exists-y-anti-joins",
  "sql-cte-recursivas-y-jerarquias",
  "sql-funciones-de-ventana-rankings",
  "sql-lag-lead-y-acumulados",
  // Cambiar datos sin romper nada
  "sql-insert-update-delete",
  "sql-upsert-insertar-o-actualizar",
  "sql-transacciones-y-acid",
  "sql-concurrencia-y-bloqueos",
  // En producción
  "sql-indices-como-funcionan",
  "sql-planes-de-ejecucion-y-rendimiento",
  "sql-vistas-procedimientos-y-triggers",
  "sql-inyeccion-sql-y-seguridad",
  "sql-migraciones-y-testing-en-equipo",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "sql-y-bases-de-datos-relacionales",
  title: "SQL y bases de datos relacionales desde cero",
  description:
    "Aprende SQL sin experiencia previa: diseña tablas, responde preguntas reales con consultas y lleva tu base a producción rápida, consistente y segura.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🗄️",
  skillIds: ["sql"],
  fastTrack: {
    fromSlug: "sql-subconsultas-y-ctes",
    note: "Si ya escribes SELECT con JOIN y GROUP BY sin dudar, empieza por las consultas de varios pasos: desde ahí vienen CTEs, funciones de ventana, transacciones y todo lo de producción.",
  },
  legacySlugs: {
    "sql-modelo-relacional-y-normalizacion": "sql-normalizacion-un-hecho-un-lugar",
    "sql-select-filtrado-y-ordenamiento": "sql-select-where-y-order-by",
    "sql-joins-todos-los-tipos": "sql-left-join-y-filas-sin-pareja",
    "sql-consultas-joins-y-agregaciones": "sql-group-by-y-agregaciones",
    "sql-subconsultas-y-cte-recursivas": "sql-subconsultas-y-ctes",
    "sql-funciones-de-ventana": "sql-funciones-de-ventana-rankings",
    "sql-dml-y-restricciones": "sql-insert-update-delete",
    "sql-indices-y-planes-de-ejecucion": "sql-indices-como-funcionan",
    "sql-indices-transacciones-y-aislamiento": "sql-concurrencia-y-bloqueos",
    "sql-patrones-de-modelado-y-migraciones": "sql-migraciones-y-testing-en-equipo",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
