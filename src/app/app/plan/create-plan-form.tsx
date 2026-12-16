"use client";

import { useActionState } from "react";
import { createPlan, type PlanFormState } from "@/actions/plans";
import { Button } from "@/components/ui";

type Role = { id: string; title: string; area: string; description: string; skillCount: number };

export function CreatePlanForm({ roles, defaultRole }: { roles: Role[]; defaultRole?: string }) {
  const [state, action, pending] = useActionState<PlanFormState, FormData>(createPlan, {});
  const today = new Date().toISOString().slice(0, 10);
  return (
    <form action={action} className="space-y-6">
      <fieldset>
        <legend className="mb-3 font-semibold">¿A qué rol apuntas?</legend>
        {[...new Set(roles.map((r) => r.area))].map((area) => (
        <div key={area} className="mb-4">
        <p className="mb-2 text-sm font-bold text-ink-2">{area}</p>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {roles.filter((r) => r.area === area).map((r) => (
            <label key={r.id} className="flex cursor-pointer gap-3 rounded-2xl border border-line bg-bg p-4 has-[:checked]:border-accent has-[:checked]:bg-accent-soft">
              <input type="radio" name="roleId" value={r.id} defaultChecked={r.id === defaultRole} required className="mt-1 accent-[var(--accent)]" />
              <span>
                <span className="block font-semibold">{r.title}</span>
                <span className="block text-sm text-ink-2">{r.description}</span>
                <span className="mt-1 block text-xs text-ink-2">{r.skillCount} habilidades con meta</span>
              </span>
            </label>
          ))}
        </div>
        </div>
        ))}
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="title" className="mb-1.5 block font-semibold">Nombre del plan <span className="font-normal text-ink-2">(opcional)</span></label>
          <input id="title" name="title" maxLength={80} placeholder="Ej.: Mi primer trabajo como dev" className="h-11 w-full rounded-lg border border-line bg-bg px-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30" />
        </div>
        <div>
          <label htmlFor="targetDate" className="mb-1.5 block font-semibold">Fecha objetivo <span className="font-normal text-ink-2">(opcional)</span></label>
          <input id="targetDate" name="targetDate" type="date" min={today} className="h-11 w-full rounded-lg border border-line bg-bg px-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30" />
        </div>
      </div>
      {state.error && <p role="alert" className="text-sm text-danger">{state.error}</p>}
      <Button type="submit" size="lg" disabled={pending}>{pending ? "Creando…" : "Crear plan"}</Button>
    </form>
  );
}
