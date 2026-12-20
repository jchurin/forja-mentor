import type { Lesson, Track } from "../types";
import parteA from "./llm-apps/parte-a";
import parteB from "./llm-apps/parte-b";
import parteC from "./llm-apps/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./llm-apps/. */
const order = [
  // Cómo funciona un modelo de lenguaje
  "llm-apps-que-es-un-modelo-de-lenguaje",
  "llm-apps-tokens-y-ventana-de-contexto",
  "llm-apps-por-que-alucina",
  "llm-apps-temperatura-y-parametros",
  // Tu primera integración
  "llm-apps-llamar-a-un-modelo-por-api",
  "llm-apps-rol-de-sistema-y-conversaciones",
  "llm-apps-costos-y-latencia",
  "llm-apps-claves-y-backend",
  // Escribir buenos prompts
  "llm-apps-instrucciones-claras",
  "llm-apps-ejemplos-en-el-prompt",
  "llm-apps-delimitar-datos",
  // Respuestas que tu código entiende
  "llm-apps-salida-estructurada-json-schema",
  "llm-apps-validar-la-salida",
  "llm-apps-streaming",
  "llm-apps-uso-de-herramientas",
  // En producción
  "llm-apps-errores-reintentos-y-limites",
  "llm-apps-cache-de-prompts",
  "llm-apps-elegir-modelo",
  "llm-apps-privacidad-de-los-datos",
  "llm-apps-imagenes-y-multimodalidad",
  "llm-apps-disenar-productos-con-ia",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "llm-apps",
  title: "LLMs en aplicaciones: de la primera llamada a producción",
  description:
    "Aprende cómo funcionan los modelos de lenguaje y cómo integrarlos en un producto real: APIs, prompts, salida estructurada, streaming, herramientas, costos y seguridad.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🤖",
  skillIds: ["llm-apps"],
  fastTrack: {
    fromSlug: "llm-apps-salida-estructurada-json-schema",
    note: "Si ya llamaste a un modelo por API y entiendes tokens, temperatura y prompts básicos, empieza por la salida estructurada: desde ahí se ve lo que separa una demo de un producto.",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
