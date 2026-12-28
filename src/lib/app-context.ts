import "server-only";
import { cookies } from "next/headers";

/** ¿La página se abrió desde la app de Android (Trusted Web Activity)? Lo marca <RegisterServiceWorker/>. */
export async function isAndroidApp(): Promise<boolean> {
  try {
    return (await cookies()).get("forja_app")?.value === "android";
  } catch {
    return false;
  }
}
