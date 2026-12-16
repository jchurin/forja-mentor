import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  // ── 1) Estado derivado ──
  {
    id: "react-filtrar-tareas-estado-derivado",
    skillId: "react",
    kind: "function",
    language: "javascript",
    title: "Estado derivado: filtrar una lista de tareas",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "En React, la lista visible de un filtro **no se guarda en el estado**: se deriva en cada render a partir de las tareas, el filtro activo y el texto de búsqueda. Implementa esa derivación como una función pura `visibleTodos(todos, filter, query)`.",
      },
      {
        type: "list",
        items: [
          "`todos` es un array de `{ id, text, done }`.",
          "`filter` es `\"all\"`, `\"active\"` (no hechas) o `\"done\"` (hechas).",
          "`query` filtra por `text`: ignora espacios al inicio y al final, mayúsculas/minúsculas y tildes. Si queda vacía, no filtra.",
          "Devuelve un **array nuevo** con las tareas que cumplen ambas condiciones, en el orden original, sin mutar la entrada.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `visibleTodos(
  [{ id: 1, text: "Comprar café", done: false }, { id: 2, text: "Pagar luz", done: true }],
  "active",
  "  CAFE "
)
// → [{ id: 1, text: "Comprar café", done: false }]`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para ignorar tildes, normaliza con `normalize(\"NFD\")` y elimina los caracteres combinables del rango `\\u0300-\\u036f`.",
      },
    ],
    hints: [
      "Crea una función auxiliar `normalizar(s)` que haga `trim`, `toLowerCase` y quite las tildes, y aplícala tanto a la consulta como al texto.",
    ],
    starterCode: `function visibleTodos(todos, filter, query) {
  // Deriva la lista visible: no mutes "todos"
  return todos;
}
`,
    solution: `function normalizar(s) {
  return s.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().trim();
}

function visibleTodos(todos, filter, query) {
  const q = normalizar(query ?? "");
  return todos.filter((t) => {
    if (filter === "active" && t.done) return false;
    if (filter === "done" && !t.done) return false;
    return q === "" || normalizar(t.text).includes(q);
  });
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `visibleTodos([{ id: 1, text: "Comprar café", done: false }, { id: 2, text: "Pagar luz", done: true }], "active", "  CAFE ")`,
        expected: [{ id: 1, text: "Comprar café", done: false }],
      },
      {
        name: "solo hechas sin búsqueda",
        call: `visibleTodos([{ id: 1, text: "a", done: false }, { id: 2, text: "b", done: true }, { id: 3, text: "c", done: true }], "done", "")`,
        expected: [{ id: 2, text: "b", done: true }, { id: 3, text: "c", done: true }],
      },
    ],
    hiddenTests: [
      { name: "lista vacía", call: `visibleTodos([], "all", "x")`, expected: [] },
      {
        name: "all con consulta de solo espacios no filtra",
        call: `visibleTodos([{ id: 1, text: "Uno", done: true }, { id: 2, text: "Dos", done: false }], "all", "   ").map(t => t.id)`,
        expected: [1, 2],
      },
      {
        name: "tildes en el texto de la consulta",
        call: `visibleTodos([{ id: 1, text: "Revisar canción", done: false }, { id: 2, text: "Cancelar plan", done: false }], "all", "CANCIÓN").map(t => t.id)`,
        expected: [1],
      },
      {
        name: "no muta y devuelve un array nuevo",
        call: `(() => { const a = [{ id: 1, text: "x", done: false }]; const r = visibleTodos(a, "all", ""); return [r !== a, a.length, r.length]; })()`,
        expected: [true, 1, 1],
      },
      {
        name: "filtro y búsqueda combinados en lista grande",
        call: `visibleTodos(Array.from({ length: 100 }, (_, i) => ({ id: i, text: i % 3 === 0 ? "Llamar a Ana" : "Otra cosa", done: i % 2 === 0 })), "active", "ana").length`,
        expected: 17,
      },
    ],
  },

  // ── 2) Reducer inmutable ──
  {
    id: "react-reducer-carrito-inmutable",
    skillId: "react",
    kind: "function",
    language: "javascript",
    title: "Reducer de carrito con actualizaciones inmutables",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "Implementa el reducer que usarías con `useReducer` para un carrito, más una función derivada para el total. El estado tiene la forma `{ items: [{ id, nombre, precio, cantidad }] }`.",
      },
      {
        type: "list",
        items: [
          "`{ type: \"agregado\", item: { id, nombre, precio } }`: si el producto ya existe, suma 1 a su `cantidad`; si no, lo añade al final con `cantidad: 1`.",
          "`{ type: \"cantidad_cambiada\", id, cantidad }`: fija la cantidad; si es `<= 0`, elimina el producto. Si el id no existe, no cambia nada.",
          "`{ type: \"eliminado\", id }`: quita el producto.",
          "`{ type: \"vaciado\" }`: deja `items` vacío.",
          "Cualquier otra acción devuelve **exactamente el mismo objeto** de estado (misma referencia), para que React omita el render.",
          "`totalCarrito(estado)` devuelve la suma de `precio * cantidad` redondeada a 2 decimales (como número).",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `let s = { items: [] };
s = carritoReducer(s, { type: "agregado", item: { id: "t", nombre: "Taza", precio: 8.5 } });
s = carritoReducer(s, { type: "agregado", item: { id: "t", nombre: "Taza", precio: 8.5 } });
// s.items → [{ id: "t", nombre: "Taza", precio: 8.5, cantidad: 2 }]
totalCarrito(s); // → 17`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca mutes el estado recibido (`push`, `splice`, asignar `item.cantidad`). Los tests ocultos comprueban que el estado anterior queda intacto.",
      },
    ],
    hints: [
      "Usa `map` para actualizar un elemento, `filter` para quitarlo y spread (`[...items, nuevo]`) para añadirlo.",
      "Para redondear: `Math.round(x * 100) / 100`.",
    ],
    starterCode: `function carritoReducer(estado, accion) {
  switch (accion.type) {
    case "agregado":
      // tu código aquí
      return estado;
    default:
      return estado;
  }
}

function totalCarrito(estado) {
  return 0;
}
`,
    solution: `function carritoReducer(estado, accion) {
  switch (accion.type) {
    case "agregado": {
      const existe = estado.items.some((i) => i.id === accion.item.id);
      const items = existe
        ? estado.items.map((i) => (i.id === accion.item.id ? { ...i, cantidad: i.cantidad + 1 } : i))
        : [...estado.items, { ...accion.item, cantidad: 1 }];
      return { ...estado, items };
    }
    case "cantidad_cambiada": {
      if (!estado.items.some((i) => i.id === accion.id)) return estado;
      const items = accion.cantidad <= 0
        ? estado.items.filter((i) => i.id !== accion.id)
        : estado.items.map((i) => (i.id === accion.id ? { ...i, cantidad: accion.cantidad } : i));
      return { ...estado, items };
    }
    case "eliminado":
      return { ...estado, items: estado.items.filter((i) => i.id !== accion.id) };
    case "vaciado":
      return { ...estado, items: [] };
    default:
      return estado;
  }
}

function totalCarrito(estado) {
  const total = estado.items.reduce((s, i) => s + i.precio * i.cantidad, 0);
  return Math.round(total * 100) / 100;
}
`,
    tests: [
      {
        name: "agregar dos veces el mismo producto",
        call: `(() => { let s = { items: [] }; const t = { id: "t", nombre: "Taza", precio: 8.5 }; s = carritoReducer(s, { type: "agregado", item: t }); s = carritoReducer(s, { type: "agregado", item: t }); return [s.items, totalCarrito(s)]; })()`,
        expected: [[{ id: "t", nombre: "Taza", precio: 8.5, cantidad: 2 }], 17],
      },
      {
        name: "cantidad a cero elimina",
        call: `carritoReducer({ items: [{ id: "a", nombre: "A", precio: 1, cantidad: 3 }, { id: "b", nombre: "B", precio: 2, cantidad: 1 }] }, { type: "cantidad_cambiada", id: "a", cantidad: 0 }).items.map(i => i.id)`,
        expected: ["b"],
      },
    ],
    hiddenTests: [
      {
        name: "no muta el estado anterior",
        call: `(() => { const s0 = { items: [{ id: "a", nombre: "A", precio: 1, cantidad: 1 }] }; const s1 = carritoReducer(s0, { type: "agregado", item: { id: "a", nombre: "A", precio: 1 } }); const s2 = carritoReducer(s1, { type: "agregado", item: { id: "b", nombre: "B", precio: 2 } }); return [s0.items[0].cantidad, s0.items.length, s1.items.length, s2.items.length, s0 !== s1]; })()`,
        expected: [1, 1, 1, 2, true],
      },
      {
        name: "acción desconocida devuelve la misma referencia",
        call: `(() => { const s = { items: [] }; return carritoReducer(s, { type: "otra_cosa" }) === s; })()`,
        expected: true,
      },
      {
        name: "cantidad_cambiada con id inexistente devuelve la misma referencia",
        call: `(() => { const s = { items: [{ id: "a", nombre: "A", precio: 1, cantidad: 1 }] }; return carritoReducer(s, { type: "cantidad_cambiada", id: "zzz", cantidad: 5 }) === s; })()`,
        expected: true,
      },
      {
        name: "cantidades negativas eliminan y vaciado limpia",
        call: `(() => { let s = { items: [{ id: "a", nombre: "A", precio: 1, cantidad: 2 }, { id: "b", nombre: "B", precio: 3, cantidad: 1 }] }; s = carritoReducer(s, { type: "cantidad_cambiada", id: "b", cantidad: -4 }); const tras = s.items.map(i => i.id); s = carritoReducer(s, { type: "vaciado" }); return [tras, s.items, totalCarrito(s)]; })()`,
        expected: [["a"], [], 0],
      },
      {
        name: "total con decimales redondeado",
        call: `totalCarrito({ items: [{ id: "a", nombre: "A", precio: 0.1, cantidad: 3 }, { id: "b", nombre: "B", precio: 19.99, cantidad: 2 }] })`,
        expected: 40.28,
      },
      {
        name: "conserva otras claves del estado",
        call: `carritoReducer({ items: [{ id: "a", nombre: "A", precio: 1, cantidad: 1 }], cupon: "VERANO" }, { type: "eliminado", id: "a" })`,
        expected: { items: [], cupon: "VERANO" },
      },
    ],
  },

  // ── 3) Validación de formulario ──
  {
    id: "react-validar-formulario-registro",
    skillId: "react",
    kind: "function",
    language: "javascript",
    title: "Validación de un formulario de registro",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "En un formulario controlado, los errores se **derivan** de los valores en cada render (`const errores = validarRegistro(valores)`) y la misma función se reutiliza en el servidor. Implementa `validarRegistro(valores)`, que recibe `{ usuario, email, clave, confirmacion }` (strings, que pueden faltar) y devuelve un objeto **solo con los campos que tienen error**, con estos mensajes exactos:",
      },
      {
        type: "list",
        items: [
          "`usuario`: tras `trim`, debe tener entre 3 y 20 caracteres y contener solo letras minúsculas `a-z`, dígitos o `_`. Si no: `\"Usuario inválido\"`.",
          "`email`: tras `trim`, debe tener exactamente una `@`, al menos un carácter antes, y después un dominio con al menos un punto que no esté ni al principio ni al final del dominio; sin espacios. Si no: `\"Email inválido\"`.",
          "`clave`: al menos 12 caracteres, con al menos una letra y al menos un dígito. Si es más corta: `\"Mínimo 12 caracteres\"`; si tiene la longitud pero le falta letra o dígito: `\"Usa letras y números\"`. No se recorta.",
          "`confirmacion`: debe ser igual a `clave`. Si no: `\"Las contraseñas no coinciden\"`.",
          "Un campo ausente se trata como string vacío. Si todo es válido devuelve `{}`.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `validarRegistro({ usuario: "ana_92", email: "ana@ejemplo.com", clave: "corta1", confirmacion: "otra" })
// → { clave: "Mínimo 12 caracteres", confirmacion: "Las contraseñas no coinciden" }`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Las letras con tilde o la `ñ` cuentan como letras para la contraseña (usa `\\p{L}` con la bandera `u`), pero no son válidas en el nombre de usuario.",
      },
    ],
    hints: [
      "Normaliza primero: `const v = { usuario: \"\", email: \"\", clave: \"\", confirmacion: \"\", ...valores }`.",
      "Para el email, separa por `@` y valida cada parte por separado en lugar de escribir una expresión regular enorme.",
    ],
    starterCode: `function validarRegistro(valores) {
  const errores = {};
  // tu código aquí
  return errores;
}
`,
    solution: `function emailValido(raw) {
  const email = raw.trim();
  if (/\\s/.test(email)) return false;
  const partes = email.split("@");
  if (partes.length !== 2) return false;
  const [local, dominio] = partes;
  if (local.length === 0) return false;
  const punto = dominio.indexOf(".");
  return punto > 0 && !dominio.endsWith(".");
}

function validarRegistro(valores) {
  const v = { usuario: "", email: "", clave: "", confirmacion: "", ...valores };
  const errores = {};
  if (!/^[a-z0-9_]{3,20}$/.test(v.usuario.trim())) errores.usuario = "Usuario inválido";
  if (!emailValido(v.email)) errores.email = "Email inválido";
  if (v.clave.length < 12) errores.clave = "Mínimo 12 caracteres";
  else if (!/\\p{L}/u.test(v.clave) || !/[0-9]/.test(v.clave)) errores.clave = "Usa letras y números";
  if (v.confirmacion !== v.clave) errores.confirmacion = "Las contraseñas no coinciden";
  return errores;
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `validarRegistro({ usuario: "ana_92", email: "ana@ejemplo.com", clave: "corta1", confirmacion: "otra" })`,
        expected: { clave: "Mínimo 12 caracteres", confirmacion: "Las contraseñas no coinciden" },
      },
      {
        name: "todo válido",
        call: `validarRegistro({ usuario: "  beto ", email: " beto@correo.es ", clave: "unaclavelarga7", confirmacion: "unaclavelarga7" })`,
        expected: {},
      },
    ],
    hiddenTests: [
      {
        name: "objeto vacío",
        call: `validarRegistro({})`,
        expected: { usuario: "Usuario inválido", email: "Email inválido", clave: "Mínimo 12 caracteres" },
      },
      {
        name: "clave larga sin dígitos y con tildes",
        call: `validarRegistro({ usuario: "caro", email: "c@x.io", clave: "contraseñalarga", confirmacion: "contraseñalarga" })`,
        expected: { clave: "Usa letras y números" },
      },
      {
        name: "clave con ñ y dígito es válida",
        call: `validarRegistro({ usuario: "dani_1", email: "d@a.b", clave: "ñandú2026ññññ", confirmacion: "ñandú2026ññññ" })`,
        expected: {},
      },
      {
        name: "emails inválidos variados",
        call: `["a@@b.com", "@b.com", "a@b", "a@.com", "a@b.", "a b@c.com", "a@b.com"].map(e => validarRegistro({ usuario: "eva", email: e, clave: "123456789abc", confirmacion: "123456789abc" }).email ?? "ok")`,
        expected: ["Email inválido", "Email inválido", "Email inválido", "Email inválido", "Email inválido", "Email inválido", "ok"],
      },
      {
        name: "usuarios en el límite",
        call: `["ab", "abc", "a".repeat(20), "a".repeat(21), "Ana", "josé", "x-y"].map(u => validarRegistro({ usuario: u, email: "a@b.co", clave: "123456789abc", confirmacion: "123456789abc" }).usuario ?? "ok")`,
        expected: ["Usuario inválido", "ok", "ok", "Usuario inválido", "Usuario inválido", "Usuario inválido", "Usuario inválido"],
      },
    ],
  },

  // ── 4) Reconciliación por key ──
  {
    id: "react-reconciliar-listas-por-key",
    skillId: "react",
    kind: "function",
    language: "javascript",
    title: "Reconciliación de listas por key",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Cuando una lista cambia, React compara los hijos por su `key` para decidir qué componentes **conserva** (con su estado), cuáles **monta** y cuáles **desmonta**. Implementa una versión simplificada: `reconciliar(prev, next)` recibe dos arrays de elementos `{ key, ... }` y devuelve:",
      },
      {
        type: "list",
        items: [
          "`montados`: keys de `next` que no estaban en `prev`, en el orden de `next`.",
          "`desmontados`: keys de `prev` que no están en `next`, en el orden de `prev`.",
          "`conservados`: keys presentes en ambos, en el orden de `next`.",
          "`movidos`: de los conservados, los que cambian de posición **relativa**. Recorre `next` llevando el mayor índice en `prev` visto hasta ahora entre los conservados (`ultimo`, inicial `-1`); si el índice en `prev` de un conservado es menor que `ultimo`, está movido; si no, `ultimo` pasa a ser su índice. (Es el algoritmo que usa React para minimizar movimientos en el DOM.)",
          "Si `next` contiene keys repetidas, o algún elemento sin `key` (`undefined` o `null`), devuelve `{ error: \"key duplicada: K\" }` con la primera repetida, o `{ error: \"falta key\" }`. Comprueba primero las ausentes y luego las duplicadas, recorriendo en orden.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `reconciliar(
  [{ key: "a" }, { key: "b" }, { key: "c" }],
  [{ key: "c" }, { key: "a" }, { key: "d" }]
)
// → { montados: ["d"], desmontados: ["b"], conservados: ["c", "a"], movidos: ["a"] }`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Las keys pueden ser strings o números; compáralas con igualdad estricta (`1` y `\"1\"` son distintas). Por eso usar el índice como key hace que React crea que todo se conserva aunque los datos se hayan reordenado.",
      },
    ],
    hints: [
      "Construye un `Map` de key → índice en `prev`; así cada búsqueda es O(1) y el algoritmo es O(n).",
      "Valida `next` antes de calcular nada con un `Set` de keys vistas.",
    ],
    starterCode: `function reconciliar(prev, next) {
  return { montados: [], desmontados: [], conservados: [], movidos: [] };
}
`,
    solution: `function reconciliar(prev, next) {
  for (const el of next) {
    if (el.key === undefined || el.key === null) return { error: "falta key" };
  }
  const vistas = new Set();
  for (const el of next) {
    if (vistas.has(el.key)) return { error: "key duplicada: " + el.key };
    vistas.add(el.key);
  }

  const indicePrev = new Map();
  prev.forEach((el, i) => {
    if (!indicePrev.has(el.key)) indicePrev.set(el.key, i);
  });

  const montados = [];
  const conservados = [];
  const movidos = [];
  let ultimo = -1;
  for (const el of next) {
    if (!indicePrev.has(el.key)) {
      montados.push(el.key);
      continue;
    }
    conservados.push(el.key);
    const i = indicePrev.get(el.key);
    if (i < ultimo) movidos.push(el.key);
    else ultimo = i;
  }
  const desmontados = prev.filter((el) => !vistas.has(el.key)).map((el) => el.key);
  return { montados, desmontados, conservados, movidos };
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `reconciliar([{ key: "a" }, { key: "b" }, { key: "c" }], [{ key: "c" }, { key: "a" }, { key: "d" }])`,
        expected: { montados: ["d"], desmontados: ["b"], conservados: ["c", "a"], movidos: ["a"] },
      },
      {
        name: "añadir al final no mueve nada",
        call: `reconciliar([{ key: 1 }, { key: 2 }], [{ key: 1 }, { key: 2 }, { key: 3 }])`,
        expected: { montados: [3], desmontados: [], conservados: [1, 2], movidos: [] },
      },
    ],
    hiddenTests: [
      {
        name: "listas vacías",
        call: `[reconciliar([], []), reconciliar([{ key: "x" }], [])]`,
        expected: [
          { montados: [], desmontados: [], conservados: [], movidos: [] },
          { montados: [], desmontados: ["x"], conservados: [], movidos: [] },
        ],
      },
      {
        name: "inversión completa",
        call: `reconciliar([{ key: "a" }, { key: "b" }, { key: "c" }, { key: "d" }], [{ key: "d" }, { key: "c" }, { key: "b" }, { key: "a" }]).movidos`,
        expected: ["c", "b", "a"],
      },
      {
        name: "key duplicada",
        call: `reconciliar([{ key: "a" }], [{ key: "a" }, { key: "b" }, { key: "a" }, { key: "b" }])`,
        expected: { error: "key duplicada: a" },
      },
      {
        name: "falta key tiene prioridad",
        call: `[reconciliar([], [{ key: "a" }, { key: "a" }, { id: 3 }]), reconciliar([], [{ key: null }])]`,
        expected: [{ error: "falta key" }, { error: "falta key" }],
      },
      {
        name: "número y string son keys distintas",
        call: `reconciliar([{ key: 1 }, { key: "2" }], [{ key: "1" }, { key: "2" }])`,
        expected: { montados: ["1"], desmontados: [1], conservados: ["2"], movidos: [] },
      },
      {
        name: "lista grande: mover el primero al final",
        call: `(() => { const prev = Array.from({ length: 1000 }, (_, i) => ({ key: "k" + i })); const next = [...prev.slice(1), prev[0]]; const r = reconciliar(prev, next); return [r.movidos, r.conservados.length, r.montados.length]; })()`,
        expected: [["k0"], 1000, 0],
      },
    ],
  },

  // ── 5) Hook de deshacer/rehacer ──
  {
    id: "react-hook-historial-deshacer-rehacer",
    skillId: "react",
    kind: "function",
    language: "javascript",
    title: "La lógica de un hook useHistorial (deshacer y rehacer)",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Un hook `useHistorial(inicial)` para un editor suele ser un `useReducer` con un reducer puro. Implementa ese reducer: `historialReducer(estado, accion)`, con estado `{ pasado: [], presente, futuro: [], limite }`, y `crearHistorial(inicial, limite = 100)` que devuelve el estado inicial.",
      },
      {
        type: "list",
        items: [
          "`{ type: \"set\", valor }`: si `valor` es **igual** (`Object.is`) a `presente`, devuelve el mismo estado (misma referencia). Si no, mueve `presente` al final de `pasado`, pone `valor` como `presente` y vacía `futuro`. Si `pasado` supera `limite`, descarta los más antiguos.",
          "`{ type: \"deshacer\" }`: si `pasado` está vacío devuelve el mismo estado. Si no, el último de `pasado` pasa a `presente` y el `presente` anterior se coloca al **principio** de `futuro`.",
          "`{ type: \"rehacer\" }`: lo simétrico con `futuro` (toma el primero de `futuro`, empuja `presente` al final de `pasado`). Sin futuro, mismo estado.",
          "`{ type: \"reiniciar\", valor }`: historial nuevo con ese valor, conservando `limite`.",
          "Acción desconocida: mismo estado. Nunca mutes los arrays del estado anterior.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `let h = crearHistorial("");
h = historialReducer(h, { type: "set", valor: "H" });
h = historialReducer(h, { type: "set", valor: "Ho" });
h = historialReducer(h, { type: "deshacer" });
// h → { pasado: [""], presente: "H", futuro: ["Ho"], limite: 100 }`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Devolver la misma referencia cuando nada cambia no es un detalle: `useReducer` usa `Object.is` para decidir si re-renderiza, así que evitas renders inútiles.",
      },
    ],
    hints: [
      "`pasado.slice(0, -1)` y `pasado.at(-1)` te dan el pasado sin el último y el último, sin mutar.",
      "Para el límite: `nuevoPasado.length > limite ? nuevoPasado.slice(nuevoPasado.length - limite) : nuevoPasado`.",
    ],
    starterCode: `function crearHistorial(inicial, limite = 100) {
  return { pasado: [], presente: inicial, futuro: [], limite };
}

function historialReducer(estado, accion) {
  // tu código aquí
  return estado;
}
`,
    solution: `function crearHistorial(inicial, limite = 100) {
  return { pasado: [], presente: inicial, futuro: [], limite };
}

function historialReducer(estado, accion) {
  const { pasado, presente, futuro, limite } = estado;
  switch (accion.type) {
    case "set": {
      if (Object.is(accion.valor, presente)) return estado;
      let nuevoPasado = [...pasado, presente];
      if (nuevoPasado.length > limite) nuevoPasado = nuevoPasado.slice(nuevoPasado.length - limite);
      return { pasado: nuevoPasado, presente: accion.valor, futuro: [], limite };
    }
    case "deshacer": {
      if (pasado.length === 0) return estado;
      return { pasado: pasado.slice(0, -1), presente: pasado[pasado.length - 1], futuro: [presente, ...futuro], limite };
    }
    case "rehacer": {
      if (futuro.length === 0) return estado;
      return { pasado: [...pasado, presente], presente: futuro[0], futuro: futuro.slice(1), limite };
    }
    case "reiniciar":
      return crearHistorial(accion.valor, limite);
    default:
      return estado;
  }
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `(() => { let h = crearHistorial(""); h = historialReducer(h, { type: "set", valor: "H" }); h = historialReducer(h, { type: "set", valor: "Ho" }); return historialReducer(h, { type: "deshacer" }); })()`,
        expected: { pasado: [""], presente: "H", futuro: ["Ho"], limite: 100 },
      },
      {
        name: "deshacer y rehacer vuelven al mismo punto",
        call: `(() => { let h = crearHistorial(0); for (const v of [1, 2, 3]) h = historialReducer(h, { type: "set", valor: v }); h = historialReducer(h, { type: "deshacer" }); h = historialReducer(h, { type: "deshacer" }); h = historialReducer(h, { type: "rehacer" }); return h; })()`,
        expected: { pasado: [0, 1], presente: 2, futuro: [3], limite: 100 },
      },
    ],
    hiddenTests: [
      {
        name: "set tras deshacer descarta el futuro",
        call: `(() => { let h = crearHistorial("a"); h = historialReducer(h, { type: "set", valor: "b" }); h = historialReducer(h, { type: "deshacer" }); h = historialReducer(h, { type: "set", valor: "c" }); return h; })()`,
        expected: { pasado: ["a"], presente: "c", futuro: [], limite: 100 },
      },
      {
        name: "sin cambios devuelve la misma referencia",
        call: `(() => { const h = crearHistorial(5); return [historialReducer(h, { type: "set", valor: 5 }) === h, historialReducer(h, { type: "deshacer" }) === h, historialReducer(h, { type: "rehacer" }) === h, historialReducer(h, { type: "zzz" }) === h]; })()`,
        expected: [true, true, true, true],
      },
      {
        name: "respeta el límite",
        call: `(() => { let h = crearHistorial(0, 3); for (let i = 1; i <= 10; i++) h = historialReducer(h, { type: "set", valor: i }); return h; })()`,
        expected: { pasado: [7, 8, 9], presente: 10, futuro: [], limite: 3 },
      },
      {
        name: "no muta el estado anterior",
        call: `(() => { let h0 = crearHistorial("x"); const h1 = historialReducer(h0, { type: "set", valor: "y" }); const h2 = historialReducer(h1, { type: "deshacer" }); historialReducer(h2, { type: "rehacer" }); return [h0.pasado.length, h1.pasado, h1.futuro, h2.futuro]; })()`,
        expected: [0, ["x"], [], ["y"]],
      },
      {
        name: "reiniciar conserva el límite",
        call: `(() => { let h = crearHistorial(1, 7); h = historialReducer(h, { type: "set", valor: 2 }); return historialReducer(h, { type: "reiniciar", valor: 9 }); })()`,
        expected: { pasado: [], presente: 9, futuro: [], limite: 7 },
      },
    ],
  },
];

export default exercises;
