import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/auth/session";
import { userPlans } from "@/server/plans";
import { skillStatuses } from "@/server/progress";
import { careerRoles, roleById, skillById, levelNames, lessonsForSkill } from "@/content";
import { activatePlan, deletePlan, togglePlanItem } from "@/actions/plans";
import { Button, EmptyState, HeatBar, PageHeader, Panel, Pill } from "@/components/ui";
import { CreatePlanForm } from "./create-plan-form";

export const metadata: Metadata = { title: "Plan de carrera" };

export default async function PlanPage({ searchParams }: { searchParams: Promise<{ role?: string; nuevo?: string }> }) {
  const user = await requireUser("/app/plan");
  const sp = await searchParams;
  const plans = await userPlans(user.id);
  const levels = new Map((await skillStatuses(user.id)).map((s) => [s.skillId, s.level]));
  const showForm = plans.length === 0 || sp.nuevo === "1" || Boolean(sp.role);
  const roles = careerRoles.map((r) => ({ id: r.id, title: r.title, area: r.area, description: r.description, skillCount: r.skills.length }));

  return (
    <div>
      <PageHeader
        title="Plan de carrera"
        description="Un plan fija el nivel que necesitas en cada habilidad para el rol que quieres. Tu progreso se calcula con lecciones y evaluaciones validadas."
        actions={!showForm ? <Link href="/app/plan?nuevo=1" className="inline-flex h-11 items-center rounded-lg bg-accent px-4 font-semibold text-accent-ink hover:bg-accent-hover">Nuevo plan</Link> : undefined}
      />

      {showForm && (
        <Panel className="mb-8">
          <h2 className="mb-4 text-xl font-semibold">{plans.length ? "Nuevo plan" : "Crea tu primer plan"}</h2>
          <CreatePlanForm roles={roles} defaultRole={roleById.has(sp.role ?? "") ? sp.role : undefined} />
        </Panel>
      )}

      {plans.length === 0 && !showForm && <EmptyState title="Sin planes todavía" />}

      <div className="space-y-6">
        {plans.map((plan) => {
          const met = plan.items.filter((i) => i.done || (levels.get(i.skillId) ?? 0) >= i.targetLevel).length;
          return (
            <Panel key={plan.id} as="article" className={plan.active ? "border-accent" : ""}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-semibold">{plan.title}</h2>
                    {plan.active && <Pill tone="accent">Activo</Pill>}
                  </div>
                  <p className="text-sm text-ink-2">
                    {roleById.get(plan.roleId)?.title}
                    {plan.targetDate ? ` · objetivo ${new Date(plan.targetDate + "T00:00:00").toLocaleDateString("es", { dateStyle: "long" })}` : ""}
                  </p>
                </div>
                <div className="flex gap-2">
                  {!plan.active && (
                    <form action={activatePlan}>
                      <input type="hidden" name="planId" value={plan.id} />
                      <Button size="sm" variant="secondary">Activar</Button>
                    </form>
                  )}
                  <details className="relative">
                    <summary className="inline-flex h-9 cursor-pointer list-none items-center rounded-lg px-3 text-sm font-semibold text-danger hover:bg-danger/10">Eliminar</summary>
                    <div className="absolute right-0 z-10 mt-2 w-64 rounded-xl border border-line bg-surface p-4 shadow-lg">
                      <p className="text-sm">¿Eliminar este plan? No se puede deshacer.</p>
                      <form action={deletePlan} className="mt-3">
                        <input type="hidden" name="planId" value={plan.id} />
                        <Button size="sm" variant="danger">Sí, eliminar plan</Button>
                      </form>
                    </div>
                  </details>
                </div>
              </div>
              <HeatBar className="mt-4" value={(met / Math.max(1, plan.items.length)) * 100} label={`Progreso de ${plan.title}`} />
              <p className="mt-1.5 text-sm text-ink-2">{met} de {plan.items.length} metas cumplidas</p>

              <ul className="mt-5 divide-y divide-line border-t border-line">
                {plan.items.map((item) => {
                  const skill = skillById.get(item.skillId);
                  const lvl = levels.get(item.skillId) ?? 0;
                  const reached = lvl >= item.targetLevel;
                  const firstLesson = lessonsForSkill(item.skillId)[0];
                  return (
                    <li key={item.id} className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center">
                      <form action={togglePlanItem} className="flex flex-1 items-center gap-3">
                        <input type="hidden" name="planId" value={plan.id} />
                        <input type="hidden" name="itemId" value={item.id} />
                        <button
                          type="submit"
                          aria-pressed={item.done}
                          aria-label={`${item.done ? "Desmarcar" : "Marcar"} ${skill?.name} como cumplida`}
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 ${item.done || reached ? "border-ember bg-ember text-[#14213d]" : "border-line hover:border-ink-2"}`}
                        >
                          {(item.done || reached) && "✓"}
                        </button>
                        <span>
                          <span className="block font-medium">{skill?.name}</span>
                          <span className="block text-sm text-ink-2">
                            Tu nivel: {levelNames[lvl]} ({lvl}) · Meta: {levelNames[item.targetLevel]} ({item.targetLevel})
                          </span>
                        </span>
                      </form>
                      <div className="flex gap-2 pl-10 sm:pl-0">
                        {!reached && firstLesson && (
                          <Link href={`/aprender/${firstLesson.trackSlug}`} className="text-sm font-semibold text-accent hover:underline">Estudiar</Link>
                        )}
                        {!reached && (
                          <Link href={`/app/evaluaciones?skill=${item.skillId}`} className="text-sm font-semibold text-accent hover:underline">Validar</Link>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Panel>
          );
        })}
      </div>
    </div>
  );
}
