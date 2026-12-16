// Migrador mínimo y sin dependencias extra: aplica drizzle/*.sql en orden, una sola vez cada uno.
import Database from "better-sqlite3";
import { readdirSync, readFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

export function migrate(dbPath = process.env.DATABASE_PATH || "./data/forja.db") {
  const file = resolve(dbPath);
  mkdirSync(dirname(file), { recursive: true });
  const db = new Database(file);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec("CREATE TABLE IF NOT EXISTS _migrations (name TEXT PRIMARY KEY, applied_at INTEGER NOT NULL)");
  const applied = new Set(db.prepare("SELECT name FROM _migrations").all().map((r) => r.name));
  const dir = resolve("drizzle");
  for (const name of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    if (applied.has(name)) continue;
    const sql = readFileSync(join(dir, name), "utf8");
    db.transaction(() => {
      db.exec(sql);
      db.prepare("INSERT INTO _migrations (name, applied_at) VALUES (?, ?)").run(name, Date.now());
    })();
    console.log(`✔ migración aplicada: ${name}`);
  }
  db.close();
}

if (import.meta.url === `file://${process.argv[1]}`) migrate();
