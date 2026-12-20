import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getCurrentUser } from "@/auth/session";
import { audit } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";

/** Portabilidad de datos: el usuario descarga todo lo que guardamos sobre él. */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  if (!await rateLimit(`export:${user.id}`, 10, 3_600_000)) return NextResponse.json({ error: "Demasiadas descargas" }, { status: 429 });
  await audit("account.exported", user.id);
  const plans = await db.select().from(schema.careerPlans).where(eq(schema.careerPlans.userId, user.id)).all();
  const data = {
    user: { email: user.email, name: user.name, timeZone: user.timeZone, publicProfile: Boolean(user.publicId), createdAt: user.createdAt },
    lessons: await db.select().from(schema.lessonProgress).where(eq(schema.lessonProgress.userId, user.id)).all(),
    assessments: await db
      .select({
        skillId: schema.assessments.skillId,
        selfLevel: schema.assessments.selfLevel,
        score: schema.assessments.score,
        validatedLevel: schema.assessments.validatedLevel,
        verdict: schema.assessments.verdict,
        createdAt: schema.assessments.createdAt,
      })
      .from(schema.assessments)
      .where(eq(schema.assessments.userId, user.id))
      .all(),
    plans: await Promise.all(
      plans.map(async (p) => ({
        ...p,
        items: await db.select().from(schema.planItems).where(eq(schema.planItems.planId, p.id)).all(),
      })),
    ),
    activity: await db.select().from(schema.activity).where(eq(schema.activity.userId, user.id)).all(),
    exercisesSolved: await db.select().from(schema.exerciseSolved).where(eq(schema.exerciseSolved.userId, user.id)).all(),
    submissions: await db
      .select({ exerciseId: schema.exerciseSubmissions.exerciseId, passed: schema.exerciseSubmissions.passed, total: schema.exerciseSubmissions.total, accepted: schema.exerciseSubmissions.accepted, code: schema.exerciseSubmissions.code, createdAt: schema.exerciseSubmissions.createdAt })
      .from(schema.exerciseSubmissions)
      .where(eq(schema.exerciseSubmissions.userId, user.id))
      .all(),
    lessonFeedback: await db
      .select({ lessonSlug: schema.lessonFeedback.lessonSlug, helpful: schema.lessonFeedback.helpful, comment: schema.lessonFeedback.comment, createdAt: schema.lessonFeedback.createdAt })
      .from(schema.lessonFeedback)
      .where(eq(schema.lessonFeedback.userId, user.id))
      .all(),
    review: await db
      .select({ questionId: schema.reviewItems.questionId, skillId: schema.reviewItems.skillId, intervalDays: schema.reviewItems.intervalDays, dueAt: schema.reviewItems.dueAt })
      .from(schema.reviewItems)
      .where(eq(schema.reviewItems.userId, user.id))
      .all(),
    // Los códigos de recuperación no se exportan: solo guardamos su hash y no sirven fuera de Forja.
  };
  return new NextResponse(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="forja-mis-datos.json"',
      "Cache-Control": "no-store",
    },
  });
}
