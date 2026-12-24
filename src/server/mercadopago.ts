import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { and, eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { newId } from "@/lib/crypto";
import { env } from "@/lib/env";
import { grantGems } from "@/server/gems";

/** Paquetes de gemas (precios en pesos argentinos, IVA incluido). Cambiar acá si cambian los precios. */
export const GEM_PACKS = [
  { id: "gemas-300", gems: 300, price: 1500, label: "300 gemas" },
  { id: "gemas-1000", gems: 1000, price: 4000, label: "1.000 gemas", note: "20 % más que el paquete chico" },
  { id: "gemas-2500", gems: 2500, price: 8500, label: "2.500 gemas", note: "El más conveniente" },
] as const;
export type GemPack = (typeof GEM_PACKS)[number];

const API = () => process.env.MP_API_BASE || "https://api.mercadopago.com";

/** La tienda acepta pagos solo si están cargadas las credenciales (MP_ACCESS_TOKEN y MP_WEBHOOK_SECRET). */
export function paymentsEnabled() {
  return Boolean(process.env.MP_ACCESS_TOKEN && process.env.MP_WEBHOOK_SECRET);
}

async function mp<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API()}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`, "Content-Type": "application/json", ...(init?.headers ?? {}) },
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Mercado Pago respondió ${res.status}`);
  return (await res.json()) as T;
}

/** Crea la orden y la preferencia de Checkout Pro. Devuelve la URL de pago de Mercado Pago. */
export async function createCheckout(userId: string, email: string, packId: string): Promise<string> {
  const pack = GEM_PACKS.find((p) => p.id === packId);
  if (!pack) throw new Error("Paquete inexistente");
  const id = newId();
  const now = new Date();
  await db.insert(schema.gemOrders).values({ id, userId, packId: pack.id, gems: pack.gems, amount: pack.price, currency: "ARS", status: "pending", createdAt: now, updatedAt: now }).run();
  const base = env.APP_URL.replace(/\/$/, "");
  const pref = await mp<{ id: string; init_point: string }>("/checkout/preferences", {
    method: "POST",
    headers: { "X-Idempotency-Key": id },
    body: JSON.stringify({
      items: [{ id: pack.id, title: `Forja: ${pack.label}`, quantity: 1, unit_price: pack.price, currency_id: "ARS", category_id: "virtual_goods" }],
      payer: { email },
      external_reference: id,
      back_urls: { success: `${base}/app/tienda?pago=ok`, failure: `${base}/app/tienda?pago=error`, pending: `${base}/app/tienda?pago=pendiente` },
      auto_return: "approved",
      notification_url: `${base}/api/pagos/mercadopago`,
      statement_descriptor: "FORJA",
      binary_mode: true,
    }),
  });
  await db.update(schema.gemOrders).set({ providerRef: pref.id }).where(eq(schema.gemOrders.id, id)).run();
  if (!/^https:\/\/([a-z0-9-]+\.)*mercadopago\.com(\.[a-z]{2})?\//.test(pref.init_point) && !process.env.MP_API_BASE) throw new Error("URL de pago inesperada");
  return pref.init_point;
}

/**
 * Firma de las notificaciones (x-signature: "ts=…,v1=…"): HMAC-SHA256 de
 * "id:<data.id>;request-id:<x-request-id>;ts:<ts>;" con la clave secreta del webhook.
 */
export function validSignature(signature: string | null, requestId: string | null, dataId: string, now = Date.now()): boolean {
  const secret = process.env.MP_WEBHOOK_SECRET;
  if (!secret || !signature || !dataId) return false;
  const parts = Object.fromEntries(signature.split(",").map((p) => p.trim().split("=", 2) as [string, string]));
  const ts = parts.ts;
  const v1 = parts.v1;
  if (!ts || !v1 || !/^\d+$/.test(ts) || !/^[a-f0-9]{64}$/i.test(v1)) return false;
  // Notificaciones de más de 10 minutos se rechazan (evita repeticiones).
  const tsMs = ts.length > 11 ? Number(ts) : Number(ts) * 1000;
  if (Math.abs(now - tsMs) > 10 * 60_000) return false;
  const id = /^[a-z0-9]+$/i.test(dataId) ? dataId.toLowerCase() : dataId;
  let manifest = `id:${id};`;
  if (requestId) manifest += `request-id:${requestId};`;
  manifest += `ts:${ts};`;
  const expected = createHmac("sha256", secret).update(manifest).digest();
  const got = Buffer.from(v1, "hex");
  return got.length === expected.length && timingSafeEqual(got, expected);
}

interface MpPayment { id: number | string; status: string; external_reference?: string; transaction_amount?: number; currency_id?: string }

/**
 * Concilia un pago consultándolo a Mercado Pago (nunca se confía en el cuerpo de la notificación).
 * Aprobado y por el monto exacto → acredita las gemas una sola vez. Devuelto o contracargo → las descuenta.
 */
export async function reconcilePayment(paymentId: string): Promise<"approved" | "refunded" | "ignored"> {
  if (!/^\d{1,20}$/.test(paymentId)) return "ignored";
  const p = await mp<MpPayment>(`/v1/payments/${paymentId}`);
  const order = p.external_reference ? await db.select().from(schema.gemOrders).where(eq(schema.gemOrders.id, p.external_reference)).get() : undefined;
  if (!order || !order.userId) return "ignored";
  const pid = String(p.id);
  if (p.status === "approved") {
    if (p.currency_id !== order.currency || Math.round(Number(p.transaction_amount) * 100) !== order.amount * 100) {
      console.error(`[forja] pago ${pid}: monto o moneda no coinciden con la orden ${order.id}`);
      return "ignored";
    }
    const res = await db.update(schema.gemOrders)
      .set({ status: "approved", paymentId: pid, updatedAt: new Date() })
      .where(and(eq(schema.gemOrders.id, order.id), sql`${schema.gemOrders.status} in ('pending','rejected')`))
      .run();
    if (res.rowsAffected === 1 || order.status === "approved") await grantGems(order.userId, order.gems, "compra", pid);
    return "approved";
  }
  if (["refunded", "charged_back", "cancelled"].includes(p.status) && order.status === "approved") {
    await db.update(schema.gemOrders).set({ status: "refunded", updatedAt: new Date() }).where(eq(schema.gemOrders.id, order.id)).run();
    await grantGems(order.userId, -order.gems, "reembolso", pid);
    return "refunded";
  }
  if (p.status === "rejected" && order.status === "pending") {
    await db.update(schema.gemOrders).set({ status: "rejected", paymentId: pid, updatedAt: new Date() }).where(eq(schema.gemOrders.id, order.id)).run();
  }
  return "ignored";
}

export async function ordersFor(userId: string, limit = 10) {
  return db.select().from(schema.gemOrders).where(eq(schema.gemOrders.userId, userId)).orderBy(sql`${schema.gemOrders.createdAt} desc`).limit(limit).all();
}
