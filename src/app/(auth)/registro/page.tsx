import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/auth/session";
import { googleEnabled } from "@/lib/env";
import { safeRedirect } from "@/lib/safe-redirect";
import { AuthForm } from "../login/login-form";

export const metadata: Metadata = {
  title: "Crear cuenta",
  description: "Crea tu cuenta gratis en Forja: guarda tu progreso, arma tu plan de carrera y valida lo que sabes.",
  alternates: { canonical: "/registro" },
};

export default async function RegistroPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const sp = await searchParams;
  const next = safeRedirect(sp.next);
  if (await getCurrentUser()) redirect(next);
  return (
    <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <h1 className="text-2xl font-bold sm:text-3xl">Crea tu cuenta</h1>
      <p className="mt-2 text-ink-2">Gratis. Solo necesitas un email y una contraseña.</p>
      <AuthForm mode="register" next={next} googleEnabled={googleEnabled} />
    </div>
  );
}
