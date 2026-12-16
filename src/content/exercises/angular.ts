import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  // ── 1) Pipe de truncado ──
  {
    id: "angular-pipe-truncar",
    skillId: "angular",
    kind: "function",
    language: "typescript",
    title: "Un pipe puro para truncar texto",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "En Angular, un pipe es una clase con un método `transform(value, ...args)`. Implementa `class TruncarPipe` con `transform(valor, limite = 20, sufijo = '…')` que se comporte como un pipe puro usado en plantillas: `{{ titulo | truncar: 10 }}`.",
      },
      { type: "h2", text: "Reglas" },
      {
        type: "list",
        items: [
          "Si `valor` es `null` o `undefined`, devuelve `''` (las plantillas suelen recibir datos aún no cargados).",
          "Cuenta **caracteres reales** (emojis y letras acentuadas cuentan como uno): usa `Array.from`.",
          "Si el texto tiene `limite` caracteres o menos, devuélvelo sin cambios.",
          "Si es más largo, toma los primeros `limite` caracteres, elimina los espacios finales y añade `sufijo`.",
          "Si `limite` es menor o igual que 0, devuelve `''`.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `new TruncarPipe().transform("Hola mundo cruel", 10)   // → "Hola mundo…"
new TruncarPipe().transform("Hola mundo cruel", 5)    // → "Hola…"   (sin el espacio final)
new TruncarPipe().transform("Corto")                  // → "Corto"`,
      },
      {
        type: "callout",
        tone: "info",
        text: "En una app real añadirías `@Pipe({ name: 'truncar' })`. Aquí no hay decoradores: solo la lógica de `transform`, que es lo que debe probarse.",
      },
    ],
    hints: [
      "`Array.from(texto)` separa por puntos de código, así un emoji no se parte por la mitad.",
      "`trimEnd()` elimina espacios al final de una cadena.",
    ],
    starterCode: `class TruncarPipe {
  transform(valor: string | null | undefined, limite = 20, sufijo = "…"): string {
    // tu código aquí
    return valor ?? "";
  }
}
`,
    solution: `class TruncarPipe {
  transform(valor: string | null | undefined, limite = 20, sufijo = "…"): string {
    if (valor == null || limite <= 0) return "";
    const chars = Array.from(valor);
    if (chars.length <= limite) return valor;
    return chars.slice(0, limite).join("").trimEnd() + sufijo;
  }
}
`,
    tests: [
      { name: "trunca a 10", call: `new TruncarPipe().transform("Hola mundo cruel", 10)`, expected: "Hola mundo…" },
      { name: "quita espacio final", call: `new TruncarPipe().transform("Hola mundo cruel", 5)`, expected: "Hola…" },
      { name: "texto corto", call: `new TruncarPipe().transform("Corto")`, expected: "Corto" },
    ],
    hiddenTests: [
      { name: "null", call: `new TruncarPipe().transform(null, 5)`, expected: "" },
      { name: "emojis cuentan como uno", call: `new TruncarPipe().transform("🍕🍔🌮🍣", 2)`, expected: "🍕🍔…" },
      { name: "sufijo propio", call: `new TruncarPipe().transform("Angular es genial", 7, "...")`, expected: "Angular..." },
      { name: "límite exacto", call: `new TruncarPipe().transform("ñandú", 5)`, expected: "ñandú" },
      { name: "límite cero", call: `new TruncarPipe().transform("abc", 0)`, expected: "" },
    ],
  },

  // ── 2) Validadores de formularios ──
  {
    id: "angular-validadores-componibles",
    skillId: "angular",
    kind: "function",
    language: "typescript",
    title: "Validadores de formularios reactivos",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "En los formularios reactivos, un validador es una función `(control) => ValidationErrors | null`. Implementa versiones propias que imiten a `Validators` de Angular. Un `control` es un objeto `{ value }`.",
      },
      {
        type: "list",
        items: [
          "`required(control)`: error `{ required: true }` si el valor es `null`, `undefined`, `''` (o solo espacios) o un array vacío.",
          "`minLength(n)` devuelve un validador: si el valor **no está vacío** y su `length` es menor que `n`, error `{ minlength: { requiredLength: n, actualLength } }`.",
          "`pattern(regex)` devuelve un validador: si el valor no está vacío y no cumple la regex **completa**, error `{ pattern: { requiredPattern: regex.source } }`.",
          "`compose(validadores)` devuelve un validador que ejecuta todos y **combina** sus errores en un solo objeto, o devuelve `null` si no hay ninguno.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `compose([required, minLength(3)])({ value: "ab" })
// → { minlength: { requiredLength: 3, actualLength: 2 } }
compose([required, minLength(3)])({ value: "" })
// → { required: true }   (minLength ignora vacíos)`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para que `pattern` exija coincidencia completa, como hace Angular, construye una nueva regex `^(?:fuente)$` a partir de `regex.source`.",
      },
    ],
    hints: [
      "Escribe una función auxiliar `estaVacio(v)` y reutilízala en los tres validadores.",
      "En `compose`, acumula con `Object.assign(acc, errores)` solo cuando un validador devuelva algo.",
    ],
    starterCode: `type Errores = Record<string, unknown> | null;
type Control = { value: unknown };
type Validador = (c: Control) => Errores;

function required(c: Control): Errores {
  return null;
}

function minLength(n: number): Validador {
  return (c) => null;
}

function pattern(regex: RegExp): Validador {
  return (c) => null;
}

function compose(validadores: Validador[]): Validador {
  return (c) => null;
}
`,
    solution: `type Errores = Record<string, unknown> | null;
type Control = { value: unknown };
type Validador = (c: Control) => Errores;

function estaVacio(v: unknown): boolean {
  if (v === null || v === undefined) return true;
  if (typeof v === "string") return v.trim().length === 0;
  if (Array.isArray(v)) return v.length === 0;
  return false;
}

function required(c: Control): Errores {
  return estaVacio(c.value) ? { required: true } : null;
}

function minLength(n: number): Validador {
  return (c) => {
    if (estaVacio(c.value)) return null;
    const len = (c.value as { length?: number }).length;
    if (typeof len !== "number") return null;
    return len < n ? { minlength: { requiredLength: n, actualLength: len } } : null;
  };
}

function pattern(regex: RegExp): Validador {
  const completa = new RegExp("^(?:" + regex.source + ")$", regex.flags.replace("g", ""));
  return (c) => {
    if (estaVacio(c.value)) return null;
    return completa.test(String(c.value)) ? null : { pattern: { requiredPattern: regex.source } };
  };
}

function compose(validadores: Validador[]): Validador {
  return (c) => {
    let acc: Record<string, unknown> | null = null;
    for (const v of validadores) {
      const e = v(c);
      if (e) acc = Object.assign(acc ?? {}, e);
    }
    return acc;
  };
}
`,
    tests: [
      { name: "minLength falla", call: `compose([required, minLength(3)])({ value: "ab" })`, expected: { minlength: { requiredLength: 3, actualLength: 2 } } },
      { name: "vacío solo required", call: `compose([required, minLength(3)])({ value: "" })`, expected: { required: true } },
      { name: "válido", call: `compose([required, minLength(3)])({ value: "Ana" })`, expected: null },
    ],
    hiddenTests: [
      { name: "solo espacios es vacío", call: `required({ value: "   " })`, expected: { required: true } },
      { name: "array vacío", call: `required({ value: [] })`, expected: { required: true } },
      { name: "cero no es vacío", call: `required({ value: 0 })`, expected: null },
      { name: "pattern completo", call: `[pattern(/[0-9]+/)({ value: "12a" }), pattern(/[0-9]+/)({ value: "123" })]`, expected: [{ pattern: { requiredPattern: "[0-9]+" } }, null] },
      { name: "combina varios errores", call: `compose([minLength(8), pattern(/[a-z]+/)])({ value: "AB1" })`, expected: { minlength: { requiredLength: 8, actualLength: 3 }, pattern: { requiredPattern: "[a-z]+" } } },
    ],
  },

  // ── 3) Guard de ruta ──
  {
    id: "angular-guard-de-autenticacion",
    skillId: "angular",
    kind: "function",
    language: "typescript",
    title: "Lógica de un guard de autenticación y roles",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "Un `CanActivateFn` de Angular devuelve `true` o un `UrlTree` para redirigir. Modela esa lógica como función pura: `evaluarGuard(sesion, url, rolesRequeridos, ahora)`.",
      },
      {
        type: "list",
        items: [
          "`sesion` es `null` o `{ usuario, roles: string[], expiraEn: number }` (milisegundos).",
          "Sin sesión, o si `expiraEn <= ahora`: devuelve `{ redirigir: \"/login\", queryParams: { returnUrl: url } }`.",
          "Si `rolesRequeridos` no está vacío y el usuario no tiene **ninguno** de esos roles: devuelve `{ redirigir: \"/403\", queryParams: {} }`.",
          "En otro caso devuelve `true`.",
          "Nunca uses `returnUrl` hacia `/login` (evita bucles): si `url` empieza por `/login`, usa `\"/\"` como `returnUrl`.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `evaluarGuard(null, "/cuenta", [], 1000)
// → { redirigir: "/login", queryParams: { returnUrl: "/cuenta" } }
evaluarGuard({ usuario: "ana", roles: ["admin"], expiraEn: 5000 }, "/admin", ["admin"], 1000)
// → true`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Recuerda: un guard es UX. El backend debe validar el token y los permisos en cada petición.",
      },
    ],
    hints: ["Comprueba primero la autenticación y después la autorización: el orden importa para el tipo de redirección."],
    starterCode: `type Sesion = { usuario: string; roles: string[]; expiraEn: number } | null;
type Redireccion = { redirigir: string; queryParams: Record<string, string> };

function evaluarGuard(sesion: Sesion, url: string, rolesRequeridos: string[], ahora: number): true | Redireccion {
  return true;
}
`,
    solution: `type Sesion = { usuario: string; roles: string[]; expiraEn: number } | null;
type Redireccion = { redirigir: string; queryParams: Record<string, string> };

function evaluarGuard(sesion: Sesion, url: string, rolesRequeridos: string[], ahora: number): true | Redireccion {
  if (!sesion || sesion.expiraEn <= ahora) {
    const returnUrl = url.startsWith("/login") ? "/" : url;
    return { redirigir: "/login", queryParams: { returnUrl } };
  }
  if (rolesRequeridos.length > 0 && !rolesRequeridos.some((r) => sesion.roles.includes(r))) {
    return { redirigir: "/403", queryParams: {} };
  }
  return true;
}
`,
    tests: [
      { name: "sin sesión", call: `evaluarGuard(null, "/cuenta", [], 1000)`, expected: { redirigir: "/login", queryParams: { returnUrl: "/cuenta" } } },
      { name: "admin entra", call: `evaluarGuard({ usuario: "ana", roles: ["admin"], expiraEn: 5000 }, "/admin", ["admin"], 1000)`, expected: true },
    ],
    hiddenTests: [
      { name: "sesión expirada exacta", call: `evaluarGuard({ usuario: "ana", roles: ["admin"], expiraEn: 1000 }, "/admin", ["admin"], 1000)`, expected: { redirigir: "/login", queryParams: { returnUrl: "/admin" } } },
      { name: "sin rol", call: `evaluarGuard({ usuario: "beto", roles: ["cliente"], expiraEn: 9999 }, "/admin", ["admin", "soporte"], 1)`, expected: { redirigir: "/403", queryParams: {} } },
      { name: "uno de varios roles", call: `evaluarGuard({ usuario: "caro", roles: ["soporte"], expiraEn: 9999 }, "/tickets", ["admin", "soporte"], 1)`, expected: true },
      { name: "sin roles requeridos", call: `evaluarGuard({ usuario: "dani", roles: [], expiraEn: 9999 }, "/perfil", [], 1)`, expected: true },
      { name: "evita bucle de login", call: `evaluarGuard(null, "/login?x=1", [], 1)`, expected: { redirigir: "/login", queryParams: { returnUrl: "/" } } },
    ],
  },

  // ── 4) Cadena de interceptores ──
  {
    id: "angular-cadena-de-interceptores",
    skillId: "angular",
    kind: "function",
    language: "typescript",
    title: "Encadenar interceptores HTTP funcionales",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "`provideHttpClient(withInterceptors([a, b, c]))` compone interceptores `(req, next) => respuesta`. Implementa `encadenar(interceptores, backend)` que devuelva un manejador `(req) => respuesta`. Aquí todo es **síncrono** para simplificar (en Angular serían Observables).",
      },
      {
        type: "list",
        items: [
          "El primer interceptor del arreglo es el más externo: recibe la petición primero y la respuesta al final.",
          "`next(req)` invoca al siguiente interceptor, o al `backend` si no quedan.",
          "Un interceptor puede no llamar a `next` (por ejemplo, una caché) o llamarlo varias veces (reintentos).",
          "Con un arreglo vacío, el manejador es directamente el `backend`.",
        ],
      },
      {
        type: "p",
        text: "Implementa además `authInterceptor(token)` que devuelva un interceptor que, **solo** para URLs que empiezan por `/api`, llame a `next` con una copia de la petición con `headers.Authorization = \"Bearer \" + token`, sin mutar la original.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `const backend = (req) => ({ status: 200, auth: req.headers.Authorization ?? null });
encadenar([authInterceptor("t1")], backend)({ url: "/api/x", headers: {} })
// → { status: 200, auth: "Bearer t1" }`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Las peticiones de Angular son inmutables: `req.clone({ setHeaders })`. Aquí simúlalo con spreads: `{ ...req, headers: { ...req.headers, Authorization } }`.",
      },
    ],
    hints: [
      "Construye la cadena desde el final: `reduceRight` sobre los interceptores empezando con `backend`.",
      "Cada eslabón es `(req) => interceptor(req, siguiente)`.",
    ],
    starterCode: `type Req = { url: string; method?: string; headers: Record<string, string> };
type Handler = (req: Req) => any;
type Interceptor = (req: Req, next: Handler) => any;

function encadenar(interceptores: Interceptor[], backend: Handler): Handler {
  return (req) => backend(req);
}

function authInterceptor(token: string): Interceptor {
  return (req, next) => next(req);
}
`,
    solution: `type Req = { url: string; method?: string; headers: Record<string, string> };
type Handler = (req: Req) => any;
type Interceptor = (req: Req, next: Handler) => any;

function encadenar(interceptores: Interceptor[], backend: Handler): Handler {
  return interceptores.reduceRight<Handler>(
    (siguiente, interceptor) => (req) => interceptor(req, siguiente),
    backend,
  );
}

function authInterceptor(token: string): Interceptor {
  return (req, next) => {
    if (!req.url.startsWith("/api")) return next(req);
    return next({ ...req, headers: { ...req.headers, Authorization: "Bearer " + token } });
  };
}
`,
    tests: [
      {
        name: "añade el token",
        call: `encadenar([authInterceptor("t1")], (req) => ({ status: 200, auth: req.headers.Authorization ?? null }))({ url: "/api/x", headers: {} })`,
        expected: { status: 200, auth: "Bearer t1" },
      },
      {
        name: "orden de ida y vuelta",
        call: `(() => { const log = []; const mk = (n) => (req, next) => { log.push(n + ">"); const r = next(req); log.push("<" + n); return r; }; encadenar([mk("a"), mk("b")], () => { log.push("backend"); return 1; })({ url: "/", headers: {} }); return log; })()`,
        expected: ["a>", "b>", "backend", "<b", "<a"],
      },
    ],
    hiddenTests: [
      {
        name: "no toca URLs externas",
        call: `encadenar([authInterceptor("t1")], (req) => req.headers.Authorization ?? "sin token")({ url: "https://otro.com/api", headers: {} })`,
        expected: "sin token",
      },
      {
        name: "no muta la petición original",
        call: `(() => { const req = { url: "/api/a", headers: { X: "1" } }; encadenar([authInterceptor("z")], (r) => r)(req); return req; })()`,
        expected: { url: "/api/a", headers: { X: "1" } },
      },
      { name: "sin interceptores", call: `encadenar([], (req) => req.url.toUpperCase())({ url: "/ping", headers: {} })`, expected: "/PING" },
      {
        name: "caché corta la cadena",
        call: `(() => { let llamadas = 0; const cache = (req, next) => req.url === "/api/c" ? "cacheado" : next(req); const h = encadenar([cache, authInterceptor("t")], () => { llamadas++; return "red"; }); return [h({ url: "/api/c", headers: {} }), h({ url: "/api/d", headers: {} }), llamadas]; })()`,
        expected: ["cacheado", "red", 1],
      },
      {
        name: "reintento llama dos veces",
        call: `(() => { let n = 0; const retry = (req, next) => { try { return next(req); } catch { return next(req); } }; return encadenar([retry], () => { n++; if (n === 1) throw new Error("x"); return "ok:" + n; })({ url: "/", headers: {} }); })()`,
        expected: "ok:2",
      },
    ],
  },

  // ── 5) Signals con computed ──
  {
    id: "angular-signals-y-computed",
    skillId: "angular",
    kind: "function",
    language: "typescript",
    title: "Implementa signal y computed perezosos y memoizados",
    difficulty: 3,
    minutes: 35,
    prompt: [
      {
        type: "p",
        text: "Implementa una versión mínima de las primitivas reactivas de Angular: `signal(inicial)` y `computed(fn)`. Así entenderás por qué los signals son eficientes.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "`signal(v)` devuelve una función: llamarla lee el valor. Tiene `.set(nuevo)` y `.update(fn)`.",
          "`set` con un valor igual según `Object.is` **no** invalida nada.",
          "`computed(fn)` devuelve una función de solo lectura. Es **perezoso**: no ejecuta `fn` hasta la primera lectura.",
          "Es **memoizado**: si ninguna dependencia cambió desde el último cálculo, devuelve el valor cacheado sin ejecutar `fn`.",
          "Las dependencias son **dinámicas**: solo cuentan los signals/computeds leídos en la última ejecución.",
          "Si un computed intermedio se recalcula pero produce el **mismo** valor (`Object.is`), los computeds que dependen de él no se recalculan.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `const precio = signal(10);
const cantidad = signal(2);
const total = computed(() => precio() * cantidad());
total();          // 20
cantidad.set(3);
total();          // 30`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Un enfoque robusto: cada nodo tiene un número de `version` que sube cuando su valor cambia. Un computed guarda la versión de cada dependencia que leyó; al leerlo, refresca sus dependencias y solo recalcula si alguna versión cambió. Usa una variable global con el consumidor activo para registrar dependencias.",
      },
    ],
    hints: [
      "Mantén `let consumidorActivo = null`. Al leer un nodo, si hay consumidor, registra `consumidor.deps.set(nodo, nodo.version)`.",
      "Antes de comparar versiones, refresca las dependencias que sean computeds (pueden estar desactualizadas).",
      "Al recalcular, vacía `deps` y vuelve a registrarlas para soportar dependencias condicionales.",
    ],
    starterCode: `function signal<T>(inicial: T) {
  let valor = inicial;
  const leer = () => valor;
  (leer as any).set = (v: T) => { valor = v; };
  (leer as any).update = (fn: (v: T) => T) => { valor = fn(valor); };
  return leer as (() => T) & { set(v: T): void; update(fn: (v: T) => T): void };
}

function computed<T>(fn: () => T): () => T {
  // Sin caché ni seguimiento de dependencias: recalcula siempre
  return () => fn();
}
`,
    solution: `type Nodo = {
  version: number;
  deps: Map<Nodo, number>;
  refrescar: () => void;
};

let consumidorActivo: Nodo | null = null;

function registrarLectura(nodo: Nodo) {
  if (consumidorActivo) consumidorActivo.deps.set(nodo, nodo.version);
}

function signal<T>(inicial: T) {
  let valor = inicial;
  const nodo: Nodo = { version: 0, deps: new Map(), refrescar: () => {} };
  const leer = () => {
    registrarLectura(nodo);
    return valor;
  };
  const set = (v: T) => {
    if (Object.is(v, valor)) return;
    valor = v;
    nodo.version++;
  };
  (leer as any).set = set;
  (leer as any).update = (fn: (v: T) => T) => set(fn(valor));
  return leer as (() => T) & { set(v: T): void; update(fn: (v: T) => T): void };
}

function computed<T>(fn: () => T): () => T {
  let valor: T;
  let calculado = false;
  const nodo: Nodo = {
    version: 0,
    deps: new Map(),
    refrescar: () => {
      if (calculado) {
        let sucio = false;
        for (const [dep, vista] of nodo.deps) {
          dep.refrescar();
          if (dep.version !== vista) { sucio = true; break; }
        }
        if (!sucio) return;
      }
      const previo = consumidorActivo;
      nodo.deps = new Map();
      consumidorActivo = nodo;
      let nuevo: T;
      try {
        nuevo = fn();
      } finally {
        consumidorActivo = previo;
      }
      if (!calculado || !Object.is(nuevo, valor)) {
        valor = nuevo;
        nodo.version++;
      }
      calculado = true;
    },
  };
  return () => {
    nodo.refrescar();
    registrarLectura(nodo);
    return valor;
  };
}
`,
    tests: [
      {
        name: "total del carrito",
        call: `(() => { const precio = signal(10); const cantidad = signal(2); const total = computed(() => precio() * cantidad()); const a = total(); cantidad.set(3); return [a, total()]; })()`,
        expected: [20, 30],
      },
      {
        name: "perezoso y memoizado",
        call: `(() => { let n = 0; const a = signal(1); const c = computed(() => { n++; return a() + 1; }); const antes = n; c(); c(); c(); return [antes, n]; })()`,
        expected: [0, 1],
      },
    ],
    hiddenTests: [
      {
        name: "set igual no recalcula",
        call: `(() => { let n = 0; const a = signal(5); const c = computed(() => { n++; return a() * 2; }); c(); a.set(5); c(); a.update((x) => x); c(); return n; })()`,
        expected: 1,
      },
      {
        name: "diamante sin cálculos extra",
        call: `(() => { let n = 0; const a = signal(1); const b = computed(() => a() + 1); const c = computed(() => a() * 10); const d = computed(() => { n++; return b() + c(); }); d(); a.set(2); const v = d(); d(); return [v, n]; })()`,
        expected: [23, 2],
      },
      {
        name: "corta propagación si el intermedio no cambia",
        call: `(() => { let n = 0; const a = signal(1); const impar = computed(() => a() % 2 === 1); const etiqueta = computed(() => { n++; return impar() ? "impar" : "par"; }); etiqueta(); a.set(3); etiqueta(); a.set(5); const v = etiqueta(); return [v, n]; })()`,
        expected: ["impar", 1],
      },
      {
        name: "dependencias dinámicas",
        call: `(() => { let n = 0; const usarA = signal(true); const a = signal("A"); const b = signal("B"); const c = computed(() => { n++; return usarA() ? a() : b(); }); c(); usarA.set(false); const v1 = c(); a.set("A2"); c(); b.set("B2"); const v2 = c(); return [v1, v2, n]; })()`,
        expected: ["B", "B2", 3],
      },
      {
        name: "update con objetos inmutables",
        call: `(() => { const items = signal([1, 2]); const suma = computed(() => items().reduce((s, x) => s + x, 0)); suma(); items.update((xs) => [...xs, 3]); return suma(); })()`,
        expected: 6,
      },
    ],
  },
];

export default exercises;
