import type { ReactNode } from "react";

/** Renderiza marcado inline mínimo (`code`, **negrita**) sin HTML crudo: inmune a XSS. */
export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("`")) {
      const code = tok.slice(1, -1);
      // Código de varias líneas: bloque con su sangría (sigue siendo <code>, válido dentro de <p> y <label>).
      out.push(
        code.includes("\n") ? (
          <code key={k++} className="my-2 block overflow-x-auto whitespace-pre rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm leading-relaxed">{code.replace(/^\n+|\n+$/g, "")}</code>
        ) : (
          <code key={k++}>{code}</code>
        ),
      );
    }
    else out.push(<strong key={k++}>{tok.slice(2, -2)}</strong>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

