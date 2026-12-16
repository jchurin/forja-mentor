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
    name: profile?.name ?? null,
    image: profile?.image ?? null,
    goalRoleId: null,
    weeklyHours: null,
    createdAt: new Date(),
  };
  await db.insert(schema.users).values(user).run();
  return user;
}
