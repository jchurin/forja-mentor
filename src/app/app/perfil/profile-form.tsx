"use client";

import { useActionState } from "react";
import { updateProfile, type ProfileState } from "@/actions/profile";
import { Button } from "@/components/ui";

export function ProfileForm({ name, weeklyHours }: { name: string; weeklyHours: number | null }) {
  const [state, action, pending] = useActionState<ProfileState, FormData>(updateProfile, {});
  return (
    <form action={action} className="grid gap-4 sm:max-w-md">
      <div>
        <label htmlFor="name" className="mb-1.5 block font-semibold">Nombre</label>
        <input id="name" name="name" defaultValue={name} maxLength={60} autoComplete="name" className="h-11 w-full rounded-lg border border-line bg-bg px-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30" />
      </div>
      <div>
        <label htmlFor="weeklyHours" className="mb-1.5 block font-semibold">Horas por semana para estudiar</label>
        <input id="weeklyHours" name="weeklyHours" type="number" min={1} max={60} defaultValue={weeklyHours ?? ""} className="h-11 w-32 rounded-lg border border-line bg-bg px-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30" />
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={pending}>{pending ? "Guardando…" : "Guardar cambios"}</Button>
        <p aria-live="polite" className="text-sm">
          {state.ok && <span className="text-success">Cambios guardados</span>}
          {state.error && <span className="text-danger">{state.error}</span>}
        </p>
      </div>
    </form>
  );
}
