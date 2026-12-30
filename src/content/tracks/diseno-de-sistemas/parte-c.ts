import type { Lesson } from "../../types";

/** Diseño de sistemas, formato guiado. Comunicación asíncrona y producción (lecciones 16–22). Plan: docs/curriculum/diseno-de-sistemas.md */
const lessons: Lesson[] = [
  {
    slug: "diseno-sistemas-colas-y-eventos",
    title: "Colas, eventos y trabajo asíncrono",
    summary: "Saca del camino crítico el trabajo que puede esperar: colas de trabajo, publicación/suscripción y logs de eventos como Kafka.",
    skillId: "diseno-sistemas",
    level: "intermedio",
    minutes: 7,
    module: "Comunicación entre servicios",
    objective: "identificar qué trabajo puede salir del camino crítico y elegir entre una cola de trabajo, publicación/suscripción y un log de eventos.",
    blocks: [
      {
        type: "p",
        text: `Cuando alguien confirma una compra, tu servidor guarda el pedido, genera la factura, descuenta stock, manda un email y avisa al sistema de envíos. Todo antes de responder. Si el servidor de emails tarda cinco segundos, el cliente espera cinco segundos. Si se cae, la compra falla, aunque el pago haya salido bien.`,
      },
      {
        type: "term",
        term: "Camino crítico",
        definition: `los pasos que tienen que terminar antes de responderle al usuario. Todo lo que está ahí suma a la latencia y puede hacer fallar el pedido.`,
      },
      {
        type: "p",
        text: `La pregunta clave es qué necesita el usuario para ver «compra confirmada». Que el pedido esté guardado, sí. El email, la factura y el aviso a envíos pueden pasar unos segundos después. Ese trabajo puede salir del camino crítico.`,
      },
      { type: "h2", text: "La cola: dejar el trabajo anotado" },
      {
        type: "term",
        term: "Cola de mensajes",
        definition: `un intermediario que guarda mensajes de forma durable: un productor los deja y uno o varios consumidores los procesan a su ritmo.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es la comanda de un restaurante. El mesero anota el pedido, lo cuelga en la cocina y vuelve a atender mesas; no se queda parado esperando que el plato esté listo. Si llegan muchas comandas juntas, se acumulan y los cocineros las van sacando en orden.`,
      },
      {
        type: "diagram",
        caption: "El servidor responde en cuanto guarda el pedido y deja el evento en la cola; los consumidores trabajan después.",
        layout: "flow",
        nodes: [
          { label: "Servidor de pedidos", sub: "guarda y responde" },
          { label: "Cola", sub: "PedidoConfirmado", highlight: true },
          { label: "Consumidores", sub: "factura, email, envíos" },
        ],
      },
      {
        type: "list",
        items: [
          "**Desacople:** quien produce no necesita saber quién procesa ni que esté disponible ahora.",
          "**Absorbe picos:** si llegan diez mil pedidos en un minuto, la cola los guarda y nadie colapsa.",
          "**Escala por separado:** si la cola crece, sumas consumidores sin tocar al productor.",
        ],
      },
      {
        type: "check",
        question: "El servicio de emails se cae diez minutos. Con la cola en el medio, ¿qué pasa con las compras?",
        options: [
          "Fallan todas, porque el email de confirmación es parte de la compra y sin él no se puede cerrar.",
          "Siguen confirmándose; los emails se acumulan en la cola y se envían cuando el servicio vuelve.",
          "Se confirman, pero los emails de esos diez minutos se pierden y hay que reenviarlos a mano.",
        ],
        answer: 1,
        explanation: `La cola guarda los mensajes de forma durable. Cuando el consumidor vuelve, procesa lo pendiente. Esa es la gran ventaja: la falla de una parte no tumba a las demás.`,
      },
      { type: "h2", text: "Tres formas de repartir mensajes" },
      {
        type: "compare",
        caption: "Cola de trabajo, publicación/suscripción y log de eventos",
        columns: ["Quién recibe cada mensaje", "Ejemplos y uso típico"],
        rows: [
          { label: "Cola de trabajo", values: ["Un solo consumidor", "SQS, RabbitMQ: repartir tareas como generar PDFs"] },
          { label: "Publicación/suscripción", values: ["Todos los suscriptores interesados", "Avisar «pedido confirmado» a factura, stock y email"] },
          { label: "Log de eventos", values: ["Cada grupo lee a su ritmo y puede releer", "Kafka: historial de eventos que varios sistemas consumen"] },
        ],
      },
      {
        type: "p",
        text: `En publicación/suscripción, el servicio de pedidos solo anuncia «pasó esto». No sabe quién escucha. Mañana puedes sumar un servicio de puntos de fidelidad que se suscriba al mismo evento sin tocar el código de pedidos.`,
      },
      {
        type: "term",
        term: "Evento",
        definition: `un mensaje que cuenta algo que ya pasó, con nombre en pasado: «PedidoConfirmado», «UsuarioRegistrado». Quien lo recibe decide qué hacer.`,
      },
      {
        type: "try",
        prompt: "En el registro de una app pasan cinco cosas: guardar la cuenta, mandar email de bienvenida, crear el perfil en el CRM (el sistema de gestión de clientes), registrar el evento en analítica y devolver el token de sesión. ¿Qué dejarías en el camino crítico?",
        answer: `En el camino crítico: guardar la cuenta y devolver el token, porque sin eso el usuario no puede seguir. El email, el CRM y la analítica pueden salir de un evento «UsuarioRegistrado» que procesan consumidores aparte.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Lo asíncrono tiene un costo: ya no hay un solo lugar donde ver qué pasó, y una falla puede quedar escondida en una cola. Vigila siempre la edad del mensaje más viejo de cada cola: si crece, tus consumidores no dan abasto o están fallando.`,
      },
      {
        type: "check",
        question: "¿Cuál de estas operaciones NO conviene sacar del camino crítico con una cola?",
        options: [
          "Enviar la notificación de que el pedido salió del local.",
          "Verificar que el usuario tiene saldo antes de confirmar el pago.",
          "Generar el PDF de la factura y guardarlo para que el usuario lo descargue.",
        ],
        answer: 1,
        explanation: `La respuesta al usuario depende de esa verificación: no puedes decir «pago confirmado» y revisar el saldo después. Las otras dos pueden pasar segundos más tarde sin que el usuario lo note.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Las colas traen una pregunta incómoda: ¿qué pasa si un mensaje se pierde o llega dos veces? En la próxima lección vas a ver las garantías de entrega y cómo escribir consumidores que no dupliquen trabajo.`,
      },
    ],
    keyTakeaways: [
      "Deja en el camino crítico solo lo que el usuario necesita para recibir la respuesta.",
      "Una cola desacopla servicios, absorbe picos y permite escalar consumidores por separado.",
      "Cola de trabajo: un consumidor por mensaje; pub/sub: todos los suscriptores; log: cada grupo lee y relee a su ritmo.",
      "Vigila la edad del mensaje más viejo de cada cola.",
    ],
  },
  {
    slug: "diseno-sistemas-entrega-e-idempotencia",
    title: "Garantías de entrega e idempotencia",
    summary: "Mensajes que se pierden o llegan dos veces: garantías de entrega, consumidores idempotentes, el patrón outbox y las dead letter queues.",
    skillId: "diseno-sistemas",
    level: "avanzado",
    minutes: 8,
    module: "Comunicación entre servicios",
    objective: "escribir un consumidor idempotente y usar el patrón outbox, reintentos y una dead letter queue para no perder ni duplicar trabajo.",
    blocks: [
      {
        type: "p",
        text: `El consumidor de facturas recibe «PedidoConfirmado», genera la factura y, justo antes de avisarle a la cola que terminó, se reinicia. La cola no sabe si lo procesó, así que se lo vuelve a entregar a otro consumidor. Resultado: el cliente recibe dos facturas por la misma compra.`,
      },
      { type: "h2", text: "Tres garantías posibles" },
      {
        type: "list",
        items: [
          "**Como mucho una vez:** el mensaje puede perderse, pero nunca se repite. Sirve para métricas que no son críticas.",
          "**Al menos una vez:** nunca se pierde, pero puede llegar repetido. Es la garantía más común.",
          "**Exactamente una vez:** muy difícil de lograr de punta a punta; en la práctica se consigue con «al menos una vez» y consumidores idempotentes.",
        ],
      },
      {
        type: "check",
        question: "Tu cola ofrece «al menos una vez». ¿Qué tienes que suponer al escribir el consumidor?",
        options: [
          "Que cada mensaje llega exactamente una vez, porque la cola guarda cuáles ya entregó.",
          "Que un mismo mensaje puede llegar más de una vez y el consumidor tiene que tolerarlo.",
          "Que algunos mensajes se pierden en el camino y hay que reenviarlos a mano desde el productor.",
        ],
        answer: 1,
        explanation: `«Al menos una vez» garantiza que no se pierde, a cambio de posibles duplicados. El consumidor tiene que ser idempotente: procesar el mismo mensaje dos veces debe dar el mismo resultado que una.`,
      },
      { type: "h2", text: "Un consumidor idempotente" },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como el sello de «PAGADO» en una factura de papel. Si alguien te la trae dos veces, miras el sello y no pagas de nuevo. El consumidor hace lo mismo: anota qué mensajes ya procesó y, si uno vuelve, lo reconoce.`,
      },
      {
        type: "code",
        lang: "typescript",
        code: `async function alConfirmarPedido(evento: { id: string; pedidoId: string }) {
  await db.transaccion(async (tx) => {
    // Falla en silencio si este id ya estaba registrado (clave única)
    const esNuevo = await tx.eventosProcesados.insertarSiNoExiste(evento.id);
    if (!esNuevo) return; // duplicado: ya lo procesamos

    await tx.facturas.crear({ pedidoId: evento.pedidoId });
  });
}`,
        caption: "El id del evento se registra en la misma transacción que la factura: o pasan las dos cosas, o ninguna.",
      },
      {
        type: "p",
        text: `La clave está en la transacción. Registrar el id del evento y crear la factura ocurren juntos. Si el consumidor cae en el medio, no queda ninguna de las dos y el reintento empieza de cero. Si el evento llega por segunda vez, el registro ya existe y la función termina sin crear otra factura.`,
      },
      { type: "h2", text: "El problema de la doble escritura" },
      {
        type: "p",
        text: `Del otro lado hay un riesgo parecido. El servicio de pedidos guarda el pedido en la base y después publica el evento en la cola. Si se cae entre los dos pasos, el pedido existe pero nadie se entera: no hay factura ni envío.`,
      },
      {
        type: "term",
        term: "Patrón outbox",
        definition: `guardar el evento en una tabla de la propia base, dentro de la misma transacción que el cambio, y que otro proceso lo publique después en la cola.`,
      },
      {
        type: "diagram",
        caption: "Pedido y evento se guardan juntos; un proceso aparte lee la tabla outbox y publica. Si falla, reintenta.",
        layout: "flow",
        nodes: [
          { label: "Transacción", sub: "pedido + evento en outbox", highlight: true },
          { label: "Publicador", sub: "lee la tabla outbox" },
          { label: "Cola", sub: "entrega a consumidores" },
        ],
      },
      { type: "h2", text: "Cuando un mensaje falla una y otra vez" },
      {
        type: "p",
        text: `Si un consumidor falla por un problema pasajero, reintentar sirve. Pero conviene esperar cada vez más entre intentos (1, 2, 4, 8 segundos) con algo de azar, para no castigar a un servicio que se está recuperando. Eso se llama retroceso exponencial.`,
      },
      {
        type: "term",
        term: "Dead letter queue (DLQ)",
        definition: `una cola aparte donde van los mensajes que fallaron demasiadas veces, para revisarlos sin que bloqueen al resto.`,
      },
      {
        type: "try",
        prompt: "Un mensaje tiene un pedido con un dato mal formado y el consumidor falla siempre al procesarlo. Sin DLQ, la cola lo reintenta para siempre. ¿Qué problemas trae eso? ¿Qué harías con la DLQ?",
        answer: `El mensaje ocupa consumidores para siempre, puede frenar a los que vienen detrás y llena los logs de errores. Con una DLQ, tras unos pocos intentos se aparta; alguien recibe una alerta, corrige el dato o el código y vuelve a enviarlo a la cola principal.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: «tragarse» el error en el consumidor (atraparlo y no hacer nada) para que la cola no reintente. El mensaje desaparece y nadie se entera de que un cliente se quedó sin factura. Es mejor fallar a la vista y que el mensaje termine en la DLQ.`,
      },
      {
        type: "check",
        question: "¿Qué combinación te permite no perder pedidos y no duplicar facturas?",
        options: [
          "Garantía «como mucho una vez» y consumidores simples, para que ningún mensaje se procese dos veces.",
          "Outbox al publicar, «al menos una vez» y consumidores idempotentes, con DLQ para los que fallan siempre.",
          "Publicar el evento antes de guardar el pedido, para que nunca falte, y reintentar la factura si algo sale mal.",
        ],
        answer: 1,
        explanation: `El outbox asegura que el evento se publique si el pedido se guardó. «Al menos una vez» asegura que llegue. La idempotencia evita duplicados y la DLQ aparta lo que no se puede procesar. Publicar antes de guardar puede anunciar un pedido que nunca existió.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya sabes comunicar servicios sin perder trabajo. Empieza el bloque final: cómo se comporta todo esto en producción. Primero, cómo evitar que un servicio lento arrastre a todos los demás.`,
      },
    ],
    keyTakeaways: [
      "«Al menos una vez» es la garantía habitual: los mensajes pueden llegar repetidos.",
      "Un consumidor idempotente registra el id del evento en la misma transacción que su efecto.",
      "El patrón outbox evita perder eventos entre guardar y publicar.",
      "Reintenta con retroceso exponencial y aparta en una DLQ lo que falla siempre.",
    ],
  },
  {
    slug: "diseno-sistemas-resiliencia",
    title: "Resiliencia: timeouts, reintentos y circuit breakers",
    summary: "Evita que un servicio lento tumbe a los demás: timeouts, reintentos con retroceso, circuit breakers, rate limiting y degradación elegante.",
    skillId: "diseno-sistemas",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "proteger un servicio de las fallas de sus dependencias con timeouts, reintentos acotados, un circuit breaker y una respuesta degradada.",
    blocks: [
      {
        type: "p",
        text: `Tu tienda consulta a un servicio externo de recomendaciones para mostrar «productos que te pueden gustar». Un día ese servicio no se cae: se pone lento, tarda 30 segundos en responder. Tus servidores se quedan esperando, se acumulan pedidos, se agotan las conexiones y la tienda entera deja de funcionar. Por unas recomendaciones.`,
      },
      {
        type: "term",
        term: "Falla en cascada",
        definition: `cuando el problema de una pieza se contagia a las que dependen de ella, y de ahí a otras, hasta tumbar el sistema completo.`,
      },
      { type: "h2", text: "Timeouts: no esperar para siempre" },
      {
        type: "p",
        text: `La primera defensa es simple: toda llamada por la red debe tener un tiempo máximo de espera. Muchas librerías, por defecto, esperan muchísimo o para siempre. Con un timeout de 300 ms, si las recomendaciones no llegan a tiempo, sigues sin ellas.`,
      },
      {
        type: "code",
        lang: "typescript",
        code: `async function recomendaciones(usuarioId: string): Promise<Producto[]> {
  try {
    const res = await fetch(\`\${RECOS_URL}/usuarios/\${usuarioId}\`, {
      signal: AbortSignal.timeout(300), // como mucho 300 ms
    });
    if (!res.ok) throw new Error(\`recos respondió \${res.status}\`);
    return await res.json();
  } catch {
    return masVendidos; // degradación: una lista genérica ya calculada
  }
}`,
        caption: "Si el servicio tarda o falla, la página se muestra igual con los más vendidos.",
      },
      {
        type: "p",
        text: `\`AbortSignal.timeout(300)\` corta la llamada a los 300 ms. Si se corta o responde con error, el \`catch\` devuelve una lista de los más vendidos que ya tienes guardada. La página sale completa y rápida; solo pierde la personalización.`,
      },
      {
        type: "term",
        term: "Degradación elegante",
        definition: `seguir funcionando con menos funciones cuando falla una parte no esencial, en lugar de fallar por completo.`,
      },
      {
        type: "check",
        question: "El servicio de cálculo de envío está caído. ¿Qué respuesta degradada es más razonable para la tienda?",
        options: [
          "Mostrar un error 500 en toda la página de producto hasta que el servicio de envíos vuelva.",
          "Mostrar el producto y avisar «el costo de envío se calcula al finalizar la compra».",
          "Esperar a que el servicio vuelva antes de mostrar la página, aunque el usuario tenga que esperar.",
        ],
        answer: 1,
        explanation: `El usuario puede seguir mirando y comprando, y el envío se resuelve más adelante. Mostrar un error o esperar convierte la falla de una parte en la falla de toda la tienda.`,
      },
      { type: "h2", text: "Reintentos con cuidado" },
      {
        type: "p",
        text: `Reintentar ayuda ante fallas pasajeras, pero mal hecho empeora todo. Si mil servidores reintentan tres veces de inmediato contra un servicio saturado, le mandan cuatro veces más tráfico justo cuando menos puede. Reintenta pocas veces, con retroceso exponencial y azar, y solo operaciones idempotentes.`,
      },
      { type: "h2", text: "Circuit breaker: dejar de insistir" },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como el interruptor automático de la luz de tu casa. Si detecta un cortocircuito, corta la luz para que no se queme todo. Después de un rato lo vuelves a activar para probar. Si el problema sigue, vuelve a cortar.`,
      },
      {
        type: "term",
        term: "Circuit breaker",
        definition: `un mecanismo que, tras varias fallas seguidas de una dependencia, deja de llamarla un tiempo y responde de inmediato con la alternativa; luego prueba de a poco si ya se recuperó.`,
      },
      {
        type: "diagram",
        caption: "Los tres estados de un circuit breaker.",
        layout: "flow",
        nodes: [
          { label: "Cerrado", sub: "llama normalmente" },
          { label: "Abierto", sub: "demasiadas fallas: no llama", highlight: true },
          { label: "Semiabierto", sub: "prueba con pocos pedidos" },
        ],
      },
      {
        type: "p",
        text: `Mientras está abierto, tus servidores no gastan conexiones esperando a un servicio que no responde, y ese servicio recibe un respiro para recuperarse. Si las pruebas en semiabierto salen bien, vuelve a cerrado.`,
      },
      { type: "h2", text: "Rate limiting: protegerte de los demás" },
      {
        type: "p",
        text: `La amenaza también puede venir de afuera: un cliente con un error que reintenta en bucle, o un bot. Un límite de pedidos por usuario o por IP en un tiempo dado (rate limiting) responde \`429 Too Many Requests\` a quien se pasa y protege la capacidad para el resto.`,
      },
      {
        type: "try",
        prompt: "Tu servicio de pagos depende de un proveedor externo que a veces tarda. Piensa qué timeout, cuántos reintentos y qué respuesta degradada usarías. ¿Hay algo que no puedes degradar?",
        answer: `Un timeout de pocos segundos, uno o dos reintentos con retroceso usando una clave de idempotencia (para no cobrar dos veces) y un circuit breaker. El pago en sí no se puede «inventar»: la degradación honesta es avisar «no pudimos procesar el pago, intenta de nuevo» o dejar el pedido pendiente y confirmar después.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: reintentar en cada capa. Si el navegador, el balanceador, tu servicio y la librería reintentan tres veces cada uno, un pedido fallido se puede convertir en decenas de llamadas. Decide en qué capa se reintenta y desactívalo en las demás.`,
      },
      {
        type: "check",
        question: "Un servicio de inventario falla el 100 % de las llamadas hace dos minutos. ¿Qué hace un circuit breaker bien configurado?",
        options: [
          "Sigue llamando y reintentando cada pedido hasta que funcione, con reintentos cada vez más seguidos.",
          "Se abre: deja de llamar por un tiempo, responde con la alternativa y luego prueba con pocos pedidos.",
          "Reinicia el servicio de inventario y le manda de golpe todos los pedidos que quedaron pendientes.",
        ],
        answer: 1,
        explanation: `El circuit breaker protege a quien llama y le da aire a quien falla. No arregla el servicio caído; evita que la falla se propague y detecta solo cuándo volvió.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Para saber que un circuit breaker se abrió, que una cola crece o que el p99 se disparó, tienes que poder ver dentro del sistema. Eso es la observabilidad, el tema de la próxima lección.`,
      },
    ],
    keyTakeaways: [
      "Toda llamada por la red necesita un timeout.",
      "Ante la falla de una parte no esencial, degrada en lugar de fallar por completo.",
      "Reintenta poco, con retroceso exponencial, solo operaciones idempotentes y en una sola capa.",
      "Un circuit breaker deja de llamar a una dependencia que falla; el rate limiting te protege de excesos.",
    ],
  },
  {
    slug: "diseno-sistemas-observabilidad",
    title: "Observabilidad: métricas, logs y trazas",
    summary: "Cómo ver qué pasa dentro de un sistema distribuido: métricas para saber que algo va mal, logs y trazas para saber dónde, y alertas por síntomas.",
    skillId: "diseno-sistemas",
    level: "intermedio",
    minutes: 7,
    module: "En producción",
    objective: "elegir qué métricas, logs y trazas necesita un sistema distribuido y definir alertas basadas en lo que sienten los usuarios.",
    blocks: [
      {
        type: "p",
        text: `Un usuario reclama: «el pago tardó un minuto». Tu sistema tiene un balanceador, cinco servicios, dos colas y tres bases de datos. ¿Dónde se fue ese minuto? Sin forma de ver adentro, el equipo adivina, reinicia cosas al azar y espera que se arregle solo.`,
      },
      {
        type: "term",
        term: "Observabilidad",
        definition: `la capacidad de entender qué está pasando dentro de un sistema mirando lo que emite: números, registros y recorridos de cada pedido.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como el tablero de un auto. El velocímetro y el indicador de temperatura (métricas) te dicen que algo va mal. El historial del mecánico (logs) te cuenta qué pasó. Y si pudieras seguir una gota de combustible del tanque al motor, eso sería una traza.`,
      },
      { type: "h2", text: "Las tres señales" },
      {
        type: "compare",
        caption: "Métricas, logs y trazas responden preguntas distintas",
        columns: ["Qué es", "Responde"],
        rows: [
          { label: "Métricas", values: ["Números agregados en el tiempo: pedidos por segundo, errores, p99", "¿Algo va mal? ¿Desde cuándo?"] },
          { label: "Logs", values: ["Registros de eventos puntuales, con detalle", "¿Qué pasó exactamente en este pedido?"] },
          { label: "Trazas", values: ["El recorrido de un pedido por todos los servicios, con tiempos", "¿En qué servicio se fue el tiempo?"] },
        ],
      },
      {
        type: "term",
        term: "Traza distribuida",
        definition: `el recorrido de un pedido a través de varios servicios, unido por un identificador común, con cuánto tardó cada paso.`,
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "nivel": "error",
  "mensaje": "falló el cobro",
  "servicio": "pagos",
  "traceId": "4bf92f3577b34da6a3ce929d0e0e4736",
  "pedidoId": "p_7781",
  "duracionMs": 61234,
  "causa": "timeout del proveedor de tarjetas"
}`,
        caption: "Un log estructurado: campos que se pueden buscar y un traceId que lo une con la traza completa.",
      },
      {
        type: "p",
        text: `Un log en JSON con campos fijos se puede filtrar: «todos los errores del servicio pagos en la última hora». El \`traceId\` es el hilo: el mismo valor aparece en los logs de cada servicio que tocó ese pedido. Hoy lo habitual es generarlo con OpenTelemetry, un estándar abierto que soportan casi todas las herramientas.`,
      },
      {
        type: "check",
        question: "La métrica de p99 de pagos saltó de 800 ms a 60 segundos. ¿Qué señal te ayuda más a encontrar en qué servicio se va el tiempo?",
        options: [
          "La métrica de CPU de los servidores de pagos, para ver cuál está más cargado en ese momento.",
          "Las trazas de algunos pagos lentos, que muestran cuánto tardó cada servicio del recorrido.",
          "El log de arranque de la aplicación, que muestra qué versión de cada servicio está corriendo.",
        ],
        answer: 1,
        explanation: `La métrica te avisó que algo va mal. La traza de un pedido lento muestra cada paso con su duración: ahí ves, por ejemplo, que el proveedor de tarjetas tardó 60 segundos.`,
      },
      { type: "h2", text: "Qué medir en cada servicio" },
      {
        type: "list",
        items: [
          "**Tráfico:** cuántos pedidos por segundo recibe.",
          "**Errores:** qué porcentaje falla.",
          "**Latencia:** p50 y p99, no el promedio.",
          "**Saturación:** qué tan cerca está de su límite (CPU, memoria, conexiones, largo de las colas).",
        ],
      },
      {
        type: "p",
        text: `Estas cuatro señales, que Google popularizó como las «señales doradas», cubren lo esencial de casi cualquier servicio. Para colas, suma la edad del mensaje más viejo; para cachés, la tasa de aciertos.`,
      },
      { type: "h2", text: "Alertas que valen la pena" },
      {
        type: "p",
        text: `Una alerta despierta a alguien a las tres de la mañana. Por eso debe avisar de algo que los usuarios sienten y que requiere acción. «La CPU está al 85 %» puede no afectar a nadie. «El 5 % de los pagos está fallando» sí, y conviene que alguien lo mire ya.`,
      },
      {
        type: "try",
        prompt: "Tu equipo tiene estas alertas: CPU mayor a 70 %, disco mayor a 80 %, tasa de errores del checkout mayor a 2 % durante 5 minutos, y un servidor reiniciado. ¿Cuáles despertarían a alguien de noche y cuáles irían a un panel para revisar de día?",
        answer: `De noche: la tasa de errores del checkout, porque es un síntoma que sienten los usuarios y cuesta ventas. El disco al 80 % conviene revisarlo de día antes de que se llene. La CPU alta y un servidor reiniciado, si los usuarios no lo notan, van al panel: son causas, no síntomas.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: alertar por todo. Si suenan veinte alertas por día y casi ninguna importa, el equipo aprende a ignorarlas y se pierde la que sí importaba. Pocas alertas, por síntomas y atadas a tus SLO.`,
      },
      {
        type: "check",
        question: "Quieres saber si tu sistema cumple el SLO de «99,9 % de pagos exitosos por mes». ¿Qué necesitas medir?",
        options: [
          "El uso de CPU de los servidores de pagos durante todo el mes, minuto a minuto.",
          "Cuántos pagos hubo y cuántos fallaron, como métrica, para calcular el porcentaje exitoso.",
          "Cuántas líneas de log escribe el servicio de pagos por día, y cuántas son de nivel error.",
        ],
        answer: 1,
        explanation: `El SLO habla de pagos exitosos, así que mides exactamente eso: total de pagos y fallidos. Con esa métrica sabes cuánto margen de error te queda en el mes y puedes alertar si lo gastas muy rápido.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Un sistema que se ve bien también tiene que estar bien protegido. En la próxima lección vas a ubicar la seguridad en el diagrama: quién entra, cómo se protegen los datos y dónde viven los secretos.`,
      },
    ],
    keyTakeaways: [
      "Métricas dicen que algo va mal; logs, qué pasó; trazas, dónde se fue el tiempo.",
      "Usa logs estructurados con un traceId que una todo el recorrido de un pedido.",
      "Mide tráfico, errores, latencia y saturación en cada servicio.",
      "Alerta por síntomas que sienten los usuarios, atados a tus SLO, no por todo.",
    ],
  },
  {
    slug: "diseno-sistemas-seguridad-en-el-diseno",
    title: "Seguridad en el diseño",
    summary: "Dónde va la seguridad en un diagrama: autenticación en el borde, permisos entre servicios, cifrado, secretos y protección contra abusos.",
    skillId: "diseno-sistemas",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "ubicar en el diagrama de un sistema la autenticación, la autorización, el cifrado, los secretos y la protección contra abusos.",
    blocks: [
      {
        type: "p",
        text: `Tu diagrama se ve bien: balanceador, servicios, caché, colas, bases. Pero cualquiera que llegue a la red interna puede llamar al servicio de pagos, la contraseña de la base está escrita en el código y la base acepta conexiones desde internet. La seguridad no es una caja más: atraviesa todo el diagrama.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un edificio de oficinas. Hay control en la puerta (autenticación), cada tarjeta abre solo los pisos que corresponden (autorización), las cajas fuertes están en salas cerradas (red privada) y las llaves maestras no se dejan colgadas en la recepción (secretos).`,
      },
      { type: "h2", text: "Quién eres y qué puedes hacer" },
      {
        type: "term",
        term: "Autenticación",
        definition: `comprobar quién es el que hace el pedido, por ejemplo con una contraseña y un token de sesión.`,
      },
      {
        type: "term",
        term: "Autorización",
        definition: `decidir si ese alguien, ya identificado, puede hacer esta operación concreta sobre este dato concreto.`,
      },
      {
        type: "p",
        text: `La autenticación suele resolverse en el borde, en un API gateway (la puerta de entrada común a todos los servicios) o en cada servicio con un token firmado que todos pueden verificar. La autorización, en cambio, tiene que revisarse donde está el dato: el servicio de pedidos debe comprobar que el pedido 81 es de quien lo pide, no solo que está conectado.`,
      },
      {
        type: "check",
        question: "Un usuario conectado cambia en la URL `/pedidos/81` por `/pedidos/82` y ve el pedido de otra persona. ¿Qué falló?",
        options: [
          "La autenticación: el usuario no debería poder conectarse si después intenta ver pedidos ajenos.",
          "La autorización: el servicio no verificó que el pedido 82 pertenezca a ese usuario.",
          "El cifrado: la URL debería ir cifrada para que nadie pueda ver ni cambiar el número de pedido.",
        ],
        answer: 1,
        explanation: `El usuario es quien dice ser; el problema es que el servicio no comprobó si ese dato es suyo. Es una de las fallas más comunes en APIs reales, y se evita revisando la pertenencia en cada operación.`,
      },
      { type: "h2", text: "Capas en el diagrama" },
      {
        type: "diagram",
        caption: "Solo el borde está expuesto a internet; las bases viven en una red privada y cada capa tiene sus controles.",
        layout: "nested",
        root: {
          label: "Tu sistema",
          children: [
            { label: "Borde público", sub: "HTTPS, rate limiting, autenticación" },
            {
              label: "Red privada",
              sub: "sin acceso desde internet",
              highlight: true,
              children: [
                { label: "Servicios", sub: "autorizan cada operación" },
                { label: "Bases y colas", sub: "cifradas, solo desde los servicios" },
              ],
            },
          ],
        },
      },
      {
        type: "list",
        items: [
          "**Cifrado en tránsito:** HTTPS hacia afuera y conexiones cifradas también entre servicios.",
          "**Cifrado en reposo:** discos y copias de seguridad cifrados, algo que las bases gestionadas ofrecen sin esfuerzo.",
          "**Red privada:** las bases y colas no tienen dirección pública; solo los servicios pueden llegar.",
          "**Mínimo privilegio:** cada servicio tiene solo los permisos que necesita; el de emails no puede leer pagos.",
        ],
      },
      { type: "h2", text: "Secretos y abusos" },
      {
        type: "term",
        term: "Secreto",
        definition: `una credencial que da acceso a algo: la contraseña de la base, la clave de una API de pagos, la llave que firma los tokens.`,
      },
      {
        type: "p",
        text: `Los secretos no van en el código ni en el repositorio: se guardan en un gestor de secretos y la app los recibe al arrancar. Así se pueden rotar sin volver a desplegar y no quedan en el historial de git para siempre.`,
      },
      {
        type: "try",
        prompt: "Diseñas el endpoint de inicio de sesión de una app bancaria. ¿Qué abusos puede sufrir y qué pondrías en el diseño para frenarlos?",
        answer: `Pueden probar miles de contraseñas contra una cuenta o una misma contraseña contra miles de cuentas. Conviene rate limiting por cuenta y por IP, demoras crecientes tras intentos fallidos, segundo factor de autenticación, contraseñas guardadas con un hash lento (como Argon2) y alertas ante patrones raros.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: confiar en la red interna («si llegó hasta acá, es de los nuestros»). Si un atacante entra a un servicio, la red plana le abre todos los demás. Pide autenticación también entre servicios y limita qué puede hablar con qué.`,
      },
      {
        type: "check",
        question: "Un servicio de reportes solo necesita leer pedidos. Hoy se conecta a la base con el mismo usuario que el servicio de pedidos, que puede escribir y borrar. ¿Qué cambiarías?",
        options: [
          "Nada: es más simple compartir el usuario, y reportes nunca va a mandar una consulta que escriba.",
          "Darle un usuario propio de solo lectura, idealmente sobre una réplica, siguiendo el mínimo privilegio.",
          "Darle permisos de administrador por si algún día necesita más, así no hay que tocar la configuración.",
        ],
        answer: 1,
        explanation: `Con mínimo privilegio, si el servicio de reportes tiene una falla o lo atacan, el daño se limita a leer. Usar una réplica además evita que sus consultas pesadas afecten al servicio principal.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `El diseño está completo en el papel. Falta comprobar que aguanta la carga que estimaste y poder cambiarlo sin cortar el servicio. En la próxima lección vas a ver pruebas de carga y despliegues sin caídas.`,
      },
    ],
    keyTakeaways: [
      "Autenticación (quién eres) va en el borde; autorización (qué puedes hacer) se revisa donde está el dato.",
      "Solo el borde se expone a internet; bases y colas viven en una red privada.",
      "Cifra en tránsito y en reposo, y da a cada servicio el mínimo privilegio.",
      "Los secretos van en un gestor de secretos, nunca en el código.",
    ],
  },
  {
    slug: "diseno-sistemas-pruebas-de-carga-y-despliegues",
    title: "Pruebas de carga y despliegues sin caídas",
    summary: "Comprueba que el diseño aguanta la carga estimada con una prueba de carga, y publica cambios con canary y migraciones compatibles.",
    skillId: "diseno-sistemas",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "verificar con una prueba de carga que un servicio cumple su meta de latencia y desplegar cambios con canary y migraciones compatibles hacia atrás.",
    blocks: [
      {
        type: "p",
        text: `Estimaste que el checkout tendrá 2.000 pedidos por segundo en el evento de ofertas. El diseño parece aguantarlo. Pero «parece» no alcanza: el día del evento no es momento de descubrir que la base se satura en 800. Y si encuentras el problema, vas a tener que publicar un arreglo sin cortar la tienda.`,
      },
      { type: "h2", text: "Pruebas de carga" },
      {
        type: "term",
        term: "Prueba de carga",
        definition: `simular muchos usuarios a la vez contra tu sistema para medir cómo responde y encontrar su límite antes de que lo encuentren los usuarios reales.`,
      },
      {
        type: "code",
        lang: "javascript",
        code: `import http from "k6/http";

export const options = {
  stages: [
    { duration: "2m", target: 500 },  // sube de a poco
    { duration: "5m", target: 500 },  // se mantiene
    { duration: "1m", target: 0 },
  ],
  thresholds: {
    http_req_duration: ["p(99)<800"], // la meta: p99 menor a 800 ms
    http_req_failed: ["rate<0.01"],   // menos del 1 % de errores
  },
};

export default function () {
  http.get("https://staging.tienda.example/api/productos/42");
}`,
        caption: "Una prueba con k6: 500 usuarios virtuales y metas que hacen fallar la prueba si no se cumplen.",
      },
      {
        type: "p",
        text: `El script sube hasta 500 usuarios virtuales en dos minutos, los mantiene cinco y baja. Los \`thresholds\` traducen tu meta a números: si el p99 pasa de 800 ms o fallan más del 1 % de los pedidos, la prueba falla. Corre contra un entorno de prueba parecido a producción, nunca contra la tienda real sin avisar.`,
      },
      {
        type: "check",
        question: "Durante la prueba, el p99 se mantiene bien hasta 1.200 pedidos por segundo y después se dispara, mientras la CPU de la base llega al 100 %. ¿Qué aprendiste?",
        options: [
          "Que hay que agregar más servidores de app, porque son los que reciben los pedidos de los usuarios.",
          "Que la base es el cuello de botella; ahí conviene mirar índices, caché o réplicas antes del evento.",
          "Que la prueba está mal, porque la app debería escalar sola y nunca llegar al 100 % de CPU en la base.",
        ],
        answer: 1,
        explanation: `La saturación está en la base, así que sumar servidores de app no ayuda y hasta la cargaría más. Es exactamente lo que busca una prueba de carga: encontrar el límite y dónde está, a tiempo para arreglarlo.`,
      },
      { type: "h2", text: "Desplegar sin cortar el servicio" },
      {
        type: "p",
        text: `Con servidores sin estado detrás de un balanceador, puedes reemplazarlos de a uno: sacas uno del reparto, lo actualizas, esperas que pase readiness y sigues con el siguiente. Eso es un despliegue gradual. Pero si la versión nueva tiene un error, igual termina llegando a todos.`,
      },
      {
        type: "term",
        term: "Despliegue canary",
        definition: `publicar la versión nueva primero para una parte pequeña del tráfico, comparar sus métricas con la versión anterior y recién después ampliarla a todos.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `El nombre viene de los canarios que los mineros bajaban a la mina: si el pájaro se descomponía, había gas y todos salían antes de que fuera tarde. El 5 % del tráfico es tu canario: si sus errores suben, vuelves atrás antes de afectar al resto.`,
      },
      {
        type: "diagram",
        caption: "Un canary: se avanza solo si las métricas de la versión nueva se parecen a las de la anterior.",
        layout: "flow",
        nodes: [
          { label: "5 % a la versión nueva", highlight: true },
          { label: "Comparar errores y p99", sub: "unos minutos" },
          { label: "25 %, 50 %, 100 %", sub: "o volver atrás" },
        ],
      },
      { type: "h2", text: "Migraciones de base compatibles" },
      {
        type: "p",
        text: `Durante un despliegue conviven la versión vieja y la nueva, leyendo la misma base. Si renombras una columna de golpe, la versión vieja se rompe en ese mismo instante. Por eso los cambios de esquema se hacen en pasos compatibles: expandir, migrar y recién después contraer.`,
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Expandir:** agregas la columna nueva sin borrar la vieja.",
          "**Migrar:** la app escribe en las dos y copias los datos viejos a la nueva.",
          "**Cambiar lecturas:** la app empieza a leer la nueva.",
          "**Contraer:** cuando nada usa la vieja, la borras en un despliegue aparte.",
        ],
      },
      {
        type: "try",
        prompt: "Quieres cambiar la columna `nombre_completo` por dos columnas, `nombre` y `apellido`, sin cortar la app. Escribe los pasos.",
        answer: `1) Agregar \`nombre\` y \`apellido\`, permitiendo vacíos. 2) Desplegar una versión que escriba en las tres columnas. 3) Completar \`nombre\` y \`apellido\` en los registros viejos con un proceso por lotes. 4) Desplegar una versión que lea las columnas nuevas. 5) Cuando ninguna versión use \`nombre_completo\`, borrarla.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: probar la carga con datos de juguete. Una tabla con 100 filas responde rápido con o sin índice; con 50 millones, no. Usa volúmenes de datos parecidos a los reales, o las conclusiones de la prueba no valen.`,
      },
      {
        type: "check",
        question: "Un canary con el 5 % del tráfico muestra el triple de errores que la versión anterior. ¿Qué haces?",
        options: [
          "Ampliar al 100 % del tráfico para tener más datos sobre el error y encontrarlo más rápido.",
          "Volver atrás el canary y analizar los errores antes de intentar de nuevo.",
          "Esperar un día a ver si los errores bajan solos a medida que se calientan las cachés.",
        ],
        answer: 1,
        explanation: `El canary existe para esto: la falla afectó solo al 5 % y se puede revertir en minutos. Ampliarlo o esperar convierte un problema pequeño en uno grande.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Tienes todas las piezas. En la última lección vas a juntarlas para diseñar un sistema clásico de punta a punta, siguiendo el método completo, y a repasar los errores más comunes.`,
      },
    ],
    keyTakeaways: [
      "Una prueba de carga encuentra el límite del sistema y dónde está, antes que los usuarios.",
      "Escribe la meta como umbrales (p99, tasa de errores) que hagan fallar la prueba.",
      "Un canary expone la versión nueva a poco tráfico y permite volver atrás rápido.",
      "Cambia el esquema en pasos compatibles: expandir, migrar, cambiar lecturas y contraer.",
    ],
  },
  {
    slug: "diseno-sistemas-caso-practico-acortador-de-urls",
    title: "Caso práctico: un acortador de URLs",
    summary: "Aplica el método completo a un acortador de URLs: requisitos, estimaciones, API, generación de códigos, caché, analítica asíncrona y errores comunes.",
    skillId: "diseno-sistemas",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "aplicar el método completo de diseño a un acortador de URLs y justificar cada decisión con su alternativa y su costo.",
    blocks: [
      {
        type: "p",
        text: `Una empresa quiere un servicio para acortar enlaces, como los que ves en publicaciones de redes sociales: pegas una URL larguísima y recibes algo como \`ejem.link/aZ3kP9q\`. Parece trivial, pero obliga a usar casi todo lo que viste: estimaciones, caché, generación de identificadores y trabajo asíncrono.`,
      },
      { type: "h2", text: "Pasos 1 y 2: requisitos y estimaciones" },
      {
        type: "list",
        items: [
          "**Funcionales:** dada una URL larga, devolver una corta y única; al visitar la corta, redirigir a la larga.",
          "**No funcionales:** redirección muy rápida (p99 menor a 50 ms), alta disponibilidad, códigos difíciles de adivinar.",
          "**Fuera de alcance:** cuentas de usuario y analítica detallada.",
        ],
      },
      {
        type: "code",
        lang: "text",
        code: `URLs nuevas por mes:         100 M   → unas 40 escrituras/s
Lecturas por cada escritura:  100     → unas 4.000 lecturas/s (pico ~12.000)
Tamaño por registro:          ~500 B
Almacenamiento en 10 años:    100 M × 12 × 10 × 500 B ≈ 6 TB
Códigos de 7 caracteres:      62^7 ≈ 3,5 billones de combinaciones`,
        caption: "Base62 usa 62 símbolos: dígitos, minúsculas y mayúsculas.",
      },
      {
        type: "p",
        text: `La conclusión salta a la vista: es un sistema con muchísimas más lecturas que escrituras. La redirección es el camino crítico y la caché va a ser protagonista. Las escrituras son modestas y los datos caben en pocas máquinas.`,
      },
      {
        type: "check",
        question: "Con 4.000 lecturas y 40 escrituras por segundo, ¿dónde conviene poner el esfuerzo del diseño?",
        options: [
          "En escalar las escrituras con sharding desde el primer día, por si el tráfico crece de golpe.",
          "En que la redirección sea rapidísima: caché delante de la base y servidores sin estado.",
          "En una cola para las escrituras, porque son el cuello de botella de un acortador de enlaces.",
        ],
        answer: 1,
        explanation: `Cien lecturas por cada escritura: el esfuerzo va a la lectura. 40 escrituras por segundo las atiende sin problema una base común; ni sharding ni colas para crear enlaces se justifican con estos números.`,
      },
      { type: "h2", text: "Paso 3: la API" },
      {
        type: "code",
        lang: "http",
        code: `POST /api/enlaces   { "url": "https://ejemplo.com/un/articulo/largo" }
← 201 { "codigo": "aZ3kP9q", "corta": "https://ejem.link/aZ3kP9q" }

GET /aZ3kP9q
← 302 Found
   Location: https://ejemplo.com/un/articulo/largo`,
        caption: "Crear un enlace y usarlo.",
      },
      {
        type: "p",
        text: `¿Por qué \`302\` y no \`301\`? Un \`301\` es permanente: el navegador lo guarda y las próximas visitas ni pasan por tu servidor. Es más barato, pero pierdes la posibilidad de contar clics o cambiar el destino. Es un trade-off que conviene decir en voz alta.`,
      },
      { type: "h2", text: "Paso 4: generar el código corto" },
      {
        type: "compare",
        caption: "Tres formas de generar el código y su costo",
        columns: ["Cómo funciona", "Costo"],
        rows: [
          { label: "Contador global en base62", values: ["Cada enlace toma el siguiente número", "Un punto de coordinación y códigos adivinables"] },
          { label: "Rangos preasignados", values: ["Cada servidor reserva un bloque de números y lo usa localmente", "Un servicio que reparte bloques; hay que mezclar para que no sean predecibles"] },
          { label: "Aleatorio con verificación", values: ["7 caracteres al azar; si ya existe, se reintenta", "Algún reintento raro; muy simple"] },
        ],
      },
      {
        type: "p",
        text: `Con 3,5 billones de combinaciones y unos 12.000 millones de enlaces en diez años, el aleatorio casi nunca choca. Una restricción de unicidad en la base detecta el choque y se reintenta. Elijo esa opción porque priorizamos simplicidad y códigos no adivinables, a costa de un reintento ocasional.`,
      },
      { type: "h2", text: "El diseño completo" },
      {
        type: "diagram",
        caption: "La redirección casi siempre se resuelve en la caché; los clics se registran por una cola, fuera del camino crítico.",
        layout: "flow",
        nodes: [
          { label: "Balanceador", sub: "dos copias" },
          { label: "Servicio de redirección", sub: "sin estado" },
          { label: "Caché (Redis)", sub: "enlaces populares", highlight: true },
          { label: "Base clave-valor", sub: "replicada" },
          { label: "Cola de clics", sub: "analítica asíncrona" },
        ],
      },
      {
        type: "p",
        text: `Los enlaces siguen una ley de potencias: unos pocos reciben la mayoría de las visitas, así que una caché con LRU absorbe casi todas las lecturas. Como un enlace casi nunca cambia, alcanza con un TTL largo y borrarlo si se edita. Los clics se publican en una cola para que contar no sume latencia a la redirección.`,
      },
      {
        type: "try",
        prompt: "Paso 5, profundizar: ¿qué riesgos de seguridad y abuso tiene un acortador abierto a cualquiera? Piensa al menos dos y qué harías con cada uno.",
        answer: `Uno: se usa para esconder enlaces de phishing o malware; conviene verificar los destinos contra listas de dominios maliciosos y permitir denunciar enlaces. Dos: alguien crea millones de enlaces con un script; se frena con rate limiting por IP o por cuenta. También conviene que los códigos no sean secuenciales, para que no se puedan recorrer.`,
      },
      { type: "h2", text: "Errores comunes en cualquier diseño" },
      {
        type: "list",
        items: [
          "Nombrar tecnologías antes de entender los requisitos.",
          "Diseñar para una escala mil veces mayor de la estimada.",
          "Ignorar qué pasa cuando cae cada pieza.",
          "Elegir sin decir la alternativa descartada ni el costo.",
        ],
      },
      {
        type: "check",
        question: "En una entrevista, el entrevistador pregunta: «¿qué pasa si se cae Redis?». ¿Cuál es la mejor respuesta para este diseño?",
        options: [
          "Que el sistema deja de funcionar, porque todas las lecturas pasan por Redis y la base no tiene copia de los datos.",
          "Las lecturas van a la base, más lentas; conviene Redis replicado y probar con carga que la base aguanta sin caché.",
          "Que Redis no se cae porque guarda todo en memoria, y la memoria no falla como un disco.",
        ],
        answer: 1,
        explanation: `La caché es una optimización, no la fuente de la verdad: si cae, se lee de la base. La pregunta de fondo es si la base aguanta el golpe, y eso se responde con redundancia y una prueba de carga, no con suposiciones.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Terminaste la ruta. Para practicar, toma una app que uses (un delivery, una billetera, un chat) y escribe su diseño siguiendo los cinco pasos, como un documento de una página. Después compáralo con lo que viste en cada lección: ese ejercicio vale más que memorizar cualquier diagrama.`,
      },
    ],
    keyTakeaways: [
      "Las estimaciones mostraron un sistema de lecturas: la caché es el centro del diseño.",
      "302 permite contar clics y cambiar destinos; 301 ahorra tráfico pero cede el control.",
      "Códigos aleatorios con restricción de unicidad: simples, no adivinables, con algún reintento.",
      "La analítica va por una cola y la caché no es la fuente de la verdad.",
    ],
  },
];

export default lessons;
