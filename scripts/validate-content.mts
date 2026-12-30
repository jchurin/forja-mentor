/**
 * Validador de contenido de Forja.
 *   npx tsx scripts/validate-content.ts <skillId> [<skillId>...]   valida tecnologías concretas
 *   npx tsx scripts/validate-content.ts --all                       valida todo + unicidad global
 *
 * Ejecuta las soluciones de referencia contra todos sus tests (visibles y ocultos) y verifica
 * que el código inicial NO pase todos los tests. Para lenguajes compilados usa los toolchains
 * locales (solo con código de referencia, de confianza).
 */
import { existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { Track, QuizQuestion, Block } from "../src/content/types";
import type { Exercise } from "../src/content/exercise-types";
import { skills } from "../src/content/skills";

// --docker: ejecuta las soluciones en los contenedores reales del runner (requiere `npm run runner:build`).
const USE_DOCKER = process.argv.includes("--docker");
process.env.FORJA_TRUSTED_LOCAL_EXEC = USE_DOCKER ? "0" : "1";
const { runExercise } = await import("../src/runner/index");

const ROOT = process.cwd();
const errors: string[] = [];
const warnings: string[] = [];
const err = (m: string) => errors.push(m);
const warn = (m: string) => warnings.push(m);

const toolFor: Record<string, string> = {
  python: "python3", java: "javac", cpp: "g++", c: "gcc", go: "go", rust: "rustc", php: "php", ruby: "ruby", bash: "bash",
  csharp: "dotnet", kotlin: "kotlinc", swift: "swiftc", dart: "dart", cobol: "cobc",
};
const hasTool = (t: string) => {
  try { execFileSync("sh", ["-c", `command -v ${t}`], { stdio: "ignore" }); return true; } catch { return false; }
};

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
function blockText(b: Block): string {
  switch (b.type) {
    case "list": return b.items.join(" ");
    case "code": return b.code;
    case "term": return `${b.term} ${b.definition}`;
    case "check": return `${b.question} ${b.options.join(" ")} ${b.explanation}`;
    case "try": return `${b.prompt} ${b.answer}`;
    case "compare": return `${b.caption} ${b.columns.join(" ")} ${b.rows.map((r) => `${r.label} ${r.values.join(" ")}`).join(" ")}`;
    case "diagram": return b.caption;
    default: return b.text;
  }
}

async function load<T>(file: string): Promise<T | null> {
  if (!existsSync(file)) return null;
  const mod = await import(pathToFileURL(file).href);
  return (mod.default ?? null) as T | null;
}

function trackFileFor(skillId: string) {
  const dir = join(ROOT, "src/content/tracks");
  // convención: tracks/<skillId>.ts; para rutas existentes se respeta su nombre de archivo
  const legacy: Record<string, string> = { sql: "sql-bases-de-datos", git: "git-colaboracion" };
  const name = legacy[skillId] ?? skillId;
  const f = join(dir, `${name}.ts`);
  return existsSync(f) ? f : null;
}

async function validateSkill(skillId: string) {
  const skill = skills.find((s) => s.id === skillId);
  if (!skill) return err(`[${skillId}] no existe en skills.ts`);
  const isTech = skill.kind === "tecnologia";

  // ── Ruta ──
  const tf = trackFileFor(skillId);
  let track = tf ? await load<Track>(tf) : null;
  if (!track && !isTech) {
    // rutas de conceptos: cualquier archivo cuya ruta declare la habilidad
    for (const f of readdirSync(join(ROOT, "src/content/tracks")).filter((f) => f.endsWith(".ts"))) {
      const t = await load<Track>(join(ROOT, "src/content/tracks", f));
      if (t?.skillIds.includes(skillId)) { track = t; break; }
    }
  }
  if (!track) err(`[${skillId}] falta src/content/tracks/${skillId}.ts`);
  else {
    if (!track.skillIds.includes(skillId)) err(`[${skillId}] track.skillIds debe incluir "${skillId}"`);
    if (isTech && track.lessons.length < 10) err(`[${skillId}] la ruta tiene ${track.lessons.length} lecciones; mínimo 10`);
    const seen = new Set<string>();
    const guided = track.format === "guiado";
    if (guided && track.lessons.length < 15) err(`[${skillId}] formato guiado: ${track.lessons.length} lecciones; mínimo 15 (lecciones cortas, un concepto cada una)`);
    if (track.fastTrack && !track.lessons.some((l) => l.slug === track.fastTrack!.fromSlug)) err(`[${skillId}] fastTrack.fromSlug no existe en la ruta`);
    for (const [old, target] of Object.entries(track.legacySlugs ?? {})) {
      if (track.lessons.some((l) => l.slug === old)) err(`[${skillId}] legacySlugs: "${old}" sigue siendo una lección actual`);
      if (!track.lessons.some((l) => l.slug === target)) err(`[${skillId}] legacySlugs: "${old}" apunta a "${target}", que no existe en la ruta`);
    }
    const exIds = new Set(((await load<Exercise[]>(join(ROOT, `src/content/exercises/${skillId}.ts`))) ?? []).map((e) => e.id));
    for (const l of track.lessons) {
      const p = `[${skillId}] lección ${l.slug}`;
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(l.slug)) err(`${p}: slug inválido`);
      if (seen.has(l.slug)) err(`${p}: slug duplicado`);
      seen.add(l.slug);
      if (l.summary.length > 160) err(`${p}: summary de ${l.summary.length} caracteres (máx 160)`);
      if (!l.module) warn(`${p}: sin module`);
      for (const id of l.practice ?? []) if (!exIds.has(id)) err(`${p}: practice referencia un ejercicio inexistente (${id})`);
      const proseWords = words(l.blocks.filter((b) => b.type !== "code").map(blockText).join(" "));
      const allWords = words(l.blocks.map(blockText).join(" "));
      if (l.keyTakeaways.length < 3 || l.keyTakeaways.length > 6) err(`${p}: keyTakeaways debe tener 3–6 elementos`);
      if (!l.blocks.some((b) => b.type === "h2")) err(`${p}: falta al menos un h2`);
      for (const b of l.blocks) {
        if (b.type === "check") {
          if (b.options.length < 3 || b.options.length > 4) err(`${p}: check con ${b.options.length} opciones (3–4)`);
          if (!Number.isInteger(b.answer) || b.answer < 0 || b.answer >= b.options.length) err(`${p}: check con answer fuera de rango`);
        }
        if (b.type === "diagram" && b.layout === "flow" && (b.nodes.length < 2 || b.nodes.length > 6)) err(`${p}: diagrama flow con ${b.nodes.length} nodos (2–6)`);
        if (b.type === "compare" && b.rows.some((r) => r.values.length !== b.columns.length)) err(`${p}: compare con filas de largo distinto a las columnas`);
        const t = b.type === "list" ? b.items.join(" ") : b.type === "p" || b.type === "h2" || b.type === "callout" ? b.text : "";
        if (/<\/?[a-z][^>]*>/i.test(t) && !/`[^`]*<[^`]*`/.test(t)) warn(`${p}: posible HTML fuera de \`código\``);
      }
      if (!guided) {
        if (allWords < 450) err(`${p}: ${allWords} palabras (mín 450)`);
        if (allWords > 1600) warn(`${p}: ${allWords} palabras (muy larga)`);
        if (!l.blocks.some((b) => b.type === "callout")) err(`${p}: falta un callout`);
        continue;
      }
      // ── Reglas del formato guiado (docs/LESSON_GUIDE.md) ──
      if (!l.objective) err(`${p}: falta objective ("Al terminar vas a poder…")`);
      if (l.minutes < 4 || l.minutes > 10) err(`${p}: minutes=${l.minutes}; en formato guiado entre 4 y 10`);
      if (proseWords < 300) err(`${p}: ${proseWords} palabras de texto (mín 300)`);
      if (proseWords > 950) err(`${p}: ${proseWords} palabras de texto (máx 950): divide la lección en dos`);
      const checks = l.blocks.filter((b) => b.type === "check").length;
      if (checks < 2) err(`${p}: ${checks} preguntas intercaladas (check); mínimo 2`);
      const terms = l.blocks.filter((b) => b.type === "term").length;
      if (terms > 5) err(`${p}: ${terms} palabras nuevas (term); máximo 5 por lección`);
      if (!l.blocks.some((b) => b.type === "diagram" || b.type === "compare" || b.type === "try")) err(`${p}: necesita al menos un diagram, compare o try`);
      let run = 0;
      for (const b of l.blocks) {
        if (b.type === "p") {
          const w = words(b.text);
          if (w > 90) err(`${p}: párrafo de ${w} palabras (máx 90): "${b.text.slice(0, 50)}…"`);
        }
        if (b.type === "list" && b.items.some((it) => words(it) > 35)) err(`${p}: ítem de lista de más de 35 palabras`);
        run = b.type === "p" || b.type === "list" ? run + 1 : 0;
        if (run > 3) err(`${p}: más de 3 bloques de texto seguidos sin un corte (pregunta, diagrama, término, ejemplo…)`);
      }
      if (l.blocks[0]?.type !== "p") warn(`${p}: conviene abrir con un párrafo que plantee el problema`);
    }
    // La correcta no puede delatarse por ser la opción más larga (ver scripts/check-option-lengths.mts).
    const checks = track.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === "check" ? [{ lesson: l.slug, b }] : [])));
    let longest = 0;
    for (const { lesson, b } of checks) {
      const right = b.options[b.answer]?.length ?? 0;
      const maxOther = Math.max(...b.options.filter((_, i) => i !== b.answer).map((o) => o.length));
      if (right > maxOther) longest++;
      if (right > maxOther * 1.25) err(`[${skillId}] lección ${lesson}: la opción correcta es más de 25% más larga que las demás: "${b.question.slice(0, 60)}…"`);
    }
    if (checks.length && longest / checks.length > 0.4) err(`[${skillId}] la opción correcta es la más larga en ${longest} de ${checks.length} preguntas de las lecciones (máximo 40%)`);
  }

  // ── Quiz ──
  const quiz = await load<QuizQuestion[]>(join(ROOT, `src/content/quizzes/${skillId}.ts`));
  if (!quiz) err(`[${skillId}] falta src/content/quizzes/${skillId}.ts`);
  else {
    // Evaluaciones de 30 preguntas: 75 por banco para que dos intentos casi no se repitan.
    const min = 75;
    if (quiz.length < min) err(`[${skillId}] el banco tiene ${quiz.length} preguntas; mínimo ${min}`);
    const ids = new Set<string>();
    const answers = [0, 0, 0, 0];
    const diffs = [0, 0, 0, 0];
    for (const q of quiz) {
      if (ids.has(q.id)) err(`[${skillId}] pregunta duplicada ${q.id}`);
      ids.add(q.id);
      if (q.skillId !== skillId) err(`[${skillId}] ${q.id}: skillId incorrecto (${q.skillId})`);
      if (q.options.length !== 4) err(`[${skillId}] ${q.id}: debe tener 4 opciones`);
      if (new Set(q.options).size !== 4) err(`[${skillId}] ${q.id}: opciones repetidas`);
      answers[q.answer]!++;
      diffs[q.difficulty]!++;
    }
    if (answers.some((a) => a === 0) && quiz.length >= 8) err(`[${skillId}] la respuesta correcta debe variar entre las 4 posiciones (${answers.join("/")})`);
    if (isTech && (diffs[1]! < 5 || diffs[2]! < 5 || diffs[3]! < 4)) err(`[${skillId}] dificultades desbalanceadas (1:${diffs[1]} 2:${diffs[2]} 3:${diffs[3]}); mínimo 5/5/4`);
  }

  // ── Ejercicios ──
  const exercises = await load<Exercise[]>(join(ROOT, `src/content/exercises/${skillId}.ts`));
  if (!exercises) {
    if (isTech) err(`[${skillId}] falta src/content/exercises/${skillId}.ts`);
    return;
  }
  if (isTech && exercises.length < 4) err(`[${skillId}] hay ${exercises.length} ejercicios; mínimo 4`);
  for (const ex of exercises) {
    const p = `[${skillId}] ejercicio ${ex.id}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(ex.id)) err(`${p}: id inválido`);
    if (ex.skillId !== skillId) err(`${p}: skillId incorrecto`);
    if (!ex.id.startsWith(skillId + "-")) err(`${p}: el id debe empezar con "${skillId}-"`);
    if (!ex.prompt?.length) err(`${p}: falta el enunciado`);
    const visible = ex.kind === "config" ? ex.checks.length : ex.tests.length;
    const hidden = ex.kind === "config" ? ex.hiddenChecks.length : ex.hiddenTests.length;
    if (visible < 2) err(`${p}: mínimo 2 tests visibles`);
    if (hidden < 3) err(`${p}: mínimo 3 tests ocultos`);
    if (!USE_DOCKER && ex.kind === "io" && !["javascript", "typescript"].includes(ex.language)) {
      const tool = toolFor[ex.language];
      if (tool && !hasTool(tool)) {
        warn(`${p}: no hay ${tool} en esta máquina; la solución de ${ex.language} NO se verificó`);
        continue;
      }
    }
    const sol = await runExercise(ex, ex.solution, "submit", { trustedLocal: !USE_DOCKER });
    if (sol.compileError) err(`${p}: la solución no compila:\n${sol.compileError.slice(0, 800)}`);
    for (const r of sol.results.filter((x) => !x.passed)) {
      const t = ex.kind === "config" ? undefined : [...ex.tests, ...ex.hiddenTests].find((x) => x.name === r.name);
      err(`${p}: la solución falla "${r.name}" (${r.status})${r.error ? `: ${r.error.slice(0, 400)}` : ""}${r.actual !== undefined ? `\n   obtenido: ${JSON.stringify(r.actual).slice(0, 300)}\n   esperado: ${JSON.stringify(r.expected).slice(0, 300)}` : ""}${t && "input" in t ? `\n   input: ${JSON.stringify(t.input).slice(0, 200)}` : ""}`);
    }
    if (sol.unavailable) err(`${p}: ${sol.unavailable}`);
    const starter = await runExercise(ex, ex.starterCode, "submit", { trustedLocal: !USE_DOCKER });
    if (starter.total > 0 && starter.passed === starter.total) err(`${p}: el código inicial ya pasa todos los tests`);
  }
}

const args = process.argv.slice(2).filter((a) => a !== "--docker");
const all = args.includes("--all");
const targets = all ? skills.map((s) => s.id) : args;
if (!targets.length) {
  console.error("Uso: npx tsx scripts/validate-content.ts <skillId>... | --all");
  process.exit(2);
}
for (const id of targets) await validateSkill(id);

if (all) {
  const lessonSlugs = new Map<string, string>();
  for (const f of readdirSync(join(ROOT, "src/content/tracks")).filter((f) => f.endsWith(".ts"))) {
    const t = await load<Track>(join(ROOT, "src/content/tracks", f));
    for (const l of t?.lessons ?? []) {
      if (lessonSlugs.has(l.slug)) err(`slug de lección duplicado entre rutas: ${l.slug} (${lessonSlugs.get(l.slug)} y ${t!.slug})`);
      lessonSlugs.set(l.slug, t!.slug);
    }
  }
  const qids = new Set<string>();
  for (const f of readdirSync(join(ROOT, "src/content/quizzes")).filter((f) => f.endsWith(".ts"))) {
    for (const q of (await load<QuizQuestion[]>(join(ROOT, "src/content/quizzes", f))) ?? []) {
      if (qids.has(q.id)) err(`id de pregunta duplicado: ${q.id}`);
      qids.add(q.id);
    }
  }
  const eids = new Set<string>();
  for (const f of existsSync(join(ROOT, "src/content/exercises")) ? readdirSync(join(ROOT, "src/content/exercises")).filter((f) => f.endsWith(".ts")) : []) {
    for (const e of (await load<Exercise[]>(join(ROOT, "src/content/exercises", f))) ?? []) {
      if (eids.has(e.id)) err(`id de ejercicio duplicado: ${e.id}`);
      eids.add(e.id);
    }
  }
}

for (const w of warnings) console.log("⚠ " + w);
for (const e of errors) console.log("✖ " + e);
console.log(errors.length ? `\n${errors.length} errores` : `\n✔ contenido válido (${targets.join(", ")})`);
process.exit(errors.length ? 1 : 0);
