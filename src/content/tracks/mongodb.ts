import type { Lesson, Track } from "../types";
import parteA from "./mongodb/parte-a";
import parteB from "./mongodb/parte-b";
import parteC from "./mongodb/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/mongodb.md */
const order = [
  // Primeros pasos
  "mongodb-que-es-una-base-de-documentos",
  "mongodb-tu-entorno-docker-y-mongosh",
  "mongodb-bson-y-tipos-de-datos",
  // Consultar y modificar datos
  "mongodb-buscar-documentos",
  "mongodb-filtros-combinados-y-campos-anidados",
  "mongodb-consultas-sobre-arrays",
  "mongodb-actualizar-y-borrar",
  "mongodb-arrays-upserts-y-escrituras-en-lote",
  // Diseñar el modelo
  "mongodb-embeber-o-referenciar",
  "mongodb-patrones-de-modelado",
  "mongodb-validar-documentos-con-jsonschema",
  // Consultas rápidas: índices
  "mongodb-indices-por-que-y-como",
  "mongodb-indices-compuestos-y-regla-esr",
  "mongodb-indices-especiales-y-su-costo",
  // Informes con el aggregation pipeline
  "mongodb-pipeline-primeros-pasos",
  "mongodb-pipeline-arrays-y-lookup",
  // Desde tu aplicación
  "mongodb-driver-oficial-de-node",
  "mongodb-mongoose-y-odms",
  "mongodb-transacciones-multidocumento",
  // En producción
  "mongodb-replica-sets-y-write-concern",
  "mongodb-sharding-y-clave-de-shard",
  "mongodb-seguridad-e-inyeccion-nosql",
  "mongodb-testing-migraciones-y-despliegue",
  "mongodb-rendimiento-respaldos-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "mongodb",
  title: "MongoDB de cero a producción",
  description:
    "Aprende MongoDB sin experiencia previa: documentos, consultas, modelado, índices y aggregation pipeline, hasta transacciones, réplicas, seguridad y producción.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🍃",
  skillIds: ["mongodb"],
  fastTrack: {
    fromSlug: "mongodb-embeber-o-referenciar",
    note: "Si ya hiciste un CRUD con MongoDB y manejas find, updateOne y los operadores básicos, empieza por el modelado: desde ahí la ruta cubre validación, índices, pipeline, driver, transacciones, réplicas, sharding, seguridad, tests y rendimiento.",
  },
  legacySlugs: {
    "mongodb-modelo-de-documentos-y-bson": "mongodb-que-es-una-base-de-documentos",
    "mongodb-crud-y-operadores-de-consulta": "mongodb-buscar-documentos",
    "mongodb-diseno-de-esquemas-embeber-o-referenciar": "mongodb-embeber-o-referenciar",
    "mongodb-indices-y-explain": "mongodb-indices-por-que-y-como",
    "mongodb-aggregation-pipeline": "mongodb-pipeline-primeros-pasos",
    "mongodb-validacion-de-esquemas": "mongodb-validar-documentos-con-jsonschema",
    "mongodb-drivers-y-odms": "mongodb-driver-oficial-de-node",
    "mongodb-transacciones-y-consistencia": "mongodb-transacciones-multidocumento",
    "mongodb-replica-sets-y-sharding": "mongodb-replica-sets-y-write-concern",
    "mongodb-seguridad-autenticacion-roles-e-inyeccion": "mongodb-seguridad-e-inyeccion-nosql",
    "mongodb-rendimiento-y-operacion": "mongodb-rendimiento-respaldos-y-errores-comunes",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
