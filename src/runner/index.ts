import type { ConfigExercise, Exercise, FunctionExercise, IoExercise, IoTest, Json, SqlExercise, SqlTest } from "@/content/exercise-types";
import { deepEqualJson, normalizeOutput, rowsEqual } from "./compare";
import { buildContext, runCheck } from "./config";
import { dockerImageAvailable, runInDocker, runLocallyTrusted } from "./docker";
import { dockerLanguages } from "./languages";
import { runPythonWasm } from "./python-wasm";
import { runSandboxProcess, SandboxTimeout } from "./sandbox-process";
import type { RunResult, TestResult } from "./types";
import { MAX_CODE_BYTES } from "./types";

export type RunMode = "run" | "submit";
export interface RunOptions {
  /** Solo validador de contenido: ejecuta con toolchains locales (código de confianza). */
  trustedLocal?: boolean;
}

// ── Concurrencia: limita ejecuciones simultáneas para que nadie agote la máquina ──
const MAX_CONCURRENT = Number(process.env.RUNNER_CONCURRENCY ?? 2);
const MAX_QUEUE = Number(process.env.RUNNER_MAX_QUEUE ?? 20);
let active = 0;
const queue: (() => void)[] = [];

export class RunnerBusy extends Error {
  constructor() {
    super("El ejecutor está ocupado. Intenta de nuevo en unos segundos.");
  }
}

async function withSlot<T>(fn: () => Promise<T>): Promise<T> {
  if (active >= MAX_CONCURRENT) {
    if (queue.length >= MAX_QUEUE) throw new RunnerBusy();
    await new Promise<void>((r) => queue.push(r));
  }
  active++;
  try {
    return await fn();
  } finally {
    active--;
    queue.shift()?.();
  }
}

function clip(s: string | undefined, n = 4000) {
  if (s === undefined) return undefined;
  return s.length > n ? s.slice(0, n) + "\n…(recortado)" : s;
}

/** Para tests ocultos se devuelve solo el estado: ni entrada, ni esperado, ni salida, ni errores. */
function shape(r: TestResult): TestResult {
  if (!r.hidden) return { ...r, input: clip(r.input), expected: clip(r.expected), actual: clip(r.actual), stdout: clip(r.stdout), error: clip(r.error) };
  return { name: r.name, hidden: true, passed: r.passed, status: r.status, timeMs: r.timeMs };
}

function summarize(results: TestResult[], extra: Partial<RunResult> = {}): RunResult {
  const shaped = results.map(shape);
  return { passed: shaped.filter((r) => r.passed).length, total: shaped.length, results: shaped, ...extra };
}

export function availability(e: Exercise): Promise<string | null> {
  if (e.kind !== "io" || e.language === "javascript" || e.language === "typescript") return Promise.resolve(null);
  // Python corre en WebAssembly (Pyodide) salvo que se pida Docker explícitamente.
  if (e.language === "python" && process.env.RUNNER_PYTHON !== "docker") return Promise.resolve(null);
  const spec = dockerLanguages[e.language];
  if (!spec) return Promise.resolve(`Lenguaje no soportado: ${e.language}`);
  if (process.env.RUNNER_DOCKER === "0" || ((process.env.VERCEL || process.env.RAILWAY_ENVIRONMENT_NAME) && process.env.RUNNER_DOCKER !== "1"))
    return Promise.resolve(`Los ejercicios de ${spec.label} todavía no se pueden ejecutar en la versión online. Puedes resolverlos con Forja en tu computadora.`);
  return dockerImageAvailable(spec.image).then((ok) =>
    ok ? null : `El entorno de ${spec.label} no está instalado. Inicia Docker y ejecuta "npm run runner:build".`,
  );
}

/** TypeScript → JavaScript (solo elimina tipos; los errores de sintaxis se reportan como compilación). */
async function toJs(e: { language: string }, code: string): Promise<{ js?: string; error?: string }> {
  if (e.language !== "typescript") return { js: code };
  const { transform } = await import("sucrase");
  try {
    return { js: transform(code, { transforms: ["typescript", "imports"], disableESTransforms: true }).code };
  } catch (err) {
    return { error: `Error de sintaxis: ${(err as Error).message.slice(0, 2000)}` };
  }
}

type JsJob = { results: { stdout: string; value?: string | null; error?: string; timeout?: boolean; timeMs: number }[] };

