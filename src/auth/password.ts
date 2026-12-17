import "server-only";
import { randomBytes, scrypt as scryptCb, timingSafeEqual, type ScryptOptions } from "node:crypto";

/**
 * Contraseñas con scrypt (memory-hard, incluido en Node: sin dependencias nativas).
 * Parámetros de OWASP para scrypt: N=2^15, r=8, p=3 (~32 MiB por hash).
 * Formato guardado: scrypt$N$r$p$salt$hash (salt y hash en base64), así se pueden
 * subir los parámetros más adelante sin invalidar las contraseñas existentes.
 */
const N = 2 ** 15;
const R = 8;
const P = 3;
const KEYLEN = 32;
const MAXMEM = 128 * 1024 * 1024;

export const PASSWORD_MIN = 10;
export const PASSWORD_MAX = 128;

function scrypt(password: string, salt: Buffer, keylen: number, opts: ScryptOptions) {
  return new Promise<Buffer>((resolve, reject) =>
    scryptCb(password.normalize("NFKC"), salt, keylen, opts, (err, key) => (err ? reject(err) : resolve(key))),
  );
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await scrypt(password, salt, KEYLEN, { N, r: R, p: P, maxmem: MAXMEM });
  return `scrypt$${N}$${R}$${P}$${salt.toString("base64")}$${key.toString("base64")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [, nS, rS, pS, saltB64, hashB64] = parts as [string, string, string, string, string, string];
  const n = Number(nS), r = Number(rS), p = Number(pS);
  if (![n, r, p].every((v) => Number.isInteger(v) && v > 0) || n > 2 ** 20 || r > 32 || p > 16) return false;
  const salt = Buffer.from(saltB64, "base64");
  const expected = Buffer.from(hashB64, "base64");
  if (expected.length < 16) return false;
  const key = await scrypt(password, salt, expected.length, { N: n, r, p, maxmem: MAXMEM });
  return timingSafeEqual(key, expected);
}

/** Hash de referencia para que un email inexistente tarde lo mismo que uno real (sin enumeración por tiempos). */
let dummy: Promise<string> | undefined;
export async function burnPasswordCheck(password: string) {
  dummy ??= hashPassword(randomBytes(16).toString("hex"));
  await verifyPassword(password, await dummy);
}

/** Reglas mínimas (NIST 800-63B): largo, no igual al email, no trivialmente repetida. */
export function passwordProblem(password: string, email: string): string | null {
  if (password.length < PASSWORD_MIN) return `La contraseña tiene que tener al menos ${PASSWORD_MIN} caracteres.`;
  if (password.length > PASSWORD_MAX) return `La contraseña puede tener hasta ${PASSWORD_MAX} caracteres.`;
  const lower = password.toLowerCase();
  if (lower === email.toLowerCase() || lower === email.split("@")[0]?.toLowerCase())
    return "La contraseña no puede ser tu email.";
  if (new Set(password).size < 4) return "Elige una contraseña menos repetitiva.";
  if (COMMON.has(lower)) return "Esa contraseña es demasiado común. Elige otra.";
  return null;
}

const COMMON = new Set([
  "1234567890", "12345678910", "0123456789", "1111111111", "qwertyuiop", "contraseña", "contrasena1",
  "password123", "password1234", "passw0rd123", "iloveyou123", "abcdefghij", "asdfghjkl1", "1q2w3e4r5t",
  "qwerty1234", "zxcvbnm123", "administrador", "argentina1", "bocajuniors", "riverplate", "forja12345",
]);
