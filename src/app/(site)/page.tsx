import { Donate } from "@/components/donate";
import Link from "next/link";
import { tracks, allLessons, technologies, categoryLabels, trackForSkill } from "@/content";
import { exerciseCount } from "@/content/exercises-bank";
import { LinkButton } from "@/components/ui";
import { RoadmapLine } from "@/components/roadmap-line";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

const faqs = [
  {
    q: "¿Forja es gratis?",
    a: "Sí. Todas las lecciones, el roadmap, los planes de carrera, las evaluaciones y los reportes son gratuitos.",
  },
  {
    q: "No sé nada de programación, ¿por dónde empiezo?",
    a: "Usa el Mentor: respondes tres preguntas y te recomienda una ruta. Si empiezas de cero, la ruta comienza por Fundamentos de programación y Git.",
  },
  {
    q: "¿Qué significa que una autoevaluación sea validada?",
    a: "Primero indicas qué nivel crees tener en una tecnología. Luego respondes una evaluación corta y la plataforma calcula tu nivel validado. Así ves si te estás sobreestimando o subestimando.",
  },
  {
    q: "¿Qué tecnologías puedo aprender?",
    a: "Las 50 tecnologías más usadas en la industria según la encuesta de Stack Overflow 2025: lenguajes como JavaScript, Python, Java, C#, Go y Rust; frameworks como React, Angular, Spring Boot, Django y Laravel; bases de datos como PostgreSQL, MongoDB y Redis; y Docker, Kubernetes, Terraform, AWS, Azure y Google Cloud. Además, COBOL, el lenguaje de los sistemas centrales de bancos, seguros y gobiernos, y rutas de ingeniería de IA: LLMs en aplicaciones, RAG, agentes y evals.",
  },
  {
    q: "¿Cómo funcionan los ejercicios de código?",
    a: "Cada tecnología tiene ejercicios con un editor integrado. Ejecutas los tests visibles las veces que quieras y, cuando envías, tu código se evalúa también contra tests ocultos en un entorno aislado, como en las plataformas de entrevistas técnicas.",
  },
  {
    q: "¿Sirve para preparar entrevistas técnicas?",
    a: "Sí. Los tracks de diseño de sistemas, algoritmos y arquitectura cubren los temas que suelen aparecer en entrevistas para roles semi-senior y senior.",
  },
  {
    q: "¿Cómo protegen mi cuenta?",
    a: "Creas tu cuenta con tu email y una contraseña. La guardamos con scrypt, un algoritmo pensado para resistir ataques de fuerza bruta, y nunca en texto plano.",
  },
];

const steps = [
  { t: "Elige tu meta", d: "Frontend, backend, full-stack, DevOps o arquitectura. Tu plan de carrera define los niveles a alcanzar." },
  { t: "Evalúate con honestidad", d: "Indica cuánto crees saber de cada tecnología. Es tu punto de partida." },
  { t: "Aprende y practica", d: "El mentor prioriza las lecciones y ejercicios de código donde tu brecha es mayor." },
  { t: "Valida y mide", d: "Las evaluaciones confirman tu nivel real y los reportes muestran tu avance semana a semana." },
];

