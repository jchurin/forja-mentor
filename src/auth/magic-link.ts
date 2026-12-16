import "server-only";
import { and, eq, isNull, gt, lt } from "drizzle-orm";
import { db, schema } from "@/db";
import { randomToken, sha256 } from "@/lib/crypto";
import { env } from "@/lib/env";
import { sendMagicLinkEmail } from "./mail";
import { normalizeEmail } from "./users";

const TTL = 15 * 60 * 1000;

export async function issueMagicLink(email: string, redirectTo: string) {
  const token = randomToken(32);
  const now = Date.now();
  // Limpieza oportunista de tokens vencidos
  await db.delete(schema.magicLinks).where(lt(schema.magicLinks.expiresAt, new Date(now - TTL))).run();
  await db.insert(schema.magicLinks)
    .values({
      tokenHash: sha256(token),
      email: normalizeEmail(email),
      redirectTo,
      expiresAt: new Date(now + TTL),
      createdAt: new Date(now),
    })
    .run();
  const url = new URL("/auth/verify", env.APP_URL);
  url.searchParams.set("token", token);
  await sendMagicLinkEmail(normalizeEmail(email), url.toString());
}

/** Verifica sin consumir (para la página de confirmación, resistente a scanners de email). */
export async function peekMagicLink(token: string) {
  if (!/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
  return (
    await db
      .select()
      .from(schema.magicLinks)
      .where(
        and(
          eq(schema.magicLinks.tokenHash, sha256(token)),
          isNull(schema.magicLinks.usedAt),
          gt(schema.magicLinks.expiresAt, new Date()),
        ),
      )
      .get() ?? null
  );
}

/** Consume el token de forma atómica: solo una petición puede ganarlo. */
export async function consumeMagicLink(token: string) {
  if (!/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
  return (
    await db
      .update(schema.magicLinks)
      .set({ usedAt: new Date() })
      .where(
        and(
          eq(schema.magicLinks.tokenHash, sha256(token)),
          isNull(schema.magicLinks.usedAt),
          gt(schema.magicLinks.expiresAt, new Date()),
        ),
      )
      .returning()
      .get() ?? null
  );
}
