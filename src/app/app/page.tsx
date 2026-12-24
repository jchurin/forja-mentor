import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/auth/session";
import { completedLessonSlugs, GOAL_OPTIONS, MAX_FREEZES, roadmapStatus, settleFreezes, skillStatuses, solvedExerciseIds, totals, trackProgress } from "@/server/progress";
import { continueTarget } from "@/server/continue";
import { dailyChallenges } from "@/server/gamification";
import { gemBalance } from "@/server/gems";
import { setDailyGoal } from "@/actions/game";
import { GoalRing } from "@/components/goal-ring";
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
  const usedFreezes = await settleFreezes(user.id, user.timeZone);
  const statuses = await skillStatuses(user.id);
  const plan = await activePlan(user.id);
  const done = await completedLessonSlugs(user.id);
  const solved = await solvedExerciseIds(user.id);
  const cont = await continueTarget(user, done);
  const recs = mentorRecommendations(statuses, plan, done, solved, cont);
  const [challenges, gems] = await Promise.all([dailyChallenges(user.id, user.timeZone), gemBalance(user.id)]);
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


      <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {cont ? (
          <section aria-labelledby="continuar" className="flex flex-col justify-between gap-5 rounded-2xl bg-accent p-5 text-accent-ink sm:p-6" data-testid="continue-card">
            <div>
              <p id="continuar" className="text-sm font-semibold opacity-90">{cont.kind === "repasar" ? "Terminaste esta ruta" : "Continúa donde dejaste"}</p>
              <p className="mt-2 text-sm opacity-90"><span aria-hidden="true">{cont.trackIcon}</span> {cont.trackTitle}</p>
              <h2 className="mt-1 text-2xl font-bold leading-tight sm:text-3xl">{cont.title}</h2>
              <p className="mt-2 text-sm opacity-90">
                {cont.kind === "repasar" ? `Completaste las ${cont.total} lecciones.` : `Lección ${cont.position} de ${cont.total} · ${cont.done} completadas`}
              </p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/25" role="progressbar" aria-label={`Progreso en ${cont.trackTitle}`} aria-valuemin={0} aria-valuemax={cont.total} aria-valuenow={cont.done}>
                <div className="h-full rounded-full bg-white" style={{ width: `${(cont.done / Math.max(1, cont.total)) * 100}%` }} />
              </div>
            </div>
            <Link href={cont.href} className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-6 text-lg font-bold text-accent hover:opacity-90 sm:self-start">
              {cont.kind === "retomar" ? "Retomar la lección" : cont.kind === "siguiente" ? "Siguiente lección" : "Ver la ruta"}
            </Link>
          </section>
        ) : (
          <section aria-labelledby="continuar" className="flex flex-col justify-between gap-4 rounded-2xl bg-accent p-5 text-accent-ink sm:p-6" data-testid="continue-card">
            <div>
              <p id="continuar" className="text-sm font-semibold opacity-90">Tu primera lección</p>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{recs.find((r) => r.kind === "lesson")?.title ?? "Elige una ruta y empieza"}</h2>
              <p className="mt-2 text-sm opacity-90">Lecciones de 5 a 9 minutos. Con una por día ya sumas tu racha.</p>
            </div>
            <Link href={recs.find((r) => r.kind === "lesson")?.href ?? "/aprender"} className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-6 text-lg font-bold text-accent hover:opacity-90 sm:self-start">Empezar</Link>
          </section>
        )}

        <Panel className="flex flex-col gap-4" >
          <div className="flex items-center gap-4">
            <GoalRing value={t.todayXp} goal={t.goal} />
            <div className="min-w-0">
              <p className="text-3xl font-black tabular-nums" data-testid="streak-count">
                <span aria-hidden="true" className={t.goalMetToday ? "" : "grayscale"}>🔥</span> {t.streak} <span className="text-base font-semibold">{t.streak === 1 ? "día" : "días"}</span>
              </p>
              <p className="text-sm text-ink-2" data-testid="goal-status">
                {t.goalMetToday ? "Meta de hoy cumplida. ¡Bien!" : `Te faltan ${t.goal - t.todayXp} XP para la meta de hoy.`}
              </p>
              <p className="mt-1 text-sm text-ink-2">
                <span aria-hidden="true">🛡️</span> {t.freezes} de {MAX_FREEZES} protectores · <Link href="/app/tienda" className="font-semibold text-accent hover:underline">Tienda</Link>
              </p>
            </div>
          </div>
          {usedFreezes.length > 0 && (
            <p role="status" className="rounded-xl bg-ember-soft p-3 text-sm" data-testid="freeze-used">
              Un protector cuidó tu racha {usedFreezes.length === 1 ? "el día que no llegaste a la meta" : `durante ${usedFreezes.length} días`}.
            </p>
          )}
          <form action={setDailyGoal} className="flex flex-wrap items-center gap-1.5 text-sm">
            <span className="mr-1 text-ink-2">Meta diaria</span>
            {GOAL_OPTIONS.map((g) => (
              <button key={g} name="goal" value={g} aria-pressed={t.goal === g}
                className={`h-9 min-w-11 rounded-lg border px-2 text-xs font-semibold ${t.goal === g ? "border-accent bg-accent-soft" : "border-line hover:border-ink-2"}`}>
                {g} XP
              </button>
            ))}
          </form>
        </Panel>
      </div>

      {withPassword && codesLeft === 0 && (
        <p role="note" className="flex flex-col gap-3 rounded-2xl border border-ember/50 bg-ember-soft p-4 sm:flex-row sm:items-center sm:justify-between" data-testid="recovery-banner">
          <span><strong>Protege tu cuenta.</strong> Forja no manda emails: si olvidas tu contraseña, solo un código de recuperación te deja volver a entrar.</span>
          <LinkButton href="/app/perfil#recuperacion" size="sm" variant="secondary">Generar códigos</LinkButton>
        </p>
      )}

      <Panel>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-semibold">Desafíos de hoy</h2>
          <span className="text-sm text-ink-2"><span aria-hidden="true">💎</span> {gems} gemas</span>
        </div>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3" data-testid="challenges">
          {challenges.map((c) => (
            <li key={c.id} className={`rounded-xl border p-3 ${c.complete ? "border-success/50 bg-success/10" : "border-line"}`}>
              <p className="flex items-start justify-between gap-2 font-semibold">
                <span>{c.title}</span>
                <span className="shrink-0 text-sm tabular-nums">{c.complete ? "✓" : `+${c.gems} 💎`}</span>
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-label={c.title} aria-valuemin={0} aria-valuemax={c.target} aria-valuenow={c.value}>
                <div className={`h-full rounded-full ${c.complete ? "bg-success" : "bg-[var(--series-1)]"}`} style={{ width: `${(c.value / Math.max(1, c.target)) * 100}%` }} />
              </div>
              <p className="mt-1 text-xs tabular-nums text-ink-2">{c.value} de {c.target}{c.complete && c.rewarded ? ` · ganaste ${c.gems} gemas` : ""}</p>
            </li>
          ))}
        </ul>
      </Panel>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatTile label="Experiencia" value={`${t.xp} XP`} hint={`${t.xpAvailable} para canjear`} />
        <StatTile label="Mejor racha" value={`${t.bestStreak} ${t.bestStreak === 1 ? "día" : "días"}`} />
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
        <p className="text-sm text-ink-2">Primero, seguir donde quedaste; después, lo que más te acerca a la meta de tu plan.</p>
        <ul className="mt-4 divide-y divide-line" data-testid="recommendations">
          {recs.map((r) => (
            <li key={r.href + r.title} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center">
              <div className="flex-1">
                <p className="font-semibold">{r.title}</p>
                <p className="text-sm text-ink-2">{r.reason}</p>
              </div>
              <LinkButton href={r.href} size="sm" variant={r.kind === "lesson" || r.kind === "continue" ? "primary" : "secondary"}>{r.cta}</LinkButton>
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
