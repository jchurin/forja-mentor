/** Anillo de progreso de la meta diaria (SVG accesible: el texto dice el valor). */
export function GoalRing({ value, goal, size = 96 }: { value: number; goal: number; size?: number }) {
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  const pct = Math.min(1, goal > 0 ? value / goal : 0);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${Math.min(value, goal)} de ${goal} XP de la meta de hoy`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-2)" strokeWidth="10" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={pct >= 1 ? "var(--ember)" : "var(--accent)"}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={`${c * pct} ${c}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="47%" textAnchor="middle" dominantBaseline="middle" className="fill-ink text-lg font-bold">{Math.min(value, goal)}</text>
      <text x="50%" y="66%" textAnchor="middle" dominantBaseline="middle" className="fill-ink-2 text-[10px]">de {goal} XP</text>
    </svg>
  );
}
