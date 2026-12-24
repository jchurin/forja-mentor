import { Donate } from "@/components/donate";
import Link from "next/link";
import { tracks } from "@/content";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_2fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-ink-2">
            Un mentor para convertirte en el ingeniero o ingeniera de software que quieres ser. En español y gratis.
          </p>
          <Donate variant="compact" className="mt-5 max-w-xs" />
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <h2 className="mb-3 text-sm font-bold">Plataforma</h2>
            <ul className="space-y-2 text-sm text-ink-2">
              <li><Link className="hover:text-ink" href="/aprender">Lecciones</Link></li>
              <li><Link className="hover:text-ink" href="/roadmap">Roadmap del ingeniero</Link></li>
              <li><Link className="hover:text-ink" href="/mentor">Mentor</Link></li>
              <li><Link className="hover:text-ink" href="/registro">Crear cuenta</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-sm font-bold">Aprende</h2>
            <ul className="space-y-2 text-sm text-ink-2">
              {tracks.slice(0, 7).map((t) => (
                <li key={t.slug}><Link className="hover:text-ink" href={`/aprender/${t.slug}`}>{t.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-sm font-bold">Más temas</h2>
            <ul className="space-y-2 text-sm text-ink-2">
              {tracks.slice(7).map((t) => (
                <li key={t.slug}><Link className="hover:text-ink" href={`/aprender/${t.slug}`}>{t.title}</Link></li>
              ))}
              <li><Link className="hover:text-ink" href="/privacidad">Privacidad</Link></li>
              <li><Link className="hover:text-ink" href="/seguridad">Seguridad</Link></li>
              <li><Link className="hover:text-ink" href="/terminos">Términos</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-t border-line py-5 text-center text-xs text-ink-2">
        <span>© {new Date().getFullYear()} Forja</span>
        <Link href="/arrepentimiento" className="font-semibold text-ink underline-offset-2 hover:underline">Botón de arrepentimiento</Link>
      </p>
    </footer>
  );
}
