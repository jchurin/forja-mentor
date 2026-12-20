import type { Exercise } from "../exercise-types";

// Conversación de prueba para recortar historial (cada 4 caracteres ≈ 1 token).
const H = `[{role:"system",content:"reglas"},{role:"user",content:"aaaa"},{role:"assistant",content:"bbbbbbbb"},{role:"user",content:"cccc"},{role:"assistant",content:"dddddddd"},{role:"user",content:"eeee"}]`;

// Herramientas de prueba para atender pedidos de herramientas.
const T = `{
  estado_pedido: { parametros: { pedidoId: "string" }, requeridos: ["pedidoId"], ejecutar: (i) => ({ id: i.pedidoId, estado: "en camino" }) },
  sumar: { parametros: { a: "number", b: "number" }, requeridos: ["a", "b"], ejecutar: (i) => i.a + i.b },
  fallar: { parametros: {}, requeridos: [], ejecutar: () => { throw new Error("base caída"); } }
}`;
const uso = (bloques: string) => `{ stop_reason: "tool_use", content: [${bloques}] }`;

const exercises: Exercise[] = [
  // ── 1) Costo de un pedido ──
  {
    id: "llm-apps-estimar-costo",
    skillId: "llm-apps",
    kind: "function",
    language: "javascript",
    title: "Estimar el costo de un pedido",
    difficulty: 1,
    minutes: 10,
    prompt: [
      { type: "p", text: "Las APIs de modelos devuelven en cada respuesta cuántos tokens usaste. Implementa `estimarCosto(uso, precio)` que calcule el costo en dólares de un pedido." },
      { type: "list", items: [
        "`uso` tiene `input_tokens` y `output_tokens`. Si alguno falta, cuenta como 0.",
        "`precio` tiene `entradaPorMillon` y `salidaPorMillon`: dólares por cada millón de tokens.",
        "Devuelve un número (sin redondear).",
      ] },
      { type: "code", lang: "javascript", code: `estimarCosto({ input_tokens: 2000, output_tokens: 500 }, { entradaPorMillon: 3, salidaPorMillon: 15 })
// → 0.0135   (0.006 de entrada + 0.0075 de salida)` },
      { type: "callout", tone: "info", text: "Los precios del ejemplo son inventados: los reales se consultan en la página de cada proveedor." },
    ],
    hints: ["Divide los tokens por 1.000.000 y multiplica por el precio correspondiente.", "Usa `?? 0` para los campos que pueden faltar."],
    starterCode: `function estimarCosto(uso, precio) {
  // tu código aquí
  return 0;
}
`,
    solution: `function estimarCosto(uso, precio) {
  const entrada = ((uso.input_tokens ?? 0) / 1_000_000) * precio.entradaPorMillon;
  const salida = ((uso.output_tokens ?? 0) / 1_000_000) * precio.salidaPorMillon;
  return entrada + salida;
}
`,
    tests: [
      { name: "ejemplo del enunciado", call: `estimarCosto({ input_tokens: 2000, output_tokens: 500 }, { entradaPorMillon: 3, salidaPorMillon: 15 })`, expected: 0.0135 },
      { name: "sin tokens", call: `estimarCosto({ input_tokens: 0, output_tokens: 0 }, { entradaPorMillon: 3, salidaPorMillon: 15 })`, expected: 0 },
    ],
    hiddenTests: [
      { name: "un millón de cada uno", call: `estimarCosto({ input_tokens: 1000000, output_tokens: 1000000 }, { entradaPorMillon: 1, salidaPorMillon: 5 })`, expected: 6 },
      { name: "solo salida (no confundir precios)", call: `estimarCosto({ input_tokens: 0, output_tokens: 1000 }, { entradaPorMillon: 1, salidaPorMillon: 4 })`, expected: 0.004 },
      { name: "falta output_tokens", call: `estimarCosto({ input_tokens: 500000 }, { entradaPorMillon: 2, salidaPorMillon: 10 })`, expected: 1 },
      { name: "pocos tokens", call: `estimarCosto({ input_tokens: 1, output_tokens: 1 }, { entradaPorMillon: 3, salidaPorMillon: 15 })`, expected: 0.000018 },
    ],
  },

  // ── 2) Recortar historial ──
  {
    id: "llm-apps-recortar-historial",
    skillId: "llm-apps",
    kind: "function",
    language: "javascript",
    title: "Recortar el historial de una conversación",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "El modelo no recuerda nada entre llamadas, así que tu backend reenvía el historial en cada turno. Implementa `recortarHistorial(mensajes, maxTokens)` para que el pedido no supere un presupuesto de tokens." },
      { type: "list", ordered: true, items: [
        "Estima los tokens de cada mensaje con `estimarTokens` (ya incluida): `Math.ceil(content.length / 4)`.",
        "Si el primer mensaje tiene rol `system`, siempre se conserva y sus tokens cuentan en el presupuesto.",
        "Del resto, conserva los **más recientes** que entren: recorre desde el último hacia atrás y detente en el primero que no entre (no te saltes ningún mensaje).",
        "Si el primer mensaje conservado (después del sistema) no es de rol `user`, descártalo, y repite hasta que lo sea.",
        "Devuelve un array nuevo en el orden original, sin modificar `mensajes`.",
      ] },
      { type: "code", lang: "javascript", code: `recortarHistorial([
  { role: "system", content: "reglas" },      // 2 tokens
  { role: "user", content: "aaaa" },          // 1
  { role: "assistant", content: "bbbbbbbb" }, // 2
  { role: "user", content: "cccc" },          // 1
], 4)
// → [system "reglas", user "cccc"]  (el assistant quedaría primero: se descarta)` },
    ],
    hints: ["Separa el mensaje de sistema del resto antes de empezar.", "Recorre con un `for` desde el final y usa `unshift` o invierte al terminar."],
    starterCode: `function estimarTokens(m) {
  return Math.ceil(m.content.length / 4);
}

function recortarHistorial(mensajes, maxTokens) {
  // tu código aquí
  return mensajes;
}
`,
    solution: `function estimarTokens(m) {
  return Math.ceil(m.content.length / 4);
}

function recortarHistorial(mensajes, maxTokens) {
  const tieneSistema = mensajes[0]?.role === "system";
  const sistema = tieneSistema ? [mensajes[0]] : [];
  const resto = tieneSistema ? mensajes.slice(1) : mensajes.slice();
  let restante = maxTokens - sistema.reduce((s, m) => s + estimarTokens(m), 0);
  const recientes = [];
  for (let i = resto.length - 1; i >= 0; i--) {
    const t = estimarTokens(resto[i]);
    if (t > restante) break;
    restante -= t;
    recientes.unshift(resto[i]);
  }
  while (recientes.length && recientes[0].role !== "user") recientes.shift();
  return [...sistema, ...recientes];
}
`,
    tests: [
      { name: "todo entra", call: `recortarHistorial(${H}, 20).map((m) => m.content)`, expected: ["reglas", "aaaa", "bbbbbbbb", "cccc", "dddddddd", "eeee"] },
      { name: "recorta los más viejos", call: `recortarHistorial(${H}, 6).map((m) => m.content)`, expected: ["reglas", "cccc", "dddddddd", "eeee"] },
    ],
    hiddenTests: [
      { name: "descarta un assistant al comienzo", call: `recortarHistorial(${H}, 5).map((m) => m.content)`, expected: ["reglas", "eeee"] },
      { name: "no saltea mensajes largos", call: `recortarHistorial([{role:"system",content:"reglas"},{role:"user",content:"aaaa"},{role:"assistant",content:"x".repeat(40)},{role:"user",content:"cccc"}], 4).map((m) => m.content)`, expected: ["reglas", "cccc"] },
      { name: "sin mensaje de sistema", call: `recortarHistorial(${H}.slice(1), 3).map((m) => m.content)`, expected: ["eeee"] },
      { name: "presupuesto mínimo: queda el sistema", call: `recortarHistorial(${H}, 1).map((m) => m.content)`, expected: ["reglas"] },
      { name: "no modifica la entrada", call: `(() => { const a = ${H}; recortarHistorial(a, 3); return a.length; })()`, expected: 6 },
    ],
  },

  // ── 3) Validar la respuesta JSON ──
  {
    id: "llm-apps-validar-respuesta-json",
    skillId: "llm-apps",
    kind: "function",
    language: "javascript",
    title: "Validar la respuesta JSON del modelo",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "Le pediste al modelo que analice una reseña y responda en JSON. Implementa `validarResena(texto)` que extraiga el JSON y lo valide antes de que tu app lo use." },
      { type: "list", ordered: true, items: [
        "El JSON puede venir rodeado de texto o dentro de un bloque de código: toma desde la primera `{` hasta la última `}`. Si no hay o no se puede parsear: `{ ok: false, campo: \"json\" }`.",
        "`sentimiento`: \"positivo\", \"negativo\" o \"neutro\". Si no: `campo: \"sentimiento\"`.",
        "`puntaje`: número entero de 1 a 5 (no un texto). Si no: `campo: \"puntaje\"`.",
        "`temas`: array de hasta 5 strings. Si no: `campo: \"temas\"`.",
        "Ningún otro campo. Si hay alguno: `campo: \"extra\"`.",
      ] },
      { type: "p", text: "Revisa en ese orden y devuelve el primer error. Si todo está bien, devuelve `{ ok: true, datos }` con los tres campos." },
      { type: "code", lang: "javascript", code: `validarResena('¡Claro! {"sentimiento":"positivo","puntaje":5,"temas":["envío"]}')
// → { ok: true, datos: { sentimiento: "positivo", puntaje: 5, temas: ["envío"] } }
validarResena('{"sentimiento":"positivo","puntaje":"5","temas":[]}')
// → { ok: false, campo: "puntaje" }` },
    ],
    hints: ["`indexOf(\"{\")` y `lastIndexOf(\"}\")` te dan el recorte.", "`Number.isInteger` distingue 4 de 4.5 y de \"4\"."],
    starterCode: `function validarResena(texto) {
  const datos = JSON.parse(texto);
  // tu código aquí
  return { ok: true, datos };
}
`,
    solution: `function validarResena(texto) {
  const i = texto.indexOf("{");
  const j = texto.lastIndexOf("}");
  if (i < 0 || j < i) return { ok: false, campo: "json" };
  let d;
  try { d = JSON.parse(texto.slice(i, j + 1)); } catch { return { ok: false, campo: "json" }; }
  if (d === null || typeof d !== "object" || Array.isArray(d)) return { ok: false, campo: "json" };
  if (!["positivo", "negativo", "neutro"].includes(d.sentimiento)) return { ok: false, campo: "sentimiento" };
  if (!Number.isInteger(d.puntaje) || d.puntaje < 1 || d.puntaje > 5) return { ok: false, campo: "puntaje" };
  if (!Array.isArray(d.temas) || d.temas.length > 5 || d.temas.some((t) => typeof t !== "string")) return { ok: false, campo: "temas" };
  if (Object.keys(d).some((k) => !["sentimiento", "puntaje", "temas"].includes(k))) return { ok: false, campo: "extra" };
  return { ok: true, datos: { sentimiento: d.sentimiento, puntaje: d.puntaje, temas: d.temas } };
}
`,
    tests: [
      { name: "JSON limpio", call: `validarResena('{"sentimiento":"negativo","puntaje":2,"temas":["demora","embalaje"]}')`, expected: { ok: true, datos: { sentimiento: "negativo", puntaje: 2, temas: ["demora", "embalaje"] } } },
      { name: "con texto alrededor", call: `validarResena('¡Claro! Aquí tienes: {"sentimiento":"positivo","puntaje":5,"temas":["envío"]} Espero que sirva.')`, expected: { ok: true, datos: { sentimiento: "positivo", puntaje: 5, temas: ["envío"] } } },
      { name: "sentimiento fuera de la lista", call: `validarResena('{"sentimiento":"muy bueno","puntaje":5,"temas":[]}')`, expected: { ok: false, campo: "sentimiento" } },
    ],
    hiddenTests: [
      { name: "puntaje como texto", call: `validarResena('{"sentimiento":"positivo","puntaje":"4","temas":[]}')`, expected: { ok: false, campo: "puntaje" } },
      { name: "sin JSON (rechazo del modelo)", call: `validarResena('Lo siento, no puedo analizar esa reseña.')`, expected: { ok: false, campo: "json" } },
      { name: "bloque de código", call: "validarResena('```json\\n{\"sentimiento\":\"neutro\",\"puntaje\":3,\"temas\":[]}\\n```')", expected: { ok: true, datos: { sentimiento: "neutro", puntaje: 3, temas: [] } } },
      { name: "campo extra", call: `validarResena('{"sentimiento":"neutro","puntaje":3,"temas":[],"comentario":"ok"}')`, expected: { ok: false, campo: "extra" } },
      { name: "orden de los errores y temas inválidos", call: `[validarResena('{"sentimiento":"x","puntaje":9,"temas":[]}').campo, validarResena('{"sentimiento":"neutro","puntaje":3,"temas":["a",2]}').campo, validarResena('{"sentimiento":"neutro","puntaje":4.5,"temas":[]}').campo]`, expected: ["sentimiento", "temas", "puntaje"] },
    ],
  },

  // ── 4) Reintentos ──
  {
    id: "llm-apps-reintentos-con-espera",
    skillId: "llm-apps",
    kind: "function",
    language: "javascript",
    title: "Planificar reintentos con espera exponencial",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "Simula la política de reintentos de tu cliente de API. Implementa `planificarReintentos(respuestas, opciones)`: `respuestas[i]` es lo que devuelve el intento número `i` (`{ status, retryAfter? }`, con `retryAfter` en segundos)." },
      { type: "list", items: [
        "Estado 200–299: termina con `resultado: \"ok\"`.",
        "Reintentables: 408, 429, 500, 502, 503, 504 y 529. Cualquier otro error termina con `\"error\"`.",
        "Si es reintentable y todavía no hiciste `opciones.maxReintentos` reintentos, espera y vuelve a intentar. Si ya los hiciste: `\"agotado\"`.",
        "Espera: `retryAfter * 1000` si viene; si no, `min(maxMs, baseMs * 2^n)`, donde `n` es la cantidad de reintentos ya hechos.",
      ] },
      { type: "p", text: "Devuelve `{ resultado, intentos, esperas }`: cuántos intentos hiciste y la lista de esperas en milisegundos. En producción agregarías un poco de azar a la espera; aquí no, para que el resultado sea predecible." },
      { type: "code", lang: "javascript", code: `planificarReintentos([{ status: 503 }, { status: 503 }, { status: 200 }], { maxReintentos: 3, baseMs: 1000, maxMs: 30000 })
// → { resultado: "ok", intentos: 3, esperas: [1000, 2000] }` },
    ],
    hints: ["Recorre `respuestas` con un índice; el índice es también la cantidad de reintentos hechos.", "Un `Set` con los estados reintentables simplifica la condición."],
    starterCode: `function planificarReintentos(respuestas, opciones) {
  // tu código aquí
  return { resultado: "ok", intentos: 1, esperas: [] };
}
`,
    solution: `const REINTENTABLES = new Set([408, 429, 500, 502, 503, 504, 529]);

function planificarReintentos(respuestas, opciones) {
  const esperas = [];
  for (let i = 0; i < respuestas.length; i++) {
    const r = respuestas[i];
    const intentos = i + 1;
    if (r.status >= 200 && r.status < 300) return { resultado: "ok", intentos, esperas };
    if (!REINTENTABLES.has(r.status)) return { resultado: "error", intentos, esperas };
    if (i >= opciones.maxReintentos) return { resultado: "agotado", intentos, esperas };
    esperas.push(r.retryAfter != null ? r.retryAfter * 1000 : Math.min(opciones.maxMs, opciones.baseMs * 2 ** i));
  }
  return { resultado: "agotado", intentos: respuestas.length, esperas };
}
`,
    tests: [
      { name: "éxito al primer intento", call: `planificarReintentos([{ status: 200 }], { maxReintentos: 3, baseMs: 1000, maxMs: 30000 })`, expected: { resultado: "ok", intentos: 1, esperas: [] } },
      { name: "dos 503 y luego éxito", call: `planificarReintentos([{ status: 503 }, { status: 503 }, { status: 200 }], { maxReintentos: 3, baseMs: 1000, maxMs: 30000 })`, expected: { resultado: "ok", intentos: 3, esperas: [1000, 2000] } },
    ],
    hiddenTests: [
      { name: "400 no se reintenta", call: `planificarReintentos([{ status: 400 }, { status: 200 }], { maxReintentos: 3, baseMs: 1000, maxMs: 30000 })`, expected: { resultado: "error", intentos: 1, esperas: [] } },
      { name: "respeta retryAfter", call: `planificarReintentos([{ status: 429, retryAfter: 5 }, { status: 200 }], { maxReintentos: 3, baseMs: 1000, maxMs: 30000 })`, expected: { resultado: "ok", intentos: 2, esperas: [5000] } },
      { name: "espera con tope", call: `planificarReintentos([{ status: 500 }, { status: 500 }, { status: 500 }, { status: 500 }, { status: 200 }], { maxReintentos: 5, baseMs: 1000, maxMs: 3000 })`, expected: { resultado: "ok", intentos: 5, esperas: [1000, 2000, 3000, 3000] } },
      { name: "se agotan los reintentos", call: `planificarReintentos([{ status: 503 }, { status: 503 }, { status: 503 }, { status: 200 }], { maxReintentos: 2, baseMs: 500, maxMs: 30000 })`, expected: { resultado: "agotado", intentos: 3, esperas: [500, 1000] } },
      { name: "error definitivo después de reintentar", call: `planificarReintentos([{ status: 529 }, { status: 401 }], { maxReintentos: 3, baseMs: 1000, maxMs: 30000 })`, expected: { resultado: "error", intentos: 2, esperas: [1000] } },
    ],
  },

  // ── 5) Leer un stream SSE ──
  {
    id: "llm-apps-leer-stream-sse",
    skillId: "llm-apps",
    kind: "function",
    language: "javascript",
    title: "Juntar una respuesta en streaming",
    difficulty: 3,
    minutes: 20,
    prompt: [
      { type: "p", text: "Una respuesta en streaming llega como texto en formato SSE, partido en trozos arbitrarios por la red. Implementa `leerStream(trozos)`, que recibe esos trozos en orden y devuelve `{ texto, motivo, completa }`." },
      { type: "list", items: [
        "Las líneas terminan en `\\n` o `\\r\\n`. Un trozo puede cortar una línea por la mitad, y la última línea puede no tener salto final.",
        "Solo importan las líneas que empiezan con `data:` (seguido opcionalmente de un espacio) y luego un JSON. Ignora el resto (`event: ...`, `: ping`, líneas vacías).",
        "`{\"type\":\"text_delta\",\"text\":...}`: agrega el texto. `{\"type\":\"message_stop\",\"stop_reason\":...}`: guarda el motivo y marca `completa: true`.",
        "`{\"type\":\"error\",...}`: deja de procesar y devuelve lo acumulado con `motivo: \"error\"` y `completa: false`.",
        "Si nunca llega `message_stop`, `motivo` es `null` y `completa` es `false`.",
      ] },
      { type: "code", lang: "javascript", code: `leerStream([
  'data: {"type":"text_delta","text":"Ho',
  'la"}\\n\\ndata: {"type":"message_stop","stop_reason":"end_turn"}\\n\\n',
])
// → { texto: "Hola", motivo: "end_turn", completa: true }` },
    ],
    hints: ["Junta todo en un buffer y sepáralo por líneas; o procesa trozo a trozo guardando la línea incompleta.", "Para `\\r\\n`, quita un `\\r` final de cada línea."],
    starterCode: `function leerStream(trozos) {
  let texto = "";
  for (const t of trozos) {
    // ¿y si el trozo corta un evento por la mitad?
    const evento = JSON.parse(t.replace("data: ", ""));
    if (evento.type === "text_delta") texto += evento.text;
  }
  return { texto, motivo: null, completa: false };
}
`,
    solution: `function leerStream(trozos) {
  let texto = "", motivo = null, completa = false, pendiente = "";
  const procesar = (linea) => {
    linea = linea.replace(/\\r$/, "");
    if (!linea.startsWith("data:")) return true;
    const ev = JSON.parse(linea.slice(5).replace(/^ /, ""));
    if (ev.type === "text_delta") texto += ev.text;
    else if (ev.type === "message_stop") { motivo = ev.stop_reason; completa = true; }
    else if (ev.type === "error") { motivo = "error"; completa = false; return false; }
    return true;
  };
  for (const t of trozos) {
    pendiente += t;
    const lineas = pendiente.split("\\n");
    pendiente = lineas.pop();
    for (const l of lineas) if (!procesar(l)) return { texto, motivo, completa };
  }
  if (pendiente) procesar(pendiente);
  return { texto, motivo, completa };
}
`,
    tests: [
      { name: "eventos completos", call: String.raw`leerStream(['data: {"type":"text_delta","text":"Hola"}\n\n', 'data: {"type":"text_delta","text":" mundo"}\n\n', 'data: {"type":"message_stop","stop_reason":"end_turn"}\n\n'])`, expected: { texto: "Hola mundo", motivo: "end_turn", completa: true } },
      { name: "sin evento final", call: String.raw`leerStream(['data: {"type":"text_delta","text":"Los clientes"}\n\n'])`, expected: { texto: "Los clientes", motivo: null, completa: false } },
    ],
    hiddenTests: [
      { name: "evento partido entre trozos", call: String.raw`leerStream(['data: {"type":"text_de', 'lta","text":"Ho', 'la"}\n', '\ndata: {"type":"message_stop","stop_reason":"max_tokens"}\n\n'])`, expected: { texto: "Hola", motivo: "max_tokens", completa: true } },
      { name: "ignora event:, ping y vacías", call: String.raw`leerStream(['event: message_start\ndata: {"type":"message_start"}\n\n: ping\n\nevent: delta\ndata: {"type":"text_delta","text":"OK"}\n\n', 'data: {"type":"message_stop","stop_reason":"end_turn"}\n\n'])`, expected: { texto: "OK", motivo: "end_turn", completa: true } },
      { name: "error a mitad del stream", call: String.raw`leerStream(['data: {"type":"text_delta","text":"Parcial"}\n\ndata: {"type":"error","message":"sobrecarga"}\n\n', 'data: {"type":"text_delta","text":" ignorado"}\n\n'])`, expected: { texto: "Parcial", motivo: "error", completa: false } },
      { name: "CRLF y data: sin espacio", call: String.raw`leerStream(['data:{"type":"text_delta","text":"a"}\r\n\r\ndata: {"type":"text_delta","text":"b"}\r\n\r\n', 'data:{"type":"message_stop","stop_reason":"end_turn"}\r\n'])`, expected: { texto: "ab", motivo: "end_turn", completa: true } },
      { name: "última línea sin salto final", call: String.raw`leerStream(['data: {"type":"text_delta","text":"x"}\n\ndata: {"type":"message_stop","stop_reason":"end_turn"}'])`, expected: { texto: "x", motivo: "end_turn", completa: true } },
    ],
  },

  // ── 6) Atender pedidos de herramientas ──
  {
    id: "llm-apps-ejecutar-herramienta",
    skillId: "llm-apps",
    kind: "function",
    language: "javascript",
    title: "Atender los pedidos de herramientas del modelo",
    difficulty: 3,
    minutes: 25,
    prompt: [
      { type: "p", text: "El modelo respondió pidiendo usar herramientas. Implementa `atenderHerramientas(respuesta, herramientas)`, que valide y ejecute cada pedido y devuelva los bloques de resultado para el siguiente mensaje." },
      { type: "list", items: [
        "Si `respuesta.stop_reason` no es `\"tool_use\"`, devuelve `[]`.",
        "Por cada bloque de `respuesta.content` con `type: \"tool_use\"` (en orden; ignora los de texto), devuelve un bloque `{ type: \"tool_result\", tool_use_id, content }`.",
        "`herramientas[nombre]` tiene `parametros` (nombre → `\"string\"`, `\"number\"` o `\"boolean\"`), `requeridos` y `ejecutar(input)`.",
        "Éxito: `content` es `JSON.stringify` de lo que devuelve `ejecutar`. Sin `is_error`.",
      ] },
      { type: "p", text: "Si algo falla, el bloque lleva además `is_error: true` y `content` con el primer problema, revisando en este orden:" },
      { type: "list", ordered: true, items: [
        "Nombre que no existe: `\"Herramienta desconocida: <nombre>\"`.",
        "Requerido ausente (en el orden de `requeridos`): `\"Falta el parámetro: <p>\"`.",
        "Por cada clave de `input`, en su orden: si no está en `parametros`, `\"Parámetro no permitido: <p>\"`; si su tipo no coincide (`typeof`), `\"Tipo inválido en: <p>\"`.",
        "Si `ejecutar` lanza un error: `\"Error al ejecutar: <mensaje del error>\"`.",
      ] },
      { type: "code", lang: "javascript", code: `atenderHerramientas(
  { stop_reason: "tool_use", content: [{ type: "tool_use", id: "t1", name: "sumar", input: { a: 2, b: 3 } }] },
  { sumar: { parametros: { a: "number", b: "number" }, requeridos: ["a", "b"], ejecutar: (i) => i.a + i.b } },
)
// → [{ type: "tool_result", tool_use_id: "t1", content: "5" }]` },
      { type: "callout", tone: "warning", text: "Es la misma idea de la lección: el modelo propone parámetros, pero tu código los valida antes de ejecutar nada." },
    ],
    hints: ["Escribe una función `validar(bloque)` que devuelva el mensaje de error o `null`.", "Envuelve `ejecutar` en `try/catch` y usa `err.message`."],
    starterCode: `function atenderHerramientas(respuesta, herramientas) {
  return respuesta.content
    .filter((b) => b.type === "tool_use")
    .map((b) => ({
      type: "tool_result",
      tool_use_id: b.id,
      content: JSON.stringify(herramientas[b.name].ejecutar(b.input)),
    }));
}
`,
    solution: `function atenderHerramientas(respuesta, herramientas) {
  if (respuesta.stop_reason !== "tool_use") return [];
  const error = (id, content) => ({ type: "tool_result", tool_use_id: id, is_error: true, content });
  return respuesta.content
    .filter((b) => b.type === "tool_use")
    .map((b) => {
      const h = Object.hasOwn(herramientas, b.name) ? herramientas[b.name] : undefined;
      if (!h) return error(b.id, "Herramienta desconocida: " + b.name);
      const input = b.input ?? {};
      for (const p of h.requeridos) if (!(p in input)) return error(b.id, "Falta el parámetro: " + p);
      for (const [k, v] of Object.entries(input)) {
        if (!Object.hasOwn(h.parametros, k)) return error(b.id, "Parámetro no permitido: " + k);
        if (typeof v !== h.parametros[k]) return error(b.id, "Tipo inválido en: " + k);
      }
      try {
        return { type: "tool_result", tool_use_id: b.id, content: JSON.stringify(h.ejecutar(input)) };
      } catch (e) {
        return error(b.id, "Error al ejecutar: " + e.message);
      }
    });
}
`,
    tests: [
      { name: "una herramienta con éxito", call: `atenderHerramientas(${uso(`{ type: "tool_use", id: "t1", name: "estado_pedido", input: { pedidoId: "4821" } }`)}, ${T})`, expected: [{ type: "tool_result", tool_use_id: "t1", content: "{\"id\":\"4821\",\"estado\":\"en camino\"}" }] },
      { name: "no pidió herramientas", call: `atenderHerramientas({ stop_reason: "end_turn", content: [{ type: "text", text: "Hola" }] }, ${T})`, expected: [] },
    ],
    hiddenTests: [
      { name: "herramienta desconocida", call: `atenderHerramientas(${uso(`{ type: "tool_use", id: "t2", name: "borrar_todo", input: {} }`)}, ${T})`, expected: [{ type: "tool_result", tool_use_id: "t2", is_error: true, content: "Herramienta desconocida: borrar_todo" }] },
      { name: "falta un requerido y tipo inválido", call: `atenderHerramientas(${uso(`{ type: "tool_use", id: "a", name: "sumar", input: { a: 1 } }, { type: "tool_use", id: "b", name: "sumar", input: { a: 1, b: "2" } }`)}, ${T}).map((r) => r.content)`, expected: ["Falta el parámetro: b", "Tipo inválido en: b"] },
      { name: "parámetro no permitido", call: `atenderHerramientas(${uso(`{ type: "tool_use", id: "c", name: "estado_pedido", input: { pedidoId: "1", usuarioId: "otro" } }`)}, ${T})`, expected: [{ type: "tool_result", tool_use_id: "c", is_error: true, content: "Parámetro no permitido: usuarioId" }] },
      { name: "la herramienta lanza un error", call: `atenderHerramientas(${uso(`{ type: "tool_use", id: "d", name: "fallar", input: {} }`)}, ${T})`, expected: [{ type: "tool_result", tool_use_id: "d", is_error: true, content: "Error al ejecutar: base caída" }] },
      { name: "varias llamadas mezcladas con texto", call: `atenderHerramientas(${uso(`{ type: "text", text: "Reviso..." }, { type: "tool_use", id: "x", name: "sumar", input: { a: 2, b: 3 } }, { type: "tool_use", id: "y", name: "estado_pedido", input: { pedidoId: "7" } }`)}, ${T}).map((r) => [r.tool_use_id, r.content, r.is_error ?? false])`, expected: [["x", "5", false], ["y", "{\"id\":\"7\",\"estado\":\"en camino\"}", false]] },
    ],
  },
];

export default exercises;
