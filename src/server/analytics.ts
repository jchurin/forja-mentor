import "server-only";
import { sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { lessonBySlug, trackBySlug } from "@/content";

/**
 * Analítica propia y anónima. Solo se guardan contadores por día, nombre de evento y página
 * (una lección o una ruta). Nada identifica a la persona: ni cookies, ni IP, ni usuario.
 */
export const EVENT_NAMES = ["lesson_view", "lesson_end", "track_view"] as const;
export type EventName = (typeof EVENT_NAMES)[number];

export function validEvent(name: unknown, ref: unknown): { name: EventName; ref: string } | null {
  if (typeof name !== "string" || typeof ref !== "string" || ref.length > 120) return null;
  if (!(EVENT_NAMES as readonly string[]).includes(name)) return null;
  if (name === "track_view") return trackBySlug.has(ref) ? { name: name as EventName, ref } : null;
  return lessonBySlug.has(ref) ? { name: name as EventName, ref } : null;
}

export async function countEvent(name: EventName, ref: string, now = new Date()) {
  const day = now.toISOString().slice(0, 10);
  await db.insert(schema.eventCounts)
    .values({ day, name, ref, count: 1 })
    .onConflictDoUpdate({ target: [schema.eventCounts.day, schema.eventCounts.name, schema.eventCounts.ref], set: { count: sql`${schema.eventCounts.count} + 1` } })
    .run();
}
