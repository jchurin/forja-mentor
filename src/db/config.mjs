// Resolución de la conexión, compartida por el servidor y los scripts.
// - Local: archivo SQLite (file:./data/forja.db por defecto).
// - Producción serverless (Vercel): libSQL remoto (Turso) vía DATABASE_URL + DATABASE_AUTH_TOKEN,
//   o las variables TURSO_DATABASE_URL / TURSO_AUTH_TOKEN que crea la integración de Vercel.
export function databaseConfig(e = process.env) {
  const url =
    e.DATABASE_URL || e.TURSO_DATABASE_URL || (e.DATABASE_PATH ? `file:${e.DATABASE_PATH}` : "file:./data/forja.db");
  const authToken = e.DATABASE_AUTH_TOKEN || e.TURSO_AUTH_TOKEN || undefined;
  return { url, authToken, isFile: url.startsWith("file:") };
}
