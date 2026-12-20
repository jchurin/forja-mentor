"use client";

import { useActionState, useState } from "react";
import { createRecoveryCodes, type RecoveryState } from "@/actions/profile";
import { Button } from "@/components/ui";
import { PasswordField } from "@/components/password-field";

export function RecoveryCodes({ remaining, hasPassword }: { remaining: number; hasPassword: boolean }) {
  const [state, action, pending] = useActionState<RecoveryState, FormData>(createRecoveryCodes, {});
  const [copied, setCopied] = useState(false);
  const text = state.codes?.join("\n") ?? "";

  if (state.codes) {
    return (
      <div className="mt-4 space-y-4" data-testid="recovery-codes">
        <p role="status" className="rounded-xl border border-ember/40 bg-ember-soft p-3 text-sm">
          Guárdalos ahora en tu gestor de contraseñas o imprímelos. <strong>No los vas a volver a ver</strong>, y los códigos anteriores ya no sirven.
        </p>
        <ol className="grid grid-cols-1 gap-2 font-mono text-base sm:grid-cols-2">
          {state.codes.map((c) => (
            <li key={c} className="rounded-lg border border-line bg-bg px-3 py-2 tracking-wider">{c}</li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(text);
                setCopied(true);
              } catch {}
            }}
          >
            {copied ? "Copiados" : "Copiar códigos"}
          </Button>
          <a
            href={`data:text/plain;charset=utf-8,${encodeURIComponent(`Códigos de recuperación de Forja\n\n${text}\n`)}`}
            download="forja-codigos-de-recuperacion.txt"
            className="inline-flex h-11 items-center rounded-lg border border-line px-4 font-semibold hover:border-ink-2"
          >
            Descargar .txt
          </a>
        </div>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="mt-4 max-w-sm space-y-4">
      <p className="text-sm text-ink-2" data-testid="recovery-remaining">
        {remaining > 0 ? `Te quedan ${remaining} ${remaining === 1 ? "código sin usar" : "códigos sin usar"}.` : "Todavía no tienes códigos de recuperación."}
      </p>
      {hasPassword && <PasswordField id="recovery-current" name="current" label="Tu contraseña actual" autoComplete="current-password" />}
      {state.error && <p role="alert" className="text-sm text-danger">{state.error}</p>}
      <Button type="submit" variant={remaining > 0 ? "secondary" : "primary"} disabled={pending}>
        {pending ? "Generando…" : remaining > 0 ? "Generar códigos nuevos" : "Generar mis códigos"}
      </Button>
    </form>
  );
}
