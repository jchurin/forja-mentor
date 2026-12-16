// Prepara el entorno local: .env.local y base de datos.
import { existsSync, copyFileSync } from "node:fs";
import { migrate } from "./migrate.mjs";

if (!existsSync(".env.local")) {
  copyFileSync(".env.example", ".env.local");
  console.log("✔ creado .env.local desde .env.example");
}
process.loadEnvFile?.(".env.local");
await migrate();
console.log("✔ listo. Ejecuta `npm run dev` y abre http://localhost:3000");
