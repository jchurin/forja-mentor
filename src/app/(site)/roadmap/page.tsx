import type { Metadata } from "next";
import Link from "next/link";
import { roadmap, skillById, levelNames, lessonsForSkill } from "@/content";
import { getCurrentUser } from "@/auth/session";
import { roadmapStatus, skillStatuses } from "@/server/progress";
import { RoadmapLine } from "@/components/roadmap-line";
import { LinkButton, PageHeader, Pill } from "@/components/ui";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Roadmap del ingeniero de software: de aprendiz a Staff Engineer",
  description:
    "Las etapas, habilidades y hábitos para crecer como desarrollador: aprendiz, junior, semi-senior, senior y staff. Mide en qué etapa estás y qué te falta.",
  alternates: { canonical: "/roadmap" },
};

export default async function RoadmapPage() {
  const user = await getCurrentUser();
  const statuses = user ? await skillStatuses(user.id) : null;
  const status = statuses ? roadmapStatus(statuses) : null;
  const levelOf = new Map(statuses?.map((s) => [s.skillId, s.level]) ?? []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Roadmap del ingeniero de software",
          url: `${site.url}/roadmap`,
          itemListElement: roadmap.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.role, description: s.description })),
        }}
      />
      <PageHeader
        title="El roadmap del buen ingeniero"
        description="Cinco etapas acumulativas. Cada una pide un nivel mínimo en ciertas habilidades y hábitos que no se aprenden leyendo: se practican."
        actions={!user ? <LinkButton href="/login?next=/roadmap">Medir mi etapa</LinkButton> : undefined}
      />
      <div className="mb-12 rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <RoadmapLine current={status?.currentIndex ?? -2} />
      </div>

      <ol className="space-y-8">
        {roadmap.map((stage, i) => {
          const st = status?.stages[i];
          return (
            <li key={stage.id} id={stage.id} className="scroll-mt-24 rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-2xl font-bold">{stage.title}</h2>
                <span className="text-sm text-ink-2">{stage.duration}</span>
              </div>
              <p className="mt-2 max-w-3xl text-ink-2">{stage.description}</p>
              {st && (
                <p className="mt-3">
                  <Pill tone={st.complete ? "ember" : "neutral"}>
                    {st.complete ? "Etapa cumplida" : `${st.met} de ${st.total} habilidades cumplidas`}
                  </Pill>
                </p>
              )}
              <div className="mt-6 grid gap-8 md:grid-cols-[3fr_2fr]">
                <div>
                  <h3 className="mb-3 font-semibold">Habilidades</h3>
                  <ul className="divide-y divide-line border-y border-line">
                    {stage.skills.map((sk) => {
                      const skill = skillById.get(sk.skillId);
                      const lvl = levelOf.get(sk.skillId);
                      const first = lessonsForSkill(sk.skillId)[0];
                      const met = lvl !== undefined && lvl >= sk.level;
                      return (
                        <li key={sk.skillId} className="flex items-center justify-between gap-3 py-2.5">
                          <span>
                            {first ? (
                              <Link href={`/aprender/${first.trackSlug}`} className="font-medium hover:text-accent">{skill?.name}</Link>
                            ) : (
                              <span className="font-medium">{skill?.name}</span>
                            )}
                          </span>
                          <span className="flex items-center gap-2 text-sm">
                            {lvl !== undefined && (
                              <span className={met ? "font-semibold text-success" : "text-ink-2"}>
                                {met ? "✓ " : ""}tú: {lvl}
                              </span>
                            )}
                            <Pill tone="accent">Meta: {levelNames[sk.level]}</Pill>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3 font-semibold">Hábitos y logros</h3>
                  <ul className="space-y-2 text-ink-2">
                    {stage.milestones.map((m) => (
                      <li key={m} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-steel" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
