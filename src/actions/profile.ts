"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db, schema } from "@/db";
import { createSession, destroySession, requireUser } from "@/auth/session";
import { audit } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";
import { hashPassword, passwordProblem, verifyPassword, PASSWORD_MAX } from "@/auth/password";
import { regenerateRecoveryCodes } from "@/auth/recovery";
import { randomToken } from "@/lib/crypto";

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

export type PasswordState = { ok?: boolean; error?: string; field?: "current" | "password" };

export async function changePassword(_prev: PasswordState, formData: FormData): Promise<PasswordState> {
  const user = await requireUser("/app/perfil");
  if (!(await rateLimit(`password:${user.id}`, 10, 15 * 60 * 1000))) {
    await audit("auth.password.rate_limited", user.id);
    return { error: "Demasiados intentos. Espera unos minutos." };
  }
  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("password") ?? "");
  if (current.length > PASSWORD_MAX * 4 || next.length > PASSWORD_MAX * 4) return { error: "La contraseña es demasiado larga.", field: "password" };
  const row = await db.select({ passwordHash: schema.users.passwordHash }).from(schema.users).where(eq(schema.users.id, user.id)).get();
  if (row?.passwordHash && !(await verifyPassword(current, row.passwordHash))) {
    return { error: "La contraseña actual no es correcta.", field: "current" };
  }
  const problem = passwordProblem(next, user.email);
  if (problem) return { error: problem, field: "password" };
  await db.update(schema.users).set({ passwordHash: await hashPassword(next) }).where(eq(schema.users.id, user.id)).run();
  // Cambiar la contraseña cierra las demás sesiones (por si alguien más la conocía).
  await db.delete(schema.sessions).where(eq(schema.sessions.userId, user.id)).run();
  await createSession(user.id);
  await audit("auth.password.changed", user.id);
  return { ok: true };
}


export type RecoveryState = { codes?: string[]; error?: string };

/** Genera códigos nuevos (invalida los anteriores). Pide la contraseña: una sesión robada no alcanza para tomar la cuenta. */
export async function createRecoveryCodes(_prev: RecoveryState, formData: FormData): Promise<RecoveryState> {
  const user = await requireUser("/app/perfil");
  if (!(await rateLimit(`recovery-gen:${user.id}`, 10, 60 * 60 * 1000))) return { error: "Demasiados intentos. Espera un rato." };
  const current = String(formData.get("current") ?? "");
  if (current.length > PASSWORD_MAX * 4) return { error: "La contraseña es demasiado larga." };
  const row = await db.select({ passwordHash: schema.users.passwordHash }).from(schema.users).where(eq(schema.users.id, user.id)).get();
  if (row?.passwordHash && !(await verifyPassword(current, row.passwordHash))) return { error: "La contraseña no es correcta." };
  const codes = await regenerateRecoveryCodes(user.id);
  await audit("auth.recovery_codes.generated", user.id);
  revalidatePath("/app", "layout");
  return { codes };
}

/** Perfil público de insignias: opcional. Al apagarlo y volver a prenderlo cambia el enlace. */
export async function setPublicProfile(formData: FormData) {
  const user = await requireUser("/app/perfil");
  if (!(await rateLimit(`public:${user.id}`, 20, 60 * 60 * 1000))) redirect("/app/perfil?error=rate#publico");
  const on = formData.get("public") === "1";
  await db.update(schema.users).set({ publicId: on ? randomToken(16) : null }).where(eq(schema.users.id, user.id)).run();
  await audit("profile.public_changed", user.id, { public: on });
  revalidatePath("/app/perfil");
  redirect("/app/perfil#publico");
}