async function runIoOrFunctionJs(e: IoExercise | FunctionExercise, code: string, tests: ({ hidden: boolean } & (IoTest | { name: string; call: string; expected: Json }))[]): Promise<RunResult> {
  const { js, error } = await toJs(e, code);
  if (error || js === undefined) {
    return summarize(tests.map((t) => ({ name: t.name, hidden: t.hidden, passed: false, status: "compile_error" })), { compileError: error });
  }
  const mode = e.kind === "io" ? "io" : "function";
  let job: JsJob;
  try {
    job = await runSandboxProcess<JsJob>(
      "js-sandbox.mjs",
      { mode, code: js, timeoutMs: 2000, memoryMb: 64, tests: tests.map((t) => ("input" in t ? { input: t.input } : { call: (t as { call: string }).call })) },
      2500 * tests.length + 3000,
    );
  } catch (err) {
    const status = err instanceof SandboxTimeout ? "timeout" : "error";
    return summarize(tests.map((t) => ({ name: t.name, hidden: t.hidden, passed: false, status, error: (err as Error).message })));
  }
  const results: TestResult[] = tests.map((t, i) => {
    const r = job.results[i];
    if (!r) return { name: t.name, hidden: t.hidden, passed: false, status: "error", error: "Sin resultado" };
    if (r.timeout) return { name: t.name, hidden: t.hidden, passed: false, status: "timeout", stdout: r.stdout, error: "Tiempo límite excedido (2 s por test)", timeMs: r.timeMs };
    if (r.error) return { name: t.name, hidden: t.hidden, passed: false, status: "error", stdout: r.stdout, error: r.error, timeMs: r.timeMs, input: "input" in t ? t.input : (t as { call: string }).call };
    if (mode === "io") {
      const it = t as IoTest & { hidden: boolean };
      const passed = normalizeOutput(r.stdout) === normalizeOutput(it.expected);
      return { name: t.name, hidden: t.hidden, passed, status: passed ? "ok" : "wrong", input: it.input, expected: it.expected, actual: r.stdout, timeMs: r.timeMs };
    }
    const ft = t as { name: string; call: string; expected: Json; hidden: boolean };
    let value: Json | undefined;
    try {
      value = r.value === "__undefined__" || r.value == null ? undefined : (JSON.parse(r.value) as Json);
    } catch {
      value = undefined;
    }
    const passed = deepEqualJson(value, ft.expected);
    return {
      name: t.name, hidden: t.hidden, passed, status: passed ? "ok" : "wrong",
      input: ft.call, expected: JSON.stringify(ft.expected), actual: value === undefined ? "undefined" : JSON.stringify(value),
      stdout: r.stdout || undefined, timeMs: r.timeMs,
    };
  });
  return summarize(results);
}

async function runIoDocker(e: IoExercise, code: string, tests: (IoTest & { hidden: boolean })[], opts: RunOptions): Promise<RunResult> {
  const spec = dockerLanguages[e.language]!;
  const out = opts.trustedLocal
    ? await runLocallyTrusted(spec, code, tests.map((t) => t.input))
    : await runInDocker(spec, code, tests.map((t) => t.input));
  if ("timedOut" in out && out.timedOut) {
    return summarize(tests.map((t) => ({ name: t.name, hidden: t.hidden, passed: false, status: "timeout", error: "La ejecución superó el tiempo total permitido" })));
  }
  if (out.compileError !== undefined) {
    return summarize(tests.map((t) => ({ name: t.name, hidden: t.hidden, passed: false, status: "compile_error" })), { compileError: out.compileError || "Error de compilación" });
  }
  const results: TestResult[] = tests.map((t, i) => {
    const c = out.cases[i];
    if (!c) return { name: t.name, hidden: t.hidden, passed: false, status: "error", error: "Sin resultado (¿el proceso fue terminado?)" };
    if (c.exitCode === 137) return { name: t.name, hidden: t.hidden, passed: false, status: "timeout", stdout: c.stdout, error: `Tiempo o memoria excedidos (${spec.perTestSeconds} s por test)` };
    if (c.exitCode !== 0) return { name: t.name, hidden: t.hidden, passed: false, status: "error", input: t.input, stdout: c.stdout, error: c.stderr || `El programa terminó con código ${c.exitCode}` };
    const passed = normalizeOutput(c.stdout) === normalizeOutput(t.expected);
    return { name: t.name, hidden: t.hidden, passed, status: passed ? "ok" : "wrong", input: t.input, expected: t.expected, actual: c.stdout, error: c.stderr || undefined };
  });
  return summarize(results);
}

/** Python en Pyodide: visibles y ocultos en procesos distintos para que la entrada oculta nunca llegue a una salida visible. */
async function runIoPython(code: string, tests: (IoTest & { hidden: boolean })[]): Promise<RunResult> {
  const groups = [tests.filter((t) => !t.hidden), tests.filter((t) => t.hidden)].filter((g) => g.length > 0);
  const results: TestResult[] = [];
  let abort: { status: TestResult["status"]; error: string } | undefined;
  for (const group of groups) {
    if (abort) {
      for (const t of group) results.push({ name: t.name, hidden: t.hidden, passed: false, status: abort.status, error: abort.error });
      continue;
    }
    const run = await runPythonWasm(code, group.map((t) => t.input));
    if (run.compileError !== undefined) {
      return summarize(tests.map((t) => ({ name: t.name, hidden: t.hidden, passed: false, status: "compile_error" })), { compileError: run.compileError || "Error de sintaxis" });
    }
    group.forEach((t, i) => {
      const c = run.cases[i];
      if (!c) {
        const why =
          run.killed === "memory" ? "Memoria excedida (el programa usó demasiada memoria)"
          : run.killed === "timeout" ? "Tiempo límite excedido (4 s por test)"
          : run.fatal ?? "Sin resultado";
        results.push({ name: t.name, hidden: t.hidden, passed: false, status: run.killed ? "timeout" : "error", error: why });
        if (run.killed) abort = { status: "timeout", error: why };
        return;
      }
      if (c.error) {
        results.push({ name: t.name, hidden: t.hidden, passed: false, status: "error", input: t.input, stdout: c.stdout, error: c.error, timeMs: c.timeMs });
        return;
      }
      const passed = normalizeOutput(c.stdout ?? "") === normalizeOutput(t.expected);
      results.push({ name: t.name, hidden: t.hidden, passed, status: passed ? "ok" : "wrong", input: t.input, expected: t.expected, actual: c.stdout, timeMs: c.timeMs });
    });
  }
  return summarize(results);
}

