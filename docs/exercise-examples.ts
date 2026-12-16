/**
 * EJEMPLOS DE REFERENCIA de los 4 tipos de ejercicio (no se cargan en la app).
 * Copia la forma; escribe ejercicios propios para tu tecnología.
 */
import type { Exercise } from "../src/content/exercise-types";

const examples: Exercise[] = [
  // ── 1) "function" (JavaScript/TypeScript): cada test evalúa una expresión ──
  {
    id: "javascript-agrupar-por",
    skillId: "javascript",
    kind: "function",
    language: "javascript",
    title: "Agrupar elementos por una clave",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "Implementa `groupBy(items, key)` que devuelva un objeto cuyas claves son los valores de `item[key]` y cuyos valores son arrays con los elementos, en el orden original." },
      { type: "code", lang: "javascript", code: `groupBy([{t:"a",n:1},{t:"b",n:2},{t:"a",n:3}], "t")
// → { a: [{t:"a",n:1},{t:"a",n:3}], b: [{t:"b",n:2}] }` },
      { type: "callout", tone: "tip", text: "No modifiques el array de entrada." },
    ],
    hints: ["`reduce` o un `for...of` con un objeto acumulador funcionan bien."],
    starterCode: `function groupBy(items, key) {
  // tu código aquí
}
`,
    solution: `function groupBy(items, key) {
  const out = {};
  for (const it of items) {
    const k = it[key];
    (out[k] ??= []).push(it);
  }
  return out;
}
`,
    tests: [
      { name: "agrupa por tipo", call: `groupBy([{t:"a",n:1},{t:"b",n:2},{t:"a",n:3}], "t")`, expected: { a: [{ t: "a", n: 1 }, { t: "a", n: 3 }], b: [{ t: "b", n: 2 }] } },
      { name: "array vacío", call: `groupBy([], "t")`, expected: {} },
    ],
    hiddenTests: [
      { name: "una sola clave", call: `groupBy([{k:1},{k:1}], "k")`, expected: { "1": [{ k: 1 }, { k: 1 }] } },
      { name: "no muta la entrada", call: `(() => { const a=[{k:"x"}]; groupBy(a,"k"); return a; })()`, expected: [{ k: "x" }] },
      { name: "muchas claves", call: `Object.keys(groupBy(Array.from({length:50},(_, i)=>({k:i%5})), "k")).length`, expected: 5 },
    ],
  },

  // ── 2) "io" (cualquier lenguaje): lee stdin, escribe stdout ──
  {
    id: "python-suma-de-pares",
    skillId: "python",
    kind: "io",
    language: "python",
    title: "Suma de pares",
    difficulty: 1,
    minutes: 10,
    prompt: [
      { type: "p", text: "La primera línea trae `n`. La segunda, `n` enteros separados por espacios. Imprime la suma de los números pares." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
5
1 2 3 4 5
Salida:
6` },
      { type: "callout", tone: "info", text: "Lee con `input()` o `sys.stdin`." },
    ],
    starterCode: `import sys

def main():
    data = sys.stdin.read().split()
    # tu código aquí

main()
`,
    solution: `import sys

def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = map(int, data[1:1 + n])
    print(sum(x for x in nums if x % 2 == 0))

main()
`,
    tests: [
      { name: "ejemplo", input: "5\n1 2 3 4 5\n", expected: "6\n" },
      { name: "sin pares", input: "3\n1 3 5\n", expected: "0\n" },
    ],
    hiddenTests: [
      { name: "negativos", input: "4\n-2 -3 4 7\n", expected: "2\n" },
      { name: "un elemento", input: "1\n8\n", expected: "8\n" },
      { name: "grande", input: "6\n1000000 2 2 2 2 1\n", expected: "1000008\n" },
    ],
  },

  // ── 3) "sql" (dialecto SQLite) ──
  {
    id: "sql-clientes-con-mas-pedidos",
    skillId: "sql",
    kind: "sql",
    language: "sql",
    title: "Clientes con más pedidos",
    difficulty: 2,
    minutes: 12,
    prompt: [{ type: "p", text: "Devuelve `nombre` y `total_pedidos` de los clientes con al menos 2 pedidos, ordenados por `total_pedidos` descendente y luego por `nombre`." }, { type: "callout", tone: "tip", text: "Usa `GROUP BY` y `HAVING`." }],
    schema: `CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);
CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER REFERENCES clientes(id), total REAL);
INSERT INTO clientes VALUES (1,'Ana'),(2,'Beto'),(3,'Caro');
INSERT INTO pedidos VALUES (1,1,10),(2,1,20),(3,2,5),(4,3,7),(5,3,8),(6,3,1);`,
    starterCode: `SELECT nombre
FROM clientes;
`,
    solution: `SELECT c.nombre, COUNT(*) AS total_pedidos
FROM clientes c JOIN pedidos p ON p.cliente_id = c.id
GROUP BY c.id
HAVING COUNT(*) >= 2
ORDER BY total_pedidos DESC, c.nombre;
`,
    tests: [
      { name: "datos base", expected: { columns: ["nombre", "total_pedidos"], rows: [["Caro", 3], ["Ana", 2]] }, ordered: true },
      { name: "nadie repite", setup: "DELETE FROM pedidos WHERE id IN (2,5,6);", expected: { rows: [] } },
    ],
    hiddenTests: [
      { name: "empate", setup: "INSERT INTO pedidos VALUES (7,1,3);", expected: { rows: [["Ana", 3], ["Caro", 3]] }, ordered: true },
      { name: "nuevo cliente", setup: "INSERT INTO clientes VALUES (4,'Dani'); INSERT INTO pedidos VALUES (8,4,1),(9,4,2);", expected: { rows: [["Caro", 3], ["Ana", 2], ["Dani", 2]] }, ordered: true },
      { name: "sin pedidos", setup: "DELETE FROM pedidos;", expected: { rows: [] } },
    ],
  },

  // ── 4) "config": YAML/JSON/Dockerfile/HCL/HTML/CSS/texto con chequeos propios ──
  {
    id: "docker-dockerfile-seguro",
    skillId: "docker",
    kind: "config",
    language: "dockerfile",
    title: "Un Dockerfile de producción seguro",
    difficulty: 2,
    minutes: 15,
    prompt: [{ type: "p", text: "Escribe un Dockerfile para una app Node que use una imagen base con versión fija, instale dependencias con `npm ci`, y corra como usuario no root." }, { type: "callout", tone: "warning", text: "Nunca uses la etiqueta `latest` en producción." }],
    starterCode: `FROM node:latest
COPY . .
RUN npm install
CMD ["node", "server.js"]
`,
    solution: `FROM node:22.12-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
USER node
EXPOSE 3000
CMD ["node", "server.js"]
`,
    checks: [
      { name: "imagen base con versión fija", test: ({ lines }) => { const f = lines.find((l) => /^FROM\s/i.test(l)); return f && /:\d/.test(f) && !/:latest\b/i.test(f) ? true : "Fija la versión de la imagen base, p.ej. node:22.12-alpine"; } },
      { name: "usa npm ci", test: ({ lines }) => lines.some((l) => /^RUN\s.*npm ci/i.test(l)) || "Usa `npm ci` para instalaciones reproducibles" },
    ],
    hiddenChecks: [
      { name: "corre como usuario no root", test: ({ lines }) => { const u = [...lines].reverse().find((l) => /^USER\s/i.test(l)); return u && !/^USER\s+(root|0)\b/i.test(u) ? true : "Agrega USER con un usuario sin privilegios"; } },
      { name: "copia package.json antes que el código (caché)", test: ({ lines }) => { const i = lines.findIndex((l) => /^COPY\s+package/i.test(l)); const j = lines.findIndex((l) => /^COPY\s+\.\s/i.test(l)); return i >= 0 && (j < 0 || i < j) ? true : "Copia package*.json y ejecuta npm ci antes de copiar el resto"; } },
      { name: "define CMD en forma exec", test: ({ lines }) => lines.some((l) => /^CMD\s*\[/i.test(l)) || "Usa la forma exec: CMD [\"node\", \"server.js\"]" },
    ],
  },
];

export default examples;
