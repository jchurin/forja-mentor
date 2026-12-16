export interface RoadmapStage {
  id: string;
  title: string;
  role: string;
  duration: string;
  description: string;
  skills: { skillId: string; level: number }[];
  milestones: string[];
}

/** El roadmap del buen ingeniero: etapas acumulativas de habilidades y hábitos. */
export const roadmap: RoadmapStage[] = [
  {
    id: "aprendiz",
    title: "Etapa 1 · Aprendiz",
    role: "Aprendiz",
    duration: "0 – 6 meses",
    description: "Construyes las bases: piensas en pasos, escribes tus primeros programas y aprendes a versionar tu trabajo.",
    skills: [
      { skillId: "programacion", level: 2 },
      { skillId: "git", level: 2 },
      { skillId: "html-css", level: 2 },
      { skillId: "javascript", level: 2 },
      { skillId: "estructuras-datos", level: 1 },
    ],
    milestones: [
      "Programar 30 minutos al día durante un mes",
      "Publicar tu primer repositorio en GitHub",
      "Construir un proyecto pequeño de principio a fin (calculadora, to-do, juego)",
    ],
  },
  {
    id: "junior",
    title: "Etapa 2 · Junior",
    role: "Desarrollador/a Junior",
    duration: "6 – 18 meses",
    description: "Te vuelves útil en un equipo: escribes código legible, testeado y entiendes cómo se comunica una app con su backend.",
    skills: [
      { skillId: "programacion", level: 3 },
      { skillId: "estructuras-datos", level: 2 },
      { skillId: "algoritmos", level: 2 },
      { skillId: "git", level: 3 },
      { skillId: "testing", level: 2 },
      { skillId: "javascript", level: 3 },
      { skillId: "sql", level: 2 },
      { skillId: "apis", level: 2 },
    ],
    milestones: [
      "Abrir tu primer pull request en un proyecto ajeno",
      "Desplegar una aplicación con base de datos",
      "Escribir tests para una funcionalidad antes de darla por terminada",
    ],
  },
  {
    id: "semi-senior",
    title: "Etapa 3 · Semi-senior",
    role: "Desarrollador/a Semi-senior",
    duration: "1.5 – 3 años",
    description: "Entregas funcionalidades completas con autonomía, eliges herramientas con criterio y cuidas la calidad del sistema.",
    skills: [
      { skillId: "typescript", level: 3 },
      { skillId: "react", level: 3 },
      { skillId: "nodejs", level: 3 },
      { skillId: "testing", level: 3 },
      { skillId: "sql", level: 3 },
      { skillId: "apis", level: 3 },
      { skillId: "devops", level: 2 },
      { skillId: "docker", level: 2 },
      { skillId: "linux", level: 2 },
      { skillId: "seguridad", level: 2 },
      { skillId: "arquitectura", level: 2 },
    ],
    milestones: [
      "Hacer code reviews útiles y empáticos de forma regular",
      "Configurar un pipeline de CI para un proyecto",
      "Investigar y resolver un incidente en producción",
    ],
  },
  {
    id: "senior",
    title: "Etapa 4 · Senior",
    role: "Ingeniero/a Senior",
    duration: "3 – 6 años",
    description: "Diseñas soluciones, anticipas problemas de escala y seguridad, y multiplicas el impacto del equipo.",
    skills: [
      { skillId: "algoritmos", level: 3 },
      { skillId: "testing", level: 4 },
      { skillId: "devops", level: 3 },
      { skillId: "kubernetes", level: 2 },
      { skillId: "seguridad", level: 3 },
      { skillId: "arquitectura", level: 4 },
      { skillId: "diseno-sistemas", level: 3 },
    ],
    milestones: [
      "Escribir y defender un documento de diseño técnico (RFC)",
      "Mentorear a una persona junior durante un trimestre",
      "Liderar la migración o refactor de un componente crítico",
    ],
  },
  {
    id: "staff",
    title: "Etapa 5 · Staff / Principal",
    role: "Staff Engineer",
    duration: "6+ años",
    description: "Defines la dirección técnica de varios equipos, equilibras negocio y tecnología, y formas a futuros líderes.",
    skills: [
      { skillId: "arquitectura", level: 5 },
      { skillId: "diseno-sistemas", level: 5 },
      { skillId: "seguridad", level: 4 },
      { skillId: "devops", level: 4 },
    ],
    milestones: [
      "Definir la estrategia técnica de un área para 12 meses",
      "Establecer estándares de ingeniería adoptados por varios equipos",
      "Patrocinar el crecimiento de otros hacia roles senior",
    ],
  },
];
