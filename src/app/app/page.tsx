import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/auth/session";
import { completedLessonSlugs, roadmapStatus, skillStatuses, solvedExerciseIds, totals, trackProgress } from "@/server/progress";
import { activePlan } from "@/server/plans";
import { mentorRecommendations } from "@/server/mentor";
import { roleById, skillById } from "@/content";
import { RadarChart, StatTile } from "@/components/charts";
import { RoadmapLine } from "@/components/roadmap-line";
import { HeatBar, LinkButton, Panel } from "@/components/ui";
import { dueCount } from "@/server/review";
import { earnedBadges } from "@/server/badges";
import { BadgeGrid } from "@/components/badge-grid";
import { remainingRecoveryCodes } from "@/auth/recovery";
import { hasPassword } from "@/auth/users";

export const metadata: Metadata = { title: "Mi panel" };

export default async function Dashboard() {
  const user = await requireUser("/app");
  const statuses = await skillStatuses(user.id);
  const plan = await activePlan(user.id);
  const done = await completedLessonSlugs(user.id);
  const solved = await solvedExerciseIds(user.id);
  const recs = mentorRecommendations(statuses, plan, done, solved);
  const t = await totals(user.id, user.timeZone);
  const rm = roadmapStatus(statuses);
  const tracks = (await trackProgress(user.id)).filter((p) => p.done > 0 && p.done < p.total).slice(0, 3);
  const firstName = user.name?.split(" ")[0];
  const [due, badges, codesLeft, withPassword] = await Promise.all([dueCount(user.id), earnedBadges(user.id, user.timeZone), remainingRecoveryCodes(user.id), hasPassword(user.id)]);

  const radarSkills = plan
    ? plan.items.map((i) => i.skillId)
    : ["programacion", "estructuras-datos", "algoritmos", "git", "testing", "javascript", "sql", "apis"];
  const byId = new Map(statuses.map((s) => [s.skillId, s]));
  const planDone = plan ? plan.items.filter((i) => i.done || (byId.get(i.skillId)?.level ?? 0) >= i.targetLevel).length : 0;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">{firstName ? `Hola, ${firstName}` : "Hola"}</h1>
        <p className="mt-1 text-ink-2">
          {rm.currentIndex >= 0
            ? `Estás en la etapa ${rm.stages[rm.currentIndex]!.stage.role}.`
            : "Todavía no completaste la primera etapa del roadmap."}
          {rm.next && ` Te faltan ${rm.next.total - rm.next.met} habilidades para llegar a ${rm.next.stage.role}.`}
        </p>
      </header>

      {withPassword && codesLeft === 0 && (
        <p role="note" className="flex flex-col gap-3 rounded-2xl border border-ember/50 bg-ember-soft p-4 sm:flex-row sm:items-center sm:justify-between" data-testid="recovery-banner">
          <span><strong>Protege tu cuenta.</strong> Forja no manda emails: si olvidas tu contraseña, solo un código de recuperación te deja volver a entrar.</span>
          <LinkButton href="/app/perfil#recuperacion" size="sm" variant="secondary">Generar códigos</LinkButton>
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatTile
          label="Racha"
          value={`${t.streak} ${t.streak === 1 ? "día" : "días"}`}
          hint={t.activeToday ? `Hoy ya sumaste · mejor: ${t.bestStreak}` : t.streak > 0 ? "Aprende algo hoy para no cortarla" : `Mejor racha: ${t.bestStreak}`}
        />
        <StatTile label="Experiencia" value={`${t.xp} XP`} />
        <StatTile label="Lecciones completadas" value={`${done.size}`} hint={`de ${t.lessonsTotal}`} />
        <StatTile label="Ejercicios resueltos" value={`${solved.size}`} hint={`${statuses.filter((s) => s.validatedLevel > 0).length} habilidades validadas`} />
      </div>

      {due > 0 && (
        <Panel className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Repaso de hoy</h2>
            <p className="text-ink-2" data-testid="review-due">
              {due} {due === 1 ? "pregunta que fallaste vuelve" : "preguntas que fallaste vuelven"} hoy. Unos minutos alcanzan para fijarlas.
            </p>
          </div>
          <LinkButton href="/app/repaso">Repasar ahora</LinkButton>
        </Panel>
      )}

      <Panel>
        <h2 className="text-xl font-semibold">Qué hacer ahora</h2>
        <p className="text-sm text-ink-2">Tu mentor ordena estas sugerencias por la brecha más grande en tu plan.</p>
        <ul className="mt-4 divide-y divide-line" data-testid="recommendations">
          {recs.map((r) => (
            <li key={r.href + r.title} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center">
              <div className="flex-1">
                <p className="font-semibold">{r.title}</p>
                <p className="text-sm text-ink-2">{r.reason}</p>
              </div>
              <LinkButton href={r.href} size="sm" variant={r.kind === "lesson" ? "primary" : "secondary"}>{r.cta}</LinkButton>
            </li>
          ))}
        </ul>
      </Panel>

      <div className="grid items-start gap-6 xl:grid-cols-2">
        <Panel>
          <div className="mb-3 flex items-baseline justify-between gap-2">
            <h2 className="text-xl font-semibold">Tus habilidades</h2>
            <Link href="/app/reportes" className="text-sm font-semibold text-accent hover:underline">Ver reportes</Link>
          </div>
          <RadarChart
            title="Nivel actual frente a meta por habilidad"
            axes={radarSkills.map((id) => skillById.get(id)?.name ?? id)}
            series={[
              ...(plan ? [{ label: "Meta del plan", values: plan.items.map((i) => i.targetLevel), color: "var(--series-2)", dashed: true }] : []),
              { label: "Tu nivel", values: radarSkills.map((id) => byId.get(id)?.level ?? 0), color: "var(--series-1)" },
            ]}
          />
        </Panel>
        <div className="space-y-6">
          <Panel>
            <h2 className="text-xl font-semibold">Plan de carrera</h2>
            {plan ? (
              <>
                <p className="mt-1 text-ink-2">{plan.title} · {roleById.get(plan.roleId)?.title}</p>
                <HeatBar className="mt-4" value={(planDone / Math.max(1, plan.items.length)) * 100} label="Progreso del plan" />
                <p className="mt-2 text-sm text-ink-2">{planDone} de {plan.items.length} metas cumplidas{plan.targetDate ? ` · fecha objetivo ${plan.targetDate}` : ""}</p>
                <LinkButton href="/app/plan" variant="secondary" size="sm" className="mt-4">Ver plan</LinkButton>
              </>
            ) : (
              <>
                <p className="mt-1 text-ink-2">Elige el rol al que apuntas y te armo las metas por habilidad.</p>
                <LinkButton href="/app/plan" className="mt-4" size="sm">Crear mi plan</LinkButton>
              </>
            )}
          </Panel>
          <Panel>
            <h2 className="text-xl font-semibold">Seguir aprendiendo</h2>
            {tracks.length ? (
              <ul className="mt-3 space-y-4">
                {tracks.map((tp) => (
                  <li key={tp.slug}>
                    <Link href={`/aprender/${tp.slug}`} className="font-medium hover:text-accent">{tp.icon} {tp.title}</Link>
                    <HeatBar className="mt-1.5" value={(tp.done / tp.total) * 100} label={`Progreso en ${tp.title}`} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-ink-2">
                Aún no empezaste ninguna ruta. <Link href="/aprender" className="font-semibold text-accent hover:underline">Explora las lecciones</Link>.
              </p>
            )}
          </Panel>
        </div>
      </div>

      <Panel>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-semibold">Insignias</h2>
          <Link href="/app/perfil#publico" className="text-sm font-semibold text-accent hover:underline">Compartir mis insignias</Link>
        </div>
        <BadgeGrid badges={badges.slice(-6).reverse()} empty="Completa tu primera lección para ganar la primera." />
        {badges.length > 6 && <p className="mt-3 text-sm text-ink-2">Y {badges.length - 6} más en tu perfil público.</p>}
      </Panel>

      <Panel>
        <h2 className="mb-6 text-xl font-semibold">Tu lugar en el roadmap</h2>
        <RoadmapLine current={rm.currentIndex} />
      </Panel>
    </div>
  );
}
