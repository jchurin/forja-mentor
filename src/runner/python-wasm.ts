import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const ROOT = process.cwd();
/** Memoria máxima del proceso de Python (Pyodide usa ~120 MB al arrancar). */
const MAX_RSS_MB = Number(process.env.RUNNER_PY_MAX_RSS_MB ?? 448);

export interface PyCase {
  stdout?: string;
  error?: string;
  timeMs?: number;
}
export interface PyRun {
  cases: (PyCase | undefined)[];
  compileError?: string;
  /** Motivo por el que se cortó el proceso antes de terminar todos los tests. */
  killed?: "timeout" | "memory";
  fatal?: string;
}

async function rssMb(pid: number): Promise<number> {
  try {
    const status = await readFile(`/proc/${pid}/status`, "utf8");
    const m = /VmRSS:\s+(\d+)\s+kB/.exec(status);
    return m ? Number(m[1]) / 1024 : 0;
  } catch {
    return 0;
  }
}

/**
 * Corre el programa del usuario contra varias entradas en un proceso aislado (ver runner/py-sandbox.mjs).
 * Los resultados llegan línea por línea, así un test que se cuelga no borra los anteriores.
 */
export function runPythonWasm(code: string, inputs: string[], perTestMs = 4000): Promise<PyRun> {
  return new Promise((resolve) => {
    const args = [
      "--permission",
      `--allow-fs-read=${join(ROOT, "node_modules")}`,
      `--allow-fs-read=${join(ROOT, "runner")}`,
      "--disallow-code-generation-from-strings",
      "--max-old-space-size=160",
      "--no-warnings",
      join(ROOT, "runner", "py-sandbox.mjs"),
    ];
    const child = spawn(process.execPath, args, { env: {} as unknown as NodeJS.ProcessEnv, stdio: ["pipe", "pipe", "ignore"], cwd: join(ROOT, "runner") });
    const result: PyRun = { cases: inputs.map(() => undefined) };
    let buf = "";
    let total = 0;
    let finished = false;
    const finish = (killed?: PyRun["killed"]) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      clearInterval(watch);
      if (killed) {
        result.killed = killed;
        child.kill("SIGKILL");
      }
      resolve(result);
    };
    const timer = setTimeout(() => finish("timeout"), 6000 + perTestMs * inputs.length);
    const watch = setInterval(async () => {
      if (child.pid && (await rssMb(child.pid)) > MAX_RSS_MB) finish("memory");
    }, 100);
    child.stdout.on("data", (d: Buffer) => {
      total += d.length;
      if (total > 4 * 1024 * 1024) return finish("memory");
      buf += d.toString("utf8");
      let nl: number;
      while ((nl = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, nl);
        buf = buf.slice(nl + 1);
        let msg: { i?: number; stdout?: string; error?: string; timeMs?: number; compileError?: string; fatal?: string; done?: boolean };
        try {
          msg = JSON.parse(line);
        } catch {
          continue;
        }
        if (msg.fatal) result.fatal = String(msg.fatal);
        else if (msg.compileError !== undefined) result.compileError = String(msg.compileError);
        else if (typeof msg.i === "number" && msg.i >= 0 && msg.i < inputs.length && !result.cases[msg.i]) {
          result.cases[msg.i] = { stdout: String(msg.stdout ?? ""), error: msg.error ? String(msg.error) : undefined, timeMs: Number(msg.timeMs) || 0 };
        }
        if (msg.done) finish();
      }
    });
    child.on("error", (e) => {
      result.fatal = e.message;
      finish();
    });
    child.on("close", () => finish());
    child.stdin.end(JSON.stringify({ code, tests: inputs.map((input) => ({ input })) }));
  });
}
