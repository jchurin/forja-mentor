import { checkSameOrigin, readJsonLimited } from "@/lib/csrf";
import { countEvent, validEvent } from "@/server/analytics";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/request";
import { sha256 } from "@/lib/crypto";

export const dynamic = "force-dynamic";

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|python-requests/i;
const none = () => new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });

/** Cuenta una visita anónima. Siempre responde 204 para no dar pistas a quien intente inflarla. */
export async function POST(req: Request) {
  if (checkSameOrigin(req)) return new Response(null, { status: 403 });
  // Respeta "no rastrear" y Global Privacy Control aunque no guardemos datos personales.
  if (req.headers.get("dnt") === "1" || req.headers.get("sec-gpc") === "1") return none();
  if (BOT.test(req.headers.get("user-agent") ?? "")) return none();
  const body = await readJsonLimited<{ name?: unknown; ref?: unknown }>(req, 512);
  const ev = body ? validEvent(body.name, body.ref) : null;
  if (!ev) return none();
  const ip = await clientIp();
  // La clave del límite es un hash efímero: no se guarda la IP.
  if (!(await rateLimit(`ev:${sha256(`${process.env.AUDIT_SALT ?? "forja"}:${ip}`).slice(0, 24)}`, 240, 60 * 60 * 1000))) return none();
  try {
    await countEvent(ev.name, ev.ref);
  } catch (e) {
    console.error("[forja] evento", e);
  }
  return none();
}
