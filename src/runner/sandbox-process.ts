import { spawn } from "node:child_process";
import { join } from "node:path";

const ROOT = process.cwd();

/**
 * Ejecuta un script sandbox (runner/*.mjs) en un proceso Node aislado:
 *  - entorno vacío (no hereda secretos como AUDIT_SALT o rutas de la base de datos),
 *  - modelo de permisos de Node: solo lectura de node_modules y runner/, sin escritura,
 *    sin procesos hijos, sin workers, sin addons nativos,
 *  - heap limitado y SIGKILL si supera el tiempo total.
 */
export function runSandboxProcess<T>(script: "js-sandbox.mjs" | "sql-sandbox.mjs", payload: unknown, totalTimeoutMs: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const args = [
      "--permission",
      `--allow-fs-read=${join(ROOT, "node_modules")}`,
      `--allow-fs-read=${join(ROOT, "runner")}`,
      "--max-old-space-size=192",
      "--no-warnings",
      join(ROOT, "runner", script),
    ];
    const child = spawn(process.execPath, args, { env: {} as unknown as NodeJS.ProcessEnv, stdio: ["pipe", "pipe", "pipe"], cwd: join(ROOT, "runner") });
    let out = "";
    let err = "";
    let done = false;
    const timer = setTimeout(() => {
      if (done) return;
      done = true;
      child.kill("SIGKILL");
      reject(new SandboxTimeout());
    }, totalTimeoutMs);
    child.stdout.on("data", (d: Buffer) => {
      out += d.toString("utf8");
      if (out.length > 4 * 1024 * 1024) child.kill("SIGKILL");
    });
    child.stderr.on("data", (d: Buffer) => {
      if (err.length < 8192) err += d.toString("utf8");
    });
    child.on("error", (e) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      reject(e);
    });
    child.on("close", () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try {
        const parsed = JSON.parse(out) as T & { fatal?: string };
        if (parsed.fatal) reject(new Error(parsed.fatal));
        else resolve(parsed);
      } catch {
        reject(new Error("El sandbox terminó sin respuesta válida" + (err ? `: ${err.slice(0, 300)}` : "")));
      }
    });
    child.stdin.end(JSON.stringify(payload));
  });
}

export class SandboxTimeout extends Error {
  constructor() {
    super("Tiempo límite excedido");
  }
}
