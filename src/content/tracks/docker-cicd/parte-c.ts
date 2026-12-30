import type { Lesson } from "../../types";

/** Docker, CI/CD y observabilidad — Observabilidad. Plan: docs/curriculum/docker-ci-cd-y-observabilidad.md */
const lessons: Lesson[] = [
  {
    slug: "devops-que-es-observabilidad",
    title: "Qué es la observabilidad",
    summary: "Por qué necesitas ver dentro de tu app en producción y qué pregunta responde cada señal: logs, métricas y trazas.",
    skillId: "devops",
    level: "intermedio",
    minutes: 6,
    module: "Observabilidad",
    objective: "explicar qué pregunta responde cada señal (logs, métricas y trazas) y cuándo mirar cada una.",
    blocks: [
      {
        type: "p",
        text: "Un cliente escribe: «la app está lentísima para pagar». En tu computadora todo anda rápido. ¿Desde cuándo pasa? ¿A todos o a algunos? ¿Es la base, la pasarela de pagos o tu código? Sin información de lo que pasa en producción, solo puedes adivinar.",
      },
      {
        type: "term",
        term: "Observabilidad",
        definition: "la capacidad de entender qué está pasando dentro de tu sistema a partir de los datos que emite, incluso ante problemas que nunca imaginaste.",
      },
      {
        type: "p",
        text: "El **monitoreo** clásico responde preguntas que ya conocías: «¿está caída la app?», «¿la CPU pasa el 90 %?». La observabilidad va más allá: te deja hacer preguntas nuevas, como «¿solo fallan los pagos con tarjeta de un banco, desde la última versión?», sin tener que agregar código y desplegar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un auto. El tablero con luces (temperatura, aceite) es el monitoreo: te avisa de lo previsto. Un mecánico con el escáner que lee todos los sensores puede diagnosticar un ruido raro que nadie había previsto. Esa capacidad de diagnóstico es la observabilidad.",
      },
      { type: "h2", text: "Tres señales, tres preguntas" },
      {
        type: "compare",
        caption: "Cada señal responde una pregunta distinta. Se usan juntas.",
        columns: ["Qué es", "Qué pregunta responde"],
        rows: [
          { label: "Métricas", values: ["Números agregados en el tiempo", "¿Hay un problema? ¿Desde cuándo? ¿Cuán grave?"] },
          { label: "Trazas", values: ["El recorrido de una petición por los servicios", "¿Dónde se pierde el tiempo o falla esta petición?"] },
          { label: "Logs", values: ["Registros de eventos puntuales con detalle", "¿Qué pasó exactamente, con qué datos?"] },
        ],
      },
      {
        type: "p",
        text: "Las métricas son baratas y rápidas, ideales para gráficos y alertas, pero no tienen detalle. Los logs tienen todo el detalle, pero son muchos y caros de buscar. Las trazas unen ambos mundos para una petición concreta.",
      },
      {
        type: "check",
        question: "Quieres saber si los errores de tu API aumentaron en la última hora. ¿Qué señal miras primero?",
        options: [
          "Los logs, leyendo uno por uno los mensajes de error de la última hora para contarlos.",
          "Las métricas: un gráfico del porcentaje de errores muestra la tendencia de un vistazo.",
          "Una traza de una petición cualquiera, que muestra todos los pasos por los que pasó y sus errores.",
        ],
        answer: 1,
        explanation: "Las métricas resumen millones de peticiones en un número por minuto. Una traza muestra una sola petición, y leer logs uno por uno no muestra tendencias.",
      },
      { type: "h2", text: "Cómo se usan juntas" },
      {
        type: "diagram",
        caption: "El recorrido típico de una investigación: de lo general a lo particular.",
        layout: "flow",
        nodes: [
          { label: "Alerta", sub: "métrica fuera de lo normal" },
          { label: "Gráfico", sub: "¿qué ruta? ¿desde cuándo?" },
          { label: "Traza", sub: "¿en qué paso falla?", highlight: true },
          { label: "Logs", sub: "el error exacto" },
        ],
      },
      {
        type: "p",
        text: "La métrica avisa que algo anda mal en `/pagar` desde las 14:05. Una traza lenta muestra que el tiempo se va en la llamada a la pasarela. Los logs de esa traza muestran el mensaje: «tiempo de espera agotado». En minutos pasaste de «está lento» a la causa.",
      },
      {
        type: "try",
        prompt: "Con el recorrido de arriba, piensa en el caso «los clientes de un país no pueden iniciar sesión». ¿Qué mirarías en cada paso?",
        answer: "Métricas: la tasa de errores del login, separada por país, para confirmar que solo afecta a ese país y desde cuándo. Trazas: una petición de login fallida de ese país, para ver qué servicio falla (por ejemplo, el proveedor de SMS). Logs: el mensaje exacto del error en ese servicio, con el identificador de la traza.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "**OpenTelemetry** es el estándar abierto para generar las tres señales. Instrumentas tu app una vez y mandas los datos a la herramienta que prefieras (Grafana, Datadog, Honeycomb, la de tu nube). Si mañana cambias de herramienta, no cambias tu código.",
      },
      {
        type: "check",
        question: "Ya sabes que la API de pagos está lenta y en qué servicio. Necesitas el mensaje de error exacto que devolvió la pasarela. ¿Dónde lo buscas?",
        options: ["En las métricas de errores del servicio.", "En los logs de esa petición.", "En el health check de la pasarela."],
        answer: 1,
        explanation: "Los logs guardan el detalle de cada evento, como el mensaje de error y los datos del pedido. Las métricas solo dicen cuántos errores hubo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Vas a ver cada señal en su propia lección, empezando por la más conocida y la más maltratada: los logs.",
      },
    ],
    keyTakeaways: [
      "La observabilidad te permite entender problemas nuevos con los datos que emite tu sistema.",
      "Métricas: ¿hay un problema? Trazas: ¿dónde? Logs: ¿qué pasó exactamente?",
      "Una investigación va de lo general (métricas) a lo particular (logs).",
      "OpenTelemetry es el estándar abierto para generar las tres señales.",
    ],
  },
  {
    slug: "devops-logs-estructurados",
    title: "Logs estructurados",
    summary: "Emite logs en JSON con niveles bien elegidos y un identificador de correlación, y evita registrar contraseñas o datos personales.",
    skillId: "devops",
    level: "intermedio",
    minutes: 7,
    module: "Observabilidad",
    objective: "emitir logs en JSON con niveles bien elegidos, un identificador de correlación y sin datos sensibles.",
    blocks: [
      {
        type: "p",
        text: "Tu app escribe líneas como «Error procesando pedido del usuario Juan». Hay cuatro copias de la app y dos millones de líneas por día. Necesitas todos los errores del pedido 9182. ¿Cómo los buscas, si cada programador escribió los mensajes a su manera?",
      },
      {
        type: "term",
        term: "Log",
        definition: "un registro de algo que pasó en tu app, con la hora, la gravedad y el detalle del evento.",
      },
      {
        type: "term",
        term: "Log estructurado",
        definition: "un log escrito como datos con campos fijos, normalmente en JSON, en lugar de una frase libre. Cada campo se puede filtrar y contar.",
      },
      { type: "h2", text: "De frases a datos" },
      {
        type: "compare",
        caption: "El mismo evento, escrito de dos formas",
        columns: ["Texto libre", "Estructurado (JSON)"],
        rows: [
          { label: "Ejemplo", values: ["Pago OK pedido 9182 por 4500", "{\"evento\":\"pago_completado\",\"pedidoId\":9182,\"importe\":4500}"] },
          { label: "Buscar por pedido", values: ["Adivinar cómo se escribió", "`pedidoId = 9182`"] },
          { label: "Contar pagos por hora", values: ["Casi imposible", "Agrupar por `evento`"] },
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es la diferencia entre un cuaderno de notas a mano y una planilla. En el cuaderno, cada uno anota como quiere y buscar algo es leer página por página. En la planilla, cada dato tiene su columna y filtrar es un clic.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import pino from "pino";

export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  redact: ["req.headers.authorization", "*.password", "*.tarjeta"],
});

export function registrarPago(pedidoId: number, importe: number, traceId: string) {
  logger.info({ evento: "pago_completado", pedidoId, importe, traceId }, "Pago completado");
}`,
        caption: "Con pino, una librería de logs para Node, cada llamada genera una línea JSON.",
      },
      {
        type: "p",
        text: "`level` define desde qué gravedad se escribe; se lee de una variable de entorno para poder cambiarlo sin tocar el código. `redact` reemplaza por `[Redacted]` los campos que nunca deben quedar en un log. La llamada a `logger.info` recibe primero los datos y después un mensaje corto para humanos.",
      },
      {
        type: "check",
        question: "Un servicio de logs cobra por volumen. ¿Qué nivel conviene usar por defecto en producción?",
        options: [
          "`debug`, para tener toda la información posible siempre y no tener que redesplegar al investigar.",
          "`info`, y pasar a `debug` por un rato con la variable de entorno cuando estés investigando algo.",
          "Ninguno: en producción es mejor no escribir logs y apoyarse solo en métricas, que cuestan menos.",
        ],
        answer: 1,
        explanation: "`debug` genera muchísimo volumen y costo. `info` registra los eventos importantes. Como el nivel se lee del entorno, puedes subir el detalle solo cuando lo necesitas.",
      },
      { type: "h2", text: "Niveles y correlación" },
      {
        type: "list",
        items: [
          "`error`: algo falló y alguien debería mirarlo, como un pago rechazado por un error tuyo.",
          "`warn`: algo raro pero tolerado, como un reintento que terminó bien.",
          "`info`: eventos del negocio, como un pedido creado o un usuario registrado.",
          "`debug`: detalles para desarrollar, apagados en producción.",
        ],
      },
      {
        type: "term",
        term: "Identificador de correlación",
        definition: "un código único por petición, como `traceId`, que se escribe en todos sus logs para poder juntarlos aunque vengan de distintos servicios.",
      },
      {
        type: "p",
        text: "Una petición de pago puede generar diez líneas de log en tres servicios. Si todas llevan el mismo `traceId`, un filtro te muestra la historia completa de esa petición. Con OpenTelemetry, ese identificador es el mismo de la traza, así que puedes saltar del log a la traza y al revés.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca registres contraseñas, tokens, números de tarjeta ni datos personales que no necesites. Los logs se copian a muchos sistemas y los lee mucha gente: un dato sensible ahí es una filtración. Además, en muchos países hay leyes de protección de datos que lo prohíben.",
      },
      {
        type: "try",
        prompt: "Reescribe este log como uno estructurado: `console.log(\"Usuario \" + email + \" falló login con clave \" + clave)`. ¿Qué campos pondrías y qué sacarías?",
        answer: "Algo como `logger.warn({ evento: \"login_fallido\", userId, motivo: \"clave_incorrecta\", traceId }, \"Login fallido\")`. Se saca la clave (jamás se registra) y, en lugar del email, conviene el identificador interno del usuario. El nivel es `warn`: un login fallido aislado no es un error de tu sistema.",
      },
      {
        type: "check",
        question: "Un cliente reporta un error en el pedido 9182. ¿Qué te permite ver su historia completa en todos los servicios?",
        options: [
          "Buscar la palabra «error» en todos los logs del día y revisar los que mencionan pedidos.",
          "Filtrar por el identificador de correlación de esa petición, que está en todos sus logs.",
          "Pedir al cliente una captura de pantalla con la hora exacta y el mensaje que vio en la app.",
        ],
        answer: 1,
        explanation: "El identificador de correlación une los logs de una misma petición, vengan del servicio que vengan. Buscar «error» trae miles de líneas de otras peticiones.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los logs cuentan el detalle, pero son malos para ver tendencias. Para saber si hay un problema y cuán grande es, necesitas métricas.",
      },
    ],
    keyTakeaways: [
      "Escribe logs estructurados en JSON para poder filtrarlos y contarlos.",
      "Elige niveles con criterio y controla el nivel con una variable de entorno.",
      "Incluye un identificador de correlación en todos los logs de una petición.",
      "Nunca registres contraseñas, tokens ni datos personales innecesarios.",
    ],
  },
  {
    slug: "devops-metricas-red-y-percentiles",
    title: "Métricas: RED y percentiles",
    summary: "Contadores, gauges e histogramas; el método RED para medir un servicio, por qué la latencia se mira en percentiles y el problema de la cardinalidad.",
    skillId: "devops",
    level: "intermedio",
    minutes: 8,
    module: "Observabilidad",
    objective: "elegir el tipo de métrica correcto, medir un servicio con el método RED y leer percentiles de latencia.",
    blocks: [
      {
        type: "p",
        text: "El panel dice que tu API responde en 120 milisegundos en promedio. Todo bien, ¿no? Pero los clientes se quejan de que a veces tarda cinco segundos. El promedio esconde justo a los que sufren. Para ver lo que pasa de verdad hay que medir bien, y elegir qué medir.",
      },
      {
        type: "term",
        term: "Métrica",
        definition: "un número medido una y otra vez a lo largo del tiempo, como la cantidad de peticiones por segundo o la memoria en uso.",
      },
      { type: "h2", text: "Tres tipos de métricas" },
      {
        type: "compare",
        caption: "Cada tipo sirve para algo distinto",
        columns: ["Cómo se comporta", "Ejemplo"],
        rows: [
          { label: "Contador", values: ["Solo sube (o vuelve a cero al reiniciar)", "Peticiones totales, errores totales"] },
          { label: "Gauge", values: ["Sube y baja", "Memoria en uso, mensajes en una cola"] },
          { label: "Histograma", values: ["Reparte valores en rangos para ver su distribución", "Duración de las peticiones"] },
        ],
      },
      {
        type: "check",
        question: "Quieres medir cuántos trabajos hay esperando en una cola en cada momento. ¿Qué tipo de métrica usas?",
        options: ["Un contador, que suma cada trabajo que entra.", "Un gauge, porque el número sube y baja.", "Un histograma de los tiempos de espera."],
        answer: 1,
        explanation: "La cantidad de trabajos en espera aumenta cuando llegan y disminuye cuando se procesan. Un contador solo puede subir.",
      },
      { type: "h2", text: "El método RED" },
      {
        type: "p",
        text: "Para cualquier servicio que atiende peticiones (una API, un sitio web), tres métricas cuentan casi todo lo que le importa al usuario. Se conocen por sus iniciales en inglés: **RED**.",
      },
      {
        type: "list",
        items: [
          "**Rate (tasa):** cuántas peticiones por segundo recibe.",
          "**Errors (errores):** qué porcentaje de esas peticiones falla.",
          "**Duration (duración):** cuánto tardan en responder, lo que se llama **latencia**.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { metrics } from "@opentelemetry/api";

const meter = metrics.getMeter("api-tienda");
const duracion = meter.createHistogram("http.server.request.duration", { unit: "s" });

app.use((req, res, next) => {
  const inicio = performance.now();
  res.on("finish", () => {
    duracion.record((performance.now() - inicio) / 1000, {
      "http.route": req.route?.path ?? "desconocida",
      "http.response.status_code": res.statusCode,
    });
  });
  next();
});`,
        caption: "Un histograma de duración con la ruta y el código de respuesta como etiquetas.",
      },
      {
        type: "p",
        text: "Este histograma alcanza para las tres métricas RED: la cantidad de mediciones da la tasa, las que tienen código 500 o más dan los errores, y la distribución da la duración. Las **etiquetas** (ruta y código) permiten separar por ruta de la API. En la práctica, la instrumentación automática de OpenTelemetry ya registra esta métrica por ti.",
      },
      { type: "h2", text: "Percentiles, no promedios" },
      {
        type: "term",
        term: "Percentil",
        definition: "el valor por debajo del cual queda cierto porcentaje de las mediciones. Un p99 de 2 segundos significa que el 99 % tarda 2 segundos o menos, y el 1 % restante, más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la fila de un banco. Si 99 personas esperan un minuto y una espera dos horas, el promedio es de unos dos minutos y parece aceptable. Pero esa persona se fue furiosa y lo contó a todos. El p99 es mirar a esa persona.",
      },
      {
        type: "p",
        text: "Lo habitual es mirar el p50 (la experiencia típica), el p95 y el p99 (las peores experiencias comunes). Con mucho tráfico, el 1 % son miles de personas por día, y a menudo son tus mejores clientes: los que tienen carritos más grandes o más historial.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con la **cardinalidad**, la cantidad de combinaciones distintas de etiquetas. Si usas el ID de usuario o el ID de pedido como etiqueta, creas millones de series y tu sistema de métricas se vuelve lento y caro. Esos datos van en logs y trazas, no en etiquetas.",
      },
      {
        type: "try",
        prompt: "Tu API tiene un p50 de 80 ms y un p99 de 4 segundos. ¿Qué te dice eso? ¿Qué investigarías?",
        answer: "La mayoría de las peticiones son rápidas, pero una minoría es muchísimo más lenta: no es un problema general sino de algunos casos. Investigaría separando el p99 por ruta (¿es un endpoint en particular?) y buscando trazas de las peticiones lentas para ver en qué paso se pierde el tiempo, por ejemplo, una consulta sin índice o un servicio externo.",
      },
      {
        type: "check",
        question: "¿Cuál de estas etiquetas es una mala idea para una métrica de duración de peticiones?",
        options: ["La ruta de la petición, como `/pedidos/:id`.", "El código de respuesta, como 200 o 500.", "El email del usuario que hizo la petición."],
        answer: 2,
        explanation: "El email tiene un valor distinto por usuario: dispara la cardinalidad y además es un dato personal. La ruta con parámetros genéricos y el código de respuesta tienen pocos valores posibles.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las métricas te dicen que el p99 de `/checkout` subió. Para saber en qué parte del recorrido se pierde el tiempo, necesitas seguir una petición de punta a punta: las trazas.",
      },
    ],
    keyTakeaways: [
      "Contadores solo suben; gauges suben y bajan; histogramas muestran distribuciones.",
      "RED (tasa, errores, duración) resume la salud de un servicio que atiende peticiones.",
      "Mide la latencia con percentiles (p50, p95, p99), no con el promedio.",
      "No uses IDs de usuario o de pedido como etiquetas: disparan la cardinalidad.",
    ],
  },
  {
    slug: "devops-trazas-distribuidas-opentelemetry",
    title: "Trazas distribuidas con OpenTelemetry",
    summary: "Qué son una traza y un span, cómo viaja el contexto entre servicios y cómo leer una traza para encontrar el cuello de botella de una petición.",
    skillId: "devops",
    level: "intermedio",
    minutes: 8,
    module: "Observabilidad",
    objective: "leer una traza para encontrar el cuello de botella de una petición y explicar cómo viaja el contexto entre servicios.",
    blocks: [
      {
        type: "p",
        text: "Cuando un cliente confirma una compra, la petición pasa por la API, el servicio de pedidos, la base de datos, el servicio de pagos y el de recomendaciones. Tarda 840 milisegundos. ¿Cuál de ellos es el lento? Mirando los logs de cada servicio por separado, juntar las piezas es un rompecabezas.",
      },
      {
        type: "term",
        term: "Traza",
        definition: "el registro completo del recorrido de una petición a través de todos los servicios que tocó, con cuánto tardó cada paso.",
      },
      {
        type: "term",
        term: "Span",
        definition: "cada paso de una traza: una operación con nombre, hora de inicio, duración y el paso que la llamó (su padre).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el seguimiento de un paquete: «recibido en sucursal», «en camión», «en centro de distribución», «entregado», cada uno con su hora. Ves enseguida que estuvo tres días en el centro de distribución. Una traza hace eso con una petición.",
      },
      { type: "h2", text: "Leer una traza" },
      {
        type: "code",
        lang: "text",
        code: `traza 4bf92f35… (total 840 ms)
└─ POST /checkout                api           840 ms
   ├─ POST /pedidos              pedidos       610 ms
   │  ├─ INSERT pedidos          postgres       35 ms
   │  └─ POST /cobros            pagos         520 ms  ← cuello de botella
   └─ GET /recomendaciones       recos          90 ms`,
        caption: "Cada línea es un span; la sangría muestra quién llamó a quién.",
      },
      {
        type: "p",
        text: "El span de arriba, `POST /checkout`, es la petición completa: 840 ms. Adentro, `pedidos` tardó 610, y de esos, 520 fueron esperando a `pagos`. La base de datos, que todos sospechaban, solo tardó 35. Sin la traza, alguien habría pasado el día optimizando consultas.",
      },
      {
        type: "check",
        question: "En la traza de arriba, quieres que `/checkout` sea más rápido. ¿Qué tiene más sentido investigar primero?",
        options: [
          "La consulta `INSERT pedidos`, porque las bases de datos suelen ser lentas.",
          "La llamada a `pagos`, que se lleva 520 de los 840 ms.",
          "El servicio de recomendaciones.",
        ],
        answer: 1,
        explanation: "La traza muestra dónde se va el tiempo: optimizar los 35 ms de la base apenas cambiaría el total. Además, ¿las recomendaciones tienen que esperar al pago? Una traza también revela pasos que podrían ir en paralelo.",
      },
      { type: "h2", text: "Cómo viaja el contexto" },
      {
        type: "p",
        text: "Para que los spans de distintos servicios formen una sola traza, cada servicio tiene que pasarle al siguiente el identificador de la traza. Eso se llama **propagación de contexto**, y se hace con una cabecera HTTP estándar, `traceparent`.",
      },
      {
        type: "code",
        lang: "text",
        code: `traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
              │  │                                │                │
           versión  identificador de la traza   span que llama   muestreada`,
        caption: "La cabecera traceparent del estándar W3C Trace Context.",
      },
      {
        type: "p",
        text: "Cuando `pedidos` llama a `pagos`, agrega esa cabecera. `pagos` la lee, crea su span como hijo y la reenvía si llama a otro servicio. Lo bueno: con las librerías de OpenTelemetry no lo haces a mano. La instrumentación automática agrega y lee la cabecera en los clientes y servidores HTTP más usados.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// instrumentation.ts: se carga antes que tu app
import { NodeSDK } from "@opentelemetry/sdk-node";
import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";

const sdk = new NodeSDK({
  serviceName: "pedidos",
  traceExporter: new OTLPTraceExporter(), // usa OTEL_EXPORTER_OTLP_ENDPOINT
  instrumentations: [getNodeAutoInstrumentations()],
});
sdk.start();`,
        caption: "Unas líneas bastan para trazar HTTP, bases de datos y colas en Node.",
      },
      {
        type: "p",
        text: "El SDK instrumenta automáticamente Express, `fetch`, clientes de PostgreSQL y muchas librerías más. `OTLPTraceExporter` manda los spans con el protocolo estándar de OpenTelemetry a la dirección que indica una variable de entorno: un recolector o tu herramienta de observabilidad. Se arranca con `node --import ./instrumentation.js dist/server.js`.",
      },
      {
        type: "term",
        term: "Muestreo",
        definition: "guardar solo una parte de las trazas, por ejemplo el 10 %, para controlar el costo. Las trazas con errores o muy lentas conviene guardarlas siempre.",
      },
      {
        type: "try",
        prompt: "Un servicio de tu sistema no usa OpenTelemetry y no reenvía la cabecera `traceparent`. ¿Qué vas a ver en las trazas?",
        answer: "La traza se corta en ese servicio: verás un span de llamada hacia él, pero lo que pase adentro y en los servicios que llame después aparecerá como trazas separadas, sin relación con la original. Por eso conviene instrumentar todos los servicios del recorrido, aunque sea solo con la instrumentación automática.",
      },
      {
        type: "check",
        question: "Para ahorrar, tu equipo guarda solo el 1 % de las trazas, elegidas al azar. Un cliente reporta un pago que falló hace una hora. ¿Qué problema tiene esa configuración?",
        options: [
          "Ninguno: con el 1 % alcanza para ver cualquier problema, porque los mismos errores se repiten en muchas trazas.",
          "Seguramente la traza de ese pago no se guardó; conviene guardar siempre las trazas con errores o muy lentas.",
          "Que las trazas guardadas no tienen spans, así que no sirven para ver dónde falló el pago del cliente.",
        ],
        answer: 1,
        explanation: "El muestreo al azar descarta casi todas las trazas, incluidas las que más te interesan. Por eso se combina con reglas que guardan siempre las que tienen errores o duraciones fuera de lo normal.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No pongas datos sensibles en los atributos de los spans (contraseñas, tarjetas, tokens): las trazas se guardan y las ve mucha gente, igual que los logs.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes las tres señales. Falta decidir cuándo una señal amerita despertar a alguien a las tres de la mañana. Eso se define con SLO y alertas.",
      },
    ],
    keyTakeaways: [
      "Una traza muestra el recorrido de una petición; cada paso es un span con su duración.",
      "Leer una traza muestra dónde se va el tiempo de verdad, en lugar de adivinar.",
      "El contexto viaja entre servicios en la cabecera estándar `traceparent`.",
      "OpenTelemetry instrumenta automáticamente HTTP y bases de datos, y exporta a cualquier herramienta.",
    ],
  },
  {
    slug: "devops-slo-y-alertas",
    title: "SLO, presupuesto de error y alertas",
    summary: "Define objetivos de servicio medibles, usa el presupuesto de error para decidir y diseña alertas sobre síntomas, cada una con su runbook.",
    skillId: "devops",
    level: "avanzado",
    minutes: 8,
    module: "Observabilidad",
    objective: "definir un SLO para un servicio y diseñar alertas sobre síntomas con su runbook.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo configuró cuarenta alertas: CPU alta, memoria alta, disco al 80 %, cada error en los logs. El teléfono de guardia suena veinte veces por noche, casi siempre por nada. Un día suena por algo grave y nadie lo atiende: ya nadie cree en las alertas. Alertar más no es alertar mejor.",
      },
      {
        type: "term",
        term: "SLI",
        definition: "un indicador de nivel de servicio: un número que mide la experiencia del usuario, como el porcentaje de peticiones que responden bien y rápido.",
      },
      {
        type: "term",
        term: "SLO",
        definition: "un objetivo de nivel de servicio: la meta para ese indicador en un período, por ejemplo, «el 99,9 % de las peticiones responde bien en menos de 300 ms, medido en 30 días».",
      },
      { type: "h2", text: "Del indicador al objetivo" },
      {
        type: "p",
        text: "Un buen SLI se mide desde el punto de vista del usuario: «peticiones correctas sobre peticiones totales». Con él defines un SLO realista. Nunca es 100 %: ningún sistema es perfecto, y perseguir la perfección cuesta muchísimo y frena todos los cambios.",
      },
      {
        type: "term",
        term: "Presupuesto de error",
        definition: "lo que te permite fallar el SLO. Con 99,9 % de objetivo, el 0,1 % de las peticiones puede fallar en el período sin que incumplas la meta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el presupuesto de gastos del mes. Si a mitad de mes ya gastaste casi todo, frenas los gastos opcionales. Si te sobra, puedes darte un gusto. Con el presupuesto de error, si te queda margen, despliegas más rápido; si se está agotando, priorizas estabilidad.",
      },
      {
        type: "check",
        question: "Tu SLO es 99,9 % de peticiones correctas en 30 días. Vas por el día 15 y ya consumiste el 90 % del presupuesto de error. ¿Qué tiene más sentido?",
        options: [
          "Nada especial: el SLO se mide a fin de mes, y hasta entonces el presupuesto puede recuperarse solo.",
          "Frenar los cambios riesgosos y dedicar esfuerzo a la estabilidad hasta recuperar margen.",
          "Bajar el SLO a 99 % para cumplirlo, ya que 99,9 % resultó demasiado exigente.",
        ],
        answer: 1,
        explanation: "El presupuesto sirve para decidir con datos: si se agota, el equipo prioriza confiabilidad. Bajar la meta para cumplirla anula su propósito.",
      },
      { type: "h2", text: "Alertar sobre síntomas" },
      {
        type: "p",
        text: "Una alerta debería sonar cuando los usuarios sufren o están por sufrir, no cuando un número interno parece raro. CPU al 90 % no es un problema si la app responde bien. En cambio, «los errores están consumiendo el presupuesto diez veces más rápido de lo normal» sí lo es, aunque la CPU esté tranquila.",
      },
      {
        type: "compare",
        caption: "Alertas sobre causas frente a alertas sobre síntomas",
        columns: ["Sobre causas", "Sobre síntomas"],
        rows: [
          { label: "Ejemplo", values: ["CPU > 90 % durante 5 minutos", "El presupuesto de error se consume 10 veces más rápido de lo normal"] },
          { label: "Falsas alarmas", values: ["Muchas: el número sube sin afectar a nadie", "Pocas: solo suena si hay impacto"] },
          { label: "Problemas que no ve", values: ["Los que no imaginaste", "Pocos: mide lo que sienten los usuarios"] },
        ],
      },
      {
        type: "p",
        text: "No todo merece despertar a alguien. Lo urgente (los usuarios sufren ahora) va al teléfono de guardia. Lo importante pero no urgente (el disco se llenará en una semana) va a un ticket para el horario laboral.",
      },
      {
        type: "term",
        term: "Runbook",
        definition: "una guía corta para una alerta: qué significa, cómo confirmar el impacto, dónde mirar y qué pasos seguir para mitigarla.",
      },
      {
        type: "code",
        lang: "markdown",
        code: `# Alerta: checkout consume presupuesto de error rápido
**Qué significa:** fallan más pagos de lo normal; impacto directo en ventas.
**Confirmar:** panel "Checkout - RED", errores por código y por versión.
**Primeros pasos:**
1. ¿Hubo un despliegue en la última hora? → rollback a la imagen anterior.
2. ¿Falla solo la pasarela? → ver su página de estado; activar flag "pagos-reintento".
3. Si no mejora en 15 min → escalar a la guardia de pagos.`,
        caption: "Un runbook breve: lo justo para actuar a las 3 de la mañana sin pensar desde cero.",
      },
      {
        type: "try",
        prompt: "Tu servicio de búsqueda tiene estas alertas: CPU > 80 %, memoria > 70 %, «cualquier log de error» y «p99 > 1 s durante 10 minutos». ¿Cuáles mantendrías como urgentes y cuáles cambiarías?",
        answer: "Urgente: la del p99 > 1 s sostenido, porque mide lo que sienten los usuarios (mejor aún si está ligada a un SLO). CPU y memoria: sácalas de la guardia; sirven en paneles para investigar o como aviso no urgente de capacidad. «Cualquier log de error» genera ruido: reemplázala por una alerta sobre el porcentaje de errores.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una alerta sin runbook ni acción clara entrena al equipo a ignorarla. Si una alerta suena y la respuesta habitual es «no hacer nada», bórrala o conviértela en un aviso no urgente.",
      },
      {
        type: "check",
        question: "¿Cuál de estas alertas debería despertar a la persona de guardia?",
        options: [
          "La CPU de un servidor pasó el 85 %, sin cambios en errores ni latencia.",
          "El porcentaje de pagos fallidos triplicó lo normal en los últimos 10 minutos.",
          "Hay 3 mensajes de log con nivel `warn` en la última hora en el servicio de pagos.",
        ],
        answer: 1,
        explanation: "Los pagos fallidos son un síntoma que afecta a los usuarios y al negocio ahora mismo. Las otras dos no muestran impacto: pueden ir a un panel o a un ticket.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes publicar y vigilar. En el último módulo vas a ver lo que separa un pipeline de juguete de uno de producción: seguridad, incidentes, cómo medir la mejora y los errores más comunes.",
      },
    ],
    keyTakeaways: [
      "Un SLI mide la experiencia del usuario; un SLO es la meta para ese indicador en un período.",
      "El presupuesto de error convierte el SLO en decisiones: desplegar más o estabilizar.",
      "Alerta sobre síntomas que sufren los usuarios, no sobre causas internas.",
      "Cada alerta urgente necesita un runbook; si no hay acción, no debe despertar a nadie.",
    ],
  },
];

export default lessons;
