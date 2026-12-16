import "server-only";
import { allExercises } from "./generated/exercises";
import type { Exercise } from "./exercise-types";
import { publicExercise } from "./exercise-types";

/** Banco de ejercicios SOLO de servidor: soluciones y tests ocultos nunca salen de aquí. */
const all: Exercise[] = allExercises.flat();

export const exerciseById = new Map(all.map((e) => [e.id, e]));

export function exercisesForSkill(skillId: string) {
  return all.filter((e) => e.skillId === skillId).sort((a, b) => a.difficulty - b.difficulty);
}

export function publicExercisesForSkill(skillId: string) {
  return exercisesForSkill(skillId).map(publicExercise);
}

export const allExerciseIds = all.map((e) => e.id);
export const exerciseCount = all.length;
