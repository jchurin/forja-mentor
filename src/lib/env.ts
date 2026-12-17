import "server-only";
import { z } from "zod";
import { resolveAppUrl } from "./app-url.mjs";

const schema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  APP_URL: z.string().url(),
  GOOGLE_CLIENT_ID: z.string().optional().default(""),
  GOOGLE_CLIENT_SECRET: z.string().optional().default(""),
});

const parsed = schema.safeParse({ ...process.env, APP_URL: resolveAppUrl() });
if (!parsed.success) {
  throw new Error("Variables de entorno inválidas: " + JSON.stringify(parsed.error.flatten().fieldErrors));
}

export const env = parsed.data;
export const isProd = env.NODE_ENV === "production";
export const googleEnabled = Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
/** Cookies Secure / __Host-, HSTS y upgrade-insecure-requests se activan cuando la app se sirve por HTTPS. */
export const secureContext = env.APP_URL.startsWith("https://");
const isLocalUrl = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(env.APP_URL);

if (isProd && !secureContext && !isLocalUrl) {
  console.warn("[forja] APP_URL debería usar https en producción.");
}
