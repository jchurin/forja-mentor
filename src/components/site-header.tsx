import Link from "next/link";
import { cookies } from "next/headers";
import { getCurrentUser } from "@/auth/session";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { MobileMenu } from "./mobile-menu";
import { LinkButton } from "./ui";

export const publicLinks = [
  { href: "/aprender", label: "Aprender" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/mentor", label: "Mentor" },
];

export async function getTheme() {
  const t = (await cookies()).get("theme")?.value;
  return t === "light" || t === "dark" ? t : "system";
}

export async function SiteHeader() {
  const [user, theme] = await Promise.all([getCurrentUser(), getTheme()]);
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 pt-[env(safe-area-inset-top)] backdrop-blur supports-[backdrop-filter]:bg-bg/70">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="Forja, inicio" className="text-ink">
          <Logo />
        </Link>
        <nav aria-label="Principal" className="ml-6 hidden md:block">
          <ul className="flex gap-1">
            {publicLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="rounded-lg px-3 py-2 font-medium text-ink-2 hover:bg-surface-2 hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <ThemeToggle initial={theme} />
          {user ? (
            <LinkButton href="/app" size="sm">Mi panel</LinkButton>
          ) : (
            <>
              <LinkButton href="/login" variant="ghost" size="sm" className="max-sm:hidden">Entrar</LinkButton>
              <LinkButton href="/registro" size="sm">Empezar gratis</LinkButton>
            </>
          )}
          <MobileMenu links={publicLinks} />
        </div>
      </div>
    </header>
  );
}
