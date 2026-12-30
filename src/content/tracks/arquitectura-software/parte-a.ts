import type { Lesson } from "../../types";

/**
 * Parte A del temario guiado de Arquitectura de software: "Primeros pasos" y "Principios SOLID".
 * Ver docs/LESSON_GUIDE.md y docs/curriculum/arquitectura-de-software.md.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Primeros pasos ─────────────────────────────
  {
    slug: "arquitectura-que-es-la-arquitectura",
    title: "Qué es la arquitectura de software",
    summary: "Por qué algunas apps se vuelven imposibles de cambiar y qué decisiones de arquitectura lo evitan. La diferencia entre arquitectura y detalle.",
    skillId: "arquitectura",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar qué es la arquitectura de un sistema y distinguir una decisión de arquitectura de una de detalle.",
    blocks: [
      {
        type: "p",
        text: "Imagina una app de delivery que empezó como un proyecto de fin de semana. Al principio, agregar algo nuevo llevaba una hora. Dos años después, sumar un método de pago tarda tres semanas, y cada cambio rompe algo en otra parte que nadie esperaba.",
      },
      {
        type: "p",
        text: "El código no se volvió malo de un día para otro. Se fue enredando de a poco porque nadie decidió **dónde va cada cosa** ni **qué parte puede conocer a qué otra**. Esas decisiones son, justamente, la arquitectura.",
      },
      {
        type: "term",
        term: "Arquitectura de software",
        definition: "las decisiones sobre cómo se divide un sistema en partes y cómo se conectan esas partes; en especial, las decisiones que después cuestan mucho cambiar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una casa. Cambiar el color de una pared es fácil: es un detalle. Mover la cocina al otro lado implica romper cañerías: es una decisión de arquitectura. En el software pasa lo mismo, aunque las «cañerías» no se vean. La analogía se rompe en algo bueno: el software sí se puede remodelar de a poco, si las partes están bien separadas.",
      },
      { type: "h2", text: "Arquitectura frente a detalle" },
      {
        type: "p",
        text: "No todo es arquitectura. Cómo se llama una variable o qué bucle usas se cambia en minutos. En cambio, decidir que la lógica de negocio no conoce la base de datos, o que el sistema se divide en módulos con fronteras, afecta a miles de líneas.",
      },
      {
        type: "compare",
        caption: "Dos tipos de decisiones en una app de delivery",
        columns: ["Detalle", "Arquitectura"],
        rows: [
          { label: "Ejemplo", values: ["El nombre de la función que calcula el envío", "Si el cálculo del envío depende o no de la base de datos"] },
          { label: "Costo de cambiarla", values: ["Minutos", "Días o semanas"] },
          { label: "A quién afecta", values: ["A un archivo", "A todo el equipo y a muchas partes del código"] },
        ],
      },
      {
        type: "check",
        question: "¿Cuál de estas decisiones es de arquitectura?",
        options: [
          "Usar `for` o `map` para recorrer la lista de pedidos en todo el proyecto.",
          "Que el módulo de pagos solo pueda hablar con pedidos a través de una interfaz pública.",
          "Poner los nombres de las variables y funciones en español en todo el código.",
          "Usar siempre comillas simples o dobles en el código, y configurar el formateador para eso.",
        ],
        answer: 1,
        explanation: "Las otras se cambian en minutos con el editor. La regla de cómo se comunican dos módulos condiciona cientos de archivos y cuesta mucho revertirla: eso la vuelve una decisión de arquitectura.",
      },
      { type: "h2", text: "Para qué sirve una buena arquitectura" },
      {
        type: "p",
        text: "El objetivo no es tener diagramas bonitos. Es que un cambio en lo que pide el negocio obligue a tocar **pocas piezas**, que esas piezas se puedan probar solas y que varias personas trabajen a la vez sin pisarse.",
      },
      {
        type: "list",
        items: [
          "Cambiar es barato: tocas un lugar, no diez.",
          "Probar es fácil: cada parte se prueba sin levantar todo el sistema.",
          "Entender es rápido: alguien nuevo sabe dónde buscar.",
        ],
      },
      {
        type: "try",
        prompt: "Piensa en un proyecto tuyo o en una app que conozcas. ¿Qué cambio te daría miedo hacer, porque no sabes qué más podría romperse?",
        answer: "Suele ser algo que «está en todos lados»: cómo se guardan los usuarios, cómo se calcula un precio o cómo se manda un email. Ese miedo es la señal de que faltan fronteras claras. En esta ruta vas a aprender a ponerlas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: pensar que la arquitectura es solo para sistemas gigantes. Una app chica también se enreda. Lo que cambia con el tamaño es cuánta estructura conviene, no si conviene pensarla.",
      },
      {
        type: "check",
        question: "Un equipo dice: «nuestra arquitectura es buena porque usamos el framework más nuevo». ¿Qué le responderías?",
        options: [
          "Tienen razón: el framework define la arquitectura, porque decide cómo se organizan las carpetas.",
          "La arquitectura se mide por lo fácil que es cambiar y probar el sistema, no por la herramienta.",
          "La arquitectura solo importa si usan microservicios; en un monolito alcanza con el framework.",
        ],
        answer: 1,
        explanation: "Puedes enredar el código con cualquier framework. Una arquitectura es buena cuando los cambios del negocio tocan pocas piezas y cada pieza se prueba sola.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Para decidir dónde va cada cosa necesitas dos palabras que vas a usar en toda la ruta: acoplamiento y cohesión. Con ellas vas a poder mirar cualquier código y decir si está bien o mal separado.",
      },
    ],
    keyTakeaways: [
      "La arquitectura son las decisiones sobre cómo se divide y conecta un sistema, sobre todo las que cuestan cambiar.",
      "Un detalle se cambia en minutos; una decisión de arquitectura afecta a muchas partes y a todo el equipo.",
      "Una buena arquitectura hace que los cambios toquen pocas piezas y que cada pieza se pruebe sola.",
      "Las apps chicas también necesitan fronteras; lo que cambia es cuánta estructura conviene.",
    ],
  },
  {
    slug: "arquitectura-acoplamiento-y-cohesion",
    title: "Acoplamiento y cohesión",
    summary: "Las dos medidas para saber si un código está bien separado: cuánto dependen las partes entre sí y cuánto se relaciona lo que hay dentro de cada una.",
    skillId: "arquitectura",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "reconocer en un código cuándo dos partes están demasiado acopladas y cuándo un módulo tiene poca cohesión.",
    blocks: [
      {
        type: "p",
        text: "En una tienda online cambias el formato de la fecha de los pedidos. De pronto fallan las facturas, el email de confirmación y un reporte de ventas. Nadie tocó esos archivos, pero todos leían la fecha directamente del pedido y asumían su formato.",
      },
      {
        type: "term",
        term: "Acoplamiento",
        definition: "cuánto necesita saber una parte del código sobre otra para funcionar. Cuanto más sabe, más se rompe cuando la otra cambia.",
      },
      {
        type: "term",
        term: "Cohesión",
        definition: "cuánto se relacionan entre sí las cosas que hay dentro de un mismo módulo. Alta cohesión: todo lo que está junto trabaja para lo mismo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cocina ordenada. Los cuchillos están juntos y las especias juntas (alta cohesión). Además, para usar la licuadora no necesitas desarmar la heladera (bajo acoplamiento). Una cocina donde las especias están repartidas en cinco cajones y la licuadora está enchufada a la heladera es el código enredado.",
      },
      { type: "h2", text: "Acoplamiento: cuánto sabe una parte de otra" },
      {
        type: "p",
        text: "Algo de acoplamiento es inevitable: si el carrito calcula el total, necesita los precios. El problema es cuando una parte conoce **detalles internos** de otra que podrían cambiar, como el formato de un campo o la tabla donde se guarda.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// Muy acoplado: conoce cómo se guarda el pedido por dentro
const totalA = pedido.items.reduce((s, i) => s + i.precioCentavos * i.cant, 0);

// Menos acoplado: le pregunta al pedido, que sabe calcularlo
const totalB = pedido.total();`,
        caption: "Si cambia cómo se guardan los items, solo cambia el método total().",
      },
      {
        type: "p",
        text: "En la primera línea, quien calcula sabe que hay un arreglo `items`, que el precio está en centavos y que la cantidad se llama `cant`. En la segunda solo sabe que el pedido tiene un total. Si mañana se suman descuentos, cambias un único lugar.",
      },
      {
        type: "check",
        question: "El módulo de reportes hace una consulta SQL directa a la tabla `pedidos`, que pertenece al módulo de pedidos. ¿Qué problema trae?",
        options: [
          "Ninguno: leer no puede romper nada, porque reportes nunca escribe en la tabla de pedidos.",
          "Reportes queda atado a cómo pedidos guarda sus datos: si pedidos cambia su tabla, reportes se rompe.",
          "Las consultas SQL directas siempre son más lentas que pasar por el código del otro módulo, que ya las optimiza.",
        ],
        answer: 1,
        explanation: "Leer también acopla. Reportes ahora depende de nombres de columnas y formatos internos de pedidos. Si pedidos ofrece una función pública para obtener los datos, puede cambiar su tabla sin romper a nadie.",
      },
      { type: "h2", text: "Cohesión: que lo que está junto vaya junto" },
      {
        type: "p",
        text: "Un archivo `utils.ts` con funciones para formatear fechas, calcular impuestos y mandar emails tiene **baja cohesión**: nada de lo que contiene se relaciona. Cuando cambia una regla de impuestos, tienes que buscar entre cosas que no tienen nada que ver.",
      },
      {
        type: "p",
        text: "Alta cohesión es lo contrario: un módulo `impuestos` con todo lo de impuestos y nada más. Se encuentra rápido, se prueba solo y cambia por un único motivo.",
      },
      {
        type: "diagram",
        caption: "La meta: mucha relación dentro de cada módulo y pocas conexiones, simples, entre módulos.",
        layout: "nested",
        root: {
          label: "Tienda online",
          children: [
            { label: "Pedidos", sub: "todo lo de pedidos junto", highlight: true, children: [{ label: "total()" }, { label: "confirmar()" }] },
            { label: "Facturación", sub: "pide datos con pedido.total()" },
            { label: "Emails", sub: "no conoce tablas de nadie" },
          ],
        },
      },
      {
        type: "try",
        prompt: "Tienes una clase `Usuario` con estos métodos: `cambiarEmail`, `validarPassword`, `exportarAExcel` y `calcularComisionDeVentas`. ¿Cuáles sacarías de ahí y por qué?",
        answer: "`exportarAExcel` y `calcularComisionDeVentas` no hablan del usuario en sí: uno es un formato de salida y el otro, una regla de ventas. Bajan la cohesión. Irían a un módulo de reportes y a uno de ventas. Los otros dos sí tratan sobre el usuario.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: confundir «bajo acoplamiento» con «cero conexiones» y terminar copiando el mismo dato en cinco lugares. Las partes tienen que hablar; la meta es que hablen por una puerta pequeña y estable.",
      },
      {
        type: "check",
        question: "¿Cuál de estos cambios mejora la cohesión?",
        options: [
          "Mover todas las funciones del proyecto a un único archivo `helpers.ts`, para encontrarlas fácil cuando las necesites.",
          "Juntar en un módulo `envios` el cálculo del costo, los tiempos de entrega y las zonas de reparto.",
          "Separar cada función en su propio paquete, así cada una se puede publicar y versionar sola.",
        ],
        answer: 1,
        explanation: "Juntar lo que trata sobre lo mismo es aumentar la cohesión. Un `helpers.ts` gigante la baja, y un paquete por función dispersa lo que debería estar junto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Bajo acoplamiento y alta cohesión son la meta. Los principios SOLID son cinco reglas prácticas para llegar ahí. La primera responde una pregunta concreta: ¿cuándo una clase está haciendo demasiado?",
      },
    ],
    keyTakeaways: [
      "Acoplamiento es cuánto sabe una parte de otra; cuanto más sabe, más se rompe cuando la otra cambia.",
      "Cohesión es cuánto se relaciona lo que está dentro de un módulo; alta cohesión es bueno.",
      "Pregúntale a un objeto en lugar de leer sus detalles internos: así reduces el acoplamiento.",
      "Las partes tienen que comunicarse, pero por una interfaz pequeña y estable.",
    ],
  },

  // ───────────────────────────── Principios SOLID ─────────────────────────────
  {
    slug: "arquitectura-responsabilidad-unica",
    title: "Responsabilidad única",
    summary: "La S de SOLID: una clase debería tener un solo motivo para cambiar. Cómo detectar responsabilidades mezcladas y separarlas con un ejemplo de facturas.",
    skillId: "arquitectura",
    level: "intermedio",
    minutes: 7,
    module: "Principios SOLID",
    objective: "separar una clase que cambia por varios motivos en piezas que cambian por uno solo.",
    blocks: [
      {
        type: "p",
        text: "En una empresa, la clase `Factura` calcula impuestos, arma el PDF y se guarda en la base de datos. Un día, contabilidad pide cambiar el redondeo de impuestos y diseño pide un logo nuevo en el PDF. Dos personas editan el mismo archivo a la vez y una rompe el trabajo de la otra.",
      },
      {
        type: "term",
        term: "SOLID",
        definition: "cinco principios de diseño (uno por cada letra) para escribir código fácil de cambiar y de probar. No son leyes, sino consejos que apuntan a bajo acoplamiento y alta cohesión.",
      },
      {
        type: "term",
        term: "Principio de responsabilidad única",
        definition: "la S de SOLID: un módulo debería tener **un solo motivo para cambiar**, es decir, responder a un solo grupo de personas o necesidades.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. El cocinero cocina, el mesero atiende y el cajero cobra. Si una sola persona hiciera las tres cosas, cada cambio en el menú, en la atención o en los medios de pago la afectaría a ella. Separar los roles hace que cada cambio llegue a una sola persona.",
      },
      { type: "h2", text: "Un motivo para cambiar, no una sola cosa" },
      {
        type: "p",
        text: "El principio suele malinterpretarse como «una clase hace una sola cosa». No es eso. Una clase puede tener varios métodos. La pregunta útil es: **¿quién podría pedirme que cambie esto?** Si la respuesta incluye a contabilidad, a diseño y al equipo técnico, hay tres responsabilidades mezcladas.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// Antes: tres motivos para cambiar en una sola clase
class Factura {
  calcularImpuestos() { /* reglas de contabilidad */ }
  generarPdf() { /* diseño del documento */ }
  guardar() { /* SQL de la base de datos */ }
}

