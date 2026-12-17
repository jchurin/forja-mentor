import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireUser } from "@/auth/session";
import { skillById, levelNames, lessonsForSkill } from "@/content";
import { questionById } from "@/content/quiz-bank";
import { submitAssessment } from "@/actions/assessments";
import { Inline } from "@/components/rich-text";
import { Button, LinkButton, Panel, Pill } from "@/components/ui";

export const metadata: Metadata = { title: "Evaluación" };

export default async function AssessmentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(`/app/evaluaciones/${id}`);
  if (!/^[A-Za-z0-9_-]{8,32}$/.test(id)) notFound();
  // Filtrar por userId: un usuario nunca puede ver intentos ajenos (IDOR).
  const a = await db
    .select()
    .from(schema.assessments)
    .where(and(eq(schema.assessments.id, id), eq(schema.assessments.userId, user.id)))
    .get();
  if (!a) notFound();
  const skill = skillById.get(a.skillId);
  const questions = a.questionIds.map((q) => questionById.get(q)).filter((q) => q !== undefined);

  if (!a.finishedAt) {
    return (
      <div className="mx-auto max-w-3xl">
        <p className="text-sm text-ink-2"><Link href="/app/evaluaciones" className="hover:underline">Evaluaciones</Link> / {skill?.name}</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Evaluación de {skill?.name}</h1>
        <p className="mt-2 text-ink-2">
          Te autoevaluaste en nivel {a.selfLevel} ({levelNames[a.selfLevel]}). Responde las {questions.length} preguntas; las que dejes sin responder cuentan como incorrectas.
        </p>
        <form action={submitAssessment} className="mt-8 space-y-6">
          <input type="hidden" name="assessmentId" value={a.id} />
          {questions.map((q, i) => (
            <fieldset key={q.id} className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <legend className="sr-only">Pregunta {i + 1}</legend>
              <p className="mb-1 text-sm text-ink-2">Pregunta {i + 1} de {questions.length}</p>
              <p className="mb-4 text-lg font-semibold"><Inline text={q.prompt} /></p>
              <div className="space-y-2">
                {q.options.map((opt, j) => (
                  <label key={j} className="flex cursor-pointer items-start gap-3 rounded-xl border border-line p-3 hover:border-ink-2 has-[:checked]:border-accent has-[:checked]:bg-accent-soft">
                    <input type="radio" name={`q_${q.id}`} value={j} className="mt-1 accent-[var(--accent)]" />
                    <span className="min-w-0 flex-1"><Inline text={opt} /></span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <Button type="submit" size="lg" className="w-full sm:w-auto">Enviar respuestas</Button>
        </form>
      </div>
    );
  }

  const verdictText = {
    alineada: "Tu autoevaluación coincide con el resultado. Buen autoconocimiento.",
    sobreestimada: "Te evaluaste por encima del resultado. Repasa las lecciones y vuelve a intentarlo.",
    subestimada: "¡Sabes más de lo que crees! Tu nivel validado supera tu autoevaluación.",
    "en-curso": "",
  }[a.verdict];
  const nextLesson = lessonsForSkill(a.skillId)[0];

  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-sm text-ink-2"><Link href="/app/evaluaciones" className="hover:underline">Evaluaciones</Link> / {skill?.name}</p>
      <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Resultado: {skill?.name}</h1>
      <Panel className="mt-6" as="div">
        <div className="grid gap-6 sm:grid-cols-3" data-testid="assessment-result">
          <div>
            <p className="text-sm text-ink-2">Puntaje</p>
            <p className="font-display text-4xl font-bold tabular-nums">{a.score}%</p>
          </div>
          <div>
            <p className="text-sm text-ink-2">Autoevaluación</p>
            <p className="font-display text-4xl font-bold">{a.selfLevel}</p>
            <p className="text-sm text-ink-2">{levelNames[a.selfLevel]}</p>
          </div>
          <div>
            <p className="text-sm text-ink-2">Nivel validado</p>
            <p className="font-display text-4xl font-bold text-ember">{a.validatedLevel}</p>
            <p className="text-sm text-ink-2">{levelNames[a.validatedLevel ?? 0]}</p>
          </div>
        </div>
        <p className="mt-5 border-t border-line pt-4">
          <Pill tone={a.verdict === "alineada" ? "success" : a.verdict === "sobreestimada" ? "danger" : "accent"}>
            {a.verdict === "alineada" ? "Alineada" : a.verdict === "sobreestimada" ? "Sobreestimada" : "Subestimada"}
          </Pill>{" "}
          <span className="text-ink-2">{verdictText}</span>
        </p>
      </Panel>

      <h2 className="mt-10 mb-4 text-xl font-semibold">Repaso</h2>
      <ol className="space-y-4">
        {questions.map((q, i) => {
          const ok = a.answers?.[i] === q.answer;
          return (
            <li key={q.id} className="rounded-2xl border border-line bg-surface p-5">
              <p className="flex items-start gap-2 font-semibold">
                <span aria-hidden="true" className={ok ? "text-success" : "text-danger"}>{ok ? "✓" : "✗"}</span>
                <span className="min-w-0 flex-1">
                  <span className="sr-only">{ok ? "Correcta: " : "Incorrecta: "}</span>
                  <Inline text={q.prompt} />
                </span>
              </p>
              <p className="mt-2 text-sm text-ink-2"><Inline text={q.explanation} /></p>
            </li>
          );
        })}
      </ol>
      <div className="mt-8 flex flex-wrap gap-3">
        <LinkButton href={`/app/evaluaciones?skill=${a.skillId}`}>Intentar de nuevo</LinkButton>
        {nextLesson && <LinkButton href={`/aprender/${nextLesson.trackSlug}`} variant="secondary">Repasar {skill?.name}</LinkButton>}
        <LinkButton href="/app/reportes" variant="ghost">Ver reportes</LinkButton>
      </div>
    </div>
  );
}
