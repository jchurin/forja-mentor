import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getCurrentUser } from "@/auth/session";
import { skillById, trackBySlug } from "@/content";
import { exerciseById, exercisesForSkill } from "@/content/exercises-bank";
import { publicExercise } from "@/content/exercise-types";
import { languageLabels } from "@/runner/languages";
import { LessonBlocks, Inline } from "@/components/rich-text";
import { Breadcrumbs, Pill } from "@/components/ui";
import { Workbench } from "@/components/workbench";

type Params = { params: Promise<{ track: string; exercise: string }> };

const difficultyLabel = { 1: "Fácil", 2: "Media", 3: "Difícil" } as const;

function load(trackSlug: string, id: string) {
  const track = trackBySlug.get(trackSlug);
  const ex = exerciseById.get(id);
  if (!track || !ex || !track.skillIds.includes(ex.skillId)) return null;
  return { track, ex };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { track, exercise } = await params;
  const found = load(track, exercise);
  if (!found) return {};
  const skill = skillById.get(found.ex.skillId);
  return {
    title: `Ejercicio de ${skill?.name}: ${found.ex.title}`,
    description: `Practica ${skill?.name} con este ejercicio de programación (${difficultyLabel[found.ex.difficulty].toLowerCase()}) con tests automáticos y editor integrado.`,
    alternates: { canonical: `/aprender/${track}/practica/${exercise}` },
  };
}

export default async function ExercisePage({ params }: Params) {
  const { track: trackSlug, exercise: id } = await params;
  const found = load(trackSlug, id);
  if (!found) notFound();
  const { track, ex } = found;
  const pub = publicExercise(ex);
  const user = await getCurrentUser();
  const solved = user
    ? Boolean(await db.select().from(schema.exerciseSolved).where(and(eq(schema.exerciseSolved.userId, user.id), eq(schema.exerciseSolved.exerciseId, id))).get())
    : false;
  const siblings = exercisesForSkill(ex.skillId);
  const idx = siblings.findIndex((s) => s.id === id);
  const next = siblings[idx + 1];
  const path = `/aprender/${trackSlug}/practica/${id}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <Breadcrumbs items={[{ href: "/aprender", label: "Aprender" }, { href: `/aprender/${trackSlug}`, label: track.title }, { label: "Práctica" }]} />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <article className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Pill tone="accent">{skillById.get(ex.skillId)?.name}</Pill>
            <Pill tone={ex.difficulty === 3 ? "ember" : "neutral"}>{difficultyLabel[ex.difficulty]}</Pill>
            <span className="text-sm text-ink-2">~{ex.minutes} min</span>
          </div>
          <h1 className="text-2xl font-bold sm:text-3xl">{ex.title}</h1>
          <div className="mt-4">
            <LessonBlocks blocks={ex.prompt} />
          </div>
          {pub.schema && (
            <details className="mt-4 rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer font-semibold">Esquema y datos de prueba</summary>
              <pre className="mt-3 max-h-80 overflow-auto rounded-lg bg-surface-2 p-3 text-xs">{pub.schema}</pre>
            </details>
          )}
          <section className="mt-6" aria-labelledby="tests-visibles">
            <h2 id="tests-visibles" className="mb-2 text-lg font-semibold">Tests</h2>
            <p className="mb-3 text-sm text-ink-2">
              {pub.visibleTests.length} visibles para probar y {pub.hiddenCount} ocultos que se evalúan al enviar. Los ocultos cubren casos borde.
            </p>
            <ul className="space-y-2">
              {pub.visibleTests.map((t) => (
                <li key={t.name} className="rounded-xl border border-line bg-surface p-3 text-sm">
                  <p className="font-medium">{t.name}</p>
                  {(t.input !== undefined || t.call !== undefined || t.expected !== undefined) && (
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {(t.input ?? t.call) !== undefined && (
                        <pre className="overflow-auto whitespace-pre-wrap rounded-lg bg-surface-2 p-2 text-xs">{t.input ?? t.call}</pre>
                      )}
                      {t.expected !== undefined && <pre className="overflow-auto whitespace-pre-wrap rounded-lg bg-surface-2 p-2 text-xs">{t.expected}</pre>}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
          {pub.hints.length > 0 && (
            <details className="mt-6 rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer font-semibold">Pistas</summary>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-2">
                {pub.hints.map((h, i) => <li key={i}><Inline text={h} /></li>)}
              </ul>
            </details>
          )}
        </article>
        <div className="min-w-0 lg:sticky lg:top-20 lg:self-start">
          <Workbench
            exercise={pub}
            signedIn={Boolean(user)}
            solved={solved}
            languageLabel={languageLabels[ex.language] ?? ex.language}
            loginHref={`/login?next=${encodeURIComponent(path)}`}
          />
          {next && (
            <p className="mt-6 text-right text-sm">
              Siguiente: <Link className="font-semibold text-accent hover:underline" href={`/aprender/${trackSlug}/practica/${next.id}`}>{next.title}</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
