"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { buttonClass } from "@/components/ui";

type T = { slug: string; title: string; icon: string; skillIds: string[]; minutes: number; lessons: number };
type R = { id: string; title: string; area: string; description: string; skillIds: string[] };

const experience = [
  { id: "cero", label: "Nunca programé", hint: "Empiezo de cero" },
  { id: "basico", label: "Hice algún curso o tutorial", hint: "Conozco variables y funciones" },
  { id: "trabajo", label: "Ya trabajo programando", hint: "Quiero crecer al siguiente nivel" },
] as const;

const hours = [3, 5, 10, 15];

// Fundamentos que toda persona que empieza debería recorrer antes de especializarse.
const foundation = ["programacion", "git", "html-css"];

export function MentorWizard({ tracks, roles, signedIn }: { tracks: T[]; roles: R[]; signedIn: boolean }) {
  const [exp, setExp] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [h, setH] = useState<number | null>(null);
  const step = exp === null ? 0 : role === null ? 1 : h === null ? 2 : 3;

  const plan = useMemo(() => {
    if (!exp || !role || !h) return null;
    const bySkill = (id: string) => tracks.find((t) => t.skillIds.includes(id));
    let ids = roles.find((r) => r.id === role)?.skillIds ?? [];
    if (exp !== "trabajo") ids = [...foundation, ...ids];
    else if (role !== "arquitecto") ids = [...ids, "arquitectura", "diseno-sistemas"];
    const list = [...new Set(ids.map(bySkill).filter((t): t is T => Boolean(t)))];
    // tiempo de lectura x3 para práctica deliberada
    const totalHours = Math.round((list.reduce((s, t) => s + t.minutes, 0) * 3) / 60);
    const weeks = Math.max(1, Math.ceil(totalHours / h));
    return { list, totalHours, weeks };
  }, [exp, role, h, tracks, roles]);

  const choice = (selected: boolean) =>
    `w-full rounded-2xl border p-4 text-left transition-colors ${selected ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-ink-2"}`;

  return (
    <div className="mt-8">
      <p className="mb-4 text-sm text-ink-2" aria-live="polite">Paso {Math.min(step + 1, 3)} de 3</p>

      <fieldset className="mb-8">
        <legend className="mb-3 text-lg font-semibold">1. ¿Cuál es tu experiencia?</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {experience.map((e) => (
            <button key={e.id} type="button" aria-pressed={exp === e.id} onClick={() => setExp(e.id)} className={choice(exp === e.id)}>
              <span className="block font-semibold">{e.label}</span>
              <span className="block text-sm text-ink-2">{e.hint}</span>
            </button>
          ))}
        </div>
      </fieldset>

      {step >= 1 && (
        <fieldset className="mb-8">
          <legend className="mb-3 text-lg font-semibold">2. ¿Qué te gustaría construir?</legend>
          <div className="space-y-5">
            {[...new Set(roles.map((r) => r.area))].map((area) => (
              <div key={area}>
                <p className="mb-2 text-sm font-bold text-ink-2">{area}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {roles.filter((r) => r.area === area).map((r) => (
                    <button key={r.id} type="button" aria-pressed={role === r.id} onClick={() => setRole(r.id)} className={choice(role === r.id)}>
                      <span className="block font-semibold">{r.title}</span>
                      <span className="block text-sm text-ink-2">{r.description}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </fieldset>
      )}

      {step >= 2 && (
        <fieldset className="mb-8">
          <legend className="mb-3 text-lg font-semibold">3. ¿Cuántas horas por semana puedes dedicarle?</legend>
          <div className="flex flex-wrap gap-3">
            {hours.map((x) => (
              <button key={x} type="button" aria-pressed={h === x} onClick={() => setH(x)} className={`${choice(h === x)} !w-auto px-6`}>
                {x} h
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {plan && (
        <section aria-labelledby="tu-ruta" className="rounded-3xl border border-line bg-surface p-6 sm:p-8" data-testid="mentor-result">
          <h2 id="tu-ruta" className="text-2xl font-bold">Tu ruta recomendada</h2>
          <p className="mt-2 text-ink-2">
            Unas {plan.totalHours} horas con práctica incluida: cerca de <strong className="text-ink">{plan.weeks} semanas</strong> a tu ritmo.
            Sigue este orden; cada ruta se apoya en la anterior.
          </p>
          <ol className="mt-6 space-y-2">
            {plan.list.map((t, i) => (
              <li key={t.slug}>
                <Link href={`/aprender/${t.slug}`} className="flex items-center gap-4 rounded-xl p-3 hover:bg-surface-2">
                  <span className="w-6 text-right font-display font-bold text-steel">{i + 1}</span>
                  <span className="text-xl" aria-hidden="true">{t.icon}</span>
                  <span className="flex-1 font-medium">{t.title}</span>
                  <span className="text-sm text-ink-2">{t.lessons} lecciones</span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href={signedIn ? `/app/plan?role=${role}` : `/login?next=${encodeURIComponent(`/app/plan?role=${role}`)}`} className={buttonClass("primary", "lg")}>
              {signedIn ? "Convertir en mi plan de carrera" : "Guardar esta ruta en mi cuenta"}
            </Link>
            {plan.list[0] && (
              <Link href={`/aprender/${plan.list[0].slug}`} className={buttonClass("secondary", "lg")}>
                Empezar con {plan.list[0].title}
              </Link>
            )}
          </div>
          <button type="button" onClick={() => { setExp(null); setRole(null); setH(null); }} className="mt-4 text-sm text-ink-2 underline hover:text-ink">
            Volver a empezar
          </button>
        </section>
      )}
    </div>
  );
}
