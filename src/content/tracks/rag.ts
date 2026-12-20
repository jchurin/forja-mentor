import type { Lesson, Track } from "../types";
import parteA from "./rag/parte-a";
import parteB from "./rag/parte-b";
import parteC from "./rag/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/rag.md. */
const order = [
  // Primeros pasos
  "rag-por-que-rag",
  "rag-el-recorrido-de-una-pregunta",
  "rag-embeddings-texto-como-coordenadas",
  "rag-similitud-coseno",
  "rag-busqueda-semantica-top-k",
  // Preparar los documentos
  "rag-fragmentar-documentos",
  "rag-metadatos-en-cada-fragmento",
  "rag-bases-vectoriales",
  "rag-pgvector-en-postgres",
  "rag-pipeline-de-indexacion",
  // Responder con fuentes
  "rag-armar-el-prompt-con-contexto",
  "rag-citar-fuentes",
  // Buscar mejor
  "rag-busqueda-hibrida",
  "rag-re-ranking",
  "rag-reescribir-la-consulta",
  // En producción
  "rag-filtros-por-permisos",
  "rag-evaluar-la-recuperacion",
  "rag-depurar-fallas-tipicas",
  "rag-costos-de-indexar-y-consultar",
  "rag-vs-contexto-largo-vs-ajuste-fino",
  "rag-arquitectura-de-un-asistente-completo",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "rag",
  title: "RAG y búsqueda semántica: responde con tus propios datos",
  description:
    "Aprende a construir asistentes que responden con tus documentos y citan sus fuentes: embeddings, fragmentación, pgvector, búsqueda híbrida, re-ranking, permisos y evaluación.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🔎",
  skillIds: ["rag"],
  fastTrack: {
    fromSlug: "rag-busqueda-hibrida",
    note: "Si ya armaste un RAG básico (embeddings, fragmentos y un prompt con contexto), empieza por la búsqueda híbrida: desde ahí se ve lo que separa una demo de un sistema en producción.",
  },
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
