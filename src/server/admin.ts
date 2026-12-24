import "server-only";
import { and, desc, gte, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { tracks } from "@/content";
import type { SessionUser } from "@/auth/session";

/** Lista de emails con acceso al panel interno (ADMIN_EMAILS, separados por coma). */
export function isAdmin(user: Pick<SessionUser, "email"> | null): boolean {
  if (!user) return false;
  const list = (process.env.ADMIN_EMAILS ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  return list.includes(user.email.toLowerCase());
}

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000);
const dayStr = (d: Date) => d.toISOString().slice(0, 10);

export async function overview() {
  const n = async (q: Promise<{ n: number } | undefined>) => Number((await q)?.n ?? 0);
  const users = await n(db.select({ n: sql<number>`count(*)` }).from(schema.users).get());
  const new7 = await n(db.select({ n: sql<number>`count(*)` }).from(schema.users).where(gte(schema.users.createdAt, daysAgo(7))).get());
  const new30 = await n(db.select({ n: sql<number>`count(*)` }).from(schema.users).where(gte(schema.users.createdAt, daysAgo(30))).get());
  const active7 = await n(db.select({ n: sql<number>`count(distinct ${schema.activity.userId})` }).from(schema.activity).where(gte(schema.activity.createdAt, daysAgo(7))).get());
  const since = dayStr(daysAgo(30));
  const ev = await db
    .select({ name: schema.eventCounts.name, n: sql<number>`sum(${schema.eventCounts.count})` })
    .from(schema.eventCounts)
    .where(gte(schema.eventCounts.day, since))
    .groupBy(schema.eventCounts.name)
    .all();
  const byName = new Map(ev.map((e) => [e.name, Number(e.n)]));
  return { users, new7, new30, active7, lessonViews30: byName.get("lesson_view") ?? 0, lessonEnds30: byName.get("lesson_end") ?? 0, trackViews30: byName.get("track_view") ?? 0 };
}

export interface LessonStats { slug: string; title: string; views: number; ends: number; completions: number; yes: number; no: number }

/** Embudo por lección: visitas y lecturas completas (30 días), marcadas como completadas y votos. */
export async function lessonStats(): Promise<Map<string, LessonStats>> {
  const since = dayStr(daysAgo(30));
  const ev = await db
    .select({ name: schema.eventCounts.name, ref: schema.eventCounts.ref, n: sql<number>`sum(${schema.eventCounts.count})` })
    .from(schema.eventCounts)
    .where(and(gte(schema.eventCounts.day, since), sql`${schema.eventCounts.name} in ('lesson_view','lesson_end')`))
    .groupBy(schema.eventCounts.name, schema.eventCounts.ref)
    .all();
  const comp = await db
    .select({ slug: schema.lessonProgress.lessonSlug, n: sql<number>`count(*)` })
    .from(schema.lessonProgress)
    .groupBy(schema.lessonProgress.lessonSlug)
    .all();
  const fb = await db
    .select({ slug: schema.lessonFeedback.lessonSlug, yes: sql<number>`sum(${schema.lessonFeedback.helpful})`, n: sql<number>`count(*)` })
    .from(schema.lessonFeedback)
    .groupBy(schema.lessonFeedback.lessonSlug)
    .all();
  const map = new Map<string, LessonStats>();
  for (const t of tracks) for (const l of t.lessons) map.set(l.slug, { slug: l.slug, title: l.title, views: 0, ends: 0, completions: 0, yes: 0, no: 0 });
  for (const e of ev) {
    const s = map.get(e.ref);
    if (!s) continue;
    if (e.name === "lesson_view") s.views = Number(e.n);
    else s.ends = Number(e.n);
  }
  for (const c of comp) {
    const s = map.get(c.slug);
    if (s) s.completions = Number(c.n);
  }
  for (const f of fb) {
    const s = map.get(f.slug);
    if (s) {
      s.yes = Number(f.yes);
      s.no = Number(f.n) - Number(f.yes);
    }
  }
  return map;
}

export async function trackViews(): Promise<Map<string, number>> {
  const rows = await db
    .select({ ref: schema.eventCounts.ref, n: sql<number>`sum(${schema.eventCounts.count})` })
    .from(schema.eventCounts)
    .where(and(gte(schema.eventCounts.day, dayStr(daysAgo(30))), sql`${schema.eventCounts.name} = 'track_view'`))
    .groupBy(schema.eventCounts.ref)
    .all();
  return new Map(rows.map((r) => [r.ref, Number(r.n)]));
}

export async function recentComments(limit = 50) {
  return db
    .select({ slug: schema.lessonFeedback.lessonSlug, helpful: schema.lessonFeedback.helpful, comment: schema.lessonFeedback.comment, createdAt: schema.lessonFeedback.createdAt })
    .from(schema.lessonFeedback)
    .where(sql`${schema.lessonFeedback.comment} is not null`)
    .orderBy(desc(schema.lessonFeedback.createdAt))
    .limit(limit)
    .all();
}

/** Visitas a lecciones por día (últimos 30 días). */
export async function dailyViews() {
  const rows = await db
    .select({ day: schema.eventCounts.day, n: sql<number>`sum(${schema.eventCounts.count})` })
    .from(schema.eventCounts)
    .where(and(gte(schema.eventCounts.day, dayStr(daysAgo(29))), sql`${schema.eventCounts.name} = 'lesson_view'`))
    .groupBy(schema.eventCounts.day)
    .all();
  const m = new Map(rows.map((r) => [r.day, Number(r.n)]));
  return Array.from({ length: 30 }, (_, i) => {
    const d = dayStr(daysAgo(29 - i));
    return { day: d, n: m.get(d) ?? 0 };
  });
}

/** Compras de gemas y pedidos de arrepentimiento (para gestionar devoluciones). */
export async function shopOverview() {
  const orders = await db
    .select({ id: schema.gemOrders.id, gems: schema.gemOrders.gems, amount: schema.gemOrders.amount, status: schema.gemOrders.status, paymentId: schema.gemOrders.paymentId, createdAt: schema.gemOrders.createdAt, email: schema.users.email })
    .from(schema.gemOrders)
    .leftJoin(schema.users, sql`${schema.users.id} = ${schema.gemOrders.userId}`)
    .orderBy(desc(schema.gemOrders.createdAt))
    .limit(30)
    .all();
  const requests = await db.select().from(schema.withdrawalRequests).orderBy(desc(schema.withdrawalRequests.createdAt)).limit(30).all();
  const revenue = await db.select({ n: sql<number>`coalesce(sum(${schema.gemOrders.amount}), 0)` }).from(schema.gemOrders).where(and(sql`${schema.gemOrders.status} = 'approved'`, gte(schema.gemOrders.createdAt, daysAgo(30)))).get();
  return { orders, requests, revenue30: Number(revenue?.n ?? 0) };
}
