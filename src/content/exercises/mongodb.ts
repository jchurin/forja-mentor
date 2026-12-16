import type { Exercise } from "../exercise-types";

type Obj = Record<string, unknown>;

/** true si x es un objeto plano (no array, no null). */
function esObj(x: unknown): x is Obj {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}

/** Devuelve el valor de igualdad de una condición: `"x"` o `{ $eq: "x" }`. */
function igualdad(cond: unknown): unknown {
  if (esObj(cond) && Object.keys(cond).length === 1 && "$eq" in cond) return cond.$eq;
  return cond;
}

/** Etapas de un pipeline como pares [operador, argumento]; null si el formato no es válido. */
function etapas(data: unknown): [string, unknown][] | null {
  if (!Array.isArray(data)) return null;
  const out: [string, unknown][] = [];
  for (const st of data) {
    if (!esObj(st)) return null;
    const ks = Object.keys(st);
    if (ks.length !== 1 || !ks[0]!.startsWith("$")) return null;
    out.push([ks[0]!, st[ks[0]!]]);
  }
  return out;
}

function indiceDe(st: [string, unknown][], op: string): number {
  return st.findIndex(([k]) => k === op);
}

function esquema(data: unknown): Obj | null {
  if (!esObj(data)) return null;
  const s = data.$jsonSchema;
  return esObj(s) ? s : null;
}

function propiedad(data: unknown, nombre: string): Obj | null {
  const s = esquema(data);
  const props = s?.properties;
  if (!esObj(props)) return null;
  const p = props[nombre];
  return esObj(p) ? p : null;
}

function tiposBson(p: Obj | null): string[] {
  const t = p?.bsonType;
  if (typeof t === "string") return [t];
  if (Array.isArray(t)) return t.filter((x): x is string => typeof x === "string");
  return [];
}

