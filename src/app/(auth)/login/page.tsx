import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/auth/session";
import { googleEnabled } from "@/lib/env";
import { safeRedirect } from "@/lib/safe-redirect";
import { AuthForm } from "./login-form";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Entra a Forja con tu email y contraseña para seguir tu progreso, tu plan de carrera y tus evaluaciones.",
  alternates: { canonical: "/login" },
};

const authErrors: Record<string, string> = {
  rate: "Demasiados intentos. Espera unos minutos.",
  oauth: "No pudimos completar el inicio de sesión con Google. Intenta de nuevo.",
  "oauth-email": "Tu cuenta de Google no tiene un email verificado.",
  "google-disabled": "El acceso con Google no está configurado en este entorno. Usa tu email y contraseña.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const sp = await searchParams;
  const next = safeRedirect(sp.next);
  if (await getCurrentUser()) redirect(next);
  const error = sp.error ? authErrors[sp.error] : undefined;
  return (
    <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <h1 className="text-2xl font-bold sm:text-3xl">Entra a Forja</h1>
      <p className="mt-2 text-ink-2">Sigue donde lo dejaste.</p>
      {error && (
        <p role="alert" className="mt-4 rounded-xl border border-danger/40 bg-danger/10 p-3 text-sm">{error}</p>
      )}
      <AuthForm mode="login" next={next} googleEnabled={googleEnabled} />
    </div>
  );
}
