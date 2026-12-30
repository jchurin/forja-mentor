import "server-only";
import { dayIn } from "@/lib/time-zone";
import { and, desc, eq, gte, isNotNull, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { allLessons, lessonsForSkill, roadmap, skills, tracks } from "@/content";
import { exercisesForSkill } from "@/content/exercises-bank";
import { queueCelebration } from "@/server/celebrate";
import { afterActivity } from "@/server/gamification";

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
  await settleFreezes(userId).catch(() => []);
  const before = await totals(userId);
  await db.insert(schema.activity).values({ userId, type, ref, xp, createdAt: new Date() }).run();
  // Cumplir la meta diaria con esta actividad: la racha sube y se celebra.
  if (!before.goalMetToday && before.todayXp + xp >= before.goal) {
    const streak = before.streak + (before.goalMetToday ? 0 : 1);
    await queueCelebration({ kind: "racha", streak, goal: before.goal });
  }
  await afterActivity(userId).catch((e) => console.error("[forja] gamificación", e));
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

export const GOAL_OPTIONS = [10, 20, 30, 50] as const;
export const DEFAULT_GOAL = 10;
/** Antes de esta fecha no existía la meta diaria: cualquier actividad cuenta para la racha. */
export const GOAL_SINCE = "2026-12-24";
export const MAX_FREEZES = 2;

export function stepDay(day: string, delta: number) {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + delta);
  return d.toISOString().slice(0, 10);
}

/** Racha actual (terminando hoy, o ayer si hoy todavía no se cumplió) y la mejor, a partir de los días que cuentan. */
export function streakFromDays(days: Set<string>, today: string) {
  let cursor = days.has(today) ? today : stepDay(today, -1);
  let current = 0;
  while (days.has(cursor)) {
    current++;
    cursor = stepDay(cursor, -1);
  }
  let best = 0;
  for (const d of days) {
    if (days.has(stepDay(d, -1))) continue; // no es el inicio de una racha
    let len = 0;
    let c = d;
    while (days.has(c)) {
      len++;
      c = stepDay(c, 1);
    }
    best = Math.max(best, len);
  }
  return { current, best };
}

/** XP por día en la zona horaria de la persona. */
export function xpByDay(rows: { createdAt: Date; xp: number }[], timeZone: string | null | undefined) {
  const m = new Map<string, number>();
  for (const r of rows) {
    const d = dayIn(r.createdAt, timeZone);
    m.set(d, (m.get(d) ?? 0) + r.xp);
  }
  return m;
}

export function qualifyingDays(byDay: Map<string, number>, goal: number, frozen: Iterable<string> = []) {
  const days = new Set<string>(frozen);
  for (const [d, xp] of byDay) if (d < GOAL_SINCE || xp >= goal) days.add(d);
  return days;
}

async function streakInputs(userId: string) {
  const [rows, frozen, u] = await Promise.all([
    db.select({ createdAt: schema.activity.createdAt, xp: schema.activity.xp }).from(schema.activity).where(eq(schema.activity.userId, userId)).all(),
    db.select({ day: schema.streakFreezeDays.day }).from(schema.streakFreezeDays).where(eq(schema.streakFreezeDays.userId, userId)).all(),
    db.select({ goal: schema.users.dailyGoalXp, freezes: schema.users.streakFreezes, tz: schema.users.timeZone, redeemed: schema.users.xpRedeemed }).from(schema.users).where(eq(schema.users.id, userId)).get(),
  ]);
  return { rows, frozen: frozen.map((f) => f.day), goal: u?.goal ?? DEFAULT_GOAL, freezes: u?.freezes ?? 0, tz: u?.tz ?? null, redeemed: u?.redeemed ?? 0 };
}

