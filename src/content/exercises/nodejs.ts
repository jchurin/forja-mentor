import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  {
    id: "nodejs-parsear-argumentos-cli",
    skillId: "nodejs",
    kind: "function",
    language: "javascript",
    title: "Parsear argumentos de línea de comandos",
    difficulty: 1,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "Toda herramienta de línea de comandos en Node empieza leyendo `process.argv.slice(2)`. Node incluye `util.parseArgs` para esto, pero implementar un parser sencillo te obliga a entender las convenciones POSIX que siguen casi todas las CLI. Aquí no hay `process`: recibirás directamente el array de argumentos.",
      },
      {
        type: "p",
        text: "Implementa `parseArgs(argv)`, que recibe un array de strings y devuelve `{ flags, positionals }` siguiendo estas reglas, en este orden:",
      },
      {
        type: "list",
        items: [
          "`--` termina el parseo: todos los argumentos que vienen después son posicionales, aunque empiecen por guion.",
          "`--clave=valor` asigna el string `valor` a `flags.clave`. Divide solo por el **primer** `=`; el valor puede contener más.",
          "`--no-clave` asigna `false` a `flags.clave`.",
          "`--clave` asigna `true` a `flags.clave`.",
          "`-abc` (un guion y una o más letras) asigna `true` a `a`, `b` y `c`. Un `-` solo es posicional.",
          "Cualquier otro argumento es posicional y se conserva en orden. Si una clave se repite, gana la última.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `parseArgs(["build", "--watch", "--port=8080", "-vf", "--no-color"])
// → { flags: { watch: true, port: "8080", v: true, f: true, color: false },
//     positionals: ["build"] }`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Los valores siempre son strings, igual que en `util.parseArgs`: convertir `\"8080\"` a número es responsabilidad de quien valida la configuración.",
      },
    ],
    hints: [
      "Recorre el array con un índice: cuando encuentres `--` puedes añadir de golpe `argv.slice(i + 1)` a los posicionales.",
      "`indexOf(\"=\")` te da la posición del primer igual; usa `slice` a ambos lados.",
    ],
    starterCode: `function parseArgs(argv) {
  const flags = {};
  const positionals = [];
  // tu código aquí
  return { flags, positionals };
}
`,
    solution: `function parseArgs(argv) {
  const flags = {};
  const positionals = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--") {
      positionals.push(...argv.slice(i + 1));
      break;
    }
    if (arg.startsWith("--")) {
      const cuerpo = arg.slice(2);
      const igual = cuerpo.indexOf("=");
      if (igual !== -1) flags[cuerpo.slice(0, igual)] = cuerpo.slice(igual + 1);
      else if (cuerpo.startsWith("no-")) flags[cuerpo.slice(3)] = false;
      else flags[cuerpo] = true;
    } else if (arg.startsWith("-") && arg.length > 1) {
      for (const letra of arg.slice(1)) flags[letra] = true;
    } else {
      positionals.push(arg);
    }
  }
  return { flags, positionals };
}
`,
    tests: [
      {
        name: "flags largas y posicional",
        call: `parseArgs(["build", "--watch", "--port=8080"])`,
        expected: { flags: { watch: true, port: "8080" }, positionals: ["build"] },
      },
      {
        name: "flags cortas agrupadas y negación",
        call: `parseArgs(["-vf", "--no-color", "src"])`,
        expected: { flags: { v: true, f: true, color: false }, positionals: ["src"] },
      },
    ],
    hiddenTests: [
      { name: "sin argumentos", call: `parseArgs([])`, expected: { flags: {}, positionals: [] } },
      {
        name: "-- termina el parseo",
        call: `parseArgs(["run", "--", "--no-op", "-x", "--a=1"])`,
        expected: { flags: {}, positionals: ["run", "--no-op", "-x", "--a=1"] },
      },
      {
        name: "valor con varios signos igual",
        call: `parseArgs(["--url=http://x.com/?a=1&b=2"])`,
        expected: { flags: { url: "http://x.com/?a=1&b=2" }, positionals: [] },
      },
      {
        name: "clave repetida y guion suelto",
        call: `parseArgs(["--modo=a", "-", "--modo=b", "--modo"])`,
        expected: { flags: { modo: true }, positionals: ["-"] },
      },
      {
        name: "unicode",
        call: `parseArgs(["--emoji=🚀", "ñandú", "--año=2026"])`,
        expected: { flags: { emoji: "🚀", "año": "2026" }, positionals: ["ñandú"] },
      },
    ],
  },
  {
    id: "nodejs-event-emitter-minimo",
    skillId: "nodejs",
    kind: "function",
    language: "javascript",
    title: "Un EventEmitter desde cero",
    difficulty: 2,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Servidores, sockets, streams y procesos hijos de Node son instancias de `EventEmitter`. Implementar uno te ayuda a entender por qué los oyentes se ejecutan de forma síncrona, qué pasa con `once` y por qué el evento `error` es especial.",
      },
      { type: "p", text: "Implementa la clase `Emitter` con estos métodos:" },
      {
        type: "list",
        items: [
          "`on(evento, fn)`: registra un oyente al final de la lista. Devuelve `this` para encadenar.",
          "`once(evento, fn)`: como `on`, pero el oyente se elimina antes de ejecutarse la primera vez. Devuelve `this`.",
          "`off(evento, fn)`: elimina **una sola** aparición de `fn`, la última registrada. Debe funcionar también con oyentes añadidos con `once`, pasando la función original. Devuelve `this`.",
          "`emit(evento, ...args)`: llama a los oyentes en orden de registro con `this` igual al emisor y los argumentos dados. Usa una copia de la lista: los oyentes añadidos o eliminados durante un `emit` no afectan a ese `emit`. Devuelve `true` si había oyentes y `false` si no.",
          "Si se emite `error` sin oyentes, `emit` lanza el primer argumento si es un `Error`, o un `new Error(\"Evento error no manejado\")` en caso contrario.",
          "`listenerCount(evento)`: número de oyentes registrados.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const e = new Emitter();
e.on("dato", (x) => console.log("a", x)).once("dato", (x) => console.log("b", x));
e.emit("dato", 1);   // a 1, b 1 → true
e.emit("dato", 2);   // a 2      → true
e.listenerCount("dato"); // 1`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Guarda para cada oyente un objeto con la función que vas a llamar y la función original. Así `off` puede encontrar un oyente de `once` aunque lo hayas envuelto.",
      },
    ],
    hints: [
      "Un `Map` de nombre de evento a array de oyentes es suficiente.",
      "Para `once`, crea un envoltorio que primero se elimine de la lista y después llame a la función original con `apply`.",
    ],
    starterCode: `class Emitter {
  constructor() {
    // tu estado aquí
  }
  on(evento, fn) {
    return this;
  }
  once(evento, fn) {
    return this;
  }
  off(evento, fn) {
    return this;
  }
  emit(evento, ...args) {
    return false;
  }
  listenerCount(evento) {
    return 0;
  }
}
`,
    solution: `class Emitter {
  constructor() {
    this.oyentes = new Map();
  }
  #lista(evento) {
    if (!this.oyentes.has(evento)) this.oyentes.set(evento, []);
    return this.oyentes.get(evento);
  }
  on(evento, fn) {
    this.#lista(evento).push({ llamar: fn, original: fn });
    return this;
  }
  once(evento, fn) {
    const entrada = { original: fn };
    entrada.llamar = (...args) => {
      const lista = this.#lista(evento);
      const i = lista.indexOf(entrada);
      if (i !== -1) lista.splice(i, 1);
      return fn.apply(this, args);
    };
    this.#lista(evento).push(entrada);
    return this;
  }
  off(evento, fn) {
    const lista = this.#lista(evento);
    for (let i = lista.length - 1; i >= 0; i--) {
      if (lista[i].original === fn) {
        lista.splice(i, 1);
        break;
      }
    }
    return this;
  }
  emit(evento, ...args) {
    const lista = this.oyentes.get(evento) ?? [];
    if (lista.length === 0) {
      if (evento === "error") {
        throw args[0] instanceof Error ? args[0] : new Error("Evento error no manejado");
      }
      return false;
    }
    for (const entrada of [...lista]) entrada.llamar.apply(this, args);
    return true;
  }
  listenerCount(evento) {
    return this.oyentes.get(evento)?.length ?? 0;
  }
}
`,
    tests: [
      {
        name: "on y emit en orden",
        call: `(() => { const e = new Emitter(); const log = []; e.on("dato", (x) => log.push("a" + x)); e.on("dato", (x) => log.push("b" + x)); const r = e.emit("dato", 1); return { log, r, sinOyentes: e.emit("otro") }; })()`,
        expected: { log: ["a1", "b1"], r: true, sinOyentes: false },
      },
      {
        name: "once se ejecuta una vez",
        call: `(() => { const e = new Emitter(); let n = 0; e.once("listo", () => n++); e.emit("listo"); e.emit("listo"); return [n, e.listenerCount("listo")]; })()`,
        expected: [1, 0],
      },
    ],
    hiddenTests: [
      {
        name: "error sin oyentes lanza",
        call: `(() => { const e = new Emitter(); try { e.emit("error", new Error("boom")); return "no lanzó"; } catch (err) { return err.message; } })()`,
        expected: "boom",
      },
      {
        name: "error con oyente no lanza",
        call: `(() => { const e = new Emitter(); let m = ""; e.on("error", (err) => { m = err.message; }); const r = e.emit("error", new Error("ok")); return [m, r]; })()`,
        expected: ["ok", true],
      },
      {
        name: "off elimina un oyente de once por la función original",
        call: `(() => { const e = new Emitter(); let n = 0; const f = () => n++; e.once("x", f); e.off("x", f); e.emit("x"); return [n, e.listenerCount("x")]; })()`,
        expected: [0, 0],
      },
      {
        name: "off elimina una sola aparición",
        call: `(() => { const e = new Emitter(); let n = 0; const f = () => n++; e.on("x", f).on("x", f); e.off("x", f); e.emit("x"); return [n, e.listenerCount("x")]; })()`,
        expected: [1, 1],
      },
      {
        name: "los oyentes añadidos durante emit esperan al siguiente",
        call: `(() => { const e = new Emitter(); const log = []; e.on("x", () => { log.push(1); e.on("x", () => log.push(2)); }); e.emit("x"); e.emit("x"); return [log, e.listenerCount("x")]; })()`,
        expected: [[1, 1, 2], 3],
      },
      {
        name: "this y argumentos múltiples",
        call: `(() => { const e = new Emitter(); let r = null; e.on("s", function (a, b) { r = [a, b, this === e]; }); e.emit("s", "x", 2); return r; })()`,
        expected: ["x", 2, true],
      },
    ],
  },
  {
    id: "nodejs-parser-de-lineas-por-trozos",
    skillId: "nodejs",
    kind: "function",
    language: "javascript",
    title: "Parser de líneas para streams",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Un stream entrega los datos en trozos de tamaño arbitrario: una línea puede llegar partida entre dos trozos, y un salto de línea `\\r\\n` puede quedar con el `\\r` al final de un trozo y el `\\n` al principio del siguiente. Es exactamente el problema que resuelven `readline` o un Transform que emite líneas. Aquí lo modelarás sin streams reales.",
      },
      {
        type: "p",
        text: "Implementa `createLineParser()`, que devuelve un objeto con dos métodos:",
      },
      {
        type: "list",
        items: [
          "`push(trozo)`: recibe un string y devuelve un array con las líneas **completas** que se han podido cerrar (sin el `\\n`). Lo que quede sin terminar se guarda para el siguiente trozo.",
          "`end()`: indica que no llegarán más datos. Devuelve un array con la última línea pendiente si no está vacía, o `[]`.",
          "Si una línea termina en `\\r` (finales `\\r\\n` de Windows), elimina ese único `\\r` final.",
          "Las líneas vacías intermedias se conservan como `\"\"`.",
          "Llamar a `push` después de `end` lanza un `Error`.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const p = createLineParser();
p.push("hola\\nmun"); // ["hola"]
p.push("do\\n");      // ["mundo"]
p.push("fin");       // []
p.end();             // ["fin"]`,
      },
      {
        type: "callout",
        tone: "info",
        text: "En Node real trabajarías con `Buffer`, y también tendrías que cuidar los caracteres UTF-8 multibyte partidos entre trozos (de eso se encarga `setEncoding` o `TextDecoder`). Aquí los trozos ya son strings.",
      },
    ],
    hints: [
      "Concatena el trozo al búfer pendiente y divide por `\\n`: el último elemento siempre es la parte incompleta.",
      "Quitar el `\\r` solo cuando cierras una línea evita problemas con un `\\r` que llega al final de un trozo.",
    ],
    starterCode: `function createLineParser() {
  return {
    push(trozo) {
      return trozo.split("\\n");
    },
    end() {
      return [];
    },
  };
}
`,
    solution: `function createLineParser() {
  let pendiente = "";
  let cerrado = false;
  const limpiar = (linea) => (linea.endsWith("\\r") ? linea.slice(0, -1) : linea);
  return {
    push(trozo) {
      if (cerrado) throw new Error("El parser ya terminó");
      pendiente += trozo;
      const partes = pendiente.split("\\n");
      pendiente = partes.pop();
      return partes.map(limpiar);
    },
    end() {
      cerrado = true;
      const resto = pendiente;
      pendiente = "";
      return resto === "" ? [] : [limpiar(resto)];
    },
  };
}
`,
    tests: [
      {
        name: "línea partida entre trozos",
        call: `(() => { const p = createLineParser(); return [p.push("hola\\nmun"), p.push("do\\n"), p.end()]; })()`,
        expected: [["hola"], ["mundo"], []],
      },
      {
        name: "CRLF y última línea sin salto",
        call: `(() => { const p = createLineParser(); return [...p.push("a\\r\\nb"), ...p.end()]; })()`,
        expected: ["a", "b"],
      },
    ],
    hiddenTests: [
      {
        name: "CRLF partido entre trozos",
        call: `(() => { const p = createLineParser(); return [p.push("x\\r"), p.push("\\ny\\r"), p.push("\\n"), p.end()]; })()`,
        expected: [[], ["x"], ["y"], []],
      },
      {
        name: "líneas vacías",
        call: `(() => { const p = createLineParser(); return [p.push("\\n\\na\\n\\n"), p.end()]; })()`,
        expected: [["", "", "a", ""], []],
      },
      {
        name: "unicode",
        call: `(() => { const p = createLineParser(); return [...p.push("ñan"), ...p.push("dú 🚀\\nfin"), ...p.end()]; })()`,
        expected: ["ñandú 🚀", "fin"],
      },
      {
        name: "trozos de un carácter",
        call: `(() => { const p = createLineParser(); const out = []; for (const c of "uno\\ndos\\ntres") out.push(...p.push(c)); out.push(...p.end()); return out; })()`,
        expected: ["uno", "dos", "tres"],
      },
      {
        name: "push después de end lanza",
        call: `(() => { const p = createLineParser(); p.end(); try { p.push("x"); return "sin error"; } catch (e) { return e instanceof Error; } })()`,
        expected: true,
      },
      {
        name: "muchas líneas",
        call: `(() => { const p = createLineParser(); const texto = Array.from({ length: 1000 }, (_, i) => "l" + i).join("\\n"); let n = 0; for (let i = 0; i < texto.length; i += 7) n += p.push(texto.slice(i, i + 7)).length; return n + p.end().length; })()`,
        expected: 1000,
      },
    ],
  },
  {
    id: "nodejs-reintentos-con-backoff",
    skillId: "nodejs",
    kind: "function",
    language: "javascript",
    title: "Reintentos con backoff exponencial",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Los errores operacionales transitorios (un `ECONNRESET`, un 503) suelen resolverse reintentando, pero reintentar sin espera ni límite convierte una caída pequeña en una avalancha. La estrategia estándar es el **backoff exponencial**: esperar cada vez más entre intentos, con un tope. En Node real usarías `await setTimeout(ms)` de `node:timers/promises`; aquí simularás la espera registrando los retrasos, sin dormir.",
      },
      {
        type: "p",
        text: "Implementa `retry(fn, opciones)`. `fn(intento)` es síncrona, recibe el número de intento (empezando en 1) y devuelve un valor o lanza un error. Opciones, todas opcionales:",
      },
      {
        type: "list",
        items: [
          "`retries` (por defecto 3): reintentos permitidos **después** del primer intento.",
          "`baseMs` (100), `factor` (2) y `maxMs` (sin tope): el retraso tras el fallo número `k` es `min(maxMs, baseMs * factor^(k-1))`.",
          "`shouldRetry(err)` (por defecto, siempre `true`): si devuelve `false`, se deja de reintentar inmediatamente.",
        ],
      },
      {
        type: "p",
        text: "Devuelve `{ ok: true, value, attempts, delays }` si algún intento tiene éxito, o `{ ok: false, error, attempts, delays }` con `error` igual al `message` del último error. `delays` contiene solo los retrasos que se habrían esperado entre intentos.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `retry((n) => { if (n < 3) throw new Error("ECONNRESET"); return "ok"; })
// → { ok: true, value: "ok", attempts: 3, delays: [100, 200] }`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "En producción añade **jitter** (aleatoriedad) al retraso para que miles de clientes no reintenten en el mismo milisegundo, y no reintentes errores 4xx: un 400 seguirá siendo un 400.",
      },
    ],
    hints: [
      "Un bucle `for` con `try/catch` dentro es más claro que la recursión.",
      "El retraso solo se añade si de verdad vas a hacer otro intento.",
    ],
    starterCode: `function retry(fn, opciones = {}) {
  try {
    return { ok: true, value: fn(1), attempts: 1, delays: [] };
  } catch (err) {
    return { ok: false, error: err.message, attempts: 1, delays: [] };
  }
}
`,
    solution: `function retry(fn, opciones = {}) {
  const {
    retries = 3,
    baseMs = 100,
    factor = 2,
    maxMs = Infinity,
    shouldRetry = () => true,
  } = opciones;
  const delays = [];
  for (let intento = 1; ; intento++) {
    try {
      const value = fn(intento);
      return { ok: true, value, attempts: intento, delays };
    } catch (err) {
      if (intento > retries || !shouldRetry(err)) {
        const error = err instanceof Error ? err.message : String(err);
        return { ok: false, error, attempts: intento, delays };
      }
      delays.push(Math.min(maxMs, baseMs * factor ** (intento - 1)));
    }
  }
}
`,
    tests: [
      {
        name: "éxito al tercer intento",
        call: `retry((n) => { if (n < 3) throw new Error("ECONNRESET"); return "ok"; })`,
        expected: { ok: true, value: "ok", attempts: 3, delays: [100, 200] },
      },
      {
        name: "agota los reintentos",
        call: `retry(() => { throw new Error("caído"); }, { retries: 2, baseMs: 50 })`,
        expected: { ok: false, error: "caído", attempts: 3, delays: [50, 100] },
      },
    ],
    hiddenTests: [
      {
        name: "éxito al primer intento",
        call: `retry(() => 42)`,
        expected: { ok: true, value: 42, attempts: 1, delays: [] },
      },
      {
        name: "tope maxMs",
        call: `retry(() => { throw new Error("x"); }, { retries: 5, baseMs: 100, maxMs: 300 })`,
        expected: { ok: false, error: "x", attempts: 6, delays: [100, 200, 300, 300, 300] },
      },
      {
        name: "shouldRetry corta en errores 4xx",
        call: `retry(() => { throw Object.assign(new Error("400"), { status: 400 }); }, { shouldRetry: (e) => e.status >= 500 })`,
        expected: { ok: false, error: "400", attempts: 1, delays: [] },
      },
      {
        name: "retries 0",
        call: `retry(() => { throw new Error("una vez"); }, { retries: 0 })`,
        expected: { ok: false, error: "una vez", attempts: 1, delays: [] },
      },
      {
        name: "factor 3 y error final no reintentable",
        call: `retry((n) => { const status = n < 3 ? 503 : 404; throw Object.assign(new Error(String(status)), { status }); }, { factor: 3, shouldRetry: (e) => e.status >= 500 })`,
        expected: { ok: false, error: "404", attempts: 3, delays: [100, 300] },
      },
      {
        name: "recibe el número de intento",
        call: `(() => { const vistos = []; const r = retry((n) => { vistos.push(n); throw new Error("no"); }); return [vistos, r.attempts]; })()`,
        expected: [[1, 2, 3, 4], 4],
      },
    ],
  },
  {
    id: "nodejs-pool-de-concurrencia",
    skillId: "nodejs",
    kind: "function",
    language: "javascript",
    title: "Simular un pool de promesas con límite de concurrencia",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Lanzar 10 000 consultas con `Promise.all` satura la base de datos; hacerlas una a una con `await` en un bucle es lentísimo. La solución intermedia es un **pool con límite de concurrencia**, como `p-limit` o el pool de conexiones de tu driver: como mucho `limit` tareas en vuelo, y en cuanto una termina empieza la siguiente. Como el sandbox no tiene un event loop real, vas a simular el planificador con un reloj virtual.",
      },
      {
        type: "p",
        text: "Implementa `simulatePool(durations, limit)`. `durations[i]` es lo que tarda la tarea `i` (entero ≥ 0). Reglas:",
      },
      {
        type: "list",
        items: [
          "En el instante 0 arrancan las primeras `limit` tareas, en orden de índice.",
          "Siempre termina primero la tarea en curso con menor instante de fin; si hay empate, la de **menor índice**.",
          "Cuando una tarea termina, si quedan tareas sin arrancar, la siguiente por índice arranca en ese mismo instante.",
          "Si `limit` no es un entero ≥ 1, lanza un `RangeError`.",
        ],
      },
      {
        type: "p",
        text: "Devuelve `{ order, starts, total }`: `order` es la lista de índices en el orden en que terminan, `starts[i]` el instante en que arrancó la tarea `i` y `total` el instante en que termina la última (0 si no hay tareas).",
      },
      {
        type: "code",
        lang: "javascript",
        code: `simulatePool([300, 100, 200, 50], 2)
// t=0   arrancan 0 (fin 300) y 1 (fin 100)
// t=100 termina 1, arranca 2 (fin 300)
// t=300 terminan 0 y 2; 0 primero por índice; arranca 3 (fin 350)
// → { order: [1, 0, 2, 3], starts: [0, 0, 100, 300], total: 350 }`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "La versión real con promesas es parecida: mantienes un contador de tareas activas y, en el `finally` de cada una, arrancas la siguiente de la cola. La simulación te obliga a pensar en el orden exacto de los eventos.",
      },
    ],
    hints: [
      "Mantén un array `enCurso` de objetos `{ i, fin }` y ordénalo por `fin` y luego por `i` antes de sacar el siguiente que termina.",
      "Las tareas de duración 0 que arrancan en un instante pueden terminar en ese mismo instante: el desempate por índice lo resuelve.",
    ],
    starterCode: `function simulatePool(durations, limit) {
  // Versión ingenua: todas arrancan a la vez (como Promise.all)
  const order = durations.map((_, i) => i).sort((a, b) => durations[a] - durations[b]);
  return { order, starts: durations.map(() => 0), total: Math.max(0, ...durations) };
}
`,
    solution: `function simulatePool(durations, limit) {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new RangeError("limit debe ser un entero mayor o igual que 1");
  }
  const starts = new Array(durations.length);
  const order = [];
  const enCurso = [];
  let siguiente = 0;
  let total = 0;

  const arrancar = (instante) => {
    const i = siguiente++;
    starts[i] = instante;
    enCurso.push({ i, fin: instante + durations[i] });
  };

  while (siguiente < durations.length && enCurso.length < limit) arrancar(0);

  while (enCurso.length > 0) {
    enCurso.sort((a, b) => a.fin - b.fin || a.i - b.i);
    const { i, fin } = enCurso.shift();
    order.push(i);
    total = Math.max(total, fin);
    if (siguiente < durations.length) arrancar(fin);
  }
  return { order, starts, total };
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `simulatePool([300, 100, 200, 50], 2)`,
        expected: { order: [1, 0, 2, 3], starts: [0, 0, 100, 300], total: 350 },
      },
      {
        name: "límite 1 es secuencial",
        call: `simulatePool([10, 20, 30], 1)`,
        expected: { order: [0, 1, 2], starts: [0, 10, 30], total: 60 },
      },
    ],
    hiddenTests: [
      { name: "sin tareas", call: `simulatePool([], 3)`, expected: { order: [], starts: [], total: 0 } },
      {
        name: "límite mayor que el número de tareas",
        call: `simulatePool([5, 1, 3], 10)`,
        expected: { order: [1, 2, 0], starts: [0, 0, 0], total: 5 },
      },
      {
        name: "duraciones cero y empates",
        call: `simulatePool([0, 0, 0], 2)`,
        expected: { order: [0, 1, 2], starts: [0, 0, 0], total: 0 },
      },
      {
        name: "empates en tandas",
        call: `simulatePool([4, 4, 4, 4, 4], 2)`,
        expected: { order: [0, 1, 2, 3, 4], starts: [0, 0, 4, 4, 8], total: 12 },
      },
      {
        name: "límite inválido",
        call: `[0, 1.5, -2].map((l) => { try { simulatePool([1], l); return "sin error"; } catch (e) { return e.name; } })`,
        expected: ["RangeError", "RangeError", "RangeError"],
      },
      {
        name: "mil tareas",
        call: `(() => { const r = simulatePool(Array.from({ length: 1000 }, (_, i) => (i % 7) + 1), 4); return [r.total, r.order.slice(0, 8), r.starts[999], r.order.length]; })()`,
        expected: [1002, [0, 1, 2, 3, 7, 4, 8, 5], 996, 1000],
      },
    ],
  },
];

export default exercises;
