// URL pública de la app. Si APP_URL no está definida, se deriva de las variables de sistema
// del host: Railway (dominio público del servicio) o Vercel (producción o preview).
export function resolveAppUrl(e = process.env) {
  if (e.APP_URL) return e.APP_URL.replace(/\/+$/, "");
  if (e.RAILWAY_PUBLIC_DOMAIN) return `https://${e.RAILWAY_PUBLIC_DOMAIN}`;
  if (e.VERCEL) {
    const host = e.VERCEL_ENV === "production" ? e.VERCEL_PROJECT_PRODUCTION_URL || e.VERCEL_URL : e.VERCEL_URL;
    if (host) return `https://${host}`;
  }
  return "http://localhost:3000";
}

/** Orígenes propios adicionales del despliegue en Vercel (URL del deploy y de la rama). */
export function vercelOrigins(e = process.env) {
  if (e.RAILWAY_PUBLIC_DOMAIN) return [`https://${e.RAILWAY_PUBLIC_DOMAIN}`];
  if (!e.VERCEL) return [];
  return [e.VERCEL_URL, e.VERCEL_BRANCH_URL, e.VERCEL_PROJECT_PRODUCTION_URL].filter(Boolean).map((h) => `https://${h}`);
}
