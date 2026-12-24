import { androidPackage } from "@/server/google-play";

export const dynamic = "force-dynamic";

/**
 * Digital Asset Links: le dice a Android que la app firmada con estas huellas puede abrir el sitio
 * a pantalla completa (Trusted Web Activity). Se sirve en /.well-known/assetlinks.json.
 * ANDROID_CERT_SHA256: huellas SHA-256 separadas por coma (la de "Firma de apps de Google Play" y, opcional, la de subida).
 */
export function GET() {
  const fingerprints = (process.env.ANDROID_CERT_SHA256 ?? "")
    .split(",")
    .map((s) => s.trim().toUpperCase())
    .filter((s) => /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(s));
  const body = fingerprints.length
    ? [{ relation: ["delegate_permission/common.handle_all_urls"], target: { namespace: "android_app", package_name: androidPackage(), sha256_cert_fingerprints: fingerprints } }]
    : [];
  return Response.json(body, { headers: { "Cache-Control": "public, max-age=3600" } });
}
