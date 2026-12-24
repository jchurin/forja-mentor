import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/auth/session";
import { LEAGUES, leagueView } from "@/server/gamification";
import { LinkButton, PageHeader, Panel } from "@/components/ui";

export const metadata: Metadata = { title: "Liga" };
export const dynamic = "force-dynamic";

export default async function LigaPage() {
  const user = await requireUser("/app/liga");
  const v = await leagueView(user.id);
  const left = Math.max(0, v.endsAt.getTime() - Date.now());
  const days = Math.floor(left / 86_400_000);
  const hours = Math.floor((left % 86_400_000) / 3_600_000);
  const ends = days > 0 ? `${days} ${days === 1 ? "día" : "días"} y ${hours} h` : `${hours} h`;

  if (user.leagueOptOut) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <PageHeader title="Liga" description="Elegiste no participar de las ligas." />
        <Panel><p className="text-ink-2">Puedes volver a participar desde <Link href="/app/perfil#ligas" className="font-semibold text-accent hover:underline">Perfil</Link>.</p></Panel>
      </div>
    );
  }
  if (!v.joined) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <PageHeader title="Liga" description="Cada semana compites por XP con hasta 30 personas de tu misma liga." />
        <Panel>
          <h2 className="text-xl font-semibold">Entras con tu primera actividad de la semana</h2>
          <p className="mt-1 text-ink-2">Completa una lección o un ejercicio y te sumamos a un grupo. La semana termina en {ends}.</p>
          <LinkButton href="/app" className="mt-4" size="sm">Ir al inicio</LinkButton>
        </Panel>
      </div>
    );
  }
  const { standings, zones, tier } = v;
  const n = standings.length;
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader title={`Liga ${v.league}`} description={`Termina en ${ends}. ${zones.promote ? `Los ${zones.promote} primeros suben a ${LEAGUES[tier + 1]}.` : tier === LEAGUES.length - 1 ? "Es la liga más alta." : "Con más personas en el grupo, los primeros suben de liga."}${zones.demote ? ` Los últimos ${zones.demote} bajan.` : ""} Premios: 30, 20 y 10 gemas a los tres primeros.`} />
      <ol className="flex flex-wrap gap-1.5" aria-label="Ligas">
        {LEAGUES.map((l, i) => (
          <li key={l} className={`rounded-full px-3 py-1 text-xs font-semibold ${i === tier ? "bg-accent text-accent-ink" : i < tier ? "bg-surface-2" : "border border-line text-ink-2"}`} aria-current={i === tier ? "true" : undefined}>{l}</li>
        ))}
      </ol>
      <Panel>
        <ol className="divide-y divide-line" data-testid="league-table">
          {standings.map((s) => {
            const up = s.rank <= zones.promote && s.xp > 0;
            const down = zones.demote > 0 && s.rank > n - zones.demote;
            const me = s.userId === user.id;
            return (
              <li key={s.userId} className={`flex items-center gap-3 py-2.5 ${me ? "-mx-3 rounded-lg bg-accent-soft px-3 font-semibold" : ""}`} aria-current={me ? "true" : undefined}>
                <span className={`w-7 text-right tabular-nums ${up ? "text-success" : down ? "text-danger" : "text-ink-2"}`}>{s.rank}</span>
                <span className="min-w-0 flex-1 truncate">{s.name}{me ? " (tú)" : ""}</span>
                {up && <span className="text-xs text-success">sube</span>}
                {down && <span className="text-xs text-danger">baja</span>}
                <span className="tabular-nums">{s.xp} XP</span>
              </li>
            );
          })}
        </ol>
      </Panel>
      <p className="text-sm text-ink-2">En la liga se ve tu nombre corto (nombre e inicial). Si prefieres no participar, puedes salir desde <Link href="/app/perfil#ligas" className="font-semibold text-accent hover:underline">Perfil</Link>.</p>
    </div>
  );
}
