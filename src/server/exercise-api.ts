import "server-only";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db, schema } from "@/db";
import { getCurrentUser } from "@/auth/session";
import { exerciseById } from "@/content/exercises-bank";
import { checkSameOrigin, readJsonLimited } from "@/lib/csrf";
import { rateLimit } from "@/lib/rate-limit";
import { audit } from "@/lib/audit";
import { newId } from "@/lib/crypto";
import { runExercise, RunnerBusy, type RunMode } from "@/runner";
import { MAX_CODE_BYTES } from "@/runner/types";
import { recordActivity } from "@/server/progress";

const bodySchema = z.object({ code: z.string().max(MAX_CODE_BYTES) });
const json = (data: unknown, status = 200) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });

const LIMITS: Record<RunMode, { perMinute: number; perHour: number }> = {
  run: { perMinute: 20, perHour: 300 },
  submit: { perMinute: 6, perHour: 100 },
};

export async function handleExercise(req: Request, id: string, mode: RunMode) {
  const csrf = checkSameOrigin(req);
  if (csrf) {
    await audit("security.csrf_blocked", null, { reason: csrf, path: `exercise/${mode}` });
    return json({ error: "Solicitud rechazada." }, 403);
  }
  const user = await getCurrentUser();
  if (!user) return json({ error: "Inicia sesión para ejecutar código." }, 401);
  if (!/^[a-z0-9-]{3,100}$/.test(id)) return json({ error: "Ejercicio inexistente." }, 404);
  const exercise = exerciseById.get(id);
  if (!exercise) return json({ error: "Ejercicio inexistente." }, 404);

  const lim = LIMITS[mode];
  if (!await rateLimit(`run:${mode}:m:${user.id}`, lim.perMinute, 60_000) || !await rateLimit(`run:${mode}:h:${user.id}`, lim.perHour, 3_600_000)) {
    await audit("runner.rate_limited", user.id, { mode, exercise: id });
    return json({ error: "Demasiadas ejecuciones seguidas. Espera un minuto." }, 429);
  }

  const raw = await readJsonLimited<unknown>(req, MAX_CODE_BYTES * 2);
  const parsed = bodySchema.safeParse(raw);
  if (!parsed.success) return json({ error: `El código es inválido o supera ${MAX_CODE_BYTES / 1024} KB.` }, 400);

  try {
    const result = await runExercise(exercise, parsed.data.code, mode);
    if (mode === "run" || result.unavailable) return json(result);

    const accepted = result.total > 0 && result.passed === result.total;
    await db.insert(schema.exerciseSubmissions)
      .values({ id: newId(), userId: user.id, exerciseId: id, skillId: exercise.skillId, passed: result.passed, total: result.total, accepted, code: parsed.data.code, createdAt: new Date() })
      .run();
    let firstSolve = false;
    if (accepted) {
      const ins = await db
        .insert(schema.exerciseSolved)
        .values({ userId: user.id, exerciseId: id, skillId: exercise.skillId, solvedAt: new Date() })
        .onConflictDoNothing()
        .run();
      firstSolve = ins.rowsAffected > 0;
      if (firstSolve) await recordActivity(user.id, "exercise", id, 20 + exercise.difficulty * 15);
    }
    await audit("exercise.submitted", user.id, { exercise: id, accepted });
    return json({ ...result, accepted, firstSolve, xp: firstSolve ? 20 + exercise.difficulty * 15 : 0 });
  } catch (e) {
    if (e instanceof RunnerBusy) return json({ error: e.message }, 503);
    console.error("[forja] runner", e);
    return json({ error: "No pudimos ejecutar tu código. Intenta de nuevo." }, 500);
  }
}
