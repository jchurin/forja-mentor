import type { Block } from "./types";

/**
 * EJERCICIOS DE CÓDIGO
 * --------------------
 * Los archivos de ejercicios son SOLO DE SERVIDOR: contienen la solución de referencia
 * y los tests ocultos. El navegador solo recibe `publicExercise(...)` (enunciado, código
 * inicial y tests visibles).
 *
 * Cuatro tipos:
 *  - "io":       programa completo que lee de stdin y escribe en stdout (estilo HackerRank).
 *  - "function": JavaScript/TypeScript; el usuario define funciones y cada test evalúa una
 *                expresión (p.ej. `sum([1,2])`) cuyo resultado se compara como JSON.
 *  - "sql":      consulta SQL (dialecto SQLite) sobre un esquema con datos de prueba.
 *  - "config":   archivos de configuración / marcado (YAML, JSON, Dockerfile, HCL, HTML, CSS,
 *                texto). Se validan con funciones de chequeo escritas por nosotros.
 */

export type IoLanguage =
  | "javascript"
  | "typescript"
  | "python"
  | "java"
  | "csharp"
  | "cpp"
  | "c"
  | "go"
  | "rust"
  | "php"
  | "ruby"
  | "kotlin"
  | "swift"
  | "dart"
  | "bash"
  | "cobol";

export type ConfigLanguage = "yaml" | "json" | "dockerfile" | "hcl" | "html" | "css" | "text";

export type EditorLanguage = IoLanguage | "sql" | ConfigLanguage;

interface ExerciseBase {
  /** único globalmente, kebab-case, p.ej. "python-suma-pares" */
  id: string;
  skillId: string;
  title: string;
  difficulty: 1 | 2 | 3;
  minutes: number;
  /** Enunciado con los mismos bloques que las lecciones */
  prompt: Block[];
  hints?: string[];
}

export interface IoTest {
  name: string;
  /** Texto que recibe el programa por stdin */
  input: string;
  /** Salida esperada en stdout. Se comparan líneas sin espacios finales ni líneas vacías al final. */
  expected: string;
}

export interface IoExercise extends ExerciseBase {
  kind: "io";
  language: IoLanguage;
  starterCode: string;
  solution: string;
  tests: IoTest[];
  hiddenTests: IoTest[];
}

export type Json = null | boolean | number | string | Json[] | { [k: string]: Json };

export interface FunctionTest {
  name: string;
  /** Expresión JS evaluada después del código del usuario, p.ej. `twoSum([2,7,11,15], 9)` */
  call: string;
  /** Resultado esperado (comparación profunda por JSON) */
  expected: Json;
}

export interface FunctionExercise extends ExerciseBase {
  kind: "function";
  language: "javascript" | "typescript";
  starterCode: string;
  solution: string;
  tests: FunctionTest[];
  hiddenTests: FunctionTest[];
}

export type SqlCell = string | number | null;

export interface SqlTest {
  name: string;
  /** SQL extra que se ejecuta después del esquema (para variar los datos) */
  setup?: string;
  /** Si se define, se ejecuta DESPUÉS del SQL del usuario y se compara su resultado (para DML/DDL) */
  verify?: string;
  expected: { columns?: string[]; rows: SqlCell[][] };
  /** true si el orden de las filas importa (ORDER BY) */
  ordered?: boolean;
}

export interface SqlExercise extends ExerciseBase {
  kind: "sql";
  language: "sql";
  /** DDL + datos base (dialecto SQLite) */
  schema: string;
  starterCode: string;
  solution: string;
  tests: SqlTest[];
  hiddenTests: SqlTest[];
}

export interface ConfigContext {
  /** Texto tal cual lo escribió el usuario */
  raw: string;
  /** yaml/json: objeto parseado. html: árbol de node-html-parser. Resto: null */
  data: unknown;
  /** Líneas sin comentarios ni vacías (útil para Dockerfile, HCL, texto) */
  lines: string[];
}

export interface ConfigCheck {
  name: string;
  /** Devuelve true si pasa, o un string con el motivo del fallo (en español, accionable) */
  test: (ctx: ConfigContext) => true | string;
}

export interface ConfigExercise extends ExerciseBase {
  kind: "config";
  language: ConfigLanguage;
  starterCode: string;
  solution: string;
  checks: ConfigCheck[];
  hiddenChecks: ConfigCheck[];
}

export type Exercise = IoExercise | FunctionExercise | SqlExercise | ConfigExercise;

/** Lo único que viaja al navegador. */
export interface PublicExercise {
  id: string;
  skillId: string;
  title: string;
  difficulty: 1 | 2 | 3;
  minutes: number;
  kind: Exercise["kind"];
  language: EditorLanguage;
  prompt: Block[];
  hints: string[];
  starterCode: string;
  schema?: string;
  visibleTests: { name: string; input?: string; expected?: string; call?: string }[];
  hiddenCount: number;
}

export function publicExercise(e: Exercise): PublicExercise {
  const visibleTests =
    e.kind === "io"
      ? e.tests.map((t) => ({ name: t.name, input: t.input, expected: t.expected }))
      : e.kind === "function"
        ? e.tests.map((t) => ({ name: t.name, call: t.call, expected: JSON.stringify(t.expected) }))
        : e.kind === "sql"
          ? e.tests.map((t) => ({ name: t.name, expected: JSON.stringify(t.expected.rows) }))
          : e.checks.map((c) => ({ name: c.name }));
  const hiddenCount =
    e.kind === "config" ? e.hiddenChecks.length : e.hiddenTests.length;
  return {
    id: e.id,
    skillId: e.skillId,
    title: e.title,
    difficulty: e.difficulty,
    minutes: e.minutes,
    kind: e.kind,
    language: e.language,
    prompt: e.prompt,
    hints: e.hints ?? [],
    starterCode: e.starterCode,
    schema: e.kind === "sql" ? e.schema : undefined,
    visibleTests,
    hiddenCount,
  };
}
