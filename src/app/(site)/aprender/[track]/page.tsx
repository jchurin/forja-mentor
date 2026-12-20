import { TrackEvent } from "@/components/track-event";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { trackBySlug, tracks, skillById, levelNames } from "@/content";
import { getCurrentUser } from "@/auth/session";
import { completedLessonSlugs, solvedExerciseIds } from "@/server/progress";
import { exercisesForSkill } from "@/content/exercises-bank";
import { languageLabels } from "@/runner/languages";
import { Breadcrumbs, HeatBar, LinkButton, Pill } from "@/components/ui";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";

type Params = { params: Promise<{ track: string }> };

export function generateStaticParams() {
  return tracks.map((t) => ({ track: t.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const t = trackBySlug.get((await params).track);
  if (!t) return {};
  return {
    title: `${t.title}: ruta de aprendizaje`,
    description: t.description,
    alternates: { canonical: `/aprender/${t.slug}` },
    openGraph: { title: `${t.title} | Forja`, description: t.description, url: `/aprender/${t.slug}` },
  };
}

const levelLabel = { principiante: "Principiante", intermedio: "Intermedio", avanzado: "Avanzado" } as const;

export default async function TrackPage({ params }: Params) {
  const track = trackBySlug.get((await params).track);
  if (!track) notFound();
  const user = await getCurrentUser();
  const done = user ? await completedLessonSlugs(user.id) : new Set<string>();
  const doneCount = track.lessons.filter((l) => done.has(l.slug)).length;
  const nextLesson = track.lessons.find((l) => !done.has(l.slug)) ?? track.lessons[0];
  const exercises = track.skillIds.flatMap((id) => exercisesForSkill(id));
  const solved = user ? await solvedExerciseIds(user.id) : new Set<string>();
  const modules = [...new Set(track.lessons.map((l) => l.module ?? "Lecciones"))];
  const url = `${site.url}/aprender/${track.slug}`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <TrackEvent name="track_view" refId={track.slug} />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Course",
            name: track.title,
            description: track.description,
            inLanguage: "es",
            url,
            isAccessibleForFree: true,
            provider: { "@type": "Organization", name: site.name, sameAs: site.url },
            hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `PT${track.lessons.reduce((s, l) => s + l.minutes, 0)}M` },
            offers: { "@type": "Offer", price: 0, priceCurrency: "USD", category: "Free" },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Aprender", item: `${site.url}/aprender` },
              { "@type": "ListItem", position: 2, name: track.title, item: url },
            ],
          },
        ]}
      />
      <Breadcrumbs items={[{ href: "/aprender", label: "Aprender" }, { label: track.title }]} />
      <header className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <span className="text-5xl" aria-hidden="true">{track.icon}</span>
        <div className="flex-1">
          <h1 className="text-3xl font-bold sm:text-4xl">{track.title}</h1>
          <p className="mt-2 text-lg text-ink-2">{track.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {track.skillIds.map((id) => (
              <Pill key={id} tone="accent">{skillById.get(id)?.name ?? id}</Pill>
            ))}
          </div>
        </div>
      </header>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center">
        <div className="flex-1">
          {user ? (
            <>
              <p className="font-semibold">{doneCount} de {track.lessons.length} lecciones completadas</p>
              <HeatBar className="mt-2" value={(doneCount / track.lessons.length) * 100} label={`Progreso en ${track.title}`} />
            </>
          ) : (
            <p className="text-ink-2">Crea una cuenta para guardar tu progreso y validar lo aprendido.</p>
          )}
        </div>
        {nextLesson && (
          <LinkButton href={`/aprender/${track.slug}/${nextLesson.slug}`}>
            {doneCount === 0 ? "Empezar la ruta" : doneCount === track.lessons.length ? "Repasar" : "Continuar"}
          </LinkButton>
        )}
      </div>

      {track.fastTrack && (() => {
        const ft = track.lessons.find((l) => l.slug === track.fastTrack!.fromSlug);
        return ft ? (
          <p className="mt-6 rounded-2xl border border-line bg-surface p-4 text-sm" data-testid="fast-track">
            <strong>¿Ya tienes experiencia?</strong> {track.fastTrack!.note}{" "}
            <Link href={`/aprender/${track.slug}/${ft.slug}`} className="font-semibold text-accent hover:underline">Empezar en «{ft.title}»</Link>
          </p>
        ) : null;
      })()}

      <h2 className="mt-10 mb-2 text-xl font-semibold">Temario</h2>
      <p className="mb-6 text-sm text-ink-2">{track.lessons.length} lecciones en {modules.length} módulos{exercises.length ? ` y ${exercises.length} ejercicios de código` : ""}.</p>
      <div className="space-y-8" data-testid="lesson-list">
        {modules.map((mod) => (
          <section key={mod} aria-labelledby={`mod-${mod}`}>
            <h3 id={`mod-${mod}`} className="mb-3 text-sm font-bold text-ink-2">{mod}</h3>
            <ol className="space-y-3">
              {track.lessons.filter((l) => (l.module ?? "Lecciones") === mod).map((l) => {
                const i = track.lessons.indexOf(l);
                const isDone = done.has(l.slug);
                return (
                  <li key={l.slug}>
                    <Link
                      href={`/aprender/${track.slug}/${l.slug}`}
                      className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-4 hover:border-accent sm:p-5"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display font-bold ${isDone ? "bg-ember text-[#14213d]" : "bg-surface-2 text-ink-2"}`}
                        aria-hidden="true"
                      >
                        {isDone ? "✓" : i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{l.title}</span>
                        <span className="mt-0.5 block text-sm text-ink-2">{l.summary}</span>
                        <span className="mt-2 flex flex-wrap gap-2 text-xs text-ink-2">
                          <span>{l.minutes} min</span>
                          <span aria-hidden="true">·</span>
                          <span>{levelLabel[l.level]}</span>
                          {isDone && <span className="sr-only">Completada</span>}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>

      {exercises.length > 0 && (
        <section className="mt-12" aria-labelledby="practica">
          <h2 id="practica" className="mb-2 text-xl font-semibold">Práctica con código</h2>
          <p className="mb-4 text-sm text-ink-2">Resuelve en el editor integrado. Ejecuta los tests visibles cuantas veces quieras; al enviar, también corren los tests ocultos.</p>
          <ul className="grid gap-3 sm:grid-cols-2" data-testid="exercise-list">
            {exercises.map((e) => (
              <li key={e.id}>
                <Link href={`/aprender/${track.slug}/practica/${e.id}`} className="flex h-full items-start gap-3 rounded-2xl border border-line bg-surface p-4 hover:border-accent">
                  <span aria-hidden="true" className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-sm font-bold ${solved.has(e.id) ? "bg-success text-white" : "bg-surface-2 text-ink-2"}`}>
                    {solved.has(e.id) ? "✓" : "</>"}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{e.title}</span>
                    <span className="mt-1 block text-xs text-ink-2">
                      {languageLabels[e.language] ?? e.language} · {e.difficulty === 1 ? "Fácil" : e.difficulty === 2 ? "Media" : "Difícil"} · ~{e.minutes} min
                      {solved.has(e.id) && <span className="sr-only"> · Resuelto</span>}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="mt-8 text-sm text-ink-2">
        Al completar todas las lecciones de una habilidad llegas al nivel «{levelNames[2]}». Para subir más, valida con una{" "}
        <Link href="/app/evaluaciones" className="font-semibold text-accent hover:underline">evaluación</Link>.
      </p>
    </div>
  );
}
