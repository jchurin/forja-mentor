import { db, schema } from "@/db";
import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { allLessons, lessonBySlug, trackBySlug, skillById } from "@/content";
import { getCurrentUser } from "@/auth/session";
import { completedLessonSlugs } from "@/server/progress";
import { setLessonComplete } from "@/actions/learning";
import { exerciseById } from "@/content/exercises-bank";
import { LessonBlocks, Inline } from "@/components/rich-text";
import { Breadcrumbs, Button, LinkButton, Pill } from "@/components/ui";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";
import { TrackEvent } from "@/components/track-event";
import { LessonFeedback } from "@/components/lesson-feedback";
import { Donate } from "@/components/donate";

type Params = { params: Promise<{ track: string; lesson: string }> };

export function generateStaticParams() {
  return allLessons.map((l) => ({ track: l.trackSlug, lesson: l.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { track, lesson } = await params;
  const l = lessonBySlug.get(lesson);
  if (!l || l.trackSlug !== track) return {};
  const path = `/aprender/${track}/${lesson}`;
  return {
    title: `${l.title} — ${l.trackTitle}`,
    description: l.summary,
    alternates: { canonical: path },
    openGraph: { type: "article", title: l.title, description: l.summary, url: path },
  };
}

export default async function LessonPage({ params }: Params) {
  const { track: trackSlug, lesson: slug } = await params;
  const lesson = lessonBySlug.get(slug);
  const track = trackBySlug.get(trackSlug);
  if (!lesson && track) {
    // Lección de una versión anterior de la ruta: redirige a la que hoy cubre ese tema.
    const target = track.legacySlugs?.[slug];
    if (target && lessonBySlug.get(target)?.trackSlug === trackSlug) permanentRedirect(`/aprender/${trackSlug}/${target}`);
  }
  if (!lesson || !track || lesson.trackSlug !== trackSlug) notFound();
  const user = await getCurrentUser();
  const isDone = user ? (await completedLessonSlugs(user.id)).has(slug) : false;
  // Recordar dónde quedó el estudio (para "Continúa donde dejaste").
  if (user && (user.lastLessonSlug !== slug || Date.now() - (user.lastLessonAt?.getTime() ?? 0) > 10 * 60_000)) {
    await db.update(schema.users).set({ lastLessonSlug: slug, lastLessonAt: new Date() }).where(eq(schema.users.id, user.id)).run().catch(() => {});
  }
  const prev = track.lessons[lesson.index - 1];
  const next = track.lessons[lesson.index + 1];
  const url = `${site.url}/aprender/${trackSlug}/${slug}`;
  const skill = skillById.get(lesson.skillId);
  const practice = (lesson.practice ?? []).map((id) => exerciseById.get(id)).filter((e) => e !== undefined);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: lesson.title,
            headline: lesson.title,
            description: lesson.summary,
            inLanguage: "es",
            url,
            timeRequired: `PT${lesson.minutes}M`,
            educationalLevel: lesson.level,
            learningResourceType: "Lección",
            teaches: skill?.name,
            isAccessibleForFree: true,
            isPartOf: { "@type": "Course", name: track.title, url: `${site.url}/aprender/${trackSlug}` },
            publisher: { "@type": "Organization", name: site.name, url: site.url },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Aprender", item: `${site.url}/aprender` },
              { "@type": "ListItem", position: 2, name: track.title, item: `${site.url}/aprender/${trackSlug}` },
              { "@type": "ListItem", position: 3, name: lesson.title, item: url },
            ],
          },
        ]}
      />
      <Breadcrumbs items={[{ href: "/aprender", label: "Aprender" }, { href: `/aprender/${trackSlug}`, label: track.title }, { label: `Lección ${lesson.index + 1}` }]} />
      <header className="mb-8">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-ink-2">
          <Pill tone="accent">{skill?.name}</Pill>
          <span>{lesson.minutes} min de lectura</span>
          {isDone && <Pill tone="ember">Completada</Pill>}
        </div>
        <h1 className="text-3xl font-bold sm:text-[2.6rem]">{lesson.title}</h1>
        <p className="mt-3 text-lg text-ink-2">{lesson.summary}</p>
        {lesson.objective && (
          <p className="mt-4 rounded-xl border-l-4 border-ember bg-surface px-4 py-3" data-testid="lesson-objective">
            <span className="block text-xs font-bold text-ink-2">Al terminar vas a poder</span>
            <Inline text={lesson.objective} />
          </p>
        )}
        <p className="mt-3 text-sm text-ink-2">
          Lección {lesson.index + 1} de {track.lessons.length}
          {lesson.module ? ` · ${lesson.module}` : ""}
        </p>
      </header>

      <LessonBlocks blocks={lesson.blocks} />

      <section className="mt-10 rounded-2xl border border-line bg-surface p-5 sm:p-6" aria-labelledby="ideas-clave">
        <h2 id="ideas-clave" className="text-lg font-semibold">Ideas clave</h2>
        <ul className="mt-3 space-y-2">
          {lesson.keyTakeaways.map((k, i) => (
            <li key={i} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-ember" />
              <span className="min-w-0 flex-1"><Inline text={k} /></span>
            </li>
          ))}
        </ul>
      </section>

      <TrackEvent name="lesson_view" refId={slug} endName="lesson_end" />
      <LessonFeedback slug={slug} />

      {practice.length > 0 && (
        <section className="mt-8 rounded-2xl border border-line bg-surface p-5 sm:p-6" aria-labelledby="practica-leccion">
          <h2 id="practica-leccion" className="text-lg font-semibold">Practica lo que aprendiste</h2>
          <ul className="mt-3 space-y-2">
            {practice.map((e) => (
              <li key={e.id}>
                <Link href={`/aprender/${trackSlug}/practica/${e.id}`} className="font-semibold text-accent hover:underline">{e.title}</Link>
                <span className="text-sm text-ink-2"> · ~{e.minutes} min</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-surface-2 p-5 sm:flex-row sm:items-center sm:justify-between">
        {user ? (
          <form action={setLessonComplete}>
            <input type="hidden" name="slug" value={slug} />
            <input type="hidden" name="complete" value={isDone ? "0" : "1"} />
            <Button type="submit" variant={isDone ? "secondary" : "primary"}>
              {isDone ? "Marcar como pendiente" : "Marcar como completada"}
            </Button>
          </form>
        ) : (
          <p className="text-ink-2">
            <Link href={`/login?next=/aprender/${trackSlug}/${slug}`} className="font-semibold text-accent hover:underline">Entra</Link> para guardar tu progreso.
          </p>
        )}
        <LinkButton href={`/app/evaluaciones?skill=${lesson.skillId}`} variant="ghost">Evaluar {skill?.name}</LinkButton>
      </div>

      {!next && <Donate className="mt-8" />}

      <nav aria-label="Lecciones" className="mt-10 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={`/aprender/${trackSlug}/${prev.slug}`} className="rounded-2xl border border-line p-4 hover:border-accent">
            <span className="block text-sm text-ink-2">Anterior</span>
            <span className="font-semibold">{prev.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={`/aprender/${trackSlug}/${next.slug}`} className="rounded-2xl border border-line p-4 text-right hover:border-accent">
            <span className="block text-sm text-ink-2">Siguiente</span>
            <span className="font-semibold">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
