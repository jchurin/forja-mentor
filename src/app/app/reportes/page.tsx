import type { Metadata } from "next";
import { requireUser } from "@/auth/session";
import { finishedAssessments, roadmapStatus, skillStatuses, totals, trackProgress, weeklyActivity } from "@/server/progress";
import { categoryLabels, skills, skillById, levelNames } from "@/content";
import { BarList, LineChart, PairedLevels, RadarChart, StatTile } from "@/components/charts";
import { EmptyState, LinkButton, PageHeader, Panel } from "@/components/ui";

export const metadata: Metadata = { title: "Reportes" };

export default async function ReportesPage() {
  const user = await requireUser("/app/reportes");
  const statuses = await skillStatuses(user.id);
  const weekly = await weeklyActivity(user.id, 12);
  const t = await totals(user.id, user.timeZone);
  const history = await finishedAssessments(user.id);
  const tracks = await trackProgress(user.id);
  const rm = roadmapStatus(statuses);
  const fmt = new Intl.DateTimeFormat("es", { day: "numeric", month: "short" });

  const scored = history.filter((h) => h.score !== null);
  const avgScore = scored.length ? Math.round(scored.reduce((s, h) => s + (h.score ?? 0), 0) / scored.length) : null;
  const accuracy = scored.length ? Math.round((scored.filter((h) => h.verdict === "alineada").length / scored.length) * 100) : null;

  const categories = [...new Set(skills.map((s) => s.category))];
  const byCategory = categories.map((c) => {
    const list = statuses.filter((s) => skillById.get(s.skillId)?.category === c);
    return { label: categoryLabels[c], value: Math.round((list.reduce((a, s) => a + s.level, 0) / (list.length * 5)) * 100) };
  });
  const evaluated = statuses.filter((s) => s.verdict);
  const latestScores = statuses.filter((s) => s.lastScore !== null).sort((a, b) => (b.lastScore ?? 0) - (a.lastScore ?? 0));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reportes"
        description="Tu progreso por habilidad, tu constancia semana a semana y tu desempeño en las evaluaciones."
        actions={<a href="/api/me/export" className="inline-flex h-11 items-center rounded-lg border border-line bg-surface px-4 font-semibold hover:border-ink-2">Descargar mis datos</a>}
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatTile label="Experiencia total" value={`${t.xp} XP`} />
        <StatTile label="Puntaje promedio" value={avgScore === null ? "—" : `${avgScore}%`} hint={`${scored.length} evaluaciones`} />
        <StatTile label="Precisión de autoevaluación" value={accuracy === null ? "—" : `${accuracy}%`} hint="Evaluaciones alineadas" />
        <StatTile label="Etapa del roadmap" value={rm.currentIndex >= 0 ? rm.stages[rm.currentIndex]!.stage.role : "Inicio"} hint={rm.next ? `Siguiente: ${rm.next.stage.role}` : undefined} />
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-2">
        <Panel>
          <h2 className="text-xl font-semibold">Autoevaluación frente a nivel validado</h2>
          <p className="mb-4 text-sm text-ink-2">Solo habilidades evaluadas. La brecha muestra dónde tu percepción difiere de tu resultado.</p>
          {evaluated.length > 0 && evaluated.length < 3 ? (
            <PairedLevels items={evaluated.map((s) => ({ label: s.name, self: s.selfLevel, validated: s.validatedLevel }))} />
          ) : history.length ? (
            <RadarChart
              title="Autoevaluación frente a nivel validado"
              axes={statuses.filter((s) => s.verdict).map((s) => s.name)}
              series={[
                { label: "Autoevaluación", values: statuses.filter((s) => s.verdict).map((s) => s.selfLevel), color: "var(--series-2)", dashed: true },
                { label: "Validado", values: statuses.filter((s) => s.verdict).map((s) => s.validatedLevel), color: "var(--series-1)" },
              ]}
            />
          ) : (
            <EmptyState title="Sin evaluaciones todavía" action={<LinkButton href="/app/evaluaciones" size="sm">Hacer mi primera evaluación</LinkButton>}>
              Evalúa al menos una habilidad para ver este gráfico.
            </EmptyState>
          )}
        </Panel>
        <Panel>
          <h2 className="text-xl font-semibold">Experiencia por semana</h2>
          <p className="mb-4 text-sm text-ink-2">Últimas 12 semanas. Lecciones, evaluaciones y metas suman XP.</p>
          <LineChart title="Experiencia por semana" unit=" XP" points={weekly.map((w) => ({ label: fmt.format(w.week), value: w.xp }))} />
        </Panel>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-2">
        <Panel>
          <h2 className="mb-4 text-xl font-semibold">Dominio por área</h2>
          <BarList title="Dominio por área" items={byCategory} format={(v) => `${v}%`} />
        </Panel>
        <Panel>
          <h2 className="mb-4 text-xl font-semibold">Último puntaje por habilidad</h2>
          {latestScores.length ? (
            <BarList
              title="Último puntaje por habilidad"
              items={latestScores.map((s) => ({ label: s.name, value: s.lastScore ?? 0, note: <span className="text-xs">· nivel {s.validatedLevel}</span> }))}
              format={(v) => `${v}%`}
            />
          ) : (
            <p className="text-ink-2">Aún no hay puntajes.</p>
          )}
        </Panel>
      </div>

      <Panel>
        <h2 className="mb-4 text-xl font-semibold">Práctica con código</h2>
        {statuses.some((x) => x.exercisesSolved > 0) ? (
          <BarList
            title="Ejercicios resueltos por tecnología"
            items={statuses.filter((x) => x.exercisesSolved > 0).sort((a, b) => b.exercisesSolved - a.exercisesSolved).map((x) => ({ label: x.name, value: Math.round((x.exercisesSolved / Math.max(1, x.exercisesTotal)) * 100), note: <span className="text-xs">({x.exercisesSolved}/{x.exercisesTotal})</span> }))}
            format={(v) => `${v}%`}
          />
        ) : (
          <p className="text-ink-2">Todavía no resolviste ejercicios. Cada ruta de tecnología tiene una sección de práctica con editor integrado.</p>
        )}
      </Panel>

      <Panel>
        <h2 className="mb-4 text-xl font-semibold">Progreso por ruta</h2>
        {tracks.every((tp) => tp.done === 0) && <p className="text-ink-2">Aún no completaste lecciones. Empieza una ruta desde Aprender.</p>}
        <BarList
          title="Lecciones completadas por ruta"
          max={100}
          items={tracks.filter((tp) => tp.done > 0).map((tp) => ({ label: `${tp.icon} ${tp.title}`, value: Math.round((tp.done / tp.total) * 100), note: <span className="text-xs">({tp.done}/{tp.total})</span> }))}
          format={(v) => `${v}%`}
        />
      </Panel>

      <Panel>
        <h2 className="mb-4 text-xl font-semibold">Historial de evaluaciones</h2>
        {history.length ? (
          <div className="-mx-5 overflow-x-auto sm:mx-0">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-ink-2">
                  <th scope="col" className="px-5 py-2 sm:px-0">Fecha</th>
                  <th scope="col" className="py-2">Habilidad</th>
                  <th scope="col" className="py-2">Puntaje</th>
                  <th scope="col" className="py-2">Autoevaluación → Validado</th>
                </tr>
              </thead>
              <tbody>
                {history.slice(0, 20).map((h) => (
                  <tr key={h.id} className="border-b border-line/60">
                    <td className="px-5 py-2.5 sm:px-0">{h.finishedAt ? fmt.format(h.finishedAt) : ""}</td>
                    <td className="py-2.5">{skillById.get(h.skillId)?.name}</td>
                    <td className="py-2.5 tabular-nums">{h.score}%</td>
                    <td className="py-2.5">{h.selfLevel} → <strong>{h.validatedLevel}</strong> ({levelNames[h.validatedLevel ?? 0]})</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-ink-2">Sin evaluaciones todavía.</p>
        )}
      </Panel>
    </div>
  );
}
