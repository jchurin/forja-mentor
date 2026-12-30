import type { Lesson } from "../../types";

/**
 * LECCIONES MODELO del formato guiado (escritas como referencia de calidad).
 * Ver docs/LESSON_GUIDE.md.
 */
const lessons: Lesson[] = [
  {
    slug: "aws-que-es-la-nube",
    title: "Qué es la nube (y por qué existe)",
    summary: "Entiende qué problema resuelve la nube con un ejemplo concreto: tu app, tu computadora y miles de usuarios que llegan de golpe.",
    skillId: "aws",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar con tus palabras qué es la nube y por qué una empresa la usaría en lugar de comprar sus propias computadoras.",
    blocks: [
      {
        type: "p",
        text: "Imagina que programaste una app para reservar turnos en peluquerías. En tu computadora funciona perfecto. Ahora quieres que la usen peluquerías de todo el país. ¿Dónde tiene que estar tu app para que cualquiera pueda entrar, a cualquier hora?",
      },
      {
        type: "p",
        text: "La primera idea suele ser: «la dejo corriendo en mi compu». Funciona un rato, hasta que se corta la luz, se cae el wifi, se apaga la máquina para actualizarse o llegan tantos usuarios que se vuelve lentísima.",
      },
      {
        type: "term",
        term: "Servidor",
        definition: "una computadora que está prendida todo el tiempo para responder pedidos de otras computadoras, por ejemplo, mostrar tu app a quien la abre.",
      },
      { type: "h2", text: "Antes de la nube: comprar tus propios servidores" },
      {
        type: "p",
        text: "Durante años, la solución era comprar servidores y ponerlos en un lugar preparado: con electricidad de respaldo, aire acondicionado y buena conexión a internet. Ese lugar se llama **centro de datos**.",
      },
      {
        type: "list",
        items: [
          "Había que pagar todo por adelantado, aunque todavía no tuvieras usuarios.",
          "Conseguir y montar un servidor nuevo podía tardar semanas.",
          "Si un día tenías el triple de visitas, no había forma de crecer rápido.",
          "Si se rompía un disco, era tu problema repararlo.",
        ],
      },
      {
        type: "check",
        question: "Una startup recién creada no sabe si va a tener 100 o 100.000 usuarios. ¿Cuál es el principal problema de comprar sus propios servidores?",
        options: [
          "Que los servidores propios son más lentos que los de la nube, aunque tengan el mismo hardware.",
          "Que tiene que pagar y elegir el tamaño por adelantado, sin saber cuánto va a necesitar.",
          "Que no se puede instalar una app web en un servidor propio sin pagar licencias especiales.",
        ],
        answer: 1,
        explanation: "Los servidores propios no son más lentos: el problema es adivinar. Si compras de menos, la app colapsa; si compras de más, pagas máquinas que no usas.",
      },
      { type: "h2", text: "La idea de la nube: alquilar en lugar de comprar" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la electricidad. No tienes una central eléctrica en tu casa: enchufas y pagas lo que consumes. Con la nube pasa lo mismo con las computadoras. Una empresa tiene enormes centros de datos y tú usas una parte por internet, pagando solo lo que usas.",
      },
      {
        type: "term",
        term: "Nube",
        definition: "computadoras de otra empresa, ubicadas en sus centros de datos, que alquilas por internet en minutos y pagas según el uso.",
      },
      {
        type: "p",
        text: "Lo importante no es dónde están las máquinas, sino tres cambios en cómo las usas: las pides en minutos, pagas por lo que consumes y puedes agrandar o achicar según lo que necesites cada día.",
      },
      {
        type: "compare",
        caption: "Tu propio servidor frente a la nube",
        columns: ["Servidor propio", "Nube"],
        rows: [
          { label: "Tiempo para tenerlo", values: ["Días o semanas", "Minutos"] },
          { label: "Costo inicial", values: ["Alto: compras el equipo", "Casi nulo: pagas por uso"] },
          { label: "Si llegan muchos usuarios", values: ["Tienes que comprar más equipos", "Pides más capacidad y la devuelves después"] },
          { label: "Si se rompe un disco", values: ["Lo reparas tú", "El proveedor lo reemplaza"] },
        ],
      },
      {
        type: "try",
        prompt: "Piensa en una app que usas todos los días, como una tienda online durante un evento de ofertas. ¿Qué pasaría si funcionara en una sola computadora en una oficina?",
        answer: "Durante las ofertas llegarían muchísimas más personas de lo normal. Una sola computadora se saturaría: la página tardaría o dejaría de responder justo cuando más se vende. Con la nube, la tienda puede sumar capacidad esos días y devolverla después.",
      },
      { type: "h2", text: "Lo que la nube no hace por ti" },
      {
        type: "p",
        text: "Alquilar computadoras no significa que todo se arregla solo. El proveedor cuida los edificios, las máquinas y la red. Tú sigues siendo responsable de tu app: de cómo la configuras, de quién puede entrar y de proteger los datos de tus usuarios.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Pagar por uso es una ventaja, pero también un riesgo: si dejas algo encendido que no usas, lo sigues pagando. En la lección sobre tu cuenta vas a configurar una alerta de gastos desde el primer día.",
      },
      {
        type: "check",
        question: "Tu app de turnos tiene 200 usuarios de lunes a viernes y 5.000 los sábados. ¿Qué te permite la nube?",
        options: [
          "Tener siempre capacidad para 5.000 usuarios, aunque los otros días sobre, a un precio más bajo.",
          "Usar más capacidad los sábados y menos el resto de la semana, pagando cada día lo que usas.",
          "Limitar la app a 200 usuarios para que no se sature.",
        ],
        answer: 1,
        explanation: "Esa es la gracia de la nube: ajustar la capacidad a la demanda real. No pagas todo el tiempo por el pico de los sábados.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hay varias empresas que alquilan computadoras así. Las más grandes son Amazon Web Services (AWS), Microsoft Azure y Google Cloud. En la próxima lección vas a ver qué es AWS, qué cosas ofrece y cómo se paga.",
      },
    ],
    keyTakeaways: [
      "Un servidor es una computadora que está siempre prendida para responder a otras.",
      "La nube es alquilar computadoras de otra empresa por internet y pagar según lo que usas.",
      "Su ventaja principal: pides capacidad en minutos y la ajustas a la demanda real.",
      "El proveedor cuida el hardware; tú sigues a cargo de tu app, su configuración y sus datos.",
    ],
  },
  {
    slug: "aws-regiones-y-zonas-de-disponibilidad",
    title: "Regiones y zonas de disponibilidad",
    summary: "Dónde vive tu app en AWS: qué son las regiones y las zonas de disponibilidad, cómo elegir una región y por qué usar al menos dos zonas.",
    skillId: "aws",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "elegir una región de AWS para un proyecto y explicar por qué conviene repartir tu app en al menos dos zonas de disponibilidad.",
    blocks: [
      {
        type: "p",
        text: "AWS tiene centros de datos en decenas de países. Cuando creas algo, como un servidor o un lugar para guardar archivos, AWS te pregunta dónde quieres que esté. Esa decisión afecta la velocidad de tu app, lo que pagas y qué pasa si algo falla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cadena de supermercados. Está en varias ciudades, y dentro de cada ciudad tiene varias sucursales en barrios distintos. Si una sucursal se inunda, las otras de la misma ciudad siguen abiertas. Las ciudades son las **regiones** y las sucursales, las **zonas de disponibilidad**.",
      },
      {
        type: "term",
        term: "Región",
        definition: "una zona geográfica del mundo donde AWS tiene centros de datos, por ejemplo São Paulo o el norte de Virginia. Cada una tiene un código, como `sa-east-1`.",
      },
      {
        type: "term",
        term: "Zona de disponibilidad (AZ)",
        definition: "uno o más centros de datos dentro de una región, con su propia electricidad y conexión, separados de los demás para que un problema en uno no afecte a los otros.",
      },
      { type: "h2", text: "Cómo se organizan" },
      {
        type: "p",
        text: "Cada región tiene varias zonas de disponibilidad, casi siempre tres o más. Están a varios kilómetros entre sí, lo bastante lejos para que un corte de luz o una inundación no las afecte a la vez, y lo bastante cerca para comunicarse muy rápido.",
      },
      {
        type: "diagram",
        caption: "Una región contiene varias zonas de disponibilidad, y cada zona tiene uno o más centros de datos independientes.",
        layout: "nested",
        root: {
          label: "Región São Paulo",
          sub: "código: sa-east-1",
          children: [
            { label: "Zona sa-east-1a", sub: "centros de datos propios", children: [{ label: "Tu servidor A", highlight: true }] },
            { label: "Zona sa-east-1b", sub: "centros de datos propios", children: [{ label: "Tu servidor B", highlight: true }] },
            { label: "Zona sa-east-1c", sub: "centros de datos propios" },
          ],
        },
      },
      {
        type: "check",
        question: "Tu app corre en dos servidores, uno en la zona `sa-east-1a` y otro en `sa-east-1b`. Se corta la luz en la zona `sa-east-1a`. ¿Qué pasa?",
        options: [
          "La app deja de funcionar, porque las dos zonas están en la misma región.",
          "La app sigue funcionando con el servidor de la zona `sa-east-1b`.",
          "AWS mueve automáticamente tu servidor a otra región.",
        ],
        answer: 1,
        explanation: "Las zonas están separadas a propósito: el problema de una no afecta a la otra. Por eso tener tu app en dos zonas la mantiene en pie. AWS no mueve tus servidores a otra región por sí solo.",
      },
      { type: "h2", text: "Cómo elegir una región" },
      {
        type: "p",
        text: "No hay una región «mejor». Se elige pensando en cuatro cosas, en este orden de importancia para la mayoría de los proyectos:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Cercanía con tus usuarios:** cuanto más cerca, más rápido responde tu app.",
          "**Leyes y contratos:** algunos datos, como los de salud o bancos, deben quedarse en cierto país.",
          "**Precio:** el mismo servicio puede costar distinto según la región.",
          "**Servicios disponibles:** los servicios más nuevos a veces llegan primero a algunas regiones.",
        ],
      },
      {
        type: "compare",
        caption: "Dos regiones posibles para una app con usuarios en Argentina",
        columns: ["São Paulo (sa-east-1)", "Norte de Virginia (us-east-1)"],
        rows: [
          { label: "Distancia a los usuarios", values: ["Cerca: responde más rápido", "Lejos: cada pedido tarda más"] },
          { label: "Precio", values: ["Suele ser más cara", "Suele ser de las más baratas"] },
          { label: "Servicios nuevos", values: ["A veces llegan después", "Suelen llegar primero"] },
        ],
      },
      {
        type: "try",
        prompt: "Vas a lanzar una tienda online para clientes de Argentina y Chile, con poco presupuesto. ¿Qué región elegirías? Piensa qué ganas y qué pierdes con cada opción.",
        answer: "Una buena respuesta: São Paulo (`sa-east-1`), porque está cerca de tus clientes y la tienda se siente rápida, aunque cueste algo más. Si el presupuesto es muy ajustado y la velocidad no es crítica, `us-east-1` puede servir. Lo importante es poder explicar el porqué de la elección.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: crear algo en una región y después «no encontrarlo». En la consola de AWS, la región se elige arriba a la derecha y cada pantalla muestra solo lo de la región seleccionada. Si no ves tus recursos, revisa primero la región.",
      },
      { type: "h2", text: "La regla de oro: al menos dos zonas" },
      {
        type: "p",
        text: "Que falle una zona completa es raro, pero pasa. Si tu app vive en una sola, cuando esa zona falla tu app se cae. Por eso, para cualquier cosa que no pueda detenerse, la recomendación es repartirla en al menos dos zonas de la misma región.",
      },
      {
        type: "check",
        question: "¿Cuál de estas configuraciones resiste mejor un problema en un centro de datos?",
        options: [
          "Un servidor muy potente en una sola zona.",
          "Dos servidores en la misma zona de disponibilidad.",
          "Dos servidores en dos zonas de disponibilidad distintas.",
          "Un servidor en una región y una copia de los datos en tu computadora.",
        ],
        answer: 2,
        explanation: "Dos servidores en la misma zona caen juntos si esa zona falla, y un servidor muy potente sigue siendo un único punto de falla. Repartir en zonas distintas es lo que da resistencia real.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes dónde vive tu app. Antes de crear nada, falta un paso que muchos se saltan y después lamentan: preparar tu cuenta de AWS para que sea segura y no te llegue una factura inesperada.",
      },
    ],
    keyTakeaways: [
      "Una región es una zona geográfica; una zona de disponibilidad es un grupo de centros de datos independiente dentro de ella.",
      "Elige la región por cercanía con tus usuarios, leyes, precio y servicios disponibles.",
      "Para que tu app resista fallas, repártela en al menos dos zonas de la misma región.",
      "La consola muestra solo lo de la región seleccionada: si no ves algo, revisa la región.",
    ],
  },
];

export default lessons;
