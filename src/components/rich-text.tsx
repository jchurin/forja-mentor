import type { Block, DiagramNode } from "@/content/types";
import { Inline } from "./inline";
import { InlineCheck } from "./inline-check";

export { Inline } from "./inline";

const calloutStyles = {
  tip: { cls: "border-success/40 bg-success/10", label: "Consejo" },
  warning: { cls: "border-ember/50 bg-ember-soft", label: "Atención" },
  info: { cls: "border-accent/40 bg-accent-soft", label: "Nota" },
  analogy: { cls: "border-ember/60 bg-ember-soft/60", label: "Piénsalo así" },
};

function Flow({ nodes }: { nodes: DiagramNode[] }) {
  return (
    <ol className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
      {nodes.map((n, i) => (
        <li key={i} className="flex flex-col items-center gap-2 sm:flex-1 sm:flex-row">
          <div className={`w-full rounded-xl border px-3 py-3 text-center ${n.highlight ? "border-ember bg-ember-soft" : "border-line bg-surface"}`}>
            <p className="text-sm font-semibold leading-snug">{n.label}</p>
            {n.sub && <p className="mt-0.5 text-xs text-ink-2">{n.sub}</p>}
          </div>
          {i < nodes.length - 1 && (
            <span aria-hidden="true" className="text-lg text-steel sm:shrink-0">
              <span className="sm:hidden">↓</span>
              <span className="hidden sm:inline">→</span>
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

function Nested({ node, depth = 0 }: { node: DiagramNode; depth?: number }) {
  const tones = ["border-steel/60 bg-surface", "border-accent/40 bg-accent-soft/40", "border-line bg-bg", "border-line bg-surface"];
  return (
    <div className={`rounded-xl border-2 border-dashed p-3 ${node.highlight ? "border-ember bg-ember-soft/50" : tones[depth % tones.length]}`}>
      <p className="text-sm font-bold leading-snug">{node.label}</p>
      {node.sub && <p className="text-xs text-ink-2">{node.sub}</p>}
      {node.children && node.children.length > 0 && (
        <ul className={`mt-2 grid gap-2 ${node.children.length >= 3 ? "sm:grid-cols-3" : node.children.length === 2 ? "sm:grid-cols-2" : ""}`}>
          {node.children.map((c, i) => (
            <li key={i}>
              <Nested node={c} depth={depth + 1} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function LessonBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-forja">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i}><Inline text={b.text} /></h2>;
          case "p":
            return <p key={i}><Inline text={b.text} /></p>;
          case "list": {
            const L = b.ordered ? "ol" : "ul";
            return (
              <L key={i}>
                {b.items.map((it, j) => (
                  <li key={j}><Inline text={it} /></li>
                ))}
              </L>
            );
          }
          case "code":
            return (
              <figure key={i} className="my-5">
                <div className="overflow-hidden rounded-xl border border-line bg-[#0f1729] text-[#e6ebf5]">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-[#9ca8c1]">
                    <span>{b.lang}</span>
                  </div>
                  <pre className="overflow-x-auto p-4 text-[0.85rem] leading-relaxed" tabIndex={0} aria-label={`Código ${b.lang}`}>
                    <code>{b.code.replace(/^\n+|\s+$/g, "")}</code>
                  </pre>
                </div>
                {b.caption && <figcaption className="mt-2 text-sm text-ink-2">{b.caption}</figcaption>}
              </figure>
            );
          case "term":
            return (
              <dl key={i} className="my-5 rounded-xl border border-line bg-surface px-4 py-3">
                <dt className="text-xs font-bold text-ink-2">Palabra nueva</dt>
                <dd className="m-0 mt-1">
                  <strong className="font-display text-base">{b.term}</strong>
                  <span className="text-ink-2">: </span>
                  <Inline text={b.definition} />
                </dd>
              </dl>
            );
          case "check":
            return <InlineCheck key={i} question={b.question} options={b.options} answer={b.answer} explanation={b.explanation} />;
          case "try":
            return (
              <aside key={i} className="my-6 rounded-2xl border border-line bg-surface p-5" aria-label="Pruébalo">
                <p className="mb-1 text-xs font-bold text-ink-2">Pruébalo</p>
                <p className="m-0"><Inline text={b.prompt} /></p>
                <details className="mt-3">
                  <summary className="cursor-pointer text-sm font-semibold text-accent">Ver una respuesta posible</summary>
                  <p className="mt-2 text-ink-2"><Inline text={b.answer} /></p>
                </details>
              </aside>
            );
          case "compare":
            return (
              <div key={i} className="my-6 overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label={b.caption}>
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <caption className="bg-surface-2 px-4 py-2 text-left font-semibold">{b.caption}</caption>
                  <thead>
                    <tr className="border-b border-line">
                      <th scope="col" className="px-4 py-2"><span className="sr-only">Aspecto</span></th>
                      {b.columns.map((c) => <th key={c} scope="col" className="px-4 py-2 font-semibold">{c}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r) => (
                      <tr key={r.label} className="border-b border-line/60 last:border-0">
                        <th scope="row" className="px-4 py-2 font-medium text-ink-2">{r.label}</th>
                        {r.values.map((v, j) => <td key={j} className="px-4 py-2"><Inline text={v} /></td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "diagram":
            return (
              <figure key={i} className="my-6 rounded-2xl border border-line bg-surface-2/50 p-4">
                {b.layout === "flow" ? <Flow nodes={b.nodes} /> : <Nested node={b.root} />}
                <figcaption className="mt-3 text-sm text-ink-2"><Inline text={b.caption} /></figcaption>
              </figure>
            );
          case "callout": {
            const s = calloutStyles[b.tone];
            return (
              <aside key={i} className={`my-5 rounded-xl border-l-4 p-4 ${s.cls}`} aria-label={s.label}>
                <p className="mb-1 text-sm font-bold">{s.label}</p>
                <p className="m-0"><Inline text={b.text} /></p>
              </aside>
            );
          }
        }
      })}
    </div>
  );
}
