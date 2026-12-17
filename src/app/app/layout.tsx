import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/auth/session";
import { logout } from "@/app/(auth)/actions";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { getTheme } from "@/components/site-header";
import { BottomNav, SideNav } from "@/components/app-nav";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("/app");
  const theme = await getTheme();
  const initial = (user.name ?? user.email).trim().charAt(0).toUpperCase();
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/85 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <Link href="/app" aria-label="Forja, panel"><Logo /></Link>
          <div className="ml-auto flex items-center gap-1">
            <ThemeToggle initial={theme} />
            <Link
              href="/app/perfil"
              className="flex h-10 items-center gap-2 rounded-lg px-2 hover:bg-surface-2"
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
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-28 pt-6 sm:px-6 lg:grid-cols-[220px_1fr] lg:pb-16 lg:pt-8">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <SideNav />
        </aside>
        <main id="contenido" className="min-w-0">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
}
