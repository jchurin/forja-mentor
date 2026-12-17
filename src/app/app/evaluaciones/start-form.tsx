"use client";

import { useActionState } from "react";
import { startAssessment, type StartState } from "@/actions/assessments";
import { Button } from "@/components/ui";

type Skill = { id: string; name: string; group: string; questions: number };

export function StartAssessmentForm({ skills, defaultSkill, levels }: { skills: Skill[]; defaultSkill?: string; levels: { n: number; name: string; desc: string }[] }) {
  const [state, action, pending] = useActionState<StartState, FormData>(startAssessment, {});
  return (
    <form action={action} className="space-y-6">
      <div>
        <label htmlFor="skillId" className="mb-1.5 block font-semibold">Tecnología o habilidad</label>
        <select id="skillId" name="skillId" defaultValue={defaultSkill ?? ""} required className="h-11 w-full max-w-md rounded-lg border border-line bg-bg px-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30">
          <option value="" disabled>Elige una…</option>
          {[...new Set(skills.map((s) => s.group))].map((g) => (
            <optgroup key={g} label={g}>
              {skills.filter((s) => s.group === g).map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
      <fieldset>
        <legend className="mb-1 font-semibold">¿Qué nivel crees que tienes?</legend>
        <p className="mb-3 text-sm text-ink-2">Sé honesto: después comparamos tu respuesta con el resultado.</p>
        <div className="grid gap-2 sm:grid-cols-5">
          {levels.map((l) => (
            <label key={l.n} className="flex cursor-pointer gap-3 rounded-xl border border-line bg-bg p-3 has-[:checked]:border-accent has-[:checked]:bg-accent-soft sm:flex-col sm:gap-1">
              <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
                <input type="radio" name="selfLevel" value={l.n} required className="accent-[var(--accent)]" />
                <span className="font-display text-lg font-bold">{l.n}</span>
                <span className="font-semibold">{l.name}</span>
              </span>
              <span className="text-xs text-ink-2">{l.desc}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {state.error && <p role="alert" className="text-sm text-danger">{state.error}</p>}
      <Button type="submit" size="lg" disabled={pending}>{pending ? "Preparando…" : "Empezar evaluación"}</Button>
    </form>
  );
}
