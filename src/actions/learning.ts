"use server";

import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db, schema } from "@/db";
import { requireUser } from "@/auth/session";
import { lessonBySlug } from "@/content";
import { recordActivity } from "@/server/progress";

const slugSchema = z.string().regex(/^[a-z0-9-]{1,120}$/);

export async function setLessonComplete(formData: FormData) {
  const slug = slugSchema.parse(formData.get("slug"));
  const lesson = lessonBySlug.get(slug);
  if (!lesson) throw new Error("Lección inexistente");
  const user = await requireUser(`/aprender/${lesson.trackSlug}/${slug}`);
  const complete = formData.get("complete") === "1";
  if (complete) {
    const res = await db
      .insert(schema.lessonProgress)
      .values({ userId: user.id, lessonSlug: slug, completedAt: new Date() })
      .onConflictDoNothing()
      .run();
    if (res.rowsAffected > 0) await recordActivity(user.id, "lesson", slug, 10 + lesson.minutes);
  } else {
    await db.delete(schema.lessonProgress)
      .where(and(eq(schema.lessonProgress.userId, user.id), eq(schema.lessonProgress.lessonSlug, slug)))
      .run();
  }
  revalidatePath(`/aprender/${lesson.trackSlug}`);
  revalidatePath("/app", "layout");
}
