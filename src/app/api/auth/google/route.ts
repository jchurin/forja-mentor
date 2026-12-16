import { NextResponse, type NextRequest } from "next/server";
import { generateCodeVerifier, generateState } from "arctic";
import { googleClient } from "@/auth/google";
import { googleEnabled, secureContext } from "@/lib/env";
import { safeRedirect } from "@/lib/safe-redirect";

export async function GET(req: NextRequest) {
  if (!googleEnabled) {
    return NextResponse.redirect(new URL("/login?error=google-disabled", req.url));
  }
  const state = generateState();
  const codeVerifier = generateCodeVerifier();
  const url = googleClient().createAuthorizationURL(state, codeVerifier, ["openid", "email", "profile"]);
  url.searchParams.set("prompt", "select_account");

  const res = NextResponse.redirect(url);
  const opts = { httpOnly: true, secure: secureContext, sameSite: "lax" as const, path: "/", maxAge: 600 };
  res.cookies.set("g_state", state, opts);
  res.cookies.set("g_verifier", codeVerifier, opts);
  res.cookies.set("g_next", safeRedirect(req.nextUrl.searchParams.get("next")), opts);
  return res;
}
