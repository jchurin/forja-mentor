"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createSession, destroySession, getCurrentUser } from "@/auth/session";
import { createUserWithPassword, findCredentials, normalizeEmail } from "@/auth/users";
import { burnPasswordCheck, hashPassword, passwordProblem, verifyPassword, PASSWORD_MAX } from "@/auth/password";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/request";
import { safeRedirect } from "@/lib/safe-redirect";
import { audit } from "@/lib/audit";
import { sha256 } from "@/lib/crypto";

export type AuthState = { status: "idle" | "error"; message?: string; field?: "email" | "password"; email?: string };

const credentials = z.object({
  email: z.string().trim().max(254).email("Ingresa un email válido."),
  // Tope antes de hashear: evita trabajo caro con entradas enormes.
  password: z.string().min(1, "Ingresa tu contraseña.").max(PASSWORD_MAX * 4, "La contraseña es demasiado larga."),
  next: z.string().optional(),
});

const IP_LIMIT = Number(process.env.AUTH_IP_LIMIT ?? 30);
const WINDOW = 15 * 60 * 1000;

function parse(formData: FormData) {
  return credentials.safeParse({
    email: formData.get("email"),
    password: formData.get("password") ?? "",
    next: formData.get("next") ?? undefined,
  });
}

function fieldError(issues: z.ZodIssue[], email: unknown): AuthState {
  const issue = issues[0];
  const field = issue?.path[0] === "password" ? "password" : "email";
  return { status: "error", field, message: issue?.message ?? "Revisa los datos.", email: typeof email === "string" ? email : undefined };
}

export async function login(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = parse(formData);
  if (!parsed.success) return fieldError(parsed.error.issues, formData.get("email"));
  const email = normalizeEmail(parsed.data.email);
  const ip = await clientIp();
  const okIp = await rateLimit(`login:ip:${ip}`, IP_LIMIT, WINDOW);
  const okEmail = await rateLimit(`login:email:${email}`, 10, WINDOW);
  if (!okIp || !okEmail) {
    await audit("auth.login.rate_limited", null, { emailHash: sha256(email).slice(0, 16) });
    return { status: "error", message: "Demasiados intentos. Espera unos minutos e intenta de nuevo.", email };
  }
  const user = await findCredentials(email);
  let ok = false;
  if (user?.passwordHash) ok = await verifyPassword(parsed.data.password, user.passwordHash);
  else await burnPasswordCheck(parsed.data.password); // mismo tiempo exista o no la cuenta
  if (!ok || !user) {
    await audit("auth.login.failed", user?.id ?? null, { emailHash: sha256(email).slice(0, 16) });
    // Mismo mensaje para email inexistente y contraseña incorrecta: sin enumeración.
    return { status: "error", field: "password", message: "El email o la contraseña no son correctos.", email };
  }
  await createSession(user.id);
  await audit("auth.login", user.id, { method: "password" });
  redirect(safeRedirect(parsed.data.next));
}

export async function register(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = parse(formData);
  if (!parsed.success) return fieldError(parsed.error.issues, formData.get("email"));
  const email = normalizeEmail(parsed.data.email);
  const problem = passwordProblem(parsed.data.password, email);
  if (problem) return { status: "error", field: "password", message: problem, email };
  const ip = await clientIp();
  if (!(await rateLimit(`register:ip:${ip}`, Math.max(5, Math.floor(IP_LIMIT / 3)), 60 * 60 * 1000))) {
    await audit("auth.register.rate_limited", null);
    return { status: "error", message: "Demasiadas cuentas creadas desde tu conexión. Intenta más tarde.", email };
  }
  const created = await createUserWithPassword(email, await hashPassword(parsed.data.password));
  if (!created) {
    // Nunca se pisa una cuenta existente (sería tomar la cuenta de otra persona).
    return { status: "error", field: "email", message: "Ya existe una cuenta con ese email. Entra con tu contraseña.", email };
  }
  await createSession(created.id);
  await audit("auth.register", created.id, { method: "password" });
  redirect(safeRedirect(parsed.data.next));
}

export async function logout() {
  const user = await getCurrentUser();
  await destroySession();
  if (user) await audit("auth.logout", user.id);
  redirect("/");
}
