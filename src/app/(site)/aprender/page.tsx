import type { Metadata } from "next";
import { tracks, skillById, categoryLabels, allLessons } from "@/content";
import { exercisesForSkill, exerciseCount } from "@/content/exercises-bank";
import { getCurrentUser } from "@/auth/session";
import { trackProgress } from "@/server/progress";
import { PageHeader } from "@/components/ui";
import { Catalog, type CatalogItem } from "./catalog";

export const metadata: Metadata = {
  title: "Aprende las 50 tecnologías más usadas en ingeniería de software",
  description:
    "Rutas gratuitas en español con lecciones cortas, ejercicios de código con tests y evaluaciones: JavaScript, Python, Java, C#, Go, Rust, React, Spring, Docker, Kubernetes, AWS, SQL e ingeniería de IA (LLMs, RAG y agentes).",
  alternates: { canonical: "/aprender" },
};

const groupOrder = ["Fundamentos y prácticas", "Inteligencia artificial", "Lenguajes", "Frontend", "Backend", "Mobile", "Bases de datos", "DevOps", "Cloud"];

export default async function AprenderPage() {
  const user = await getCurrentUser();
  const progress = user ? new Map((await trackProgress(user.id)).map((p) => [p.slug, p])) : null;
  const items: CatalogItem[] = tracks.map((t) => {
    const skill = skillById.get(t.skillIds[0] ?? "");
    const group = skill && (t.kind === "tecnologia" || skill.category === "ia") ? categoryLabels[skill.category] : "Fundamentos y prácticas";
    return {
      slug: t.slug,
      title: t.title,
      description: t.description,
      icon: t.icon,
      group,
      lessons: t.lessons.length,
      minutes: t.lessons.reduce((s, l) => s + l.minutes, 0),
      exercises: t.skillIds.reduce((s, id) => s + exercisesForSkill(id).length, 0),
      done: progress?.get(t.slug)?.done,
      keywords: t.skillIds.map((id) => skillById.get(id)?.name ?? id).join(" "),
    };
  });
  const groups = groupOrder.filter((g) => items.some((i) => i.group === g));
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <PageHeader
        title="Aprender"
        description={`${tracks.length} rutas, ${allLessons.length} lecciones y ${exerciseCount} ejercicios de código con tests automáticos. Elige una tecnología o un tema.`}
      />
      <Catalog items={items} groups={groups} />
    </div>
  );
}
