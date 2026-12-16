// Genera los índices estáticos de contenido (los bundlers necesitan imports estáticos).
import { readdirSync, writeFileSync, mkdirSync, existsSync } from "node:fs";

const base = "src/content";
mkdirSync(`${base}/generated`, { recursive: true });
const list = (dir) => (existsSync(`${base}/${dir}`) ? readdirSync(`${base}/${dir}`).filter((f) => f.endsWith(".ts")).sort() : []);
const ident = (f, p) => p + "_" + f.replace(/\.ts$/, "").replace(/[^A-Za-z0-9]/g, "_");

function write(name, dir, type, typeImport, serverOnly) {
  const files = list(dir);
  const lines = [
    "// ARCHIVO GENERADO por scripts/gen-content-index.mjs — no editar a mano.",
    ...(serverOnly ? ['import "server-only";'] : []),
    `import type { ${type} } from "${typeImport}";`,
    ...files.map((f) => `import ${ident(f, dir)} from "../${dir}/${f.replace(/\.ts$/, "")}";`),
    "",
    `export const ${name}: ${type}${dir === "tracks" ? "" : "[]"}[] = [${files.map((f) => ident(f, dir)).join(", ")}];`,
    "",
  ];
  writeFileSync(`${base}/generated/${dir}.ts`, lines.join("\n"));
  return files.length;
}

const t = write("allTracks", "tracks", "Track", "../types", false);
const q = write("allQuizzes", "quizzes", "QuizQuestion", "../types", true);
const e = write("allExercises", "exercises", "Exercise", "../exercise-types", true);
console.log(`✔ índice de contenido: ${t} rutas, ${q} bancos de preguntas, ${e} archivos de ejercicios`);