// Después: cada pieza cambia por un único motivo
class CalculadoraImpuestos { calcular(f: Factura) { /* ... */ } }
class RenderizadorFactura { pdf(f: Factura) { /* ... */ } }
class RepositorioFacturas { guardar(f: Factura) { /* ... */ } }`,
        caption: "Si cambia el diseño del PDF, solo se toca RenderizadorFactura.",
      },
      {
        type: "p",
        text: "Ahora un cambio de diseño toca solo `RenderizadorFactura`. Además, puedes probar el cálculo de impuestos sin generar PDFs ni conectarte a una base de datos: le pasas una factura y miras el resultado.",
      },
      {
        type: "check",
        question: "Una clase `Usuario` valida el email, envía el correo de bienvenida y guarda el usuario en la base. Marketing pide cambiar el texto del correo. ¿Qué indica el principio?",
        options: [
          "Que está bien así: todo lo que hace la clase trata sobre usuarios, así que es una sola responsabilidad.",
          "Que el envío del correo es otra responsabilidad (responde a marketing) y conviene sacarlo a su propia pieza.",
          "Que hay que borrar la validación del email, porque es la parte que menos tiene que ver con marketing.",
        ],
        answer: 1,
        explanation: "«Trata sobre usuarios» no alcanza. El texto del correo cambia cuando lo pide marketing; la validación y el guardado, por otros motivos. Separar el correo evita que un pedido de marketing toque la lógica de guardado.",
      },
      { type: "h2", text: "Cómo detectarlo en la práctica" },
      {
        type: "list",
        items: [
          "La clase importa cosas muy distintas: la base de datos, una librería de PDF y un cliente de email.",
          "Para describirla usas «y» varias veces: «calcula y dibuja y guarda».",
          "Sus tests necesitan preparar mucho que no tiene que ver con lo que prueban.",
        ],
      },
      {
        type: "try",
        prompt: "Una función `procesarPedido` valida el carrito, cobra con la tarjeta, descuenta stock y manda un SMS. Agrupa esas tareas según quién podría pedir cambiarlas.",
        answer: "Validar el carrito y descontar stock son reglas del negocio de ventas e inventario. Cobrar depende del proveedor de pagos. El SMS depende de comunicación con clientes. `procesarPedido` puede quedar como coordinadora que llama a cada pieza, sin contener los detalles de ninguna.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: llevarlo al extremo y crear una clase por método. Si para seguir algo sencillo tienes que abrir diez archivos, separaste de más. Separa cuando de verdad hay motivos de cambio distintos.",
      },
      {
        type: "check",
        question: "La clase `CalculadoraEnvio` tiene `costoPorPeso`, `costoPorDistancia` y `recargoFeriado`. Todos los cambios los pide el área de logística. ¿Hay que dividirla?",
        options: [
          "Sí: tiene tres métodos, así que tiene tres responsabilidades y cada una debería ir en su propia clase.",
          "No necesariamente: todo responde a logística y cambia por el mismo motivo; es una sola responsabilidad.",
          "Sí: cada método debería ir en su propio archivo, porque así se respeta la responsabilidad única.",
        ],
        answer: 1,
        explanation: "Contar métodos no sirve para aplicar el principio. Lo que importa es quién pide los cambios. Si todo viene de logística y trata sobre el costo de envío, la clase tiene una sola razón para cambiar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Separar responsabilidades ayuda a que los cambios lleguen a un solo lugar. El siguiente principio va más lejos: que sumar algo nuevo, como un método de envío, no te obligue a editar código que ya funciona.",
      },
    ],
    keyTakeaways: [
      "Responsabilidad única: un módulo tiene un solo motivo para cambiar, no necesariamente un solo método.",
      "Pregúntate quién podría pedirte cambiar esa pieza; si son varios grupos, hay responsabilidades mezcladas.",
      "Separar responsabilidades permite probar cada parte sin preparar todo lo demás.",
      "No separes de más: una clase por método también complica el código.",
    ],
  },
  {
    slug: "arquitectura-abierto-cerrado",
    title: "Abierto a extender, cerrado a modificar",
    summary: "La O de SOLID: sumar un comportamiento nuevo sin editar código que ya funciona. Cómo reemplazar un switch que crece por implementaciones intercambiables.",
    skillId: "arquitectura",
    level: "intermedio",
    minutes: 7,
    module: "Principios SOLID",
    objective: "reemplazar un `switch` que crece con cada caso nuevo por implementaciones intercambiables.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda tiene envío estándar y exprés. Cada vez que suman una opción nueva, como retiro en sucursal o envío internacional, alguien edita la misma función de cálculo, agrega un `case` y, de paso, a veces rompe los casos que ya andaban.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `function costoEnvio(tipo: string, pesoKg: number) {
  switch (tipo) {
    case "estandar": return 5 + pesoKg * 0.5;
    case "expres": return 12 + pesoKg * 1.2;
    case "sucursal": return 0;
    // ...y cada opción nueva vuelve a abrir esta función
    default: throw new Error("Tipo de envío desconocido");
  }
}`,
        caption: "El síntoma: un switch sobre un tipo que crece con cada caso nuevo.",
      },
      {
        type: "term",
        term: "Principio abierto/cerrado",
        definition: "la O de SOLID: el código debería estar **abierto a la extensión** (puedes sumar comportamientos) y **cerrado a la modificación** (sin editar lo que ya funciona).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un enchufe. Cuando compras un electrodoméstico nuevo, no abres la pared para recablear la casa: lo enchufas. El enchufe es una forma acordada de conectarse. En el código, esa forma acordada es una interfaz.",
      },
      { type: "h2", text: "Una interfaz como punto de extensión" },
      {
        type: "term",
        term: "Interfaz",
        definition: "un contrato que dice qué métodos tiene algo, sin decir cómo los hace. Cualquier clase que cumpla el contrato se puede usar en su lugar.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `interface MetodoEnvio {
  costo(pesoKg: number): number;
}

