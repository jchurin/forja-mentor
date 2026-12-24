import "server-only";
import { cookies } from "next/headers";
import { secureContext } from "@/lib/env";

export type Celebration =
  | { kind: "racha"; streak: number; goal: number }
  | { kind: "logro"; title: string; tier: string; gems: number }
  | { kind: "desafio"; title: string; gems: number }
  | { kind: "liga"; title: string; gems: number };

export const CELEBRATE_COOKIE = "forja_celebrar";

/**
 * Deja una celebración para que la muestre el navegador (componente <Celebrations/>).
 * La cookie no es httpOnly a propósito: solo lleva texto para mostrar, sin datos sensibles.
 */
export async function queueCelebration(c: Celebration) {
  try {
    const jar = await cookies();
    let list: Celebration[] = [];
    try {
      list = JSON.parse(decodeURIComponent(jar.get(CELEBRATE_COOKIE)?.value ?? "[]"));
      if (!Array.isArray(list)) list = [];
    } catch {}
    list = [...list, c].slice(-4);
    jar.set(CELEBRATE_COOKIE, encodeURIComponent(JSON.stringify(list)), {
      path: "/",
      sameSite: "lax",
      secure: secureContext,
      maxAge: 300,
      httpOnly: false,
    });
  } catch {
    // Fuera de una acción o ruta (por ejemplo, al renderizar) no se pueden escribir cookies: no pasa nada.
  }
}
