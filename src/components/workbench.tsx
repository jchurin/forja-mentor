"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PublicExercise } from "@/content/exercise-types";
import type { RunResult, TestResult } from "@/runner/types";
import { CodeEditor, type CodeEditorHandle } from "./code-editor";
import { Button, buttonClass } from "./ui";

type SubmitResult = RunResult & { accepted?: boolean; firstSolve?: boolean; xp?: number };

const statusLabel: Record<TestResult["status"], string> = {
  ok: "Correcto",
  wrong: "Salida incorrecta",
  error: "Error de ejecución",
  timeout: "Tiempo excedido",
  compile_error: "No compila",
  unavailable: "No disponible",
};

function draftKey(id: string) {
  return `forja:draft:${id}`;
}
function loadDraft(id: string): string | null {
  try {
    return window.localStorage.getItem(draftKey(id));
  } catch {
    return null;
  }
}
function saveDraft(id: string, code: string) {
  try {
    window.localStorage.setItem(draftKey(id), code);
  } catch {
    /* almacenamiento no disponible */
  }
}

export function Workbench({
  exercise,
  signedIn,
  solved,
  languageLabel,
  loginHref,
}: {
  exercise: PublicExercise;
  signedIn: boolean;
  solved: boolean;
  languageLabel: string;
  loginHref: string;
}) {
  const [code, setCode] = useState(exercise.starterCode);
  const [busy, setBusy] = useState<null | "run" | "submit">(null);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [lastMode, setLastMode] = useState<"run" | "submit" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSolved, setSolved] = useState(solved);
  const [confirmReset, setConfirmReset] = useState(false);
  const editor = useRef<CodeEditorHandle | null>(null);
  const codeRef = useRef(code);
  codeRef.current = code;

  useEffect(() => {
    const d = loadDraft(exercise.id);
    if (d && d !== exercise.starterCode) {
      setCode(d);
      // espera a que el editor esté montado
      const t = setTimeout(() => editor.current?.setValue(d), 50);
      return () => clearTimeout(t);
    }
  }, [exercise.id, exercise.starterCode]);

  useEffect(() => {
    const t = setTimeout(() => saveDraft(exercise.id, code), 400);
    return () => clearTimeout(t);
  }, [code, exercise.id]);

  const execute = useCallback(
    async (mode: "run" | "submit") => {
      if (!signedIn || busy) return;
      setBusy(mode);
      setError(null);
      try {
        const res = await fetch(`/api/exercises/${encodeURIComponent(exercise.id)}/${mode}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: editor.current?.getValue() ?? codeRef.current }),
          credentials: "same-origin",
        });
        const data = (await res.json().catch(() => null)) as (SubmitResult & { error?: string }) | null;
        if (!res.ok || !data || data.error) {
          setError(data?.error ?? "No pudimos ejecutar tu código.");
          setResult(null);
        } else {
          setResult(data);
          setLastMode(mode);
          if (data.accepted) setSolved(true);
        }
      } catch {
        setError("Sin conexión con el servidor. Revisa tu red e intenta de nuevo.");
      } finally {
        setBusy(null);
      }
    },
    [busy, exercise.id, signedIn],
  );

  const reset = () => {
    editor.current?.setValue(exercise.starterCode);
    setCode(exercise.starterCode);
    setConfirmReset(false);
    setResult(null);
  };

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-ink-2">
          <span className="font-semibold text-ink">{languageLabel}</span>
          {isSolved && <span className="ml-2 rounded-full bg-success/15 px-2 py-0.5 text-xs font-bold text-success">Resuelto</span>}
        </p>
        <div className="flex items-center gap-2">
          {confirmReset ? (
            <>
              <span className="text-sm">¿Descartar tus cambios?</span>
              <Button size="sm" variant="danger" onClick={reset}>Sí, restablecer</Button>
              <Button size="sm" variant="ghost" onClick={() => setConfirmReset(false)}>Cancelar</Button>
            </>
          ) : (
            <Button size="sm" variant="ghost" onClick={() => setConfirmReset(true)}>Restablecer código</Button>
          )}
        </div>
      </div>

      <div className="h-[55vh] min-h-[320px] lg:h-[520px]">
        <CodeEditor
          value={code}
          language={exercise.language}
          onChange={setCode}
          onRun={() => execute("run")}
          onSubmit={() => execute("submit")}
          label={`Editor de código (${languageLabel}). Ctrl o Cmd + Enter ejecuta los tests.`}
          handleRef={editor}
        />
      </div>
      <p className="text-xs text-ink-2">
        <kbd className="rounded border border-line px-1">Ctrl/⌘ + Enter</kbd> ejecuta los tests ·{" "}
        <kbd className="rounded border border-line px-1">Ctrl/⌘ + Shift + Enter</kbd> envía · <kbd className="rounded border border-line px-1">Esc</kbd> y luego{" "}
        <kbd className="rounded border border-line px-1">Tab</kbd> sale del editor
      </p>

      {signedIn ? (
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button variant="secondary" size="lg" onClick={() => execute("run")} disabled={busy !== null} aria-busy={busy === "run"}>
            {busy === "run" ? "Ejecutando…" : "Ejecutar tests"}
          </Button>
          <Button size="lg" onClick={() => execute("submit")} disabled={busy !== null} aria-busy={busy === "submit"}>
            {busy === "submit" ? "Evaluando…" : "Enviar solución"}
          </Button>
        </div>
      ) : (
        <div className="rounded-xl bg-surface-2 p-4">
          <p className="text-sm">Para ejecutar tu código y validar la solución necesitas una cuenta gratuita.</p>
          <Link href={loginHref} className={buttonClass("primary", "md", "mt-3")}>Entrar para ejecutar</Link>
        </div>
      )}

      <section aria-live="polite" aria-label="Resultados" data-testid="run-results">
        {error && <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 p-3 text-sm">{error}</p>}
        {result?.unavailable && <p role="alert" className="rounded-xl border border-ember/50 bg-ember-soft p-3 text-sm">{result.unavailable}</p>}
        {result && !result.unavailable && (
          <div className="space-y-3">
            {lastMode === "submit" && (
              <div className={`rounded-xl p-4 ${result.accepted ? "bg-success/15" : "bg-danger/10"}`} data-testid="submit-verdict">
                <p className="font-display text-lg font-bold">
                  {result.accepted ? "¡Solución aceptada!" : "Solución rechazada"}
                </p>
                <p className="text-sm text-ink-2">
                  {result.accepted
                    ? result.firstSolve
                      ? `Pasaste todos los tests, incluidos los ocultos. +${result.xp} XP`
                      : "Pasaste todos los tests otra vez."
                    : "Algún test (visible u oculto) no pasó. Revisa los casos borde."}
                </p>
              </div>
            )}
            <p className="font-semibold" data-testid="run-summary">
              {result.passed} de {result.total} tests correctos
            </p>
            {result.compileError && (
              <div>
                <p className="mb-1 text-sm font-semibold text-danger">Error de compilación</p>
                <pre className="max-h-64 overflow-auto rounded-xl bg-[#0f1729] p-3 text-xs text-[#ffb4b4]">{result.compileError}</pre>
              </div>
            )}
            <ul className="space-y-2">
              {result.results.map((r, i) => (
                <li key={i}>
                  <details className="rounded-xl border border-line bg-surface" open={!r.passed && !r.hidden && i < 2}>
                    <summary className="flex cursor-pointer items-center gap-3 px-4 py-3">
                      <span aria-hidden="true" className={`font-bold ${r.passed ? "text-success" : "text-danger"}`}>{r.passed ? "✓" : "✗"}</span>
                      <span className="flex-1 text-sm font-medium">{r.name}</span>
                      <span className="text-xs text-ink-2">{r.hidden ? (r.passed ? "Oculto · correcto" : `Oculto · ${statusLabel[r.status].toLowerCase()}`) : statusLabel[r.status]}</span>
                    </summary>
                    {!r.hidden && (
                      <div className="grid gap-3 border-t border-line p-4 text-xs sm:grid-cols-2">
                        {r.input !== undefined && <Out label="Entrada" text={r.input} />}
                        {r.expected !== undefined && <Out label="Esperado" text={r.expected} />}
                        {r.actual !== undefined && <Out label="Obtenido" text={r.actual} />}
                        {r.stdout && <Out label="Consola" text={r.stdout} />}
                        {r.error && <Out label="Mensaje" text={r.error} tone="error" />}
                      </div>
                    )}
                  </details>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}

function Out({ label, text, tone }: { label: string; text: string; tone?: "error" }) {
  return (
    <div className="min-w-0">
      <p className="mb-1 font-semibold text-ink-2">{label}</p>
      <pre className={`max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-surface-2 p-2 font-mono ${tone === "error" ? "text-danger" : ""}`}>{text || "(vacío)"}</pre>
    </div>
  );
}
