import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  // ── 1) StyleSheet.flatten ──
  {
    id: "react-native-aplanar-estilos",
    skillId: "react-native",
    kind: "function",
    language: "javascript",
    title: "Aplanar estilos como StyleSheet.flatten",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "En React Native la prop `style` acepta un objeto, un array de estilos o arrays anidados, y es habitual escribir `[styles.base, activo && styles.activo]`. Implementa `flattenStyle(style)`, que combine todo en un único objeto como hace `StyleSheet.flatten`:",
      },
      {
        type: "list",
        items: [
          "Si `style` es un objeto, devuelve una **copia** con sus propiedades.",
          "Si es un array (con cualquier nivel de anidamiento), combina sus elementos de izquierda a derecha: los posteriores sobrescriben a los anteriores.",
          "Ignora los valores falsos (`null`, `undefined`, `false`, `0`, `\"\"`) que aparezcan como elementos.",
          "Las propiedades cuyo valor sea `undefined` no sobrescriben un valor anterior.",
          "Si no hay nada que combinar, devuelve `{}`. No mutes la entrada.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `flattenStyle([{ padding: 8, color: "black" }, false, [{ color: "white" }, null]])
// → { padding: 8, color: "white" }`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Este orden de prioridad es el que permite crear variantes: el estilo base va primero y las variantes condicionales después.",
      },
    ],
    hints: ["Una función recursiva que recorra el array y vaya copiando propiedades en un objeto acumulador lo resuelve en pocas líneas."],
    starterCode: `function flattenStyle(style) {
  // tu código aquí
  return style;
}
`,
    solution: `function flattenStyle(style) {
  const out = {};
  const visitar = (s) => {
    if (!s) return;
    if (Array.isArray(s)) {
      for (const x of s) visitar(x);
      return;
    }
    for (const [k, v] of Object.entries(s)) {
      if (v !== undefined) out[k] = v;
    }
  };
  visitar(style);
  return out;
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `flattenStyle([{ padding: 8, color: "black" }, false, [{ color: "white" }, null]])`,
        expected: { padding: 8, color: "white" },
      },
      { name: "objeto simple", call: `flattenStyle({ flex: 1 })`, expected: { flex: 1 } },
    ],
    hiddenTests: [
      { name: "vacíos", call: `[flattenStyle(undefined), flattenStyle(null), flattenStyle([]), flattenStyle([false, "", 0])]`, expected: [{}, {}, {}, {}] },
      {
        name: "anidamiento profundo",
        call: `flattenStyle([{ a: 1 }, [[{ b: 2 }, [{ a: 3 }]]], [[[{ c: 4 }]]]])`,
        expected: { a: 3, b: 2, c: 4 },
      },
      {
        name: "undefined no sobrescribe",
        call: `flattenStyle([{ color: "red", margin: 4 }, { color: undefined, margin: 0 }])`,
        expected: { color: "red", margin: 0 },
      },
      {
        name: "devuelve una copia y no muta",
        call: `(() => { const base = { flex: 1 }; const r = flattenStyle(base); r.flex = 2; const arr = [base, { gap: 4 }]; flattenStyle(arr); return [base.flex, r !== base, arr.length]; })()`,
        expected: [1, true, 2],
      },
      {
        name: "valores anidados como transform se conservan",
        call: `flattenStyle([{ transform: [{ scale: 1 }] }, { transform: [{ rotate: "45deg" }] }])`,
        expected: { transform: [{ rotate: "45deg" }] },
      },
    ],
  },

  // ── 2) Reducer de pila de navegación ──
  {
    id: "react-native-reducer-pila-navegacion",
    skillId: "react-native",
    kind: "function",
    language: "javascript",
    title: "Reducer de una pila de navegación",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Los navegadores de tipo stack (React Navigation, Expo Router) guardan las pantallas como una pila y cada acción produce un estado nuevo, igual que un reducer. Implementa `navReducer(estado, accion)` donde `estado = { rutas: [{ name, params }] }`; la última ruta es la visible y la pila **nunca queda vacía**.",
      },
      {
        type: "list",
        items: [
          "`{ type: \"push\", name, params }`: añade la ruta al final. Si no se da `params`, usa `{}`.",
          "`{ type: \"pop\", count }`: quita `count` rutas (por defecto 1), dejando siempre al menos una. Si ya solo hay una, devuelve el mismo estado.",
          "`{ type: \"popToTop\" }`: deja solo la primera ruta (mismo estado si ya hay una).",
          "`{ type: \"replace\", name, params }`: sustituye la ruta visible.",
          "`{ type: \"navigate\", name, params }`: si existe una ruta con ese `name`, vuelve a la **más cercana a la cima** (quita las que tiene encima) y, si se dan `params`, los fusiona con los suyos; si no existe, hace `push`.",
          "Cualquier otra acción devuelve el mismo estado. Nunca mutes el estado recibido.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `let s = { rutas: [{ name: "Inicio", params: {} }] };
s = navReducer(s, { type: "push", name: "Producto", params: { id: "1" } });
s = navReducer(s, { type: "push", name: "Carrito" });
s = navReducer(s, { type: "navigate", name: "Producto", params: { tab: "fotos" } });
// s.rutas → [{ name: "Inicio", params: {} }, { name: "Producto", params: { id: "1", tab: "fotos" } }]`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Esta es la diferencia práctica entre `push` y `navigate`: `push` siempre apila una pantalla nueva; `navigate` reutiliza la existente si ya está en la pila, evitando cadenas infinitas como Producto → Carrito → Producto → Carrito.",
      },
    ],
    hints: [
      "Para `navigate`, busca desde el final con un bucle descendente o `findLastIndex`.",
      "Para `pop`, calcula `Math.max(1, rutas.length - count)` y usa `slice`.",
    ],
    starterCode: `function navReducer(estado, accion) {
  switch (accion.type) {
    case "push":
      // tu código aquí
      return estado;
    default:
      return estado;
  }
}
`,
    solution: `function navReducer(estado, accion) {
  const { rutas } = estado;
  switch (accion.type) {
    case "push":
      return { ...estado, rutas: [...rutas, { name: accion.name, params: accion.params ?? {} }] };
    case "pop": {
      const count = accion.count ?? 1;
      const largo = Math.max(1, rutas.length - count);
      if (largo === rutas.length) return estado;
      return { ...estado, rutas: rutas.slice(0, largo) };
    }
    case "popToTop":
      return rutas.length === 1 ? estado : { ...estado, rutas: rutas.slice(0, 1) };
    case "replace":
      return { ...estado, rutas: [...rutas.slice(0, -1), { name: accion.name, params: accion.params ?? {} }] };
    case "navigate": {
      let i = rutas.length - 1;
      while (i >= 0 && rutas[i].name !== accion.name) i--;
      if (i < 0) return navReducer(estado, { type: "push", name: accion.name, params: accion.params });
      const destino = accion.params ? { ...rutas[i], params: { ...rutas[i].params, ...accion.params } } : rutas[i];
      return { ...estado, rutas: [...rutas.slice(0, i), destino] };
    }
    default:
      return estado;
  }
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `(() => { let s = { rutas: [{ name: "Inicio", params: {} }] }; s = navReducer(s, { type: "push", name: "Producto", params: { id: "1" } }); s = navReducer(s, { type: "push", name: "Carrito" }); s = navReducer(s, { type: "navigate", name: "Producto", params: { tab: "fotos" } }); return s.rutas; })()`,
        expected: [{ name: "Inicio", params: {} }, { name: "Producto", params: { id: "1", tab: "fotos" } }],
      },
      {
        name: "pop nunca vacía la pila",
        call: `navReducer({ rutas: [{ name: "A", params: {} }, { name: "B", params: {} }] }, { type: "pop", count: 5 }).rutas.map(r => r.name)`,
        expected: ["A"],
      },
    ],
    hiddenTests: [
      {
        name: "navigate a ruta inexistente hace push",
        call: `navReducer({ rutas: [{ name: "A", params: {} }] }, { type: "navigate", name: "Perfil", params: { id: 3 } }).rutas`,
        expected: [{ name: "A", params: {} }, { name: "Perfil", params: { id: 3 } }],
      },
      {
        name: "navigate elige la más cercana a la cima y sin params conserva los suyos",
        call: `navReducer({ rutas: [{ name: "P", params: { id: 1 } }, { name: "X", params: {} }, { name: "P", params: { id: 2 } }, { name: "Y", params: {} }] }, { type: "navigate", name: "P" }).rutas`,
        expected: [{ name: "P", params: { id: 1 } }, { name: "X", params: {} }, { name: "P", params: { id: 2 } }],
      },
      {
        name: "mismas referencias cuando no hay cambio",
        call: `(() => { const s = { rutas: [{ name: "A", params: {} }] }; return [navReducer(s, { type: "pop" }) === s, navReducer(s, { type: "popToTop" }) === s, navReducer(s, { type: "goBackTwice" }) === s]; })()`,
        expected: [true, true, true],
      },
      {
        name: "replace y popToTop",
        call: `(() => { let s = { rutas: [{ name: "A", params: {} }, { name: "B", params: {} }, { name: "C", params: {} }] }; s = navReducer(s, { type: "replace", name: "D" }); const tras = s.rutas.map(r => r.name); s = navReducer(s, { type: "popToTop" }); return [tras, s.rutas.map(r => r.name)]; })()`,
        expected: [["A", "B", "D"], ["A"]],
      },
      {
        name: "no muta el estado anterior",
        call: `(() => { const r0 = { name: "A", params: { x: 1 } }; const s0 = { rutas: [r0, { name: "B", params: {} }] }; navReducer(s0, { type: "navigate", name: "A", params: { y: 2 } }); navReducer(s0, { type: "push", name: "C" }); navReducer(s0, { type: "pop" }); return [s0.rutas.length, r0.params]; })()`,
        expected: [2, { x: 1 }],
      },
    ],
  },

  // ── 3) Virtualización: rango visible ──
  {
    id: "react-native-rango-visible-lista",
    skillId: "react-native",
    kind: "function",
    language: "javascript",
    title: "Virtualización: qué filas renderizar",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Una lista virtualizada como `FlatList` solo monta las filas cercanas a la zona visible. Con filas de altura fija, eso se calcula sin medir nada, igual que con `getItemLayout`. Implementa dos funciones:",
      },
      {
        type: "list",
        items: [
          "`itemLayout(index, alto, separador)`: devuelve `{ length: alto, offset, index }`, donde `offset = index * (alto + separador)`.",
          "`visibleRange({ offset, viewport, alto, separador, count, overscan })`: la fila `i` ocupa el intervalo `[i*(alto+separador), i*(alto+separador)+alto)`. Devuelve `{ first, last }` con el índice de la primera fila que se ve al menos parcialmente en `[offset, offset+viewport)` y el de la última, ampliados en `overscan` filas por cada lado y limitados a `[0, count-1]`.",
          "Si `count` es 0 devuelve `null`. Si `offset` es negativo (rebote del scroll en iOS), trátalo como 0. Una fila cuya parte final coincide exactamente con `offset` no es visible.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `visibleRange({ offset: 150, viewport: 300, alto: 50, separador: 0, count: 100, overscan: 2 })
