"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db, schema } from "@/db";
import { requireUser } from "@/auth/session";
import { roleById } from "@/content";
import { newId } from "@/lib/crypto";
import { ownedPlan } from "@/server/plans";
import { recordActivity } from "@/server/progress";
import { rateLimit } from "@/lib/rate-limit";

const idSchema = z.string().regex(/^[A-Za-z0-9_-]{8,32}$/);

const createSchema = z.object({
  roleId: z.string().refine((v) => roleById.has(v), "Rol inválido"),
  title: z.string().trim().max(80).optional(),
  targetDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .or(z.literal("").transform(() => undefined)),
});

export type PlanFormState = { error?: string };

export async function createPlan(_prev: PlanFormState, formData: FormData): Promise<PlanFormState> {
  const user = await requireUser("/app/plan");
  if (!await rateLimit(`plan:create:${user.id}`, 20, 3_600_000)) return { error: "Creaste muchos planes en poco tiempo. Intenta más tarde." };
  const parsed = createSchema.safeParse({
    roleId: formData.get("roleId"),
    title: formData.get("title") || undefined,
    targetDate: formData.get("targetDate") ?? undefined,
  });
  if (!parsed.success) return { error: "Revisa los datos del plan: elige un rol y una fecha válida." };
  const role = roleById.get(parsed.data.roleId)!;
  const count = (await db.select().from(schema.careerPlans).where(eq(schema.careerPlans.userId, user.id)).all()).length;
  if (count >= 10) return { error: "Puedes tener hasta 10 planes. Elimina alguno para crear otro." };

  const planId = newId();
  await db.transaction(async (tx) => {
    await tx.update(schema.careerPlans).set({ active: false }).where(eq(schema.careerPlans.userId, user.id)).run();
    await tx.insert(schema.careerPlans)
      .values({
        id: planId,
        userId: user.id,
        title: parsed.data.title || `Camino a ${role.title}`,
        roleId: role.id,
        targetDate: parsed.data.targetDate ?? null,
        active: true,
        createdAt: new Date(),
      })
      .run();
    for (const [i, s] of role.skills.entries()) {
      await tx.insert(schema.planItems)
        .values({ id: newId(), planId, skillId: s.skillId, targetLevel: s.level, position: i, done: false })
        .run();
    }
    await tx.update(schema.users).set({ goalRoleId: role.id }).where(eq(schema.users.id, user.id)).run();
  });
  await recordActivity(user.id, "plan", planId, 20);
  revalidatePath("/app", "layout");
  redirect("/app/plan");
}

export async function togglePlanItem(formData: FormData) {
  const user = await requireUser("/app/plan");
  const planId = idSchema.parse(formData.get("planId"));
  const itemId = idSchema.parse(formData.get("itemId"));
  if (!await ownedPlan(user.id, planId)) throw new Error("No autorizado");
  const item = await db
    .select()
    .from(schema.planItems)
    .where(and(eq(schema.planItems.id, itemId), eq(schema.planItems.planId, planId)))
    .get();
  if (!item) throw new Error("No encontrado");
  await db.update(schema.planItems).set({ done: !item.done }).where(eq(schema.planItems.id, itemId)).run();
  if (!item.done) await recordActivity(user.id, "milestone", itemId, 25);
  revalidatePath("/app", "layout");
}

export async function activatePlan(formData: FormData) {
  const user = await requireUser("/app/plan");
  const planId = idSchema.parse(formData.get("planId"));
  const plan = await ownedPlan(user.id, planId);
  if (!plan) throw new Error("No autorizado");
  await db.transaction(async (tx) => {
    await tx.update(schema.careerPlans).set({ active: false }).where(eq(schema.careerPlans.userId, user.id)).run();
    await tx.update(schema.careerPlans).set({ active: true }).where(eq(schema.careerPlans.id, planId)).run();
    await tx.update(schema.users).set({ goalRoleId: plan.roleId }).where(eq(schema.users.id, user.id)).run();
  });
  revalidatePath("/app", "layout");
}

export async function deletePlan(formData: FormData) {
  const user = await requireUser("/app/plan");
  const planId = idSchema.parse(formData.get("planId"));
  if (!await ownedPlan(user.id, planId)) throw new Error("No autorizado");
  await db.delete(schema.careerPlans).where(and(eq(schema.careerPlans.id, planId), eq(schema.careerPlans.userId, user.id))).run();
  revalidatePath("/app", "layout");
}
