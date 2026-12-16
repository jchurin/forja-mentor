"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { issueMagicLink, consumeMagicLink } from "@/auth/magic-link";
import { createSession, destroySession } from "@/auth/session";
import { findOrCreateUserByEmail, normalizeEmail } from "@/auth/users";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/request";
import { safeRedirect } from "@/lib/safe-redirect";
import { audit } from "@/lib/audit";
import { getCurrentUser } from "@/auth/session";

export type MagicLinkState = { status: "idle" | "sent" | "error"; message?: string; email?: string };

const emailSchema = z.object({
  email: z.string().trim().max(254).email("Ingresa un email válido."),
  next: z.string().optional(),
});

const IP_LIMIT = Number(process.env.AUTH_IP_LIMIT ?? 30);

export async function requestMagicLink(_prev: MagicLinkState, formData: FormData): Promise<MagicLinkState> {
  const parsed = emailSchema.safeParse({ email: formData.get("email"), next: formData.get("next") ?? undefined });
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Email inválido." };
  }
  const email = normalizeEmail(parsed.data.email);
  const ip = await clientIp();
  const okIp = await rateLimit(`ml:ip:${ip}`, IP_LIMIT, 15 * 60 * 1000);
  const okEmail = await rateLimit(`ml:email:${email}`, 5, 15 * 60 * 1000);
  if (!okIp || !okEmail) {
    await audit("auth.magic_link.rate_limited", null, { emailHash: (await import("@/lib/crypto")).sha256(email).slice(0, 16) });
    return { status: "error", message: "Demasiados intentos. Espera unos minutos e intenta de nuevo." };
  }
  try {
    await issueMagicLink(email, safeRedirect(parsed.data.next));
  } catch (err) {
    console.error("[forja] error enviando magic link", err);
    return { status: "error", message: "No pudimos enviar el email. Intenta más tarde." };
  }
  await audit("auth.magic_link.requested", null);
  // Misma respuesta exista o no la cuenta: sin enumeración de usuarios.
  return { status: "sent", email };
}

export async function confirmMagicLink(formData: FormData) {
  const token = String(formData.get("token") ?? "");
  const ip = await clientIp();
  if (!await rateLimit(`ml:verify:${ip}`, IP_LIMIT, 15 * 60 * 1000)) redirect("/login?error=rate");
  const link = await consumeMagicLink(token);
  if (!link) redirect("/login?error=expired");
  const user = await findOrCreateUserByEmail(link.email);
  await createSession(user.id);
  await audit("auth.login", user.id, { method: "magic_link" });
  redirect(safeRedirect(link.redirectTo));
}

export async function logout() {
  const user = await getCurrentUser();
  await destroySession();
  if (user) await audit("auth.logout", user.id);
  redirect("/");
}
