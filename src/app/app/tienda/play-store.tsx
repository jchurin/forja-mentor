"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const PLAY = "https://play.google.com/billing";

type Pack = { sku: string; label: string; gems: number; note?: string };
type ItemDetails = { itemId: string; title: string; price: { currency: string; value: string } };
type DigitalGoodsService = {
  getDetails(ids: string[]): Promise<ItemDetails[]>;
  listPurchases(): Promise<{ itemId: string; purchaseToken: string }[]>;
};
declare global {
  interface Window {
    getDigitalGoodsService?: (method: string) => Promise<DigitalGoodsService>;
  }
}

async function report(sku: string, purchaseToken: string) {
  const res = await fetch("/api/pagos/google", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sku, purchaseToken }),
  });
  return (await res.json().catch(() => ({ ok: false, reason: "error" }))) as { ok: boolean; reason?: string; gems?: number; credited?: boolean };
}

/** Tienda dentro de la app de Android: precios y cobro con Google Play Billing (Digital Goods API). */
export function PlayStore({ packs, enabled }: { packs: Pack[]; enabled: boolean }) {
  const router = useRouter();
  const [state, setState] = useState<"loading" | "ready" | "unavailable">("loading");
  const [prices, setPrices] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const init = useCallback(async () => {
    if (!enabled || !window.getDigitalGoodsService) return setState("unavailable");
    try {
      const service = await window.getDigitalGoodsService(PLAY);
      const details = await service.getDetails(packs.map((p) => p.sku));
      setPrices(Object.fromEntries(details.map((d) => [d.itemId, new Intl.NumberFormat("es-AR", { style: "currency", currency: d.price.currency }).format(Number(d.price.value))])));
      setState("ready");
      // Compras que quedaron sin confirmar (la app se cerró a mitad del pago): se acreditan ahora.
      const pending = await service.listPurchases().catch(() => []);
      let recovered = 0;
      for (const p of pending) if ((await report(p.itemId, p.purchaseToken)).credited) recovered++;
      if (recovered) {
        setMessage({ ok: true, text: "Acreditamos una compra que había quedado pendiente." });
        router.refresh();
      }
    } catch {
      setState("unavailable");
    }
  }, [enabled, packs, router]);

  useEffect(() => {
    void init();
  }, [init]);

  async function buy(sku: string) {
    setBusy(sku);
    setMessage(null);
    try {
      const request = new PaymentRequest([{ supportedMethods: PLAY, data: { sku } }], { total: { label: "Total", amount: { currency: "USD", value: "0" } } });
      const response = await request.show();
      const details = response.details as { purchaseToken?: string; token?: string };
      const token = details.purchaseToken ?? details.token ?? "";
      const r = await report(sku, token);
      await response.complete(r.ok ? "success" : "fail");
      if (r.ok) {
        setMessage({ ok: true, text: `¡Listo! Sumaste ${r.gems} gemas.` });
        router.refresh();
      } else {
        setMessage({ ok: false, text: r.reason === "pending" ? "El pago quedó pendiente. Cuando Google Play lo confirme, abre la tienda y lo acreditamos." : "No pudimos confirmar el pago. Si te cobraron, vuelve a abrir la tienda: lo acreditamos solo." });
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setMessage({ ok: false, text: "No se pudo iniciar el pago con Google Play." });
    } finally {
      setBusy(null);
    }
  }

  return (
    <div data-testid="play-store">
      {state === "unavailable" && (
        <p className="mt-3 rounded-xl border border-line bg-surface-2 p-3 text-sm text-ink-2">La compra de gemas todavía no está disponible en la app.</p>
      )}
      <ul className="mt-4 grid gap-3 sm:grid-cols-3" data-testid="gem-packs">
        {packs.map((p) => (
          <li key={p.sku} className="flex flex-col rounded-xl border border-line p-4">
            <p className="text-2xl font-black"><span aria-hidden="true">💎</span> {p.label}</p>
            {p.note && <p className="text-sm text-ink-2">{p.note}</p>}
            <p className="mt-2 text-lg font-semibold">{prices[p.sku] ?? (state === "loading" ? "…" : "")}</p>
            <button type="button" onClick={() => buy(p.sku)} disabled={state !== "ready" || busy !== null}
              className="mt-auto h-11 w-full rounded-lg bg-accent font-semibold text-accent-ink hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50">
              {busy === p.sku ? "Abriendo Google Play…" : "Comprar"}
            </button>
          </li>
        ))}
      </ul>
      {message && <p role={message.ok ? "status" : "alert"} className={`mt-3 text-sm ${message.ok ? "text-success" : "text-danger"}`}>{message.text}</p>}
    </div>
  );
}
