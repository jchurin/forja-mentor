import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/auth/session";
import { skillStatuses } from "@/server/progress";
import { skills, skillById, levelNames, levelDescriptions, categoryLabels } from "@/content";
import { questionsForSkill } from "@/content/quiz-bank";
import { PageHeader, Panel, Pill } from "@/components/ui";
import { StartAssessmentForm } from "./start-form";

export const metadata: Metadata = { title: "Autoevaluaciones" };

const verdictTone = { alineada: "success", sobreestimada: "danger", subestimada: "accent" } as const;
const verdictLabel = { alineada: "Alineada", sobreestimada: "Sobreestimada", subestimada: "Subestimada" } as const;

export default async function EvaluacionesPage({ searchParams }: { searchParams: Promise<{ skill?: string; expired?: string }> }) {
  const user = await requireUser("/app/evaluaciones");
  const sp = await searchParams;
  const statuses = await skillStatuses(user.id);
  const evaluated = statuses.filter((s) => s.verdict);
  return (
    <div>
      <PageHeader
        title="Autoevaluaciones"
        description="Indica tu nivel percibido y responde 30 preguntas elegidas al azar de un banco de 75 por tema, mezclando dificultades. Forja valida tu nivel real: las preguntas difíciles valen más. Tienes 60 minutos por intento."
      />
      {sp.expired && <p role="alert" className="mb-6 rounded-xl border border-ember/50 bg-ember-soft p-3 text-sm">El intento venció después de 60 minutos. Empieza uno nuevo.</p>}
      <Panel className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">Nueva evaluación</h2>
        <StartAssessmentForm
          skills={skills.filter((s) => questionsForSkill(s.id).length > 0).map((s) => ({ id: s.id, name: s.name, group: s.kind === "concepto" && s.category !== "ia" ? "Fundamentos y prácticas" : categoryLabels[s.category], questions: questionsForSkill(s.id).length }))}
          defaultSkill={skillById.has(sp.skill ?? "") ? sp.skill : undefined}
          levels={[1, 2, 3, 4, 5].map((n) => ({ n, name: levelNames[n]!, desc: levelDescriptions[n]! }))}
        />
      </Panel>

      <Panel>
        <h2 className="mb-4 text-xl font-semibold">Tus resultados por habilidad</h2>
        {evaluated.length === 0 ? (
          <p className="text-ink-2">Todavía no hiciste evaluaciones. Empieza por la tecnología que más usas.</p>
        ) : (
          <div className="-mx-5 overflow-x-auto sm:mx-0">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-ink-2">
                  <th scope="col" className="px-5 py-2 font-semibold sm:px-0">Habilidad</th>
                  <th scope="col" className="py-2 font-semibold">Autoevaluación</th>
                  <th scope="col" className="py-2 font-semibold">Validado</th>
                  <th scope="col" className="py-2 font-semibold">Puntaje</th>
                  <th scope="col" className="py-2 font-semibold">Resultado</th>
                </tr>
              </thead>
              <tbody>
                {evaluated.map((s) => (
                  <tr key={s.skillId} className="border-b border-line/60">
                    <th scope="row" className="px-5 py-3 font-medium sm:px-0">{s.name}</th>
                    <td className="py-3 tabular-nums">{s.selfLevel} · {levelNames[s.selfLevel]}</td>
                    <td className="py-3 tabular-nums font-semibold">{s.validatedLevel} · {levelNames[s.validatedLevel]}</td>
                    <td className="py-3 tabular-nums">{s.lastScore}%</td>
                    <td className="py-3">
                      <Pill tone={verdictTone[s.verdict as keyof typeof verdictTone] ?? "neutral"}>
                        {verdictLabel[s.verdict as keyof typeof verdictLabel] ?? s.verdict}
                      </Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-4 text-sm text-ink-2">
          Mira la evolución en <Link href="/app/reportes" className="font-semibold text-accent hover:underline">Reportes</Link>.
        </p>
      </Panel>
    </div>
  );
}
