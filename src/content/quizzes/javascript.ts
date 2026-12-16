import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "js-01",
    skillId: "javascript",
    difficulty: 1,
    prompt: "¿Qué devuelve `typeof null` en JavaScript?",
    options: ["`'null'`", "`'undefined'`", "`'object'`", "`'none'`"],
    answer: 2,
    explanation:
      "Es una peculiaridad histórica del lenguaje: `typeof null` devuelve `'object'`, aunque `null` sea un tipo primitivo.",
  },
  {
    id: "js-02",
    skillId: "javascript",
    difficulty: 1,
    prompt: "¿Cuál de estos valores es truthy?",
    options: ["`[]`", "`0`", "`''` (cadena vacía)", "`NaN`"],
    answer: 0,
    explanation:
      "Un array vacío es un objeto y todos los objetos son truthy. `0`, la cadena vacía y `NaN` están entre los pocos valores falsy.",
  },
  {
    id: "js-03",
    skillId: "javascript",
    difficulty: 1,
    prompt: "¿Qué muestra `console.log('5' + 2)`?",
    options: ["`7`", "`NaN`", "Un TypeError", "`'52'`"],
    answer: 3,
    explanation:
      "Si uno de los operandos de `+` es un string, JavaScript convierte el otro a string y concatena.",
  },
  {
    id: "js-04",
    skillId: "javascript",
    difficulty: 2,
    prompt: "Si `cantidad` vale `0`, ¿qué devuelve `cantidad ?? 10`?",
    options: ["`10`", "`0`", "`undefined`", "`null`"],
    answer: 1,
    explanation:
      "El operador `??` solo sustituye `null` y `undefined`; un `0` se mantiene. Con `||` sí se obtendría 10.",
  },
  {
    id: "js-05",
    skillId: "javascript",
    difficulty: 2,
    prompt:
      "Una función `crearContador` declara `let cuenta = 0` y devuelve otra función que hace `return ++cuenta`. ¿Qué mecanismo permite que la función devuelta siga accediendo a `cuenta`?",
    options: [
      "El hoisting de variables",
      "La herencia por prototipos",
      "Un closure",
      "El objeto global `globalThis`",
    ],
    answer: 2,
    explanation:
      "La función interna forma un closure: recuerda las variables del scope donde se creó aunque la función externa ya haya terminado.",
  },
  {
    id: "js-06",
    skillId: "javascript",
    difficulty: 2,
    prompt:
      "Tienes dos peticiones `fetch` independientes dentro de una función `async`. ¿Cuál es la forma más eficiente de esperarlas?",
    options: [
      "Un `await` para cada una, una tras otra",
      "`await Promise.all([pedirA(), pedirB()])`",
      "Envolver cada una en un `setTimeout`",
      "Usar `fetch` síncrono",
    ],
    answer: 1,
    explanation:
      "`Promise.all` lanza ambas peticiones a la vez y espera a que terminen; los `await` secuenciales hacen que la segunda espere sin necesidad a la primera.",
  },
  {
    id: "js-07",
    skillId: "javascript",
    difficulty: 3,
    prompt:
      "¿En qué orden se imprimen los mensajes? `setTimeout(() => log('A'), 0); Promise.resolve().then(() => log('B')); log('C');`",
    options: ["A, B, C", "C, A, B", "B, C, A", "C, B, A"],
    answer: 3,
    explanation:
      "Primero se ejecuta el código síncrono (C), después se vacía la cola de microtareas (B) y por último se procesa la macrotarea del temporizador (A).",
  },
  {
    id: "js-08",
    skillId: "javascript",
    difficulty: 3,
    prompt:
      "Un módulo ES exporta `export let total = 0;` y una función que lo incrementa. Otro módulo importa `total` y llama a esa función. ¿Qué valor ve el importador después?",
    options: [
      "El valor actualizado, porque las importaciones ESM son enlaces vivos",
      "Siempre 0, porque el import hace una copia",
      "`undefined`, porque no se puede exportar `let`",
      "Un error, porque las importaciones son de solo lectura y bloquean al exportador",
    ],
    answer: 0,
    explanation:
      "En ESM las importaciones son enlaces vivos al binding original: el importador no puede reasignarlo, pero sí ve los cambios que hace el módulo exportador.",
  },
  {
    id: "js-09",
    skillId: "javascript",
    difficulty: 1,
    prompt: "¿Qué devuelve `[10, 9, 1].sort()`?",
    options: ["`[1, 9, 10]`", "`[10, 9, 1]`", "`[1, 10, 9]`", "`[9, 10, 1]`"],
    answer: 2,
    explanation:
      "Sin comparador, `sort` convierte los elementos a string y los ordena lexicográficamente: '1' < '10' < '9'. Para números usa `(a, b) => a - b`.",
  },
  {
    id: "js-10",
    skillId: "javascript",
    difficulty: 1,
    prompt: "¿Cuál es la forma idiomática de eliminar duplicados de un array de primitivos `lista`?",
    options: ["`[...new Set(lista)]`", "`lista.unique()`", "`Object.keys(lista)`", "`lista.filter(Boolean)`"],
    answer: 0,
    explanation:
      "Un `Set` solo guarda valores únicos y el spread lo convierte de nuevo en array, conservando el orden de primera aparición.",
  },
  {
    id: "js-11",
    skillId: "javascript",
    difficulty: 1,
    prompt: "¿Qué ocurre con un campo de clase declarado como `#saldo`?",
    options: [
      "Es una convención: se puede leer desde fuera como `obj.saldo`",
      "Se puede leer desde fuera con `obj['#saldo']`",
      "Solo es privado cuando se compila con TypeScript",
      "Es realmente privado: acceder a él fuera de la clase es un error de sintaxis",
    ],
    answer: 3,
    explanation:
      "Los campos `#privados` son parte del lenguaje; solo el código dentro del cuerpo de la clase puede acceder a ellos.",
  },
  {
    id: "js-12",
    skillId: "javascript",
    difficulty: 1,
    prompt: "¿Por qué conviene lanzar `new Error('...')` en lugar de `throw 'algo falló'`?",
    options: [
      "Porque lanzar strings está prohibido por el lenguaje",
      "Porque los objetos `Error` incluyen el `stack` con el origen del fallo",
      "Porque un string no se puede capturar con `catch`",
      "Porque `throw` con string detiene el event loop",
    ],
    answer: 1,
    explanation:
      "Se puede lanzar cualquier valor, pero solo las instancias de `Error` registran la pila de llamadas, imprescindible para depurar.",
  },
  {
    id: "js-13",
    skillId: "javascript",
    difficulty: 2,
    prompt:
      "Dentro de una clase defines `guardar() { console.log(this.id) }` y registras `boton.addEventListener('click', this.guardar)`. ¿Qué ocurre al hacer clic?",
    options: [
      "Imprime el `id` correctamente",
      "Lanza un error de sintaxis",
      "`this` ya no es la instancia: apunta al botón, así que imprime `undefined` o el id del elemento",
      "El listener nunca se ejecuta",
    ],
    answer: 2,
    explanation:
      "Al pasar el método suelto se pierde su receptor; el navegador lo invoca con `this` igual al elemento. Usa una flecha o `bind`.",
  },
  {
    id: "js-14",
    skillId: "javascript",
    difficulty: 2,
    prompt: "¿Qué imprime este código? `function* g() { yield 1; yield 2; } const it = g(); console.log([...it], [...it]);`",
    options: ["`[1, 2] [1, 2]`", "`[1, 2] []`", "`[] []`", "Un TypeError"],
    answer: 1,
    explanation:
      "Un iterador se consume una sola vez: el primer spread lo agota y el segundo no obtiene elementos.",
  },
  {
    id: "js-15",
    skillId: "javascript",
    difficulty: 2,
    prompt: "¿Qué diferencia hay entre `for...in` y `for...of` sobre un array?",
    options: [
      "`for...in` recorre las claves enumerables (como strings, incluidas heredadas); `for...of` recorre los valores",
      "Son equivalentes; solo cambia el rendimiento",
      "`for...of` recorre los índices y `for...in` los valores",
      "`for...in` solo funciona con `Map`",
    ],
    answer: 0,
    explanation:
      "`for...in` está pensado para propiedades de objetos y devuelve índices como strings; `for...of` usa el protocolo de iteración y entrega valores.",
  },
  {
    id: "js-16",
    skillId: "javascript",
    difficulty: 2,
    prompt:
      "Dentro de un `try`, una función async hace `return guardar()` (sin `await`) y `guardar()` rechaza. ¿Qué pasa con el `catch` de ese `try`?",
    options: [
      "Captura el error normalmente",
      "Captura el error solo si es un `TypeError`",
      "El error se pierde para siempre",
      "No se ejecuta: el rechazo se propaga a quien llamó a la función",
    ],
    answer: 3,
    explanation:
      "Sin `await`, la promesa se devuelve antes de resolverse y el `try` ya terminó. Con `return await guardar()` el `catch` sí lo captura.",
  },
  {
    id: "js-17",
    skillId: "javascript",
    difficulty: 2,
    prompt: "¿Cuándo es preferible un `Map` a un objeto literal como diccionario?",
    options: [
      "Nunca: los objetos siempre son más rápidos",
      "Cuando las claves no son strings, vienen del usuario o hay muchas inserciones y borrados",
      "Solo cuando necesitas serializar a JSON directamente",
      "Solo cuando las claves son números consecutivos",
    ],
    answer: 1,
    explanation:
      "`Map` acepta claves de cualquier tipo, no hereda propiedades de `Object.prototype` (evitando colisiones y pollution), conoce su `size` y está optimizado para cambios frecuentes.",
  },
  {
    id: "js-18",
    skillId: "javascript",
    difficulty: 3,
    prompt:
      "Una función de merge profundo recorre con `for...in` el JSON `{\"__proto__\": {\"admin\": true}}` del usuario y asigna recursivamente. Después, ¿qué devuelve `({}).admin`?",
    options: ["`undefined`", "`true`", "Un TypeError", "`null`"],
    answer: 1,
    explanation:
      "Es prototype pollution: `destino['__proto__']` resuelve a `Object.prototype`, y la asignación recursiva añade `admin` a todos los objetos.",
  },
  {
    id: "js-19",
    skillId: "javascript",
    difficulty: 3,
    prompt: "Dentro de la trampa `set` de un `Proxy`, ¿por qué se recomienda `return Reflect.set(target, prop, value, receiver)`?",
    options: [
      "Porque `target[prop] = value` está prohibido dentro de un Proxy",
      "Porque `Reflect.set` es más rápido que la asignación",
      "Porque desactiva las invariantes del Proxy",
      "Porque respeta setters heredados y el `receiver`, y devuelve el booleano que la trampa debe retornar",
    ],
    answer: 3,
    explanation:
      "`Reflect` replica la semántica exacta de la operación por defecto, incluido el `receiver`, y su valor de retorno indica éxito, que es lo que espera la trampa `set`.",
  },
  {
    id: "js-20",
    skillId: "javascript",
    difficulty: 3,
    prompt: "¿Cuál de estos patrones es la causa más típica de una fuga de memoria en una SPA?",
    options: [
      "Crear muchos objetos temporales dentro de un `map`",
      "Usar `const` en lugar de `let`",
      "Registrar un listener en `window` al montar un componente y no quitarlo al desmontarlo",
      "Usar `WeakMap` para asociar datos a nodos del DOM",
    ],
    answer: 2,
    explanation:
      "El listener global mantiene vivo su closure y todo lo que referencia, incluido el componente desmontado. Los objetos temporales de vida corta son baratos para el GC generacional.",
  },
  {
    id: "js-21",
    skillId: "javascript",
    difficulty: 3,
    prompt:
      "¿Qué imprime? `async function f() { console.log(1); await null; console.log(2); } f(); console.log(3);`",
    options: ["1, 3, 2", "1, 2, 3", "3, 1, 2", "1, 3 y nunca 2"],
    answer: 0,
    explanation:
      "La función async se ejecuta síncronamente hasta el primer `await`; el resto se encola como microtarea y se ejecuta después del código síncrono que imprime 3.",
  },
  {
    id: "js-22",
    skillId: "javascript",
    difficulty: 3,
    prompt: "Un test de Vitest hace `it('guarda', () => { guardar().then((r) => expect(r.ok).toBe(true)); })`. ¿Cuál es el problema?",
    options: [
      "`expect` no funciona dentro de `then`",
      "Ninguno: Vitest espera automáticamente todas las promesas creadas",
      "Falta un `vi.fn()` para `guardar`",
      "El test termina antes de que la aserción se ejecute, así que pasa aunque `guardar` falle",
    ],
    answer: 3,
    explanation:
      "Si el callback no devuelve ni espera la promesa, el runner da el test por terminado de inmediato. Usa `async` + `await` o `return` de la promesa.",
  },
];

export default questions;