class EnvioEstandar implements MetodoEnvio {
  costo(pesoKg: number) { return 5 + pesoKg * 0.5; }
}

class RetiroEnSucursal implements MetodoEnvio {
  costo() { return 0; }
}
// Sumar EnvioInternacional no exige tocar esta función
function totalPedido(subtotal: number, pesoKg: number, envio: MetodoEnvio) {
  return subtotal + envio.costo(pesoKg);
}`,
      },
      {
        type: "p",
        text: "`totalPedido` no sabe qué envío recibe: solo sabe que tiene un método `costo`. Para sumar envío internacional, creas una clase nueva que cumpla `MetodoEnvio`. El código existente, ya probado, no se toca.",
      },
      {
        type: "check",
        question: "Con el diseño de la interfaz `MetodoEnvio`, la empresa suma «envío en moto en el día». ¿Qué tienes que cambiar?",
        options: [
          "Agregar un `case` nuevo en `totalPedido` para el envío en moto, junto a los que ya existen.",
          "Crear una clase `EnvioEnMoto` que implemente `MetodoEnvio`; `totalPedido` queda igual.",
          "Modificar `EnvioEstandar` para que también calcule la moto cuando el pedido es del día.",
        ],
        answer: 1,
        explanation: "Ese es el punto: extiendes con una implementación nueva. `totalPedido` y los envíos existentes no se editan, así que no puedes romperlos por accidente.",
      },
      { type: "h2", text: "Cuándo aplicarlo y cuándo no" },
      {
        type: "p",
        text: "No necesitas una interfaz para todo. Un `switch` de tres casos que no cambia hace años está bien así. El principio vale la pena en los **puntos de variación**: lugares donde el negocio suma opciones seguido, como medios de pago, envíos, descuentos o formatos de exportación.",
      },
      {
        type: "try",
        prompt: "Tu app exporta reportes a PDF y Excel, y el equipo comercial ya pidió CSV y Google Sheets. ¿Cómo lo diseñarías para que cada formato nuevo no toque los anteriores?",
        answer: "Una interfaz `Exportador` con un método como `exportar(reporte)`, y una clase por formato: `ExportadorPdf`, `ExportadorExcel`, `ExportadorCsv`. El código que genera el reporte recibe un `Exportador` y no sabe cuál es. Sumar Google Sheets es crear una clase más.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: crear interfaces «por si algún día» hay otra opción. Si solo existe una implementación y nadie pidió otra, esa interfaz agrega archivos sin beneficio. Espera a la segunda variante real.",
      },
      {
        type: "check",
        question: "¿En cuál de estos casos conviene más aplicar abierto/cerrado?",
        options: [
          "La función que convierte grados Celsius a Fahrenheit en la app del clima.",
          "Los medios de pago de una tienda que suma uno nuevo cada pocos meses.",
          "El mensaje fijo de «Bienvenido» que se ve en la pantalla de inicio.",
        ],
        answer: 1,
        explanation: "Los medios de pago son un punto de variación real: cambian seguido. La conversión de temperatura y un mensaje fijo no varían, así que una interfaz ahí solo sumaría complejidad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las implementaciones intercambiables funcionan solo si cada una cumple de verdad lo que promete la interfaz. La próxima lección muestra qué pasa cuando no lo hacen, y por qué la herencia suele ser la culpable.",
      },
    ],
    keyTakeaways: [
      "Abierto/cerrado: suma comportamientos nuevos sin editar código que ya funciona.",
      "El síntoma de su violación es un switch sobre un tipo que crece con cada caso.",
      "Una interfaz define el punto de extensión; cada variante es una clase o función nueva.",
      "Aplícalo en los puntos que de verdad cambian, no por anticipado.",
    ],
  },
  {
    slug: "arquitectura-sustitucion-de-liskov",
    title: "Sustitución de Liskov y composición",
    summary: "La L de SOLID: un subtipo debe poder reemplazar a su tipo base sin sorpresas. Por qué la herencia suele romperlo y cómo componer en su lugar.",
    skillId: "arquitectura",
    level: "intermedio",
    minutes: 7,
    module: "Principios SOLID",
    objective: "detectar una herencia que rompe expectativas y reemplazarla por composición.",
    blocks: [
      {
        type: "p",
        text: "En una app de pagos, todas las cuentas heredan de `Cuenta`, que tiene `retirar(monto)`. Un día se crea `CuentaPlazoFijo`, que no permite retirar antes del vencimiento, así que su `retirar` lanza un error. El código que recorría cuentas y retiraba saldo empieza a fallar en producción.",
      },
      {
        type: "term",
        term: "Herencia",
        definition: "cuando una clase se crea a partir de otra y recibe sus métodos, con `extends`. Se lee como «es un»: una `CuentaPlazoFijo` es una `Cuenta`.",
      },
      {
        type: "term",
        term: "Principio de sustitución de Liskov",
        definition: "la L de SOLID: si algo funciona con un tipo, tiene que seguir funcionando igual si le pasas cualquiera de sus subtipos, sin sorpresas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cargador USB-C. Si compras uno de otra marca, esperas que cargue tu teléfono igual. Si «parece» USB-C pero quema la batería, rompe la promesa. Un subtipo que lanza errores donde el original funcionaba es ese cargador.",
      },
      { type: "h2", text: "Cuándo un subtipo rompe la promesa" },
      {
        type: "p",
        text: "El ejemplo clásico es `Cuadrado` heredando de `Rectángulo`. En geometría «un cuadrado es un rectángulo», pero en código no: si cambias el ancho de un cuadrado también cambia el alto. Una función que asumía poder ajustar ambos por separado da resultados equivocados.",
      },
      {
        type: "list",
        items: [
          "El subtipo lanza «no implementado» en un método que hereda.",
          "Pide condiciones más estrictas que el original (por ejemplo, montos mínimos nuevos).",
          "Devuelve algo distinto de lo que promete el tipo base.",
          "El código que lo usa tiene que preguntar `if (x instanceof Subtipo)`.",
        ],
      },
      {
        type: "check",
        question: "Una clase `Pato` tiene `volar()`. Creas `PatoDeGoma extends Pato` y su `volar()` lanza un error. ¿Qué principio se rompe y qué pasa en la práctica?",
        options: [
          "Ninguno: los patos de goma no vuelan, así que lanzar un error al llamar a `volar()` es lo correcto.",
          "Liskov: el código que recorre una lista de `Pato` y llama a `volar()` se rompe al recibir un `PatoDeGoma`.",
          "Responsabilidad única, porque `Pato` hace demasiado y habría que separar `volar()` en otra clase distinta.",
        ],
        answer: 1,
        explanation: "El error es razonable para un pato de goma, pero el problema es la herencia: prometiste que todo `Pato` vuela. Quien usa la lista no puede confiar en esa promesa. La jerarquía está mal planteada.",
      },
      { type: "h2", text: "Componer en lugar de heredar" },
      {
        type: "term",
        term: "Composición",
        definition: "armar un objeto a partir de otros que tiene adentro, en lugar de heredar de ellos. Se lee como «tiene un»: un pedido tiene un método de envío.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `interface Retirable { retirar(monto: number): void; }
