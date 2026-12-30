"use client";

import { useId, useMemo, useState } from "react";
import { Inline } from "./inline";
import { stableOrder } from "@/lib/stable-shuffle";

/** Pregunta intercalada: feedback inmediato, sin puntaje. */
export function InlineCheck({ question, options, answer, explanation }: { question: string; options: string[]; answer: number; explanation: string }) {
  const [picked, setPicked] = useState<number | null>(null);
  const id = useId();
  const correct = picked === answer;
  // El contenido se escribió casi siempre con la correcta en el mismo lugar: se muestran mezcladas.
  const order = useMemo(() => stableOrder(options.length, `${question}\u0000${options.join("\u0000")}`), [question, options]);
  return (
    <section className="my-6 rounded-2xl border border-accent/30 bg-accent-soft/40 p-5" aria-labelledby={`${id}-q`} data-testid="inline-check">
      <p className="mb-1 text-xs font-bold text-accent">Comprueba lo que entendiste</p>
      <p id={`${id}-q`} className="mb-3 font-semibold">
        <Inline text={question} />
      </p>
      <div role="group" aria-labelledby={`${id}-q`} className="space-y-2">
        {order.map((i) => {
          const o = options[i]!;
          const state = picked === null ? "idle" : i === answer ? "right" : i === picked ? "wrong" : "idle";
          return (
            <button
              key={i}
              type="button"
              aria-pressed={picked === i}
              disabled={picked !== null && correct}
              onClick={() => setPicked(i)}
              className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                state === "right"
                  ? "border-success bg-success/10"
                  : state === "wrong"
                    ? "border-danger bg-danger/10"
                    : "border-line bg-surface hover:border-ink-2"
              }`}
            >
              <span aria-hidden="true" className="mt-0.5 w-4 shrink-0 font-bold">
                {state === "right" ? "✓" : state === "wrong" ? "✗" : ""}
              </span>
              <span className="min-w-0 flex-1"><Inline text={o} /></span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {picked !== null && (
          <div className="mt-3 text-sm">
            <p className={`font-semibold ${correct ? "text-success" : "text-danger"}`}>{correct ? "¡Bien!" : "Casi. Prueba otra opción."}</p>
            {correct && <p className="mt-1 text-ink-2"><Inline text={explanation} /></p>}
          </div>
        )}
      </div>
    </section>
  );
}
