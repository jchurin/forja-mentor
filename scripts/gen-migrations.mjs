// Empaqueta drizzle/*.sql en un módulo TS para que las migraciones viajen dentro del bundle
// del servidor (en Vercel y otros entornos serverless no hay acceso a la carpeta drizzle/).
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const dir = resolve("drizzle");
const migrations = readdirSync(dir)
  .filter((f) => f.endsWith(".sql"))
  .sort()
  .map((name) => ({ name, sql: readFileSync(join(dir, name), "utf8") }));
const out = `// Generado por scripts/gen-migrations.mjs a partir de drizzle/*.sql. No editar a mano.\nexport const migrations: { name: string; sql: string }[] = ${JSON.stringify(migrations, null, 2)};\n`;
writeFileSync(resolve("src/db/migrations.generated.ts"), out);
