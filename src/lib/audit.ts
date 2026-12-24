import "server-only";
import { db, schema } from "@/db";
import { sha256 } from "@/lib/crypto";
import { clientIp } from "@/lib/request";

export type AuditEvent =
  | "auth.register"
  | "auth.register.rate_limited"
  | "auth.login"
  | "auth.login.failed"
  | "auth.login.rate_limited"
  | "auth.password.changed"
  | "auth.password.rate_limited"
  | "auth.login.google"
  | "auth.logout"
  | "auth.logout_all"
  | "account.deleted"
  | "account.exported"
  | "exercise.submitted"
  | "runner.rate_limited"
  | "auth.recovery_codes.generated"
  | "auth.recover.rate_limited"
  | "auth.recover.failed"
  | "auth.recover.success"
  | "profile.public_changed"
  | "shop.checkout_started"
  | "shop.withdrawal_requested"
  | "security.csrf_blocked";

/**
 * Registro de auditoría de eventos de seguridad. La IP se guarda como hash (con sal del
 * entorno) para poder detectar abuso sin almacenar datos personales en claro.
 */
export async function audit(event: AuditEvent, userId: string | null, meta?: Record<string, unknown>) {
  try {
    const ip = await clientIp().catch(() => "unknown");
    await db.insert(schema.auditLog)
      .values({ event, userId, ipHash: sha256(`${process.env.AUDIT_SALT ?? "forja"}:${ip}`).slice(0, 32), meta: meta ?? null, createdAt: new Date() })
      .run();
  } catch (e) {
    console.error("[forja] audit log", e);
  }
}
