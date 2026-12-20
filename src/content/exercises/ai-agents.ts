import type { Exercise } from "../exercise-types";

/*
 * Ejercicios de Agentes de IA. No hay red ni APIs reales: el "modelo" es una función que los tests
 * escriben a mano (devuelve la siguiente acción según los mensajes). Así se practica la lógica que
 * rodea al modelo, que es justamente el código que escribe quien construye un agente.
 */
const exercises: Exercise[] = [
  // ── 1) El ciclo básico ──
  {
    id: "ai-agents-ciclo-basico",
    skillId: "ai-agents",
    kind: "function",
    language: "javascript",
    title: "Tu primer ciclo de agente",
    difficulty: 1,
    minutes: 15,
    prompt: [
      { type: "p", text: "Implementa `runAgent(model, tools, task, maxSteps)`, el ciclo de un agente: le pasas los mensajes al modelo, si pide una herramienta la ejecutas y le devuelves el resultado, y repites hasta que dé una respuesta final o se acaben los pasos." },
      { type: "p", text: "El modelo es una función simulada: `model(messages)` devuelve `{ type: \"final\", text }` o `{ type: \"tool_call\", name, args }`. `tools` es un objeto `{ nombre: (args) => string }`." },
      { type: "list", items: [
        "Empieza con `messages = [{ role: \"user\", content: task }]`.",
        "Cada llamada a `model` cuenta como un paso. Haz como máximo `maxSteps` llamadas.",
        "Si pide una herramienta: agrega `{ role: \"assistant\", toolCall: { name, args } }`, ejecútala y agrega `{ role: \"tool\", name, content: resultado }`.",
        "Si la herramienta no existe, no la ejecutes: agrega el mensaje `tool` con `content: \"Error: herramienta desconocida: <nombre>\"` y sigue.",
        "Final: devuelve `{ status: \"ok\", answer: text, steps }`. Sin pasos: `{ status: \"max_steps\", answer: null, steps: maxSteps }`.",
      ] },
      { type: "code", lang: "javascript", code: `const model = (msgs) => msgs.length === 1
  ? { type: "tool_call", name: "clima", args: { ciudad: "Lima" } }
  : { type: "final", text: "En Lima: " + msgs[msgs.length - 1].content };
runAgent(model, { clima: (a) => "19 °C" }, "¿Qué clima hace?", 5);
// → { status: "ok", answer: "En Lima: 19 °C", steps: 2 }` },
      { type: "callout", tone: "tip", text: "Pasa al modelo el mismo array `messages` que vas llenando: así \"ve\" lo que pasó en los pasos anteriores." },
    ],
    hints: [
      "Un `for (let step = 1; step <= maxSteps; step++)` deja contado el número de pasos.",
      "Comprueba si existe la herramienta con `typeof tools[name] === \"function\"`.",
    ],
    starterCode: `function runAgent(model, tools, task, maxSteps) {
  const messages = [{ role: "user", content: task }];
  // tu código aquí
  return { status: "max_steps", answer: null, steps: 0 };
}
`,
    solution: `function runAgent(model, tools, task, maxSteps) {
  const messages = [{ role: "user", content: task }];
  for (let step = 1; step <= maxSteps; step++) {
    const r = model(messages);
    if (r.type === "final") return { status: "ok", answer: r.text, steps: step };
    messages.push({ role: "assistant", toolCall: { name: r.name, args: r.args } });
    const tool = tools[r.name];
    const content = typeof tool === "function" ? tool(r.args) : "Error: herramienta desconocida: " + r.name;
    messages.push({ role: "tool", name: r.name, content });
  }
  return { status: "max_steps", answer: null, steps: maxSteps };
}
`,
    tests: [
      {
        name: "una herramienta y respuesta final",
        call: `runAgent((m) => m.length === 1 ? { type: "tool_call", name: "clima", args: { ciudad: "Lima" } } : { type: "final", text: "En Lima: " + m[m.length - 1].content }, { clima: (a) => "19 °C" }, "¿Qué clima hace?", 5)`,
        expected: { status: "ok", answer: "En Lima: 19 °C", steps: 2 },
      },
      {
        name: "respuesta directa sin herramientas",
        call: `runAgent(() => ({ type: "final", text: "Hola" }), {}, "Saluda", 3)`,
        expected: { status: "ok", answer: "Hola", steps: 1 },
      },
    ],
    hiddenTests: [
      {
        name: "corta al llegar a maxSteps",
        call: `(() => { let calls = 0; const r = runAgent(() => { calls++; return { type: "tool_call", name: "eco", args: {} }; }, { eco: () => "x" }, "t", 4); return [r, calls]; })()`,
        expected: [{ status: "max_steps", answer: null, steps: 4 }, 4],
      },
      {
        name: "herramienta desconocida no rompe el ciclo",
        call: `runAgent((m) => m.length === 1 ? { type: "tool_call", name: "borrar", args: {} } : { type: "final", text: m[m.length - 1].content }, {}, "t", 3)`,
        expected: { status: "ok", answer: "Error: herramienta desconocida: borrar", steps: 2 },
      },
      {
        name: "los argumentos llegan a la herramienta",
        call: `runAgent((m) => m.length < 5 ? { type: "tool_call", name: "doble", args: { n: m.length } } : { type: "final", text: m.filter((x) => x.role === "tool").map((x) => x.content).join(",") }, { doble: (a) => String(a.n * 2) }, "t", 10)`,
        expected: { status: "ok", answer: "2,6", steps: 3 },
      },
      {
        name: "registra el pedido del asistente antes del resultado",
        call: `runAgent((m) => m.length === 1 ? { type: "tool_call", name: "hora", args: { tz: "UTC" } } : { type: "final", text: JSON.stringify(m.slice(1)) }, { hora: () => "12:00" }, "t", 3).answer`,
        expected: JSON.stringify([{ role: "assistant", toolCall: { name: "hora", args: { tz: "UTC" } } }, { role: "tool", name: "hora", content: "12:00" }]),
      },
    ],
  },

  // ── 2) Validar los argumentos de una herramienta ──
  {
    id: "ai-agents-validar-argumentos",
    skillId: "ai-agents",
    kind: "function",
    language: "javascript",
    title: "Validar los argumentos que pide el modelo",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "El modelo a veces inventa campos, se olvida de uno obligatorio o manda un número como texto. Antes de ejecutar una herramienta, valida sus argumentos y devuelve errores que el modelo pueda entender para corregirse." },
      { type: "p", text: "Implementa `validateArgs(schema, args)`. El esquema es un subconjunto de JSON Schema: `{ type: \"object\", properties: { campo: { type, enum? } }, required: [...] }`. Los tipos posibles son `string`, `number`, `integer` y `boolean`. Devuelve un array de mensajes (vacío si todo está bien), en este orden:" },
      { type: "list", ordered: true, items: [
        "Por cada campo de `required` (en su orden) que falte en `args`: `falta \"campo\"`.",
        "Por cada clave de `args` (en su orden) que no esté en `properties`: `\"campo\" no está permitido`.",
        "Si el tipo no coincide: `\"campo\" debe ser <tipo>`. `integer` exige un entero; `number`, un número finito.",
        "Si el tipo coincide pero hay `enum` y el valor no está: `\"campo\" debe ser uno de: a, b, c`.",
      ] },
      { type: "code", lang: "javascript", code: `const schema = { type: "object",
  properties: { ciudad: { type: "string" }, dias: { type: "integer" } },
  required: ["ciudad"] };
validateArgs(schema, { dias: "3", pais: "PE" });
// → ['falta "ciudad"', '"dias" debe ser integer', '"pais" no está permitido']` },
      { type: "callout", tone: "info", text: "Fíjate en el ejemplo: los errores de las claves de `args` salen en el orden en que aparecen las claves (`dias` antes que `pais`)." },
    ],
    hints: [
      "Recorre `Object.keys(args)` una sola vez y decide para cada clave qué error corresponde.",
      "`typeof NaN` es \"number\": usa `Number.isFinite` y `Number.isInteger`.",
    ],
    starterCode: `function validateArgs(schema, args) {
  const errors = [];
  // tu código aquí
  return errors;
}
`,
    solution: `function validateArgs(schema, args) {
  const errors = [];
  const props = schema.properties || {};
  for (const field of schema.required || []) {
    if (!(field in args)) errors.push('falta "' + field + '"');
  }
  const okType = (t, v) =>
    t === "string" ? typeof v === "string"
    : t === "boolean" ? typeof v === "boolean"
    : t === "integer" ? Number.isInteger(v)
    : t === "number" ? typeof v === "number" && Number.isFinite(v)
    : false;
  for (const key of Object.keys(args)) {
    const spec = props[key];
    if (!spec) { errors.push('"' + key + '" no está permitido'); continue; }
    if (!okType(spec.type, args[key])) { errors.push('"' + key + '" debe ser ' + spec.type); continue; }
    if (spec.enum && !spec.enum.includes(args[key])) errors.push('"' + key + '" debe ser uno de: ' + spec.enum.join(", "));
  }
  return errors;
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `validateArgs({ type: "object", properties: { ciudad: { type: "string" }, dias: { type: "integer" } }, required: ["ciudad"] }, { dias: "3", pais: "PE" })`,
        expected: ['falta "ciudad"', '"dias" debe ser integer', '"pais" no está permitido'],
      },
      {
        name: "argumentos válidos",
        call: `validateArgs({ type: "object", properties: { ciudad: { type: "string" }, dias: { type: "integer" } }, required: ["ciudad"] }, { ciudad: "Quito", dias: 2 })`,
        expected: [],
      },
    ],
    hiddenTests: [
      {
        name: "enum",
        call: `validateArgs({ type: "object", properties: { moneda: { type: "string", enum: ["ARS", "CLP", "MXN"] } }, required: ["moneda"] }, { moneda: "usd" })`,
        expected: ['"moneda" debe ser uno de: ARS, CLP, MXN'],
      },
      {
        name: "integer rechaza decimales; number acepta",
        call: `validateArgs({ type: "object", properties: { cantidad: { type: "integer" }, precio: { type: "number" } }, required: [] }, { cantidad: 1.5, precio: 1.5 })`,
        expected: ['"cantidad" debe ser integer'],
      },
      {
        name: "NaN no es number",
        call: `validateArgs({ type: "object", properties: { precio: { type: "number" } }, required: ["precio"] }, { precio: NaN })`,
        expected: ['"precio" debe ser number'],
      },
      {
        name: "boolean estricto y varios faltantes en orden",
        call: `validateArgs({ type: "object", properties: { a: { type: "string" }, b: { type: "string" }, urgente: { type: "boolean" } }, required: ["b", "a"] }, { urgente: "true" })`,
        expected: ['falta "b"', 'falta "a"', '"urgente" debe ser boolean'],
      },
      {
        name: "tipo incorrecto no agrega también el error de enum",
        call: `validateArgs({ type: "object", properties: { nivel: { type: "integer", enum: [1, 2, 3] } }, required: [] }, { nivel: "2" })`,
        expected: ['"nivel" debe ser integer'],
      },
    ],
  },

  // ── 3) Recortar el historial ──
  {
    id: "ai-agents-recortar-contexto",
    skillId: "ai-agents",
    kind: "function",
    language: "javascript",
    title: "Recortar el historial para que entre en el contexto",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "En tareas largas, el historial del agente crece hasta no entrar en la ventana de contexto del modelo. Implementa `trimHistory(messages, maxTokens)` que devuelva un historial que entre en el presupuesto, sin perder la tarea original." },
      { type: "p", text: "Estima los tokens de cada mensaje como `Math.ceil(content.length / 4)` (es una aproximación; en producción se usa el contador del proveedor)." },
      { type: "list", items: [
        "Si todo entra (suma ≤ `maxTokens`), devuelve los mensajes tal cual.",
        "Si no, conserva siempre `messages[0]` (la tarea) y, después, la mayor cantidad posible de mensajes **finales consecutivos** que entren junto con él.",
        "Un mensaje `tool` sin su pedido `assistant` justo antes queda huérfano y confunde al modelo: si el primer mensaje conservado después de la tarea es `tool`, quítalo también.",
        "No modifiques el array original.",
      ] },
      { type: "code", lang: "javascript", code: `trimHistory([
  { role: "user", content: "aaaaaaaa" },      // 2 tokens
  { role: "assistant", content: "bbbbbbbb" }, // 2
  { role: "tool", content: "cccccccc" },      // 2
  { role: "assistant", content: "dddd" },     // 1
], 5);
// entran la tarea + los 2 últimos, pero el primero de ellos es "tool": se quita
// → [{ role: "user", ... }, { role: "assistant", content: "dddd" }]` },
    ],
    hints: [
      "Recorre desde el final hacia atrás sumando tokens y detente en el primero que no entra.",
      "Después revisa el primer mensaje que conservaste.",
    ],
    starterCode: `function trimHistory(messages, maxTokens) {
  const tokens = (m) => Math.ceil(m.content.length / 4);
  // tu código aquí
  return messages;
}
`,
    solution: `function trimHistory(messages, maxTokens) {
  const tokens = (m) => Math.ceil(m.content.length / 4);
  const total = messages.reduce((s, m) => s + tokens(m), 0);
  if (total <= maxTokens || messages.length === 0) return messages.slice();
  let used = tokens(messages[0]);
  let start = messages.length;
  while (start > 1 && used + tokens(messages[start - 1]) <= maxTokens) {
    start--;
    used += tokens(messages[start]);
  }
  if (start < messages.length && messages[start].role === "tool") start++;
  return [messages[0], ...messages.slice(start)];
}
`,
    tests: [
      {
        name: "todo entra",
        call: `trimHistory([{ role: "user", content: "hola" }, { role: "assistant", content: "qué tal" }], 100)`,
        expected: [{ role: "user", content: "hola" }, { role: "assistant", content: "qué tal" }],
      },
      {
        name: "ejemplo del enunciado",
        call: `trimHistory([{ role: "user", content: "aaaaaaaa" }, { role: "assistant", content: "bbbbbbbb" }, { role: "tool", content: "cccccccc" }, { role: "assistant", content: "dddd" }], 5).map((m) => m.content)`,
        expected: ["aaaaaaaa", "dddd"],
      },
    ],
    hiddenTests: [
      {
        name: "los mensajes conservados son consecutivos",
        call: `trimHistory([{ role: "user", content: "tttt" }, { role: "assistant", content: "x".repeat(4) }, { role: "assistant", content: "y".repeat(40) }, { role: "assistant", content: "z".repeat(8) }], 4).map((m) => m.content)`,
        expected: ["tttt", "zzzzzzzz"],
      },
      {
        name: "no quita un tool que tiene su pedido",
        call: `trimHistory([{ role: "user", content: "tttt" }, { role: "tool", content: "o".repeat(40) }, { role: "assistant", content: "pp" }, { role: "tool", content: "rr" }], 3).map((m) => m.role)`,
        expected: ["user", "assistant", "tool"],
      },
      {
        name: "solo entra la tarea",
        call: `trimHistory([{ role: "user", content: "t".repeat(16) }, { role: "assistant", content: "a".repeat(20) }], 4).length`,
        expected: 1,
      },
      {
        name: "no muta la entrada",
        call: `(() => { const m = [{ role: "user", content: "tttt" }, { role: "assistant", content: "a".repeat(40) }, { role: "assistant", content: "b" }]; trimHistory(m, 2); return m.length; })()`,
        expected: 3,
      },
    ],
  },

  // ── 4) Reintentos con espera exponencial ──
  {
    id: "ai-agents-reintentos",
    skillId: "ai-agents",
    kind: "function",
    language: "javascript",
    title: "Reintentar solo lo que vale la pena",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "Dentro del ciclo, las llamadas al modelo y a las herramientas fallan a veces. Algunos errores se arreglan esperando (transitorios, límite de uso); otros no se arreglan nunca (permanentes) y reintentar solo gasta dinero." },
      { type: "p", text: "Implementa `callWithRetry(fn, opts)` con `opts = { maxAttempts, baseDelayMs, maxDelayMs }`. `fn(intento)` (el intento empieza en 1) devuelve `{ ok: true, value }` o `{ ok: false, error: { type, retryAfterMs? } }`, donde `type` es `\"transient\"`, `\"rate_limit\"` o `\"permanent\"`." },
      { type: "list", items: [
        "`permanent`: no reintentes; termina en ese intento.",
        "Antes del reintento n (tras fallar el intento n), la espera es `min(baseDelayMs * 2^(n-1), maxDelayMs)`.",
        "`rate_limit` con `retryAfterMs`: espera el mayor entre ese valor y la espera calculada.",
        "No esperes de verdad: anota cada espera en `waits`.",
        "Devuelve `{ ok, value }` o `{ ok, error }`, más `attempts` (intentos hechos) y `waits` (array de esperas).",
      ] },
      { type: "code", lang: "javascript", code: `// falla dos veces de forma transitoria y después funciona
callWithRetry((n) => n < 3 ? { ok: false, error: { type: "transient" } } : { ok: true, value: "listo" },
  { maxAttempts: 5, baseDelayMs: 100, maxDelayMs: 1000 });
// → { ok: true, value: "listo", attempts: 3, waits: [100, 200] }` },
      { type: "callout", tone: "warning", text: "Después del último intento no hay espera: no tiene sentido esperar si ya no vas a reintentar." },
    ],
    hints: ["`2 ** (n - 1)` calcula la potencia.", "Arma el objeto de salida en un solo lugar para no olvidarte de `attempts` y `waits`."],
    starterCode: `function callWithRetry(fn, opts) {
  const waits = [];
  // tu código aquí
  const r = fn(1);
  return { ...r, attempts: 1, waits };
}
`,
    solution: `function callWithRetry(fn, opts) {
  const { maxAttempts, baseDelayMs, maxDelayMs } = opts;
  const waits = [];
  let last = null;
  for (let n = 1; n <= maxAttempts; n++) {
    const r = fn(n);
    if (r.ok) return { ok: true, value: r.value, attempts: n, waits };
    last = r.error;
    if (r.error.type === "permanent" || n === maxAttempts) return { ok: false, error: r.error, attempts: n, waits };
    let wait = Math.min(baseDelayMs * 2 ** (n - 1), maxDelayMs);
    if (r.error.type === "rate_limit" && typeof r.error.retryAfterMs === "number") wait = Math.max(wait, r.error.retryAfterMs);
    waits.push(wait);
  }
  return { ok: false, error: last, attempts: maxAttempts, waits };
}
`,
    tests: [
      {
        name: "funciona al tercer intento",
        call: `callWithRetry((n) => n < 3 ? { ok: false, error: { type: "transient" } } : { ok: true, value: "listo" }, { maxAttempts: 5, baseDelayMs: 100, maxDelayMs: 1000 })`,
        expected: { ok: true, value: "listo", attempts: 3, waits: [100, 200] },
      },
      {
        name: "error permanente: no reintenta",
        call: `callWithRetry(() => ({ ok: false, error: { type: "permanent" } }), { maxAttempts: 5, baseDelayMs: 100, maxDelayMs: 1000 })`,
        expected: { ok: false, error: { type: "permanent" }, attempts: 1, waits: [] },
      },
    ],
    hiddenTests: [
      {
        name: "se agota sin espera final y respeta el tope",
        call: `callWithRetry(() => ({ ok: false, error: { type: "transient" } }), { maxAttempts: 5, baseDelayMs: 300, maxDelayMs: 1000 })`,
        expected: { ok: false, error: { type: "transient" }, attempts: 5, waits: [300, 600, 1000, 1000] },
      },
      {
        name: "rate_limit usa retryAfterMs si es mayor",
        call: `callWithRetry((n) => n === 1 ? { ok: false, error: { type: "rate_limit", retryAfterMs: 5000 } } : n === 2 ? { ok: false, error: { type: "rate_limit", retryAfterMs: 10 } } : { ok: true, value: 1 }, { maxAttempts: 4, baseDelayMs: 100, maxDelayMs: 1000 }).waits`,
        expected: [5000, 200],
      },
      {
        name: "permanente después de transitorios",
        call: `(() => { let calls = 0; const r = callWithRetry((n) => { calls++; return n === 1 ? { ok: false, error: { type: "transient" } } : { ok: false, error: { type: "permanent" } }; }, { maxAttempts: 6, baseDelayMs: 50, maxDelayMs: 1000 }); return [r.attempts, r.waits, calls]; })()`,
        expected: [2, [50], 2],
      },
      {
        name: "un solo intento permitido",
        call: `callWithRetry(() => ({ ok: false, error: { type: "transient" } }), { maxAttempts: 1, baseDelayMs: 100, maxDelayMs: 1000 })`,
        expected: { ok: false, error: { type: "transient" }, attempts: 1, waits: [] },
      },
    ],
  },

  // ── 5) Control de permisos con datos no confiables ──
  {
    id: "ai-agents-control-de-permisos",
    skillId: "ai-agents",
    kind: "function",
    language: "javascript",
    title: "Un guardián de permisos para el agente",
    difficulty: 2,
    minutes: 25,
    prompt: [
      { type: "p", text: "Tu agente de soporte puede leer pedidos, leer correos de clientes, escribir notas y emitir reembolsos. Las decisiones de seguridad no las toma el modelo: las toma tu código, antes de ejecutar cada herramienta." },
      { type: "p", text: "Implementa `reviewCalls(calls, policy, approvals)`. `calls` es la lista de pedidos de herramientas en orden (`{ name, args }`). `policy` es `{ autoApproveWrites, tools: { nombre: { risk, untrusted? } } }` con `risk` igual a `\"read\"`, `\"write\"` o `\"irreversible\"`. Devuelve un array con `\"allow\"`, `\"ask\"` (pedir confirmación a una persona) o `\"deny\"` por cada pedido:" },
      { type: "list", ordered: true, items: [
        "Herramienta que no está en `policy.tools`: `deny`.",
        "`read`: `allow`. Si además tiene `untrusted: true` (trae texto escrito por terceros), desde ese momento el agente queda **contaminado**.",
        "`write`: `allow` si `autoApproveWrites` es `true` y el agente no está contaminado; si no, `ask`.",
        "`irreversible`: `allow` solo si hay en `approvals` una aprobación `{ name, args }` sin usar con el mismo nombre y los mismos argumentos (compara con `JSON.stringify`). Cada aprobación sirve una sola vez. Si no hay: `ask`.",
      ] },
      { type: "code", lang: "javascript", code: `const policy = { autoApproveWrites: true, tools: {
  leerPedido: { risk: "read" }, leerCorreo: { risk: "read", untrusted: true },
  escribirNota: { risk: "write" }, reembolsar: { risk: "irreversible" } } };
reviewCalls([{ name: "escribirNota", args: {} }, { name: "leerCorreo", args: {} },
  { name: "escribirNota", args: {} }], policy, []);
// → ["allow", "allow", "ask"]  (después de leer el correo, escribir pide confirmación)` },
      { type: "callout", tone: "info", text: "La contaminación modela la defensa contra la inyección de prompts: después de leer texto que no controlas, cualquier acción con efectos pasa por una persona." },
    ],
    hints: ["Lleva dos estados mientras recorres: `tainted` y qué aprobaciones ya se usaron.", "Para consumir una aprobación, guarda su índice en un `Set`."],
    starterCode: `function reviewCalls(calls, policy, approvals) {
  return calls.map((call) => {
    // tu código aquí
    return "allow";
  });
}
`,
    solution: `function reviewCalls(calls, policy, approvals) {
  let tainted = false;
  const used = new Set();
  return calls.map((call) => {
    const spec = policy.tools[call.name];
    if (!spec) return "deny";
    if (spec.risk === "read") {
      if (spec.untrusted) tainted = true;
      return "allow";
    }
    if (spec.risk === "write") return policy.autoApproveWrites && !tainted ? "allow" : "ask";
    if (spec.risk === "irreversible") {
      const key = JSON.stringify(call.args);
      const i = approvals.findIndex((a, idx) => !used.has(idx) && a.name === call.name && JSON.stringify(a.args) === key);
      if (i === -1) return "ask";
      used.add(i);
      return "allow";
    }
    return "deny";
  });
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `reviewCalls([{ name: "escribirNota", args: {} }, { name: "leerCorreo", args: {} }, { name: "escribirNota", args: {} }], { autoApproveWrites: true, tools: { leerPedido: { risk: "read" }, leerCorreo: { risk: "read", untrusted: true }, escribirNota: { risk: "write" }, reembolsar: { risk: "irreversible" } } }, [])`,
        expected: ["allow", "allow", "ask"],
      },
      {
        name: "herramienta desconocida y reembolso sin aprobación",
        call: `reviewCalls([{ name: "borrarCliente", args: { id: 7 } }, { name: "reembolsar", args: { pedido: 12 } }], { autoApproveWrites: true, tools: { reembolsar: { risk: "irreversible" } } }, [])`,
        expected: ["deny", "ask"],
      },
    ],
    hiddenTests: [
      {
        name: "la aprobación sirve una sola vez",
        call: `reviewCalls([{ name: "reembolsar", args: { pedido: 12 } }, { name: "reembolsar", args: { pedido: 12 } }], { autoApproveWrites: false, tools: { reembolsar: { risk: "irreversible" } } }, [{ name: "reembolsar", args: { pedido: 12 } }])`,
        expected: ["allow", "ask"],
      },
      {
        name: "la aprobación no vale para otros argumentos",
        call: `reviewCalls([{ name: "reembolsar", args: { pedido: 99 } }], { autoApproveWrites: true, tools: { reembolsar: { risk: "irreversible" } } }, [{ name: "reembolsar", args: { pedido: 12 } }])`,
        expected: ["ask"],
      },
      {
        name: "sin autoaprobación, escribir siempre pregunta",
        call: `reviewCalls([{ name: "leerPedido", args: {} }, { name: "escribirNota", args: {} }], { autoApproveWrites: false, tools: { leerPedido: { risk: "read" }, escribirNota: { risk: "write" } } }, [])`,
        expected: ["allow", "ask"],
      },
      {
        name: "leer datos propios no contamina",
        call: `reviewCalls([{ name: "leerPedido", args: {} }, { name: "escribirNota", args: {} }, { name: "leerCorreo", args: {} }, { name: "leerPedido", args: {} }, { name: "escribirNota", args: {} }], { autoApproveWrites: true, tools: { leerPedido: { risk: "read" }, leerCorreo: { risk: "read", untrusted: true }, escribirNota: { risk: "write" } } }, [])`,
        expected: ["allow", "allow", "allow", "allow", "ask"],
      },
      {
        name: "un pedido denegado no consume aprobaciones",
        call: `reviewCalls([{ name: "otra", args: { pedido: 1 } }, { name: "reembolsar", args: { pedido: 1 } }], { autoApproveWrites: true, tools: { reembolsar: { risk: "irreversible" } } }, [{ name: "reembolsar", args: { pedido: 1 } }])`,
        expected: ["deny", "allow"],
      },
    ],
  },

  // ── 6) Un agente con presupuesto y frenos ──
  {
    id: "ai-agents-agente-con-presupuesto",
    skillId: "ai-agents",
    kind: "function",
    language: "javascript",
    title: "Un agente con presupuesto y frenos",
    difficulty: 3,
    minutes: 35,
    prompt: [
      { type: "p", text: "Un agente en producción no puede correr para siempre ni gastar sin límite. Implementa `runAgent(model, tools, task, budget)`, un ciclo como el del primer ejercicio pero con frenos." },
      { type: "p", text: "`model(messages)` devuelve `{ type: \"final\", text, tokens }` o `{ type: \"tool_call\", name, args, tokens }`, donde `tokens` es lo que costó esa llamada. `budget = { maxSteps, maxTokens, maxErrorsInARow }`. Las herramientas pueden lanzar excepciones." },
      { type: "list", ordered: true, items: [
        "Cada llamada al modelo es un paso; suma sus `tokens`. Si al sumar se supera `maxTokens`, termina con `budget_tokens` (sin ejecutar nada más).",
        "Si es final: termina con `ok` y `answer: text`.",
        "Si el modelo pide la **misma** herramienta con los **mismos** argumentos (`JSON.stringify`) por tercera vez seguida, termina con `loop` sin ejecutarla.",
        "Ejecuta la herramienta (agrega los mensajes `assistant` y `tool` como en el ejercicio 1). Si no existe o lanza, el `content` es `\"Error: \" + mensaje` (para la inexistente: `\"Error: herramienta desconocida: <nombre>\"`) y cuenta un error seguido; si funciona, el contador vuelve a 0.",
        "Si los errores seguidos llegan a `maxErrorsInARow`, termina con `too_many_errors`. Si se acaban los pasos: `max_steps`.",
      ] },
      { type: "p", text: "Devuelve siempre `{ status, answer, steps, tokens, toolCalls }`: `answer` es `null` salvo en `ok`, y `toolCalls` lista los nombres de las herramientas que **se ejecutaron o intentaron** (no las frenadas por `loop`)." },
      { type: "code", lang: "javascript", code: `const model = (m) => m.length === 1
  ? { type: "tool_call", name: "buscar", args: { q: "vuelos" }, tokens: 50 }
  : { type: "final", text: "Encontré 3 vuelos", tokens: 30 };
runAgent(model, { buscar: () => "3 resultados" }, "t", { maxSteps: 5, maxTokens: 1000, maxErrorsInARow: 2 });
// → { status: "ok", answer: "Encontré 3 vuelos", steps: 2, tokens: 80, toolCalls: ["buscar"] }` },
      { type: "callout", tone: "tip", text: "Para detectar el bucle, guarda la clave de la última llamada (`name` + argumentos) y cuántas veces seguidas apareció." },
    ],
    hints: [
      "Escribe una función `end(status, answer)` que arme el resultado con los contadores actuales.",
      "El orden de los chequeos importa: tokens, final, bucle, ejecución, errores.",
    ],
    starterCode: `function runAgent(model, tools, task, budget) {
  const messages = [{ role: "user", content: task }];
  let steps = 0, tokens = 0;
  const toolCalls = [];
  // tu código aquí
  return { status: "max_steps", answer: null, steps, tokens, toolCalls };
}
`,
    solution: `function runAgent(model, tools, task, budget) {
  const messages = [{ role: "user", content: task }];
  let steps = 0, tokens = 0, errorsInARow = 0, lastKey = null, repeats = 0;
  const toolCalls = [];
  const end = (status, answer) => ({ status, answer, steps, tokens, toolCalls });
  while (steps < budget.maxSteps) {
    const r = model(messages);
    steps++;
    tokens += r.tokens || 0;
    if (tokens > budget.maxTokens) return end("budget_tokens", null);
    if (r.type === "final") return end("ok", r.text);
    const key = r.name + ":" + JSON.stringify(r.args);
    repeats = key === lastKey ? repeats + 1 : 1;
    lastKey = key;
    if (repeats >= 3) return end("loop", null);
    toolCalls.push(r.name);
    messages.push({ role: "assistant", toolCall: { name: r.name, args: r.args } });
    let content;
    const tool = tools[r.name];
    if (typeof tool !== "function") { content = "Error: herramienta desconocida: " + r.name; errorsInARow++; }
    else {
      try { content = String(tool(r.args)); errorsInARow = 0; }
      catch (e) { content = "Error: " + (e && e.message ? e.message : String(e)); errorsInARow++; }
    }
    messages.push({ role: "tool", name: r.name, content });
    if (errorsInARow >= budget.maxErrorsInARow) return end("too_many_errors", null);
  }
  return end("max_steps", null);
}
`,
    tests: [
      {
        name: "camino feliz",
        call: `runAgent((m) => m.length === 1 ? { type: "tool_call", name: "buscar", args: { q: "vuelos" }, tokens: 50 } : { type: "final", text: "Encontré 3 vuelos", tokens: 30 }, { buscar: () => "3 resultados" }, "t", { maxSteps: 5, maxTokens: 1000, maxErrorsInARow: 2 })`,
        expected: { status: "ok", answer: "Encontré 3 vuelos", steps: 2, tokens: 80, toolCalls: ["buscar"] },
      },
      {
        name: "detecta un bucle",
        call: `runAgent(() => ({ type: "tool_call", name: "buscar", args: { q: "x" }, tokens: 10 }), { buscar: () => "nada" }, "t", { maxSteps: 10, maxTokens: 1000, maxErrorsInARow: 3 })`,
        expected: { status: "loop", answer: null, steps: 3, tokens: 30, toolCalls: ["buscar", "buscar"] },
      },
    ],
    hiddenTests: [
      {
        name: "corta por tokens sin ejecutar la herramienta",
        call: `(() => { let ran = 0; const r = runAgent((m) => ({ type: "tool_call", name: "t", args: { n: m.length }, tokens: 400 }), { t: () => { ran++; return "ok"; } }, "x", { maxSteps: 10, maxTokens: 1000, maxErrorsInARow: 3 }); return [r, ran]; })()`,
        expected: [{ status: "budget_tokens", answer: null, steps: 3, tokens: 1200, toolCalls: ["t", "t"] }, 2],
      },
      {
        name: "errores seguidos: excepciones y herramienta desconocida",
        call: `runAgent((m) => ({ type: "tool_call", name: m.length === 1 ? "pagar" : "cobrar", args: {}, tokens: 1 }), { pagar: () => { throw new Error("tarjeta rechazada"); } }, "x", { maxSteps: 10, maxTokens: 100, maxErrorsInARow: 2 })`,
        expected: { status: "too_many_errors", answer: null, steps: 2, tokens: 2, toolCalls: ["pagar", "cobrar"] },
      },
      {
        name: "un éxito reinicia el contador de errores y el modelo ve el error",
        call: `runAgent((m) => { const tools = m.filter((x) => x.role === "tool"); if (tools.length === 3) return { type: "final", text: tools.map((x) => x.content).join(" | "), tokens: 1 }; return { type: "tool_call", name: ["falla", "ok", "falla"][tools.length], args: { i: tools.length }, tokens: 1 }; }, { falla: () => { throw new Error("timeout"); }, ok: () => "bien" }, "x", { maxSteps: 10, maxTokens: 100, maxErrorsInARow: 2 })`,
        expected: { status: "ok", answer: "Error: timeout | bien | Error: timeout", steps: 4, tokens: 4, toolCalls: ["falla", "ok", "falla"] },
      },
      {
        name: "misma herramienta con otros argumentos no es bucle",
        call: `runAgent((m) => m.length < 9 ? { type: "tool_call", name: "pagina", args: { n: m.length }, tokens: 1 } : { type: "final", text: "fin", tokens: 1 }, { pagina: (a) => "p" + a.n }, "x", { maxSteps: 3, maxTokens: 100, maxErrorsInARow: 2 })`,
        expected: { status: "max_steps", answer: null, steps: 3, tokens: 3, toolCalls: ["pagina", "pagina", "pagina"] },
      },
      {
        name: "repetición no consecutiva no es bucle",
        call: `runAgent((m) => { const n = m.filter((x) => x.role === "tool").length; if (n === 4) return { type: "final", text: "ok", tokens: 1 }; return { type: "tool_call", name: n % 2 ? "b" : "a", args: {}, tokens: 1 }; }, { a: () => "A", b: () => "B" }, "x", { maxSteps: 10, maxTokens: 100, maxErrorsInARow: 2 }).status`,
        expected: "ok",
      },
    ],
  },
];

export default exercises;
