import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/auth/session";
import { RecoverForm } from "./recover-form";

export const metadata: Metadata = {
  title: "Recuperar tu cuenta",
  description: "Restablece tu contraseña de Forja con uno de tus códigos de recuperación.",
  alternates: { canonical: "/recuperar" },
  robots: { index: false },
};

export default async function RecuperarPage() {
  if (await getCurrentUser()) redirect("/app/perfil#recuperacion");
  return (
    <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <h1 className="text-2xl font-bold sm:text-3xl">Recupera tu cuenta</h1>
      <p className="mt-2 text-ink-2">
        Usa uno de los códigos de recuperación que guardaste al crear tu cuenta. Cada código sirve una sola vez.
      </p>
      <RecoverForm />
      <details className="mt-6 rounded-xl border border-line p-4 text-sm text-ink-2">
        <summary className="cursor-pointer font-semibold text-ink">No tengo mis códigos</summary>
        <p className="mt-2">
          Forja no manda emails, así que sin un código no hay forma segura de comprobar que la cuenta es tuya. Si no los
          guardaste, puedes <Link href="/registro" className="font-semibold text-accent hover:underline">crear una cuenta nueva</Link>.
          Cuando entres, genera tus códigos en Perfil y guárdalos en tu gestor de contraseñas.
        </p>
      </details>
      <p className="mt-6 text-center text-sm text-ink-2">
        ¿Te acordaste? <Link href="/login" className="font-semibold text-accent hover:underline">Entra</Link>
      </p>
    </div>
  );
}
