import type { Lesson } from "../../types";

/** Node.js (formato guiado): lecciones 9–16. Ver docs/curriculum/nodejs.md */
const lessons: Lesson[] = [
  {
    slug: "nodejs-callbacks-y-promesas",
    title: "De callbacks a async/await",
    summary: "Lee callbacks error-first, pásalos a promesas con node:fs/promises y util.promisify, y evita que un rechazo sin manejar tire tu proceso.",
    skillId: "nodejs",
    level: "principiante",
    minutes: 7,
    module: "Asincronía de verdad",
    objective: "leer un callback error-first, reescribirlo con promesas y `async/await`, y evitar que un rechazo sin manejar termine tu proceso.",
    blocks: [
      {
        type: "p",
        text: "Abres un archivo viejo del proyecto y encuentras una escalera: un callback dentro de otro, dentro de otro, cada uno con su `if (err)`. Al lado, código nuevo con `await` que se lee de arriba abajo. Los dos hacen lo mismo. En Node conviven ambos estilos, y vas a tener que leer el primero y escribir el segundo.",
      },
      {
        type: "term",
        term: "Callback error-first",
        definition: "la convención clásica de Node: la función que pasas recibe primero el error (o `null` si todo salió bien) y después el resultado.",
      },
      {
        type: "code",
        lang: "js",
        code: `import { readFile } from "node:fs";

readFile("pedidos.json", "utf8", (err, texto) => {
  if (err) {
    console.error("No pude leer el archivo:", err.message);
    return; // sin este return, seguiría con texto undefined
  }
  console.log(JSON.parse(texto).length, "pedidos");
});`,
        caption: "El estilo clásico: primero se revisa el error, después se usa el resultado.",
      },
      {
        type: "check",
        question: "En un callback error-first, olvidas el `return` dentro del `if (err)`. El archivo no existe. ¿Qué pasa?",
        options: [
          "Nada grave: Node detiene la función automáticamente en cuanto el callback recibe un error.",
          "Se imprime el error y después el código sigue, intentando usar un resultado `undefined`.",
          "El proceso termina antes de llegar al callback.",
        ],
        answer: 1,
        explanation: "Node no corta tu función: el callback se ejecuta entero. Sin `return`, después del mensaje de error intenta `JSON.parse(undefined)` y lanza un segundo error, más confuso que el primero.",
      },
      { type: "h2", text: "El mismo código con promesas" },
      {
        type: "callout",
        tone: "analogy",
        text: "Una promesa es como el ticket de la tintorería. Te lo dan en el momento, aunque la ropa todavía no esté. Más tarde, ese ticket se convierte en tu ropa limpia o en un aviso de «se perdió». Con `await` dices: «espero acá con el ticket hasta que se resuelva», y sigues leyendo el código de arriba abajo.",
      },
      {
        type: "p",
        text: "Casi todos los módulos de Node tienen una versión con promesas: `node:fs/promises`, `node:timers/promises`, `node:dns/promises`. Con ellas, el manejo de errores vuelve a ser el `try/catch` de siempre.",
      },
      {
        type: "code",
        lang: "js",
        code: `import { readFile } from "node:fs/promises";
import { promisify } from "node:util";
import { scrypt } from "node:crypto";

const scryptAsync = promisify(scrypt); // convierte una función de callback en una de promesas

try {
  const pedidos = JSON.parse(await readFile("pedidos.json", "utf8"));
  console.log(pedidos.length, "pedidos");
  const hash = await scryptAsync("clave-secreta", "sal-unica", 64);
} catch (err) {
  console.error("Algo falló:", err.message);
}`,
        caption: "Si un módulo no tiene versión con promesas, `util.promisify` la crea.",
      },
      {
        type: "compare",
        caption: "Los dos estilos, frente a frente",
        columns: ["Callbacks", "Promesas con await"],
        rows: [
          { label: "Errores", values: ["`if (err)` en cada callback", "Un `try/catch` para todo el bloque"] },
          { label: "Pasos encadenados", values: ["Callbacks anidados", "Líneas una debajo de otra"] },
          { label: "Dónde lo vas a ver", values: ["Código viejo y APIs clásicas", "Código nuevo"] },
        ],
      },
      { type: "h2", text: "La promesa que nadie espera" },
      {
        type: "term",
        term: "Rechazo no manejado",
        definition: "una promesa que falla sin que ningún `await` con `try/catch` ni `.catch()` la esté esperando. En Node termina el proceso.",
      },
      {
        type: "p",
        text: "Desde Node 15, un rechazo no manejado **termina el proceso**. Es una buena política: un error silencioso es peor que uno ruidoso. Pero exige que cada promesa que lanzas tenga a alguien atento a su resultado.",
      },
      {
        type: "code",
        lang: "js",
        code: `async function confirmarPedido(pedido) {
  await guardar(pedido);
  enviarCorreo(pedido); // MAL: si el correo falla, nadie lo espera y el proceso se cae

  enviarCorreo(pedido).catch((err) => log.error({ err }, "falló el correo")); // BIEN
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Lanzar una tarea «en segundo plano» sin `await` es tentador para responder más rápido. Si lo haces, ponle siempre un `.catch()` que registre el error. Si no lo pones, el día que el servidor de correo falle, tu API entera se reinicia.",
      },
      {
        type: "try",
        prompt: "Reescribe con `async/await`: `fs.writeFile(\"log.txt\", texto, (err) => { if (err) return console.error(err); console.log(\"listo\"); })`.",
        answer: "Con `import { writeFile } from \"node:fs/promises\"`: `try { await writeFile(\"log.txt\", texto); console.log(\"listo\"); } catch (err) { console.error(err); }`. El error llega al `catch` en lugar de como primer argumento.",
      },
      {
        type: "check",
        question: "Tu API registra cada visita llamando a `guardarEstadistica()` sin `await`, para no demorar la respuesta. Un día la base de estadísticas se cae y la API entera se reinicia una y otra vez. ¿Por qué?",
        options: [
          "Porque las estadísticas tardan demasiado en guardarse y, sin `await`, bloquean el event loop entero.",
          "Porque cada `guardarEstadistica()` falla sin `.catch()`, y un rechazo no manejado termina el proceso.",
          "Porque Node no permite llamar funciones async sin `await` y reinicia el proceso cuando lo detecta.",
        ],
        answer: 1,
        explanation: "Llamar sin `await` está permitido, pero la promesa sigue existiendo. Al fallar sin nadie que la maneje, Node termina el proceso. Un `.catch()` que registre el error mantiene la API en pie.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ahora que escribes asincronía con `await`, el próximo paso es hacer varias cosas a la vez: lanzar tres consultas juntas en lugar de una tras otra, y poner un límite cuando son miles.",
      },
    ],
    keyTakeaways: [
      "Los callbacks error-first reciben primero el error; revisa y sal con `return` antes de usar el resultado.",
      "Prefiere las versiones con promesas (`node:fs/promises`) y usa `util.promisify` para las demás.",
      "Con `async/await`, los errores se manejan con un `try/catch` común.",
      "Un rechazo no manejado termina el proceso: toda promesa sin `await` necesita su `.catch()`.",
    ],
  },
  {
    slug: "nodejs-promesas-en-paralelo",
    title: "Varias tareas a la vez (y con límite)",
    summary: "Lanza tareas independientes en paralelo con Promise.all y allSettled, elige el combinador adecuado y limita cuántas corren a la vez con un pool.",
    skillId: "nodejs",
    level: "intermedio",
    minutes: 9,
    module: "Asincronía de verdad",
    objective: "lanzar tareas independientes en paralelo con el combinador de promesas adecuado y limitar cuántas corren a la vez.",
    blocks: [
      {
        type: "p",
        text: "La pantalla de inicio de una app de compras muestra tu perfil, tus pedidos y tus avisos. Cada dato viene de una consulta que tarda unos 300 ms. Escribiste tres `await` seguidos y la pantalla tarda casi un segundo. Las tres consultas no dependen entre sí: ¿por qué esperar a una para empezar la siguiente?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en cocinar fideos con salsa. No esperas a que hierva el agua para empezar a picar la cebolla: pones el agua y mientras tanto picas. El tiempo total es el de la tarea más larga, no la suma. Las tareas en paralelo funcionan igual, siempre que una no necesite el resultado de la otra.",
      },
      {
        type: "term",
        term: "Concurrencia",
        definition: "tener varias tareas en curso al mismo tiempo. En Node, tu código las lanza todas y espera mientras el sistema operativo o la base de datos trabajan en ellas.",
      },
      { type: "h2", text: "De en fila a en paralelo" },
      {
        type: "code",
        lang: "js",
        code: `// En fila: unos 900 ms (300 + 300 + 300)
const perfil = await buscarPerfil(id);
const pedidos = await buscarPedidos(id);
const avisos = await buscarAvisos(id);

// En paralelo: unos 300 ms, lo que tarda la más lenta
const [perfil2, pedidos2, avisos2] = await Promise.all([
  buscarPerfil(id),
  buscarPedidos(id),
  buscarAvisos(id),
]);`,
        caption: "Las tres funciones empiezan apenas se llaman; `Promise.all` espera a que terminen todas.",
      },
      {
        type: "p",
        text: "El truco está en que llamar a una función async ya arranca la tarea y devuelve una promesa. `Promise.all` recibe un array de promesas y te devuelve sus resultados en el mismo orden, aunque terminen en otro.",
      },
      {
        type: "compare",
        caption: "Qué combinador usar según lo que necesitas",
        columns: ["Qué hace", "Úsalo cuando…"],
        rows: [
          { label: "`Promise.all`", values: ["Espera todas; falla apenas falla una", "Necesitas todos los resultados"] },
          { label: "`Promise.allSettled`", values: ["Espera todas y dice cuál salió bien y cuál no", "Puedes mostrar lo que llegó aunque algo falle"] },
          { label: "`Promise.race`", values: ["La primera que termine, bien o mal", "Compites contra un límite de tiempo"] },
          { label: "`Promise.any`", values: ["La primera que salga bien", "Tienes varias fuentes y te sirve cualquiera"] },
        ],
      },
      {
        type: "check",
        question: "Si falla la consulta de avisos, quieres mostrar igual el perfil y los pedidos, con un recuadro de avisos vacío. ¿Qué combinador usas?",
        options: [
          "`Promise.all`, porque espera a las tres consultas y te devuelve juntos todos los resultados.",
          "`Promise.allSettled`, porque te dice qué salió bien y qué falló sin descartar lo demás.",
          "`Promise.race`, porque devuelve la más rápida.",
        ],
        answer: 1,
        explanation: "`Promise.all` rechaza apenas falla una y pierdes el resto. `allSettled` espera a todas y te da `{ status, value }` o `{ status, reason }` para cada una, así decides qué mostrar.",
      },
      { type: "h2", text: "Cuando son miles: ponerle límite" },
      {
        type: "p",
        text: "Ahora tienes que recalcular el precio de 10.000 productos, con una consulta cada uno. En fila tardaría muchísimo. Pero `Promise.all` con 10.000 consultas a la vez satura la base de datos, que tiene un número limitado de conexiones. Lo sensato es un punto medio.",
      },
      {
        type: "term",
        term: "Límite de concurrencia",
        definition: "el número máximo de tareas en curso a la vez. Cuando una termina, empieza la siguiente de la lista. Es lo que hacen los pools de conexiones y librerías como `p-limit`.",
      },
      {
        type: "code",
        lang: "js",
        code: `async function conLimite(items, limite, tarea) {
  const resultados = new Array(items.length);
  let siguiente = 0;
  async function trabajador() {
    while (siguiente < items.length) {
      const i = siguiente++; // seguro: un solo hilo, nadie más toca la variable a la vez
      resultados[i] = await tarea(items[i]);
    }
  }
  await Promise.all(Array.from({ length: limite }, trabajador));
  return resultados;
}

await conLimite(productos, 10, recalcularPrecio); // como mucho 10 consultas a la vez`,
        caption: "Diez «trabajadores» toman productos de la lista hasta vaciarla.",
      },
      {
        type: "p",
        text: "Se arrancan `limite` trabajadores. Cada uno toma el siguiente índice libre, espera su tarea y vuelve por otro. Como el código corre en un solo hilo, `siguiente++` no tiene riesgo de que dos trabajadores tomen el mismo producto. Los resultados quedan en el orden original.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un `await` dentro de un `for` hace las tareas **una tras otra**. A veces es lo que quieres (cuando cada paso depende del anterior), pero muchas veces es un error que multiplica el tiempo. Pregúntate siempre: ¿esta tarea necesita el resultado de la anterior?",
      },
      {
        type: "try",
        prompt: "Tienes 6 tareas que tardan 1 s cada una y un límite de 2. ¿Cuánto tarda todo? ¿Y con límite 6? ¿Y con un `await` en un `for`?",
        answer: "Con límite 2: 3 s (tres tandas de dos). Con límite 6: 1 s, todas juntas. Con `await` en un `for`: 6 s, una tras otra. El límite te deja elegir el punto entre velocidad y carga sobre el otro sistema.",
      },
      {
        type: "check",
        question: "Debes enviar 50.000 notificaciones a una API externa que permite como mucho 20 pedidos simultáneos. ¿Qué haces?",
        options: [
          "`Promise.all` con las 50.000 a la vez, para terminar lo antes posible.",
          "Un pool con límite de 20, para ir lo más rápido que la API permite sin superar su máximo.",
          "Un `await` dentro de un `for`, para mandar de a una y no molestar nunca a la API.",
        ],
        answer: 1,
        explanation: "Lanzar las 50.000 juntas haría que la API rechace la mayoría. En fila tardarías horas. El pool con límite 20 aprovecha toda la capacidad permitida, ni más ni menos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las promesas sirven para algo que pasa una vez: una respuesta, un archivo. Pero muchas cosas en Node ocurren muchas veces: conexiones que llegan, datos que fluyen. Para eso existe el `EventEmitter`.",
      },
    ],
    keyTakeaways: [
      "Si las tareas no dependen entre sí, lánzalas juntas: el tiempo total es el de la más lenta.",
      "`Promise.all` necesita todo; `allSettled` tolera fallos parciales; `race` y `any` se quedan con la primera.",
      "Un `await` dentro de un `for` ejecuta en fila: úsalo solo si cada paso depende del anterior.",
      "Con miles de tareas, limita la concurrencia para no saturar la base de datos ni otras APIs.",
    ],
    practice: ["nodejs-pool-de-concurrencia"],
  },
  {
    slug: "nodejs-eventemitter",
    title: "Avisar que algo pasó: EventEmitter",
    summary: "Emite y escucha eventos con EventEmitter, entiende por qué los oyentes corren en orden y en el acto, maneja el evento error y evita fugas.",
    skillId: "nodejs",
    level: "intermedio",
    minutes: 8,
    module: "Asincronía de verdad",
    objective: "emitir y escuchar eventos con `EventEmitter`, manejar el evento `error` y evitar fugas de oyentes.",
    blocks: [
      {
        type: "p",
        text: "Cuando se paga un pedido en tu tienda, hay que mandar un correo, descontar el stock y avisarle al repartidor. Si el módulo de pagos llama a las tres cosas directamente, cada función nueva obliga a tocarlo. Sería mejor que pagos solo anuncie «se pagó el pedido 42» y que cada interesado reaccione por su cuenta.",
      },
      {
        type: "term",
        term: "Evento",
        definition: "un aviso con nombre de que algo pasó, como `\"pagado\"` o `\"conexion\"`, que puede llevar datos (por ejemplo, el pedido).",
      },
      {
        type: "term",
        term: "Oyente (listener)",
        definition: "una función registrada para ejecutarse cada vez que ocurre cierto evento.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una radio: la emisora transmite y quien quiere escuchar sintoniza. La emisora no sabe cuántos oyentes tiene. La analogía se rompe en algo importante: en Node, la emisora espera a que cada oyente termine de reaccionar antes de seguir hablando.",
      },
      { type: "h2", text: "on y emit" },
      {
        type: "code",
        lang: "js",
        code: `import { EventEmitter } from "node:events";

class Pagos extends EventEmitter {
  confirmar(pedido) {
    // ...cobrar...
    this.emit("pagado", pedido);
    console.log("3. confirmar terminó");
  }
}

const pagos = new Pagos();
pagos.on("pagado", (p) => console.log("1. correo para", p.cliente));
pagos.on("pagado", (p) => console.log("2. descontar stock de", p.id));
pagos.confirmar({ id: 42, cliente: "ana@ejemplo.com" });`,
        caption: "`on` registra oyentes; `emit` los llama en orden de registro, en el acto.",
      },
      {
        type: "p",
        text: "`on(nombre, fn)` agrega un oyente y `emit(nombre, datos)` los ejecuta a todos, **de forma síncrona**: `emit` no vuelve hasta que el último terminó. Por eso «confirmar terminó» se imprime al final. Servidores, sockets, streams y procesos hijos de Node son emisores de eventos, así que este patrón aparece en todos lados.",
      },
      {
        type: "term",
        term: "EventEmitter",
        definition: "la clase de Node que guarda oyentes por nombre de evento y los ejecuta cuando emites. Puedes heredar de ella para que tus objetos emitan eventos.",
      },
      {
        type: "check",
        question: "Un oyente de `\"pagado\"` hace un cálculo que tarda 2 segundos. ¿Qué pasa con `confirmar`?",
        options: [
          "Nada: los oyentes corren en segundo plano y `emit` vuelve enseguida a `confirmar`.",
          "`confirmar` queda detenido esos 2 segundos, porque `emit` espera a cada oyente.",
          "Node descarta los oyentes que tardan más de un segundo para no frenar al emisor.",
        ],
        answer: 1,
        explanation: "`emit` es síncrono: llama a cada oyente y espera que termine. Un oyente lento frena al emisor y, si es cálculo puro, bloquea todo el event loop. Los oyentes deben ser rápidos o delegar el trabajo pesado.",
      },
      { type: "h2", text: "Las reglas que conviene saber" },
      {
        type: "list",
        items: [
          "`once(nombre, fn)` registra un oyente que se borra solo después de la primera vez.",
          "`off(nombre, fn)` quita un oyente; necesitas la misma función que registraste.",
          "El evento `\"error\"` es especial: si se emite y no tiene oyentes, Node lanza el error.",
          "`once` de `node:events` espera un evento como promesa: `const [p] = await once(pagos, \"pagado\")`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si ves `MaxListenersExceededWarning`, casi seguro registras un oyente nuevo en cada pedido y nunca lo quitas. Cada pedido suma una función que queda viva para siempre: es una fuga de memoria. Registra los oyentes una vez al arrancar, o quítalos con `off` cuando ya no hacen falta.",
      },
      {
        type: "try",
        prompt: "Tu módulo de pagos emite `\"error\"` cuando la tarjeta es rechazada. Nadie registró un oyente para `\"error\"`. Un cliente usa una tarjeta vencida. ¿Qué pasa con el servidor y cómo lo evitas?",
        answer: "Al emitir `\"error\"` sin oyentes, Node lanza el error; si nadie lo captura, el proceso termina y el servidor se cae para todos. Se evita registrando siempre `pagos.on(\"error\", (err) => ...)` que registre el problema y responda al cliente.",
      },
      {
        type: "check",
        question: "Dentro del manejador de cada pedido HTTP escribes `pagos.on(\"pagado\", notificar)`. Después de un día con miles de pedidos, la memoria del proceso no para de crecer. ¿Por qué?",
        options: [
          "Porque `EventEmitter` guarda una copia de cada pedido para poder reenviarle eventos después.",
          "Porque cada pedido agrega un oyente más que nunca se quita, y la lista crece sin límite.",
          "Porque `on` crea un hilo nuevo por cada oyente.",
        ],
        answer: 1,
        explanation: "Cada `on` suma una función a la lista del evento. Si se registra por pedido y no se quita, la lista crece sin parar y retiene todo lo que esas funciones referencian. Además, cada emit llamará miles de veces a `notificar`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tienes promesas para lo que pasa una vez y eventos para lo que pasa muchas. Falta una pieza: poder decir «ya no me interesa» y cortar una operación que tarda demasiado. Eso hace `AbortController`.",
      },
    ],
    keyTakeaways: [
      "Un `EventEmitter` desacopla: quien emite no necesita conocer a quienes reaccionan.",
      "`emit` llama a los oyentes en orden de registro y de forma síncrona: deben ser rápidos.",
      "Siempre registra un oyente para `\"error\"`: sin él, un error emitido tira el proceso.",
      "Registrar oyentes por pedido sin quitarlos es una fuga de memoria clásica.",
    ],
    practice: ["nodejs-event-emitter-minimo"],
  },
  {
    slug: "nodejs-cancelar-con-abortcontroller",
    title: "Cancelar y poner tiempo límite",
    summary: "Cancela operaciones con AbortController, ponles un límite de tiempo con AbortSignal.timeout y combina señales con AbortSignal.any.",
    skillId: "nodejs",
    level: "intermedio",
    minutes: 7,
    module: "Asincronía de verdad",
    objective: "cancelar operaciones con `AbortController` y ponerles un límite de tiempo con `AbortSignal.timeout`.",
    blocks: [
      {
        type: "p",
        text: "Tu API consulta el servicio de envíos de un proveedor. Un día, ese servicio deja de responder: no da error, simplemente no contesta. Cada pedido de tus usuarios queda esperando para siempre, las conexiones se acumulan y al rato tu propia API también deja de responder. Toda espera necesita un límite.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en pedir comida por teléfono. Si después de 40 minutos no llegó, llamas y dices «cancelen mi pedido». Tú tienes el teléfono (el controlador) y el restaurante recibe la nota de cancelación (la señal). Ojo: si la comida ya salió con el repartidor, cancelar no la hace desaparecer.",
      },
      {
        type: "term",
        term: "AbortController",
        definition: "un objeto que crea una señal de cancelación. Llamas a su método `abort()` cuando ya no te interesa el resultado de una operación.",
      },
      {
        type: "term",
        term: "AbortSignal",
        definition: "la señal que le pasas a una operación (con la opción `signal`) para que sepa que la cancelaron y se detenga.",
      },
      { type: "h2", text: "Un límite de tiempo en una línea" },
      {
        type: "code",
        lang: "js",
        code: `async function cotizarEnvio(cp) {
  try {
    const res = await fetch(\`https://envios.ejemplo.com/cotizar?cp=\${cp}\`, {
      signal: AbortSignal.timeout(2000), // se cancela sola a los 2 s
    });
    if (!res.ok) throw new Error(\`Envíos respondió \${res.status}\`);
    return await res.json();
  } catch (err) {
    if (err.name === "TimeoutError") return { precio: null, motivo: "sin respuesta" };
    throw err;
  }
}`,
        caption: "Si el proveedor no contesta en 2 s, `fetch` se rechaza con un error de nombre `TimeoutError`.",
      },
      {
        type: "p",
        text: "`AbortSignal.timeout(ms)` crea una señal que se cancela sola cuando pasa el tiempo. Al cancelarse, `fetch` corta la conexión y rechaza la promesa. Distinguimos ese caso por `err.name` y devolvemos una respuesta razonable, en lugar de dejar a tu usuario esperando para siempre.",
      },
      {
        type: "check",
        question: "Sin límite de tiempo, el servicio de envíos deja de contestar durante 10 minutos. ¿Qué le pasa a tu API?",
        options: [
          "Nada: `fetch` corta solo a los pocos segundos y devuelve un error que tu API ya sabe manejar.",
          "Los pedidos que dependen de envíos se acumulan esperando, ocupan conexiones y memoria, y tu API se degrada.",
          "Node detecta la espera larga y reinicia el proceso automáticamente para liberar las conexiones.",
        ],
        answer: 1,
        explanation: "Una espera sin límite no consume CPU, pero sí recursos: conexiones abiertas, memoria y clientes colgados. Si el problema dura, tu API cae junto con el proveedor. Un timeout corta esa cadena.",
      },
      { type: "h2", text: "Cancelar a mano y combinar señales" },
      {
        type: "p",
        text: "Muchas APIs de Node aceptan `signal`: `fetch`, `readFile`, los temporizadores de `node:timers/promises`, `events.once` y los procesos hijos. Tus propias funciones también pueden aceptarla y revisar `signal.throwIfAborted()` entre pasos.",
      },
      {
        type: "code",
        lang: "js",
        code: `const controlador = new AbortController();
// Por ejemplo: el usuario cerró la página antes de que terminara la búsqueda
req.on("close", () => controlador.abort());

const senal = AbortSignal.any([controlador.signal, AbortSignal.timeout(5000)]);
const resultados = await buscarProductos(texto, { signal: senal });`,
        caption: "`AbortSignal.any` se cancela con la primera de las señales que se cancele.",
      },
      {
        type: "term",
        term: "Timeout",
        definition: "el tiempo máximo que aceptas esperar por una operación. Pasado ese tiempo, la das por fallida y sigues adelante.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cancelar significa «ya no espero la respuesta», no «deshaz lo que hiciste». Si cancelas a los 2 s un pedido de cobro, el proveedor de pagos pudo haber cobrado igual. Para operaciones así, consulta después su estado o usa una clave que evite cobrar dos veces al reintentar.",
      },
      {
        type: "try",
        prompt: "Tu búsqueda consulta tres proveedores de vuelos en paralelo. Quieres mostrar lo que haya llegado en 3 segundos y olvidarte del resto. ¿Qué piezas de esta lección y la anterior combinas?",
        answer: "`Promise.allSettled` con las tres consultas, pasándole a cada `fetch` la misma `AbortSignal.timeout(3000)`. A los 3 s, las que no llegaron se rechazan con `TimeoutError` y `allSettled` te dice cuáles sí respondieron para mostrarlas.",
      },
      {
        type: "check",
        question: "Cancelas con `AbortController` una llamada a la API de pagos porque tardó 5 segundos. ¿Qué puedes asegurar?",
        options: [
          "Que el pago no se hizo, porque al cancelar `fetch` el servidor de pagos descarta el pedido.",
          "Solo que tu código dejó de esperar; el pago pudo haberse procesado del otro lado.",
          "Que la API de pagos recibió la cancelación y revirtió el cobro.",
        ],
        answer: 1,
        explanation: "La cancelación corta tu espera y la conexión, pero el otro sistema pudo terminar su trabajo. Por eso en operaciones con efectos, como cobros, hay que verificar el estado antes de reintentar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto cierras el módulo de asincronía. Ahora vas a usarla con cosas concretas: en la próxima lección, leer y escribir archivos sin que una ruta mal armada te arruine el día.",
      },
    ],
    keyTakeaways: [
      "Toda espera de red necesita un límite: sin timeout, un proveedor colgado arrastra tu API.",
      "`AbortSignal.timeout(ms)` crea una señal que se cancela sola; `fetch` rechaza con `TimeoutError`.",
      "`AbortController` cancela a mano y `AbortSignal.any` combina varias señales.",
      "Cancelar corta tu espera, no deshace lo que el otro sistema ya hizo.",
    ],
  },
  {
    slug: "nodejs-archivos-y-rutas",
    title: "Leer y escribir archivos sin sorpresas",
    summary: "Lee y escribe archivos con node:fs/promises, arma rutas seguras con node:path, distingue errores por su código y escribe de forma atómica.",
    skillId: "nodejs",
    level: "intermedio",
    minutes: 8,
    module: "Archivos, streams y servidores",
    objective: "leer y escribir archivos con `node:fs/promises`, armar rutas que funcionen desde cualquier carpeta y distinguir errores por su código.",
    blocks: [
      {
        type: "p",
        text: "Tu script lee `datos/precios.json` y funciona perfecto cuando lo ejecutas desde la carpeta del proyecto. Lo programas para que corra todas las noches en el servidor y falla con `ENOENT: no such file or directory`. El archivo está ahí. ¿Qué cambió?",
      },
      {
        type: "term",
        term: "Directorio de trabajo",
        definition: "la carpeta desde la que se lanzó el proceso (`process.cwd()`). Las rutas relativas como `datos/precios.json` se buscan desde ahí, no desde donde está tu archivo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una ruta relativa es como decir «a dos cuadras de acá»: depende de dónde esté parado quien escucha. `import.meta.dirname` es como dar la dirección desde un punto fijo: «a dos cuadras de la estación». Llega bien sin importar desde dónde salgas.",
      },
      { type: "h2", text: "Rutas que siempre funcionan" },
      {
        type: "code",
        lang: "js",
        code: `import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const DATOS = join(import.meta.dirname, "..", "datos"); // relativo a ESTE archivo

export async function leerPrecios() {
  try {
    return JSON.parse(await readFile(join(DATOS, "precios.json"), "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return {}; // todavía no existe: caso esperado
    throw err; // cualquier otro error sí es un problema
  }
}`,
        caption: "La ruta se arma desde la carpeta del módulo, no desde donde se lanzó el proceso.",
      },
      {
        type: "p",
        text: "`join` arma rutas con el separador correcto de cada sistema operativo (`/` en Linux y macOS, `\\` en Windows) y resuelve los `..`. Nunca armes rutas pegando strings con `+`. El `\"utf8\"` le dice a `readFile` que devuelva texto; sin él, devuelve bytes en un `Buffer`.",
      },
      {
        type: "check",
        question: "Un script hace `readFile(\"config.json\")` y está en `/app/scripts/`. Lo ejecutas con `cd /app && node scripts/tarea.js`. ¿Dónde busca Node el archivo?",
        options: [
          "En `/app/scripts/config.json`, porque las rutas relativas se resuelven desde la carpeta del script.",
          "En `/app/config.json`, porque la ruta relativa se resuelve desde el directorio de trabajo.",
          "En la carpeta de instalación de Node.",
        ],
        answer: 1,
        explanation: "Las rutas relativas de `fs` usan el directorio de trabajo, que es `/app` porque lanzaste desde ahí. Si quieres el archivo junto al script, usa `join(import.meta.dirname, \"config.json\")`.",
      },
      { type: "h2", text: "Los errores tienen código" },
      {
        type: "term",
        term: "Código de error del sistema",
        definition: "una sigla estable que acompaña a los errores de archivos y red, como `ENOENT` o `EACCES`. Es lo que tu código debe comparar, no el texto del mensaje.",
      },
      {
        type: "compare",
        caption: "Los códigos que más vas a ver al trabajar con archivos",
        columns: ["Significa", "Reacción típica"],
        rows: [
          { label: "`ENOENT`", values: ["No existe el archivo o la carpeta", "Crearlo o usar un valor por defecto"] },
          { label: "`EACCES` / `EPERM`", values: ["No tienes permiso", "Revisar permisos o el usuario del proceso"] },
          { label: "`EEXIST`", values: ["Ya existe", "Elegir otro nombre o no hacer nada"] },
          { label: "`EISDIR`", values: ["Es una carpeta, no un archivo", "Revisar la ruta"] },
        ],
      },
      { type: "h2", text: "Escribir sin dejar archivos rotos" },
      {
        type: "p",
        text: "Si el proceso se corta justo mientras `writeFile` guarda `precios.json`, puede quedar un archivo a medio escribir que ya no es JSON válido. La solución clásica es escribir primero en un archivo temporal y después renombrarlo: en el mismo disco, renombrar es una operación instantánea y completa.",
      },
      {
        type: "code",
        lang: "js",
        code: `import { rename } from "node:fs/promises";

export async function guardarPrecios(precios) {
  await mkdir(DATOS, { recursive: true }); // crea la carpeta si falta; no falla si existe
  const destino = join(DATOS, "precios.json");
  const temporal = \`\${destino}.\${process.pid}.tmp\`;
  await writeFile(temporal, JSON.stringify(precios, null, 2), "utf8");
  await rename(temporal, destino); // o queda el viejo completo, o el nuevo completo
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "`readFile` carga el archivo entero en memoria. Para un JSON de configuración está perfecto; para un log de 3 GB, no. Si el tamaño depende de los usuarios o crece con el tiempo, vas a necesitar streams, el tema de la próxima lección.",
      },
      {
        type: "try",
        prompt: "Una función compara `err.message.includes(\"no such file\")` para saber si un archivo falta. Funciona en tu compu. ¿Por qué es frágil y cómo la mejoras?",
        answer: "El texto del mensaje puede cambiar entre versiones de Node, sistemas operativos o idiomas. El código `ENOENT` es estable. Mejor: `if (err.code === \"ENOENT\")`.",
      },
      {
        type: "check",
        question: "Guardas el carrito de cada usuario en un JSON. A veces, tras un reinicio, un carrito queda corrupto y la app falla al leerlo. ¿Qué cambio lo evita?",
        options: [
          "Usar `writeFileSync` en lugar de `writeFile`, porque la versión síncrona no se interrumpe.",
          "Escribir en un archivo temporal y renombrarlo al terminar.",
          "Leer el archivo dos veces para confirmar que está bien.",
        ],
        answer: 1,
        explanation: "La versión síncrona también puede quedar a medias si el proceso muere. Con temporal y `rename`, el archivo final siempre es el viejo completo o el nuevo completo, nunca una mezcla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "¿Y si el archivo pesa 5 GB? Leerlo entero no es opción. En la próxima lección vas a procesar datos enormes de a pedazos, con memoria casi constante, usando streams.",
      },
    ],
    keyTakeaways: [
      "Las rutas relativas de `fs` se resuelven desde el directorio de trabajo, no desde tu archivo.",
      "Arma rutas con `join(import.meta.dirname, ...)`, nunca pegando strings.",
      "Distingue errores por `err.code` (`ENOENT`, `EACCES`, `EEXIST`), no por el mensaje.",
      "Para no dejar archivos rotos, escribe en un temporal y renómbralo.",
    ],
  },
  {
    slug: "nodejs-streams-y-backpressure",
    title: "Streams: datos grandes con poca memoria",
    summary: "Procesa archivos enormes de a trozos con streams, conéctalos con pipeline, léelos línea a línea y entiende qué es la backpressure.",
    skillId: "nodejs",
    level: "intermedio",
    minutes: 9,
    module: "Archivos, streams y servidores",
    objective: "procesar archivos enormes con streams y `pipeline`, leerlos línea a línea y explicar qué es la backpressure.",
    blocks: [
      {
        type: "p",
        text: "Tu jefe te pasa el archivo de ventas del año: un CSV de 5 GB. Lo lees con `readFile` para sumar el total y el proceso muere con un error de memoria. Tu servidor tiene 1 GB. No necesitas el archivo entero a la vez: solo ir sumando línea por línea.",
      },
      {
        type: "term",
        term: "Stream",
        definition: "un flujo de datos que se procesa de a trozos a medida que llega, sin cargarlo entero en memoria. Un archivo, el cuerpo de un pedido HTTP o una descarga pueden ser streams.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Llenar una pileta con baldes exige cargar toda el agua de una vez. Un stream es una manguera: el agua pasa de a poco y tú solo sostienes la parte que está pasando ahora. No importa si son 100 litros o 100.000: la manguera pesa lo mismo.",
      },
      { type: "h2", text: "Cuatro tipos y una tubería" },
      {
        type: "list",
        items: [
          "**Readable**: de donde salen datos. Un archivo leído, el cuerpo de un pedido.",
          "**Writable**: a donde van datos. Un archivo escrito, la respuesta HTTP.",
          "**Transform**: los transforma en el camino, como comprimir con `zlib` o cifrar.",
          "**Duplex**: lee y escribe a la vez, como una conexión de red.",
        ],
      },
      {
        type: "diagram",
        caption: "Cada etapa trabaja con un trozo por vez; nunca está el archivo entero en memoria.",
        layout: "flow",
        nodes: [
          { label: "ventas.csv", sub: "5 GB en disco" },
          { label: "Readable", sub: "lee trozos chicos" },
          { label: "Transform", sub: "comprime con gzip", highlight: true },
          { label: "Writable", sub: "escribe ventas.csv.gz" },
        ],
      },
      {
        type: "code",
        lang: "js",
        code: `import { createReadStream, createWriteStream } from "node:fs";
import { createGzip } from "node:zlib";
import { pipeline } from "node:stream/promises";

await pipeline(
  createReadStream("ventas.csv"),
  createGzip(),
  createWriteStream("ventas.csv.gz"),
);
console.log("Comprimido sin cargar el archivo en memoria");`,
        caption: "`pipeline` conecta las etapas, espera a que terminen y propaga cualquier error.",
      },
      {
        type: "term",
        term: "pipeline",
        definition: "la función de Node que conecta varios streams en cadena. Si una etapa falla, cierra todas y te devuelve el error en un solo lugar.",
      },
      {
        type: "check",
        question: "¿Por qué conviene `pipeline` en lugar de encadenar `.pipe()` a mano?",
        options: [
          "Porque `pipeline` comprime más rápido: procesa los trozos en paralelo en lugar de uno detrás de otro.",
          "Porque si una etapa falla, `pipeline` cierra todas y te da el error; con `.pipe()` puede quedar sin manejar.",
          "Porque `.pipe()` ya no existe en las versiones actuales de Node y lanza un error al llamarlo.",
        ],
        answer: 1,
        explanation: "`.pipe()` sigue existiendo, pero no propaga errores entre etapas: tienes que escuchar `error` en cada una o arriesgas fugas. `pipeline` resuelve eso y además se puede esperar con `await`.",
      },
      { type: "h2", text: "Backpressure: no inundar al más lento" },
      {
        type: "p",
        text: "Leer del disco suele ser más rápido que escribir en una red lenta. Si el origen produce sin parar y el destino no da abasto, los trozos se acumulan en memoria y volvemos al problema inicial. Es como un embudo: si echas agua más rápido de lo que baja, rebalsa. Los streams lo evitan con un mecanismo de freno.",
      },
      {
        type: "term",
        term: "Backpressure (contrapresión)",
        definition: "la señal que manda el destino cuando está lleno para que el origen pause. Cuando el destino se vacía, avisa y el origen retoma.",
      },
      {
        type: "p",
        text: "Cada Writable tiene un pequeño depósito interno. Cuando llamas a `write(trozo)` y ese depósito se llenó, `write` devuelve `false`: es la señal para dejar de escribir hasta que el stream emita `drain`. `pipeline` respeta esa señal por ti; si escribes a mano, eres tú quien debe respetarla.",
      },
      { type: "h2", text: "Línea por línea" },
      {
        type: "code",
        lang: "js",
        code: `import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";

const lineas = createInterface({ input: createReadStream("ventas.csv"), crlfDelay: Infinity });
let total = 0;
for await (const linea of lineas) {
  const [, monto] = linea.split(",");
  total += Number(monto) || 0;
}
console.log("Total del año:", total);`,
        caption: "`readline` arma las líneas completas aunque lleguen partidas entre trozos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un trozo puede cortar una línea por la mitad, o un salto `\\r\\n` entre dos trozos, o incluso una letra con tilde, que ocupa varios bytes. No conviertas cada trozo a texto por separado ni hagas `split(\"\\n\")` por trozo: usa `readline` o un parser que guarde lo que quedó pendiente.",
      },
      {
        type: "try",
        prompt: "Llegan dos trozos: `\"ana,10\\nbe\"` y `\"to,20\\n\"`. Si haces `split(\"\\n\")` en cada uno por separado, ¿qué líneas obtienes? ¿Cuáles deberías obtener?",
        answer: "Por separado obtienes `ana,10`, `be` y luego `to,20`: «beto» quedó partido en dos líneas falsas. Lo correcto es `ana,10` y `beto,20`: hay que guardar `be` hasta que llegue el siguiente trozo y unirlo antes de cortar.",
      },
      {
        type: "check",
        question: "Tu API permite descargar facturas en PDF de hasta 200 MB. Hoy hace `res.end(await readFile(ruta))`. Con diez descargas a la vez, el servidor se queda sin memoria. ¿Qué cambias?",
        options: [
          "Aumentar la memoria del servidor a 4 GB, para que entren las diez facturas a la vez sin problema.",
          "`await pipeline(createReadStream(ruta), res)`, para enviar el archivo de a trozos.",
          "Comprimir el PDF antes de leerlo con `readFile`.",
        ],
        answer: 1,
        explanation: "Con `readFile`, cada descarga carga 200 MB en memoria. Con un stream, cada descarga ocupa solo unos trozos, y la backpressure frena la lectura si el cliente descarga lento.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El último ejemplo ya usó `res`, la respuesta de un servidor HTTP, que también es un stream. En la próxima lección construyes tu propio servidor con el módulo `node:http`, sin frameworks.",
      },
    ],
    keyTakeaways: [
      "Un stream procesa datos de a trozos con memoria casi constante, sin importar el tamaño total.",
      "Conecta streams con `pipeline` de `node:stream/promises`: propaga errores y cierra todo.",
      "La backpressure frena al origen cuando el destino se llena: `write` devuelve `false` y luego llega `drain`.",
      "Para leer línea por línea usa `readline`: los trozos pueden partir líneas y caracteres.",
      "Si el tamaño de los datos depende del usuario, trátalos como stream desde el principio.",
    ],
    practice: ["nodejs-parser-de-lineas-por-trozos"],
  },
  {
    slug: "nodejs-servidor-http-nativo",
    title: "Tu primer servidor HTTP",
    summary: "Crea un servidor con node:http que enruta pedidos, lee JSON con un límite de tamaño, responde con el código de estado correcto y no filtra errores.",
    skillId: "nodejs",
    level: "intermedio",
    minutes: 9,
    module: "Archivos, streams y servidores",
    objective: "crear un servidor con `node:http` que lee JSON, limita el tamaño del cuerpo y responde con el código de estado correcto.",
    blocks: [
      {
        type: "p",
        text: "Tu app de tareas necesita un backend: el celular pide la lista, el usuario agrega una tarea nueva y el servidor la guarda. Podrías instalar un framework ya mismo, pero antes vale la pena ver qué hay debajo. Así entiendes qué hacen por ti y puedes depurar cuando algo falla.",
      },
      {
        type: "term",
        term: "Servidor HTTP",
        definition: "un programa que escucha en un puerto y responde pedidos web. Cada pedido trae un método (`GET`, `POST`…), una ruta (`/tareas`) y a veces un cuerpo con datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el mostrador de una farmacia. Llega una persona con una receta (el pedido): qué quiere y, a veces, datos extra. El farmacéutico la lee y le entrega algo (la respuesta) con una etiqueta que dice cómo salió: «listo», «no lo tenemos», «receta ilegible». Esa etiqueta es el código de estado.",
      },
      { type: "h2", text: "Responder un pedido" },
      {
        type: "code",
        lang: "js",
        code: `import { createServer } from "node:http";
const tareas = [{ id: 1, titulo: "Aprender Node" }];

function enviarJson(res, status, datos) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(datos));
}

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  if (req.method === "GET" && pathname === "/tareas") return enviarJson(res, 200, tareas);
  enviarJson(res, 404, { error: "No encontrado" });
});
server.listen(3000, () => console.log("http://localhost:3000"));`,
        caption: "La función de `createServer` se ejecuta una vez por cada pedido que llega.",
      },
      {
        type: "term",
        term: "req y res",
        definition: "los dos objetos que recibe tu función: `req` es el pedido (método, ruta, cabeceras y cuerpo) y `res` es la respuesta que vas armando y enviando.",
      },
      {
        type: "p",
        text: "`writeHead` fija el código de estado y las cabeceras; `res.end` envía el contenido y cierra la respuesta. Si nunca llamas a `res.end`, el cliente queda esperando hasta que alguien se canse. La URL se arma con una base fija solo para poder leer la ruta y los parámetros con `URL`.",
      },
      {
        type: "check",
        question: "Agregas una ruta nueva y te olvidas de llamar a `res.end` en un caso. ¿Qué ve el usuario?",
        options: [
          "Un error 500 inmediato, porque Node detecta que la respuesta nunca se cerró.",
          "La página queda cargando hasta que algún timeout corta la conexión.",
          "Node envía una respuesta vacía con código 200 automáticamente al terminar la función.",
        ],
        answer: 1,
        explanation: "Node no adivina que terminaste: la respuesta queda abierta. El cliente espera hasta que el navegador o un timeout del servidor la cierre. Cada camino de tu código debe terminar en `res.end`.",
      },
      { type: "h2", text: "Leer el cuerpo sin abrir la puerta a abusos" },
      {
        type: "p",
        text: "`req` es un stream: el cuerpo de un `POST` llega en trozos. Hay que juntarlos, pero con un tope. Si no, alguien puede mandarte 2 GB de basura y llenar tu memoria. Y el JSON puede venir mal escrito, así que el `parse` va protegido.",
      },
      {
        type: "code",
        lang: "js",
        code: `const MAX = 1_000_000; // 1 MB
async function leerJson(req) {
  const trozos = [];
  let tam = 0;
  for await (const trozo of req) {
    tam += trozo.length;
    if (tam > MAX) throw Object.assign(new Error("Cuerpo muy grande"), { status: 413 });
    trozos.push(trozo);
  }
  try {
    return JSON.parse(Buffer.concat(trozos).toString("utf8"));
  } catch {
    throw Object.assign(new Error("JSON inválido"), { status: 400 });
  }
}`,
      },
      {
        type: "p",
        text: "En la ruta `POST /tareas` llamas a `leerJson(req)`, validas que `titulo` sea un texto no vacío (si no, respondes 422), agregas la tarea y respondes 201. Todo dentro de un `try/catch`: los errores con `status` se devuelven con su código; cualquier otro, como un 500 genérico «Error interno».",
      },
      {
        type: "term",
        term: "Código de estado",
        definition: "el número que acompaña cada respuesta HTTP para decir cómo salió: los 2xx son éxito, los 4xx son errores del cliente y los 5xx, errores del servidor.",
      },
      {
        type: "compare",
        caption: "Los códigos que cubren casi todos los casos de una API",
        columns: ["Significa", "Ejemplo"],
        rows: [
          { label: "200 / 201", values: ["Bien / creado", "Lista de tareas / tarea nueva"] },
          { label: "400 / 422", values: ["Pedido mal formado / datos inválidos", "JSON roto / título vacío"] },
          { label: "404", values: ["No existe", "`/tareas/999`"] },
          { label: "413", values: ["Cuerpo demasiado grande", "Más de 1 MB"] },
          { label: "500", values: ["Falló el servidor", "Un bug en tu código"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca envíes al cliente el mensaje ni la traza de un error inesperado: puede revelar rutas, consultas SQL o datos internos. Regístralo en tus logs y responde un 500 genérico. Y no armes enlaces con la cabecera `Host` del pedido: la controla el cliente.",
      },
      {
        type: "try",
        prompt: "Un cliente manda `POST /tareas` con el cuerpo `{\"titulo\": \"\"}`. Recorre el código mentalmente: ¿qué función se ejecuta, qué valida y qué código de estado responde?",
        answer: "`leerJson` junta el cuerpo (es chico) y lo parsea sin error: `{ titulo: \"\" }`. La validación detecta que el título está vacío y responde 422 con un mensaje claro. No es 400, porque el JSON está bien formado; el problema son los datos.",
      },
      {
        type: "check",
        question: "Tu función de `createServer` es `async` y no tiene `try/catch`. Un pedido manda JSON roto y `leerJson` lanza. ¿Qué pasa?",
        options: [
          "Node responde 400 automáticamente, porque detecta que el cuerpo del pedido no es JSON válido.",
          "La promesa del manejador se rechaza sin que nadie la maneje: el cliente queda colgado o el proceso termina.",
          "El error se ignora en silencio y el servidor pasa a procesar el siguiente pedido sin problemas.",
        ],
        answer: 1,
        explanation: "`node:http` no espera ni maneja la promesa que devuelve tu función. El rechazo queda sin manejar y, como viste, eso termina el proceso. Por eso el manejador necesita su `try/catch` que responda con el código adecuado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Funciona, pero imagina 40 rutas con `if` encadenados, cada una leyendo y validando a mano. En la próxima lección ves qué resuelve un framework, cómo organizar la API en capas y qué timeouts ajustar en producción.",
      },
    ],
    keyTakeaways: [
      "`createServer` ejecuta tu función por cada pedido; `req` es el pedido y `res`, la respuesta.",
      "Cada camino del código debe terminar en `res.end`, o el cliente queda esperando.",
      "Lee el cuerpo con un límite de tamaño y protege el `JSON.parse`.",
      "Responde con códigos precisos y nunca envíes al cliente los detalles de un error interno.",
    ],
  },
  {
    slug: "nodejs-de-servidor-a-api",
    title: "De servidor a API: frameworks, capas y timeouts",
    summary: "Elige un framework para tu API, separa rutas, servicios y repositorios, centraliza errores y ajusta los timeouts de Node detrás de un balanceador.",
    skillId: "nodejs",
    level: "intermedio",
    minutes: 8,
    module: "Archivos, streams y servidores",
    objective: "elegir un framework, separar rutas, servicios y repositorios, y ajustar los timeouts del servidor detrás de un balanceador.",
    blocks: [
      {
        type: "p",
        text: "Tu servidor creció a 40 rutas. Cada una repite lo mismo: leer el cuerpo, validar, manejar errores, responder JSON. Y la regla «el descuento no puede superar el 50%» está copiada en tres lugares distintos, con valores distintos. Necesitas dos cosas: una herramienta que haga lo repetitivo y un orden para tu código.",
      },
      {
        type: "term",
        term: "Framework web",
        definition: "una librería que resuelve lo repetitivo de un servidor: enrutar por método y ruta, leer el cuerpo, encadenar pasos comunes y manejar errores.",
      },
      {
        type: "term",
        term: "Middleware",
        definition: "una función que se ejecuta antes (o después) de tus rutas para hacer algo común a muchas: leer JSON, verificar la sesión, registrar el pedido.",
      },
      {
        type: "compare",
        caption: "Los frameworks más usados en Node a fines de 2026",
        columns: ["En qué se destaca", "Buena elección si…"],
        rows: [
          { label: "Express", values: ["El clásico; ecosistema enorme", "Quieres lo más conocido (tiene su propia ruta en Forja)"] },
          { label: "Fastify", values: ["Rendimiento y validación con esquemas", "Te importa la velocidad y validar todo"] },
          { label: "Hono", values: ["Liviano, basado en APIs web estándar", "Quieres correr en Node, Bun, Deno o edge"] },
          { label: "NestJS", values: ["Estructura con módulos e inyección de dependencias", "Es un equipo grande que quiere convenciones fuertes"] },
        ],
      },
      { type: "h2", text: "La misma API con un framework" },
      {
        type: "code",
        lang: "js",
        code: `import express from "express";
import { crearTarea, listarTareas } from "./servicios/tareas.js";

const app = express();
app.use(express.json({ limit: "1mb" })); // middleware: lee el JSON con tope

app.get("/tareas", async (req, res) => res.json(await listarTareas()));
app.post("/tareas", async (req, res) => res.status(201).json(await crearTarea(req.body)));

app.use((err, req, res, next) => { // manejador de errores: uno para toda la app
  if (err.status && err.status < 500) return res.status(err.status).json({ error: err.message });
  console.error(err); // a tus logs, nunca al cliente
  res.status(500).json({ error: "Error interno" });
});
app.listen(3000);`,
        caption: "Express 5 pasa al manejador de errores lo que lancen las rutas `async`.",
      },
      {
        type: "p",
        text: "`express.json` reemplaza tu `leerJson`, con límite incluido. Cada ruta es una línea. Y el manejador de errores, la función de cuatro parámetros al final, centraliza la regla que antes repetías: errores conocidos con su código, todo lo demás como 500 sin detalles.",
      },
      {
        type: "check",
        question: "Agregas 20 rutas nuevas. ¿Dónde pones el código que convierte errores en respuestas HTTP?",
        options: [
          "Un `try/catch` copiado en cada ruta, para que cada una decida su propio formato de error.",
          "Un único manejador de errores al final de la app, para que todas las rutas respondan igual.",
          "En el cliente, que recibe la excepción tal cual y decide qué mensaje mostrarle al usuario.",
        ],
        answer: 1,
        explanation: "Un manejador central garantiza el mismo formato de error en toda la API y evita olvidos. Las rutas solo lanzan errores; quien decide cómo responder es un único lugar.",
      },
      { type: "h2", text: "Ordenar el código en capas" },
      {
        type: "diagram",
        caption: "Cada capa habla solo con la siguiente. La regla de negocio vive en un solo lugar: el servicio.",
        layout: "flow",
        nodes: [
          { label: "Ruta", sub: "traduce HTTP a una llamada" },
          { label: "Servicio", sub: "reglas del negocio", highlight: true },
          { label: "Repositorio", sub: "habla con la base de datos" },
          { label: "Base de datos" },
        ],
      },
      {
        type: "p",
        text: "La **ruta** lee el pedido y responde, sin decidir nada del negocio. El **servicio** aplica las reglas, como el tope de descuento. El **repositorio** guarda y busca datos. Así puedes probar las reglas sin levantar un servidor y cambiar de base de datos sin tocar las rutas.",
      },
      { type: "h2", text: "Los timeouts que importan en producción" },
      {
        type: "term",
        term: "Keep-alive",
        definition: "mantener abierta una conexión después de una respuesta para reutilizarla en el pedido siguiente, en lugar de abrir una nueva cada vez.",
      },
      {
        type: "p",
        text: "Node trae defensas contra clientes que abren conexiones y no terminan de mandar el pedido: `server.headersTimeout` y `server.requestTimeout`. Y `server.keepAliveTimeout` decide cuánto espera una conexión inactiva antes de cerrarla. Por defecto son unos pocos segundos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si tu API está detrás de un balanceador, `keepAliveTimeout` debe ser **mayor** que el tiempo que el balanceador mantiene conexiones inactivas. Si Node cierra primero, el balanceador manda un pedido por una conexión que ya no existe y el usuario ve un error 502 de vez en cuando, sin patrón aparente.",
      },
      {
        type: "try",
        prompt: "La regla «el descuento no puede superar el 50%» está en tres rutas. ¿A qué capa la mueves y qué ganas al hacerlo?",
        answer: "Al servicio, por ejemplo en `aplicarDescuento` dentro de `servicios/precios.js`. Las tres rutas llaman a esa función. Ganas un único lugar para cambiar la regla y puedes probarla con un test unitario sin HTTP ni base de datos.",
      },
      {
        type: "check",
        question: "Tu API en Node, detrás de un balanceador que mantiene conexiones inactivas 60 s, da errores 502 esporádicos. `keepAliveTimeout` está en el valor por defecto. ¿Qué ajustas?",
        options: [
          "Bajar el tiempo del balanceador a 1 s.",
          "Subir `server.keepAliveTimeout` por encima de 60 s, por ejemplo a 65 s.",
          "Desactivar el balanceador y exponer Node directamente, para que no haya conexiones intermedias.",
        ],
        answer: 1,
        explanation: "Node cierra las conexiones inactivas mucho antes que el balanceador, que sigue usándolas y recibe un cierre inesperado. Con un `keepAliveTimeout` mayor que el del balanceador, quien cierra primero es siempre el balanceador.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya tiene forma. Pero hoy la URL de la base de datos y el puerto están escritos en el código. En la próxima lección los mueves a variables de entorno, validadas al arrancar.",
      },
    ],
    keyTakeaways: [
      "Un framework resuelve enrutado, lectura del cuerpo, middleware y manejo de errores.",
      "Centraliza los errores en un único manejador que no filtre detalles internos.",
      "Separa rutas, servicios y repositorios: las reglas del negocio viven en el servicio.",
      "Detrás de un balanceador, `keepAliveTimeout` debe superar su tiempo de conexiones inactivas.",
    ],
  },
];

export default lessons;
