import "server-only";
import { Google } from "arctic";
import { env } from "@/lib/env";

export function googleClient() {
  return new Google(env.GOOGLE_CLIENT_ID, env.GOOGLE_CLIENT_SECRET, `${env.APP_URL}/api/auth/google/callback`);
}
