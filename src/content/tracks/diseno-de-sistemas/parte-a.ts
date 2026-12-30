import type { Lesson } from "../../types";

/** Diseño de sistemas, formato guiado. Primeros pasos y escalar la aplicación (lecciones 1–8). Plan: docs/curriculum/diseno-de-sistemas.md */
const lessons: Lesson[] = [
  {
    slug: "diseno-sistemas-que-es-disenar-un-sistema",
    title: "Qué es diseñar un sistema",
    summary: "Qué piezas tiene un sistema web, qué cambia cuando llegan miles de usuarios y un método de cinco pasos para cualquier problema de diseño.",
    skillId: "diseno-sistemas",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos: pensar como diseñador",
    objective: "explicar qué piezas tiene un sistema web típico y seguir un método de cinco pasos ante un problema de diseño abierto.",
    blocks: [
      {
        type: "p",
        text: `Programaste una app de delivery para tu barrio: un servidor, una base de datos y una página web. Con 50 pedidos por día funciona perfecto. Un día una cadena de restaurantes quiere usarla en todo el país, con miles de pedidos por minuto a la hora de la cena. ¿Qué cambias?`,
      },
      {
        type: "p",
        text: `El código que arma un pedido probablemente sigue sirviendo. Lo que cambia es todo lo que lo rodea: cuántas máquinas hacen falta, dónde se guardan los datos, qué pasa si una pieza se rompe a las nueve de la noche. Pensar en eso, antes de que pase, es diseñar un sistema.`,
      },
      {
        type: "term",
        term: "Diseño de sistemas",
        definition: `decidir qué piezas forman una aplicación (servidores, bases de datos, cachés, colas), cómo se comunican y cómo se comportan cuando crece el uso o algo falla.`,
      },
      { type: "h2", text: "Las piezas de casi cualquier sistema web" },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un restaurante. Los clientes hacen pedidos (el navegador o la app), un recepcionista los reparte entre los meseros (el balanceador), la cocina prepara (los servidores de la app) y la despensa guarda los ingredientes (la base de datos). Diseñar es decidir cuántos meseros, cuántas cocinas y cómo se organiza la despensa.`,
      },
      {
        type: "diagram",
        caption: "El camino de un pedido: cada flecha es una llamada por la red que puede tardar o fallar.",
        layout: "flow",
        nodes: [
          { label: "Cliente", sub: "navegador o app" },
          { label: "Balanceador", sub: "reparte el tráfico" },
          { label: "Servidores de la app", sub: "la lógica", highlight: true },
          { label: "Caché", sub: "respuestas rápidas" },
          { label: "Base de datos", sub: "los datos que importan" },
        ],
      },
      {
        type: "p",
        text: `En esta ruta vas a conocer cada pieza por separado: para qué sirve, cuándo conviene y qué problema nuevo trae. Porque esa es la regla del diseño de sistemas: no hay soluciones perfectas, solo decisiones con ventajas y costos.`,
      },
      {
        type: "term",
        term: "Trade-off",
        definition: `una decisión donde ganas algo a cambio de perder otra cosa; por ejemplo, más velocidad a cambio de que un dato tarde unos segundos en actualizarse.`,
      },
      {
        type: "check",
        question: "Tu jefa te pide «el mejor diseño posible» para la app de delivery. ¿Qué es lo más sensato responder?",
        options: [
          "Proponer directamente la arquitectura que usan las grandes empresas, porque ya está probada con millones de usuarios.",
          "Preguntar primero qué necesita la app: cuántos usuarios, qué tan rápido debe responder y qué no puede fallar.",
          "Decir que eso no se puede saber hasta que la app tenga millones de usuarios y se vea dónde falla.",
        ],
        answer: 1,
        explanation: `No hay un «mejor diseño» en abstracto: depende de los requisitos. Copiar la arquitectura de una empresa gigante agrega complejidad que quizás no necesitas, y esperar a tener millones de usuarios es llegar tarde.`,
      },
      { type: "h2", text: "Un método de cinco pasos" },
      {
        type: "p",
        text: `Un problema de diseño siempre es ambiguo a propósito. «Diseña un chat» admite muchas respuestas razonables. Lo que se evalúa, en una entrevista o en una reunión de equipo, es cómo reduces la ambigüedad y justificas tus decisiones. Este método te ordena:`,
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Aclarar requisitos:** qué hace el sistema, qué tan bien y qué queda fuera.",
          "**Estimar la escala:** cuántos pedidos por segundo y cuántos datos, en orden de magnitud.",
          "**Definir la API:** las tres o cuatro operaciones principales.",
          "**Dibujar el diseño de alto nivel:** las piezas y el recorrido de un pedido.",
          "**Profundizar:** las dos o tres partes críticas, sus fallas y sus alternativas.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: `Para cada decisión usa la fórmula «elijo X porque priorizamos Y, a costa de Z». Por ejemplo: «elijo guardar los pedidos en una base relacional porque priorizamos no perder ninguno, a costa de que escalar las escrituras sea más trabajoso».`,
      },
      {
        type: "try",
        prompt: "Piensa en una app que usas seguido, como una billetera virtual. Antes de dibujar nada, escribe tres preguntas que harías para entender qué hay que diseñar.",
        answer: `Algunas buenas: ¿cuántas personas la usan por día y en qué horarios? ¿Qué operaciones son las más importantes (ver saldo, transferir, pagar con QR)? ¿Qué no puede fallar nunca (que una transferencia se pierda o se duplique) y qué puede tardar un poco (el historial de movimientos)?`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico de principiante: empezar nombrando tecnologías («uso Kafka, Redis y Kubernetes») antes de entender el problema. Las herramientas son respuestas; primero necesitas las preguntas.`,
      },
      {
        type: "check",
        question: "En una entrevista te piden diseñar un sistema de reservas de canchas de fútbol. ¿Cuál es el mejor primer paso?",
        options: [
          "Dibujar un diagrama con balanceador, caché y base de datos para mostrar desde el principio que conoces las piezas.",
          "Elegir la base de datos, porque es la decisión más difícil de cambiar cuando el sistema ya está en marcha.",
          "Preguntar cuántas canchas y usuarios hay, qué operaciones importan y si dos personas pueden reservar el mismo turno.",
        ],
        answer: 2,
        explanation: `El primer paso del método es aclarar requisitos. La pregunta sobre dos reservas al mismo turno es clave: define cuánta consistencia necesitas, y eso guía la elección de la base de datos que viene después.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `En un equipo real, este método suele quedar escrito en un documento de diseño que se revisa antes de programar. En la próxima lección vas a practicar el primer paso, el que más se salta: aclarar requisitos y decir qué queda fuera.`,
      },
    ],
    keyTakeaways: [
      "Diseñar un sistema es decidir sus piezas, cómo se comunican y cómo se comportan al crecer o fallar.",
      "Casi todo sistema web tiene clientes, balanceador, servidores de la app, caché y base de datos.",
      "Cada decisión es un trade-off: dilo con «elijo X porque priorizamos Y, a costa de Z».",
      "El método: requisitos, estimaciones, API, diseño de alto nivel y profundizar.",
    ],
  },
  {
    slug: "diseno-sistemas-requisitos-y-alcance",
    title: "Requisitos y alcance",
    summary: "Separa lo que el sistema hace de qué tan bien debe hacerlo, y deja escrito lo que queda fuera para concentrarte en lo importante.",
    skillId: "diseno-sistemas",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos: pensar como diseñador",
    objective: "separar requisitos funcionales y no funcionales de un sistema y dejar explícito lo que queda fuera de alcance.",
    blocks: [
      {
        type: "p",
        text: `Te piden «un sistema de chat». Una persona imagina algo como WhatsApp, con grupos, llamadas y estados. Otra imagina el chat de soporte de una tienda online, con un cliente y un operador. Los dos diseños no se parecen en nada. Si no aclaras cuál es, vas a diseñar muy bien el sistema equivocado.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como encargar una casa a un arquitecto. Primero dices qué necesitas (tres dormitorios, un patio) y después cómo debe ser (que aguante sismos, que sea barata de calefaccionar). Un buen arquitecto también pregunta qué no quieres: sin piscina, sin segundo piso.`,
      },
      { type: "h2", text: "Qué hace y qué tan bien lo hace" },
      {
        type: "term",
        term: "Requisito funcional",
        definition: `algo que el sistema hace, una acción que el usuario puede realizar: enviar un mensaje, ver el historial, crear un grupo.`,
      },
      {
        type: "term",
        term: "Requisito no funcional",
        definition: `una cualidad del sistema, cómo de bien hace lo que hace: qué tan rápido responde, cuánto tiempo puede estar caído, cuántos usuarios soporta.`,
      },
      {
        type: "compare",
        caption: "Requisitos de un chat entre clientes y operadores de una tienda online",
        columns: ["Funcionales (qué hace)", "No funcionales (qué tan bien)"],
        rows: [
          { label: "Mensajes", values: ["El cliente escribe y el operador responde", "El mensaje llega en menos de un segundo"] },
          { label: "Historial", values: ["Se ve la conversación anterior", "No se pierde ningún mensaje"] },
          { label: "Escala", values: ["Varios operadores atienden a la vez", "Soporta el pico de un evento de ofertas"] },
          { label: "Disponibilidad", values: ["—", "Funciona aunque se caiga un servidor"] },
        ],
      },
      {
        type: "p",
        text: `Los no funcionales son los que más pesan en el diseño. Dos sistemas con las mismas funciones pueden necesitar arquitecturas muy distintas si uno tiene cien usuarios y el otro diez millones, o si uno puede perder datos y el otro no.`,
      },
      {
        type: "check",
        question: "¿Cuál de estos es un requisito no funcional de una billetera virtual?",
        options: [
          "El usuario puede pagar en un comercio escaneando un código QR con la cámara.",
          "Una transferencia confirmada nunca se pierde, aunque se caiga un servidor.",
          "El usuario puede ver sus últimos movimientos y filtrarlos por fecha o por monto.",
        ],
        answer: 1,
        explanation: `Pagar con QR y ver movimientos son acciones: requisitos funcionales. «Nunca se pierde una transferencia confirmada» es una cualidad, la durabilidad, y obliga a decisiones como replicar los datos antes de confirmar.`,
      },
      { type: "h2", text: "Las preguntas que conviene hacer" },
      {
        type: "list",
        items: [
          "**Usuarios:** ¿cuántos por día? ¿En qué países? ¿Hay horarios pico?",
          "**Operaciones clave:** ¿qué hacen más los usuarios, leer o escribir?",
          "**Velocidad:** ¿cuánto puede tardar la operación más importante?",
          "**Fallas:** ¿qué es peor, que el sistema no responda o que muestre un dato viejo?",
        ],
      },
      {
        type: "p",
        text: `La última pregunta parece rara, pero define mucho. En una red social, mostrar un contador de «me gusta» desactualizado unos segundos no le importa a nadie. En un sistema de reservas de vuelos, vender dos veces el mismo asiento es un problema serio. Vas a volver a esta idea cuando veas consistencia.`,
      },
      { type: "h2", text: "Decir qué queda fuera" },
      {
        type: "term",
        term: "Alcance",
        definition: `el borde de lo que vas a diseñar: lo que está adentro y, tan importante como eso, lo que decides dejar afuera por ahora.`,
      },
      {
        type: "p",
        text: `Decir en voz alta «no voy a cubrir búsqueda de mensajes ni llamadas de voz» no es una debilidad: muestra criterio. Te deja tiempo para lo que importa y evita que alguien espere algo que no vas a entregar.`,
      },
      {
        type: "try",
        prompt: "Escribe tres requisitos funcionales, tres no funcionales y dos cosas fuera de alcance para una app de reserva de turnos médicos.",
        answer: `Funcionales: buscar médicos por especialidad, reservar un turno, cancelarlo. No funcionales: un turno no puede quedar reservado por dos pacientes, la búsqueda responde en menos de medio segundo, la app soporta el pico de las 8 de la mañana. Fuera de alcance: videoconsultas y pagos con seguro médico. Lo importante es separar acciones de cualidades.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: dar por sentado los no funcionales («obvio que tiene que ser rápido y no caerse nunca»). Todo sistema quiere eso; la pregunta útil es cuánto. «Que no se caiga nunca» es imposible y carísimo; «que esté disponible el 99,9 % del tiempo» es una meta que se puede diseñar.`,
      },
      {
        type: "check",
        question: "Diseñas el chat de soporte de una tienda. El entrevistador no menciona archivos adjuntos. ¿Qué haces?",
        options: [
          "Los incluyes igual, porque un chat moderno siempre los tiene y el entrevistador lo da por hecho.",
          "Lo preguntas, y si no son prioridad los dejas explícitamente fuera de alcance.",
          "No dices nada y diseñas solo mensajes de texto, para no complicar el diseño con algo que no pidieron.",
        ],
        answer: 1,
        explanation: `Sumar funciones que nadie pidió agrega complejidad, y callarlo deja una expectativa abierta. Preguntar y dejarlo escrito fuera de alcance es lo profesional: si después hace falta, se agrega con un diseño propio.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Con los requisitos claros, falta ponerles números. «Muchos usuarios» no alcanza para decidir si basta un servidor o hacen falta cien. En la próxima lección vas a hacer estimaciones rápidas de capacidad.`,
      },
    ],
    keyTakeaways: [
      "Los requisitos funcionales dicen qué hace el sistema; los no funcionales, qué tan bien.",
      "Los no funcionales (escala, velocidad, tolerancia a fallas) son los que más cambian el diseño.",
      "Pregunta qué es peor: no responder o mostrar un dato viejo.",
      "Dejar algo explícitamente fuera de alcance es una decisión de diseño, no un olvido.",
    ],
  },
  {
    slug: "diseno-sistemas-estimaciones-de-capacidad",
    title: "Estimaciones de capacidad",
    summary: "Calcula en orden de magnitud cuántos pedidos por segundo y cuánto almacenamiento necesita un sistema, y qué te dicen esos números.",
    skillId: "diseno-sistemas",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos: pensar como diseñador",
    objective: "estimar en orden de magnitud los pedidos por segundo y el almacenamiento de un sistema y sacar conclusiones de diseño.",
    blocks: [
      {
        type: "p",
        text: `«Va a tener muchos usuarios» puede significar mil o cien millones. Con mil, un servidor común y una base de datos sobran. Con cien millones, necesitas repartir datos entre muchas máquinas. Antes de dibujar, conviene saber en cuál de los dos mundos estás. Para eso no hace falta precisión: alcanza con una cuenta rápida.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como calcular cuántas pizzas pedir para un cumpleaños. No sabes exactamente cuánto comerá cada uno, pero «30 personas, unas 3 porciones cada una, 8 porciones por pizza» te dice que son unas 11 pizzas, no 2 ni 50. Eso alcanza para decidir.`,
      },
      {
        type: "term",
        term: "Orden de magnitud",
        definition: `el tamaño aproximado de un número, en potencias de diez: no importa si son 3.000 o 5.000, sino que son miles y no millones.`,
      },
      {
        type: "term",
        term: "QPS",
        definition: `«consultas por segundo» (queries per second): cuántos pedidos recibe el sistema cada segundo. Es la medida básica de carga.`,
      },
      { type: "h2", text: "La cuenta de pedidos por segundo" },
      {
        type: "p",
        text: `Se parte de usuarios activos por día y de cuántas veces cada uno hace la operación. Un día tiene 86.400 segundos; redondear a 100.000 hace la cuenta mental mucho más fácil y el error no cambia ninguna conclusión. Mira el ejemplo de una app de mensajería:`,
      },
      {
        type: "code",
        lang: "text",
        code: `Usuarios activos por día:      10 millones
Mensajes por usuario y día:    40
Mensajes por día:              400 millones
Promedio por segundo:          400 M / 100.000 s ≈ 4.000 msg/s
Pico (hora de más uso, x3):    ≈ 12.000 msg/s
Lecturas (cada mensaje se lee
  unas 5 veces):               ≈ 60.000 lecturas/s en el pico`,
        caption: "Cada línea usa la anterior. El pico se estima multiplicando el promedio por un factor (aquí 3).",
      },
      {
        type: "p",
        text: `El pico importa más que el promedio, porque el sistema tiene que aguantar el peor momento, no el día típico. Si no sabes el factor, suponer entre 2 y 5 veces el promedio y decirlo en voz alta es razonable.`,
      },
      {
        type: "check",
        question: "Una app de turnos tiene 200.000 usuarios por día y cada uno hace 5 pedidos. ¿Cuál es el promedio aproximado de pedidos por segundo?",
        options: ["Unos 10", "Unos 1.000", "Unos 100.000"],
        answer: 0,
        explanation: `200.000 × 5 = 1 millón de pedidos por día. Dividido por unos 100.000 segundos da unos 10 por segundo. Aunque el pico sea cinco veces más, un servidor bien hecho lo aguanta: no hace falta una arquitectura gigante.`,
      },
      { type: "h2", text: "La cuenta de almacenamiento" },
      {
        type: "p",
        text: `La segunda pregunta es cuántos datos se acumulan. Multiplicas lo que se escribe por día por el tamaño de cada registro y por los años que lo guardas. Con 400 millones de mensajes de unos 200 bytes, son unos 80 GB por día. En cinco años, alrededor de 150 TB.`,
      },
      {
        type: "list",
        items: [
          "**1 KB:** un mensaje de texto con sus datos (aproximadamente).",
          "**1 MB:** una foto comprimida de celular, en orden de magnitud.",
          "**1 TB = 1.000 GB:** ya no entra cómodo en un único disco de base de datos si crece todos los días.",
        ],
      },
      {
        type: "try",
        prompt: "Una red social de fotos recibe 1 millón de fotos por día, de unos 2 MB cada una. ¿Cuánto almacenamiento suma en un año? ¿Qué te dice eso?",
        answer: `1 millón × 2 MB = 2 TB por día. En un año, 2 TB × 365 ≈ 730 TB, casi un petabyte. Conclusión: las fotos no pueden ir en la base de datos; necesitan un almacenamiento de archivos pensado para eso, y la base solo guarda dónde está cada foto.`,
      },
      { type: "h2", text: "De los números a las decisiones" },
      {
        type: "p",
        text: `Las estimaciones no son un trámite: cada número sugiere algo. Mira cómo se traduce el ejemplo de mensajería:`,
      },
      {
        type: "compare",
        caption: "Qué te dice cada estimación del ejemplo de mensajería",
        columns: ["Qué indica", "Decisión de diseño"],
        rows: [
          { label: "12.000 escrituras/s en el pico", values: ["Mucho para una sola base de datos", "Pensar cómo repartir las escrituras"] },
          { label: "60.000 lecturas/s", values: ["Cinco veces más lecturas que escrituras", "Una caché ahorra mucho trabajo"] },
          { label: "150 TB en cinco años", values: ["No entra cómodo en una sola máquina", "Repartir los datos entre varias"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: perderse en decimales. Nadie te va a pedir que 400 millones dividido 86.400 dé exactamente 4.629. Redondea sin miedo, anota cada supuesto y sigue: el objetivo es saber si el problema es de un servidor o de cien.`,
      },
      {
        type: "check",
        question: "Tus cuentas dicen que un servicio interno recibirá unos 5 pedidos por segundo y guardará 2 GB en total. ¿Qué conclusión es más sensata?",
        options: [
          "Hay que repartir la base de datos en varias máquinas desde el principio, para no tener que migrar después.",
          "Un servidor y una base de datos comunes alcanzan; conviene mantenerlo simple.",
          "Hay que poner una caché distribuida delante de la base para aguantar semejante carga.",
        ],
        answer: 1,
        explanation: `5 pedidos por segundo y 2 GB es poco para cualquier servidor moderno. Agregar sharding o caché sería complejidad sin beneficio. Las estimaciones también sirven para justificar no hacer cosas.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya sabes cuánta carga tendrás. La siguiente pregunta es qué significa que el sistema «responda rápido». En la próxima lección vas a ver latencia, throughput y por qué el promedio engaña.`,
      },
    ],
    keyTakeaways: [
      "Las estimaciones buscan el orden de magnitud, no la cifra exacta.",
      "Pedidos por segundo = usuarios por día × operaciones por usuario / unos 100.000 segundos.",
      "Diseña para el pico, no para el promedio, y di qué factor supones.",
      "Cada número sugiere una decisión, incluida la de mantener el diseño simple.",
    ],
  },
  {
    slug: "diseno-sistemas-latencia-y-percentiles",
    title: "Latencia, throughput y percentiles",
    summary: "Qué significa que un sistema sea rápido: la diferencia entre latencia y throughput, por qué el promedio engaña y cómo leer un p99.",
    skillId: "diseno-sistemas",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos: pensar como diseñador",
    objective: "distinguir latencia de throughput y usar los percentiles p50 y p99 para decidir si un servicio responde bien.",
    blocks: [
      {
        type: "p",
        text: `El panel de tu equipo dice que la app de pagos responde en 200 milisegundos en promedio. Todos contentos. Pero en redes sociales hay quejas: «la app se cuelga al pagar». ¿Cómo pueden ser ciertas las dos cosas a la vez? La respuesta está en cómo se mide la velocidad.`,
      },
      {
        type: "term",
        term: "Latencia",
        definition: `el tiempo que tarda un pedido en recibir respuesta, desde que sale hasta que vuelve. Se mide en milisegundos (ms).`,
      },
      {
        type: "term",
        term: "Throughput",
        definition: `cuántos pedidos puede atender el sistema por unidad de tiempo, por ejemplo 5.000 por segundo.`,
      },
      { type: "h2", text: "Rápido no es lo mismo que mucho" },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una autopista. La latencia es cuánto tarda un auto en ir de una ciudad a otra. El throughput es cuántos autos pasan por hora. Agregar carriles sube el throughput, pero no hace que cada auto llegue antes. Y si la autopista se llena, todos tardan más.`,
      },
      {
        type: "p",
        text: `Ese último detalle es clave: cuando un sistema se acerca a su throughput máximo, la latencia se dispara. Los pedidos hacen fila. Por eso un servidor que responde en 50 ms con poca carga puede tardar segundos al 95 % de su capacidad.`,
      },
      {
        type: "check",
        question: "Agregas más servidores detrás del balanceador de una tienda online. ¿Qué mejora seguro?",
        options: [
          "La latencia de cada pedido, aunque el sistema no esté cargado y cada servidor esté casi libre.",
          "El throughput: la cantidad de pedidos que la tienda puede atender a la vez.",
          "La velocidad de la base de datos, porque cada servidor nuevo trae su propia conexión.",
        ],
        answer: 1,
        explanation: `Más servidores permiten atender más pedidos en paralelo. Si el sistema estaba saturado, la latencia también baja, porque se acaban las filas; pero si no lo estaba, cada pedido tarda lo mismo. Y la base de datos sigue siendo la misma.`,
      },
      { type: "h2", text: "Por qué el promedio engaña" },
      {
        type: "p",
        text: `Si 99 pedidos tardan 100 ms y uno tarda 10 segundos, el promedio da unos 200 ms. Parece bien, pero una de cada cien personas esperó diez segundos, y esa persona probablemente cerró la app. El promedio esconde justamente a los usuarios que lo pasan peor.`,
      },
      {
        type: "term",
        term: "Percentil (p50, p99)",
        definition: `el p99 es el tiempo por debajo del cual quedan el 99 % de los pedidos. Si el p99 es 800 ms, solo 1 de cada 100 pedidos tarda más que eso.`,
      },
      {
        type: "compare",
        caption: "Qué te dice cada medida de la misma app de pagos",
        columns: ["Valor", "Cómo leerlo"],
        rows: [
          { label: "Promedio", values: ["200 ms", "Mezcla todo; esconde los casos lentos"] },
          { label: "p50 (mediana)", values: ["120 ms", "La experiencia típica"] },
          { label: "p99", values: ["4.000 ms", "1 de cada 100 pagos tarda 4 segundos o más: ahí están las quejas"] },
        ],
      },
      {
        type: "p",
        text: `Un 1 % suena a poco, pero con un millón de pagos por día son diez mil personas esperando. Además, una sola página suele hacer varios pedidos por detrás: si hace veinte, es muy probable que al menos uno caiga en ese 1 % lento.`,
      },
      {
        type: "try",
        prompt: "Mira estos diez tiempos de respuesta en ms: 90, 95, 100, 100, 105, 110, 110, 120, 130, 3000. Calcula el promedio y la mediana. ¿Cuál describe mejor la experiencia?",
        answer: `El promedio da 396 ms; la mediana (el valor del medio) es unos 107 ms. La mediana describe la experiencia típica, pero ninguna de las dos muestra el caso de 3 segundos: para eso se mira un percentil alto, como el p99.`,
      },
      { type: "h2", text: "Cuánto cuesta cada cosa" },
      {
        type: "p",
        text: `Para diseñar conviene tener una idea de cuánto tarda cada operación, en órdenes de magnitud. Leer de la memoria del servidor es muchísimo más rápido que ir a la base de datos, y cruzar un continente es lo más lento:`,
      },
      {
        type: "list",
        items: [
          "**Memoria del mismo servidor:** microsegundos o menos.",
          "**Otra máquina en el mismo centro de datos:** menos de un milisegundo.",
          "**Una consulta simple a la base de datos:** unos pocos milisegundos.",
          "**Un viaje de ida y vuelta entre Buenos Aires y Estados Unidos:** más de cien milisegundos.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: fijar metas con el promedio («que responda en 300 ms promedio»). Las metas útiles se escriben con percentiles: «el p99 del pago, por debajo de un segundo». Así proteges también a los usuarios que hoy la pasan mal.`,
      },
      {
        type: "check",
        question: "Un servicio tiene p50 de 80 ms y p99 de 6 segundos. ¿Qué conclusión es correcta?",
        options: [
          "El servicio funciona bien, porque la mayoría de los pedidos es rápida y el p99 solo refleja casos raros.",
          "Hay un grupo de pedidos muy lentos que conviene investigar, aunque la experiencia típica sea buena.",
          "El p99 seguro es un error de medición: si el p50 es bueno, el p99 también tendría que serlo.",
        ],
        answer: 1,
        explanation: `Una distancia tan grande entre p50 y p99 indica un problema concreto en algunos pedidos: una consulta sin índice, un servicio externo lento o filas de espera. Ignorarlo deja a miles de usuarios con mala experiencia.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Responder rápido no sirve si el sistema está caído. En la próxima lección vas a ver cómo se mide la disponibilidad, qué significan los famosos «nueves» y cómo encontrar la pieza que, si se rompe, tumba todo.`,
      },
    ],
    keyTakeaways: [
      "Latencia es cuánto tarda un pedido; throughput, cuántos pedidos se atienden por segundo.",
      "Cerca del máximo de throughput, la latencia se dispara por las filas de espera.",
      "El promedio esconde a los usuarios lentos: mira el p50 y el p99.",
      "Escribe las metas de velocidad con percentiles.",
    ],
  },
  {
    slug: "diseno-sistemas-disponibilidad-y-puntos-de-falla",
    title: "Disponibilidad y puntos únicos de falla",
    summary: "Qué significan los «nueves» de disponibilidad, cómo se define un SLO y cómo detectar la pieza que, si se rompe, tumba todo el sistema.",
    skillId: "diseno-sistemas",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos: pensar como diseñador",
    objective: "traducir un porcentaje de disponibilidad a tiempo de caída, definir un SLO y encontrar los puntos únicos de falla de un diagrama.",
    blocks: [
      {
        type: "p",
        text: `Es viernes a la noche y la app de delivery deja de funcionar 40 minutos. Se pierden cientos de pedidos. El lunes alguien pregunta: «¿no habíamos dicho que tenía que estar siempre disponible?». Nadie había dicho cuánto era «siempre», ni qué pieza podía fallar. Esta lección pone números y nombres a eso.`,
      },
      {
        type: "term",
        term: "Disponibilidad",
        definition: `el porcentaje del tiempo en que el sistema responde bien a sus usuarios. Un 99,9 % significa que puede fallar, como mucho, el 0,1 % del tiempo.`,
      },
      { type: "h2", text: "Los nueves, en minutos" },
      {
        type: "p",
        text: `Los porcentajes engañan: 99 % suena excelente, pero en la práctica es mucho tiempo caído. Conviene traducirlos siempre a minutos u horas al año o al mes:`,
      },
      {
        type: "compare",
        caption: "Cuánto tiempo puede estar caído un sistema según su disponibilidad",
        columns: ["Caída permitida por año", "Caída permitida por mes"],
        rows: [
          { label: "99 %", values: ["Unos 3,6 días", "Unas 7 horas"] },
          { label: "99,9 %", values: ["Unas 8,8 horas", "Unos 43 minutos"] },
          { label: "99,99 %", values: ["Unos 53 minutos", "Unos 4 minutos"] },
        ],
      },
      {
        type: "p",
        text: `Cada nueve extra es diez veces menos tiempo de caída y suele costar bastante más: más máquinas, más zonas, más automatización y guardias. Por eso no todo sistema necesita cuatro nueves. El panel interno de reportes puede vivir con 99 %; el cobro con tarjeta, no.`,
      },
      {
        type: "check",
        question: "Tu servicio tiene una meta de 99,9 % mensual y este mes ya estuvo caído 40 minutos. ¿Qué significa?",
        options: [
          "Que ya no cumple la meta del mes, porque cualquier caída de más de media hora la rompe.",
          "Que está cerca del límite: le quedan pocos minutos de caída antes de no cumplir.",
          "Nada: 40 minutos es menos del 1 % del mes, así que todavía tiene mucho margen para caerse.",
        ],
        answer: 1,
        explanation: `99,9 % mensual permite unos 43 minutos de caída. Con 40 consumidos, queda muy poco margen: es momento de frenar cambios riesgosos. Comparar con el 1 % es confundir 99 % con 99,9 %.`,
      },
      { type: "h2", text: "Metas escritas: SLO" },
      {
        type: "term",
        term: "SLO",
        definition: `«objetivo de nivel de servicio»: una meta medible que el equipo se pone, por ejemplo «el 99,9 % de los pagos de cada mes responde bien en menos de un segundo».`,
      },
      {
        type: "p",
        text: `Un buen SLO dice qué se mide, con qué umbral y en qué período. Si además se firma con un cliente y hay multas por no cumplirlo, se llama SLA. Lo que sobra entre la meta y el 100 % es tu margen para errores: si lo gastas rápido, conviene frenar los cambios arriesgados.`,
      },
      { type: "h2", text: "El punto único de falla" },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una casa con una sola llave del agua. Si esa llave se rompe, no hay agua en ningún grifo, aunque todos estén perfectos. En un sistema pasa lo mismo: si una pieza es la única de su tipo y todo depende de ella, su falla es la falla de todo.`,
      },
      {
        type: "term",
        term: "Punto único de falla",
        definition: `una pieza que, si deja de funcionar, deja sin servicio a todo el sistema porque no hay otra que la reemplace.`,
      },
      {
        type: "diagram",
        caption: "Tres servidores de app no ayudan si todos dependen de una única base de datos: esa es la pieza a cubrir.",
        layout: "flow",
        nodes: [
          { label: "Balanceador", sub: "dos copias" },
          { label: "3 servidores de app", sub: "si cae uno, siguen dos" },
          { label: "1 base de datos", sub: "punto único de falla", highlight: true },
        ],
      },
      {
        type: "p",
        text: `La solución general es la redundancia: tener al menos dos de cada pieza crítica, en lugares que no fallen juntos, como dos zonas de un mismo proveedor de nube (centros de datos separados, con su propia electricidad). Y que el cambio de una a otra sea automático, porque a las tres de la mañana nadie está mirando.`,
      },
      {
        type: "try",
        prompt: "Mira el diagrama de una tienda: un balanceador, dos servidores de app, una base de datos y un único servidor que envía los emails de confirmación. ¿Cuáles son los puntos únicos de falla? ¿Todos son igual de graves?",
        answer: `El balanceador y la base de datos son puntos únicos de falla graves: si caen, no se vende. El servidor de emails también es único, pero si se cae los clientes igual pueden comprar; los emails pueden mandarse después. Priorizar la redundancia según el impacto es parte del diseño.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: duplicar los servidores de app y olvidar todo lo que comparten, como la base de datos, el proveedor de DNS o un servicio externo de pagos. Recorre el diagrama pieza por pieza y pregúntate: «si esta se apaga, ¿qué pasa?».`,
      },
      {
        type: "check",
        question: "Un sistema tiene dos servidores de app, pero ambos están en la misma máquina física. ¿Es redundante?",
        options: [
          "Sí, porque hay dos copias de la app corriendo al mismo tiempo.",
          "No del todo: si la máquina física falla, caen las dos copias a la vez.",
          "Sí, siempre que el balanceador sepa repartir el tráfico entre ellas.",
        ],
        answer: 1,
        explanation: `La redundancia sirve si las copias fallan de forma independiente. Dos copias en la misma máquina, o en la misma zona, comparten el mismo destino ante un corte de luz o una falla de hardware.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya tienes el vocabulario para hablar de qué tan bien funciona un sistema. Ahora empieza la parte práctica: cómo hacer que una app aguante más carga. Lo primero es decidir entre una máquina más grande o más máquinas.`,
      },
    ],
    keyTakeaways: [
      "Traduce la disponibilidad a minutos: 99,9 % mensual son unos 43 minutos de caída.",
      "Cada nueve extra cuesta mucho más; elige según el impacto de cada parte del sistema.",
      "Un SLO es una meta medible: qué se mide, con qué umbral y en qué período.",
      "Busca los puntos únicos de falla y cúbrelos con copias que fallen de forma independiente.",
    ],
  },
  {
    slug: "diseno-sistemas-escalado-vertical-y-horizontal",
    title: "Escalar vertical u horizontalmente",
    summary: "Una máquina más grande o más máquinas: ventajas y límites de cada opción, y por qué escalar horizontalmente exige servidores sin estado.",
    skillId: "diseno-sistemas",
    level: "intermedio",
    minutes: 7,
    module: "Escalar la aplicación",
    objective: "decidir entre agrandar una máquina o sumar máquinas y explicar por qué escalar horizontalmente exige servidores sin estado.",
    blocks: [
      {
        type: "p",
        text: `Tu tienda online va lenta los días de ofertas: el servidor está al 100 % de CPU. Tienes dos caminos. Puedes cambiarlo por uno más potente o poner varios servidores que se repartan el trabajo. Los dos funcionan, pero tienen consecuencias muy distintas.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Una panadería con mucha clientela puede comprar un horno más grande o abrir más hornos. El horno grande es simple, pero tiene un tamaño máximo y si se rompe no hay pan. Varios hornos no tienen techo y si uno falla los otros siguen, pero hay que coordinar qué hace cada panadero.`,
      },
      { type: "h2", text: "Escalar verticalmente: una máquina más grande" },
      {
        type: "term",
        term: "Escalado vertical",
        definition: `darle más recursos a la misma máquina: más CPU, más memoria o más disco. En inglés, «scale up».`,
      },
      {
        type: "list",
        items: [
          "**Ventaja:** no cambias ni una línea de código.",
          "**Ventaja:** todo sigue en un lugar, sin problemas de coordinación.",
          "**Límite:** hay un tamaño máximo y el precio crece más rápido que la capacidad.",
          "**Riesgo:** sigue siendo una sola máquina, un punto único de falla.",
        ],
      },
      {
        type: "p",
        text: `No lo subestimes: un servidor moderno aguanta muchísimo más de lo que se cree. Para muchas apps, agrandar la máquina es la decisión correcta durante bastante tiempo.`,
      },
      { type: "h2", text: "Escalar horizontalmente: más máquinas" },
      {
        type: "term",
        term: "Escalado horizontal",
        definition: `sumar más máquinas iguales que se reparten el trabajo. En inglés, «scale out».`,
      },
      {
        type: "p",
        text: `En teoría no tiene techo y mejora la disponibilidad: si se cae una de cinco máquinas, pierdes capacidad, no el servicio. Pero tiene una condición. Como cada pedido puede caer en cualquier máquina, ninguna puede guardar en su memoria algo que las demás necesiten.`,
      },
      {
        type: "term",
        term: "Servidor sin estado (stateless)",
        definition: `un servidor que no guarda en su memoria ni en su disco nada que haga falta para el próximo pedido; todo lo importante vive en un lugar compartido.`,
      },
      {
        type: "check",
        question: "Tu app guarda el carrito de compras en la memoria del servidor. Pasas de uno a tres servidores. ¿Qué le puede pasar a un cliente?",
        options: [
          "Nada: cada servidor tiene su propia copia del carrito y las copias se sincronizan entre sí.",
          "Que agregue un producto, el siguiente pedido caiga en otro servidor y vea el carrito vacío.",
          "Que la app ande un poco más lenta mientras se reparten los pedidos, pero el carrito siempre se vea bien.",
        ],
        answer: 1,
        explanation: `El carrito quedó en la memoria del primer servidor. Si el balanceador manda el siguiente pedido a otro, ese no lo tiene. Por eso los servidores deben ser sin estado: el carrito va a un almacén compartido.`,
      },
      { type: "h2", text: "Cómo se saca el estado del servidor" },
      {
        type: "list",
        items: [
          "**Sesiones y carritos:** a un almacén compartido muy rápido, como Redis, o en un token firmado que trae el cliente.",
          "**Archivos subidos:** a un almacenamiento de objetos, no al disco local.",
          "**Datos del negocio:** siempre en la base de datos.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `// ❌ Con estado: el carrito vive en la memoria de ESTE servidor
const carritos = new Map<string, Producto[]>();

// ✅ Sin estado: cualquier servidor lee el mismo carrito
async function agregarAlCarrito(usuarioId: string, producto: Producto) {
  const clave = \`carrito:\${usuarioId}\`;
  await redis.rPush(clave, JSON.stringify(producto));
  await redis.expire(clave, 60 * 60 * 24); // se borra a las 24 h sin uso
}`,
        caption: "El primer enfoque se rompe con dos servidores; el segundo funciona con cien.",
      },
      {
        type: "p",
        text: `En el ejemplo, el \`Map\` en memoria solo existe dentro de un servidor y se pierde si se reinicia. La versión con Redis agrega el producto a una lista compartida identificada por el usuario, y le pone un vencimiento para no acumular carritos abandonados.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Atajo tentador: «sesiones pegajosas», que mandan siempre al mismo usuario al mismo servidor. Funciona al principio, pero reparte mal la carga y, cuando ese servidor se reinicia en un despliegue, el usuario pierde su sesión. Mejor saca el estado afuera.`,
      },
      {
        type: "try",
        prompt: "Una app de fotos guarda las imágenes subidas en la carpeta `/uploads` del servidor. ¿Qué pasa al escalar a tres servidores y cómo lo arreglarías?",
        answer: `Cada foto quedaría solo en el disco del servidor que la recibió; al pedirla a otro, no existiría. Además se perdería si el servidor se reemplaza. La solución es subirlas a un almacenamiento de objetos compartido (como S3) y guardar en la base de datos solo su dirección.`,
      },
      {
        type: "check",
        question: "Una app interna de recursos humanos tiene 300 usuarios y el servidor está al 90 % de CPU. ¿Qué harías primero?",
        options: [
          "Reescribirla para que sea sin estado y ponerla detrás de un balanceador con diez servidores.",
          "Probar con una máquina más grande y revisar si hay alguna consulta lenta que consuma la CPU.",
          "Pasarla a microservicios.",
        ],
        answer: 1,
        explanation: `Con 300 usuarios, el problema probablemente es una ineficiencia o una máquina chica. Escalar verticalmente y medir es barato y rápido. Escalar horizontalmente tiene sentido cuando una máquina ya no alcanza o cuando necesitas redundancia.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Con varios servidores sin estado, falta alguien que reparta los pedidos entre ellos y deje de mandar tráfico a los que fallan. Esa pieza es el balanceador de carga, y es el tema de la próxima lección.`,
      },
    ],
    keyTakeaways: [
      "Escalar verticalmente es simple, pero tiene techo y sigue siendo un punto único de falla.",
      "Escalar horizontalmente no tiene techo práctico y mejora la disponibilidad.",
      "Para escalar horizontalmente, los servidores deben ser sin estado.",
      "Sesiones van a un almacén compartido, archivos a un almacenamiento de objetos y datos a la base.",
    ],
  },
  {
    slug: "diseno-sistemas-balanceo-de-carga",
    title: "Balanceo de carga",
    summary: "Cómo un balanceador reparte el tráfico entre servidores, qué algoritmo elegir y cómo los health checks sacan de circulación a los que fallan.",
    skillId: "diseno-sistemas",
    level: "intermedio",
    minutes: 7,
    module: "Escalar la aplicación",
    objective: "elegir un algoritmo de reparto para un balanceador y configurar health checks que distingan un servidor vivo de uno listo.",
    blocks: [
      {
        type: "p",
        text: `Ya tienes tres servidores sin estado. Pero los clientes conocen una sola dirección, \`tienda.com\`. ¿Quién decide a cuál de los tres va cada pedido? ¿Y qué pasa si uno se cuelga a mitad de la noche? Sin una pieza que reparta y vigile, tener tres servidores no sirve de mucho.`,
      },
      {
        type: "term",
        term: "Balanceador de carga",
        definition: `una pieza que recibe todos los pedidos en una sola dirección y los reparte entre varios servidores, evitando los que no funcionan.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como la persona que, en la entrada de un banco, manda a cada cliente a una caja libre. Si una cajera se va a almorzar, deja de mandarle gente. El cliente nunca elige caja: solo ve la entrada.`,
      },
      {
        type: "diagram",
        caption: "Los clientes ven una sola dirección; el balanceador elige un servidor sano para cada pedido.",
        layout: "nested",
        root: {
          label: "tienda.com",
          sub: "una sola dirección pública",
          children: [
            {
              label: "Balanceador",
              highlight: true,
              children: [
                { label: "app-1", sub: "sano" },
                { label: "app-2", sub: "sano" },
                { label: "app-3", sub: "falla: sin tráfico" },
              ],
            },
          ],
        },
      },
      { type: "h2", text: "Cómo decide a quién mandar cada pedido" },
      {
        type: "list",
        items: [
          "**Round robin:** uno para cada servidor, en orden. Simple y bueno si todos los pedidos cuestan parecido.",
          "**Ponderado:** los servidores más potentes reciben más pedidos.",
          "**Menos conexiones:** al servidor con menos trabajo en curso. Mejor si hay pedidos muy lentos mezclados con rápidos.",
          "**Por hash de una clave:** el mismo usuario va siempre al mismo servidor. Útil si cada servidor tiene una caché propia.",
        ],
      },
      {
        type: "check",
        question: "Tu API mezcla pedidos que tardan 10 ms con reportes que tardan 20 segundos. Con round robin, algunos servidores se saturan. ¿Qué algoritmo conviene?",
        options: [
          "Round robin ponderado, para que todos los servidores reciban exactamente lo mismo.",
          "Menos conexiones, para mandar cada pedido al servidor con menos trabajo en curso.",
          "Por hash del usuario, para que cada usuario vaya siempre al mismo servidor.",
        ],
        answer: 1,
        explanation: `Round robin reparte la cantidad de pedidos, no su costo: un servidor puede acumular varios reportes lentos. «Menos conexiones» mira cuánto trabajo tiene cada uno ahora. El hash por usuario no resuelve el desbalance.`,
      },
      { type: "h2", text: "Capa 4 o capa 7" },
      {
        type: "p",
        text: `Hay balanceadores que solo miran direcciones y puertos, sin abrir el contenido: se llaman de capa 4 y son muy rápidos. Otros entienden HTTP, la capa 7: pueden mandar \`/api\` a unos servidores y \`/imagenes\` a otros, manejar el cifrado HTTPS y reintentar. Para apps web, el de capa 7 es el más común.`,
      },
      { type: "h2", text: "Health checks: vivo no es lo mismo que listo" },
      {
        type: "term",
        term: "Health check",
        definition: `una consulta que el balanceador hace cada pocos segundos a cada servidor, por ejemplo a \`/health\`, para saber si puede mandarle tráfico.`,
      },
      {
        type: "code",
        lang: "typescript",
        code: `// Liveness: ¿el proceso responde? Si falla, hay que reiniciarlo.
app.get("/health/live", (_req, res) => res.sendStatus(200));

// Readiness: ¿puede atender pedidos ahora?
app.get("/health/ready", async (_req, res) => {
  try {
    await db.query("SELECT 1"); // la base responde
    res.sendStatus(200);
  } catch {
    res.sendStatus(503); // vivo, pero no listo: sin tráfico por ahora
  }
});`,
        caption: "Dos chequeos distintos: uno para reiniciar, otro para decidir si recibe tráfico.",
      },
      {
        type: "p",
        text: `El primero solo confirma que el proceso responde. El segundo prueba lo que hace falta para atender: aquí, que la base de datos conteste. Un servidor que recién arranca o perdió la conexión a la base devuelve 503 (el código HTTP de «servicio no disponible») y el balanceador deja de mandarle pedidos hasta que vuelva a estar listo.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Cuidado con chequeos demasiado estrictos. Si \`/health/live\` revisa la base de datos y la base tiene un problema, todos los servidores fallan el chequeo, se reinician a la vez y empeoran todo. Liveness debe ser simple; las dependencias van en readiness.`,
      },
      {
        type: "try",
        prompt: "Si el balanceador está delante de todo, ¿no es él mismo un punto único de falla? ¿Cómo lo resolverías?",
        answer: `Sí, lo sería si fuera uno solo. Por eso se usan al menos dos balanceadores, o un balanceador gestionado de un proveedor de nube que ya funciona repartido en varias zonas. Combinado con un autoescalador que suma servidores cuando sube la carga, el sistema se adapta solo.`,
      },
      {
        type: "check",
        question: "Un servidor perdió la conexión a la base de datos, pero su proceso sigue corriendo. ¿Qué debería pasar con un buen diseño de health checks?",
        options: [
          "El balanceador le sigue mandando tráfico, porque el proceso está vivo y responde al ping.",
          "Falla readiness: el balanceador deja de mandarle pedidos hasta que recupere la conexión.",
          "Falla liveness y se reinician todos los servidores del grupo, por las dudas de que también fallen.",
        ],
        answer: 1,
        explanation: `Está vivo pero no listo. Readiness lo saca del reparto sin reiniciarlo; cuando la conexión vuelve, recibe tráfico de nuevo. Reiniciar todo por una dependencia caída solo agrega caos.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Al escalar la app, el cuello de botella suele mudarse a la base de datos: todos los servidores le preguntan lo mismo una y otra vez. La primera herramienta para aliviarla es la caché, el tema de la próxima lección.`,
      },
    ],
    keyTakeaways: [
      "El balanceador da una sola dirección y reparte los pedidos entre servidores sanos.",
      "Elige el algoritmo según el perfil de los pedidos: round robin, ponderado, menos conexiones o hash.",
      "Liveness dice si reiniciar; readiness, si mandar tráfico. Las dependencias van en readiness.",
      "El balanceador también necesita redundancia.",
    ],
  },
  {
    slug: "diseno-sistemas-cache-cache-aside",
    title: "Caché: guardar lo que ya calculaste",
    summary: "Qué es una caché, en qué capas se usa y cómo funciona cache-aside, el patrón más común, con un tiempo de vida para cada dato.",
    skillId: "diseno-sistemas",
    level: "intermedio",
    minutes: 7,
    module: "Escalar la aplicación",
    objective: "ubicar las distintas capas de caché de un sistema y escribir el patrón cache-aside con un tiempo de vida.",
    blocks: [
      {
        type: "p",
        text: `La página de cada producto de tu tienda consulta la base de datos: nombre, precio, fotos, opiniones. Un producto en oferta recibe miles de visitas por minuto, y la base responde miles de veces exactamente lo mismo. Es trabajo repetido, y la base empieza a sufrir.`,
      },
      {
        type: "term",
        term: "Caché",
        definition: `un almacenamiento rápido donde guardas una copia de un resultado costoso para no volver a calcularlo o buscarlo cada vez.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como anotar en un papel pegado a la heladera el número de la pizzería que llamas siempre, en lugar de buscarlo cada vez en internet. Es rapidísimo. El riesgo: si la pizzería cambia de número, tu papel queda desactualizado y no te avisa.`,
      },
      { type: "h2", text: "Dónde se cachea" },
      {
        type: "diagram",
        caption: "Un pedido atraviesa varias capas de caché; cuanto antes se resuelve, menos trabajo hacen las de atrás.",
        layout: "flow",
        nodes: [
          { label: "Navegador", sub: "guarda archivos y respuestas" },
          { label: "CDN", sub: "copias cerca del usuario" },
          { label: "Caché distribuida", sub: "Redis, compartida", highlight: true },
          { label: "Base de datos", sub: "su propia memoria" },
        ],
      },
      {
        type: "p",
        text: `También existe la caché en el proceso: un mapa en la memoria de cada servidor. Es la más rápida, pero cada servidor tiene la suya y se pierde al reiniciar. La caché distribuida, como Redis, la comparten todos los servidores, a cambio de un viaje corto por la red.`,
      },
      {
        type: "check",
        question: "Tienes diez servidores con una caché en memoria cada uno. Un precio cambia y borras la entrada en uno de ellos. ¿Qué pasa?",
        options: [
          "Los diez muestran el precio nuevo, porque la caché en memoria se sincroniza sola entre servidores.",
          "Los otros nueve siguen mostrando el precio viejo hasta que su copia venza.",
          "La base de datos se actualiza con el precio viejo que quedaba en la caché.",
        ],
        answer: 1,
        explanation: `Cada caché en proceso es independiente: nadie avisa a las demás. Por eso, cuando los datos cambian y deben verse igual en todos lados, se prefiere una caché distribuida compartida.`,
      },
      { type: "h2", text: "El patrón cache-aside" },
      {
        type: "term",
        term: "Cache-aside",
        definition: `la app busca primero en la caché; si no encuentra el dato, lo lee de la base, lo guarda en la caché y lo devuelve. También se llama «carga perezosa».`,
      },
      {
        type: "code",
        lang: "typescript",
        code: `async function obtenerProducto(id: string): Promise<Producto> {
  const clave = \`producto:\${id}\`;

  const enCache = await redis.get(clave);
  if (enCache) return JSON.parse(enCache); // acierto: no tocamos la base

  const producto = await db.productos.buscar(id); // fallo: vamos a la base
  await redis.set(clave, JSON.stringify(producto), { EX: 300 });
  return producto;
}`,
        caption: "Cache-aside: solo se carga en la caché lo que alguien pidió, con un vencimiento de 5 minutos.",
      },
      {
        type: "p",
        text: `Lee la función de arriba hacia abajo. Arma una clave única por producto. Si Redis la tiene, devuelve eso y la base ni se entera. Si no, consulta la base, guarda el resultado con \`EX: 300\` y lo devuelve. La próxima visita, durante cinco minutos, sale de la caché.`,
      },
      {
        type: "term",
        term: "TTL",
        definition: `«tiempo de vida»: cuántos segundos dura un dato en la caché antes de borrarse solo. Acota cuánto tiempo puede estar desactualizado.`,
      },
      {
        type: "try",
        prompt: "Con un TTL de 5 minutos, el precio de un producto cambia en la base a las 10:00. Alguien lo había visto a las 9:58. ¿Hasta qué hora como máximo pueden ver el precio viejo? ¿Qué harías si eso no es aceptable?",
        answer: `Hasta las 10:03, cuando vence la copia guardada a las 9:58. Si no es aceptable, puedes bajar el TTL o, mejor, borrar la entrada de la caché cada vez que el precio cambia. Eso es invalidar, y lo vas a ver en la próxima lección.`,
      },
      { type: "h2", text: "Cuándo vale la pena" },
      {
        type: "p",
        text: `La caché brilla con datos que se leen mucho más de lo que se escriben y que toleran estar un poco viejos: catálogos, perfiles públicos, configuración. Para saber si funciona, mide la tasa de aciertos: qué porcentaje de las lecturas encuentra el dato en la caché.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Una caché con pocos aciertos es peor que ninguna: agrega un viaje por la red y una pieza más que mantener, sin ahorrar casi nada. Antes de agregarla, revisa si la consulta lenta se arregla con un índice en la base.`,
      },
      {
        type: "check",
        question: "¿Cuál de estos datos es mejor candidato para cache-aside con un TTL de 10 minutos?",
        options: [
          "El saldo de la cuenta de un usuario en una billetera virtual.",
          "La lista de categorías de una tienda, que cambia una vez por semana.",
          "El stock exacto de un producto en el momento de confirmar la compra.",
        ],
        answer: 1,
        explanation: `Las categorías se leen en cada página y casi nunca cambian: ideales. Un saldo o un stock desactualizados en el momento de pagar tienen consecuencias reales, así que se leen de la fuente.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `El TTL acota el problema, pero no lo resuelve: cuando un dato cambia, quisieras que la caché se entere ya. Saber cuándo una copia dejó de ser válida es uno de los problemas más difíciles de la informática, y es la próxima lección.`,
      },
    ],
    keyTakeaways: [
      "Una caché guarda copias de resultados costosos para no repetir el trabajo.",
      "Hay caché en el navegador, la CDN, el proceso, un almacén distribuido y la propia base.",
      "Cache-aside: busca en la caché; si no está, lee de la base y guárdalo con un TTL.",
      "Mide la tasa de aciertos y cachea datos muy leídos que toleran estar un poco viejos.",
    ],
  },
];

export default lessons;
