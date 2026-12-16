import { spawn, execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { LangSpec, CaseOutput } from "./languages";
import { parseRunOutput, runScript } from "./languages";
import { makeTar } from "./tar";

const TOTAL_TIMEOUT_MS = Number(process.env.RUNNER_TOTAL_TIMEOUT_MS ?? 60_000);

/**
 * Banderas de aislamiento del contenedor. Cada una cierra una vía de ataque:
 *  --network none            sin red (no exfiltración, no ataques a la red interna, no SSRF)
 *  --read-only + tmpfs       sistema de archivos inmutable; solo /tmp en memoria y con tope de tamaño
 *  --user 65534              usuario sin privilegios (nobody)
 *  --cap-drop ALL            ninguna capability de Linux
 *  no-new-privileges         bloquea escalada vía setuid
 *  --pids-limit              evita fork bombs
 *  --memory/--cpus/ulimits   evita agotar recursos del host
 *  --ipc none                sin memoria compartida con el host
 *  RUNNER_RUNTIME=runsc      (opcional, recomendado en producción) kernel aislado con gVisor
 */
export function dockerArgs(spec: LangSpec, name: string) {
  const args = [
    "run", "--rm", "-i",
    "--name", name,
    "--network", "none",
    "--read-only",
    "--tmpfs", "/tmp:rw,exec,nosuid,nodev,size=256m",
    "--user", "65534:65534",
    "--cap-drop", "ALL",
    "--security-opt", "no-new-privileges",
    "--pids-limit", "256",
    "--memory", "768m",
    "--memory-swap", "768m",
    "--cpus", process.env.RUNNER_CPUS ?? "1",
    "--ipc", "none",
    "--ulimit", "nofile=256:256",
    "--ulimit", "fsize=67108864:67108864",
    "--ulimit", "core=0:0",
    "--stop-timeout", "1",
    "--log-driver", "none",
    "-e", "HOME=/tmp",
    "-e", "TMPDIR=/tmp",
    "-e", "XDG_CACHE_HOME=/tmp/.cache",
    "-e", "GOCACHE=/tmp/.gocache",
    "-e", "GOPATH=/tmp/go",
    "-e", "GOTOOLCHAIN=local",
    "-e", "DOTNET_CLI_HOME=/tmp",
    "-e", "DOTNET_CLI_TELEMETRY_OPTOUT=1",
    "-e", "DOTNET_NOLOGO=1",
    "-e", "NUGET_PACKAGES=/opt/forja/nuget",
    "-e", "PUB_CACHE=/tmp/.pub",
    "-e", "LANG=C.UTF-8",
  ];
  if (process.env.RUNNER_RUNTIME) args.push("--runtime", process.env.RUNNER_RUNTIME);
  args.push(spec.image, "sh", "-c", "mkdir -p /tmp/w && cd /tmp/w && tar -xf - && sh run.sh");
  return args;
}

function files(spec: LangSpec, code: string, inputs: string[]) {
  return [
    { name: spec.file, content: code },
    { name: "run.sh", content: runScript(spec, inputs.length) },
    ...inputs.map((inp, i) => ({ name: `in/${i}`, content: inp.endsWith("\n") ? inp : inp + "\n" })),
  ];
}

const imageCache = new Map<string, { ok: boolean; at: number }>();

export function dockerImageAvailable(image: string): Promise<boolean> {
  const cached = imageCache.get(image);
  if (cached && Date.now() - cached.at < 60_000) return Promise.resolve(cached.ok);
  return new Promise((resolve) => {
    execFile("docker", ["image", "inspect", "--format", "ok", image], { timeout: 5000 }, (err) => {
      const ok = !err;
      imageCache.set(image, { ok, at: Date.now() });
      resolve(ok);
    });
  });
}

export async function runInDocker(spec: LangSpec, code: string, inputs: string[]): Promise<{ compileError?: string; cases: CaseOutput[]; timedOut?: boolean }> {
  const name = `forja-run-${randomUUID()}`;
  const tar = makeTar(files(spec, code, inputs));
  return new Promise((resolve, reject) => {
    // El CLI de Docker recibe un entorno mínimo: no hereda secretos de la app.
    const env: NodeJS.ProcessEnv = { PATH: process.env.PATH ?? "/usr/local/bin:/usr/bin:/bin", HOME: process.env.HOME } as unknown as NodeJS.ProcessEnv;
    if (process.env.DOCKER_HOST) env.DOCKER_HOST = process.env.DOCKER_HOST;
    const child = spawn("docker", dockerArgs(spec, name), { stdio: ["pipe", "pipe", "pipe"], env });
    let out = "";
    let finished = false;
    const timer = setTimeout(() => {
      if (finished) return;
      finished = true;
      execFile("docker", ["kill", name], () => undefined);
      child.kill("SIGKILL");
      resolve({ cases: [], timedOut: true });
    }, TOTAL_TIMEOUT_MS);
    child.stdout.on("data", (d: Buffer) => {
      out += d.toString("utf8");
      if (out.length > 8 * 1024 * 1024) {
        execFile("docker", ["kill", name], () => undefined);
        child.kill("SIGKILL");
      }
    });
    child.on("error", (e) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      reject(e);
    });
    child.on("close", () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      resolve(parseRunOutput(out, inputs.length));
    });
    child.stdin.on("error", () => undefined);
    child.stdin.end(tar);
  });
}

/**
 * SOLO PARA DESARROLLO (validador de contenido): ejecuta las soluciones de referencia —código
 * nuestro, de confianza— con los compiladores instalados en la máquina. El servidor web nunca usa esto.
 */
export async function runLocallyTrusted(spec: LangSpec, code: string, inputs: string[]) {
  if (process.env.FORJA_TRUSTED_LOCAL_EXEC !== "1") throw new Error("Ejecución local deshabilitada");
  const dir = mkdtempSync(join(tmpdir(), "forja-validate-"));
  const work = join(dir, "w");
  mkdirSync(join(work, "in"), { recursive: true });
  for (const f of files(spec, code, inputs)) {
    writeFileSync(join(work, f.name), f.content);
  }
  const script = runScript(spec, inputs.length).replace("cd /tmp/w", `cd '${work}'`);
  writeFileSync(join(work, "run.sh"), script);
  return new Promise<{ compileError?: string; cases: CaseOutput[] }>((resolve) => {
    execFile("sh", [join(work, "run.sh")], { timeout: 120_000, maxBuffer: 16 * 1024 * 1024, env: { ...process.env, GOCACHE: join(dir, ".gocache"), HOME: process.env.HOME ?? dir } }, (_err, stdout) => {
      rmSync(dir, { recursive: true, force: true });
      resolve(parseRunOutput(stdout, inputs.length));
    });
  });
}