export default function Home() {
  const categories = [...new Set(technologies.map((t) => t.category))];
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            url: site.url,
            inLanguage: "es",
            description: site.description,
          },
          {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: site.name,
            url: site.url,
            logo: `${site.url}/icon.svg`,
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20">
        <div className="max-w-3xl">
          <h1 className="font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Aprende ingeniería de software con un plan, no a ciegas.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-2 sm:text-xl">
            Forja es tu mentor: arma tu roadmap, te dice qué estudiar después, valida lo que sabes y te muestra cuánto avanzas.
            {` ${technologies.length} tecnologías, ${allLessons.length} lecciones y ${exerciseCount} ejercicios de código con tests, en español.`}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/registro" size="lg">Crear mi roadmap gratis</LinkButton>
            <LinkButton href="/mentor" size="lg" variant="secondary">No sé por dónde empezar</LinkButton>
          </div>
        </div>
        <div className="mt-14 rounded-3xl border border-line bg-surface p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-semibold">El roadmap del buen ingeniero</h2>
            <Link href="/roadmap" className="text-sm font-semibold text-accent hover:underline">Ver etapas y habilidades</Link>
          </div>
          <RoadmapLine animate />
        </div>
      </section>

      <section className="border-y border-line bg-surface" aria-labelledby="como-funciona">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="como-funciona" className="text-3xl font-bold sm:text-4xl">Cómo funciona</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.t}>
                <span className="font-display text-4xl font-bold text-steel" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{s.t}</h3>
                <p className="mt-1 text-ink-2">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="que-aprender">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="que-aprender" className="text-3xl font-bold sm:text-4xl">{technologies.length} tecnologías para aprender</h2>
            <p className="mt-2 max-w-2xl text-ink-2">
              Seleccionadas a partir de la encuesta de Stack Overflow 2025, más rutas de fundamentos, arquitectura y diseño de sistemas. {tracks.length} rutas en total.
            </p>
          </div>
          <LinkButton href="/aprender" variant="secondary">Explorar el catálogo</LinkButton>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <div key={c} className="min-w-0">
              <h3 className="mb-3 text-sm font-bold text-ink-2">{categoryLabels[c]}</h3>
              <ul className="flex flex-wrap gap-2">
                {technologies.filter((t) => t.category === c).map((t) => {
                  const track = trackForSkill(t.id);
                  return (
                    <li key={t.id}>
                      {track ? (
                        <Link href={`/aprender/${track.slug}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium sm:min-h-9 hover:border-accent hover:text-accent">
                          <span aria-hidden="true">{track.icon}</span>
                          {t.name}
                        </Link>
                      ) : (
                        <span className="inline-flex rounded-full border border-line px-3 py-1.5 text-sm text-ink-2">{t.name}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface" aria-labelledby="practica">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
          <div>
            <h2 id="practica" className="text-3xl font-bold sm:text-4xl">Practica como en una entrevista técnica</h2>
            <p className="mt-4 text-lg text-ink-2">
              Escribe código en el editor integrado, ejecuta los tests visibles y envía tu solución: la plataforma la evalúa con tests ocultos
              en un entorno aislado. Python, Java, C#, Go, Rust, C++, SQL, Kubernetes, Terraform y muchos más.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-[#0f1729] font-mono text-sm text-[#e6ebf5]" aria-label="Ejemplo de ejercicio resuelto">
            <div className="border-b border-white/10 px-4 py-2 text-xs text-[#9ca8c1]">main.py</div>
            <pre className="overflow-x-auto p-4 leading-relaxed" tabIndex={0} aria-label="Código de ejemplo en Python">{`def dos_sumas(nums, objetivo):
    vistos = {}
    for i, n in enumerate(nums):
        if objetivo - n in vistos:
            return [vistos[objetivo - n], i]
        vistos[n] = i`}</pre>
            <div className="border-t border-white/10 px-4 py-3 text-xs">
              <p className="text-[#3ccf91]">✓ ejemplo · ✓ sin solución · ✓ 4 tests ocultos</p>
              <p className="mt-1 text-[#ffb627]">Solución aceptada · +50 XP</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0f1729] text-[#e6ebf5]" aria-labelledby="validacion">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
          <div>
            <h2 id="validacion" className="text-3xl font-bold sm:text-4xl">Lo que crees saber, contra lo que sabes</h2>
            <p className="mt-4 text-lg text-[#b6c0d6]">
              Te autoevalúas del 1 al 5 y luego respondes una evaluación corta. Forja compara ambos números y te dice si estás
              sobreestimando o subestimando tu nivel. Los niveles 3 a 5 solo se desbloquean validando.
            </p>
            <LinkButton href="/login?next=/app/evaluaciones" className="mt-6" size="lg">Evaluar una tecnología</LinkButton>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6" aria-label="Ejemplo de resultado de evaluación">
            {[
              { s: "React", self: 4, val: 3 },
              { s: "SQL", self: 2, val: 3 },
              { s: "Git", self: 3, val: 3 },
            ].map((r) => (
              <div key={r.s} className="border-b border-white/10 py-4 last:border-0">
                <div className="flex items-baseline justify-between">
                  <span className="font-semibold">{r.s}</span>
                  <span className="text-sm text-[#b6c0d6]">
                    {r.self > r.val ? "Sobreestimada" : r.self < r.val ? "Subestimada" : "Alineada"}
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-[6.5rem_1fr] items-center gap-x-3 gap-y-1.5 text-sm">
                  <span className="text-[#b6c0d6]">Autoevaluación</span>
                  <span className="flex gap-1">{[1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-2 flex-1 rounded-full ${n <= r.self ? "bg-[#9aa8c7]" : "bg-white/10"}`} />)}</span>
                  <span className="text-[#b6c0d6]">Validado</span>
                  <span className="flex gap-1">{[1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-2 flex-1 rounded-full ${n <= r.val ? "bg-[#ffb627]" : "bg-white/10"}`} />)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6" aria-labelledby="faq">
        <h2 id="faq" className="text-3xl font-bold sm:text-4xl">Preguntas frecuentes</h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <span aria-hidden="true" className="text-xl text-ink-2 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
        <Donate className="mt-10" />
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl bg-accent px-6 py-12 text-center text-accent-ink sm:px-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Tu próxima etapa empieza hoy</h2>
          <p className="mx-auto mt-3 max-w-xl opacity-90">Crea tu cuenta gratis en segundos con tu email y una contraseña.</p>
          <Link href="/registro" className="mt-6 inline-flex h-12 items-center rounded-lg bg-white px-6 font-semibold text-[#1b2a8c] hover:bg-white/90">
            Crear mi cuenta
          </Link>
        </div>
      </section>
    </>
  );
}
