import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { earnedBadges, userByPublicId } from "@/server/badges";
import { BadgeGrid } from "@/components/badge-grid";
import { LinkButton } from "@/components/ui";

type Params = { params: Promise<{ id: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const u = await userByPublicId((await params).id);
  if (!u) return { robots: { index: false } };
  const name = u.name?.trim() || "Alguien";
  // Perfiles públicos por enlace: no se indexan en buscadores.
  return { title: `Insignias de ${name}`, description: `Lo que ${name} aprendió en Forja.`, robots: { index: false, follow: false } };
}

export default async function PublicProfile({ params }: Params) {
  const u = await userByPublicId((await params).id);
  if (!u) notFound();
  const badges = await earnedBadges(u.id, u.timeZone);
  const name = u.name?.trim() || "Alguien";
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-sm font-semibold text-ember">Perfil en Forja</p>
      <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Insignias de {name}</h1>
      <p className="mt-2 text-ink-2">
        {badges.length} {badges.length === 1 ? "insignia ganada" : "insignias ganadas"} aprendiendo ingeniería de software, con lecciones, ejercicios con tests y evaluaciones.
      </p>
      <BadgeGrid badges={badges} empty="Todavía no ganó insignias." />
      <div className="mt-10 rounded-2xl bg-surface-2 p-5">
        <p className="font-semibold">Forja es gratis.</p>
        <p className="mt-1 text-ink-2">Aprende a programar y prepárate para tu primer trabajo, a tu ritmo.</p>
        <LinkButton href="/aprender" className="mt-3" size="sm">Ver las rutas</LinkButton>{" "}
        <Link href="/" className="ml-2 text-sm font-semibold text-accent hover:underline">Qué es Forja</Link>
      </div>
    </div>
  );
}
