// Construye las imágenes Docker de ejecución de código.
//   npm run runner:build                 → todas
//   npm run runner:build -- python java  → solo esas
import { execFileSync } from "node:child_process";

const images = {
  python: ["python"], java: ["java"], c: ["gcc"], cpp: ["gcc"], go: ["go"], rust: ["rust"], php: ["php"],
  ruby: ["ruby"], bash: ["bash"], kotlin: ["kotlin"], swift: ["swift"], dart: ["dart"], csharp: ["csharp"], cobol: ["cobol"],
};
const wanted = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(images);
try {
  execFileSync("docker", ["info"], { stdio: "ignore" });
} catch {
  console.error("✖ Docker no está corriendo. Abre Docker Desktop y vuelve a intentar.");
  process.exit(1);
}
for (const lang of wanted) {
  const dir = images[lang]?.[0];
  if (!dir) { console.error(`✖ lenguaje desconocido: ${lang}`); continue; }
  const tag = `forja-runner-${lang}:1`;
  console.log(`→ construyendo ${tag} …`);
  try {
    execFileSync("docker", ["build", "-t", tag, `runner/images/${dir}`], { stdio: "inherit" });
    console.log(`✔ ${tag}`);
  } catch {
    console.error(`✖ falló ${tag} (los ejercicios de ${lang} mostrarán "entorno no disponible")`);
  }
}
