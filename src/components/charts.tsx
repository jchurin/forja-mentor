/**
 * Gráficos SVG livianos (sin dependencias, render en servidor, 0 KB de JS).
 * Cada gráfico incluye <title> por marca (tooltip nativo) y una tabla de datos accesible.
 */
import type { ReactNode } from "react";

function DataTable({ caption, head, rows }: { caption: string; head: string[]; rows: (string | number)[][] }) {
  return (
    <details className="mt-3 text-sm">
      <summary className="cursor-pointer text-ink-2 hover:text-ink">Ver datos en tabla</summary>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>{head.map((h) => <th key={h} scope="col" className="border-b border-line py-1.5 pr-4 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>{r.map((c, j) => <td key={j} className="border-b border-line/60 py-1.5 pr-4 tabular-nums">{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function Legend({ items }: { items: { label: string; color: string; dashed?: boolean }[] }) {
  return (
    <ul className="mb-2 flex flex-wrap gap-4 text-sm text-ink-2">
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-2">
          <svg width="22" height="10" aria-hidden="true">
            <line x1="1" y1="5" x2="21" y2="5" stroke={it.color} strokeWidth="2.5" strokeDasharray={it.dashed ? "4 3" : undefined} strokeLinecap="round" />
          </svg>
          {it.label}
        </li>
      ))}
    </ul>
  );
}

export function RadarChart({
  axes,
  series,
  max = 5,
  title,
}: {
  axes: string[];
  series: { label: string; values: number[]; color: string; dashed?: boolean }[];
  max?: number;
  title: string;
}) {
  const size = 340;
  const c = size / 2;
  const r = c - 70;
  const n = axes.length;
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
    return [c + Math.cos(a) * r * (v / max), c + Math.sin(a) * r * (v / max)] as const;
  };
  return (
    <figure>
      <Legend items={series} />
      <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto block h-auto w-full max-w-[420px]" role="img" aria-label={title}>
        {Array.from({ length: max }, (_, k) => (
          <polygon
            key={k}
            points={axes.map((_, i) => pt(i, k + 1).join(",")).join(" ")}
            fill="none"
            stroke="var(--grid)"
            strokeWidth="1"
          />
        ))}
        {axes.map((a, i) => {
          const [x, y] = pt(i, max);
          const [lx, ly] = pt(i, max + 0.55);
          const anchor = Math.abs(lx - c) < 8 ? "middle" : lx > c ? "start" : "end";
          return (
            <g key={a}>
              <line x1={c} y1={c} x2={x} y2={y} stroke="var(--grid)" />
              <text x={lx} y={ly} textAnchor={anchor} dominantBaseline="middle" fontSize="10.5" fill="var(--ink-2)">
                {a.length > 16 ? a.slice(0, 15) + "…" : a}
              </text>
            </g>
          );
        })}
        {series.map((s) => (
          <g key={s.label}>
            <polygon
              points={s.values.map((v, i) => pt(i, v).join(",")).join(" ")}
              fill={s.color}
              fillOpacity={s.dashed ? 0 : 0.14}
              stroke={s.color}
              strokeWidth="2"
              strokeDasharray={s.dashed ? "5 4" : undefined}
              strokeLinejoin="round"
            />
            {s.values.map((v, i) => {
              const [x, y] = pt(i, v);
              return (
                <circle key={i} cx={x} cy={y} r="4" fill={s.color} stroke="var(--surface)" strokeWidth="2">
                  <title>{`${axes[i]} · ${s.label}: ${v}/${max}`}</title>
                </circle>
              );
            })}
          </g>
        ))}
      </svg>
      <DataTable
        caption={title}
        head={["Habilidad", ...series.map((s) => s.label)]}
        rows={axes.map((a, i) => [a, ...series.map((s) => s.values[i] ?? 0)])}
      />
    </figure>
  );
}

