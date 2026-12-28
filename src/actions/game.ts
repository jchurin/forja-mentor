"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, gte } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireUser } from "@/auth/session";
import { rateLimit } from "@/lib/rate-limit";
import { audit } from "@/lib/audit";
import { newId } from "@/lib/crypto";
import { GOAL_OPTIONS } from "@/server/progress";
import { buyFreeze, redeemXp } from "@/server/gems";
import { createCheckout, GEM_PACKS, paymentsEnabled } from "@/server/mercadopago";

export type GameState = { ok?: string; error?: string };

export async function setDailyGoal(formData: FormData) {
  const user = await requireUser("/app");
  const goal = Number(formData.get("goal"));
  if (!(GOAL_OPTIONS as readonly number[]).includes(goal)) return;
  await db.update(schema.users).set({ dailyGoalXp: goal }).where(eq(schema.users.id, user.id)).run();
  revalidatePath("/app", "layout");
}

export async function redeemXpAction(_prev: GameState, formData: FormData): Promise<GameState> {
  const user = await requireUser("/app/tienda");
  if (!(await rateLimit(`redeem:${user.id}`, 30, 60 * 60 * 1000))) return { error: "Demasiados canjes seguidos. Espera un rato." };
  const blocks = Number(formData.get("blocks"));
  const r = await redeemXp(user.id, blocks);
  if (!r.ok) return { error: r.error };
  revalidatePath("/app", "layout");
  return { ok: `Canjeaste ${blocks * 100} XP por ${r.gems} gemas.` };
}

export async function buyFreezeAction(_prev: GameState, _formData: FormData): Promise<GameState> {
  const user = await requireUser("/app/tienda");
  if (!(await rateLimit(`freeze:${user.id}`, 20, 60 * 60 * 1000))) return { error: "Demasiados intentos. Espera un rato." };
  const r = await buyFreeze(user.id);
  if (!r.ok) return { error: r.error };
  revalidatePath("/app", "layout");
  return { ok: `Protector listo por ${r.price} gemas. Si un día no llegas a tu meta, cuida tu racha solo.` };
}

export async function buyGemsAction(formData: FormData) {
  const user = await requireUser("/app/tienda");
  if (!paymentsEnabled()) redirect("/app/tienda?pago=no-disponible");
  const packId = String(formData.get("pack") ?? "");
  if (!GEM_PACKS.some((p) => p.id === packId)) redirect("/app/tienda");
  if (!(await rateLimit(`checkout:${user.id}`, 10, 60 * 60 * 1000))) redirect("/app/tienda?pago=limite");
  let url: string;
  try {
    url = await createCheckout(user.id, user.email, packId);
  } catch (e) {
    console.error("[forja] checkout", e);
    redirect("/app/tienda?pago=error");
  }
  await audit("shop.checkout_started", user.id, { packId });
  redirect(url);
}

export async function setLeagueOptOut(formData: FormData) {
  const user = await requireUser("/app/perfil");
  const out = formData.get("out") === "1";
  await db.update(schema.users).set({ leagueOptOut: out }).where(eq(schema.users.id, user.id)).run();
  if (out) await db.delete(schema.leagueMembers).where(eq(schema.leagueMembers.userId, user.id)).run();
  revalidatePath("/app", "layout");
  redirect("/app/perfil#ligas");
}

/** Botón de arrepentimiento: pedido de revocación dentro de los 10 días de la compra. */
export async function requestWithdrawal(_prev: GameState, formData: FormData): Promise<GameState> {
  const user = await requireUser("/arrepentimiento");
  if (!(await rateLimit(`withdraw:${user.id}`, 5, 24 * 60 * 60 * 1000))) return { error: "Ya recibimos tus pedidos de hoy." };
  const orderId = String(formData.get("order") ?? "");
  const detail = String(formData.get("detail") ?? "").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim().slice(0, 500) || null;
  const since = new Date(Date.now() - 10 * 86_400_000);
  const order = orderId
    ? await db.select().from(schema.gemOrders).where(and(eq(schema.gemOrders.id, orderId), eq(schema.gemOrders.userId, user.id), gte(schema.gemOrders.createdAt, since))).get()
    : undefined;
  if (orderId && !order) return { error: "No encontramos esa compra entre las de los últimos 10 días." };
  const id = newId();
  await db.insert(schema.withdrawalRequests).values({ id, userId: user.id, orderId: order?.id ?? null, email: user.email, detail, status: "open", createdAt: new Date() }).run();
  await audit("shop.withdrawal_requested", user.id, { orderId: order?.id ?? null });
  return { ok: `Recibimos tu pedido (código ${id.slice(0, 8).toUpperCase()}). Te devolvemos el dinero por el mismo medio de pago y descontamos las gemas de esa compra.` };
}
