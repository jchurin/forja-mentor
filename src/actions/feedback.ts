"use server";

import { z } from "zod";
import { sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { getCurrentUser } from "@/auth/session";
import { lessonBySlug } from "@/content";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/request";
import { newId, sha256 } from "@/lib/crypto";

export type FeedbackState = { ok?: boolean; error?: string };

const schemaIn = z.object({
  slug: z.string().max(120),
  helpful: z.enum(["1", "0"]),
  comment: z.string().max(2000).optional(),
});

/** "¿Te sirvió esta lección?". Con sesión, un voto por persona y lección (se puede cambiar). */
export async function sendLessonFeedback(_prev: FeedbackState, formData: FormData): Promise<FeedbackState> {
  const parsed = schemaIn.safeParse({
    slug: formData.get("slug"),
    helpful: formData.get("helpful"),
    comment: formData.get("comment") ?? undefined,
  });
  if (!parsed.success || !lessonBySlug.has(parsed.data.slug)) return { error: "No pudimos guardar tu opinión." };
  const user = await getCurrentUser();
  const ip = await clientIp();
  const key = user ? `fb:u:${user.id}` : `fb:ip:${sha256(`${process.env.AUDIT_SALT ?? "forja"}:${ip}`).slice(0, 24)}`;
  if (!(await rateLimit(key, 30, 60 * 60 * 1000))) return { error: "Recibimos muchas opiniones seguidas. Intenta más tarde." };
  // Sin caracteres de control; máximo 500 caracteres.
  const comment = (parsed.data.comment ?? "").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim().slice(0, 500) || null;
  const row = { id: newId(), lessonSlug: parsed.data.slug, userId: user?.id ?? null, helpful: parsed.data.helpful === "1", comment, createdAt: new Date() };
  if (user) {
    await db.insert(schema.lessonFeedback)
      .values(row)
      .onConflictDoUpdate({
        target: [schema.lessonFeedback.userId, schema.lessonFeedback.lessonSlug],
        targetWhere: sql`user_id IS NOT NULL`,
        set: { helpful: row.helpful, comment: sql`coalesce(${comment}, ${schema.lessonFeedback.comment})`, createdAt: row.createdAt },
      })
      .run();
  } else {
    await db.insert(schema.lessonFeedback).values(row).run();
  }
  return { ok: true };
}
