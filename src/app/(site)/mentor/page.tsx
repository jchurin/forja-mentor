import type { Metadata } from "next";
import { careerRoles, tracks } from "@/content";
import { getCurrentUser } from "@/auth/session";
import { MentorWizard } from "./wizard";

export const metadata: Metadata = {
  title: "Mentor: ¿por dónde empiezo a aprender programación?",
  description:
    "Responde tres preguntas y recibe una ruta de aprendizaje personalizada en ingeniería de software: qué estudiar primero, en qué orden y cuánto tiempo te llevará.",
  alternates: { canonical: "/mentor" },
};

export default async function MentorPage() {
  const user = await getCurrentUser();
  const trackSummaries = tracks.map((t) => ({
    slug: t.slug,
    title: t.title,
    icon: t.icon,
    skillIds: t.skillIds,
    minutes: t.lessons.reduce((s, l) => s + l.minutes, 0),
    lessons: t.lessons.length,
  }));
  const roles = careerRoles.map((r) => ({ id: r.id, title: r.title, area: r.area, description: r.description, skillIds: r.skills.map((s) => s.skillId) }));
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">Tu mentor</h1>
      <p className="mt-2 text-lg text-ink-2">Tres preguntas y te digo por dónde empezar, en qué orden seguir y cuánto te va a llevar.</p>
      <MentorWizard tracks={trackSummaries} roles={roles} signedIn={Boolean(user)} />
    </div>
  );
}
