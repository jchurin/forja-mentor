import type { Exercise } from "../exercise-types";

/* Datos compartidos del ejercicio de recuperación segura (vectores 2D para poder razonarlos a mano). */
const FRAGS = `[
  { id: "f1", docId: "d1", tenantId: "acme",   visibilidad: "publica",     grupos: [],                   modelo: "emb-v2", embedding: [1, 0] },
  { id: "f2", docId: "d1", tenantId: "acme",   visibilidad: "publica",     grupos: [],                   modelo: "emb-v2", embedding: [0.9, 0.1] },
  { id: "f3", docId: "d2", tenantId: "acme",   visibilidad: "restringida", grupos: ["soporte"],          modelo: "emb-v2", embedding: [0.8, 0.6] },
  { id: "f4", docId: "d3", tenantId: "acme",   visibilidad: "restringida", grupos: ["gerencia"],         modelo: "emb-v2", embedding: [1, 0.05] },
  { id: "f5", docId: "d4", tenantId: "globex", visibilidad: "publica",     grupos: [],                   modelo: "emb-v2", embedding: [1, 0] },
  { id: "f6", docId: "d5", tenantId: "acme",   visibilidad: "publica",     grupos: [],                   modelo: "emb-v1", embedding: [1, 0] },
  { id: "f7", docId: "d6", tenantId: "acme",   visibilidad: "publica",     grupos: [],                   modelo: "emb-v2", embedding: [0.6, 0.8] },
  { id: "f8", docId: "d7", tenantId: "acme",   visibilidad: "publica",     grupos: [],                   modelo: "emb-v2", embedding: [0, 1] },
  { id: "f9", docId: "d8", tenantId: "acme",   visibilidad: "restringida", grupos: ["ventas", "soporte"], modelo: "emb-v2", embedding: [0.7, 0.7] }
]`;
const consulta = (tenantId: string, grupos: string[], modelo = "emb-v2") =>
  `{ embedding: [1, 0], modelo: ${JSON.stringify(modelo)}, usuario: { tenantId: ${JSON.stringify(tenantId)}, grupos: ${JSON.stringify(grupos)} } }`;

