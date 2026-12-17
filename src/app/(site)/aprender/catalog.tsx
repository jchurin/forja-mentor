"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { HeatBar } from "@/components/ui";

export interface CatalogItem {
  slug: string;
  title: string;
  description: string;
  icon: string;
  group: string;
  lessons: number;
  minutes: number;
  exercises: number;
  done?: number;
  keywords: string;
}

const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function Catalog({ items, groups }: { items: CatalogItem[]; groups: string[] }) {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<string>("Todas");
  const filtered = useMemo(() => {
    const nq = normalize(q.trim());
    return items.filter((i) => (group === "Todas" || i.group === group) && (!nq || normalize(`${i.title} ${i.description} ${i.keywords}`).includes(nq)));
  }, [items, q, group]);

  return (
    <div>
      <div className="sticky top-16 z-20 -mx-4 mb-6 border-b border-line bg-bg/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-4">
        <label htmlFor="buscar" className="sr-only">Buscar tecnología o tema</label>
        <input
          id="buscar"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar: Python, Kubernetes, diseño de sistemas…"
          className="h-11 w-full rounded-lg border border-line bg-surface px-4 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
          autoComplete="off"
        />
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filtrar por área">
          {["Todas", ...groups].map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className={`min-h-11 shrink-0 rounded-full border px-3 py-1.5 text-sm font-medium sm:min-h-9 ${group === g ? "border-accent bg-accent-soft text-accent" : "border-line bg-surface text-ink-2 hover:text-ink"}`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>
      <p className="mb-4 text-sm text-ink-2" aria-live="polite">{filtered.length} rutas</p>
      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line p-8 text-center text-ink-2">No hay rutas que coincidan. Prueba con otro término o quita el filtro.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="catalog">
          {filtered.map((t) => (
            <li key={t.slug}>
              <Link href={`/aprender/${t.slug}`} className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent">
                <span className="flex items-center gap-3">
                  <span className="text-3xl" aria-hidden="true">{t.icon}</span>
                  <span className="text-xs font-semibold text-ink-2">{t.group}</span>
                </span>
                <span className="mt-3 font-display text-lg font-semibold">{t.title}</span>
                <span className="mt-1 flex-1 text-sm text-ink-2">{t.description}</span>
                <span className="mt-4 text-sm text-ink-2">
                  {t.lessons} lecciones{t.exercises ? ` · ${t.exercises} ejercicios` : ""} · {Math.round(t.minutes / 60) || 1} h
                </span>
                {t.done !== undefined && (
                  <span className="mt-3 block">
                    <HeatBar value={(t.done / t.lessons) * 100} label={`Progreso en ${t.title}`} />
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
