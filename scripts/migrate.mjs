// Aplica drizzle/*.sql en orden, una sola vez cada uno. Funciona con un archivo local
// (file:./data/forja.db) o con una base libSQL remota (DATABASE_URL + DATABASE_AUTH_TOKEN).
import { createClient } from "@libsql/client";
import { readdirSync, readFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { databaseConfig } from "../src/db/config.mjs";

export async function migrate(e = process.env) {
  const { url, authToken, isFile } = databaseConfig(e);
  if (isFile) mkdirSync(dirname(resolve(url.slice(5))), { recursive: true });
  const db = createClient({ url, authToken });
  if (isFile) await db.execute("PRAGMA journal_mode = WAL");
  await db.execute("PRAGMA foreign_keys = ON");
  await db.execute("CREATE TABLE IF NOT EXISTS _migrations (name TEXT PRIMARY KEY, applied_at INTEGER NOT NULL)");
  const applied = new Set((await db.execute("SELECT name FROM _migrations")).rows.map((r) => String(r.name)));
  const dir = resolve("drizzle");
  for (const name of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    if (applied.has(name)) continue;
    await db.executeMultiple(readFileSync(join(dir, name), "utf8"));
    await db.execute({ sql: "INSERT OR IGNORE INTO _migrations (name, applied_at) VALUES (?, ?)", args: [name, Date.now()] });
    console.log(`✔ migración aplicada: ${name}`);
  }
  db.close();
}

if (import.meta.url === `file://${process.argv[1]}`) await migrate();