interface ConSaldo { saldo(): number; }

class CajaDeAhorro implements Retirable, ConSaldo {
  constructor(private monto = 0) {}
  saldo() { return this.monto; }
  retirar(m: number) { this.monto -= m; }
}

// No promete retirar, así que no puede romper esa promesa
class PlazoFijo implements ConSaldo {
  constructor(private monto: number, readonly vence: Date) {}
  saldo() { return this.monto; }
}`,
        caption: "Cada clase implementa solo lo que de verdad puede cumplir.",
      },
      {
        type: "p",
        text: "Ahora el código que retira dinero pide un `Retirable`, y TypeScript no te deja pasarle un `PlazoFijo`. El error que antes aparecía en producción ahora aparece en el editor, antes de ejecutar nada.",
      },
      {
        type: "try",
        prompt: "Tienes `Empleado` con `calcularSueldo()` y quieres sumar `Voluntario`, que no cobra. ¿Lo harías heredar de `Empleado`? ¿Qué harías en su lugar?",
        answer: "No: un voluntario no cumpliría `calcularSueldo()` (devolvería 0 o lanzaría error, y los reportes de sueldos lo incluirían por error). Mejor separa lo común en algo como `Persona` o una interfaz `Asignable` para turnos, y deja `Remunerado` solo para quien cobra.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar herencia solo para reutilizar código («las dos clases tienen el método `guardar`, que una herede de la otra»). La herencia es una promesa de comportamiento. Para compartir código, extrae una función o un objeto y compónlo.",
      },
      {
        type: "check",
        question: "Tu código está lleno de `if (envio instanceof EnvioGratis) { ... }` antes de llamar a `envio.costo()`. ¿Qué te dice eso?",
        options: [
          "Que es buena práctica revisar el tipo antes de usarlo, porque así el código es más explícito y seguro.",
          "Que `EnvioGratis` no se comporta como los demás envíos y hay que revisar la jerarquía o la interfaz.",
          "Que hay que agregar más `instanceof` para los otros tipos, así todos los envíos se tratan igual.",
        ],
        answer: 1,
        explanation: "Si para usar un subtipo tienes que preguntar cuál es, no es sustituible. Lo ideal es que `EnvioGratis` cumpla el contrato (por ejemplo, devolver 0 en `costo`) y nadie tenga que preguntar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En el ejemplo separaste `Retirable` y `ConSaldo` en dos interfaces. Esa idea tiene nombre propio: interfaces pequeñas, la I de SOLID, que es la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Liskov: cualquier subtipo tiene que poder usarse donde se espera el tipo base, sin sorpresas.",
      "Señales de violación: métodos que lanzan «no implementado», reglas más estrictas o preguntas con instanceof.",
      "La herencia es una promesa de comportamiento, no una forma de reutilizar código.",
      "Prefiere composición: arma objetos con piezas que cada uno puede cumplir de verdad.",
    ],
  },
  {
    slug: "arquitectura-segregacion-de-interfaces",
    title: "Interfaces pequeñas",
    summary: "La I de SOLID: nadie debería depender de métodos que no usa. Cómo dividir una interfaz gigante en interfaces chicas que se combinan.",
    skillId: "arquitectura",
    level: "intermedio",
    minutes: 6,
    module: "Principios SOLID",
    objective: "dividir una interfaz demasiado grande en interfaces que cada cliente usa completas.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo definió una interfaz `Almacenamiento` con `leer`, `escribir`, `borrar`, `listar` y `generarInforme`. Ahora quieres un almacenamiento de solo lectura para los reportes y tienes que implementar cinco métodos, tres de ellos lanzando «no permitido».",
      },
      {
        type: "term",
        term: "Principio de segregación de interfaces",
        definition: "la I de SOLID: ninguna parte del código debería verse obligada a depender de métodos que no usa. Mejor varias interfaces chicas que una enorme.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control remoto de un hotel. Si para cambiar de canal te dan uno con cuarenta botones de aire acondicionado, luces y persianas, vas a apretar el equivocado. Un control chico para la tele y otro para el aire son más fáciles de usar y de reemplazar.",
      },
      { type: "h2", text: "El problema de la interfaz gigante" },
      {
        type: "p",
        text: "Una interfaz grande trae dos costos. Quien la **implementa** tiene que escribir métodos que no le corresponden. Quien la **usa** queda acoplado a todo, aunque solo llame a `leer`: si cambia la firma de `generarInforme`, igual tiene que recompilarse o actualizarse.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `interface Lector { leer(clave: string): Promise<Uint8Array | null>; }
