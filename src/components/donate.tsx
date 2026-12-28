import { donationLinks } from "@/lib/donations";
import { isAndroidApp } from "@/lib/app-context";

/** Bloque de donación. Si no hay enlaces configurados no renderiza nada. */
export async function Donate({ variant = "panel", className = "" }: { variant?: "panel" | "compact"; className?: string }) {
  const links = donationLinks();
  // En la app de Android no se ofrecen pagos fuera de Google Play (política de pagos de Play).
  if (!links.length || (await isAndroidApp())) return null;
  const buttons = (
    <ul className="flex flex-wrap gap-2">
      {links.map((l) => (
        <li key={l.id}>
          <a href={l.href} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 flex-col justify-center rounded-lg border border-line bg-bg px-4 py-1.5 hover:border-ember">
            <span className="font-semibold">{l.label}</span>
            <span className="text-xs text-ink-2">{l.hint}</span>
          </a>
        </li>
      ))}
    </ul>
  );
  if (variant === "compact") {
    return (
      <div className={className} data-testid="donate">
        <p className="mb-2 text-sm text-ink-2">Forja es gratis y sin publicidad. Si te sirve, puedes ayudar a mantenerla:</p>
        {buttons}
      </div>
    );
  }
  return (
    <section className={`rounded-2xl border border-ember/40 bg-ember-soft/50 p-5 sm:p-6 ${className}`} aria-labelledby="donar" data-testid="donate">
      <h2 id="donar" className="text-lg font-semibold">Forja es gratis para todos</h2>
      <p className="mt-1 mb-4 text-ink-2">
        No hay planes pagos ni publicidad. Si Forja te ayuda, una donación paga los servidores y el tiempo para escribir más lecciones.
      </p>
      {buttons}
    </section>
  );
}
