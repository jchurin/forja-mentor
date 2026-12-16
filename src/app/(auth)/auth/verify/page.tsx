import type { Metadata } from "next";
import Link from "next/link";
import { peekMagicLink } from "@/auth/magic-link";
import { confirmMagicLink } from "../../actions";
import { Button } from "@/components/ui";

export const metadata: Metadata = { title: "Confirmar inicio de sesión", robots: { index: false, follow: false } };

/**
 * El token no se consume con GET: así los escáneres de enlaces de los clientes
 * de correo no lo invalidan. Se consume al confirmar (POST vía server action).
 */
export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token = "" } = await searchParams;
  const link = await peekMagicLink(token);
  if (!link) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <h1 className="text-2xl font-bold">Este enlace ya no es válido</h1>
        <p className="mt-2 text-ink-2">Venció o ya fue usado. Los enlaces duran 15 minutos y sirven una sola vez.</p>
        <Link href="/login" className="mt-6 inline-block font-semibold text-accent hover:underline">Pedir un enlace nuevo</Link>
      </div>
    );
  }
  return (
    <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <h1 className="text-2xl font-bold">Confirma que eres tú</h1>
      <p className="mt-2 text-ink-2">
        Vas a entrar como <strong className="text-ink">{link.email}</strong>.
      </p>
      <form action={confirmMagicLink} className="mt-6">
        <input type="hidden" name="token" value={token} />
        <Button type="submit" size="lg" className="w-full">Entrar a Forja</Button>
      </form>
    </div>
  );
}
