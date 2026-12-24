import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/auth/session";
import { ordersFor } from "@/server/mercadopago";
import { WithdrawalForm } from "./withdrawal-form";

export const metadata: Metadata = {
  title: "Botón de arrepentimiento",
  description: "Revoca una compra de gemas dentro de los 10 días.",
  alternates: { canonical: "/arrepentimiento" },
};

export default async function ArrepentimientoPage() {
  const user = await getCurrentUser();
  const since = Date.now() - 10 * 86_400_000;
  const orders = user ? (await ordersFor(user.id, 20)).filter((o) => o.status === "approved" && o.createdAt.getTime() >= since) : [];
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-bold">Botón de arrepentimiento</h1>
      <p className="mt-3 text-ink-2">
        Puedes revocar la compra de un paquete de gemas dentro de los 10 días corridos desde que la hiciste, sin dar motivos
        y sin costo. Te devolvemos el dinero por el mismo medio de pago y descontamos esas gemas de tu saldo.
      </p>
      {user ? (
        <WithdrawalForm orders={orders.map((o) => ({ id: o.id, label: `${o.gems} gemas · ${o.createdAt.toLocaleDateString("es")} · código ${o.id.slice(0, 8).toUpperCase()}` }))} />
      ) : (
        <p className="mt-6 rounded-xl border border-line bg-surface p-4">
          <Link href="/login?next=/arrepentimiento" className="font-semibold text-accent hover:underline">Entra a tu cuenta</Link> para elegir la compra que quieres revocar.
        </p>
      )}
    </div>
  );
}
