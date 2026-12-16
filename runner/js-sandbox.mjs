// Sandbox de JavaScript: QuickJS compilado a WebAssembly.
// Corre en un proceso hijo SIN variables de entorno, con el modelo de permisos de Node
// (sin escritura en disco, sin child_process, sin workers, sin red) y con límites de
// memoria, pila y tiempo dentro del motor. El código del usuario nunca toca el runtime de Node.
import { getQuickJS, shouldInterruptAfterDeadline } from "quickjs-emscripten";

const MAX_OUTPUT = 64 * 1024;

async function readStdin() {
  const chunks = [];
  for await (const c of process.stdin) chunks.push(c);
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function makeContext(runtime, input) {
  const vm = runtime.newContext();
  let out = "";
  let truncated = false;
  const lines = String(input ?? "").split("\n");
  let cursor = 0;
  const write = (s) => {
    if (truncated) return;
    if (out.length + s.length > MAX_OUTPUT) {
      out += s.slice(0, MAX_OUTPUT - out.length);
      truncated = true;
    } else out += s;
  };
  const logFn = vm.newFunction("log", (...args) => {
    const parts = args.map((h) => {
      const t = vm.typeof(h);
      if (t === "string") return vm.getString(h);
      try {
        const r = vm.evalCode("(v) => typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v)");
        if (r.error) { r.error.dispose(); return String(vm.dump(h)); }
        const res = vm.callFunction(r.value, vm.undefined, h);
        r.value.dispose();
        if (res.error) { res.error.dispose(); return String(vm.dump(h)); }
        const s = vm.getString(res.value);
        res.value.dispose();
        return s;
      } catch {
        return String(vm.dump(h));
      }
    });
    write(parts.join(" ") + "\n");
  });
  const consoleObj = vm.newObject();
  for (const k of ["log", "info", "warn", "error", "debug"]) vm.setProp(consoleObj, k, logFn);
  vm.setProp(vm.global, "console", consoleObj);
  vm.setProp(vm.global, "print", logFn);
  const readline = vm.newFunction("readline", () => {
    if (cursor >= lines.length) return vm.undefined;
    return vm.newString(lines[cursor++]);
  });
  vm.setProp(vm.global, "readline", readline);
  const inputH = vm.newString(String(input ?? ""));
  vm.setProp(vm.global, "input", inputH);
  inputH.dispose();
  readline.dispose();
  logFn.dispose();
  consoleObj.dispose();
  // CommonJS mínimo para código transpilado desde TypeScript
  const pre = vm.evalCode("var exports = {}; var module = { exports: exports };");
  if (pre.error) pre.error.dispose(); else pre.value.dispose();
  return { vm, output: () => out };
}

function errorText(vm, handle) {
  const e = vm.dump(handle);
  handle.dispose();
  if (e && typeof e === "object") return `${e.name ?? "Error"}: ${e.message ?? ""}`.slice(0, 2000);
  return String(e).slice(0, 2000);
}

async function main() {
  const job = await readStdin();
  const QuickJS = await getQuickJS();
  const results = [];
  for (const t of job.tests) {
    const runtime = QuickJS.newRuntime();
    runtime.setMemoryLimit((job.memoryMb ?? 64) * 1024 * 1024);
    runtime.setMaxStackSize(1024 * 1024);
    const deadline = Date.now() + (job.timeoutMs ?? 2000);
    runtime.setInterruptHandler(shouldInterruptAfterDeadline(deadline));
    const { vm, output } = makeContext(runtime, job.mode === "io" ? t.input : "");
    const started = Date.now();
    const r = { stdout: "", timeMs: 0 };
    try {
      const res = vm.evalCode(job.code, "solution.js");
      if (res.error) {
        r.error = errorText(vm, res.error);
      } else {
        res.value.dispose();
        if (job.mode === "function") {
          const call = vm.evalCode(`(() => { const __v = (${t.call}); return __v === undefined ? "__undefined__" : JSON.stringify(__v); })()`, "test.js");
          if (call.error) r.error = errorText(vm, call.error);
          else {
            r.value = vm.typeof(call.value) === "string" ? vm.getString(call.value) : null;
            call.value.dispose();
          }
        }
      }
    } catch (e) {
      r.error = String(e?.message ?? e).slice(0, 2000);
    }
    if (Date.now() >= deadline) {
      r.timeout = true;
    }
    r.stdout = output();
    r.timeMs = Date.now() - started;
    try { vm.dispose(); runtime.dispose(); } catch { /* el runtime puede quedar inconsistente tras un OOM */ }
    results.push(r);
  }
  process.stdout.write(JSON.stringify({ results }));
}

main().catch((e) => {
  process.stdout.write(JSON.stringify({ fatal: String(e?.message ?? e).slice(0, 500) }));
});
