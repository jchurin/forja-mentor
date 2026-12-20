"use client";

import { useActionState, useState } from "react";
import { sendLessonFeedback, type FeedbackState } from "@/actions/feedback";
import { Button } from "@/components/ui";

export function LessonFeedback({ slug }: { slug: string }) {
  const [state, action, pending] = useActionState<FeedbackState, FormData>(sendLessonFeedback, {});
  const [vote, setVote] = useState<"1" | "0" | null>(null);

  if (state.ok) {
    return (
      <p role="status" className="mt-8 rounded-2xl border border-line bg-surface p-5 text-ink-2" data-testid="feedback-thanks">
        Gracias. Leemos cada respuesta para mejorar las lecciones.
      </p>
    );
  }
  return (
    <form action={action} className="mt-8 rounded-2xl border border-line bg-surface p-5 sm:p-6" data-testid="lesson-feedback">
      <input type="hidden" name="slug" value={slug} />
      <fieldset>
        <legend className="text-lg font-semibold">¿Te sirvió esta lección?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {([["1", "Sí, se entendió"], ["0", "No del todo"]] as const).map(([v, label]) => (
            <label
              key={v}
              className={`inline-flex min-h-11 cursor-pointer items-center rounded-lg border px-4 font-semibold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${vote === v ? "border-accent bg-accent-soft" : "border-line hover:border-ink-2"}`}
            >
              <input type="radio" name="helpful" value={v} className="sr-only" checked={vote === v} onChange={() => setVote(v)} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      {vote && (
        <div className="mt-4">
          <label htmlFor={`fb-${slug}`} className="mb-1.5 block text-sm font-semibold">
            {vote === "0" ? "¿Qué parte no se entendió? (opcional)" : "¿Algo que mejorarías? (opcional)"}
          </label>
          <textarea id={`fb-${slug}`} name="comment" rows={3} maxLength={500}
            className="w-full rounded-lg border border-line bg-bg p-3 text-base outline-none focus:border-accent focus:ring-2 focus:ring-accent/30" />
          <p className="mt-1 text-xs text-ink-2">No escribas datos personales: el comentario lo lee el equipo de Forja.</p>
          {state.error && <p role="alert" className="mt-2 text-sm text-danger">{state.error}</p>}
          <Button type="submit" variant="secondary" className="mt-3" disabled={pending}>{pending ? "Enviando…" : "Enviar"}</Button>
        </div>
      )}
    </form>
  );
}
