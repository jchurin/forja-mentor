import "server-only";
import { z } from "zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  APP_URL: z.string().url().default("http://localhost:3000"),
  DATABASE_PATH: z.string().min(1).default("./data/forja.db"),
  GOOGLE_CLIENT_ID: z.string().optional().default(""),
  GOOGLE_CLIENT_SECRET: z.string().optional().default(""),
  SMTP_URL: z.string().optional().default(""),
  EMAIL_FROM: z.string().default("Forja <no-reply@forja.dev>"),
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  throw new Error("Variables de entorno inválidas: " + JSON.stringify(parsed.error.flatten().fieldErrors));
}

export const env = parsed.data;
export const isProd = env.NODE_ENV === "production";
export const googleEnabled = Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
/** Cookies Secure / __Host-, HSTS y upgrade-insecure-requests se activan cuando la app se sirve por HTTPS. */
export const secureContext = env.APP_URL.startsWith("https://");
const isLocalUrl = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(env.APP_URL);
/**
 * Bandeja local de magic links: solo sin SMTP y nunca en un despliegue HTTPS.
 * En un build de producción local (tests e2e) se habilita explícitamente con ALLOW_DEV_MAILBOX=1.
 */
export const devMailboxEnabled =
  !env.SMTP_URL && !secureContext && (!isProd || (process.env.ALLOW_DEV_MAILBOX === "1" && isLocalUrl));

if (isProd && !secureContext && !isLocalUrl) {
  console.warn("[forja] APP_URL debería usar https en producción.");
}
