import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  // ── 1) searchParams seguros ──
  {
    id: "nextjs-parsear-search-params",
    skillId: "nextjs",
    kind: "function",
    language: "javascript",
    title: "Parsear searchParams de forma segura",
    difficulty: 1,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "En el App Router, una página recibe `searchParams` (después del `await`) como un objeto cuyos valores pueden ser `string`, `string[]` (si la clave se repite: `?tag=a&tag=b`) o `undefined`. Nunca debes confiar en esos valores: vienen de la URL y cualquiera puede manipularlos. Implementa `parseListParams(sp)` que normalice los parámetros de un listado de productos.",
      },
      { type: "h2", text: "Reglas" },
      {
        type: "list",
        items: [
          "Si un valor es un array, para `page`, `sort` y `q` usa su **primer** elemento.",
          "`page`: solo dígitos (`/^\\d+$/`). Si no es válido o es menor que 1, vale `1`. Si es mayor que `1000`, vale `1000`. Devuélvelo como número.",
          "`sort`: uno de `\"recientes\"`, `\"precio-asc\"`, `\"precio-desc\"`; cualquier otro valor da `\"recientes\"`.",
          "`q`: texto sin espacios al inicio y al final, recortado a 50 caracteres como máximo; por defecto `\"\"`.",
          "`tags`: siempre un array. Acepta string o array; recorta espacios, pasa a minúsculas, descarta vacíos y duplicados (conserva el primer orden de aparición) y quédate con 5 como máximo.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `parseListParams({ page: "3", sort: "precio-asc", q: "  taza ", tag: ["Cerámica", "hogar", "ceramica"] })
// → { page: 3, sort: "precio-asc", q: "taza", tags: ["cerámica", "hogar", "ceramica"] }`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "La clave de las etiquetas en la URL es `tag` (singular), pero la propiedad devuelta se llama `tags`.",
      },
    ],
    hints: [
      "Escribe un helper `first(v)` que devuelva `v[0]` si es array o `v` si es string, y `undefined` en otro caso.",
      "Un `Set` te ayuda a eliminar duplicados manteniendo el orden de inserción.",
    ],
    starterCode: `function parseListParams(sp) {
  // sp: { [clave]: string | string[] | undefined }
  return { page: 1, sort: "recientes", q: "", tags: [] };
}
`,
    solution: `const SORTS = ["recientes", "precio-asc", "precio-desc"];

function first(v) {
  if (Array.isArray(v)) return typeof v[0] === "string" ? v[0] : undefined;
  return typeof v === "string" ? v : undefined;
}

function parseListParams(sp) {
  const src = sp && typeof sp === "object" ? sp : {};
  const rawPage = first(src.page);
  let page = rawPage !== undefined && /^\\d+$/.test(rawPage) ? Number(rawPage) : 1;
  if (page < 1) page = 1;
  if (page > 1000) page = 1000;

  const rawSort = first(src.sort);
  const sort = SORTS.includes(rawSort) ? rawSort : "recientes";

  const q = (first(src.q) ?? "").trim().slice(0, 50);

  const rawTags = Array.isArray(src.tag) ? src.tag : typeof src.tag === "string" ? [src.tag] : [];
  const set = new Set();
  for (const t of rawTags) {
    if (typeof t !== "string") continue;
    const norm = t.trim().toLowerCase();
    if (norm) set.add(norm);
  }
  const tags = [...set].slice(0, 5);

  return { page, sort, q, tags };
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `parseListParams({ page: "3", sort: "precio-asc", q: "  taza ", tag: ["Cerámica", "hogar", "ceramica"] })`,
        expected: { page: 3, sort: "precio-asc", q: "taza", tags: ["cerámica", "hogar", "ceramica"] },
      },
      {
        name: "objeto vacío usa valores por defecto",
        call: `parseListParams({})`,
        expected: { page: 1, sort: "recientes", q: "", tags: [] },
      },
      {
        name: "page inválida y sort desconocido",
        call: `parseListParams({ page: "-2", sort: "DROP TABLE" })`,
        expected: { page: 1, sort: "recientes", q: "", tags: [] },
      },
    ],
    hiddenTests: [
      {
        name: "page con decimales, cero y enorme",
        call: `[parseListParams({ page: "2.5" }).page, parseListParams({ page: "0" }).page, parseListParams({ page: "999999999" }).page, parseListParams({ page: "1e3" }).page]`,
        expected: [1, 1, 1000, 1],
      },
      {
        name: "arrays en page, sort y q toman el primero",
        call: `parseListParams({ page: ["4", "9"], sort: ["precio-desc", "recientes"], q: ["uno", "dos"] })`,
        expected: { page: 4, sort: "precio-desc", q: "uno", tags: [] },
      },
      {
        name: "q largo se recorta a 50",
        call: `parseListParams({ q: "  " + "a".repeat(80) + "  " }).q.length`,
        expected: 50,
      },
      {
        name: "tags: string único, vacíos, duplicados y máximo 5",
        call: `[parseListParams({ tag: "  Rojo " }).tags, parseListParams({ tag: ["a", " ", "A", "b", "c", "d", "e", "f", "b"] }).tags]`,
        expected: [["rojo"], ["a", "b", "c", "d", "e"]],
      },
      {
        name: "valores undefined o tipos raros",
        call: `parseListParams({ page: undefined, sort: undefined, q: undefined, tag: undefined })`,
        expected: { page: 1, sort: "recientes", q: "", tags: [] },
      },
    ],
  },

  // ── 2) Redirección segura ──
  {
    id: "nextjs-redireccion-segura",
    skillId: "nextjs",
    kind: "function",
    language: "javascript",
    title: "Validar el destino de una redirección",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "Tras el login, es habitual redirigir a la página que el usuario quería visitar: `/login?next=/panel/pedidos`. Si pasas ese `next` directamente a `redirect()`, un atacante puede enviar `?next=https://evil.com` o `?next=//evil.com` y usar tu dominio para phishing (**open redirect**). Implementa `safeRedirect(target, fallback)` que devuelva `target` solo si es una ruta interna segura y, si no, `fallback` (por defecto `\"/\"`).",
      },
      { type: "h2", text: "Una ruta es segura si cumple todo esto" },
      {
        type: "list",
        items: [
          "Es un `string` de longitud entre 1 y 2048.",
          "Empieza con `/` y su segundo carácter **no** es `/` ni `\\` (`//evil.com` y `/\\evil.com` son URLs de otro host para el navegador).",
          "No contiene ninguna barra invertida `\\` en ninguna posición.",
          "No contiene caracteres de control ni espacios: ningún carácter con código menor o igual a 32, ni el carácter 127.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `safeRedirect("/panel?tab=pedidos")       // → "/panel?tab=pedidos"
safeRedirect("https://evil.com")         // → "/"
safeRedirect("//evil.com", "/inicio")    // → "/inicio"`,
      },
      {
        type: "callout",
        tone: "info",
        text: "En Next.js usarías esta función así: `redirect(safeRedirect(searchParams.next))` dentro de la Server Action de login.",
      },
    ],
    hints: [
      "Comprueba primero el tipo y la longitud, luego el prefijo, y al final recorre los caracteres con `charCodeAt`.",
    ],
    starterCode: `function safeRedirect(target, fallback = "/") {
  // tu código aquí
  return target;
}
`,
    solution: `function safeRedirect(target, fallback = "/") {
  if (typeof target !== "string") return fallback;
  if (target.length < 1 || target.length > 2048) return fallback;
  if (target[0] !== "/") return fallback;
  if (target[1] === "/" || target[1] === "\\\\") return fallback;
  if (target.includes("\\\\")) return fallback;
  for (let i = 0; i < target.length; i++) {
    const c = target.charCodeAt(i);
    if (c <= 32 || c === 127) return fallback;
  }
  return target;
}
`,
    tests: [
      { name: "ruta interna con query", call: `safeRedirect("/panel?tab=pedidos")`, expected: "/panel?tab=pedidos" },
      { name: "URL absoluta externa", call: `safeRedirect("https://evil.com")`, expected: "/" },
      { name: "protocolo relativo con fallback propio", call: `safeRedirect("//evil.com", "/inicio")`, expected: "/inicio" },
    ],
    hiddenTests: [
      {
        name: "barras invertidas",
        call: `[safeRedirect("/\\\\evil.com"), safeRedirect("/ok\\\\..\\\\x"), safeRedirect("\\\\\\\\evil.com")]`,
        expected: ["/", "/", "/"],
      },
      {
        name: "esquemas peligrosos y relativas sin barra",
        call: `[safeRedirect("javascript:alert(1)"), safeRedirect("panel"), safeRedirect("data:text/html,x")]`,
        expected: ["/", "/", "/"],
      },
      {
        name: "espacios y caracteres de control",
        call: `[safeRedirect(" /panel"), safeRedirect("/a\\tb"), safeRedirect("/a\\nb"), safeRedirect("/x\\u007f")]`,
        expected: ["/", "/", "/", "/"],
      },
      {
        name: "tipos no string y vacío",
        call: `[safeRedirect(null), safeRedirect(undefined, "/home"), safeRedirect(["/panel"]), safeRedirect("")]`,
        expected: ["/", "/home", "/", "/"],
      },
      {
        name: "rutas válidas: raíz, hash, unicode y largo límite",
        call: `[safeRedirect("/"), safeRedirect("/docs#instalación"), safeRedirect("/ñandú/%2F%2Fx"), safeRedirect("/" + "a".repeat(2047)).length, safeRedirect("/" + "a".repeat(2048))]`,
        expected: ["/", "/docs#instalación", "/ñandú/%2F%2Fx", 2048, "/"],
      },
    ],
  },

  // ── 3) Metadata ──
  {
    id: "nextjs-construir-metadata",
    skillId: "nextjs",
    kind: "function",
    language: "javascript",
    title: "Construir el objeto Metadata de una página",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "En `generateMetadata` devuelves un objeto con la forma del tipo `Metadata` de Next.js. Implementa `buildMetadata(site, page)` que genere ese objeto de forma consistente para todas las páginas de un blog.",
      },
      {
        type: "list",
        items: [
          "`site` = `{ name, baseUrl }`, p.ej. `{ name: \"Forja\", baseUrl: \"https://forja.dev/\" }`. Ignora las barras finales de `baseUrl`.",
          "`page` = `{ title?, description?, path, image?, noindex? }`.",
          "`title`: `\"<title> | <name>\"`, o solo `name` si `page.title` falta o queda vacío tras `trim()`.",
          "`description`: colapsa espacios en blanco consecutivos en uno y aplica `trim()`. Si supera 155 caracteres, toma los primeros 154, quita espacios finales y añade `\"…\"`. Si falta, `\"\"`.",
          "`alternates.canonical`: URL absoluta = baseUrl + path. Asegura que el path empiece con `/` y quítale las barras finales (salvo si es solo `/`).",
          "`openGraph`: `{ title, description, url, siteName, images }` con los mismos `title`, `description` y `url` canónica; `siteName` = `name`. `images` = `[]` o `[{ url, width: 1200, height: 630 }]`; si `image` no empieza con `http://` o `https://`, conviértela en absoluta con baseUrl (asegurando una sola `/`).",
          "`robots`: `{ index: false, follow: false }` si `noindex` es `true`; si no, `{ index: true, follow: true }`.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `buildMetadata({ name: "Forja", baseUrl: "https://forja.dev/" },
  { title: "Caché en Next.js", description: "Todo sobre   use cache.", path: "blog/cache/", image: "/og/cache.png" })
// → {
//   title: "Caché en Next.js | Forja",
//   description: "Todo sobre use cache.",
//   alternates: { canonical: "https://forja.dev/blog/cache" },
//   openGraph: { title: "Caché en Next.js | Forja", description: "Todo sobre use cache.",
//     url: "https://forja.dev/blog/cache", siteName: "Forja",
//     images: [{ url: "https://forja.dev/og/cache.png", width: 1200, height: 630 }] },
//   robots: { index: true, follow: true }
// }`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "En un proyecto real usarías `metadataBase` y rutas relativas; aquí construyes las URLs absolutas a mano para entender qué termina en el HTML.",
      },
    ],
    hints: [
      "Escribe un helper `joinUrl(base, path)` y reutilízalo para canonical e imagen.",
      "`s.replace(/\\s+/g, \" \").trim()` colapsa y limpia los espacios.",
    ],
    starterCode: `function buildMetadata(site, page) {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: site.baseUrl + page.path },
    openGraph: {},
    robots: { index: true, follow: true },
  };
}
`,
    solution: `function joinUrl(base, path) {
  const b = base.replace(/\\/+$/, "");
  const p = "/" + String(path).replace(/^\\/+/, "");
  return b + p;
}

function buildMetadata(site, page) {
  const base = site.baseUrl.replace(/\\/+$/, "");
  const rawTitle = (page.title ?? "").trim();
  const title = rawTitle ? rawTitle + " | " + site.name : site.name;

  let description = (page.description ?? "").replace(/\\s+/g, " ").trim();
  if (description.length > 155) description = description.slice(0, 154).trimEnd() + "…";

  let path = "/" + String(page.path ?? "").replace(/^\\/+/, "");
  if (path.length > 1) path = path.replace(/\\/+$/, "");
  const canonical = path === "/" ? base + "/" : base + path;

  const images = page.image
    ? [{ url: /^https?:\\/\\//.test(page.image) ? page.image : joinUrl(base, page.image), width: 1200, height: 630 }]
    : [];

  const indexable = page.noindex !== true;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, siteName: site.name, images },
    robots: { index: indexable, follow: indexable },
  };
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `buildMetadata({ name: "Forja", baseUrl: "https://forja.dev/" }, { title: "Caché en Next.js", description: "Todo sobre   use cache.", path: "blog/cache/", image: "/og/cache.png" })`,
        expected: {
          title: "Caché en Next.js | Forja",
          description: "Todo sobre use cache.",
          alternates: { canonical: "https://forja.dev/blog/cache" },
          openGraph: {
            title: "Caché en Next.js | Forja",
            description: "Todo sobre use cache.",
            url: "https://forja.dev/blog/cache",
            siteName: "Forja",
            images: [{ url: "https://forja.dev/og/cache.png", width: 1200, height: 630 }],
          },
          robots: { index: true, follow: true },
        },
      },
      {
        name: "página de inicio sin título ni imagen",
        call: `buildMetadata({ name: "Forja", baseUrl: "https://forja.dev" }, { path: "/" })`,
        expected: {
          title: "Forja",
          description: "",
          alternates: { canonical: "https://forja.dev/" },
          openGraph: { title: "Forja", description: "", url: "https://forja.dev/", siteName: "Forja", images: [] },
          robots: { index: true, follow: true },
        },
      },
    ],
    hiddenTests: [
      {
        name: "descripción larga se trunca a 155 con elipsis",
        call: `(() => { const d = buildMetadata({ name: "S", baseUrl: "https://s.io" }, { path: "/x", description: "palabra ".repeat(40) }).description; return [d.length <= 155, d.endsWith("…"), d.includes("  ")]; })()`,
        expected: [true, true, false],
      },
      {
        name: "descripción de exactamente 155 no se toca",
        call: `buildMetadata({ name: "S", baseUrl: "https://s.io" }, { path: "/x", description: "a".repeat(155) }).description.length`,
        expected: 155,
      },
      {
        name: "noindex y título en blanco",
        call: `(() => { const m = buildMetadata({ name: "S", baseUrl: "https://s.io//" }, { title: "   ", path: "//borrador//", noindex: true }); return [m.title, m.alternates.canonical, m.robots]; })()`,
        expected: ["S", "https://s.io/borrador", { index: false, follow: false }],
      },
      {
        name: "imagen absoluta se respeta y relativa sin barra se une",
        call: `[buildMetadata({ name: "S", baseUrl: "https://s.io/" }, { path: "/a", image: "https://cdn.s.io/a.png" }).openGraph.images[0].url, buildMetadata({ name: "S", baseUrl: "https://s.io/" }, { path: "/a", image: "og/a.png" }).openGraph.images[0].url]`,
        expected: ["https://cdn.s.io/a.png", "https://s.io/og/a.png"],
      },
      {
        name: "unicode en título y path",
        call: `(() => { const m = buildMetadata({ name: "Café", baseUrl: "https://cafe.mx" }, { title: " Menú ", path: "menú/" }); return [m.title, m.openGraph.url]; })()`,
        expected: ["Menú | Café", "https://cafe.mx/menú"],
      },
    ],
  },

  // ── 4) Matching de rutas del App Router ──
  {
    id: "nextjs-coincidencia-de-rutas",
    skillId: "nextjs",
    kind: "function",
    language: "javascript",
    title: "Matching de rutas dinámicas del App Router",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Vas a reimplementar la lógica con la que el App Router decide qué `page.tsx` atiende una URL. Escribe dos funciones:",
      },
      {
        type: "list",
        items: [
          "`matchRoute(pattern, pathname)`: devuelve el objeto `params` si la ruta coincide, o `null`.",
          "`resolveRoute(patterns, pathname)`: entre varios patrones, devuelve `{ pattern, params }` del más específico que coincida, o `null`.",
        ],
      },
      { type: "h2", text: "Reglas de matchRoute" },
      {
        type: "list",
        items: [
          "Divide patrón y pathname por `/` e ignora segmentos vacíos (así `/blog/` equivale a `/blog`).",
          "Los segmentos del patrón entre paréntesis, como `(tienda)`, son grupos de rutas: elimínalos antes de comparar.",
          "Cada segmento del pathname se decodifica con `decodeURIComponent`; si la decodificación lanza un error, devuelve `null`.",
          "Segmento estático: debe ser idéntico (sensible a mayúsculas).",
          "`[nombre]`: coincide con exactamente un segmento → `params.nombre` es un string.",
          "`[...nombre]` (solo al final): uno o más segmentos → array de strings.",
          "`[[...nombre]]` (solo al final): cero o más. Si hay cero, **no** incluyas la clave en `params`.",
        ],
      },
      { type: "h2", text: "Especificidad en resolveRoute" },
      {
        type: "p",
        text: "Asigna a cada segmento del patrón (sin grupos) un peso: estático 3, `[x]` 2, `[...x]` 1, `[[...x]]` 0. Compara los patrones que coinciden segmento a segmento por su peso: gana el primero que tenga un peso mayor en la primera posición donde difieran. Si un patrón se queda sin segmentos antes que otro, se considera peso -1 en esa posición. Ante empate total, gana el que aparece primero en la lista.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `matchRoute("/blog/[slug]", "/blog/hola")               // → { slug: "hola" }
