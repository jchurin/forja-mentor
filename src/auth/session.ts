import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq, getTableColumns } from "drizzle-orm";
import { db, schema } from "@/db";
import { randomToken, sha256 } from "@/lib/crypto";
import { secureContext } from "@/lib/env";
import { cleanTimeZone } from "@/lib/time-zone";

/** Cookie que pone el navegador con su zona horaria (Intl), para que el día de la racha sea el de la persona. */
export const TZ_COOKIE = "forja_tz";

export const SESSION_COOKIE = secureContext ? "__Host-forja_session" : "forja_session";
const SESSION_TTL = 30 * 24 * 60 * 60 * 1000; // 30 días
const RENEW_THRESHOLD = 15 * 24 * 60 * 60 * 1000; // renovar si quedan < 15 días

// El hash de la contraseña nunca sale de la capa de auth (ni a componentes ni a exportaciones).
const { passwordHash: _omit, ...publicUserColumns } = getTableColumns(schema.users);
export { publicUserColumns };
export type SessionUser = Omit<typeof schema.users.$inferSelect, "passwordHash">;

export async function issueSession(userId: string) {
  const token = randomToken(32);
  const now = Date.now();
  const expiresAt = new Date(now + SESSION_TTL);
  await db.insert(schema.sessions)
    .values({ id: sha256(token), userId, expiresAt, createdAt: new Date(now) })
    .run();
  return { token, expiresAt };
}

export function sessionCookieOptions(expires: Date) {
  return { httpOnly: true, secure: secureContext, sameSite: "lax" as const, path: "/", expires };
}

export async function createSession(userId: string) {
  const { token, expiresAt } = await issueSession(userId);
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, sessionCookieOptions(expiresAt));
}

/** Devuelve el usuario autenticado o null. Memoizado por request. */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token || token.length > 128) return null;
  const id = sha256(token);
  const row = await db
    .select({ session: schema.sessions, user: publicUserColumns })
    .from(schema.sessions)
    .innerJoin(schema.users, eq(schema.sessions.userId, schema.users.id))
    .where(eq(schema.sessions.id, id))
    .get();
  if (!row) return null;
  const now = Date.now();
  if (row.session.expiresAt.getTime() <= now) {
    await db.delete(schema.sessions).where(eq(schema.sessions.id, id)).run();
    return null;
  }
  if (row.session.expiresAt.getTime() - now < RENEW_THRESHOLD) {
    // Extensión deslizante en DB; el cookie se re-emite al próximo login.
    await db.update(schema.sessions)
      .set({ expiresAt: new Date(now + SESSION_TTL) })
      .where(eq(schema.sessions.id, id))
      .run();
  }
  const tz = cleanTimeZone(jar.get(TZ_COOKIE)?.value);
  if (tz && tz !== row.user.timeZone) {
    const { updateTimeZone } = await import("@/server/progress");
    await updateTimeZone(row.user.id, tz);
    return { ...row.user, timeZone: tz };
  }
  return row.user;
});

export async function requireUser(next = "/app"): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(next)}`);
  return user;
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await db.delete(schema.sessions).where(eq(schema.sessions.id, sha256(token))).run();
  jar.delete(SESSION_COOKIE);
}
