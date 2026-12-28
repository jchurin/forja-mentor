import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/auth/session";
import { tracks, lessonBySlug } from "@/content";
import { dailyViews, isAdmin, lessonStats, overview, recentComments, shopOverview, trackViews } from "@/server/admin";
import { LineChart, StatTile } from "@/components/charts";
import { PageHeader, Panel } from "@/components/ui";

export const metadata: Metadata = { title: "Panel interno" };
export const dynamic = "force-dynamic";

const pct = (a: number, b: number) => (b > 0 ? `${Math.round((a / b) * 100)}%` : "—");

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ ruta?: string }> }) {
  const user = await requireUser("/app/admin");
  if (!isAdmin(user)) notFound(); // para el resto, la página no existe
  const { ruta } = await searchParams;
  const [o, stats, tv, comments, daily, shop] = await Promise.all([overview(), lessonStats(), trackViews(), recentComments(), dailyViews(), shopOverview()]);
  const selected = ruta ? tracks.find((t) => t.slug === ruta) : undefined;

  const rows = tracks
    .map((t) => {
      const ls = t.lessons.map((l) => stats.get(l.slug)!);
      const views = ls.reduce((a, s) => a + s.views, 0);
      const ends = ls.reduce((a, s) => a + s.ends, 0);
      const yes = ls.reduce((a, s) => a + s.yes, 0);
      const no = ls.reduce((a, s) => a + s.no, 0);
      return { t, views, ends, yes, no, first: ls[0]?.views ?? 0, last: ls[ls.length - 1]?.views ?? 0, completions: ls.reduce((a, s) => a + s.completions, 0) };
    })
    .sort((a, b) => b.views - a.views || (tv.get(b.t.slug) ?? 0) - (tv.get(a.t.slug) ?? 0));

  return (
    <div className="space-y-6">
      <PageHeader title="Panel interno" description="Datos anónimos de los últimos 30 días. Solo lo ven los emails de ADMIN_EMAILS." />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatTile label="Cuentas" value={o.users} hint={`+${o.new7} en 7 días · +${o.new30} en 30`} />
        <StatTile label="Activas (7 días)" value={o.active7} hint="con alguna lección, ejercicio o evaluación" />
        <StatTile label="Visitas a lecciones" value={o.lessonViews30} hint={`${o.trackViews30} visitas a rutas`} />
        <StatTile label="Leídas hasta el final" value={pct(o.lessonEnds30, o.lessonViews30)} hint={`${o.lessonEnds30} lecturas completas`} />
      </div>

      <Panel>
        <h2 className="mb-3 text-xl font-semibold">Visitas a lecciones por día</h2>
        <LineChart title="Visitas a lecciones por día" xLabel="Día" points={daily.map((d) => ({ label: d.day.slice(8, 10) + "/" + d.day.slice(5, 7), value: d.n }))} />
      </Panel>

      <Panel>
        <h2 className="text-xl font-semibold">Rutas</h2>
        <p className="mt-1 text-sm text-ink-2">«Llegan al final» compara las visitas a la última lección con las de la primera. Elige una ruta para ver el embudo por lección.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-sm">
            <thead className="text-left text-ink-2">
              <tr>
                <th className="py-2 pr-3 font-semibold">Ruta</th>
                <th className="py-2 pr-3 text-right font-semibold">Visitas</th>
                <th className="py-2 pr-3 text-right font-semibold">Leídas al final</th>
                <th className="py-2 pr-3 text-right font-semibold">Llegan al final</th>
                <th className="py-2 pr-3 text-right font-semibold">Completadas</th>
                <th className="py-2 text-right font-semibold">Les sirvió</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((r) => (
                <tr key={r.t.slug} className={selected?.slug === r.t.slug ? "bg-accent-soft" : undefined}>
                  <td className="py-2 pr-3"><Link href={`/app/admin?ruta=${r.t.slug}#embudo`} className="font-medium hover:text-accent">{r.t.icon} {r.t.title}</Link></td>
                  <td className="py-2 pr-3 text-right tabular-nums">{r.views}</td>
                  <td className="py-2 pr-3 text-right tabular-nums">{pct(r.ends, r.views)}</td>
                  <td className="py-2 pr-3 text-right tabular-nums">{pct(r.last, r.first)}</td>
                  <td className="py-2 pr-3 text-right tabular-nums">{r.completions}</td>
                  <td className="py-2 text-right tabular-nums">{r.yes + r.no ? `${pct(r.yes, r.yes + r.no)} (${r.yes + r.no})` : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {selected && (
        <Panel id="embudo">
          <h2 className="text-xl font-semibold">Embudo de {selected.title}</h2>
          <p className="mt-1 text-sm text-ink-2">Una caída fuerte entre dos lecciones seguidas indica dónde se pierde la gente.</p>
          <ol className="mt-4 space-y-3">
            {selected.lessons.map((l, i) => {
              const s = stats.get(l.slug)!;
              const top = Math.max(1, ...selected.lessons.map((x) => stats.get(x.slug)!.views));
              return (
                <li key={l.slug}>
                  <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
                    <Link href={`/aprender/${selected.slug}/${l.slug}`} className="min-w-0 truncate font-medium hover:text-accent">{i + 1}. {l.title}</Link>
                    <span className="shrink-0 tabular-nums text-ink-2">
                      {s.views} visitas · {pct(s.ends, s.views)} al final{s.yes + s.no ? ` · sirvió ${pct(s.yes, s.yes + s.no)}` : ""}
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-surface-2">
                    {s.views > 0 && <div className="h-full rounded-full bg-[var(--series-1)]" style={{ width: `${Math.max(2, (s.views / top) * 100)}%` }} />}
                  </div>
                </li>
              );
            })}
          </ol>
        </Panel>
      )}

      <Panel>
        <h2 className="text-xl font-semibold">Tienda</h2>
        <p className="mt-1 text-sm text-ink-2">Ventas aprobadas en 30 días: {new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(shop.revenue30)}.</p>
        {shop.requests.some((r) => r.status === "open") && (
          <div className="mt-4 rounded-xl border border-ember/50 bg-ember-soft p-4">
            <h3 className="font-semibold">Pedidos de arrepentimiento abiertos</h3>
            <p className="text-sm text-ink-2">Devuelve el pago desde Mercado Pago (Actividad → el pago → Devolver): Forja descuenta las gemas sola al recibir el aviso.</p>
            <ul className="mt-2 space-y-1 text-sm">
              {shop.requests.filter((r) => r.status === "open").map((r) => (
                <li key={r.id}>{r.createdAt.toISOString().slice(0, 10)} · {r.email} · compra {r.orderId?.slice(0, 8).toUpperCase() ?? "sin compra"}{r.detail ? ` · «${r.detail}»` : ""}</li>
              ))}
            </ul>
          </div>
        )}
        {shop.orders.length ? (
          <ul className="mt-4 divide-y divide-line text-sm">
            {shop.orders.map((r) => (
              <li key={r.id} className="flex flex-wrap justify-between gap-2 py-2">
                <span>{r.createdAt.toISOString().slice(0, 10)} · {r.email ?? "cuenta borrada"} · {r.gems} gemas · {r.paymentId?.startsWith("gp:") ? "Google Play" : `$${r.amount}`}</span>
                <span className="text-ink-2">{r.status}{r.paymentId ? ` · pago ${r.paymentId}` : ""} · {r.id.slice(0, 8).toUpperCase()}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-ink-2">Todavía no hay compras.</p>
        )}
      </Panel>

      <Panel>
        <h2 className="text-xl font-semibold">Últimos comentarios</h2>
        {comments.length ? (
          <ul className="mt-4 divide-y divide-line">
            {comments.map((c, i) => {
              const l = lessonBySlug.get(c.slug);
              return (
                <li key={i} className="py-3">
                  <p className="text-sm text-ink-2">
                    {c.helpful ? "Le sirvió" : "No le sirvió del todo"} ·{" "}
                    {l ? <Link href={`/aprender/${l.trackSlug}/${l.slug}`} className="font-medium hover:text-accent">{l.trackTitle} — {l.title}</Link> : c.slug} ·{" "}
                    {c.createdAt.toISOString().slice(0, 10)}
                  </p>
                  <p className="mt-1 whitespace-pre-wrap break-words">{c.comment}</p>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-2 text-ink-2">Todavía no hay comentarios.</p>
        )}
      </Panel>
    </div>
  );
}