matchRoute("/(docs)/docs/[...partes]", "/docs/a/b")    // → { partes: ["a", "b"] }
matchRoute("/tienda/[[...filtros]]", "/tienda")        // → {}
resolveRoute(["/blog/[slug]", "/blog/nuevo"], "/blog/nuevo")
// → { pattern: "/blog/nuevo", params: {} }`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Next.js real hace algo muy parecido al compilar el árbol de rutas: por eso `app/blog/nuevo/page.tsx` gana a `app/blog/[slug]/page.tsx` para la URL `/blog/nuevo`.",
      },
    ],
    hints: [
      "Convierte cada segmento del patrón en un objeto `{ type, name }` antes de comparar.",
      "Para la especificidad, construye un array de pesos por patrón y compáralos con un bucle hasta la longitud máxima.",
    ],
    starterCode: `function matchRoute(pattern, pathname) {
  // devuelve params o null
  return null;
}

function resolveRoute(patterns, pathname) {
  // devuelve { pattern, params } o null
  return null;
}
`,
    solution: `function parsePattern(pattern) {
  return pattern
    .split("/")
    .filter((s) => s && !(s.startsWith("(") && s.endsWith(")")))
    .map((s) => {
      let m;
      if ((m = /^\\[\\[\\.\\.\\.([^\\]]+)\\]\\]$/.exec(s))) return { type: "optional", name: m[1], weight: 0 };
      if ((m = /^\\[\\.\\.\\.([^\\]]+)\\]$/.exec(s))) return { type: "catchall", name: m[1], weight: 1 };
      if ((m = /^\\[([^\\]]+)\\]$/.exec(s))) return { type: "dynamic", name: m[1], weight: 2 };
      return { type: "static", value: s, weight: 3 };
    });
}

function matchRoute(pattern, pathname) {
  const segs = parsePattern(pattern);
  let parts;
  try {
    parts = pathname.split("/").filter(Boolean).map((p) => decodeURIComponent(p));
  } catch {
    return null;
  }
  const params = {};
  for (let i = 0; i < segs.length; i++) {
    const seg = segs[i];
    if (seg.type === "catchall" || seg.type === "optional") {
      if (i !== segs.length - 1) return null;
      const rest = parts.slice(i);
      if (seg.type === "catchall" && rest.length === 0) return null;
      if (rest.length > 0) params[seg.name] = rest;
      return params;
    }
    if (i >= parts.length) return null;
    if (seg.type === "static") {
      if (seg.value !== parts[i]) return null;
    } else {
      params[seg.name] = parts[i];
    }
  }
  return parts.length === segs.length ? params : null;
}

function compareWeights(a, b) {
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) {
    const x = i < a.length ? a[i] : -1;
    const y = i < b.length ? b[i] : -1;
    if (x !== y) return x - y;
  }
  return 0;
}

function resolveRoute(patterns, pathname) {
  let best = null;
  let bestWeights = null;
  for (const pattern of patterns) {
    const params = matchRoute(pattern, pathname);
    if (!params) continue;
    const weights = parsePattern(pattern).map((s) => s.weight);
    if (!best || compareWeights(weights, bestWeights) > 0) {
      best = { pattern, params };
      bestWeights = weights;
    }
  }
  return best;
}
`,
    tests: [
      {
        name: "segmento dinámico y catch-all con grupo",
        call: `[matchRoute("/blog/[slug]", "/blog/hola"), matchRoute("/(docs)/docs/[...partes]", "/docs/a/b")]`,
        expected: [{ slug: "hola" }, { partes: ["a", "b"] }],
      },
      {
        name: "catch-all opcional sin segmentos",
        call: `[matchRoute("/tienda/[[...filtros]]", "/tienda"), matchRoute("/tienda/[[...filtros]]", "/tienda/rojo/xl")]`,
        expected: [{}, { filtros: ["rojo", "xl"] }],
      },
      {
        name: "estático gana a dinámico",
        call: `resolveRoute(["/blog/[slug]", "/blog/nuevo"], "/blog/nuevo")`,
        expected: { pattern: "/blog/nuevo", params: {} },
      },
    ],
    hiddenTests: [
      {
        name: "no coincide: longitudes distintas y catch-all vacío",
        call: `[matchRoute("/blog/[slug]", "/blog"), matchRoute("/blog/[slug]", "/blog/a/b"), matchRoute("/docs/[...p]", "/docs"), matchRoute("/Blog", "/blog")]`,
        expected: [null, null, null, null],
      },
      {
        name: "decodifica unicode y rechaza codificación inválida",
        call: `[matchRoute("/blog/[slug]", "/blog/caf%C3%A9"), matchRoute("/blog/[slug]", "/blog/%E0%A4%A"), matchRoute("/u/[id]", "/u/a%2Fb")]`,
        expected: [{ slug: "café" }, null, { id: "a/b" }],
      },
      {
        name: "barras extra, raíz y varios parámetros",
        call: `[matchRoute("/", "/"), matchRoute("/[[...todo]]", "/"), matchRoute("/(app)/(panel)/org/[org]/repo/[repo]/", "//org/acme/repo/web/")]`,
        expected: [{}, {}, { org: "acme", repo: "web" }],
      },
      {
        name: "especificidad: dinámico > catch-all > opcional",
        call: `(() => { const ps = ["/[[...todo]]", "/docs/[...p]", "/docs/[seccion]", "/docs/intro"]; return [resolveRoute(ps, "/docs/api"), resolveRoute(ps, "/docs/api/fetch"), resolveRoute(ps, "/docs/intro"), resolveRoute(ps, "/precios"), resolveRoute(ps, "/")]; })()`,
        expected: [
          { pattern: "/docs/[seccion]", params: { seccion: "api" } },
          { pattern: "/docs/[...p]", params: { p: ["api", "fetch"] } },
          { pattern: "/docs/intro", params: {} },
          { pattern: "/[[...todo]]", params: { todo: ["precios"] } },
          { pattern: "/[[...todo]]", params: {} },
        ],
      },
      {
        name: "sin coincidencias y empate por orden",
        call: `[resolveRoute(["/a", "/b/[x]"], "/c"), resolveRoute(["/(m)/p/[id]", "/(n)/p/[slug]"], "/p/7"), resolveRoute([], "/")]`,
        expected: [null, { pattern: "/(m)/p/[id]", params: { id: "7" } }, null],
      },
    ],
  },

  // ── 5) Caché con tags ──
  {
    id: "nextjs-cache-con-tags",
    skillId: "nextjs",
    kind: "function",
    language: "javascript",
    title: "Una caché con stale-while-revalidate y etiquetas",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Para entender `cacheLife`, `cacheTag`, `revalidateTag` y `updateTag`, implementa una versión simplificada de la caché de datos de Next.js. Escribe `createCache()` que devuelva un objeto con cuatro métodos. El tiempo se pasa explícitamente como `now` (milisegundos) para que todo sea determinista.",
      },
      {
        type: "list",
        items: [
          "`set(key, value, { revalidate, tags }, now)`: guarda o reemplaza la entrada. `revalidate` en segundos (si falta, nunca envejece por tiempo); `tags` es un array (si falta, `[]`). Una entrada nueva nunca está marcada como obsoleta.",
          "`get(key, now)`: si no existe → `{ status: \"MISS\", value: null }`. Si está marcada como obsoleta o `now - guardadoEn >= revalidate * 1000` → `{ status: \"STALE\", value }` (se sirve el valor viejo mientras se regenera). Si no → `{ status: \"HIT\", value }`.",
          "`revalidateTag(tag)`: marca como obsoletas (sin borrarlas) las entradas que tengan esa etiqueta. Devuelve cuántas entradas afectó.",
          "`updateTag(tag)`: **borra** las entradas con esa etiqueta, de modo que el siguiente `get` sea `MISS` y espere el valor fresco. Devuelve cuántas borró.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const c = createCache();
c.set("p:1", { nombre: "Taza" }, { revalidate: 60, tags: ["productos"] }, 0);
c.get("p:1", 30000);   // { status: "HIT", value: { nombre: "Taza" } }
c.get("p:1", 60000);   // { status: "STALE", value: { nombre: "Taza" } }
c.revalidateTag("productos"); // 1`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Así se comportan las primitivas reales: `revalidateTag(tag, \"max\")` aplica stale-while-revalidate y `updateTag` (solo en Server Actions) expira al instante para que el usuario lea lo que acaba de escribir.",
      },
    ],
    hints: [
      "Guarda cada entrada como `{ value, storedAt, revalidate, tags, stale }` en un `Map`.",
      "Copia el array de tags al guardarlo para que mutaciones externas no afecten a la caché.",
    ],
    starterCode: `function createCache() {
  const store = new Map();
  return {
    set(key, value, options, now) {},
    get(key, now) {
      return { status: "MISS", value: null };
    },
    revalidateTag(tag) {
      return 0;
    },
    updateTag(tag) {
      return 0;
    },
  };
}
`,
    solution: `function createCache() {
  const store = new Map();
  const withTag = (tag) => [...store.entries()].filter(([, e]) => e.tags.includes(tag));
  return {
    set(key, value, options = {}, now = 0) {
      const revalidate = typeof options.revalidate === "number" ? options.revalidate : Infinity;
      const tags = Array.isArray(options.tags) ? [...options.tags] : [];
      store.set(key, { value, storedAt: now, revalidate, tags, stale: false });
    },
    get(key, now = 0) {
      const e = store.get(key);
      if (!e) return { status: "MISS", value: null };
      const expiredByTime = now - e.storedAt >= e.revalidate * 1000;
      return { status: e.stale || expiredByTime ? "STALE" : "HIT", value: e.value };
    },
    revalidateTag(tag) {
      const hits = withTag(tag);
      for (const [, e] of hits) e.stale = true;
      return hits.length;
    },
    updateTag(tag) {
      const hits = withTag(tag);
      for (const [k] of hits) store.delete(k);
      return hits.length;
    },
  };
}
`,
    tests: [
      {
        name: "HIT y luego STALE por tiempo",
        call: `(() => { const c = createCache(); c.set("p:1", { nombre: "Taza" }, { revalidate: 60, tags: ["productos"] }, 0); return [c.get("p:1", 30000), c.get("p:1", 60000)]; })()`,
        expected: [{ status: "HIT", value: { nombre: "Taza" } }, { status: "STALE", value: { nombre: "Taza" } }],
      },
      {
        name: "MISS si no existe",
        call: `createCache().get("nada", 0)`,
        expected: { status: "MISS", value: null },
      },
      {
        name: "revalidateTag marca como STALE",
        call: `(() => { const c = createCache(); c.set("a", 1, { revalidate: 3600, tags: ["x"] }, 0); c.set("b", 2, { revalidate: 3600, tags: ["y"] }, 0); const n = c.revalidateTag("x"); return [n, c.get("a", 1).status, c.get("b", 1).status]; })()`,
        expected: [1, "STALE", "HIT"],
      },
    ],
    hiddenTests: [
      {
        name: "updateTag borra y provoca MISS",
        call: `(() => { const c = createCache(); c.set("a", 1, { tags: ["t", "u"] }, 0); c.set("b", 2, { tags: ["u"] }, 0); c.set("c", 3, { tags: [] }, 0); const n = c.updateTag("u"); return [n, c.get("a", 0).status, c.get("b", 0).status, c.get("c", 0).status]; })()`,
        expected: [2, "MISS", "MISS", "HIT"],
      },
      {
        name: "set reemplaza y limpia la marca de obsoleto",
        call: `(() => { const c = createCache(); c.set("k", "v1", { revalidate: 10, tags: ["t"] }, 0); c.revalidateTag("t"); c.set("k", "v2", { revalidate: 10, tags: ["t"] }, 5000); return [c.get("k", 5000), c.get("k", 14999).status, c.get("k", 15000).status]; })()`,
        expected: [{ status: "HIT", value: "v2" }, "HIT", "STALE"],
      },
      {
        name: "sin revalidate nunca envejece por tiempo",
        call: `(() => { const c = createCache(); c.set("k", 0, undefined, 0); return [c.get("k", 1e12), c.revalidateTag("cualquiera"), c.updateTag("cualquiera")]; })()`,
        expected: [{ status: "HIT", value: 0 }, 0, 0],
      },
      {
        name: "revalidate 0 siempre es STALE y valores falsy se conservan",
        call: `(() => { const c = createCache(); c.set("z", false, { revalidate: 0 }, 100); c.set("n", null, { revalidate: 5 }, 100); return [c.get("z", 100), c.get("n", 101)]; })()`,
        expected: [{ status: "STALE", value: false }, { status: "HIT", value: null }],
      },
      {
        name: "tags copiados: mutar el array externo no afecta",
        call: `(() => { const c = createCache(); const tags = ["a"]; c.set("k", 1, { tags }, 0); tags.push("b"); return [c.revalidateTag("b"), c.revalidateTag("a"), c.get("k", 0).status]; })()`,
        expected: [0, 1, "STALE"],
      },
      {
        name: "muchas entradas con la misma etiqueta",
        call: `(() => { const c = createCache(); for (let i = 0; i < 100; i++) c.set("p" + i, i, { tags: i % 2 ? ["impar"] : ["par"] }, 0); return [c.updateTag("par"), c.revalidateTag("impar"), c.get("p2", 0).status, c.get("p3", 0).status]; })()`,
        expected: [50, 50, "MISS", "STALE"],
      },
    ],
  },
];

export default exercises;
