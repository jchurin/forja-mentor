import "server-only";
import type { QuizQuestion } from "./types";
import { allQuizzes } from "./generated/quizzes";
/**
 * Banco de preguntas SOLO de servidor ("server-only"): las respuestas correctas
 * nunca se envían al cliente. El cliente recibe enunciado + opciones.
 */
const all: QuizQuestion[] = allQuizzes.flat();

export const questionById = new Map(all.map((q) => [q.id, q]));

export function questionsForSkill(skillId: string) {
  return all.filter((q) => q.skillId === skillId);
}

/** Preguntas por intento: 10 para tecnologías (bancos de 20+), 6 para conceptos. */
export function quizSizeFor(skillId: string) {
  return questionsForSkill(skillId).length >= 20 ? 10 : 6;
}
export const QUIZ_SIZE = 10;
