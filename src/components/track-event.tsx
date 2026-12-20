"use client";

import { useEffect, useRef } from "react";

function send(name: string, ref: string) {
  try {
    void fetch("/api/evento", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, ref }),
      keepalive: true,
      credentials: "omit",
    }).catch(() => {});
  } catch {}
}

/** Cuenta la visita (anónima) y, si se pasa `endName`, cuando la persona llega al final del contenido. */
export function TrackEvent({ name, refId, endName }: { name: string; refId: string; endName?: string }) {
  const end = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    send(name, refId);
    if (!endName || !end.current || typeof IntersectionObserver === "undefined") return;
    let sent = false;
    const io = new IntersectionObserver((entries) => {
      if (!sent && entries.some((e) => e.isIntersecting)) {
        sent = true;
        send(endName, refId);
        io.disconnect();
      }
    });
    io.observe(end.current);
    return () => io.disconnect();
  }, [name, refId, endName]);
  return endName ? <span ref={end} aria-hidden="true" className="block h-px" /> : null;
}
