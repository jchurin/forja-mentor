import "server-only";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { newId } from "@/lib/crypto";

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export async function findOrCreateUserByEmail(email: string, profile?: { name?: string | null; image?: string | null }) {
  const normalized = normalizeEmail(email);
  const existing = await db.select().from(schema.users).where(eq(schema.users.email, normalized)).get();
  if (existing) {
    if (profile && (!existing.name || !existing.image)) {
      await db.update(schema.users)
        .set({ name: existing.name ?? profile.name ?? null, image: existing.image ?? profile.image ?? null })
        .where(eq(schema.users.id, existing.id))
        .run();
    }
    return existing;
  }
  const user = {
    id: newId(),
    email: normalized,
    passwordHash: null,
    name: profile?.name ?? null,
    image: profile?.image ?? null,
    goalRoleId: null,
    weeklyHours: null,
    createdAt: new Date(),
  };
  await db.insert(schema.users).values(user).run();
  return user;
}

/** Crea una cuenta con contraseña. Devuelve null si el email ya está registrado. */
export async function createUserWithPassword(email: string, passwordHash: string) {
  const normalized = normalizeEmail(email);
  const id = newId();
  const res = await db
    .insert(schema.users)
    .values({ id, email: normalized, passwordHash, name: null, image: null, goalRoleId: null, weeklyHours: null, createdAt: new Date() })
    .onConflictDoNothing({ target: schema.users.email })
    .run();
  return res.rowsAffected > 0 ? { id } : null;
}

export async function findCredentials(email: string) {
  return db
    .select({ id: schema.users.id, passwordHash: schema.users.passwordHash })
    .from(schema.users)
    .where(eq(schema.users.email, normalizeEmail(email)))
    .get();
}

export async function hasPassword(userId: string) {
  const row = await db.select({ passwordHash: schema.users.passwordHash }).from(schema.users).where(eq(schema.users.id, userId)).get();
  return Boolean(row?.passwordHash);
}
