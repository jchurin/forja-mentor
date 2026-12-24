import "server-only";
import { createSign } from "node:crypto";
import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { newId } from "@/lib/crypto";
import { grantGems } from "@/server/gems";
import { GEM_PACKS } from "@/server/mercadopago";

/**
 * Compras de gemas dentro de la app de Android (Google Play Billing vía Digital Goods API).
 * El servidor nunca confía en el navegador: verifica cada compra con la API de Google Play
 * (androidpublisher) usando una cuenta de servicio, acredita una sola vez por pedido y la consume.
 */

/** Ids de producto en Play Console (Play no acepta guiones): gemas_300, gemas_1000, gemas_2500. */
export const PLAY_SKUS = Object.fromEntries(GEM_PACKS.map((p) => [p.id.replace("-", "_"), p])) as Record<string, (typeof GEM_PACKS)[number]>;

const API = () => process.env.GOOGLE_PLAY_API_BASE || "https://androidpublisher.googleapis.com";
const SCOPE = "https://www.googleapis.com/auth/androidpublisher";

export function androidPackage() {
  return process.env.ANDROID_PACKAGE_NAME || "app.forja.mentor";
}

interface ServiceAccount { client_email: string; private_key: string; token_uri?: string }

function serviceAccount(): ServiceAccount | null {
  const raw = process.env.GOOGLE_PLAY_SERVICE_ACCOUNT;
  if (!raw) return null;
  try {
    const json = raw.trim().startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
    const sa = JSON.parse(json) as ServiceAccount;
    return sa.client_email && sa.private_key ? sa : null;
  } catch {
    console.error("[forja] GOOGLE_PLAY_SERVICE_ACCOUNT no es un JSON válido");
    return null;
  }
}

export function playBillingEnabled() {
  return serviceAccount() !== null;
}

let cached: { token: string; exp: number } | null = null;

/** Token OAuth de la cuenta de servicio (JWT firmado con RS256), con caché hasta un minuto antes de vencer. */
async function accessToken(): Promise<string> {
  if (process.env.GOOGLE_PLAY_TEST_TOKEN) return process.env.GOOGLE_PLAY_TEST_TOKEN; // solo tests e2e
  if (cached && cached.exp > Date.now() + 60_000) return cached.token;
  const sa = serviceAccount();
  if (!sa) throw new Error("Google Play no está configurado");
  const tokenUri = sa.token_uri || "https://oauth2.googleapis.com/token";
  const now = Math.floor(Date.now() / 1000);
  const enc = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${enc({ alg: "RS256", typ: "JWT" })}.${enc({ iss: sa.client_email, scope: SCOPE, aud: tokenUri, iat: now, exp: now + 3600 })}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(sa.private_key).toString("base64url");
  const res = await fetch(tokenUri, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${signature}` }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Google OAuth respondió ${res.status}`);
  const body = (await res.json()) as { access_token: string; expires_in: number };
  cached = { token: body.access_token, exp: Date.now() + body.expires_in * 1000 };
  return body.access_token;
}

