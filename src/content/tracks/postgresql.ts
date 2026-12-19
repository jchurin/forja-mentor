import type { Lesson, Track } from "../types";
import parteA from "./postgresql/parte-a";
import parteB from "./postgresql/parte-b";
import parteC from "./postgresql/parte-c";

/**
 * Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./postgresql/.
 * Plan: docs/curriculum/postgresql.md
 */
const order = [
  // Primeros pasos
  "postgresql-que-es-y-por-que-elegirlo",
  "postgresql-instalar-con-docker-y-psql",
  "postgresql-bases-esquemas-y-tablas",
  // Diseñar tablas que no se rompen
  "postgresql-tipos-de-datos-esenciales",
  "postgresql-restricciones-que-protegen-tus-datos",
  "postgresql-jsonb-datos-flexibles",
  "postgresql-arrays-rangos-y-extensiones",
  // Consultar y modificar datos
  "postgresql-joins-y-agregaciones",
  "postgresql-insert-returning-y-upsert",
  "postgresql-ctes-y-consultas-recursivas",
  "postgresql-funciones-de-ventana-y-distinct-on",
  // Rápido aunque crezca
  "postgresql-por-dentro-procesos-memoria-y-wal",
  "postgresql-indices-btree",
  "postgresql-indices-gin-gist-brin-y-parciales",
  "postgresql-explain-analyze-leer-planes",
  // Muchos usuarios a la vez
  "postgresql-transacciones-y-aislamiento",
  "postgresql-mvcc-y-vacuum",
  "postgresql-bloqueos-y-migraciones-sin-caidas",
  // En producción
  "postgresql-roles-permisos-y-acceso",
  "postgresql-row-level-security",
  "postgresql-conexiones-y-pgbouncer",
  "postgresql-backups-y-replicas",
  "postgresql-particionamiento-de-tablas-grandes",
  "postgresql-tests-migraciones-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "postgresql",
  title: "PostgreSQL desde cero",
  description:
    "Aprende PostgreSQL sin experiencia previa: instálalo, diseña tablas sólidas, consulta con soltura y llévalo a producción rápido, seguro y sin perder datos.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🐘",
  skillIds: ["postgresql"],
  fastTrack: {
    fromSlug: "postgresql-por-dentro-procesos-memoria-y-wal",
    note: "Si ya usas PostgreSQL a diario y escribes JOIN, GROUP BY y CTEs sin dudar, empieza por cómo funciona por dentro: desde ahí vienen índices, planes, concurrencia, VACUUM, seguridad, pooling y backups.",
  },
  legacySlugs: {
    "postgresql-arquitectura-procesos-y-wal": "postgresql-por-dentro-procesos-memoria-y-wal",
    "postgresql-tipos-de-datos-jsonb-arrays-rangos": "postgresql-tipos-de-datos-esenciales",
    "postgresql-restricciones-e-integridad": "postgresql-restricciones-que-protegen-tus-datos",
    "postgresql-indices-btree-gin-gist-brin": "postgresql-indices-btree",
    "postgresql-explain-analyze-planes": "postgresql-explain-analyze-leer-planes",
    "postgresql-ctes-y-funciones-de-ventana": "postgresql-ctes-y-consultas-recursivas",
    "postgresql-transacciones-y-niveles-de-aislamiento": "postgresql-transacciones-y-aislamiento",
    "postgresql-bloqueos-y-concurrencia": "postgresql-bloqueos-y-migraciones-sin-caidas",
    "postgresql-particionamiento-y-extensiones": "postgresql-particionamiento-de-tablas-grandes",
    "postgresql-replicacion-y-backups": "postgresql-backups-y-replicas",
    "postgresql-seguridad-roles-rls-y-pooling": "postgresql-roles-permisos-y-acceso",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
