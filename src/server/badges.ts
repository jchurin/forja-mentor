import "server-only";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { levelNames, roleById, skillById } from "@/content";
import { completedLessonSlugs, skillStatuses, solvedExerciseIds, totals, trackProgress } from "@/server/progress";
import { activePlan } from "@/server/plans";

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  kind: "ruta" | "constancia" | "practica" | "nivel" | "plan";
}

const milestones = <T,>(value: number, steps: [number, T][]) => steps.filter(([n]) => value >= n).map(([, b]) => b);

/** Insignias ganadas. Se calculan a partir del progreso real: no hay nada que "reclamar". */
export async function earnedBadges(userId: string, timeZone?: string | null): Promise<Badge[]> {
  const [tp, done, solved, statuses, t, plan] = await Promise.all([
    trackProgress(userId),
    completedLessonSlugs(userId),
    solvedExerciseIds(userId),
    skillStatuses(userId),
    totals(userId, timeZone),
    activePlan(userId),
  ]);
  const out: Badge[] = [];
  for (const r of tp) if (r.total > 0 && r.done === r.total) out.push({ id: `ruta:${r.slug}`, title: r.title, description: `Completó las ${r.total} lecciones de la ruta.`, icon: r.icon, kind: "ruta" });
  out.push(
    ...milestones(t.bestStreak, [
      [3, { id: "racha:3", title: "Tres días seguidos", description: "Aprendió 3 días seguidos.", icon: "🔥", kind: "constancia" as const }],
      [7, { id: "racha:7", title: "Una semana entera", description: "Aprendió 7 días seguidos.", icon: "📅", kind: "constancia" as const }],
      [30, { id: "racha:30", title: "Un mes sin parar", description: "Aprendió 30 días seguidos.", icon: "🏔️", kind: "constancia" as const }],
    ]),
    ...milestones(done.size, [
      [1, { id: "lecciones:1", title: "Primera lección", description: "Completó su primera lección.", icon: "🌱", kind: "constancia" as const }],
      [25, { id: "lecciones:25", title: "25 lecciones", description: "Completó 25 lecciones.", icon: "📚", kind: "constancia" as const }],
      [100, { id: "lecciones:100", title: "100 lecciones", description: "Completó 100 lecciones.", icon: "🏛️", kind: "constancia" as const }],
    ]),
    ...milestones(solved.size, [
      [1, { id: "ejercicios:1", title: "Primer ejercicio", description: "Resolvió su primer ejercicio con tests.", icon: "🛠️", kind: "practica" as const }],
      [10, { id: "ejercicios:10", title: "10 ejercicios", description: "Resolvió 10 ejercicios con tests.", icon: "⚙️", kind: "practica" as const }],
      [50, { id: "ejercicios:50", title: "50 ejercicios", description: "Resolvió 50 ejercicios con tests.", icon: "🏗️", kind: "practica" as const }],
    ]),
  );
  for (const s of statuses) {
    if (s.validatedLevel >= 3) {
      const name = skillById.get(s.skillId)?.name ?? s.skillId;
      out.push({ id: `nivel:${s.skillId}`, title: `${name}: ${levelNames[s.validatedLevel]}`, description: `Nivel ${s.validatedLevel} validado con una evaluación.`, icon: "🎯", kind: "nivel" });
    }
  }
  if (plan && plan.items.length) {
    const byId = new Map(statuses.map((s) => [s.skillId, s]));
    if (plan.items.every((i) => i.done || (byId.get(i.skillId)?.level ?? 0) >= i.targetLevel)) {
      out.push({ id: `plan:${plan.roleId}`, title: `Plan cumplido: ${roleById.get(plan.roleId)?.title ?? plan.title}`, description: "Alcanzó todas las metas de su plan de carrera.", icon: "🏆", kind: "plan" });
    }
  }
  return out;
}

export async function userByPublicId(publicId: string) {
  if (!/^[A-Za-z0-9_-]{16,32}$/.test(publicId)) return null;
  return db.select({ id: schema.users.id, name: schema.users.name, timeZone: schema.users.timeZone }).from(schema.users).where(eq(schema.users.publicId, publicId)).get() ?? null;
}
