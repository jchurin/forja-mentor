import "server-only";
import { createClient, type Client } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import * as schema from "./schema";
import { databaseConfig } from "./config.mjs";
import { migrations } from "./migrations.generated";
import { scheduleBackups } from "./backup";

type Db = ReturnType<typeof drizzle<typeof schema>>;

declare global {
  // eslint-disable-next-line no-var
  var __forjaDb: { db: Db; client: Client; ready?: Promise<void> } | undefined;
}

function create() {
  const { url, authToken, isFile } = databaseConfig();
  // Durante `next build` no se escribe en la base; el chequeo aplica al servidor en ejecución.
  if (isFile && process.env.VERCEL && process.env.NEXT_PHASE !== "phase-production-build") {
    // En Vercel el disco es de solo lectura y efímero: una base en archivo perdería todos los datos.
    throw new Error(
      "[forja] Falta la base de datos remota: configura DATABASE_URL y DATABASE_AUTH_TOKEN (Turso/libSQL) en las variables de entorno de Vercel.",
    );
  }
  if (isFile) {
    const file = resolve(url.slice("file:".length));
    mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  }
  const client = createClient({ url, authToken });
  return { db: drizzle(client, { schema }), client };
}

const holder: NonNullable<typeof globalThis.__forjaDb> = (globalThis.__forjaDb ??= create());
export const db = holder.db;
export { schema };

/**
 * Configura la conexión y aplica migraciones pendientes (idempotente, segura ante varias
 * instancias en paralelo: todas las migraciones usan IF NOT EXISTS). Se llama una vez por
 * instancia desde src/instrumentation.ts, antes de atender peticiones.
 */
export function ensureDb() {
  return (holder.ready ??= prepare(holder.client).catch((e) => {
    holder.ready = undefined;
    throw e;
  }));
}

async function prepare(client: Client) {
  const { isFile } = databaseConfig();
  if (isFile) {
    await client.execute("PRAGMA journal_mode = WAL");
    await client.execute("PRAGMA busy_timeout = 5000");
    await client.execute("PRAGMA secure_delete = ON"); // sobrescribe datos borrados (tokens, cuentas eliminadas)
  }
  await client.execute("PRAGMA foreign_keys = ON");
  await client.execute("CREATE TABLE IF NOT EXISTS _migrations (name TEXT PRIMARY KEY, applied_at INTEGER NOT NULL)");
  const res = await client.execute("SELECT name FROM _migrations");
  const applied = new Set(res.rows.map((r) => String(r.name)));
  for (const m of migrations) {
    if (applied.has(m.name)) continue;
    try {
      await client.executeMultiple(m.sql);
    } catch (e) {
      // ALTER TABLE ADD COLUMN no admite IF NOT EXISTS: si otra instancia ya la aplicó, seguir.
      if (!/duplicate column name/i.test(String(e))) throw e;
    }
    await client.execute({ sql: "INSERT OR IGNORE INTO _migrations (name, applied_at) VALUES (?, ?)", args: [m.name, Date.now()] });
  }
  scheduleBackups((sql) => client.execute(sql));
}
