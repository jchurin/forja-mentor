import "server-only";
import { dayIn } from "@/lib/time-zone";
import { and, desc, eq, gte, isNotNull } from "drizzle-orm";
import { db, schema } from "@/db";
import { allLessons, lessonsForSkill, roadmap, skills, tracks } from "@/content";
import { exercisesForSkill } from "@/content/exercises-bank";

const exerciseCountBySkill = new Map(skills.map((s) => [s.id, exercisesForSkill(s.id).length]));

export async function completedLessonSlugs(userId: string): Promise<Set<string>> {
  const rows = await db
    .select({ slug: schema.lessonProgress.lessonSlug })
    .from(schema.lessonProgress)
    .where(eq(schema.lessonProgress.userId, userId))
    .all();
  return new Set(rows.map((r) => r.slug));
}

export async function solvedExerciseIds(userId: string): Promise<Set<string>> {
  const rows = await db.select({ id: schema.exerciseSolved.exerciseId }).from(schema.exerciseSolved).where(eq(schema.exerciseSolved.userId, userId)).all();
  return new Set(rows.map((r) => r.id));
}

export async function finishedAssessments(userId: string) {
  return await db
    .select()
    .from(schema.assessments)
    .where(and(eq(schema.assessments.userId, userId), isNotNull(schema.assessments.finishedAt)))
    .orderBy(desc(schema.assessments.finishedAt))
    .all();
}

export interface SkillStatus {
  skillId: string;
  name: string;
  /** Nivel efectivo 0–5 */
  level: number;
  validatedLevel: number;
  selfLevel: number;
  lessonsDone: number;
  lessonsTotal: number;
  lastScore: number | null;
  verdict: string | null;
  exercisesSolved: number;
  exercisesTotal: number;
}

/**
 * Nivel efectivo por skill (máximo entre tres fuentes):
 * - Lecciones completadas: hasta nivel 2 (Básico).
 * - Ejercicios resueltos (validados por la plataforma con tests ocultos): hasta nivel 3.
 * - Evaluación validada: hasta nivel 5.
 */
export async function skillStatuses(userId: string): Promise<SkillStatus[]> {
  const done = await completedLessonSlugs(userId);
  const solvedRows = await db.select({ skillId: schema.exerciseSolved.skillId }).from(schema.exerciseSolved).where(eq(schema.exerciseSolved.userId, userId)).all();
  const solvedBySkill = new Map<string, number>();
  for (const r of solvedRows) solvedBySkill.set(r.skillId, (solvedBySkill.get(r.skillId) ?? 0) + 1);
  const assessed = await finishedAssessments(userId);
  const latest = new Map<string, (typeof assessed)[number]>();
  for (const a of assessed) if (!latest.has(a.skillId)) latest.set(a.skillId, a);
  return skills.map((s) => {
    const lessons = lessonsForSkill(s.id);
    const lessonsDone = lessons.filter((l) => done.has(l.slug)).length;
    const lessonLevel = lessons.length ? Math.floor((lessonsDone / lessons.length) * 2) : 0;
    const a = latest.get(s.id);
    const validatedLevel = a?.validatedLevel ?? 0;
    const exercisesTotal = exerciseCountBySkill.get(s.id) ?? 0;
    const exercisesSolved = Math.min(solvedBySkill.get(s.id) ?? 0, exercisesTotal);
    const ratio = exercisesTotal ? exercisesSolved / exercisesTotal : 0;
    const practiceLevel = ratio >= 1 ? 3 : ratio >= 0.5 ? 2 : exercisesSolved > 0 ? 1 : 0;
    return {
      skillId: s.id,
      name: s.name,
      level: Math.max(lessonLevel, practiceLevel, validatedLevel),
      exercisesSolved,
      exercisesTotal,
      validatedLevel,
      selfLevel: a?.selfLevel ?? 0,
      lessonsDone,
      lessonsTotal: lessons.length,
      lastScore: a?.score ?? null,
      verdict: a?.verdict ?? null,
    };
  });
}

