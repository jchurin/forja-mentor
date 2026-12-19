export type Level = "principiante" | "intermedio" | "avanzado";

export type SkillCategory =
  | "fundamentos"
  | "lenguajes"
  | "frontend"
  | "backend"
  | "mobile"
  | "datos"
  | "devops"
  | "cloud"
  | "arquitectura"
  | "practicas"
  | "ia";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  /** "tecnologia" = una de las 50 tecnologías; "concepto" = fundamentos transversales */
  kind: "tecnologia" | "concepto";
  description: string;
}

/**
 * Bloques de contenido de una lección. El texto admite marcado inline mínimo:
 * `código` entre backticks y **negrita** entre dobles asteriscos. No se admite HTML.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "code"; lang: string; code: string; caption?: string }
  /** analogy = "Piénsalo así": compara el concepto con algo cotidiano */
  | { type: "callout"; tone: "tip" | "warning" | "info" | "analogy"; text: string }
  /** Palabra nueva: se presenta la primera vez que aparece un término técnico */
  | { type: "term"; term: string; definition: string }
  /** Pregunta intercalada de comprobación (no cuenta para la evaluación; la respuesta se ve en el cliente) */
  | { type: "check"; question: string; options: string[]; answer: number; explanation: string }
  /** "Pruébalo": una tarea corta para pensar o hacer, con la respuesta escondida hasta que la pidas */
  | { type: "try"; prompt: string; answer: string }
  /** Tabla comparativa de 2–3 columnas */
  | { type: "compare"; caption: string; columns: string[]; rows: { label: string; values: string[] }[] }
  /** Diagrama declarativo: "flow" = pasos con flechas; "nested" = cajas dentro de cajas */
  | { type: "diagram"; caption: string; layout: "flow"; nodes: DiagramNode[] }
  | { type: "diagram"; caption: string; layout: "nested"; root: DiagramNode };

export interface DiagramNode {
  label: string;
  /** Texto secundario corto (máx. ~40 caracteres) */
  sub?: string;
  /** Resalta el nodo (p.ej. el que se explica en la lección) */
  highlight?: boolean;
  children?: DiagramNode[];
}

export interface Lesson {
  /** kebab-case, único globalmente */
  slug: string;
  title: string;
  /** 1–2 frases; también se usa como meta description (máx ~155 caracteres) */
  summary: string;
  skillId: string;
  level: Level;
  minutes: number;
  /** Módulo del temario: agrupa lecciones en el índice de la ruta (p.ej. "Fundamentos", "Avanzado") */
  module?: string;
  /** "Al terminar vas a poder…": una frase concreta (formato guiado) */
  objective?: string;
  blocks: Block[];
  keyTakeaways: string[];
  /** Ids de ejercicios de código para practicar al terminar la lección */
  practice?: string[];
}

export type TrackKind = "fundamentos" | "tecnologia" | "diseno-sistemas" | "practicas";

export interface Track {
  slug: string;
  title: string;
  /** 1–2 frases */
  description: string;
  kind: TrackKind;
  /** Emoji simple que representa el track */
  icon: string;
  skillIds: string[];
  lessons: Lesson[];
  /**
   * "clasico" (por defecto) o "guiado": lecciones cortas, un concepto por lección, preguntas intercaladas,
   * diagramas y palabras nuevas explicadas. Ver docs/LESSON_GUIDE.md.
   */
  format?: "clasico" | "guiado";
  /** Para quien ya tiene experiencia: desde qué lección conviene empezar y por qué */
  fastTrack?: { fromSlug: string; note: string };
  /**
   * Slugs de lecciones que ya no existen → lección que hoy cubre ese tema. La página vieja redirige (301),
   * así no se pierden enlaces ni posicionamiento al reescribir una ruta.
   */
  legacySlugs?: Record<string, string>;
}

export interface QuizQuestion {
  /** único globalmente, p.ej. "js-01" */
  id: string;
  skillId: string;
  difficulty: 1 | 2 | 3;
  prompt: string;
  /** exactamente 4 opciones */
  options: [string, string, string, string];
  /** índice 0–3 de la opción correcta */
  answer: 0 | 1 | 2 | 3;
  explanation: string;
}
