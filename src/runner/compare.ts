import type { Json, SqlCell } from "@/content/exercise-types";

/** Normaliza salida estilo HackerRank: CRLF→LF, sin espacios finales por línea ni líneas vacías al final. */
export function normalizeOutput(s: string) {
  return s
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((l) => l.replace(/[ \t]+$/, ""))
    .join("\n")
    .replace(/\n+$/, "");
}

export function deepEqualJson(a: Json | undefined, b: Json | undefined): boolean {
  if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) < 1e-9 || a === b;
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return a === b;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => deepEqualJson(x, b[i]));
  const ak = Object.keys(a as object).sort();
  const bk = Object.keys(b as object).sort();
  if (ak.length !== bk.length || ak.some((k, i) => k !== bk[i])) return false;
  return ak.every((k) => deepEqualJson((a as Record<string, Json>)[k], (b as Record<string, Json>)[k]));
}

function cellEq(a: SqlCell, b: SqlCell) {
  if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) < 1e-6;
  if (typeof a === "number" && typeof b === "string") return String(a) === b;
  if (typeof a === "string" && typeof b === "number") return a === String(b);
  return a === b;
}

const rowKey = (r: SqlCell[]) => JSON.stringify(r.map((c) => (typeof c === "number" ? Math.round(c * 1e6) / 1e6 : c)));

export function rowsEqual(actual: SqlCell[][], expected: SqlCell[][], ordered: boolean) {
  if (actual.length !== expected.length) return false;
  const a = ordered ? actual : [...actual].sort((x, y) => rowKey(x).localeCompare(rowKey(y)));
  const e = ordered ? expected : [...expected].sort((x, y) => rowKey(x).localeCompare(rowKey(y)));
  return a.every((row, i) => row.length === e[i]!.length && row.every((c, j) => cellEq(c, e[i]![j]!)));
}
