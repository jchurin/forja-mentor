import "server-only";
import { sql } from "drizzle-orm";
import { db, schema } from "@/db";

/**
 * Rate limit de ventana fija persistido en SQLite (sobrevive reinicios).
 * Devuelve true si la acción está permitida.
 */
export async function rateLimit(key: string, limit: number, windowMs: number): Promise<boolean> {
  const now = Date.now();
  // Limpieza oportunista (~1% de las llamadas): borra ventanas viejas para que la tabla no crezca sin fin.
  if (Math.random() < 0.01) {
    await db.delete(schema.rateLimits).where(sql`${schema.rateLimits.windowStart} < ${now - 86_400_000}`).run();
    await db.delete(schema.auditLog).where(sql`${schema.auditLog.createdAt} < ${now - 180 * 86_400_000}`).run();
  }
  const row = await db
    .insert(schema.rateLimits)
    .values({ key, count: 1, windowStart: now })
    .onConflictDoUpdate({
      target: schema.rateLimits.key,
      set: {
        count: sql`CASE WHEN ${schema.rateLimits.windowStart} + ${windowMs} < ${now} THEN 1 ELSE ${schema.rateLimits.count} + 1 END`,
        windowStart: sql`CASE WHEN ${schema.rateLimits.windowStart} + ${windowMs} < ${now} THEN ${now} ELSE ${schema.rateLimits.windowStart} END`,
      },
    })
    .returning({ count: schema.rateLimits.count })
    .get();
  return (row?.count ?? 1) <= limit;
}
