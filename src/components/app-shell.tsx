import Link from "next/link";
import type { SessionUser } from "@/auth/session";
import { logout } from "@/app/(auth)/actions";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { getTheme } from "@/components/site-header";
import { BottomNav, SideNav } from "@/components/app-nav";
import { moreLinks } from "@/components/nav-links";
import { MobileMenu } from "@/components/mobile-menu";
import { Celebrations } from "@/components/celebrations";
import { totals } from "@/server/progress";
import { gemBalance } from "@/server/gems";

/**
 * Estructura de la app con sesión iniciada: encabezado, sidebar en desktop y barra inferior en mobile.
 * La usan el panel y también las páginas de contenido (catálogo, lecciones, ejercicios, roadmap, mentor),
 * así la navegación no desaparece al pasar de una a otra.
 * `variant="content"`: las páginas de contenido ya traen su propio ancho y márgenes.
 */
export async function AppShell({ user, children, variant = "app", footer }: { user: SessionUser; children: React.ReactNode; variant?: "app" | "content"; footer?: React.ReactNode }) {
  const theme = await getTheme();
  const initial = (user.name ?? user.email).trim().charAt(0).toUpperCase();
  const [t, gems] = await Promise.all([totals(user.id, user.timeZone), gemBalance(user.id)]);
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/85 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="relative mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <Link href="/app" aria-label="Forja, panel"><Logo compact /></Link>
          <div className="ml-auto flex items-center gap-1">
            <Link
              href="/app"
              className={`flex h-10 items-center gap-1 rounded-lg px-2 text-sm font-bold tabular-nums hover:bg-surface-2 ${t.goalMetToday ? "text-ember" : "text-ink-2"}`}
              aria-label={`Racha: ${t.streak} ${t.streak === 1 ? "día" : "días"}${t.goalMetToday ? ", meta de hoy cumplida" : ", meta de hoy pendiente"}`}
              data-testid="header-streak"
            >
              <span aria-hidden="true" className={t.goalMetToday ? "" : "grayscale"}>🔥</span>
              {t.streak}
            </Link>
            <Link href="/app/tienda" className="flex h-10 items-center gap-1 rounded-lg px-2 text-sm font-bold tabular-nums hover:bg-surface-2" aria-label={`${gems} gemas: abrir la tienda`} data-testid="header-gems">
              <span aria-hidden="true">💎</span>
              {gems}
            </Link>
            <span className="max-sm:hidden"><ThemeToggle initial={theme} /></span>
            <Link
              href="/app/perfil"
              className="flex h-10 items-center gap-2 rounded-lg px-2 hover:bg-surface-2 max-sm:hidden"
              aria-label="Perfil y ajustes"
            >
              {user.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.image} alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-full" referrerPolicy="no-referrer" />
              ) : (
                <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-accent font-bold text-accent-ink" aria-hidden="true">{initial}</span>
              )}
              <span className="hidden max-w-40 truncate text-sm font-medium sm:inline">{user.name ?? user.email}</span>
            </Link>
            <form action={logout}>
              <button type="submit" className="h-10 rounded-lg px-3 text-sm font-medium text-ink-2 hover:bg-surface-2 hover:text-ink">Salir</button>
            </form>
            <MobileMenu
              hideFrom="lg"
              label="Más secciones"
              links={[...moreLinks.map(({ href, label }) => ({ href, label })), { href: "/app/perfil", label: "Perfil y cuenta" }]}
              extra={<div className="flex items-center justify-between px-3 sm:hidden"><span className="text-sm text-ink-2">Tema</span><ThemeToggle initial={theme} /></div>}
            />
          </div>
        </div>
      </header>
      <div
        className={`mx-auto grid max-w-7xl lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6 ${
          variant === "app" ? "gap-8 px-4 pb-28 pt-6 sm:px-6 lg:gap-8 lg:pb-16 lg:pt-8" : "pb-24 lg:px-6 lg:pb-0"
        }`}
      >
        <aside className={`lg:sticky lg:self-start ${variant === "app" ? "lg:top-24" : "lg:top-24 lg:pt-8"}`}>
          <SideNav />
        </aside>
        <div className="min-w-0">
          <main id="contenido">{children}</main>
          {footer}
        </div>
      </div>
      <BottomNav />
      <Celebrations />
    </div>
  );
}
