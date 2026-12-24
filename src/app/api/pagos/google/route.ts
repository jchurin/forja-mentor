import { getCurrentUser } from "@/auth/session";
import { checkSameOrigin, readJsonLimited } from "@/lib/csrf";
import { rateLimit } from "@/lib/rate-limit";
import { gemBalance } from "@/server/gems";
import { playBillingEnabled, verifyPlayPurchase } from "@/server/google-play";

export const dynamic = "force-dynamic";

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** La app de Android avisa una compra de Google Play; el servidor la verifica con Google antes de acreditar. */
export async function POST(req: Request) {
  if (checkSameOrigin(req)) return json({ ok: false, reason: "origin" }, 403);
  if (!playBillingEnabled()) return json({ ok: false, reason: "disabled" }, 404);
  const user = await getCurrentUser();
  if (!user) return json({ ok: false, reason: "login" }, 401);
  if (!(await rateLimit(`play:${user.id}`, 30, 60 * 60 * 1000))) return json({ ok: false, reason: "rate" }, 429);
  const body = await readJsonLimited<{ sku?: unknown; purchaseToken?: unknown }>(req, 4096);
  if (!body || typeof body.sku !== "string" || typeof body.purchaseToken !== "string") return json({ ok: false, reason: "invalid" }, 400);
  const r = await verifyPlayPurchase(user.id, body.sku, body.purchaseToken);
  if (!r.ok) return json(r, r.reason === "error" ? 502 : r.reason === "pending" ? 202 : 400);
  return json({ ...r, balance: await gemBalance(user.id) });
}
