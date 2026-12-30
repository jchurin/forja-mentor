/**
 * Mide si la respuesta correcta de los quiz de las lecciones se delata por ser la opción más larga.
 * Uso: npx tsx scripts/check-option-lengths.mts [ruta...] [--list]
 *   sin rutas: resumen de todas; con --list: cada pregunta marcada, con su lección.
 */
import { tracks } from "../src/content/index.ts";

export const LONGEST_MAX_SHARE = 0.4; // al azar sería ~33% con 3 opciones
export const STANDOUT_RATIO = 1.25; // la correcta no debería superar en más de 25% a la distractora más larga

type Check = { question: string; options: string[]; answer: number };
export function flags(c: Check) {
  const right = c.options[c.answer]!.length;
  const others = c.options.filter((_, i) => i !== c.answer).map((o) => o.length);
  const maxOther = Math.max(...others);
  return { longest: right > maxOther, standout: right > maxOther * STANDOUT_RATIO };
}

export function trackStats(slug: string) {
  const t = tracks.find((x) => x.slug === slug);
  if (!t) throw new Error(`no existe la ruta ${slug}`);
  const items: { lesson: string; question: string; longest: boolean; standout: boolean }[] = [];
  for (const l of t.lessons) for (const b of l.blocks) if (b.type === "check") items.push({ lesson: l.slug, question: b.question, ...flags(b) });
  return { slug, total: items.length, longest: items.filter((i) => i.longest).length, standout: items.filter((i) => i.standout).length, items };
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  const args = process.argv.slice(2);
  const list = args.includes("--list");
  const slugs = args.filter((a) => !a.startsWith("--"));
  const rows = (slugs.length ? slugs : tracks.map((t) => t.slug)).map(trackStats).filter((r) => r.total > 0);
  let total = 0, longest = 0, standout = 0, failing = 0;
  for (const r of rows) {
    total += r.total; longest += r.longest; standout += r.standout;
    const share = r.longest / r.total;
    const ok = share <= LONGEST_MAX_SHARE && r.standout === 0;
    if (!ok) failing++;
    console.log(`${ok ? "ok " : "MAL"} ${r.slug.padEnd(28)} ${String(r.total).padStart(3)} checks  más larga ${(share * 100).toFixed(0).padStart(3)}%  sobresale ${r.standout}`);
    if (list) for (const i of r.items.filter((x) => x.longest)) console.log(`      ${i.standout ? "!!" : "  "} ${i.lesson}: ${i.question.slice(0, 90)}`);
  }
  console.log(`\nTOTAL ${total} checks · la correcta es la más larga en ${longest} (${((longest / total) * 100).toFixed(1)}%) · sobresale en ${standout} · rutas a corregir: ${failing}`);
}
