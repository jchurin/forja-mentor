import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sin conexión", robots: { index: false } };
export const dynamic = "force-static";

export default function SinConexion() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <p aria-hidden="true" className="text-6xl">📡</p>
      <h1 className="text-2xl font-bold">Sin conexión</h1>
      <p className="max-w-sm text-ink-2">Forja necesita internet para guardar tu progreso. Cuando vuelvas a tener señal, toca el botón y sigues donde estabas.</p>
      <a href="/app" className="inline-flex h-12 items-center rounded-xl bg-accent px-6 font-semibold text-accent-ink">Reintentar</a>
    </main>
  );
}