const exercises: Exercise[] = [
  // ── 1) Filtro de consulta en JSON ──
  {
    id: "mongodb-filtro-de-catalogo",
    skillId: "mongodb",
    kind: "config",
    language: "json",
    title: "Escribe el filtro de búsqueda del catálogo",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "La tienda muestra en su portada los libros disponibles a precio medio. Escribe el **filtro** (el primer argumento de `db.productos.find(filtro)`) como JSON válido que seleccione los productos que cumplan **todas** estas condiciones:",
      },
      {
        type: "list",
        items: [
          "`categoria` es `\"libros\"`.",
          "`precio` entre 10 y 50, **ambos incluidos**.",
          "`stock` mayor que 0.",
          "`tags` contiene `\"clasico\"` o `\"ciencia-ficcion\"` (al menos una de las dos).",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `// Documento de ejemplo de la colección productos
{ "sku": "LIB-001", "titulo": "Dune", "categoria": "libros", "precio": 18.9, "stock": 12, "tags": ["ciencia-ficcion", "clasico"] }`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Escribe JSON estricto: claves entre comillas dobles y sin comentarios. Recuerda que las condiciones en el mismo filtro ya se combinan con AND implícito.",
      },
    ],
    hints: [
      "Los rangos se escriben en el mismo subdocumento: `{ \"precio\": { \"$gte\": 10, \"$lte\": 50 } }`.",
      "Sobre un array, `$in` coincide si algún elemento es igual a alguno de los valores.",
    ],
    starterCode: `{
  "categoria": "libros"
}
`,
    solution: `{
  "categoria": "libros",
  "precio": { "$gte": 10, "$lte": 50 },
  "stock": { "$gt": 0 },
  "tags": { "$in": ["clasico", "ciencia-ficcion"] }
}
`,
    checks: [
      {
        name: "filtra por categoría libros",
        test: ({ data }) => {
          if (!esObj(data)) return "El filtro debe ser un objeto JSON, no un array ni un valor suelto.";
          return igualdad(data.categoria) === "libros" || "Agrega `\"categoria\": \"libros\"`.";
        },
      },
      {
        name: "precio entre 10 y 50 incluidos",
        test: ({ data }) => {
          const p = esObj(data) ? data.precio : undefined;
          if (!esObj(p)) return "Usa operadores para el precio: `{ \"$gte\": 10, \"$lte\": 50 }`.";
          if (p.$gt !== undefined || p.$lt !== undefined) return "Los extremos están incluidos: usa `$gte` y `$lte`, no `$gt`/`$lt`.";
          return (p.$gte === 10 && p.$lte === 50) || "El precio debe ser `$gte: 10` y `$lte: 50`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "stock mayor que 0",
        test: ({ data }) => {
          const s = esObj(data) ? data.stock : undefined;
          if (!esObj(s)) return "Agrega `\"stock\": { \"$gt\": 0 }`.";
          return (s.$gt === 0 && Object.keys(s).length === 1) || (s.$gte === 1 && Object.keys(s).length === 1) || "El stock debe ser estrictamente mayor que 0: `{ \"$gt\": 0 }`.";
        },
      },
      {
        name: "tags con $in de las dos etiquetas",
        test: ({ data }) => {
          const t = esObj(data) ? data.tags : undefined;
          const lista = esObj(t) ? t.$in : undefined;
          if (!Array.isArray(lista)) return "Usa `\"tags\": { \"$in\": [\"clasico\", \"ciencia-ficcion\"] }`.";
          const v = [...lista].sort();
          return (v.length === 2 && v[0] === "ciencia-ficcion" && v[1] === "clasico") || "El `$in` debe contener exactamente \"clasico\" y \"ciencia-ficcion\".";
        },
      },
      {
        name: "no usa $where ni $expr",
        test: ({ raw }) => !/"\$(where|expr|function)"/.test(raw) || "No hace falta `$where`, `$expr` ni `$function`: usa operadores de consulta normales.",
      },
      {
        name: "no agrega condiciones extra",
        test: ({ data }) => {
          if (!esObj(data)) return "El filtro debe ser un objeto.";
          const extra = Object.keys(data).filter((k) => !["categoria", "precio", "stock", "tags"].includes(k));
          return extra.length === 0 || `Sobran condiciones: ${extra.join(", ")}.`;
        },
      },
    ],
  },

  // ── 2) Índice compuesto con la regla ESR ──
  {
    id: "mongodb-indice-compuesto-esr",
    skillId: "mongodb",
    kind: "config",
    language: "json",
    title: "Ordena un índice compuesto con la regla ESR",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "Esta consulta es la más frecuente de la API de pedidos y el `explain` muestra una etapa `SORT` en memoria:" },
      {
        type: "code",
        lang: "javascript",
        code: `db.pedidos.find({
  clienteId: 42,
  estado: "pagado",
  total: { $gte: 100 }
}).sort({ creadoEn: -1 })`,
      },
      {
        type: "p",
        text: "Escribe la **especificación de claves** del índice (el primer argumento de `createIndex`) como un objeto JSON. Debe servir a la consulta sin etapa `SORT` y recorriendo el menor número posible de entradas.",
      },
      {
        type: "list",
        items: [
          "Aplica la regla **ESR**: Igualdad, después Orden (Sort) y al final Rango.",
          "Usa solo valores `1` o `-1` y exactamente los campos que intervienen en la consulta.",
        ],
      },
      { type: "callout", tone: "tip", text: "El orden de las claves de un objeto JSON se conserva: es justamente lo que se evalúa aquí." },
    ],
    hints: ["Los dos campos de igualdad pueden ir en cualquier orden entre sí, pero ambos antes que el de orden."],
    starterCode: `{
  "total": 1
}
`,
    solution: `{
  "clienteId": 1,
  "estado": 1,
  "creadoEn": -1,
  "total": 1
}
`,
    checks: [
      {
        name: "es un objeto con direcciones 1 o -1",
        test: ({ data }) => {
          if (!esObj(data) || Object.keys(data).length === 0) return "Escribe un objeto como `{ \"campo\": 1 }`.";
          return Object.values(data).every((v) => v === 1 || v === -1) || "Cada campo del índice debe tener 1 (ascendente) o -1 (descendente).";
        },
      },
      {
        name: "los campos de igualdad van primero",
        test: ({ data }) => {
          if (!esObj(data)) return "Escribe un objeto JSON.";
          const ks = Object.keys(data).slice(0, 2).sort().join(",");
          return ks === "clienteId,estado" || "Los dos primeros campos deben ser los de igualdad: clienteId y estado.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "el campo de orden va tercero",
        test: ({ data }) => (esObj(data) && Object.keys(data)[2] === "creadoEn") || "Después de las igualdades va el campo de ordenamiento: creadoEn.",
      },
      {
        name: "el rango va al final",
        test: ({ data }) => {
          if (!esObj(data)) return "Escribe un objeto JSON.";
          const ks = Object.keys(data);
          return ks[ks.length - 1] === "total" || "El campo de rango (total) debe ir al final del índice.";
        },
      },
      {
        name: "exactamente los cuatro campos de la consulta",
        test: ({ data }) => {
          if (!esObj(data)) return "Escribe un objeto JSON.";
          const ks = Object.keys(data).sort().join(",");
          return ks === "clienteId,creadoEn,estado,total" || "El índice debe tener exactamente clienteId, estado, creadoEn y total.";
        },
      },
    ],
  },

  // ── 3) Validación de esquema con $jsonSchema ──
  {
    id: "mongodb-validador-jsonschema",
    skillId: "mongodb",
    kind: "config",
    language: "json",
    title: "Un validador $jsonSchema para usuarios",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "Escribe el objeto `validator` para la colección `usuarios` (el que pasarías a `db.createCollection(\"usuarios\", { validator })`). Debe tener la forma `{ \"$jsonSchema\": { ... } }` y exigir:",
      },
      {
        type: "list",
        items: [
          "El documento es de `bsonType` `\"object\"` y son obligatorios `email`, `nombre`, `rol` y `creadoEn`.",
          "`email`: `bsonType` `\"string\"` con un `pattern` que exija una `@`.",
          "`nombre`: `\"string\"` con `minLength` de al menos 1.",
          "`rol`: solo `\"admin\"`, `\"editor\"` o `\"lector\"` (usa `enum`).",
          "`creadoEn`: `bsonType` `\"date\"`.",
          "`edad` (opcional): entero (`\"int\"`) entre 0 y 150.",
          "`etiquetas` (opcional): array de strings con como máximo 20 elementos.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Usa `bsonType` y no `type`: en MongoDB `bsonType` permite exigir tipos como `date` o `int` que JSON no tiene.",
      },
    ],
    hints: [
      "Las reglas por campo van dentro de `properties`.",
      "Para arrays: `{ \"bsonType\": \"array\", \"maxItems\": 20, \"items\": { \"bsonType\": \"string\" } }`.",
    ],
    starterCode: `{
  "$jsonSchema": {
    "bsonType": "object",
    "properties": {
      "email": { "bsonType": "string" }
    }
  }
}
`,
    solution: `{
  "$jsonSchema": {
    "bsonType": "object",
    "required": ["email", "nombre", "rol", "creadoEn"],
    "properties": {
      "email": { "bsonType": "string", "pattern": "^[^@\\\\s]+@[^@\\\\s]+$" },
      "nombre": { "bsonType": "string", "minLength": 1 },
      "rol": { "enum": ["admin", "editor", "lector"] },
      "creadoEn": { "bsonType": "date" },
      "edad": { "bsonType": "int", "minimum": 0, "maximum": 150 },
      "etiquetas": { "bsonType": "array", "maxItems": 20, "items": { "bsonType": "string" } }
    }
  }
}
`,
    checks: [
      {
        name: "usa $jsonSchema con bsonType object",
        test: ({ data }) => {
          const s = esquema(data);
          if (!s) return "El validador debe tener la forma `{ \"$jsonSchema\": { ... } }`.";
          return s.bsonType === "object" || "Agrega `\"bsonType\": \"object\"` en la raíz del esquema.";
        },
      },
      {
        name: "campos obligatorios",
        test: ({ data }) => {
          const req = esquema(data)?.required;
          if (!Array.isArray(req)) return "Agrega `\"required\": [...]` con los campos obligatorios.";
          const faltan = ["email", "nombre", "rol", "creadoEn"].filter((c) => !req.includes(c));
          if (faltan.length) return `Faltan en required: ${faltan.join(", ")}.`;
          return (!req.includes("edad") && !req.includes("etiquetas")) || "edad y etiquetas son opcionales: no los pongas en required.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "email string con patrón que exige @",
        test: ({ data }) => {
          const p = propiedad(data, "email");
          if (!tiposBson(p).includes("string")) return "email debe tener `\"bsonType\": \"string\"`.";
          return (typeof p?.pattern === "string" && p.pattern.includes("@")) || "Agrega un `pattern` para email que incluya `@`.";
        },
      },
      {
        name: "nombre string no vacío",
        test: ({ data }) => {
          const p = propiedad(data, "nombre");
          if (!tiposBson(p).includes("string")) return "nombre debe ser `\"bsonType\": \"string\"`.";
          return (typeof p?.minLength === "number" && p.minLength >= 1) || "Agrega `\"minLength\": 1` a nombre.";
        },
      },
      {
        name: "rol limitado con enum",
        test: ({ data }) => {
          const e = propiedad(data, "rol")?.enum;
          if (!Array.isArray(e)) return "Usa `\"enum\"` para rol.";
          const v = [...e].sort().join(",");
          return v === "admin,editor,lector" || "El enum de rol debe ser exactamente admin, editor y lector.";
        },
      },
      {
        name: "creadoEn es date y edad es int entre 0 y 150",
        test: ({ data }) => {
          if (tiposBson(propiedad(data, "creadoEn")).join() !== "date") return "creadoEn debe ser `\"bsonType\": \"date\"`.";
          const e = propiedad(data, "edad");
          const t = tiposBson(e);
          if (t.length === 0 || !t.every((x) => x === "int" || x === "long")) return "edad debe ser `\"bsonType\": \"int\"`.";
          return (e?.minimum === 0 && e?.maximum === 150) || "edad necesita `\"minimum\": 0` y `\"maximum\": 150`.";
        },
      },
      {
        name: "etiquetas es un array acotado de strings",
        test: ({ data }) => {
          const p = propiedad(data, "etiquetas");
          if (!tiposBson(p).includes("array")) return "etiquetas debe ser `\"bsonType\": \"array\"`.";
          if (!(typeof p?.maxItems === "number" && p.maxItems <= 20 && p.maxItems > 0)) return "Limita etiquetas con `\"maxItems\": 20`.";
          const items = p?.items;
          return (esObj(items) && tiposBson(items).join() === "string") || "Cada etiqueta debe ser string: `\"items\": { \"bsonType\": \"string\" }`.";
        },
      },
    ],
  },

  // ── 4) Aggregation pipeline en JSON ──
  {
    id: "mongodb-pipeline-top-clientes",
    skillId: "mongodb",
    kind: "config",
    language: "json",
    title: "Pipeline: los 5 clientes que más facturan",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "Escribe un aggregation pipeline (un **array JSON** de etapas) para `db.pedidos.aggregate(pipeline)` que devuelva los **5 clientes con mayor facturación** considerando solo pedidos con `estado` igual a `\"pagado\"`.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Filtra los pedidos pagados en la **primera** etapa, para poder usar el índice `{ estado: 1 }`.",
          "Agrupa por `clienteId` (el `_id` del grupo debe ser `\"$clienteId\"`) calculando `total` como la suma de `$total` y `pedidos` como la cantidad de pedidos.",
          "Ordena por `total` descendente.",
          "Quédate con los 5 primeros.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `// Documento de ejemplo
{ "_id": "...", "clienteId": 42, "estado": "pagado", "total": 120.5 }

// Salida esperada (forma)
{ "_id": 42, "total": 980.5, "pedidos": 7 }`,
      },
      { type: "callout", tone: "info", text: "Cada etapa es un objeto con una sola clave, por ejemplo `{ \"$limit\": 5 }`." },
    ],
    hints: [
      "Contar documentos en `$group`: `{ \"$sum\": 1 }`.",
      "El orden de las etapas importa: `$sort` debe ir después de `$group` para ordenar por el total calculado.",
    ],
    starterCode: `[
  { "$group": { "_id": "$clienteId", "total": { "$sum": "$total" } } },
  { "$match": { "estado": "pagado" } }
]
`,
    solution: `[
  { "$match": { "estado": "pagado" } },
  { "$group": { "_id": "$clienteId", "total": { "$sum": "$total" }, "pedidos": { "$sum": 1 } } },
  { "$sort": { "total": -1 } },
  { "$limit": 5 }
]
`,
    checks: [
      {
        name: "la primera etapa filtra los pedidos pagados",
        test: ({ data }) => {
          const st = etapas(data);
          if (!st) return "El pipeline debe ser un array de etapas con una sola clave cada una, como `{ \"$match\": {...} }`.";
          if (st[0]?.[0] !== "$match") return "La primera etapa debe ser `$match` para aprovechar el índice.";
          const m = st[0][1];
          return (esObj(m) && igualdad(m.estado) === "pagado") || "El `$match` debe filtrar `\"estado\": \"pagado\"`.";
        },
      },
      {
        name: "agrupa por cliente sumando el total",
        test: ({ data }) => {
          const st = etapas(data);
          const g = st?.find(([k]) => k === "$group")?.[1];
          if (!esObj(g)) return "Agrega una etapa `$group`.";
          if (g._id !== "$clienteId") return "El `_id` del grupo debe ser `\"$clienteId\"`.";
          const t = g.total;
          return (esObj(t) && t.$sum === "$total") || "Calcula `\"total\": { \"$sum\": \"$total\" }`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "$match va antes de $group",
        test: ({ data }) => {
          const st = etapas(data);
          if (!st) return "El pipeline debe ser un array de etapas.";
          const m = indiceDe(st, "$match");
          const g = indiceDe(st, "$group");
          return (m >= 0 && g > m) || "Filtra con `$match` antes de agrupar.";
        },
      },
      {
        name: "cuenta los pedidos por cliente",
        test: ({ data }) => {
          const g = etapas(data)?.find(([k]) => k === "$group")?.[1];
          const p = esObj(g) ? g.pedidos : undefined;
          return (esObj(p) && (p.$sum === 1 || (esObj(p.$count) && Object.keys(p.$count).length === 0))) || "Agrega `\"pedidos\": { \"$sum\": 1 }` al `$group`.";
        },
      },
      {
        name: "ordena por total descendente después de agrupar",
        test: ({ data }) => {
          const st = etapas(data);
          if (!st) return "El pipeline debe ser un array de etapas.";
          const g = indiceDe(st, "$group");
          const s = indiceDe(st, "$sort");
          if (s < 0) return "Agrega `{ \"$sort\": { \"total\": -1 } }`.";
          if (s < g) return "`$sort` debe ir después de `$group`.";
          const arg = st[s]![1];
          return (esObj(arg) && Object.keys(arg)[0] === "total" && arg.total === -1) || "Ordena con `{ \"total\": -1 }`.";
        },
      },
      {
        name: "limita a 5 después de ordenar",
        test: ({ data }) => {
          const st = etapas(data);
          if (!st) return "El pipeline debe ser un array de etapas.";
          const s = indiceDe(st, "$sort");
          const l = indiceDe(st, "$limit");
          if (l < 0) return "Agrega `{ \"$limit\": 5 }`.";
          if (st[l]![1] !== 5) return "El límite debe ser 5.";
          return (s >= 0 && l > s) || "`$limit` debe ir después de `$sort`, o te quedarías con 5 clientes cualesquiera.";
        },
      },
      {
        name: "no usa etapas innecesarias",
        test: ({ data }) => {
          const st = etapas(data);
          if (!st) return "El pipeline debe ser un array de etapas.";
          const raras = st.map(([k]) => k).filter((k) => ["$lookup", "$unwind", "$out", "$merge"].includes(k));
          return raras.length === 0 || `No necesitas ${raras.join(", ")} para este reporte.`;
        },
      },
    ],
  },

  // ── 5) Mini motor de consultas ──
  {
    id: "mongodb-mini-query-matcher",
    skillId: "mongodb",
    kind: "function",
    language: "javascript",
    title: "Implementa un mini motor de filtros de MongoDB",
    difficulty: 3,
    minutes: 35,
    prompt: [
      {
        type: "p",
        text: "Para entender de verdad la semántica de las consultas, vas a implementar `matches(doc, filter)`, que devuelve `true` si el documento cumple el filtro, igual que lo haría `find`. Debe soportar:",
      },
      {
        type: "list",
        items: [
          "**Igualdad implícita:** `{ campo: valor }`. Si el campo del documento es un array, coincide si el array completo es igual al valor **o** si algún elemento lo es. Los subdocumentos se comparan por igualdad profunda (con el mismo orden de claves).",
          "**Notación de punto** para subdocumentos: `{ \"cliente.pais\": \"MX\" }` (no hace falta recorrer arrays intermedios).",
          "**Operadores:** `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin`, `$exists`. Varios operadores en el mismo campo se combinan con AND.",
          "**Lógicos:** `$and` y `$or` en el nivel superior, con arrays de filtros.",
          "**Comparaciones de orden** (`$gt`...) solo entre valores del mismo tipo, número con número o string con string; si el campo es array, basta con que un elemento cumpla. Un campo ausente no cumple.",
          "**null:** `{ a: null }` coincide si `a` vale `null` o no existe. `$ne` es la negación de `$eq` (un campo ausente cumple `{ a: { $ne: 5 } }`). `$nin` es la negación de `$in`.",
          "Un filtro vacío `{}` coincide con cualquier documento.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `matches({ precio: 15, tags: ["a", "b"] }, { precio: { $gte: 10, $lt: 20 }, tags: "b" })   // true
matches({ edad: "30" }, { edad: { $gt: 20 } })                                             // false (tipos distintos)
matches({ id: 2 }, { a: null })                                                            // true (a no existe)`,
      },
      { type: "callout", tone: "tip", text: "Separa el problema: una función que lee una ruta con puntos, otra que evalúa la condición de un campo y `matches` que recorre las claves del filtro." },
    ],
    hints: [
      "Un objeto es «de operadores» si todas sus claves empiezan con `$`; si no, es un valor literal para comparar por igualdad.",
      "Para igualdad profunda en este ejercicio puedes comparar `JSON.stringify(a) === JSON.stringify(b)`.",
    ],
    starterCode: `function matches(doc, filter) {
  // tu código aquí
  return false;
}
`,
    solution: `function obtenerRuta(doc, ruta) {
  let actual = doc;
  for (const parte of ruta.split(".")) {
    if (actual === null || typeof actual !== "object" || Array.isArray(actual)) return undefined;
    if (!Object.prototype.hasOwnProperty.call(actual, parte)) return undefined;
    actual = actual[parte];
  }
  return actual;
}

function igual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function coincideIgualdad(valor, esperado) {
  if (esperado === null) {
    return valor === undefined || valor === null || (Array.isArray(valor) && valor.includes(null));
  }
  if (valor === undefined) return false;
  if (igual(valor, esperado)) return true;
  return Array.isArray(valor) && valor.some((e) => igual(e, esperado));
}

function compara(valor, x, op) {
  const candidatos = Array.isArray(valor) ? valor : [valor];
  return candidatos.some((e) => {
    if (typeof e !== typeof x || (typeof e !== "number" && typeof e !== "string")) return false;
    if (op === "$gt") return e > x;
    if (op === "$gte") return e >= x;
    if (op === "$lt") return e < x;
    return e <= x;
  });
}

function esOperadores(c) {
  if (c === null || typeof c !== "object" || Array.isArray(c)) return false;
  const ks = Object.keys(c);
  return ks.length > 0 && ks.every((k) => k.startsWith("$"));
}

function evaluaCampo(valor, cond) {
  if (!esOperadores(cond)) return coincideIgualdad(valor, cond);
  return Object.entries(cond).every(([op, x]) => {
    switch (op) {
      case "$eq": return coincideIgualdad(valor, x);
      case "$ne": return !coincideIgualdad(valor, x);
      case "$gt":
      case "$gte":
      case "$lt":
      case "$lte": return compara(valor, x, op);
      case "$in": return Array.isArray(x) && x.some((y) => coincideIgualdad(valor, y));
      case "$nin": return Array.isArray(x) && !x.some((y) => coincideIgualdad(valor, y));
      case "$exists": return (valor !== undefined) === Boolean(x);
      default: throw new Error("Operador no soportado: " + op);
    }
  });
}

function matches(doc, filter) {
  return Object.entries(filter).every(([clave, cond]) => {
    if (clave === "$and") return cond.every((f) => matches(doc, f));
    if (clave === "$or") return cond.some((f) => matches(doc, f));
    return evaluaCampo(obtenerRuta(doc, clave), cond);
  });
}
`,
    tests: [
      { name: "igualdad simple", call: `matches({ a: 1, b: "x" }, { a: 1 })`, expected: true },
      {
        name: "rango con varios operadores",
        call: `[{ id: 1, precio: 5 }, { id: 2, precio: 15 }, { id: 3, precio: 25 }].filter((d) => matches(d, { precio: { $gte: 10, $lt: 25 } })).map((d) => d.id)`,
        expected: [2],
      },
      { name: "notación de punto", call: `[matches({ cliente: { pais: "MX" } }, { "cliente.pais": "MX" }), matches({ cliente: { pais: "AR" } }, { "cliente.pais": "MX" })]`, expected: [true, false] },
    ],
    hiddenTests: [
      {
        name: "arrays: igualdad, $in y $nin",
        call: `[matches({ tags: ["a", "b"] }, { tags: "b" }), matches({ tags: ["a", "b"] }, { tags: { $in: ["z", "a"] } }), matches({ tags: ["a", "b"] }, { tags: { $nin: ["a"] } }), matches({ tags: ["a", "b"] }, { tags: ["a", "b"] }), matches({ tags: ["a", "b"] }, { tags: ["b", "a"] })]`,
        expected: [true, true, false, true, false],
      },
      {
        name: "null, $exists y $ne",
        call: `(() => { const docs = [{ id: 1, a: null }, { id: 2 }, { id: 3, a: 0 }]; const ids = (f) => docs.filter((d) => matches(d, f)).map((d) => d.id); return [ids({ a: null }), ids({ a: { $exists: true } }), ids({ a: { $ne: null } }), ids({ a: { $exists: false } })]; })()`,
        expected: [[1, 2], [1, 3], [3], [2]],
      },
      {
        name: "tipos distintos no coinciden",
        call: `[matches({ edad: "30" }, { edad: { $gt: 20 } }), matches({ edad: 30 }, { edad: "30" }), matches({ n: "b" }, { n: { $gt: "a" } }), matches({}, { edad: { $lt: 100 } })]`,
        expected: [false, false, true, false],
      },
      {
        name: "$and y $or anidados",
        call: `(() => { const docs = [{ id: 1, t: "x", n: 5 }, { id: 2, t: "y", n: 50 }, { id: 3, t: "z", n: 7 }]; return docs.filter((d) => matches(d, { $or: [{ t: "y" }, { $and: [{ n: { $gt: 4 } }, { n: { $lt: 6 } }] }] })).map((d) => d.id); })()`,
        expected: [1, 2],
      },
      {
        name: "filtro vacío, $ne con campo ausente y subdocumentos",
        call: `[matches({ x: 1 }, {}), matches({}, { a: { $ne: 5 } }), matches({ d: { x: 1, y: 2 } }, { d: { x: 1, y: 2 } }), matches({ d: { x: 1, y: 2 } }, { d: { x: 1 } }), matches({ p: [3, 12] }, { p: { $gt: 10 } })]`,
        expected: [true, true, true, false, true],
      },
    ],
  },

  // ── 6) Etapa $group ──
  {
    id: "mongodb-etapa-group",
    skillId: "mongodb",
    kind: "function",
    language: "javascript",
    title: "Implementa la etapa $group del aggregation pipeline",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Implementa `groupStage(docs, spec)`, que recibe un array de documentos y una especificación igual a la de `$group`, y devuelve el array de grupos resultante.",
      },
      {
        type: "list",
        items: [
          "`spec._id` es una referencia a campo como `\"$cliente\"` (admite notación de punto, `\"$u.pais\"`) o `null` para un único grupo. Un campo ausente agrupa con clave `null`.",
          "Los demás campos de `spec` son acumuladores de la forma `{ $op: expresión }`, donde la expresión es una referencia `\"$campo\"` o una constante (por ejemplo `1`).",
          "`$sum`: suma solo los valores numéricos (ignora el resto); con `1` cuenta documentos.",
          "`$avg`: promedio de los valores numéricos, o `null` si no hay ninguno.",
          "`$min` y `$max`: ignoran valores ausentes o `null`; `null` si no queda ninguno.",
          "`$push`: array con los valores en el orden de entrada, omitiendo los ausentes.",
          "Cada grupo es `{ _id, ...acumuladores }` con las claves en el orden de `spec`, y los grupos salen en el orden en que aparece su clave por primera vez.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `groupStage(
  [{ c: "a", t: 10 }, { c: "b", t: 5 }, { c: "a", t: 7 }],
  { _id: "$c", total: { $sum: "$t" }, n: { $sum: 1 } }
)
// → [{ _id: "a", total: 17, n: 2 }, { _id: "b", total: 5, n: 1 }]`,
      },
      {
        type: "callout",
        tone: "info",
        text: "MongoDB real no garantiza el orden de los grupos de `$group`; aquí lo fijamos para que los tests sean deterministas. Si necesitas un orden, agrega siempre un `$sort` después.",
      },
    ],
    hints: [
      "Usa un `Map` con `JSON.stringify(clave)` como llave y guarda aparte el orden de aparición.",
      "Resuelve primero una función `valor(doc, expr)` que lea `\"$a.b\"` o devuelva la constante.",
    ],
    starterCode: `function groupStage(docs, spec) {
  // tu código aquí
  return [];
}
`,
    solution: `function valor(doc, expr) {
  if (typeof expr === "string" && expr.startsWith("$")) {
    let actual = doc;
    for (const parte of expr.slice(1).split(".")) {
      if (actual === null || typeof actual !== "object") return undefined;
      actual = actual[parte];
    }
    return actual;
  }
  return expr;
}

function groupStage(docs, spec) {
  const grupos = new Map();
  for (const doc of docs) {
    let id = spec._id === null ? null : valor(doc, spec._id);
    if (id === undefined) id = null;
    const llave = JSON.stringify(id);
    if (!grupos.has(llave)) grupos.set(llave, { id, docs: [] });
    grupos.get(llave).docs.push(doc);
  }

  const resultado = [];
  for (const { id, docs: miembros } of grupos.values()) {
    const salida = { _id: id };
    for (const [campo, acumulador] of Object.entries(spec)) {
      if (campo === "_id") continue;
      const [op, expr] = Object.entries(acumulador)[0];
      const valores = miembros.map((d) => valor(d, expr));
      const numeros = valores.filter((v) => typeof v === "number");
      const presentes = valores.filter((v) => v !== undefined && v !== null);
      const suma = numeros.reduce((a, b) => a + b, 0);
      if (op === "$sum") salida[campo] = suma;
      else if (op === "$avg") salida[campo] = numeros.length ? suma / numeros.length : null;
      else if (op === "$min") salida[campo] = presentes.length ? presentes.reduce((a, b) => (b < a ? b : a)) : null;
      else if (op === "$max") salida[campo] = presentes.length ? presentes.reduce((a, b) => (b > a ? b : a)) : null;
      else if (op === "$push") salida[campo] = valores.filter((v) => v !== undefined);
      else throw new Error("Acumulador no soportado: " + op);
    }
    resultado.push(salida);
  }
  return resultado;
}
`,
    tests: [
      {
        name: "suma y conteo por cliente",
        call: `groupStage([{ c: "a", t: 10 }, { c: "b", t: 5 }, { c: "a", t: 7 }], { _id: "$c", total: { $sum: "$t" }, n: { $sum: 1 } })`,
        expected: [{ _id: "a", total: 17, n: 2 }, { _id: "b", total: 5, n: 1 }],
      },
      {
        name: "un solo grupo con promedio",
        call: `groupStage([{ t: 2 }, { t: 4 }], { _id: null, prom: { $avg: "$t" } })`,
        expected: [{ _id: null, prom: 3 }],
      },
    ],
    hiddenTests: [
      { name: "sin documentos", call: `groupStage([], { _id: "$c", n: { $sum: 1 } })`, expected: [] },
      {
        name: "min, max y push con notación de punto",
        call: `groupStage([{ u: { pais: "MX" }, p: 3 }, { u: { pais: "AR" }, p: 9 }, { u: { pais: "MX" }, p: 1 }], { _id: "$u.pais", min: { $min: "$p" }, max: { $max: "$p" }, todos: { $push: "$p" } })`,
        expected: [{ _id: "MX", min: 1, max: 3, todos: [3, 1] }, { _id: "AR", min: 9, max: 9, todos: [9] }],
      },
      {
        name: "clave ausente agrupa en null y $sum ignora no numéricos",
        call: `groupStage([{ c: "a", t: "10" }, { t: 5 }, { c: "a", t: 2 }], { _id: "$c", total: { $sum: "$t" } })`,
        expected: [{ _id: "a", total: 2 }, { _id: null, total: 5 }],
      },
      {
        name: "promedio, mínimo y push sin valores",
        call: `groupStage([{ c: 1 }, { c: 1, x: null }], { _id: "$c", p: { $avg: "$x" }, m: { $min: "$x" }, l: { $push: "$x" } })`,
        expected: [{ _id: 1, p: null, m: null, l: [null] }],
      },
      {
        name: "muchos documentos",
        call: `groupStage(Array.from({ length: 1000 }, (_, i) => ({ k: i % 3, v: i })), { _id: "$k", n: { $sum: 1 }, max: { $max: "$v" } })`,
        expected: [{ _id: 0, n: 334, max: 999 }, { _id: 1, n: 333, max: 997 }, { _id: 2, n: 333, max: 998 }],
      },
    ],
  },
];

export default exercises;
