import "server-only";
import { and, asc, desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";

export function userPlans(userId: string) {
  const plans = db
    .select()
    .from(schema.careerPlans)
    .where(eq(schema.careerPlans.userId, userId))
    .orderBy(desc(schema.careerPlans.active), desc(schema.careerPlans.createdAt))
    .all();
  return plans.map((p) => ({
    ...p,
    items: db.select().from(schema.planItems).where(eq(schema.planItems.planId, p.id)).orderBy(asc(schema.planItems.position)).all(),
  }));
}

export function activePlan(userId: string) {
  const p = db
    .select()
    .from(schema.careerPlans)
    .where(and(eq(schema.careerPlans.userId, userId), eq(schema.careerPlans.active, true)))
    .get();
  if (!p) return null;
  return {
    ...p,
    items: db.select().from(schema.planItems).where(eq(schema.planItems.planId, p.id)).orderBy(asc(schema.planItems.position)).all(),
  };
}

/** Verifica propiedad (previene IDOR). */
export function ownedPlan(userId: string, planId: string) {
  return db
    .select()
    .from(schema.careerPlans)
    .where(and(eq(schema.careerPlans.id, planId), eq(schema.careerPlans.userId, userId)))
    .get();
}
