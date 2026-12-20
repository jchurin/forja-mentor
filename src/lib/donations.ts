import "server-only";

export interface DonationLink { id: "cafecito" | "github"; label: string; hint: string; href: string }

/** Solo se aceptan enlaces https a los dominios esperados: un error de configuración no debe mandar gente a otro sitio. */
function clean(raw: string | undefined, hosts: string[]): string | null {
  if (!raw) return null;
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "https:" || !hosts.includes(u.hostname)) return null;
    return u.toString();
  } catch {
    return null;
  }
}

/** Enlaces de donación configurados (DONATE_CAFECITO_URL, DONATE_GITHUB_URL). Sin enlaces, no se muestra nada. */
export function donationLinks(): DonationLink[] {
  const out: DonationLink[] = [];
  const cafecito = clean(process.env.DONATE_CAFECITO_URL, ["cafecito.app", "www.cafecito.app"]);
  if (cafecito) out.push({ id: "cafecito", label: "Invitar un cafecito", hint: "Desde Argentina, en pesos", href: cafecito });
  const github = clean(process.env.DONATE_GITHUB_URL, ["github.com"]);
  if (github) out.push({ id: "github", label: "GitHub Sponsors", hint: "Desde cualquier país, con tarjeta", href: github });
  return out;
}
