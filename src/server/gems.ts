import "server-only";
import { and, eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { newId } from "@/lib/crypto";
import { MAX_FREEZES, totals } from "@/server/progress";
import { freezePrice } from "@/lib/freeze-price";

/** 100 XP se canjean por 10 gemas. */
export const XP_PER_BLOCK = 100;
export const GEMS_PER_BLOCK = 10;

export async function gemBalance(userId: string): Promise<number> {
  const row = await db.select({ n: sql<number>`coalesce(sum(${schema.gemLedger.delta}), 0)` }).from(schema.gemLedger).where(eq(schema.gemLedger.userId, userId)).get();
  return Number(row?.n ?? 0);
}

/** Acredita gemas una sola vez por (reason, ref). Devuelve true si se acreditaron ahora. */
export async function grantGems(userId: string, delta: number, reason: string, ref: string): Promise<boolean> {
  const res = await db.insert(schema.gemLedger)
    .values({ id: newId(), userId, delta, reason, ref, createdAt: new Date() })
    .onConflictDoNothing()
    .run();
  return res.rowsAffected === 1;
}

export async function recentLedger(userId: string, limit = 15) {
  return db.select().from(schema.gemLedger).where(eq(schema.gemLedger.userId, userId)).orderBy(sql`${schema.gemLedger.createdAt} desc`).limit(limit).all();
}

/** Canjea XP por gemas (bloques de 100 XP). La XP canjeada no se pierde: sigue contando para niveles y ligas. */
export async function redeemXp(userId: string, blocks: number): Promise<{ ok: true; gems: number } | { ok: false; error: string }> {
  if (!Number.isInteger(blocks) || blocks < 1 || blocks > 1000) return { ok: false, error: "Cantidad inválida." };
  const t = await totals(userId);
  const cost = blocks * XP_PER_BLOCK;
  if (t.xpAvailable < cost) return { ok: false, error: `Te alcanzan ${Math.floor(t.xpAvailable / XP_PER_BLOCK)} canjes.` };
  // Condición en el UPDATE: dos canjes simultáneos no pueden gastar la misma XP.
  const res = await db.update(schema.users)
    .set({ xpRedeemed: sql`${schema.users.xpRedeemed} + ${cost}` })
    .where(and(eq(schema.users.id, userId), sql`${schema.users.xpRedeemed} + ${cost} <= ${t.xp}`))
    .run();
  if (res.rowsAffected !== 1) return { ok: false, error: "No se pudo canjear. Intenta de nuevo." };
  const gems = blocks * GEMS_PER_BLOCK;
  await grantGems(userId, gems, "canje", newId());
  return { ok: true, gems };
}

/** Compra un protector de racha con gemas, al precio que corresponde a la racha actual. */
export async function buyFreeze(userId: string): Promise<{ ok: true; price: number } | { ok: false; error: string }> {
  const price = freezePrice((await totals(userId)).streak);
  return db.transaction(async (tx) => {
    const u = await tx.select({ freezes: schema.users.streakFreezes }).from(schema.users).where(eq(schema.users.id, userId)).get();
    if ((u?.freezes ?? 0) >= MAX_FREEZES) return { ok: false as const, error: `Puedes tener hasta ${MAX_FREEZES} protectores a la vez.` };
    const bal = await tx.select({ n: sql<number>`coalesce(sum(${schema.gemLedger.delta}), 0)` }).from(schema.gemLedger).where(eq(schema.gemLedger.userId, userId)).get();
    if (Number(bal?.n ?? 0) < price) return { ok: false as const, error: `Necesitas ${price} gemas.` };
    const upd = await tx.update(schema.users)
      .set({ streakFreezes: sql`${schema.users.streakFreezes} + 1` })
      .where(and(eq(schema.users.id, userId), sql`${schema.users.streakFreezes} < ${MAX_FREEZES}`))
      .run();
    if (upd.rowsAffected !== 1) return { ok: false as const, error: "No se pudo comprar. Intenta de nuevo." };
    await tx.insert(schema.gemLedger).values({ id: newId(), userId, delta: -price, reason: "protector", ref: newId(), createdAt: new Date() }).run();
    return { ok: true as const, price };
  });
}

