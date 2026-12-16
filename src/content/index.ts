import type { Lesson, Track } from "./types";
import { allTracks } from "./generated/tracks";
import { skills as allSkills } from "./skills";

/** Orden: primero rutas de conceptos (fundamentos, prácticas, arquitectura), luego tecnologías en el orden de skills.ts. */
const order = new Map(allSkills.map((s, i) => [s.id, i]));
const conceptFirst = (t: Track) => (t.kind === "tecnologia" ? 1 : 0);
export const tracks: Track[] = [...allTracks].sort(
  (a, b) => conceptFirst(a) - conceptFirst(b) || (order.get(a.skillIds[0] ?? "") ?? 999) - (order.get(b.skillIds[0] ?? "") ?? 999),
);

export interface LessonRef extends Lesson {
  trackSlug: string;
  trackTitle: string;
  index: number;
}

export const allLessons: LessonRef[] = tracks.flatMap((t) =>
  t.lessons.map((l, index) => ({ ...l, trackSlug: t.slug, trackTitle: t.title, index })),
);

export const trackBySlug = new Map(tracks.map((t) => [t.slug, t]));
export const lessonBySlug = new Map(allLessons.map((l) => [l.slug, l]));

export function lessonsForSkill(skillId: string) {
  return allLessons.filter((l) => l.skillId === skillId);
}

/** Ruta principal de una habilidad (la que la declara primero en skillIds). */
export function trackForSkill(skillId: string) {
  return tracks.find((t) => t.skillIds[0] === skillId) ?? tracks.find((t) => t.skillIds.includes(skillId));
}

export const trackKindLabels: Record<Track["kind"], string> = {
  fundamentos: "Fundamentos",
  tecnologia: "Tecnología",
  "diseno-sistemas": "Diseño y arquitectura",
  practicas: "Prácticas profesionales",
};

export { skills, skillById, categoryLabels, technologies } from "./skills";
export { roadmap } from "./roadmap";
export { careerRoles, roleById } from "./roles";
export { levelNames, levelDescriptions, scoreToLevel } from "./levels";
