import { NextResponse, type NextRequest } from "next/server";
import { decodeIdToken, OAuth2RequestError } from "arctic";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db, schema } from "@/db";
import { googleClient } from "@/auth/google";
import { issueSession, SESSION_COOKIE, sessionCookieOptions } from "@/auth/session";
import { findOrCreateUserByEmail } from "@/auth/users";
import { safeEqual } from "@/lib/crypto";
import { googleEnabled } from "@/lib/env";
import { safeRedirect } from "@/lib/safe-redirect";
import { audit } from "@/lib/audit";

const claimsSchema = z.object({
  sub: z.string().min(1),
  email: z.string().email(),
  email_verified: z.literal(true),
  name: z.string().optional(),
  picture: z.string().url().optional(),
});

export async function GET(req: NextRequest) {
  const fail = (code: string) => {
    const res = NextResponse.redirect(new URL(`/login?error=${code}`, req.url));
    clearCookies(res);
    return res;
  };
  if (!googleEnabled) return fail("google-disabled");

  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const storedState = req.cookies.get("g_state")?.value;
  const verifier = req.cookies.get("g_verifier")?.value;
  if (!code || !state || !storedState || !verifier || !safeEqual(state, storedState)) return fail("oauth");

  try {
    const tokens = await googleClient().validateAuthorizationCode(code, verifier);
    const claims = claimsSchema.safeParse(decodeIdToken(tokens.idToken()));
    if (!claims.success) return fail("oauth-email");
    const { sub, email, name, picture } = claims.data;

    const linked = await db
      .select()
      .from(schema.oauthAccounts)
      .where(and(eq(schema.oauthAccounts.provider, "google"), eq(schema.oauthAccounts.providerUserId, sub)))
      .get();

    let userId = linked?.userId;
    if (!userId) {
      // Google verifica el email (email_verified=true), por eso es seguro vincular por email.
      const user = await findOrCreateUserByEmail(email, { name, image: picture });
      await db.insert(schema.oauthAccounts).values({ provider: "google", providerUserId: sub, userId: user.id }).run();
      userId = user.id;
    }
    const session = await issueSession(userId);
    await audit("auth.login.google", userId);
    const res = NextResponse.redirect(new URL(safeRedirect(req.cookies.get("g_next")?.value), req.url));
    clearCookies(res);
    res.cookies.set(SESSION_COOKIE, session.token, sessionCookieOptions(session.expiresAt));
    return res;
  } catch (e) {
    if (!(e instanceof OAuth2RequestError)) console.error("[forja] google oauth", e);
    return fail("oauth");
  }
}

function clearCookies(res: NextResponse) {
  for (const c of ["g_state", "g_verifier", "g_next"]) res.cookies.delete(c);
}
