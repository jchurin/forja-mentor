import type { Lesson } from "../../types";

/**
 * Parte C del temario guiado de AWS: "Serverless y contenedores" (segunda mitad) y "En producción".
 * Ver docs/LESSON_GUIDE.md y las lecciones modelo en ./modelo.ts.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Serverless y contenedores ─────────────────────────────
  {
    slug: "aws-colas-y-eventos",
    title: "Colas y eventos: SQS, SNS y EventBridge",
    summary: "Por qué conviene que las partes de tu app no se esperen entre sí, y cuándo usar una cola (SQS), un aviso a muchos (SNS) o eventos (EventBridge).",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "Serverless y contenedores",
    objective: "decidir si una tarea de tu app conviene mandarla a una cola (SQS), a un aviso para muchos (SNS) o a una regla de eventos (EventBridge).",
    blocks: [
      {
        type: "p",
        text: "Vuelve a tu app de turnos para peluquerías. Cuando alguien reserva, se guarda el turno, se manda un correo de confirmación y se avisa a la peluquería. Si haces todo eso en fila, dentro de la misma función, el cliente espera hasta que termine lo más lento.",
      },
      {
        type: "p",
        text: "Y si el servicio de correos falla un momento, ¿pierdes la reserva? Lo que quieres es guardar el turno, responder «¡listo!» enseguida y dejar el resto para que otra parte lo haga cuando pueda.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. El mesero no se queda parado en la cocina hasta que el plato esté listo: anota el pedido en una comanda, la cuelga en el riel y vuelve a atender mesas. El cocinero toma las comandas en orden, a su ritmo. Si el cocinero se demora, los pedidos esperan colgados, pero no se pierden.",
      },
      {
        type: "term",
        term: "Desacoplar",
        definition: "separar las partes de una app para que no tengan que esperarse ni estar funcionando al mismo tiempo. Una deja un mensaje y la otra lo procesa después.",
      },
      { type: "h2", text: "Tres formas de pasar mensajes" },
      {
        type: "p",
        text: "AWS tiene tres servicios para esto. La pregunta clave es: ¿el mensaje lo atiende **una** parte de tu app, lo reciben **muchas**, o quieres que **reglas** decidan a dónde va?",
      },
      {
        type: "term",
        term: "Cola de mensajes (Amazon SQS)",
        definition: "una lista de espera donde una parte de tu app deja tareas y otra las toma una por una. Cada mensaje lo procesa un solo consumidor.",
      },
      {
        type: "term",
        term: "Tema de notificaciones (Amazon SNS)",
        definition: "un canal al que se suscriben varios destinos. Cuando publicas un mensaje en el tema, SNS le manda una copia a cada suscriptor: correos, colas, funciones Lambda.",
      },
      {
        type: "term",
        term: "Evento (Amazon EventBridge)",
        definition: "un aviso de que algo pasó, como «se creó una reserva». EventBridge recibe eventos y, según reglas que escribes, los reparte a los servicios que les interesan.",
      },
      {
        type: "compare",
        caption: "Cola, aviso a muchos y eventos con reglas",
        columns: ["SQS (cola)", "SNS (aviso a muchos)", "EventBridge (eventos)"],
        rows: [
          { label: "Quién recibe cada mensaje", values: ["Un solo consumidor", "Todos los suscriptores", "Los destinos cuyas reglas coinciden"] },
          { label: "En el restaurante", values: ["Las comandas en el riel", "El altavoz: «¡mesa 5 lista!»", "La recepcionista que decide a quién le pasa cada recado"] },
          { label: "Úsalo para", values: ["Trabajo pendiente: correos, pagos, fotos", "Avisar lo mismo a varios a la vez", "Conectar servicios según qué pasó"] },
        ],
      },
      {
        type: "check",
        question: "Cada vez que alguien reserva, quieres mandar un correo, avisar a la peluquería y sumar la reserva a tus estadísticas, las tres cosas a la vez. ¿Qué encaja mejor?",
        options: [
          "Una sola cola SQS con tres consumidores, para que cada uno tome el mensaje.",
          "Un tema de SNS con tres suscriptores, para que cada uno reciba su copia.",
          "Llamar a los tres servicios uno detrás de otro desde la función que guarda la reserva.",
        ],
        answer: 1,
        explanation: "En una cola, cada mensaje lo toma un solo consumidor: dos de los tres se quedarían sin enterarse. SNS entrega una copia a cada suscriptor. Llamarlos en fila es justo el acoplamiento que quieres evitar.",
      },
      { type: "h2", text: "Cuando algo falla: reintentos y la cola de fallidos" },
      {
        type: "p",
        text: "Una función Lambda toma un mensaje de la cola para mandar el correo. Mientras lo procesa, el mensaje queda oculto para que nadie más lo tome. Si termina bien, lo borra. Si falla, el mensaje reaparece en la cola y se intenta otra vez. Así, un error pasajero se arregla solo.",
      },
      {
        type: "p",
        text: "Pero ¿y si el mensaje está mal, por ejemplo con un correo que no existe? Fallaría una y otra vez, para siempre. Para eso existe una segunda cola.",
      },
      {
        type: "term",
        term: "Cola de mensajes fallidos (DLQ)",
        definition: "una cola aparte adonde van los mensajes que fallaron varias veces seguidas (tú decides cuántas) para revisarlos con calma. Del inglés «dead-letter queue».",
      },
      {
        type: "diagram",
        caption: "El mensaje se reintenta; si falla muchas veces, sale del camino y queda guardado en la DLQ para revisarlo.",
        layout: "flow",
        nodes: [
          { label: "App de reservas", sub: "deja el mensaje" },
          { label: "Cola SQS", sub: "espera su turno", highlight: true },
          { label: "Lambda", sub: "manda el correo" },
          { label: "¿Falló varias veces?", sub: "reintenta hasta el límite" },
          { label: "DLQ", sub: "para revisar después", highlight: true },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: suponer que cada mensaje se procesa una sola vez. Con reintentos, a veces el mismo mensaje llega dos veces. Si tu código cobra un pago, haz que repetirlo no cause daño: anota el número de reserva ya procesado y sáltalo si vuelve a aparecer.",
      },
      {
        type: "try",
        prompt: "En una tienda online, piensa en tres cosas que pasan después de que alguien compra y que no hace falta que el cliente espere. ¿Cuál mandarías a una cola y cuál avisarías a muchos?",
        answer: "Por ejemplo: mandar la factura por correo, avisar al depósito para armar el paquete y actualizar el stock. Cada tarea puede tener su cola SQS. Para que las tres se enteren de la misma «compra realizada», publícala una vez en SNS (o como evento en EventBridge) con las tres colas suscritas.",
      },
      {
        type: "check",
        question: "Un mensaje de tu cola tiene un dato roto y la función que lo procesa falla siempre con él. Tienes una DLQ configurada con pocos intentos. ¿Qué pasa?",
        options: [
          "El mensaje se reintenta para siempre y bloquea la cola hasta que lo borres a mano.",
          "SQS detecta el dato roto, lo corrige automáticamente y vuelve a entregarlo a la función.",
          "Tras los intentos configurados, el mensaje pasa a la DLQ y la cola sigue con los demás.",
          "El mensaje se borra sin dejar rastro y la cola sigue con los demás.",
        ],
        answer: 2,
        explanation: "La DLQ aparta al mensaje problemático sin perderlo. La cola sigue trabajando y tú revisas después qué tenía de raro.",
      },
      {
        type: "callout",
        tone: "info",
        text: "El ejercicio de práctica de esta lección es **avanzado**: arma con una plantilla una Lambda, su cola y su DLQ. Si te cuesta, vuelve a él después de la lección de infraestructura como código.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con Lambda y las colas ya puedes armar una app sin manejar servidores. Pero a veces tu código es una app grande que debe estar prendida todo el día. Para eso están los contenedores, el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Desacoplar es que una parte deje un mensaje y otra lo procese después, sin esperarse.",
      "SQS: cada mensaje lo atiende un consumidor. SNS: una copia para cada suscriptor. EventBridge: reglas que reparten eventos.",
      "Si un mensaje falla, se reintenta; si falla muchas veces, va a la DLQ para revisarlo.",
      "Un mensaje puede llegar dos veces: que procesarlo de nuevo no cause daño.",
    ],
    // Ejercicio avanzado: plantilla SAM con Lambda, cola SQS y DLQ.
    practice: ["aws-sam-lambda-con-cola-y-dlq"],
  },
  {
    slug: "aws-contenedores-ecs-y-fargate",
    title: "Contenedores en AWS: ECS y Fargate",
    summary: "Qué es un contenedor, cómo ECS los ejecuta por ti, qué agrega Fargate y cuándo elegir Lambda, Fargate o EC2 para tu app.",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "Serverless y contenedores",
    objective: "elegir entre Lambda, Fargate y EC2 para una app concreta y explicar qué hace ECS con tus contenedores.",
    blocks: [
      {
        type: "p",
        text: "Tu app de turnos creció. Ahora es una app web completa que debe estar prendida todo el día y que usa versiones exactas de varias librerías. En tu computadora funciona. En el servidor de tu compañero, no: le falta una librería o tiene otra versión. ¿Te suena el clásico «en mi máquina funcionaba»?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los contenedores de los barcos de carga. Antes, cada mercadería se cargaba suelta y cada puerto la manejaba distinto. Con una caja de tamaño estándar, a la grúa no le importa si adentro hay ropa o celulares: la levanta igual. Un contenedor de software hace lo mismo con tu app.",
      },
      {
        type: "term",
        term: "Contenedor",
        definition: "un paquete que lleva tu app junto con todo lo que necesita para correr (librerías, configuración, versión del lenguaje), y que funciona igual en cualquier máquina que sepa ejecutar contenedores.",
      },
      {
        type: "term",
        term: "Imagen",
        definition: "el molde de un contenedor: un archivo con tu app ya empaquetada. De una imagen puedes arrancar uno o cien contenedores idénticos.",
      },
      {
        type: "p",
        text: "La herramienta más usada para crear imágenes es **Docker**. Escribes una receta corta, Docker arma la imagen y la subes a un registro, que es como una biblioteca de imágenes. En AWS ese registro se llama Amazon ECR.",
      },
      { type: "h2", text: "Quién arranca y cuida tus contenedores" },
      {
        type: "p",
        text: "Tener la imagen no alcanza. Alguien tiene que arrancar los contenedores, reemplazar el que se cae, sumar más cuando hay mucha gente y conectarlos al balanceador de carga. Hacerlo a mano, a las tres de la mañana, no es buena idea.",
      },
      {
        type: "term",
        term: "Amazon ECS",
        definition: "el servicio de AWS que ejecuta y cuida tus contenedores: le dices qué imagen usar y cuántas copias quieres, y él se encarga de que estén siempre corriendo.",
      },
      {
        type: "p",
        text: "A ECS le describes tu app en una **definición de tarea**: qué imagen usar, cuánta memoria y CPU darle, qué puerto abre y qué rol de IAM usa para, por ejemplo, leer fotos de S3. Después creas un **servicio** que dice «quiero siempre dos copias de esta tarea, repartidas en dos zonas».",
      },
      {
        type: "term",
        term: "AWS Fargate",
        definition: "una forma de usar ECS sin manejar servidores: pides «este contenedor con esta memoria» y AWS pone la máquina debajo. Tú no ves ni actualizas ninguna instancia EC2.",
      },
      {
        type: "diagram",
        caption: "ECS reparte las copias de tu app en dos zonas. Con Fargate, las máquinas de abajo las pone y cuida AWS.",
        layout: "nested",
        root: {
          label: "Servicio de ECS",
          sub: "quiero 2 copias siempre",
          children: [
            { label: "Zona a", sub: "Fargate pone la máquina", children: [{ label: "Contenedor de la app", highlight: true }] },
            { label: "Zona b", sub: "Fargate pone la máquina", children: [{ label: "Contenedor de la app", highlight: true }] },
          ],
        },
      },
      {
        type: "check",
        question: "Uno de los dos contenedores de tu app se cae a medianoche por un error. Usas ECS con un servicio configurado para mantener dos copias. ¿Qué pasa?",
        options: [
          "Nada hasta que entres a la consola y vuelvas a arrancar el contenedor caído.",
          "ECS detecta que hay una sola copia y arranca otra para volver a tener dos.",
          "ECS mueve la app a una función Lambda mientras el contenedor se recupera.",
        ],
        answer: 1,
        explanation: "Esa es la tarea principal de ECS: mantener la cantidad de copias que pediste. Si una muere, arranca otra a partir de la misma imagen. Tú puedes revisar qué falló al día siguiente.",
      },
      { type: "h2", text: "¿Y Kubernetes?" },
      {
        type: "p",
        text: "Seguramente vas a escuchar mucho la palabra Kubernetes. Es otra forma, muy popular, de ejecutar contenedores. AWS la ofrece como **Amazon EKS**.",
      },
      {
        type: "term",
        term: "Kubernetes",
        definition: "un sistema de código abierto para ejecutar y cuidar contenedores, igual que ECS, pero que funciona en cualquier nube o en servidores propios. Es más flexible y también bastante más complejo.",
      },
      {
        type: "p",
        text: "EKS tiene sentido si tu empresa ya usa Kubernetes, si necesitas mover la app entre nubes o si hay muchas apps y un equipo dedicado a la plataforma. Para un primer proyecto, ECS con Fargate es más simple y alcanza de sobra.",
      },
      { type: "h2", text: "Lambda, Fargate o EC2" },
      {
        type: "compare",
        caption: "Tres formas de ejecutar tu código en AWS, de menos a más cosas que administras",
        columns: ["Lambda", "Fargate", "EC2"],
        rows: [
          { label: "Qué entregas", values: ["Una función", "Una imagen de contenedor", "Un servidor completo"] },
          { label: "Qué administras tú", values: ["Solo tu código", "Tu imagen y su configuración", "Sistema operativo, sus actualizaciones y todo lo demás"] },
          { label: "Cuánto corre", values: ["Tareas cortas, por evento", "Todo el tiempo o tareas largas", "Todo el tiempo"] },
          { label: "Cómo cobra", values: ["Por invocación y duración", "Por la CPU y memoria mientras corre", "Por hora de instancia encendida"] },
          { label: "Ideal para", values: ["APIs simples, colas, archivos subidos", "Apps web y APIs en contenedor", "Software especial o control total"] },
        ],
      },
      {
        type: "try",
        prompt: "Tienes tres piezas: (1) una función que achica cada foto que se sube a S3, (2) la app web de reservas, que recibe gente todo el día, y (3) un programa viejo que necesita un sistema operativo configurado a mano. ¿Dónde pondrías cada una?",
        answer: "(1) Lambda: es corta y la dispara un evento. (2) Fargate: corre todo el día en un contenedor, sin servidores que cuidar. (3) EC2: necesitas controlar el sistema operativo, y eso solo te lo da un servidor propio.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: meter contraseñas dentro de la imagen o en la definición de tarea. Cualquiera que vea la imagen o la configuración las lee. Van en un servicio de secretos, que verás pronto.",
      },
      {
        type: "check",
        question: "Tu equipo es chico, nadie quiere actualizar servidores y la app ya funciona dentro de un contenedor. Recibe visitas todo el día. ¿Qué eliges?",
        options: [
          "EKS, porque Kubernetes es lo que más se usa.",
          "EC2, instalando Docker a mano en cada servidor.",
          "ECS con Fargate.",
          "Lambda, copiando el contenedor dentro de una función sin cambios.",
        ],
        answer: 2,
        explanation: "Fargate corre tu contenedor sin servidores que administrar, y ECS lo mantiene vivo. EKS suma complejidad que un equipo chico no necesita, y con EC2 cuidas tú los servidores.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes dónde correr tu código. Ahora, la pregunta de toda app en producción: ¿cómo te enteras de que algo anda mal antes que tus usuarios? En la próxima lección conoces CloudWatch y CloudTrail.",
      },
    ],
    keyTakeaways: [
      "Un contenedor empaqueta tu app con todo lo que necesita, y corre igual en cualquier máquina.",
      "ECS arranca tus contenedores, reemplaza los que se caen y mantiene las copias que pediste.",
      "Fargate es ECS sin servidores que administrar; EKS es la opción con Kubernetes, más compleja.",
      "Lambda para tareas cortas, Fargate para apps en contenedor, EC2 cuando necesitas control total.",
    ],
    practice: ["aws-task-definition-fargate-segura"],
  },

  // ───────────────────────────── En producción ─────────────────────────────
  {
    slug: "aws-observabilidad-cloudwatch-y-cloudtrail",
    title: "Saber qué pasa: CloudWatch y CloudTrail",
    summary: "Logs, métricas y alarmas con CloudWatch para saber cómo anda tu app, y CloudTrail para saber quién hizo qué en tu cuenta.",
    skillId: "aws",
    level: "principiante",
    minutes: 7,
    module: "En producción",
    objective: "decidir si un problema se investiga con los logs, las métricas o CloudTrail, y describir una alarma útil para tu app.",
    blocks: [
      {
        type: "p",
        text: "Es sábado, el día de más reservas. Una peluquería te escribe: «la app no me deja confirmar turnos». ¿Desde cuándo pasa? ¿Le pasa a todos o solo a ella? ¿Alguien cambió algo? Si no tienes forma de mirar adentro de tu app, solo te queda adivinar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el tablero de un auto. El velocímetro y el indicador de combustible te muestran números en todo momento. Una luz roja se prende sola cuando algo sale de lo normal. Y si llevas el auto al taller, el mecánico lee el historial de lo que pasó. Amazon CloudWatch es ese tablero para tu app.",
      },
      { type: "h2", text: "Tres herramientas del tablero" },
      {
        type: "term",
        term: "Log",
        definition: "un registro de texto que tu app va escribiendo, línea por línea, con lo que hace y los errores que encuentra. Por ejemplo: «10:32 reserva 481 guardada».",
      },
      {
        type: "term",
        term: "Métrica",
        definition: "un número que se mide cada cierto tiempo, como el uso de CPU de un servidor, la cantidad de pedidos por minuto o cuántos de ellos terminaron con error.",
      },
      {
        type: "term",
        term: "Alarma",
        definition: "una regla que vigila una métrica y te avisa cuando cruza un límite que tú eliges durante cierto tiempo, por ejemplo por correo usando SNS.",
      },
      {
        type: "p",
        text: "Muchos servicios mandan sus métricas a CloudWatch sin que hagas nada: EC2, el balanceador, RDS, Lambda. Los logs de tus funciones Lambda también llegan solos. Para tu app en EC2 o en contenedores, configuras que envíe sus logs a CloudWatch, y quedan todos en un mismo lugar para buscarlos.",
      },
      {
        type: "compare",
        caption: "Para qué sirve cada herramienta de CloudWatch",
        columns: ["Logs", "Métricas", "Alarmas"],
        rows: [
          { label: "Qué es", values: ["Texto con el detalle de lo que pasó", "Números a lo largo del tiempo", "Una regla sobre una métrica"] },
          { label: "En el auto", values: ["El historial del taller", "El velocímetro", "La luz roja del tablero"] },
          { label: "Responde", values: ["¿Qué error exacto ocurrió?", "¿Desde cuándo y cuánto?", "¿Me tengo que enterar ya?"] },
        ],
      },
      {
        type: "check",
        question: "Una alarma te avisó que subieron los errores. Quieres ver el mensaje de error exacto que recibió la peluquería. ¿Dónde lo buscas?",
        options: [
          "En la métrica de errores, porque muestra cada error con su texto.",
          "En los logs de tu app en CloudWatch.",
          "En la configuración de la alarma.",
        ],
        answer: 1,
        explanation: "La métrica te dice cuántos errores hubo y desde cuándo, pero no el detalle. El texto del error lo escribe tu app en los logs. Lo habitual es: la alarma te avisa, la métrica muestra el tamaño del problema y los logs muestran la causa.",
      },
      { type: "h2", text: "Una alarma bien pensada" },
      {
        type: "p",
        text: "Un ejemplo en palabras: «Si más del 5 % de los pedidos a la app terminan con error durante 5 minutos seguidos, mándame un correo». El porcentaje y los minutos los eliges tú. Esperar unos minutos evita que un error suelto te despierte, y vigilar errores mide lo que de verdad sienten tus usuarios.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: poner alarmas para todo, como «CPU arriba del 70 %». Llegan tantos avisos que dejas de leerlos, y cuando pasa algo grave no lo ves. Empieza con pocas alarmas sobre síntomas que afectan a los usuarios: errores, lentitud o mensajes acumulándose en la DLQ.",
      },
      { type: "h2", text: "Quién hizo qué: CloudTrail" },
      {
        type: "p",
        text: "CloudWatch te cuenta cómo anda tu app. Pero hay otra pregunta: ¿quién borró ese bucket?, ¿quién abrió el puerto de la base de datos a todo internet? Esas son acciones sobre tu cuenta, hechas por personas o por programas.",
      },
      {
        type: "term",
        term: "AWS CloudTrail",
        definition: "el registro de todas las acciones hechas en tu cuenta de AWS: quién las hizo, cuándo, desde dónde y sobre qué recurso. Funciona como el registro de una cámara de seguridad.",
      },
      {
        type: "p",
        text: "Cada clic en la consola y cada comando terminan siendo un pedido a AWS, y CloudTrail lo anota. La consola te muestra los eventos recientes sin configurar nada. Para guardarlos por más tiempo, creas un «trail» que los copia a un bucket de S3, idealmente en una cuenta o bucket al que pocos tengan acceso.",
      },
      {
        type: "try",
        prompt: "Para cada caso, piensa si usarías logs, métricas o CloudTrail: (1) la app está lenta desde el mediodía, (2) apareció un servidor EC2 que nadie reconoce, (3) un usuario dice que su reserva dio «error 500».",
        answer: "(1) Métricas: muestran desde cuándo subió el tiempo de respuesta. (2) CloudTrail: te dice quién lanzó ese servidor y cuándo. (3) Logs: buscas la hora de la reserva y lees el error exacto que escribió tu app.",
      },
      {
        type: "check",
        question: "Un lunes descubres que el bucket con las fotos de las peluquerías quedó público. Quieres saber quién cambió la configuración y a qué hora. ¿Qué miras?",
        options: [
          "Las métricas del bucket en CloudWatch.",
          "Los logs de tu app.",
          "Una alarma nueva de CloudWatch.",
          "Los eventos de CloudTrail.",
        ],
        answer: 3,
        explanation: "Cambiar la configuración de un bucket es una acción sobre la cuenta, y CloudTrail registra quién la hizo y cuándo. Las métricas y los logs de tu app no saben quién tocó la configuración.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Al mirar logs, a veces aparece algo que no debería estar ahí: una contraseña. En la próxima lección vas a ver dónde guardar contraseñas y claves para que nunca queden en tu código, y cómo cifrar tus datos.",
      },
    ],
    keyTakeaways: [
      "CloudWatch es el tablero de tu app: logs (el detalle), métricas (los números) y alarmas (los avisos).",
      "Una buena alarma vigila síntomas que sienten tus usuarios y espera unos minutos antes de avisar.",
      "CloudTrail registra quién hizo qué en tu cuenta, como una cámara de seguridad.",
      "Alarma para enterarte, métricas para medir, logs para encontrar la causa, CloudTrail para saber quién.",
    ],
  },
  {
    slug: "aws-secretos-y-cifrado",
    title: "Secretos y cifrado: Secrets Manager y KMS",
    summary: "Por qué nunca poner contraseñas en el código, cómo guardarlas en Secrets Manager y cómo KMS cifra tus datos con llaves que cuida AWS.",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "En producción",
    objective: "explicar dónde guardar la contraseña de tu base de datos y decidir qué datos de tu app conviene cifrar con KMS.",
    blocks: [
      {
        type: "p",
        text: "Tu app de turnos necesita la contraseña de la base de datos RDS. Lo más rápido es escribirla en el código y listo. Funciona… hasta que subes el código a GitHub. Existen programas que revisan repositorios públicos todo el tiempo buscando contraseñas y claves, y las encuentran en minutos.",
      },
      {
        type: "p",
        text: "Aunque el repositorio sea privado, la contraseña queda en el historial, la ve cualquiera con acceso al código y cambiarla obliga a tocar el código. Hay una forma mejor.",
      },
      {
        type: "term",
        term: "Secreto",
        definition: "cualquier dato que da acceso a algo y que no debe ver cualquiera: la contraseña de una base de datos o la clave para usar el servicio de cobros o de correos.",
      },
      { type: "h2", text: "Un lugar seguro para los secretos" },
      {
        type: "p",
        text: "**AWS Secrets Manager** guarda tus secretos de forma segura. Tu app, al arrancar, le pide la contraseña usando su rol de IAM, como viste en la lección de roles. En el código solo queda el nombre del secreto, por ejemplo `turnos/db`, nunca la contraseña.",
      },
      {
        type: "diagram",
        caption: "La app no conoce la contraseña de antemano: la pide con su rol, y IAM decide si puede leerla.",
        layout: "flow",
        nodes: [
          { label: "Tu app", sub: "solo sabe el nombre del secreto" },
          { label: "Rol de IAM", sub: "permiso para leer turnos/db" },
          { label: "Secrets Manager", sub: "entrega la contraseña", highlight: true },
          { label: "Base de datos RDS", sub: "la app se conecta" },
        ],
      },
      {
        type: "term",
        term: "Rotación",
        definition: "cambiar una contraseña cada cierto tiempo. Secrets Manager puede hacerlo solo: genera una nueva, la cambia en la base de datos y la guarda, sin que toques el código.",
      },
      {
        type: "p",
        text: "Así, si una contraseña vieja se filtra, deja de servir pronto. Secrets Manager cobra por secreto guardado y por consultas; revisa su página de precios. Lo que no es secreto, como el nombre de un bucket, puede ir en variables de entorno.",
      },
      {
        type: "check",
        question: "Tu compañera propone guardar la contraseña de la base de datos en una variable dentro del código, «porque el repositorio es privado». ¿Qué le respondes?",
        options: [
          "Que está bien mientras el repositorio siga siendo privado y solo entre gente del equipo.",
          "Que la guarde en Secrets Manager y la app la lea con su rol: no queda en el código ni en Git, y se puede rotar.",
          "Que la escriba codificada en base64 dentro del código, para que nadie la reconozca a simple vista.",
        ],
        answer: 1,
        explanation: "Un repositorio privado lo lee mucha gente, y el historial guarda la contraseña aunque la borres. Con Secrets Manager, el acceso lo controla IAM y cambiarla no exige tocar el código.",
      },
      { type: "h2", text: "Cifrado: que los datos robados no sirvan" },
      {
        type: "p",
        text: "Ahora piensa en los datos guardados: los nombres y teléfonos de tus clientes en RDS, las fotos en S3. ¿Qué pasa si alguien consigue una copia del disco? Si los datos están cifrados, solo verá un montón de caracteres sin sentido.",
      },
      {
        type: "term",
        term: "Cifrado en reposo",
        definition: "guardar los datos transformados de forma que solo se puedan leer con una llave. «En reposo» significa mientras están guardados en un disco, no mientras viajan por la red.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una caja de seguridad en un banco. Tus cosas están en la caja, y la llave la guarda el banco en su bóveda. Para abrirla tienes que identificarte, y el banco anota cada vez que alguien la usa. AWS KMS es ese banco: guarda las llaves, decide quién puede usarlas según IAM y CloudTrail registra cada uso.",
      },
      {
        type: "term",
        term: "AWS KMS",
        definition: "el servicio que crea y guarda las llaves de cifrado de tu cuenta. Las llaves nunca salen de KMS: los servicios le piden que cifre o descifre, y KMS revisa si tienen permiso.",
      },
      {
        type: "p",
        text: "En la práctica, casi nunca usas KMS directamente. Al crear un bucket o una base de datos, eliges que se cifre con una llave de KMS, y el servicio hace todo solo. Tu app lee y escribe igual que siempre; el cifrado ocurre por debajo.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Un detalle curioso: KMS no cifra directamente todos tus datos. Genera una llave más chica, la **clave de datos**, que el servicio usa para cifrar tus datos. Esa clave de datos se guarda cifrada con la llave de KMS. A esto se le llama «cifrado de sobre».",
      },
      {
        type: "list",
        items: [
          "**S3:** los objetos nuevos ya se cifran por defecto; puedes elegir una llave de KMS si quieres controlar quién la usa.",
          "**RDS:** activa el cifrado al crear la base de datos; agregarlo después es mucho más trabajoso.",
          "**Discos de EC2 y copias de seguridad:** cífralos también, porque tienen los mismos datos.",
          "**En tránsito:** usa siempre HTTPS, para que los datos viajen cifrados por la red.",
        ],
      },
      {
        type: "try",
        prompt: "Haz una lista de los datos de tu app de turnos. ¿Cuáles son secretos (van a Secrets Manager) y cuáles son datos que conviene cifrar en reposo?",
        answer: "Secretos: la contraseña de la base de datos y las claves del servicio de pagos o de correos. Datos a cifrar en reposo: la base de datos con nombres y teléfonos, las fotos de S3 y las copias de seguridad. En la práctica, cifra todo.",
      },
      {
        type: "check",
        question: "Vas a crear la base de datos RDS de producción y no sabes si activar el cifrado. ¿Qué conviene?",
        options: [
          "No activarlo: si alguien entra a la base de datos con la contraseña, el cifrado no sirve de nada.",
          "Activarlo más adelante, cuando la app tenga más usuarios.",
          "Cifrar solo la contraseña de la base de datos y dejar los datos sin cifrar para que la app vaya más rápido.",
          "Activarlo al crearla, con una llave de KMS: protege discos y copias, y agregarlo después es más difícil.",
        ],
        answer: 3,
        explanation: "El cifrado en reposo protege contra copias del disco o de las copias de seguridad; contra alguien con la contraseña protegen IAM y los secretos. Son capas distintas, y en RDS es más simple activarlo desde el principio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Llevas muchas lecciones creando cosas con clics en la consola. ¿Podrías repetir exactamente lo mismo en otra cuenta mañana? Seguro que no. En la próxima lección vas a describir tu infraestructura en un archivo, como si fuera código.",
      },
    ],
    keyTakeaways: [
      "Las contraseñas nunca van en el código: van en Secrets Manager y la app las lee con su rol.",
      "Secrets Manager puede rotar contraseñas solo, para que una filtrada deje de servir.",
      "KMS guarda las llaves de cifrado, decide quién las usa con IAM y registra cada uso en CloudTrail.",
      "Cifra en reposo bases de datos, buckets, discos y copias; en tránsito, usa HTTPS.",
    ],
  },
  {
    slug: "aws-infraestructura-como-codigo",
    title: "Infraestructura como código",
    summary: "Describe tu infraestructura en un archivo con CloudFormation o CDK, léelo línea por línea y despliégalo desde GitHub Actions sin claves guardadas.",
    skillId: "aws",
    level: "principiante",
    minutes: 9,
    module: "En producción",
    objective: "leer una plantilla corta de CloudFormation y explicar cómo desplegarla desde GitHub Actions sin guardar claves de AWS.",
    blocks: [
      {
        type: "p",
        text: "Para tu app de turnos creaste una VPC, subredes, security groups, un balanceador, una base de datos y buckets, todo con clics. Ahora te piden un segundo entorno para pruebas, igualito al de producción. ¿Te acuerdas de cada casilla que marcaste? ¿Y si te equivocas en una?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una receta de cocina. Si cocinas «a ojo», cada vez te sale distinto y nadie más puede repetir tu plato. Si escribes la receta, cualquiera la sigue y obtiene lo mismo, y puedes mejorarla anotando los cambios. Con tu infraestructura pasa igual.",
      },
      {
        type: "term",
        term: "Infraestructura como código",
        definition: "describir en archivos de texto los recursos que quieres en la nube (redes, servidores, buckets) para que una herramienta los cree siempre igual. En inglés se abrevia IaC.",
      },
      { type: "h2", text: "Por qué los clics no alcanzan" },
      {
        type: "list",
        items: [
          "**Repetir:** el mismo archivo crea entornos idénticos de prueba y producción.",
          "**Revisar:** un compañero lee el cambio antes de aplicarlo, como cualquier código.",
          "**Historial:** el archivo vive en Git, así que sabes qué cambió, quién y por qué.",
          "**Deshacer:** si algo sale mal, vuelves a la versión anterior del archivo.",
        ],
      },
      {
        type: "p",
        text: "La herramienta propia de AWS se llama **AWS CloudFormation**. Le das un archivo que describe lo que quieres y ella se encarga de crearlo en el orden correcto, actualizarlo cuando cambias el archivo o borrarlo todo junto.",
      },
      {
        type: "term",
        term: "Plantilla",
        definition: "el archivo de texto (en formato YAML, que usa sangrías para ordenar, o JSON) donde describes los recursos que CloudFormation tiene que crear. Dices qué quieres, no los pasos para lograrlo.",
      },
      {
        type: "term",
        term: "Stack",
        definition: "el conjunto de recursos que CloudFormation creó a partir de una plantilla. Se maneja como una unidad: lo creas, lo actualizas o lo borras entero.",
      },
      { type: "h2", text: "Tu primera plantilla, línea por línea" },
      {
        type: "code",
        lang: "yaml",
        caption: "Una plantilla de CloudFormation que crea un bucket privado",
        code: `# Bucket privado para las fotos de las peluquerías
Resources:                      # los recursos que quieres crear
  FotosBucket:                  # nombre interno, lo eliges tú
    Type: AWS::S3::Bucket       # qué tipo de recurso es
    Properties:                 # cómo lo quieres configurado
      PublicAccessBlockConfiguration:
        BlockPublicAcls: true
        BlockPublicPolicy: true
        IgnorePublicAcls: true
        RestrictPublicBuckets: true`,
      },
      {
        type: "list",
        items: [
          "`Resources`: la lista de cosas a crear. Aquí hay una sola, pero podrían ser cien.",
          "`FotosBucket`: el nombre del recurso dentro de la plantilla. AWS le pone al bucket un nombre real único.",
          "`Type: AWS::S3::Bucket`: le dice a CloudFormation que es un bucket de S3.",
          "`PublicAccessBlockConfiguration` y sus cuatro `true`: el bloqueo de acceso público de S3, con las cuatro casillas activadas.",
        ],
      },
      {
        type: "p",
        text: "Subes este archivo en la consola de CloudFormation y creas un stack. Si mañana agregas una propiedad, actualizas el stack y CloudFormation cambia solo lo necesario. Ojo con la sangría: en YAML, los espacios indican qué va dentro de qué.",
      },
      {
        type: "check",
        question: "Cambiaste a mano, desde la consola, una configuración del bucket que creó tu stack. ¿Qué problema puede traer?",
        options: [
          "Ninguno: CloudFormation copia los cambios de la consola a la plantilla en la siguiente actualización.",
          "La plantilla ya no describe lo que existe, y la próxima actualización del stack puede deshacer tu cambio.",
          "AWS borra el bucket porque no coincide con la plantilla y lo vuelve a crear vacío.",
        ],
        answer: 1,
        explanation: "CloudFormation no reescribe tu archivo. Si cambias algo a mano, la realidad y la plantilla se separan, y una actualización puede pisar tu cambio. Si algo nace en una plantilla, se cambia en la plantilla.",
      },
      {
        type: "p",
        text: "No es la única opción. Con **AWS CDK** escribes lo mismo en TypeScript o Python, con bucles y funciones, y CDK genera la plantilla de CloudFormation por ti. **Terraform**, de otra empresa, hace lo mismo con su propio lenguaje y funciona con varias nubes; tiene su propia ruta en Forja.",
      },
      { type: "h2", text: "Desplegar desde GitHub sin guardar claves" },
      {
        type: "term",
        term: "GitHub Actions",
        definition: "el servicio de GitHub que ejecuta tareas automáticas, como probar tu código o desplegar una plantilla, cada vez que subes cambios al repositorio.",
      },
      {
        type: "p",
        text: "Para que GitHub Actions cree tu stack, necesita permisos en AWS. La forma vieja era crear un usuario de IAM, generar sus claves de acceso y pegarlas en GitHub. Esas claves no vencen nunca: si se filtran, sirven hasta que alguien se dé cuenta.",
      },
      {
        type: "term",
        term: "OIDC",
        definition: "una forma estándar de que un servicio demuestre quién es a otro. GitHub entrega a cada ejecución una credencial firmada que dice «soy el repositorio X, rama main», y AWS puede verificarla.",
      },
      {
        type: "diagram",
        caption: "Nadie guarda claves: en cada ejecución, AWS verifica la credencial de GitHub y presta un rol por un rato.",
        layout: "flow",
        nodes: [
          { label: "GitHub Actions", sub: "pide una credencial firmada" },
          { label: "AWS verifica", sub: "¿es mi repositorio y mi rama?" },
          { label: "Rol de IAM", sub: "permisos temporales", highlight: true },
          { label: "CloudFormation", sub: "crea o actualiza el stack" },
        ],
      },
      {
        type: "p",
        text: "Es como la tarjeta de visitante de un edificio: muestras tu documento en la recepción y te dan una tarjeta que solo abre ciertos pisos y vence al final del día. En la política de confianza del rol escribes qué repositorio y qué rama pueden pedirlo; así otros repositorios de GitHub no pueden usarlo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: no limitar el repositorio en la política de confianza. Si solo verificas que la credencial venga de GitHub, cualquier repositorio, también uno ajeno, podría asumir tu rol. Indica siempre tu repositorio y, mejor, la rama.",
      },
      {
        type: "try",
        prompt: "Mira la plantilla de arriba. ¿Qué línea agregarías o cambiarías si quisieras un segundo bucket para los archivos de prueba?",
        answer: "Otro recurso dentro de `Resources`, con la misma sangría que `FotosBucket` y otro nombre (por ejemplo `PruebasBucket`), su `Type: AWS::S3::Bucket` y el mismo bloque `Properties`. Al actualizar el stack, se crea solo el bucket nuevo.",
      },
      {
        type: "check",
        question: "Quieres que GitHub Actions despliegue tu stack. ¿Cuál es la forma más segura?",
        options: [
          "Pegar en GitHub las claves de acceso del usuario root.",
          "Crear un usuario de IAM con permisos de administrador y guardar sus claves en los secretos de GitHub.",
          "Escribir las claves dentro del archivo de configuración de GitHub Actions.",
          "Usar OIDC: un rol de IAM que solo tu repositorio y tu rama pueden asumir, con credenciales temporales.",
        ],
        answer: 3,
        explanation: "Con OIDC no hay claves guardadas que puedan filtrarse: cada ejecución recibe credenciales que vencen solas. Y como la política de confianza nombra tu repositorio, nadie más puede usar el rol.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con plantillas creas entornos completos en minutos. Genial, y también peligroso: es igual de fácil olvidarte uno prendido. En la próxima lección ves de dónde salen las facturas sorpresa y cómo evitarlas.",
      },
    ],
    keyTakeaways: [
      "Infraestructura como código es escribir tu infraestructura en archivos para crearla siempre igual.",
      "CloudFormation crea un stack a partir de una plantilla; CDK y Terraform son alternativas.",
      "Si algo nace en una plantilla, se cambia en la plantilla, no a mano en la consola.",
      "Con OIDC, GitHub Actions despliega usando un rol temporal, sin claves guardadas.",
    ],
    practice: ["aws-cloudformation-bucket-seguro", "aws-politica-de-confianza-oidc"],
  },
  {
    slug: "aws-costos-sin-sorpresas",
    title: "Costos sin sorpresas",
    summary: "De dónde salen las facturas inesperadas en AWS y cómo evitarlas con Cost Explorer, presupuestos, etiquetas y entornos que se apagan.",
    skillId: "aws",
    level: "principiante",
    minutes: 7,
    module: "En producción",
    objective: "encontrar qué servicio genera un gasto inesperado y aplicar una lista de control para que no vuelva a pasar.",
    blocks: [
      {
        type: "p",
        text: "Terminas un mes de pruebas con tu app de turnos. Casi no tuvo usuarios, pero la factura llegó mucho más alta de lo esperado. No hay error: AWS te cobró lo que dejaste encendido. A casi todos les pasa una vez; la idea es que te pase con poco dinero en juego.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la cuenta de luz de tu casa. No sube por la lámpara que usas para leer, sino por el aire acondicionado que quedó prendido en una habitación vacía. En AWS pasa lo mismo: las sorpresas casi nunca vienen de lo que usas, sino de lo que olvidaste apagar.",
      },
      { type: "h2", text: "De dónde salen las facturas sorpresa" },
      {
        type: "list",
        items: [
          "**Cosas olvidadas:** servidores EC2, bases de datos RDS o balanceadores de una prueba que nadie borró. Cobran por hora, se usen o no.",
          "**Lo que queda al apagar:** un EC2 detenido no cobra por hora, pero sus discos y copias sí.",
          "**El NAT Gateway:** la puerta de salida a internet de tus subredes privadas cobra por hora y por cada dato que pasa.",
          "**Servidores demasiado grandes:** elegiste una instancia enorme «por si acaso» y usa una pequeña parte.",
        ],
      },
      {
        type: "term",
        term: "Transferencia de datos de salida",
        definition: "los datos que salen de AWS hacia internet, por ejemplo cuando tus usuarios descargan fotos. Entrar datos a AWS suele ser gratis; sacarlos, en general, se cobra.",
      },
      {
        type: "p",
        text: "Se parece al roaming del celular: no la notas mientras la usas y aparece en la factura. Si tu app sirve muchas imágenes o videos, puede pesar bastante. Los precios cambian según servicio y región: consulta siempre la página oficial de precios de AWS.",
      },
      {
        type: "check",
        question: "Detuviste el servidor EC2 de pruebas hace un mes, pero no lo terminaste (no lo borraste). ¿Por qué sigue apareciendo algo de EC2 en la factura?",
        options: [
          "Porque AWS cobra por hora los servidores detenidos igual que los encendidos, hasta que los termines.",
          "Porque el disco del servidor sigue guardado, y el almacenamiento se cobra aunque esté detenido.",
          "Es un error de facturación de AWS: hay que abrir un reclamo para que lo devuelvan.",
        ],
        answer: 1,
        explanation: "Al detener un EC2 dejas de pagar sus horas, pero el disco sigue existiendo y se cobra su espacio. Si ya no lo necesitas, termina la instancia y revisa que el disco y sus copias también se borren.",
      },
      { type: "h2", text: "Tus herramientas para ver y controlar el gasto" },
      {
        type: "term",
        term: "Cost Explorer",
        definition: "la herramienta de la consola de facturación que muestra en gráficos cuánto gastaste, por servicio, por región o por día, y cómo cambió en el tiempo.",
      },
      {
        type: "p",
        text: "Cuando la factura sorprende, Cost Explorer es el primer lugar para mirar: agrupa por servicio y vas a ver enseguida cuál creció. Además, el presupuesto que creaste al preparar tu cuenta sigue siendo tu alarma: **AWS Budgets** te manda un correo cuando el gasto real o el estimado del mes pasa el límite que elegiste.",
      },
      {
        type: "term",
        term: "Etiqueta (tag)",
        definition: "un par nombre-valor que le pegas a un recurso, como `proyecto = turnos` o `entorno = pruebas`. Sirve para buscar recursos y para ver cuánto cuesta cada proyecto.",
      },
      {
        type: "p",
        text: "Si todo lleva las etiquetas `proyecto` y `entorno`, Cost Explorer te puede responder «¿cuánto cuesta el entorno de pruebas de la app de turnos?». Hay que activarlas como etiquetas de costos en la consola de facturación. Con infraestructura como código, ponerlas en todo es fácil.",
      },
      {
        type: "try",
        prompt: "La factura de este mes subió mucho. Describe en tres pasos cómo encontrarías al culpable usando lo que acabas de ver.",
        answer: "1) En Cost Explorer, agrupas por servicio y comparas con el mes anterior. 2) Agrupas ese servicio por región o por la etiqueta `entorno` para ubicarlo. 3) Vas a esa región en la consola, encuentras el recurso y lo apagas, lo achicas o lo borras.",
      },
      { type: "h2", text: "Apagar lo que no se usa" },
      {
        type: "p",
        text: "El entorno de pruebas no necesita estar prendido de noche ni el fin de semana. Puedes detener los servidores y las bases de datos de pruebas fuera del horario de trabajo, a mano o con una tarea programada. Ojo: una base de datos RDS detenida vuelve a encenderse sola después de unos días.",
      },
      {
        type: "term",
        term: "Ajustar el tamaño",
        definition: "revisar cuánto usan de verdad tus servidores y bases de datos, y pasarlos a un tamaño más chico si les sobra mucho. En inglés se dice «rightsizing».",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Presupuesto con alerta por correo, desde el primer día.",
          "Etiquetas `proyecto` y `entorno` en todos los recursos.",
          "Una mirada semanal a Cost Explorer, agrupado por servicio.",
          "Entornos de prueba apagados fuera de horario y borrados al terminar.",
          "Tamaños revisados con las métricas de CloudWatch.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Antes de lanzar algo nuevo, estima el costo con la calculadora oficial, **AWS Pricing Calculator**. No te da la factura exacta, pero te muestra qué pieza va a pesar más y te evita sorpresas grandes.",
      },
      {
        type: "check",
        question: "Tu app de pruebas se usa de lunes a viernes, de 9 a 18. ¿Qué cambio baja más el gasto sin afectar a nadie?",
        options: [
          "Pasar todo a la región más barata, aunque quede lejos de tus usuarios y tarde más.",
          "Borrar el presupuesto para que no lleguen más correos.",
          "Usar un servidor más grande para que las pruebas terminen antes.",
          "Detener los servidores y la base de datos de pruebas fuera de ese horario.",
        ],
        answer: 3,
        explanation: "Si nadie usa el entorno de noche ni el fin de semana, esas horas son gasto puro. Borrar el presupuesto solo te deja a ciegas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes todas las piezas: cómputo, redes, bases de datos, colas, seguridad, observabilidad y control de costos. En la última lección las vas a juntar en la arquitectura completa de tu app de turnos.",
      },
    ],
    keyTakeaways: [
      "Las facturas sorpresa vienen de lo olvidado: recursos prendidos, discos, NAT, salida de datos y tamaños de más.",
      "Cost Explorer muestra en qué se fue el dinero; Budgets te avisa antes de pasarte.",
      "Las etiquetas te dejan ver cuánto cuesta cada proyecto y cada entorno.",
      "Apaga los entornos de prueba fuera de horario y nunca inventes precios: consulta la página oficial.",
    ],
  },
  {
    slug: "aws-arquitectura-de-una-app-completa",
    title: "Todo junto: la arquitectura de una app real",
    summary: "Arma la arquitectura completa de tu app de turnos con todo lo que aprendiste, revísala con el Well-Architected Framework y elige qué aprender después.",
    skillId: "aws",
    level: "principiante",
    minutes: 9,
    module: "En producción",
    objective: "dibujar y explicar la arquitectura completa de una app web en AWS, diciendo para qué está cada pieza.",
    blocks: [
      {
        type: "p",
        text: "En la primera lección tenías una app de turnos para peluquerías que funcionaba solo en tu computadora. Ahora sabes lo suficiente para ponerla en AWS de forma segura, que resista fallas y no te arruine el mes. Vamos a armarla pieza por pieza, siguiendo el camino de una reserva.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio de departamentos. La entrada con portero es el balanceador: recibe a todos y los manda adonde corresponde. Los departamentos son las copias de tu app. El depósito del subsuelo, al que no entra cualquiera, es la base de datos. Y las cámaras de los pasillos son CloudWatch y CloudTrail.",
      },
      { type: "h2", text: "El camino de una reserva" },
      {
        type: "p",
        text: "Una clienta abre la app desde São Paulo o desde Lima. Lo primero que toca no es tu servidor, sino una red de servidores de AWS repartidos por el mundo que le entrega rápido las partes que no cambian: imágenes, el diseño y el código de la página.",
      },
      {
        type: "term",
        term: "Amazon CloudFront",
        definition: "una red de AWS con puntos de entrega cerca de los usuarios en muchas ciudades. Guarda copias de tus archivos y los entrega desde el punto más cercano, así la app carga más rápido.",
      },
      {
        type: "diagram",
        caption: "Sigue la flecha: así viaja una reserva desde el celular de la clienta hasta la base de datos.",
        layout: "flow",
        nodes: [
          { label: "Clienta", sub: "abre la app" },
          { label: "CloudFront", sub: "entrega rápido lo que no cambia" },
          { label: "Balanceador", sub: "reparte entre servidores" },
          { label: "App en Fargate", sub: "2 copias en 2 zonas", highlight: true },
          { label: "Base de datos RDS", sub: "subred privada" },
        ],
      },
      {
        type: "p",
        text: "Lo que sí cambia, como reservar un turno, CloudFront lo pasa al balanceador de carga. El balanceador lo envía a una de las copias de tu app, que corren en contenedores con ECS y Fargate. Hay al menos dos copias, cada una en una zona de disponibilidad distinta, y Auto Scaling suma copias los sábados.",
      },
      {
        type: "p",
        text: "La app guarda la reserva en RDS, con una copia en espera en otra zona (Multi-AZ). Las fotos de las peluquerías van a un bucket privado de S3. La contraseña de la base de datos la lee de Secrets Manager. Y el correo de confirmación no se manda ahí mismo: va a una cola SQS que procesa una función Lambda.",
      },
      {
        type: "check",
        question: "Se corta la luz en la zona de disponibilidad `a`. ¿Qué parte de esta arquitectura hace que la app siga funcionando?",
        options: [
          "CloudFront, porque guarda en sus servidores una copia de toda la app, incluida la base de datos.",
          "Que haya una copia de la app y de la base de datos en la zona `b`, y el balanceador mande todo allí.",
          "El presupuesto de AWS Budgets, que detecta el corte y mueve los servidores a otra zona.",
        ],
        answer: 1,
        explanation: "CloudFront solo guarda archivos que no cambian, no reservas. Lo que salva la app es tener cada pieza importante repetida en otra zona: el balanceador deja de mandar tráfico a la zona caída y RDS pasa a su copia.",
      },
      { type: "h2", text: "Dónde vive cada pieza" },
      {
        type: "diagram",
        caption: "Solo el balanceador está en subredes públicas. La app y la base de datos viven en subredes privadas, en dos zonas.",
        layout: "nested",
        root: {
          label: "Región sa-east-1",
          sub: "São Paulo",
          children: [
            {
              label: "VPC de la app",
              children: [
                { label: "Subredes públicas", sub: "zonas a y b", children: [{ label: "Balanceador de carga" }] },
                { label: "Subredes privadas", sub: "zonas a y b", children: [{ label: "App en Fargate", highlight: true }, { label: "RDS principal y copia" }] },
              ],
            },
            {
              label: "Servicios de la región",
              sub: "fuera de tu VPC",
              children: [{ label: "S3: fotos" }, { label: "SQS + Lambda: correos" }, { label: "Secrets Manager y KMS" }, { label: "CloudWatch y CloudTrail" }],
            },
          ],
        },
      },
      {
        type: "p",
        text: "Lo que no se ve en el dibujo importa igual: roles de IAM con el mínimo de permisos, security groups que dejan entrar a la base de datos solo desde la app, alarmas sobre los errores y CloudTrail registrando cada cambio. Todo descrito en plantillas, con etiquetas y un presupuesto.",
      },
      {
        type: "compare",
        caption: "La misma app, armada de dos formas posibles",
        columns: ["Con contenedores", "Serverless"],
        rows: [
          { label: "Entrada", values: ["Balanceador de carga", "API Gateway"] },
          { label: "Cómputo", values: ["ECS con Fargate", "Funciones Lambda"] },
          { label: "Base de datos", values: ["RDS (relacional)", "DynamoDB"] },
          { label: "Conviene si", values: ["Tráfico constante o una app que ya existe", "Tráfico irregular y piezas chicas"] },
        ],
      },
      {
        type: "try",
        prompt: "Toma la arquitectura de esta lección y señala tres decisiones de seguridad que aprendiste en el curso. ¿Qué podría pasar si faltara cada una?",
        answer: "Por ejemplo: (1) la base de datos en una subred privada; en una pública quedaría expuesta a internet. (2) La contraseña en Secrets Manager; en el código se filtraría con el repositorio. (3) El bucket con bloqueo de acceso público; sin él, las fotos podrían quedar abiertas a cualquiera.",
      },
      { type: "h2", text: "Revisar tu diseño: el Well-Architected Framework" },
      {
        type: "term",
        term: "Well-Architected Framework",
        definition: "una guía gratuita de AWS con preguntas para revisar si una arquitectura está bien hecha. La organiza en seis pilares, o áreas.",
      },
      {
        type: "list",
        items: [
          "**Excelencia operativa:** desplegar con plantillas y enterarte de los problemas.",
          "**Seguridad:** IAM, secretos, cifrado y redes privadas.",
          "**Fiabilidad:** varias zonas, reintentos y copias de seguridad.",
          "**Eficiencia de rendimiento y optimización de costos:** el servicio y el tamaño justos.",
          "**Sostenibilidad:** no gastar recursos (ni energía) que no necesitas.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico al terminar un curso: querer usar todos los servicios a la vez. Para una app que recién empieza, menos piezas es mejor: cada servicio extra es algo más que configurar, vigilar y pagar. Agrega una pieza cuando tengas el problema que resuelve.",
      },
      {
        type: "check",
        question: "Un amigo te muestra su diseño: la app corre en un solo servidor EC2 en una zona, con la base de datos instalada en el mismo servidor, en una subred pública. ¿Qué dos mejoras le sugerirías primero?",
        options: [
          "Agregar CloudFront y pasar la app a Kubernetes para que se recupere sola de cualquier falla.",
          "Pasar a una región más barata y apagar CloudTrail para ahorrar lo que cuesta guardar los registros.",
          "Duplicar el tamaño del servidor para que aguante más visitas sin necesitar nada más.",
          "Llevar la base de datos a RDS en una subred privada y tener la app en dos zonas detrás de un balanceador.",
        ],
        answer: 3,
        explanation: "Su diseño tiene un único punto de falla y la base de datos expuesta a internet. Esas dos mejoras atacan los problemas más graves de seguridad y fiabilidad. Un servidor más grande sigue siendo uno solo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste el recorrido: ya puedes leer, dibujar y discutir una arquitectura en AWS. Si quieres entender por qué los sistemas grandes se diseñan así, sigue con la ruta de **Diseño de sistemas**. Si quieres escribir toda esta infraestructura en código, la ruta de **Terraform** es el paso natural.",
      },
    ],
    keyTakeaways: [
      "Una app típica: CloudFront, balanceador, cómputo en dos zonas, base de datos privada, S3, secretos y monitoreo.",
      "Cada pieza importante se repite en otra zona para que una falla no tire la app.",
      "Solo la entrada está en subredes públicas; la app y los datos viven en subredes privadas.",
      "El Well-Architected Framework revisa tu diseño en seis pilares; empieza simple y crece con los problemas reales.",
    ],
  },
];

export default lessons;
