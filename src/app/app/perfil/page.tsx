import type { Metadata } from "next";
import { requireUser } from "@/auth/session";
import { deleteAccount, logoutEverywhere } from "@/actions/profile";
import { Button, PageHeader, Panel } from "@/components/ui";
import { ProfileForm } from "./profile-form";
import { PasswordForm } from "./password-form";
import { hasPassword } from "@/auth/users";

export const metadata: Metadata = { title: "Perfil" };

export default async function PerfilPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const user = await requireUser("/app/perfil");
  const { error } = await searchParams;
  return (
    <div className="space-y-6">
      <PageHeader title="Perfil y cuenta" description={user.email} />
      <Panel>
        <h2 className="mb-4 text-xl font-semibold">Datos personales</h2>
        <ProfileForm name={user.name ?? ""} weeklyHours={user.weeklyHours} />
      </Panel>
      <Panel>
        <h2 className="text-xl font-semibold">Contraseña</h2>
        <p className="mt-1 text-ink-2">Por ahora no hay recuperación por email: guárdala en tu gestor de contraseñas.</p>
        <PasswordForm hasPassword={await hasPassword(user.id)} />
      </Panel>
      <Panel>
        <h2 className="text-xl font-semibold">Seguridad</h2>
        <p className="mt-1 text-ink-2">Cierra la sesión en todos tus dispositivos si perdiste uno o usaste un equipo compartido.</p>
        <form action={logoutEverywhere} className="mt-4">
          <Button variant="secondary">Cerrar sesión en todos los dispositivos</Button>
        </form>
      </Panel>
      <Panel>
        <h2 className="text-xl font-semibold">Tus datos</h2>
        <p className="mt-1 text-ink-2">Descarga en JSON todo lo que Forja guarda sobre ti.</p>
        <a href="/api/me/export" className="mt-4 inline-flex h-11 items-center rounded-lg border border-line px-4 font-semibold hover:border-ink-2">Descargar mis datos</a>
      </Panel>
      <Panel className="border-danger/40">
        <h2 className="text-xl font-semibold text-danger">Eliminar cuenta</h2>
        <p className="mt-1 text-ink-2">Se borran tu progreso, planes y evaluaciones de forma permanente. Escribe tu email para confirmar.</p>
        <form action={deleteAccount} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1 sm:max-w-sm">
            <label htmlFor="confirm" className="mb-1.5 block text-sm font-semibold">Tu email</label>
            <input id="confirm" name="confirm" type="email" required autoComplete="off" placeholder={user.email} aria-invalid={error === "confirm"} className="h-11 w-full rounded-lg border border-line bg-bg px-3 outline-none focus:border-danger" />
            {error === "confirm" && <p role="alert" className="mt-1 text-sm text-danger">El email no coincide.</p>}
          </div>
          <Button variant="danger">Eliminar mi cuenta</Button>
        </form>
      </Panel>
    </div>
  );
}
