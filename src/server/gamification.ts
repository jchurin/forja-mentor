import "server-only";
import { and, asc, desc, eq, gte, inArray, lt, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { newId, sha256 } from "@/lib/crypto";
import { dayIn } from "@/lib/time-zone";
import { grantGems } from "@/server/gems";
import { queueCelebration } from "@/server/celebrate";
import { completedLessonSlugs, skillStatuses, solvedExerciseIds, totals } from "@/server/progress";

const DAY = 86_400_000;

/* ───────────────────────── Ligas semanales ───────────────────────── */

export const LEAGUES = ["Bronce", "Plata", "Oro", "Zafiro", "Rubí", "Esmeralda", "Amatista", "Perla", "Obsidiana", "Diamante"] as const;
export const LEAGUE_SIZE = 30;
const PRIZES = [30, 20, 10];

/** Semana de liga: de lunes 00:00 a domingo 23:59 (hora de Argentina, UTC−3, igual para todos). */
const LEAGUE_TZ = "America/Argentina/Buenos_Aires";
export function weekKey(d = new Date()): string {
  const day = dayIn(d, LEAGUE_TZ);
  const x = new Date(`${day}T12:00:00Z`);
  x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7));
  return x.toISOString().slice(0, 10);
}
/** Instante en que empieza una semana de liga (lunes 00:00 en Argentina = 03:00 UTC). */
export function weekStart(week: string): Date {
  return new Date(`${week}T03:00:00Z`);
}
export function previousWeek(week: string): string {
  return weekKey(new Date(weekStart(week).getTime() - DAY / 2));
}

