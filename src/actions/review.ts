"use server";

import { requireUser } from "@/auth/session";
import { rateLimit } from "@/lib/rate-limit";
import { gradeReview, REVIEW_BATCH, type ReviewOutcome } from "@/server/review";
import { recordActivity } from "@/server/progress";

export type ReviewState = { results?: ReviewOutcome[]; error?: string };

export async function submitReview(_prev: ReviewState, formData: FormData): Promise<ReviewState> {
  const user = await requireUser("/app/repaso");
  if (!(await rateLimit(`review:${user.id}`, 60, 60 * 60 * 1000))) return { error: "Hiciste muchos repasos seguidos. Vuelve en un rato." };
  const answers = new Map<string, number>();
  for (const [k, v] of formData.entries()) {
    if (!k.startsWith("q_") || typeof v !== "string" || k.length > 80) continue;
    const n = Number(v);
    if (Number.isInteger(n) && n >= 0 && n <= 3) answers.set(k.slice(2), n);
    if (answers.size >= REVIEW_BATCH) break;
  }
  // Las preguntas sin responder cuentan como falladas.
  for (const id of String(formData.get("ids") ?? "").split(",").slice(0, REVIEW_BATCH)) if (id && id.length <= 78 && !answers.has(id)) answers.set(id, -1);
  const results = await gradeReview(user.id, answers);
  if (results.length) await recordActivity(user.id, "review", `${results.length}`, results.filter((r) => r.correct).length * 2);
  // Sin revalidar: la página volvería a renderizarse sin preguntas vencidas y ocultaría los resultados.
  return { results };
}
