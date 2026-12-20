"use client";

import { useActionState } from "react";
import { recoverAccount, type RecoverState } from "../actions";
import { Button } from "@/components/ui";
import { EmailField, PasswordField } from "@/components/password-field";

const initial: RecoverState = { status: "idle" };

export function RecoverForm() {
  const [state, action, pending] = useActionState(recoverAccount, initial);
  const error = state.status === "error" ? state : null;
  return (
    <form action={action} noValidate className="mt-6 space-y-4">
      {error && !error.field && <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 p-3 text-sm">{error.message}</p>}
      <EmailField key={`e-${state.email ?? ""}`} defaultValue={state.email} error={error?.field === "email" ? error.message : undefined} />
      <div>
        <label htmlFor="code" className="mb-1.5 block font-semibold">Código de recuperación</label>
        <input
          id="code"
          name="code"
          required
          maxLength={64}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="ABCD-EFGH-JKMN-PQRS"
          aria-invalid={error?.field === "code" ? true : undefined}
          aria-describedby={error?.field === "code" ? "code-error" : undefined}
          className="h-12 w-full rounded-lg border border-line bg-bg px-4 font-mono text-base tracking-wider outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
        />
        {error?.field === "code" && <p id="code-error" role="alert" className="mt-2 text-sm text-danger">{error.message}</p>}
      </div>
      <PasswordField id="password" label="Contraseña nueva" autoComplete="new-password" minLength={10}
        hint="Al menos 10 caracteres." error={error?.field === "password" ? error.message : undefined} />
      <Button type="submit" size="lg" className="w-full" disabled={pending}>{pending ? "Comprobando…" : "Cambiar contraseña y entrar"}</Button>
    </form>
  );
}
