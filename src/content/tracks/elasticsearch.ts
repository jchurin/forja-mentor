import type { Lesson, Track } from "../types";
import parteA from "./elasticsearch/parte-a";
import parteB from "./elasticsearch/parte-b";
import parteC from "./elasticsearch/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/elasticsearch.md */
const order = [
  // Primeros pasos
  "elasticsearch-que-es-y-cuando-usarlo",
  "elasticsearch-tu-entorno-docker-y-kibana",
  "elasticsearch-documentos-e-indices-con-la-api-rest",
  "elasticsearch-shards-replicas-y-nodos",
  // Modelar los datos
  "elasticsearch-indice-invertido-text-y-keyword",
  "elasticsearch-mapping-explicito-y-tipos",
  "elasticsearch-object-y-nested",
  "elasticsearch-analizadores-por-dentro",
  "elasticsearch-analizador-para-espanol-sinonimos-y-autocompletado",
  // Buscar con relevancia
  "elasticsearch-match-busqueda-de-texto",
  "elasticsearch-filtros-exactos-term-y-range",
  "elasticsearch-bool-query",
  "elasticsearch-relevancia-bm25",
  "elasticsearch-ajustar-relevancia-y-busqueda-hibrida",
  // Analizar y recorrer resultados
  "elasticsearch-agregaciones-metricas-y-buckets",
  "elasticsearch-facetas-y-agregaciones-grandes",
  "elasticsearch-paginacion-search-after-y-pit",
  // Desde tu aplicación
  "elasticsearch-cliente-oficial-y-bulk",
  "elasticsearch-alias-y-reindexar-sin-cortes",
  "elasticsearch-rollover-ilm-y-data-streams",
  // En producción
  "elasticsearch-tests-y-despliegue",
  "elasticsearch-seguridad-acceso-y-roles",
  "elasticsearch-rendimiento-shards-ingesta-y-consultas",
  "elasticsearch-salud-snapshots-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "elasticsearch",
  title: "Elasticsearch desde cero",
  description:
    "Aprende Elasticsearch sin experiencia previa: cómo encuentra texto, cómo modelar y buscar con relevancia, agregaciones y cómo operarlo seguro y rápido en producción.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🔎",
  skillIds: ["elasticsearch"],
  fastTrack: {
    fromSlug: "elasticsearch-bool-query",
    note: "Si ya indexaste documentos y escribiste consultas match y term, empieza por bool: desde ahí la ruta cubre relevancia BM25, agregaciones, paginación profunda, el cliente oficial, alias, ILM, tests, seguridad, rendimiento y operación.",
  },
  legacySlugs: {
    "elasticsearch-arquitectura-nodos-shards-y-replicas": "elasticsearch-shards-replicas-y-nodos",
    "elasticsearch-documentos-indices-y-api-rest": "elasticsearch-documentos-e-indices-con-la-api-rest",
    "elasticsearch-mappings-y-tipos-de-campo": "elasticsearch-mapping-explicito-y-tipos",
    "elasticsearch-analizadores-y-tokenizers": "elasticsearch-analizadores-por-dentro",
    "elasticsearch-consultas-full-text-vs-term": "elasticsearch-filtros-exactos-term-y-range",
    "elasticsearch-bool-queries-y-relevancia-bm25": "elasticsearch-bool-query",
    "elasticsearch-agregaciones": "elasticsearch-agregaciones-metricas-y-buckets",
    "elasticsearch-paginacion-profunda-search-after": "elasticsearch-paginacion-search-after-y-pit",
    "elasticsearch-ciclo-de-vida-ilm-y-alias": "elasticsearch-rollover-ilm-y-data-streams",
    "elasticsearch-rendimiento-indexacion-y-busqueda": "elasticsearch-rendimiento-shards-ingesta-y-consultas",
    "elasticsearch-salud-del-cluster-y-operaciones": "elasticsearch-salud-snapshots-y-errores-comunes",
    "elasticsearch-seguridad": "elasticsearch-seguridad-acceso-y-roles",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
