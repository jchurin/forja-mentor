import "server-only";
import { lessonsForSkill, roleById, skillById, trackForSkill } from "@/content";
import { exercisesForSkill } from "@/content/exercises-bank";
import type { SkillStatus } from "./progress";
import type { ContinueTarget } from "./continue";

export interface Recommendation {
  kind: "continue" | "lesson" | "assessment" | "plan" | "reassess";
  title: string;
  reason: string;
  href: string;
  cta: string;
}

type Plan = { roleId: string; items: { skillId: string; targetLevel: number; done: boolean }[] } | null;

/**
 * Mentor basado en reglas: prioriza la brecha más grande entre tu nivel y la meta
 * de tu plan activo, sugiere validar lo aprendido y corregir autoevaluaciones infladas.
 */
export function mentorRecommendations(statuses: SkillStatus[], plan: Plan, completed: Set<string>, solved: Set<string> = new Set(), cont?: ContinueTarget | null): Recommendation[] {
  const recs: Recommendation[] = [];
  // Primero: seguir donde quedaste. Retomar el hilo cuesta menos que empezar algo nuevo.
  if (cont && cont.kind !== "repasar") {
    recs.push({
      kind: "continue",
      title: cont.title,
      reason: cont.kind === "retomar"
        ? `Es la última lección que abriste en ${cont.trackTitle} (${cont.position} de ${cont.total}).`
        : `Sigue a la última que completaste en ${cont.trackTitle} (${cont.position} de ${cont.total}).`,
      href: cont.href,
      cta: cont.kind === "retomar" ? "Retomar" : "Continuar",
    });
  }
  const byId = new Map(statuses.map((s) => [s.skillId, s]));

  if (!plan) {
    recs.push({
      kind: "plan",
      title: "Define tu plan de carrera",
      reason: "Con un objetivo claro puedo priorizar qué aprender primero.",
      href: "/app/plan",
      cta: "Crear plan",
    });
  }

  const targets = plan
    ? plan.items.filter((i) => !i.done).map((i) => ({ skillId: i.skillId, target: i.targetLevel }))
    : [
        { skillId: "programacion", target: 2 },
        { skillId: "git", target: 2 },
        { skillId: "javascript", target: 2 },
      ];

  const gaps = targets
    .map((t) => ({ ...t, status: byId.get(t.skillId) }))
    .filter((t) => t.status && t.status.level < t.target)
    .sort((a, b) => b.target - b.status!.level - (a.target - a.status!.level));

  for (const g of gaps) {
    if (recs.length >= 4) break;
    const s = g.status!;
    const skill = skillById.get(g.skillId);
    if (!skill) continue;
    const nextLesson = lessonsForSkill(g.skillId).find((l) => !completed.has(l.slug));
    const nextExercise = exercisesForSkill(g.skillId).find((e) => !solved.has(e.id));
    const lessonsDoneRatio = s.lessonsTotal ? s.lessonsDone / s.lessonsTotal : 1;
    const track = trackForSkill(g.skillId);
    if (nextExercise && track && (lessonsDoneRatio >= 0.5 || !nextLesson) && s.level < Math.min(g.target, 3)) {
      recs.push({
        kind: "lesson",
        title: `Practica: ${nextExercise.title}`,
        reason: `${skill.name}: ya leíste ${s.lessonsDone} de ${s.lessonsTotal} lecciones. Resolver ejercicios te lleva hasta el nivel 3.`,
        href: `/aprender/${track.slug}/practica/${nextExercise.id}`,
        cta: "Resolver ejercicio",
      });
    } else if (nextLesson) {
      recs.push({
        kind: "lesson",
        title: nextLesson.title,
        reason: `${skill.name}: estás en nivel ${s.level} y tu meta es ${g.target}.`,
        href: `/aprender/${nextLesson.trackSlug}/${nextLesson.slug}`,
        cta: "Continuar lección",
      });
    } else if (s.validatedLevel < g.target) {
      recs.push({
        kind: "assessment",
        title: `Valida tu nivel en ${skill.name}`,
        reason: "Completaste las lecciones. Una evaluación confirma lo que sabes y desbloquea niveles superiores.",
        href: `/app/evaluaciones?skill=${g.skillId}`,
        cta: "Hacer evaluación",
      });
    }
  }

  const inflated = statuses.find((s) => s.verdict === "sobreestimada");
  if (inflated && recs.length < 5) {
    recs.push({
      kind: "reassess",
      title: `Repasa ${inflated.name}`,
      reason: "Tu autoevaluación fue más alta que el resultado validado. Repasa y vuelve a intentarlo.",
      href: `/app/evaluaciones?skill=${inflated.skillId}`,
      cta: "Volver a evaluar",
    });
  }

  if (plan && gaps.length === 0) {
    const role = roleById.get(plan.roleId);
    recs.push({
      kind: "plan",
      title: "¡Cumpliste las metas de tu plan!",
      reason: `Ya alcanzaste los niveles objetivo de ${role?.title ?? "tu plan"}. Es momento de un plan más ambicioso.`,
      href: "/app/plan",
      cta: "Nuevo plan",
    });
  }
  // Sin duplicados (la lección de "continuar" puede coincidir con la de la brecha).
  const seen = new Set<string>();
  return recs.filter((r) => (seen.has(r.href) ? false : (seen.add(r.href), true))).slice(0, 5);
}
