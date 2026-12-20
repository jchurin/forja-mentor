import "server-only";
import { randomBytes } from "node:crypto";
import { and, eq, isNull, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { sha256 } from "@/lib/crypto";

export const RECOVERY_CODE_COUNT = 10;
// Base32 sin caracteres ambiguos (sin 0/O, 1/I/L). 16 caracteres = 80 bits: inviable por fuerza bruta
// aunque se filtre la base (por eso alcanza un SHA-256 sin sal).
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

function newCode() {
  const bytes = randomBytes(16);
  let out = "";
  for (let i = 0; i < 16; i++) out += ALPHABET[bytes[i]! % ALPHABET.length];
  return out.match(/.{4}/g)!.join("-");
}

/** Normaliza lo que escribe la persona: mayúsculas, sin espacios ni guiones. */
export function normalizeRecoveryCode(input: string) {
  return input.toUpperCase().replace(/[\s-]/g, "").slice(0, 32);
}

const hashCode = (normalized: string) => sha256(`forja-recovery:${normalized}`);

/** Reemplaza todos los códigos de la cuenta y devuelve los nuevos en claro (se muestran una sola vez). */
export async function regenerateRecoveryCodes(userId: string): Promise<string[]> {
  const codes = Array.from({ length: RECOVERY_CODE_COUNT }, newCode);
  const now = new Date();
  await db.transaction(async (tx) => {
    await tx.delete(schema.recoveryCodes).where(eq(schema.recoveryCodes.userId, userId)).run();
    await tx.insert(schema.recoveryCodes)
      .values(codes.map((c) => ({ userId, codeHash: hashCode(normalizeRecoveryCode(c)), createdAt: now })))
      .run();
  });
  return codes;
}

export async function remainingRecoveryCodes(userId: string): Promise<number> {
  const row = await db
    .select({ n: sql<number>`count(*)` })
    .from(schema.recoveryCodes)
    .where(and(eq(schema.recoveryCodes.userId, userId), isNull(schema.recoveryCodes.usedAt)))
    .get();
  return Number(row?.n ?? 0);
}

/** Marca el código como usado si es válido. Atómico: dos pedidos simultáneos no pueden usar el mismo código. */
export async function consumeRecoveryCode(userId: string, input: string): Promise<boolean> {
  const normalized = normalizeRecoveryCode(input);
  if (normalized.length !== 16) return false;
  const res = await db.update(schema.recoveryCodes)
    .set({ usedAt: new Date() })
    .where(and(eq(schema.recoveryCodes.userId, userId), eq(schema.recoveryCodes.codeHash, hashCode(normalized)), isNull(schema.recoveryCodes.usedAt)))
    .run();
  return res.rowsAffected === 1;
}
