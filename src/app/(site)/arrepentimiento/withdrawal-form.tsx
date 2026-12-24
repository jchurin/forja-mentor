"use client";

import { useActionState } from "react";
import { requestWithdrawal, type GameState } from "@/actions/game";
import { Button } from "@/components/ui";

export function WithdrawalForm({ orders }: { orders: { id: string; label: string }[] }) {
  const [state, action, pending] = useActionState<GameState, FormData>(requestWithdrawal, {});
  if (state.ok) return <p role="status" className="mt-6 rounded-xl border border-success/40 bg-success/10 p-4" data-testid="withdrawal-ok">{state.ok}</p>;
  return (
    <form action={action} className="mt-6 space-y-4 rounded-2xl border border-line bg-surface p-5">
      {orders.length ? (
        <div>
          <label htmlFor="order" className="mb-1.5 block font-semibold">Compra</label>
          <select id="order" name="order" className="h-12 w-full rounded-lg border border-line bg-bg px-3 text-base">
            {orders.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        </div>
      ) : (
        <p className="text-ink-2">No tienes compras de los últimos 10 días. Si crees que es un error, cuéntanos abajo y lo revisamos.</p>
      )}
      <div>
        <label htmlFor="detail" className="mb-1.5 block font-semibold">Comentario (opcional)</label>
        <textarea id="detail" name="detail" rows={3} maxLength={500} className="w-full rounded-lg border border-line bg-bg p-3 text-base" />
      </div>
      {state.error && <p role="alert" className="text-danger">{state.error}</p>}
      <Button type="submit" disabled={pending}>{pending ? "Enviando…" : "Revocar la compra"}</Button>
    </form>
  );
}
