"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const appLinks = [
  { href: "/app", label: "Inicio", icon: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" },
  { href: "/aprender", label: "Aprender", icon: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7" },
  { href: "/app/plan", label: "Plan", icon: "M4 20l5-14 5 9 3-5 3 10M3 20h18" },
  { href: "/app/evaluaciones", label: "Evaluar", icon: "M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" },
  { href: "/app/reportes", label: "Reportes", icon: "M4 20V10M10 20V4M16 20v-7M22 20H2" },
];

function isActive(pathname: string, href: string) {
  return href === "/app" ? pathname === "/app" : pathname.startsWith(href);
}

function Icon({ d }: { d: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function SideNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Panel" className="hidden lg:block">
      <ul className="space-y-1">
        {[...appLinks, { href: "/app/repaso", label: "Repaso", icon: "M4 12a8 8 0 1 0 2.3-5.7M4 4v5h5" }, { href: "/roadmap", label: "Roadmap", icon: "M5 12h14M12 5l7 7-7 7" }, { href: "/mentor", label: "Mentor", icon: "M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 21a8 8 0 0 1 16 0" }].map((l) => {
          const active = isActive(pathname, l.href);
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium ${active ? "bg-accent-soft text-accent" : "text-ink-2 hover:bg-surface-2 hover:text-ink"}`}
              >
                <Icon d={l.icon} />
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Panel" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <ul className="mx-auto grid max-w-xl grid-cols-5">
        {appLinks.map((l) => {
          const active = isActive(pathname, l.href);
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[0.7rem] font-semibold ${active ? "text-accent" : "text-ink-2"}`}
              >
                <Icon d={l.icon} />
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
