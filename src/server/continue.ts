import "server-only";
import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { lessonBySlug, trackBySlug } from "@/content";
import type { SessionUser } from "@/auth/session";

export interface ContinueTarget {
  href: string;
  title: string;
  trackTitle: string;
  trackIcon: string;
  position: number;
  total: number;
  done: number;
  /** "retomar" = la última lección que abriste y no terminaste; "siguiente" = la que sigue a la última terminada; "repasar" = la ruta está completa. */
  kind: "retomar" | "siguiente" | "repasar";
}

/** Dónde quedó el estudio: la lección más reciente entre la última abierta y la última completada. */
export async function continueTarget(user: Pick<SessionUser, "id" | "lastLessonSlug" | "lastLessonAt">, completed: Set<string>): Promise<ContinueTarget | null> {
  const lastDone = await db.select().from(schema.lessonProgress).where(eq(schema.lessonProgress.userId, user.id)).orderBy(desc(schema.lessonProgress.completedAt)).limit(1).get();
  const viewed = user.lastLessonSlug ? lessonBySlug.get(user.lastLessonSlug) : undefined;
  const useViewed = viewed && (!lastDone || (user.lastLessonAt?.getTime() ?? 0) >= lastDone.completedAt.getTime());
  const anchor = useViewed ? viewed : lastDone ? lessonBySlug.get(lastDone.lessonSlug) : undefined;
  if (!anchor) return null;
  const track = trackBySlug.get(anchor.trackSlug);
  if (!track) return null;
  const done = track.lessons.filter((l) => completed.has(l.slug)).length;
  const base = { trackTitle: track.title, trackIcon: track.icon, total: track.lessons.length, done };
  if (!completed.has(anchor.slug)) {
    return { ...base, kind: "retomar", href: `/aprender/${track.slug}/${anchor.slug}`, title: anchor.title, position: anchor.index + 1 };
  }
  const order = [...track.lessons.slice(anchor.index + 1), ...track.lessons.slice(0, anchor.index)];
  const next = order.find((l) => !completed.has(l.slug));
  if (next) {
    const i = track.lessons.indexOf(next);
    return { ...base, kind: "siguiente", href: `/aprender/${track.slug}/${next.slug}`, title: next.title, position: i + 1 };
  }
  return { ...base, kind: "repasar", href: `/aprender/${track.slug}`, title: track.title, position: track.lessons.length };
}
