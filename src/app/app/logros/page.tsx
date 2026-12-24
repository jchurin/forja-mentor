import type { Metadata } from "next";
import { requireUser } from "@/auth/session";
import { achievementProgress, TIERS } from "@/server/gamification";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Logros" };
export const dynamic = "force-dynamic";

const tierStyle = ["bg-[#b87333]/15 text-[#8a5523] dark:text-[#e0a36a]", "bg-slate-400/20 text-slate-700 dark:text-slate-200", "bg-amber-400/25 text-amber-800 dark:text-amber-200", "bg-cyan-400/20 text-cyan-800 dark:text-cyan-200"];

export default async function LogrosPage() {
  const user = await requireUser("/app/logros");
  const list = await achievementProgress(user.id, user.timeZone);
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader title="Logros" description={`Cada logro tiene cuatro niveles: ${TIERS.join(", ")}. Cada nivel nuevo te da gemas.`} />
      <ul className="grid gap-4 sm:grid-cols-2" data-testid="achievements">
        {list.map((a) => {
          const from = a.tier >= 0 ? a.steps[a.tier]! : 0;
          const to = a.next ?? a.steps[3];
          const pct = a.next ? ((a.value - from) / Math.max(1, a.next - from)) * 100 : 100;
          return (
            <li key={a.id} className="rounded-2xl border border-line bg-surface p-5">
              <div className="flex items-start gap-3">
                <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface-2 text-2xl">{a.icon}</span>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 font-semibold">
                    {a.title}
                    {a.tierName && <span className={`rounded-full px-2 py-0.5 text-xs ${tierStyle[a.tier]}`}>{a.tierName}</span>}
                  </p>
                  <p className="text-sm text-ink-2">
                    {a.next ? `${a.value} de ${to} ${a.unit} para ${TIERS[a.tier + 1]} (+${a.gems[a.tier + 1]} 💎)` : `Nivel máximo: ${a.value} ${a.unit}`}
                  </p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-label={`Progreso en ${a.title}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
                    <div className="h-full rounded-full bg-ember" style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
