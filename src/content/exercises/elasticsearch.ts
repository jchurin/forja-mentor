import type { Exercise } from "../exercise-types";

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const get = (v: unknown, ...path: string[]): unknown => {
  let cur: unknown = v;
  for (const p of path) {
    if (!isObj(cur)) return undefined;
    cur = cur[p];
  }
  return cur;
};
/** Normaliza una cláusula de bool (objeto o array) a array. */
const clauses = (v: unknown): Obj[] => (Array.isArray(v) ? v.filter(isObj) : isObj(v) ? [v] : []);
/** Valor de una consulta term (forma corta o larga). */
const termValue = (c: Obj, field: string): unknown => {
  const t = get(c, "term", field);
  return isObj(t) ? t.value : t;
};

const exercises: Exercise[] = [
  // ── 1) Mapping explícito ──
  {
    id: "elasticsearch-mapping-de-productos",
    skillId: "elasticsearch",
    kind: "config",
    language: "json",
    title: "Un mapping explícito para un catálogo",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "Escribe el cuerpo JSON de `PUT /products` que defina el mapping del catálogo. Requisitos:",
      },
      {
        type: "list",
        items: [
          "Rechazar documentos con campos no declarados (`dynamic` estricto).",
          "`sku`: valor exacto para filtros.",
          "`name`: búsqueda de texto completo **y** un subcampo `raw` de tipo `keyword` para ordenar alfabéticamente.",
          "`price`: numérico (`scaled_float` con `scaling_factor` 100, o `float`/`double`).",
          "`tags`: lista de etiquetas exactas para facetas.",
          "`created_at`: fecha.",
          "`in_stock`: booleano.",
        ],
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "mappings": {
    "properties": {
      "campo": { "type": "..." }
    }
  }
}`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Los arrays no son un tipo: un campo `keyword` acepta uno o varios valores.",
      },
    ],
    hints: [
      "Los multi-fields se declaran con `\"fields\": { \"raw\": { \"type\": \"keyword\" } }` dentro del campo `text`.",
      "`dynamic` va al mismo nivel que `properties`, dentro de `mappings`.",
    ],
    starterCode: `{
  "mappings": {
    "properties": {
      "sku": { "type": "text" },
      "name": { "type": "text" }
    }
  }
}
`,
    solution: `{
  "mappings": {
    "dynamic": "strict",
    "properties": {
      "sku": { "type": "keyword" },
      "name": {
        "type": "text",
        "fields": { "raw": { "type": "keyword", "ignore_above": 256 } }
      },
      "price": { "type": "scaled_float", "scaling_factor": 100 },
      "tags": { "type": "keyword" },
      "created_at": { "type": "date" },
      "in_stock": { "type": "boolean" }
    }
  }
}
`,
    checks: [
      {
        name: "sku es keyword",
        test: ({ data }) =>
          get(data, "mappings", "properties", "sku", "type") === "keyword" ||
          "`sku` debe ser de tipo `keyword` para filtrar por valor exacto",
      },
      {
        name: "name es text con subcampo raw keyword",
        test: ({ data }) => {
          const name = get(data, "mappings", "properties", "name");
          if (get(name, "type") !== "text") return "`name` debe ser de tipo `text`";
          return get(name, "fields", "raw", "type") === "keyword"
            ? true
            : "Añade a `name` el multi-field `fields.raw` de tipo `keyword`";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "dynamic estricto",
        test: ({ data }) => {
          const d = get(data, "mappings", "dynamic");
          return d === "strict" || "Declara `\"dynamic\": \"strict\"` dentro de `mappings`";
        },
      },
      {
        name: "price es numérico",
        test: ({ data }) => {
          const p = get(data, "mappings", "properties", "price");
          const t = get(p, "type");
          if (t === "scaled_float") return get(p, "scaling_factor") === 100 || "`scaled_float` requiere `scaling_factor: 100`";
          return t === "float" || t === "double" || "`price` debe ser numérico (`scaled_float`, `float` o `double`)";
        },
      },
      {
        name: "tags es keyword",
        test: ({ data }) =>
          get(data, "mappings", "properties", "tags", "type") === "keyword" || "`tags` debe ser `keyword` para facetas exactas",
      },
      {
        name: "created_at es date e in_stock es boolean",
        test: ({ data }) => {
          if (get(data, "mappings", "properties", "created_at", "type") !== "date") return "`created_at` debe ser de tipo `date`";
          return get(data, "mappings", "properties", "in_stock", "type") === "boolean" || "`in_stock` debe ser `boolean`";
        },
      },
    ],
  },

  // ── 2) Bool query ──
  {
    id: "elasticsearch-bool-query-de-catalogo",
    skillId: "elasticsearch",
    kind: "config",
    language: "json",
    title: "Una bool query de catálogo bien estructurada",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "El índice `products` tiene `title` (`text`), `brand` (`keyword`), `price` (`float`), `in_stock` (`boolean`) y `status` (`keyword`). Escribe el cuerpo de `GET /products/_search` que:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Busque `\"zapatillas running\"` en `title` exigiendo **ambas** palabras (cláusula que puntúa).",
          "Filtre sin afectar al score: `brand` = `acme`, `in_stock` = `true` y `price` menor o igual a 100.",
          "Excluya los productos con `status` = `discontinued`.",
          "Devuelva 20 resultados.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las condiciones exactas van en `filter`, no en `must`: así no alteran la relevancia y se pueden cachear.",
      },
    ],
    hints: [
      "`{ \"match\": { \"title\": { \"query\": \"...\", \"operator\": \"and\" } } }` exige todos los términos.",
      "Un rango: `{ \"range\": { \"price\": { \"lte\": 100 } } }`.",
    ],
    starterCode: `{
  "query": {
    "match": { "title": "zapatillas running" }
  }
}
`,
    solution: `{
  "size": 20,
  "query": {
    "bool": {
      "must": [
        { "match": { "title": { "query": "zapatillas running", "operator": "and" } } }
      ],
      "filter": [
        { "term": { "brand": "acme" } },
        { "term": { "in_stock": true } },
        { "range": { "price": { "lte": 100 } } }
      ],
      "must_not": [
        { "term": { "status": "discontinued" } }
      ]
    }
  }
}
`,
    checks: [
      {
        name: "usa una bool query",
        test: ({ data }) => isObj(get(data, "query", "bool")) || "La consulta raíz debe ser `query.bool`",
      },
      {
        name: "must con match sobre title exigiendo ambas palabras",
        test: ({ data }) => {
          const must = clauses(get(data, "query", "bool", "must"));
          const m = must.map((c) => get(c, "match", "title")).find((x) => x !== undefined);
          if (m === undefined) return "Pon un `match` sobre `title` dentro de `must`";
          const q = isObj(m) ? m.query : m;
          if (typeof q !== "string" || q.trim().toLowerCase() !== "zapatillas running") return "Busca exactamente \"zapatillas running\"";
          const op = isObj(m) ? String(m.operator ?? "").toLowerCase() : "";
          const msm = isObj(m) ? m.minimum_should_match : undefined;
          return op === "and" || msm === "100%" || msm === 2 || msm === "2" ? true : "Exige ambas palabras con `\"operator\": \"and\"`";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "brand e in_stock en filter",
        test: ({ data }) => {
          const f = clauses(get(data, "query", "bool", "filter"));
          if (!f.some((c) => termValue(c, "brand") === "acme")) return "Filtra `brand` = acme con un `term` dentro de `filter`";
          return f.some((c) => termValue(c, "in_stock") === true || termValue(c, "in_stock") === "true")
            ? true
            : "Filtra `in_stock` = true con un `term` dentro de `filter`";
        },
      },
      {
        name: "rango de precio en filter",
        test: ({ data }) => {
          const f = clauses(get(data, "query", "bool", "filter"));
          return f.some((c) => get(c, "range", "price", "lte") === 100)
            ? true
            : "Añade `{ \"range\": { \"price\": { \"lte\": 100 } } }` dentro de `filter`";
        },
      },
      {
        name: "excluye descatalogados con must_not",
        test: ({ data }) => {
          const mn = clauses(get(data, "query", "bool", "must_not"));
          return mn.some((c) => termValue(c, "status") === "discontinued") || "Excluye `status` = discontinued dentro de `must_not`";
        },
      },
      {
        name: "las condiciones exactas no puntúan",
        test: ({ data }) => {
          const must = clauses(get(data, "query", "bool", "must"));
          const bad = must.some((c) => "term" in c || "range" in c || "terms" in c);
          return !bad || "Mueve los `term` y `range` de `must` a `filter`";
        },
      },
      {
        name: "devuelve 20 resultados",
        test: ({ data }) => get(data, "size") === 20 || "Añade `\"size\": 20` en la raíz",
      },
    ],
  },

  // ── 3) Agregaciones ──
  {
    id: "elasticsearch-agregaciones-de-ventas",
    skillId: "elasticsearch",
    kind: "config",
    language: "json",
    title: "Panel de ventas con agregaciones",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "El índice `sales` tiene `sold_at` (`date`), `category` (`keyword`), `amount` (`float`) y `customer_id` (`keyword`). Escribe el cuerpo de una búsqueda para un panel que:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "No devuelva documentos, solo agregaciones.",
          "Considere solo las ventas de los últimos 30 días (`now-30d/d`) en contexto de filtro o con un `range` en `query`.",
          "Agregación `by_category`: las 10 categorías con más ventas y, dentro de cada una, `avg_amount` (media de `amount`).",
          "Agregación `per_day`: histograma diario (`calendar_interval`) sobre `sold_at` con la suma `revenue` de `amount`.",
          "Agregación `unique_customers`: clientes distintos.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Los nombres de las agregaciones (`by_category`, `per_day`…) los eliges tú normalmente; aquí se fijan para poder comprobarlos.",
      },
    ],
    hints: [
      "Las sub-agregaciones van en un objeto `aggs` dentro de la agregación de buckets.",
      "Clientes distintos: `{ \"cardinality\": { \"field\": \"customer_id\" } }`.",
    ],
    starterCode: `{
  "query": { "match_all": {} },
  "aggs": {
    "by_category": { "terms": { "field": "category" } }
  }
}
`,
    solution: `{
  "size": 0,
  "query": {
    "bool": {
      "filter": [ { "range": { "sold_at": { "gte": "now-30d/d" } } } ]
    }
  },
  "aggs": {
    "by_category": {
      "terms": { "field": "category", "size": 10 },
      "aggs": { "avg_amount": { "avg": { "field": "amount" } } }
    },
    "per_day": {
      "date_histogram": { "field": "sold_at", "calendar_interval": "day" },
      "aggs": { "revenue": { "sum": { "field": "amount" } } }
    },
    "unique_customers": { "cardinality": { "field": "customer_id" } }
  }
}
`,
    checks: [
      {
        name: "no devuelve documentos",
        test: ({ data }) => get(data, "size") === 0 || "Añade `\"size\": 0` para devolver solo agregaciones",
      },
      {
        name: "by_category con terms de tamaño 10",
        test: ({ data }) => {
          const t = get(data, "aggs", "by_category", "terms") ?? get(data, "aggregations", "by_category", "terms");
          if (!isObj(t)) return "Define `aggs.by_category` como una agregación `terms`";
          if (t.field !== "category") return "`by_category` debe agrupar por el campo `category`";
          return t.size === 10 || "Pide las 10 categorías principales con `\"size\": 10`";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "filtra los últimos 30 días",
        test: ({ raw, data }) => {
          const q = get(data, "query");
          if (!isObj(q)) return "Añade una `query` con el rango de fechas";
          return /"sold_at"\s*:\s*\{[^}]*"gte"\s*:\s*"now-30d(\/d)?"/.test(raw) || "Filtra `sold_at` con `\"gte\": \"now-30d/d\"`";
        },
      },
      {
        name: "media por categoría como sub-agregación",
        test: ({ data }) => {
          const a = get(data, "aggs", "by_category", "aggs", "avg_amount", "avg", "field");
          return a === "amount" || "Dentro de `by_category` añade `aggs.avg_amount` con `avg` sobre `amount`";
        },
      },
      {
        name: "histograma diario con suma de ingresos",
        test: ({ data }) => {
          const h = get(data, "aggs", "per_day", "date_histogram");
          if (!isObj(h) || h.field !== "sold_at") return "Define `per_day` como `date_histogram` sobre `sold_at`";
          if (h.calendar_interval !== "day" && h.calendar_interval !== "1d") return "Usa `\"calendar_interval\": \"day\"`";
          return get(data, "aggs", "per_day", "aggs", "revenue", "sum", "field") === "amount" ||
            "Dentro de `per_day` añade `aggs.revenue` con `sum` sobre `amount`";
        },
      },
      {
        name: "clientes únicos con cardinality",
        test: ({ data }) =>
          get(data, "aggs", "unique_customers", "cardinality", "field") === "customer_id" ||
          "Define `unique_customers` con `cardinality` sobre `customer_id`",
      },
    ],
  },

  // ── 4) Analizador e índice invertido ──
  {
    id: "elasticsearch-analizador-e-indice-invertido",
    skillId: "elasticsearch",
    kind: "function",
    language: "javascript",
    title: "Un analizador y un índice invertido",
    difficulty: 2,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Reproduce en JavaScript lo que hace Elasticsearch al indexar un campo `text` con un analizador `standard` + `lowercase` + `asciifolding` + `stop`.",
      },
      {
        type: "list",
        items: [
          "`analyze(text, stopwords = [])` → array de tokens. Primero quita los diacríticos (tildes, diéresis, la virgulilla de la ñ), luego pasa a minúsculas y toma como tokens las secuencias máximas de letras o dígitos Unicode. Elimina los tokens que estén en `stopwords` (las stopwords se normalizan igual).",
          "`buildIndex(docs, stopwords = [])` → objeto `{ término: { idDoc: [posiciones] } }` para `docs = [{ id, text }]`. La posición es el índice del token **contando también las stopwords eliminadas**, igual que Elasticsearch, que deja un hueco para que `match_phrase` no una palabras que no eran contiguas.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `analyze("¡Canción de Ñandú, 2026!", ["de"]);   // ["cancion", "nandu", "2026"]
buildIndex([{ id: "1", text: "el gato y el perro" }], ["el", "y"]);
// { gato: { "1": [1] }, perro: { "1": [4] } }`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "`str.normalize(\"NFD\")` separa las letras de sus marcas diacríticas, que luego quitas con la clase Unicode `\\p{M}` (flag `u`). Las letras y dígitos son `[\\p{L}\\p{N}]`.",
      },
    ],
    hints: [
      "Escribe una función auxiliar que devuelva todos los tokens normalizados, sin quitar stopwords; reutilízala en ambas funciones.",
      "En `buildIndex`, recorre los tokens con su índice y salta las stopwords sin reiniciar la cuenta.",
    ],
    starterCode: `function analyze(text, stopwords = []) {
  return text.toLowerCase().split(" ");
}

function buildIndex(docs, stopwords = []) {
  const index = {};
  // tu código aquí
  return index;
}
`,
    solution: `function tokensOf(text) {
  return text
    .normalize("NFD")
    .replace(/\\p{M}/gu, "")
    .toLowerCase()
    .match(/[\\p{L}\\p{N}]+/gu) ?? [];
}

function stopSet(stopwords) {
  return new Set(stopwords.flatMap(tokensOf));
}

function analyze(text, stopwords = []) {
  const stop = stopSet(stopwords);
  return tokensOf(text).filter((t) => !stop.has(t));
}

function buildIndex(docs, stopwords = []) {
  const stop = stopSet(stopwords);
  const index = {};
  for (const doc of docs) {
    tokensOf(doc.text).forEach((term, pos) => {
      if (stop.has(term)) return;
      const byDoc = (index[term] ??= {});
      (byDoc[doc.id] ??= []).push(pos);
    });
  }
  return index;
}
`,
    tests: [
      {
        name: "analiza con tildes, eñe y stopwords",
        call: `analyze("¡Canción de Ñandú, 2026!", ["de"])`,
        expected: ["cancion", "nandu", "2026"],
      },
      {
        name: "índice con posiciones y huecos",
        call: `buildIndex([{id:"1",text:"el gato y el perro"},{id:"2",text:"El GATO"}], ["el","y"])`,
        expected: { gato: { "1": [1], "2": [1] }, perro: { "1": [4] } },
      },
    ],
    hiddenTests: [
      {
        name: "texto sin tokens",
        call: `[analyze("  ...  "), analyze(""), buildIndex([{id:"v",text:"¿?"}])]`,
        expected: [[], [], {}],
      },
      {
        name: "separadores y Unicode",
        call: `analyze("Ünïcode-ÇA va_bien 3.14", ["ça"])`,
        expected: ["unicode", "va", "bien", "3", "14"],
      },
      {
        name: "términos repetidos acumulan posiciones",
        call: `buildIndex([{id:"x",text:"Árbol, ÁRBOL y arbol"},{id:"y",text:"sin coincidencias"}], ["Y"])`,
        expected: { arbol: { x: [0, 1, 3] }, sin: { y: [0] }, coincidencias: { y: [1] } },
      },
      {
        name: "stopwords con tilde y mayúsculas",
        call: `analyze("Él dijo: ÉL", ["el"])`,
        expected: ["dijo"],
      },
      {
        name: "no muta los documentos",
        call: `(() => { const d = [{id:"a",text:"Hola Mundo"}]; buildIndex(d); return d; })()`,
        expected: [{ id: "a", text: "Hola Mundo" }],
      },
    ],
  },

  // ── 5) Paginación con PIT + search_after ──
  {
    id: "elasticsearch-paginacion-pit-search-after",
    skillId: "elasticsearch",
    kind: "config",
    language: "json",
    title: "Siguiente página con PIT y search_after",
    difficulty: 3,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "Estás exportando pedidos con un point in time ya abierto. Escribe el cuerpo de `GET /_search` para pedir la **siguiente página** de 100 pedidos con estado `paid`, del más reciente al más antiguo según `created_at`.",
      },
      {
        type: "list",
        items: [
          "El id del PIT es `pit-orders-7f3a`; renueva su vida con `keep_alive` de `2m`.",
          "Ordena por `created_at` descendente con el desempate `_shard_doc` ascendente.",
          "El último hit de la página anterior tenía `\"sort\": [1765756800000, 4294967298]`.",
          "El filtro por `status` (`keyword`) no debe puntuar.",
          "No necesitas el total de resultados en esta página.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Con `search_after` no se usa `from` (o debe ser 0), y la ruta no lleva índice: el PIT ya lo identifica.",
      },
    ],
    hints: [
      "`\"pit\": { \"id\": \"...\", \"keep_alive\": \"2m\" }`",
      "`search_after` recibe exactamente los valores `sort` del último hit, en el mismo orden que `sort`.",
    ],
    starterCode: `{
  "from": 100,
  "size": 100,
  "query": { "match": { "status": "paid" } },
  "sort": [ { "created_at": "desc" } ]
}
`,
    solution: `{
  "size": 100,
  "track_total_hits": false,
  "query": {
    "bool": { "filter": [ { "term": { "status": "paid" } } ] }
  },
  "pit": { "id": "pit-orders-7f3a", "keep_alive": "2m" },
  "sort": [
    { "created_at": "desc" },
    { "_shard_doc": "asc" }
  ],
  "search_after": [1765756800000, 4294967298]
}
`,
    checks: [
      {
        name: "usa el PIT con keep_alive",
        test: ({ data }) => {
          if (get(data, "pit", "id") !== "pit-orders-7f3a") return "Incluye `\"pit\": { \"id\": \"pit-orders-7f3a\", ... }`";
          return get(data, "pit", "keep_alive") === "2m" || "Renueva el PIT con `\"keep_alive\": \"2m\"`";
        },
      },
      {
        name: "search_after con los valores del último hit",
        test: ({ data }) => {
          const sa = get(data, "search_after");
          return Array.isArray(sa) && sa.length === 2 && sa[0] === 1765756800000 && sa[1] === 4294967298
            ? true
            : "Usa `\"search_after\": [1765756800000, 4294967298]`";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "ordena por fecha desc con desempate _shard_doc",
        test: ({ data }) => {
          const s = get(data, "sort");
          if (!Array.isArray(s) || s.length !== 2) return "`sort` debe tener dos criterios: `created_at` y `_shard_doc`";
          const dir = (x: unknown, f: string) => {
            const v = get(x, f);
            return typeof v === "string" ? v : get(v, "order");
          };
          if (dir(s[0], "created_at") !== "desc") return "El primer criterio debe ser `{ \"created_at\": \"desc\" }`";
          return dir(s[1], "_shard_doc") === "asc" || "Desempata con `{ \"_shard_doc\": \"asc\" }`";
        },
      },
      {
        name: "sin from (o from 0) y size 100",
        test: ({ data }) => {
          const from = get(data, "from");
          if (from !== undefined && from !== 0) return "Quita `from`: con `search_after` la posición la da el cursor";
          return get(data, "size") === 100 || "Pide `\"size\": 100`";
        },
      },
      {
        name: "status filtrado sin puntuar",
        test: ({ data }) => {
          const f = clauses(get(data, "query", "bool", "filter"));
          return f.some((c) => termValue(c, "status") === "paid") || "Filtra con `term` `status: paid` dentro de `query.bool.filter`";
        },
      },
      {
        name: "no cuenta el total",
        test: ({ data }) => get(data, "track_total_hits") === false || "Añade `\"track_total_hits\": false` para no recontar",
      },
    ],
  },

  // ── 6) Ranking BM25 ──
  {
    id: "elasticsearch-ranking-bm25",
    skillId: "elasticsearch",
    kind: "function",
    language: "javascript",
    title: "Ranking de relevancia con BM25",
    difficulty: 3,
    minutes: 35,
    prompt: [
      {
        type: "p",
        text: "Implementa `bm25Search(docs, query)`, que ordena documentos por relevancia con la misma fórmula que usa Elasticsearch por defecto (BM25 con `k1 = 1.2` y `b = 0.75`).",
      },
      {
        type: "list",
        items: [
          "`docs` es `[{ id, text }]`. Tokeniza documentos y consulta igual: quita diacríticos (`normalize(\"NFD\")` y `\\p{M}`), pasa a minúsculas y toma secuencias de `[\\p{L}\\p{N}]`. Sin stopwords.",
          "Los términos repetidos en la consulta cuentan una sola vez.",
          "`N` = número de documentos; `n` = documentos que contienen el término; `idf = ln(1 + (N - n + 0.5) / (n + 0.5))`.",
          "Para cada término y documento: `idf × tf × (k1 + 1) / (tf + k1 × (1 - b + b × dl / avgdl))`, con `tf` las apariciones en el documento, `dl` su número de tokens y `avgdl` la media de tokens por documento.",
          "El score es la suma sobre los términos de la consulta. Devuelve `[[id, score], ...]` solo con score > 0, con el score redondeado a 4 decimales (`Math.round(s * 10000) / 10000`), ordenado por score descendente y, a igual score redondeado, por `id` ascendente.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `bm25Search([
  { id: "a", text: "Zapatillas de running para trail" },
  { id: "b", text: "Zapatillas urbanas" },
  { id: "c", text: "Mochila de trail, trail y más trail" },
], "zapatillas trail");
// [["a", 0.9133], ["c", 0.6671], ["b", 0.6134]]`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Fíjate en el ejemplo: `c` repite `trail` tres veces, pero gana `a` porque contiene ambos términos. La saturación de `tf` controlada por `k1` evita que repetir una palabra domine el ranking.",
      },
    ],
    hints: [
      "Primero construye un índice invertido `término → { id: tf }` y guarda la longitud de cada documento.",
      "Redondea al final, después de sumar todas las contribuciones, y ordena usando el valor redondeado.",
    ],
    starterCode: `function bm25Search(docs, query) {
  const k1 = 1.2;
  const b = 0.75;
  // tu código aquí
  return docs.map((d) => [d.id, 0]);
}
`,
    solution: `function bm25Search(docs, query) {
  const k1 = 1.2;
  const b = 0.75;
  const tokenize = (text) =>
    text.normalize("NFD").replace(/\\p{M}/gu, "").toLowerCase().match(/[\\p{L}\\p{N}]+/gu) ?? [];

  const postings = new Map(); // término -> Map(id -> tf)
  const lengths = new Map();
  let totalTokens = 0;
  for (const doc of docs) {
    const tokens = tokenize(doc.text);
    lengths.set(doc.id, tokens.length);
    totalTokens += tokens.length;
    for (const t of tokens) {
      if (!postings.has(t)) postings.set(t, new Map());
      const byDoc = postings.get(t);
      byDoc.set(doc.id, (byDoc.get(doc.id) ?? 0) + 1);
    }
  }

  const N = docs.length;
  const avgdl = N ? totalTokens / N : 0;
  const scores = new Map();
  for (const term of new Set(tokenize(query))) {
    const byDoc = postings.get(term);
    if (!byDoc) continue;
    const n = byDoc.size;
    const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
    for (const [id, tf] of byDoc) {
      const norm = k1 * (1 - b + (b * lengths.get(id)) / avgdl);
      scores.set(id, (scores.get(id) ?? 0) + (idf * tf * (k1 + 1)) / (tf + norm));
    }
  }

  return [...scores]
    .map(([id, s]) => [id, Math.round(s * 10000) / 10000])
    .filter(([, s]) => s > 0)
    .sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0));
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `bm25Search([{id:"a",text:"Zapatillas de running para trail"},{id:"b",text:"Zapatillas urbanas"},{id:"c",text:"Mochila de trail, trail y más trail"}], "zapatillas trail")`,
        expected: [["a", 0.9133], ["c", 0.6671], ["b", 0.6134]],
      },
      {
        name: "consulta en mayúsculas de un solo término",
        call: `bm25Search([{id:"a",text:"Zapatillas de running para trail"},{id:"b",text:"Zapatillas urbanas"},{id:"c",text:"Mochila de trail, trail y más trail"}], "TRAIL")`,
        expected: [["c", 0.6671], ["a", 0.4567]],
      },
    ],
    hiddenTests: [
      {
        name: "tildes y documentos cortos",
        call: `bm25Search([{id:"x",text:"Canción de cuna"},{id:"y",text:"cancion cancion"},{id:"z",text:"otra cosa"}], "CANCIÓN")`,
        expected: [["y", 0.6733], ["x", 0.4208]],
      },
      {
        name: "sin documentos o sin coincidencias",
        call: `[bm25Search([], "hola"), bm25Search([{id:"a",text:"uno dos"}], "tres"), bm25Search([{id:"a",text:"uno"}], "")]`,
        expected: [[], [], []],
      },
      {
        name: "empate ordenado por id",
        call: `bm25Search([{id:"d2",text:"gato"},{id:"d1",text:"gato"}], "gato perro")`,
        expected: [["d1", 0.1823], ["d2", 0.1823]],
      },
      {
        name: "términos repetidos en la consulta cuentan una vez",
        call: `bm25Search([{id:"a",text:"Zapatillas de running para trail"},{id:"b",text:"Zapatillas urbanas"},{id:"c",text:"Mochila de trail, trail y más trail"}], "mochila mochila")`,
        expected: [["c", 0.8143]],
      },
      {
        name: "muchos documentos",
        call: `(() => { const docs = Array.from({length:30},(_, i)=>({id:"doc"+String(i).padStart(2,"0"), text: i%3===0 ? "redis cache rapida" : "base de datos"})); const r = bm25Search(docs, "redis"); return [r.length, r.slice(0,3)]; })()`,
        expected: [10, [["doc00", 1.0826], ["doc03", 1.0826], ["doc06", 1.0826]]],
      },
    ],
  },
];

export default exercises;
