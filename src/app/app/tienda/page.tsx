import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/auth/session";
import { MAX_FREEZES, totals } from "@/server/progress";
import { GEMS_PER_BLOCK, XP_PER_BLOCK, gemBalance, recentLedger } from "@/server/gems";
import { GEM_PACKS, ordersFor, paymentsEnabled, reconcilePayment } from "@/server/mercadopago";
import { buyGemsAction } from "@/actions/game";
import { PageHeader, Panel } from "@/components/ui";
import { ShopForms } from "./shop-forms";
import { PlayStore } from "./play-store";
import { isAndroidApp } from "@/lib/app-context";
import { PLAY_SKUS, playBillingEnabled } from "@/server/google-play";
import { freezePrice } from "@/lib/freeze-price";

export const metadata: Metadata = { title: "Tienda" };
export const dynamic = "force-dynamic";

const reasons: Record<string, string> = {
  canje: "Canje de XP", protector: "Protector de racha", desafio: "Desafío diario", logro: "Logro", liga: "Premio de liga", compra: "Compra", reembolso: "Devolución de una compra",
};
const ars = (n: number) => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);

export default async function TiendaPage({ searchParams }: { searchParams: Promise<{ pago?: string; payment_id?: string }> }) {
  const user = await requireUser("/app/tienda");
  const { pago, payment_id } = await searchParams;
  // Al volver de Mercado Pago se concilia enseguida (el webhook puede tardar unos segundos).
  if (pago && payment_id && paymentsEnabled()) await reconcilePayment(payment_id).catch((e) => console.error("[forja] conciliación al volver", e));
  const [t, gems, ledger, orders] = await Promise.all([totals(user.id, user.timeZone), gemBalance(user.id), recentLedger(user.id), ordersFor(user.id)]);
  const enabled = paymentsEnabled();
  const android = await isAndroidApp();
  const notice: Record<string, string> = {
    ok: "¡Gracias! Cuando Mercado Pago confirme el pago, las gemas aparecen en tu saldo (suele ser al instante).",
    pendiente: "El pago quedó pendiente. Te acreditamos las gemas apenas Mercado Pago lo confirme.",
    error: "El pago no se completó. No se cobró nada.",
    limite: "Iniciaste muchas compras seguidas. Espera un rato e intenta de nuevo.",
    "no-disponible": "La compra de gemas todavía no está disponible.",
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader title="Tienda" description="Gana gemas aprendiendo y úsalas para cuidar tu racha." />
      {pago && notice[pago] && <p role="status" className="rounded-xl border border-line bg-surface p-4" data-testid="shop-notice">{notice[pago]}</p>}

      <div className="grid gap-4 sm:grid-cols-3">
        <Panel><p className="text-sm text-ink-2">Tus gemas</p><p className="mt-1 text-3xl font-black tabular-nums" data-testid="gem-balance"><span aria-hidden="true">💎</span> {gems}</p></Panel>
        <Panel><p className="text-sm text-ink-2">XP para canjear</p><p className="mt-1 text-3xl font-black tabular-nums" data-testid="xp-available">{t.xpAvailable}</p></Panel>
        <Panel><p className="text-sm text-ink-2">Protectores de racha</p><p className="mt-1 text-3xl font-black tabular-nums" data-testid="freeze-count"><span aria-hidden="true">🛡️</span> {t.freezes} / {MAX_FREEZES}</p></Panel>
      </div>

      <ShopForms
        xpAvailable={t.xpAvailable}
        gems={gems}
        freezes={t.freezes}
        maxFreezes={MAX_FREEZES}
        freezePrice={freezePrice(t.streak)}
        streak={t.streak}
        xpPerBlock={XP_PER_BLOCK}
        gemsPerBlock={GEMS_PER_BLOCK}
      />

      {android ? (
        <Panel>
          <h2 className="text-xl font-semibold">Comprar gemas</h2>
          <p className="mt-1 text-ink-2">Con tu cuenta de Google Play. Las gemas se suman a tu cuenta de Forja y las ves en cualquier dispositivo.</p>
          <PlayStore enabled={playBillingEnabled()} packs={Object.entries(PLAY_SKUS).map(([sku, p]) => ({ sku, label: p.label, gems: p.gems, note: "note" in p ? p.note : undefined }))} />
          <p className="mt-3 text-xs text-ink-2">
            Las gemas son un bien digital para usar dentro de Forja. Los reembolsos de compras hechas en la app se gestionan desde Google Play. Todas las lecciones, ejercicios y evaluaciones siguen siendo gratis.
          </p>
        </Panel>
      ) : (
        <Panel>
        <h2 className="text-xl font-semibold">Comprar gemas</h2>
        <p className="mt-1 text-ink-2">Con Mercado Pago: tarjeta, débito o dinero en cuenta. Precios en pesos argentinos, finales.</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3" data-testid="gem-packs">
          {GEM_PACKS.map((p) => (
            <li key={p.id} className="flex flex-col rounded-xl border border-line p-4">
              <p className="text-2xl font-black"><span aria-hidden="true">💎</span> {p.label}</p>
              {"note" in p && <p className="text-sm text-ink-2">{p.note}</p>}
              <p className="mt-2 text-lg font-semibold">{ars(p.price)}</p>
              <form action={buyGemsAction} className="mt-auto pt-3">
                <input type="hidden" name="pack" value={p.id} />
                <button disabled={!enabled} className="h-11 w-full rounded-lg bg-accent font-semibold text-accent-ink hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50">
                  {enabled ? "Comprar" : "Próximamente"}
                </button>
              </form>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ink-2">
          Las gemas son un bien digital para usar dentro de Forja y no tienen valor fuera de ella. Tienes 10 días para arrepentirte de una compra:{" "}
          <Link href="/arrepentimiento" className="font-semibold text-accent hover:underline">botón de arrepentimiento</Link>.
          Todas las lecciones, ejercicios y evaluaciones siguen siendo gratis.
        </p>
      </Panel>
      )}

      <Panel>
        <h2 className="text-xl font-semibold">Movimientos</h2>
        {ledger.length ? (
          <ul className="mt-3 divide-y divide-line text-sm" data-testid="ledger">
            {ledger.map((l) => (
              <li key={l.id} className="flex justify-between gap-3 py-2">
                <span>{reasons[l.reason] ?? l.reason}<span className="text-ink-2"> · {l.createdAt.toLocaleDateString("es", { day: "numeric", month: "short" })}</span></span>
                <span className={`font-semibold tabular-nums ${l.delta < 0 ? "text-danger" : "text-success"}`}>{l.delta > 0 ? "+" : ""}{l.delta}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-ink-2">Todavía no tienes movimientos. Cumple un desafío de hoy o canjea XP para ganar tus primeras gemas.</p>
        )}
        {orders.length > 0 && (
          <>
            <h3 className="mt-6 font-semibold">Compras</h3>
            <ul className="mt-2 divide-y divide-line text-sm">
              {orders.map((o) => (
                <li key={o.id} className="flex justify-between gap-3 py-2">
                  <span>{o.gems} gemas · {o.currency === "PLAY" ? "Google Play" : ars(o.amount)} <span className="text-ink-2">· {o.createdAt.toLocaleDateString("es")} · código {o.id.slice(0, 8).toUpperCase()}</span></span>
                  <span className="text-ink-2">{{ pending: "Pendiente", approved: "Pagada", rejected: "Rechazada", refunded: "Devuelta" }[o.status]}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </Panel>
    </div>
  );
}
