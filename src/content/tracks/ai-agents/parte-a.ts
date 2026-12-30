import type { Lesson } from "../../types";

/** Agentes de IA — parte A: primeros pasos y herramientas. */
const lessons: Lesson[] = [
  {
    slug: "ai-agents-que-es-un-agente",
    title: "Qué es un agente (y en qué se diferencia de un flujo fijo)",
    summary: "Entiende qué es un agente de IA con un caso concreto: la diferencia entre un programa que sigue pasos fijos y uno que decide el siguiente paso.",
    skillId: "ai-agents",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar con tus palabras qué es un agente y distinguirlo de un flujo fijo que también usa un modelo de lenguaje.",
    blocks: [
      {
        type: "p",
        text: "Trabajas en una tienda online. Llega un mensaje: «Mi pedido no llegó y además me cobraron dos veces». Para responder bien, alguien tiene que buscar el pedido, revisar el envío, mirar los pagos y recién después contestar. El orden depende de lo que vaya encontrando.",
      },
      {
        type: "p",
        text: "Si escribes un programa para esto, tienes dos caminos. Puedes fijar los pasos de antemano («siempre busca el pedido, después el envío, después responde») o dejar que el propio programa decida qué mirar a continuación según lo que ve. El segundo camino es un agente.",
      },
      {
        type: "term",
        term: "Modelo de lenguaje (LLM)",
        definition: "un programa entrenado con muchísimo texto que, dado un texto de entrada, genera la continuación más probable. Es lo que hay detrás de los asistentes de chat.",
      },
      {
        type: "term",
        term: "Agente",
        definition: "un programa en el que un modelo de lenguaje decide, paso a paso, qué acción hacer (por ejemplo, consultar una base de datos) hasta terminar una tarea.",
      },
      { type: "h2", text: "Flujo fijo frente a agente" },
      {
        type: "p",
        text: "En un **flujo fijo**, tú escribes el camino en el código. El modelo puede participar, por ejemplo para resumir o clasificar un texto, pero el orden de los pasos lo decide tu programa. En un **agente**, el modelo elige el próximo paso y tu código lo ejecuta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo así: un flujo fijo es una receta de cocina, con pasos numerados que sigues siempre igual. Un agente es un cocinero con el refrigerador abierto: mira qué hay, decide qué preparar y ajusta sobre la marcha. La analogía se rompe en algo importante: el cocinero agente solo puede usar los utensilios que tú le diste.",
      },
      {
        type: "compare",
        caption: "Dos formas de resolver el reclamo del pedido",
        columns: ["Flujo fijo", "Agente"],
        rows: [
          { label: "Quién decide el orden", values: ["Tu código", "El modelo, paso a paso"] },
          { label: "Si aparece un caso nuevo", values: ["Hay que programarlo", "Puede adaptarse con las herramientas que tiene"] },
          { label: "Previsibilidad", values: ["Alta: siempre igual", "Menor: puede tomar otro camino"] },
          { label: "Costo por tarea", values: ["Conocido de antemano", "Variable: depende de cuántos pasos dé"] },
        ],
      },
      {
        type: "check",
        question: "Un programa recibe un correo, le pide a un modelo que lo clasifique como «reclamo» o «consulta» y, según la respuesta, lo manda a una bandeja u otra. ¿Es un agente?",
        options: [
          "No: es un flujo fijo. El modelo clasifica, pero el camino está escrito en el código.",
          "Sí, porque usa un modelo de lenguaje para tomar una decisión sobre cada correo.",
          "Sí, porque el resultado cambia según el correo, y eso ya es comportamiento autónomo.",
        ],
        answer: 0,
        explanation: "Usar un modelo no convierte un programa en agente. Lo que define a un agente es que el modelo elige qué acción viene después, repetidas veces, hasta terminar.",
      },
      { type: "h2", text: "Las piezas de un agente" },
      {
        type: "p",
        text: "Todo agente tiene tres piezas. El **modelo**, que decide. Las **herramientas**, que son funciones de tu código que el modelo puede pedir usar, como `buscarPedido`. Y el **ciclo**, el código que repite «pregúntale al modelo, ejecuta lo que pidió, muéstrale el resultado» hasta que termina.",
      },
      {
        type: "term",
        term: "Herramienta (tool)",
        definition: "una función de tu programa, con nombre y descripción, que el modelo puede pedir que ejecutes, por ejemplo para leer datos o hacer una acción.",
      },
      {
        type: "p",
        text: "Un detalle clave desde el principio: el modelo no ejecuta nada por sí mismo. Solo **pide**. Quien ejecuta es tu código, y eso significa que tu código siempre puede revisar, frenar o rechazar un pedido. Esa idea va a volver en las lecciones de seguridad.",
      },
      {
        type: "try",
        prompt: "Piensa en una tarea de tu trabajo o estudio que hoy haces a mano en varios pasos. ¿Los pasos son siempre los mismos o dependen de lo que vas encontrando?",
        answer: "Si siempre son los mismos (por ejemplo, exportar un reporte y mandarlo por correo cada lunes), un flujo fijo alcanza. Si dependen de lo que encuentras (investigar por qué falló un pago), es candidato a agente. Esa pregunta es la primera que conviene hacerse.",
      },
      {
        type: "check",
        question: "Tu agente de soporte «decide» reembolsar un pedido. ¿Quién hace efectivamente el reembolso?",
        options: [
          "El modelo, que se conecta solo al sistema de pagos con los permisos de la tienda.",
          "El proveedor del modelo, desde sus servidores, con los datos que le pasaste.",
          "Tu código, cuando ejecuta la herramienta de reembolso que el modelo pidió.",
        ],
        answer: 2,
        explanation: "El modelo solo devuelve un pedido («quiero usar `reembolsar` con estos datos»). Tu código lo ejecuta, y por eso puede validar o pedir confirmación antes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los agentes son poderosos, pero no siempre son la mejor opción. Antes de construir uno, en la próxima lección vas a aprender a reconocer cuándo **no** conviene usarlos.",
      },
    ],
    keyTakeaways: [
      "Un agente es un programa donde el modelo decide el próximo paso, repetidas veces, hasta terminar.",
      "En un flujo fijo el camino lo escribe tu código, aunque use un modelo en algún paso.",
      "Las tres piezas de un agente son el modelo, las herramientas y el ciclo.",
      "El modelo solo pide acciones: las ejecuta tu código, que puede revisarlas o frenarlas.",
    ],
  },
  {
    slug: "ai-agents-cuando-no-usar-un-agente",
    title: "Cuándo NO usar un agente",
    summary: "Aprende a decidir entre un flujo fijo, una sola llamada al modelo o un agente, pensando en costo, previsibilidad y riesgo.",
    skillId: "ai-agents",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "decidir, ante un caso concreto, si conviene una llamada simple al modelo, un flujo fijo o un agente.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo quiere «un agente» para traducir las descripciones de productos de la tienda al portugués. Suena moderno. Pero la tarea es siempre la misma: entra un texto, sale el texto traducido. ¿Qué decisión tiene que tomar el modelo, paso a paso? Ninguna.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo así: para ir a la panadería de la esquina no contratas un chofer con GPS que decide la ruta. Caminas. El chofer vale la pena cuando el destino es incierto y el camino cambia. Un agente es ese chofer: útil, pero caro y menos previsible que caminar.",
      },
      { type: "h2", text: "Una escalera de opciones" },
      {
        type: "p",
        text: "Conviene pensar las soluciones como una escalera. Empieza por el escalón más bajo y sube solo si el problema lo exige. Cada escalón suma flexibilidad, pero también costo, demora y formas nuevas de fallar.",
      },
      {
        type: "diagram",
        caption: "Sube un escalón solo cuando el anterior no alcanza. La mayoría de las funciones con IA se resuelven en los dos primeros.",
        layout: "flow",
        nodes: [
          { label: "Código normal", sub: "sin modelo" },
          { label: "Una llamada", sub: "traducir, resumir, clasificar" },
          { label: "Flujo fijo", sub: "varios pasos que tú ordenas" },
          { label: "Agente", sub: "el modelo elige los pasos", highlight: true },
        ],
      },
      {
        type: "term",
        term: "Previsibilidad",
        definition: "qué tan seguro puedes estar de que el sistema va a hacer lo mismo cada vez ante la misma entrada. Los agentes son menos previsibles porque eligen su camino.",
      },
      {
        type: "check",
        question: "Cada noche quieres tomar los reclamos del día, resumir cada uno y mandar un informe al gerente. ¿Qué escalón conviene?",
        options: [
          "Un agente, porque hay varios reclamos y cada uno necesita un resumen distinto.",
          "Un flujo fijo: los pasos son siempre los mismos y el modelo solo resume.",
          "Ninguno: no se puede resumir con un modelo sin que invente datos.",
        ],
        answer: 1,
        explanation: "Que haya muchos elementos no pide un agente: un bucle normal recorre los reclamos y llama al modelo para cada resumen. Los pasos no dependen de lo que se encuentra.",
      },
      { type: "h2", text: "Señales de que sí necesitas un agente" },
      {
        type: "list",
        items: [
          "No puedes escribir de antemano la lista de pasos porque depende de lo que vaya apareciendo.",
          "La tarea tiene muchas variantes y programarlas todas es inviable.",
          "Equivocarse en un paso intermedio es recuperable: el agente puede corregirse.",
          "Hay valor en que lo resuelva solo, aunque tarde más y cueste más que un flujo.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: elegir un agente porque «es más inteligente». Un agente mal elegido cuesta más por tarea, es más lento, es más difícil de probar y puede tomar acciones que no esperabas. Si un flujo fijo resuelve el caso, el flujo fijo gana.",
      },
      {
        type: "compare",
        caption: "Tres casos y la opción razonable",
        columns: ["Caso", "Opción razonable"],
        rows: [
          { label: "Traducir fichas de producto", values: ["Siempre igual", "Una llamada al modelo"] },
          { label: "Procesar facturas: extraer datos y cargarlos", values: ["Pasos conocidos", "Flujo fijo"] },
          { label: "Investigar por qué falló un despliegue", values: ["Camino incierto", "Agente con herramientas de solo lectura"] },
        ],
      },
      {
        type: "try",
        prompt: "Un banco quiere que un sistema con IA responda preguntas sobre sus tarjetas usando los folletos oficiales. ¿Agente o algo más simple?",
        answer: "Casi siempre alcanza algo más simple: buscar el fragmento relevante de los folletos y pasárselo al modelo en una sola llamada. Esa técnica se llama RAG y tiene su propia ruta en Forja. Un agente tendría sentido si además tuviera que consultar el estado de la cuenta y decidir varios pasos.",
      },
      {
        type: "check",
        question: "¿Cuál de estas tareas es la mejor candidata para un agente?",
        options: [
          "Corregir la ortografía de cada comentario que llega antes de publicarlo en el sitio.",
          "Convertir precios de dólares a pesos con una tasa del día que se consulta en un servicio.",
          "Enviar un correo de bienvenida a cada usuario nuevo.",
          "Ayudar a un programador a encontrar la causa de un error en un repositorio desconocido.",
        ],
        answer: 3,
        explanation: "Para encontrar un error hay que leer archivos, correr comandos y decidir qué mirar según lo que aparece. Las otras tareas tienen pasos fijos o ni siquiera necesitan un modelo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cuando sí conviene un agente, todo gira alrededor de un ciclo muy simple. En la próxima lección vas a ver ese ciclo por dentro: pensar, pedir una herramienta y observar el resultado.",
      },
    ],
    keyTakeaways: [
      "Empieza por la opción más simple: código normal, una llamada, un flujo fijo y solo después un agente.",
      "Un agente conviene cuando no puedes escribir los pasos de antemano.",
      "Los agentes cuestan más, tardan más y son menos previsibles que un flujo fijo.",
      "Tener muchos elementos que procesar no pide un agente: pide un bucle.",
    ],
  },
  {
    slug: "ai-agents-el-ciclo-del-agente",
    title: "El ciclo del agente: pensar, actuar, observar",
    summary: "Sigue paso a paso el ciclo que hace funcionar a todo agente: el modelo decide, tu código ejecuta la herramienta y el resultado vuelve al modelo.",
    skillId: "ai-agents",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "describir el ciclo de un agente y seguir, en un ejemplo, qué mensajes se intercambian en cada vuelta.",
    blocks: [
      {
        type: "p",
        text: "Le preguntas a un agente de viajes: «¿Me conviene volar a Cusco este viernes o el sábado?». No sabe los precios de memoria. Tiene que buscarlos, comparar y, quizás, revisar el clima. ¿Cómo hace un programa para avanzar así, un paso a la vez?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo así: es como un detective. Piensa qué pista seguir, va a buscarla, mira lo que encontró y vuelve a pensar. No resuelve el caso de una sola vez: avanza en vueltas. La diferencia es que este detective no puede salir a la calle: le pide a su asistente (tu código) que haga cada búsqueda.",
      },
      {
        type: "term",
        term: "Ciclo del agente (agent loop)",
        definition: "la repetición de tres pasos: el modelo decide qué hacer, tu código ejecuta la herramienta pedida y el resultado se le devuelve al modelo para que decida otra vez.",
      },
      { type: "h2", text: "Una vuelta del ciclo" },
      {
        type: "diagram",
        caption: "Cada vuelta suma información al historial. El ciclo termina cuando el modelo da una respuesta final o cuando tu código lo frena.",
        layout: "flow",
        nodes: [
          { label: "Pensar", sub: "el modelo lee todo el historial" },
          { label: "Pedir herramienta", sub: "buscarVuelos(fecha: viernes)", highlight: true },
          { label: "Ejecutar", sub: "tu código llama a la función" },
          { label: "Observar", sub: "el resultado vuelve al historial" },
        ],
      },
      {
        type: "p",
        text: "En cada vuelta, el modelo recibe **todo** lo que pasó hasta ahora: la pregunta original, sus pedidos anteriores y los resultados. Con eso decide si necesita otra herramienta o si ya puede responder. No tiene memoria propia entre llamadas: su «memoria» es ese historial que tu código le vuelve a mandar.",
      },
      {
        type: "term",
        term: "Historial de mensajes",
        definition: "la lista de mensajes de la conversación (del usuario, del modelo y de las herramientas) que tu código le envía al modelo en cada llamada.",
      },
      {
        type: "check",
        question: "En la tercera vuelta, el modelo pide el clima de Cusco. ¿Cómo sabe que en las vueltas anteriores ya buscó los vuelos?",
        options: [
          "Porque el modelo recuerda por su cuenta las vueltas anteriores mientras dure la sesión del usuario.",
          "Porque el proveedor guarda el estado de cada herramienta entre una vuelta y la siguiente.",
          "Porque tu código le vuelve a enviar el historial completo, con los pedidos y resultados anteriores.",
        ],
        answer: 2,
        explanation: "El modelo no guarda nada entre llamadas. Todo lo que «sabe» de las vueltas anteriores está en el historial que tu código le manda cada vez.",
      },
      { type: "h2", text: "Cómo se ve el historial" },
      {
        type: "p",
        text: "Así podría verse el historial después de dos vueltas. Cada proveedor usa nombres de campos algo distintos, pero la idea es la misma en todos.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `const historial = [
  { role: "user", content: "¿Vuelo a Cusco el viernes o el sábado?" },
  // vuelta 1: el modelo pide una herramienta
  { role: "assistant", toolCall: { name: "buscarVuelos", args: { fecha: "viernes" } } },
  { role: "tool", name: "buscarVuelos", content: "LIM→CUZ: desde 120 USD" },
  // vuelta 2: pide otra
  { role: "assistant", toolCall: { name: "buscarVuelos", args: { fecha: "sábado" } } },
  { role: "tool", name: "buscarVuelos", content: "LIM→CUZ: desde 95 USD" },
  // vuelta 3: ya puede responder
  { role: "assistant", content: "Te conviene el sábado: es más barato." },
];`,
        caption: "Un historial simplificado. Los precios son de ejemplo.",
      },
      {
        type: "p",
        text: "Fíjate en el patrón: un mensaje `assistant` con un pedido de herramienta va siempre seguido del mensaje `tool` con su resultado. Si falta el resultado, el modelo queda confundido y muchas APIs directamente rechazan la llamada.",
      },
      {
        type: "try",
        prompt: "Imagina que la herramienta `buscarVuelos` falla en la vuelta 2 por un problema de red. ¿Qué debería poner tu código en el mensaje `tool`?",
        answer: "Un resultado que describa el error, por ejemplo «Error: el servicio de vuelos no respondió; puedes reintentar». Así el modelo ve qué pasó y puede reintentar o explicarle al usuario. Si tu código no agrega nada, el historial queda roto. Lo vas a profundizar en la lección de errores útiles.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cada vuelta es una llamada al modelo y se paga, y el historial que reenvías crece en cada vuelta. Un agente que da veinte vueltas puede costar mucho más que veinte veces una pregunta simple. Por eso todo ciclo necesita un límite de pasos.",
      },
      {
        type: "check",
        question: "¿Cuál de estas condiciones debería terminar el ciclo, además de la respuesta final del modelo?",
        options: [
          "Que el modelo pida una herramienta por primera vez.",
          "Que se alcance el número máximo de pasos que fijó tu código.",
          "Que el resultado de una herramienta sea largo y ocupe mucho del contexto.",
        ],
        answer: 1,
        explanation: "Un modelo puede quedarse dando vueltas sin terminar. El límite de pasos es el freno mínimo que pone tu código; más adelante vas a sumar límites de costo y tiempo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué pasa en cada vuelta. Falta entender cómo se entera el modelo de qué herramientas existen y cómo te dice cuál quiere usar. Eso es la llamada a herramientas, el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "El ciclo del agente repite: el modelo decide, tu código ejecuta, el resultado vuelve al modelo.",
      "El modelo no recuerda nada entre llamadas: su memoria es el historial que le reenvías.",
      "Cada pedido de herramienta debe ir seguido de su resultado en el historial.",
      "Cada vuelta cuesta: todo ciclo necesita un límite de pasos.",
    ],
  },
  {
    slug: "ai-agents-como-el-modelo-pide-herramientas",
    title: "Cómo el modelo pide una herramienta",
    summary: "Descubre cómo se le describen las herramientas al modelo y qué devuelve cuando quiere usar una, con una API genérica estilo «messages».",
    skillId: "ai-agents",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "escribir la definición de una herramienta para el modelo y leer la respuesta en la que el modelo pide usarla.",
    blocks: [
      {
        type: "p",
        text: "Tienes una función `consultarStock(sku)` en tu backend. Quieres que el modelo pueda usarla cuando un cliente pregunta «¿hay zapatillas talla 40?». Pero el modelo no ve tu código. ¿Cómo se entera de que esa función existe y de qué datos necesita?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo así: es como el menú de un restaurante. El cliente (el modelo) no entra a la cocina: lee el menú, con el nombre de cada plato y qué trae, y hace su pedido. Tú eres la cocina. Si el menú está mal escrito, el cliente pide mal.",
      },
      {
        type: "term",
        term: "Llamada a herramientas (tool calling)",
        definition: "la capacidad de un modelo de responder, en lugar de texto, con un pedido estructurado: «quiero usar esta herramienta con estos argumentos».",
      },
      { type: "h2", text: "Describir la herramienta" },
      {
        type: "p",
        text: "Junto con los mensajes, le mandas al modelo una lista de herramientas. Cada una tiene un **nombre**, una **descripción** en lenguaje natural y un **esquema** que dice qué argumentos recibe y de qué tipo son.",
      },
      {
        type: "term",
        term: "Esquema (JSON Schema)",
        definition: "una descripción, en formato JSON, de la forma que deben tener unos datos: qué campos hay, de qué tipo son y cuáles son obligatorios.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `const herramientas = [{
  name: "consultar_stock",
  description: "Devuelve cuántas unidades hay de un producto. Úsala cuando el cliente pregunte por disponibilidad.",
  input_schema: {
    type: "object",
    properties: {
      sku: { type: "string", description: "Código del producto, por ejemplo ZAP-40-NEGRA" },
    },
    required: ["sku"],
  },
}];`,
        caption: "Una herramienta descrita para el modelo. Los nombres de los campos varían un poco según el proveedor.",
      },
      {
        type: "p",
        text: "Lee el bloque de arriba como un menú: `name` es el nombre del plato, `description` explica para qué sirve y cuándo pedirlo, e `input_schema` dice qué tiene que indicar el cliente al pedir. Aquí solo hace falta un `sku`, que es obligatorio.",
      },
      {
        type: "check",
        question: "El modelo no usa tu herramienta `consultar_stock` aunque el cliente pregunta por disponibilidad. ¿Qué revisarías primero?",
        options: [
          "Que la descripción diga claramente para qué sirve y cuándo usarla.",
          "Que la función esté bien implementada en tu backend y no lance errores.",
          "La velocidad de tu base de datos, por si la herramienta tarda en responder.",
        ],
        answer: 0,
        explanation: "El modelo decide si usar una herramienta leyendo su nombre y su descripción; nunca ve tu implementación. Una descripción vaga es la causa más común de que una herramienta no se use.",
      },
      { type: "h2", text: "La respuesta del modelo" },
      {
        type: "p",
        text: "Cuando el modelo decide usar una herramienta, su respuesta no es texto para el usuario: es un bloque estructurado con el nombre y los argumentos. La respuesta suele traer también un campo que indica **por qué** se detuvo: porque terminó o porque espera el resultado de una herramienta.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// Respuesta simplificada de una API estilo "messages"
const respuesta = {
  stop_reason: "tool_use", // se detuvo para pedir una herramienta
  content: [
    { type: "text", text: "Voy a revisar el stock." },
    { type: "tool_use", id: "call_1", name: "consultar_stock", input: { sku: "ZAP-40-NEGRA" } },
  ],
};
// Tu código ejecuta la función y responde con un bloque "tool_result"
// que lleva el mismo id: "call_1".`,
      },
      {
        type: "p",
        text: "El `id` del pedido es importante: cuando le devuelves el resultado, lo acompañas con ese mismo `id`. Así el modelo sabe qué resultado corresponde a qué pedido, sobre todo cuando pide varias herramientas a la vez.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Cada proveedor y cada SDK nombra estos campos a su manera y los cambia con el tiempo. Aprende la idea (definición, pedido con id, resultado con el mismo id) y consulta la documentación de tu proveedor para los nombres exactos.",
      },
      {
        type: "try",
        prompt: "Escribe, en palabras, la definición de una herramienta `cotizar_envio` para una tienda: ¿qué descripción le pondrías y qué argumentos pedirías?",
        answer: "Por ejemplo: «Calcula el costo y el plazo de envío de un pedido. Úsala cuando el cliente pregunte cuánto cuesta o cuánto tarda el envío». Argumentos: `codigo_postal` (texto, obligatorio) y `peso_kg` (número, obligatorio). Fíjate que la descripción dice cuándo usarla, no solo qué hace.",
      },
      {
        type: "check",
        question: "El modelo pide dos herramientas en la misma respuesta: `consultar_stock` y `cotizar_envio`. ¿Cómo evitas que confunda los resultados?",
        options: [
          "Devolviendo los resultados en el mismo orden y confiando en eso.",
          "Ejecutando solo la primera herramienta.",
          "Devolviendo cada resultado con el id del pedido al que responde.",
        ],
        answer: 2,
        explanation: "El id une cada resultado con su pedido. El orden puede cambiar o perderse; el id no.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes todas las piezas: el ciclo, la definición de herramientas y el formato del pedido. En la próxima lección vas a juntarlas en tu primer agente en código.",
      },
    ],
    keyTakeaways: [
      "El modelo conoce tus herramientas solo por su nombre, descripción y esquema.",
      "Cuando quiere usar una, responde con un pedido estructurado: nombre, argumentos e id.",
      "Devuelves cada resultado con el id de su pedido.",
      "Los nombres exactos de los campos dependen del proveedor: aprende la idea, consulta la documentación.",
    ],
  },
  {
    slug: "ai-agents-tu-primer-agente-en-codigo",
    title: "Tu primer agente en código",
    summary: "Escribe el ciclo completo de un agente en TypeScript: llamar al modelo, ejecutar herramientas, devolver resultados y frenar a tiempo.",
    skillId: "ai-agents",
    level: "principiante",
    minutes: 9,
    module: "Primeros pasos",
    objective: "escribir un ciclo de agente con un límite de pasos y explicar qué hace cada línea.",
    blocks: [
      {
        type: "p",
        text: "Ya sabes la teoría. Ahora quieres un agente de soporte que responda «¿dónde está mi pedido 1234?» usando una herramienta `buscar_pedido`. Lo sorprendente es lo poco de código que hace falta: el ciclo de un agente entra en una pantalla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo así: tu código es el mesero entre el cliente y la cocina. Lleva el pedido a la cocina (ejecuta la herramienta), trae el plato (el resultado) y pregunta «¿algo más?». Repite hasta que el cliente diga «eso es todo» o hasta que cierre el local (el límite de pasos).",
      },
      { type: "h2", text: "El ciclo completo" },
      {
        type: "code",
        lang: "typescript",
        code: `async function correrAgente(tarea: string, maxPasos = 8) {
  const mensajes: Mensaje[] = [{ role: "user", content: tarea }];
  for (let paso = 1; paso <= maxPasos; paso++) {
    const r = await llamarModelo({ mensajes, herramientas });
    mensajes.push({ role: "assistant", content: r.content });
    const pedidos = r.content.filter((b) => b.type === "tool_use");
    if (pedidos.length === 0) return textoDe(r); // respuesta final
    const resultados = [];
    for (const p of pedidos) {
      const salida = await ejecutar(p.name, p.input); // tu código, no el modelo
      resultados.push({ type: "tool_result", tool_use_id: p.id, content: salida });
    }
    mensajes.push({ role: "user", content: resultados });
  }
  throw new Error("El agente no terminó en " + maxPasos + " pasos");
}`,
        caption: "`llamarModelo` envuelve el SDK o el `fetch` de tu proveedor. Algunas APIs reciben los resultados en un mensaje `tool` en lugar de `user`.",
      },
      {
        type: "p",
        text: "Recorrámoslo. La primera línea del cuerpo arma el historial con la tarea. El `for` es el ciclo, con un tope de pasos. En cada vuelta llamas al modelo con el historial y las herramientas, y guardas su respuesta en el historial.",
      },
      {
        type: "p",
        text: "Después buscas pedidos de herramienta. Si no hay, el modelo terminó y devuelves su texto. Si hay, ejecutas cada uno con tu propia función `ejecutar` y armas un resultado con el mismo `id`. Esos resultados vuelven al historial y el ciclo arranca otra vez.",
      },
      {
        type: "check",
        question: "¿Qué pasa si borras la línea `mensajes.push({ role: \"assistant\", content: r.content })`?",
        options: [
          "Nada: el modelo recuerda lo que pidió en la vuelta anterior aunque no lo reenvíes.",
          "Quedan resultados de herramientas sin el pedido que los originó, y el modelo o la API fallan.",
          "El agente se vuelve más rápido, porque envía menos tokens, sin otras consecuencias.",
        ],
        answer: 1,
        explanation: "El modelo no recuerda sus respuestas: si no las guardas, en la siguiente vuelta ve resultados que nadie pidió. Muchas APIs rechazan un `tool_result` sin su `tool_use`.",
      },
      { type: "h2", text: "Ejecutar sin confiar a ciegas" },
      {
        type: "p",
        text: "La función `ejecutar` es tu frontera de seguridad. Allí buscas la herramienta por nombre en un registro tuyo. Si el modelo pide algo que no existe, no lanzas una excepción: devuelves un texto de error para que el modelo lo vea y se corrija.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `const registro: Record<string, (args: any) => Promise<string>> = {
  buscar_pedido: async ({ id }) => JSON.stringify(await db.pedidos.find(id)),
};

async function ejecutar(nombre: string, args: unknown): Promise<string> {
  const fn = registro[nombre];
  if (!fn) return "Error: no existe la herramienta " + nombre;
  return fn(args);
}`,
      },
      {
        type: "term",
        term: "Registro de herramientas",
        definition: "un objeto o mapa de tu código que asocia el nombre de cada herramienta con la función que la implementa. Solo se ejecuta lo que está ahí.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca ejecutes «lo que diga el modelo» de forma genérica, por ejemplo pasando su texto a `eval` o a una terminal sin control. El registro es una lista cerrada: el modelo solo puede elegir entre las funciones que tú pusiste ahí.",
      },
      {
        type: "try",
        prompt: "Mira de nuevo el ciclo. ¿Qué haría el agente si el modelo pidiera `buscar_pedido` una y otra vez, para siempre?",
        answer: "Daría vueltas hasta llegar a `maxPasos` y ahí lanzaría el error «El agente no terminó». Sin ese tope, el programa seguiría gastando dinero indefinidamente. Más adelante vas a detectar estos bucles antes de llegar al tope.",
      },
      {
        type: "check",
        question: "Tu agente responde bien, pero en algunos casos el modelo pide una herramienta llamada `cancelar_pedido`, que no existe. ¿Qué debería pasar?",
        options: [
          "`ejecutar` devuelve un error en texto y el modelo, al verlo, sigue con las herramientas que existen.",
          "El programa debería lanzar una excepción y detenerse, porque el modelo pidió algo inválido.",
          "Tu código debería crear la herramienta en el momento con el nombre que pidió el modelo.",
        ],
        answer: 0,
        explanation: "Devolver el error como resultado mantiene el historial bien formado y le da al modelo la información para corregirse. Crear herramientas al vuelo sería un agujero de seguridad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu agente funciona, pero sus herramientas son tan buenas como su descripción. En las próximas lecciones vas a aprender a diseñar herramientas que el modelo use bien, empezando por sus nombres y descripciones.",
      },
    ],
    keyTakeaways: [
      "El ciclo de un agente cabe en pocas líneas: llamar, guardar la respuesta, ejecutar, devolver resultados.",
      "Guarda en el historial tanto los pedidos del modelo como los resultados.",
      "Ejecuta solo herramientas de un registro cerrado; si piden otra, devuelve un error en texto.",
      "Todo ciclo necesita un tope de pasos.",
    ],
    practice: ["ai-agents-ciclo-basico"],
  },
  {
    slug: "ai-agents-nombres-y-descripciones-de-herramientas",
    title: "Diseñar herramientas: nombres y descripciones",
    summary: "Aprende a nombrar y describir herramientas para que el modelo sepa cuál usar y cuándo, y evita las herramientas que se pisan entre sí.",
    skillId: "ai-agents",
    level: "intermedio",
    minutes: 7,
    module: "Herramientas que el modelo entiende",
    objective: "reescribir el nombre y la descripción de una herramienta para que el modelo la elija en los casos correctos.",
    blocks: [
      {
        type: "p",
        text: "Tu agente tiene dos herramientas: `get_data` y `fetch_info`. Un cliente pregunta por su factura y el modelo llama a la que no corresponde. Revisas el código y está perfecto. El problema no está en el código: está en lo que el modelo lee.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo así: es como dejarle instrucciones a un compañero nuevo que no puede preguntarte nada. Si en la nota dice «usa el sistema A o el B», va a adivinar. Si dice «para facturas usa el sistema A; para envíos, el B», acierta. El modelo es ese compañero nuevo, cada vez.",
      },
      {
        type: "term",
        term: "Descripción de herramienta",
        definition: "el texto que acompaña a una herramienta y que el modelo lee para decidir si la usa, cuándo y cómo. Funciona como sus instrucciones de uso.",
      },
      { type: "h2", text: "Nombres que se explican solos" },
      {
        type: "list",
        items: [
          "Usa verbo y objeto: `buscar_factura`, `crear_ticket`, no `data` ni `helper`.",
          "Que dos herramientas no se confundan entre sí: si te cuesta explicar la diferencia, el modelo también va a dudar.",
          "Agrupa con un prefijo cuando tienes muchas: `pedidos_buscar`, `pedidos_cancelar`.",
          "Sé consistente: si en una usas `id_cliente`, no uses `customerId` en otra.",
        ],
      },
      {
        type: "check",
        question: "Tienes `buscar_cliente` y `obtener_cliente`, que hacen casi lo mismo. ¿Cuál es el mejor arreglo?",
        options: [
          "Dejar ambas: más herramientas dan más opciones al modelo para elegir la mejor.",
          "Renombrar una como `buscar_cliente_2` para que el modelo vea que son distintas.",
          "Unificarlas en una o dejar clarísima la diferencia en nombre y descripción.",
        ],
        answer: 2,
        explanation: "Herramientas que se superponen hacen que el modelo elija al azar. Menos herramientas y bien separadas funcionan mejor que muchas parecidas.",
      },
      { type: "h2", text: "Descripciones que dicen cuándo, no solo qué" },
      {
        type: "p",
        text: "Una buena descripción responde tres preguntas: qué hace, cuándo usarla (y cuándo no) y qué devuelve. Escríbela como si se la explicaras a una persona nueva en el equipo, sin dar nada por sabido.",
      },
      {
        type: "compare",
        caption: "La misma herramienta, mal y bien descrita",
        columns: ["Descripción vaga", "Descripción útil"],
        rows: [
          { label: "Qué hace", values: ["«Obtiene facturas»", "«Busca las facturas de un cliente por su id»"] },
          { label: "Cuándo usarla", values: ["No lo dice", "«Úsala si el cliente pregunta por cobros o facturas; para envíos usa `buscar_envio`»"] },
          { label: "Qué devuelve", values: ["No lo dice", "«Hasta 10 facturas, las más recientes primero, con fecha, monto y estado»"] },
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `const buscarFactura = {
  name: "buscar_facturas",
  description:
    "Busca las facturas de un cliente por su id. Úsala cuando pregunte por cobros, " +
    "montos o facturas. No sirve para envíos (usa buscar_envio). Devuelve hasta 10 " +
    "facturas, las más recientes primero, con fecha, monto y estado (pagada|pendiente).",
  input_schema: { type: "object", properties: { id_cliente: { type: "string" } }, required: ["id_cliente"] },
};`,
      },
      {
        type: "p",
        text: "Fíjate en tres detalles: dice cuándo **no** usarla y a qué otra herramienta derivar, anticipa los valores posibles del estado y avisa que el resultado está limitado a diez. Con eso, el modelo no espera ver todas las facturas de la historia.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Pocas herramientas bien pensadas superan a muchas pequeñas. En lugar de `listar_usuarios` + `filtrar_usuarios` + `ordenar_usuarios`, una sola `buscar_usuarios` con filtros ahorra vueltas del ciclo y errores.",
      },
      {
        type: "try",
        prompt: "Mejora esta descripción: `enviar(texto)`: «Envía un mensaje». Piensa a quién se envía, por qué canal y cuándo no debería usarse.",
        answer: "Por ejemplo: nombre `enviar_respuesta_al_cliente`; descripción: «Envía un mensaje por correo al cliente del ticket actual. Úsala solo cuando tengas la respuesta final lista; no la uses para preguntas internas. El mensaje no se puede retirar una vez enviado». Ese último dato también ayuda a que el modelo sea cuidadoso.",
      },
      {
        type: "check",
        question: "Tu agente tiene 40 herramientas y cada vez elige peor. ¿Qué cambio tiene más chances de ayudar?",
        options: [
          "Agregar diez herramientas más, bien específicas, para cubrir los casos raros que hoy elige mal.",
          "Reducir y agrupar herramientas parecidas, y mostrar solo las relevantes para cada tarea.",
          "Acortar todas las descripciones a tres palabras para ahorrar espacio en el contexto.",
        ],
        answer: 1,
        explanation: "Cada herramienta ocupa espacio en lo que el modelo lee y es una opción más para confundirse. Agrupar y filtrar por tarea mejora la elección; acortar descripciones la empeora.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con buenos nombres el modelo elige la herramienta correcta. Ahora falta que la llame con argumentos correctos. En la próxima lección vas a diseñar esquemas estrictos y a validar lo que el modelo manda.",
      },
    ],
    keyTakeaways: [
      "El modelo elige herramientas leyendo su nombre y descripción: escríbelos para alguien nuevo.",
      "Una buena descripción dice qué hace, cuándo usarla, cuándo no y qué devuelve.",
      "Evita herramientas que se superponen; pocas y bien separadas funcionan mejor.",
      "Sé consistente con los nombres de los argumentos en todas las herramientas.",
    ],
  },
  {
    slug: "ai-agents-esquemas-y-validacion",
    title: "Esquemas estrictos y validación de argumentos",
    summary: "Diseña esquemas de entrada que dejen poco lugar al error y valida en tu código cada argumento que manda el modelo antes de ejecutar.",
    skillId: "ai-agents",
    level: "intermedio",
    minutes: 8,
    module: "Herramientas que el modelo entiende",
    objective: "diseñar el esquema de una herramienta con tipos, valores permitidos y campos obligatorios, y validarlo antes de ejecutar.",
    blocks: [
      {
        type: "p",
        text: "Tu herramienta `agendar_turno` recibe una fecha. Un día el modelo manda `\"mañana a la tarde\"`, otro día `\"2026-13-40\"` y otro se olvida del campo. Tu función explota o, peor, agenda algo raro. El modelo se equivoca a veces: tu código tiene que estar preparado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo así: el esquema es un formulario en papel con casillas. Una casilla para el día, otra para la hora, opciones marcadas con cruz para el tipo de turno. Cuanto más guiado el formulario, menos respuestas raras. Y aun así, alguien en la ventanilla revisa que esté bien llenado: esa es la validación.",
      },
      {
        type: "term",
        term: "Validación",
        definition: "comprobar en tu código que los datos recibidos tienen la forma esperada (tipos, campos obligatorios, valores permitidos) antes de usarlos.",
      },
      { type: "h2", text: "Esquemas que guían al modelo" },
      {
        type: "list",
        items: [
          "Usa `enum` cuando hay opciones cerradas: `\"tipo\": { \"enum\": [\"consulta\", \"control\"] }`.",
          "Pide formatos claros y dilo en la descripción del campo: «fecha en formato AAAA-MM-DD».",
          "Marca como `required` lo que de verdad es obligatorio.",
          "Prefiere argumentos simples (texto, número, booleano) a objetos anidados profundos.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `const agendarTurno = {
  name: "agendar_turno",
  description: "Agenda un turno médico. Usa fechas del calendario, nunca «mañana».",
  input_schema: {
    type: "object",
    properties: {
      fecha: { type: "string", description: "Formato AAAA-MM-DD" },
      hora: { type: "string", description: "Formato HH:MM, 24 horas" },
      tipo: { type: "string", enum: ["consulta", "control", "urgencia"] },
    },
    required: ["fecha", "hora", "tipo"],
    additionalProperties: false,
  },
};`,
      },
      {
        type: "p",
        text: "`additionalProperties: false` dice que no se aceptan campos que no estén en la lista. Algunos proveedores ofrecen un modo **estricto** que obliga al modelo a respetar el esquema al generar los argumentos. Aprovéchalo si existe, pero no lo uses como excusa para no validar.",
      },
      {
        type: "check",
        question: "Activaste el modo estricto de tu proveedor, que hace que los argumentos respeten el esquema. ¿Hace falta validar en tu código?",
        options: [
          "Sí: el esquema no expresa todas las reglas (por ejemplo, que la fecha no sea pasada) y tu código es la última defensa.",
          "No: el modo estricto garantiza que los argumentos son válidos, así que validar de nuevo es repetir trabajo.",
          "Solo si usas JavaScript en lugar de TypeScript, porque los tipos ya validan lo que llega.",
        ],
        answer: 0,
        explanation: "El esquema controla la forma, no las reglas de negocio: «2026-02-30» es un texto válido con formato correcto y aun así no es una fecha real. Validar en tu código es obligatorio.",
      },
      { type: "h2", text: "Validar antes de ejecutar" },
      {
        type: "p",
        text: "En TypeScript es común usar una biblioteca de validación, como Zod, para declarar las reglas una sola vez. Si los datos no cumplen, en lugar de ejecutar devuelves un error claro al modelo. Ese error es una oportunidad: el modelo lo lee y vuelve a intentar con datos corregidos.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { z } from "zod";

const TurnoArgs = z.object({
  fecha: z.string().regex(/^\\d{4}-\\d{2}-\\d{2}$/),
  hora: z.string().regex(/^\\d{2}:\\d{2}$/),
  tipo: z.enum(["consulta", "control", "urgencia"]),
}).strict();

function agendar(args: unknown): string {
  const r = TurnoArgs.safeParse(args);
  if (!r.success) return "Error de argumentos: " + r.error.issues.map((i) => i.path + " " + i.message).join("; ");
  return reservarTurno(r.data); // aquí ya sabes que los datos tienen la forma correcta
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Validar no es solo cuestión de calidad: es seguridad. Los argumentos que manda el modelo pueden estar influidos por texto de terceros. Trátalos como tratarías un formulario que llega de internet: nunca los pegues directo en una consulta SQL ni en un comando.",
      },
      {
        type: "try",
        prompt: "Diseña el esquema de una herramienta `transferir_dinero`. ¿Qué campos pondrías y qué reglas validarías en tu código que el esquema no puede expresar?",
        answer: "Campos: `cuenta_destino` (texto), `monto` (número), `moneda` (enum). Reglas en tu código: que el monto sea positivo y no supere el saldo ni un tope, que la cuenta destino exista y que la moneda sea una que el usuario puede usar. Y una transferencia es irreversible: va a necesitar confirmación humana, como verás más adelante.",
      },
      {
        type: "check",
        question: "El modelo llama a `agendar_turno` con `{ fecha: \"2026-05-10\", hora: \"10:00\", tipo: \"consulta\", prioridad: \"alta\" }`. Tu esquema tiene `additionalProperties: false`. ¿Qué debería hacer tu código?",
        options: [
          "Ignorar el campo extra en silencio y agendar, porque los demás datos son válidos.",
          "Agregar la columna `prioridad` a la base de datos, ya que el modelo considera que hace falta.",
          "Devolver un error que diga que `prioridad` no está permitido, para que el modelo corrija.",
        ],
        answer: 2,
        explanation: "Un campo inesperado suele indicar que el modelo entendió mal la herramienta. Avisarle con un error concreto le permite corregirse y evita que creas que la prioridad se guardó.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Acabas de ver que los errores bien escritos ayudan al modelo a corregirse. En la próxima lección vas a profundizar en eso: cómo escribir errores y resultados que le sirvan al modelo.",
      },
    ],
    keyTakeaways: [
      "Un esquema guiado (enum, formatos, required) reduce los argumentos raros.",
      "El modo estricto del proveedor ayuda, pero no reemplaza tu validación.",
      "Si los argumentos no son válidos, no ejecutes: devuelve un error concreto al modelo.",
      "Trata los argumentos del modelo como datos externos: nunca directo a SQL o a una terminal.",
    ],
    practice: ["ai-agents-validar-argumentos"],
  },
];

export default lessons;
