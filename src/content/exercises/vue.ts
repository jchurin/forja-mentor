import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  // ── 1) Composable de paginación ──
  {
    id: "vue-composable-paginacion",
    skillId: "vue",
    kind: "function",
    language: "javascript",
    title: "Un composable de paginación",
    difficulty: 1,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "En Vue, un composable como `usePaginacion` encapsula estado y operaciones reutilizables. Aquí no hay refs: modela su lógica con una función que guarda el estado en un cierre (closure). Implementa `usePaginacion(total, porPagina, paginaInicial = 1)` que devuelva un objeto con:",
      },
      {
        type: "list",
        items: [
          "`estado()` → `{ pagina, totalPaginas, desde, hasta }`. `totalPaginas` es `Math.ceil(total / porPagina)` pero **nunca menor que 1**. `desde` es el índice (base 0) del primer elemento de la página y `hasta` el índice siguiente al último (exclusivo), sin pasar de `total`.",
          "`siguiente()` y `anterior()`: avanzan o retroceden una página sin salirse de los límites.",
          "`irA(n)`: va a la página `n` truncada a entero (`Math.trunc`) y ajustada a `[1, totalPaginas]`.",
          "`cambiarTotal(nuevoTotal)`: actualiza el total y reajusta la página actual si quedó fuera de rango (como haría un `watch` sobre el total).",
          "Todos los métodos devuelven `estado()` tras aplicar el cambio. La página inicial también se ajusta.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const p = usePaginacion(45, 10)
p.siguiente()
p.siguiente()   // → { pagina: 3, totalPaginas: 5, desde: 20, hasta: 30 }
p.irA(99)       // → { pagina: 5, totalPaginas: 5, desde: 40, hasta: 45 }`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Escribe una función interna `ajustar(n)` que limite cualquier página al rango válido y úsala en todos los métodos.",
      },
    ],
    hints: ["Con `total = 0`, hay 1 página y tanto `desde` como `hasta` valen 0."],
    starterCode: `function usePaginacion(total, porPagina, paginaInicial = 1) {
  let pagina = paginaInicial;

  function estado() {
    return { pagina, totalPaginas: Math.ceil(total / porPagina), desde: 0, hasta: 0 };
  }

  return {
    estado,
    siguiente() { pagina++; return estado(); },
    anterior() { pagina--; return estado(); },
    irA(n) { pagina = n; return estado(); },
    cambiarTotal(n) { total = n; return estado(); },
  };
}
`,
    solution: `function usePaginacion(total, porPagina, paginaInicial = 1) {
  const totalPaginas = () => Math.max(1, Math.ceil(total / porPagina));
  const ajustar = (n) => Math.min(Math.max(1, Math.trunc(n)), totalPaginas());
  let pagina = ajustar(paginaInicial);

  function estado() {
    const desde = Math.min((pagina - 1) * porPagina, total);
    const hasta = Math.min(desde + porPagina, total);
    return { pagina, totalPaginas: totalPaginas(), desde, hasta };
  }

  return {
    estado,
    siguiente() { pagina = ajustar(pagina + 1); return estado(); },
    anterior() { pagina = ajustar(pagina - 1); return estado(); },
    irA(n) { pagina = ajustar(n); return estado(); },
    cambiarTotal(n) { total = Math.max(0, n); pagina = ajustar(pagina); return estado(); },
  };
}
`,
    tests: [
      { name: "avanza dos páginas", call: `(() => { const p = usePaginacion(45, 10); p.siguiente(); return p.siguiente(); })()`, expected: { pagina: 3, totalPaginas: 5, desde: 20, hasta: 30 } },
      { name: "irA fuera de rango", call: `usePaginacion(45, 10).irA(99)`, expected: { pagina: 5, totalPaginas: 5, desde: 40, hasta: 45 } },
    ],
    hiddenTests: [
      { name: "anterior en la primera", call: `usePaginacion(45, 10).anterior()`, expected: { pagina: 1, totalPaginas: 5, desde: 0, hasta: 10 } },
      { name: "total cero", call: `usePaginacion(0, 10).siguiente()`, expected: { pagina: 1, totalPaginas: 1, desde: 0, hasta: 0 } },
      { name: "cambiarTotal reajusta", call: `(() => { const p = usePaginacion(100, 10, 9); return p.cambiarTotal(25); })()`, expected: { pagina: 3, totalPaginas: 3, desde: 20, hasta: 25 } },
      { name: "irA decimal y negativo", call: `(() => { const p = usePaginacion(50, 10); return [p.irA(2.9).pagina, p.irA(-4).pagina]; })()`, expected: [2, 1] },
      { name: "página inicial inválida", call: `usePaginacion(30, 10, 7).estado()`, expected: { pagina: 3, totalPaginas: 3, desde: 20, hasta: 30 } },
    ],
  },

  // ── 2) Resolver props ──
  {
    id: "vue-resolver-props",
    skillId: "vue",
    kind: "function",
    language: "javascript",
    title: "Normalizar props como lo hace Vue",
    difficulty: 2,
    minutes: 22,
    prompt: [
      {
        type: "p",
        text: "Cuando un componente recibe atributos, Vue los separa en **props** declaradas y **attrs** (fallthrough), convierte kebab-case a camelCase, aplica valores por defecto, hace *boolean casting* y avisa si falta una prop requerida o el tipo no coincide. Implementa `resolverProps(definiciones, atributos)` que devuelva `{ props, attrs, avisos }`.",
      },
      {
        type: "list",
        items: [
          "`definiciones`: objeto `{ nombreCamel: { type, required?, default? } }`, con `type` como cadena: `\"String\"`, `\"Number\"`, `\"Boolean\"`, `\"Array\"` u `\"Object\"`.",
          "Las claves de `atributos` pueden venir en kebab-case (`max-items`) o camelCase; normalízalas a camelCase para buscar la definición.",
          "Los atributos sin definición van a `attrs` **con su clave original**.",
          "Boolean casting: si `type` es `\"Boolean\"` y el valor es `\"\"` o igual al nombre en kebab-case, vale `true`. Si está ausente y no tiene default, vale `false`.",
          "Ausente con `default`: si el default es una función y el tipo es `Array` u `Object`, usa el resultado de llamarla; si no, el valor tal cual.",
          "Ausente, requerida y sin default: aviso `Falta la prop requerida \"x\"`. No incluyas la clave en `props`.",
          "Presente con tipo incorrecto: aviso `Prop \"x\": se esperaba Number` (con el tipo esperado), pero conserva el valor.",
          "Los avisos siguen el orden de las definiciones.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `resolverProps(
  { maxItems: { type: "Number", default: 10 }, cerrable: { type: "Boolean" } },
  { "max-items": 5, cerrable: "", class: "card" }
)
// → { props: { maxItems: 5, cerrable: true }, attrs: { class: "card" }, avisos: [] }`,
      },
      {
        type: "callout",
        tone: "info",
        text: "En Vue real, los defaults de arrays y objetos deben ser funciones para que cada instancia tenga su propia copia y no compartan el mismo objeto mutable.",
      },
    ],
    hints: [
      "Para kebab → camel: `s.replace(/-(\\w)/g, (_, c) => c.toUpperCase())`; para camel → kebab: `s.replace(/\\B([A-Z])/g, '-$1').toLowerCase()`.",
      "Un objeto plano cumple `v !== null && typeof v === 'object' && !Array.isArray(v)`.",
    ],
    starterCode: `function resolverProps(definiciones, atributos) {
  const props = {};
  const attrs = {};
  const avisos = [];
  for (const [k, v] of Object.entries(atributos)) {
    if (k in definiciones) props[k] = v;
    else attrs[k] = v;
  }
  return { props, attrs, avisos };
}
`,
    solution: `function resolverProps(definiciones, atributos) {
  const camel = (s) => s.replace(/-(\\w)/g, (_, c) => c.toUpperCase());
  const kebab = (s) => s.replace(/\\B([A-Z])/g, "-$1").toLowerCase();
  const cumple = {
    String: (v) => typeof v === "string",
    Number: (v) => typeof v === "number" && !Number.isNaN(v),
    Boolean: (v) => typeof v === "boolean",
    Array: (v) => Array.isArray(v),
    Object: (v) => v !== null && typeof v === "object" && !Array.isArray(v),
  };

  const recibidos = {};
  const attrs = {};
  for (const [clave, valor] of Object.entries(atributos)) {
    const c = camel(clave);
    if (Object.prototype.hasOwnProperty.call(definiciones, c)) recibidos[c] = valor;
    else attrs[clave] = valor;
  }

  const props = {};
  const avisos = [];
  for (const [nombre, def] of Object.entries(definiciones)) {
    const presente = Object.prototype.hasOwnProperty.call(recibidos, nombre);
    let valor = recibidos[nombre];
    if (def.type === "Boolean" && presente && (valor === "" || valor === kebab(nombre))) valor = true;
    if (!presente) {
      if ("default" in def) {
        const d = def.default;
        valor = typeof d === "function" && (def.type === "Array" || def.type === "Object") ? d() : d;
      } else if (def.type === "Boolean") {
        valor = false;
      } else {
        if (def.required) avisos.push('Falta la prop requerida "' + nombre + '"');
        continue;
      }
      props[nombre] = valor;
      continue;
    }
    if (cumple[def.type] && !cumple[def.type](valor)) avisos.push('Prop "' + nombre + '": se esperaba ' + def.type);
    props[nombre] = valor;
  }
  return { props, attrs, avisos };
}
`,
    tests: [
      {
        name: "kebab, boolean y fallthrough",
        call: `resolverProps({ maxItems: { type: "Number", default: 10 }, cerrable: { type: "Boolean" } }, { "max-items": 5, cerrable: "", class: "card" })`,
        expected: { props: { maxItems: 5, cerrable: true }, attrs: { class: "card" }, avisos: [] },
      },
      {
        name: "defaults y requerida",
        call: `resolverProps({ titulo: { type: "String", required: true }, tamano: { type: "Number", default: 3 } }, {})`,
        expected: { props: { tamano: 3 }, attrs: {}, avisos: ['Falta la prop requerida "titulo"'] },
      },
    ],
    hiddenTests: [
      {
        name: "boolean ausente es false y nombre kebab es true",
        call: `resolverProps({ soloLectura: { type: "Boolean" }, oculto: { type: "Boolean" } }, { "solo-lectura": "solo-lectura" })`,
        expected: { props: { soloLectura: true, oculto: false }, attrs: {}, avisos: [] },
      },
      {
        name: "default factory nuevo por llamada",
        call: `(() => { const defs = { items: { type: "Array", default: () => [] } }; const a = resolverProps(defs, {}).props.items; const b = resolverProps(defs, {}).props.items; a.push(1); return [a, b, a === b]; })()`,
        expected: [[1], [], false],
      },
      {
        name: "tipo incorrecto conserva valor",
        call: `resolverProps({ edad: { type: "Number" }, opciones: { type: "Object" } }, { edad: "30", opciones: [1] })`,
        expected: { props: { edad: "30", opciones: [1] }, attrs: {}, avisos: ['Prop "edad": se esperaba Number', 'Prop "opciones": se esperaba Object'] },
      },
      {
        name: "camelCase directo y attrs con clave original",
        call: `resolverProps({ userId: { type: "Number" } }, { userId: 7, "data-test": "x", onClick: "fn" })`,
        expected: { props: { userId: 7 }, attrs: { "data-test": "x", onClick: "fn" }, avisos: [] },
      },
      {
        name: "boolean con valor explícito false",
        call: `resolverProps({ activo: { type: "Boolean", default: true } }, { activo: false })`,
        expected: { props: { activo: false }, attrs: {}, avisos: [] },
      },
    ],
  },

  // ── 3) Matching de rutas ──
  {
    id: "vue-matching-de-rutas",
    skillId: "vue",
    kind: "function",
    language: "javascript",
    title: "Matching y ranking de rutas al estilo Vue Router",
    difficulty: 2,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Vue Router no elige la primera ruta declarada, sino la **más específica**. Implementa `resolverRuta(rutas, url)` que reciba `[{ name, path }]` y una URL y devuelva `{ name, params }` de la mejor coincidencia, o `null`.",
      },
      {
        type: "list",
        items: [
          "Ignora la query (`?…`) y el hash (`#…`) de la URL. Divide por `/` y descarta segmentos vacíos (así `/a/` equivale a `/a` y `/` no tiene segmentos).",
          "Segmento estático: coincide sin distinguir mayúsculas y minúsculas.",
          "Segmento `:param`: coincide con exactamente un segmento; su valor se decodifica con `decodeURIComponent`.",
          "Segmento `:nombre(.*)*` (solo al final): **catch-all**, coincide con cero o más segmentos y su valor es un **array** de segmentos decodificados.",
          "Ranking: cada segmento de la ruta puntúa estático = 3, parámetro = 2, catch-all = 1. Compara las puntuaciones segmento a segmento; la primera diferencia decide. Si una lista es prefijo de la otra, gana la más larga. Si empatan, gana la declarada antes.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const rutas = [
  { name: "producto", path: "/productos/:id" },
  { name: "nuevo", path: "/productos/nuevo" },
  { name: "404", path: "/:pathMatch(.*)*" },
]
resolverRuta(rutas, "/productos/nuevo")   // → { name: "nuevo", params: {} }
resolverRuta(rutas, "/productos/7?ref=x") // → { name: "producto", params: { id: "7" } }
resolverRuta(rutas, "/a/b")               // → { name: "404", params: { pathMatch: ["a", "b"] } }`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Separa el problema en dos funciones: una que intenta casar una ruta y devuelve sus params (o `null`), y otra que compara puntuaciones entre los candidatos.",
      },
    ],
    hints: [
      "Detecta el catch-all con una regex como `/^:(\\w+)\\(\\.\\*\\)\\*$/`.",
      "Recorre las rutas en orden y reemplaza el mejor candidato solo si el nuevo es estrictamente mejor: así los empates favorecen a la primera.",
    ],
    starterCode: `function resolverRuta(rutas, url) {
  for (const r of rutas) {
    if (r.path === url) return { name: r.name, params: {} };
  }
  return null;
}
`,
    solution: `function resolverRuta(rutas, url) {
  const limpio = url.split("#")[0].split("?")[0];
  const segmentos = limpio.split("/").filter(Boolean);
  const CATCH_ALL = /^:(\\w+)\\(\\.\\*\\)\\*$/;

  function casar(path) {
    const partes = path.split("/").filter(Boolean);
    const params = {};
    const puntos = [];
    for (let i = 0; i < partes.length; i++) {
      const p = partes[i];
      const ca = p.match(CATCH_ALL);
      if (ca) {
        if (i !== partes.length - 1) return null;
        params[ca[1]] = segmentos.slice(i).map(decodeURIComponent);
        puntos.push(1);
        return { params, puntos };
      }
      const s = segmentos[i];
      if (s === undefined) return null;
      if (p.startsWith(":")) {
        params[p.slice(1)] = decodeURIComponent(s);
        puntos.push(2);
      } else if (p.toLowerCase() === s.toLowerCase()) {
        puntos.push(3);
      } else {
        return null;
      }
    }
    return partes.length === segmentos.length ? { params, puntos } : null;
  }

  function mejor(a, b) {
    const n = Math.min(a.length, b.length);
    for (let i = 0; i < n; i++) if (a[i] !== b[i]) return a[i] > b[i];
    return a.length > b.length;
  }

  let elegido = null;
  for (const r of rutas) {
    const m = casar(r.path);
    if (m && (!elegido || mejor(m.puntos, elegido.puntos))) elegido = { name: r.name, params: m.params, puntos: m.puntos };
  }
  return elegido ? { name: elegido.name, params: elegido.params } : null;
}
`,
    tests: [
      {
        name: "estático gana a dinámico",
        call: `resolverRuta([{ name: "producto", path: "/productos/:id" }, { name: "nuevo", path: "/productos/nuevo" }, { name: "404", path: "/:pathMatch(.*)*" }], "/productos/nuevo")`,
        expected: { name: "nuevo", params: {} },
      },
      {
        name: "parámetro y query",
        call: `resolverRuta([{ name: "producto", path: "/productos/:id" }, { name: "nuevo", path: "/productos/nuevo" }, { name: "404", path: "/:pathMatch(.*)*" }], "/productos/7?ref=x")`,
        expected: { name: "producto", params: { id: "7" } },
      },
      {
        name: "catch-all",
        call: `resolverRuta([{ name: "producto", path: "/productos/:id" }, { name: "404", path: "/:pathMatch(.*)*" }], "/a/b")`,
        expected: { name: "404", params: { pathMatch: ["a", "b"] } },
      },
    ],
    hiddenTests: [
      { name: "sin coincidencia", call: `resolverRuta([{ name: "inicio", path: "/" }, { name: "u", path: "/usuarios/:id" }], "/usuarios")`, expected: null },
      { name: "raíz y barra final", call: `[resolverRuta([{ name: "inicio", path: "/" }], "/"), resolverRuta([{ name: "a", path: "/acerca" }], "/Acerca/#equipo")]`, expected: [{ name: "inicio", params: {} }, { name: "a", params: {} }] },
      { name: "decodifica unicode", call: `resolverRuta([{ name: "tag", path: "/tags/:tag" }], "/tags/caf%C3%A9%20con%20leche")`, expected: { name: "tag", params: { tag: "café con leche" } } },
      {
        name: "ranking por segmentos",
        call: `resolverRuta([{ name: "dos", path: "/:a/:b" }, { name: "docs", path: "/docs/:pathMatch(.*)*" }, { name: "mixta", path: "/:a/editar" }], "/docs/editar")`,
        expected: { name: "docs", params: { pathMatch: ["editar"] } },
      },
      {
        name: "empate gana la primera y catch-all vacío",
        call: `[resolverRuta([{ name: "x", path: "/:a" }, { name: "y", path: "/:b" }], "/hola"), resolverRuta([{ name: "docs", path: "/docs/:rest(.*)*" }], "/docs")]`,
        expected: [{ name: "x", params: { a: "hola" } }, { name: "docs", params: { rest: [] } }],
      },
    ],
  },

  // ── 4) Store estilo Pinia ──
  {
    id: "vue-store-estilo-pinia",
    skillId: "vue",
    kind: "function",
    language: "javascript",
    title: "Un defineStore estilo Pinia",
    difficulty: 2,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Implementa una versión mínima de `defineStore(id, { state, getters, actions })` de Pinia (option store), sin reactividad real. Debe devolver una función `useStore()`.",
      },
      {
        type: "list",
        items: [
          "`useStore()` devuelve **siempre la misma instancia** para el mismo `id` (singleton), creada en la primera llamada.",
          "Cada propiedad del estado se lee y escribe directamente en el store: `store.contador`, `store.contador = 3`.",
          "Cada getter es una propiedad calculada en cada lectura: recibe el estado como argumento y `this` es el store (puede usar otros getters).",
          "Cada acción es un método con `this` ligado al store, incluso si se desestructura: `const { agregar } = store`.",
          "`store.$state` devuelve el objeto de estado actual.",
          "`store.$patch(objeto)` fusiona en profundidad los objetos planos (los arrays se reemplazan). `store.$patch(fn)` llama a `fn(estado)`.",
          "`store.$reset()` restablece el estado llamando de nuevo a `state()`.",
          "`store.$id` es el id.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const useCarrito = defineStore("carrito", {
  state: () => ({ items: [], cupon: null }),
  getters: {
    unidades: (s) => s.items.length,
    resumen() { return this.unidades + " artículos" },
  },
  actions: { agregar(x) { this.items.push(x) } },
})
const c = useCarrito()
c.agregar("teclado")
c.resumen          // → "1 artículos"
useCarrito() === c // → true`,
      },
      {
        type: "callout",
        tone: "info",
        text: "`state` es una función por la misma razón que en Vue: cada instancia (y cada petición en SSR) necesita su propio objeto de estado.",
      },
    ],
    hints: [
      "Guarda las instancias en un `Map` por `id` fuera de `defineStore`.",
      "Usa `Object.defineProperty` con `get`/`set` para exponer el estado y los getters sobre el store.",
    ],
    starterCode: `function defineStore(id, { state, getters = {}, actions = {} }) {
  return function useStore() {
    const store = { ...state(), $id: id };
    for (const [k, fn] of Object.entries(actions)) store[k] = fn;
    return store;
  };
}
`,
    solution: `const __stores = new Map();

function defineStore(id, { state, getters = {}, actions = {} }) {
  function fusionar(destino, origen) {
    for (const [k, v] of Object.entries(origen)) {
      const actual = destino[k];
      const esPlano = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
      if (esPlano(v) && esPlano(actual)) fusionar(actual, v);
      else destino[k] = v;
    }
  }

  function crear() {
    let estado = state();
    const store = { $id: id };
    const definirEstado = () => {
      for (const k of Object.keys(estado)) {
        if (Object.prototype.hasOwnProperty.call(store, k)) continue;
        Object.defineProperty(store, k, {
          get: () => estado[k],
          set: (v) => { estado[k] = v; },
          enumerable: true,
          configurable: true,
        });
      }
    };
    definirEstado();
    Object.defineProperty(store, "$state", { get: () => estado });
    for (const [k, fn] of Object.entries(getters)) {
      Object.defineProperty(store, k, { get: () => fn.call(store, estado), enumerable: true });
    }
    for (const [k, fn] of Object.entries(actions)) {
      store[k] = (...args) => fn.apply(store, args);
    }
    store.$patch = (cambio) => {
      if (typeof cambio === "function") cambio(estado);
      else fusionar(estado, cambio);
      definirEstado();
    };
    store.$reset = () => {
      estado = state();
      definirEstado();
    };
    return store;
  }

  return function useStore() {
    if (!__stores.has(id)) __stores.set(id, crear());
    return __stores.get(id);
  };
}
`,
    tests: [
      {
        name: "acciones, getters y singleton",
        call: `(() => { const useCarrito = defineStore("carrito", { state: () => ({ items: [], cupon: null }), getters: { unidades: (s) => s.items.length, resumen() { return this.unidades + " artículos"; } }, actions: { agregar(x) { this.items.push(x); } } }); const c = useCarrito(); c.agregar("teclado"); return [c.resumen, useCarrito() === c]; })()`,
        expected: ["1 artículos", true],
      },
      {
        name: "escritura directa",
        call: `(() => { const useC = defineStore("contador", { state: () => ({ n: 0 }), getters: { doble: (s) => s.n * 2 } }); const s = useC(); s.n = 4; return [s.n, s.doble, s.$state]; })()`,
        expected: [4, 8, { n: 4 }],
      },
    ],
    hiddenTests: [
      {
        name: "acción desestructurada conserva this",
        call: `(() => { const use = defineStore("d1", { state: () => ({ n: 1 }), actions: { inc(k = 1) { this.n += k; return this.n; } } }); const { inc } = use(); inc(); return inc(5); })()`,
        expected: 7,
      },
      {
        name: "$patch profundo y arrays reemplazados",
        call: `(() => { const use = defineStore("d2", { state: () => ({ user: { nombre: "Ana", prefs: { tema: "claro", idioma: "es" } }, tags: [1, 2] }) }); const s = use(); s.$patch({ user: { prefs: { tema: "oscuro" } }, tags: [9] }); return s.$state; })()`,
        expected: { user: { nombre: "Ana", prefs: { tema: "oscuro", idioma: "es" } }, tags: [9] },
      },
      {
        name: "$patch con función y $reset",
        call: `(() => { const use = defineStore("d3", { state: () => ({ items: [] }), getters: { total: (s) => s.items.length } }); const s = use(); s.$patch((st) => { st.items.push("a", "b"); }); const antes = s.total; s.$reset(); return [antes, s.total, s.items, s.$id]; })()`,
        expected: [2, 0, [], "d3"],
      },
      {
        name: "stores distintos por id",
        call: `(() => { const a = defineStore("a1", { state: () => ({ v: 1 }) }); const b = defineStore("b1", { state: () => ({ v: 1 }) }); a().v = 10; return [a().v, b().v, a() === b()]; })()`,
        expected: [10, 1, false],
      },
      {
        name: "getter que usa otro getter tras cambios",
        call: `(() => { const use = defineStore("d4", { state: () => ({ precio: 10, cantidad: 2 }), getters: { subtotal: (s) => s.precio * s.cantidad, conIva() { return Math.round(this.subtotal * 1.21 * 100) / 100; } } }); const s = use(); s.cantidad = 3; return s.conIva; })()`,
        expected: 36.3,
      },
    ],
  },

  // ── 5) Mini sistema de reactividad ──
  {
    id: "vue-mini-reactividad",
    skillId: "vue",
    kind: "function",
    language: "javascript",
    title: "Un mini sistema de reactividad: reactive, effect y computed",
    difficulty: 3,
    minutes: 40,
    prompt: [
      {
        type: "p",
        text: "Implementa el corazón de la reactividad de Vue con Proxies: `reactive(obj)`, `effect(fn)` y `computed(getter)`.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "`reactive(obj)` devuelve un Proxy. Leer una propiedad dentro de un efecto la registra como dependencia (**track**); escribirla con un valor distinto (`Object.is`) vuelve a ejecutar los efectos suscritos (**trigger**).",
          "`reactive` del mismo objeto devuelve **el mismo Proxy**, y los objetos anidados se vuelven reactivos al leerlos.",
          "En arrays, `push` debe disparar los efectos que leen `length`.",
          "`effect(fn)` ejecuta `fn` inmediatamente y cada vez que cambie alguna dependencia. Antes de cada ejecución **limpia** sus dependencias anteriores (para ramas condicionales).",
          "Un efecto que escribe una propiedad que él mismo lee no debe dispararse a sí mismo (sin bucles infinitos).",
          "`computed(getter)` devuelve un objeto con `.value`: **perezoso** y **cacheado**. Se marca como sucio cuando cambian sus dependencias, y los efectos que leen `.value` se vuelven a ejecutar.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const estado = reactive({ n: 1 })
const vistos = []
effect(() => vistos.push(estado.n))
estado.n = 2
estado.n = 2   // sin cambio: no se ejecuta
estado.n = 3
vistos         // → [1, 2, 3]`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Estructura clásica: `WeakMap<objeto, Map<clave, Set<efecto>>>`. Cada efecto guarda también la lista de `Set` en los que está, para poder borrarse de ellos antes de volver a ejecutarse. Para `computed`, usa un efecto con un `scheduler` que marque `sucio = true` y dispare a sus propios suscriptores.",
      },
    ],
    hints: [
      "Usa una pila de efectos activos para soportar efectos que se ejecutan dentro de otros (por ejemplo, un computed leído dentro de un effect).",
      "Al disparar, copia el `Set` antes de iterarlo: los efectos se borran y vuelven a añadirse mientras se ejecutan.",
      "En la trampa `set` de un array, compara `length` antes y después de `Reflect.set`.",
    ],
    starterCode: `function reactive(obj) {
  return obj;
}

function effect(fn) {
  fn();
}

function computed(getter) {
  return {
    get value() {
      return getter();
    },
  };
}
`,
    solution: `const __mapaDeps = new WeakMap();
const __proxies = new WeakMap();
const __pila = [];

function __activo() {
  return __pila[__pila.length - 1];
}

function track(obj, clave) {
  const efecto = __activo();
  if (!efecto) return;
  let mapa = __mapaDeps.get(obj);
  if (!mapa) __mapaDeps.set(obj, (mapa = new Map()));
  let set = mapa.get(clave);
  if (!set) mapa.set(clave, (set = new Set()));
  if (!set.has(efecto)) {
    set.add(efecto);
    efecto.deps.push(set);
  }
}

function triggerSet(set) {
  if (!set) return;
  for (const efecto of [...set]) {
    if (__pila.includes(efecto)) continue; // evita que un efecto se dispare a sí mismo
    if (efecto.scheduler) efecto.scheduler();
    else efecto();
  }
}

function trigger(obj, clave) {
  triggerSet(__mapaDeps.get(obj)?.get(clave));
}

function reactive(obj) {
  if (__proxies.has(obj)) return __proxies.get(obj);
  const proxy = new Proxy(obj, {
    get(target, clave, receptor) {
      track(target, clave);
      const v = Reflect.get(target, clave, receptor);
      return v !== null && typeof v === "object" ? reactive(v) : v;
    },
    set(target, clave, valor, receptor) {
      const tenia = Object.prototype.hasOwnProperty.call(target, clave);
      const anterior = target[clave];
      const largoAntes = Array.isArray(target) ? target.length : undefined;
      const ok = Reflect.set(target, clave, valor, receptor);
      if (!tenia || !Object.is(anterior, valor)) trigger(target, clave);
      if (Array.isArray(target) && clave !== "length" && target.length !== largoAntes) trigger(target, "length");
      return ok;
    },
    deleteProperty(target, clave) {
      const tenia = Object.prototype.hasOwnProperty.call(target, clave);
      const ok = Reflect.deleteProperty(target, clave);
      if (tenia) trigger(target, clave);
      return ok;
    },
  });
  __proxies.set(obj, proxy);
  return proxy;
}

function effect(fn, opciones = {}) {
  const runner = () => {
    for (const set of runner.deps) set.delete(runner);
    runner.deps.length = 0;
    __pila.push(runner);
    try {
      return fn();
    } finally {
      __pila.pop();
    }
  };
  runner.deps = [];
  runner.scheduler = opciones.scheduler;
  if (!opciones.lazy) runner();
  return runner;
}

function computed(getter) {
  let valor;
  let sucio = true;
  const suscriptores = new Set();
  const runner = effect(getter, {
    lazy: true,
    scheduler: () => {
      if (!sucio) {
        sucio = true;
        triggerSet(suscriptores);
      }
    },
  });
  return {
    get value() {
      if (sucio) {
        valor = runner();
        sucio = false;
      }
      const efecto = __activo();
      if (efecto && !suscriptores.has(efecto)) {
        suscriptores.add(efecto);
        efecto.deps.push(suscriptores);
      }
      return valor;
    },
  };
}
`,
    tests: [
      {
        name: "effect se vuelve a ejecutar",
        call: `(() => { const estado = reactive({ n: 1 }); const vistos = []; effect(() => vistos.push(estado.n)); estado.n = 2; estado.n = 2; estado.n = 3; return vistos; })()`,
        expected: [1, 2, 3],
      },
      {
        name: "computed perezoso y cacheado",
        call: `(() => { let n = 0; const s = reactive({ a: 1 }); const c = computed(() => { n++; return s.a * 2; }); const antes = n; const v1 = c.value; c.value; s.a = 5; const v2 = c.value; c.value; return [antes, v1, v2, n]; })()`,
        expected: [0, 2, 10, 2],
      },
    ],
    hiddenTests: [
      {
        name: "limpia dependencias condicionales",
        call: `(() => { const s = reactive({ ok: true, a: "x", b: "y" }); const log = []; effect(() => log.push(s.ok ? s.a : s.b)); s.ok = false; s.a = "x2"; s.b = "y2"; return log; })()`,
        expected: ["x", "y", "y2"],
      },
      {
        name: "anidados y mismo proxy",
        call: `(() => { const raw = { user: { nombre: "Ana" } }; const s = reactive(raw); const log = []; effect(() => log.push(s.user.nombre)); s.user.nombre = "Bea"; return [log, reactive(raw) === s, s.user === s.user]; })()`,
        expected: [["Ana", "Bea"], true, true],
      },
      {
        name: "push dispara length",
        call: `(() => { const s = reactive({ items: [1] }); const log = []; effect(() => log.push(s.items.length)); s.items.push(2); s.items.push(3); return log; })()`,
        expected: [1, 2, 3],
      },
      {
        name: "effect que lee un computed",
        call: `(() => { const s = reactive({ precio: 10, cantidad: 1 }); const total = computed(() => s.precio * s.cantidad); const log = []; effect(() => log.push(total.value)); s.cantidad = 3; s.precio = 2; return log; })()`,
        expected: [10, 30, 6],
      },
      {
        name: "sin auto-disparo infinito",
        call: `(() => { const s = reactive({ n: 0 }); let ejecuciones = 0; effect(() => { ejecuciones++; s.n = s.n + 1; }); s.n = 10; return [s.n, ejecuciones]; })()`,
        expected: [11, 2],
      },
    ],
  },
];

export default exercises;
