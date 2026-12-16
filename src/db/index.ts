import "server-only";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { chmodSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import * as schema from "./schema";
import { env } from "@/lib/env";

declare global {
  // eslint-disable-next-line no-var
  var __forjaDb: ReturnType<typeof drizzle<typeof schema>> | undefined;
}

function create() {
  const file = resolve(env.DATABASE_PATH);
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  const sqlite = new Database(file);
  try {
    chmodSync(file, 0o600); // solo el usuario del proceso puede leer la base
  } catch {
    /* sistemas de archivos sin permisos POSIX */
  }
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("foreign_keys = ON");
  sqlite.pragma("busy_timeout = 5000");
  sqlite.pragma("secure_delete = ON"); // sobrescribe datos borrados (p.ej. tokens y cuentas eliminadas)
  sqlite.pragma("trusted_schema = OFF");
  applyMigrations(sqlite);
  return drizzle(sqlite, { schema });
}

export const db = globalThis.__forjaDb ?? create();
if (process.env.NODE_ENV !== "production") globalThis.__forjaDb = db;
export { schema };

/** Aplica migraciones SQL pendientes (idempotente). Mismo algoritmo que scripts/migrate.mjs. */
function applyMigrations(sqlite: Database.Database) {
  sqlite.exec("CREATE TABLE IF NOT EXISTS _migrations (name TEXT PRIMARY KEY, applied_at INTEGER NOT NULL)");
  const applied = new Set(
    (sqlite.prepare("SELECT name FROM _migrations").all() as { name: string }[]).map((r) => r.name),
  );
  const dir = resolve(process.cwd(), "drizzle");
  for (const name of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    if (applied.has(name)) continue;
    const sql = readFileSync(join(dir, name), "utf8");
    sqlite.transaction(() => {
      sqlite.exec(sql);
      sqlite.prepare("INSERT INTO _migrations (name, applied_at) VALUES (?, ?)").run(name, Date.now());
    })();
  }
}
