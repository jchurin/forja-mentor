import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  {
    id: "javascript-sumar-valores-numericos",
    skillId: "javascript",
    kind: "io",
    language: "javascript",
    title: "Coerción explícita: sumar los valores numéricos",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "Recibes por la entrada estándar varias líneas con valores separados por espacios (puede haber líneas vacías). Un valor es **válido** si `Number(valor)` produce un número finito. Imprime la suma de los valores válidos con dos decimales y, en otra línea, cuántos valores fueron inválidos.",
      },
      { type: "h2", text: "Formato" },
      {
        type: "list",
        items: [
          "Primera línea de salida: `suma: X.XX` (usa `toFixed(2)`).",
          "Segunda línea: `invalidos: N`.",
          "Los valores se separan por uno o más espacios; ignora los espacios sobrantes.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
10 2.5 abc
12px -1
Salida:
suma: 11.50
invalidos: 2`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Lee toda la entrada con la variable global `input` o línea a línea con `readline()`, que devuelve `undefined` al final. Ojo: `Number(\"12px\")` es `NaN`, pero `parseFloat(\"12px\")` es 12. Aquí manda `Number`.",
      },
    ],
    hints: [
      "`input.split(/\\s+/).filter(Boolean)` te da todos los valores sin vacíos.",
      "`Number.isFinite(Number(v))` descarta `NaN`, `Infinity` y `-Infinity`.",
    ],
    starterCode: `const valores = input.split(/\\s+/).filter(Boolean);
let suma = 0;
let invalidos = 0;
// tu código aquí
console.log("suma: " + suma);
console.log("invalidos: " + invalidos);
`,
    solution: `const valores = input.split(/\\s+/).filter(Boolean);
let suma = 0;
let invalidos = 0;
for (const v of valores) {
  const n = Number(v);
  if (Number.isFinite(n)) suma += n;
  else invalidos++;
}
console.log("suma: " + suma.toFixed(2));
console.log("invalidos: " + invalidos);
`,
    tests: [
      { name: "ejemplo", input: "10 2.5 abc\n12px -1\n", expected: "suma: 11.50\ninvalidos: 2\n" },
      { name: "todos válidos", input: "1 2 3\n", expected: "suma: 6.00\ninvalidos: 0\n" },
    ],
    hiddenTests: [
      { name: "entrada vacía", input: "", expected: "suma: 0.00\ninvalidos: 0\n" },
      { name: "hexadecimal y exponente", input: "0x10 1e3\n  \n0.25\n", expected: "suma: 1016.25\ninvalidos: 0\n" },
      { name: "Infinity y NaN no cuentan", input: "Infinity -Infinity NaN 5\n", expected: "suma: 5.00\ninvalidos: 3\n" },
      { name: "negativos y espacios extra", input: "   -3.5    -1.25\n\n\n4 x y\n", expected: "suma: -0.75\ninvalidos: 2\n" },
    ],
  },
  {
    id: "javascript-memoizar-funcion",
    skillId: "javascript",
    kind: "function",
    language: "javascript",
    title: "Memoización con closures y Map",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "Implementa `memoizar(fn)`, que devuelve una nueva función con el mismo comportamiento que `fn` pero que **cachea** los resultados: si se llama otra vez con los mismos argumentos, devuelve el valor guardado sin volver a ejecutar `fn`. Los argumentos serán primitivos (números, strings, booleanos, `null`), y la clave de caché debe distinguir tipos: `f(1)` y `f(\"1\")` son llamadas distintas.",
      },
      {
        type: "p",
        text: "La función devuelta debe exponer además una propiedad `llamadas` con el número de veces que se ejecutó realmente `fn`.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `const cuadrado = memoizar((x) => x * x);
cuadrado(4); // 16 (ejecuta fn)
cuadrado(4); // 16 (desde la caché)
cuadrado.llamadas; // 1`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Un closure guarda el `Map` de caché. Para la clave, `JSON.stringify(args)` distingue `1` de `\"1\"`. Usa `cache.has(clave)` y no `cache.get(clave)` para que los resultados `undefined` o `0` también se cacheen.",
      },
    ],
    hints: [
      "Usa parámetros rest: `return function (...args) { ... }`.",
      "Las funciones son objetos: puedes hacer `memo.llamadas = 0` y actualizarla.",
    ],
    starterCode: `function memoizar(fn) {
  // tu código aquí
  return fn;
}
`,
    solution: `function memoizar(fn) {
  const cache = new Map();
  const memo = function (...args) {
    const clave = JSON.stringify(args);
    if (cache.has(clave)) return cache.get(clave);
    memo.llamadas++;
    const valor = fn.apply(this, args);
    cache.set(clave, valor);
    return valor;
  };
  memo.llamadas = 0;
  return memo;
}
`,
    tests: [
      { name: "devuelve el resultado", call: `memoizar((x) => x * x)(4)`, expected: 16 },
      { name: "cachea llamadas repetidas", call: `(() => { const f = memoizar((x) => x * 2); f(3); f(3); f(3); return f.llamadas; })()`, expected: 1 },
    ],
    hiddenTests: [
      { name: "varios argumentos", call: `(() => { const f = memoizar((a, b) => a + b); return [f(1, 2), f(1, 2), f(2, 1), f.llamadas]; })()`, expected: [3, 3, 3, 2] },
      { name: "distingue tipos", call: `(() => { const f = memoizar((x) => typeof x); return [f(1), f("1"), f.llamadas]; })()`, expected: ["number", "string", 2] },
      { name: "cachea resultados falsy", call: `(() => { let n = 0; const f = memoizar(() => { n++; return 0; }); f(); f(); f(); return [n, f.llamadas]; })()`, expected: [1, 1] },
      { name: "cachea undefined", call: `(() => { const f = memoizar((x) => undefined); f(1); f(1); return f.llamadas; })()`, expected: 1 },
      { name: "fibonacci memoizado es rápido", call: `(() => { const fib = memoizar((n) => n < 2 ? n : fib(n - 1) + fib(n - 2)); return [fib(70), fib.llamadas]; })()`, expected: [190392490709135, 71] },
    ],
  },
  {
    id: "javascript-ranking-de-dominios",
    skillId: "javascript",
    kind: "io",
    language: "javascript",
    title: "Ranking de dominios de email",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "La primera línea contiene `n`. Las siguientes `n` líneas contienen una dirección de email cada una. Normaliza cada email (quita espacios al inicio y al final y pásalo a minúsculas). Un email es **válido** si contiene exactamente una `@` y tanto la parte local como el dominio no están vacíos. Ignora los inválidos y los **duplicados** (el mismo email normalizado cuenta una sola vez).",
      },
      {
        type: "p",
        text: "Imprime cada dominio con su número de emails únicos, en formato `dominio cantidad`, ordenados por cantidad descendente y, en caso de empate, por dominio en orden alfabético ascendente (comparación simple de strings). Si no hay ningún email válido, imprime `sin datos`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
5
ana@forja.dev
  Luis@Ejemplo.com
ANA@forja.dev
eva@ejemplo.com
roto@
Salida:
ejemplo.com 2
forja.dev 1`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Un `Set` elimina duplicados en O(1) y un `Map` lleva la cuenta por dominio. Para ordenar por dos criterios: `(a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)`.",
      },
    ],
    hints: [
      "Lee `n` con `Number(readline())` y luego `n` líneas más con `readline()`.",
      "`email.split(\"@\")` debe tener longitud exactamente 2.",
    ],
    starterCode: `const n = Number(readline());
const conteo = new Map();
for (let i = 0; i < n; i++) {
  const email = readline();
  // tu código aquí
}
console.log("sin datos");
`,
    solution: `const n = Number(readline());
const vistos = new Set();
const conteo = new Map();
for (let i = 0; i < n; i++) {
  const email = (readline() ?? "").trim().toLowerCase();
  const partes = email.split("@");
  if (partes.length !== 2 || !partes[0] || !partes[1]) continue;
  if (vistos.has(email)) continue;
  vistos.add(email);
  conteo.set(partes[1], (conteo.get(partes[1]) ?? 0) + 1);
}
const filas = [...conteo].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
if (filas.length === 0) console.log("sin datos");
for (const [dominio, cantidad] of filas) console.log(dominio + " " + cantidad);
`,
    tests: [
      { name: "ejemplo", input: "5\nana@forja.dev\n  Luis@Ejemplo.com\nANA@forja.dev\neva@ejemplo.com\nroto@\n", expected: "ejemplo.com 2\nforja.dev 1\n" },
      { name: "empate alfabético", input: "2\nx@b.io\ny@a.io\n", expected: "a.io 1\nb.io 1\n" },
    ],
    hiddenTests: [
      { name: "sin válidos", input: "3\n@a.com\nsinarroba\na@@b.com\n", expected: "sin datos\n" },
      { name: "n = 0", input: "0\n", expected: "sin datos\n" },
      { name: "duplicados con mayúsculas y espacios", input: "4\n A@X.COM \na@x.com\nb@x.com\nc@y.com\n", expected: "x.com 2\ny.com 1\n" },
      { name: "varios dominios y orden", input: "7\na@m.org\nb@m.org\nc@z.org\nd@z.org\ne@z.org\nf@a.org\ng@m.org\n", expected: "m.org 3\nz.org 3\na.org 1\n" },
      { name: "unicode en la parte local", input: "3\nmaría@correo.es\nJOSÉ@correo.es\nmaría@correo.es\n", expected: "correo.es 2\n" },
    ],
  },
  {
    id: "javascript-generadores-perezosos",
    skillId: "javascript",
    kind: "function",
    language: "javascript",
    title: "Pipelines perezosos con generadores",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "Implementa tres funciones generadoras que trabajen con **cualquier iterable**, incluidos iterables infinitos, sin crear arrays intermedios:",
      },
      {
        type: "list",
        items: [
          "`mapear(iterable, fn)`: produce `fn(x)` para cada elemento.",
          "`filtrar(iterable, pred)`: produce solo los elementos para los que `pred(x)` es truthy.",
          "`tomar(iterable, n)`: produce como máximo los `n` primeros elementos y se detiene. Con `n <= 0` no produce nada **y no consume ningún elemento**.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `function* naturales() { let i = 1; while (true) yield i++; }

[...tomar(filtrar(mapear(naturales(), (x) => x * x), (x) => x % 2 === 1), 3)];
// → [1, 9, 25]`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si conviertes el iterable a array (`[...iterable]` o `Array.from`), los tests con secuencias infinitas no terminarán nunca. Usa `function*`, `for...of` y `yield`.",
      },
    ],
    hints: [
      "En `tomar`, comprueba `n <= 0` antes de empezar el `for...of`, y haz `return` justo después de entregar el elemento número `n`.",
      "Salir de un `for...of` con `return` o `break` cierra correctamente el iterador interno.",
    ],
    starterCode: `function* mapear(iterable, fn) {
  // tu código aquí
}

function* filtrar(iterable, pred) {
  // tu código aquí
}

function* tomar(iterable, n) {
  // tu código aquí
}
`,
    solution: `function* mapear(iterable, fn) {
  for (const x of iterable) yield fn(x);
}

function* filtrar(iterable, pred) {
  for (const x of iterable) if (pred(x)) yield x;
}

function* tomar(iterable, n) {
  if (n <= 0) return;
  let restantes = n;
  for (const x of iterable) {
    yield x;
    if (--restantes === 0) return;
  }
}
`,
    tests: [
      { name: "mapear un array", call: `[...mapear([1, 2, 3], (x) => x * 10)]`, expected: [10, 20, 30] },
      { name: "pipeline sobre infinito", call: `(() => { function* nat() { let i = 1; while (true) yield i++; } return [...tomar(filtrar(mapear(nat(), (x) => x * x), (x) => x % 2 === 1), 3)]; })()`, expected: [1, 9, 25] },
    ],
    hiddenTests: [
      { name: "tomar más de lo que hay", call: `[...tomar("hola", 10)]`, expected: ["h", "o", "l", "a"] },
      { name: "tomar 0 no consume", call: `(() => { let pedidos = 0; function* g() { while (true) { pedidos++; yield 1; } } [...tomar(g(), 0)]; return pedidos; })()`, expected: 0 },
      { name: "no pide de más", call: `(() => { let pedidos = 0; function* g() { while (true) { pedidos++; yield pedidos; } } const r = [...tomar(g(), 3)]; return [r, pedidos]; })()`, expected: [[1, 2, 3], 3] },
      { name: "funciona con Set y vacío", call: `[[...filtrar(new Set([1, 2, 3, 4]), (x) => x > 2)], [...mapear([], (x) => x)]]`, expected: [[3, 4], []] },
      { name: "es perezoso", call: `(() => { const vistos = []; const it = mapear([1, 2, 3], (x) => { vistos.push(x); return x; }); it.next(); return vistos; })()`, expected: [1] },
    ],
  },
  {
    id: "javascript-merge-profundo-seguro",
    skillId: "javascript",
    kind: "function",
    language: "javascript",
    title: "Merge profundo a prueba de prototype pollution",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Implementa `mergeProfundo(destino, ...origenes)`, que combina en un **objeto nuevo** las propiedades propias enumerables de `destino` y de cada origen, en orden (los posteriores ganan). Reglas:",
      },
      {
        type: "list",
        items: [
          "Si en ambos lados el valor es un objeto plano (no `null`, no array), se combinan recursivamente.",
          "Los arrays y los primitivos se **reemplazan**, no se combinan; los arrays se copian para no compartir referencias.",
          "Ignora por completo las claves `__proto__`, `constructor` y `prototype` en cualquier nivel.",
          "No modifiques ninguno de los objetos recibidos.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `mergeProfundo({ a: 1, b: { x: 1 } }, { b: { y: 2 }, c: [1] });
// → { a: 1, b: { x: 1, y: 2 }, c: [1] }

mergeProfundo({}, JSON.parse('{"__proto__": {"admin": true}}'));
// → {}   y ({}).admin sigue siendo undefined`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "`JSON.parse` crea `__proto__` como propiedad **propia**, así que `Object.keys` la devuelve. Si la asignas con `resultado[clave] = ...`, modificas el prototipo. Filtra las claves peligrosas antes de cualquier asignación.",
      },
    ],
    hints: [
      "Escribe un helper `esPlano(v)` que devuelva true para objetos no nulos que no son arrays.",
      "Recorre con `Object.keys(origen)` (solo propias) en lugar de `for...in`.",
    ],
    starterCode: `function mergeProfundo(destino, ...origenes) {
  const resultado = { ...destino };
  for (const origen of origenes) {
    for (const clave in origen) {
      // TODO: recursión, copias y claves peligrosas
      resultado[clave] = origen[clave];
    }
  }
  return resultado;
}
`,
    solution: `const PROHIBIDAS = new Set(["__proto__", "constructor", "prototype"]);

function esPlano(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function clonar(v) {
  if (Array.isArray(v)) return v.map(clonar);
  if (esPlano(v)) return mergeProfundo({}, v);
  return v;
}

function mergeProfundo(destino, ...origenes) {
  const resultado = {};
  for (const fuente of [destino, ...origenes]) {
    if (!esPlano(fuente)) continue;
    for (const clave of Object.keys(fuente)) {
      if (PROHIBIDAS.has(clave)) continue;
      const v = fuente[clave];
      if (esPlano(v) && esPlano(resultado[clave])) {
        resultado[clave] = mergeProfundo(resultado[clave], v);
      } else {
        resultado[clave] = clonar(v);
      }
    }
  }
  return resultado;
}
`,
    tests: [
      { name: "combina anidados", call: `mergeProfundo({ a: 1, b: { x: 1 } }, { b: { y: 2 }, c: [1] })`, expected: { a: 1, b: { x: 1, y: 2 }, c: [1] } },
      { name: "bloquea __proto__", call: `(() => { const r = mergeProfundo({}, JSON.parse('{"__proto__": {"admin": true}}')); return [({}).admin === undefined, Object.keys(r).length]; })()`, expected: [true, 0] },
    ],
    hiddenTests: [
      { name: "__proto__ anidado", call: `(() => { mergeProfundo({ a: {} }, JSON.parse('{"a": {"__proto__": {"admin": true}}}')); return ({}).admin === undefined; })()`, expected: true },
      { name: "constructor.prototype", call: `(() => { mergeProfundo({}, JSON.parse('{"constructor": {"prototype": {"hack": 1}}}')); return ({}).hack === undefined; })()`, expected: true },
      { name: "no muta las entradas", call: `(() => { const a = { n: { x: 1 } }; const b = { n: { y: 2 } }; const r = mergeProfundo(a, b); r.n.z = 3; return [a, b]; })()`, expected: [{ n: { x: 1 } }, { n: { y: 2 } }] },
      { name: "arrays se reemplazan y copian", call: `(() => { const src = { l: [1, 2] }; const r = mergeProfundo({ l: [9, 9, 9] }, src); r.l.push(3); return [r.l, src.l]; })()`, expected: [[1, 2, 3], [1, 2]] },
      { name: "varios orígenes y reemplazo de tipos", call: `mergeProfundo({ a: { x: 1 }, b: 1 }, { a: 5 }, { a: { y: 2 }, b: { z: null } })`, expected: { a: { y: 2 }, b: { z: null } } },
    ],
  },
];

export default exercises;
