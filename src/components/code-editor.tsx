"use client";

import { useEffect, useRef } from "react";
import type { Extension } from "@codemirror/state";
import type { EditorView } from "@codemirror/view";

/** Carga perezosa del soporte de cada lenguaje: el bundle inicial no incluye 15 gramáticas. */
async function languageExtension(lang: string): Promise<Extension[]> {
  const legacy = async (pick: (m: typeof import("@codemirror/legacy-modes/mode/clike")) => unknown) => {
    const [{ StreamLanguage }, m] = await Promise.all([import("@codemirror/language"), import("@codemirror/legacy-modes/mode/clike")]);
    return [StreamLanguage.define(pick(m) as never)];
  };
  switch (lang) {
    case "javascript": return [(await import("@codemirror/lang-javascript")).javascript()];
    case "typescript": return [(await import("@codemirror/lang-javascript")).javascript({ typescript: true })];
    case "python": return [(await import("@codemirror/lang-python")).python()];
    case "java": return [(await import("@codemirror/lang-java")).java()];
    case "c":
    case "cpp": return [(await import("@codemirror/lang-cpp")).cpp()];
    case "rust": return [(await import("@codemirror/lang-rust")).rust()];
    case "php": return [(await import("@codemirror/lang-php")).php({ plain: false })];
    case "go": return [(await import("@codemirror/lang-go")).go()];
    case "html": return [(await import("@codemirror/lang-html")).html()];
    case "css": return [(await import("@codemirror/lang-css")).css()];
    case "json": return [(await import("@codemirror/lang-json")).json()];
    case "yaml": return [(await import("@codemirror/lang-yaml")).yaml()];
    case "sql": {
      const m = await import("@codemirror/lang-sql");
      return [m.sql({ dialect: m.SQLite })];
    }
    case "csharp": return legacy((m) => m.csharp);
    case "kotlin": return legacy((m) => m.kotlin);
    case "dart": return legacy((m) => m.dart);
    case "ruby": {
      const [{ StreamLanguage }, { ruby }] = await Promise.all([import("@codemirror/language"), import("@codemirror/legacy-modes/mode/ruby")]);
      return [StreamLanguage.define(ruby)];
    }
    case "swift": {
      const [{ StreamLanguage }, { swift }] = await Promise.all([import("@codemirror/language"), import("@codemirror/legacy-modes/mode/swift")]);
      return [StreamLanguage.define(swift)];
    }
    case "cobol": {
      const [{ StreamLanguage }, { cobol }] = await Promise.all([import("@codemirror/language"), import("@codemirror/legacy-modes/mode/cobol")]);
      return [StreamLanguage.define(cobol)];
    }
    case "bash": {
      const [{ StreamLanguage }, { shell }] = await Promise.all([import("@codemirror/language"), import("@codemirror/legacy-modes/mode/shell")]);
      return [StreamLanguage.define(shell)];
    }
    case "dockerfile": {
      const [{ StreamLanguage }, { dockerFile }] = await Promise.all([import("@codemirror/language"), import("@codemirror/legacy-modes/mode/dockerfile")]);
      return [StreamLanguage.define(dockerFile)];
    }
    case "hcl": {
      const [{ StreamLanguage }, { toml }] = await Promise.all([import("@codemirror/language"), import("@codemirror/legacy-modes/mode/toml")]);
      return [StreamLanguage.define(toml)];
    }
    default: return [];
  }
}

export interface CodeEditorHandle {
  getValue: () => string;
  setValue: (v: string) => void;
}

export function CodeEditor({
  value,
  language,
  onChange,
  onRun,
  onSubmit,
  label,
  handleRef,
}: {
  value: string;
  language: string;
  onChange: (v: string) => void;
  onRun?: () => void;
  onSubmit?: () => void;
  label: string;
  handleRef?: React.RefObject<CodeEditorHandle | null>;
}) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const cb = useRef({ onChange, onRun, onSubmit });
  cb.current = { onChange, onRun, onSubmit };

  useEffect(() => {
    let destroyed = false;
    (async () => {
      const [{ EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection }, { EditorState }, cmds, lang, langExt] = await Promise.all([
        import("@codemirror/view"),
        import("@codemirror/state"),
        import("@codemirror/commands"),
        import("@codemirror/language"),
        languageExtension(language),
      ]);
      if (destroyed || !host.current) return;
      const theme = EditorView.theme({
        "&": { fontSize: "14px", height: "100%", backgroundColor: "#0f1729", color: "#e6ebf5" },
        ".cm-content": { fontFamily: "var(--font-mono)", caretColor: "#ffb627", padding: "12px 0" },
        ".cm-gutters": { backgroundColor: "#0f1729", color: "#6b7894", border: "none" },
        ".cm-activeLine": { backgroundColor: "#ffffff0a" },
        ".cm-activeLineGutter": { backgroundColor: "#ffffff0a" },
        "&.cm-focused": { outline: "2px solid var(--accent)" },
        ".cm-selectionBackground, &.cm-focused .cm-selectionBackground": { backgroundColor: "#3b4a7a !important" },
        ".cm-cursor": { borderLeftColor: "#ffb627" },
        ".cm-scroller": { overflow: "auto" },
      }, { dark: true });
      const state = EditorState.create({
        doc: value,
        extensions: [
          lineNumbers(),
          highlightActiveLine(),
          highlightActiveLineGutter(),
          drawSelection(),
          cmds.history(),
          lang.indentOnInput(),
          lang.bracketMatching(),
          lang.syntaxHighlighting(lang.defaultHighlightStyle, { fallback: true }),
          EditorState.tabSize.of(4),
          keymap.of([
            { key: "Mod-Enter", run: () => (cb.current.onRun?.(), true) },
            { key: "Mod-Shift-Enter", run: () => (cb.current.onSubmit?.(), true) },
            cmds.indentWithTab,
            ...cmds.defaultKeymap,
            ...cmds.historyKeymap,
          ]),
          EditorView.updateListener.of((u) => {
            if (u.docChanged) cb.current.onChange(u.state.doc.toString());
          }),
          EditorView.contentAttributes.of({ "aria-label": label, spellcheck: "false", autocorrect: "off", autocapitalize: "off" }),
          theme,
          ...langExt,
        ],
      });
      view.current = new EditorView({ state, parent: host.current });
      if (handleRef) {
        handleRef.current = {
          getValue: () => view.current?.state.doc.toString() ?? "",
          setValue: (v) => view.current?.dispatch({ changes: { from: 0, to: view.current.state.doc.length, insert: v } }),
        };
      }
    })();
    return () => {
      destroyed = true;
      view.current?.destroy();
      view.current = null;
    };
    // El editor se crea una vez por lenguaje; el contenido se controla vía handleRef.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  return (
    <div
      ref={host}
      className="h-full min-h-[320px] overflow-hidden rounded-xl border border-line bg-[#0f1729]"
      data-testid="code-editor"
    />
  );
}
