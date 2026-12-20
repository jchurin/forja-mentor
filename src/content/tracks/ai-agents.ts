import type { Lesson, Track } from "../types";
import parteA from "./ai-agents/parte-a";
import parteB from "./ai-agents/parte-b";
import parteC from "./ai-agents/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./ai-agents/. */
const order = [
  // Primeros pasos
  "ai-agents-que-es-un-agente",
  "ai-agents-cuando-no-usar-un-agente",
  "ai-agents-el-ciclo-del-agente",
  "ai-agents-como-el-modelo-pide-herramientas",
  "ai-agents-tu-primer-agente-en-codigo",
  // Herramientas que el modelo entiende
  "ai-agents-nombres-y-descripciones-de-herramientas",
  "ai-agents-esquemas-y-validacion",
  "ai-agents-errores-y-resultados-utiles",
  // Conectar herramientas con MCP
  "ai-agents-mcp-que-es",
  "ai-agents-mcp-en-la-practica",
  // Contexto, memoria y tareas largas
  "ai-agents-manejo-del-contexto",
  "ai-agents-memoria-entre-sesiones",
  "ai-agents-planificacion-y-tareas-largas",
  "ai-agents-errores-y-reintentos-en-el-ciclo",
  // Seguridad y límites
  "ai-agents-permisos-y-confirmacion-humana",
  "ai-agents-inyeccion-de-prompts-por-herramientas",
  "ai-agents-presupuestos-de-costo-pasos-y-tiempo",
  // Patrones y producción
  "ai-agents-patrones-enrutador-y-cadenas",
  "ai-agents-orquestador-y-trabajadores",
  "ai-agents-probar-agentes",
  "ai-agents-observar-agentes-en-produccion",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "ai-agents",
  title: "Agentes de IA: herramientas, MCP y producción",
  description:
    "Aprende a construir agentes de IA que usan herramientas de forma segura: el ciclo del agente, MCP, contexto y memoria, límites de costo, supervisión humana y cómo probarlos.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🤖",
  skillIds: ["ai-agents"],
  fastTrack: {
    fromSlug: "ai-agents-nombres-y-descripciones-de-herramientas",
    note: "Si ya llamaste a un modelo con herramientas y escribiste el ciclo de pedir, ejecutar y devolver resultados, empieza por el diseño de herramientas: ahí se gana o se pierde la calidad de un agente.",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
