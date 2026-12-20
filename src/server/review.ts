import "server-only";
import { and, asc, eq, inArray, lte, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { questionById } from "@/content/quiz-bank";

/** Escalera de intervalos (días). Después del último acierto la pregunta se da por dominada. */
const LADDER = [1, 3, 7, 16, 35];
const DAY = 86_400_000;
export const REVIEW_BATCH = 10;

/** Agenda para mañana las preguntas falladas en una evaluación (o las reinicia si ya estaban). */
export async function scheduleMissed(userId: string, missed: { questionId: string; skillId: string }[]) {
  if (!missed.length) return;
  const now = Date.now();
  for (const m of missed) {
    await db.insert(schema.reviewItems)
      .values({ userId, questionId: m.questionId, skillId: m.skillId, intervalDays: LADDER[0]!, dueAt: new Date(now + LADDER[0]! * DAY), lapses: 0, updatedAt: new Date(now) })
      .onConflictDoUpdate({
        target: [schema.reviewItems.userId, schema.reviewItems.questionId],
        set: { intervalDays: LADDER[0]!, dueAt: new Date(now + LADDER[0]! * DAY), lapses: sql`${schema.reviewItems.lapses} + 1`, updatedAt: new Date(now) },
      })
      .run();
  }
}

export async function dueCount(userId: string) {
  const row = await db
    .select({ n: sql<number>`count(*)` })
    .from(schema.reviewItems)
    .where(and(eq(schema.reviewItems.userId, userId), lte(schema.reviewItems.dueAt, new Date())))
    .get();
  return Number(row?.n ?? 0);
}

export async function reviewSummary(userId: string) {
  const row = await db
    .select({ total: sql<number>`count(*)`, due: sql<number>`sum(case when ${schema.reviewItems.dueAt} <= ${Date.now()} then 1 else 0 end)`, next: sql<number | null>`min(${schema.reviewItems.dueAt})` })
    .from(schema.reviewItems)
    .where(eq(schema.reviewItems.userId, userId))
    .get();
  return { total: Number(row?.total ?? 0), due: Number(row?.due ?? 0), next: row?.next ? new Date(Number(row.next)) : null };
}

/** Preguntas vencidas, las más atrasadas primero. Solo las que siguen existiendo en el banco. */
export async function dueQuestions(userId: string, limit = REVIEW_BATCH) {
  const rows = await db
    .select()
    .from(schema.reviewItems)
    .where(and(eq(schema.reviewItems.userId, userId), lte(schema.reviewItems.dueAt, new Date())))
    .orderBy(asc(schema.reviewItems.dueAt))
    .limit(limit)
    .all();
  return rows.map((r) => ({ item: r, q: questionById.get(r.questionId) })).filter((x) => x.q !== undefined);
}

export interface ReviewOutcome { questionId: string; chosen: number; answer: number; explanation: string; correct: boolean; mastered: boolean; nextInDays: number | null }

/** Corrige una tanda de repaso. Solo cuenta preguntas que de verdad estaban vencidas para esta persona. */
export async function gradeReview(userId: string, answers: Map<string, number>): Promise<ReviewOutcome[]> {
  const ids = [...answers.keys()].slice(0, REVIEW_BATCH);
  if (!ids.length) return [];
  const items = await db
    .select()
    .from(schema.reviewItems)
    .where(and(eq(schema.reviewItems.userId, userId), inArray(schema.reviewItems.questionId, ids), lte(schema.reviewItems.dueAt, new Date())))
    .all();
  const now = Date.now();
  const out: ReviewOutcome[] = [];
  for (const it of items) {
    const q = questionById.get(it.questionId);
    if (!q) continue;
    const chosen = answers.get(it.questionId) ?? -1;
    const correct = chosen === q.answer;
    if (correct) {
      const step = LADDER.indexOf(it.intervalDays);
      const nextInterval = LADDER[step + 1];
      if (nextInterval === undefined) {
        await db.delete(schema.reviewItems).where(and(eq(schema.reviewItems.userId, userId), eq(schema.reviewItems.questionId, it.questionId))).run();
        out.push({ questionId: q.id, chosen, answer: q.answer, explanation: q.explanation, correct, mastered: true, nextInDays: null });
        continue;
      }
      await db.update(schema.reviewItems)
        .set({ intervalDays: nextInterval, dueAt: new Date(now + nextInterval * DAY), updatedAt: new Date(now) })
        .where(and(eq(schema.reviewItems.userId, userId), eq(schema.reviewItems.questionId, it.questionId)))
        .run();
      out.push({ questionId: q.id, chosen, answer: q.answer, explanation: q.explanation, correct, mastered: false, nextInDays: nextInterval });
    } else {
      await db.update(schema.reviewItems)
        .set({ intervalDays: LADDER[0]!, dueAt: new Date(now + LADDER[0]! * DAY), lapses: it.lapses + 1, updatedAt: new Date(now) })
        .where(and(eq(schema.reviewItems.userId, userId), eq(schema.reviewItems.questionId, it.questionId)))
        .run();
      out.push({ questionId: q.id, chosen, answer: q.answer, explanation: q.explanation, correct, mastered: false, nextInDays: LADDER[0]! });
    }
  }
  return out;
}
