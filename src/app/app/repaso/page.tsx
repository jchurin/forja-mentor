import type { Metadata } from "next";
import { requireUser } from "@/auth/session";
import { skillById } from "@/content";
import { dueQuestions, reviewSummary } from "@/server/review";
import { LinkButton, PageHeader, Panel } from "@/components/ui";
import { ReviewForm } from "./review-form";

export const metadata: Metadata = { title: "Repaso" };
export const dynamic = "force-dynamic";

export default async function RepasoPage() {
  const user = await requireUser("/app/repaso");
  const [due, summary] = await Promise.all([dueQuestions(user.id), reviewSummary(user.id)]);
  // Al cliente solo viajan el enunciado y las opciones: la respuesta correcta se conoce al corregir.
  const questions = due.map(({ q }) => ({ id: q!.id, prompt: q!.prompt, options: q!.options, skill: skillById.get(q!.skillId)?.name ?? q!.skillId }));
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Repaso"
        description="Las preguntas que fallaste en una evaluación vuelven al día siguiente, y luego cada vez más espaciadas: a los 3, 7, 16 y 35 días. Así lo aprendido se queda."
      />
      {questions.length ? (
        <ReviewForm questions={questions} />
      ) : (
        <Panel>
          <h2 className="text-xl font-semibold">{summary.total ? "Estás al día" : "Todavía no hay nada para repasar"}</h2>
          <p className="mt-1 text-ink-2" data-testid="review-empty">
            {summary.total
              ? `Tienes ${summary.total} ${summary.total === 1 ? "pregunta agendada" : "preguntas agendadas"}. La próxima vuelve el ${summary.next?.toLocaleDateString("es", { day: "numeric", month: "long" })}.`
              : "Cuando falles una pregunta en una evaluación, aparecerá aquí al día siguiente."}
          </p>
          <LinkButton href="/app/evaluaciones" variant="secondary" size="sm" className="mt-4">Hacer una evaluación</LinkButton>
        </Panel>
      )}
    </div>
  );
}
