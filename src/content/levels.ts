export const levelNames = ["Sin evaluar", "Conoce", "Básico", "Competente", "Avanzado", "Experto"] as const;

export const levelDescriptions: Record<number, string> = {
  1: "Conozco los conceptos y puedo seguir un tutorial.",
  2: "Puedo resolver tareas simples con ayuda o documentación.",
  3: "Trabajo de forma autónoma en tareas habituales.",
  4: "Resuelvo problemas complejos y guío a otros.",
  5: "Domino el tema en profundidad y defino estándares.",
};

/** Convierte el puntaje (0–100) de una evaluación en un nivel validado 1–5. */
export function scoreToLevel(score: number): number {
  if (score >= 90) return 5;
  if (score >= 75) return 4;
  if (score >= 55) return 3;
  if (score >= 35) return 2;
  return 1;
}
