import type { Metadata } from "next";
import { requireUser } from "@/auth/session";
import { deleteAccount, logoutEverywhere, setPublicProfile } from "@/actions/profile";
import { setLeagueOptOut } from "@/actions/game";
import { CopyLink } from "./copy-link";
import { site } from "@/lib/site";
import { Donate } from "@/components/donate";
import { Button, PageHeader, Panel } from "@/components/ui";
import { ProfileForm } from "./profile-form";
import { PasswordForm } from "./password-form";
import { hasPassword } from "@/auth/users";
import { remainingRecoveryCodes } from "@/auth/recovery";
import { RecoveryCodes } from "./recovery-codes";
import { isAdmin } from "@/server/admin";
import Link from "next/link";

export const metadata: Metadata = { title: "Perfil" };

export default async function PerfilPage({ searchParams }: { searchParams: Promise<{ error?: string; recuperada?: string }> }) {
  const user = await requireUser("/app/perfil");
  const { error, recuperada } = await searchParams;
  const withPassword = await hasPassword(user.id);
  return (
    <div className="space-y-6">
      <PageHeader title="Perfil y cuenta" description={user.email} />
      {isAdmin(user) && (
        <Link href="/app/admin" className="inline-flex h-11 items-center rounded-lg border border-line px-4 font-semibold hover:border-ink-2">Abrir el panel interno</Link>
      )}
      <Panel>
        <h2 className="mb-4 text-xl font-semibold">Datos personales</h2>
        <ProfileForm name={user.name ?? ""} weeklyHours={user.weeklyHours} />
      </Panel>
      <Panel>
        <h2 className="text-xl font-semibold">Contraseña</h2>
        <p className="mt-1 text-ink-2">Guárdala en tu gestor de contraseñas. Si la olvidas, entra con un código de recuperación.</p>
        <PasswordForm hasPassword={withPassword} />
      </Panel>
      <Panel id="recuperacion">
        <h2 className="text-xl font-semibold">Códigos de recuperación</h2>
        {recuperada && (
          <p role="status" className="mt-3 rounded-xl border border-success/40 bg-success/10 p-3 text-sm">
            Recuperaste tu cuenta y cerramos las demás sesiones. Usaste uno de tus códigos: si te quedan pocos, genera nuevos.
          </p>
        )}
        <p className="mt-1 text-ink-2">
          Forja no manda emails. Si olvidas tu contraseña, uno de estos códigos te deja crear una nueva. Cada código sirve una vez.
        </p>
        <RecoveryCodes remaining={await remainingRecoveryCodes(user.id)} hasPassword={withPassword} />
      </Panel>
      <Panel id="ligas">
        <h2 className="text-xl font-semibold">Ligas semanales</h2>
        <p className="mt-1 text-ink-2">
          {user.leagueOptOut
            ? "No participas de las ligas. Tu XP y tu racha siguen igual."
            : "Compites por XP con hasta 30 personas por semana. Ellas ven tu nombre corto (nombre e inicial) y tu XP de la semana."}
        </p>
        <form action={setLeagueOptOut} className="mt-4">
          <input type="hidden" name="out" value={user.leagueOptOut ? "0" : "1"} />
          <Button variant="secondary">{user.leagueOptOut ? "Volver a participar" : "No participar de las ligas"}</Button>
        </form>
      </Panel>
      <Panel id="publico">
        <h2 className="text-xl font-semibold">Perfil público</h2>
        <p className="mt-1 text-ink-2">
          Comparte tus insignias con un enlace. Muestra tu nombre y tus insignias; nada más (ni tu email ni tu actividad). No aparece en buscadores.
        </p>
        {user.publicId && <CopyLink url={`${site.url}/p/${user.publicId}`} />}
        <form action={setPublicProfile} className="mt-4">
          <input type="hidden" name="public" value={user.publicId ? "0" : "1"} />
          <Button variant="secondary">{user.publicId ? "Hacer privado" : "Crear mi enlace público"}</Button>
        </form>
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
      <Donate />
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
