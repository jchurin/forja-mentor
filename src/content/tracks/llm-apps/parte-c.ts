import type { Lesson } from "../../types";

/** LLMs en aplicaciones — parte C: en producción. */
const lessons: Lesson[] = [
  {
    slug: "llm-apps-errores-reintentos-y-limites",
    title: "Errores, reintentos y límites de uso",
    summary: "Qué errores devuelve una API de modelos, cuáles conviene reintentar, cómo esperar entre intentos y cómo convivir con los límites de uso del proveedor.",
    skillId: "llm-apps",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "decidir qué errores de la API reintentar, cuánto esperar entre intentos y cuándo rendirse con un plan B.",
    blocks: [
      {
        type: "p",
        text: "Es el lunes de ofertas y tu tienda recibe el triple de visitas. Las llamadas al modelo empiezan a fallar con 429 y algunas con 529 o 503. Tu código reintenta todas al instante, en bucle, y empeora las cosas: más pedidos, más rechazos. Los errores de una API de modelos se manejan con estrategia, no con insistencia.",
      },
      { type: "h2", text: "No todos los errores son iguales" },
      {
        type: "compare",
        caption: "Errores típicos y qué hacer (los códigos exactos varían un poco entre proveedores)",
        columns: ["Significado", "¿Reintentar?"],
        rows: [
          { label: "400", values: ["Pedido mal armado o demasiado largo", "No: corrige el pedido"] },
          { label: "401 / 403", values: ["Clave inválida o sin permiso", "No: revisa la clave"] },
          { label: "429", values: ["Superaste tu límite de uso", "Sí, después de esperar"] },
          { label: "500 / 503 / sobrecarga", values: ["Problema temporal del proveedor", "Sí, con espera creciente"] },
          { label: "Timeout", values: ["No hubo respuesta a tiempo", "Sí, con cuidado si hay efectos"] },
        ],
      },
      {
        type: "term",
        term: "Error transitorio",
        definition: "un error que no depende de tu pedido sino del momento: el servidor está saturado o hubo un problema de red. Si esperas y vuelves a intentar, probablemente funcione.",
      },
      {
        type: "check",
        question: "Una llamada falla con 400 porque el prompt supera la ventana de contexto. ¿Qué hace tu código?",
        options: [
          "Reintenta tres veces con espera creciente, porque los errores de la API suelen ser pasajeros.",
          "No reintenta: el mismo pedido va a fallar igual; recorta la entrada o informa el error.",
          "Cambia la clave de API por otra de la misma cuenta, que tiene una ventana más grande.",
        ],
        answer: 1,
        explanation: "Los errores 4xx (salvo 429 y algún timeout) dicen que el problema está en tu pedido. Reintentarlo idéntico solo gasta tiempo. Hay que cambiar el pedido.",
      },
      { type: "h2", text: "Cómo esperar entre intentos" },
      {
        type: "term",
        term: "Espera exponencial (backoff)",
        definition: "una estrategia de reintentos en la que cada espera es el doble de la anterior (por ejemplo 1, 2, 4, 8 segundos), con un máximo, para no saturar a un servidor que ya está en problemas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en llamar a un local que da ocupado. Si marcas otra vez cada segundo, solo sumas a la saturación. Lo sensato es esperar un poco, luego un poco más, y si el local te dice «vuelve en 10 minutos», hacerle caso. Y si mucha gente vuelve a llamar exactamente al mismo tiempo, vuelve a dar ocupado: por eso conviene variar un poco la espera.",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Reintentos con espera exponencial, azar y respeto de retry-after",
        code: `const REINTENTABLES = new Set([408, 429, 500, 502, 503, 504, 529]);

async function llamarConReintentos(pedir: () => Promise<Response>, max = 3) {
  for (let intento = 0; ; intento++) {
    const res = await pedir();
    if (res.ok || !REINTENTABLES.has(res.status) || intento === max) return res;
    const retryAfter = Number(res.headers.get("retry-after")) * 1000;
    const base = Math.min(30_000, 1000 * 2 ** intento);
    const espera = retryAfter || base / 2 + Math.random() * (base / 2); // azar: no reintentar todos juntos
    await new Promise((r) => setTimeout(r, espera));
  }
}`,
      },
      {
        type: "p",
        text: "La función reintenta solo códigos transitorios y como máximo `max` veces. Si el proveedor envía el encabezado `retry-after`, que indica cuántos segundos esperar, lo respeta. Si no, usa una espera exponencial con tope y una parte al azar. Los SDK oficiales suelen traer reintentos incorporados: configúralos en lugar de duplicarlos.",
      },
      { type: "h2", text: "Límites de uso y plan B" },
      {
        type: "p",
        text: "Los proveedores limitan cuánto puedes usar por minuto, en pedidos y también en tokens. Los límites dependen de tu cuenta y se ven en el panel. Si tu app los alcanza seguido, los reintentos no alcanzan: necesitas encolar trabajo que no es urgente, reducir tokens o pedir un aumento.",
      },
      {
        type: "list",
        items: [
          "**Timeout propio:** no dejes un pedido colgado indefinidamente.",
          "**Cola:** las tareas que no son para ya (resúmenes, clasificaciones) pueden esperar su turno.",
          "**Plan B:** un modelo alternativo, una respuesta guardada o la función desactivada con un mensaje claro.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado al reintentar llamadas con herramientas que cambian datos. Si el timeout llegó después de que tu código canceló un pedido, reintentar podría cancelarlo dos veces o reembolsar dos veces. Usa una clave de operación única para que repetir la acción no tenga efecto doble.",
      },
      {
        type: "try",
        prompt: "El asistente del chat falla con 503 después de tres reintentos. ¿Qué le muestras al usuario y qué haces en el backend?",
        answer: "Al usuario: un mensaje honesto y útil, como «El asistente no está disponible en este momento. Puedes intentar en unos minutos o escribir a soporte», sin detalles técnicos. En el backend: registrar el error con el modelo y el código, y, si los errores se repiten, activar el plan B (otro modelo o desactivar la función) y alertar al equipo.",
      },
      {
        type: "check",
        question: "Mil usuarios reciben un 429 al mismo tiempo y tu código reintenta exactamente a los 2 segundos para todos. ¿Qué pasa?",
        options: [
          "Funciona, porque 2 segundos es suficiente para que el proveedor libere capacidad para todos.",
          "Los mil pedidos vuelven a llegar juntos y seguramente fallen de nuevo: falta variar la espera al azar.",
          "El proveedor aumenta tu límite automáticamente al ver tantos pedidos seguidos de tu cuenta.",
        ],
        answer: 1,
        explanation: "Si todos esperan lo mismo, el pico se repite. Agregar azar a la espera reparte los reintentos en el tiempo, y respetar `retry-after` evita insistir antes de tiempo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los límites de uso miden tokens, y muchas de tus llamadas repiten el mismo prompt largo. En la próxima lección vas a ver cómo los proveedores pueden reutilizar esa parte repetida: la caché de prompts.",
      },
    ],
    keyTakeaways: [
      "Reintenta solo errores transitorios (429, 5xx, sobrecarga, timeouts); los demás se corrigen.",
      "Espera de forma exponencial, con tope, un poco de azar y respetando `retry-after`.",
      "Si alcanzas los límites de uso seguido, encola trabajo, reduce tokens o pide más capacidad.",
      "Ten un plan B y evita efectos dobles al reintentar acciones que cambian datos.",
    ],
    practice: ["llm-apps-reintentos-con-espera"],
  },
  {
    slug: "llm-apps-cache-de-prompts",
    title: "Caché de prompts",
    summary: "Cómo los proveedores reutilizan la parte repetida de tus prompts para cobrar menos y responder antes, y cómo ordenar el prompt para aprovecharlo.",
    skillId: "llm-apps",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "ordenar un prompt para que su parte fija se reutilice en la caché del proveedor y comprobar si se está usando.",
    blocks: [
      {
        type: "p",
        text: "Tu asistente de soporte envía en cada pedido un mensaje de sistema largo: reglas, políticas de devolución, ejemplos y la descripción de cinco herramientas. Esa parte es idéntica en todas las conversaciones; solo cambian las últimas líneas. Aun así, el modelo la procesa y la cobra completa cada vez. Ahí entra la caché de prompts.",
      },
      {
        type: "term",
        term: "Caché de prompts",
        definition: "una función del proveedor que guarda por un tiempo el procesamiento del comienzo de un prompt. Si el próximo pedido empieza exactamente igual, reutiliza ese trabajo y cobra esos tokens con descuento.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un profesor que da la misma clase introductoria a varios grupos seguidos. Si los grupos llegan con poco tiempo de diferencia, el pizarrón todavía está escrito y solo agrega lo nuevo de cada grupo. Si pasa mucho tiempo, alguien lo borra y hay que escribirlo de nuevo. Y si cambias una línea del principio, todo lo que sigue se reescribe.",
      },
      { type: "h2", text: "La regla: lo fijo primero, lo variable al final" },
      {
        type: "term",
        term: "Prefijo",
        definition: "el comienzo de un texto. La caché funciona por prefijo: reutiliza desde el primer token hasta el primer punto donde dos pedidos difieren.",
      },
      {
        type: "p",
        text: "Como la caché compara desde el principio, un solo token distinto al comienzo invalida todo lo que viene después. Por eso el orden importa: primero las herramientas y el sistema fijos, después los ejemplos fijos, y al final lo que cambia en cada pedido, como la fecha, el nombre del usuario o la pregunta.",
      },
      {
        type: "diagram",
        caption: "La parte fija va primero y se reutiliza; lo que cambia en cada pedido va al final.",
        layout: "nested",
        root: {
          label: "Pedido al modelo",
          children: [
            { label: "Herramientas y sistema", sub: "fijos: se reutilizan", highlight: true },
            { label: "Ejemplos", sub: "fijos: se reutilizan", highlight: true },
            { label: "Historial y pregunta", sub: "cambian en cada pedido" },
          ],
        },
      },
      {
        type: "check",
        question: "Tu mensaje de sistema empieza con «Hoy es 14/03/2027, 10:42:31». La caché casi nunca se usa. ¿Por qué?",
        options: [
          "Porque la caché no funciona con fechas y descarta cualquier mensaje que tenga números.",
          "Porque la hora cambia en cada pedido y está al principio: el prefijo nunca coincide.",
          "Porque el mensaje de sistema no se puede cachear; solo se cachean los mensajes del usuario.",
        ],
        answer: 1,
        explanation: "La caché reutiliza el prefijo idéntico. Un dato que cambia en cada pedido, al principio, rompe la coincidencia desde el primer token. Mueve la fecha al final, o usa solo la fecha sin hora.",
      },
      { type: "h2", text: "Cómo se activa y cuánto ahorra" },
      {
        type: "p",
        text: "Depende del proveedor. Algunos cachean automáticamente cuando el prompt supera cierto tamaño; otros te piden marcar hasta dónde cachear. La lectura desde la caché suele costar una fracción del precio normal, pero en algunos casos escribir en la caché cuesta algo más. La caché dura poco, del orden de minutos, salvo que pagues por más tiempo.",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Marcar el final de la parte fija y medir la caché (campos ilustrativos)",
        code: `const body = {
  model: "nombre-del-modelo",
  system: [{ type: "text", text: REGLAS_Y_EJEMPLOS, cache_control: { type: "ephemeral" } }],
  tools: HERRAMIENTAS,                 // también deben ser idénticas y en el mismo orden
  messages: historial,                 // lo variable, al final
};
const data = await (await fetch(URL_API, { method: "POST", headers, body: JSON.stringify(body) })).json();
console.log(data.usage);               // muestra tokens leídos de caché y escritos en caché`,
      },
      {
        type: "p",
        text: "Aquí el bloque de sistema lleva una marca de caché (`cache_control`), como piden algunos proveedores: significa «guarda hasta aquí». Con caché automática no hace falta la marca, pero el orden importa igual. La única forma de saber si funciona es mirar el uso: las respuestas informan cuántos tokens vinieron de la caché.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No confundas esta caché con guardar respuestas. La caché de prompts abarata y acelera procesar la entrada, pero el modelo genera una respuesta nueva cada vez. Si la respuesta puede ser la misma (como el resumen de un producto), guardarla en tu base es mucho más barato.",
      },
      {
        type: "try",
        prompt: "Revisas tus logs y ves que los tokens leídos de caché son siempre cero. Enumera tres causas posibles para investigar.",
        answer: "Algunas: 1) Algo variable al principio del prompt (fecha, id de usuario, un número al azar). 2) Las herramientas cambian de orden entre pedidos o se serializan distinto. 3) El prompt fijo es más corto que el mínimo que cachea el proveedor. 4) Los pedidos están muy separados en el tiempo y la caché expiró. 5) El proveedor requiere marcarla y no lo hiciste.",
      },
      {
        type: "check",
        question: "¿En cuál de estos casos la caché de prompts ahorra más?",
        options: [
          "Un chat con un sistema largo y fijo, con muchos mensajes por minuto.",
          "Una tarea nocturna que hace un pedido corto y distinto por día.",
          "Pedidos cortos donde cada uno tiene un texto completamente distinto.",
        ],
        answer: 0,
        explanation: "La caché brilla con una parte fija grande que se repite seguido, antes de que expire. Pedidos poco frecuentes o sin partes comunes no aprovechan nada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Costo y latencia dependen mucho del modelo que elijas. En la próxima lección vas a ver cómo elegir modelo con datos y no por moda.",
      },
    ],
    keyTakeaways: [
      "La caché de prompts reutiliza el prefijo idéntico de tus pedidos: más barato y más rápido.",
      "Pon lo fijo primero (herramientas, sistema, ejemplos) y lo variable al final.",
      "Cada proveedor la activa distinto y dura poco; verifica en el uso cuántos tokens vinieron de caché.",
      "No reemplaza a guardar respuestas cuando la respuesta puede reutilizarse.",
    ],
  },
  {
    slug: "llm-apps-elegir-modelo",
    title: "Elegir modelo: calidad, costo y latencia",
    summary: "Cómo elegir el modelo para cada tarea con un conjunto de casos de prueba, equilibrando calidad, costo y latencia, y qué hacer cuando cambian las versiones.",
    skillId: "llm-apps",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "elegir un modelo para una tarea comparando candidatos con casos de prueba propios y criterios de calidad, costo y latencia.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo usa el modelo más potente del proveedor para todo: el chat de soporte, clasificar reclamos y extraer datos de facturas. Funciona, pero la factura crece y el chat se siente lento. Alguien sugiere «pasar todo al modelo más barato». Ninguna de las dos opciones es una decisión: es una apuesta.",
      },
      { type: "h2", text: "El triángulo: calidad, costo y latencia" },
      {
        type: "p",
        text: "Los proveedores suelen ofrecer familias de modelos: grandes y más capaces, medianos y livianos. Los grandes razonan mejor en tareas difíciles; los livianos son más baratos y rápidos. Algunos modelos, además, pueden «pensar» antes de responder: mejoran en problemas complejos a cambio de más tokens y más espera.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en contratar para tu empresa. Para revisar contratos complejos contratas a alguien senior; para ordenar el correo, no hace falta. Pagarle a un senior para todo es caro, y darle los contratos a un practicante es riesgoso. Lo sensato es asignar cada tarea al perfil que la resuelve bien al menor costo.",
      },
      {
        type: "compare",
        caption: "Una asignación razonable para la tienda (a confirmar con pruebas)",
        columns: ["Qué importa más", "Punto de partida"],
        rows: [
          { label: "Clasificar reclamos", values: ["Costo y consistencia", "Modelo liviano"] },
          { label: "Chat de soporte", values: ["Latencia y buen trato", "Modelo mediano con streaming"] },
          { label: "Analizar contratos de proveedores", values: ["Calidad", "Modelo grande"] },
        ],
      },
      {
        type: "check",
        question: "Un modelo liviano clasifica tus reclamos con la misma precisión que el grande en tus casos de prueba, a una fracción del costo. ¿Qué haces?",
        options: [
          "Sigues con el grande, porque «siempre es mejor» y la diferencia de costo no justifica el riesgo.",
          "Usas el liviano para esa tarea y mantienes los casos de prueba para vigilar que siga igual.",
          "Usas el liviano para todas las tareas de la empresa, ya que demostró la misma precisión.",
        ],
        answer: 1,
        explanation: "La decisión vale para esa tarea y esos datos. Otra tarea puede necesitar otro modelo. Los casos de prueba te permiten repetir la comparación cuando algo cambie.",
      },
      { type: "h2", text: "Decidir con tus datos, no con rankings" },
      {
        type: "term",
        term: "Benchmark",
        definition: "una prueba estándar con la que se comparan modelos públicamente. Sirve como orientación, pero mide tareas genéricas, no las de tu producto.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Junta entre 30 y 100 casos reales de tu tarea, con la respuesta esperada.",
          "Corre dos o tres modelos candidatos con el mismo prompt.",
          "Mide aciertos, costo por pedido y latencia en cada uno.",
          "Elige el más barato y rápido que cumpla tu mínimo de calidad.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Comparar candidatos sobre tus casos de prueba",
        code: `for (const modelo of ["modelo-liviano", "modelo-mediano"]) {
  let aciertos = 0, costo = 0, ms = 0;
  for (const caso of casos) {
    const t0 = Date.now();
    const r = await clasificar(caso.reclamo, modelo); // devuelve categoría y uso
    ms += Date.now() - t0;
    costo += costoPedido(r.usage, PRECIOS[modelo]);
    if (r.categoria === caso.esperada) aciertos++;
  }
  console.log(modelo, aciertos / casos.length, costo, ms / casos.length);
}`,
      },
      {
        type: "p",
        text: "El bucle corre cada caso con cada modelo y acumula aciertos, costo y tiempo. Con números propios, la conversación del equipo cambia de «me parece» a «este modelo acierta lo mismo por mucho menos». Para tareas sin una única respuesta correcta, como redactar, la medición es más compleja: es tema de la ruta de evals.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los modelos cambian: salen versiones nuevas y las viejas se retiran con fecha. Fija en tu configuración la versión exacta del modelo, no un alias que cambie solo, y antes de migrar vuelve a correr tus casos de prueba. Un modelo «mejor» en general puede empeorar justo tu tarea.",
      },
      {
        type: "try",
        prompt: "Además de calidad, costo y latencia, ¿qué otros dos criterios podrían inclinar la elección de proveedor o modelo en una empresa?",
        answer: "Algunos: dónde se procesan los datos y qué promete el proveedor sobre su uso (privacidad), los límites de uso disponibles para tu cuenta, soporte de funciones que necesitas (salida estructurada, imágenes, herramientas), el tamaño de la ventana de contexto, y si conviene un modelo de pesos abiertos que puedas correr en tu propia infraestructura.",
      },
      {
        type: "check",
        question: "Sale un modelo nuevo que encabeza los benchmarks públicos. ¿Cuál es el paso correcto antes de cambiar tu chat de soporte?",
        options: [
          "Cambiarlo ya, porque si encabeza los benchmarks también va a ser mejor en tu chat.",
          "Esperar a que el modelo actual deje de existir, para no arriesgar algo que ya funciona.",
          "Correrlo sobre tus casos de prueba y comparar calidad, costo y latencia con el actual.",
        ],
        answer: 2,
        explanation: "Un benchmark público mide otras tareas. Tus casos de prueba miden la tuya. Si el nuevo gana en tus datos y en costo o latencia aceptables, migras con evidencia.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Elegir proveedor también es decidir a quién le envías los datos de tus usuarios. En la próxima lección vas a ver qué datos conviene enviar, cuáles no y qué revisar del proveedor.",
      },
    ],
    keyTakeaways: [
      "No hay un modelo mejor para todo: equilibra calidad, costo y latencia por tarea.",
      "Decide con casos de prueba propios; los benchmarks públicos solo orientan.",
      "Elige el modelo más barato y rápido que cumpla tu mínimo de calidad.",
      "Fija la versión del modelo y repite las pruebas antes de migrar.",
    ],
  },
  {
    slug: "llm-apps-privacidad-de-los-datos",
    title: "Privacidad de los datos que envías",
    summary: "Qué datos de tus usuarios llegan al proveedor del modelo, qué revisar en sus condiciones y cómo enviar solo lo necesario sin perder calidad.",
    skillId: "llm-apps",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "decidir qué datos personales enviar a un modelo, cómo minimizarlos y qué condiciones del proveedor revisar.",
    blocks: [
      {
        type: "p",
        text: "Un sistema de turnos médicos usa un modelo para resumir los mensajes de los pacientes antes de que los lea el personal. Funciona muy bien. Pero cada mensaje, con nombre, documento y síntomas, sale de tu servidor hacia otra empresa. ¿Sabes qué hace esa empresa con esos datos, dónde los guarda y por cuánto tiempo?",
      },
      {
        type: "term",
        term: "Datos personales",
        definition: "cualquier información que identifica o permite identificar a una persona: nombre, documento, correo, teléfono, dirección, y también datos sensibles como salud o finanzas.",
      },
      { type: "h2", text: "Lo que envías sale de tu sistema" },
      {
        type: "p",
        text: "Cada llamada a un modelo en la nube es enviar datos a un tercero. Eso no es malo en sí: lo haces también con tu proveedor de correo o de pagos. Pero tiene que ser una decisión consciente, compatible con lo que prometiste a tus usuarios y con las leyes de protección de datos que aplican a tu empresa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en enviar documentos a una gestoría. Antes de mandar todo el expediente, te preguntas qué necesita realmente, si la gestoría es confiable, si firmaste un acuerdo de confidencialidad y si guarda copias. Con un proveedor de modelos, las preguntas son las mismas.",
      },
      {
        type: "list",
        items: [
          "**Uso para entrenamiento:** ¿usa los datos que envías por API para entrenar modelos?",
          "**Retención:** ¿cuánto tiempo guarda pedidos y respuestas, y para qué?",
          "**Ubicación:** ¿en qué países se procesan y almacenan?",
          "**Contrato:** ¿ofrece un acuerdo de procesamiento de datos para empresas?",
        ],
      },
      {
        type: "check",
        question: "Un compañero dice: «la API es privada, así que podemos enviar cualquier dato». ¿Qué falta en ese razonamiento?",
        options: [
          "Nada: si la conexión es HTTPS, los datos están protegidos de punta a punta, también dentro del proveedor.",
          "Que HTTPS protege el viaje, no qué hace el proveedor con los datos: hay que leer sus condiciones y decidir qué enviar.",
          "Que las APIs de modelos nunca guardan nada, así que el único riesgo real es perder la clave de API.",
        ],
        answer: 1,
        explanation: "El cifrado en tránsito evita que alguien en el camino lea los datos. Lo que pasa después depende de las condiciones del proveedor, que cambian entre empresas y planes. Revísalas, no las supongas.",
      },
      { type: "h2", text: "Enviar solo lo necesario" },
      {
        type: "term",
        term: "Minimización de datos",
        definition: "el principio de usar y compartir solo los datos estrictamente necesarios para una tarea, y nada más.",
      },
      {
        type: "p",
        text: "Para resumir síntomas, el modelo no necesita el nombre ni el documento del paciente. Puedes reemplazar esos datos por marcadores antes de enviar y, si hace falta, volver a ponerlos en la respuesta. Muchas veces la calidad no cambia, y el riesgo baja mucho.",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Reemplazar datos identificables antes de enviar (simplificado)",
        code: `function seudonimizar(texto: string) {
  return texto
    .replace(/[\\w.+-]+@[\\w-]+\\.[\\w.]+/g, "[EMAIL]")
    .replace(/\\b\\d{7,8}\\b/g, "[DOCUMENTO]")
    .replace(/\\+?\\d[\\d\\s-]{8,}\\d/g, "[TELEFONO]");
}

const paraElModelo = seudonimizar(mensaje.texto); // el nombre ya lo quitaste del formulario`,
      },
      {
        type: "p",
        text: "Las expresiones regulares cambian correos, números de documento y teléfonos por marcadores. Es una primera barrera, no una garantía: un dato escrito de forma rara se escapa. Para datos sensibles existen herramientas especializadas de detección, y lo más seguro sigue siendo no pedir al usuario datos que no necesitas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No olvides tus propios logs. Si guardas cada prompt y respuesta para depurar, acabas de crear otra base de datos personales, quizás con menos protección que la principal. Define qué se registra, quién lo ve y cuándo se borra.",
      },
      {
        type: "try",
        prompt: "Tu app de finanzas personales quiere que el modelo categorice los gastos del usuario. ¿Qué campos de cada movimiento enviarías y cuáles no?",
        answer: "Enviaría la descripción del comercio y, quizás, el monto. No enviaría el nombre del titular, el número de cuenta o tarjeta, ni el saldo. Con «SUPERMERCADO DÍA 4523» el modelo categoriza igual. Además, informaría al usuario que se usa un servicio de IA para esta función.",
      },
      {
        type: "check",
        question: "Tu empresa procesa datos de salud y el plan del proveedor que usas no ofrece garantías sobre retención ni ubicación. ¿Qué opción es más responsable?",
        options: [
          "Seguir igual mientras nadie se queje, porque cambiar de proveedor lleva meses y retrasa el producto.",
          "Enviar los datos, pero pedirle al modelo en el prompt que los olvide apenas termine de responder.",
          "Revisar con el equipo legal; usar un plan o proveedor con garantías, o un modelo propio, y minimizar lo que envías.",
        ],
        answer: 2,
        explanation: "Pedirle al modelo que «olvide» no cambia lo que el proveedor guarda. Con datos sensibles, la decisión es técnica y legal: condiciones adecuadas, ubicación permitida y la menor cantidad de datos posible.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los datos que envías no siempre son texto: también pueden ser fotos de documentos o de productos. En la próxima lección vas a ver qué pueden hacer los modelos con imágenes.",
      },
    ],
    keyTakeaways: [
      "Llamar a un modelo en la nube es enviar datos a un tercero: decídelo a conciencia.",
      "Revisa del proveedor uso para entrenamiento, retención, ubicación y contrato.",
      "Minimiza: envía solo lo necesario y reemplaza datos identificables por marcadores.",
      "Tus logs de prompts también son datos personales: protégelos y bórralos a tiempo.",
    ],
  },
  {
    slug: "llm-apps-imagenes-y-multimodalidad",
    title: "Imágenes: modelos multimodales",
    summary: "Cómo enviar imágenes a un modelo, para qué sirven en una app real (comprobantes, fotos de productos) y cuáles son sus límites y costos.",
    skillId: "llm-apps",
    level: "intermedio",
    minutes: 6,
    module: "En producción",
    objective: "enviar una imagen a un modelo dentro de un mensaje y decidir si una tarea con imágenes es adecuada para él.",
    blocks: [
      {
        type: "p",
        text: "En una app de gastos compartidos, los usuarios suben fotos de tickets y tienen que escribir el total y el comercio a mano. Es tedioso y se equivocan. Muchos modelos actuales pueden «leer» imágenes: le envías la foto y le pides que extraiga los datos en JSON. ¿Cómo se hace y qué tan confiable es?",
      },
      {
        type: "term",
        term: "Modelo multimodal",
        definition: "un modelo que acepta más de un tipo de entrada, por ejemplo texto e imágenes, y puede razonar sobre ambos en el mismo pedido.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en mandarle a un colega una foto por mensaje y preguntarle «¿cuánto salió esto?». Mira la imagen, encuentra el total y te responde. El modelo hace algo parecido. Pero, como tu colega, si la foto está borrosa o cortada, va a dudar o adivinar.",
      },
      { type: "h2", text: "Cómo se envía una imagen" },
      {
        type: "p",
        text: "La imagen viaja dentro del mensaje del usuario, como un bloque más del contenido, junto al texto. Normalmente se envía codificada en base64 (texto que representa los bytes del archivo) o como una URL que el proveedor descarga. Formatos, tamaños máximos y nombres de campos dependen del proveedor.",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Un mensaje con imagen y texto (forma ilustrativa)",
        code: `const foto = Buffer.from(await archivo.arrayBuffer()).toString("base64");

const messages = [{
  role: "user",
  content: [
    { type: "image", source: { type: "base64", media_type: "image/jpeg", data: foto } },
    { type: "text", text: "Extrae comercio, fecha y total de este ticket. Si no se lee, usa null." },
  ],
}];
// Combínalo con salida estructurada y valida el resultado como siempre.`,
      },
      {
        type: "p",
        text: "El contenido del mensaje deja de ser un texto simple y pasa a ser una lista de bloques: uno de imagen y uno de texto con la instrucción. La instrucción pide `null` cuando un dato no se lee, para que el modelo no invente. El resto, salida estructurada y validación, funciona igual que con texto.",
      },
      {
        type: "check",
        question: "Un ticket llega con el total tapado por un dedo. Tu prompt no dice qué hacer en ese caso. ¿Qué riesgo hay?",
        options: [
          "Ninguno: el modelo siempre detecta que falta información y lo avisa en la respuesta.",
          "Que el modelo devuelva un total plausible pero inventado, como con el texto.",
          "Que la API rechace la imagen por estar incompleta y devuelva un error.",
        ],
        answer: 1,
        explanation: "Las alucinaciones también aparecen con imágenes. Pedir `null` si no se lee y validar (por ejemplo, que el total coincida con la suma de los ítems) reduce mucho el riesgo.",
      },
      { type: "h2", text: "Para qué sirven y dónde fallan" },
      {
        type: "compare",
        caption: "Tareas con imágenes",
        columns: ["Suele funcionar bien", "Conviene desconfiar"],
        rows: [
          { label: "Lectura", values: ["Texto claro de tickets y documentos", "Letra chica, borrosa o manuscrita difícil"] },
          { label: "Descripción", values: ["Describir una foto de producto", "Contar muchos objetos con exactitud"] },
          { label: "Análisis", values: ["Interpretar un gráfico simple", "Medidas y posiciones precisas"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las imágenes consumen tokens, y cuanto más grande es la imagen, más cuesta en general. Reduce la resolución a lo necesario antes de enviar. Y recuerda la lección de privacidad: una foto de un documento tiene muchos datos personales, aunque solo necesites uno.",
      },
      {
        type: "try",
        prompt: "Diseña cómo tu app de gastos usa el modelo con tickets sin que un error termine en una deuda mal cargada.",
        answer: "Una propuesta: el modelo extrae comercio, fecha y total como JSON; tu código valida tipos y que el total sea positivo; la app muestra los datos precargados en el formulario para que el usuario los confirme o corrija antes de guardar. El modelo ahorra escritura, pero la persona confirma.",
      },
      {
        type: "check",
        question: "Para un sistema de inventario que tiene que contar exactamente cuántas cajas hay en una foto de un depósito, ¿qué conclusión es más sensata?",
        options: [
          "El modelo multimodal es ideal: contar objetos en una foto es una tarea simple para él.",
          "No conviene confiar en su conteo exacto sin verificar; mejor un método especializado o revisión humana.",
          "Basta con pedirle en el prompt que cuente con cuidado, caja por caja, y que revise su resultado.",
        ],
        answer: 1,
        explanation: "Contar con exactitud muchos objetos parecidos es una de las debilidades conocidas. Para un inventario, un error no es aceptable sin verificación.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Viste varias veces la misma idea: el modelo propone y la persona confirma. Es la base del diseño de productos con IA, el tema de la última lección de esta ruta.",
      },
    ],
    keyTakeaways: [
      "Los modelos multimodales aceptan imágenes como bloques dentro del mensaje, junto al texto.",
      "Sirven para leer documentos claros y describir fotos; fallan en conteos y medidas precisas.",
      "Las imágenes cuestan tokens: reduce la resolución y piensa en los datos personales que contienen.",
      "Combina extracción, validación y confirmación del usuario.",
    ],
  },
  {
    slug: "llm-apps-disenar-productos-con-ia",
    title: "Diseñar productos con IA",
    summary: "Cómo diseñar una función con IA en la que la gente confíe: expectativas claras, control del usuario y una buena experiencia cuando el modelo falla.",
    skillId: "llm-apps",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "diseñar la experiencia de una función con IA con expectativas claras, control humano y un manejo honesto de los errores.",
    blocks: [
      {
        type: "p",
        text: "Dos apps lanzan un asistente que redacta respuestas a clientes. La primera publica directamente lo que escribe el modelo; a la semana, un cliente recibe una promesa de reembolso que nadie aprobó. La segunda muestra un borrador que la persona edita y envía. Mismo modelo, mismo prompt: la diferencia es el diseño del producto.",
      },
      { type: "h2", text: "Diseñar para el error, no para la demo" },
      {
        type: "p",
        text: "Una demo muestra el caso en que todo sale bien. Un producto tiene que funcionar también cuando el modelo se equivoca, tarda o no está disponible. Como sabes que eso va a pasar, la pregunta de diseño no es «¿y si falla?», sino «¿qué ve y qué puede hacer el usuario cuando falla?».",
      },
      {
        type: "term",
        term: "Humano en el circuito",
        definition: "un diseño en el que una persona revisa, corrige o aprueba lo que propone la IA antes de que tenga efecto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el GPS del auto. Te sugiere una ruta, pero tú manejas: si ves una calle cortada, la ignoras y recalcula. Nadie quiere un GPS que gire el volante solo. Las buenas funciones con IA son así: proponen, y la persona mantiene el control donde importa.",
      },
      {
        type: "compare",
        caption: "Cuánta autonomía darle a la IA según el riesgo",
        columns: ["Riesgo bajo", "Riesgo alto"],
        rows: [
          { label: "Ejemplos", values: ["Sugerir etiquetas, resumir reseñas", "Reembolsos, mensajes legales, salud"] },
          { label: "Diseño", values: ["Se aplica solo, fácil de deshacer", "Borrador que una persona aprueba"] },
          { label: "Si falla", values: ["Molestia menor", "Daño real: dinero, confianza, leyes"] },
        ],
      },
      {
        type: "check",
        question: "Tu app sugiere categorías para gastos con IA. ¿Qué diseño es más adecuado?",
        options: [
          "Aplicar la categoría sugerida y permitir cambiarla con un toque.",
          "Pedir aprobación de un supervisor para cada categoría.",
          "No mostrar que es una sugerencia para que la app parezca más inteligente.",
        ],
        answer: 0,
        explanation: "Es una tarea de bajo riesgo y fácil de deshacer: aplicarla y dejar corregir es cómodo y seguro. La aprobación de un supervisor sería un costo absurdo; ocultar que es una sugerencia daña la confianza.",
      },
      { type: "h2", text: "Expectativas, transparencia y control" },
      {
        type: "list",
        items: [
          "**Di que es IA** y qué hace, en una frase: «borrador generado con IA, revísalo».",
          "**Muestra la fuente** cuando responde con tus datos, para que se pueda verificar.",
          "**Deja editar, deshacer y regenerar**, y pide confirmación antes de acciones con efectos.",
          "**Recoge opiniones** con un gesto simple (útil / no útil) y revísalas.",
        ],
      },
      {
        type: "p",
        text: "Las expectativas importan tanto como la calidad. Si la interfaz presenta al asistente como infalible, cada error se siente como una traición. Si deja claro que propone borradores, el mismo error es una corrección rápida. Tampoco exageres la personalidad: un asistente que dice «estoy seguro» sin estarlo engaña.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Diseña los estados que una demo no muestra: cargando (con streaming o un indicador claro), respuesta parcial cortada, error con alternativa («intenta de nuevo» o «escribe a soporte»), sin datos suficientes y función desactivada temporalmente. Cada uno necesita un texto pensado.",
      },
      {
        type: "try",
        prompt: "Escribe el mensaje que verías en el chat de soporte cuando el modelo no puede responder después de varios reintentos. Que sea honesto y útil.",
        answer: "Por ejemplo: «No pude generar una respuesta en este momento. Tu mensaje quedó guardado: puedes intentar de nuevo en unos minutos o hablar con una persona del equipo». Evita detalles técnicos, no culpes al usuario y ofrece siempre un camino alternativo.",
      },
      {
        type: "check",
        question: "Tras lanzar el asistente, ¿qué señal te dice mejor si la función ayuda de verdad?",
        options: [
          "Cuántas veces se abre el asistente por día, porque muestra cuánto lo necesitan los usuarios.",
          "Qué tan largo es el texto que genera, porque un borrador más completo ahorra más trabajo.",
          "Cuánto editan o descartan los borradores y qué opinan los usuarios con el botón útil / no útil.",
        ],
        answer: 2,
        explanation: "Abrir el asistente puede ser curiosidad. Si la gente envía los borradores casi sin cambios y los califica como útiles, la función aporta. Si los borra o reescribe, hay que mejorarla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la base para integrar modelos en un producto. Para seguir: la ruta de RAG enseña a responder con tus documentos; la de agentes, a encadenar herramientas con MCP; y la de evals y seguridad, a medir la calidad y defenderte de ataques como la inyección de prompts.",
      },
    ],
    keyTakeaways: [
      "Diseña para cuando el modelo falla, no solo para la demo.",
      "Ajusta la autonomía al riesgo: lo fácil de deshacer se aplica solo; lo grave, lo aprueba una persona.",
      "Sé transparente: di que es IA, muestra fuentes y deja editar, deshacer y regenerar.",
      "Mide si ayuda con ediciones, descartes y opiniones de los usuarios.",
    ],
  },
];

export default lessons;