/** Etapa del roadmap alcanzada: la última cuyas metas están todas cumplidas. */
export function roadmapStatus(statuses: SkillStatus[]) {
  const level = new Map(statuses.map((s) => [s.skillId, s.level]));
  const stages = roadmap.map((stage) => {
    const met = stage.skills.filter((sk) => (level.get(sk.skillId) ?? 0) >= sk.level).length;
    return { stage, met, total: stage.skills.length, complete: met === stage.skills.length };
  });
  let current = -1;
  for (let i = 0; i < stages.length; i++) {
    if (stages[i]!.complete) current = i;
    else break;
  }
  return { stages, currentIndex: current, next: stages[current + 1] ?? null };
}

export async function trackProgress(userId: string) {
  const done = await completedLessonSlugs(userId);
  return tracks.map((t) => ({
    slug: t.slug,
    title: t.title,
    icon: t.icon,
    total: t.lessons.length,
    done: t.lessons.filter((l) => done.has(l.slug)).length,
  }));
}

export async function recordActivity(userId: string, type: "lesson" | "assessment" | "plan" | "milestone" | "exercise" | "review", ref: string, xp: number) {
  await db.insert(schema.activity).values({ userId, type, ref, xp, createdAt: new Date() }).run();
}

/** XP por semana, últimas N semanas (para gráfico de línea). */
export async function weeklyActivity(userId: string, weeks = 12) {
  const now = new Date();
  const start = startOfWeek(new Date(now.getTime() - (weeks - 1) * 7 * 86400000));
  const rows = await db
    .select()
    .from(schema.activity)
    .where(and(eq(schema.activity.userId, userId), gte(schema.activity.createdAt, start)))
    .all();
  const buckets = Array.from({ length: weeks }, (_, i) => {
    const d = new Date(start.getTime() + i * 7 * 86400000);
    return { week: d, xp: 0, lessons: 0, assessments: 0 };
  });
  for (const r of rows) {
    const idx = Math.floor((r.createdAt.getTime() - start.getTime()) / (7 * 86400000));
    const b = buckets[idx];
    if (!b) continue;
    b.xp += r.xp;
    if (r.type === "lesson") b.lessons++;
    if (r.type === "assessment") b.assessments++;
  }
  return buckets;
}

/** Días con actividad (en la zona horaria de la persona), racha actual y la mejor racha. */
export function streaks(dates: Date[], timeZone: string | null | undefined, now = new Date()) {
  const days = new Set(dates.map((d) => dayIn(d, timeZone)));
  const step = (day: string, delta: number) => {
    const d = new Date(`${day}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + delta);
    return d.toISOString().slice(0, 10);
  };
  // Racha actual: días seguidos terminando hoy (o ayer, si hoy todavía no hubo actividad).
  let cursor = dayIn(now, timeZone);
  if (!days.has(cursor)) cursor = step(cursor, -1);
  let current = 0;
  while (days.has(cursor)) {
    current++;
    cursor = step(cursor, -1);
  }
  let best = 0;
  for (const d of days) {
    if (days.has(step(d, -1))) continue; // no es el inicio de una racha
    let len = 0;
    let c = d;
    while (days.has(c)) {
      len++;
      c = step(c, 1);
    }
    best = Math.max(best, len);
  }
  return { activeDays: days.size, current, best, activeToday: days.has(dayIn(now, timeZone)) };
}

export async function totals(userId: string, timeZone?: string | null) {
  const rows = await db.select().from(schema.activity).where(eq(schema.activity.userId, userId)).all();
  const xp = rows.reduce((s, r) => s + r.xp, 0);
  const st = streaks(rows.map((r) => r.createdAt), timeZone);
  return { xp, activeDays: st.activeDays, streak: st.current, bestStreak: st.best, activeToday: st.activeToday, lessonsTotal: allLessons.length };
}

function startOfWeek(d: Date) {
  const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = (x.getUTCDay() + 6) % 7; // lunes = 0
  x.setUTCDate(x.getUTCDate() - day);
  return x;
}
