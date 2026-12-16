"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  // No mostramos detalles del error al usuario (evita filtrar información interna).
  return (
    <main id="contenido" className="mx-auto flex min-h-[60dvh] max-w-xl flex-col items-start justify-center px-6">
      <h1 className="text-3xl font-bold">Algo falló al cargar esta página</h1>
      <p className="mt-2 text-ink-2">Reintenta. Si sigue pasando, vuelve al inicio.</p>
      <div className="mt-6 flex gap-4">
        <button onClick={reset} className="font-semibold text-accent hover:underline">Reintentar</button>
        <a href="/" className="font-semibold text-accent hover:underline">Ir al inicio</a>
      </div>
    </main>
  );
}
