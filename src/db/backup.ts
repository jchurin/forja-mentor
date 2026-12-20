import "server-only";
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { databaseConfig } from "./config.mjs";
import { uploadOffsite } from "./offsite-backup";

const KEEP = Number(process.env.BACKUP_KEEP ?? 7);
const DAY = 24 * 60 * 60 * 1000;

/**
 * Copia diaria y consistente de la base en archivo (VACUUM INTO) dentro de <dir>/backups,
 * conservando las últimas BACKUP_KEEP. Protege contra errores de datos o migraciones.
 * Con BACKUP_S3_* y BACKUP_KEY además sube cada copia, comprimida y cifrada, a un bucket.
 */
export function scheduleBackups(run: (sql: string) => Promise<unknown>) {
  const { url, isFile } = databaseConfig();
  if (!isFile || process.env.BACKUPS === "0" || process.env.NODE_ENV !== "production") return;
  const file = resolve(url.slice("file:".length));
  const dir = join(dirname(file), "backups");
  const once = async () => {
    try {
      mkdirSync(dir, { recursive: true, mode: 0o700 });
      const target = join(dir, `forja-${new Date().toISOString().slice(0, 10)}.db`);
      rmSync(target, { force: true });
      await run(`VACUUM INTO '${target.replace(/'/g, "''")}'`);
      const old = readdirSync(dir).filter((f) => /^forja-\d{4}-\d{2}-\d{2}\.db$/.test(f)).sort().slice(0, -KEEP);
      for (const f of old) rmSync(join(dir, f), { force: true });
      console.info(`[forja] backup listo: ${target}`);
      // Copia cifrada fuera del volumen (si hay bucket configurado): protege contra perder el disco.
      await uploadOffsite(target).catch((e) => console.error("[forja] copia fuera del volumen falló", e));
    } catch (e) {
      console.error("[forja] backup falló", e);
    }
  };
  setTimeout(once, 60_000).unref();
  setInterval(once, DAY).unref();
}
