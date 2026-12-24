"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Celebration =
  | { kind: "racha"; streak: number; goal: number }
  | { kind: "logro"; title: string; tier: string; gems: number }
  | { kind: "desafio"; title: string; gems: number }
  | { kind: "liga"; title: string; gems: number };

const COOKIE = "forja_celebrar";

function take(): Celebration[] {
  const m = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([^;]*)`));
  if (!m) return [];
  document.cookie = `${COOKIE}=; Max-Age=0; Path=/; SameSite=Lax`;
  try {
    const list = JSON.parse(decodeURIComponent(decodeURIComponent(m[1]!)));
    return Array.isArray(list) ? list.slice(0, 4) : [];
  } catch {
    return [];
  }
}

/** Muestra las celebraciones que deja el servidor (meta diaria y racha, logros, desafíos, ligas). */
export function Celebrations() {
  const [queue, setQueue] = useState<Celebration[]>([]);
  const pathname = usePathname();
  const button = useRef<HTMLButtonElement>(null);
  const check = useCallback(() => {
    const got = take();
    if (got.length) setQueue((q) => [...q, ...got]);
  }, []);

  useEffect(() => {
    check();
  }, [pathname, check]);
  useEffect(() => {
    // Las acciones que no cambian de página (marcar una lección, enviar un ejercicio) también dejan la cookie.
    const id = window.setInterval(() => document.visibilityState === "visible" && check(), 1200);
    window.addEventListener("focus", check);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("focus", check);
    };
  }, [check]);

  const current = queue[0];
  useEffect(() => {
    if (!current) return;
    button.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setQueue((q) => q.slice(1));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current]);

  if (!current) return null;
  const close = () => setQueue((q) => q.slice(1));
  const big = current.kind === "racha";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm" onClick={close} data-testid="celebration">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="celebration-title"
        onClick={(e) => e.stopPropagation()}
        className="celebrate-pop relative w-full max-w-sm overflow-hidden rounded-3xl border border-line bg-surface p-6 text-center shadow-2xl"
      >
        {big && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {Array.from({ length: 14 }, (_, i) => (
              <span key={i} className="celebrate-spark" style={{ "--i": i } as React.CSSProperties} />
            ))}
          </div>
        )}
        <div aria-hidden="true" className={`mx-auto flex items-center justify-center ${big ? "celebrate-flame h-28 w-28 text-7xl" : "h-16 w-16 text-5xl"}`}>
          {current.kind === "racha" ? "🔥" : current.kind === "logro" ? "🏅" : current.kind === "liga" ? "🏆" : "🎯"}
        </div>
        {current.kind === "racha" ? (
          <>
            <p className="celebrate-count mt-2 text-6xl font-black tabular-nums text-ember">{current.streak}</p>
            <h2 id="celebration-title" className="text-2xl font-bold">
              {current.streak === 1 ? "¡Empezaste una racha!" : `¡${current.streak} días de racha!`}
            </h2>
            <p className="mt-2 text-ink-2">Cumpliste tu meta de {current.goal} XP de hoy. Vuelve mañana para que siga creciendo.</p>
          </>
        ) : (
          <>
            <h2 id="celebration-title" className="mt-3 text-xl font-bold">
              {current.kind === "logro" ? `Logro ${current.tier}: ${current.title}` : current.kind === "desafio" ? `Desafío cumplido: ${current.title}` : current.title}
            </h2>
            {current.gems > 0 && <p className="mt-2 text-lg font-semibold">+{current.gems} 💎 <span className="sr-only">gemas</span></p>}
          </>
        )}
        <button ref={button} type="button" onClick={close}
          className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-xl bg-accent font-semibold text-accent-ink hover:opacity-90">
          {queue.length > 1 ? "Siguiente" : "¡Vamos!"}
        </button>
      </div>
    </div>
  );
}
