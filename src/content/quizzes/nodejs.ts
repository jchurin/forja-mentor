import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "node-01",
    skillId: "nodejs",
    difficulty: 1,
    prompt: "¿Qué motor de JavaScript utiliza Node.js?",
    options: ["SpiderMonkey", "JavaScriptCore", "V8", "Chakra"],
    answer: 2,
    explanation:
      "Node.js está construido sobre V8, el mismo motor que usa Chrome, combinado con libuv para la I/O asíncrona.",
  },
  {
    id: "node-02",
    skillId: "nodejs",
    difficulty: 1,
    prompt: "¿Por qué no deberías usar `fs.readFileSync` dentro de un manejador de peticiones HTTP?",
    options: [
      "Porque bloquea el hilo principal y detiene la atención de otras peticiones",
      "Porque no puede leer archivos de texto",
      "Porque está prohibido en módulos ES",
      "Porque siempre consume más disco",
    ],
    answer: 0,
    explanation:
      "Las operaciones síncronas bloquean el event loop: mientras se leen, ningún otro cliente recibe respuesta.",
  },
  {
    id: "node-03",
    skillId: "nodejs",
    difficulty: 1,
    prompt: "¿Qué método HTTP y código de estado son los más adecuados para crear un recurso con éxito?",
    options: ["`GET` y 200", "`PUT` y 204", "`DELETE` y 201", "`POST` y 201"],
    answer: 3,
    explanation:
      "`POST` se usa para crear recursos y 201 Created indica que la creación ha tenido éxito.",
  },
  {
    id: "node-04",
    skillId: "nodejs",
    difficulty: 2,
    prompt: "¿Qué ventaja tiene `pipeline` de `node:stream/promises` frente a encadenar `.pipe()`?",
    options: [
      "Convierte los streams en síncronos",
      "Propaga errores y cierra todos los streams si alguno falla, respetando la backpressure",
      "Carga todo el contenido en memoria para procesarlo más rápido",
      "Solo funciona con archivos comprimidos",
    ],
    answer: 1,
    explanation:
      "`pipeline` gestiona la backpressure, propaga los errores de cualquier etapa y libera recursos, algo que `.pipe()` a secas no hace.",
  },
  {
    id: "node-05",
    skillId: "nodejs",
    difficulty: 2,
    prompt: "¿Qué señal envía normalmente un orquestador antes de detener un proceso para permitir un apagado ordenado?",
    options: ["`SIGKILL`", "`SIGHUP`", "`SIGTERM`", "`SIGSTOP`"],
    answer: 2,
    explanation:
      "`SIGTERM` puede capturarse para cerrar el servidor y las conexiones; `SIGKILL` termina el proceso sin darle opción.",
  },
  {
    id: "node-06",
    skillId: "nodejs",
    difficulty: 2,
    prompt:
      "Tu servicio necesita redimensionar imágenes, una tarea intensiva en CPU. ¿Qué opción evita bloquear el event loop?",
    options: [
      "Envolver el código en una promesa",
      "Usar `async/await` en la función de redimensionado",
      "Llamar a la función dentro de `setTimeout(fn, 0)`",
      "Moverlo a un Worker Thread o a un proceso separado",
    ],
    answer: 3,
    explanation:
      "Las promesas y los temporizadores solo aplazan el trabajo, que sigue ejecutándose en el mismo hilo; un Worker Thread lo ejecuta en paralelo.",
  },
  {
    id: "node-07",
    skillId: "nodejs",
    difficulty: 3,
    prompt:
      "Dentro del callback de `fs.readFile` se programan `setTimeout(a, 0)`, `setImmediate(b)`, `Promise.resolve().then(c)` y `process.nextTick(d)`. ¿En qué orden se ejecutan?",
    options: ["d, c, b, a", "c, d, a, b", "a, b, c, d", "d, c, a, b"],
    answer: 0,
    explanation:
      "Tras el callback se vacían `nextTick` y luego las microtareas; después llega la fase check (`setImmediate`) antes de volver a timers.",
  },
  {
    id: "node-08",
    skillId: "nodejs",
    difficulty: 3,
    prompt:
      "Se produce un `uncaughtException` por un bug al leer una propiedad de `undefined`. ¿Cuál es la respuesta recomendada?",
    options: [
      "Ignorarlo y seguir atendiendo peticiones",
      "Registrar el error, cerrar de forma ordenada y dejar que el orquestador reinicie el proceso",
      "Reintentar la operación en bucle hasta que funcione",
      "Devolver un 200 al cliente para no alarmarlo",
    ],
    answer: 1,
    explanation:
      "Es un error de programación: el proceso puede quedar en un estado desconocido, así que lo correcto es registrar, salir y reiniciar limpio.",
  },
  {
    id: "node-09",
    skillId: "nodejs",
    difficulty: 1,
    prompt: "En un proyecto con `\"type\": \"module\"`, ¿cómo obtienes la carpeta del archivo que se está ejecutando?",
    options: ["`__dirname`", "`process.cwd()`", "`import.meta.dirname`", "`require.main.path`"],
    answer: 2,
    explanation:
      "En ESM no existen `__dirname` ni `require`; `import.meta.dirname` da la carpeta del módulo, mientras que `process.cwd()` es el directorio desde el que se lanzó el proceso.",
  },
  {
    id: "node-10",
    skillId: "nodejs",
    difficulty: 1,
    prompt: "¿Qué versiones acepta el rango `^2.3.1` en `package.json`?",
    options: [
      "Solo la versión 2.3.1 exacta",
      "Cualquier 2.x.y mayor o igual a 2.3.1, pero no 3.0.0",
      "Cualquier versión mayor o igual a 2.3.1, incluida la 3.x",
      "Solo parches de la 2.3, es decir, 2.3.x",
    ],
    answer: 1,
    explanation:
      "El caret acepta cambios menores y parches dentro de la misma versión mayor; `~2.3.1` sería el que solo acepta 2.3.x.",
  },
  {
    id: "node-11",
    skillId: "nodejs",
    difficulty: 1,
    prompt: "¿Por qué se recomienda `npm ci` en lugar de `npm install` en CI y en producción?",
    options: [
      "Porque instala exactamente lo que dice el lockfile y falla si no coincide con `package.json`",
      "Porque actualiza todas las dependencias a su última versión",
      "Porque no necesita conexión con el registro",
      "Porque ignora el archivo `package-lock.json`",
    ],
    answer: 0,
    explanation:
      "`npm ci` produce instalaciones reproducibles a partir del lockfile, con sus hashes de integridad, y nunca lo modifica.",
  },
  {
    id: "node-12",
    skillId: "nodejs",
    difficulty: 1,
    prompt: "Con `PAGOS_HABILITADOS=false` en el entorno, ¿qué ocurre con `if (process.env.PAGOS_HABILITADOS) { ... }`?",
    options: [
      "La condición es falsa",
      "Node lanza un error de tipo",
      "Node convierte el valor a booleano automáticamente",
      "La condición es verdadera, porque `\"false\"` es un string no vacío",
    ],
    answer: 3,
    explanation:
      "Las variables de entorno son siempre strings y cualquier string no vacío es truthy; hay que convertirlas explícitamente.",
  },
  {
    id: "node-13",
    skillId: "nodejs",
    difficulty: 2,
    prompt: "¿Qué ocurre si un `EventEmitter` emite el evento `error` y no tiene ningún oyente para él?",
    options: [
      "El emisor lanza el error y, si nadie lo captura, el proceso termina",
      "El error se ignora en silencio",
      "Node lo registra como advertencia y continúa",
      "El evento se guarda hasta que alguien se suscriba",
    ],
    answer: 0,
    explanation:
      "`error` es un evento especial: sin oyentes, `emit` lanza el error recibido, lo que suele acabar en una excepción no capturada.",
  },
  {
    id: "node-14",
    skillId: "nodejs",
    difficulty: 2,
    prompt: "Usando `import assert from \"node:assert/strict\"`, ¿qué hace `assert.equal(1, \"1\")` dentro de un test?",
    options: [
      "Pasa, porque los valores son equivalentes",
      "Pasa, pero muestra una advertencia",
      "Falla, porque la versión estricta compara con `Object.is`",
      "Lanza un error de sintaxis",
    ],
    answer: 2,
    explanation:
      "En modo estricto `equal` usa `Object.is`, así que un número y un string nunca son iguales; el modo no estricto usaría `==`.",
  },
  {
    id: "node-15",
    skillId: "nodejs",
    difficulty: 2,
    prompt: "Escribes manualmente en un stream y `writable.write(trozo)` devuelve `false`. ¿Qué deberías hacer?",
    options: [
      "Reintentar el mismo `write` inmediatamente",
      "Dejar de escribir hasta que el stream emita `drain`",
      "Cerrar el stream porque ha fallado",
      "Nada: el valor de retorno es solo informativo y puedes seguir igual",
    ],
    answer: 1,
    explanation:
      "`false` indica que el búfer superó `highWaterMark`; seguir escribiendo acumula datos en memoria. Esa es la backpressure que `pipeline` gestiona por ti.",
  },
  {
    id: "node-16",
    skillId: "nodejs",
    difficulty: 2,
    prompt: "¿Por qué suele preferirse `process.exitCode = 1` a `process.exit(1)` al terminar un script con error?",
    options: [
      "Porque `process.exit` no acepta códigos distintos de cero",
      "Porque `exitCode` reinicia el proceso automáticamente",
      "Porque `process.exit` solo funciona en CommonJS",
      "Porque `exitCode` deja que el proceso termine de forma natural y vacíe la salida pendiente",
    ],
    answer: 3,
    explanation:
      "`process.exit` corta en seco y puede perder escrituras asíncronas pendientes, como logs enviados a una tubería.",
  },
  {
    id: "node-17",
    skillId: "nodejs",
    difficulty: 2,
    prompt: "Necesitas ejecutar `convert` con un nombre de archivo que sube el usuario. ¿Cuál es la opción segura?",
    options: [
      "`exec(\"convert \" + nombre + \" salida.png\")`",
      "`exec` escapando las comillas del nombre",
      "`execFile(\"convert\", [nombre, \"salida.png\"])`",
      "`spawn` con `shell: true` y el comando completo como string",
    ],
    answer: 2,
    explanation:
      "`execFile` y `spawn` sin shell pasan los argumentos directamente al programa, así que caracteres como `;` o `$()` no se interpretan como comandos.",
  },
  {
    id: "node-18",
    skillId: "nodejs",
    difficulty: 3,
    prompt: "¿Qué afirmación sobre `worker_threads` es correcta?",
    options: [
      "Cada worker tiene su propio V8 y event loop; los mensajes se copian salvo que transfieras buffers o uses `SharedArrayBuffer`",
      "Los workers comparten todas las variables globales con el hilo principal",
      "Los workers aceleran las consultas a la base de datos porque la I/O pasa a ser paralela",
      "Crear un worker por petición HTTP es la práctica recomendada",
    ],
    answer: 0,
    explanation:
      "Los workers están aislados y se comunican con clonado estructurado; sirven para CPU, no para I/O, y conviene reutilizarlos en un pool.",
  },
  {
    id: "node-19",
    skillId: "nodejs",
    difficulty: 3,
    prompt: "En Node 22.12+, un archivo CommonJS hace `require(\"./config.mjs\")`. ¿En qué caso falla?",
    options: [
      "Siempre: CommonJS no puede cargar módulos ES",
      "Si `config.mjs` usa exportaciones con nombre",
      "Si `config.mjs` importa módulos `node:`",
      "Si `config.mjs`, o algo que importa, usa top-level await",
    ],
    answer: 3,
    explanation:
      "`require(esm)` solo funciona con grafos de módulos síncronos; con top-level await falla con `ERR_REQUIRE_ASYNC_MODULE` y hay que usar `import()`.",
  },
  {
    id: "node-20",
    skillId: "nodejs",
    difficulty: 3,
    prompt:
      "En un archivo CommonJS (`.cjs`): `async function f() { console.log(1); await null; console.log(2); } f(); process.nextTick(() => console.log(3)); console.log(4);` ¿Qué se imprime?",
    options: ["1, 2, 3, 4", "1, 4, 3, 2", "1, 4, 2, 3", "4, 1, 3, 2"],
    answer: 1,
    explanation:
      "El cuerpo de `f` corre síncrono hasta el `await`; al terminar el script, Node vacía primero la cola de `nextTick` y luego las microtareas de promesas.",
  },
  {
    id: "node-21",
    skillId: "nodejs",
    difficulty: 2,
    prompt: "Las métricas muestran una utilización del event loop (ELU) cercana a 1 y un p99 de latencia creciente. ¿Qué indica?",
    options: [
      "Que la base de datos está caída",
      "Que el proceso tiene poca carga y está ocioso",
      "Que el hilo principal está saturado de trabajo de CPU",
      "Que hay una fuga de memoria con total seguridad",
    ],
    answer: 2,
    explanation:
      "Un ELU próximo a 1 significa que el loop casi nunca está libre; toca perfilar la CPU, mover trabajo a workers o escalar.",
  },
  {
    id: "node-22",
    skillId: "nodejs",
    difficulty: 3,
    prompt:
      "Arrancas con `node --permission --allow-fs-read=/app server.js`. ¿Qué es cierto?",
    options: [
      "Escribir en disco o lanzar procesos hijos falla con `ERR_ACCESS_DENIED`, pero no es un aislamiento completo frente a código malicioso",
      "El proceso queda totalmente aislado y no necesita contenedor",
      "Solo se bloquean las conexiones de red salientes",
      "Las dependencias de `node_modules` quedan exentas de las restricciones",
    ],
    answer: 0,
    explanation:
      "Con `--permission` se deniega todo lo no concedido (escritura, procesos hijos, workers, addons); la documentación lo presenta como una red de seguridad, no como un sandbox.",
  },
];

export default questions;
