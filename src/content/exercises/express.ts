import type { Exercise } from "../exercise-types";

/** Construye la expresión de test para el middleware de validación con un req/res simulados. */
const validar = (schema: string, body: string) =>
  `(() => { const out = { next: false }; const req = { body: ${body} }; const res = { status(c) { out.status = c; return this; }, json(b) { out.json = b; return this; } }; validate(${schema})(req, res, () => { out.next = true; }); out.body = req.body; return out; })()`;

const CORS = `{ origins: ["https://app.ejemplo.com"], methods: ["GET", "POST", "PATCH"], headers: ["Content-Type", "Authorization"], credentials: true, maxAge: 600 }`;

/** Ejecuta runPipeline con un req nuevo y devuelve el resultado junto con req.log. */
const pipeline = (method: string, path: string, stack: string) =>
  `(() => { const req = { method: "${method}", path: "${path}", log: [] }; const r = runPipeline(${stack}, req); return { ...r, log: req.log }; })()`;

const exercises: Exercise[] = [
  {
    id: "express-middleware-de-validacion",
    skillId: "express",
    kind: "function",
    language: "javascript",
    title: "Middleware de validación del cuerpo",
    difficulty: 1,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "En Express la validación se encapsula en un middleware que se coloca antes del manejador: si los datos no son válidos responde 400 y la ruta nunca se ejecuta. Vas a escribir una versión simplificada de lo que hacen Zod o express-validator, usando objetos `req` y `res` simulados.",
      },
      {
        type: "p",
        text: "Implementa `validate(schema)`, que devuelve un middleware `(req, res, next)`. El esquema es un objeto cuyas claves son nombres de campo y cuyos valores son reglas `{ type, required, min, max }`, donde `type` es `\"string\"`, `\"number\"` o `\"boolean\"`. Para cada campo, en el orden del esquema, comprueba en este orden y quédate con el **primer** error:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Si el valor es `undefined`: error `\"<campo>: es obligatorio\"` si `required` es `true`; si no, el campo se omite sin error.",
          "Tipo: `typeof` debe coincidir; para `number` además debe ser finito (`NaN` no vale). Error: `\"<campo>: debe ser de tipo <type>\"`.",
          "`min` y `max` (inclusivos): se comparan con la longitud en strings y con el valor en números. Errores: `\"<campo>: mínimo <min>\"` y `\"<campo>: máximo <max>\"`.",
        ],
      },
      {
        type: "p",
        text: "Si hay errores, llama a `res.status(400).json({ errors })` con la lista de mensajes y **no** llames a `next`. Si no hay errores, sustituye `req.body` por un objeto nuevo que contenga solo los campos del esquema presentes (descarta los desconocidos, para evitar la asignación masiva) y llama a `next()`. Si `req.body` no es un objeto plano (por ejemplo `undefined`, como en Express 5 sin parser, o un array), trátalo como `{}`.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `const mw = validate({ nombre: { type: "string", required: true, min: 2 } });
mw({ body: { nombre: "Ana", rol: "admin" } }, res, next);
// next() llamado y req.body === { nombre: "Ana" }`,
      },
      {
        type: "callout",
        tone: "info",
        text: "`res.status()` devuelve `res`, igual que en Express, por eso puedes encadenar `.json()`.",
      },
    ],
    hints: [
      "`Array.isArray` y `typeof x === \"object\" && x !== null` te ayudan a decidir si el cuerpo es un objeto plano.",
      "Calcula una variable `medida` que sea la longitud o el propio número, y compara `min` y `max` contra ella.",
    ],
    starterCode: `function validate(schema) {
  return (req, res, next) => {
    // tu código aquí
    next();
  };
}
`,
    solution: `function validate(schema) {
  return (req, res, next) => {
    const esObjeto = typeof req.body === "object" && req.body !== null && !Array.isArray(req.body);
    const cuerpo = esObjeto ? req.body : {};
    const errors = [];
    const limpio = {};

    for (const [campo, regla] of Object.entries(schema)) {
      const valor = cuerpo[campo];
      if (valor === undefined) {
        if (regla.required) errors.push(\`\${campo}: es obligatorio\`);
        continue;
      }
      const tipoOk = regla.type === "number" ? typeof valor === "number" && Number.isFinite(valor) : typeof valor === regla.type;
      if (!tipoOk) {
        errors.push(\`\${campo}: debe ser de tipo \${regla.type}\`);
        continue;
      }
      const medida = typeof valor === "string" ? valor.length : valor;
      if (regla.min !== undefined && medida < regla.min) {
        errors.push(\`\${campo}: mínimo \${regla.min}\`);
        continue;
      }
      if (regla.max !== undefined && medida > regla.max) {
        errors.push(\`\${campo}: máximo \${regla.max}\`);
        continue;
      }
      limpio[campo] = valor;
    }

    if (errors.length > 0) return res.status(400).json({ errors });
    req.body = limpio;
    next();
  };
}
`,
    tests: [
      {
        name: "cuerpo válido sin campos extra",
        call: validar(`{ nombre: { type: "string", required: true, min: 2 }, edad: { type: "number", min: 0 } }`, `{ nombre: "Ana", edad: 30, rol: "admin" }`),
        expected: { next: true, body: { nombre: "Ana", edad: 30 } },
      },
      {
        name: "errores de longitud y tipo",
        call: validar(`{ nombre: { type: "string", required: true, min: 2 }, edad: { type: "number", min: 0 } }`, `{ nombre: "A", edad: "30" }`),
        expected: {
          next: false,
          status: 400,
          json: { errors: ["nombre: mínimo 2", "edad: debe ser de tipo number"] },
          body: { nombre: "A", edad: "30" },
        },
      },
    ],
    hiddenTests: [
      {
        name: "req.body undefined (Express 5 sin parser)",
        call: validar(`{ nombre: { type: "string", required: true } }`, `undefined`),
        expected: { next: false, status: 400, json: { errors: ["nombre: es obligatorio"] } },
      },
      {
        name: "campo opcional ausente",
        call: validar(`{ nombre: { type: "string", required: true }, edad: { type: "number" } }`, `{ nombre: "Ana" }`),
        expected: { next: true, body: { nombre: "Ana" } },
      },
      {
        name: "NaN y booleanos como string",
        call: validar(`{ n: { type: "number", max: 10 }, activo: { type: "boolean" } }`, `{ n: NaN, activo: "true" }`),
        expected: {
          next: false,
          status: 400,
          json: { errors: ["n: debe ser de tipo number", "activo: debe ser de tipo boolean"] },
          body: { n: null, activo: "true" },
        },
      },
      {
        name: "máximos en strings y números",
        call: validar(`{ t: { type: "string", max: 5 }, p: { type: "number", max: 10 } }`, `{ t: "ñandú!", p: 11 }`),
        expected: { next: false, status: 400, json: { errors: ["t: máximo 5", "p: máximo 10"] }, body: { t: "ñandú!", p: 11 } },
      },
      {
        name: "null no cuenta como ausente",
        call: validar(`{ nombre: { type: "string", required: true } }`, `{ nombre: null }`),
        expected: { next: false, status: 400, json: { errors: ["nombre: debe ser de tipo string"] }, body: { nombre: null } },
      },
      {
        name: "un array no es un cuerpo válido",
        call: validar(`{ id: { type: "number", required: true } }`, `[1, 2]`),
        expected: { next: false, status: 400, json: { errors: ["id: es obligatorio"] }, body: [1, 2] },
      },
      {
        name: "límites inclusivos",
        call: validar(`{ c: { type: "string", min: 2, max: 2 }, n: { type: "number", min: 0, max: 0 }, b: { type: "boolean", required: true } }`, `{ c: "Al", n: 0, b: false }`),
        expected: { next: true, body: { c: "Al", n: 0, b: false } },
      },
    ],
  },
  {
    id: "express-coincidir-rutas-con-parametros",
    skillId: "express",
    kind: "function",
    language: "javascript",
    title: "Matcher de rutas al estilo Express 5",
    difficulty: 2,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Cuando registras `app.get(\"/usuarios/:id\", ...)`, Express 5 usa path-to-regexp v8 para convertir el patrón en una expresión regular y extraer `req.params`. Vas a implementar un subconjunto fiel de esa sintaxis.",
      },
      {
        type: "p",
        text: "Implementa `matchRoute(pattern, path)`, que devuelve el objeto de parámetros si la ruta coincide o `null` si no. Sintaxis del patrón:",
      },
      {
        type: "list",
        items: [
          "`:nombre` coincide con uno o más caracteres que no sean `/`. El nombre está formado por letras, dígitos y `_`.",
          "`*nombre` coincide con uno o más caracteres, incluidas barras, y su valor es un **array** con los segmentos (separados por `/`).",
          "`{ ... }` encierra una parte opcional; si no aparece, sus parámetros **no** están en el resultado.",
          "Cualquier otro carácter es literal (`.`, `-`, etc. no tienen significado especial).",
        ],
      },
      {
        type: "p",
        text: "Como en Express por defecto, la comparación de literales no distingue mayúsculas y se tolera una única barra final en `path`. Los valores de los parámetros se decodifican con `decodeURIComponent` (en los comodines, cada segmento); si alguno no se puede decodificar, devuelve `null`. Cuando haya varias formas de coincidir, los parámetros deben capturar lo **mínimo** posible.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `matchRoute("/usuarios/:id", "/usuarios/42")              // { id: "42" }
matchRoute("/docs/*ruta", "/docs/guia/instalacion")      // { ruta: ["guia", "instalacion"] }
matchRoute("/archivos/:nombre{.:ext}", "/archivos/a.pdf") // { nombre: "a", ext: "pdf" }
matchRoute("/archivos/:nombre{.:ext}", "/archivos/a")     // { nombre: "a" }
matchRoute("/usuarios/:id", "/usuarios/")                // null`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Recorre el patrón carácter a carácter construyendo el texto de una `RegExp`: escapa los literales, traduce `:x` a un grupo perezoso `([^/]+?)`, `*x` a `(.+?)`, `{` a `(?:` y `}` a `)?`. Termina con una barra opcional, anclas y el flag `i`.",
      },
    ],
    hints: [
      "Guarda en un array los nombres de los parámetros en el orden en que aparecen; coincidirán con los grupos de captura `m[1]`, `m[2]`…",
      "Un grupo opcional que no participa en la coincidencia deja su captura en `undefined`.",
    ],
    starterCode: `function matchRoute(pattern, path) {
  // 1. Convierte el patrón en una expresión regular
  // 2. Ejecútala sobre path
  // 3. Construye el objeto de parámetros
  return null;
}
`,
    solution: String.raw`function matchRoute(pattern, path) {
  const params = [];
  let fuente = "";
  let i = 0;
  while (i < pattern.length) {
    const c = pattern[i];
    if (c === ":" || c === "*") {
      let j = i + 1;
      while (j < pattern.length && /\w/.test(pattern[j])) j++;
      params.push({ nombre: pattern.slice(i + 1, j), comodin: c === "*" });
      fuente += c === ":" ? "([^/]+?)" : "(.+?)";
      i = j;
    } else if (c === "{") {
      fuente += "(?:";
      i++;
    } else if (c === "}") {
      fuente += ")?";
      i++;
    } else {
      fuente += /[\\^$.|?+()[\]\/]/.test(c) ? "\\" + c : c;
      i++;
    }
  }
  const m = new RegExp("^" + fuente + "\\/?$", "i").exec(path);
  if (!m) return null;
  const resultado = {};
  try {
    params.forEach((p, k) => {
      const valor = m[k + 1];
      if (valor === undefined) return;
      resultado[p.nombre] = p.comodin ? valor.split("/").map(decodeURIComponent) : decodeURIComponent(valor);
    });
  } catch {
    return null;
  }
  return resultado;
}
`,
    tests: [
      { name: "parámetro simple", call: `matchRoute("/usuarios/:id", "/usuarios/42")`, expected: { id: "42" } },
      { name: "no coincide", call: `matchRoute("/usuarios/:id", "/productos/42")`, expected: null },
    ],
    hiddenTests: [
      {
        name: "varios parámetros decodificados",
        call: `matchRoute("/repos/:owner/:repo", "/repos/ana%20l%C3%B3pez/forja")`,
        expected: { owner: "ana lópez", repo: "forja" },
      },
      {
        name: "comodín como array y barra final",
        call: `[matchRoute("/docs/*ruta", "/docs/guia/instalacion/"), matchRoute("/docs/*ruta", "/docs")]`,
        expected: [{ ruta: ["guia", "instalacion"] }, null],
      },
      {
        name: "segmento opcional",
        call: `["/archivos/informe", "/archivos/informe.pdf"].map((p) => matchRoute("/archivos/:nombre{.:ext}", p))`,
        expected: [{ nombre: "informe" }, { nombre: "informe", ext: "pdf" }],
      },
      {
        name: "sin distinguir mayúsculas en literales",
        call: `matchRoute("/API/Usuarios/:id", "/api/usuarios/Ana/")`,
        expected: { id: "Ana" },
      },
      {
        name: "parámetro vacío no coincide",
        call: `[matchRoute("/usuarios/:id", "/usuarios/"), matchRoute("/usuarios/:id/pedidos", "/usuarios//pedidos")]`,
        expected: [null, null],
      },
      {
        name: "los puntos son literales",
        call: `[matchRoute("/v1.0/estado", "/v1x0/estado"), matchRoute("/v1.0/estado", "/v1.0/estado")]`,
        expected: [null, {}],
      },
      {
        name: "codificación inválida",
        call: `matchRoute("/u/:id", "/u/%E0%A4%A")`,
        expected: null,
      },
      {
        name: "comodín opcional",
        call: `[matchRoute("/ayuda{/*ruta}", "/ayuda"), matchRoute("/ayuda{/*ruta}", "/ayuda/a/b%2Bc")]`,
        expected: [{}, { ruta: ["a", "b+c"] }],
      },
    ],
  },
  {
    id: "express-decision-cors",
    skillId: "express",
    kind: "function",
    language: "javascript",
    title: "Decidir la respuesta CORS",
    difficulty: 2,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "El middleware `cors` decide, para cada petición, si el origen está permitido y qué cabeceras `Access-Control-*` añadir, incluida la respuesta a las peticiones preflight `OPTIONS`. Vas a implementar esa decisión como una función pura.",
      },
      {
        type: "p",
        text: "Implementa `corsDecision(config, req)`. `config` tiene `origins` (array de orígenes exactos o el string `\"*\"`), `methods`, `headers` (opcional, por defecto `[]`), `credentials` (booleano) y `maxAge` (opcional, en segundos). `req` tiene `method` y `headers`, con nombres de cabecera en minúsculas. Devuelve `{ allowed, preflight, headers }`:",
      },
      {
        type: "list",
        items: [
          "Sin cabecera `origin` no es una petición CORS: `{ allowed: true, preflight: false, headers: {} }`.",
          "Es **preflight** si el método es `OPTIONS` y existe `access-control-request-method`.",
          "Si el origen no está permitido: `allowed: false` y `headers: {}`.",
          "`Access-Control-Allow-Origin` vale `\"*\"` solo si `origins` es `\"*\"` y no hay credenciales; en cualquier otro caso, el origen recibido, junto con `Vary: \"Origin\"`. Con `credentials`, añade `Access-Control-Allow-Credentials: \"true\"`.",
          "En preflight, el método pedido (sin distinguir mayúsculas) debe estar en `methods` y cada cabecera pedida (lista separada por comas, sin espacios y en minúsculas) debe estar en `headers` (sin distinguir mayúsculas). Si algo falla: `allowed: false`, `headers: {}`.",
          "En un preflight permitido, añade `Access-Control-Allow-Methods` (los `methods` en mayúsculas, unidos por `\", \"`), `Access-Control-Allow-Headers` (las cabeceras pedidas normalizadas, unidas por `\", \"`, solo si se pidió alguna) y `Access-Control-Max-Age` como string si `maxAge` es mayor que 0.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `corsDecision(
  { origins: ["https://app.ejemplo.com"], methods: ["GET"], credentials: true },
  { method: "GET", headers: { origin: "https://app.ejemplo.com" } },
)
// → { allowed: true, preflight: false, headers: {
//      "Access-Control-Allow-Origin": "https://app.ejemplo.com",
//      "Vary": "Origin",
//      "Access-Control-Allow-Credentials": "true" } }`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "El navegador rechaza `Access-Control-Allow-Origin: *` cuando la petición lleva credenciales. Por eso, con credenciales, siempre se refleja el origen concreto y se añade `Vary: Origin` para que ninguna caché comparta la respuesta entre orígenes.",
      },
    ],
    hints: [
      "Calcula primero las cabeceras comunes (origen, `Vary`, credenciales) y añade las de preflight al final.",
      "Para las cabeceras pedidas: `split(\",\")`, `trim()`, `toLowerCase()` y descarta los strings vacíos.",
    ],
    starterCode: `function corsDecision(config, req) {
  const origen = req.headers.origin;
  // tu código aquí
  return { allowed: true, preflight: false, headers: {} };
}
`,
    solution: `function corsDecision(config, req) {
  const h = req.headers ?? {};
  const origen = h.origin;
  const preflight = req.method.toUpperCase() === "OPTIONS" && h["access-control-request-method"] !== undefined;
  if (origen === undefined) return { allowed: true, preflight: false, headers: {} };

  const comodin = config.origins === "*";
  if (!comodin && !config.origins.includes(origen)) return { allowed: false, preflight, headers: {} };

  const headers = {};
  if (comodin && !config.credentials) {
    headers["Access-Control-Allow-Origin"] = "*";
  } else {
    headers["Access-Control-Allow-Origin"] = origen;
    headers["Vary"] = "Origin";
  }
  if (config.credentials) headers["Access-Control-Allow-Credentials"] = "true";
  if (!preflight) return { allowed: true, preflight: false, headers };

  const metodos = config.methods.map((m) => m.toUpperCase());
  if (!metodos.includes(h["access-control-request-method"].toUpperCase())) {
    return { allowed: false, preflight: true, headers: {} };
  }
  const permitidas = (config.headers ?? []).map((x) => x.toLowerCase());
  const pedidas = (h["access-control-request-headers"] ?? "")
    .split(",")
    .map((x) => x.trim().toLowerCase())
    .filter(Boolean);
  if (pedidas.some((x) => !permitidas.includes(x))) return { allowed: false, preflight: true, headers: {} };

  headers["Access-Control-Allow-Methods"] = metodos.join(", ");
  if (pedidas.length > 0) headers["Access-Control-Allow-Headers"] = pedidas.join(", ");
  if (config.maxAge > 0) headers["Access-Control-Max-Age"] = String(config.maxAge);
  return { allowed: true, preflight: true, headers };
}
`,
    tests: [
      {
        name: "petición simple permitida con credenciales",
        call: `corsDecision(${CORS}, { method: "GET", headers: { origin: "https://app.ejemplo.com" } })`,
        expected: {
          allowed: true,
          preflight: false,
          headers: {
            "Access-Control-Allow-Origin": "https://app.ejemplo.com",
            Vary: "Origin",
            "Access-Control-Allow-Credentials": "true",
          },
        },
      },
      {
        name: "origen no permitido",
        call: `corsDecision(${CORS}, { method: "GET", headers: { origin: "https://malo.com" } })`,
        expected: { allowed: false, preflight: false, headers: {} },
      },
    ],
    hiddenTests: [
      {
        name: "sin cabecera origin",
        call: `corsDecision(${CORS}, { method: "POST", headers: {} })`,
        expected: { allowed: true, preflight: false, headers: {} },
      },
      {
        name: "preflight permitido",
        call: `corsDecision(${CORS}, { method: "OPTIONS", headers: { origin: "https://app.ejemplo.com", "access-control-request-method": "patch", "access-control-request-headers": "Content-Type, authorization" } })`,
        expected: {
          allowed: true,
          preflight: true,
          headers: {
            "Access-Control-Allow-Origin": "https://app.ejemplo.com",
            Vary: "Origin",
            "Access-Control-Allow-Credentials": "true",
            "Access-Control-Allow-Methods": "GET, POST, PATCH",
            "Access-Control-Allow-Headers": "content-type, authorization",
            "Access-Control-Max-Age": "600",
          },
        },
      },
      {
        name: "preflight con método no permitido",
        call: `corsDecision(${CORS}, { method: "OPTIONS", headers: { origin: "https://app.ejemplo.com", "access-control-request-method": "DELETE" } })`,
        expected: { allowed: false, preflight: true, headers: {} },
      },
      {
        name: "preflight con cabecera no permitida",
        call: `corsDecision(${CORS}, { method: "OPTIONS", headers: { origin: "https://app.ejemplo.com", "access-control-request-method": "POST", "access-control-request-headers": "content-type,x-secreto" } })`,
        expected: { allowed: false, preflight: true, headers: {} },
      },
      {
        name: "comodín sin credenciales",
        call: `corsDecision({ origins: "*", methods: ["GET"], credentials: false }, { method: "GET", headers: { origin: "https://x.com" } })`,
        expected: { allowed: true, preflight: false, headers: { "Access-Control-Allow-Origin": "*" } },
      },
      {
        name: "comodín con credenciales refleja el origen",
        call: `corsDecision({ origins: "*", methods: ["GET"], credentials: true }, { method: "GET", headers: { origin: "https://x.com" } })`,
        expected: {
          allowed: true,
          preflight: false,
          headers: { "Access-Control-Allow-Origin": "https://x.com", Vary: "Origin", "Access-Control-Allow-Credentials": "true" },
        },
      },
      {
        name: "OPTIONS sin request-method no es preflight",
        call: `corsDecision(${CORS}, { method: "OPTIONS", headers: { origin: "https://app.ejemplo.com" } })`,
        expected: {
          allowed: true,
          preflight: false,
          headers: {
            "Access-Control-Allow-Origin": "https://app.ejemplo.com",
            Vary: "Origin",
            "Access-Control-Allow-Credentials": "true",
          },
        },
      },
      {
        name: "preflight mínimo sin maxAge ni cabeceras",
        call: `corsDecision({ origins: ["https://a.dev"], methods: ["get", "put"], credentials: false }, { method: "options", headers: { origin: "https://a.dev", "access-control-request-method": "PUT" } })`,
        expected: {
          allowed: true,
          preflight: true,
          headers: { "Access-Control-Allow-Origin": "https://a.dev", Vary: "Origin", "Access-Control-Allow-Methods": "GET, PUT" },
        },
      },
    ],
  },
  {
    id: "express-limitador-de-peticiones",
    skillId: "express",
    kind: "function",
    language: "javascript",
    title: "Rate limiter de ventana fija",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "`express-rate-limit` con su almacén en memoria usa una **ventana fija por cliente**: la ventana de una clave (normalmente la IP) empieza con su primera petición y dura `windowMs`; cuando expira, el contador vuelve a cero. Con esos datos el middleware decide si responde 429 y rellena las cabeceras `RateLimit`. Vas a implementar el almacén y la decisión, recibiendo el instante actual como parámetro para que el resultado sea determinista.",
      },
      {
        type: "p",
        text: "Implementa `createRateLimiter({ windowMs, limit })`, que devuelve un objeto con:",
      },
      {
        type: "list",
        items: [
          "`hit(clave, ahora)`: registra una petición en el instante `ahora` (milisegundos). Si la clave no tiene ventana o la suya ya expiró (`ahora >= inicio + windowMs`), abre una nueva que empieza en `ahora` con contador 0. Después incrementa el contador (también cuando la petición se rechaza) y devuelve `{ allowed, remaining, resetMs }`: `allowed` es `contador <= limit`, `remaining` es `max(0, limit - contador)` y `resetMs` es lo que falta para que acabe la ventana.",
          "`reset(clave)`: olvida la ventana de esa clave, como hace `resetKey` en la librería.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const rl = createRateLimiter({ windowMs: 1000, limit: 2 });
rl.hit("1.2.3.4", 0);   // { allowed: true,  remaining: 1, resetMs: 1000 }
rl.hit("1.2.3.4", 100); // { allowed: true,  remaining: 0, resetMs: 900 }
rl.hit("1.2.3.4", 200); // { allowed: false, remaining: 0, resetMs: 800 }  → 429`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Este almacén vive en memoria: con varias réplicas cada una tendría sus propios contadores. En producción se sustituye por Redis, donde las mismas operaciones se hacen con `INCR` y `PEXPIRE` de forma atómica.",
      },
    ],
    hints: [
      "Un `Map` de clave a `{ inicio, contador }` es todo el estado que necesitas.",
      "Comprueba la expiración antes de incrementar.",
    ],
    starterCode: `function createRateLimiter({ windowMs, limit }) {
  let contador = 0;
  return {
    hit(clave, ahora) {
      contador++;
      return { allowed: contador <= limit, remaining: Math.max(0, limit - contador), resetMs: windowMs };
    },
    reset(clave) {},
  };
}
`,
    solution: `function createRateLimiter({ windowMs, limit }) {
  const ventanas = new Map();
  return {
    hit(clave, ahora) {
      let v = ventanas.get(clave);
      if (!v || ahora >= v.inicio + windowMs) {
        v = { inicio: ahora, contador: 0 };
        ventanas.set(clave, v);
      }
      v.contador++;
      return {
        allowed: v.contador <= limit,
        remaining: Math.max(0, limit - v.contador),
        resetMs: v.inicio + windowMs - ahora,
      };
    },
    reset(clave) {
      ventanas.delete(clave);
    },
  };
}
`,
    tests: [
      {
        name: "bloquea al superar el límite",
        call: `(() => { const rl = createRateLimiter({ windowMs: 1000, limit: 2 }); return [rl.hit("a", 0), rl.hit("a", 100), rl.hit("a", 200)]; })()`,
        expected: [
          { allowed: true, remaining: 1, resetMs: 1000 },
          { allowed: true, remaining: 0, resetMs: 900 },
          { allowed: false, remaining: 0, resetMs: 800 },
        ],
      },
      {
        name: "la ventana se reinicia al expirar",
        call: `(() => { const rl = createRateLimiter({ windowMs: 1000, limit: 1 }); return [rl.hit("a", 0), rl.hit("a", 500), rl.hit("a", 1000)]; })()`,
        expected: [
          { allowed: true, remaining: 0, resetMs: 1000 },
          { allowed: false, remaining: 0, resetMs: 500 },
          { allowed: true, remaining: 0, resetMs: 1000 },
        ],
      },
    ],
    hiddenTests: [
      {
        name: "claves independientes",
        call: `(() => { const rl = createRateLimiter({ windowMs: 1000, limit: 1 }); return [rl.hit("a", 0).allowed, rl.hit("b", 10).allowed, rl.hit("a", 20).allowed, rl.hit("b", 30).allowed]; })()`,
        expected: [true, true, false, false],
      },
      {
        name: "la ventana empieza en la primera petición",
        call: `(() => { const rl = createRateLimiter({ windowMs: 1000, limit: 1 }); return [rl.hit("a", 250), rl.hit("a", 1100), rl.hit("a", 1250)]; })()`,
        expected: [
          { allowed: true, remaining: 0, resetMs: 1000 },
          { allowed: false, remaining: 0, resetMs: 150 },
          { allowed: true, remaining: 0, resetMs: 1000 },
        ],
      },
      {
        name: "límite 0 bloquea todo",
        call: `(() => { const rl = createRateLimiter({ windowMs: 60000, limit: 0 }); return rl.hit("x", 5); })()`,
        expected: { allowed: false, remaining: 0, resetMs: 60000 },
      },
      {
        name: "reset olvida la clave",
        call: `(() => { const rl = createRateLimiter({ windowMs: 1000, limit: 1 }); rl.hit("a", 0); rl.hit("a", 1); rl.reset("a"); return rl.hit("a", 2); })()`,
        expected: { allowed: true, remaining: 0, resetMs: 1000 },
      },
      {
        name: "ráfaga de mil peticiones",
        call: `(() => { const rl = createRateLimiter({ windowMs: 1000, limit: 100 }); let ok = 0; for (let i = 0; i < 1000; i++) if (rl.hit("ip", i % 10).allowed) ok++; return ok; })()`,
        expected: 100,
      },
    ],
  },
  {
    id: "express-ejecutor-de-middleware",
    skillId: "express",
    kind: "function",
    language: "javascript",
    title: "Un ejecutor de middleware con next() y errores",
    difficulty: 3,
    minutes: 35,
    prompt: [
      {
        type: "p",
        text: "El corazón de Express es su enrutador: recorre la pila de middleware en orden, salta los que no coinciden con la ruta, pasa a modo error cuando alguien llama a `next(err)` o lanza una excepción, y al final responde 404 o un error por defecto. Vas a implementar ese motor de forma síncrona.",
      },
      {
        type: "p",
        text: "Implementa `runPipeline(stack, req)`. Cada elemento de `stack` es una función o un objeto `{ path, fn }` (sin `path` equivale a `\"/\"`). `req` tiene al menos `method` y `path`. Crea tú el objeto `res` con:",
      },
      {
        type: "list",
        items: [
          "`statusCode` (inicialmente 200), `body` y `headersSent` (inicialmente `false`).",
          "`status(codigo)`: fija `statusCode` y devuelve `res`.",
          "`send(cuerpo)` y `json(objeto)`: guardan el cuerpo, ponen `headersSent` a `true` y devuelven `res`. Si ya se había enviado, lanzan un `Error` con mensaje `\"ERR_HTTP_HEADERS_SENT\"` sin modificar nada.",
        ],
      },
      { type: "p", text: "Reglas del recorrido:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Una capa coincide si su `path` es `\"/\"`, si es igual a `req.path` o si `req.path` empieza por `path + \"/\"`.",
          "Las funciones con 4 parámetros (`fn.length === 4`) son manejadores de errores: solo se ejecutan en modo error, como `fn(err, req, res, next)`. Las demás solo fuera de modo error, como `fn(req, res, next)`.",
          "`next()` continúa en modo normal; `next(valor)` con un valor truthy continúa en modo error con ese valor. Un manejador de errores que llama a `next()` sin argumento devuelve la cadena al modo normal.",
          "Si una capa lanza una excepción, se trata como `next(excepcion)`.",
          "Si se acaba la pila y no se ha respondido: en modo normal, `404` con cuerpo `\"Cannot <METHOD> <path>\"`; en modo error, el `status` (o `statusCode`) del error si es un entero entre 400 y 599, o 500, con cuerpo `\"Error <status>\"`.",
        ],
      },
      {
        type: "p",
        text: "Devuelve `{ status, body, sent }` con `res.statusCode`, `res.body` y `res.headersSent`. Si ninguna capa responde ni llama a `next`, la petición se queda «colgada»: devuelve el estado tal cual.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `runPipeline([
  (req, res, next) => { req.log.push("a"); next(); },
  { path: "/x", fn: (req, res) => res.status(201).json({ ok: true }) },
], { method: "GET", path: "/x", log: [] })
// → { status: 201, body: { ok: true }, sent: true }`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Una función `next(err)` recursiva con un índice compartido es la forma más directa: avanza el índice hasta la siguiente capa que coincida con la ruta y con el modo actual, y envuelve la llamada en `try/catch`.",
      },
    ],
    hints: [
      "Normaliza cada capa a `{ path, fn }` antes de comparar.",
      "El estado de error viaja como argumento de `next`, no como variable global: cada llamada a `next` decide el modo.",
    ],
    starterCode: `function runPipeline(stack, req) {
  const res = {
    statusCode: 200,
    body: undefined,
    headersSent: false,
    status(codigo) { this.statusCode = codigo; return this; },
    send(cuerpo) { this.body = cuerpo; this.headersSent = true; return this; },
    json(objeto) { return this.send(objeto); },
  };
  for (const capa of stack) {
    const fn = typeof capa === "function" ? capa : capa.fn;
    fn(req, res, () => {});
  }
  return { status: res.statusCode, body: res.body, sent: res.headersSent };
}
`,
    solution: `function runPipeline(stack, req) {
  const res = {
    statusCode: 200,
    body: undefined,
    headersSent: false,
    status(codigo) {
      this.statusCode = codigo;
      return this;
    },
    send(cuerpo) {
      if (this.headersSent) throw new Error("ERR_HTTP_HEADERS_SENT");
      this.body = cuerpo;
      this.headersSent = true;
      return this;
    },
    json(objeto) {
      return this.send(objeto);
    },
  };

  const capas = stack.map((c) => (typeof c === "function" ? { path: "/", fn: c } : { path: c.path ?? "/", fn: c.fn }));
  const coincide = (path) => path === "/" || req.path === path || req.path.startsWith(path + "/");
  let indice = 0;

  function next(err) {
    const conError = Boolean(err);
    while (indice < capas.length) {
      const { path, fn } = capas[indice++];
      if (!coincide(path)) continue;
      const esManejadorDeError = fn.length === 4;
      if (conError !== esManejadorDeError) continue;
      try {
        if (conError) fn(err, req, res, next);
        else fn(req, res, next);
      } catch (e) {
        next(e);
      }
      return;
    }
    if (res.headersSent) return;
    if (conError) {
      const s = err.status ?? err.statusCode;
      const status = Number.isInteger(s) && s >= 400 && s <= 599 ? s : 500;
      res.status(status).send(\`Error \${status}\`);
    } else {
      res.status(404).send(\`Cannot \${req.method} \${req.path}\`);
    }
  }

  next();
  return { status: res.statusCode, body: res.body, sent: res.headersSent };
}
`,
    tests: [
      {
        name: "cadena básica",
        call: pipeline("GET", "/x", `[(q, s, n) => { q.log.push("a"); n(); }, { path: "/x", fn: (q, s) => { q.log.push("b"); s.status(201).json({ ok: true }); } }]`),
        expected: { status: 201, body: { ok: true }, sent: true, log: ["a", "b"] },
      },
      {
        name: "404 por defecto",
        call: pipeline("GET", "/x", `[{ path: "/otra", fn: (q, s) => { q.log.push("otra"); s.send("no"); } }]`),
        expected: { status: 404, body: "Cannot GET /x", sent: true, log: [] },
      },
    ],
    hiddenTests: [
      {
        name: "next(err) salta los middleware normales",
        call: pipeline("GET", "/x", `[(q, s, n) => { q.log.push("A"); n(); }, (q, s, n) => { q.log.push("B"); n(new Error("fallo")); }, (q, s, n) => { q.log.push("C"); n(); }, (e, q, s, n) => { q.log.push("D"); s.status(500).send(e.message); }]`),
        expected: { status: 500, body: "fallo", sent: true, log: ["A", "B", "D"] },
      },
      {
        name: "una excepción se trata como next(err)",
        call: pipeline("POST", "/p", `[(q, s, n) => { throw new Error("cuerpo inválido"); }, (e, q, s, n) => { s.status(422).json({ error: e.message }); }]`),
        expected: { status: 422, body: { error: "cuerpo inválido" }, sent: true, log: [] },
      },
      {
        name: "manejador de errores por defecto",
        call: `["403", "none", "700", "sc"].map((t) => { const err = t === "403" ? Object.assign(new Error("x"), { status: 403 }) : t === "700" ? Object.assign(new Error("x"), { status: 700 }) : t === "sc" ? Object.assign(new Error("x"), { statusCode: 409 }) : new Error("x"); return runPipeline([(q, s, n) => n(err)], { method: "GET", path: "/" }); })`,
        expected: [
          { status: 403, body: "Error 403", sent: true },
          { status: 500, body: "Error 500", sent: true },
          { status: 500, body: "Error 500", sent: true },
          { status: 409, body: "Error 409", sent: true },
        ],
      },
      {
        name: "los manejadores de errores se saltan sin error",
        call: pipeline("GET", "/", `[(e, q, s, n) => { q.log.push("err"); n(); }, (q, s) => { q.log.push("ok"); s.send("bien"); }]`),
        expected: { status: 200, body: "bien", sent: true, log: ["ok"] },
      },
      {
        name: "coincidencia por prefijo de segmentos",
        call: `["/api/pedidos", "/apix", "/api"].map((p) => runPipeline([{ path: "/api", fn: (q, s) => s.send("api") }], { method: "GET", path: p }).body)`,
        expected: ["api", "Cannot GET /apix", "api"],
      },
      {
        name: "responder dos veces conserva la primera respuesta",
        call: pipeline("GET", "/", `[(q, s, n) => { s.send("uno"); n(); }, (q, s) => { q.log.push("dos"); s.send("dos"); }]`),
        expected: { status: 200, body: "uno", sent: true, log: ["dos"] },
      },
      {
        name: "encadenar manejadores de errores",
        call: pipeline("GET", "/", `[(q, s, n) => n(new Error("x")), (e, q, s, n) => { q.log.push("h1"); n(e); }, (e, q, s, n) => { q.log.push("h2"); s.status(500).send("h2:" + e.message); }]`),
        expected: { status: 500, body: "h2:x", sent: true, log: ["h1", "h2"] },
      },
      {
        name: "un manejador de errores puede recuperar",
        call: pipeline("GET", "/", `[(q, s, n) => n(new Error("x")), (e, q, s, n) => { q.log.push("recupera"); n(); }, (q, s) => s.send("recuperado")]`),
        expected: { status: 200, body: "recuperado", sent: true, log: ["recupera"] },
      },
      {
        name: "petición colgada",
        call: pipeline("GET", "/", `[(q, s, n) => { q.log.push("olvida next"); }, (q, s) => s.send("nunca")]`),
        expected: { status: 200, sent: false, log: ["olvida next"] },
      },
    ],
  },
];

export default exercises;
