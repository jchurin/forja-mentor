import type { Track } from "../types";

const track: Track = {
  slug: "nodejs",
  title: "Node.js de cero a producción",
  description:
    "Entiende el runtime de Node 22/24 por dentro y construye servicios fiables: módulos, npm, streams, HTTP, workers, rendimiento, testing con node:test y seguridad.",
  kind: "tecnologia",
  icon: "🟩",
  skillIds: ["nodejs"],
  lessons: [
    {
      slug: "nodejs-runtime-y-event-loop",
      title: "El runtime de Node y su event loop",
      summary:
        "Descubre qué hay dentro de Node.js: V8, libuv, el event loop por fases, el thread pool y por qué nunca debes bloquear el hilo principal.",
      skillId: "nodejs",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Node.js permite ejecutar JavaScript fuera del navegador. Su propuesta original sigue siendo su mayor fortaleza: un modelo de **I/O no bloqueante** que permite a un único proceso atender miles de conexiones simultáneas sin crear un hilo por cada una. Para aprovecharlo, y no sabotearlo sin querer, necesitas entender cómo funciona por dentro.",
        },
        { type: "h2", text: "Las piezas del runtime" },
        {
          type: "list",
          items: [
            "**V8**: el motor de JavaScript de Chrome, que compila y ejecuta tu código con un compilador JIT y gestiona la memoria con un recolector de basura generacional.",
            "**libuv**: una librería en C que implementa el event loop y abstrae la I/O asíncrona de cada sistema operativo (epoll en Linux, kqueue en macOS, IOCP en Windows).",
            "**Thread pool**: un grupo de hilos, cuatro por defecto, que libuv usa para operaciones sin API asíncrona nativa: casi todo `node:fs`, `dns.lookup`, `crypto.pbkdf2`, `crypto.scrypt` y `zlib`. Su tamaño se ajusta con la variable `UV_THREADPOOL_SIZE`.",
            "**APIs de Node**: módulos como `node:fs`, `node:http`, `node:crypto` o `node:stream`, además de APIs web estándar como `fetch`, `URL`, `AbortController`, `structuredClone` o `WebSocket`.",
          ],
        },
        {
          type: "p",
          text: "Tu código JavaScript corre en un solo hilo. Cuando pides leer un archivo o hacer una petición de red, Node delega la operación al sistema operativo o al thread pool y sigue atendiendo otras tareas. Cuando la operación termina, su callback se encola y el event loop lo ejecutará cuando el hilo esté libre. Las conexiones de red no usan el thread pool: el kernel avisa cuando hay datos, por eso un proceso puede mantener decenas de miles de sockets abiertos.",
        },
        { type: "h2", text: "Las fases del event loop" },
        {
          type: "p",
          text: "A diferencia del navegador, el event loop de Node está organizado en fases que se recorren en orden en cada vuelta:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**timers**: callbacks de `setTimeout` y `setInterval` cuyo tiempo ha vencido.",
            "**pending callbacks**: algunos callbacks de sistema aplazados, como ciertos errores de TCP.",
            "**poll**: recoge eventos de I/O nuevos y ejecuta sus callbacks; si no hay nada pendiente, espera aquí hasta el próximo temporizador.",
            "**check**: callbacks de `setImmediate`.",
            "**close callbacks**: eventos de cierre, como el `close` de un socket.",
          ],
        },
        {
          type: "p",
          text: "Entre cada callback, Node vacía dos colas prioritarias: primero la de `process.nextTick` y después la de microtareas de promesas. Esto significa que un `await` resuelto o un `nextTick` se ejecutan antes que cualquier temporizador o evento de I/O pendiente. Si encadenas microtareas sin fin, el loop nunca avanza de fase: es otra forma de bloquearlo.",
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
// Dentro de un callback de I/O el orden es siempre:
// nextTick, promesa, immediate, timeout`,
          caption: "Tras la fase poll llega check, por eso setImmediate gana al timeout.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Fuera de un callback de I/O, el orden entre `setTimeout(fn, 0)` y `setImmediate` en el script principal no está garantizado: depende de cuánto tarde el proceso en entrar al loop. No escribas código que dependa de ese orden.",
        },
        { type: "h2", text: "Nunca bloquees el event loop" },
        {
          type: "p",
          text: "Si un callback tarda 500 milisegundos en ejecutarse, durante ese tiempo ninguna otra petición recibe respuesta. Un servidor que atiende a mil usuarios se detiene para todos. Las causas más comunes son:",
        },
        {
          type: "list",
          items: [
            "Métodos síncronos como `fs.readFileSync` o `crypto.pbkdf2Sync` dentro de un manejador de peticiones.",
            "`JSON.parse` o `JSON.stringify` de cuerpos enormes.",
            "Expresiones regulares con backtracking catastrófico ante entradas maliciosas.",
            "Bucles de cálculo intensivo: procesar imágenes, comprimir o ordenar millones de elementos.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las versiones síncronas de `fs` son aceptables en scripts y al arrancar la aplicación, por ejemplo para leer configuración. Dentro de un manejador de peticiones usa siempre las versiones asíncronas de `node:fs/promises`.",
        },
        {
          type: "p",
          text: "Para trabajo intensivo en CPU tienes varias salidas: dividirlo en trozos, moverlo a un **Worker Thread** con `node:worker_threads`, delegarlo a una cola de trabajos procesada por otro servicio o escalar horizontalmente con varios procesos. El módulo `node:perf_hooks` incluye `monitorEventLoopDelay`, que te ayuda a medir si el loop se está retrasando; lo verás en la lección de rendimiento.",
        },
        { type: "h2", text: "Node en 2026" },
        {
          type: "p",
          text: "El Node actual incluye de serie muchas herramientas que antes requerían dependencias: `fetch` global, un test runner con `node:test`, modo observador con `--watch`, carga de variables con `--env-file`, `node --run` para scripts de `package.json` y ejecución directa de archivos TypeScript eliminando los tipos. Las versiones pares se convierten en **LTS** (22 y 24 en este momento) con unos 30 meses de soporte; usa siempre una LTS en producción y planifica la actualización antes de su fin de vida.",
        },
      ],
      keyTakeaways: [
        "Node ejecuta tu JavaScript en un hilo y delega la I/O al sistema operativo y al thread pool de libuv.",
        "El event loop recorre fases: timers, pending, poll, check y close.",
        "`process.nextTick` y las promesas se ejecutan antes que temporizadores e I/O.",
        "Bloquear el hilo principal detiene el servidor para todos los usuarios.",
        "Usa versiones LTS pares y mueve la CPU intensiva a workers o procesos separados.",
      ],
    },
    {
      slug: "nodejs-modulos-esm-y-commonjs",
      title: "Módulos en Node: ESM, CommonJS y el campo exports",
      summary:
        "Aprende cómo resuelve Node los módulos ES y CommonJS, cuándo usar cada uno, qué cambia con require(esm) y cómo publicar paquetes con exports.",
      skillId: "nodejs",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Node convive con dos sistemas de módulos. **CommonJS** (`require` y `module.exports`) fue el original y todavía domina en millones de paquetes. Los **módulos ES** (`import` y `export`) son el estándar del lenguaje, los mismos que usa el navegador. En proyectos nuevos de 2026 la recomendación es clara: escribe ESM, pero entiende CommonJS porque lo vas a encontrar en dependencias y en código heredado.",
        },
        { type: "h2", text: "Cómo decide Node qué sistema usar" },
        {
          type: "list",
          items: [
            "Los archivos `.mjs` siempre son ESM y los `.cjs` siempre son CommonJS.",
            "Para los `.js`, Node busca el `package.json` más cercano: si tiene `\"type\": \"module\"` son ESM; si tiene `\"type\": \"commonjs\"` o no declara nada, son CommonJS.",
            "Las versiones recientes detectan la sintaxis ESM cuando no hay `type`, pero esa detección tiene un coste y genera dudas: declara siempre el campo `type` de forma explícita.",
          ],
        },
        {
          type: "code",
          lang: "js",
          code: `// src/precios.js  (package.json con "type": "module")
export const IVA = 0.21;
export function conIva(neto) {
  return Math.round(neto * (1 + IVA) * 100) / 100;
}

// src/index.js
import { readFile } from "node:fs/promises";
import { conIva } from "./precios.js"; // la extensión es obligatoria
import config from "../config.json" with { type: "json" };

const plantilla = await readFile(new URL("./plantilla.txt", import.meta.url), "utf8");
console.log(conIva(100), config.moneda, import.meta.dirname, plantilla.length);`,
          caption: "ESM con top-level await, import de JSON y rutas relativas al módulo.",
        },
        { type: "h2", text: "Diferencias que importan" },
        {
          type: "list",
          items: [
            "**Resolución estricta**: en ESM las rutas relativas llevan extensión (`./precios.js`) y no se resuelven carpetas con `index.js` implícito.",
            "**Sin `__dirname` ni `__filename`**: usa `import.meta.dirname`, `import.meta.filename` o `new URL('./archivo', import.meta.url)`.",
            "**Top-level await**: solo existe en ESM. Es cómodo en scripts, pero un módulo con `await` a nivel superior retrasa a todos los que lo importan.",
            "**Enlaces vivos**: un `import` es una referencia a la variable exportada, no una copia; `require` devuelve el objeto `module.exports` tal como estaba al terminar de cargarse.",
            "**Carga**: `require` es síncrono; `import` estático se analiza antes de ejecutar y el `import()` dinámico devuelve una promesa.",
          ],
        },
        { type: "h2", text: "Interoperabilidad y require(esm)" },
        {
          type: "p",
          text: "Desde ESM puedes importar un paquete CommonJS: su `module.exports` llega como exportación por defecto y Node intenta detectar exportaciones con nombre analizando el código. En sentido contrario, Node 22.12+ y 20.19+ permiten `require()` de un módulo ES **síncrono**, es decir, sin top-level await. Esto acabó con años de errores `ERR_REQUIRE_ESM` y permite a los autores de librerías publicar solo ESM sin dejar fuera a los usuarios de CommonJS.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita el **riesgo de doble paquete**: si publicas a la vez una versión ESM y otra CommonJS con estado interno, una aplicación puede cargar ambas y tener dos instancias distintas de tu caché o tu singleton. Si puedes, publica solo ESM y apóyate en `require(esm)`.",
        },
        { type: "h2", text: "El campo exports de package.json" },
        {
          type: "p",
          text: "El campo `exports` define la **API pública** de un paquete: qué rutas se pueden importar y qué archivo corresponde a cada condición. Todo lo que no aparezca queda encapsulado, así que nadie puede depender de tus archivos internos. Las condiciones se evalúan en orden y gana la primera que coincide.",
        },
        {
          type: "code",
          lang: "json",
          code: `{
  "name": "@acme/precios",
  "version": "2.1.0",
  "type": "module",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "default": "./dist/index.js"
    },
    "./formatos": "./dist/formatos.js",
    "./package.json": "./package.json"
  },
  "imports": {
    "#internos/*": "./src/internos/*.js"
  },
  "engines": { "node": ">=22" }
}`,
        },
        {
          type: "p",
          text: "El campo `imports`, con alias que empiezan por `#`, sirve para rutas internas del propio paquete: `import { log } from '#internos/log'` evita escaleras de `../../..` sin herramientas extra. Recuerda también usar el prefijo `node:` para los módulos integrados (`node:fs`, `node:path`): deja claro que no es un paquete de npm y protege contra paquetes maliciosos con nombres parecidos.",
        },
        {
          type: "p",
          text: "Un último detalle práctico: Node 22.18+ y 24 ejecutan archivos `.ts` directamente eliminando las anotaciones de tipo. Funciona con sintaxis borrable (tipos, interfaces), no con `enum` ni `namespace`, y no comprueba tipos: sigue ejecutando `tsc --noEmit` en CI.",
        },
      ],
      keyTakeaways: [
        "Escribe ESM en proyectos nuevos y declara siempre `type` en `package.json`.",
        "En ESM las rutas relativas llevan extensión y `__dirname` se sustituye por `import.meta.dirname`.",
        "`require(esm)` funciona en Node 22.12+ para módulos sin top-level await.",
        "El campo `exports` define la API pública del paquete y oculta los archivos internos.",
        "Usa el prefijo `node:` para módulos integrados y `imports` con `#` para alias internos.",
      ],
    },
    {
      slug: "nodejs-npm-y-gestion-de-paquetes",
      title: "npm y la gestión de paquetes",
      summary:
        "Domina package.json, semver, lockfiles, scripts y workspaces para instalar dependencias de forma reproducible y mantenerlas al día sin sustos.",
      skillId: "nodejs",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Casi ningún proyecto Node vive solo de la biblioteca estándar. npm, el gestor que viene con Node, descarga paquetes del registro público, resuelve sus dependencias transitivas y ejecuta los scripts del proyecto. Usarlo bien marca la diferencia entre builds reproducibles y el clásico «en mi máquina funciona».",
        },
        { type: "h2", text: "Anatomía de package.json" },
        {
          type: "code",
          lang: "json",
          code: `{
  "name": "api-pedidos",
  "version": "1.4.0",
  "private": true,
  "type": "module",
  "engines": { "node": ">=22.12" },
  "scripts": {
    "dev": "node --watch --env-file=.env src/server.js",
    "start": "node src/server.js",
    "test": "node --test",
    "lint": "eslint ."
  },
  "dependencies": {
    "express": "^5.1.0",
    "pino": "^9.6.0"
  },
  "devDependencies": {
    "eslint": "^9.20.0"
  }
}`,
        },
        {
          type: "list",
          items: [
            "**dependencies**: lo que necesita la aplicación en ejecución.",
            "**devDependencies**: herramientas de desarrollo (linters, test, build). `npm ci --omit=dev` no las instala en producción.",
            "**peerDependencies**: en librerías, declara que esperas que el proyecto anfitrión aporte un paquete, como un plugin que necesita React.",
            "**private: true** evita publicar por accidente una aplicación en el registro.",
            "**engines** documenta la versión de Node soportada; con `engine-strict` npm se niega a instalar en versiones incompatibles.",
          ],
        },
        { type: "h2", text: "Versionado semántico" },
        {
          type: "p",
          text: "Los paquetes siguen **semver**: `MAYOR.MENOR.PARCHE`. Un cambio mayor rompe compatibilidad, uno menor añade funcionalidad y un parche corrige errores. Los rangos de `package.json` indican qué actualizaciones aceptas:",
        },
        {
          type: "list",
          items: [
            "`^5.1.0` acepta cualquier `5.x.y` mayor o igual a 5.1.0, pero no 6.0.0.",
            "`~5.1.0` solo acepta parches: `5.1.x`.",
            "`5.1.0` fija la versión exacta.",
            "En versiones `0.x`, el caret es más estricto: `^0.3.1` solo acepta `0.3.x`, porque se asume que cualquier menor puede romper.",
          ],
        },
        { type: "h2", text: "El lockfile y npm ci" },
        {
          type: "p",
          text: "Los rangos dicen qué versiones aceptas; `package-lock.json` registra qué versiones exactas se instalaron, con su URL y un hash de integridad, para todo el árbol de dependencias. **Versiona siempre el lockfile.** En CI y en las imágenes de producción usa `npm ci`: borra `node_modules`, instala exactamente lo que dice el lockfile y falla si no coincide con `package.json`. `npm install` en cambio puede actualizar el lockfile, y es lo que usas en desarrollo al añadir o actualizar paquetes.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si un test falla solo en CI, compara versiones con `npm ls nombre-paquete`. Y si te preguntas por qué está instalado un paquete que nunca pediste, `npm explain nombre-paquete` te muestra la cadena de dependencias que lo trajo.",
        },
        { type: "h2", text: "Scripts y herramientas del día a día" },
        {
          type: "list",
          items: [
            "`npm run dev` ejecuta un script; `node --run dev` (Node 22+) hace lo mismo arrancando más rápido, aunque sin ejecutar los hooks `pre` y `post`.",
            "`npx herramienta` ejecuta un binario del proyecto o lo descarga temporalmente.",
            "`npm outdated` lista dependencias con versiones nuevas; `npm update` las sube dentro de los rangos permitidos.",
            "`overrides` en `package.json` fuerza la versión de una dependencia transitiva, útil para parchear una vulnerabilidad mientras el paquete intermedio publica un arreglo.",
            "`workspaces` gestiona un monorepo con varios paquetes que se enlazan entre sí y comparten un único lockfile.",
          ],
        },
        {
          type: "p",
          text: "pnpm y Yarn son alternativas populares. pnpm guarda cada versión una sola vez en un almacén global y crea un `node_modules` estricto en el que un paquete solo ve lo que declara, lo que destapa dependencias «fantasma». Elijas el que elijas, que todo el equipo y la CI usen el mismo y la misma versión, declarada en el campo `packageManager`.",
        },
        { type: "h2", text: "Actualizar sin miedo" },
        {
          type: "p",
          text: "Las dependencias envejecen: cada mes sin actualizar hace más grande el salto siguiente. Automatiza las propuestas con Dependabot o Renovate, agrupa las actualizaciones menores, deja que la suite de tests decida y lee el changelog de cada versión mayor. Antes de añadir un paquete nuevo pregúntate si la biblioteca estándar ya lo resuelve: `fetch`, `node:test`, `util.parseArgs`, `util.styleText` o `crypto.randomUUID` han eliminado muchas dependencias clásicas. Cada paquete es código de un tercero que se ejecuta con tus permisos; hablaremos de ese riesgo en la lección de seguridad.",
        },
      ],
      keyTakeaways: [
        "Separa `dependencies` y `devDependencies` y marca las aplicaciones como `private`.",
        "`^` acepta menores y parches, `~` solo parches, y en `0.x` el caret es más estricto.",
        "Versiona `package-lock.json` y usa `npm ci` en CI y producción.",
        "`npm ls`, `npm explain` y `overrides` te ayudan a entender y corregir el árbol.",
        "Actualiza a menudo con ayuda de bots y prefiere la biblioteca estándar cuando basta.",
      ],
    },
    {
      slug: "nodejs-asincronia-promesas-y-eventos",
      title: "Asincronía en Node: promesas, eventos y cancelación",
      summary:
        "Pasa de callbacks a async/await, combina promesas en paralelo, usa EventEmitter correctamente y cancela operaciones con AbortController.",
      skillId: "nodejs",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Casi todo en Node es asíncrono: leer un archivo, consultar una base de datos o llamar a otra API. La forma de expresar esa espera ha evolucionado de los callbacks a las promesas y `async/await`, pero los tres estilos conviven en el ecosistema. Además, Node tiene un patrón propio para flujos de eventos: el `EventEmitter`.",
        },
        { type: "h2", text: "De callbacks a promesas" },
        {
          type: "p",
          text: "Las APIs clásicas usan callbacks **error-first**: el primer argumento es el error, o `null` si todo fue bien. Hoy casi todos los módulos tienen una variante con promesas (`node:fs/promises`, `node:timers/promises`, `node:dns/promises`) y, para el resto, `util.promisify` convierte una función de callback en una que devuelve promesa.",
        },
        {
          type: "code",
          lang: "js",
          code: `import { setTimeout as esperar } from "node:timers/promises";

async function obtenerPanel(usuarioId) {
  const senal = AbortSignal.timeout(2_000); // cancela todo a los 2 s

  // En paralelo: el tiempo total es el de la más lenta, no la suma
  const [perfil, pedidos, avisos] = await Promise.allSettled([
    fetch(\`https://api.interna/usuarios/\${usuarioId}\`, { signal: senal }).then((r) => r.json()),
    fetch(\`https://api.interna/pedidos?usuario=\${usuarioId}\`, { signal: senal }).then((r) => r.json()),
    esperar(50, ["Bienvenido"], { signal: senal }),
  ]);

  if (perfil.status === "rejected") throw new Error("Perfil no disponible", { cause: perfil.reason });
  return {
    perfil: perfil.value,
    pedidos: pedidos.status === "fulfilled" ? pedidos.value : [],
    avisos: avisos.status === "fulfilled" ? avisos.value : [],
  };
}`,
          caption: "Llamadas en paralelo con degradación parcial y un límite de tiempo común.",
        },
        { type: "h2", text: "Combinadores de promesas" },
        {
          type: "list",
          items: [
            "`Promise.all`: espera a todas y falla en cuanto una falla. Úsalo cuando necesitas todos los resultados.",
            "`Promise.allSettled`: espera a todas y te dice cuál se cumplió y cuál falló. Ideal para degradar con elegancia.",
            "`Promise.race`: se resuelve con la primera que termine, para bien o para mal.",
            "`Promise.any`: la primera que se cumpla; solo falla, con un `AggregateError`, si fallan todas.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un `await` dentro de un `for` ejecuta las operaciones **una tras otra**. Si son independientes, lánzalas juntas con `Promise.all`. Pero si son miles, lanzarlas todas a la vez puede saturar la base de datos: limita la concurrencia con un pool, como practicarás en los ejercicios.",
        },
        { type: "h2", text: "EventEmitter" },
        {
          type: "p",
          text: "Muchos objetos de Node son emisores de eventos: servidores, sockets, streams y procesos hijos. Un `EventEmitter` mantiene una lista de oyentes por nombre de evento y los ejecuta **de forma síncrona**, en orden de registro, cuando llamas a `emit`. Tres reglas que conviene recordar:",
        },
        {
          type: "list",
          items: [
            "El evento `error` es especial: si se emite y no hay oyentes, el emisor lanza el error y, si nadie lo captura, el proceso termina.",
            "`once` registra un oyente que se elimina solo tras la primera ejecución.",
            "Si añades más de 10 oyentes al mismo evento, Node avisa de una posible fuga de memoria: normalmente estás registrando oyentes en cada petición y nunca los quitas con `off`.",
          ],
        },
        {
          type: "code",
          lang: "js",
          code: `import { EventEmitter, once } from "node:events";

class Cola extends EventEmitter {
  #trabajos = [];
  agregar(trabajo) {
    this.#trabajos.push(trabajo);
    this.emit("trabajo", trabajo);
  }
}

const cola = new Cola();
cola.on("error", (err) => console.error("fallo en la cola", err));
cola.on("trabajo", (t) => console.log("procesando", t.id));

setTimeout(() => cola.agregar({ id: 1 }), 100);
const [primero] = await once(cola, "trabajo"); // espera un evento como promesa
console.log("llegó", primero.id);`,
        },
        { type: "h2", text: "Cancelación con AbortController" },
        {
          type: "p",
          text: "Una operación que nadie espera ya es trabajo desperdiciado. `AbortController` es el mecanismo estándar para cancelar: creas un controlador, pasas su `signal` a `fetch`, a los temporizadores de `node:timers/promises`, a `fs.readFile`, a `events.once` o a tus propias funciones, y llamas a `abort()` cuando ya no te interesa el resultado. `AbortSignal.timeout(ms)` crea una señal que se aborta sola y `AbortSignal.any([a, b])` combina varias, por ejemplo la del cliente que cerró la conexión y la de un límite de tiempo.",
        },
        {
          type: "p",
          text: "Por último, no olvides que una promesa rechazada sin `catch` es grave: desde Node 15, un **rechazo no manejado** termina el proceso por defecto. Es una buena política, porque un fallo silencioso es peor que uno ruidoso, pero exige que cada promesa que lanzas tenga a alguien esperando su resultado.",
        },
      ],
      keyTakeaways: [
        "Prefiere las APIs con promesas y `async/await`; usa `util.promisify` para las de callback.",
        "Lanza en paralelo las operaciones independientes con `Promise.all` o `allSettled`.",
        "`EventEmitter` ejecuta oyentes de forma síncrona y el evento `error` sin oyentes lanza.",
        "Cancela con `AbortController`, `AbortSignal.timeout` y `AbortSignal.any`.",
        "Un rechazo de promesa no manejado termina el proceso desde Node 15.",
      ],
    },
    {
      slug: "nodejs-streams-errores-y-produccion",
      title: "Archivos y streams: backpressure y errores en producción",
      summary:
        "Trabaja con node:fs/promises y procesa datos grandes con streams: backpressure, pipeline, transformaciones con generadores y manejo de errores.",
      skillId: "nodejs",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un servicio que funciona en tu máquina no está listo para producción. En el mundo real llegan archivos de varios gigas, clientes lentos que tardan minutos en descargar una respuesta y discos que se llenan. Esta lección cubre cómo trabajar con archivos y cómo procesar datos grandes con **streams** sin agotar la memoria.",
        },
        { type: "h2", text: "Archivos con node:fs/promises" },
        {
          type: "p",
          text: "Para archivos pequeños y medianos, la API de promesas es la más cómoda. Construye las rutas con `node:path` o con `URL`, nunca concatenando strings, y recuerda que una ruta relativa se resuelve contra el directorio desde el que se lanzó el proceso, no contra el archivo que la usa.",
        },
        {
          type: "code",
          lang: "js",
          code: `import { readFile, writeFile, rename, mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";

const DATOS = join(import.meta.dirname, "..", "datos");

export async function guardarJson(nombre, objeto) {
  await mkdir(DATOS, { recursive: true });
  const destino = join(DATOS, nombre);
  const temporal = \`\${destino}.\${process.pid}.tmp\`;
  await writeFile(temporal, JSON.stringify(objeto, null, 2), "utf8");
  await rename(temporal, destino); // reemplazo atómico en el mismo disco
}

export async function listarJson() {
  const entradas = await readdir(DATOS, { withFileTypes: true });
  return entradas.filter((e) => e.isFile() && e.name.endsWith(".json")).map((e) => e.name);
}

export async function leerJson(nombre) {
  try {
    return JSON.parse(await readFile(join(DATOS, nombre), "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return null; // no existe: caso esperado
    throw err;
  }
}`,
          caption: "Escribir en un temporal y renombrar evita archivos a medio escribir si el proceso muere.",
        },
        {
          type: "p",
          text: "Fíjate en el `err.code`: los errores del sistema traen códigos estables como `ENOENT` (no existe), `EACCES` (sin permiso) o `EEXIST`. Compara por código, nunca por el texto del mensaje.",
        },
        { type: "h2", text: "Streams: procesar sin cargar todo en memoria" },
        {
          type: "p",
          text: "Leer un archivo de 5 GB con `readFile` intenta meterlo entero en memoria y probablemente falle. Un **stream** procesa los datos en trozos a medida que llegan, con un consumo de memoria constante. Hay cuatro tipos: **Readable** (archivos leídos, el cuerpo de una petición), **Writable** (archivos escritos, la respuesta HTTP), **Duplex** (un socket TCP) y **Transform** (compresión con `zlib`, cifrado, parseo).",
        },
        { type: "h2", text: "Backpressure" },
        {
          type: "p",
          text: "El concepto clave es la **backpressure**: si el destino consume más despacio de lo que produce el origen, el origen debe pausar. Cada stream tiene un búfer interno cuyo umbral es `highWaterMark` (64 KiB para streams de archivo en versiones recientes). Cuando llamas a `writable.write(trozo)` y el búfer supera ese umbral, `write` devuelve `false`: es la señal para dejar de escribir hasta que el stream emita `drain`. Si ignoras esa señal, los datos se acumulan en memoria y un cliente lento puede tumbar tu servidor.",
        },
        {
          type: "code",
          lang: "js",
          code: `import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";
import { createInterface } from "node:readline";

// 1) Comprimir respetando la backpressure y propagando errores
await pipeline(createReadStream("ventas.csv"), createGzip(), createWriteStream("ventas.csv.gz"));

// 2) Transformar con un generador asíncrono dentro de pipeline
await pipeline(
  createReadStream("ventas.csv", { encoding: "utf8" }),
  async function* (fuente) {
    const lineas = createInterface({ input: fuente, crlfDelay: Infinity });
    for await (const linea of lineas) {
      const [fecha, importe] = linea.split(",");
      if (Number(importe) > 1000) yield \`\${fecha},\${importe}\\n\`;
    }
  },
  createWriteStream("ventas-grandes.csv"),
);`,
          caption: "pipeline conecta etapas, aplica backpressure y cierra todo si alguna falla.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Evita encadenar streams con `.pipe()` a secas: no propaga errores y puede dejar descriptores de archivo abiertos. Usa `pipeline` de `node:stream/promises`, que además acepta una `signal` para cancelar.",
        },
        { type: "h2", text: "Errores y casos reales" },
        {
          type: "p",
          text: "Un stream que falla emite `error`; si nadie lo escucha, el proceso termina. Con `pipeline` y `await` el error llega como un rechazo normal que capturas con `try/catch`, y todas las etapas se destruyen. Al procesar datos línea a línea, recuerda que un trozo puede cortar una línea, o un carácter UTF-8 multibyte, por la mitad: usa `readline`, la opción `encoding` o un `TextDecoder` con `stream: true` en lugar de convertir cada trozo por separado.",
        },
        {
          type: "list",
          items: [
            "**Descargas**: envía archivos con `pipeline(createReadStream(ruta), res)` en lugar de leerlos enteros.",
            "**Subidas**: escribe el cuerpo de la petición a disco o a almacenamiento de objetos con un límite de tamaño.",
            "**Importaciones masivas**: lee CSV o NDJSON línea a línea e inserta en lotes en la base de datos.",
            "**Web Streams**: `fetch` devuelve `ReadableStream` web; `Readable.fromWeb` y `Readable.toWeb` convierten entre ambos mundos.",
          ],
        },
        {
          type: "p",
          text: "La regla de oro: si el tamaño de los datos depende del usuario o crece con el tiempo, trátalos como stream desde el principio. Cambiar después un `readFile` por un stream suele obligar a reescribir toda la cadena de procesamiento.",
        },
      ],
      keyTakeaways: [
        "Usa `node:fs/promises`, construye rutas con `path` y compara errores por `err.code`.",
        "Escribe en un temporal y renombra para obtener escrituras atómicas.",
        "Los streams procesan datos grandes con memoria constante gracias a la backpressure.",
        "`write()` devuelve `false` cuando el búfer está lleno: espera a `drain`.",
        "Conecta streams con `pipeline`, que propaga errores y libera recursos.",
      ],
    },
    {
      slug: "nodejs-servidor-http-y-api",
      title: "Construir un servidor HTTP y una API",
      summary:
        "Crea un servidor HTTP con el módulo nativo de Node, entiende peticiones y respuestas, defiéndete de entradas malformadas y estructura una API REST.",
      skillId: "nodejs",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Uno de los usos más comunes de Node es construir APIs. Antes de saltar a un framework, merece la pena ver cómo funciona un servidor HTTP con el módulo nativo: entenderás qué hacen por ti las librerías y podrás depurar con más criterio cuando algo falle.",
        },
        { type: "h2", text: "Un servidor con node:http" },
        {
          type: "code",
          lang: "js",
          code: `import { createServer } from "node:http";

const MAX_CUERPO = 1_000_000; // 1 MB
const tareas = [{ id: 1, titulo: "Aprender Node", hecha: false }];

function enviarJson(res, status, datos) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(datos));
}

async function leerJson(req) {
  const trozos = [];
  let tam = 0;
  for await (const trozo of req) {
    tam += trozo.length;
    if (tam > MAX_CUERPO) throw Object.assign(new Error("Cuerpo demasiado grande"), { status: 413 });
    trozos.push(trozo);
  }
  try {
    return JSON.parse(Buffer.concat(trozos).toString("utf8") || "{}");
  } catch {
    throw Object.assign(new Error("JSON inválido"), { status: 400 });
  }
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", "http://localhost");
    if (req.method === "GET" && url.pathname === "/tareas") return enviarJson(res, 200, tareas);
    if (req.method === "POST" && url.pathname === "/tareas") {
      const { titulo } = await leerJson(req);
      if (typeof titulo !== "string" || !titulo.trim()) {
        return enviarJson(res, 422, { error: "El título es obligatorio" });
      }
      const nueva = { id: tareas.length + 1, titulo: titulo.trim(), hecha: false };
      tareas.push(nueva);
      return enviarJson(res, 201, nueva);
    }
    enviarJson(res, 404, { error: "No encontrado" });
  } catch (err) {
    const status = err.status ?? 500;
    enviarJson(res, status, { error: status === 500 ? "Error interno" : err.message });
  }
});

server.listen(3000, () => console.log("Escuchando en http://localhost:3000"));`,
          caption: "Un servidor sin dependencias que limita el cuerpo y no filtra detalles internos.",
        },
        {
          type: "p",
          text: "La función que pasas a `createServer` se ejecuta en cada petición. El objeto `req` es un stream legible con el método, la URL y las cabeceras; el cuerpo llega en trozos que tienes que reunir. El objeto `res` es un stream escribible donde fijas el código de estado, las cabeceras y el contenido. Si nunca llamas a `res.end()`, el cliente se quedará esperando hasta que salte un timeout.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Fíjate en que la URL base es fija (`http://localhost`) y no sale de `req.headers.host`: la cabecera `Host` la controla el cliente y usarla para construir enlaces o redirecciones abre la puerta a ataques de inyección de cabecera.",
        },
        { type: "h2", text: "Timeouts del servidor" },
        {
          type: "p",
          text: "Un cliente malicioso puede abrir conexiones y enviar cabeceras byte a byte para agotar tus recursos. Node trae defensas configurables: `server.headersTimeout` (60 s por defecto), `server.requestTimeout` (300 s) y `server.keepAliveTimeout` (5 s). Si tu servicio está detrás de un balanceador, el `keepAliveTimeout` debe ser **mayor** que el tiempo de inactividad del balanceador; si no, Node cerrará conexiones que el balanceador cree vivas y verás errores 502 intermitentes.",
        },
        { type: "h2", text: "Por qué usar un framework" },
        {
          type: "p",
          text: "En cuanto tu API tiene más de un puñado de rutas, el enrutado manual se vuelve frágil. Los frameworks resuelven enrutado con parámetros, parseo del cuerpo, middleware, validación y manejo de errores:",
        },
        {
          type: "list",
          items: [
            "**Express**: el clásico, con un ecosistema enorme. Su versión 5 gestiona por fin los errores de manejadores `async` automáticamente. Tiene su propia ruta en Forja.",
            "**Fastify**: centrado en rendimiento y en la validación con esquemas JSON.",
            "**Hono**: ligero y basado en APIs web estándar, funciona igual en Node, Bun, Deno y entornos edge.",
            "**NestJS**: estructura opinada con módulos e inyección de dependencias para equipos grandes.",
          ],
        },
        { type: "h2", text: "Diseñar y organizar la API" },
        {
          type: "list",
          items: [
            "Usa recursos en plural y métodos HTTP con su significado: `GET` lee, `POST` crea, `PUT` o `PATCH` actualizan y `DELETE` borra.",
            "Devuelve códigos precisos: 200, 201, 204, 400, 401, 403, 404, 409, 413, 422, 429 y 500 cubren casi todo.",
            "Valida cada entrada en la frontera con un esquema y usa un formato de error consistente en toda la API.",
            "Pagina las colecciones grandes en lugar de devolverlo todo.",
          ],
        },
        {
          type: "p",
          text: "Separa responsabilidades en capas: las **rutas** traducen HTTP a llamadas de la aplicación, los **servicios** contienen la lógica de negocio y los **repositorios** hablan con la base de datos. Así puedes probar la lógica sin levantar un servidor y cambiar de base de datos sin tocar las rutas. Para probar la capa HTTP, arranca el servidor en el puerto `0` (el sistema asigna uno libre) y hazle peticiones con `fetch` desde `node:test`.",
        },
      ],
      keyTakeaways: [
        "`req` y `res` son streams: el cuerpo llega en trozos y siempre debes terminar la respuesta.",
        "Limita el tamaño del cuerpo, captura JSON inválido y no expongas errores internos.",
        "Ajusta los timeouts del servidor, sobre todo `keepAliveTimeout` detrás de un balanceador.",
        "Un framework aporta enrutado, validación, middleware y manejo de errores.",
        "Separa rutas, servicios y repositorios para poder probar cada capa.",
      ],
    },
    {
      slug: "nodejs-errores-y-ciclo-de-vida-del-proceso",
      title: "Errores y ciclo de vida del proceso",
      summary:
        "Distingue errores operacionales de bugs, encadena causas, controla códigos de salida y apaga tu servicio Node de forma ordenada ante SIGTERM.",
      skillId: "nodejs",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Los servicios fallan. La base de datos se reinicia, una API externa tarda treinta segundos, alguien despliega un bug. Lo que distingue a un servicio fiable no es que nunca falle, sino que falla de forma **predecible**: informa bien, no corrompe datos y se recupera solo. Para eso necesitas una estrategia de errores y entender cómo nace, vive y muere un proceso Node.",
        },
        { type: "h2", text: "Dos tipos de errores" },
        {
          type: "list",
          items: [
            "**Errores operacionales**: situaciones esperables en un sistema real, como una base de datos caída, un archivo inexistente, un timeout o una entrada inválida. Se manejan: reintentar con backoff, responder con un código adecuado o degradar el servicio.",
            "**Errores de programación**: bugs, como leer una propiedad de `undefined` o pasar un argumento de tipo incorrecto. No se recuperan en caliente: se registran, el proceso termina y el orquestador lo reinicia en un estado limpio.",
          ],
        },
        {
          type: "p",
          text: "Lanza siempre instancias de `Error` o de subclases propias, nunca strings: solo los objetos `Error` tienen traza. Añade un `code` estable que el código pueda comparar y usa la opción `cause` para conservar el error original sin perder contexto.",
        },
        {
          type: "code",
          lang: "js",
          code: `export class ErrorDeAplicacion extends Error {
  constructor(mensaje, { code, status = 500, cause } = {}) {
    super(mensaje, { cause });
    this.name = this.constructor.name;
    this.code = code;
    this.status = status;
  }
}

export class NoEncontrado extends ErrorDeAplicacion {
  constructor(recurso, id) {
    super(\`\${recurso} \${id} no existe\`, { code: "NO_ENCONTRADO", status: 404 });
  }
}

export async function cobrarPedido(pedido) {
  try {
    return await pasarela.cobrar(pedido.total);
  } catch (err) {
    throw new ErrorDeAplicacion("No se pudo cobrar el pedido", {
      code: "COBRO_FALLIDO",
      status: 502,
      cause: err, // la traza original sigue disponible en los logs
    });
  }
}`,
        },
        {
          type: "p",
          text: "Centraliza el manejo en un único punto, por ejemplo un middleware de errores, que traduzca los errores conocidos a respuestas HTTP y devuelva un 500 genérico para el resto, sin exponer trazas al cliente. Si capturas un error, haz algo útil con él; un `catch` vacío es un bug esperando a ocurrir.",
        },
        { type: "h2", text: "Cómo termina un proceso" },
        {
          type: "p",
          text: "Un proceso Node sigue vivo mientras haya algo pendiente en el event loop: un servidor escuchando, un temporizador, un socket abierto. Cuando no queda nada, emite `beforeExit` y termina con código 0. Los temporizadores o sockets marcados con `.unref()` no mantienen vivo el proceso, algo útil para tareas de fondo.",
        },
        {
          type: "list",
          items: [
            "**Código de salida**: 0 significa éxito y cualquier otro valor, fallo. Los scripts de CI y los orquestadores se basan en él.",
            "Prefiere `process.exitCode = 1` a `process.exit(1)`: el primero deja que se vacíen los logs pendientes y termina de forma natural; el segundo corta en seco y puede perder salida escrita a una tubería.",
            "El evento `exit` solo admite código **síncrono**: cualquier promesa o temporizador que inicies ahí no llegará a ejecutarse.",
            "Los rechazos de promesa no manejados y las excepciones no capturadas terminan el proceso con código distinto de cero.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Registra `uncaughtException` y `unhandledRejection` solo para dejar constancia en los logs y salir. Intentar seguir funcionando después de una excepción no capturada deja el proceso en un estado desconocido: conexiones a medias, locks sin liberar, cachés inconsistentes.",
        },
        { type: "h2", text: "Apagado ordenado" },
        {
          type: "p",
          text: "Cuando despliegas, el orquestador, sea Kubernetes, un PaaS o systemd, envía `SIGTERM` y, si el proceso no termina en un plazo (30 s por defecto en Kubernetes), envía `SIGKILL`, que no se puede capturar. Aprovecha ese plazo para dejar de aceptar conexiones, terminar las peticiones en curso y cerrar recursos.",
        },
        {
          type: "code",
          lang: "js",
          code: `let apagando = false;

async function apagar(senal) {
  if (apagando) return;
  apagando = true;
  logger.info({ senal }, "apagando");

  // Forzar la salida si algo se queda colgado
  setTimeout(() => {
    logger.error("apagado forzado");
    process.exit(1);
  }, 10_000).unref();

  server.close(async (err) => {
    await db.end();
    process.exitCode = err ? 1 : 0;
  });
  server.closeIdleConnections(); // cierra keep-alive inactivas ya mismo
}

process.on("SIGTERM", apagar);
process.on("SIGINT", apagar);
process.on("uncaughtException", (err) => {
  logger.fatal({ err }, "excepción no capturada");
  process.exit(1);
});`,
          caption: "server.close deja de aceptar conexiones y espera a que terminen las activas.",
        },
        {
          type: "p",
          text: "Mientras apagas, haz que el endpoint de **readiness** responda con error para que el balanceador deje de enviarte tráfico nuevo. Y cuidado con los contenedores: si arrancas con `npm start`, npm puede no reenviar las señales a Node. Lanza `node` directamente en el `CMD` del Dockerfile o usa un init ligero como `tini` para que el proceso reciba `SIGTERM` y no se convierta en un PID 1 que ignora señales.",
        },
      ],
      keyTakeaways: [
        "Maneja los errores operacionales; ante errores de programación, registra y reinicia.",
        "Lanza objetos `Error` con `code` estable y encadena el contexto con `cause`.",
        "Prefiere `process.exitCode` a `process.exit` y no uses código asíncrono en `exit`.",
        "Captura `SIGTERM`, cierra el servidor y los recursos, y fuerza la salida tras un plazo.",
        "En contenedores ejecuta `node` directamente para que reciba las señales.",
      ],
    },
    {
      slug: "nodejs-configuracion-y-variables-de-entorno",
      title: "Configuración y variables de entorno",
      summary:
        "Carga la configuración desde el entorno con --env-file, valídala al arrancar, trata los secretos con cuidado y evita las trampas de process.env.",
      skillId: "nodejs",
      level: "intermedio",
      minutes: 14,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El mismo código debe ejecutarse en tu portátil, en CI, en staging y en producción. Lo que cambia entre esos entornos es la **configuración**: puertos, URLs de bases de datos, claves de API, niveles de log. La práctica estándar, popularizada por la metodología twelve-factor, es leerla de **variables de entorno** y mantenerla fuera del código.",
        },
        { type: "h2", text: "process.env y --env-file" },
        {
          type: "p",
          text: "Node expone las variables en `process.env`. Para desarrollo ya no necesitas la librería `dotenv`: `node --env-file=.env app.js` carga un archivo de variables antes de ejecutar tu código, y `--env-file-if-exists` hace lo mismo sin fallar si el archivo no está. Las variables que ya existen en el entorno tienen prioridad sobre las del archivo, así que en producción manda lo que inyecte la plataforma. Desde código, `process.loadEnvFile()` y `util.parseEnv()` ofrecen lo mismo de forma programática.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# .env.example  (se versiona; el .env real NO)
PORT=3000
DATABASE_URL=postgres://app:app@localhost:5432/pedidos
LOG_LEVEL=debug
PAGOS_HABILITADOS=false

# arrancar en desarrollo
node --watch --env-file=.env src/server.js`,
        },
        { type: "h2", text: "Valida al arrancar" },
        {
          type: "p",
          text: "Leer `process.env.X` disperso por todo el código tiene dos problemas: una variable ausente se descubre en mitad de una petición, y cada lectura repite conversiones. Centraliza la configuración en un módulo que lea, valide, convierta tipos y **congele** el resultado. Si falta algo, el proceso debe fallar al arrancar con un mensaje claro: un despliegue que no arranca se detecta en segundos; uno que falla a las tres de la mañana, no.",
        },
        {
          type: "code",
          lang: "js",
          code: `// src/config.js
import { z } from "zod";

const esquema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DATABASE_URL: z.string().url(),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug"]).default("info"),
  PAGOS_HABILITADOS: z
    .enum(["true", "false"])
    .default("false")
    .transform((v) => v === "true"),
});

