import type { Badge } from "@/server/badges";

export function BadgeGrid({ badges, empty }: { badges: Badge[]; empty?: string }) {
  if (!badges.length) return <p className="mt-2 text-ink-2">{empty ?? "Todavía no hay insignias."}</p>;
  return (
    <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3" data-testid="badges">
      {badges.map((b) => (
        <li key={b.id} className="flex items-start gap-3 rounded-xl border border-line bg-bg p-3">
          <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ember-soft text-xl">{b.icon}</span>
          <span className="min-w-0">
            <span className="block font-semibold">{b.title}</span>
            <span className="block text-sm text-ink-2">{b.description}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
