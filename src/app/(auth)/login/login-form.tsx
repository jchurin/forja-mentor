"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { login, register, type AuthState } from "../actions";
import { Button, buttonClass } from "@/components/ui";
import { EmailField, PasswordField } from "@/components/password-field";

const initial: AuthState = { status: "idle" };

export function AuthForm({ mode, next, googleEnabled }: { mode: "login" | "register"; next: string; googleEnabled: boolean }) {
  const [state, action, pending] = useActionState(mode === "login" ? login : register, initial);
  const isLogin = mode === "login";
  const error = state.status === "error" ? state : null;
  const generalError = error && !error.field ? error.message : undefined;
  const nextQuery = next !== "/app" ? `?next=${encodeURIComponent(next)}` : "";
  const [timeZone, setTimeZone] = useState("");
  useEffect(() => {
    try {
      setTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone ?? "");
    } catch {}
  }, []);

  return (
    <div className="mt-6 space-y-5">
      {googleEnabled && (
        <>
          <a href={`/api/auth/google?next=${encodeURIComponent(next)}`} className={buttonClass("secondary", "lg", "w-full")}>
            <GoogleIcon />
            Continuar con Google
          </a>
          <div className="flex items-center gap-3 text-sm text-ink-2" aria-hidden="true">
            <span className="h-px flex-1 bg-line" />o con tu email<span className="h-px flex-1 bg-line" />
          </div>
        </>
      )}
      <form action={action} noValidate className="space-y-4">
        <input type="hidden" name="next" value={next} />
        <input type="hidden" name="timeZone" value={timeZone} />
        {generalError && (
          <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 p-3 text-sm">{generalError}</p>
        )}
        <EmailField key={`e-${state.email ?? ""}`} defaultValue={state.email} error={error?.field === "email" ? error.message : undefined} />
        <PasswordField
          id="password"
          autoComplete={isLogin ? "current-password" : "new-password"}
          minLength={isLogin ? undefined : 10}
          hint={isLogin ? undefined : "Al menos 10 caracteres. Una frase larga es más fácil de recordar y más segura."}
          error={error?.field === "password" ? error.message : undefined}
        />
        {isLogin && (
          <p className="-mt-1 text-right text-sm">
            <Link href="/recuperar" className="font-semibold text-accent hover:underline">¿Olvidaste tu contraseña?</Link>
          </p>
        )}
        <Button type="submit" size="lg" className="w-full" disabled={pending}>
          {pending ? (isLogin ? "Entrando…" : "Creando tu cuenta…") : isLogin ? "Entrar" : "Crear cuenta"}
        </Button>
      </form>
      <p className="text-center text-sm text-ink-2">
        {isLogin ? (
          <>¿No tienes cuenta? <Link href={`/registro${nextQuery}`} className="font-semibold text-accent hover:underline">Crea una gratis</Link></>
        ) : (
          <>¿Ya tienes cuenta? <Link href={`/login${nextQuery}`} className="font-semibold text-accent hover:underline">Entra</Link></>
        )}
      </p>
      {!isLogin && (
        <p className="text-xs text-ink-2">
          Al crear tu cuenta aceptas los <Link href="/terminos" className="underline">términos</Link> y la{" "}
          <Link href="/privacidad" className="underline">política de privacidad</Link>.
        </p>
      )}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
    </svg>
  );
}