interface Escritor { escribir(clave: string, datos: Uint8Array): Promise<void>; }
interface Borrador { borrar(clave: string): Promise<void>; }

// Un componente de reportes solo pide lo que usa
async function mostrarReporte(archivos: Lector, id: string) {
  const datos = await archivos.leer(\`reportes/\${id}.pdf\`);
  return datos ?? "Reporte no encontrado";
}

// El almacenamiento completo combina las tres
class AlmacenamientoS3 implements Lector, Escritor, Borrador { /* ... */ }`,
        caption: "Cada cliente depende solo de la interfaz que usa completa.",
      },
      {
        type: "p",
        text: "`mostrarReporte` solo pide un `Lector`. Puedes pasarle el almacenamiento real o, en un test, un objeto con un único método `leer`. Ninguna implementación tiene que fingir métodos que no tiene.",
      },
      {
        type: "check",
        question: "Un test de `mostrarReporte` necesita un almacenamiento falso. Con la interfaz gigante `Almacenamiento`, ¿qué tendrías que escribir? ¿Y con `Lector`?",
        options: [
          "Lo mismo en los dos casos: un objeto con los cinco métodos, porque `Lector` sale de la misma interfaz.",
          "Con la gigante, un objeto con cinco métodos aunque el test use uno; con `Lector`, uno con solo `leer`.",
          "Con `Lector` no se puede testear, porque una interfaz tan chica no se puede reemplazar por un objeto falso.",
        ],
        answer: 1,
        explanation: "Las interfaces chicas abaratan los tests: el doble de prueba implementa solo lo que la función usa. Con la gigante, rellenas métodos vacíos que no aportan nada.",
      },
      { type: "h2", text: "Cómo dividir una interfaz" },
      {
        type: "p",
        text: "No la dividas por métodos sueltos, sino por **quién la usa**. Mira los clientes reales: si los reportes solo leen y el proceso de carga solo escribe, ahí tienes dos interfaces. Si siempre se usan juntos, déjalos juntos.",
      },
      {
        type: "try",
        prompt: "Una interfaz `Impresora` tiene `imprimir`, `escanear`, `enviarFax` y `engraparHojas`. La impresora barata de la oficina solo imprime. ¿Cómo la dividirías?",
        answer: "En interfaces por capacidad: `Imprime`, `Escanea`, `EnviaFax`, `Engrapa`. La impresora barata implementa solo `Imprime`; la multifunción, varias. El código que manda un documento a imprimir pide solo `Imprime`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: dividir tanto que cada interfaz tiene un método y nadie entiende cómo se arman. Si tres métodos siempre se usan juntos, son una sola interfaz.",
      },
      {
        type: "check",
        question: "La interfaz `ServicioUsuarios` tiene `registrar`, `login`, `cambiarPassword` y `exportarTodosACsv`. Solo el panel de administración exporta. ¿Qué harías?",
        options: [
          "Nada: es más simple tener todo en una sola interfaz, y administración puede ignorar lo que no usa.",
          "Separar `exportarTodosACsv` en una interfaz aparte que solo usa administración.",
          "Hacer una interfaz por cada método, así cada parte del sistema elige exactamente lo que usa.",
        ],
        answer: 1,
        explanation: "La exportación tiene un único cliente distinto del resto. Separarla evita que la app pública dependa de ella. Los otros tres métodos sirven juntos al flujo de cuentas y pueden quedar juntos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya viste que pasar una interfaz como parámetro hace el código flexible y testeable. La última letra, la D, explica quién debería definir esas interfaces y cómo llegan las implementaciones reales.",
      },
    ],
    keyTakeaways: [
      "Nadie debería depender de métodos que no usa.",
      "Las interfaces grandes obligan a implementar métodos de más y acoplan a todos sus clientes.",
      "Divide según quién usa cada parte, no método por método.",
      "Interfaces chicas hacen que los dobles de prueba sean triviales.",
    ],
  },
  {
    slug: "arquitectura-inversion-de-dependencias",
    title: "Inversión e inyección de dependencias",
    summary: "La D de SOLID: la lógica de negocio depende de interfaces propias, no de detalles. Cómo inyectar la implementación real o un doble en los tests.",
    skillId: "arquitectura",
    level: "intermedio",
    minutes: 8,
    module: "Principios SOLID",
    objective: "hacer que la lógica de negocio dependa de una interfaz propia y recibir la implementación desde afuera.",
    blocks: [
      {
        type: "p",
        text: "El registro de usuarios de tu app crea adentro un cliente de un proveedor de email. Para probar el registro, cada test manda un email de verdad. Y cuando la empresa cambia de proveedor, hay que reescribir el registro, aunque las reglas del registro no cambiaron.",
      },
      {
        type: "term",
        term: "Dependencia",
        definition: "algo que un pedazo de código necesita para funcionar: otra clase, una librería, una base de datos o un servicio externo.",
      },
      {
        type: "term",
        term: "Principio de inversión de dependencias",
        definition: "la D de SOLID: la lógica de negocio no depende de detalles técnicos concretos; ambos dependen de una interfaz, y esa interfaz la define quien la necesita.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante que necesita verduras. No depende de «el señor Pérez del mercado»: depende de «alguien que entregue verduras frescas a las 8». Si Pérez cierra, cambia de proveedor sin cambiar la cocina. El restaurante define el contrato; los proveedores se adaptan.",
      },
      { type: "h2", text: "Invertir la dirección" },
      {
        type: "p",
        text: "Lo normal es que el código de negocio importe la librería: el registro conoce al proveedor de email. Invertir significa que el registro define una interfaz `Notificador` con lo que necesita, y el código del proveedor se adapta a ella. La flecha de dependencia ahora apunta hacia el negocio.",
      },
      {
        type: "diagram",
        caption: "Tanto el registro como el proveedor dependen de la interfaz, que pertenece al negocio.",
        layout: "flow",
        nodes: [
          { label: "RegistroUsuarios", sub: "lógica de negocio" },
          { label: "Notificador", sub: "interfaz definida por el negocio", highlight: true },
          { label: "NotificadorEmail", sub: "detalle: proveedor concreto" },
        ],
      },
      {
        type: "check",
        question: "¿Dónde debería vivir la interfaz `Notificador`, según este principio?",
        options: [
          "En la carpeta del proveedor de email, junto a su librería y su configuración.",
          "Junto a la lógica de negocio que la necesita, como el registro de usuarios.",
          "En un paquete externo descargado de internet, que todos los proyectos puedan usar.",
        ],
        answer: 1,
        explanation: "La interfaz la define quien la usa, con sus palabras y lo mínimo que necesita. Si viviera junto al proveedor, el negocio volvería a depender del detalle técnico.",
      },
      { type: "h2", text: "Inyección de dependencias: recibir en lugar de crear" },
      {
        type: "term",
        term: "Inyección de dependencias",
        definition: "pasarle a un objeto lo que necesita desde afuera (por ejemplo, en el constructor), en lugar de que él mismo lo cree con `new`.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// Definida por el negocio: lo mínimo que necesita
interface Notificador {
  enviar(destino: string, mensaje: string): Promise<void>;
}

class RegistroUsuarios {
  constructor(private readonly notificador: Notificador) {}

  async registrar(email: string) {
    // ...validar y guardar el usuario
    await this.notificador.enviar(email, "¡Te damos la bienvenida!");
  }
}
// En producción: new RegistroUsuarios(new NotificadorEmail(config))
// En un test:    new RegistroUsuarios({ enviar: async () => {} })`,
        caption: "El registro no sabe qué hay detrás del Notificador.",
      },
      {
        type: "p",
        text: "El constructor recibe cualquier cosa que cumpla `Notificador`. En producción le pasas el proveedor real; en un test, un objeto falso que no manda nada (o que guarda los mensajes para revisarlos). Cambiar de proveedor es escribir una clase nueva, sin tocar el registro.",
      },
      {
        type: "try",
        prompt: "Una función `cobrarSuscripcion()` hace `new StripeClient(...)` adentro y usa `Date.now()` para saber si venció. ¿Qué dependencias inyectarías para poder probarla sin cobrar de verdad ni esperar días?",
        answer: "Dos: una interfaz `PasarelaPago` (con, por ejemplo, `cobrar(monto)`) en lugar de crear el cliente adentro, y un `Reloj` o una función `ahora()` en lugar de `Date.now()`. En los tests pasas una pasarela falsa y un reloj fijo en la fecha que quieras.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: creer que hace falta un framework de inyección. En la mayoría de las apps alcanza con pasar las dependencias por el constructor y armar todo en un solo lugar al arrancar. Lo vas a ver en la lección de la raíz de composición.",
      },
      {
        type: "check",
        question: "Un compañero dice: «si inyecto el `Notificador`, igual dependo del proveedor de email, porque en producción se usa ese». ¿Qué le responderías?",
        options: [
          "Tiene razón: inyectar no cambia nada, porque al final el registro termina llamando al mismo proveedor de email.",
          "En ejecución se usa el proveedor, pero el código del registro no lo conoce: puedes cambiarlo o reemplazarlo en tests.",
          "Hay que dejar de usar el proveedor de email y escribir uno propio, para no depender de nadie de afuera.",
        ],
        answer: 1,
        explanation: "La inversión es sobre el código fuente: qué archivo importa a cuál. El registro solo importa la interfaz. Qué implementación se use se decide en otro lugar, y eso es lo que da flexibilidad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con SOLID ya tienes las herramientas de base. Los patrones de diseño son soluciones con nombre que las combinan para problemas que se repiten. Empiezas por el más usado: Strategy.",
      },
    ],
    keyTakeaways: [
      "La lógica de negocio depende de interfaces que ella misma define, no de librerías concretas.",
      "Inyectar dependencias es recibirlas desde afuera, por ejemplo en el constructor, en lugar de crearlas adentro.",
      "Así puedes cambiar de proveedor o usar dobles en los tests sin tocar la lógica.",
      "Para la mayoría de las apps no hace falta un framework de inyección.",
    ],
  },
];

export default lessons;
