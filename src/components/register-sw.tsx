"use client";

import { useEffect } from "react";

/** Registra el service worker (solo en producción) y recuerda si la página corre dentro de la app de Android. */
export function RegisterServiceWorker() {
  useEffect(() => {
    try {
      const fromApp = new URLSearchParams(location.search).get("app") === "android" || document.referrer.startsWith("android-app://");
      if (fromApp) document.cookie = "forja_app=android; Path=/; Max-Age=31536000; SameSite=Lax; Secure";
    } catch {}
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
  }, []);
  return null;
}
