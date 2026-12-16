// Base de datos limpia para cada corrida e2e (el servidor la recrea con las migraciones al arrancar).
import { rmSync } from "node:fs";
for (const f of ["data/e2e.db", "data/e2e.db-wal", "data/e2e.db-shm"]) rmSync(f, { force: true });
