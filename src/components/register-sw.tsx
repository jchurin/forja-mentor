"use client";

import { useEffect } from "react";

/** Registra el service worker (solo en producción) recuerda si la página corre dentro de la app de Android y
 * guarda la zona horaria del navegador en un cookie. */
export function RegisterServiceWorker() {
  useEffect(() => {
    try {
      const fromApp = new URLSearchParams(location.search).get("app") === "android" || document.referrer.startsWith("android-app://");
      if (fromApp) document.cookie = "forja_app=android; Path=/; Max-Age=31536000; SameSite=Lax; Secure";
    } catch {}
    // Zona horaria del navegador: el servidor la usa para saber dónde empieza y termina el día de la racha.
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const current = document.cookie.split("; ").find((c) => c.startsWith("forja_tz="))?.slice(9);
      if (tz && decodeURIComponent(current ?? "") !== tz) {
        document.cookie = `forja_tz=${encodeURIComponent(tz)}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
      }
    } catch {}
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
  }, []);
  return null;
}
