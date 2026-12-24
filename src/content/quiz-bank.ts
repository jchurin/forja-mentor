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

/** Preguntas por intento: 30 con bancos de 75 o más (dos intentos seguidos casi no se repiten); antes 10 o 6. */
export function quizSizeFor(skillId: string) {
  const n = questionsForSkill(skillId).length;
  return n >= 75 ? 30 : n >= 20 ? 10 : 6;
}
export const QUIZ_SIZE = 10;
