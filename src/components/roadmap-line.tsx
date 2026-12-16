import { roadmap } from "@/content";

/** La línea del roadmap: de acero frío (Aprendiz) a brasa (Staff). Elemento insignia de la marca. */
export function RoadmapLine({ current = -1, animate = false }: { current?: number; animate?: boolean }) {
  return (
    <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-5 sm:gap-2" aria-label="Etapas del roadmap del ingeniero">
      <div aria-hidden="true" className={`absolute left-[11px] top-3 bottom-3 w-1 rounded-full sm:inset-x-3 sm:left-3 sm:top-[11px] sm:bottom-auto sm:h-1 sm:w-auto ${animate ? "forge-line" : ""}`} style={{ background: "var(--heat)" }} />
      {roadmap.map((s, i) => (
        <li key={s.id} className={`relative flex gap-3 sm:flex-col ${animate ? "forge-stage" : ""}`} style={{ ["--i" as string]: i }}>
          <span
            aria-hidden="true"
            className={`relative z-10 mt-0.5 h-[26px] w-[26px] shrink-0 rounded-full border-4 border-bg ${i <= current ? "bg-ember" : "bg-steel"}`}
            style={i > current && current >= -1 ? { background: `color-mix(in oklab, var(--steel), var(--ember) ${i * 22}%)` } : undefined}
          />
          <div>
            <p className="font-display text-base font-semibold leading-tight">{s.role}</p>
            <p className="text-sm text-ink-2">{s.duration}</p>
            {i === current && <p className="mt-1 text-xs font-bold text-ember">Tu etapa actual</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