const exercises: Exercise[] = [
  // ── 1 ──
  {
    id: "rag-similitud-coseno",
    skillId: "rag",
    kind: "function",
    language: "javascript",
    title: "Similitud coseno entre dos embeddings",
    difficulty: 1,
    minutes: 10,
    prompt: [
      { type: "p", text: "Implementa `similitudCoseno(a, b)`, que recibe dos embeddings (arrays de números) y devuelve su similitud coseno: el producto punto dividido por el producto de los largos de cada vector." },
      { type: "list", items: [
        "Redondea el resultado a **4 decimales** (`Math.round(x * 10000) / 10000`).",
        "Si los arrays tienen distinto largo o están vacíos, devuelve `null`: no se pueden comparar.",
        "Si alguno es un vector de ceros (largo 0), devuelve `0`.",
      ] },
      { type: "code", lang: "javascript", code: `similitudCoseno([1, 2, 3], [2, 4, 6]); // 1   (misma dirección)
similitudCoseno([1, 0], [0, 1]);       // 0   (sin relación)
similitudCoseno([1, 2], [2, 1]);       // 0.8` },
      { type: "callout", tone: "info", text: "Es la misma cuenta que hace una base vectorial para ordenar fragmentos por parecido con la pregunta." },
    ],
    hints: [
      "Recorre los dos arrays una vez acumulando tres sumas: el producto punto y la suma de cuadrados de cada vector.",
      "El largo de un vector es `Math.sqrt(sumaDeCuadrados)`.",
    ],
    starterCode: `function similitudCoseno(a, b) {
  // tu código aquí
  return 0;
}
`,
    solution: `function similitudCoseno(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length === 0 || a.length !== b.length) return null;
  let punto = 0, la = 0, lb = 0;
  for (let i = 0; i < a.length; i++) {
    punto += a[i] * b[i];
    la += a[i] * a[i];
    lb += b[i] * b[i];
  }
  if (la === 0 || lb === 0) return 0;
  return Math.round((punto / (Math.sqrt(la) * Math.sqrt(lb))) * 10000) / 10000;
}
`,
    tests: [
      { name: "misma dirección, distinto largo", call: `similitudCoseno([1, 2, 3], [2, 4, 6])`, expected: 1 },
      { name: "perpendiculares", call: `similitudCoseno([1, 0], [0, 1])`, expected: 0 },
      { name: "parecidos", call: `similitudCoseno([1, 2], [2, 1])`, expected: 0.8 },
    ],
    hiddenTests: [
      { name: "opuestos", call: `similitudCoseno([1, 2], [-1, -2])`, expected: -1 },
      { name: "decimales y redondeo", call: `similitudCoseno([0.1, 0.2, 0.3], [0.3, 0.2, 0.1])`, expected: 0.7143 },
      { name: "vector de ceros", call: `similitudCoseno([0, 0, 0], [1, 2, 3])`, expected: 0 },
      { name: "largos distintos", call: `similitudCoseno([1, 2, 3], [1, 2])`, expected: null },
      { name: "vacíos", call: `similitudCoseno([], [])`, expected: null },
    ],
  },

  // ── 2 ──
  {
    id: "rag-top-k-semantico",
    skillId: "rag",
    kind: "function",
    language: "javascript",
    title: "Búsqueda semántica top-k",
    difficulty: 1,
    minutes: 15,
    prompt: [
      { type: "p", text: "Implementa `topK(consulta, fragmentos, k)`. `consulta` es un embedding y `fragmentos` es un array de objetos `{ id, embedding }`. Devuelve los **ids** de los `k` fragmentos más parecidos a la consulta según la similitud coseno, del más parecido al menos parecido." },
      { type: "list", items: [
        "Si dos fragmentos tienen exactamente el mismo puntaje, va primero el de `id` menor en orden alfabético.",
        "Si `k` es mayor que la cantidad de fragmentos, devuelve todos; si es 0 o negativo, devuelve `[]`.",
        "No modifiques el array `fragmentos` que recibes.",
      ] },
      { type: "code", lang: "javascript", code: `topK([1, 0], [
  { id: "a", embedding: [0, 1] },
  { id: "b", embedding: [1, 0.1] },
  { id: "c", embedding: [1, 1] },
], 2); // ["b", "c"]` },
      { type: "callout", tone: "tip", text: "Esta es la búsqueda exhaustiva de la lección: comparar contra todos y quedarse con los mejores. Funciona bien para miles de fragmentos." },
    ],
    hints: [
      "Escribe primero una función `coseno(a, b)` y úsala para calcular el puntaje de cada fragmento.",
      "Copia con `map` antes de ordenar: `sort` modifica el array sobre el que se llama.",
    ],
    starterCode: `function topK(consulta, fragmentos, k) {
  // tu código aquí
  return fragmentos.slice(0, k).map((f) => f.id);
}
`,
    solution: `function coseno(a, b) {
  let p = 0, la = 0, lb = 0;
  for (let i = 0; i < a.length; i++) { p += a[i] * b[i]; la += a[i] * a[i]; lb += b[i] * b[i]; }
  return la === 0 || lb === 0 ? 0 : p / (Math.sqrt(la) * Math.sqrt(lb));
}

function topK(consulta, fragmentos, k) {
  if (k <= 0) return [];
  return fragmentos
    .map((f) => ({ id: f.id, score: coseno(consulta, f.embedding) }))
    .sort((x, y) => y.score - x.score || (x.id < y.id ? -1 : x.id > y.id ? 1 : 0))
    .slice(0, k)
    .map((x) => x.id);
}
`,
    tests: [
      { name: "ejemplo del enunciado", call: `topK([1, 0], [{ id: "a", embedding: [0, 1] }, { id: "b", embedding: [1, 0.1] }, { id: "c", embedding: [1, 1] }], 2)`, expected: ["b", "c"] },
      { name: "k mayor que la cantidad", call: `topK([0, 1], [{ id: "x", embedding: [1, 0] }, { id: "y", embedding: [0, 2] }], 5)`, expected: ["y", "x"] },
    ],
    hiddenTests: [
      { name: "empates por id", call: `topK([1, 1], [{ id: "m", embedding: [2, 2] }, { id: "d", embedding: [1, 1] }, { id: "z", embedding: [1, 0] }], 3)`, expected: ["d", "m", "z"] },
      { name: "similitudes negativas al final", call: `topK([1, 0], [{ id: "neg", embedding: [-1, 0] }, { id: "cero", embedding: [0, 1] }, { id: "pos", embedding: [0.5, 0.5] }], 3)`, expected: ["pos", "cero", "neg"] },
      { name: "k = 0", call: `topK([1, 0], [{ id: "a", embedding: [1, 0] }], 0)`, expected: [] },
      { name: "no modifica la entrada", call: `(() => { const fs = [{ id: "a", embedding: [0, 1] }, { id: "b", embedding: [1, 0] }]; topK([1, 0], fs, 2); return fs.map((f) => f.id); })()`, expected: ["a", "b"] },
      { name: "el largo del vector no importa", call: `topK([3, 4], [{ id: "chico", embedding: [0.3, 0.4] }, { id: "grande", embedding: [40, 1] }], 1)`, expected: ["chico"] },
    ],
  },

  // ── 3 ──
  {
    id: "rag-fragmentar-con-solapamiento",
    skillId: "rag",
    kind: "function",
    language: "javascript",
    title: "Fragmentar un texto con solapamiento",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "Implementa `fragmentar(texto, tamano, solapamiento)`, que divide un texto en fragmentos de `tamano` palabras, donde cada fragmento repite las últimas `solapamiento` palabras del anterior." },
      { type: "list", items: [
        "Las palabras se separan por cualquier espacio en blanco (espacios, saltos de línea, tabulaciones). Cada fragmento une sus palabras con un espacio.",
        "Cada fragmento empieza `tamano - solapamiento` palabras después del anterior. El último puede ser más corto. No generes un fragmento extra si el anterior ya llegó al final.",
        "Si el texto no tiene palabras, devuelve `[]`.",
        "Si `tamano` no es mayor que 0, o `solapamiento` es negativo o mayor o igual que `tamano`, devuelve `null`.",
      ] },
      { type: "code", lang: "javascript", code: `fragmentar("a b c d e f g h i j", 4, 1);
// ["a b c d", "d e f g", "g h i j"]` },
      { type: "callout", tone: "info", text: "En producción se cuentan tokens con el tokenizador del modelo y se prefiere cortar por párrafos; contar palabras es una buena aproximación para practicar la lógica." },
    ],
    hints: [
      "Separa con `texto.split(/\\s+/)` y filtra los strings vacíos.",
      "Avanza de a `paso = tamano - solapamiento` y corta el bucle cuando `inicio + tamano >= palabras.length`.",
    ],
    starterCode: `function fragmentar(texto, tamano, solapamiento) {
  // tu código aquí
  return [texto];
}
`,
    solution: `function fragmentar(texto, tamano, solapamiento) {
  if (!(tamano > 0) || solapamiento < 0 || solapamiento >= tamano) return null;
  const palabras = texto.split(/\\s+/).filter(Boolean);
  if (palabras.length === 0) return [];
  const paso = tamano - solapamiento;
  const fragmentos = [];
  for (let inicio = 0; ; inicio += paso) {
    fragmentos.push(palabras.slice(inicio, inicio + tamano).join(" "));
    if (inicio + tamano >= palabras.length) break;
  }
  return fragmentos;
}
`,
    tests: [
      { name: "ejemplo del enunciado", call: `fragmentar("a b c d e f g h i j", 4, 1)`, expected: ["a b c d", "d e f g", "g h i j"] },
      { name: "texto más corto que el tamaño", call: `fragmentar("hola mundo", 5, 2)`, expected: ["hola mundo"] },
    ],
    hiddenTests: [
      { name: "sin solapamiento y último más corto", call: `fragmentar("uno dos tres cuatro cinco", 2, 0)`, expected: ["uno dos", "tres cuatro", "cinco"] },
      { name: "no agrega un fragmento extra al llegar justo al final", call: `fragmentar("a b c d e f g", 4, 1)`, expected: ["a b c d", "d e f g"] },
      { name: "espacios y saltos de línea múltiples", call: `fragmentar("  el plazo\\n\\nes   de\\t10 días  ", 3, 1)`, expected: ["el plazo es", "es de 10", "10 días"] },
      { name: "texto vacío", call: `fragmentar("   \\n ", 3, 1)`, expected: [] },
      { name: "solapamiento inválido", call: `[fragmentar("a b c", 3, 3), fragmentar("a b c", 0, 0), fragmentar("a b c", 3, -1)]`, expected: [null, null, null] },
    ],
  },

  // ── 4 ──
  {
    id: "rag-fusion-rrf",
    skillId: "rag",
    kind: "function",
    language: "javascript",
    title: "Búsqueda híbrida con Reciprocal Rank Fusion",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "Implementa `fusionRRF(listas, k = 60)`. `listas` es un array de rankings (por ejemplo, el de BM25 y el vectorial), cada uno un array de ids ordenado de mejor a peor. Devuelve un único array de ids ordenado por su puntaje RRF, de mayor a menor." },
      { type: "list", items: [
        "Cada id suma `1 / (k + posición)` por cada lista en la que aparece. La primera posición de una lista es 1.",
        "Si un id aparece repetido dentro de una misma lista, cuenta solo su primera aparición en esa lista.",
        "Ante empates de puntaje, va primero el id menor en orden alfabético.",
      ] },
      { type: "code", lang: "javascript", code: `fusionRRF([["F7", "F2", "F9"], ["F2", "F4", "F7"]]);
// ["F2", "F7", "F4", "F9"]` },
      { type: "callout", tone: "tip", text: "Fíjate que no se usan los puntajes originales de cada búsqueda: solo las posiciones. Por eso RRF combina bien escalas que no se pueden sumar." },
    ],
    hints: [
      "Usa un `Map` de id → puntaje acumulado y un `Set` por lista para ignorar repetidos.",
      "Ordena con `b.puntaje - a.puntaje` y, si da 0, compara los ids.",
    ],
    starterCode: `function fusionRRF(listas, k = 60) {
  // tu código aquí
  return listas.flat();
}
`,
    solution: `function fusionRRF(listas, k = 60) {
  const puntaje = new Map();
  for (const lista of listas) {
    const vistos = new Set();
    let posicion = 0;
    for (const id of lista) {
      if (vistos.has(id)) continue;
      vistos.add(id);
      posicion++;
      puntaje.set(id, (puntaje.get(id) ?? 0) + 1 / (k + posicion));
    }
  }
  return [...puntaje.entries()]
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .map(([id]) => id);
}
`,
    tests: [
      { name: "ejemplo del enunciado", call: `fusionRRF([["F7", "F2", "F9"], ["F2", "F4", "F7"]])`, expected: ["F2", "F7", "F4", "F9"] },
      { name: "una sola lista conserva su orden", call: `fusionRRF([["c", "a", "b"]])`, expected: ["c", "a", "b"] },
    ],
    hiddenTests: [
      { name: "estar en las dos listas gana con k = 60", call: `fusionRRF([["A", "B", "D"], ["C", "E", "D"]])`, expected: ["D", "A", "C", "B", "E"] },
      { name: "con k = 0 domina el primer puesto", call: `fusionRRF([["A", "B", "D"], ["C", "E", "D"]], 0)`, expected: ["A", "C", "D", "B", "E"] },
      { name: "repetidos dentro de una lista cuentan una vez", call: `fusionRRF([["A", "A", "B"], ["B"]])`, expected: ["B", "A"] },
      { name: "listas vacías", call: `[fusionRRF([]), fusionRRF([[], []])]`, expected: [[], []] },
      { name: "tres listas", call: `fusionRRF([["x", "y"], ["y", "z"], ["z", "y"]])`, expected: ["y", "z", "x"] },
    ],
  },

  // ── 5 ──
  {
    id: "rag-recall-y-precision",
    skillId: "rag",
    kind: "function",
    language: "javascript",
    title: "Evaluar la recuperación: recall@k y precisión@k",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "Implementa `evaluar(casos, k)`. Cada caso es `{ recuperados, relevantes }`: los ids que devolvió tu búsqueda, en orden, y los ids que deberían haberse recuperado. Devuelve `{ recall, precision }`: el promedio de recall@k y de precisión@k sobre los casos, redondeados a **3 decimales**." },
      { type: "list", items: [
        "recall@k = (relevantes encontrados en los primeros k) / (cantidad de relevantes).",
        "precisión@k = (relevantes encontrados en los primeros k) / k, aunque la búsqueda haya devuelto menos de k.",
        "Si un id se repite en `recuperados`, cuenta solo su primera aparición (quita los repetidos antes de tomar los primeros k).",
        "Ignora los casos sin relevantes. Si no queda ningún caso, devuelve `{ recall: 0, precision: 0 }`.",
      ] },
      { type: "code", lang: "javascript", code: `evaluar([{ recuperados: ["F5", "F2", "F9", "F1", "F8"], relevantes: ["F2", "F8"] }], 3);
// { recall: 0.5, precision: 0.333 }` },
      { type: "callout", tone: "info", text: "Así se compara una versión de la búsqueda con otra: mismo set de casos, mismo k, antes y después del cambio." },
    ],
    hints: [
      "Para quitar repetidos manteniendo el orden: `[...new Set(recuperados)]`.",
      "Redondea solo al final, después de promediar: `Math.round(x * 1000) / 1000`.",
    ],
    starterCode: `function evaluar(casos, k) {
  // tu código aquí
  return { recall: 0, precision: 0 };
}
`,
    solution: `function evaluar(casos, k) {
  const validos = casos.filter((c) => c.relevantes.length > 0);
  if (validos.length === 0) return { recall: 0, precision: 0 };
  let sumaRecall = 0, sumaPrecision = 0;
  for (const c of validos) {
    const relevantes = new Set(c.relevantes);
    const topK = [...new Set(c.recuperados)].slice(0, k);
    const aciertos = topK.filter((id) => relevantes.has(id)).length;
    sumaRecall += aciertos / relevantes.size;
    sumaPrecision += aciertos / k;
  }
  const r = (x) => Math.round((x / validos.length) * 1000) / 1000;
  return { recall: r(sumaRecall), precision: r(sumaPrecision) };
}
`,
    tests: [
      { name: "un caso, k = 3", call: `evaluar([{ recuperados: ["F5", "F2", "F9", "F1", "F8"], relevantes: ["F2", "F8"] }], 3)`, expected: { recall: 0.5, precision: 0.333 } },
      { name: "promedio de dos casos", call: `evaluar([{ recuperados: ["a", "b"], relevantes: ["a"] }, { recuperados: ["x", "y"], relevantes: ["z"] }], 2)`, expected: { recall: 0.5, precision: 0.25 } },
    ],
    hiddenTests: [
      { name: "menos recuperados que k", call: `evaluar([{ recuperados: ["a"], relevantes: ["a", "b"] }], 4)`, expected: { recall: 0.5, precision: 0.25 } },
      { name: "repetidos en recuperados", call: `evaluar([{ recuperados: ["a", "a", "a", "b"], relevantes: ["a", "b"] }], 2)`, expected: { recall: 1, precision: 1 } },
      { name: "ignora casos sin relevantes", call: `evaluar([{ recuperados: ["a"], relevantes: [] }, { recuperados: ["b", "c"], relevantes: ["c"] }], 2)`, expected: { recall: 1, precision: 0.5 } },
      { name: "sin casos", call: `evaluar([], 5)`, expected: { recall: 0, precision: 0 } },
      { name: "tres casos y redondeo final", call: `evaluar([{ recuperados: ["a", "b", "c"], relevantes: ["a", "b", "c"] }, { recuperados: ["d", "e", "f"], relevantes: ["f"] }, { recuperados: ["g", "h", "i"], relevantes: ["x", "y"] }], 3)`, expected: { recall: 0.667, precision: 0.444 } },
    ],
  },

  // ── 6 ──
  {
    id: "rag-recuperacion-segura",
    skillId: "rag",
    kind: "function",
    language: "javascript",
    title: "Recuperación segura: permisos, modelo y un fragmento por documento",
    difficulty: 3,
    minutes: 25,
    prompt: [
      { type: "p", text: "Implementa `recuperar(consulta, fragmentos, opciones)`, la etapa de recuperación de un asistente que usan varias empresas. Debe devolver solo lo que el usuario puede ver, comparable con su pregunta y sin repetir documentos." },
      { type: "code", lang: "javascript", code: `// consulta:   { embedding, modelo, usuario: { tenantId, grupos: [...] } }
// fragmento:  { id, docId, tenantId, visibilidad: "publica" | "restringida", grupos: [...], modelo, embedding }
// opciones:   { k, minScore }
// devuelve:   [{ id, docId, score }]` },
      { type: "list", ordered: true, items: [
        "**Cliente:** solo fragmentos con el mismo `tenantId` que el usuario.",
        "**Permisos:** el fragmento es `\"publica\"`, o comparte al menos un grupo con el usuario.",
        "**Modelo:** solo fragmentos cuyo `modelo` coincide con el de la consulta (embeddings de otro modelo no son comparables).",
        "**Puntaje:** similitud coseno con la consulta; descarta los que tengan un puntaje menor que `minScore`.",
        "**Un fragmento por documento:** de cada `docId` quédate con el de mayor puntaje (empate: el `id` menor).",
        "**Orden y corte:** de mayor a menor puntaje (empate: `id` menor) y como máximo `k` resultados. `score` va redondeado a 3 decimales.",
      ] },
      { type: "callout", tone: "warning", text: "Los filtros de cliente y permisos van **antes** de ordenar y cortar. Si primero tomas los k mejores y después filtras, puedes quedarte sin resultados y, en un sistema real, los datos ajenos ya habrían salido de la base." },
    ],
    hints: [
      "Arma el pipeline en pasos: `filter` (cliente, permisos, modelo) → `map` (puntaje) → `filter` (minScore) → mejor por documento → ordenar → `slice`.",
      "Para el mejor por documento, recorre los candidatos y guarda en un `Map` por `docId` el que gane según puntaje e id.",
    ],
    starterCode: `function recuperar(consulta, fragmentos, opciones) {
  // tu código aquí
  return [];
}
`,
    solution: `function coseno(a, b) {
  let p = 0, la = 0, lb = 0;
  for (let i = 0; i < a.length; i++) { p += a[i] * b[i]; la += a[i] * a[i]; lb += b[i] * b[i]; }
  return la === 0 || lb === 0 ? 0 : p / (Math.sqrt(la) * Math.sqrt(lb));
}

function recuperar(consulta, fragmentos, opciones) {
  const { tenantId, grupos } = consulta.usuario;
  const gana = (x, y) => x.score > y.score || (x.score === y.score && x.id < y.id);
  const mejores = new Map();
  for (const f of fragmentos) {
    if (f.tenantId !== tenantId || f.modelo !== consulta.modelo) continue;
    if (f.visibilidad !== "publica" && !f.grupos.some((g) => grupos.includes(g))) continue;
    const c = { id: f.id, docId: f.docId, score: coseno(consulta.embedding, f.embedding) };
    if (c.score < opciones.minScore) continue;
    const actual = mejores.get(f.docId);
    if (!actual || gana(c, actual)) mejores.set(f.docId, c);
  }
  return [...mejores.values()]
    .sort((x, y) => (gana(x, y) ? -1 : gana(y, x) ? 1 : 0))
    .slice(0, opciones.k)
    .map((c) => ({ id: c.id, docId: c.docId, score: Math.round(c.score * 1000) / 1000 }));
}
`,
    tests: [
      {
        name: "usuario de soporte, top 3",
        call: `recuperar(${consulta("acme", ["soporte"])}, ${FRAGS}, { k: 3, minScore: 0 })`,
        expected: [{ id: "f1", docId: "d1", score: 1 }, { id: "f3", docId: "d2", score: 0.8 }, { id: "f9", docId: "d8", score: 0.707 }],
      },
      {
        name: "umbral mínimo",
        call: `recuperar(${consulta("acme", ["soporte"])}, ${FRAGS}, { k: 10, minScore: 0.75 })`,
        expected: [{ id: "f1", docId: "d1", score: 1 }, { id: "f3", docId: "d2", score: 0.8 }],
      },
    ],
    hiddenTests: [
      {
        name: "nunca devuelve datos de otra empresa",
        call: `recuperar(${consulta("globex", ["soporte", "gerencia"])}, ${FRAGS}, { k: 5, minScore: 0 })`,
        expected: [{ id: "f5", docId: "d4", score: 1 }],
      },
      {
        name: "grupos del usuario",
        call: `recuperar(${consulta("acme", ["gerencia"])}, ${FRAGS}, { k: 10, minScore: 0.5 })`,
        expected: [{ id: "f1", docId: "d1", score: 1 }, { id: "f4", docId: "d3", score: 0.999 }, { id: "f7", docId: "d6", score: 0.6 }],
      },
      {
        name: "sin grupos solo ve lo público",
        call: `recuperar(${consulta("acme", [])}, ${FRAGS}, { k: 10, minScore: 0 })`,
        expected: [{ id: "f1", docId: "d1", score: 1 }, { id: "f7", docId: "d6", score: 0.6 }, { id: "f8", docId: "d7", score: 0 }],
      },
      {
        name: "solo embeddings del mismo modelo",
        call: `recuperar(${consulta("acme", ["soporte"], "emb-v1")}, ${FRAGS}, { k: 5, minScore: 0 })`,
        expected: [{ id: "f6", docId: "d5", score: 1 }],
      },
      {
        name: "un fragmento por documento, sin depender del orden de entrada",
        call: `recuperar(${consulta("acme", ["soporte"])}, ${FRAGS}.reverse(), { k: 10, minScore: 0 })`,
        expected: [{ id: "f1", docId: "d1", score: 1 }, { id: "f3", docId: "d2", score: 0.8 }, { id: "f9", docId: "d8", score: 0.707 }, { id: "f7", docId: "d6", score: 0.6 }, { id: "f8", docId: "d7", score: 0 }],
      },
    ],
  },
];

export default exercises;
