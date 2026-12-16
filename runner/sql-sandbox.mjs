// Sandbox de SQL: SQLite compilado a WebAssembly (sql.js), base en memoria nueva por test.
// Sin acceso al disco real (ATTACH solo ve el sistema de archivos virtual en memoria),
// sin extensiones nativas. Corre en un proceso hijo sin entorno y con permisos restringidos.
import initSqlJs from "sql.js";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const MAX_ROWS = 1000;

async function readStdin() {
  const chunks = [];
  for await (const c of process.stdin) chunks.push(c);
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function lastResult(sets) {
  const last = sets[sets.length - 1];
  if (!last) return { columns: [], rows: [] };
  return { columns: last.columns, rows: last.values.slice(0, MAX_ROWS) };
}

async function main() {
  const job = await readStdin();
  const SQL = await initSqlJs({ locateFile: (f) => require.resolve(`sql.js/dist/${f}`) });
  const results = [];
  for (const t of job.tests) {
    const db = new SQL.Database();
    const r = { timeMs: 0 };
    const started = Date.now();
    try {
      db.exec(job.schema);
      if (t.setup) db.exec(t.setup);
    } catch (e) {
      r.error = "Error en el esquema del ejercicio: " + String(e?.message ?? e);
      results.push(r);
      db.close();
      continue;
    }
    try {
      const sets = db.exec(job.code);
      r.result = t.verify ? lastResult(db.exec(t.verify)) : lastResult(sets);
    } catch (e) {
      r.error = String(e?.message ?? e).slice(0, 2000);
    }
    r.timeMs = Date.now() - started;
    db.close();
    results.push(r);
  }
  process.stdout.write(JSON.stringify({ results }));
}

main().catch((e) => process.stdout.write(JSON.stringify({ fatal: String(e?.message ?? e).slice(0, 500) })));
