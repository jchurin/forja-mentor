import { paymentsEnabled, reconcilePayment, validSignature } from "@/server/mercadopago";
import { readJsonLimited } from "@/lib/csrf";

export const dynamic = "force-dynamic";

/**
 * Notificaciones de Mercado Pago (webhook). No usa la defensa CSRF de mismo origen porque la llama
 * Mercado Pago: en su lugar se verifica la firma HMAC y después se consulta el pago a la API.
 */
export async function POST(req: Request) {
  if (!paymentsEnabled()) return new Response(null, { status: 404 });
  const url = new URL(req.url);
  const body = await readJsonLimited<{ type?: string; action?: string; data?: { id?: string | number } }>(req, 8 * 1024);
  const type = url.searchParams.get("type") ?? body?.type ?? "";
  const dataId = url.searchParams.get("data.id") ?? String(body?.data?.id ?? "");
  if (!validSignature(req.headers.get("x-signature"), req.headers.get("x-request-id"), dataId)) return new Response(null, { status: 401 });
  if (type !== "payment") return new Response(null, { status: 200 });
  try {
    await reconcilePayment(dataId);
    return new Response(null, { status: 200 });
  } catch (e) {
    console.error("[forja] webhook de Mercado Pago", e);
    return new Response(null, { status: 500 }); // Mercado Pago reintenta
  }
}
