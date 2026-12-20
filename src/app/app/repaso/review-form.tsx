"use client";

import { useActionState } from "react";
import { submitReview, type ReviewState } from "@/actions/review";
import { Inline } from "@/components/inline";
import { Button, LinkButton } from "@/components/ui";

type Q = { id: string; prompt: string; options: readonly string[]; skill: string };

export function ReviewForm({ questions }: { questions: Q[] }) {
  const [state, action, pending] = useActionState<ReviewState, FormData>(submitReview, {});
  const results = state.results ? new Map(state.results.map((r) => [r.questionId, r])) : null;

  if (results) {
    const ok = state.results!.filter((r) => r.correct).length;
    return (
      <div className="space-y-4" data-testid="review-results">
        <p role="status" className="rounded-2xl border border-line bg-surface p-5 text-lg font-semibold">
          Acertaste {ok} de {state.results!.length}.{" "}
          <span className="font-normal text-ink-2">Las falladas vuelven mañana; las acertadas, más adelante.</span>
        </p>
        <ol className="space-y-4">
          {questions.map((q) => {
            const r = results.get(q.id);
            if (!r) return null;
            return (
              <li key={q.id} className="rounded-2xl border border-line bg-surface p-5">
                <p className="flex items-start gap-2 font-semibold">
                  <span aria-hidden="true" className={r.correct ? "text-success" : "text-danger"}>{r.correct ? "✓" : "✗"}</span>
                  <span className="min-w-0 flex-1">
                    <span className="sr-only">{r.correct ? "Correcta: " : "Incorrecta: "}</span>
                    <Inline text={q.prompt} />
                  </span>
                </p>
                {!r.correct && (
                  <p className="mt-2 text-sm">Respuesta correcta: <Inline text={q.options[r.answer] ?? ""} /></p>
                )}
                <p className="mt-2 text-sm text-ink-2"><Inline text={r.explanation} /></p>
                <p className="mt-2 text-xs text-ink-2">
                  {r.mastered ? "Dominada: sale del repaso." : `Vuelve en ${r.nextInDays} ${r.nextInDays === 1 ? "día" : "días"}.`}
                </p>
              </li>
            );
          })}
        </ol>
        <LinkButton href="/app/repaso" variant="secondary">Seguir repasando</LinkButton>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="ids" value={questions.map((q) => q.id).join(",")} />
      {questions.map((q, i) => (
        <fieldset key={q.id} className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <legend className="sr-only">Pregunta {i + 1}</legend>
          <p className="mb-1 text-sm text-ink-2">{q.skill} · {i + 1} de {questions.length}</p>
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
      {state.error && <p role="alert" className="text-danger">{state.error}</p>}
      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={pending}>{pending ? "Corrigiendo…" : "Corregir"}</Button>
    </form>
  );
}