// filas visibles: 3..8  → con overscan: { first: 1, last: 10 }`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Si `offset` cae dentro de un separador, la fila anterior ya no es visible. Los tests ocultos comprueban esos casos borde.",
      },
    ],
    hints: [
      "Con `paso = alto + separador`, la primera fila candidata es `Math.floor(offset / paso)`; si `offset` cae en su separador, pasa a la siguiente.",
      "La última fila visible es la mayor `j` con `j * paso < offset + viewport`, es decir `Math.ceil((offset + viewport) / paso) - 1`.",
    ],
    starterCode: `function itemLayout(index, alto, separador) {
  return { length: alto, offset: 0, index };
}

function visibleRange({ offset, viewport, alto, separador, count, overscan }) {
  // tu código aquí
  return { first: 0, last: count - 1 };
}
`,
    solution: `function itemLayout(index, alto, separador) {
  return { length: alto, offset: index * (alto + separador), index };
}

function visibleRange({ offset, viewport, alto, separador, count, overscan }) {
  if (count === 0) return null;
  const y = Math.max(0, offset);
  const paso = alto + separador;
  let first = Math.floor(y / paso);
  if (y - first * paso >= alto) first += 1;
  let last = Math.ceil((y + viewport) / paso) - 1;
  first = Math.min(count - 1, Math.max(0, first - overscan));
  last = Math.min(count - 1, Math.max(0, last + overscan));
  return { first, last };
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `visibleRange({ offset: 150, viewport: 300, alto: 50, separador: 0, count: 100, overscan: 2 })`,
        expected: { first: 1, last: 10 },
      },
      {
        name: "layout con separador",
        call: `[itemLayout(0, 72, 1), itemLayout(10, 72, 1)]`,
        expected: [{ length: 72, offset: 0, index: 0 }, { length: 72, offset: 730, index: 10 }],
      },
    ],
    hiddenTests: [
      { name: "lista vacía", call: `visibleRange({ offset: 0, viewport: 500, alto: 40, separador: 0, count: 0, overscan: 3 })`, expected: null },
      {
        name: "offset dentro de un separador",
        call: `visibleRange({ offset: 105, viewport: 100, alto: 100, separador: 10, count: 50, overscan: 0 })`,
        expected: { first: 1, last: 1 },
      },
      {
        name: "límite exacto de una fila",
        call: `[visibleRange({ offset: 100, viewport: 100, alto: 50, separador: 0, count: 50, overscan: 0 }), visibleRange({ offset: 99, viewport: 100, alto: 50, separador: 0, count: 50, overscan: 0 })]`,
        expected: [{ first: 2, last: 3 }, { first: 1, last: 3 }],
      },
      {
        name: "rebote negativo y lista corta",
        call: `visibleRange({ offset: -80, viewport: 800, alto: 60, separador: 2, count: 5, overscan: 4 })`,
        expected: { first: 0, last: 4 },
      },
      {
        name: "final de una lista enorme",
        call: `visibleRange({ offset: 99999 * 30, viewport: 600, alto: 30, separador: 0, count: 100000, overscan: 5 })`,
        expected: { first: 99994, last: 99999 },
      },
    ],
  },

  // ── 4) Deep links seguros ──
  {
    id: "react-native-validar-deep-link",
    skillId: "react-native",
    kind: "function",
    language: "javascript",
    title: "Resolver deep links de forma segura",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Los deep links son entrada externa no confiable. Implementa `parseDeepLink(url, config)`, que traduzca un enlace a `{ screen, params }` o devuelva `null` si no es válido. `config` tiene la forma:",
      },
      {
        type: "code",
        lang: "javascript",
        code: `const config = {
  schemes: ["mitienda"],              // esquemas personalizados aceptados
  hosts: ["tienda.ejemplo.com"],      // dominios para enlaces https (Universal/App Links)
  routes: {                           // patrón → pantalla, en orden de prioridad
    "": "Inicio",
    "producto/:id": "Producto",
    "pedido/:pedidoId/seguimiento": "Seguimiento",
  },
};
parseDeepLink("https://tienda.ejemplo.com/producto/42?ref=mail", config)
// → { screen: "Producto", params: { id: "42", ref: "mail" } }
parseDeepLink("mitienda://pedido/abc-123/seguimiento", config)
// → { screen: "Seguimiento", params: { pedidoId: "abc-123" } }`,
      },
      {
        type: "list",
        items: [
          "La URL tiene la forma `esquema://resto`. El esquema se compara sin distinguir mayúsculas. Cualquier otro formato devuelve `null`.",
          "Con `https`, el **host** (lo que va hasta la primera `/`, `?` o `#`) debe estar en `hosts` sin distinguir mayúsculas; si contiene `@` o `:` (credenciales o puerto) devuelve `null`. El resto es la ruta. `http` y otros esquemas no listados devuelven `null`.",
          "Con un esquema de `schemes`, todo lo que sigue a `://` es la ruta (no hay host).",
          "Ignora el fragmento (`#...`). Separa la consulta por la primera `?`; sus pares `clave=valor` se decodifican con `decodeURIComponent` y se añaden a `params` (una clave sin `=` vale `\"\"`).",
          "Compara la ruta por segmentos (ignorando `/` vacías) con cada patrón, en orden: los literales deben coincidir exactamente y `:nombre` captura un segmento. Gana el primer patrón que encaje.",
          "Los parámetros de ruta se decodifican y deben cumplir `^[A-Za-z0-9_-]+$`; si no, devuelve `null`. Tienen prioridad sobre parámetros de consulta con el mismo nombre.",
          "Si alguna decodificación falla (`%` mal formado), devuelve `null`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una comprobación como `url.includes(\"tienda.ejemplo.com\")` es un agujero clásico: `https://tienda.ejemplo.com.atacante.io` la supera. Compara el host completo contra una lista de permitidos.",
      },
    ],
    hints: [
      "Usa una expresión regular como `^([a-z][a-z0-9+.-]*):\\/\\/(.*)$` (con bandera `i`) para separar esquema y resto.",
      "Envuelve las llamadas a `decodeURIComponent` en `try/catch`.",
    ],
    starterCode: `function parseDeepLink(url, config) {
  // tu código aquí
  return null;
}
`,
    solution: `function decodificar(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return null;
  }
}

function parseDeepLink(url, config) {
  const m = /^([a-z][a-z0-9+.-]*):\\/\\/(.*)$/i.exec(String(url));
  if (!m) return null;
  const esquema = m[1].toLowerCase();
  let resto = m[2];
  const hash = resto.indexOf("#");
  if (hash >= 0) resto = resto.slice(0, hash);
  const q = resto.indexOf("?");
  const consulta = q >= 0 ? resto.slice(q + 1) : "";
  let ruta = q >= 0 ? resto.slice(0, q) : resto;

  if (esquema === "https") {
    const barra = ruta.indexOf("/");
    const host = (barra >= 0 ? ruta.slice(0, barra) : ruta).toLowerCase();
    if (host.includes("@") || host.includes(":")) return null;
    if (!config.hosts.map((h) => h.toLowerCase()).includes(host)) return null;
    ruta = barra >= 0 ? ruta.slice(barra + 1) : "";
  } else if (!config.schemes.map((s) => s.toLowerCase()).includes(esquema)) {
    return null;
  }

  const params = {};
  if (consulta) {
    for (const par of consulta.split("&")) {
      if (!par) continue;
      const i = par.indexOf("=");
      const k = decodificar(i >= 0 ? par.slice(0, i) : par);
      const v = decodificar(i >= 0 ? par.slice(i + 1) : "");
      if (k === null || v === null) return null;
      params[k] = v;
    }
  }

  const segmentos = ruta.split("/").filter(Boolean);
  for (const [patron, screen] of Object.entries(config.routes)) {
    const partes = patron.split("/").filter(Boolean);
    if (partes.length !== segmentos.length) continue;
    const capturas = {};
    let ok = true;
    for (let i = 0; i < partes.length; i++) {
      if (partes[i].startsWith(":")) {
        const v = decodificar(segmentos[i]);
        if (v === null || !/^[A-Za-z0-9_-]+$/.test(v)) return null;
        capturas[partes[i].slice(1)] = v;
      } else if (partes[i] !== segmentos[i]) {
        ok = false;
        break;
      }
    }
    if (ok) return { screen, params: { ...params, ...capturas } };
  }
  return null;
}
`,
    tests: [
      {
        name: "Universal Link con consulta",
        call: `parseDeepLink("https://tienda.ejemplo.com/producto/42?ref=mail", { schemes: ["mitienda"], hosts: ["tienda.ejemplo.com"], routes: { "": "Inicio", "producto/:id": "Producto", "pedido/:pedidoId/seguimiento": "Seguimiento" } })`,
        expected: { screen: "Producto", params: { id: "42", ref: "mail" } },
      },
      {
        name: "esquema personalizado",
        call: `parseDeepLink("mitienda://pedido/abc-123/seguimiento", { schemes: ["mitienda"], hosts: ["tienda.ejemplo.com"], routes: { "": "Inicio", "producto/:id": "Producto", "pedido/:pedidoId/seguimiento": "Seguimiento" } })`,
        expected: { screen: "Seguimiento", params: { pedidoId: "abc-123" } },
      },
    ],
    hiddenTests: [
      {
        name: "rechaza http, hosts parecidos, credenciales y esquemas ajenos",
        call: `(() => { const c = { schemes: ["mitienda"], hosts: ["tienda.ejemplo.com"], routes: { "": "Inicio", "producto/:id": "Producto" } }; return ["http://tienda.ejemplo.com/producto/1", "https://tienda.ejemplo.com.atacante.io/producto/1", "https://atacante.io@tienda.ejemplo.com/producto/1", "https://tienda.ejemplo.com:8443/producto/1", "otraapp://producto/1", "javascript:alert(1)", "producto/1"].map(u => parseDeepLink(u, c)); })()`,
        expected: [null, null, null, null, null, null, null],
      },
      {
        name: "mayúsculas en host y esquema, barra final y fragmento",
        call: `(() => { const c = { schemes: ["mitienda"], hosts: ["tienda.ejemplo.com"], routes: { "": "Inicio", "producto/:id": "Producto" } }; return [parseDeepLink("HTTPS://TIENDA.Ejemplo.com/producto/7/#fotos", c), parseDeepLink("MiTienda://producto/8", c)]; })()`,
        expected: [{ screen: "Producto", params: { id: "7" } }, { screen: "Producto", params: { id: "8" } }],
      },
      {
        name: "raíz vacía en ambos tipos",
        call: `(() => { const c = { schemes: ["mitienda"], hosts: ["tienda.ejemplo.com"], routes: { "": "Inicio", "producto/:id": "Producto" } }; return [parseDeepLink("mitienda://", c), parseDeepLink("https://tienda.ejemplo.com", c), parseDeepLink("https://tienda.ejemplo.com/?utm=x", c)]; })()`,
        expected: [{ screen: "Inicio", params: {} }, { screen: "Inicio", params: {} }, { screen: "Inicio", params: { utm: "x" } }],
      },
      {
        name: "parámetro de ruta peligroso o mal codificado",
        call: `(() => { const c = { schemes: ["mitienda"], hosts: ["tienda.ejemplo.com"], routes: { "producto/:id": "Producto" } }; return [parseDeepLink("mitienda://producto/%2E%2E%2Fadmin", c), parseDeepLink("mitienda://producto/1?q=%E0%A4%A", c), parseDeepLink("mitienda://producto/%41b_9", c)]; })()`,
        expected: [null, null, { screen: "Producto", params: { id: "Ab_9" } }],
      },
      {
        name: "unicode en la consulta y prioridad de la ruta",
        call: `parseDeepLink("mitienda://producto/5?id=9&q=caf%C3%A9&vacio", { schemes: ["mitienda"], hosts: [], routes: { "producto/:id": "Producto" } })`,
        expected: { screen: "Producto", params: { id: "5", q: "café", vacio: "" } },
      },
      {
        name: "rutas desconocidas y orden de patrones",
        call: `(() => { const c = { schemes: ["app"], hosts: [], routes: { "p/nuevo": "NuevoProducto", "p/:id": "Producto" } }; return [parseDeepLink("app://p/nuevo", c), parseDeepLink("app://p/12", c), parseDeepLink("app://admin", c), parseDeepLink("app://p/12/extra", c)]; })()`,
        expected: [{ screen: "NuevoProducto", params: {} }, { screen: "Producto", params: { id: "12" } }, null, null],
      },
    ],
  },

  // ── 5) Compactar cola offline ──
  {
    id: "react-native-compactar-cola-offline",
    skillId: "react-native",
    kind: "function",
    language: "javascript",
    title: "Compactar una cola de sincronización offline",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Una app offline-first encola cada cambio del usuario y lo envía al recuperar la red. Antes de enviar, se **compacta** la cola para no mandar trabajo inútil. Implementa `compactQueue(cola)`: cada operación es `{ op: \"create\" | \"update\" | \"delete\", id, data? }` (`data` es un objeto en create/update). Agrupa por `id` procesando en orden:",
      },
      {
        type: "list",
        items: [
          "`create` + `update`(s) → un solo `create` con `data` fusionado (`{ ...data1, ...data2 }`).",
          "`create` + `delete` → **nada**: el servidor nunca supo de esa entidad.",
          "`update` + `update` → un solo `update` fusionado.",
          "`update` + `delete` → un solo `delete` (sin `data`).",
          "Tras un `delete`, cualquier otra operación de ese id se descarta (los ids son UUID que no se reutilizan).",
          "El resultado de cada id ocupa la posición de la **primera** operación de ese id en la cola original. No mutes la entrada ni sus objetos `data`.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `compactQueue([
  { op: "create", id: "a", data: { t: "Hola" } },
  { op: "update", id: "b", data: { hecho: true } },
  { op: "update", id: "a", data: { t: "Hola mundo" } },
  { op: "delete", id: "b" },
])
// → [{ op: "create", id: "a", data: { t: "Hola mundo" } }, { op: "delete", id: "b" }]`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Conservar la posición de la primera operación respeta las dependencias: si creaste una lista y luego una tarea dentro de ella, la lista se seguirá enviando antes.",
      },
    ],
    hints: [
      "Usa un `Map` de id → operación resultante (o `null` si se anuló) y un array con el orden de aparición de los ids.",
      "Distingue entre \"este id no tiene operación todavía\" y \"este id quedó anulado por create+delete\".",
    ],
    starterCode: `function compactQueue(cola) {
  // tu código aquí
  return cola;
}
`,
    solution: `function compactQueue(cola) {
  const orden = [];
  const estado = new Map(); // id -> { res: op | null, borrado: boolean }

  for (const op of cola) {
    if (!estado.has(op.id)) {
      orden.push(op.id);
      estado.set(op.id, {
        res: op.op === "delete" ? { op: "delete", id: op.id } : { op: op.op, id: op.id, data: { ...op.data } },
        borrado: op.op === "delete",
      });
      continue;
    }
    const e = estado.get(op.id);
    if (e.borrado) continue;
    if (op.op === "delete") {
      e.borrado = true;
      e.res = e.res && e.res.op === "create" ? null : { op: "delete", id: op.id };
    } else if (op.op === "update" || op.op === "create") {
      e.res = { ...e.res, data: { ...e.res.data, ...op.data } };
    }
  }

  return orden.map((id) => estado.get(id).res).filter(Boolean);
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `compactQueue([{ op: "create", id: "a", data: { t: "Hola" } }, { op: "update", id: "b", data: { hecho: true } }, { op: "update", id: "a", data: { t: "Hola mundo" } }, { op: "delete", id: "b" }])`,
        expected: [{ op: "create", id: "a", data: { t: "Hola mundo" } }, { op: "delete", id: "b" }],
      },
      {
        name: "create y delete se anulan",
        call: `compactQueue([{ op: "create", id: "x", data: { n: 1 } }, { op: "update", id: "x", data: { n: 2 } }, { op: "delete", id: "x" }])`,
        expected: [],
      },
    ],
    hiddenTests: [
      { name: "cola vacía", call: `compactQueue([])`, expected: [] },
      {
        name: "updates fusionados conservan campos anteriores",
        call: `compactQueue([{ op: "update", id: "n", data: { a: 1, b: 1 } }, { op: "update", id: "n", data: { b: 2 } }, { op: "update", id: "n", data: { c: 3 } }])`,
        expected: [{ op: "update", id: "n", data: { a: 1, b: 2, c: 3 } }],
      },
      {
        name: "operaciones tras delete se descartan",
        call: `compactQueue([{ op: "delete", id: "d" }, { op: "update", id: "d", data: { z: 1 } }, { op: "create", id: "e", data: {} }, { op: "create", id: "d", data: { y: 1 } }])`,
        expected: [{ op: "delete", id: "d" }, { op: "create", id: "e", data: {} }],
      },
      {
        name: "orden por primera aparición",
        call: `compactQueue([{ op: "create", id: "lista", data: { n: "Compra" } }, { op: "create", id: "t1", data: { lista: "lista" } }, { op: "update", id: "lista", data: { n: "Súper 🛒" } }, { op: "update", id: "t1", data: { hecho: true } }]).map(o => [o.id, o.op, o.data])`,
        expected: [["lista", "create", { n: "Súper 🛒" }], ["t1", "create", { lista: "lista", hecho: true }]],
      },
      {
        name: "no muta la entrada",
        call: `(() => { const d = { a: 1 }; const cola = [{ op: "update", id: "k", data: d }, { op: "update", id: "k", data: { b: 2 } }]; compactQueue(cola); return [d, cola.length, cola[0].op]; })()`,
        expected: [{ a: 1 }, 2, "update"],
      },
      {
        name: "muchas entidades: solo sobreviven las no anuladas",
        call: `(() => { const cola = []; for (let i = 0; i < 300; i++) { cola.push({ op: "create", id: "c" + i, data: { i } }); if (i % 3 === 0) cola.push({ op: "delete", id: "c" + i }); } const r = compactQueue(cola); return [r.length, r[0].id, r.every(o => o.op === "create")]; })()`,
        expected: [200, "c1", true],
      },
    ],
  },
];

export default exercises;