export function LineChart({
  points,
  title,
  unit = "",
  xLabel = "Semana",
}: {
  points: { label: string; value: number }[];
  title: string;
  unit?: string;
  xLabel?: string;
}) {
  const w = 640;
  const h = 240;
  const pad = { l: 40, r: 16, t: 24, b: 30 };
  const maxV = Math.max(10, ...points.map((p) => p.value));
  const niceMax = Math.ceil(maxV / 10) * 10;
  const x = (i: number) => pad.l + (i / Math.max(1, points.length - 1)) * (w - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - v / niceMax) * (h - pad.t - pad.b);
  const d = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const area = `${d} L${x(points.length - 1)},${y(0)} L${x(0)},${y(0)} Z`;
  const ticks = [0, niceMax / 2, niceMax];
  const last = points[points.length - 1];
  return (
    <figure>
      <svg viewBox={`0 0 ${w} ${h}`} className="block h-auto w-full" role="img" aria-label={title}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} stroke="var(--grid)" />
            <text x={pad.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" fontSize="13" fill="var(--ink-2)">{t}</text>
          </g>
        ))}
        <path d={area} fill="var(--series-1)" opacity="0.1" />
        <path d={d} fill="none" stroke="var(--series-1)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {points.map((p, i) => (
          <g key={i}>
            <rect x={x(i) - 14} y={pad.t} width="28" height={h - pad.t - pad.b} fill="transparent">
              <title>{`${p.label}: ${p.value}${unit}`}</title>
            </rect>
            {(i % 2 === 0 || i === points.length - 1) && (
              <text x={x(i)} y={h - 6} textAnchor="middle" fontSize="13" fill="var(--ink-2)">{p.label}</text>
            )}
          </g>
        ))}
        {last && (
          <>
            <circle cx={x(points.length - 1)} cy={y(last.value)} r="4.5" fill="var(--series-1)" stroke="var(--surface)" strokeWidth="2" />
            <text x={x(points.length - 1) - 8} y={y(last.value) - 10} textAnchor="end" fontSize="14" fontWeight="700" fill="var(--ink)">
              {last.value}{unit}
            </text>
          </>
        )}
      </svg>
      <DataTable caption={title} head={[xLabel, `Valor${unit ? ` (${unit.trim()})` : ""}`]} rows={points.map((p) => [p.label, p.value])} />
    </figure>
  );
}

export function BarList({
  items,
  max = 100,
  title,
  format = (v: number) => String(v),
}: {
  items: { label: string; value: number; note?: ReactNode }[];
  max?: number;
  title: string;
  format?: (v: number) => string;
}) {
  return (
    <figure aria-label={title}>
      <ul className="space-y-3">
        {items.map((it) => (
          <li key={it.label} title={`${it.label}: ${format(it.value)}`}>
            <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
              <span className="truncate font-medium">{it.label}</span>
              <span className="shrink-0 tabular-nums text-ink-2">{format(it.value)} {it.note}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-surface-2">
              {it.value > 0 && <div className="h-full rounded-full bg-[var(--series-1)]" style={{ width: `${Math.max(2, (it.value / max) * 100)}%` }} />}
            </div>
          </li>
        ))}
      </ul>
      <DataTable caption={title} head={["Elemento", "Valor"]} rows={items.map((i) => [i.label, format(i.value)])} />
    </figure>
  );
}

export function StatTile({ label, value, hint }: { label: string; value: ReactNode; hint?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <p className="text-sm text-ink-2">{label}</p>
      <p className="mt-1 font-display text-3xl font-bold tabular-nums">{value}</p>
      {hint && <p className="mt-1 text-xs text-ink-2">{hint}</p>}
    </div>
  );
}

/** Comparación autoevaluación vs validado con pocas habilidades (un radar necesita 3+ ejes). */
export function PairedLevels({ items, max = 5 }: { items: { label: string; self: number; validated: number }[]; max?: number }) {
  return (
    <figure aria-label="Autoevaluación frente a nivel validado">
      <Legend items={[{ label: "Autoevaluación", color: "var(--series-2)" }, { label: "Validado", color: "var(--series-1)" }]} />
      <ul className="mt-3 space-y-5">
        {items.map((it) => (
          <li key={it.label}>
            <p className="mb-2 font-medium">{it.label}</p>
            {([["Autoevaluación", it.self, "var(--series-2)"], ["Validado", it.validated, "var(--series-1)"]] as const).map(([k, v, c]) => (
              <div key={k} className="mb-1.5 grid grid-cols-[7.5rem_1fr_2rem] items-center gap-3 text-sm" title={`${k}: ${v}/${max}`}>
                <span className="text-ink-2">{k}</span>
                <span className="flex gap-1" aria-hidden="true">
                  {Array.from({ length: max }, (_, i) => (
                    <span key={i} className="h-2.5 flex-1 rounded-full" style={{ background: i < v ? c : "var(--surface-2)" }} />
                  ))}
                </span>
                <span className="tabular-nums">{v}/{max}</span>
              </div>
            ))}
          </li>
        ))}
      </ul>
      <DataTable caption="Autoevaluación frente a nivel validado" head={["Habilidad", "Autoevaluación", "Validado"]} rows={items.map((i) => [i.label, i.self, i.validated])} />
    </figure>
  );
}
