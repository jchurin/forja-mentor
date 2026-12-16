import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { desc } from "drizzle-orm";
import { db, schema } from "@/db";
import { devMailboxEnabled } from "@/lib/env";

export const metadata: Metadata = { title: "Bandeja de desarrollo", robots: { index: false, follow: false } };

/** Solo existe fuera de producción: muestra los magic links cuando no hay SMTP. */
export default async function DevMailbox() {
  if (!devMailboxEnabled) notFound();
  const mails = await db.select().from(schema.devMail).orderBy(desc(schema.devMail.id)).limit(20).all();
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">Bandeja de desarrollo</h1>
      <p className="mt-2 text-ink-2">Solo visible en desarrollo. Configura SMTP_URL para enviar emails reales.</p>
      {mails.length === 0 ? (
        <p className="mt-8 text-ink-2">Todavía no hay emails.</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {mails.map((m) => (
            <li key={m.id} className="rounded-2xl border border-line bg-surface p-4">
              <p className="text-sm text-ink-2">{m.createdAt.toLocaleString("es")} · para {m.to}</p>
              <p className="font-semibold">{m.subject}</p>
              <a href={m.url} className="mt-2 inline-block break-all text-sm font-semibold text-accent hover:underline">Abrir enlace de acceso</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
