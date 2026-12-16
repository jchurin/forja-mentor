"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db, schema } from "@/db";
import { destroySession, requireUser } from "@/auth/session";
import { audit } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";

const profileSchema = z.object({
  name: z.string().trim().max(60),
  weeklyHours: z.coerce.number().int().min(1).max(60).optional(),
});

export type ProfileState = { ok?: boolean; error?: string };

export async function updateProfile(_prev: ProfileState, formData: FormData): Promise<ProfileState> {
  const user = await requireUser("/app/perfil");
  if (!await rateLimit(`profile:${user.id}`, 30, 3_600_000)) return { error: "Demasiados cambios seguidos. Intenta más tarde." };
  const parsed = profileSchema.safeParse({
    name: formData.get("name") ?? "",
    weeklyHours: formData.get("weeklyHours") || undefined,
  });
  if (!parsed.success) return { error: "Revisa los campos: el nombre admite hasta 60 caracteres y las horas van de 1 a 60." };
  await db.update(schema.users)
    .set({ name: parsed.data.name || null, weeklyHours: parsed.data.weeklyHours ?? null })
    .where(eq(schema.users.id, user.id))
    .run();
  revalidatePath("/app", "layout");
  return { ok: true };
}

export async function logoutEverywhere() {
  const user = await requireUser("/app/perfil");
  await db.delete(schema.sessions).where(eq(schema.sessions.userId, user.id)).run();
  await destroySession();
  await audit("auth.logout_all", user.id);
  redirect("/login");
}

export async function deleteAccount(formData: FormData) {
  const user = await requireUser("/app/perfil");
  if (formData.get("confirm") !== user.email) redirect("/app/perfil?error=confirm");
  await destroySession();
  await db.delete(schema.users).where(eq(schema.users.id, user.id)).run(); // cascada borra todo lo demás
  await audit("account.deleted", null); // sin userId: la cuenta ya no existe
  redirect("/?cuenta=eliminada");
}