async function play<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API()}/androidpublisher/v3/applications/${encodeURIComponent(androidPackage())}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${await accessToken()}`, "Content-Type": "application/json", ...(init?.headers ?? {}) },
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  if (!res.ok) throw Object.assign(new Error(`Google Play respondió ${res.status}`), { status: res.status });
  const text = await res.text();
  return (text ? JSON.parse(text) : {}) as T;
}

interface ProductPurchase {
  orderId?: string;
  purchaseState?: number; // 0 comprada, 1 cancelada, 2 pendiente
  consumptionState?: number; // 0 sin consumir, 1 consumida
  purchaseTimeMillis?: string;
  regionCode?: string;
}

export type PlayResult =
  | { ok: true; gems: number; credited: boolean }
  | { ok: false; reason: "invalid" | "pending" | "cancelled" | "other-account" | "error" };

export const TOKEN_RE = /^[A-Za-z0-9._:-]{20,1000}$/;

/**
 * Verifica una compra de Play, acredita las gemas (una sola vez por pedido, aunque llegue de nuevo)
 * y la consume para que se pueda volver a comprar. Un pedido acreditado a una cuenta no se acredita a otra.
 */
export async function verifyPlayPurchase(userId: string, sku: string, purchaseToken: string): Promise<PlayResult> {
  const pack = PLAY_SKUS[sku];
  if (!pack || !TOKEN_RE.test(purchaseToken)) return { ok: false, reason: "invalid" };
  let p: ProductPurchase;
  try {
    p = await play<ProductPurchase>(`/purchases/products/${encodeURIComponent(sku)}/tokens/${encodeURIComponent(purchaseToken)}`);
  } catch (e) {
    const status = (e as { status?: number }).status;
    if (status === 400 || status === 404 || status === 410) return { ok: false, reason: "invalid" };
    console.error("[forja] verificación de Google Play", e);
    return { ok: false, reason: "error" };
  }
  if (p.purchaseState === 2) return { ok: false, reason: "pending" };
  if (p.purchaseState !== 0 || !p.orderId) return { ok: false, reason: "cancelled" };
  const paymentId = `gp:${p.orderId}`;
  const now = new Date();
  // El índice único de payment_id hace que el mismo pedido no se registre dos veces, ni en otra cuenta.
  const ins = await db.insert(schema.gemOrders)
    .values({ id: newId(), userId, packId: pack.id, gems: pack.gems, amount: 0, currency: "PLAY", status: "approved", providerRef: sku, paymentId, createdAt: now, updatedAt: now })
    .onConflictDoNothing()
    .run();
  if (ins.rowsAffected !== 1) {
    const existing = await db.select({ userId: schema.gemOrders.userId }).from(schema.gemOrders).where(eq(schema.gemOrders.paymentId, paymentId)).get();
    if (existing?.userId !== userId) return { ok: false, reason: "other-account" };
  }
  const credited = await grantGems(userId, pack.gems, "compra", paymentId);
  if (p.consumptionState === 0) {
    try {
      await play(`/purchases/products/${encodeURIComponent(sku)}/tokens/${encodeURIComponent(purchaseToken)}:consume`, { method: "POST" });
    } catch (e) {
      // Las gemas ya están acreditadas; si no se pudo consumir, se reintenta la próxima vez que la app liste compras.
      console.error("[forja] consumo de Google Play", e);
    }
  }
  return { ok: true, gems: pack.gems, credited };
}

interface Voided { voidedPurchases?: { orderId?: string; voidedTimeMillis?: string }[]; tokenPagination?: { nextPageToken?: string } }

/** Reembolsos y contracargos de Play (Voided Purchases API): descuenta las gemas de esos pedidos. */
export async function syncVoidedPurchases(days = 7): Promise<number> {
  if (!playBillingEnabled()) return 0;
  const start = Date.now() - days * 86_400_000;
  let token: string | undefined;
  let n = 0;
  do {
    const q = new URLSearchParams({ startTime: String(start), maxResults: "1000", ...(token ? { token } : {}) });
    const v = await play<Voided>(`/purchases/voidedpurchases?${q}`);
    for (const vp of v.voidedPurchases ?? []) {
      if (!vp.orderId) continue;
      const paymentId = `gp:${vp.orderId}`;
      const order = await db.select().from(schema.gemOrders).where(and(eq(schema.gemOrders.paymentId, paymentId), eq(schema.gemOrders.status, "approved"))).get();
      if (!order?.userId) continue;
      await db.update(schema.gemOrders).set({ status: "refunded", updatedAt: new Date() }).where(eq(schema.gemOrders.id, order.id)).run();
      if (await grantGems(order.userId, -order.gems, "reembolso", paymentId)) n++;
    }
    token = v.tokenPagination?.nextPageToken;
  } while (token);
  return n;
}

