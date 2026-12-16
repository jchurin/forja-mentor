import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/auth/session";
import { devMailboxEnabled, googleEnabled } from "@/lib/env";
import { safeRedirect } from "@/lib/safe-redirect";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Entrar o crear cuenta",
  description: "Entra a Forja con un enlace mágico en tu email o con tu cuenta de Google. Sin contraseñas.",
  alternates: { canonical: "/login" },
};

const errors: Record<string, string> = {
  expired: "El enlace venció o ya fue usado. Pide uno nuevo.",
  rate: "Demasiados intentos. Espera unos minutos.",
  oauth: "No pudimos completar el inicio de sesión con Google. Intenta de nuevo.",
  "oauth-email": "Tu cuenta de Google no tiene un email verificado.",
  "google-disabled": "El acceso con Google no está configurado en este entorno. Usa tu email.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const sp = await searchParams;
  const next = safeRedirect(sp.next);
  if (await getCurrentUser()) redirect(next);
  const error = sp.error ? errors[sp.error] : undefined;
  return (
    <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <h1 className="text-2xl font-bold sm:text-3xl">Entra a Forja</h1>
      <p className="mt-2 text-ink-2">Si es tu primera vez, creamos tu cuenta automáticamente.</p>
      {error && (
        <p role="alert" className="mt-4 rounded-xl border border-danger/40 bg-danger/10 p-3 text-sm">{error}</p>
      )}
      <LoginForm next={next} googleEnabled={googleEnabled} devMailbox={devMailboxEnabled} />
    </div>
  );
}