type SqlJob = { results: { result?: { columns: string[]; rows: (string | number | null)[][] }; error?: string; timeMs: number }[] };

async function runSql(e: SqlExercise, code: string, tests: (SqlTest & { hidden: boolean })[]): Promise<RunResult> {
  let job: SqlJob;
  try {
    job = await runSandboxProcess<SqlJob>("sql-sandbox.mjs", { schema: e.schema, code, tests: tests.map((t) => ({ setup: t.setup, verify: t.verify })) }, 4000 + 1500 * tests.length);
  } catch (err) {
    const status = err instanceof SandboxTimeout ? "timeout" : "error";
    return summarize(tests.map((t) => ({ name: t.name, hidden: t.hidden, passed: false, status, error: (err as Error).message })));
  }
  const results: TestResult[] = tests.map((t, i) => {
    const r = job.results[i];
    if (!r || r.error) return { name: t.name, hidden: t.hidden, passed: false, status: "error", error: r?.error ?? "Sin resultado" };
    const rows = r.result?.rows ?? [];
    const colsOk = !t.expected.columns || JSON.stringify((r.result?.columns ?? []).map((c) => c.toLowerCase())) === JSON.stringify(t.expected.columns.map((c) => c.toLowerCase()));
    const passed = colsOk && rowsEqual(rows, t.expected.rows, Boolean(t.ordered));
    return {
      name: t.name, hidden: t.hidden, passed, status: passed ? "ok" : "wrong",
      expected: (t.expected.columns ? `${t.expected.columns.join(" | ")}\n` : "") + t.expected.rows.map((x) => x.join(" | ")).join("\n"),
      actual: `${(r.result?.columns ?? []).join(" | ")}\n` + rows.slice(0, 50).map((x) => x.join(" | ")).join("\n"),
      error: colsOk ? undefined : `Columnas esperadas: ${t.expected.columns!.join(", ")}`,
      timeMs: r.timeMs,
    };
  });
  return summarize(results);
}

function runConfig(e: ConfigExercise, code: string, mode: RunMode): RunResult {
  const checks = [...e.checks.map((c) => ({ c, hidden: false })), ...(mode === "submit" ? e.hiddenChecks.map((c) => ({ c, hidden: true })) : [])];
  const { ctx, error } = buildContext(e.language, code);
  if (!ctx) return summarize(checks.map(({ c, hidden }) => ({ name: c.name, hidden, passed: false, status: "error", error })));
  return summarize(
    checks.map(({ c, hidden }) => {
      const r = runCheck(c, ctx);
      return { name: c.name, hidden, passed: r === true, status: r === true ? "ok" : "wrong", error: r === true ? undefined : r };
    }),
  );
}

/** Punto de entrada único. `run` = tests visibles; `submit` = visibles + ocultos. */
export async function runExercise(e: Exercise, code: string, mode: RunMode, opts: RunOptions = {}): Promise<RunResult> {
  if (Buffer.byteLength(code, "utf8") > MAX_CODE_BYTES) {
    return { passed: 0, total: 0, results: [], compileError: `El código supera el máximo de ${MAX_CODE_BYTES / 1024} KB.` };
  }
  if (e.kind === "config") return runConfig(e, code, mode);
  const tests = [
    ...e.tests.map((t) => ({ ...t, hidden: false })),
    ...(mode === "submit" ? e.hiddenTests.map((t, i) => ({ ...t, name: `Test oculto ${i + 1}`, hidden: true })) : []),
  ];
  if (!opts.trustedLocal) {
    const unavailable = await availability(e);
    if (unavailable) return { passed: 0, total: tests.length, results: [], unavailable };
  }
  return withSlot(async () => {
    if (e.kind === "sql") return runSql(e, code, tests as (SqlTest & { hidden: boolean })[]);
    if (e.kind === "function" || e.language === "javascript" || e.language === "typescript") {
      return runIoOrFunctionJs(e, code, tests as never);
    }
    if (e.language === "python" && process.env.RUNNER_PYTHON !== "docker") return runIoPython(code, tests as (IoTest & { hidden: boolean })[]);
    return runIoDocker(e, code, tests as (IoTest & { hidden: boolean })[], opts);
  });
}
