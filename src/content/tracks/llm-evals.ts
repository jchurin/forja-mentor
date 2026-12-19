import type { Lesson, Track } from "../types";
import parteA from "./llm-evals/parte-a";
import parteB from "./llm-evals/parte-b";
import parteC from "./llm-evals/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./llm-evals/. */
const order = [
  // Por qué medir
  "llm-evals-por-que-medir",
  "llm-evals-definir-que-es-bueno",
  "llm-evals-armar-el-set-de-evaluacion",
  // Cómo se mide
  "llm-evals-chequeos-deterministas",
  "llm-evals-llm-como-juez",
  "llm-evals-sesgos-del-juez",
  "llm-evals-comparacion-por-pares",
  "llm-evals-medir-alucinaciones",
  // Evals en el día a día
  "llm-evals-evals-en-ci",
  "llm-evals-versionar-prompts-y-modelos",
  "llm-evals-trazas-y-observabilidad",
  "llm-evals-metricas-y-feedback",
  // Seguridad
  "llm-evals-inyeccion-de-prompts",
  "llm-evals-defensas-en-capas",
  "llm-evals-salida-insegura",
  "llm-evals-fuga-de-datos-y-pii",
  "llm-evals-red-teaming",
  // En producción
  "llm-evals-costos-bajo-control",
  "llm-evals-latencia-bajo-control",
  "llm-evals-lanzamiento-y-rollback",
  "llm-evals-ciclo-completo",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "llm-evals",
  title: "Evals, seguridad y LLMOps",
  description:
    "Aprende a medir si tu función con IA funciona, a protegerla de inyecciones y fugas de datos, y a operarla en producción con costos y latencia bajo control.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🧪",
  skillIds: ["llm-evals"],
  fastTrack: {
    fromSlug: "llm-evals-llm-como-juez",
    note: "Si ya escribiste tests para funciones con LLM y armaste un set de evaluación, empieza por el LLM como juez: desde ahí vienen la calibración, CI, seguridad y operación.",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
