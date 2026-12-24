"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, gte, isNull } from "drizzle-orm";
import { z } from "zod";
import { db, schema } from "@/db";
import { requireUser } from "@/auth/session";
import { skillById, scoreToLevel } from "@/content";
import { questionById, questionsForSkill, quizSizeFor } from "@/content/quiz-bank";
import { newId } from "@/lib/crypto";
import { rateLimit } from "@/lib/rate-limit";
import { recordActivity } from "@/server/progress";
import { scheduleMissed } from "@/server/review";

// 30 preguntas: 60 minutos (unos 2 por pregunta, las de código llevan más).
const ATTEMPT_TTL = 60 * 60 * 1000;

const startSchema = z.object({
  skillId: z.string().refine((v) => skillById.has(v), "Habilidad inválida"),
  selfLevel: z.coerce.number().int().min(1).max(5),
});

export type StartState = { error?: string };

export async function startAssessment(_prev: StartState, formData: FormData): Promise<StartState> {
  const user = await requireUser("/app/evaluaciones");
  const parsed = startSchema.safeParse({ skillId: formData.get("skillId"), selfLevel: formData.get("selfLevel") });
  if (!parsed.success) return { error: "Elige una habilidad y tu nivel percibido del 1 al 5." };
  if (!await rateLimit(`assess:${user.id}`, 20, 60 * 60 * 1000)) {
    return { error: "Hiciste muchas evaluaciones en la última hora. Descansa y vuelve más tarde." };
  }
  const { skillId, selfLevel } = parsed.data;

  // Reutiliza un intento en curso reciente para no permitir "rerolls" de preguntas.
  const open = await db
    .select()
    .from(schema.assessments)
    .where(
      and(
        eq(schema.assessments.userId, user.id),
        eq(schema.assessments.skillId, skillId),
        isNull(schema.assessments.finishedAt),
        gte(schema.assessments.createdAt, new Date(Date.now() - ATTEMPT_TTL)),
      ),
    )
    .get();
  if (open) {
    await db.update(schema.assessments).set({ selfLevel }).where(eq(schema.assessments.id, open.id)).run();
    redirect(`/app/evaluaciones/${open.id}`);
  }

  // Muestreo balanceado por dificultad (≈30% fácil, 40% media, 30% difícil) y orden aleatorio.
  const pool = questionsForSkill(skillId);
  const size = Math.min(quizSizeFor(skillId), pool.length);
  const quota = { 1: Math.round(size * 0.3), 2: Math.round(size * 0.4), 3: 0 } as Record<1 | 2 | 3, number>;
  quota[3] = size - quota[1] - quota[2];
  const chosen: string[] = [];
  for (const d of [1, 2, 3] as const) chosen.push(...shuffle(pool.filter((q) => q.difficulty === d)).slice(0, quota[d]).map((q) => q.id));
  for (const q of shuffle(pool)) if (chosen.length < size && !chosen.includes(q.id)) chosen.push(q.id);
  const picked = shuffle(chosen);
  const id = newId();
  await db.insert(schema.assessments)
    .values({ id, userId: user.id, skillId, selfLevel, questionIds: picked, verdict: "en-curso", createdAt: new Date() })
    .run();
  redirect(`/app/evaluaciones/${id}`);
}

const idSchema = z.string().regex(/^[A-Za-z0-9_-]{8,32}$/);

export async function submitAssessment(formData: FormData) {
  const user = await requireUser("/app/evaluaciones");
  const id = idSchema.parse(formData.get("assessmentId"));
  const a = await db
    .select()
    .from(schema.assessments)
    .where(and(eq(schema.assessments.id, id), eq(schema.assessments.userId, user.id)))
    .get();
  if (!a) throw new Error("No encontrado");
  if (a.finishedAt) redirect(`/app/evaluaciones/${id}`);
  if (Date.now() - a.createdAt.getTime() > ATTEMPT_TTL) redirect(`/app/evaluaciones?expired=1`);

  const answers = a.questionIds.map((qid) => {
    const raw = formData.get(`q_${qid}`);
    const n = raw === null ? -1 : Number(raw);
    return Number.isInteger(n) && n >= 0 && n <= 3 ? n : -1;
  });
  let points = 0;
  let max = 0;
  a.questionIds.forEach((qid, i) => {
    const q = questionById.get(qid);
    if (!q) return;
    max += q.difficulty;
    if (answers[i] === q.answer) points += q.difficulty;
  });
  const score = max ? Math.round((points / max) * 100) : 0;
  const validatedLevel = scoreToLevel(score);
  const diff = a.selfLevel - validatedLevel;
  const verdict = diff >= 2 || (diff === 1 && a.selfLevel >= 3) ? "sobreestimada" : diff <= -1 ? "subestimada" : "alineada";

  // Actualización condicional: evita doble envío concurrente.
  const res = await db
    .update(schema.assessments)
    .set({ answers, score, validatedLevel, verdict, finishedAt: new Date() })
    .where(and(eq(schema.assessments.id, id), isNull(schema.assessments.finishedAt)))
    .run();
  if (res.rowsAffected > 0) {
    await recordActivity(user.id, "assessment", a.skillId, 15 + Math.round(score / 5));
    // Lo que falló vuelve mañana al repaso espaciado.
    const missed = a.questionIds.filter((qid, i) => questionById.get(qid) && answers[i] !== questionById.get(qid)!.answer);
    await scheduleMissed(user.id, missed.map((questionId) => ({ questionId, skillId: a.skillId })));
  }
  revalidatePath("/app", "layout");
  redirect(`/app/evaluaciones/${id}`);
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
