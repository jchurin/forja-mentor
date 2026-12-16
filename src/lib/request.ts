import "server-only";
import { headers } from "next/headers";

/** IP del cliente. Detrás de un proxy confiable, configura TRUST_PROXY=1. */
export async function clientIp(): Promise<string> {
  const h = await headers();
  if (process.env.TRUST_PROXY === "1") {
    const fwd = h.get("x-forwarded-for")?.split(",")[0]?.trim();
    if (fwd) return fwd;
  }
  return h.get("x-real-ip") ?? "local";
}