export async function totals(userId: string, timeZone?: string | null) {
  const inp = await streakInputs(userId);
  const tz = timeZone ?? inp.tz;
  const xp = inp.rows.reduce((s, r) => s + r.xp, 0);
  const byDay = xpByDay(inp.rows, tz);
  const today = dayIn(new Date(), tz);
  const days = qualifyingDays(byDay, inp.goal, inp.frozen);
  const st = streakFromDays(days, today);
  const todayXp = byDay.get(today) ?? 0;
  return {
    xp,
    xpAvailable: Math.max(0, xp - inp.redeemed),
    activeDays: byDay.size,
    streak: st.current,
    bestStreak: st.best,
    goal: inp.goal,
    todayXp,
    goalMetToday: todayXp >= inp.goal,
    activeToday: todayXp >= inp.goal,
    freezes: inp.freezes,
    frozenDays: inp.frozen,
    lessonsTotal: allLessons.length,
  };
}

/**
 * Protectores de racha: si entre el último día que contó y hoy quedaron días sin cumplir la meta,
 * y alcanzan los protectores, se usan solos y esos días cuentan. Si no alcanzan, no se gasta ninguno.
 * Se llama al entrar al panel y al sumar actividad. Atómico: dos pedidos a la vez no gastan dos veces.
 */
export async function settleFreezes(userId: string, timeZone?: string | null): Promise<string[]> {
  const inp = await streakInputs(userId);
  if (inp.freezes <= 0) return [];
  const tz = timeZone ?? inp.tz;
  // Sin zona horaria no sabemos dónde termina el día de la persona: no se gasta nada.
  if (!tz) return [];
  const today = dayIn(new Date(), tz);
  const days = qualifyingDays(xpByDay(inp.rows, tz), inp.goal, inp.frozen);
  const past = [...days].filter((d) => d < today).sort();
  const last = past[past.length - 1];
  if (!last) return [];
  const missing: string[] = [];
  for (let d = stepDay(last, 1); d < today; d = stepDay(d, 1)) missing.push(d);
  if (!missing.length || missing.length > inp.freezes) return [];
  const res = await db.update(schema.users)
    .set({ streakFreezes: sql`${schema.users.streakFreezes} - ${missing.length}` })
    .where(and(eq(schema.users.id, userId), gte(schema.users.streakFreezes, missing.length)))
    .run();
  if (res.rowsAffected !== 1) return [];
  const now = new Date();
  await db.insert(schema.streakFreezeDays).values(missing.map((day) => ({ userId, day, createdAt: now }))).onConflictDoNothing().run();
  return missing;
}

function startOfWeek(d: Date) {
  const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = (x.getUTCDay() + 6) % 7; // lunes = 0
  x.setUTCDate(x.getUTCDate() - day);
  return x;
}

/**
 * Guarda la zona horaria que informa el navegador. Si cambió, devuelve los protectores que
 * con la zona anterior cubrieron un día que en la nueva no hacía falta cubrir: un día que
 * cumple la meta por sí solo, o uno que todavía no terminó.
 */
export async function updateTimeZone(userId: string, timeZone: string): Promise<{ refunded: number }> {
  const res = await db.update(schema.users)
    .set({ timeZone })
    .where(and(eq(schema.users.id, userId), sql`coalesce(${schema.users.timeZone}, '') <> ${timeZone}`))
    .run();
  if (res.rowsAffected !== 1) return { refunded: 0 };
  const inp = await streakInputs(userId);
  if (!inp.frozen.length) return { refunded: 0 };
  const today = dayIn(new Date(), timeZone);
  const own = qualifyingDays(xpByDay(inp.rows, timeZone), inp.goal);
  const undo = inp.frozen.filter((d) => d >= today || own.has(d));
  if (!undo.length) return { refunded: 0 };
  return db.transaction(async (tx) => {
    let refunded = 0;
    for (const day of undo) {
      const del = await tx.delete(schema.streakFreezeDays)
        .where(and(eq(schema.streakFreezeDays.userId, userId), eq(schema.streakFreezeDays.day, day)))
        .run();
      refunded += del.rowsAffected;
    }
    if (refunded > 0) {
      await tx.update(schema.users)
        .set({ streakFreezes: sql`min(${MAX_FREEZES}, ${schema.users.streakFreezes} + ${refunded})` })
        .where(eq(schema.users.id, userId))
        .run();
    }
    return { refunded };
  });
}
