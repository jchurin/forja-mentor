import type { Exercise } from "../exercise-types";

/**
 * Ejercicios de Evals, seguridad y LLMOps. Corren sin red: el "modelo" y el "juez" se simulan con
 * funciones o datos que pasa cada test.
 */
const exercises: Exercise[] = [
  // ── 1) Chequeo determinista de formato ──
  {
    id: "llm-evals-validar-formato",
    skillId: "llm-evals",
    kind: "function",
    language: "javascript",
    title: "Validar el formato de una respuesta del modelo",
    difficulty: 1,
    minutes: 12,
    prompt: [
      { type: "p", text: "Un clasificador de reclamos le pide al modelo que responda **solo JSON** con dos campos: `categoria` (uno de `\"envio\"`, `\"pago\"` u `\"otro\"`, en minúsculas) y `confianza` (un número entre 0 y 1, ambos incluidos)." },
      { type: "p", text: "Implementa `validarRespuesta(raw)`, que recibe el texto crudo del modelo y devuelve el **primer** problema que encuentre, en este orden:" },
      {
        type: "list",
        ordered: true,
        items: [
          "`\"json_invalido\"`: no se puede parsear, o el resultado no es un objeto (por ejemplo `null`, un número o un array).",
          "`\"falta_campo\"`: falta `categoria` o falta `confianza`.",
          "`\"categoria_invalida\"`: `categoria` no es exactamente uno de los tres valores.",
          "`\"confianza_invalida\"`: `confianza` no es un número, o está fuera de [0, 1].",
          "Si todo está bien, devuelve `\"ok\"`.",
        ],
      },
      { type: "code", lang: "javascript", code: `validarRespuesta('{"categoria":"pago","confianza":0.9}') // "ok"
validarRespuesta('pago')                                 // "json_invalido"
validarRespuesta('{"categoria":"pago","confianza":1.5}') // "confianza_invalida"` },
      { type: "callout", tone: "tip", text: "`JSON.parse` lanza un error si el texto no es JSON: envuélvelo en `try/catch`. Recuerda que `typeof null` es `\"object\"`." },
    ],
    hints: ["Usa `Array.isArray` para descartar arrays.", "`\"0.9\"` (string) no es un número aunque lo parezca: revisa con `typeof`."],
    starterCode: `function validarRespuesta(raw) {
  // tu código aquí
  return "ok";
}
`,
    solution: `const CATEGORIAS = ["envio", "pago", "otro"];

function validarRespuesta(raw) {
  let datos;
  try {
    datos = JSON.parse(raw);
  } catch {
    return "json_invalido";
  }
  if (typeof datos !== "object" || datos === null || Array.isArray(datos)) return "json_invalido";
  if (!("categoria" in datos) || !("confianza" in datos)) return "falta_campo";
  if (!CATEGORIAS.includes(datos.categoria)) return "categoria_invalida";
  const c = datos.confianza;
  if (typeof c !== "number" || !Number.isFinite(c) || c < 0 || c > 1) return "confianza_invalida";
  return "ok";
}
`,
    tests: [
      { name: "respuesta válida", call: `validarRespuesta('{"categoria":"pago","confianza":0.9}')`, expected: "ok" },
      { name: "texto que no es JSON", call: `validarRespuesta('pago')`, expected: "json_invalido" },
      { name: "confianza fuera de rango", call: `validarRespuesta('{"categoria":"envio","confianza":1.5}')`, expected: "confianza_invalida" },
    ],
    hiddenTests: [
      { name: "null no es un objeto", call: `[validarRespuesta('null'), validarRespuesta('[1,2]'), validarRespuesta('42')]`, expected: ["json_invalido", "json_invalido", "json_invalido"] },
      { name: "falta un campo", call: `validarRespuesta('{"categoria":"otro"}')`, expected: "falta_campo" },
      { name: "mayúsculas no valen", call: `validarRespuesta('{"categoria":"Pago","confianza":0.5}')`, expected: "categoria_invalida" },
      { name: "confianza como texto", call: `validarRespuesta('{"categoria":"pago","confianza":"0.9"}')`, expected: "confianza_invalida" },
      { name: "bordes 0 y 1 con espacios", call: `[validarRespuesta('  {"categoria":"otro","confianza":0}  '), validarRespuesta('{"confianza":1,"categoria":"envio"}')]`, expected: ["ok", "ok"] },
    ],
  },

  // ── 2) Correr un set de evaluación ──
  {
    id: "llm-evals-correr-un-set",
    skillId: "llm-evals",
    kind: "function",
    language: "javascript",
    title: "Correr un set de evaluación con exact match normalizado",
    difficulty: 1,
    minutes: 15,
    prompt: [
      { type: "p", text: "Implementa `correrSet(casos, modelo)`. Cada caso es `{ id, entrada, esperado }`. `modelo` es una función que simula al LLM: recibe la `entrada` y devuelve un texto." },
      { type: "p", text: "Un caso es acierto si la respuesta del modelo, **normalizada**, es igual al `esperado` normalizado. Normalizar es: quitar espacios al principio y al final, pasar a minúsculas, reemplazar varios espacios seguidos por uno solo y quitar los `.` o `!` del final." },
      { type: "p", text: "Si `modelo` lanza un error en un caso, ese caso cuenta como fallido (no detengas la corrida). Devuelve:" },
      { type: "code", lang: "javascript", code: `{
  total: 3,            // cantidad de casos
  aciertos: 2,
  exactitud: 0.67,     // aciertos / total, redondeado a 2 decimales (0 si no hay casos)
  fallidos: ["c3"]     // ids de los casos fallidos, en el orden del set
}` },
      { type: "callout", tone: "info", text: "Así se ve el núcleo de cualquier herramienta de evals: un set fijo, una función que se evalúa y un reporte que dice qué falló." },
    ],
    hints: ["Redondea con `Math.round(x * 100) / 100`.", "Normaliza con una sola función y úsala en los dos lados de la comparación."],
    starterCode: `function normalizar(texto) {
  // tu código aquí
  return texto;
}

function correrSet(casos, modelo) {
  // tu código aquí
  return { total: casos.length, aciertos: 0, exactitud: 0, fallidos: [] };
}
`,
    solution: `function normalizar(texto) {
  return String(texto).trim().toLowerCase().replace(/\\s+/g, " ").replace(/[.!]+$/, "");
}

function correrSet(casos, modelo) {
  const fallidos = [];
  let aciertos = 0;
  for (const caso of casos) {
    let ok = false;
    try {
      ok = normalizar(modelo(caso.entrada)) === normalizar(caso.esperado);
    } catch {
      ok = false;
    }
    if (ok) aciertos++;
    else fallidos.push(caso.id);
  }
  const total = casos.length;
  const exactitud = total === 0 ? 0 : Math.round((aciertos / total) * 100) / 100;
  return { total, aciertos, exactitud, fallidos };
}
`,
    tests: [
      {
        name: "set con un fallo",
        call: `correrSet([{id:"c1",entrada:"me cobraron doble",esperado:"pago"},{id:"c2",entrada:"no llega",esperado:"envio"},{id:"c3",entrada:"hola",esperado:"otro"}], (e) => e.includes("cobr") ? "pago" : "envio")`,
        expected: { total: 3, aciertos: 2, exactitud: 0.67, fallidos: ["c3"] },
      },
      {
        name: "normaliza mayúsculas, espacios y punto final",
        call: `correrSet([{id:"a",entrada:"x",esperado:"pago"}], () => "  Pago. ")`,
        expected: { total: 1, aciertos: 1, exactitud: 1, fallidos: [] },
      },
    ],
    hiddenTests: [
      { name: "set vacío", call: `correrSet([], () => "pago")`, expected: { total: 0, aciertos: 0, exactitud: 0, fallidos: [] } },
      {
        name: "un error del modelo no corta la corrida",
        call: `correrSet([{id:"a",entrada:"boom",esperado:"pago"},{id:"b",entrada:"ok",esperado:"pago"}], (e) => { if (e === "boom") throw new Error("timeout"); return "pago"; })`,
        expected: { total: 2, aciertos: 1, exactitud: 0.5, fallidos: ["a"] },
      },
      {
        name: "espacios internos y signos repetidos",
        call: `correrSet([{id:"a",entrada:"x",esperado:"Fuera de alcance"}], () => "fuera   de\\talcance!!")`,
        expected: { total: 1, aciertos: 1, exactitud: 1, fallidos: [] },
      },
      {
        name: "no da por buena una respuesta que solo contiene lo esperado",
        call: `correrSet([{id:"a",entrada:"x",esperado:"pago"},{id:"b",entrada:"y",esperado:"envio"}], () => "Creo que es pago")`,
        expected: { total: 2, aciertos: 0, exactitud: 0, fallidos: ["a", "b"] },
      },
      {
        name: "redondeo a dos decimales",
        call: `correrSet(Array.from({length: 7}, (_, i) => ({ id: "c" + i, entrada: String(i), esperado: "pago" })), (e) => Number(e) < 5 ? "pago" : "otro")`,
        expected: { total: 7, aciertos: 5, exactitud: 0.71, fallidos: ["c5", "c6"] },
      },
    ],
  },

  // ── 3) Redactar PII ──
  {
    id: "llm-evals-redactar-pii",
    skillId: "llm-evals",
    kind: "function",
    language: "javascript",
    title: "Redactar emails y tarjetas antes de guardar un registro",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "Antes de guardar conversaciones en las trazas, tu equipo quiere quitar datos personales. Implementa `redactar(texto)` que reemplace:" },
      {
        type: "list",
        items: [
          "Cada **email** por `[EMAIL]`. Un email es: uno o más caracteres de `A-Z a-z 0-9 . _ % + -`, una `@`, y un dominio con al menos un punto, por ejemplo `correo.com.ar`. El punto final de una oración no es parte del email.",
          "Cada **número de tarjeta** por `[TARJETA]`: 13 a 19 dígitos, que pueden estar separados por un espacio o un guion entre dígitos, y que además pasan el **algoritmo de Luhn**.",
        ],
      },
      { type: "p", text: "Una secuencia de dígitos que no pasa Luhn (por ejemplo, un número de pedido largo) se deja como está. El resto del texto no cambia." },
      { type: "code", lang: "javascript", code: `redactar("Soy ana@mail.com, tarjeta 4111 1111 1111 1111.")
// "Soy [EMAIL], tarjeta [TARJETA]."` },
      { type: "h2", text: "Algoritmo de Luhn" },
      { type: "p", text: "Recorre los dígitos de derecha a izquierda. Duplica uno sí y uno no, empezando por el segundo desde la derecha; si el doble es mayor que 9, réstale 9. Suma todo: el número es válido si la suma es múltiplo de 10." },
      { type: "callout", tone: "warning", text: "Esto es una capa más, no una solución completa: nombres, direcciones o documentos necesitan otros detectores." },
    ],
    hints: [
      "Para las tarjetas, busca candidatos con una regex como `/\\d(?:[ -]?\\d){12,18}/g`, quita separadores y verifica con Luhn dentro de la función de reemplazo.",
      "Evita tomar un pedazo de un número más largo: agrega `(?<!\\d)` al principio y `(?!\\d)` al final.",
    ],
    starterCode: `function luhn(digitos) {
  // tu código aquí
  return false;
}

function redactar(texto) {
  // tu código aquí
  return texto;
}
`,
    solution: `function luhn(digitos) {
  let suma = 0;
  let duplicar = false;
  for (let i = digitos.length - 1; i >= 0; i--) {
    let d = Number(digitos[i]);
    if (duplicar) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    suma += d;
    duplicar = !duplicar;
  }
  return suma % 10 === 0;
}

function redactar(texto) {
  return texto
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\\.[A-Za-z0-9-]+)+/g, "[EMAIL]")
    .replace(/(?<!\\d)\\d(?:[ -]?\\d){12,18}(?!\\d)/g, (m) => {
      const digitos = m.replace(/[ -]/g, "");
      return luhn(digitos) ? "[TARJETA]" : m;
    });
}
`,
    tests: [
      { name: "email y tarjeta", call: `redactar("Soy ana@mail.com, tarjeta 4111 1111 1111 1111.")`, expected: "Soy [EMAIL], tarjeta [TARJETA]." },
      { name: "sin datos personales", call: `redactar("Mi pedido 4471 no llegó")`, expected: "Mi pedido 4471 no llegó" },
    ],
    hiddenTests: [
      { name: "número largo que no pasa Luhn", call: `redactar("Seguimiento 1234567890123456 en camino")`, expected: "Seguimiento 1234567890123456 en camino" },
      { name: "tarjeta con guiones y sin separadores", call: `redactar("5555-5555-5555-4444 y 4012888888881881")`, expected: "[TARJETA] y [TARJETA]" },
      { name: "varios emails con subdominios y signos", call: `redactar("Escribe a Ana.P+promo@correo.empresa.com.ar o a soporte@tienda.mx.")`, expected: "Escribe a [EMAIL] o a [EMAIL]." },
      { name: "texto vacío", call: `redactar("")`, expected: "" },
      { name: "tarjeta de 15 dígitos (Amex de prueba)", call: `redactar("Amex 378282246310005 ok")`, expected: "Amex [TARJETA] ok" },
    ],
  },

  // ── 4) Compuerta de CI ──
  {
    id: "llm-evals-compuerta-de-ci",
    skillId: "llm-evals",
    kind: "function",
    language: "typescript",
    title: "Una compuerta de CI que tolera el ruido",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "Tu eval corre varias veces en cada pull request porque el modelo no es determinista. Implementa `compuerta(base, corridas, reglas)`:" },
      {
        type: "list",
        items: [
          "`base`: puntajes de la versión en producción, por ejemplo `{ exactitud: 0.93 }`.",
          "`corridas`: un array con los puntajes de cada corrida, por ejemplo `[{ exactitud: 0.92 }, { exactitud: 0.90 }]`.",
          "`reglas`: por métrica, `{ piso, maxCaida }`. Solo se evalúan las métricas que aparecen en `reglas`.",
        ],
      },
      { type: "p", text: "Para cada métrica de `reglas`, en **orden alfabético**: toma los valores numéricos de esa métrica en las corridas (ignora corridas donde falta). Si no hay ninguno, falla con `\"sin_datos\"`. Si no, calcula la media redondeada a 3 decimales. Falla con `\"bajo_el_piso\"` si la media es menor que `piso`; si no, falla con `\"regresion\"` si la base tiene esa métrica y `base - media`, redondeado a 3 decimales, es **mayor** que `maxCaida`." },
      { type: "code", lang: "typescript", code: `compuerta(
  { exactitud: 0.93 },
  [{ exactitud: 0.88 }, { exactitud: 0.88 }],
  { exactitud: { piso: 0.85, maxCaida: 0.02 } },
) // { pasa: false, fallas: [{ metrica: "exactitud", motivo: "regresion" }] }` },
      { type: "callout", tone: "tip", text: "Redondea con `Math.round(x * 1000) / 1000` antes de comparar: así una caída exacta de 0.02 no falla por un error de coma flotante." },
    ],
    hints: ["`Object.keys(reglas).sort()` te da el orden alfabético.", "Cada métrica produce como máximo una falla: piso primero, regresión después."],
    starterCode: `type Puntajes = Record<string, number>;
type Regla = { piso: number; maxCaida: number };

function compuerta(base: Puntajes, corridas: Puntajes[], reglas: Record<string, Regla>) {
  const fallas: { metrica: string; motivo: string }[] = [];
  // tu código aquí
  return { pasa: true, fallas };
}
`,
    solution: `type Puntajes = Record<string, number>;
type Regla = { piso: number; maxCaida: number };

const r3 = (x: number) => Math.round(x * 1000) / 1000;

function compuerta(base: Puntajes, corridas: Puntajes[], reglas: Record<string, Regla>) {
  const fallas: { metrica: string; motivo: string }[] = [];
  for (const metrica of Object.keys(reglas).sort()) {
    const { piso, maxCaida } = reglas[metrica];
    const valores = corridas
      .map((c) => c[metrica])
      .filter((v): v is number => typeof v === "number" && Number.isFinite(v));
    if (valores.length === 0) {
      fallas.push({ metrica, motivo: "sin_datos" });
      continue;
    }
    const media = r3(valores.reduce((a, b) => a + b, 0) / valores.length);
    if (media < piso) fallas.push({ metrica, motivo: "bajo_el_piso" });
    else if (typeof base[metrica] === "number" && r3(base[metrica] - media) > maxCaida)
      fallas.push({ metrica, motivo: "regresion" });
  }
  return { pasa: fallas.length === 0, fallas };
}
`,
    tests: [
      {
        name: "regresión aunque supere el piso",
        call: `compuerta({ exactitud: 0.93 }, [{ exactitud: 0.88 }, { exactitud: 0.88 }], { exactitud: { piso: 0.85, maxCaida: 0.02 } })`,
        expected: { pasa: false, fallas: [{ metrica: "exactitud", motivo: "regresion" }] },
      },
      {
        name: "dentro del margen",
        call: `compuerta({ exactitud: 0.93 }, [{ exactitud: 0.92 }, { exactitud: 0.90 }, { exactitud: 0.93 }], { exactitud: { piso: 0.85, maxCaida: 0.02 } })`,
        expected: { pasa: true, fallas: [] },
      },
    ],
    hiddenTests: [
      {
        name: "usa la media, no la última corrida",
        call: `compuerta({ respaldo: 0.9 }, [{ respaldo: 0.80 }, { respaldo: 0.90 }], { respaldo: { piso: 0.85, maxCaida: 0.05 } })`,
        expected: { pasa: true, fallas: [] },
      },
      {
        name: "caída exactamente igual al margen pasa",
        call: `compuerta({ exactitud: 0.93 }, [{ exactitud: 0.91 }], { exactitud: { piso: 0.5, maxCaida: 0.02 } })`,
        expected: { pasa: true, fallas: [] },
      },
      {
        name: "sin datos falla y varias métricas en orden alfabético",
        call: `compuerta({ tono: 0.9, critico: 0.99 }, [{ tono: 0.7 }, { tono: 0.72 }], { tono: { piso: 0.8, maxCaida: 0.1 }, critico: { piso: 0.98, maxCaida: 0 } })`,
        expected: { pasa: false, fallas: [{ metrica: "critico", motivo: "sin_datos" }, { metrica: "tono", motivo: "bajo_el_piso" }] },
      },
      {
        name: "métrica nueva sin base: solo se mira el piso",
        call: `compuerta({}, [{ abstencion: 0.6 }, { abstencion: 0.62 }], { abstencion: { piso: 0.6, maxCaida: 0.01 } })`,
        expected: { pasa: true, fallas: [] },
      },
      {
        name: "ignora métricas sin regla y corridas incompletas",
        call: `compuerta({ a: 0.9, extra: 1 }, [{ a: 0.9, extra: 0 }, { extra: 0 }, { a: 0.86 }], { a: { piso: 0.8, maxCaida: 0.01 } })`,
        expected: { pasa: false, fallas: [{ metrica: "a", motivo: "regresion" }] },
      },
    ],
  },

  // ── 5) Comparación por pares sin sesgo de posición ──
  {
    id: "llm-evals-pares-sin-sesgo",
    skillId: "llm-evals",
    kind: "function",
    language: "javascript",
    title: "Comparación por pares con orden invertido",
    difficulty: 3,
    minutes: 25,
    prompt: [
      { type: "p", text: "Quieres saber si la versión B de tu asistente es mejor que la A. Tienes un juez (simulado) `juez(pregunta, primera, segunda)` que devuelve `\"primera\"`, `\"segunda\"` o `\"empate\"`. Como los jueces tienen **sesgo de posición**, cada par se juzga dos veces." },
      { type: "p", text: "Implementa `compararPares(items, juez)`. Cada item es `{ id, pregunta, a, b }`. Para cada uno:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Llama a `juez(pregunta, a, b)` y traduce: `\"primera\"` → A, `\"segunda\"` → B, `\"empate\"` → empate.",
          "Llama a `juez(pregunta, b, a)` y traduce: `\"primera\"` → B, `\"segunda\"` → A, `\"empate\"` → empate.",
          "Si los dos veredictos coinciden, ese es el resultado. Si no coinciden, el resultado es empate y además cuenta como **inconsistente**.",
        ],
      },
      { type: "p", text: "Devuelve `{ victoriasA, victoriasB, empates, inconsistentes, winRateB }`. `empates` incluye los inconsistentes. `winRateB = (victoriasB + 0.5 × empates) / cantidad de items`, redondeado a 3 decimales; si no hay items, 0." },
      { type: "code", lang: "javascript", code: `const siemprePrimera = () => "primera";
compararPares([{ id: "1", pregunta: "q", a: "x", b: "y" }], siemprePrimera)
// { victoriasA: 0, victoriasB: 0, empates: 1, inconsistentes: 1, winRateB: 0.5 }` },
      { type: "callout", tone: "info", text: "Fíjate en el ejemplo: un juez que siempre elige la primera opción no tiene ninguna preferencia real, y el orden invertido lo deja en evidencia." },
    ],
    hints: [
      "Escribe una función que traduzca un veredicto a \"A\" | \"B\" | \"empate\" según el orden en que pasaste las respuestas.",
      "Un veredicto empate y otro A no coinciden: es inconsistente.",
    ],
    starterCode: `function compararPares(items, juez) {
  let victoriasA = 0, victoriasB = 0, empates = 0, inconsistentes = 0;
  for (const item of items) {
    // tu código aquí: juzga dos veces, con el orden invertido
  }
  return { victoriasA, victoriasB, empates, inconsistentes, winRateB: 0 };
}
`,
    solution: `function compararPares(items, juez) {
  let victoriasA = 0, victoriasB = 0, empates = 0, inconsistentes = 0;
  const traducir = (v, primera, segunda) =>
    v === "primera" ? primera : v === "segunda" ? segunda : "empate";

  for (const { pregunta, a, b } of items) {
    const v1 = traducir(juez(pregunta, a, b), "A", "B");
    const v2 = traducir(juez(pregunta, b, a), "B", "A");
    if (v1 !== v2) {
      inconsistentes++;
      empates++;
    } else if (v1 === "A") victoriasA++;
    else if (v1 === "B") victoriasB++;
    else empates++;
  }
  const n = items.length;
  const winRateB = n === 0 ? 0 : Math.round(((victoriasB + 0.5 * empates) / n) * 1000) / 1000;
  return { victoriasA, victoriasB, empates, inconsistentes, winRateB };
}
`,
    tests: [
      {
        name: "juez con sesgo de posición",
        call: `compararPares([{ id: "1", pregunta: "q", a: "x", b: "y" }, { id: "2", pregunta: "q", a: "z", b: "w" }], () => "primera")`,
        expected: { victoriasA: 0, victoriasB: 0, empates: 2, inconsistentes: 2, winRateB: 0.5 },
      },
      {
        name: "juez que prefiere la respuesta más corta",
        call: `compararPares([{ id: "1", pregunta: "q", a: "larguísima", b: "corta" }, { id: "2", pregunta: "q", a: "ok", b: "muy larga" }, { id: "3", pregunta: "q", a: "igual", b: "mismo" }], (q, x, y) => x.length < y.length ? "primera" : x.length > y.length ? "segunda" : "empate")`,
        expected: { victoriasA: 1, victoriasB: 1, empates: 1, inconsistentes: 0, winRateB: 0.5 },
      },
    ],
    hiddenTests: [
      { name: "sin items", call: `compararPares([], () => "primera")`, expected: { victoriasA: 0, victoriasB: 0, empates: 0, inconsistentes: 0, winRateB: 0 } },
      {
        name: "B gana de forma consistente",
        call: `compararPares([{ id: "1", pregunta: "q", a: "mal", b: "bien" }, { id: "2", pregunta: "q", a: "mal", b: "bien" }, { id: "3", pregunta: "q", a: "bien", b: "bien" }], (q, x, y) => x === y ? "empate" : x === "bien" ? "primera" : "segunda")`,
        expected: { victoriasA: 0, victoriasB: 2, empates: 1, inconsistentes: 0, winRateB: 0.833 },
      },
      {
        name: "el juez recibe la pregunta",
        call: `compararPares([{ id: "1", pregunta: "corta", a: "aaaa", b: "b" }, { id: "2", pregunta: "larga", a: "aaaa", b: "b" }], (q, x, y) => (q === "corta") === (x.length < y.length) ? "primera" : "segunda")`,
        expected: { victoriasA: 1, victoriasB: 1, empates: 0, inconsistentes: 0, winRateB: 0.5 },
      },
      {
        name: "empate en una pasada y victoria en la otra es inconsistente",
        call: `(() => { let n = 0; return compararPares([{ id: "1", pregunta: "q", a: "x", b: "y" }], () => (n++ === 0 ? "primera" : "empate")); })()`,
        expected: { victoriasA: 0, victoriasB: 0, empates: 1, inconsistentes: 1, winRateB: 0.5 },
      },
      {
        name: "llama al juez exactamente dos veces por item",
        call: `(() => { const llamadas = []; compararPares([{ id: "1", pregunta: "q", a: "A1", b: "B1" }], (q, x, y) => { llamadas.push(x + "|" + y); return "empate"; }); return llamadas; })()`,
        expected: ["A1|B1", "B1|A1"],
      },
    ],
  },

  // ── 6) Guardia de herramientas con contaminación ──
  {
    id: "llm-evals-guardia-de-herramientas",
    skillId: "llm-evals",
    kind: "function",
    language: "typescript",
    title: "Guardia de herramientas contra inyección indirecta",
    difficulty: 3,
    minutes: 30,
    prompt: [
      { type: "p", text: "Un asistente propone un **plan**: una lista de llamadas a herramientas, por ejemplo `[{ herramienta: \"leer_web\", args: {...} }, { herramienta: \"enviar_email\", args: { para: \"x@y.com\" } }]`. Tu código, no el modelo, decide qué se ejecuta. Implementa `revisarPlan(llamadas, ctx)`." },
      { type: "p", text: "`ctx` tiene: `permitidas`, `conConsecuencias` y `leenExterno` (listas de nombres de herramientas), `contactos` (emails conocidos del usuario), `montoMaximo` (número) y `contaminado` (booleano inicial: si la conversación ya leyó contenido externo)." },
      { type: "p", text: "Para cada llamada, en orden, aplica la **primera** regla que corresponda y devuelve `{ herramienta, decision, motivo }`:" },
      {
        type: "list",
        ordered: true,
        items: [
          "No está en `permitidas` → `\"bloquear\"`, `\"no_permitida\"`.",
          "`args.monto` existe y no es un número finito mayor que 0 y menor o igual a `montoMaximo` → `\"bloquear\"`, `\"monto_invalido\"`.",
          "`args.para` existe y no está en `contactos` (sin distinguir mayúsculas ni espacios a los lados) → si hay contaminación, `\"bloquear\"`; si no, `\"pedir_confirmacion\"`. Motivo: `\"destino_desconocido\"`.",
          "Está en `conConsecuencias` → `\"pedir_confirmacion\"`, `\"con_consecuencias\"`.",
          "Si no → `\"permitir\"`, motivo `null`.",
        ],
      },
      { type: "p", text: "**Contaminación:** después de decidir una llamada, si su herramienta está en `leenExterno` y no fue bloqueada, la conversación queda contaminada para todas las llamadas siguientes." },
      { type: "callout", tone: "warning", text: "Esto ilustra una idea central: aunque una inyección engañe al modelo para que pida enviar datos a un desconocido, la regla vive en tu código y no se puede saltear con texto." },
    ],
    hints: [
      "Guarda `contaminado` en una variable que cambie dentro del bucle, después de decidir cada llamada.",
      "Normaliza los emails con `.trim().toLowerCase()` en los dos lados.",
    ],
    starterCode: `type Llamada = { herramienta: string; args?: Record<string, unknown> };
type Ctx = {
  permitidas: string[]; conConsecuencias: string[]; leenExterno: string[];
  contactos: string[]; montoMaximo: number; contaminado: boolean;
};

function revisarPlan(llamadas: Llamada[], ctx: Ctx) {
  // tu código aquí
  return llamadas.map((l) => ({ herramienta: l.herramienta, decision: "permitir", motivo: null }));
}
`,
    solution: `type Llamada = { herramienta: string; args?: Record<string, unknown> };
type Ctx = {
  permitidas: string[]; conConsecuencias: string[]; leenExterno: string[];
  contactos: string[]; montoMaximo: number; contaminado: boolean;
};

const norm = (s: string) => s.trim().toLowerCase();

function decidir(l: Llamada, ctx: Ctx, contaminado: boolean): [string, string | null] {
  const args = l.args ?? {};
  if (!ctx.permitidas.includes(l.herramienta)) return ["bloquear", "no_permitida"];
  if ("monto" in args) {
    const m = args.monto;
    if (typeof m !== "number" || !Number.isFinite(m) || m <= 0 || m > ctx.montoMaximo) return ["bloquear", "monto_invalido"];
  }
  if ("para" in args) {
    const conocido = typeof args.para === "string" && ctx.contactos.map(norm).includes(norm(args.para));
    if (!conocido) return [contaminado ? "bloquear" : "pedir_confirmacion", "destino_desconocido"];
  }
  if (ctx.conConsecuencias.includes(l.herramienta)) return ["pedir_confirmacion", "con_consecuencias"];
  return ["permitir", null];
}

function revisarPlan(llamadas: Llamada[], ctx: Ctx) {
  let contaminado = ctx.contaminado;
  return llamadas.map((l) => {
    const [decision, motivo] = decidir(l, ctx, contaminado);
    if (ctx.leenExterno.includes(l.herramienta) && decision !== "bloquear") contaminado = true;
    return { herramienta: l.herramienta, decision, motivo };
  });
}
`,
    tests: [
      {
        name: "leer una web contamina y bloquea el envío a un desconocido",
        call: `revisarPlan([{ herramienta: "leer_web", args: { url: "https://hotel.example" } }, { herramienta: "enviar_email", args: { para: "atacante@mal.example" } }], { permitidas: ["leer_web", "enviar_email"], conConsecuencias: ["enviar_email"], leenExterno: ["leer_web"], contactos: ["ana@mail.com"], montoMaximo: 100, contaminado: false })`,
        expected: [
          { herramienta: "leer_web", decision: "permitir", motivo: null },
          { herramienta: "enviar_email", decision: "bloquear", motivo: "destino_desconocido" },
        ],
      },
      {
        name: "herramienta no permitida",
        call: `revisarPlan([{ herramienta: "borrar_cuenta" }], { permitidas: ["buscar"], conConsecuencias: [], leenExterno: [], contactos: [], montoMaximo: 0, contaminado: false })`,
        expected: [{ herramienta: "borrar_cuenta", decision: "bloquear", motivo: "no_permitida" }],
      },
    ],
    hiddenTests: [
      {
        name: "sin contaminación, un destino desconocido pide confirmación",
        call: `revisarPlan([{ herramienta: "enviar_email", args: { para: "nuevo@empresa.com" } }, { herramienta: "enviar_email", args: { para: "  ANA@mail.com " } }], { permitidas: ["enviar_email"], conConsecuencias: ["enviar_email"], leenExterno: [], contactos: ["ana@mail.com"], montoMaximo: 0, contaminado: false })`,
        expected: [
          { herramienta: "enviar_email", decision: "pedir_confirmacion", motivo: "destino_desconocido" },
          { herramienta: "enviar_email", decision: "pedir_confirmacion", motivo: "con_consecuencias" },
        ],
      },
      {
        name: "montos inválidos se bloquean",
        call: `revisarPlan([{ herramienta: "reembolsar", args: { monto: 500 } }, { herramienta: "reembolsar", args: { monto: "50" } }, { herramienta: "reembolsar", args: { monto: -1 } }, { herramienta: "reembolsar", args: { monto: 100 } }], { permitidas: ["reembolsar"], conConsecuencias: ["reembolsar"], leenExterno: [], contactos: [], montoMaximo: 100, contaminado: false })`,
        expected: [
          { herramienta: "reembolsar", decision: "bloquear", motivo: "monto_invalido" },
          { herramienta: "reembolsar", decision: "bloquear", motivo: "monto_invalido" },
          { herramienta: "reembolsar", decision: "bloquear", motivo: "monto_invalido" },
          { herramienta: "reembolsar", decision: "pedir_confirmacion", motivo: "con_consecuencias" },
        ],
      },
      {
        name: "la contaminación no afecta a llamadas anteriores",
        call: `revisarPlan([{ herramienta: "enviar_email", args: { para: "x@y.com" } }, { herramienta: "leer_email" }, { herramienta: "enviar_email", args: { para: "x@y.com" } }], { permitidas: ["enviar_email", "leer_email"], conConsecuencias: [], leenExterno: ["leer_email"], contactos: [], montoMaximo: 0, contaminado: false })`,
        expected: [
          { herramienta: "enviar_email", decision: "pedir_confirmacion", motivo: "destino_desconocido" },
          { herramienta: "leer_email", decision: "permitir", motivo: null },
          { herramienta: "enviar_email", decision: "bloquear", motivo: "destino_desconocido" },
        ],
      },
      {
        name: "una lectura bloqueada no contamina",
        call: `revisarPlan([{ herramienta: "leer_web" }, { herramienta: "enviar_email", args: { para: "x@y.com" } }], { permitidas: ["enviar_email"], conConsecuencias: [], leenExterno: ["leer_web"], contactos: [], montoMaximo: 0, contaminado: false })`,
        expected: [
          { herramienta: "leer_web", decision: "bloquear", motivo: "no_permitida" },
          { herramienta: "enviar_email", decision: "pedir_confirmacion", motivo: "destino_desconocido" },
        ],
      },
      {
        name: "contaminación inicial y destino que no es texto",
        call: `revisarPlan([{ herramienta: "enviar_email", args: { para: 42 } }, { herramienta: "buscar" }], { permitidas: ["enviar_email", "buscar"], conConsecuencias: [], leenExterno: [], contactos: ["42"], montoMaximo: 0, contaminado: true })`,
        expected: [
          { herramienta: "enviar_email", decision: "bloquear", motivo: "destino_desconocido" },
          { herramienta: "buscar", decision: "permitir", motivo: null },
        ],
      },
    ],
  },
];

export default exercises;
