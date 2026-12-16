import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  // ── 1) Result type para parsear enteros ──
  {
    id: "typescript-parsear-entero-result",
    skillId: "typescript",
    kind: "function",
    language: "typescript",
    title: "Parsear enteros con un tipo Result",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "En lugar de lanzar excepciones o devolver `NaN`, vas a devolver un **Result**: una unión discriminada que obliga a quien llama a tratar el caso de error. Implementa `parseEntero(texto: string): Result<number, ErrorParseo>`.",
      },
      {
        type: "code",
        lang: "ts",
        code: `type ErrorParseo = "vacio" | "formato" | "rango";
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };`,
      },
      { type: "h2", text: "Reglas" },
      {
        type: "list",
        items: [
          "Ignora los espacios al inicio y al final (`trim`). Si no queda nada, el error es `\"vacio\"`.",
          "Solo se aceptan dígitos ASCII `0-9`, con un signo `+` o `-` opcional al inicio. Cualquier otra cosa (decimales, letras, espacios internos, `1e3`, dígitos de otros alfabetos) es `\"formato\"`.",
          "Si el número no es un entero seguro (`Number.isSafeInteger`), el error es `\"rango\"`.",
          "En caso de éxito devuelve `{ ok: true, value: n }`.",
        ],
      },
      {
        type: "code",
        lang: "ts",
        code: `parseEntero(" 42 ")   // → { ok: true, value: 42 }
parseEntero("4.2")    // → { ok: false, error: "formato" }
parseEntero("")       // → { ok: false, error: "vacio" }`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "`Number(\"\")` es `0` y `parseInt(\"12abc\")` es `12`: ninguno sirve para validar. Comprueba el formato con una expresión regular antes de convertir.",
      },
    ],
    hints: [
      "La expresión `/^[+-]?[0-9]+$/` describe exactamente el formato válido.",
      "Comprueba primero vacío, después formato y por último rango.",
    ],
    starterCode: `type ErrorParseo = "vacio" | "formato" | "rango";
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function parseEntero(texto: string): Result<number, ErrorParseo> {
  // tu código aquí
  return { ok: false, error: "formato" };
}
`,
    solution: `type ErrorParseo = "vacio" | "formato" | "rango";
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function parseEntero(texto: string): Result<number, ErrorParseo> {
  const limpio = texto.trim();
  if (limpio === "") return { ok: false, error: "vacio" };
  if (!/^[+-]?[0-9]+$/.test(limpio)) return { ok: false, error: "formato" };
  const n = Number(limpio);
  if (!Number.isSafeInteger(n)) return { ok: false, error: "rango" };
  return { ok: true, value: n };
}
`,
    tests: [
      { name: "entero con espacios", call: `parseEntero(" 42 ")`, expected: { ok: true, value: 42 } },
      { name: "decimal no válido", call: `parseEntero("4.2")`, expected: { ok: false, error: "formato" } },
      { name: "cadena vacía", call: `parseEntero("")`, expected: { ok: false, error: "vacio" } },
    ],
    hiddenTests: [
      { name: "negativos y signo +", call: `[parseEntero("-17"), parseEntero("+8")]`, expected: [{ ok: true, value: -17 }, { ok: true, value: 8 }] },
      { name: "solo espacios", call: `parseEntero("   \\t ")`, expected: { ok: false, error: "vacio" } },
      { name: "fuera de rango", call: `[parseEntero("9007199254740993"), parseEntero("9007199254740991")]`, expected: [{ ok: false, error: "rango" }, { ok: true, value: 9007199254740991 }] },
      { name: "formatos engañosos", call: `["12abc", "1e3", "1 000", "0x1F", "-", "٣"].map((t) => parseEntero(t).ok)`, expected: [false, false, false, false, false, false] },
      { name: "ceros a la izquierda", call: `parseEntero("007")`, expected: { ok: true, value: 7 } },
    ],
  },

  // ── 2) Unión discriminada con comprobación exhaustiva ──
  {
    id: "typescript-areas-union-discriminada",
    skillId: "typescript",
    kind: "function",
    language: "typescript",
    title: "Áreas con uniones discriminadas",
    difficulty: 1,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "Modela figuras geométricas como una unión discriminada por la propiedad `tipo` e implementa dos funciones:",
      },
      {
        type: "code",
        lang: "ts",
        code: `type Figura =
  | { tipo: "circulo"; radio: number }
  | { tipo: "rectangulo"; ancho: number; alto: number }
  | { tipo: "triangulo"; base: number; altura: number };

area(figura: Figura): number          // área exacta, sin redondear
areaTotal(figuras: Figura[]): number  // suma de áreas, redondeada a 2 decimales`,
      },
      {
        type: "list",
        items: [
          "Círculo: `Math.PI * radio²`. Rectángulo: `ancho * alto`. Triángulo: `base * altura / 2`.",
          "Si alguna medida es negativa, `area` debe lanzar un `Error` con el mensaje `\"medida negativa\"`.",
          "Si llega un `tipo` desconocido (datos que vinieron de fuera), lanza un `Error` con el mensaje `\"figura desconocida: <tipo>\"`. Usa una función `assertNever(x: never): never` en el `default` del `switch`.",
          "`areaTotal([])` es `0`. Redondea con `Math.round(x * 100) / 100`.",
        ],
      },
      {
        type: "code",
        lang: "ts",
        code: `areaTotal([{ tipo: "rectangulo", ancho: 2, alto: 3 }, { tipo: "triangulo", base: 4, altura: 5 }])
// → 16`,
      },
      {
        type: "callout",
        tone: "info",
        text: "En TypeScript, `assertNever` hace que el compilador falle si añades una figura nueva y olvidas tratarla. En runtime, además, te protege de datos externos inválidos.",
      },
    ],
    hints: [
      "Dentro de cada `case`, TypeScript ya sabe qué propiedades existen: no necesitas casts.",
      "En `assertNever`, accede al tipo con `(x as { tipo?: unknown }).tipo` para construir el mensaje.",
    ],
    starterCode: `type Figura =
  | { tipo: "circulo"; radio: number }
  | { tipo: "rectangulo"; ancho: number; alto: number }
  | { tipo: "triangulo"; base: number; altura: number };

function assertNever(x: never): never {
  throw new Error("figura desconocida");
}

function area(figura: Figura): number {
  // tu código aquí
  return 0;
}

function areaTotal(figuras: Figura[]): number {
  // tu código aquí
  return 0;
}
`,
    solution: `type Figura =
  | { tipo: "circulo"; radio: number }
  | { tipo: "rectangulo"; ancho: number; alto: number }
  | { tipo: "triangulo"; base: number; altura: number };

function assertNever(x: never): never {
  throw new Error(\`figura desconocida: \${String((x as { tipo?: unknown }).tipo)}\`);
}

function noNegativas(...medidas: number[]): void {
  if (medidas.some((m) => m < 0)) throw new Error("medida negativa");
}

function area(figura: Figura): number {
  switch (figura.tipo) {
    case "circulo":
      noNegativas(figura.radio);
      return Math.PI * figura.radio ** 2;
    case "rectangulo":
      noNegativas(figura.ancho, figura.alto);
      return figura.ancho * figura.alto;
    case "triangulo":
      noNegativas(figura.base, figura.altura);
      return (figura.base * figura.altura) / 2;
    default:
      return assertNever(figura);
  }
}

function areaTotal(figuras: Figura[]): number {
  const total = figuras.reduce((acc, f) => acc + area(f), 0);
  return Math.round(total * 100) / 100;
}
`,
    tests: [
      { name: "rectángulo y triángulo", call: `areaTotal([{ tipo: "rectangulo", ancho: 2, alto: 3 }, { tipo: "triangulo", base: 4, altura: 5 }])`, expected: 16 },
      { name: "círculo redondeado", call: `areaTotal([{ tipo: "circulo", radio: 1 }])`, expected: 3.14 },
      { name: "lista vacía", call: `areaTotal([])`, expected: 0 },
    ],
    hiddenTests: [
      { name: "área exacta sin redondear", call: `area({ tipo: "circulo", radio: 2 }) === Math.PI * 4`, expected: true },
      { name: "medida negativa", call: `(() => { try { area({ tipo: "rectangulo", ancho: -1, alto: 2 }); return "sin error"; } catch (e) { return e.message; } })()`, expected: "medida negativa" },
      { name: "tipo desconocido", call: `(() => { try { area({ tipo: "hexagono", lado: 2 }); return "sin error"; } catch (e) { return e.message; } })()`, expected: "figura desconocida: hexagono" },
      { name: "medidas cero", call: `areaTotal([{ tipo: "triangulo", base: 0, altura: 10 }, { tipo: "circulo", radio: 0 }])`, expected: 0 },
      { name: "muchas figuras", call: `areaTotal(Array.from({ length: 100 }, (_, i) => ({ tipo: "circulo", radio: 0.5 })))`, expected: 78.54 },
    ],
  },

  // ── 3) Utilidades genéricas getIn / setIn inmutables ──
  {
    id: "typescript-get-set-por-ruta-inmutable",
    skillId: "typescript",
    kind: "function",
    language: "typescript",
    title: "Leer y escribir por ruta sin mutar",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Librerías de formularios y de estado (React Hook Form, Immer, lodash) acceden a datos anidados con rutas como `\"usuario.direcciones.0.ciudad\"` y las tipan con template literal types. Implementa las dos funciones genéricas en runtime:",
      },
      {
        type: "code",
        lang: "ts",
        code: `getIn<T>(obj: unknown, ruta: string, porDefecto: T): unknown | T
setIn<O>(obj: O, ruta: string, valor: unknown): O`,
      },
      { type: "h2", text: "Reglas" },
      {
        type: "list",
        items: [
          "La ruta se separa por `.`. La ruta vacía `\"\"` se refiere al propio objeto: `getIn` devuelve `obj` y `setIn` devuelve `valor`.",
          "`getIn` devuelve `porDefecto` si algún tramo intermedio es `null`, `undefined` o no es un objeto, o si la propiedad final no existe (valor `undefined`). Un valor `null` o `0` existente se devuelve tal cual.",
          "`setIn` **no muta** la entrada: copia solo los nodos del camino (copia superficial de objetos con spread y de arrays con `slice`) y reutiliza el resto por referencia (structural sharing).",
          "Si falta un tramo intermedio en `setIn`, créalo: un array `[]` si la **siguiente** clave es un entero no negativo (`/^\\d+$/`), o un objeto `{}` en otro caso.",
          "Si el nodo actual es un array y la clave es numérica, usa el índice numérico.",
        ],
      },
      {
        type: "code",
        lang: "ts",
        code: `const estado = { usuario: { nombre: "Ana", tags: ["a"] }, tema: "claro" };
getIn(estado, "usuario.tags.0", null)        // → "a"
getIn(estado, "usuario.edad", 18)            // → 18
setIn(estado, "usuario.nombre", "Bea")
// → { usuario: { nombre: "Bea", tags: ["a"] }, tema: "claro" }  (estado no cambia)`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Structural sharing es lo que permite a React o Svelte detectar cambios comparando referencias: solo cambian las referencias del camino modificado.",
      },
    ],
    hints: [
      "Resuelve `setIn` de forma recursiva: `setIn(obj, [k, ...resto], v)` copia `obj` y asigna en la copia `copia[k] = setIn(obj?.[k], resto, v)`.",
      "Para crear el contenedor que falta, mira la clave siguiente, no la actual.",
    ],
    starterCode: `function getIn<T>(obj: unknown, ruta: string, porDefecto: T): unknown {
  // tu código aquí
  return porDefecto;
}

function setIn<O>(obj: O, ruta: string, valor: unknown): O {
  // tu código aquí
  return obj;
}
`,
    solution: `type Contenedor = Record<string, unknown> | unknown[];

const esIndice = (k: string): boolean => /^\\d+$/.test(k);

function getIn<T>(obj: unknown, ruta: string, porDefecto: T): unknown {
  if (ruta === "") return obj;
  let actual: unknown = obj;
  for (const clave of ruta.split(".")) {
    if (actual === null || typeof actual !== "object") return porDefecto;
    actual = (actual as Record<string, unknown>)[clave];
  }
  return actual === undefined ? porDefecto : actual;
}

function setEn(nodo: unknown, claves: string[], valor: unknown): unknown {
  if (claves.length === 0) return valor;
  const [clave, ...resto] = claves as [string, ...string[]];
  let copia: Contenedor;
  if (Array.isArray(nodo)) copia = nodo.slice();
  else if (nodo !== null && typeof nodo === "object") copia = { ...(nodo as Record<string, unknown>) };
  else copia = esIndice(clave) ? [] : {};
  if (Array.isArray(copia) && esIndice(clave)) {
    const i = Number(clave);
    copia[i] = setEn(copia[i], resto, valor);
  } else {
    const o = copia as Record<string, unknown>;
    o[clave] = setEn(o[clave], resto, valor);
  }
  return copia;
}

function setIn<O>(obj: O, ruta: string, valor: unknown): O {
  if (ruta === "") return valor as O;
  return setEn(obj, ruta.split("."), valor) as O;
}
`,
    tests: [
      { name: "getIn anidado y con defecto", call: `(() => { const e = { usuario: { nombre: "Ana", tags: ["a"] }, tema: "claro" }; return [getIn(e, "usuario.tags.0", null), getIn(e, "usuario.edad", 18)]; })()`, expected: ["a", 18] },
      { name: "setIn sin mutar", call: `(() => { const e = { usuario: { nombre: "Ana", tags: ["a"] }, tema: "claro" }; const r = setIn(e, "usuario.nombre", "Bea"); return [r, e.usuario.nombre]; })()`, expected: [{ usuario: { nombre: "Bea", tags: ["a"] }, tema: "claro" }, "Ana"] },
    ],
    hiddenTests: [
      { name: "structural sharing", call: `(() => { const e = { a: { x: 1 }, b: { y: [1, 2] } }; const r = setIn(e, "a.x", 2); return [r.b === e.b, r.a !== e.a, r !== e]; })()`, expected: [true, true, true] },
      { name: "crea arrays y objetos intermedios", call: `setIn({}, "lista.0.nombre", "x")`, expected: { lista: [{ nombre: "x" }] } },
      { name: "valores falsy existentes", call: `(() => { const e = { a: 0, b: null, c: { d: false } }; return [getIn(e, "a", 9), getIn(e, "b", 9), getIn(e, "c.d", 9), getIn(e, "b.z", 9)]; })()`, expected: [0, null, false, 9] },
      { name: "arrays sin mutar", call: `(() => { const e = { l: [10, 20, 30] }; const r = setIn(e, "l.1", 99); return [r.l, e.l, Array.isArray(r.l)]; })()`, expected: [[10, 99, 30], [10, 20, 30], true] },
      { name: "ruta vacía y primitivo intermedio", call: `[getIn(5, "", 0), setIn({ a: 1 }, "", "nuevo"), getIn({ a: "texto" }, "a.length.x", "def"), setIn({ a: 1 }, "a.b", 2)]`, expected: [5, "nuevo", "def", { a: { b: 2 } }] },
    ],
  },

  // ── 4) Máquina de estados tipada ──
  {
    id: "typescript-maquina-estados-pedido",
    skillId: "typescript",
    kind: "function",
    language: "typescript",
    title: "Máquina de estados de un pedido",
    difficulty: 2,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Implementa el reducer de un pedido de e-commerce con estados y eventos como uniones discriminadas. `transicion(estado, evento)` devuelve el **nuevo** estado sin mutar el anterior; si el evento no es válido en el estado actual, devuelve **el mismo objeto** `estado` sin cambios. `ejecutar(eventos)` aplica los eventos en orden partiendo de `{ status: \"carrito\", items: [] }`.",
      },
      {
        type: "code",
        lang: "ts",
        code: `type Item = { sku: string; qty: number; precio: number };
type Estado =
  | { status: "carrito"; items: Item[] }
  | { status: "pendiente_pago"; items: Item[]; total: number }
  | { status: "pagado"; items: Item[]; total: number; pagoId: string }
  | { status: "enviado"; items: Item[]; total: number; pagoId: string; guia: string }
  | { status: "cancelado"; motivo: "cliente" | "reembolso" };
type Evento =
  | { type: "agregar"; sku: string; qty: number; precio: number }
  | { type: "quitar"; sku: string }
  | { type: "confirmar" }
  | { type: "pagar"; pagoId: string }
  | { type: "enviar"; guia: string }
  | { type: "cancelar" };`,
      },
      { type: "h2", text: "Transiciones válidas" },
      {
        type: "list",
        items: [
          "`carrito` + `agregar`: si `qty` es un entero positivo, suma `qty` al item con el mismo `sku` (conservando su precio original) o lo añade al final. Si `qty` no es válida, el evento se ignora.",
          "`carrito` + `quitar`: elimina el item con ese `sku` (si no existe, se ignora).",
          "`carrito` + `confirmar`: solo si hay items; pasa a `pendiente_pago` con `total = Σ qty·precio` redondeado a 2 decimales.",
          "`pendiente_pago` + `pagar` → `pagado` (con `pagoId`). `pendiente_pago` + `cancelar` → `{ status: \"cancelado\", motivo: \"cliente\" }`.",
          "`pagado` + `enviar` → `enviado` (con `guia`). `pagado` + `cancelar` → `{ status: \"cancelado\", motivo: \"reembolso\" }`.",
          "`enviado` y `cancelado` son estados finales: ignoran todo.",
        ],
      },
      {
        type: "code",
        lang: "ts",
        code: `ejecutar([
  { type: "agregar", sku: "A", qty: 2, precio: 10 },
  { type: "confirmar" },
  { type: "pagar", pagoId: "p1" },
]);
// → { status: "pagado", items: [{ sku: "A", qty: 2, precio: 10 }], total: 20, pagoId: "p1" }`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Devolver **el mismo objeto** cuando un evento no aplica no es un detalle: React, Redux o Svelte comparan por referencia para decidir si hay que volver a renderizar. Un objeto nuevo idéntico provocaría trabajo inútil.",
      },
    ],
    hints: [
      "Haz un `switch (estado.status)` y, dentro de cada caso, comprueba `evento.type`. Así TypeScript estrecha ambos tipos.",
      "Para no mutar, construye arrays nuevos con `map`, `filter` y spread.",
    ],
    starterCode: `type Item = { sku: string; qty: number; precio: number };
type Estado =
  | { status: "carrito"; items: Item[] }
  | { status: "pendiente_pago"; items: Item[]; total: number }
  | { status: "pagado"; items: Item[]; total: number; pagoId: string }
  | { status: "enviado"; items: Item[]; total: number; pagoId: string; guia: string }
  | { status: "cancelado"; motivo: "cliente" | "reembolso" };
type Evento =
  | { type: "agregar"; sku: string; qty: number; precio: number }
  | { type: "quitar"; sku: string }
  | { type: "confirmar" }
  | { type: "pagar"; pagoId: string }
  | { type: "enviar"; guia: string }
  | { type: "cancelar" };

const INICIAL: Estado = { status: "carrito", items: [] };

function transicion(estado: Estado, evento: Evento): Estado {
  // tu código aquí
  return estado;
}

function ejecutar(eventos: Evento[]): Estado {
  return eventos.reduce(transicion, INICIAL);
}
`,
    solution: `type Item = { sku: string; qty: number; precio: number };
type Estado =
  | { status: "carrito"; items: Item[] }
  | { status: "pendiente_pago"; items: Item[]; total: number }
  | { status: "pagado"; items: Item[]; total: number; pagoId: string }
  | { status: "enviado"; items: Item[]; total: number; pagoId: string; guia: string }
  | { status: "cancelado"; motivo: "cliente" | "reembolso" };
type Evento =
  | { type: "agregar"; sku: string; qty: number; precio: number }
  | { type: "quitar"; sku: string }
  | { type: "confirmar" }
  | { type: "pagar"; pagoId: string }
  | { type: "enviar"; guia: string }
  | { type: "cancelar" };

const INICIAL: Estado = { status: "carrito", items: [] };

function totalDe(items: Item[]): number {
  return Math.round(items.reduce((acc, i) => acc + i.qty * i.precio, 0) * 100) / 100;
}

function transicion(estado: Estado, evento: Evento): Estado {
  switch (estado.status) {
    case "carrito": {
      if (evento.type === "agregar") {
        if (!Number.isInteger(evento.qty) || evento.qty <= 0) return estado;
        const existe = estado.items.some((i) => i.sku === evento.sku);
        const items = existe
          ? estado.items.map((i) => (i.sku === evento.sku ? { ...i, qty: i.qty + evento.qty } : i))
          : [...estado.items, { sku: evento.sku, qty: evento.qty, precio: evento.precio }];
        return { status: "carrito", items };
      }
      if (evento.type === "quitar") {
        if (!estado.items.some((i) => i.sku === evento.sku)) return estado;
        return { status: "carrito", items: estado.items.filter((i) => i.sku !== evento.sku) };
      }
      if (evento.type === "confirmar" && estado.items.length > 0) {
        return { status: "pendiente_pago", items: estado.items, total: totalDe(estado.items) };
      }
      return estado;
    }
    case "pendiente_pago":
      if (evento.type === "pagar") return { ...estado, status: "pagado", pagoId: evento.pagoId };
      if (evento.type === "cancelar") return { status: "cancelado", motivo: "cliente" };
      return estado;
    case "pagado":
      if (evento.type === "enviar") return { ...estado, status: "enviado", guia: evento.guia };
      if (evento.type === "cancelar") return { status: "cancelado", motivo: "reembolso" };
      return estado;
    case "enviado":
    case "cancelado":
      return estado;
  }
}

function ejecutar(eventos: Evento[]): Estado {
  return eventos.reduce(transicion, INICIAL);
}
`,
    tests: [
      {
        name: "flujo feliz hasta pagado",
        call: `ejecutar([{ type: "agregar", sku: "A", qty: 2, precio: 10 }, { type: "confirmar" }, { type: "pagar", pagoId: "p1" }])`,
        expected: { status: "pagado", items: [{ sku: "A", qty: 2, precio: 10 }], total: 20, pagoId: "p1" },
      },
      { name: "no confirma un carrito vacío", call: `ejecutar([{ type: "confirmar" }])`, expected: { status: "carrito", items: [] } },
    ],
    hiddenTests: [
      {
        name: "acumula cantidades y redondea el total",
        call: `ejecutar([{ type: "agregar", sku: "A", qty: 1, precio: 0.1 }, { type: "agregar", sku: "B", qty: 1, precio: 0.2 }, { type: "agregar", sku: "A", qty: 2, precio: 99 }, { type: "confirmar" }])`,
        expected: { status: "pendiente_pago", items: [{ sku: "A", qty: 3, precio: 0.1 }, { sku: "B", qty: 1, precio: 0.2 }], total: 0.5 },
      },
      {
        name: "cancelaciones según el estado",
        call: `[ejecutar([{ type: "agregar", sku: "A", qty: 1, precio: 5 }, { type: "confirmar" }, { type: "cancelar" }]), ejecutar([{ type: "agregar", sku: "A", qty: 1, precio: 5 }, { type: "confirmar" }, { type: "pagar", pagoId: "x" }, { type: "cancelar" }]), ejecutar([{ type: "cancelar" }]).status]`,
        expected: [{ status: "cancelado", motivo: "cliente" }, { status: "cancelado", motivo: "reembolso" }, "carrito"],
      },
      {
        name: "eventos inválidos devuelven el mismo objeto",
        call: `(() => { const s = { status: "carrito", items: [{ sku: "A", qty: 1, precio: 1 }] }; return [transicion(s, { type: "pagar", pagoId: "x" }) === s, transicion(s, { type: "agregar", sku: "B", qty: 0, precio: 1 }) === s, transicion(s, { type: "agregar", sku: "B", qty: 1.5, precio: 1 }) === s, transicion(s, { type: "quitar", sku: "Z" }) === s]; })()`,
        expected: [true, true, true, true],
      },
      {
        name: "no muta el estado anterior",
        call: `(() => { const s = { status: "carrito", items: [{ sku: "A", qty: 1, precio: 1 }] }; transicion(s, { type: "agregar", sku: "A", qty: 4, precio: 1 }); transicion(s, { type: "quitar", sku: "A" }); return s; })()`,
        expected: { status: "carrito", items: [{ sku: "A", qty: 1, precio: 1 }] },
      },
      {
        name: "estado final enviado ignora eventos",
        call: `ejecutar([{ type: "agregar", sku: "Ñ", qty: 2, precio: 3.5 }, { type: "quitar", sku: "Ñ" }, { type: "agregar", sku: "B", qty: 1, precio: 4 }, { type: "confirmar" }, { type: "pagar", pagoId: "p" }, { type: "enviar", guia: "G1" }, { type: "cancelar" }, { type: "enviar", guia: "G2" }])`,
        expected: { status: "enviado", items: [{ sku: "B", qty: 1, precio: 4 }], total: 4, pagoId: "p", guia: "G1" },
      },
    ],
  },

  // ── 5) Mini librería de esquemas estilo Zod ──
  {
    id: "typescript-mini-validador-esquemas",
    skillId: "typescript",
    kind: "function",
    language: "typescript",
    title: "Un mini Zod: validación en runtime con esquemas",
    difficulty: 3,
    minutes: 35,
    prompt: [
      {
        type: "p",
        text: "Construye una versión mínima de una librería de esquemas como Zod. Cada esquema es un objeto con un método `safeParse(valor)` que devuelve `{ success: true, data }` o `{ success: false, issues }`. En TypeScript, el tipo `Schema<T>` permite derivar `T` del esquema, igual que `z.infer`.",
      },
      {
        type: "code",
        lang: "ts",
        code: `type Issue = { path: (string | number)[]; expected: string; received: string };
type SafeParse<T> = { success: true; data: T } | { success: false; issues: Issue[] };
interface Schema<T> { safeParse(valor: unknown): SafeParse<T> }

const s = {
  string(): Schema<string>,
  number(): Schema<number>,      // solo números finitos
  boolean(): Schema<boolean>,
  literal(v): Schema<typeof v>,  // compara con ===
  array(item): Schema<T[]>,
  object(shape): Schema<{...}>,
  optional(inner): Schema<T | undefined>,
};`,
      },
      { type: "h2", text: "Reglas" },
      {
        type: "list",
        items: [
          "`received` describe el valor recibido: `\"null\"` para `null`, `\"array\"` para arrays y `typeof valor` en el resto (`\"undefined\"`, `\"string\"`, `\"object\"`, `\"number\"`…).",
          "`expected` es `\"string\"`, `\"number\"`, `\"boolean\"`, `\"array\"`, `\"object\"` o, para literales, `JSON.stringify(v)` (p.ej. `\"\\\"admin\\\"\"`).",
          "`number()` rechaza `NaN` e `Infinity` (en ese caso `received` es `\"number\"`).",
          "`object(shape)` exige un objeto que no sea `null` ni array. Valida **todas** las claves del shape en su orden y acumula todos los issues; las claves desconocidas se eliminan de `data`.",
          "`array(item)` valida cada elemento y acumula todos los issues; el `path` incluye el índice numérico.",
          "`optional(inner)` acepta `undefined`. En un objeto, una clave opcional ausente o `undefined` no aparece en `data`.",
          "Los `path` se construyen desde la raíz: un fallo en `usuarios[1].email` tiene `path: [\"usuarios\", 1, \"email\"]`.",
        ],
      },
      {
        type: "code",
        lang: "ts",
        code: `const Usuario = s.object({ nombre: s.string(), edad: s.optional(s.number()) });
Usuario.safeParse({ nombre: "Ana", extra: 1 })
// → { success: true, data: { nombre: "Ana" } }
Usuario.safeParse({ nombre: 3, edad: "x" })
// → { success: false, issues: [
//      { path: ["nombre"], expected: "string", received: "number" },
//      { path: ["edad"], expected: "number", received: "string" } ] }`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Implementa los esquemas internos con una función `run(valor, path)` que devuelva el resultado y los issues; `safeParse` solo llama a `run(valor, [])`. Así los esquemas compuestos propagan la ruta sin esfuerzo.",
      },
    ],
    hints: [
      "Crea un helper `primitivo(expected, check)` y reutilízalo para `string`, `number` y `boolean`.",
      "En `object`, para cada clave llama a `shape[k].run(valor[k], [...path, k])`, junta los issues y solo añade la clave a `data` si el resultado no es `undefined`.",
    ],
    starterCode: `type Issue = { path: (string | number)[]; expected: string; received: string };
type SafeParse<T> = { success: true; data: T } | { success: false; issues: Issue[] };
interface Schema<T> {
  safeParse(valor: unknown): SafeParse<T>;
}

const s = {
  string(): Schema<string> {
    return { safeParse: (v) => ({ success: true, data: v as string }) };
  },
  number(): Schema<number> {
    return { safeParse: (v) => ({ success: true, data: v as number }) };
  },
  boolean(): Schema<boolean> {
    return { safeParse: (v) => ({ success: true, data: v as boolean }) };
  },
  literal<const L extends string | number | boolean>(lit: L): Schema<L> {
    return { safeParse: (v) => ({ success: true, data: v as L }) };
  },
  array<T>(item: Schema<T>): Schema<T[]> {
    return { safeParse: (v) => ({ success: true, data: v as T[] }) };
  },
  object<S extends Record<string, Schema<unknown>>>(shape: S): Schema<Record<string, unknown>> {
    return { safeParse: (v) => ({ success: true, data: v as Record<string, unknown> }) };
  },
  optional<T>(inner: Schema<T>): Schema<T | undefined> {
    return { safeParse: (v) => ({ success: true, data: v as T | undefined }) };
  },
};
`,
    solution: `type Issue = { path: (string | number)[]; expected: string; received: string };
type SafeParse<T> = { success: true; data: T } | { success: false; issues: Issue[] };
type Path = (string | number)[];
type Run<T> = (valor: unknown, path: Path) => { data: T; issues: Issue[] };

interface Schema<T> {
  safeParse(valor: unknown): SafeParse<T>;
  run: Run<T>;
}

type Infer<S> = S extends Schema<infer T> ? T : never;

function recibido(v: unknown): string {
  if (v === null) return "null";
  if (Array.isArray(v)) return "array";
  return typeof v;
}

function crear<T>(run: Run<T>): Schema<T> {
  return {
    run,
    safeParse(valor) {
      const r = run(valor, []);
      return r.issues.length ? { success: false, issues: r.issues } : { success: true, data: r.data };
    },
  };
}

function primitivo<T>(expected: string, ok: (v: unknown) => boolean): Schema<T> {
  return crear<T>((v, path) =>
    ok(v) ? { data: v as T, issues: [] } : { data: v as T, issues: [{ path, expected, received: recibido(v) }] },
  );
}

const s = {
  string: () => primitivo<string>("string", (v) => typeof v === "string"),
  number: () => primitivo<number>("number", (v) => typeof v === "number" && Number.isFinite(v)),
  boolean: () => primitivo<boolean>("boolean", (v) => typeof v === "boolean"),
  literal<const L extends string | number | boolean>(lit: L): Schema<L> {
    return primitivo<L>(JSON.stringify(lit), (v) => v === lit);
  },
  array<T>(item: Schema<T>): Schema<T[]> {
    return crear<T[]>((v, path) => {
      if (!Array.isArray(v)) return { data: [], issues: [{ path, expected: "array", received: recibido(v) }] };
      const data: T[] = [];
      const issues: Issue[] = [];
      v.forEach((el, i) => {
        const r = item.run(el, [...path, i]);
        data.push(r.data);
        issues.push(...r.issues);
      });
      return { data, issues };
    });
  },
  object<S extends Record<string, Schema<unknown>>>(shape: S): Schema<{ [K in keyof S]: Infer<S[K]> }> {
    type Out = { [K in keyof S]: Infer<S[K]> };
    return crear<Out>((v, path) => {
      if (v === null || typeof v !== "object" || Array.isArray(v)) {
        return { data: {} as Out, issues: [{ path, expected: "object", received: recibido(v) }] };
      }
      const data: Record<string, unknown> = {};
      const issues: Issue[] = [];
      for (const clave of Object.keys(shape)) {
        const r = shape[clave]!.run((v as Record<string, unknown>)[clave], [...path, clave]);
        issues.push(...r.issues);
        if (r.data !== undefined) data[clave] = r.data;
      }
      return { data: data as Out, issues };
    });
  },
  optional<T>(inner: Schema<T>): Schema<T | undefined> {
    return crear<T | undefined>((v, path) => (v === undefined ? { data: undefined, issues: [] } : inner.run(v, path)));
  },
};
`,
    tests: [
      {
        name: "objeto válido sin claves extra",
        call: `s.object({ nombre: s.string(), edad: s.optional(s.number()) }).safeParse({ nombre: "Ana", extra: 1 })`,
        expected: { success: true, data: { nombre: "Ana" } },
      },
      {
        name: "acumula issues",
        call: `s.object({ nombre: s.string(), edad: s.optional(s.number()) }).safeParse({ nombre: 3, edad: "x" })`,
        expected: {
          success: false,
          issues: [
            { path: ["nombre"], expected: "string", received: "number" },
            { path: ["edad"], expected: "number", received: "string" },
          ],
        },
      },
      { name: "primitivos", call: `[s.string().safeParse("hola"), s.boolean().safeParse(null)]`, expected: [{ success: true, data: "hola" }, { success: false, issues: [{ path: [], expected: "boolean", received: "null" }] }] },
    ],
    hiddenTests: [
      {
        name: "rutas anidadas en arrays",
        call: `s.object({ usuarios: s.array(s.object({ email: s.string(), rol: s.literal("admin") })) }).safeParse({ usuarios: [{ email: "a@x.com", rol: "admin" }, { email: 5, rol: "root" }] })`,
        expected: {
          success: false,
          issues: [
            { path: ["usuarios", 1, "email"], expected: "string", received: "number" },
            { path: ["usuarios", 1, "rol"], expected: "\"admin\"", received: "string" },
          ],
        },
      },
      {
        name: "números no finitos y arrays como objeto",
        call: `[s.number().safeParse(NaN), s.number().safeParse(Infinity).success, s.object({}).safeParse([]), s.array(s.number()).safeParse({})]`,
        expected: [
          { success: false, issues: [{ path: [], expected: "number", received: "number" }] },
          false,
          { success: false, issues: [{ path: [], expected: "object", received: "array" }] },
          { success: false, issues: [{ path: [], expected: "array", received: "object" }] },
        ],
      },
      {
        name: "claves faltantes y opcionales",
        call: `s.object({ a: s.string(), b: s.optional(s.string()), c: s.boolean() }).safeParse({ c: true, b: undefined })`,
        expected: { success: false, issues: [{ path: ["a"], expected: "string", received: "undefined" }] },
      },
      {
        name: "literales numéricos y booleanos, unicode",
        call: `[s.literal(1).safeParse(1), s.literal(true).safeParse(false), s.object({ nombre: s.string() }).safeParse({ nombre: "Begoña 🌱" })]`,
        expected: [
          { success: true, data: 1 },
          { success: false, issues: [{ path: [], expected: "true", received: "boolean" }] },
          { success: true, data: { nombre: "Begoña 🌱" } },
        ],
      },
      {
        name: "array grande válido y raíz null",
        call: `[s.array(s.number()).safeParse(Array.from({ length: 1000 }, (_, i) => i)).success, s.object({ a: s.number() }).safeParse(null), s.array(s.optional(s.number())).safeParse([1, undefined, 3])]`,
        expected: [
          true,
          { success: false, issues: [{ path: [], expected: "object", received: "null" }] },
          { success: true, data: [1, null, 3] },
        ],
      },
    ],
  },
];

export default exercises;
