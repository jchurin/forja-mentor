import Link from "next/link";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main id="contenido" className="mx-auto flex min-h-dvh max-w-xl flex-col items-start justify-center px-6">
      <Link href="/" aria-label="Forja, inicio"><Logo /></Link>
      <h1 className="mt-8 text-4xl font-bold">Esta página no existe</h1>
      <p className="mt-2 text-ink-2">Puede que el enlace esté mal escrito o que el contenido se haya movido.</p>
      <div className="mt-6 flex gap-4">
        <Link href="/aprender" className="font-semibold text-accent hover:underline">Ver lecciones</Link>
        <Link href="/" className="font-semibold text-accent hover:underline">Ir al inicio</Link>
      </div>
    </main>
  );
}
