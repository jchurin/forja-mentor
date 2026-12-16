"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestMagicLink, type MagicLinkState } from "../actions";
import { Button, buttonClass } from "@/components/ui";

const initial: MagicLinkState = { status: "idle" };

export function LoginForm({ next, googleEnabled, devMailbox }: { next: string; googleEnabled: boolean; devMailbox: boolean }) {
  const [state, action, pending] = useActionState(requestMagicLink, initial);

  if (state.status === "sent") {
    return (
      <div className="mt-6" role="status">
        <div className="rounded-2xl bg-accent-soft p-5">
          <p className="font-semibold">Revisa tu email</p>
          <p className="mt-1 text-sm text-ink-2">
            Si <strong className="text-ink">{state.email}</strong> es correcto, te enviamos un enlace para entrar. Vence en 15 minutos.
          </p>
        </div>
        {devMailbox && (
          <p className="mt-4 text-sm text-ink-2">
            Entorno de desarrollo: abre la <Link className="font-semibold text-accent hover:underline" href="/dev/mailbox">bandeja local</Link> para ver el enlace.
          </p>
        )}
        <form action={action} className="mt-4">
          <input type="hidden" name="email" value={state.email} />
          <input type="hidden" name="next" value={next} />
          <button type="submit" disabled={pending} className="text-sm font-semibold text-accent hover:underline disabled:opacity-50">
            {pending ? "Reenviando…" : "Reenviar enlace"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-5">
      {googleEnabled ? (
        <a href={`/api/auth/google?next=${encodeURIComponent(next)}`} className={buttonClass("secondary", "lg", "w-full")}>
          <GoogleIcon />
          Continuar con Google
        </a>
      ) : (
        <div>
          <span aria-disabled="true" className={buttonClass("secondary", "lg", "w-full cursor-not-allowed opacity-60")}>
            <GoogleIcon />
            Continuar con Google
          </span>
          <p className="mt-1.5 text-xs text-ink-2">Configura GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET para habilitarlo.</p>
        </div>
      )}
      <div className="flex items-center gap-3 text-sm text-ink-2" aria-hidden="true">
        <span className="h-px flex-1 bg-line" />o con tu email<span className="h-px flex-1 bg-line" />
      </div>
      <form action={action} noValidate>
        <input type="hidden" name="next" value={next} />
        <label htmlFor="email" className="mb-1.5 block font-semibold">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="tu@email.com"
          aria-invalid={state.status === "error"}
          aria-describedby={state.status === "error" ? "email-error" : undefined}
          className="h-12 w-full rounded-lg border border-line bg-bg px-4 text-base outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
        />
        {state.status === "error" && (
          <p id="email-error" role="alert" className="mt-2 text-sm text-danger">{state.message}</p>
        )}
        <Button type="submit" size="lg" className="mt-4 w-full" disabled={pending}>
          {pending ? "Enviando…" : "Enviarme un enlace mágico"}
        </Button>
      </form>
      <p className="text-xs text-ink-2">
        Al continuar aceptas los <Link href="/terminos" className="underline">términos</Link> y la{" "}
        <Link href="/privacidad" className="underline">política de privacidad</Link>.
      </p>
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
