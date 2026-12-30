import type { Lesson } from "../../types";

/** Node.js (formato guiado): lecciones 17–24. Ver docs/curriculum/nodejs.md */
const lessons: Lesson[] = [
  {
    slug: "nodejs-configuracion-y-variables-de-entorno",
    title: "Configuración y variables de entorno",
    summary: "Carga la configuración con --env-file, valídala al arrancar, convierte los tipos a mano y mantén los secretos fuera del código y de los logs.",
    skillId: "nodejs",
    level: "intermedio",
    minutes: 8,
    module: "Servicios robustos",
    objective: "cargar la configuración con `--env-file`, validarla al arrancar y mantener los secretos fuera del código.",
    blocks: [
      {
        type: "p",
        text: "Tu API tiene escrita en el código la URL de la base de datos, con usuario y contraseña. Funciona en tu compu. Pero en el servidor la base es otra, en CI es otra más, y acabas de subir la contraseña a GitHub. El código tiene que ser el mismo en todos lados; lo que cambia tiene que vivir afuera.",
      },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un par nombre=valor que el sistema le pasa a un programa al arrancarlo, como `PORT=3000`. En Node se leen desde `process.env`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las habitaciones de un hotel: todas son iguales (el código), pero en la recepción cada huésped recibe su propia tarjeta y sus preferencias (la configuración). No construyes una habitación distinta para cada huésped; le das otra tarjeta.",
      },
      { type: "h2", text: "Cargar la configuración" },
      {
        type: "code",
        lang: "bash",
        code: `# .env.example  (se sube al repo, sin valores reales)
PORT=3000
DATABASE_URL=postgres://app:app@localhost:5432/pedidos
PAGOS_HABILITADOS=false

# en desarrollo: copia a .env (que NO se sube) y arranca con
node --watch --env-file=.env src/server.js`,
      },
      {
        type: "p",
        text: "`--env-file` carga el archivo antes de ejecutar tu código, sin instalar nada. Si una variable ya existe en el entorno, gana la del entorno: así, en producción manda lo que configure la plataforma. Existe también `--env-file-if-exists`, que no falla si el archivo falta.",
      },
      {
        type: "check",
        question: "Ejecutas `PORT=8080 node --env-file=.env server.js` y tu `.env` dice `PORT=3000`. ¿Qué puerto ve la app?",
        options: [
          "3000, porque `--env-file` se carga después y pisa lo que venga del entorno del proceso.",
          "8080, porque las variables que ya existen en el entorno tienen prioridad sobre las del archivo.",
          "Ninguno: Node lanza un error al arrancar porque la variable `PORT` está repetida.",
        ],
        answer: 1,
        explanation: "El archivo solo completa lo que falta. Eso permite tener valores de desarrollo en `.env` y que la plataforma de producción los reemplace sin tocar nada.",
      },
      { type: "h2", text: "Validar al arrancar" },
      {
        type: "p",
        text: "Si cada archivo lee `process.env.X` por su cuenta, una variable faltante se descubre a las tres de la mañana, en mitad de un pedido. Mejor un único módulo que lea, convierta, valide y congele la configuración. Si falta algo, el proceso no arranca: un despliegue que falla en segundos se arregla rápido.",
      },
      {
        type: "code",
        lang: "js",
        code: `// src/config.js
export function cargarConfig(env = process.env) {
  const errores = [];
  const port = Number(env.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) errores.push("PORT inválido");
  if (!env.DATABASE_URL) errores.push("falta DATABASE_URL");
  if (errores.length > 0) throw new Error(\`Configuración inválida: \${errores.join(", ")}\`);
  return Object.freeze({
    port,
    databaseUrl: env.DATABASE_URL,
    pagosHabilitados: env.PAGOS_HABILITADOS === "true", // las variables siempre son texto
  });
}`,
        caption: "Recibe `env` como parámetro: en los tests le pasas un objeto con los valores que quieras probar.",
      },
      {
        type: "p",
        text: "En `server.js` llamas a `cargarConfig()` una vez al arrancar y pasas el resultado a quien lo necesite. En proyectos grandes, una librería de esquemas como Zod hace lo mismo con menos código y mensajes más claros.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Todas las variables de entorno son **texto**. `if (process.env.PAGOS_HABILITADOS)` es verdadero también con el valor `\"false\"`, porque un texto no vacío cuenta como verdadero. Convierte siempre números y booleanos de forma explícita.",
      },
      { type: "h2", text: "Secretos y otros malentendidos" },
      {
        type: "term",
        term: "Secreto",
        definition: "un dato de configuración que da acceso a algo: contraseñas, claves de API, tokens. Si se filtra, alguien puede actuar en tu nombre.",
      },
      {
        type: "list",
        items: [
          "El `.env` real va en `.gitignore`; se sube solo `.env.example` sin valores sensibles.",
          "En producción, los secretos vienen del gestor de la plataforma (Secrets Manager, Vault, Railway, Kubernetes).",
          "No imprimas la configuración completa al arrancar: muestra solo qué claves están definidas.",
          "Si un secreto se filtró, cámbialo: borrarlo del repositorio no alcanza, queda en el historial.",
        ],
      },
      {
        type: "p",
        text: "`NODE_ENV` no significa nada para Node mismo: es una convención que leen librerías como Express para activar optimizaciones. Ponla en `production` en producción, pero no la uses para distinguir pruebas de producción: el entorno de pruebas debería comportarse igual que producción. Para diferencias reales, crea variables propias.",
      },
      {
        type: "try",
        prompt: "Revisa esta línea: `const reintentos = process.env.REINTENTOS || 3;` con `REINTENTOS=0`. ¿Cuántos reintentos hace la app? ¿Cómo la corriges?",
        answer: "`\"0\"` es un texto no vacío, así que `||` lo deja pasar y `reintentos` vale el texto `\"0\"`, no el número. Si la variable no existe, vale 3. Corrige con `const reintentos = Number(process.env.REINTENTOS ?? 3)` y valida que sea un entero mayor o igual a 0.",
      },
      {
        type: "check",
        question: "Un compañero propone usar `NODE_ENV=staging` en el servidor de pruebas para que se comporte un poco distinto. ¿Qué le respondes?",
        options: [
          "Perfecto: `NODE_ENV` sirve justamente para eso, y las librerías sabrán adaptarse solas al valor `staging`.",
          "Mejor `NODE_ENV=production` en ambos y variables propias para lo que cambie, así pruebas se comporta como producción.",
          "Que no ponga `NODE_ENV` en ningún entorno, porque Node ya detecta solo si está en producción.",
        ],
        answer: 1,
        explanation: "Muchas librerías solo conocen `development` y `production`; con otro valor se comportan como en desarrollo. Y un entorno de pruebas distinto de producción deja pasar justo los errores que querías atrapar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya validas lo que entra al arrancar. Ahora toca lo que sale mal mientras la app corre: bases caídas, APIs lentas, bugs. No todos los errores se tratan igual, y en la próxima lección aprendes a distinguirlos.",
      },
    ],
    keyTakeaways: [
      "La configuración vive en variables de entorno, fuera del código; en desarrollo se carga con `--env-file`.",
      "Las variables del entorno tienen prioridad sobre las del archivo.",
      "Centraliza, convierte, valida y congela la configuración en un módulo que falle al arrancar.",
      "Las variables son texto: convierte números y booleanos a mano.",
      "Los secretos no se suben al repo ni se imprimen en los logs.",
    ],
  },
  {
    slug: "nodejs-errores-operacionales-y-bugs",
    title: "Errores que se manejan y errores que se corrigen",
    summary: "Distingue errores operacionales de bugs, crea errores con code y cause, reintenta con backoff exponencial y reacciona bien ante una excepción no capturada.",
    skillId: "nodejs",
    level: "intermedio",
    minutes: 8,
    module: "Servicios robustos",
    objective: "distinguir un error operacional de un bug, crear errores con `code` y `cause`, y reintentar con backoff exponencial.",
    blocks: [
      {
        type: "p",
        text: "En la misma hora, tu API registra dos errores. Uno: «la pasarela de pagos no respondió». Otro: «Cannot read properties of undefined (reading 'precio')». Los dos aparecen en rojo en los logs, pero son de naturaleza opuesta. El primero es parte de la vida real; el segundo es un error en tu código.",
      },
      {
        type: "term",
        term: "Error operacional",
        definition: "un problema esperable en un sistema real: una base caída, un archivo que no existe, un timeout, datos inválidos del usuario. Se manejan en el código.",
      },
      {
        type: "term",
        term: "Error de programación (bug)",
        definition: "un error en tu código, como leer una propiedad de `undefined`. No se arregla en caliente: se registra y se corrige en el código.",
      },
      {
        type: "compare",
        caption: "Cómo reaccionar ante cada tipo",
        columns: ["Error operacional", "Bug"],
        rows: [
          { label: "Ejemplo", values: ["La API de envíos devolvió 503", "`pedido.items` es `undefined`"] },
          { label: "¿Se puede prever?", values: ["Sí: va a pasar tarde o temprano", "No: no sabías que estaba"] },
          { label: "Reacción", values: ["Reintentar, responder 4xx/5xx, degradar", "Registrar, responder 500, corregir el código"] },
        ],
      },
      { type: "h2", text: "Errores que cuentan qué pasó" },
      {
        type: "code",
        lang: "js",
        code: `export class ErrorDeApp extends Error {
  constructor(mensaje, { code, status = 500, cause } = {}) {
    super(mensaje, { cause }); // cause guarda el error original
    this.name = "ErrorDeApp";
    this.code = code;     // estable, para que el código compare
    this.status = status; // para el manejador HTTP
  }
}

try {
  await pasarela.cobrar(pedido.total);
} catch (err) {
  throw new ErrorDeApp("No se pudo cobrar el pedido", { code: "COBRO_FALLIDO", status: 502, cause: err });
}`,
        caption: "El error nuevo agrega contexto sin perder el original.",
      },
      {
        type: "p",
        text: "Lanza siempre objetos `Error`, nunca textos sueltos: solo los `Error` traen la traza que dice dónde ocurrió. El `code` es para tu código (comparar `err.code === \"COBRO_FALLIDO\"`) y el mensaje, para las personas. La opción `cause` conserva el error de la pasarela para que aparezca en los logs.",
      },
      {
        type: "check",
        question: "Un `catch` captura el error de la base de datos y lanza `throw new Error(\"Falló el guardado\")`. En los logs solo ves ese mensaje. ¿Qué mejorarías?",
        options: [
          "Nada: el mensaje ya dice qué falló, y agregar detalles de la base solo ensucia los logs.",
          "Pasar el original como `cause`, para no perder por qué falló la base.",
          "Quitar el `catch` y no registrar nada.",
        ],
        answer: 1,
        explanation: "Sin `cause`, se pierde el detalle que necesitas para depurar: si fue un timeout, una clave duplicada o una conexión rechazada. `new Error(\"Falló el guardado\", { cause: err })` conserva las dos cosas.",
      },
      { type: "h2", text: "Reintentar con cabeza" },
      {
        type: "term",
        term: "Backoff exponencial",
        definition: "reintentar esperando cada vez más: 200 ms, 400 ms, 800 ms… Así le das tiempo al otro sistema a recuperarse en lugar de insistir sin pausa.",
      },
      {
        type: "code",
        lang: "js",
        code: `import { setTimeout as esperar } from "node:timers/promises";

export async function conReintentos(fn, { intentos = 4, baseMs = 200 } = {}) {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (err) {
      const transitorio = err.code === "ECONNRESET" || err.status === 503;
      if (!transitorio || i === intentos) throw err; // no insistas con lo que no se arregla solo
      const espera = baseMs * 2 ** (i - 1) * (0.5 + Math.random()); // con algo de azar
      await esperar(espera);
    }
  }
}`,
      },
      {
        type: "p",
        text: "Solo se reintenta lo transitorio: una conexión cortada o un 503 pueden salir bien al rato; un 400 por datos inválidos va a fallar siempre. El factor al azar evita que mil clientes reintenten en el mismo milisegundo y vuelvan a tumbar el servicio que se estaba levantando.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con reintentar operaciones que cambian cosas, como un cobro. Si el primer intento llegó pero la respuesta se perdió, reintentar cobra dos veces. Reintenta solo operaciones que se pueden repetir sin efecto extra, o usa una clave única por operación que el proveedor reconozca.",
      },
      { type: "h2", text: "Cuando se escapa un bug" },
      {
        type: "p",
        text: "Si una excepción no la captura nadie, Node termina el proceso. Puedes escuchar `process.on(\"uncaughtException\")`, pero solo para registrar el error y salir. Intentar seguir funcionando deja el proceso en un estado desconocido. Lo correcto es que la plataforma lo reinicie limpio.",
      },
      {
        type: "try",
        prompt: "Clasifica y decide: (a) la API de envíos devuelve 503; (b) el usuario manda un email sin `@`; (c) `calcularTotal` recibe `undefined` porque olvidaste un `await`.",
        answer: "(a) Operacional transitorio: reintentar con backoff y, si sigue, degradar. (b) Operacional del cliente: responder 422 con un mensaje claro, sin reintentar. (c) Bug: se registra, el pedido recibe un 500 y se corrige el código agregando el `await`.",
      },
      {
        type: "check",
        question: "¿Cuál de estos errores tiene sentido reintentar automáticamente?",
        options: [
          "Un 401 porque la clave de la API es incorrecta: al reintentar, la clave puede funcionar.",
          "Un `ECONNRESET` al llamar a otra API: la conexión se cortó en el camino.",
          "Un `TypeError` porque `pedido` es `undefined` en una ruta que recibe mucho tráfico.",
        ],
        answer: 1,
        explanation: "Una conexión cortada suele resolverse en el siguiente intento. Una clave incorrecta va a fallar igual mil veces, y un `TypeError` es un bug: reintentarlo solo repite el mismo error.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu servicio ya resiste fallas ajenas. Falta resolver el problema del principio de la ruta: el trabajo pesado que bloquea el hilo. En la próxima lección lo mueves a worker threads y aprendes a escalar con varias instancias.",
      },
    ],
    keyTakeaways: [
      "Los errores operacionales se esperan y se manejan; los bugs se registran y se corrigen en el código.",
      "Lanza objetos `Error` con un `code` estable y conserva el error original con `cause`.",
      "Reintenta solo lo transitorio, con backoff exponencial, un poco de azar y un máximo de intentos.",
      "Ante una excepción no capturada, registra y deja que el proceso termine y se reinicie.",
    ],
    practice: ["nodejs-reintentos-con-backoff"],
  },
  {
    slug: "nodejs-worker-threads-y-escalar",
    title: "Trabajo pesado: worker threads y varias instancias",
    summary: "Mueve cálculo intensivo a worker threads sin bloquear el event loop, elige entre workers, colas y réplicas, y saca el estado compartido del proceso.",
    skillId: "nodejs",
    level: "avanzado",
    minutes: 9,
    module: "Servicios robustos",
    objective: "mover cálculo intensivo a un worker thread y explicar por qué, con varias instancias, el estado compartido debe vivir fuera del proceso.",
    blocks: [
      {
        type: "p",
        text: "Tu app de inmobiliarias genera un informe de precios por barrio que tarda 3 segundos de cálculo puro. Cada vez que alguien lo pide, toda la API se congela: es el problema que viste al principio de la ruta. El cálculo no se puede evitar. Lo que sí puedes es sacarlo del hilo que atiende pedidos.",
      },
      {
        type: "term",
        term: "Worker thread",
        definition: "un hilo extra dentro del mismo proceso, con su propio motor de JavaScript y su propia memoria. Ejecuta código en paralelo al hilo principal.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como sumar un pastelero que trabaja en una cocina aparte. El mozo le pasa el pedido por una ventanita y sigue atendiendo mesas; cuando la torta está lista, la recibe por la misma ventanita. No comparten mesada: todo lo que se pasan va y viene por esa ventana, como mensajes.",
      },
      { type: "h2", text: "Un worker en acción" },
      {
        type: "code",
        lang: "js",
        code: `// informe-worker.js: corre en otro hilo
import { parentPort, workerData } from "node:worker_threads";
import { generarInforme } from "./informe.js";
parentPort.postMessage(generarInforme(workerData)); // 3 s de cálculo, sin bloquear la API

// server.js
import { Worker } from "node:worker_threads";
import { once } from "node:events";
export async function informeEnWorker(barrio) {
  const worker = new Worker(new URL("./informe-worker.js", import.meta.url), { workerData: barrio });
  const [informe] = await once(worker, "message");
  return informe;
}`,
        caption: "El hilo principal espera el mensaje con `await`, libre para atender otros pedidos.",
      },
      {
        type: "p",
        text: "`workerData` viaja al worker cuando arranca; `postMessage` manda el resultado de vuelta. Los datos se **copian** al cruzar, así que mandar objetos enormes tiene un costo. Mover el trabajo a un worker no lo hace más rápido: lo hace **no bloqueante** para los demás pedidos.",
      },
      {
        type: "term",
        term: "Pool de workers",
        definition: "un grupo fijo de workers ya creados que se reparten las tareas. Evita el costo de crear un worker nuevo para cada pedido.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El ejemplo crea un worker por pedido para que se entienda, pero en producción no se hace: cada worker tarda en arrancar y ocupa varios megas. Usa un pool de un tamaño cercano a `os.availableParallelism()`, por ejemplo con la librería Piscina, que agrega cola, límites y cancelación.",
      },
      {
        type: "check",
        question: "Tu API hace muchas consultas a PostgreSQL y alguien propone moverlas a worker threads «para que sean más rápidas». ¿Qué opinas?",
        options: [
          "Buena idea: los workers corren en otro hilo, así que cualquier operación termina más rápido allí.",
          "No ayuda: las consultas ya son I/O asíncrono que no bloquea el hilo; los workers sirven para cálculo intensivo.",
          "Buena idea, pero solo vale la pena con 100 workers o más, uno por cada conexión a la base.",
        ],
        answer: 1,
        explanation: "Mientras la base trabaja, el hilo principal ya está libre. Los workers resuelven el bloqueo por CPU, no la espera de I/O. Moverlas solo agregaría el costo de copiar datos entre hilos.",
      },
      { type: "h2", text: "Elegir la herramienta" },
      {
        type: "compare",
        caption: "Qué usar según el tipo de trabajo",
        columns: ["Para qué", "Ejemplo"],
        rows: [
          { label: "Worker thread", values: ["Cálculo de segundos dentro de un pedido", "Informe, redimensionar una imagen"] },
          { label: "Cola de trabajos", values: ["Tareas que pueden esperar", "Enviar correos, generar facturas del mes"] },
          { label: "Proceso hijo", values: ["Ejecutar otro programa", "`ffmpeg`, `git`, un script de Python"] },
          { label: "Varias réplicas", values: ["Más pedidos de los que aguanta un proceso", "Tres copias de la API detrás de un balanceador"] },
        ],
      },
      { type: "h2", text: "Escalar con varias instancias" },
      {
        type: "term",
        term: "Réplica",
        definition: "una copia más del mismo proceso de tu app, corriendo en paralelo. Un balanceador reparte los pedidos entre todas las réplicas.",
      },
      {
        type: "p",
        text: "Para aprovechar más núcleos o más máquinas, lo habitual en 2026 es correr varias réplicas en la plataforma (Kubernetes, ECS, Railway, Render), cada una simple, con uno o dos núcleos. Node tiene un módulo `node:cluster` para esto, pero hoy casi siempre se delega a la plataforma.",
      },
      {
        type: "term",
        term: "Estado compartido",
        definition: "datos que todas las réplicas necesitan ver iguales: sesiones, contadores, cachés, bloqueos. Tienen que vivir fuera del proceso, en Redis o en la base de datos.",
      },
      {
        type: "try",
        prompt: "Tu API limita a 100 pedidos por minuto por usuario con un contador en un `Map` en memoria. Pasas de 1 a 3 réplicas. ¿Qué pasa con el límite y cómo lo arreglas?",
        answer: "Cada réplica tiene su propio `Map`, así que un usuario puede hacer hasta 300 pedidos por minuto, 100 en cada réplica. El contador tiene que estar en un lugar compartido, como Redis, que todas las réplicas consultan.",
      },
      {
        type: "check",
        question: "Guardas las sesiones de usuario en memoria y escalas a 4 réplicas. ¿Qué síntoma ves?",
        options: [
          "Ninguno: Node sincroniza la memoria entre réplicas del mismo servicio en forma automática.",
          "Usuarios que «pierden» la sesión al azar, cuando el balanceador los manda a otra réplica.",
          "La app corre 4 veces más lento, porque cada réplica tiene que copiar todas las sesiones.",
        ],
        answer: 1,
        explanation: "Cada réplica tiene su propia memoria. Si el siguiente pedido cae en otra réplica, la sesión no está ahí. Diseña desde el principio con el estado afuera, aunque hoy tengas una sola instancia.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu servicio ya está listo para crecer. Empieza el último módulo, el de producción: primero, cómo probarlo con el test runner que trae Node, sin instalar nada.",
      },
    ],
    keyTakeaways: [
      "Un worker thread tiene su propio motor y memoria; se comunica con el hilo principal por mensajes.",
      "Los workers son para cálculo intensivo, no para I/O; en producción úsalos en un pool.",
      "Lo que puede esperar va a una cola; otros programas, a un proceso hijo.",
      "Con varias réplicas, el estado compartido vive afuera: en Redis o en la base de datos.",
    ],
  },
  {
    slug: "nodejs-testing-con-node-test",
    title: "Testing con node:test",
    summary: "Escribe tests unitarios y de integración con el test runner de Node: describe e it, assert estricto, mocks, reloj simulado y una API real en el puerto 0.",
    skillId: "nodejs",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests unitarios y de integración con `node:test`, simular el reloj y probar una API levantada de verdad.",
    blocks: [
      {
        type: "p",
        text: "Cambias una línea en el cálculo de envíos y, dos días después, un cliente avisa que los pedidos de más de $100.000 salen gratis. Nadie lo notó porque nadie revisó ese caso a mano. Un test es una revisión que la computadora repite por ti cada vez que cambias algo, en segundos.",
      },
      {
        type: "term",
        term: "Test unitario",
        definition: "una prueba de una pieza chica, como una función, aislada del resto: le das una entrada y verificas la salida.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la lista de chequeo de un piloto antes de despegar: los mismos puntos, siempre, aunque el avión haya volado ayer. No porque el piloto sea descuidado, sino porque repetir a mano es justo donde se escapan los errores.",
      },
      { type: "h2", text: "Tu primer archivo de tests" },
      {
        type: "code",
        lang: "js",
        code: `// test/envios.test.js
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { costoEnvio } from "../src/envios.js";
describe("costoEnvio", () => {
  it("cobra la tarifa base en compras chicas", () => {
    assert.equal(costoEnvio({ total: 5000 }), 1500);
  });
  it("es gratis desde 100.000", () => {
    assert.equal(costoEnvio({ total: 100_000 }), 0);
  });
  it("rechaza totales negativos", () => {
    assert.throws(() => costoEnvio({ total: -1 }), RangeError);
  });
});`,
        caption: "Ejecutas `node --test` y Node encuentra los archivos `*.test.js` solo.",
      },
      {
        type: "p",
        text: "`describe` agrupa tests relacionados e `it` define cada caso. `assert.equal` compara valores; `assert.throws` verifica que algo lance un error. Con `node --test --watch` los tests se vuelven a correr cada vez que guardas, y cada archivo corre en un proceso aparte para que no se contaminen entre sí.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Importa siempre `node:assert/strict`: la versión no estricta compara con `==` y da por iguales `1` y `\"1\"`. Y en código asíncrono escribe `await assert.rejects(...)`: sin el `await`, el test termina antes de comprobar nada y pasa en verde aunque esté mal.",
      },
      {
        type: "check",
        question: "Un test hace `assert.rejects(guardar(pedidoInvalido))` sin `await`. `guardar` no rechaza (es un bug). ¿Qué muestra el test?",
        options: [
          "Falla, porque `guardar` no rechazó y `assert.rejects` siempre detecta ese caso.",
          "Puede pasar en verde, porque el test terminó sin esperar la comprobación.",
          "Lanza un error de sintaxis.",
        ],
        answer: 1,
        explanation: "`assert.rejects` devuelve una promesa. Si no la esperas, el test termina antes y no ve la falla. Es uno de los errores más comunes en tests asíncronos: siempre `await`.",
      },
      { type: "h2", text: "Simular lo que no controlas" },
      {
        type: "term",
        term: "Mock",
        definition: "un reemplazo falso de algo real (una API, el reloj, una función) que controlas en el test y que registra cómo lo usaron.",
      },
      {
        type: "list",
        items: [
          "`t.mock.fn()` crea una función espía: cuántas veces la llamaron y con qué argumentos.",
          "`t.mock.method(objeto, \"metodo\")` reemplaza un método real durante ese test.",
          "`t.mock.timers.enable({ apis: [\"setTimeout\", \"Date\"] })` y `tick(ms)` adelantan el reloj sin esperar.",
          "Los mocks creados con `t.mock` se restauran solos al terminar el test.",
        ],
      },
      {
        type: "p",
        text: "Un buen criterio: simula en los bordes (la red, el reloj, el azar, servicios externos) y deja real todo lo tuyo. Si simulas tus propios módulos internos, los tests se rompen con cada reorganización del código, aunque el comportamiento no haya cambiado.",
      },
      { type: "h2", text: "Probar la API de verdad" },
      {
        type: "term",
        term: "Test de integración",
        definition: "una prueba de varias piezas juntas, como la API completa respondiendo a un pedido HTTP real con su base de datos de prueba.",
      },
      {
        type: "code",
        lang: "js",
        code: `import { test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { crearApp } from "../src/app.js";

test("POST /tareas crea y responde 201", async (t) => {
  const server = crearApp().listen(0); // puerto 0: el sistema elige uno libre
  t.after(() => server.close());
  await once(server, "listening");
  const res = await fetch(\`http://127.0.0.1:\${server.address().port}/tareas\`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ titulo: "Probar" }),
  });
  assert.equal(res.status, 201);
});`,
      },
      {
        type: "p",
        text: "Para la base de datos, usa una real en un contenedor (por ejemplo, con Testcontainers o un servicio de la CI) y limpia los datos entre tests. Detecta errores de SQL y migraciones que ningún mock encontraría. La cobertura se mide con `node --test --experimental-test-coverage`: úsala como linterna para ver qué no probaste, no como meta.",
      },
      {
        type: "try",
        prompt: "Tu función `conReintentos` espera 200, 400 y 800 ms entre intentos. Un test real tardaría más de un segundo. ¿Cómo lo pruebas en milisegundos?",
        answer: "Activas `t.mock.timers.enable({ apis: [\"setTimeout\"] })`, le pasas una función falsa (`t.mock.fn()`) que falla dos veces y adelantas el reloj con `t.mock.timers.tick(200)` y `tick(400)`. Verificas que la función se llamó tres veces y que el resultado final es el esperado.",
      },
      {
        type: "check",
        question: "Tu test de la API simula la base de datos con un mock y pasa. En producción, la misma ruta falla por un error de SQL. ¿Qué faltó?",
        options: [
          "Más mocks, uno por cada consulta, para que también cubran el SQL de cada ruta.",
          "Un test de integración contra una base real, que ejecute el SQL de verdad.",
          "Subir la cobertura al 100%, para que ninguna línea de la ruta quede sin probar.",
        ],
        answer: 1,
        explanation: "Un mock de la base nunca ejecuta tu SQL, así que no puede encontrar sus errores. La cobertura puede ser del 100% y aun así no probar lo importante. Una base real en el test sí lo detecta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los tests te dicen si el código hace lo correcto. No te dicen si lo hace rápido ni si la memoria crece sin parar. Eso se mide, y es el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`node:test` trae suites, mocks, reloj simulado, modo watch y cobertura sin instalar nada.",
      "Usa `node:assert/strict` y haz `await` de las aserciones asíncronas.",
      "Simula en los bordes (red, reloj, servicios externos) y deja real tu propio código.",
      "Prueba la API levantándola en el puerto 0 y llamándola con `fetch`, con una base real.",
    ],
  },
  {
    slug: "nodejs-rendimiento-y-fugas-de-memoria",
    title: "Rendimiento y fugas de memoria",
    summary: "Mide antes de optimizar: percentiles, retraso del event loop, perfiles de CPU con flame graphs y heap snapshots para encontrar fugas de memoria.",
    skillId: "nodejs",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "medir el retraso del event loop, encontrar la función lenta con un perfil de CPU y cazar una fuga de memoria comparando heap snapshots.",
    blocks: [
      {
        type: "p",
        text: "Los usuarios dicen que la app «a veces anda lenta». El promedio de respuesta es de 80 ms, que parece bien. Y cada dos días el proceso se reinicia solo con el error `JavaScript heap out of memory`. Tu intuición dice que el problema es la base de datos. Antes de cambiar nada, hay que medir: la intuición casi siempre se equivoca de culpable.",
      },
      {
        type: "term",
        term: "Percentil (p95, p99)",
        definition: "el tiempo por debajo del cual quedan el 95% o el 99% de las respuestas. Un p99 de 2 s significa que una de cada cien personas espera 2 s o más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El promedio es como decir que en un colectivo la temperatura media es agradable porque la mitad viaja con calefacción a tope y la otra mitad junto a la ventana abierta. Nadie está cómodo. Los percentiles te muestran a los que la pasan mal.",
      },
      { type: "h2", text: "Qué medir en Node" },
      {
        type: "term",
        term: "Retraso del event loop",
        definition: "cuánto tarda el event loop en atender una tarea que ya debería haber corrido. Si sube, algo está ocupando el hilo.",
      },
      {
        type: "code",
        lang: "js",
        code: `import { monitorEventLoopDelay, performance } from "node:perf_hooks";

const retraso = monitorEventLoopDelay({ resolution: 20 });
retraso.enable();

setInterval(() => {
  logger.info({
    loop_p99_ms: Math.round(retraso.percentile(99) / 1e6), // viene en nanosegundos
    uso_loop: performance.eventLoopUtilization().utilization.toFixed(2),
    heap_mb: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
  }, "métricas del runtime");
  retraso.reset();
}, 10_000).unref(); // unref: este timer no mantiene vivo el proceso`,
        caption: "Envía estas métricas a tu sistema de monitoreo y crea una alerta si el p99 crece.",
      },
      {
        type: "p",
        text: "El retraso del loop delata código que bloquea. La **utilización del loop** dice qué fracción del tiempo estuvo ocupado: cerca de 1 significa que el proceso está saturado de CPU, una buena señal para agregar réplicas. Y `heapUsed` a lo largo de días muestra si la memoria se estabiliza o crece sin parar.",
      },
      {
        type: "check",
        question: "La latencia promedio está estable, pero el p99 del retraso del event loop salta a 900 ms cada pocos minutos. ¿Qué sospechas primero?",
        options: [
          "Que la base de datos está lenta y sus consultas frenan el event loop mientras Node espera la respuesta.",
          "Que algún código bloquea el hilo de vez en cuando, como un `JSON.parse` enorme o una regex costosa.",
          "Que falta memoria RAM.",
        ],
        answer: 1,
        explanation: "Una base lenta hace esperar a algunos pedidos, pero no retrasa el event loop: esa espera es I/O. Si el loop mismo se atrasa, algo está ocupando el hilo con cálculo.",
      },
      { type: "h2", text: "Dónde se va el tiempo: perfiles de CPU" },
      {
        type: "term",
        term: "Flame graph",
        definition: "un gráfico de un perfil de CPU donde cada barra es una función y su ancho es el tiempo que pasó ejecutándose. Las barras más anchas son las sospechosas.",
      },
      {
        type: "p",
        text: "`node --cpu-prof app.js` guarda un archivo `.cpuprofile` al terminar, que abres en Chrome DevTools. Para un servicio en marcha, `node --inspect` permite conectarte desde `chrome://inspect` y grabar mientras le aplicas carga con herramientas como `autocannon` o k6. Los culpables típicos: serializar JSON gigante, regex costosas, logs excesivos y bucles anidados.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca expongas el puerto de `--inspect` a internet: quien se conecte puede ejecutar cualquier código en tu proceso. Úsalo en local o a través de un túnel seguro.",
      },
      { type: "h2", text: "Fugas de memoria" },
      {
        type: "term",
        term: "Fuga de memoria",
        definition: "memoria que tu programa ya no usa pero no libera, porque algo sigue apuntando a ella. Crece hasta que el proceso muere.",
      },
      {
        type: "list",
        items: [
          "Cachés en un `Map` sin tope ni vencimiento: usa una caché con tamaño máximo.",
          "Oyentes de eventos registrados en cada pedido y nunca quitados.",
          "Arrays o mapas globales indexados por pedido o usuario que nunca se limpian.",
          "Timers con `setInterval` que nadie detiene y retienen objetos grandes.",
        ],
      },
      {
        type: "p",
        text: "Para encontrarla, toma dos o tres **heap snapshots** (fotos de la memoria) separados en el tiempo y compáralos en DevTools: el tipo de objeto que más crece entre fotos es tu sospechoso. Se generan con `v8.writeHeapSnapshot()` o arrancando con `--heapsnapshot-signal=SIGUSR2`.",
      },
      {
        type: "try",
        prompt: "Tu API guarda en `const cache = new Map()` la cotización de cada producto consultado, con clave `id`, y nunca borra nada. Tienes 2 millones de productos. ¿Qué pasa con los días y cómo lo arreglas?",
        answer: "Con el tiempo se consultan cada vez más productos distintos y el `Map` crece hasta agotar la memoria: es una fuga. Arréglalo con una caché LRU con tamaño máximo (por ejemplo, `lru-cache`) y un vencimiento, para que las cotizaciones viejas se descarten.",
      },
      {
        type: "check",
        question: "Vas a tomar un heap snapshot en producción para buscar una fuga. ¿Qué precaución tomas?",
        options: [
          "Ninguna: el snapshot es solo lectura, así que no pausa el proceso ni contiene datos de los usuarios.",
          "Hacerlo en una réplica fuera del balanceador y tratar el archivo como sensible: contiene todo lo que había en memoria.",
          "Hacerlo en todas las réplicas a la vez y en hora pico, para comparar la memoria con la carga real.",
        ],
        answer: 1,
        explanation: "Un snapshot pausa el proceso y puede ocupar tanto como la memoria misma. Además incluye tokens y datos personales que estaban en memoria. Hacerlo en todas las réplicas a la vez congelaría el servicio entero.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu servicio ya es rápido y estable. Pero ejecuta cientos de paquetes que no escribiste. En la próxima lección ves cómo protegerte de una dependencia maliciosa y limitar lo que puede hacer tu proceso.",
      },
    ],
    keyTakeaways: [
      "Mide antes de optimizar: percentiles, retraso y utilización del event loop, y memoria en el tiempo.",
      "Si el event loop se atrasa, hay cálculo bloqueando el hilo; la I/O lenta no lo atrasa.",
      "Un perfil de CPU con `--cpu-prof` o `--inspect`, leído como flame graph, muestra la función culpable.",
      "Las fugas se encuentran comparando heap snapshots; las cachés sin tope son la causa más común.",
    ],
  },
  {
    slug: "nodejs-seguridad-dependencias-y-permisos",
    title: "Seguridad: dependencias y permisos",
    summary: "Reduce el riesgo de un paquete malicioso de npm con lockfile, scripts desactivados y auditoría, y limita lo que hace tu proceso con --permission.",
    skillId: "nodejs",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "reducir el riesgo de instalar un paquete malicioso de npm y limitar lo que puede hacer tu proceso con el modelo de permisos.",
    blocks: [
      {
        type: "p",
        text: "Tu API tiene 15 dependencias directas. Contando las transitivas, `node_modules` tiene más de 600 paquetes. Cada uno se ejecuta con los mismos permisos que tu app: puede leer tus variables de entorno, tus archivos y tus claves. En los últimos años hubo casos reales de paquetes muy populares que publicaron versiones maliciosas tras el robo de la cuenta de su autor.",
      },
      {
        type: "term",
        term: "Cadena de suministro",
        definition: "todo el código de terceros del que depende tu app, y quienes lo publican. Un ataque a cualquier eslabón llega a tu servidor cuando instalas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un restaurante que compra ingredientes a 600 proveedores. Aunque tu cocina esté impecable, si uno de ellos manda algo en mal estado, llega al plato. No puedes revisar cada ingrediente a mano, pero sí elegir pocos proveedores, controlar lo que entra y no aceptar lo que acaba de salir de fábrica sin probar.",
      },
      { type: "h2", text: "Cómo entra un paquete malicioso" },
      {
        type: "term",
        term: "Script de instalación",
        definition: "un comando, como `postinstall`, que un paquete ejecuta automáticamente al instalarse. Es la vía favorita de los ataques: corre antes de que uses el paquete.",
      },
      {
        type: "term",
        term: "Typosquatting",
        definition: "publicar un paquete con un nombre casi igual al de uno popular (`expres` en lugar de `express`) para que alguien lo instale por un error de tipeo.",
      },
      {
        type: "list",
        items: [
          "Un nombre parecido a uno famoso, instalado por error.",
          "Una cuenta de mantenedor robada que publica una versión nueva con código malicioso.",
          "Un script `postinstall` que roba tokens de npm o de la nube y se propaga a otros paquetes.",
        ],
      },
      {
        type: "check",
        question: "Se publica una versión maliciosa de un paquete que usas. Tu proyecto tiene lockfile y la CI instala con `npm ci`. ¿Qué te protege?",
        options: [
          "Nada: `npm ci` siempre instala la última versión publicada de cada paquete del proyecto.",
          "El lockfile: `npm ci` instala la versión exacta que revisaste, no la recién publicada.",
          "El campo `engines` de `package.json`.",
        ],
        answer: 1,
        explanation: "`npm ci` respeta las versiones exactas del lockfile y verifica sus huellas. La versión maliciosa solo entraría si alguien actualiza el lockfile, idealmente en un pull request que se revisa.",
      },
      { type: "h2", text: "Defensas concretas" },
      {
        type: "list",
        items: [
          "**Lockfile y `npm ci`** en CI y servidores: instalas exactamente lo revisado.",
          "**Scripts desactivados**: `ignore-scripts=true` en `.npmrc`, y habilitas solo los paquetes que de verdad los necesitan. pnpm ya los bloquea por defecto.",
          "**Período de espera**: configura Renovate o pnpm para no adoptar versiones de menos de unos días; las maliciosas suelen detectarse en horas.",
          "**Auditoría**: `npm audit` para vulnerabilidades conocidas y `npm audit signatures` para verificar la procedencia.",
          "**Menos paquetes**: antes de instalar, revisa si Node ya lo resuelve (`fetch`, `node:test`, `util.parseArgs`).",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si publicas paquetes: activa la verificación en dos pasos, publica desde la CI con trusted publishing en lugar de un token guardado en tu compu, y agrega `--provenance` para que se pueda verificar desde qué repositorio salió cada versión.",
      },
      { type: "h2", text: "Limitar lo que puede hacer el proceso" },
      {
        type: "term",
        term: "Modelo de permisos",
        definition: "un modo de Node, activado con `--permission`, en el que el proceso arranca sin acceso a archivos, procesos hijos, workers ni addons nativos, salvo lo que habilites.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Solo puede leer su código y escribir en /tmp/informes
node --permission \\
  --allow-fs-read=/app \\
  --allow-fs-write=/tmp/informes \\
  src/server.js

# Si algo intenta leer /etc/passwd, recibe un error ERR_ACCESS_DENIED.
# Desde el código: process.permission.has("fs.write", "/etc")  -> false`,
      },
      {
        type: "p",
        text: "Así, si una dependencia comprometida intenta leer tu carpeta de claves o lanzar un programa, Node lo bloquea. Es una red de contención barata: un par de flags al arrancar. Se combina con lo que viste en la lección de configuración: secretos inyectados por la plataforma, no archivos en el disco.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El modelo de permisos es un cinturón de seguridad, no una jaula: la documentación de Node advierte que no garantiza contener código malicioso diseñado para escapar. Úsalo junto con un contenedor que corra sin usuario root y con el sistema de archivos en modo solo lectura.",
      },
      {
        type: "try",
        prompt: "Vas a agregar un paquete para formatear fechas que nadie del equipo conoce. Arma una revisión rápida de 3 preguntas antes de instalarlo.",
        answer: "1) ¿Node o el lenguaje ya lo resuelven? (`Intl.DateTimeFormat` cubre mucho). 2) ¿El nombre es exactamente el correcto y el paquete tiene mantenimiento y uso real? 3) ¿Qué trae consigo: cuántas dependencias transitivas y si tiene scripts de instalación? Si dudas en alguna, mejor no instalarlo.",
      },
      {
        type: "check",
        question: "Tu servicio solo necesita leer su código en `/app` y escribir PDFs en `/tmp/pdf`. ¿Qué configuración sigue el principio de mínimo privilegio?",
        options: [
          "Correr sin `--permission`, porque el contenedor ya aísla.",
          "`--permission --allow-fs-read=/app --allow-fs-write=/tmp/pdf`.",
          "`--permission --allow-fs-read=* --allow-fs-write=*`, para no romper nada.",
        ],
        answer: 1,
        explanation: "Permitir solo lo que el servicio necesita limita el daño si algo sale mal. Con `*` el flag no protege nada, y el contenedor solo es una capa: ambas juntas son más fuertes que cualquiera por separado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Controlaste qué código ejecutas. Falta el otro frente: los datos que llegan de afuera. En la próxima lección vas a validar todo lo que entra y a cerrar los ataques más comunes en Node.",
      },
    ],
    keyTakeaways: [
      "Cada dependencia corre con tus permisos: la cadena de suministro es parte de tu seguridad.",
      "Lockfile, `npm ci`, scripts de instalación desactivados y un período de espera frenan la mayoría de los ataques.",
      "Audita con `npm audit` y `npm audit signatures`, y prefiere la biblioteca estándar.",
      "`--permission` limita archivos, procesos y workers; combínalo con un contenedor sin root.",
    ],
  },
  {
    slug: "nodejs-seguridad-validar-entradas",
    title: "Seguridad: validar todo lo que entra",
    summary: "Valida entradas con un esquema y defiéndete de path traversal, inyección de comandos, prototype pollution, ReDoS y SSRF en un servicio Node.",
    skillId: "nodejs",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "validar las entradas con un esquema y defender tu servicio de path traversal, inyección de comandos, prototype pollution y SSRF.",
    blocks: [
      {
        type: "p",
        text: "Tu API permite descargar facturas: `GET /facturas?archivo=marzo.pdf`. Alguien prueba con `archivo=../../app/.env` y se lleva tus claves. Nadie escribió código para eso: simplemente usaste el dato del usuario sin revisarlo. En seguridad, todo lo que viene de afuera es sospechoso hasta que demuestre lo contrario.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es el control de un aeropuerto: no importa lo amable que parezca el pasajero, el equipaje pasa por la máquina. Y el control está en la entrada, una sola vez, no en cada puerta de embarque. Validar en la frontera de tu API funciona igual.",
      },
      { type: "h2", text: "Primero, un esquema" },
      {
        type: "term",
        term: "Esquema de validación",
        definition: "una descripción de cómo deben ser los datos (tipos, largos, formatos) que se usa para aceptar o rechazar lo que llega antes de usarlo.",
      },
      {
        type: "code",
        lang: "js",
        code: `import { z } from "zod";

const NuevaTarea = z.strictObject({ // strict: rechaza claves que no esperas
  titulo: z.string().trim().min(1).max(120),
  vence: z.iso.date().optional(),
});

app.post("/tareas", async (req, res) => {
  const r = NuevaTarea.safeParse(req.body);
  if (!r.success) return res.status(422).json({ error: z.prettifyError(r.error) });
  res.status(201).json(await crearTarea(r.data)); // solo datos ya validados
});`,
        caption: "Valida cuerpo, query y cabeceras en la entrada; después usa solo el resultado validado.",
      },
      {
        type: "check",
        question: "Validas con el esquema, pero después usas `req.body.titulo` en lugar de `r.data.titulo`. ¿Qué problema hay?",
        options: [
          "Ninguno: si pasó la validación, `req.body` y `r.data` tienen exactamente los mismos datos.",
          "`req.body` sigue con los datos crudos: sin el `trim`, con claves extra y sin conversiones. Usa `r.data`.",
          "Zod borra `req.body` después de validar, así que el código lanza un error al leer `titulo`.",
        ],
        answer: 1,
        explanation: "El esquema devuelve una copia limpia y transformada. El original queda intacto, con espacios, claves inesperadas o tipos sin convertir. Trabajar con `r.data` garantiza que usas lo que validaste.",
      },
      { type: "h2", text: "Los ataques típicos en Node" },
      {
        type: "term",
        term: "Path traversal",
        definition: "usar `../` en un nombre de archivo para salir de la carpeta permitida y leer o escribir donde no corresponde.",
      },
      {
        type: "code",
        lang: "js",
        code: `import { resolve, sep } from "node:path";
const BASE = resolve(import.meta.dirname, "..", "facturas");

export function rutaSegura(nombre) {
  const ruta = resolve(BASE, nombre); // resuelve los ../
  if (!ruta.startsWith(BASE + sep)) throw new RangeError("Ruta fuera de la carpeta permitida");
  return ruta;
}`,
        caption: "Primero se resuelve la ruta completa; después se comprueba que siga dentro de BASE.",
      },
      {
        type: "term",
        term: "Inyección de comandos",
        definition: "colar comandos extra en un programa que tu código lanza, aprovechando que pegaste un dato del usuario en el texto del comando.",
      },
      {
        type: "code",
        lang: "js",
        code: `import { exec, execFile } from "node:child_process";

exec(\`convert \${archivo} miniatura.png\`); // MAL: "x.jpg; rm -rf ~" son dos comandos
execFile("convert", [archivo, "miniatura.png"]); // BIEN: argumentos separados, sin shell`,
        caption: "`exec` pasa el texto por una shell; `execFile` y `spawn` con un array de argumentos, no.",
      },
      {
        type: "term",
        term: "SSRF",
        definition: "lograr que tu servidor haga pedidos a una dirección que elige el atacante, por ejemplo a servicios internos que desde afuera no se ven.",
      },
      {
        type: "compare",
        caption: "Otros ataques frecuentes y su defensa",
        columns: ["Cómo ocurre", "Defensa"],
        rows: [
          { label: "Prototype pollution", values: ["Un JSON con la clave `__proto__` se fusiona en un objeto y altera a todos", "Esquemas estrictos; `Map` u `Object.create(null)` para diccionarios"] },
          { label: "ReDoS", values: ["Una regex como `(a+)+` tarda muchísimo con cierto texto y bloquea el loop", "Limitar el largo antes de aplicar regex; evitar cuantificadores anidados"] },
          { label: "SSRF", values: ["`fetch(urlDelUsuario)` apunta a servicios internos", "Lista de dominios permitidos; validar esquema y host"] },
          { label: "Inyección SQL", values: ["Datos pegados dentro del texto de la consulta", "Consultas con parámetros, siempre"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "En la nube, el SSRF es especialmente grave: muchos proveedores exponen una dirección interna con credenciales temporales del servidor. Si tu API hace `fetch` a cualquier URL que mande el usuario, un atacante puede pedirle justo esa.",
      },
      {
        type: "try",
        prompt: "Tu función de vista previa recibe `{ url }` y hace `fetch(url)` para mostrar el título de la página. Escribe dos reglas de validación que agregarías antes del `fetch`.",
        answer: "1) Aceptar solo `https:` y rechazar `file:`, `http:` u otros esquemas. 2) Resolver el host y rechazar direcciones privadas o internas (como `localhost`, `10.x`, `169.254.x`), o mejor, permitir solo una lista de dominios conocidos. Suma también un timeout y un límite de tamaño de respuesta.",
      },
      {
        type: "check",
        question: "Un usuario pide `GET /facturas?archivo=../../.env`. Tu código hace `readFile(join(BASE, archivo))`. ¿Qué pasa y qué lo evita?",
        options: [
          "Nada: `join` bloquea los `../` automáticamente y la ruta nunca puede salir de la carpeta BASE.",
          "`join` resuelve los `../` y sale de BASE; lo evita verificar que la ruta resuelta siga empezando con BASE.",
          "Node rechaza cualquier archivo que empiece con punto, así que `.env` nunca se puede leer así.",
        ],
        answer: 1,
        explanation: "`join` y `resolve` normalizan los `../`, no los bloquean: el resultado apunta afuera de BASE. La defensa es comprobar después de resolver, como hace `rutaSegura`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu servicio está probado, medido y protegido. Queda el último paso: llevarlo a producción, actualizarlo sin cortar pedidos y repasar los errores que más se repiten.",
      },
    ],
    keyTakeaways: [
      "Todo lo que llega de afuera es no confiable: valídalo en la entrada con un esquema y usa solo el resultado.",
      "Contra path traversal, resuelve la ruta y comprueba que siga dentro de la carpeta permitida.",
      "Lanza programas con `execFile` o `spawn` y un array de argumentos, nunca con `exec` y datos del usuario.",
      "Frena prototype pollution, ReDoS y SSRF con esquemas estrictos, límites de largo y listas de destinos permitidos.",
    ],
  },
  {
    slug: "nodejs-despliegue-y-apagado-ordenado",
    title: "Desplegar y apagar sin perder pedidos",
    summary: "Empaqueta un servicio Node para producción, apágalo ordenadamente ante SIGTERM y repasa los errores más comunes antes de publicar.",
    skillId: "nodejs",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "empaquetar un servicio Node para producción, apagarlo de forma ordenada ante `SIGTERM` y revisar los errores más comunes antes de publicar.",
    blocks: [
      {
        type: "p",
        text: "Cada vez que despliegas una versión nueva, algunos usuarios ven un error justo en ese minuto. Un pedido que se estaba pagando queda a medias. Lo que pasa: la plataforma apaga el proceso viejo mientras todavía atiende pedidos. Desplegar bien no es solo arrancar la versión nueva; también es dejar que la vieja termine lo que empezó.",
      },
      {
        type: "term",
        term: "Señal (SIGTERM)",
        definition: "un aviso que el sistema operativo le manda a un proceso. `SIGTERM` significa «termina, por favor»; si no termina a tiempo, llega `SIGKILL`, que lo corta en seco.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como cerrar un negocio a la noche: primero cierras la puerta para que no entre nadie nuevo, atiendes a los clientes que ya están adentro y recién después apagas las luces. `SIGKILL` sería un corte de luz con gente en la caja.",
      },
      { type: "h2", text: "Una imagen lista para producción" },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM node:26-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts
COPY . .
ENV NODE_ENV=production
USER node
CMD ["node", "src/server.js"]`,
        caption: "Instala exacto lo del lockfile, sin dependencias de desarrollo, y corre como usuario sin privilegios.",
      },
      {
        type: "p",
        text: "Cada línea tiene un motivo: una LTS concreta, `npm ci` para instalar exactamente lo revisado, `--omit=dev` para no llevar herramientas de desarrollo, `USER node` para no correr como root. Y el `CMD` lanza `node` directo, no `npm start`.",
      },
      {
        type: "check",
        question: "¿Por qué el `CMD` usa `node src/server.js` en lugar de `npm start`?",
        options: [
          "Porque `npm` no está instalado en la imagen de Node y el contenedor fallaría al arrancar.",
          "Porque `npm` puede no reenviar `SIGTERM` a Node, y el proceso no se entera de que tiene que apagarse.",
          "Porque `npm start` agrega una capa extra y es más lento atendiendo cada pedido que llega.",
        ],
        answer: 1,
        explanation: "Con `npm start`, la señal llega a npm, que puede no pasársela a tu app. Node nunca empieza el apagado ordenado y la plataforma termina usando `SIGKILL`. Lanzar `node` directo evita ese intermediario.",
      },
      { type: "h2", text: "Apagado ordenado" },
      {
        type: "term",
        term: "Apagado ordenado",
        definition: "al recibir `SIGTERM`, dejar de aceptar pedidos nuevos, terminar los que están en curso, cerrar conexiones a la base y recién entonces salir.",
      },
      {
        type: "code",
        lang: "js",
        code: `let apagando = false;
async function apagar(senal) {
  if (apagando) return;
  apagando = true; // el endpoint de readiness empieza a responder 503
  logger.info({ senal }, "apagando");
  setTimeout(() => process.exit(1), 10_000).unref(); // plan B si algo se cuelga
  server.close(async () => { // deja de aceptar conexiones y espera las activas
    await db.end();
    process.exitCode = 0;
  });
  server.closeIdleConnections();
}
process.on("SIGTERM", apagar);
process.on("SIGINT", apagar); // Ctrl+C en desarrollo`,
      },
      {
        type: "term",
        term: "Readiness",
        definition: "un endpoint (por ejemplo `/ready`) que la plataforma consulta para saber si puede mandarle tráfico a esta instancia. Mientras apagas, responde que no.",
      },
      {
        type: "p",
        text: "`server.close` deja de aceptar conexiones nuevas y llama a tu función cuando terminan las activas. Las conexiones inactivas se cierran ya mismo con `closeIdleConnections`. El temporizador de 10 segundos es la red de seguridad: tiene que ser menor que el plazo de la plataforma antes del `SIGKILL`, que en Kubernetes es de 30 segundos por defecto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El evento `process.on(\"exit\")` solo admite código síncrono: una promesa o un `await` ahí nunca termina. Para cerrar la base de datos o vaciar logs, hazlo en el manejador de `SIGTERM`, antes de salir.",
      },
      { type: "h2", text: "Los errores más comunes antes de publicar" },
      {
        type: "list",
        items: [
          "Código síncrono o cálculo pesado dentro de los pedidos, que bloquea el event loop.",
          "Promesas lanzadas sin `await` ni `.catch()`, que tiran el proceso al fallar.",
          "Llamadas a otras APIs sin timeout, que arrastran tu servicio cuando ellas se cuelgan.",
          "Estado en memoria (sesiones, contadores) con varias réplicas.",
          "Secretos en el repositorio o en los logs, y `npm install` en lugar de `npm ci` en CI.",
        ],
      },
      {
        type: "try",
        prompt: "Revisa el servicio que armaste en la ruta y escribe tres comprobaciones que harías el día antes de publicarlo por primera vez.",
        answer: "Por ejemplo: 1) la configuración se valida al arrancar y el servicio falla si falta algo; 2) cada llamada externa tiene timeout y los errores pasan por el manejador central; 3) un despliegue de prueba con tráfico muestra que `SIGTERM` cierra limpio, sin pedidos cortados. Suma los tests en CI con la misma versión de Node que producción.",
      },
      {
        type: "check",
        question: "Tu plataforma espera 30 s después de `SIGTERM` antes de mandar `SIGKILL`. Algunos pedidos de tu API tardan hasta 20 s. ¿Qué plazo pones en el temporizador de apagado forzado?",
        options: [
          "5 s, para apagar rápido y que la plataforma no tenga que esperar a los pedidos lentos.",
          "Unos 25 s: más que el pedido más largo y menos que el plazo de la plataforma.",
          "60 s, para estar seguros de que todos los pedidos terminen antes de salir.",
        ],
        answer: 1,
        explanation: "Con 5 s cortas pedidos de 20 s. Con 60 s, la plataforma manda `SIGKILL` a los 30 y el apagado ordenado nunca termina. El plazo propio tiene que quedar entre los dos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: sabes cómo funciona Node por dentro y cómo llevar un servicio a producción. Para seguir, la ruta de Express profundiza en APIs, la de TypeScript le suma tipos a todo lo que hiciste, y la de Docker completa el despliegue.",
      },
    ],
    keyTakeaways: [
      "En la imagen: una LTS concreta, `npm ci --omit=dev`, usuario sin privilegios y `node` directo en el `CMD`.",
      "Ante `SIGTERM`: readiness en 503, `server.close`, cerrar recursos y salir antes del plazo de la plataforma.",
      "El evento `exit` solo admite código síncrono; el trabajo de cierre va en el manejador de la señal.",
      "Antes de publicar, revisa bloqueos del loop, promesas sin manejar, timeouts, estado en memoria y secretos.",
    ],
  },
];

export default lessons;
