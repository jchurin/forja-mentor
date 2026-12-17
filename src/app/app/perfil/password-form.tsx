"use client";

import { useActionState } from "react";
import { changePassword, type PasswordState } from "@/actions/profile";
import { Button } from "@/components/ui";
import { PasswordField } from "@/components/password-field";

export function PasswordForm({ hasPassword }: { hasPassword: boolean }) {
  const [state, action, pending] = useActionState<PasswordState, FormData>(changePassword, {});
  return (
    <form action={action} noValidate className="mt-4 max-w-sm space-y-4">
      {hasPassword && (
        <PasswordField id="current" name="current" label="Contraseña actual" autoComplete="current-password"
          error={state.field === "current" ? state.error : undefined} />
      )}
      <PasswordField id="new-password" label={hasPassword ? "Contraseña nueva" : "Contraseña"} autoComplete="new-password" minLength={10}
        hint="Al menos 10 caracteres." error={state.field === "password" ? state.error : undefined} />
      {state.error && !state.field && <p role="alert" className="text-sm text-danger">{state.error}</p>}
      {state.ok && <p role="status" className="text-sm font-semibold text-success">Listo: tu contraseña cambió y cerramos las demás sesiones.</p>}
      <Button type="submit" variant="secondary" disabled={pending}>{pending ? "Guardando…" : hasPassword ? "Cambiar contraseña" : "Crear contraseña"}</Button>
    </form>
  );
}
