// Sandbox de Python: CPython compilado a WebAssembly (Pyodide).
//
// Capas de aislamiento (todas a la vez; ninguna alcanza sola):
//  1. Proceso hijo sin variables de entorno, con el modelo de permisos de Node: solo lectura
//     de node_modules y runner/, sin escritura en disco, sin child_process, sin workers, sin addons.
//  2. --disallow-code-generation-from-strings: aunque el código Python llegara a un objeto de
//     JavaScript, no puede crear funciones nuevas (ni eval, ni new Function).
//  3. Después de cargar Pyodide se borran del entorno global `process`, `fetch` y compañía, y en
//     Python se anulan los módulos puente (`js`, `pyodide`, `_pyodide*`). El módulo `js` apunta
//     a un objeto vacío.
//  4. El sistema de archivos que ve Python es memoria dentro de WebAssembly (MEMFS), no el disco.
//  5. El proceso padre corta por tiempo y por memoria (RSS) y corre los tests ocultos en un
//     proceso separado, así su entrada nunca aparece en la salida de un test visible.
import { constants, readFileSync, writeSync } from "node:fs";

const MAX_OUTPUT = 64 * 1024;
const emit = (o) => writeSync(1, JSON.stringify(o) + "\n");

let payload;
try {
  payload = JSON.parse(readFileSync(0, "utf8"));
} catch {
  emit({ fatal: "Entrada inválida" });
  process.exit(0);
}

// Emscripten pide las constantes de fs por process.binding, que el modelo de permisos bloquea.
process.binding = (name) => {
  if (name === "constants") return { fs: constants };
  throw new Error("binding no disponible");
};

const { loadPyodide } = await import("pyodide");

let out = "";
let truncated = false;
const write = (s) => {
  if (truncated) return;
  if (out.length + s.length > MAX_OUTPUT) {
    out += s.slice(0, MAX_OUTPUT - out.length);
    truncated = true;
  } else out += s;
};

let py;
try {
  py = await loadPyodide({
    jsglobals: Object.create(null),
    stdout: (s) => write(s + "\n"),
    stderr: () => {},
    env: { HOME: "/home/pyodide", PYTHONHASHSEED: "0" },
  });
} catch (err) {
  emit({ fatal: `No se pudo iniciar Python: ${String(err?.message ?? err).slice(0, 300)}` });
  process.exit(0);
}

// Del lado de JavaScript: no dejar nada con lo que salir del proceso o abrir red.
for (const k of ["fetch", "WebSocket", "EventSource", "XMLHttpRequest", "require", "module", "exports"]) {
  try {
    delete globalThis[k];
  } catch {}
}
const hrtime = performance.now.bind(performance);
delete globalThis.process;

// Del lado de Python: cerrar los puentes hacia JavaScript.
py.runPython(`
import sys
for _m in list(sys.modules):
    if _m == "js" or _m.startswith(("pyodide", "_pyodide", "micropip")):
        sys.modules[_m] = None
for _m in ("js", "pyodide", "pyodide_js", "pyodide.ffi", "pyodide.code", "pyodide.http", "_pyodide", "_pyodide_core", "micropip"):
    sys.modules[_m] = None
del _m
`);

const runOne = py.runPython(`
import sys, io, traceback, linecache

def _forja_run(code, stdin_text):
    sys.stdin = io.StringIO(stdin_text)
    linecache.cache["main.py"] = (len(code), None, code.splitlines(True), "main.py")
    g = {"__name__": "__main__", "__builtins__": __builtins__}
    try:
        compiled = compile(code, "main.py", "exec")
    except SyntaxError as e:
        return "compile", "".join(traceback.format_exception_only(type(e), e))
    try:
        exec(compiled, g)
    except SystemExit as e:
        if e.code not in (None, 0):
            return "error", f"El programa terminó con código {e.code}"
    except BaseException as e:
        tb = traceback.extract_tb(e.__traceback__)
        tb = [f for f in tb if f.filename == "main.py"]
        lines = traceback.format_list(tb) + traceback.format_exception_only(type(e), e)
        return "error", "Traceback (most recent call last):\\n" + "".join(lines)
    finally:
        try:
            sys.stdout.flush()
        except Exception:
            pass
    return "ok", ""

_forja_run
`);

const code = String(payload.code ?? "");
const tests = Array.isArray(payload.tests) ? payload.tests : [];
for (let i = 0; i < tests.length; i++) {
  out = "";
  truncated = false;
  const t0 = hrtime();
  let status = "ok";
  let error;
  try {
    const res = runOne(code, String(tests[i]?.input ?? ""));
    const [s, msg] = res.toJs();
    res.destroy();
    status = s;
    if (msg) error = msg;
  } catch (err) {
    status = "error";
    error = String(err?.message ?? err).slice(-2000);
  }
  if (status === "compile") {
    emit({ i, compileError: error });
    break;
  }
  emit({ i, stdout: out, error, timeMs: Math.round(hrtime() - t0) });
}
emit({ done: true });
