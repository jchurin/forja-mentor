import type { Lesson } from "../../types";

/** Node.js (formato guiado): lecciones 1–8. Ver docs/curriculum/nodejs.md */
const lessons: Lesson[] = [
  {
    slug: "nodejs-que-es-node",
    title: "Qué es Node.js y tu primer programa",
    summary: "Qué es Node.js, en qué se diferencia del navegador, qué versión instalar y cómo ejecutar tu primer archivo JavaScript desde la terminal.",
    skillId: "nodejs",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué es Node, elegir qué versión instalar y ejecutar tu primer archivo JavaScript desde la terminal.",
    blocks: [
      {
        type: "p",
        text: "Tienes una carpeta con 500 fotos del viaje y quieres renombrarlas todas con la fecha. O armaste una página para tu emprendimiento y ahora necesitas un servidor que guarde los pedidos. Ya sabes algo de JavaScript, pero ese JavaScript vive dentro del navegador, y el navegador no puede tocar los archivos de tu disco ni quedarse escuchando pedidos de otras personas.",
      },
      {
        type: "term",
        term: "Node.js",
        definition: "un programa que ejecuta JavaScript fuera del navegador: en tu computadora o en un servidor. Con él puedes leer archivos, hablar con bases de datos y responder pedidos por internet.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en JavaScript como un idioma y en el motor V8 como un cocinero que entiende ese idioma. El navegador es una cocina con ciertas herramientas (la pantalla, los botones). Node es otra cocina, con otras herramientas: el disco, la red, los procesos. El cocinero es el mismo; cambia lo que tiene a mano.",
      },
      { type: "h2", text: "Qué hay dentro de Node" },
      {
        type: "p",
        text: "Node junta tres piezas. **V8**, el motor de JavaScript de Chrome, que lee y ejecuta tu código. **libuv**, una librería que habla con el sistema operativo para leer archivos o usar la red sin quedarse esperando. Y una colección de **módulos integrados**, como `node:fs` para archivos o `node:http` para servidores.",
      },
      {
        type: "term",
        term: "Runtime (entorno de ejecución)",
        definition: "el programa que ejecuta tu código y le da herramientas para hacer cosas en el mundo real. Node es un runtime de JavaScript; el navegador es otro.",
      },
      {
        type: "compare",
        caption: "El mismo lenguaje, dos runtimes con herramientas distintas",
        columns: ["Navegador", "Node.js"],
        rows: [
          { label: "Dónde corre", values: ["En el dispositivo de cada usuario", "En tu compu o en un servidor"] },
          { label: "Puede usar `document` y la página", values: ["Sí", "No: no hay página"] },
          { label: "Puede leer y escribir archivos", values: ["No, por seguridad", "Sí, con `node:fs`"] },
          { label: "Para qué se usa", values: ["Interfaces y botones", "APIs, scripts, herramientas"] },
        ],
      },
      {
        type: "check",
        question: "Necesitas un programa que cada noche lea un archivo de ventas del disco de un servidor y mande un resumen por correo. ¿Dónde lo ejecutarías?",
        options: [
          "En el navegador, porque JavaScript nació ahí y una pestaña abierta puede leer los archivos del servidor.",
          "En Node, porque necesitas leer archivos del disco y correr sin que nadie abra una página.",
          "En ninguno: JavaScript solo responde a clics del usuario y no sirve para tareas programadas de noche.",
        ],
        answer: 1,
        explanation: "El navegador no puede leer el disco del servidor ni ejecutarse solo a medianoche. Node corre en el servidor, tiene acceso a archivos y red, y puede programarse para ejecutarse cuando quieras.",
      },
      { type: "h2", text: "Qué versión instalar" },
      {
        type: "p",
        text: "En nodejs.org vas a ver varias versiones. Cada una pasa por una etapa de pruebas y después se vuelve **LTS**, la que se usa en las empresas. A fines de 2026, Node 26 es la LTS activa y Node 24 sigue recibiendo arreglos de seguridad. Desde Node 27, sale una versión nueva por año y todas se vuelven LTS.",
      },
      {
        type: "term",
        term: "LTS (Long Term Support)",
        definition: "una versión con soporte largo: recibe arreglos de seguridad durante unos dos años y medio. Es la que conviene usar en cualquier proyecto real.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si trabajas en varios proyectos, instala Node con un gestor de versiones como `nvm`, `fnm` o `volta`. Así cada proyecto usa la versión que necesita y cambias entre ellas con un comando, sin reinstalar nada.",
      },
      { type: "h2", text: "Tu primer programa" },
      {
        type: "p",
        text: "Crea un archivo `hola.js`. Es JavaScript común, con un detalle propio de Node: `process`, un objeto global con información del programa que está corriendo. `process.argv` es la lista de palabras que escribiste en la terminal y `process.version` dice qué versión de Node usas.",
      },
      {
        type: "code",
        lang: "js",
        code: `// hola.js
const nombre = process.argv[2] ?? "mundo"; // la primera palabra después del archivo
console.log(\`Hola, \${nombre}\`);
console.log(\`Estás usando Node \${process.version}\`);`,
      },
      {
        type: "code",
        lang: "bash",
        code: `node --version      # confirma que Node está instalado
node hola.js Ana    # imprime: Hola, Ana`,
        caption: "En la terminal escribes `node` y el archivo: Node lo lee, lo ejecuta y termina.",
      },
      {
        type: "try",
        prompt: "Ejecuta `node` solo, sin archivo. Se abre una consola donde escribes JavaScript y ves el resultado al instante. Prueba `2 + 2` y `process.platform`. ¿Qué te devuelve el segundo?",
        answer: "`process.platform` dice en qué sistema operativo corre Node: `'linux'`, `'darwin'` (macOS) o `'win32'` (Windows). Esa consola se llama REPL y es ideal para probar ideas cortas. Sales con `.exit` o con Ctrl+C dos veces.",
      },
      {
        type: "check",
        question: "Tu equipo arranca una API que va a estar en producción varios años. En la web ves una versión de pruebas recién salida y la LTS activa. ¿Cuál eliges?",
        options: [
          "La de pruebas, porque es la más nueva, trae más funciones y así no tendrás que actualizar nunca.",
          "La LTS activa, porque recibe arreglos de seguridad durante años y es estable.",
          "Cualquiera: todas las versiones de Node funcionan igual.",
        ],
        answer: 1,
        explanation: "Las versiones de pruebas pueden cambiar o romper cosas y tienen soporte corto. En producción se usa una LTS y se planifica la actualización antes de que termine su soporte.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya ejecutaste JavaScript fuera del navegador. La pregunta interesante es cómo Node atiende a miles de personas a la vez usando un solo hilo. Esa es la idea que hace especial a Node, y la vas a ver en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Node.js es un runtime: ejecuta JavaScript fuera del navegador y le da acceso a archivos, red y procesos.",
      "Por dentro combina el motor V8, la librería libuv y módulos integrados como `node:fs` y `node:http`.",
      "En proyectos reales usa siempre una versión LTS; a fines de 2026, Node 26 es la LTS activa.",
      "Ejecutas un archivo con `node archivo.js` y lees lo que escribió el usuario en `process.argv`.",
    ],
  },
  {
    slug: "nodejs-un-hilo-que-no-se-bloquea",
    title: "Un solo hilo que no se bloquea",
    summary: "Cómo Node atiende miles de pedidos con un solo hilo: el event loop, la entrada/salida no bloqueante y el código que congela un servidor.",
    skillId: "nodejs",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "explicar cómo Node atiende muchos pedidos a la vez con un solo hilo y detectar el código que congela un servidor.",
    blocks: [
      {
        type: "p",
        text: "Es viernes a la noche y mil personas abren a la vez una app de delivery hecha con Node. Cada pedido necesita consultar la base de datos, que tarda unos milisegundos en responder. Node ejecuta tu JavaScript en un solo hilo. ¿Cómo puede atender a mil personas si solo hace una cosa por vez?",
      },
      {
        type: "term",
        term: "Hilo",
        definition: "una línea de trabajo dentro de un programa: ejecuta instrucciones de a una. Muchos servidores usan un hilo por usuario; Node usa uno solo para tu código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mozo de restaurante. Toma el pedido de la mesa 1, lo deja en la cocina y no se queda parado mirando la olla: va a la mesa 2. Cuando un plato está listo, la cocina avisa y él lo lleva. Un solo mozo atiende muchas mesas porque **nunca espera de brazos cruzados**. La analogía se rompe en un punto: en Node, la cocina (el sistema operativo) sí tiene varios cocineros trabajando a la vez.",
      },
      { type: "h2", text: "Esperar sin quedarse quieto" },
      {
        type: "p",
        text: "Casi todo lo que hace un servidor es esperar: a que el disco devuelva un archivo, a que la base de datos responda, a que otra API conteste. A ese tipo de trabajo se le llama **entrada/salida**. Node no espera: pide la operación al sistema operativo y sigue con lo siguiente.",
      },
      {
        type: "term",
        term: "Entrada/salida (I/O)",
        definition: "cualquier operación que va afuera de tu programa y vuelve: leer un archivo, consultar una base de datos, llamar a una API. Casi siempre es más lenta que tu propio código.",
      },
      {
        type: "term",
        term: "Callback",
        definition: "una función que le pasas a otra para que la llame más tarde, cuando algo termine. Por ejemplo: «cuando llegue el archivo, ejecuta esto».",
      },
      {
        type: "p",
        text: "Cuando la operación termina, su callback se anota en una fila de espera. Un ciclo que nunca para, el **event loop**, revisa esa fila y ejecuta cada callback cuando el hilo queda libre. Las conexiones de red las vigila el propio sistema operativo; algunas tareas, como varias de archivos o de criptografía, van a un grupo chico de hilos auxiliares de libuv.",
      },
      {
        type: "term",
        term: "Event loop",
        definition: "el ciclo de Node que, una y otra vez, toma la siguiente tarea lista (un pedido nuevo, un archivo que terminó de leerse) y ejecuta el código que la atiende.",
      },
      {
        type: "diagram",
        caption: "Tu código solo usa el hilo para dar órdenes y procesar respuestas; la espera ocurre afuera.",
        layout: "flow",
        nodes: [
          { label: "Llega un pedido", sub: "tu código empieza a atenderlo" },
          { label: "Pide datos a la base", sub: "y suelta el hilo" },
          { label: "Atiende otros pedidos", sub: "mientras la base trabaja", highlight: true },
          { label: "La base responde", sub: "el callback va a la fila" },
          { label: "El event loop lo ejecuta", sub: "y se envía la respuesta" },
        ],
      },
      {
        type: "check",
        question: "Un pedido tarda 200 ms porque espera a la base de datos. Durante esos 200 ms, ¿qué hace el hilo de Node?",
        options: [
          "Se queda esperando la respuesta de la base y, mientras tanto, no atiende a nadie más.",
          "Atiende otros pedidos; cuando la base responde, retoma el primero.",
          "Crea un hilo nuevo para cada pedido que espera.",
        ],
        answer: 1,
        explanation: "La espera ocurre en el sistema operativo, no en tu hilo. Por eso un solo proceso de Node puede mantener miles de pedidos en curso. Node no crea un hilo por pedido: esa es justamente la diferencia con otros servidores.",
      },
      { type: "h2", text: "Cómo se congela un servidor" },
      {
        type: "p",
        text: "El modelo tiene una condición: tu código tiene que soltar el hilo rápido. Si un callback se pone a calcular durante tres segundos, nadie más recibe respuesta durante esos tres segundos. Mira la diferencia en este servidor:",
      },
      {
        type: "code",
        lang: "js",
        code: `import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

createServer(async (req, res) => {
  if (req.url === "/lento") {
    const fin = Date.now() + 3000;
    while (Date.now() < fin) {} // MAL: ocupa el hilo 3 s; todos esperan
    return res.end("terminé");
  }
  const texto = await readFile("bienvenida.txt", "utf8"); // BIEN: espera sin ocupar el hilo
  res.end(texto);
}).listen(3000);`,
        caption: "Mientras alguien está en `/lento`, ni siquiera la página de bienvenida responde.",
      },
      {
        type: "p",
        text: "El `await readFile` pausa solo esa función: el hilo queda libre para otros pedidos. El bucle `while`, en cambio, nunca suelta el hilo. Las causas reales de bloqueo son parecidas, aunque menos obvias:",
      },
      {
        type: "list",
        items: [
          "Funciones síncronas como `readFileSync` o `pbkdf2Sync` dentro de un pedido.",
          "`JSON.parse` o `JSON.stringify` de datos enormes.",
          "Expresiones regulares mal escritas que tardan muchísimo con ciertos textos.",
          "Cálculos pesados: redimensionar imágenes, comprimir, ordenar millones de elementos.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las funciones que terminan en `Sync` no son malas en sí: en un script o al arrancar la app (para leer la configuración, por ejemplo) están bien. El problema es usarlas dentro del código que atiende pedidos.",
      },
      {
        type: "try",
        prompt: "Un endpoint genera un informe en PDF que tarda 2 segundos de cálculo puro. Los usuarios se quejan de que toda la app se pone lenta cuando alguien pide un informe. ¿Qué está pasando?",
        answer: "Esos 2 segundos de cálculo ocupan el único hilo de tu código, así que todos los demás pedidos esperan. No es I/O que Node pueda delegar: es CPU. La salida es mover ese trabajo a otro hilo (worker thread) o a otro servicio, como verás más adelante en la ruta.",
      },
      {
        type: "check",
        question: "¿Cuál de estos endpoints es más probable que congele tu servidor para todos los usuarios?",
        options: [
          "Uno que hace tres consultas a la base de datos con `await`.",
          "Uno que llama a una API externa lenta que tarda 5 segundos en responder cada pedido.",
          "Uno que ordena en memoria un array de 5 millones de productos en cada pedido.",
        ],
        answer: 2,
        explanation: "Esperar a la base o a una API externa es I/O: Node suelta el hilo mientras tanto. Ordenar millones de elementos es cálculo en tu hilo, y mientras dura nadie más es atendido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El event loop no ejecuta todo en una sola fila: tiene etapas y colas con prioridad. Entenderlas te explica por qué un `setTimeout` de 0 ms a veces llega después de una promesa. Eso es lo que sigue.",
      },
    ],
    keyTakeaways: [
      "Node ejecuta tu JavaScript en un solo hilo y delega la espera de I/O al sistema operativo.",
      "El event loop toma las tareas listas y ejecuta sus callbacks cuando el hilo está libre.",
      "Un solo proceso aguanta miles de pedidos porque casi todo su tiempo es espera, no cálculo.",
      "El cálculo pesado o las funciones `Sync` dentro de un pedido congelan el servidor para todos.",
    ],
  },
  {
    slug: "nodejs-orden-del-event-loop",
    title: "El orden de las cosas: fases, microtareas y nextTick",
    summary: "Predice en qué orden ejecuta Node temporizadores, promesas, setImmediate y process.nextTick, y evita código que dependa de ese orden por accidente.",
    skillId: "nodejs",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "predecir en qué orden se ejecutan temporizadores, promesas, `setImmediate` y `process.nextTick` dentro de un callback.",
    blocks: [
      {
        type: "p",
        text: "Escribes `setTimeout(avisar, 0)` esperando que `avisar` se ejecute «ya mismo». Pero en los logs aparece después de una promesa que creaste en la línea siguiente. Parece magia, pero es una regla: el event loop atiende el trabajo en un orden fijo, y algunas colas tienen prioridad sobre otras.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la ventanilla de un banco con varias filas: primero la de turnos vencidos, después la de trámites, después la de «enseguida». Antes de llamar a la siguiente persona de cualquier fila, el cajero atiende a todos los de una fila VIP. Las filas comunes son las **fases**; la fila VIP son `process.nextTick` y las promesas.",
      },
      {
        type: "term",
        term: "Fase del event loop",
        definition: "cada una de las etapas que recorre el event loop en cada vuelta. Cada fase tiene su propia fila de callbacks: temporizadores, I/O, `setImmediate`, cierres.",
      },
      { type: "h2", text: "Las fases, en orden" },
      {
        type: "diagram",
        caption: "Cada vuelta del event loop pasa por estas fases. Entre callback y callback se vacía la fila VIP (nextTick y promesas).",
        layout: "flow",
        nodes: [
          { label: "timers", sub: "setTimeout y setInterval vencidos" },
          { label: "poll", sub: "I/O terminado; espera si no hay nada", highlight: true },
          { label: "check", sub: "callbacks de setImmediate" },
          { label: "close", sub: "cierres, como un socket" },
        ],
      },
      {
        type: "p",
        text: "En **timers** corren los temporizadores cuyo tiempo ya pasó. En **poll** llegan los resultados de I/O: un archivo leído, datos de la red. Si no hay nada pendiente, el loop espera ahí. En **check** corren los `setImmediate`. Por último, **close** atiende los cierres. Hay una fase más, menor, para algunos errores del sistema, que casi nunca te va a importar.",
      },
      {
        type: "term",
        term: "Microtarea",
        definition: "una tarea cortita que se ejecuta apenas termina el código actual, antes de pasar a la siguiente fase. Los `.then` de las promesas y lo que sigue a un `await` son microtareas.",
      },
      {
        type: "p",
        text: "Entre cada callback, Node vacía dos filas prioritarias: primero la de `process.nextTick`, después la de microtareas de promesas. Por eso una promesa resuelta se adelanta a cualquier temporizador o I/O pendiente.",
      },
      {
        type: "code",
        lang: "js",
        code: `import { readFile } from "node:fs";

readFile(import.meta.filename, () => {
  setTimeout(() => console.log("timeout"), 0);
  setImmediate(() => console.log("immediate"));
  Promise.resolve().then(() => console.log("promesa"));
  process.nextTick(() => console.log("nextTick"));
});
// Imprime siempre: nextTick, promesa, immediate, timeout`,
        caption: "Estamos en la fase poll: después viene check (immediate) y recién en la vuelta siguiente, timers.",
      },
      {
        type: "check",
        question: "En el código de arriba, ¿por qué `immediate` aparece antes que `timeout`, si los dos se pidieron «sin espera»?",
        options: [
          "Porque `setImmediate` tiene más prioridad que `setTimeout` y siempre se ejecuta primero, sin importar desde dónde se programe.",
          "Porque el callback corre en la fase poll; después viene check (immediate) y timers llega en la vuelta siguiente.",
          "Porque Node ordena los callbacks pendientes alfabéticamente por nombre de función antes de ejecutarlos.",
        ],
        answer: 1,
        explanation: "No es velocidad, es posición en el ciclo. Desde un callback de I/O, la fase check viene antes que timers, así que `setImmediate` siempre gana en ese caso.",
      },
      { type: "h2", text: "Lo que no conviene dar por hecho" },
      {
        type: "p",
        text: "Fuera de un callback de I/O, por ejemplo en la primera línea de tu script, el orden entre `setTimeout(fn, 0)` y `setImmediate` **no está garantizado**: depende de cuánto tarde el proceso en arrancar el loop. Y en un módulo ES, a nivel superior, las promesas pueden adelantarse a `nextTick`, porque Node ejecuta el módulo entero como si fuera una promesa.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La fila VIP se vacía entera antes de seguir. Si un `nextTick` agenda otro `nextTick`, y ese otro más, el loop nunca pasa a la fase siguiente: ningún pedido nuevo se atiende. Es otra forma de bloquear el servidor, aunque no haya ningún bucle `while` a la vista.",
      },
      {
        type: "list",
        items: [
          "Para «hazlo después del código actual», usa `queueMicrotask` o una promesa.",
          "Para «hazlo después de procesar el I/O pendiente», usa `setImmediate`.",
          "Para «hazlo dentro de un rato», usa `setTimeout` con el tiempo real que necesitas.",
          "Si tu programa solo funciona con un orden exacto entre estos, rediséñalo con `await` explícitos.",
        ],
      },
      {
        type: "try",
        prompt: "Dentro de un callback de `readFile`, se ejecutan en este orden de escritura: `console.log(\"A\")`, `setTimeout(() => console.log(\"B\"), 0)`, `process.nextTick(() => console.log(\"C\"))`, `Promise.resolve().then(() => console.log(\"D\"))` y `setImmediate(() => console.log(\"E\"))`. ¿Qué se imprime?",
        answer: "A, C, D, E, B. Primero el código síncrono (A). Después la fila VIP: nextTick (C) y luego la promesa (D). Después la fase check con `setImmediate` (E). El temporizador (B) espera a la fase timers de la vuelta siguiente.",
      },
      {
        type: "check",
        question: "Procesas un archivo de un millón de líneas y quieres dejar respirar al servidor cada mil líneas para que atienda otros pedidos. ¿Qué usas para ceder el turno?",
        options: [
          "`process.nextTick`, porque corre enseguida y así el archivo termina de procesarse antes.",
          "`setImmediate`, porque deja pasar el I/O pendiente antes de seguir.",
          "`Promise.resolve().then`, porque las promesas son modernas.",
        ],
        answer: 1,
        explanation: "`nextTick` y las promesas corren antes de cualquier I/O, así que no dejan entrar los pedidos nuevos. `setImmediate` agenda la continuación para después de la fase poll, donde se atienden.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya entiendes cómo corre Node por dentro. Ahora toca organizar tu propio código: en la próxima lección vas a dividir un programa en varios archivos con módulos ES.",
      },
    ],
    keyTakeaways: [
      "El event loop recorre fases en orden: timers, poll (I/O), check (`setImmediate`) y close.",
      "Entre callback y callback se vacían primero `process.nextTick` y después las microtareas de promesas.",
      "Desde un callback de I/O, `setImmediate` siempre corre antes que `setTimeout(fn, 0)`.",
      "Encadenar `nextTick` o microtareas sin fin bloquea el loop; para ceder el turno usa `setImmediate`.",
    ],
  },
  {
    slug: "nodejs-modulos-es",
    title: "Dividir tu programa: módulos ES",
    summary: "Reparte tu código en varios archivos con módulos ES: import y export, el campo type, extensiones obligatorias, import.meta y el prefijo node:.",
    skillId: "nodejs",
    level: "principiante",
    minutes: 8,
    module: "Módulos y paquetes",
    objective: "repartir un programa en módulos ES con `import` y `export`, escribir rutas que Node encuentre y usar los módulos integrados con el prefijo `node:`.",
    blocks: [
      {
        type: "p",
        text: "Tu servidor de pedidos empezó con 50 líneas. Tres semanas después, `server.js` tiene 900: precios, envíos, validaciones y rutas, todo mezclado. Cada cambio rompe algo en otro lado. Necesitas repartir el código en archivos con una responsabilidad cada uno.",
      },
      {
        type: "term",
        term: "Módulo",
        definition: "un archivo de código que guarda sus cosas para sí y comparte solo lo que decide exportar. Otros archivos lo importan para usar eso que comparte.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los cajones de una cocina. Cada cajón tiene lo suyo y una etiqueta. `export` es poner algo sobre la mesada para que otros lo usen; `import` es ir a buscar eso a un cajón concreto. Lo que no exportas queda guardado: nadie de afuera puede tocarlo.",
      },
      { type: "h2", text: "export e import" },
      {
        type: "p",
        text: "Node tiene dos sistemas de módulos. El moderno, el estándar del lenguaje que también usa el navegador, se llama **módulos ES** (o ESM). Es el que conviene usar en proyectos nuevos. Para activarlo, el `package.json` del proyecto lleva `\"type\": \"module\"`.",
      },
      {
        type: "code",
        lang: "js",
        code: `// src/precios.js
export const IVA = 0.21;
export function conIva(neto) {
  return Math.round(neto * (1 + IVA) * 100) / 100;
}

// src/index.js
import { readFile } from "node:fs/promises"; // módulo integrado de Node
import { conIva } from "./precios.js";      // tu módulo: la extensión es obligatoria

const plantilla = await readFile(new URL("./plantilla.txt", import.meta.url), "utf8");
console.log(conIva(100), plantilla.length);`,
        caption: "`precios.js` exporta dos cosas; `index.js` importa solo la que necesita.",
      },
      {
        type: "p",
        text: "En `precios.js`, la palabra `export` marca lo que se comparte. En `index.js`, `import { conIva }` trae esa función por su nombre. La ruta empieza con `./` porque es un archivo tuyo, relativo al actual. El `await` de la última parte funciona fuera de una función: en ESM se permite a nivel superior.",
      },
      {
        type: "term",
        term: "Módulo integrado",
        definition: "un módulo que viene con Node, sin instalar nada: `node:fs` para archivos, `node:http` para servidores, `node:path` para rutas, entre muchos otros.",
      },
      {
        type: "check",
        question: "Ejecutas `node src/index.js` y aparece el error `Cannot find module '/app/src/precios'`. El archivo `precios.js` existe. ¿Qué falta?",
        options: [
          "Instalar `precios` con npm, porque Node busca los módulos en `node_modules`.",
          "Escribir la extensión: `import { conIva } from \"./precios.js\"`.",
          "Cambiar `import` por `require`, porque los módulos ES no cargan archivos locales.",
        ],
        answer: 1,
        explanation: "En módulos ES, Node no adivina extensiones: la ruta tiene que ser exacta, con `.js`. No hay que instalar nada, porque es un archivo tuyo, y pasar a `require` cambia de sistema de módulos sin resolver nada.",
      },
      { type: "h2", text: "Reglas que te van a ahorrar errores" },
      {
        type: "list",
        items: [
          "Las rutas a tus archivos llevan extensión y empiezan con `./` o `../`.",
          "Una carpeta no se importa sola: `./utils` no busca `./utils/index.js`.",
          "No existen `__dirname` ni `__filename`: usa `import.meta.dirname` e `import.meta.filename`.",
          "Para leer un archivo junto a tu módulo, usa `new URL(\"./archivo\", import.meta.url)`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Escribe siempre `node:fs` en lugar de `fs`. Deja claro que es un módulo de Node y no un paquete de npm, y te protege de paquetes maliciosos con nombres parecidos a los integrados.",
      },
      {
        type: "p",
        text: "Un detalle útil: Node 24 y 26 pueden ejecutar archivos `.ts` directamente, quitando las anotaciones de tipos antes de correrlos. No revisa que los tipos sean correctos (para eso sigue haciendo falta `tsc`), pero te ahorra un paso de compilación en scripts y desarrollo.",
      },
      {
        type: "try",
        prompt: "Tienes `server.js` con funciones de precios, de envíos y las rutas del servidor. Propón cómo dividirlo en archivos y qué exportaría cada uno.",
        answer: "Una opción: `precios.js` exporta `conIva` y `aplicarDescuento`; `envios.js` exporta `calcularEnvio`; `server.js` importa ambos y solo arma las rutas. Cada archivo exporta lo mínimo que los demás necesitan; las funciones auxiliares quedan sin exportar.",
      },
      {
        type: "check",
        question: "Copias código viejo que usa `__dirname` para leer `plantilla.html` desde un módulo ES y aparece `__dirname is not defined`. ¿Cómo lo arreglas?",
        options: [
          "Definir `const __dirname = \".\"` al principio del archivo.",
          "Usar `import.meta.dirname`, que contiene la carpeta del módulo actual.",
          "Cambiar todas las rutas a absolutas como `/home/ana/proyecto`, que funcionan en cualquier máquina.",
        ],
        answer: 1,
        explanation: "`import.meta.dirname` es el reemplazo directo en ESM. Usar `\".\"` apunta a la carpeta desde donde se lanzó el proceso, no a la del archivo, y las rutas absolutas fijas se rompen en la compu de otra persona o en el servidor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Vas a encontrar mucho código con el sistema anterior, `require`, en proyectos viejos y en dependencias. En la próxima lección aprendes a leerlo y a mezclar ambos mundos sin errores.",
      },
    ],
    keyTakeaways: [
      "Un módulo es un archivo que comparte solo lo que exporta; el resto queda privado.",
      "En proyectos nuevos usa módulos ES: `\"type\": \"module\"` en `package.json`, `import` y `export`.",
      "Las rutas a tus archivos llevan `./` y extensión; `__dirname` se reemplaza por `import.meta.dirname`.",
      "Importa los módulos integrados con el prefijo `node:`, como `node:fs/promises`.",
    ],
  },
  {
    slug: "nodejs-commonjs-e-interoperabilidad",
    title: "CommonJS, require(esm) y el campo exports",
    summary: "Lee código CommonJS con require, mézclalo con módulos ES sin errores y define la API pública de un paquete con los campos exports e imports.",
    skillId: "nodejs",
    level: "principiante",
    minutes: 8,
    module: "Módulos y paquetes",
    objective: "leer código CommonJS, combinarlo con módulos ES sin errores y definir qué archivos de un paquete se pueden importar con `exports`.",
    blocks: [
      {
        type: "p",
        text: "Te toca arreglar un bug en un proyecto de hace cinco años. No hay ningún `import`: todo es `require(\"./db\")` y `module.exports = ...`. Y al agregar una librería nueva aparece un error con la sigla `ERR_REQUIRE_ESM`. Para trabajar en un equipo real necesitas leer los dos sistemas de módulos y saber cómo conviven.",
      },
      {
        type: "term",
        term: "CommonJS",
        definition: "el sistema de módulos original de Node, anterior al estándar. Importa con `require()` y exporta asignando a `module.exports`. Sigue presente en millones de paquetes.",
      },
      {
        type: "code",
        lang: "js",
        code: `// precios.cjs  (CommonJS)
const IVA = 0.21;
function conIva(neto) {
  return Math.round(neto * (1 + IVA) * 100) / 100;
}
module.exports = { IVA, conIva };

// app.cjs
const { conIva } = require("./precios.cjs");
const path = require("node:path");
console.log(conIva(100), path.join(__dirname, "datos"));`,
        caption: "El mismo módulo de precios, escrito en CommonJS.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como dos enchufes distintos en la misma casa. Los dos dan electricidad, pero tienen forma diferente. Node trae adaptadores para conectarlos, y la mayoría de las veces encajan solos. Saber cuál tienes delante te ahorra forzar un enchufe que no entra.",
      },
      { type: "h2", text: "Cómo decide Node cuál es cuál" },
      {
        type: "list",
        items: [
          "Los archivos `.mjs` siempre son ESM y los `.cjs`, siempre CommonJS.",
          "Los `.js` dependen del `package.json` más cercano: con `\"type\": \"module\"` son ESM; si no, CommonJS.",
          "Declara siempre `type` explícito: Node puede detectar ESM solo, pero evitas dudas y un costo extra al cargar.",
        ],
      },
      {
        type: "compare",
        caption: "Las diferencias que más se notan en el día a día",
        columns: ["Módulos ES", "CommonJS"],
        rows: [
          { label: "Importar", values: ["`import { x } from \"./a.js\"`", "`const { x } = require(\"./a\")`"] },
          { label: "Extensión en la ruta", values: ["Obligatoria", "Opcional"] },
          { label: "Carpeta del archivo", values: ["`import.meta.dirname`", "`__dirname`"] },
          { label: "`await` a nivel superior", values: ["Sí", "No"] },
        ],
      },
      { type: "h2", text: "Mezclar los dos mundos" },
      {
        type: "p",
        text: "Desde ESM puedes importar un paquete CommonJS: su `module.exports` llega como exportación por defecto, y Node suele detectar también los nombres. El camino inverso era el problemático, hasta que Node 22.12 y 20.19 permitieron `require()` de un módulo ES, siempre que ese módulo no use `await` a nivel superior.",
      },
      {
        type: "term",
        term: "require(esm)",
        definition: "la capacidad de Node moderno de cargar un módulo ES con `require()`. Terminó con años de errores `ERR_REQUIRE_ESM` al usar librerías nuevas desde código viejo.",
      },
      {
        type: "check",
        question: "Un proyecto en CommonJS hace `require(\"nueva-lib\")`, una librería que solo publica ESM, y aparece `ERR_REQUIRE_ESM`. El proyecto corre en Node 18. ¿Qué es lo más simple?",
        options: [
          "Reescribir toda la librería en CommonJS y publicarla con otro nombre para poder hacer `require`.",
          "Actualizar a una LTS actual, donde `require` puede cargar módulos ES sin `await` a nivel superior.",
          "Borrar `node_modules` y volver a instalar, porque el error indica que la descarga quedó incompleta.",
        ],
        answer: 1,
        explanation: "El error viene de la versión de Node, no de la instalación. En las LTS actuales, `require(esm)` funciona para módulos sin top-level await. Además, Node 18 ya no recibe parches de seguridad.",
      },
      { type: "h2", text: "El campo exports: la puerta del paquete" },
      {
        type: "p",
        text: "Cuando tu código es un paquete que otros instalan, conviene decidir qué partes son públicas. El campo `exports` de `package.json` lista las rutas que se pueden importar. Todo lo demás queda oculto: nadie puede depender de tus archivos internos y tú puedes reorganizarlos sin romper a nadie.",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "name": "@tienda/precios",
  "type": "module",
  "exports": {
    ".": "./dist/index.js",
    "./formatos": "./dist/formatos.js"
  },
  "imports": {
    "#internos/*": "./src/internos/*.js"
  }
}`,
        caption: "Se puede importar `@tienda/precios` y `@tienda/precios/formatos`; nada más.",
      },
      {
        type: "p",
        text: "El campo `imports`, con nombres que empiezan con `#`, sirve para atajos dentro del propio paquete: `import { log } from \"#internos/log\"` evita escaleras como `../../../internos/log.js`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si publicas un paquete en dos versiones, una ESM y otra CommonJS, una app puede terminar cargando las dos y tener dos copias de tu estado interno, por ejemplo dos cachés distintas. Hoy lo más simple es publicar solo ESM y dejar que `require(esm)` haga de adaptador.",
      },
      {
        type: "check",
        question: "Un compañero importa `@tienda/precios/dist/calculos-internos.js` y Node responde `ERR_PACKAGE_PATH_NOT_EXPORTED`. ¿Qué significa?",
        options: [
          "Que el archivo no existe dentro del paquete, porque la compilación de `dist` quedó incompleta.",
          "Que el paquete no incluye esa ruta en `exports`, así que no es parte de su API pública.",
          "Que hay que instalar el paquete de nuevo.",
        ],
        answer: 1,
        explanation: "El archivo puede existir, pero `exports` lo deja afuera a propósito. La solución es usar lo que el paquete sí exporta, o pedirle a quien lo mantiene que lo haga público.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya viste que `package.json` define el tipo de módulos y la API de un paquete. Pero su trabajo principal es otro: decir qué dependencias necesita tu proyecto y cómo se arranca. Eso es lo próximo.",
      },
    ],
    keyTakeaways: [
      "CommonJS usa `require` y `module.exports`; sigue presente en código viejo y en dependencias.",
      "`.mjs` es ESM, `.cjs` es CommonJS y los `.js` dependen del campo `type` del `package.json`.",
      "En las LTS actuales, `require()` puede cargar módulos ES que no usan `await` a nivel superior.",
      "El campo `exports` define la API pública de un paquete; `imports` con `#` crea atajos internos.",
    ],
  },
  {
    slug: "nodejs-package-json-y-scripts",
    title: "package.json, dependencias y scripts",
    summary: "Crea un proyecto con package.json, instala paquetes con npm, separa dependencias de producción y desarrollo y automatiza tareas con scripts.",
    skillId: "nodejs",
    level: "principiante",
    minutes: 7,
    module: "Módulos y paquetes",
    objective: "crear un proyecto con `package.json`, instalar dependencias de producción y de desarrollo, y automatizar tareas con scripts.",
    blocks: [
      {
        type: "p",
        text: "Una compañera clona tu proyecto para ayudarte. Abre la carpeta y se pregunta: ¿qué librerías tengo que instalar?, ¿con qué comando arranco el servidor?, ¿cómo corro los tests? Si la respuesta es «pregúntale a quien lo hizo», el proyecto tiene un problema. La respuesta tiene que estar en un archivo.",
      },
      {
        type: "term",
        term: "Paquete",
        definition: "código que alguien publicó para que otros lo reutilicen, como un framework web o una librería de fechas. Se descargan del registro público de npm.",
      },
      {
        type: "term",
        term: "npm",
        definition: "el gestor de paquetes que viene con Node. Descarga paquetes del registro, instala lo que esos paquetes a su vez necesitan y ejecuta las tareas de tu proyecto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "`package.json` es como la ficha de una receta: arriba dice el nombre del plato, después la lista de ingredientes (dependencias) y al final los pasos para prepararlo (scripts). Cualquiera que tenga la ficha puede repetir el plato sin llamarte.",
      },
      { type: "h2", text: "Crear el proyecto e instalar paquetes" },
      {
        type: "code",
        lang: "bash",
        code: `npm init -y              # crea package.json con valores por defecto
npm install express      # dependencia que la app necesita para funcionar
npm install -D eslint    # dependencia solo para desarrollar (-D)
npm install              # en un clon nuevo: instala todo lo que lista package.json`,
      },
      {
        type: "p",
        text: "Cada `npm install` descarga el paquete en la carpeta `node_modules` y lo anota en `package.json`. Con `-D` lo anota como dependencia de desarrollo: algo que usas mientras programas, pero que la app no necesita para funcionar en producción.",
      },
      {
        type: "term",
        term: "Dependencia de desarrollo",
        definition: "un paquete que solo usas al programar o probar, como un linter o un framework de tests. Se anota en `devDependencies` y no hace falta instalarlo en el servidor.",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "name": "api-pedidos",
  "private": true,
  "type": "module",
  "engines": { "node": ">=24" },
  "scripts": {
    "dev": "node --watch --env-file=.env src/server.js",
    "start": "node src/server.js",
    "test": "node --test",
    "lint": "eslint ."
  },
  "dependencies": { "express": "^5.1.0" },
  "devDependencies": { "eslint": "^9.0.0" }
}`,
        caption: "Un package.json típico de una API: nombre, versión de Node, tareas y dependencias.",
      },
      {
        type: "check",
        question: "Agregas Vitest para correr tests. ¿Dónde debería quedar anotado?",
        options: [
          "En `dependencies`, porque el proyecto lo usa en cada test y sin él no podrías correr ninguno.",
          "En `devDependencies`, porque solo se usa al desarrollar y probar, no en producción.",
          "En ningún lado: se instala de forma global en tu compu.",
        ],
        answer: 1,
        explanation: "Los tests corren en tu compu y en CI, no en el servidor que atiende pedidos. Anotarlo en `devDependencies` permite instalar en producción solo lo necesario. Instalarlo global hace que cada persona tenga una versión distinta.",
      },
      { type: "h2", text: "Scripts: las tareas del proyecto" },
      {
        type: "p",
        text: "El bloque `scripts` le pone nombre a los comandos del proyecto. `npm run dev` ejecuta el de desarrollo; `npm start` y `npm test` son atajos para los dos más comunes. Node también tiene `node --run dev`, que hace lo mismo y arranca más rápido.",
      },
      {
        type: "list",
        items: [
          "`--watch` reinicia el servidor cada vez que guardas un archivo.",
          "`--env-file=.env` carga variables de configuración desde un archivo (lo verás más adelante).",
          "`npx eslint .` ejecuta un programa instalado en el proyecto sin escribir su ruta completa.",
          "`\"private\": true` evita publicar tu app en el registro de npm por accidente.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "La carpeta `node_modules` no se sube al repositorio: puede pesar cientos de megas y se regenera con `npm install`. Agrégala a `.gitignore` desde el primer día. Lo que sí se sube es `package.json` y el lockfile, que verás en la próxima lección.",
      },
      {
        type: "try",
        prompt: "Mira el `package.json` de arriba. Si clonas el proyecto, ¿qué tres comandos ejecutas para instalarlo, levantarlo en modo desarrollo y correr los tests?",
        answer: "`npm install` (instala dependencias), `npm run dev` (arranca con `--watch` y el archivo `.env`) y `npm test` (ejecuta `node --test`). Todo sale del archivo, sin preguntarle a nadie.",
      },
      {
        type: "check",
        question: "Tu equipo usa `npm run dev` para levantar el proyecto. Un compañero nuevo ejecuta `node src/server.js` y la app falla porque no encuentra la URL de la base de datos. ¿Qué pasó?",
        options: [
          "Le falta instalar Node de nuevo, porque la versión de su compu no lee la configuración del proyecto.",
          "El script `dev` agrega `--env-file=.env`, que carga la configuración; al saltearlo, esas variables no existen.",
          "`node` no puede ejecutar archivos dentro de `src`; solo `npm` sabe resolver esa carpeta del proyecto.",
        ],
        answer: 1,
        explanation: "Los scripts guardan los detalles del arranque, como flags y archivos de configuración. Por eso conviene usarlos siempre en lugar de reescribir el comando a mano.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Fíjate en el `^` delante de las versiones. Ese símbolo decide qué actualizaciones aceptas, y entenderlo es la diferencia entre instalaciones repetibles y el clásico «en mi máquina funciona».",
      },
    ],
    keyTakeaways: [
      "`package.json` describe el proyecto: dependencias, versión de Node y tareas.",
      "`npm install paquete` agrega una dependencia; con `-D` queda como dependencia de desarrollo.",
      "Los scripts guardan los comandos del proyecto; se ejecutan con `npm run nombre` o `node --run nombre`.",
      "`node_modules` no se versiona: se regenera con `npm install`.",
    ],
  },
  {
    slug: "nodejs-versiones-lockfile-y-npm-ci",
    title: "Versiones, lockfile y npm ci",
    summary: "Lee rangos semver, entiende para qué sirve package-lock.json e instala exactamente las mismas dependencias en tu compu, en CI y en producción.",
    skillId: "nodejs",
    level: "principiante",
    minutes: 8,
    module: "Módulos y paquetes",
    objective: "leer rangos de versiones semver, explicar para qué sirve el lockfile e instalar exactamente las mismas dependencias en todos los entornos.",
    blocks: [
      {
        type: "p",
        text: "El lunes tu API funciona. El martes, sin que nadie toque el código, el servidor de pruebas falla al arrancar. Después de una hora descubres la causa: una librería publicó una versión nueva durante la noche y el servidor la instaló. Tu compu tiene la vieja, el servidor la nueva, y se comportan distinto.",
      },
      {
        type: "term",
        term: "Versionado semántico (semver)",
        definition: "una convención para numerar versiones como `MAYOR.MENOR.PARCHE`, por ejemplo `5.1.3`. Cada número dice qué tipo de cambio trae la versión.",
      },
      { type: "h2", text: "Qué dice cada número" },
      {
        type: "list",
        items: [
          "**PARCHE** (`5.1.3` → `5.1.4`): corrige errores sin cambiar nada más.",
          "**MENOR** (`5.1.4` → `5.2.0`): agrega funciones sin romper lo que ya andaba.",
          "**MAYOR** (`5.2.0` → `6.0.0`): trae cambios que pueden romper tu código. Lee las notas antes de actualizar.",
        ],
      },
      {
        type: "compare",
        caption: "Qué versiones acepta cada rango en package.json",
        columns: ["Acepta", "No acepta"],
        rows: [
          { label: "`^5.1.0`", values: ["`5.1.0` hasta cualquier `5.x.y`", "`6.0.0`"] },
          { label: "`~5.1.0`", values: ["Solo parches: `5.1.x`", "`5.2.0`"] },
          { label: "`5.1.0`", values: ["Exactamente esa", "Cualquier otra"] },
          { label: "`^0.3.1`", values: ["Solo `0.3.x`", "`0.4.0`: en `0.x` el menor puede romper"] },
        ],
      },
      {
        type: "check",
        question: "Tu `package.json` dice `\"express\": \"^5.1.0\"`. Hoy existen las versiones 5.1.0, 5.4.2 y 6.0.0. En una instalación nueva sin lockfile, ¿cuál instala npm?",
        options: [
          "5.1.0, porque es la que está escrita.",
          "5.4.2, la más nueva dentro de la versión mayor 5.",
          "6.0.0, porque sin lockfile npm siempre instala la última versión.",
        ],
        answer: 1,
        explanation: "El `^` acepta menores y parches dentro de la misma versión mayor, y npm elige la más nueva que cumple. Nunca salta a 6.0.0, porque un cambio mayor puede romper tu código.",
      },
      { type: "h2", text: "El lockfile: la foto exacta" },
      {
        type: "p",
        text: "Los rangos dicen qué aceptas; no dicen qué instalaste. Además, cada paquete trae sus propias dependencias, y esas otras. Para que todos tengan exactamente lo mismo, npm guarda una foto del árbol completo en `package-lock.json`.",
      },
      {
        type: "term",
        term: "Dependencia transitiva",
        definition: "un paquete que no pediste tú, sino una de tus dependencias. Si instalas `express`, también llegan las decenas de paquetes que `express` necesita.",
      },
      {
        type: "term",
        term: "Lockfile",
        definition: "el archivo `package-lock.json`: anota la versión exacta y una huella de verificación de cada paquete instalado, incluidos los transitivos. Se sube siempre al repositorio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El `package.json` es la lista del súper: «leche, cualquier marca entera». El lockfile es el ticket de la compra: «leche entera, marca X, 1 litro, lote 4512». Con la lista, cada persona vuelve con algo parecido; con el ticket, todos vuelven con exactamente lo mismo.",
      },
      {
        type: "compare",
        caption: "Los dos comandos de instalación y cuándo usar cada uno",
        columns: ["npm install", "npm ci"],
        rows: [
          { label: "Para qué", values: ["Agregar o actualizar paquetes", "Instalar exactamente lo del lockfile"] },
          { label: "¿Modifica el lockfile?", values: ["Sí, si hace falta", "Nunca: falla si no coincide"] },
          { label: "`node_modules` previo", values: ["Lo reutiliza", "Lo borra y empieza de cero"] },
          { label: "Dónde", values: ["Tu compu, al desarrollar", "CI y servidores"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: algo falla al instalar, borras `package-lock.json` «para arreglarlo» y subes uno nuevo. Acabas de actualizar sin querer decenas de paquetes a la vez. Si algo se rompe después, no vas a saber cuál fue. Arregla el conflicto puntual en lugar de borrar la foto.",
      },
      { type: "h2", text: "Herramientas para entender el árbol" },
      {
        type: "list",
        items: [
          "`npm ls paquete` muestra qué versión de un paquete tienes instalada y dónde.",
          "`npm explain paquete` cuenta qué dependencia trajo un paquete que nunca pediste.",
          "`npm outdated` lista qué paquetes tienen versiones nuevas; `npm update` sube dentro de los rangos.",
          "`overrides` en `package.json` fuerza la versión de una dependencia transitiva, por ejemplo para parchear una vulnerabilidad.",
        ],
      },
      {
        type: "p",
        text: "pnpm y Yarn son alternativas a npm. pnpm es popular porque ahorra disco y es estricto: un paquete solo ve lo que declaró. Elijas el que elijas, todo el equipo y la CI usan el mismo, anotado en el campo `packageManager`. Para proyectos con varios paquetes en un mismo repositorio existen los **workspaces**.",
      },
      {
        type: "try",
        prompt: "Revisa el error del martes: tu compu y el servidor de pruebas tenían versiones distintas de una librería. ¿Qué dos cambios harías para que no vuelva a pasar?",
        answer: "1) Subir `package-lock.json` al repositorio, para que la versión exacta quede registrada. 2) Instalar con `npm ci` en el servidor y en CI, que usa exactamente el lockfile y falla si no coincide con `package.json`. Las actualizaciones pasan a ser decisiones tuyas, revisadas en un pull request.",
      },
      {
        type: "check",
        question: "Un test falla solo en CI. Sospechas de la librería `date-fns`. ¿Qué haces primero?",
        options: [
          "Borrar el lockfile y reinstalar en CI, para que tome la última versión de cada dependencia.",
          "Correr `npm ls date-fns` en tu compu y en CI y comparar qué versión tiene cada uno.",
          "Cambiar el rango a `*` para aceptar cualquier versión.",
        ],
        answer: 1,
        explanation: "Primero hay que confirmar la sospecha: `npm ls` muestra la versión instalada en cada lugar. Borrar el lockfile o aceptar cualquier versión hace el problema más impredecible, no menos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con el proyecto bien armado, toca construir algo útil: una herramienta de línea de comandos que lee opciones, informa errores y le dice al sistema si terminó bien o mal.",
      },
    ],
    keyTakeaways: [
      "Semver: el parche corrige, el menor agrega y el mayor puede romper.",
      "`^` acepta menores y parches, `~` solo parches; en versiones `0.x` el `^` es más estricto.",
      "El lockfile guarda la versión exacta de todo el árbol: súbelo siempre al repositorio.",
      "Usa `npm install` al desarrollar y `npm ci` en CI y servidores.",
      "`npm ls` y `npm explain` te ayudan a entender por qué tienes cada paquete.",
    ],
  },
  {
    slug: "nodejs-herramientas-de-linea-de-comandos",
    title: "Tu primera herramienta de línea de comandos",
    summary: "Escribe una CLI en Node: lee opciones con util.parseArgs, separa stdout de stderr y termina con el código de salida correcto para scripts y CI.",
    skillId: "nodejs",
    level: "principiante",
    minutes: 8,
    module: "Módulos y paquetes",
    objective: "leer opciones con `util.parseArgs`, escribir resultados y errores en el canal correcto y terminar con el código de salida adecuado.",
    blocks: [
      {
        type: "p",
        text: "Quieres una herramienta para renombrar las fotos de una carpeta: `node renombrar.js --carpeta viaje --prueba IMG`. La opción `--prueba` debería mostrar qué haría sin tocar nada. Y si algo sale mal, el script que la llama desde la CI tiene que enterarse. Todo eso tiene reglas que siguen casi todas las herramientas de terminal.",
      },
      {
        type: "term",
        term: "CLI (interfaz de línea de comandos)",
        definition: "un programa que se usa escribiendo en la terminal, con opciones como `--carpeta viaje`. `git`, `npm` y `node` mismo son CLIs.",
      },
      { type: "h2", text: "Leer los argumentos" },
      {
        type: "p",
        text: "`process.argv` tiene todo lo que se escribió: primero la ruta de Node, después la del script y luego lo demás. Por eso se usa `process.argv.slice(2)`. Separar opciones a mano es tedioso; Node trae `util.parseArgs`, que lo hace por ti.",
      },
      {
        type: "code",
        lang: "js",
        code: `import { parseArgs } from "node:util";
const { values, positionals } = parseArgs({
  options: {
    carpeta: { type: "string", short: "c", default: "." },
    prueba: { type: "boolean", default: false },
  },
  allowPositionals: true,
});

if (positionals.length === 0) {
  console.error("Uso: node renombrar.js [--carpeta dir] [--prueba] <prefijo>");
  process.exitCode = 1;
} else {
  console.log(\`Renombrando \${positionals[0]}* en \${values.carpeta} (prueba: \${values.prueba})\`);
}`,
        caption: "parseArgs lee process.argv por defecto y separa opciones de argumentos sueltos.",
      },
      {
        type: "p",
        text: "En `options` declaras cada opción: `string` espera un valor y `boolean` es un interruptor que está o no está. `short: \"c\"` permite escribir `-c viaje`. Lo que no es una opción, como `IMG`, llega en `positionals`. Si el usuario escribe una opción desconocida, `parseArgs` lanza un error en lugar de ignorarla en silencio.",
      },
      {
        type: "list",
        items: [
          "`--carpeta=viaje` y `--carpeta viaje` significan lo mismo.",
          "`-pv` es la forma corta de `-p -v`, varios interruptores juntos.",
          "`--` corta el parseo: lo que sigue es argumento suelto aunque empiece con guion.",
          "`--no-color` es la convención para apagar una opción.",
        ],
      },
      {
        type: "check",
        question: "Un usuario ejecuta `node renombrar.js -- --raro.jpg`. ¿Cómo debería interpretarse `--raro.jpg`?",
        options: [
          "Como una opción llamada `raro.jpg`, porque empieza con dos guiones como cualquier otra.",
          "Como un argumento suelto, porque todo lo que va después de `--` deja de ser opción.",
          "Como un error, porque los nombres de archivo nunca pueden empezar con guion.",
        ],
        answer: 1,
        explanation: "El `--` es la forma estándar de decir «ya no hay más opciones». Sirve justamente para pasar nombres de archivo que empiezan con guion sin que se confundan con opciones.",
      },
      { type: "h2", text: "Dos salidas y un código de salida" },
      {
        type: "term",
        term: "stdout y stderr",
        definition: "las dos salidas de texto de todo programa. stdout es para el resultado (`console.log`) y stderr para errores y avisos (`console.error`).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un repartidor: la caja es el resultado (stdout) y la nota «faltó un producto» es el aviso (stderr). Si alguien guarda las cajas en un depósito (redirige stdout a un archivo), la nota igual le llega en mano. Mezclarlas en la misma caja haría que el aviso termine guardado sin que nadie lo lea.",
      },
      {
        type: "term",
        term: "Código de salida",
        definition: "un número que el programa devuelve al terminar. `0` significa «todo bien»; cualquier otro valor, «falló». Los scripts y la CI deciden qué hacer según ese número.",
      },
      {
        type: "p",
        text: "En el ejemplo, ante un uso incorrecto se asigna `process.exitCode = 1` y el programa termina solo. Es preferible a `process.exit(1)`, que corta en seco y puede perder mensajes que todavía no terminaron de escribirse. Usa `process.exit` solo cuando de verdad necesites cortar en ese instante.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: un script de CI detecta un problema, imprime «ERROR: faltan archivos» con `console.log` y termina con código 0. La CI lo marca en verde y nadie se entera. Si algo falló, escríbelo en stderr y termina con un código distinto de cero.",
      },
      {
        type: "try",
        prompt: "Escribe la línea de terminal para guardar en `lista.txt` el resultado de `node listar.js fotos` pero seguir viendo los errores en pantalla. ¿Por qué funciona?",
        answer: "`node listar.js fotos > lista.txt`. El `>` redirige solo stdout al archivo; stderr sigue yendo a la terminal. Funciona si tu programa escribe resultados con `console.log` y errores con `console.error`.",
      },
      {
        type: "check",
        question: "Tu herramienta de validación encuentra 3 archivos con errores. Lo muestra en pantalla y termina. En la CI, el paso aparece en verde. ¿Qué cambio lo arregla?",
        options: [
          "Imprimir el mensaje en mayúsculas y en rojo, para que quien mire el log de la CI lo note.",
          "Asignar `process.exitCode = 1` cuando hay errores, para que la CI sepa que falló.",
          "Agregar un `setTimeout` antes de terminar, para que la CI alcance a leer los errores.",
        ],
        answer: 1,
        explanation: "La CI no lee tus mensajes: mira el código de salida. Con `0` asume éxito. Asignar `exitCode = 1` le avisa del fallo y detiene el pipeline.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu herramienta ya habla con la terminal. Para hacer algo útil va a leer archivos, llamar APIs y esperar respuestas: todo asíncrono. En el próximo módulo vas a dominar la asincronía en Node, empezando por los callbacks.",
      },
    ],
    keyTakeaways: [
      "`process.argv.slice(2)` tiene lo que escribió el usuario; `util.parseArgs` lo separa en opciones y argumentos.",
      "Las CLIs siguen convenciones: `--clave=valor`, `-abc`, `--no-clave` y `--` para cortar las opciones.",
      "Los resultados van a stdout (`console.log`) y los errores a stderr (`console.error`).",
      "Termina con código 0 si todo salió bien y distinto de 0 si falló; prefiere `process.exitCode` a `process.exit`.",
    ],
    practice: ["nodejs-parsear-argumentos-cli"],
  },
];

export default lessons;
