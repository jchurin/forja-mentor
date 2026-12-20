import type { Lesson, Track } from "../types";
import parteA from "./sqlite/parte-a";
import parteB from "./sqlite/parte-b";
import parteC from "./sqlite/parte-c";
import parteD from "./sqlite/parte-d";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./sqlite/. Plan: docs/curriculum/sqlite.md */
const order = [
  // Primeros pasos
  "sqlite-que-es-una-base-embebida",
  "sqlite-tu-primera-base-con-la-cli",
  "sqlite-cuando-usarla-y-cuando-no",
  // Diseñar tablas
  "sqlite-tipos-y-afinidad",
  "sqlite-tablas-strict-y-restricciones",
  "sqlite-rowid-y-claves-primarias",
  "sqlite-without-rowid-y-claves-naturales",
  // Desde tu aplicación
  "sqlite-desde-python-y-node",
  "sqlite-pragmas-y-claves-foraneas",
  "sqlite-migraciones-con-user-version",
  "sqlite-en-movil-navegador-y-edge",
  // Transacciones y concurrencia
  "sqlite-transacciones-y-autocommit",
  "sqlite-modo-wal",
  "sqlite-un-escritor-a-la-vez",
  // Consultas rápidas y datos flexibles
  "sqlite-indices-y-explain-query-plan",
  "sqlite-indices-parciales-expresion-y-cobertura",
  "sqlite-json-extraer-e-indexar",
  "sqlite-json-each-y-construir-documentos",
  "sqlite-busqueda-de-texto-con-fts5",
  // En producción
  "sqlite-testing-con-bases-en-memoria",
  "sqlite-seguridad",
  "sqlite-rendimiento-y-limites",
  "sqlite-backups-y-replicacion",
  "sqlite-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC, ...parteD].map((l) => [l.slug, l]));

const track: Track = {
  slug: "sqlite",
  title: "SQLite desde cero",
  description:
    "Aprende SQLite sin experiencia previa: la base de datos en un archivo que usan móviles, apps y servidores. De tu primera tabla a WAL, JSON, búsqueda y producción.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🪶",
  skillIds: ["sqlite"],
  fastTrack: {
    fromSlug: "sqlite-pragmas-y-claves-foraneas",
    note: "Si ya usaste SQLite desde una app y conoces tablas, claves primarias y consultas, empieza por la configuración de cada conexión: desde ahí aparece lo que separa un uso casual de uno profesional.",
  },
  legacySlugs: {
    "sqlite-arquitectura-embebida": "sqlite-que-es-una-base-embebida",
    "sqlite-tipos-afinidad-y-tablas-strict": "sqlite-tipos-y-afinidad",
    "sqlite-rowid-claves-y-without-rowid": "sqlite-rowid-y-claves-primarias",
    "sqlite-en-aplicaciones-movil-edge-y-tests": "sqlite-en-movil-navegador-y-edge",
    "sqlite-transacciones-y-modo-wal": "sqlite-modo-wal",
    "sqlite-pragmas-esenciales": "sqlite-pragmas-y-claves-foraneas",
    "sqlite-funciones-json": "sqlite-json-extraer-e-indexar",
    "sqlite-busqueda-de-texto-completo-fts5": "sqlite-busqueda-de-texto-con-fts5",
    "sqlite-concurrencia-y-limites": "sqlite-un-escritor-a-la-vez",
    "sqlite-backups-replicacion-y-operacion": "sqlite-backups-y-replicacion",
    "sqlite-seguridad-y-buenas-practicas": "sqlite-seguridad",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
