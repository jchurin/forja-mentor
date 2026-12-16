import type { Exercise } from "../exercise-types";

const WRITABLE_JS = `function safeNotEqual(a, b) {
  return a != a ? b == b : a !== b || (a !== null && typeof a === "object") || typeof a === "function";
}

function writable(value, start) {
  let stop = null;
  let iniciando = false;
  const subs = new Set();
  function set(nuevo) {
    if (!safeNotEqual(value, nuevo)) return;
    value = nuevo;
    if (iniciando) return; // el nuevo suscriptor recibirá el valor justo después
    for (const s of [...subs]) s(value);
  }
  function update(fn) {
    set(fn(value));
  }
  function subscribe(run) {
    const sub = (v) => run(v);
    subs.add(sub);
    if (subs.size === 1 && start) {
      iniciando = true;
      try {
        stop = start(set, update) || null;
      } finally {
        iniciando = false;
      }
    }
    run(value);
    return () => {
      if (!subs.delete(sub)) return;
      if (subs.size === 0 && stop) {
        stop();
        stop = null;
      }
    };
  }
  return { set, update, subscribe };
}

function get(store) {
  let v;
  store.subscribe((x) => (v = x))();
  return v;
}
`;

const exercises: Exercise[] = [
  // ── 1) Estado derivado de un carrito ──
  {
    id: "svelte-resumen-carrito-derivado",
    skillId: "svelte",
    kind: "function",
    language: "javascript",
    title: "Estado derivado de un carrito",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "En un componente Svelte 5 tendrías `let items = $state([...])`, `let cupon = $state(null)` y un `let resumen = $derived(resumenCarrito(items, cupon))`. La función que calcula el valor derivado debe ser **pura**: mismo resultado para la misma entrada y sin modificar nada. Implementa `resumenCarrito(items, cupon)`.",
      },
      {
        type: "list",
        items: [
          "`items` es un array de `{ nombre, precio, cantidad }`. Ignora los items con `cantidad <= 0`.",
          "`cantidad`: suma de cantidades. `subtotal`: suma de `precio * cantidad`.",
          "`cupon` puede ser `null`, `{ tipo: \"porcentaje\", valor }` (el valor se limita al rango 0–100) o `{ tipo: \"fijo\", valor }`. El descuento nunca supera el subtotal ni es negativo.",
          "`impuesto`: 16 % de `subtotal - descuento`. `total`: `subtotal - descuento + impuesto`.",
          "`envioGratis`: `true` si `subtotal - descuento >= 500`.",
          "Calcula con los valores exactos y redondea solo al devolver cada importe con `Math.round(x * 100) / 100`.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `resumenCarrito([{ nombre: "Taza", precio: 100, cantidad: 2 }], { tipo: "porcentaje", valor: 10 })
// → { cantidad: 2, subtotal: 200, descuento: 20, impuesto: 28.8, total: 208.8, envioGratis: false }`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Gracias a `$derived`, Svelte solo vuelve a llamar a esta función cuando cambian `items` o `cupon`, y solo si alguien lee el resultado. No necesitas memoizar nada a mano.",
      },
    ],
    hints: ["Filtra primero los items válidos y después usa `reduce` para cantidad y subtotal.", "`Math.min(Math.max(x, 0), tope)` limita un valor a un rango."],
    starterCode: `function resumenCarrito(items, cupon) {
  // tu código aquí
  return { cantidad: 0, subtotal: 0, descuento: 0, impuesto: 0, total: 0, envioGratis: false };
}
`,
    solution: `function resumenCarrito(items, cupon) {
  const r2 = (x) => Math.round(x * 100) / 100;
  const validos = items.filter((i) => i.cantidad > 0);
  const cantidad = validos.reduce((acc, i) => acc + i.cantidad, 0);
  const subtotal = validos.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
  let descuento = 0;
  if (cupon && cupon.tipo === "porcentaje") {
    descuento = subtotal * (Math.min(Math.max(cupon.valor, 0), 100) / 100);
  } else if (cupon && cupon.tipo === "fijo") {
    descuento = Math.min(Math.max(cupon.valor, 0), subtotal);
  }
  const base = subtotal - descuento;
  const impuesto = base * 0.16;
  return {
    cantidad,
    subtotal: r2(subtotal),
    descuento: r2(descuento),
    impuesto: r2(impuesto),
    total: r2(base + impuesto),
    envioGratis: base >= 500,
  };
}
`,
    tests: [
      {
        name: "cupón de porcentaje",
        call: `resumenCarrito([{ nombre: "Taza", precio: 100, cantidad: 2 }], { tipo: "porcentaje", valor: 10 })`,
        expected: { cantidad: 2, subtotal: 200, descuento: 20, impuesto: 28.8, total: 208.8, envioGratis: false },
      },
      { name: "carrito vacío", call: `resumenCarrito([], null)`, expected: { cantidad: 0, subtotal: 0, descuento: 0, impuesto: 0, total: 0, envioGratis: false } },
    ],
    hiddenTests: [
      {
        name: "cupón fijo mayor que el subtotal",
        call: `resumenCarrito([{ nombre: "Lápiz", precio: 15.5, cantidad: 2 }], { tipo: "fijo", valor: 100 })`,
        expected: { cantidad: 2, subtotal: 31, descuento: 31, impuesto: 0, total: 0, envioGratis: false },
      },
      {
        name: "ignora cantidades no positivas y da envío gratis",
        call: `resumenCarrito([{ nombre: "Silla", precio: 250, cantidad: 2 }, { nombre: "Mesa", precio: 900, cantidad: 0 }, { nombre: "Cojín", precio: 10, cantidad: -3 }], null)`,
        expected: { cantidad: 2, subtotal: 500, descuento: 0, impuesto: 80, total: 580, envioGratis: true },
      },
      {
        name: "porcentaje fuera de rango y decimales",
        call: `[resumenCarrito([{ nombre: "Café", precio: 0.1, cantidad: 3 }], { tipo: "porcentaje", valor: 150 }), resumenCarrito([{ nombre: "Té", precio: 19.99, cantidad: 3 }], { tipo: "porcentaje", valor: -5 })]`,
        expected: [
          { cantidad: 3, subtotal: 0.3, descuento: 0.3, impuesto: 0, total: 0, envioGratis: false },
          { cantidad: 3, subtotal: 59.97, descuento: 0, impuesto: 9.6, total: 69.57, envioGratis: false },
        ],
      },
      {
        name: "no muta la entrada",
        call: `(() => { const it = [{ nombre: "A", precio: 5, cantidad: 0 }]; const c = { tipo: "porcentaje", valor: 200 }; resumenCarrito(it, c); return [it, c]; })()`,
        expected: [[{ nombre: "A", precio: 5, cantidad: 0 }], { tipo: "porcentaje", valor: 200 }],
      },
      {
        name: "muchos items",
        call: `resumenCarrito(Array.from({ length: 100 }, (_, i) => ({ nombre: "p" + i, precio: 1.25, cantidad: 4 })), { tipo: "fijo", valor: 0.5 }).total`,
        expected: 579.42,
      },
    ],
  },

  // ── 2) Implementar writable con el contrato de stores ──
  {
    id: "svelte-implementar-writable-store",
    skillId: "svelte",
    kind: "function",
    language: "javascript",
    title: "Implementa un store writable",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Svelte considera **store** a cualquier objeto que cumpla su contrato de `subscribe`, y la sintaxis `$store` funciona con cualquiera de ellos. Implementa `writable(valorInicial, start?)` y `get(store)` con la misma semántica que `svelte/store`.",
      },
      { type: "h2", text: "Contrato" },
      {
        type: "list",
        items: [
          "`subscribe(fn)` registra `fn`, la llama **inmediatamente** con el valor actual y devuelve una función `unsubscribe`. Llamar a `unsubscribe` más de una vez no tiene efecto adicional.",
          "`set(v)` actualiza el valor y llama a todos los suscriptores, en orden de suscripción, **solo si** `safeNotEqual(actual, v)`: los primitivos iguales (incluido `NaN` con `NaN`) no notifican; los objetos y funciones siempre notifican, aunque sean la misma referencia.",
          "`update(fn)` equivale a `set(fn(valorActual))`.",
          "`start(set, update)` es opcional: se llama cuando llega el **primer** suscriptor, antes de entregarle el valor, y puede devolver una función `stop` que se llama cuando se va el **último**. Si vuelve a haber suscriptores, `start` se llama de nuevo. Los `set` que haga `start` de forma síncrona actualizan el valor pero no notifican: el nuevo suscriptor recibe el valor final justo después.",
          "`get(store)` lee el valor actual suscribiéndose y cancelando de inmediato.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const contador = writable(0);
const vistos = [];
const off = contador.subscribe((v) => vistos.push(v)); // vistos: [0]
contador.set(1);            // [0, 1]
contador.set(1);            // sin cambios: no notifica
contador.update((n) => n + 1); // [0, 1, 2]
off();
contador.set(5);            // ya no se notifica
get(contador);              // 5`,
      },
      {
        type: "callout",
        tone: "info",
        text: "El ciclo `start`/`stop` es lo que permite stores perezosos: un store de geolocalización o de WebSocket solo abre la conexión mientras algún componente lo está usando.",
      },
    ],
    hints: [
      "La comparación de Svelte es: `a != a ? b == b : a !== b || (a !== null && typeof a === \"object\") || typeof a === \"function\"`.",
      "Guarda los suscriptores en un `Set` de funciones envoltorio para poder suscribir dos veces la misma función.",
    ],
    starterCode: `function writable(value, start) {
  // tu código aquí
  return {
    subscribe(run) {
      run(value);
      return () => {};
    },
    set(v) {
      value = v;
    },
    update(fn) {},
  };
}

function get(store) {
  // tu código aquí
}
`,
    solution: WRITABLE_JS,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `(() => { const c = writable(0); const vistos = []; const off = c.subscribe((v) => vistos.push(v)); c.set(1); c.set(1); c.update((n) => n + 1); off(); c.set(5); return [vistos, get(c)]; })()`,
        expected: [[0, 1, 2], 5],
      },
      {
        name: "varios suscriptores en orden",
        call: `(() => { const s = writable("a"); const log = []; s.subscribe((v) => log.push("x:" + v)); s.subscribe((v) => log.push("y:" + v)); s.set("b"); return log; })()`,
        expected: ["x:a", "y:a", "x:b", "y:b"],
      },
    ],
    hiddenTests: [
      {
        name: "NaN y objetos",
        call: `(() => { const n = writable(NaN); let a = 0; n.subscribe(() => a++); n.set(NaN); const o = { k: 1 }; const s = writable(o); let b = 0; s.subscribe(() => b++); s.set(o); s.update((x) => x); return [a, b]; })()`,
        expected: [1, 3],
      },
      {
        name: "start y stop perezosos",
        call: `(() => { const log = []; const s = writable(0, (set) => { log.push("start"); set(10); return () => log.push("stop"); }); log.push("creado"); const vistos = []; const u1 = s.subscribe((v) => vistos.push(v)); const u2 = s.subscribe((v) => vistos.push("2:" + v)); u1(); log.push("u1"); u2(); u2(); const u3 = s.subscribe(() => {}); u3(); return [log, vistos]; })()`,
        expected: [["creado", "start", "u1", "stop", "start", "stop"], [10, "2:10"]],
      },
      {
        name: "get no deja suscripciones activas",
        call: `(() => { let activos = 0; const s = writable(3, () => { activos++; return () => activos--; }); const v = get(s); return [v, activos]; })()`,
        expected: [3, 0],
      },
      {
        name: "misma función suscrita dos veces",
        call: `(() => { const s = writable(1); const log = []; const f = (v) => log.push(v); const off1 = s.subscribe(f); s.subscribe(f); off1(); s.set(2); return log; })()`,
        expected: [1, 1, 2],
      },
      {
        name: "update con muchos cambios y unicode",
        call: `(() => { const s = writable(""); const log = []; s.subscribe((v) => log.push(v.length)); for (const ch of "ñ🌱é") s.update((t) => t + ch); return [get(s), log]; })()`,
        expected: ["ñ🌱é", [0, 1, 3, 4]],
      },
    ],
  },

  // ── 3) Validación de una form action ──
  {
    id: "svelte-validar-form-action-registro",
    skillId: "svelte",
    kind: "function",
    language: "javascript",
    title: "Validar una form action de registro",
    difficulty: 2,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "En SvelteKit, una form action lee `await request.formData()` y devuelve los datos o `fail(400, { ... })`. Para que la lógica sea testeable, la extraemos a una función pura. `validarRegistro(entradas)` recibe las entradas del `FormData` como un array de pares `[clave, valor]` (una clave puede repetirse, como en los checkboxes) y devuelve el resultado.",
      },
      { type: "h2", text: "Reglas por campo" },
      {
        type: "list",
        items: [
          "Usa el **primer** valor de cada clave, salvo `intereses`, que usa todos (como `formData.getAll`). Una clave ausente equivale a `\"\"`.",
          "`nombre`: sin espacios en los extremos; entre 2 y 50 caracteres contados como code points (`[...texto].length`). Error: `\"El nombre debe tener entre 2 y 50 caracteres\"`.",
          "`email`: sin espacios en los extremos y en minúsculas; debe cumplir `/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/`. Error: `\"Email no válido\"`.",
          "`password`: sin recortar; al menos 8 caracteres, una letra ASCII y un dígito. Error: `\"La contraseña debe tener al menos 8 caracteres, una letra y un número\"`.",
          "`edad`: opcional. Vacía (tras recortar) → `null`. Si no, debe ser solo dígitos y estar entre 13 y 120. Error: `\"Edad no válida\"`.",
          "`intereses`: recorta cada valor, descarta vacíos y duplicados (conservando el orden). Si alguno no está en `[\"frontend\", \"backend\", \"devops\", \"datos\"]`, error `\"Interés no válido: <valor>\"` con el primero inválido; si no, y hay más de 3, error `\"Elige como máximo 3 intereses\"`.",
          "`terminos`: debe valer exactamente `\"on\"`. Error: `\"Debes aceptar los términos\"`.",
        ],
      },
      { type: "h2", text: "Resultado" },
      {
        type: "code",
        lang: "javascript",
        code: `// Éxito (nunca incluye password ni terminos):
{ type: "success", data: { nombre, email, edad, intereses } }   // edad: número o null

// Fallo, como fail(400, ...): values repinta el formulario, sin la contraseña
{ type: "failure", status: 400, data: {
    values: { nombre, email, edad, intereses },   // ya limpios; edad como texto recortado
    errors: { email: "Email no válido", ... }      // solo los campos que fallan
} }`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca devuelvas la contraseña en `fail`: los datos de la action se serializan y llegan al navegador, a cachés y, a veces, a herramientas de logging.",
      },
    ],
    hints: [
      "Escribe dos helpers: `primero(clave)` con `find` y `todos(clave)` con `filter` y `map`.",
      "Construye `errors` campo a campo y decide al final según `Object.keys(errors).length`.",
    ],
    starterCode: `function validarRegistro(entradas) {
  // tu código aquí
  return { type: "success", data: {} };
}
`,
    solution: `function validarRegistro(entradas) {
  const PERMITIDOS = ["frontend", "backend", "devops", "datos"];
  const primero = (k) => {
    const par = entradas.find(([clave]) => clave === k);
    return par ? String(par[1]) : "";
  };
  const todos = (k) => entradas.filter(([clave]) => clave === k).map(([, v]) => String(v));

  const nombre = primero("nombre").trim();
  const email = primero("email").trim().toLowerCase();
  const password = primero("password");
  const edadTexto = primero("edad").trim();
  const intereses = [...new Set(todos("intereses").map((v) => v.trim()).filter(Boolean))];
  const errors = {};

  const largo = [...nombre].length;
  if (largo < 2 || largo > 50) errors.nombre = "El nombre debe tener entre 2 y 50 caracteres";
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) errors.email = "Email no válido";
  if (password.length < 8 || !/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    errors.password = "La contraseña debe tener al menos 8 caracteres, una letra y un número";
  }
  let edad = null;
  if (edadTexto !== "") {
    const n = /^[0-9]+$/.test(edadTexto) ? Number(edadTexto) : NaN;
    if (n >= 13 && n <= 120) edad = n;
    else errors.edad = "Edad no válida";
  }
  const invalido = intereses.find((i) => !PERMITIDOS.includes(i));
  if (invalido !== undefined) errors.intereses = "Interés no válido: " + invalido;
  else if (intereses.length > 3) errors.intereses = "Elige como máximo 3 intereses";
  if (primero("terminos") !== "on") errors.terminos = "Debes aceptar los términos";

  if (Object.keys(errors).length > 0) {
    return { type: "failure", status: 400, data: { values: { nombre, email, edad: edadTexto, intereses }, errors } };
  }
  return { type: "success", data: { nombre, email, edad, intereses } };
}
`,
    tests: [
      {
        name: "registro válido",
        call: `validarRegistro([["nombre", "  Lucía "], ["email", " Lucia@Ejemplo.COM"], ["password", "clave1234"], ["edad", "29"], ["intereses", "frontend"], ["intereses", "datos"], ["terminos", "on"]])`,
        expected: { type: "success", data: { nombre: "Lucía", email: "lucia@ejemplo.com", edad: 29, intereses: ["frontend", "datos"] } },
      },
      {
        name: "varios errores sin devolver la contraseña",
        call: `validarRegistro([["nombre", "A"], ["email", "no-es-email"], ["password", "corta1"], ["terminos", "on"]])`,
        expected: {
          type: "failure",
          status: 400,
          data: {
            values: { nombre: "A", email: "no-es-email", edad: "", intereses: [] },
            errors: {
              nombre: "El nombre debe tener entre 2 y 50 caracteres",
              email: "Email no válido",
              password: "La contraseña debe tener al menos 8 caracteres, una letra y un número",
            },
          },
        },
      },
    ],
    hiddenTests: [
      {
        name: "formulario vacío",
        call: `Object.keys(validarRegistro([]).data.errors).sort()`,
        expected: ["email", "nombre", "password", "terminos"],
      },
      {
        name: "edad opcional y límites",
        call: `["", " ", "12", "13", "120", "121", "2.5", "-20", "abc"].map((e) => { const r = validarRegistro([["nombre", "Ana"], ["email", "a@b.co"], ["password", "abcdefg1"], ["edad", e], ["terminos", "on"]]); return r.type === "success" ? r.data.edad : r.data.errors.edad; })`,
        expected: [null, null, "Edad no válida", 13, 120, "Edad no válida", "Edad no válida", "Edad no válida", "Edad no válida"],
      },
      {
        name: "intereses duplicados, vacíos e inválidos",
        call: `(() => { const base = [["nombre", "Ana"], ["email", "a@b.co"], ["password", "abcdefg1"], ["terminos", "on"]]; const r1 = validarRegistro([...base, ["intereses", " backend "], ["intereses", "backend"], ["intereses", ""], ["intereses", "devops"]]); const r2 = validarRegistro([...base, ["intereses", "frontend"], ["intereses", "magia"], ["intereses", "hack"]]); const r3 = validarRegistro([...base, ["intereses", "frontend"], ["intereses", "backend"], ["intereses", "devops"], ["intereses", "datos"]]); return [r1.data.intereses, r2.data.errors.intereses, r3.data.errors.intereses]; })()`,
        expected: [["backend", "devops"], "Interés no válido: magia", "Elige como máximo 3 intereses"],
      },
      {
        name: "nombre unicode y primer valor de cada clave",
        call: `(() => { const r = validarRegistro([["nombre", "🌱🌱"], ["nombre", "ignorado"], ["email", "x@y.io"], ["email", "otro"], ["password", "contraseña9"], ["terminos", "on"]]); const largo = validarRegistro([["nombre", "ñ".repeat(51)], ["email", "x@y.io"], ["password", "abcdefg1"], ["terminos", "on"]]); const corto = validarRegistro([["nombre", "🌱"], ["email", "x@y.io"], ["password", "abcdefg1"], ["terminos", "on"]]); return [r.type, r.data.nombre, r.data.email, largo.data.errors.nombre, corto.type]; })()`,
        expected: ["success", "🌱🌱", "x@y.io", "El nombre debe tener entre 2 y 50 caracteres", "failure"],
      },
      {
        name: "contraseña sin letra o sin número y términos",
        call: `[["12345678", "on"], ["abcdefgh", "on"], ["abcd1234", "true"], [" abc123 ", "on"]].map(([p, t]) => { const r = validarRegistro([["nombre", "Ana"], ["email", "a@b.co"], ["password", p], ["terminos", t]]); return r.type === "success" ? "ok" : Object.keys(r.data.errors).join(","); })`,
        expected: ["password", "password", "terminos", "ok"],
      },
    ],
  },

  // ── 4) Implementar derived ──
  {
    id: "svelte-implementar-derived-store",
    skillId: "svelte",
    kind: "function",
    language: "javascript",
    title: "Implementa un store derived perezoso",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "El código inicial ya incluye `writable`, `get` y `safeNotEqual` funcionando como en `svelte/store`. Implementa `derived(fuentes, fn)`, que crea un store de solo lectura cuyo valor se calcula a partir de uno o varios stores.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "`fuentes` puede ser un store (entonces `fn` recibe su valor) o un array de stores (`fn` recibe un array con sus valores, en el mismo orden).",
          "El store devuelto solo expone `subscribe` (no tiene `set` ni `update`).",
          "**Perezoso**: no se suscribe a las fuentes ni llama a `fn` hasta que llega el primer suscriptor.",
          "Al llegar el primer suscriptor, se suscribe a todas las fuentes y llama a `fn` **una sola vez** con todos los valores iniciales (no una vez por fuente).",
          "Cada vez que una fuente cambia, recalcula; los suscriptores solo se notifican si el resultado cambió según `safeNotEqual`.",
          "Cuando se va el último suscriptor, cancela la suscripción a todas las fuentes. Si vuelve a haber suscriptores, el ciclo empieza de nuevo.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const precio = writable(10);
const cantidad = writable(2);
const total = derived([precio, cantidad], ([p, c]) => p * c);
const log = [];
total.subscribe((v) => log.push(v)); // log: [20]
cantidad.set(3);                     // log: [20, 30]`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Construye `derived` sobre `writable`: un writable cuyo `start` se suscribe a las fuentes y cuyo `stop` cancela esas suscripciones te da la pereza y la deduplicación gratis.",
      },
    ],
    hints: [
      "Usa una bandera `iniciado` para no llamar a `fn` mientras te suscribes a las fuentes una a una.",
      "Normaliza la entrada: `const lista = Array.isArray(fuentes) ? fuentes : [fuentes]`.",
    ],
    starterCode:
      WRITABLE_JS +
      `
function derived(fuentes, fn) {
  // tu código aquí
  return {
    subscribe(run) {
      run(undefined);
      return () => {};
    },
  };
}
`,
    solution:
      WRITABLE_JS +
      `
function derived(fuentes, fn) {
  const unico = !Array.isArray(fuentes);
  const lista = unico ? [fuentes] : fuentes;
  const interno = writable(undefined, (set) => {
    const valores = new Array(lista.length);
    let iniciado = false;
    const recalcular = () => set(fn(unico ? valores[0] : valores.slice()));
    const cancelaciones = lista.map((store, i) =>
      store.subscribe((v) => {
        valores[i] = v;
        if (iniciado) recalcular();
      }),
    );
    iniciado = true;
    recalcular();
    return () => cancelaciones.forEach((c) => c());
  });
  return { subscribe: interno.subscribe };
}
`,
    tests: [
      {
        name: "deriva de varios stores",
        call: `(() => { const precio = writable(10); const cantidad = writable(2); const total = derived([precio, cantidad], ([p, c]) => p * c); const log = []; total.subscribe((v) => log.push(v)); cantidad.set(3); precio.update((p) => p + 1); return log; })()`,
        expected: [20, 30, 33],
      },
      {
        name: "deriva de un solo store",
        call: `(() => { const todos = writable([{ hecha: true }, { hecha: false }]); const pendientes = derived(todos, ($t) => $t.filter((t) => !t.hecha).length); const a = get(pendientes); todos.update((t) => [...t, { hecha: false }]); return [a, get(pendientes)]; })()`,
        expected: [1, 2],
      },
    ],
    hiddenTests: [
      {
        name: "perezoso y una sola llamada inicial",
        call: `(() => { let llamadas = 0; const a = writable(1); const b = writable(2); const c = writable(3); const d = derived([a, b, c], (v) => { llamadas++; return v.join("-"); }); const antes = llamadas; const log = []; const off = d.subscribe((v) => log.push(v)); return [antes, llamadas, log]; })()`,
        expected: [0, 1, ["1-2-3"]],
      },
      {
        name: "no notifica si el resultado no cambia",
        call: `(() => { const n = writable(2); const par = derived(n, (x) => x % 2 === 0); const log = []; par.subscribe((v) => log.push(v)); n.set(4); n.set(6); n.set(7); n.set(9); n.set(10); return log; })()`,
        expected: [true, false, true],
      },
      {
        name: "cancela las fuentes al irse el último suscriptor",
        call: `(() => { const log = []; const fuente = writable(0, () => { log.push("start"); return () => log.push("stop"); }); const doble = derived(fuente, (x) => x * 2); const u1 = doble.subscribe(() => {}); const u2 = doble.subscribe(() => {}); u1(); log.push("u1"); u2(); const v = get(doble); return [log, v]; })()`,
        expected: [["start", "u1", "stop", "start", "stop"], 0],
      },
      {
        name: "derived de derived y solo subscribe",
        call: `(() => { const nombre = writable("ana"); const mayus = derived(nombre, (n) => n.toUpperCase()); const edad = writable(30); const saludo = derived([mayus, edad], ([m, e]) => m + "/" + e); const log = []; saludo.subscribe((v) => log.push(v)); nombre.set("Begoña"); edad.set(31); edad.set(31); return [log, Object.keys(saludo), typeof saludo.set]; })()`,
        expected: [["ANA/30", "BEGOÑA/30", "BEGOÑA/31"], ["subscribe"], "undefined"],
      },
      {
        name: "array vacío de fuentes",
        call: `(() => { let llamadas = 0; const d = derived([], (v) => { llamadas++; return v.length; }); return [get(d), llamadas]; })()`,
        expected: [0, 1],
      },
    ],
  },

  // ── 5) Matching de rutas de SvelteKit ──
  {
    id: "svelte-sveltekit-matching-de-rutas",
    skillId: "svelte",
    kind: "function",
    language: "javascript",
    title: "Matching de rutas al estilo SvelteKit",
    difficulty: 3,
    minutes: 35,
    prompt: [
      {
        type: "p",
        text: "El router de SvelteKit convierte las carpetas de `src/routes` en patrones y elige la ruta más específica para cada URL. Implementa `matchRoute(rutas, pathname)` que reciba ids de ruta y devuelva `{ id, params }` de la ruta ganadora o `null` si ninguna coincide.",
      },
      { type: "h2", text: "Sintaxis de segmentos" },
      {
        type: "list",
        items: [
          "Estático: `blog` coincide exactamente con `blog` (sensible a mayúsculas).",
          "`[slug]`: un segmento cualquiera. `[id=entero]`: un segmento que además pasa el matcher `MATCHERS.entero` (ya definido en el código inicial).",
          "`[[pagina]]`: segmento opcional (0 o 1 segmentos); también admite matcher: `[[pagina=entero]]`. Si no está, no aparece en `params`.",
          "`[...resto]`: cero o más segmentos; su valor es el texto unido por `/` (puede ser `\"\"`).",
          "`(grupo)`: los segmentos entre paréntesis se ignoran por completo (no forman parte de la URL).",
        ],
      },
      { type: "h2", text: "Reglas" },
      {
        type: "list",
        items: [
          "Divide `pathname` por `/` descartando segmentos vacíos (así `/blog/` equivale a `/blog`) y decodifica cada segmento con `decodeURIComponent`. Si alguno no se puede decodificar, devuelve `null`.",
          "Los matchers y los parámetros reciben los valores ya decodificados.",
          "Si varias rutas coinciden, gana la más específica. Compara sus segmentos (sin grupos) posición a posición con este rango: estático 4, parámetro con matcher 3, parámetro 2, opcional 1, rest 0. La primera diferencia decide (gana el mayor). Si una ruta es prefijo de la otra en rangos, mira el primer segmento sobrante de la más larga: si es opcional o rest, gana la más corta (`/productos` gana a `/productos/[[pagina]]` en `/productos`); si no, gana la más larga. Si empatan del todo, gana la que aparece antes en `rutas`.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const rutas = ["/", "/blog", "/blog/[slug]", "/docs/[...ruta]", "/(marketing)/precios"];
matchRoute(rutas, "/blog/hola-mundo") // → { id: "/blog/[slug]", params: { slug: "hola-mundo" } }
matchRoute(rutas, "/docs/a/b")        // → { id: "/docs/[...ruta]", params: { ruta: "a/b" } }
matchRoute(rutas, "/precios")         // → { id: "/(marketing)/precios", params: {} }
matchRoute(rutas, "/contacto")        // → null`,
      },
      {
        type: "callout",
        tone: "info",
        text: "SvelteKit hace este trabajo en el build y en el cliente con reglas de ordenación parecidas. Por eso `/blog/nuevo` (estático) siempre gana a `/blog/[slug]`, y una ruta `[...resto]` funciona como comodín de último recurso.",
      },
    ],
    hints: [
      "Resuelve el matching con una función recursiva `(i, j, params)` sobre el índice del segmento de ruta y el del pathname: los opcionales prueban consumir y no consumir, y los rest prueban todas las longitudes.",
      "Calcula para cada ruta su array de rangos una sola vez y compáralos con un bucle.",
    ],
    starterCode: `const MATCHERS = {
  entero: (v) => /^[0-9]+$/.test(v),
  slug: (v) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v),
};

function matchRoute(rutas, pathname) {
  // tu código aquí
  return null;
}
`,
    solution: `const MATCHERS = {
  entero: (v) => /^[0-9]+$/.test(v),
  slug: (v) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v),
};

function parseSegmento(s) {
  let m;
  if ((m = /^\\[\\.\\.\\.(\\w+)\\]$/.exec(s))) return { tipo: "rest", nombre: m[1], rango: 0 };
  if ((m = /^\\[\\[(\\w+)(?:=(\\w+))?\\]\\]$/.exec(s))) return { tipo: "opcional", nombre: m[1], matcher: m[2], rango: 1 };
  if ((m = /^\\[(\\w+)(?:=(\\w+))?\\]$/.exec(s))) return { tipo: "param", nombre: m[1], matcher: m[2], rango: m[2] ? 3 : 2 };
  return { tipo: "estatico", valor: s, rango: 4 };
}

function pasa(seg, valor) {
  return !seg.matcher || MATCHERS[seg.matcher](valor);
}

function coincidir(segs, partes, i, j, params) {
  if (i === segs.length) return j === partes.length ? params : null;
  const seg = segs[i];
  if (seg.tipo === "estatico") {
    return partes[j] === seg.valor ? coincidir(segs, partes, i + 1, j + 1, params) : null;
  }
  if (seg.tipo === "param") {
    if (j >= partes.length || !pasa(seg, partes[j])) return null;
    return coincidir(segs, partes, i + 1, j + 1, { ...params, [seg.nombre]: partes[j] });
  }
  if (seg.tipo === "opcional") {
    if (j < partes.length && pasa(seg, partes[j])) {
      const r = coincidir(segs, partes, i + 1, j + 1, { ...params, [seg.nombre]: partes[j] });
      if (r) return r;
    }
    return coincidir(segs, partes, i + 1, j, params);
  }
  for (let k = partes.length; k >= j; k--) {
    const r = coincidir(segs, partes, i + 1, k, { ...params, [seg.nombre]: partes.slice(j, k).join("/") });
    if (r) return r;
  }
  return null;
}

// < 0 si la ruta con rangos 'a' es más específica que 'b'
function comparar(a, b) {
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) if (a[i] !== b[i]) return b[i] - a[i];
  if (a.length === b.length) return 0;
  const larga = a.length > b.length ? a : b;
  const ganaLarga = larga[n] > 1; // el primer segmento sobrante es obligatorio
  return (larga === a) === ganaLarga ? -1 : 1;
}

function matchRoute(rutas, pathname) {
  let partes;
  try {
    partes = pathname.split("/").filter(Boolean).map(decodeURIComponent);
  } catch {
    return null;
  }
  let mejor = null;
  for (const id of rutas) {
    const segs = id.split("/").filter((s) => s && !/^\\(.+\\)$/.test(s)).map(parseSegmento);
    const params = coincidir(segs, partes, 0, 0, {});
    if (!params) continue;
    const rangos = segs.map((s) => s.rango);
    if (!mejor || comparar(rangos, mejor.rangos) < 0) mejor = { id, params, rangos };
  }
  return mejor ? { id: mejor.id, params: mejor.params } : null;
}
`,
    tests: [
      {
        name: "parámetro simple",
        call: `matchRoute(["/", "/blog", "/blog/[slug]", "/docs/[...ruta]", "/(marketing)/precios"], "/blog/hola-mundo")`,
        expected: { id: "/blog/[slug]", params: { slug: "hola-mundo" } },
      },
      {
        name: "rest, grupos y sin coincidencia",
        call: `(() => { const r = ["/", "/blog", "/blog/[slug]", "/docs/[...ruta]", "/(marketing)/precios"]; return [matchRoute(r, "/docs/a/b"), matchRoute(r, "/precios"), matchRoute(r, "/contacto"), matchRoute(r, "/")]; })()`,
        expected: [{ id: "/docs/[...ruta]", params: { ruta: "a/b" } }, { id: "/(marketing)/precios", params: {} }, null, { id: "/", params: {} }],
      },
    ],
    hiddenTests: [
      {
        name: "estático gana a parámetro y parámetro a rest",
        call: `(() => { const r = ["/[...todo]", "/blog/[slug]", "/blog/nuevo"]; return [matchRoute(r, "/blog/nuevo").id, matchRoute(r, "/blog/otro").id, matchRoute(r, "/blog/a/b")]; })()`,
        expected: ["/blog/nuevo", "/blog/[slug]", { id: "/[...todo]", params: { todo: "blog/a/b" } }],
      },
      {
        name: "matchers con alternativa",
        call: `(() => { const r = ["/usuarios/[nombre]", "/usuarios/[id=entero]"]; return [matchRoute(r, "/usuarios/42"), matchRoute(r, "/usuarios/ana"), matchRoute(["/usuarios/[id=entero]"], "/usuarios/ana")]; })()`,
        expected: [{ id: "/usuarios/[id=entero]", params: { id: "42" } }, { id: "/usuarios/[nombre]", params: { nombre: "ana" } }, null],
      },
      {
        name: "opcionales y prioridad del más corto",
        call: `(() => { const r = ["/productos/[[pagina=entero]]", "/productos"]; return [matchRoute(r, "/productos"), matchRoute(r, "/productos/3"), matchRoute(r, "/productos/tres"), matchRoute(["/[[lang]]/acerca"], "/acerca"), matchRoute(["/[[lang]]/acerca"], "/es/acerca")]; })()`,
        expected: [
          { id: "/productos", params: {} },
          { id: "/productos/[[pagina=entero]]", params: { pagina: "3" } },
          null,
          { id: "/[[lang]]/acerca", params: {} },
          { id: "/[[lang]]/acerca", params: { lang: "es" } },
        ],
      },
      {
        name: "decodificación, barras sobrantes y codificación inválida",
        call: `(() => { const r = ["/blog/[slug]", "/archivos/[...ruta]"]; return [matchRoute(r, "/blog/caf%C3%A9/"), matchRoute(r, "//archivos//a%2Fb/c"), matchRoute(r, "/blog/%E0%A4%A"), matchRoute(r, "/archivos")]; })()`,
        expected: [
          { id: "/blog/[slug]", params: { slug: "café" } },
          { id: "/archivos/[...ruta]", params: { ruta: "a/b/c" } },
          null,
          { id: "/archivos/[...ruta]", params: { ruta: "" } },
        ],
      },
      {
        name: "rest en medio, primera diferencia y empate",
        call: `(() => { return [matchRoute(["/[a]/b", "/a/[b]"], "/a/b").id, matchRoute(["/repo/[...ruta]/editar", "/repo/[...ruta]"], "/repo/x/y/editar"), matchRoute(["/(app)/[x]", "/(admin)/[y]"], "/z").id, matchRoute(["/Blog"], "/blog")]; })()`,
        expected: ["/a/[b]", { id: "/repo/[...ruta]/editar", params: { ruta: "x/y" } }, "/(app)/[x]", null],
      },
    ],
  },
];

export default exercises;