export function displayName(name: string | null | undefined, id: string): string {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return `Aprendiz ${sha256(id).slice(0, 4).toUpperCase()}`;
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1]![0]!.toUpperCase()}.` : parts[0]!;
}

interface Standing { userId: string; name: string; xp: number; rank: number; joinedAt: Date }

async function groupStandings(week: string, groupId: string): Promise<Standing[]> {
  const start = weekStart(week);
  const end = new Date(start.getTime() + 7 * DAY);
  const members = await db
    .select({ userId: schema.leagueMembers.userId, joinedAt: schema.leagueMembers.joinedAt, name: schema.users.name })
    .from(schema.leagueMembers)
    .innerJoin(schema.users, eq(schema.users.id, schema.leagueMembers.userId))
    .where(and(eq(schema.leagueMembers.week, week), eq(schema.leagueMembers.groupId, groupId)))
    .all();
  if (!members.length) return [];
  const xp = await db
    .select({ userId: schema.activity.userId, n: sql<number>`sum(${schema.activity.xp})` })
    .from(schema.activity)
    .where(and(inArray(schema.activity.userId, members.map((m) => m.userId)), gte(schema.activity.createdAt, start), lt(schema.activity.createdAt, end)))
    .groupBy(schema.activity.userId)
    .all();
  const byUser = new Map(xp.map((r) => [r.userId, Number(r.n)]));
  return members
    .map((m) => ({ userId: m.userId, name: displayName(m.name, m.userId), xp: byUser.get(m.userId) ?? 0, joinedAt: m.joinedAt, rank: 0 }))
    .sort((a, b) => b.xp - a.xp || a.joinedAt.getTime() - b.joinedAt.getTime())
    .map((s, i) => ({ ...s, rank: i + 1 }));
}

/** Cuántos suben y bajan en un grupo de n personas. */
export function zones(n: number, tier: number) {
  const promote = tier >= LEAGUES.length - 1 ? 0 : n >= 5 ? Math.max(1, Math.floor(n * 0.2)) : n >= 2 ? 1 : 0;
  const demote = tier === 0 || n < 10 ? 0 : Math.floor(n * 0.15);
  return { promote, demote };
}

/** Resultado de la semana pasada para alguien: nueva liga y premio. */
async function settlePreviousWeek(userId: string, prev: { week: string; tier: number; groupId: string }, current: string) {
  if (prev.week !== previousWeek(current)) return prev.tier; // estuvo semanas sin actividad: conserva la liga
  const st = await groupStandings(prev.week, prev.groupId);
  const me = st.find((s) => s.userId === userId);
  if (!me) return prev.tier;
  const { promote, demote } = zones(st.length, prev.tier);
  let tier = prev.tier;
  if (me.xp > 0 && me.rank <= promote) tier = Math.min(LEAGUES.length - 1, prev.tier + 1);
  else if (demote > 0 && me.rank > st.length - demote) tier = Math.max(0, prev.tier - 1);
  const prize = st.length >= 3 && me.xp > 0 ? PRIZES[me.rank - 1] : undefined;
  if (prize && (await grantGems(userId, prize, "liga", prev.week))) {
    await queueCelebration({ kind: "liga", title: `Terminaste ${me.rank}.º en la liga ${LEAGUES[prev.tier]}`, gems: prize });
  }
  if (tier > prev.tier) await queueCelebration({ kind: "liga", title: `Subiste a la liga ${LEAGUES[tier]}`, gems: 0 });
  return tier;
}

/** Entra a la liga de esta semana con la primera actividad (si no eligió quedar fuera). */
export async function ensureLeagueMembership(userId: string) {
  const u = await db.select({ optOut: schema.users.leagueOptOut }).from(schema.users).where(eq(schema.users.id, userId)).get();
  if (!u || u.optOut) return null;
  const week = weekKey();
  const existing = await db.select().from(schema.leagueMembers).where(and(eq(schema.leagueMembers.week, week), eq(schema.leagueMembers.userId, userId))).get();
  if (existing) return existing;
  const prev = await db.select().from(schema.leagueMembers).where(and(eq(schema.leagueMembers.userId, userId), lt(schema.leagueMembers.week, week))).orderBy(desc(schema.leagueMembers.week)).limit(1).get();
  const tier = prev ? await settlePreviousWeek(userId, prev, week) : 0;
  const open = await db
    .select({ groupId: schema.leagueMembers.groupId, n: sql<number>`count(*)` })
    .from(schema.leagueMembers)
    .where(and(eq(schema.leagueMembers.week, week), eq(schema.leagueMembers.tier, tier)))
    .groupBy(schema.leagueMembers.groupId)
    .having(sql`count(*) < ${LEAGUE_SIZE}`)
    .orderBy(asc(sql`count(*)`))
    .limit(1)
    .get();
  const groupId = open?.groupId ?? `${week}:${tier}:${newId().slice(0, 10)}`;
  const row = { week, userId, tier, groupId, joinedAt: new Date() };
  await db.insert(schema.leagueMembers).values(row).onConflictDoNothing().run();
  return row;
}

export async function leagueView(userId: string) {
  const week = weekKey();
  const me = await db.select().from(schema.leagueMembers).where(and(eq(schema.leagueMembers.week, week), eq(schema.leagueMembers.userId, userId))).get();
  const endsAt = new Date(weekStart(week).getTime() + 7 * DAY);
  if (!me) return { joined: false as const, endsAt };
  const standings = await groupStandings(week, me.groupId);
  return { joined: true as const, endsAt, tier: me.tier, league: LEAGUES[me.tier]!, standings, zones: zones(standings.length, me.tier) };
}

/* ───────────────────────── Desafíos diarios ───────────────────────── */

type DayStats = { lessons: number; exercises: number; assessments: number; reviews: number; xp: number; goal: number };
interface ChallengeDef { id: string; title: string; gems: number; target: (s: DayStats) => number; value: (s: DayStats) => number }

const ALWAYS: ChallengeDef = { id: "meta", title: "Cumple tu meta diaria", gems: 10, target: (s) => s.goal, value: (s) => s.xp };
const POOL: ChallengeDef[] = [
  { id: "lecciones-2", title: "Completa 2 lecciones", gems: 10, target: () => 2, value: (s) => s.lessons },
  { id: "lecciones-3", title: "Completa 3 lecciones", gems: 15, target: () => 3, value: (s) => s.lessons },
  { id: "ejercicio-1", title: "Resuelve un ejercicio nuevo", gems: 15, target: () => 1, value: (s) => s.exercises },
  { id: "xp-50", title: "Suma 50 XP", gems: 10, target: () => 50, value: (s) => s.xp },
  { id: "xp-80", title: "Suma 80 XP", gems: 15, target: () => 80, value: (s) => s.xp },
  { id: "evaluacion-1", title: "Termina una evaluación", gems: 15, target: () => 1, value: (s) => s.assessments },
];

function pickChallenges(userId: string, day: string): ChallengeDef[] {
  const h = sha256(`${userId}:${day}`);
  const a = parseInt(h.slice(0, 8), 16) % POOL.length;
  let b = parseInt(h.slice(8, 16), 16) % (POOL.length - 1);
  if (b >= a) b++;
  return [ALWAYS, POOL[a]!, POOL[b]!];
}

async function dayStats(userId: string, timeZone: string | null): Promise<{ day: string; stats: DayStats }> {
  const t = await totals(userId, timeZone);
  const day = dayIn(new Date(), timeZone);
  // Últimas 36 h alcanzan para cubrir "hoy" en cualquier zona horaria.
  const rows = await db.select({ type: schema.activity.type, xp: schema.activity.xp, at: schema.activity.createdAt }).from(schema.activity)
    .where(and(eq(schema.activity.userId, userId), gte(schema.activity.createdAt, new Date(Date.now() - 1.5 * DAY)))).all();
  const today = rows.filter((r) => dayIn(r.at, timeZone) === day);
  const count = (type: string) => today.filter((r) => r.type === type).length;
  return { day, stats: { lessons: count("lesson"), exercises: count("exercise"), assessments: count("assessment"), reviews: count("review"), xp: t.todayXp, goal: t.goal } };
}

export async function dailyChallenges(userId: string, timeZone: string | null) {
  const { day, stats } = await dayStats(userId, timeZone);
  const claimed = await db.select({ ref: schema.gemLedger.ref }).from(schema.gemLedger)
    .where(and(eq(schema.gemLedger.userId, userId), eq(schema.gemLedger.reason, "desafio"), sql`${schema.gemLedger.ref} like ${day + ":%"}`)).all();
  const done = new Set(claimed.map((c) => c.ref.slice(day.length + 1)));
  return pickChallenges(userId, day).map((c) => {
    const target = c.target(stats);
    const value = Math.min(target, c.value(stats));
    return { id: c.id, title: c.title, gems: c.gems, target, value, complete: value >= target, rewarded: done.has(c.id) };
  });
}

async function settleChallenges(userId: string, timeZone: string | null) {
  const { day } = await dayStats(userId, timeZone);
  for (const c of await dailyChallenges(userId, timeZone)) {
    if (c.complete && !c.rewarded && (await grantGems(userId, c.gems, "desafio", `${day}:${c.id}`))) {
      await queueCelebration({ kind: "desafio", title: c.title, gems: c.gems });
    }
  }
}

/* ───────────────────────── Logros con niveles ───────────────────────── */

export const TIERS = ["Bronce", "Plata", "Oro", "Diamante"] as const;
const TIER_GEMS = [10, 25, 50, 100];

interface AchievementDef { id: string; title: string; icon: string; unit: string; steps: [number, number, number, number] }
export const ACHIEVEMENTS: AchievementDef[] = [
  { id: "constancia", title: "Constancia", icon: "🔥", unit: "días de racha", steps: [3, 7, 30, 100] },
  { id: "estudio", title: "Estudio", icon: "📚", unit: "lecciones", steps: [5, 25, 100, 300] },
  { id: "practica", title: "Práctica", icon: "🛠️", unit: "ejercicios", steps: [3, 15, 50, 150] },
  { id: "validacion", title: "Evaluaciones", icon: "🎯", unit: "habilidades validadas", steps: [1, 5, 15, 30] },
  { id: "experiencia", title: "Experiencia", icon: "⚡", unit: "XP", steps: [500, 2500, 10000, 40000] },
  { id: "repaso", title: "Memoria", icon: "🧠", unit: "repasos", steps: [5, 25, 100, 300] },
  { id: "ligas", title: "Ligas", icon: "🏆", unit: "ligas subidas", steps: [1, 3, 5, 9] },
];

export async function achievementProgress(userId: string, timeZone: string | null) {
  const [t, done, solved, statuses, reviews, maxTier] = await Promise.all([
    totals(userId, timeZone),
    completedLessonSlugs(userId),
    solvedExerciseIds(userId),
    skillStatuses(userId),
    db.select({ n: sql<number>`count(*)` }).from(schema.activity).where(and(eq(schema.activity.userId, userId), eq(schema.activity.type, "review"))).get(),
    db.select({ n: sql<number>`coalesce(max(${schema.leagueMembers.tier}), 0)` }).from(schema.leagueMembers).where(eq(schema.leagueMembers.userId, userId)).get(),
  ]);
  const values: Record<string, number> = {
    constancia: t.bestStreak,
    estudio: done.size,
    practica: solved.size,
    validacion: statuses.filter((s) => s.validatedLevel > 0).length,
    experiencia: t.xp,
    repaso: Number(reviews?.n ?? 0),
    ligas: Number(maxTier?.n ?? 0),
  };
  return ACHIEVEMENTS.map((a) => {
    const value = values[a.id] ?? 0;
    const tier = a.steps.filter((s) => value >= s).length - 1; // -1 = ninguno todavía
    const next = a.steps[tier + 1];
    return { ...a, value, tier, tierName: tier >= 0 ? TIERS[tier] : null, next: next ?? null, gems: TIER_GEMS };
  });
}

async function settleAchievements(userId: string, timeZone: string | null) {
  for (const a of await achievementProgress(userId, timeZone)) {
    for (let i = 0; i <= a.tier; i++) {
      if (await grantGems(userId, TIER_GEMS[i]!, "logro", `${a.id}:${i}`)) {
        await queueCelebration({ kind: "logro", title: a.title, tier: TIERS[i]!, gems: TIER_GEMS[i]! });
      }
    }
  }
}

/** Después de cada actividad: liga de la semana, desafíos del día y logros. */
export async function afterActivity(userId: string) {
  const u = await db.select({ tz: schema.users.timeZone }).from(schema.users).where(eq(schema.users.id, userId)).get();
  const tz = u?.tz ?? null;
  await ensureLeagueMembership(userId);
  await settleChallenges(userId, tz);
  await settleAchievements(userId, tz);
}
