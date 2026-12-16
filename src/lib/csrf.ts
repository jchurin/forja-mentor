import "server-only";
import { env } from "@/lib/env";
import { vercelOrigins } from "@/lib/app-url.mjs";

/**
 * Defensa CSRF para endpoints JSON (las Server Actions ya validan Origin por su cuenta):
 *  1) El header Origin debe coincidir con APP_URL (o con el Host en desarrollo).
 *  2) Si el navegador envía Sec-Fetch-Site, debe ser "same-origin".
 *  3) Content-Type application/json: un formulario HTML de otro sitio no puede enviarlo
 *     sin un preflight CORS, que nunca autorizamos.
 * Además la cookie de sesión es SameSite=Lax.
 */
export function checkSameOrigin(req: Request): string | null {
  const origin = req.headers.get("origin");
  const site = req.headers.get("sec-fetch-site");
  const ctype = req.headers.get("content-type") ?? "";
  if (!ctype.toLowerCase().startsWith("application/json")) return "content-type";
  if (site && site !== "same-origin") return "sec-fetch-site";
  if (!origin) return "origin-missing";
  const allowed = new Set([new URL(env.APP_URL).origin, ...vercelOrigins()]);
  if (env.NODE_ENV !== "production") {
    const host = req.headers.get("host");
    if (host) allowed.add(`http://${host}`);
  }
  return allowed.has(origin) ? null : "origin";
}

/** Lee el cuerpo con tope de tamaño antes de parsear (evita DoS por cuerpos enormes). */
export async function readJsonLimited<T>(req: Request, maxBytes: number): Promise<T | null> {
  const len = Number(req.headers.get("content-length") ?? "0");
  if (len > maxBytes) return null;
  const reader = req.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8")) as T;
  } catch {
    return null;
  }
}