const resultado = esquema.safeParse(process.env);
if (!resultado.success) {
  console.error("Configuración inválida:", resultado.error.issues.map((i) => \`\${i.path.join(".")}: \${i.message}\`));
  process.exit(1);
}

export const config = Object.freeze(resultado.data);`,
          caption: "Un único punto de entrada para la configuración, tipado y validado.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Todas las variables de entorno son **strings**. `if (process.env.PAGOS_HABILITADOS)` es verdadero también con el valor `\"false\"`, porque un string no vacío es truthy. Convierte explícitamente booleanos y números, como hace el esquema anterior.",
        },
        { type: "h2", text: "NODE_ENV y otros malentendidos" },
        {
          type: "p",
          text: "`NODE_ENV` no significa nada para el núcleo de Node; es una convención que leen librerías como Express o React para activar cachés u ocultar mensajes de depuración. Ponla a `production` en producción, pero no la uses para distinguir staging de producción: staging debería comportarse exactamente igual que producción. Para eso crea variables propias, como `APP_ENV`, o mejor aún, configura cada comportamiento con su propia variable.",
        },
        {
          type: "p",
          text: "`NODE_OPTIONS` es otra variable útil: permite pasar opciones al runtime sin cambiar el comando de arranque, por ejemplo `NODE_OPTIONS=\"--max-old-space-size=1536\"`. Úsala con moderación y documenta lo que pongas, porque afecta también a cualquier proceso Node hijo.",
        },
        { type: "h2", text: "Configuración y tests" },
        {
          type: "p",
          text: "Un módulo que lee `process.env` al importarse es difícil de probar: cada test hereda la configuración del anterior. Una alternativa es exportar una función `cargarConfig(env)` que reciba el objeto de entorno como parámetro y devuelva la configuración validada. En producción la llamas una vez con `process.env`; en los tests le pasas un objeto literal con exactamente los valores que quieres probar, incluidos los casos inválidos. Del mismo modo, inyecta la configuración en tus servicios como argumento en lugar de importarla desde cualquier sitio: tu código dependerá de valores concretos y no de un global que cualquiera puede mutar.",
        },
        { type: "h2", text: "Secretos" },
        {
          type: "list",
          items: [
            "Nunca versiones el `.env` real: añádelo a `.gitignore` y versiona un `.env.example` sin valores sensibles.",
            "En producción, inyecta los secretos desde el gestor de la plataforma (AWS Secrets Manager, GCP Secret Manager, Vault, secretos de Kubernetes) y rota los que se filtren.",
            "No registres la configuración completa al arrancar: muestra solo qué claves están definidas, o enmascara los valores.",
            "Recuerda que los procesos hijos heredan `process.env` por defecto: pásales un entorno mínimo si ejecutas herramientas de terceros.",
            "Para cambios que quieres activar sin desplegar, usa feature flags con un servicio dedicado en lugar de editar variables a mano.",
          ],
        },
      ],
      keyTakeaways: [
        "Lee la configuración del entorno; usa `--env-file` en desarrollo en lugar de dotenv.",
        "Centraliza, valida y congela la configuración en un módulo al arrancar.",
        "Las variables de entorno son strings: convierte booleanos y números explícitamente.",
        "`NODE_ENV=production` es una convención de librerías, no un selector de entornos.",
        "Los secretos viven en un gestor de secretos, nunca en el repositorio ni en los logs.",
      ],
    },
    {
      slug: "nodejs-worker-threads-y-procesos-hijos",
      title: "Worker threads, procesos hijos y paralelismo",
      summary:
        "Ejecuta trabajo de CPU en paralelo con worker_threads, lanza procesos con child_process sin inyección de comandos y escala con varios procesos.",
      skillId: "nodejs",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "El event loop es ideal para I/O, pero tu JavaScript sigue corriendo en un solo hilo. Cuando necesitas cálculo intensivo (generar un PDF, redimensionar imágenes, hashear contraseñas a escala, parsear un JSON de cientos de megas) o ejecutar programas externos, Node ofrece tres herramientas: **worker threads**, **procesos hijos** y **varios procesos** de tu aplicación.",
        },
        { type: "h2", text: "Worker threads" },
        {
          type: "p",
          text: "Un worker es un hilo del sistema con su **propia instancia de V8, su propio event loop y su propia memoria de JavaScript**, dentro del mismo proceso. No comparte variables con el hilo principal: se comunican con mensajes que se copian con el algoritmo de clonado estructurado. Para evitar copias de datos grandes puedes **transferir** un `ArrayBuffer` (pasa a pertenecer al otro hilo) o compartir memoria con `SharedArrayBuffer` y sincronizar con `Atomics`.",
        },
        {
          type: "code",
          lang: "js",
          code: `// hash-worker.js
import { parentPort } from "node:worker_threads";
import { scryptSync } from "node:crypto";

parentPort.on("message", ({ id, password, salt }) => {
  const hash = scryptSync(password, salt, 64).toString("hex");
  parentPort.postMessage({ id, hash });
});

// main.js
import { Worker } from "node:worker_threads";

const worker = new Worker(new URL("./hash-worker.js", import.meta.url));
const pendientes = new Map();
let siguienteId = 0;

worker.on("message", ({ id, hash }) => {
  pendientes.get(id)?.resolve(hash);
  pendientes.delete(id);
});
worker.on("error", (err) => {
  for (const p of pendientes.values()) p.reject(err);
  pendientes.clear();
});

export function hashear(password, salt) {
  return new Promise((resolve, reject) => {
    const id = siguienteId++;
    pendientes.set(id, { resolve, reject });
    worker.postMessage({ id, password, salt });
  });
}`,
          caption: "Un worker de larga vida que atiende peticiones identificadas por id.",
        },
        {
          type: "p",
          text: "Crear un worker cuesta milisegundos y varios megas de memoria, así que **no crees uno por petición**. Mantén un pool de tamaño cercano al número de núcleos (`os.availableParallelism()`) y reparte el trabajo; librerías como Piscina implementan pools robustos con colas, cancelación y límites. Y recuerda que mover el trabajo a un worker no lo hace más rápido: lo hace **no bloqueante** para el resto de peticiones.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Los workers no ayudan con la I/O: leer archivos o consultar una base de datos ya es asíncrono en el hilo principal. Úsalos solo para trabajo de CPU. Para lo que puede esperar segundos o minutos, como enviar correos o generar informes, una cola de trabajos (BullMQ, SQS) con procesos consumidores suele ser mejor diseño.",
        },
        { type: "h2", text: "Procesos hijos" },
        {
          type: "p",
          text: "El módulo `node:child_process` lanza otros programas: `ffmpeg`, `git`, un script de Python. Hay cuatro funciones principales y elegir bien importa por seguridad y por memoria:",
        },
        {
          type: "list",
          items: [
            "`spawn(cmd, args)`: lanza el programa y te da su stdout y stderr como streams. La opción por defecto para salidas grandes o procesos largos.",
            "`execFile(cmd, args)`: igual de segura que `spawn`, pero acumula la salida en un búfer; cómoda para salidas pequeñas.",
            "`exec(cadena)`: ejecuta la cadena **a través de una shell**. Peligrosa con cualquier dato externo.",
            "`fork(modulo)`: lanza otro proceso Node con un canal IPC para intercambiar mensajes con `send` y `on('message')`.",
          ],
        },
        {
          type: "code",
          lang: "js",
          code: `import { spawn } from "node:child_process";
import { once } from "node:events";

export async function miniatura(entrada, salida, signal) {
  // Argumentos en un array: sin shell, sin inyección
  const hijo = spawn("ffmpeg", ["-y", "-i", entrada, "-vf", "scale=320:-1", salida], {
    stdio: ["ignore", "ignore", "pipe"],
    env: { PATH: process.env.PATH }, // entorno mínimo, sin secretos
    signal,
  });
  let errores = "";
  hijo.stderr.setEncoding("utf8").on("data", (d) => (errores += d.slice(0, 2000)));
  const [codigo] = await once(hijo, "close");
  if (codigo !== 0) throw new Error(\`ffmpeg terminó con código \${codigo}\`, { cause: errores });
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca interpoles datos del usuario en `exec` ni uses `shell: true` con ellos. Un nombre de archivo como `foto.jpg; rm -rf ~` se convierte en dos comandos. Pasa siempre los argumentos como array a `spawn` o `execFile`.",
        },
        { type: "h2", text: "Escalar con varios procesos" },
        {
          type: "p",
          text: "Para aprovechar todos los núcleos en un servidor HTTP, la solución habitual es ejecutar **varias instancias** de la aplicación. El módulo `node:cluster` crea procesos que comparten el mismo puerto, pero en 2026 lo más común es delegar esa tarea a la plataforma: varias réplicas en Kubernetes o en tu PaaS, cada una con uno o dos núcleos. Así cada proceso es simple, se reinicia por separado y el balanceador reparte la carga.",
        },
        {
          type: "p",
          text: "La consecuencia de diseño es importante: si hay varios procesos, **el estado no puede vivir en memoria**. Sesiones, contadores de rate limiting, cachés compartidas y locks deben ir a Redis o a la base de datos. Diseña así desde el principio aunque hoy tengas una sola instancia.",
        },
      ],
      keyTakeaways: [
        "Un worker tiene su propio V8 y event loop; se comunica por mensajes copiados o transferidos.",
        "Reutiliza workers en un pool; no crees uno por petición.",
        "Los workers son para CPU, no para I/O; el trabajo largo encaja mejor en una cola.",
        "Usa `spawn` o `execFile` con argumentos en array; evita `exec` con datos externos.",
        "Escala con varias réplicas y guarda el estado compartido fuera del proceso.",
      ],
    },
    {
      slug: "nodejs-rendimiento-y-profiling",
      title: "Rendimiento y profiling en Node",
      summary:
        "Mide antes de optimizar: retraso del event loop, perfiles de CPU, heap snapshots para fugas de memoria y las optimizaciones que de verdad importan.",
      skillId: "nodejs",
      level: "avanzado",
      minutes: 19,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "La intuición falla al optimizar. Lo que crees lento rara vez es lo que realmente consume el tiempo. La disciplina es siempre la misma: **define una métrica, mide, encuentra el cuello de botella, cambia una cosa y vuelve a medir**. Node trae herramientas de serie para cada paso.",
        },
        { type: "h2", text: "Qué medir" },
        {
          type: "list",
          items: [
            "**Latencia por percentiles**: p50, p95 y p99 dicen mucho más que la media. Un p99 de 2 s significa que uno de cada cien usuarios espera eso.",
            "**Retraso del event loop**: cuánto tarda el loop en atender un temporizador. Si sube, algo bloquea el hilo.",
            "**Uso de CPU y memoria**: `process.cpuUsage()` y `process.memoryUsage()`, sobre todo `heapUsed` y `rss` a lo largo del tiempo.",
            "**Rendimiento bajo carga**: peticiones por segundo con herramientas como `autocannon` o k6 contra un entorno parecido a producción.",
          ],
        },
        {
          type: "code",
          lang: "js",
          code: `import { monitorEventLoopDelay, performance } from "node:perf_hooks";

const histograma = monitorEventLoopDelay({ resolution: 20 });
histograma.enable();

setInterval(() => {
  const ms = (ns) => Math.round(ns / 1e6);
  logger.info({
    loop_p50_ms: ms(histograma.percentile(50)),
    loop_p99_ms: ms(histograma.percentile(99)),
    loop_max_ms: ms(histograma.max),
    heap_mb: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
    elu: performance.eventLoopUtilization().utilization.toFixed(2),
  }, "métricas del runtime");
  histograma.reset();
}, 10_000).unref();`,
          caption: "Exporta estas métricas a tu sistema de observabilidad y alerta si el p99 crece.",
        },
        {
          type: "p",
          text: "La **utilización del event loop** (ELU) indica qué fracción del tiempo el loop estuvo ocupado. Un ELU cercano a 1 significa que el proceso está saturado de CPU aunque el uso de memoria parezca normal: es una métrica excelente para decidir cuándo escalar.",
        },
        { type: "h2", text: "Perfiles de CPU" },
        {
          type: "p",
          text: "Para saber **dónde** se va el tiempo, genera un perfil de CPU. `node --cpu-prof app.js` escribe un archivo `.cpuprofile` al terminar el proceso, que puedes abrir en la pestaña Performance de Chrome DevTools o convertir en un flame graph. Para un servicio en marcha, arranca con `node --inspect` (solo en local o a través de un túnel; nunca expongas el inspector a internet) y conéctate desde `chrome://inspect` para grabar el perfil mientras le aplicas carga.",
        },
        {
          type: "p",
          text: "En un flame graph, el ancho de cada barra es el tiempo que esa función estuvo en la pila. Busca las barras anchas en la parte superior: son las funciones que consumen CPU por sí mismas. Los culpables habituales son serialización JSON de objetos enormes, expresiones regulares costosas, logs demasiado verbosos, criptografía síncrona y bucles anidados sobre colecciones grandes.",
        },
        { type: "h2", text: "Fugas de memoria" },
        {
          type: "p",
          text: "Una fuga se ve como un `heapUsed` que crece sin parar hasta que el proceso muere con `JavaScript heap out of memory`. V8 usa un recolector generacional: los objetos jóvenes se limpian rápido, y los que sobreviven pasan a la generación vieja. Si algo mantiene referencias, el recolector no puede liberar nada. Las causas típicas:",
        },
        {
          type: "list",
          items: [
            "Cachés en memoria sin límite de tamaño ni expiración: usa una LRU con tope.",
            "Oyentes de eventos registrados en cada petición y nunca eliminados.",
            "Closures guardadas en temporizadores o en arrays globales que retienen objetos grandes.",
            "Mapas indexados por petición o por usuario que nunca se limpian.",
          ],
        },
        {
          type: "p",
          text: "Para encontrarla, toma dos o tres **heap snapshots** separados en el tiempo y compáralos en DevTools: el tipo de objeto cuyo número crece entre snapshots es tu sospechoso. Puedes generarlos con `v8.writeHeapSnapshot()` o arrancando con `--heapsnapshot-signal=SIGUSR2` y enviando esa señal al proceso.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un heap snapshot pausa el proceso y puede ocupar tanto como el propio heap. Hazlos en una réplica retirada del balanceador, nunca en todas las instancias a la vez, y trátalos como datos sensibles: contienen todo lo que había en memoria, incluidos tokens y datos personales.",
        },
        { type: "h2", text: "Optimizaciones que suelen merecer la pena" },
        {
          type: "list",
          items: [
            "Reutiliza conexiones: pools en la base de datos y keep-alive en las llamadas HTTP salientes (`fetch` lo hace por defecto).",
            "Haz streaming de respuestas grandes en lugar de construirlas enteras en memoria.",
            "Cachea resultados costosos con expiración y elimina consultas N+1.",
            "Ajusta `--max-old-space-size` al límite de memoria del contenedor dejando margen para el resto del proceso.",
            "Sube `UV_THREADPOOL_SIZE` solo si mides que el pool es el cuello de botella, por ejemplo con mucho `crypto` o `zlib` concurrentes.",
          ],
        },
      ],
      keyTakeaways: [
        "Mide con percentiles y vigila el retraso y la utilización del event loop.",
        "Genera perfiles de CPU con `--cpu-prof` o `--inspect` y léelos como flame graphs.",
        "Las fugas se detectan comparando heap snapshots tomados en distintos momentos.",
        "Cachés sin límite y oyentes nunca eliminados son las fugas más comunes.",
        "Reutiliza conexiones, haz streaming y cambia una sola cosa por medición.",
      ],
    },
    {
      slug: "nodejs-testing-con-node-test",
      title: "Testing con node:test",
      summary:
        "Escribe tests unitarios y de integración con el test runner nativo de Node: describe/it, aserciones estrictas, mocks, temporizadores falsos y cobertura.",
      skillId: "nodejs",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Durante años, testear en Node implicaba elegir entre Mocha, Jest o Vitest. Hoy el runtime trae su propio test runner estable, `node:test`, con suites, hooks, mocks, temporizadores falsos, modo watch e informes de cobertura. Para servicios backend en JavaScript suele bastar y elimina una dependencia pesada; Vitest sigue siendo una gran opción si necesitas transformaciones complejas o compartes configuración con un frontend.",
        },
        { type: "h2", text: "Tu primer archivo de tests" },
        {
          type: "code",
          lang: "js",
          code: `// test/precios.test.js
import { describe, it, beforeEach, mock } from "node:test";
import assert from "node:assert/strict";
import { calcularTotal, crearCarrito } from "../src/precios.js";

describe("calcularTotal", () => {
  it("suma líneas y aplica IVA", () => {
    const total = calcularTotal([{ precio: 10, cantidad: 2 }], { iva: 0.21 });
    assert.equal(total, 24.2);
  });

  it("rechaza cantidades negativas", () => {
    assert.throws(() => calcularTotal([{ precio: 10, cantidad: -1 }]), {
      name: "RangeError",
      message: /cantidad/,
    });
  });
});

describe("crearCarrito", () => {
  let tarifas;
  beforeEach(() => {
    tarifas = { obtener: mock.fn(async () => ({ envio: 4.99 })) };
  });

  it("consulta la tarifa de envío una sola vez", async () => {
    const carrito = crearCarrito({ tarifas });
    await carrito.total();
    await carrito.total();
    assert.equal(tarifas.obtener.mock.callCount(), 1);
  });

  it("propaga errores del servicio de tarifas", async () => {
    tarifas.obtener.mock.mockImplementation(async () => { throw new Error("caído"); });
    await assert.rejects(crearCarrito({ tarifas }).total(), /caído/);
  });
});`,
        },
        {
          type: "p",
          text: "Ejecuta `node --test` y Node buscará automáticamente archivos como `*.test.js`, `*_test.js` o los que estén en una carpeta `test`. Cada archivo se ejecuta en un proceso aparte, lo que aísla el estado global entre archivos. Opciones útiles: `--watch` para relanzar al guardar, `--test-name-pattern` para ejecutar solo los tests cuyo nombre coincida y `--test-reporter=spec` o `junit` para elegir el formato de salida en CI.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Usa siempre `node:assert/strict`. El `assert.equal` no estricto usa `==` y da por buenos `1` y `\"1\"`. Y en los tests asíncronos, haz `await` de `assert.rejects`: sin él, el test puede terminar antes de comprobar nada.",
        },
        { type: "h2", text: "Mocks y temporizadores falsos" },
        {
          type: "list",
          items: [
            "`mock.fn(impl)` crea una función espía que registra llamadas, argumentos y resultados en `.mock.calls`.",
            "`mock.method(objeto, 'metodo', impl)` reemplaza temporalmente un método real, por ejemplo de un cliente HTTP.",
            "`mock.timers.enable({ apis: ['setTimeout'] })` y `mock.timers.tick(ms)` hacen avanzar el tiempo sin esperar: perfecto para probar reintentos, debounce o expiraciones.",
            "Dentro de un test, usa el contexto `t.mock` para que los mocks se restauren solos al terminar ese test.",
          ],
        },
        {
          type: "p",
          text: "Un buen criterio: mockea en las **fronteras** (red, reloj, aleatoriedad, servicios externos) y deja real todo lo demás. Mockear tus propios módulos internos acopla los tests a la implementación y los rompe en cada refactor.",
        },
        { type: "h2", text: "Tests de integración HTTP" },
        {
          type: "code",
          lang: "js",
          code: `import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { crearApp } from "../src/app.js";

let server, base;
before(async () => {
  server = crearApp({ db: await crearDbDePrueba() }).listen(0); // puerto libre
  await new Promise((r) => server.once("listening", r));
  base = \`http://127.0.0.1:\${server.address().port}\`;
});
after(() => new Promise((r) => server.close(r)));

test("POST /tareas crea y devuelve 201", async () => {
  const res = await fetch(\`\${base}/tareas\`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ titulo: "Escribir tests" }),
  });
  assert.equal(res.status, 201);
  assert.equal((await res.json()).titulo, "Escribir tests");
});`,
        },
        {
          type: "p",
          text: "Para la base de datos, levanta una instancia real en un contenedor (por ejemplo con Testcontainers o un servicio de la CI) y limpia los datos entre tests. Los tests contra la base real detectan errores de SQL, migraciones y transacciones que ningún mock encontraría.",
        },
        { type: "h2", text: "Cobertura y CI" },
        {
          type: "p",
          text: "`node --test --experimental-test-coverage` imprime un informe de líneas, ramas y funciones cubiertas, y puedes fijar umbrales mínimos para que la CI falle si bajan. Úsala como linterna para encontrar código sin probar, no como objetivo: un 100% de cobertura con aserciones débiles no protege nada. En CI ejecuta los tests en cada pull request, con la misma versión de Node que producción, y considera una matriz con la siguiente LTS para detectar incompatibilidades antes de actualizar.",
        },
      ],
      keyTakeaways: [
        "`node:test` es estable y cubre suites, hooks, mocks, watch y cobertura sin dependencias.",
        "Usa `node:assert/strict` y haz `await` de las aserciones asíncronas.",
        "Mockea en las fronteras: red, reloj y servicios externos; usa `mock.timers` para el tiempo.",
        "Prueba la API levantándola en el puerto 0 y llamándola con `fetch`.",
        "La cobertura es una linterna, no un objetivo; ejecuta todo en CI con la versión de producción.",
      ],
    },
    {
      slug: "nodejs-seguridad-dependencias-y-permisos",
      title: "Seguridad en Node: dependencias, permisos y validación",
      summary:
        "Protege tu servicio Node de la cadena de suministro de npm, limita lo que puede hacer el proceso con el modelo de permisos y valida toda entrada.",
      skillId: "nodejs",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Una aplicación Node típica tiene decenas de dependencias directas y cientos o miles transitivas. Cada una es código de terceros que se ejecuta con los mismos permisos que tu servicio: puede leer tus variables de entorno, tus archivos y tus credenciales. La seguridad en Node tiene tres frentes: **qué código ejecutas**, **qué puede hacer el proceso** y **qué datos aceptas**.",
        },
        { type: "h2", text: "La cadena de suministro" },
        {
          type: "p",
          text: "Los ataques a npm ya no son teóricos. En los últimos años se han visto paquetes con nombres parecidos a los populares (typosquatting), cuentas de mantenedores comprometidas que publicaron versiones maliciosas de librerías con millones de descargas semanales, y gusanos que robaban tokens de npm en el script `postinstall` para publicar versiones infectadas de otros paquetes. Defensas concretas:",
        },
        {
          type: "list",
          items: [
            "**Lockfile y `npm ci`**: instalas exactamente lo revisado, con hashes de integridad, y no la última versión publicada hace diez minutos.",
            "**Scripts de instalación**: desactívalos con `npm ci --ignore-scripts` o `ignore-scripts=true` en `.npmrc`, y habilita solo los paquetes que de verdad los necesiten. pnpm ya los bloquea por defecto salvo lista blanca.",
            "**Tiempo de enfriamiento**: configura Renovate o tu gestor para no adoptar versiones con menos de unos días de antigüedad; la mayoría de versiones maliciosas se detectan y retiran en horas.",
            "**Auditoría**: `npm audit` para vulnerabilidades conocidas, `npm audit signatures` para verificar firmas y procedencia, y herramientas que analizan el comportamiento de los paquetes.",
            "**Menos dependencias**: cada paquete que no instalas es superficie de ataque que no tienes.",
            "**Publicación**: si mantienes paquetes, usa 2FA, publicación desde CI con trusted publishing y procedencia (`--provenance`), y nunca tokens de larga duración en tu portátil.",
          ],
        },
        { type: "h2", text: "El modelo de permisos" },
        {
          type: "p",
          text: "Desde Node 22.13 y 23.5, el **modelo de permisos** es estable. Con `--permission`, el proceso arranca sin acceso al sistema de archivos, a procesos hijos, a workers ni a addons nativos, y concedes solo lo necesario. Si el código intenta algo no permitido, recibe un error `ERR_ACCESS_DENIED`.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Solo puede leer su código y la carpeta de plantillas, y escribir en /tmp/informes
node --permission \\
  --allow-fs-read=/app \\
  --allow-fs-write=/tmp/informes \\
  src/server.js

# Desde el código puedes comprobarlo antes de intentarlo:
# process.permission.has("fs.write", "/etc/passwd")  -> false`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "El modelo de permisos es un **cinturón de seguridad**, no una jaula: limita lo que tu propio código y tus dependencias hacen por accidente o tras un fallo, pero la documentación oficial advierte que no protege por completo frente a código malicioso diseñado para escapar. Combínalo con contenedores sin privilegios, usuario no root y sistema de archivos de solo lectura.",
        },
        { type: "h2", text: "Valida toda entrada" },
        {
          type: "p",
          text: "Todo lo que llega de fuera (cuerpo, query, cabeceras, archivos, mensajes de colas e incluso respuestas de otras APIs) es no confiable. Valídalo en la frontera con un esquema (Zod, Valibot, JSON Schema) que defina tipos, longitudes y formatos, y trabaja después solo con el objeto validado. Además, hay ataques específicos del ecosistema Node que conviene conocer:",
        },
        {
          type: "list",
          items: [
            "**Prototype pollution**: fusionar JSON del usuario con `Object.assign` recursivo o librerías de merge puede inyectar claves `__proto__` que alteran todos los objetos. Valida con esquemas que descarten claves desconocidas y usa `Object.create(null)` o `Map` para diccionarios.",
            "**Path traversal**: un nombre de archivo como `../../etc/passwd` escapa de tu carpeta. Resuelve la ruta y comprueba que sigue dentro de la base.",
            "**ReDoS**: expresiones con cuantificadores anidados como `(a+)+` tardan tiempo exponencial con ciertas entradas y bloquean el event loop. Limita la longitud de la entrada antes de aplicar regex.",
            "**Inyección de comandos y SQL**: argumentos en array para procesos hijos y consultas parametrizadas, siempre.",
            "**SSRF**: si haces `fetch` a una URL que da el usuario, valida el esquema y el host contra una lista permitida para que no apunte a servicios internos o a los metadatos de la nube.",
          ],
        },
        {
          type: "code",
          lang: "js",
          code: `import { resolve, sep } from "node:path";

const BASE = resolve(import.meta.dirname, "..", "subidas");

export function rutaSegura(nombre) {
  if (typeof nombre !== "string" || nombre.length > 200 || nombre.includes("\\0")) {
    throw new RangeError("Nombre de archivo inválido");
  }
  const ruta = resolve(BASE, nombre);
  if (!ruta.startsWith(BASE + sep)) {
    throw new RangeError("Ruta fuera del directorio permitido");
  }
  return ruta;
}`,
          caption: "resolve normaliza los ../ y la comprobación garantiza que no escapas de BASE.",
        },
        {
          type: "p",
          text: "Cierra el círculo con lo básico: ejecuta una versión LTS con los últimos parches de seguridad (Node publica avisos y versiones de seguridad varias veces al año), no muestres trazas al cliente, no registres secretos y suscríbete a los avisos de seguridad de Node y de tus dependencias principales.",
        },
      ],
      keyTakeaways: [
        "Instala con lockfile y `npm ci`, desactiva scripts de instalación y aplica un periodo de enfriamiento.",
        "Audita firmas y vulnerabilidades, y reduce el número de dependencias.",
        "`--permission` limita archivos, procesos y workers, pero no sustituye al aislamiento del contenedor.",
        "Valida todas las entradas con esquemas y defiéndete de prototype pollution, path traversal y ReDoS.",
        "Mantén Node en una LTS parcheada y nunca filtres trazas ni secretos.",
      ],
    },
  ],
};

export default track;
