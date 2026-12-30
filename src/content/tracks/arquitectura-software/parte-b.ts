import type { Lesson } from "../../types";

/**
 * Parte B del temario guiado de Arquitectura de software: "Patrones de diseño" y "Organizar una aplicación".
 * Ver docs/LESSON_GUIDE.md y docs/curriculum/arquitectura-de-software.md.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Patrones de diseño ─────────────────────────────
  {
    slug: "arquitectura-patron-strategy-y-factory",
    title: "Strategy y Factory",
    summary: "Qué es un patrón de diseño y dos de los más usados: Strategy para elegir un comportamiento y Factory para centralizar cómo se crea.",
    skillId: "arquitectura",
    level: "intermedio",
    minutes: 7,
    module: "Patrones de diseño",
    objective: "elegir un comportamiento en tiempo de ejecución con Strategy y centralizar su creación con una Factory.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda online tiene tres tipos de descuento: sin descuento, un porcentaje y un monto fijo. El cálculo está lleno de `if` que preguntan qué tipo de cupón usó el cliente, y esos mismos `if` se repiten en el carrito, en la factura y en el email de confirmación.",
      },
      {
        type: "term",
        term: "Patrón de diseño",
        definition: "una solución con nombre para un problema de diseño que aparece una y otra vez. No es código para copiar, sino una forma conocida de organizarlo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las recetas de cocina básicas: «salsa blanca» o «masa quebrada». Cada cocinero las adapta, pero el nombre ya dice mucho. Decir «acá usé un Strategy» en una revisión de código ahorra un párrafo de explicación, igual que decir «hice una salsa blanca».",
      },
      { type: "h2", text: "Strategy: algoritmos intercambiables" },
      {
        type: "term",
        term: "Strategy",
        definition: "patrón que pone cada variante de un comportamiento detrás de la misma forma, para elegir cuál usar sin `if` repartidos por el código.",
      },
      {
        type: "p",
        text: "Es la aplicación directa de abierto/cerrado. En TypeScript no necesitas clases: como las funciones son valores (puedes guardarlas en variables y pasarlas como parámetro), una estrategia puede ser simplemente una función con un tipo acordado.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `type Descuento = (subtotal: number) => number;

const sinDescuento: Descuento = (s) => s;
const porcentaje = (pct: number): Descuento => (s) => s * (1 - pct / 100);
const montoFijo = (monto: number): Descuento => (s) => Math.max(0, s - monto);

function total(subtotal: number, descuento: Descuento) {
  return descuento(subtotal);
}

total(100, porcentaje(15)); // 85
total(100, montoFijo(30));  // 70`,
        caption: "Cada estrategia es una función con el mismo tipo.",
      },
      {
        type: "p",
        text: "`porcentaje(15)` devuelve una función lista para aplicar. `total` no sabe cuál recibe. Sumar un descuento «2x1» es escribir otra función del tipo `Descuento`, sin tocar `total` ni los otros descuentos.",
      },
      {
        type: "check",
        question: "¿En cuál de estos casos encaja mejor Strategy?",
        options: [
          "Una app de mapas que calcula la ruta a pie, en auto o en bicicleta según lo que elige el usuario.",
          "Guardar un usuario en la base de datos después de validar su email y su contraseña.",
          "Mostrar siempre el mismo mensaje de error cuando falla cualquier operación de la app.",
        ],
        answer: 0,
        explanation: "Hay varias formas de hacer lo mismo (calcular una ruta) y se elige en el momento: eso es Strategy. Guardar un usuario o un mensaje fijo no tienen variantes que elegir.",
      },
      { type: "h2", text: "Factory: decidir en un solo lugar cuál crear" },
      {
        type: "p",
        text: "Las estrategias resuelven el cálculo, pero alguien tiene que decidir cuál usar a partir del cupón que llega. Si esa decisión está repetida en tres lugares, vuelves a tener el problema del principio.",
      },
      {
        type: "term",
        term: "Factory",
        definition: "una función o clase cuyo trabajo es crear el objeto correcto según algún dato o configuración, para que esa decisión no se repita por todo el código.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `type Cupon = { tipo: "ninguno" } | { tipo: "pct"; valor: number } | { tipo: "fijo"; valor: number };

function crearDescuento(cupon: Cupon): Descuento {
  switch (cupon.tipo) {
    case "ninguno": return sinDescuento;
    case "pct": return porcentaje(cupon.valor);
    case "fijo": return montoFijo(cupon.valor);
  }
}`,
        caption: "El único switch del sistema vive en la factory.",
      },
      {
        type: "p",
        text: "Aquí sí hay un `switch`, pero es **uno solo**, en un solo lugar. El carrito, la factura y el email llaman a `crearDescuento(cupon)` y usan el resultado. Como `Cupon` es una unión de tipos, TypeScript te avisa si agregas un tipo y olvidas su caso.",
      },
      {
        type: "try",
        prompt: "Tu app guarda archivos en disco durante el desarrollo y en la nube en producción. ¿Cómo usarías una factory para que el resto del código no pregunte en qué entorno está?",
        answer: "Una función `crearAlmacenamiento(config)` que, según `config.entorno`, devuelve un `AlmacenamientoLocal` o un `AlmacenamientoNube`, ambos con la misma interfaz. Se llama una vez al arrancar, y el resto del código solo usa la interfaz.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Otro patrón de creación que vas a ver: **Builder**, para armar objetos con muchos parámetros opcionales paso a paso (`new ConsultaBuilder().filtrar(...).ordenar(...).build()`). En TypeScript, a menudo un objeto de opciones con valores por defecto resuelve lo mismo.",
      },
      {
        type: "check",
        question: "Un compañero creó `FabricaAbstractaDeEstrategiasDeNotificacion` y solo existe una forma de notificar: por email. ¿Qué opinas?",
        options: [
          "Es correcto: siempre conviene preparar el código para el futuro, aunque hoy haya una sola forma de notificar.",
          "Es sobreingeniería: sin variantes reales, la factory y la estrategia solo suman archivos. Basta el notificador de email.",
          "Debería crear además una factory de factories, para poder sumar fábricas nuevas sin tocar las que ya existen.",
        ],
        answer: 1,
        explanation: "Los patrones resuelven un problema concreto. Si no hay variantes, no hay problema que resolver. Cuando aparezca la segunda forma de notificar, introducir el patrón lleva minutos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Strategy y Factory ordenan tu propio código. El siguiente par de patrones resuelve otro problema muy común: cómo conectar tu código con librerías externas y cómo sumarles comportamiento sin modificarlas.",
      },
    ],
    keyTakeaways: [
      "Un patrón de diseño es una solución con nombre para un problema que se repite.",
      "Strategy pone las variantes de un comportamiento detrás de una misma forma; en TypeScript, puede ser una función.",
      "Factory concentra en un solo lugar la decisión de qué variante crear.",
      "Usa un patrón cuando reconozcas el problema que resuelve, no antes.",
    ],
  },
  {
    slug: "arquitectura-patron-adapter-y-decorator",
    title: "Adapter y Decorator",
    summary: "Adapter conecta tu código con librerías externas sin acoplarte a ellas; Decorator suma caché, reintentos o logs sin modificar el código original.",
    skillId: "arquitectura",
    level: "intermedio",
    minutes: 8,
    module: "Patrones de diseño",
    objective: "envolver una librería externa con un adaptador y sumar caché o reintentos con un decorador.",
    blocks: [
      {
        type: "p",
        text: "Tu app usa el SDK de una pasarela de pagos en cincuenta archivos. La empresa negocia mejores comisiones con otro proveedor y alguien pregunta cuánto cuesta cambiar. La respuesta honesta es: tocar los cincuenta archivos y volver a probar todo.",
      },
      {
        type: "term",
        term: "SDK",
        definition: "la librería que te da un proveedor (pagos, email, mapas) para usar su servicio desde tu código. Cada proveedor tiene la suya, con sus propios nombres y formatos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un adaptador de enchufe para viajar. Tu cargador no cambia; el adaptador traduce entre tu enchufe y el de la pared del otro país. Si viajas a otro país, cambias el adaptador, no el cargador.",
      },
      { type: "h2", text: "Adapter: traducir entre tu código y el de otros" },
      {
        type: "term",
        term: "Adapter",
        definition: "patrón que envuelve un componente externo para que se vea como la interfaz que tu código espera.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// Tu interfaz, con tus palabras
interface PasarelaPago {
  cobrar(montoCentavos: number, tarjetaToken: string): Promise<{ ok: boolean }>;
}

// El adaptador traduce a lo que pide el SDK del proveedor
class PasarelaProveedorA implements PasarelaPago {
  constructor(private readonly sdk: ProveedorASdk) {}

  async cobrar(montoCentavos: number, tarjetaToken: string) {
    const r = await this.sdk.payments.create({ amount: montoCentavos, source: tarjetaToken });
    return { ok: r.status === "succeeded" };
  }
}`,
        caption: "Solo el adaptador conoce el SDK. Cambiar de proveedor es escribir otro adaptador.",
      },
      {
        type: "p",
        text: "Los cincuenta archivos usan `PasarelaPago`. Solo `PasarelaProveedorA` sabe que el SDK se llama `payments.create` y que el éxito se marca con `status === \"succeeded\"`. Para cambiar de proveedor, escribes `PasarelaProveedorB` y cambias una línea donde se crea.",
      },
      {
        type: "check",
        question: "El proveedor de pagos publica una versión nueva del SDK que renombra `payments.create` a `charges.new`. Con un adaptador, ¿qué cambia?",
        options: [
          "Todos los archivos que cobran.",
          "Solo el adaptador del proveedor.",
          "Nada: los SDK nunca cambian su API.",
        ],
        answer: 1,
        explanation: "El adaptador es el único que conoce el SDK, así que es el único que se entera del cambio. El resto del sistema sigue hablando con `PasarelaPago`.",
      },
      { type: "h2", text: "Decorator: sumar comportamiento envolviendo" },
      {
        type: "p",
        text: "Ahora quieres que los productos se lean más rápido con una caché, o que un servicio que a veces falla se reintente. Podrías meter esa lógica dentro del repositorio, pero mezclarías dos responsabilidades.",
      },
      {
        type: "term",
        term: "Decorator",
        definition: "patrón que envuelve un objeto con otro que tiene la misma interfaz y le suma algo antes o después, como caché, reintentos, logs o métricas.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `interface CatalogoProductos {
  buscar(id: string): Promise<Producto | null>;
}

class CatalogoConCache implements CatalogoProductos {
  private cache = new Map<string, Producto | null>();
  constructor(private readonly interno: CatalogoProductos) {}

  async buscar(id: string) {
    if (this.cache.has(id)) return this.cache.get(id) ?? null;
    const producto = await this.interno.buscar(id);
    this.cache.set(id, producto);
    return producto;
  }
}`,
        caption: "Quien lo usa no sabe si hay caché: ve la misma interfaz.",
      },
      {
        type: "p",
        text: "Como el decorador cumple la misma interfaz, puedes apilarlos: `new CatalogoConLogs(new CatalogoConCache(catalogoReal))`. Cada capa hace una sola cosa, y puedes quitar una sin tocar las demás.",
      },
      {
        type: "diagram",
        caption: "Cada pedido atraviesa las envolturas de afuera hacia adentro hasta llegar al catálogo real.",
        layout: "nested",
        root: {
          label: "CatalogoConLogs",
          sub: "registra cada búsqueda",
          children: [
            {
              label: "CatalogoConCache",
              sub: "responde si ya lo tiene",
              children: [{ label: "Catálogo real", sub: "consulta la base de datos", highlight: true }],
            },
          ],
        },
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico con la caché: no pensar cuándo se vacía. Este ejemplo guarda todo para siempre, así que un precio actualizado nunca se vería. En código real se agrega un tiempo de vencimiento o se borra la entrada cuando el producto cambia.",
      },
      {
        type: "check",
        question: "Quieres medir cuánto tarda cada llamada a la pasarela de pagos, sin tocar el adaptador. ¿Qué patrón usas?",
        options: [
          "Un Decorator que implementa `PasarelaPago`, mide el tiempo y llama al adaptador interno.",
          "Un Adapter nuevo para cada proveedor, que mida el tiempo de sus propias llamadas.",
          "Copiar el código del adaptador en una clase nueva y agregar ahí la medición del tiempo de cada llamada.",
        ],
        answer: 0,
        explanation: "Medir tiempos es un comportamiento extra alrededor de una operación existente: es el caso típico de Decorator. Funciona con cualquier proveedor porque envuelve la interfaz, no el SDK.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Adapter y Decorator envuelven objetos. El próximo patrón resuelve otro tipo de acoplamiento: cuando una acción, como confirmar un pedido, tiene que avisarle a muchos otros que algo pasó.",
      },
    ],
    keyTakeaways: [
      "Adapter envuelve una librería externa para que se vea como la interfaz que tu código define.",
      "Con un adaptador, cambiar de proveedor o de versión del SDK toca un solo archivo.",
      "Decorator suma comportamiento (caché, reintentos, logs) envolviendo un objeto con la misma interfaz.",
      "Los decoradores se apilan y se quitan sin modificar el código original.",
    ],
  },
  {
    slug: "arquitectura-patron-observer-y-eventos",
    title: "Observer y eventos",
    summary: "Cómo avisar que algo pasó sin conocer a quienes reaccionan: el patrón Observer, los eventos de dominio y sus riesgos.",
    skillId: "arquitectura",
    level: "intermedio",
    minutes: 7,
    module: "Patrones de diseño",
    objective: "desacoplar quien avisa que algo pasó de quienes reaccionan, usando eventos.",
    blocks: [
      {
        type: "p",
        text: "Cuando se confirma un pedido, tu tienda tiene que descontar stock, generar la factura, mandar un email y sumar puntos de fidelidad. La función `confirmarPedido` llama a las cuatro cosas. Cada vez que alguien quiere sumar una quinta, edita esa función, que ya nadie se anima a tocar.",
      },
      {
        type: "term",
        term: "Observer",
        definition: "patrón en el que un objeto avisa «pasó esto» a una lista de interesados que se suscribieron, sin saber quiénes son ni qué hacen.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un canal de noticias al que te suscribes. El canal publica y no sabe quién lo lee. Si se suma alguien, el canal no cambia nada. La analogía se rompe en un punto: en tu código, a veces sí importa si alguien recibió el aviso, y eso hay que diseñarlo.",
      },
      { type: "h2", text: "Publicar en lugar de llamar" },
      {
        type: "p",
        text: "Ya usaste este patrón aunque no lo supieras: `boton.addEventListener(\"click\", ...)` es Observer. El botón no sabe qué hace cada función suscrita; solo avisa que lo apretaron.",
      },
      {
        type: "term",
        term: "Evento de dominio",
        definition: "un aviso de que pasó algo importante para el negocio, con nombre en pasado: `PedidoConfirmado`, `PagoRechazado`, `UsuarioRegistrado`.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { EventEmitter } from "node:events";

const eventos = new EventEmitter();

// Cada módulo se suscribe por su cuenta
eventos.on("PedidoConfirmado", (p) => inventario.descontar(p.items));
eventos.on("PedidoConfirmado", (p) => emails.confirmacion(p.clienteEmail));

// Pedidos solo publica que pasó, sin conocer a nadie
function confirmarPedido(pedido: Pedido) {
  pedido.confirmar();
  eventos.emit("PedidoConfirmado", pedido);
}`,
        caption: "Sumar puntos de fidelidad es agregar una suscripción, sin tocar confirmarPedido.",
      },
      {
        type: "p",
        text: "`on` suscribe una función a un evento y `emit` lo publica. Ahora pedidos no depende de inventario ni de emails: ellos dependen del evento. Es otra forma de invertir dependencias.",
      },
      {
        type: "check",
        question: "Marketing quiere mandar una encuesta cuando se confirma un pedido. Con eventos, ¿qué cambia en el módulo de pedidos?",
        options: [
          "Hay que agregar una llamada a la encuesta dentro de `confirmarPedido`.",
          "Nada: marketing se suscribe a `PedidoConfirmado` desde su propio módulo.",
          "Hay que crear un evento nuevo por cada suscriptor que quiera enterarse del pedido.",
        ],
        answer: 1,
        explanation: "Ese es el beneficio: quien publica no se entera de los nuevos interesados. Marketing agrega su suscripción y pedidos queda intacto.",
      },
      { type: "h2", text: "Lo que cuesta usar eventos" },
      {
        type: "p",
        text: "El desacoplamiento tiene un precio: el flujo ya no se lee de arriba abajo en una función. Para saber qué pasa al confirmar un pedido, tienes que buscar quién se suscribe a ese evento.",
      },
      {
        type: "list",
        items: [
          "Si un suscriptor falla, ¿el pedido queda confirmado igual? Decídelo a propósito.",
          "Lo que debe pasar sí o sí junto con el pedido (como descontar stock) a veces conviene llamarlo directo.",
          "Si los eventos viajan entre procesos, pueden llegar tarde, duplicados o desordenados.",
        ],
      },
      {
        type: "try",
        prompt: "Al confirmar un pedido hay que (a) cobrar al cliente y (b) mandar un email de «gracias». ¿Cuál dejarías como llamada directa y cuál como reacción a un evento? ¿Por qué?",
        answer: "El cobro conviene hacerlo directo, como parte de confirmar: si falla, el pedido no debería quedar confirmado. El email puede ser una reacción a `PedidoConfirmado`: si falla, se reintenta y el pedido sigue siendo válido.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: convertir todo en eventos. Cuando cada acción dispara otras cinco en cadena, nadie entiende qué pasa ni en qué orden. Usa eventos para reacciones secundarias; deja explícito lo central del flujo.",
      },
      {
        type: "check",
        question: "Un suscriptor del evento `PagoRecibido` lanza una excepción al generar la factura. ¿Qué pregunta de diseño tienes que responder?",
        options: [
          "Ninguna: los eventos nunca fallan, porque cada suscriptor corre aislado y sus errores se descartan.",
          "Si ese fallo debe deshacer el pago o si la factura se reintenta después, sin afectar el pago.",
          "Cómo borrar el evento `PagoRecibido` para que la factura no vuelva a fallar en el próximo pago.",
        ],
        answer: 1,
        explanation: "Con eventos tienes que decidir qué pasa cuando un interesado falla. Lo habitual es que el pago siga siendo válido y la factura se reintente, pero es una decisión que debe ser explícita.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Falta un patrón clave para la arquitectura: cómo hablar con la base de datos sin que tu lógica de negocio se llene de SQL. Eso resuelve Repository.",
      },
    ],
    keyTakeaways: [
      "Observer permite avisar que algo pasó sin conocer a quienes reaccionan.",
      "Los eventos de dominio se nombran en pasado y describen hechos del negocio.",
      "Sumar un interesado es suscribirse, sin tocar a quien publica.",
      "El costo: el flujo se vuelve menos visible y hay que decidir qué pasa si un suscriptor falla.",
    ],
  },
  {
    slug: "arquitectura-patron-repository",
    title: "Repository",
    summary: "Cómo esconder el acceso a datos detrás de una interfaz con lenguaje del negocio, para que la lógica no dependa del SQL ni del ORM.",
    skillId: "arquitectura",
    level: "intermedio",
    minutes: 7,
    module: "Patrones de diseño",
    objective: "esconder el acceso a datos detrás de una interfaz con lenguaje del negocio.",
    blocks: [
      {
        type: "p",
        text: "En tu app, la regla «un cliente no puede tener más de tres pedidos pendientes» está escrita como una consulta SQL dentro del controlador HTTP. Para probarla necesitas levantar una base de datos, y la misma consulta aparece copiada en otros dos lugares.",
      },
      {
        type: "term",
        term: "ORM",
        definition: "una librería que te deja leer y guardar datos de una base de datos usando objetos de tu lenguaje, en lugar de escribir SQL a mano. Por ejemplo, Prisma o Drizzle en TypeScript.",
      },
      {
        type: "term",
        term: "Repository",
        definition: "patrón que ofrece una interfaz con aspecto de colección («busca este pedido», «guarda este pedido») y esconde cómo y dónde se guardan los datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el mostrador de una biblioteca. Pides «el libro de tal autor» y te lo traen. No sabes si estaba en el sótano, en otro edificio o en una caja. Si la biblioteca reorganiza el depósito, tu forma de pedir no cambia.",
      },
      { type: "h2", text: "Una interfaz con palabras del negocio" },
      {
        type: "code",
        lang: "typescript",
        code: `interface RepositorioPedidos {
  buscar(id: string): Promise<Pedido | null>;
  pendientesDe(clienteId: string): Promise<Pedido[]>;
  guardar(pedido: Pedido): Promise<void>;
}

async function crearPedido(repo: RepositorioPedidos, clienteId: string) {
  const pendientes = await repo.pendientesDe(clienteId);
  if (pendientes.length >= 3) throw new Error("Tienes demasiados pedidos pendientes");
  const pedido = Pedido.nuevo(clienteId);
  await repo.guardar(pedido);
  return pedido;
}`,
        caption: "La regla de negocio se lee sin una sola línea de SQL.",
      },
      {
        type: "p",
        text: "Los métodos dicen **qué** necesitas (`pendientesDe`), no **cómo** se consigue. La regla de los tres pedidos ahora vive en una función que puedes probar pasando un repositorio en memoria. El SQL o el ORM quedan encerrados en una implementación, por ejemplo `RepositorioPedidosPostgres`.",
      },
      {
        type: "check",
        question: "¿Cuál de estos métodos es un buen nombre para un repositorio de clientes?",
        options: [
          "`ejecutarSelectConJoinEnTablaClientes()`",
          "`buscarPorEmail(email)`",
          "`query(sql: string)`",
        ],
        answer: 1,
        explanation: "`buscarPorEmail` habla en lenguaje del negocio y no revela cómo se guarda. Los otros dos filtran detalles de la base de datos hacia la lógica, que es justo lo que el patrón quiere evitar.",
      },
      { type: "h2", text: "Tests en milisegundos" },
      {
        type: "p",
        text: "Como la lógica depende de la interfaz, en los tests puedes usar una implementación en memoria, con un `Map`. Esos tests corren en milisegundos y no necesitan una base de datos.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `class RepositorioPedidosEnMemoria implements RepositorioPedidos {
  private pedidos = new Map<string, Pedido>();
  async buscar(id: string) { return this.pedidos.get(id) ?? null; }
  async pendientesDe(clienteId: string) {
    return [...this.pedidos.values()].filter((p) => p.clienteId === clienteId && p.pendiente);
  }
  async guardar(p: Pedido) { this.pedidos.set(p.id, p); }
}`,
      },
      {
        type: "try",
        prompt: "Con el repositorio en memoria, ¿cómo probarías que un cliente con tres pedidos pendientes no puede crear un cuarto? Describe los pasos.",
        answer: "1) Crea un `RepositorioPedidosEnMemoria`. 2) Guarda tres pedidos pendientes para el mismo cliente. 3) Llama a `crearPedido(repo, clienteId)` y comprueba que lanza el error «Tienes demasiados pedidos pendientes». No hace falta base de datos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: un repositorio que devuelve los objetos del ORM tal cual, o que expone `query(sql)`. Así la lógica vuelve a depender de la base de datos. Además, la versión real igual necesita tests de integración contra una base de verdad: el repositorio en memoria no prueba tu SQL.",
      },
      {
        type: "check",
        question: "Los tests con el repositorio en memoria pasan, pero en producción `pendientesDe` devuelve pedidos de otros clientes. ¿Qué faltó?",
        options: [
          "Nada: si los tests pasan, el código está bien y el problema tiene que estar en los datos de producción.",
          "Un test de integración del repositorio real contra una base de datos, que habría mostrado el error.",
          "Borrar el repositorio en memoria y escribir todos los tests unitarios contra la base de producción.",
        ],
        answer: 1,
        explanation: "El repositorio en memoria prueba la lógica de negocio, no la consulta real. La implementación de Postgres necesita sus propios tests contra una base de verdad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes las piezas: interfaces, inyección, adaptadores y repositorios. Ahora toca armar con ellas una aplicación completa. El primer paso es la idea más antigua y extendida: dividirla en capas.",
      },
    ],
    keyTakeaways: [
      "Repository esconde el acceso a datos detrás de una interfaz con lenguaje del negocio.",
      "La lógica de negocio queda libre de SQL y se prueba con un repositorio en memoria.",
      "El repositorio real necesita sus propios tests de integración contra una base de datos.",
      "No expongas objetos del ORM ni consultas crudas desde el repositorio.",
    ],
  },

  // ───────────────────────────── Organizar una aplicación ─────────────────────────────
  {
    slug: "arquitectura-capas-de-una-aplicacion",
    title: "Las capas de una aplicación",
    summary: "La arquitectura en capas: presentación, aplicación, dominio e infraestructura. Qué va en cada una, quién puede llamar a quién y su defecto principal.",
    skillId: "arquitectura",
    level: "intermedio",
    minutes: 7,
    module: "Organizar una aplicación",
    objective: "ubicar cada pieza de código en presentación, aplicación, dominio o infraestructura.",
    blocks: [
      {
        type: "p",
        text: "Llegas a un proyecto nuevo y te piden cambiar cómo se calcula el envío. El cálculo está mezclado dentro del controlador HTTP, junto con la lectura del body, la consulta a la base de datos y el armado de la respuesta. Para cambiar una regla tienes que entender todo a la vez.",
      },
      {
        type: "term",
        term: "Capa",
        definition: "un grupo de código con un mismo tipo de responsabilidad, como «hablar con el usuario» o «guardar datos», que solo puede usar a ciertas otras capas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. El mesero toma el pedido (presentación), el jefe de cocina organiza qué se prepara y en qué orden (aplicación), las recetas definen cómo se hace cada plato (dominio) y la despensa guarda los ingredientes (infraestructura). El mesero no entra a la despensa.",
      },
      { type: "h2", text: "Las cuatro capas clásicas" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Presentación:** controladores HTTP, pantallas, comandos de consola. Traduce lo que llega de afuera.",
          "**Aplicación:** casos de uso, como «registrar usuario» o «confirmar pedido». Coordina los pasos.",
          "**Dominio:** las reglas del negocio y sus entidades. «Un pedido confirmado no se puede editar».",
          "**Infraestructura:** base de datos, colas, emails y servicios externos.",
        ],
      },
      {
        type: "term",
        term: "Caso de uso",
        definition: "una acción completa que alguien quiere hacer con el sistema, como «confirmar pedido». Coordina el dominio y la infraestructura, pero no contiene reglas de negocio propias.",
      },
      {
        type: "diagram",
        caption: "En las capas clásicas, cada capa llama solo a la de abajo.",
        layout: "flow",
        nodes: [
          { label: "Presentación", sub: "controlador HTTP" },
          { label: "Aplicación", sub: "caso de uso" },
          { label: "Dominio", sub: "reglas de negocio", highlight: true },
          { label: "Infraestructura", sub: "base de datos, email" },
        ],
      },
      {
        type: "check",
        question: "¿En qué capa va la regla «un pedido con total menor a 10 no puede pagarse con tarjeta»?",
        options: [
          "Presentación, porque el usuario la ve en pantalla.",
          "Dominio, porque es una regla del negocio.",
          "Infraestructura, porque los pagos usan un servicio externo.",
        ],
        answer: 1,
        explanation: "Es una regla del negocio, así que va en el dominio. La pantalla puede mostrarla, y la pasarela de pagos es infraestructura, pero la decisión vive en el dominio para que valga venga de donde venga el pedido.",
      },
      { type: "h2", text: "Un controlador que solo traduce" },
      {
        type: "code",
        lang: "typescript",
        code: `// Presentación: traduce HTTP a una llamada al caso de uso
app.post("/pedidos/:id/confirmar", async (req, res) => {
  try {
    await confirmarPedido.ejecutar(req.params.id);
    res.status(204).end();
  } catch (e) {
    res.status(409).json({ error: (e as Error).message });
  }
});`,
        caption: "Ni SQL ni reglas de negocio: solo HTTP de entrada y de salida.",
      },
      {
        type: "p",
        text: "El controlador lee el `id` de la URL, llama al caso de uso y convierte el resultado en una respuesta HTTP. Si mañana confirmas pedidos desde un comando de consola o una cola, reutilizas el mismo caso de uso.",
      },
      {
        type: "try",
        prompt: "Ubica cada pieza en su capa: (1) leer el token del header `Authorization`, (2) «no se puede reservar un turno en el pasado», (3) guardar el turno en Postgres, (4) reservar turno: validar, guardar y avisar al cliente.",
        answer: "(1) Presentación: es un detalle de HTTP. (2) Dominio: regla del negocio. (3) Infraestructura: es la base de datos. (4) Aplicación: es el caso de uso que coordina los pasos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El defecto de las capas clásicas: si el dominio llama a la infraestructura, tus reglas quedan atadas a la base de datos y al ORM. Cambiar de base o probar el dominio sin ella se vuelve difícil. La próxima lección lo resuelve invirtiendo esa flecha.",
      },
      {
        type: "check",
        question: "Un compañero escribe el cálculo de impuestos dentro del controlador porque «es ahí donde se usa». ¿Qué problema trae?",
        options: [
          "Ninguno, si el código funciona y el controlador es el único lugar que hoy necesita ese cálculo.",
          "La regla queda atada a HTTP: no se reutiliza desde otra entrada ni se prueba sin simular un pedido HTTP.",
          "Los controladores no pueden hacer cálculos matemáticos: solo pueden recibir el pedido y devolver la respuesta.",
        ],
        answer: 1,
        explanation: "Una regla de negocio en el controlador solo existe para esa ruta HTTP. Un reporte nocturno o una app móvil que calcule impuestos tendría que duplicarla. En el dominio, se reutiliza y se prueba sola.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las capas ordenan el código, pero dejan al dominio dependiendo de la base de datos. La arquitectura hexagonal da vuelta esa dependencia con lo que ya sabes: interfaces e inyección.",
      },
    ],
    keyTakeaways: [
      "Presentación traduce lo de afuera, aplicación coordina casos de uso, dominio tiene las reglas e infraestructura habla con servicios.",
      "Las reglas de negocio van en el dominio, no en controladores ni en consultas SQL.",
      "Un controlador debería solo traducir entre HTTP y un caso de uso.",
      "Su defecto: si el dominio depende de la infraestructura, queda atado a la base de datos.",
    ],
  },
  {
    slug: "arquitectura-hexagonal-puertos-y-adaptadores",
    title: "Arquitectura hexagonal y limpia",
    summary: "La regla de dependencias: el dominio en el centro, sin depender de nada externo. Puertos y adaptadores en TypeScript con un caso de pedidos.",
    skillId: "arquitectura",
    level: "intermedio",
    minutes: 8,
    module: "Organizar una aplicación",
    objective: "aplicar la regla de dependencias con puertos y adaptadores para que el dominio no dependa de nada externo.",
    blocks: [
      {
        type: "p",
        text: "En la lección anterior quedó un problema: si el dominio llama a la base de datos, tus reglas de negocio importan el ORM. Cuando el equipo quiere cambiar de base de datos, o solo probar una regla, descubre que el dominio no funciona sin una conexión real.",
      },
      {
        type: "term",
        term: "Regla de dependencias",
        definition: "las dependencias del código siempre apuntan hacia el centro: el dominio no importa nada de afuera; la infraestructura sí importa al dominio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una consola de videojuegos. Tiene puertos (USB, HDMI) con formas acordadas. Le conectas el joystick o la tele que quieras, de cualquier marca. La consola no se rediseña por cada tele: las teles se adaptan al puerto.",
      },
      { type: "h2", text: "Puertos y adaptadores" },
      {
        type: "term",
        term: "Puerto",
        definition: "una interfaz que define el núcleo de la app para decir qué necesita del exterior, como «guardar un pedido» o «cobrar un monto».",
      },
      {
        type: "term",
        term: "Adaptador",
        definition: "el código de la periferia que cumple un puerto con una tecnología concreta: un repositorio en Postgres, un cliente de una pasarela de pagos, un controlador HTTP.",
      },
      {
        type: "diagram",
        caption: "Las capas como cajas: cada una solo conoce a las de adentro. El dominio no conoce a nadie.",
        layout: "nested",
        root: {
          label: "Infraestructura",
          sub: "Express, Postgres, pasarela de pagos",
          children: [
            {
              label: "Adaptadores",
              sub: "controladores, repositorios",
              children: [
                {
                  label: "Casos de uso y puertos",
                  sub: "aplicación",
                  children: [{ label: "Dominio", sub: "entidades y reglas", highlight: true }],
                },
              ],
            },
          ],
        },
      },
      {
        type: "p",
        text: "La arquitectura hexagonal, la limpia y la de cebolla tienen nombres distintos pero la misma idea: **el dominio está en el centro** y todo lo técnico queda afuera, conectado por puertos. El hexágono del nombre no significa nada especial: solo es un dibujo con varios lados para enchufar cosas.",
      },
      {
        type: "check",
        question: "¿Cuál de estos `import` rompe la regla de dependencias?",
        options: [
          "Un repositorio de Postgres que importa la clase `Pedido` del dominio.",
          "La entidad `Pedido` del dominio que importa el cliente del ORM.",
          "Un controlador HTTP que importa el caso de uso `ConfirmarPedido`.",
        ],
        answer: 1,
        explanation: "Lo de afuera puede conocer lo de adentro, nunca al revés. Si el dominio importa el ORM, la flecha apunta hacia afuera y tus reglas quedan atadas a la base de datos.",
      },
      { type: "h2", text: "El mismo caso, con puertos" },
      {
        type: "code",
        lang: "typescript",
        code: `// aplicacion/puertos.ts: lo que el núcleo necesita
export interface RepositorioPedidos {
  buscar(id: string): Promise<Pedido | null>;
  guardar(pedido: Pedido): Promise<void>;
}
// aplicacion/confirmar-pedido.ts: no importa nada de infraestructura
export class ConfirmarPedido {
  constructor(private readonly pedidos: RepositorioPedidos) {}
  async ejecutar(id: string) {
    const pedido = await this.pedidos.buscar(id);
    if (!pedido) throw new Error("Pedido no encontrado");
    pedido.confirmar(); // la regla vive en el dominio
    await this.pedidos.guardar(pedido);
  }
}`,
        caption: "El caso de uso no sabe si los pedidos viven en Postgres, en memoria o en otra API.",
      },
      {
        type: "p",
        text: "`ConfirmarPedido` solo importa el puerto y el dominio. El adaptador `RepositorioPedidosPostgres`, en la carpeta de infraestructura, implementa `RepositorioPedidos` e importa el ORM. Si cambias de base de datos, cambias el adaptador; el caso de uso y las reglas quedan intactos.",
      },
      {
        type: "try",
        prompt: "Tu caso de uso `RegistrarUsuario` necesita guardar el usuario y mandarle un email. ¿Qué puertos definirías y qué adaptadores tendrías en producción y en tests?",
        answer: "Dos puertos: `RepositorioUsuarios` (guardar, buscarPorEmail) y `Notificador` (enviar). En producción: `RepositorioUsuariosPostgres` y `NotificadorEmail`. En tests: un repositorio en memoria y un notificador que guarda los mensajes en una lista para revisarlos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Este enfoque cuesta más archivos e interfaces. Para un CRUD simple, con poca lógica de negocio, puede no compensar. Rinde en dominios con reglas que cambian seguido, como facturación, logística o seguros.",
      },
      {
        type: "check",
        question: "Una app es un formulario que guarda contactos y los lista, sin reglas de negocio. ¿Conviene arquitectura hexagonal completa?",
        options: [
          "Sí: toda app debería tener puertos y adaptadores, por chica que sea, para estar lista si crece.",
          "Probablemente no: sin reglas que proteger, el costo extra no se recupera. Basta una estructura simple.",
          "Sí, pero solo si usa microservicios; en un monolito la arquitectura hexagonal no se puede aplicar del todo.",
        ],
        answer: 1,
        explanation: "La arquitectura hexagonal protege el dominio. Si casi no hay dominio, pagas el costo sin el beneficio. Puedes introducirla más adelante si aparecen reglas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Si nadie hace `new` de los adaptadores dentro del núcleo, ¿dónde se crean y se conectan? Ese lugar tiene nombre: la raíz de composición. También vas a ver cómo organizar las carpetas.",
      },
    ],
    keyTakeaways: [
      "Regla de dependencias: el código apunta hacia el centro; el dominio no importa nada técnico.",
      "Un puerto es una interfaz que define el núcleo; un adaptador la cumple con una tecnología concreta.",
      "Hexagonal, limpia y cebolla son nombres distintos para la misma idea.",
      "Rinde en dominios con reglas ricas; en un CRUD simple puede no compensar.",
    ],
  },
  {
    slug: "arquitectura-raiz-de-composicion",
    title: "La raíz de composición y las carpetas",
    summary: "Dónde se crean y conectan todos los adaptadores (la raíz de composición) y cómo organizar carpetas por funcionalidad en lugar de por tipo de archivo.",
    skillId: "arquitectura",
    level: "intermedio",
    minutes: 7,
    module: "Organizar una aplicación",
    objective: "cablear toda la aplicación en un solo lugar y organizar las carpetas por funcionalidad.",
    blocks: [
      {
        type: "p",
        text: "Aplicaste inyección de dependencias en todo el proyecto. Ahora cada archivo hace `new RepositorioPedidosPostgres(db)` por su cuenta, hay tres conexiones a la base de datos distintas y, para cambiar el proveedor de email, buscas en veinte lugares.",
      },
      {
        type: "term",
        term: "Raíz de composición",
        definition: "el único lugar de la app, normalmente al arrancar, donde se crean los adaptadores reales y se conectan con los casos de uso.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el tablero eléctrico de una casa. Todos los cables llegan a un solo lugar, donde se decide qué circuito va a cada ambiente. Si quieres cambiar algo, sabes adónde ir. Sin tablero, habría empalmes escondidos en cada pared.",
      },
      { type: "h2", text: "Todo se conecta en un solo lugar" },
      {
        type: "code",
        lang: "typescript",
        code: `// main.ts: la raíz de composición
const db = crearConexion(process.env.DATABASE_URL!);

const pedidos = new RepositorioPedidosPostgres(db);
const notificador = process.env.NODE_ENV === "production"
  ? new NotificadorEmail(process.env.EMAIL_API_KEY!)
  : new NotificadorConsola();

const confirmarPedido = new ConfirmarPedido(pedidos);
const registrarUsuario = new RegistroUsuarios(notificador);

const app = crearServidorHttp({ confirmarPedido, registrarUsuario });
app.listen(Number(process.env.PORT ?? 3000));`,
        caption: "Es el único archivo que conoce a la vez las clases concretas y los casos de uso.",
      },
      {
        type: "p",
        text: "Aquí se lee la configuración, se crea una sola conexión, se eligen las implementaciones y se le pasan a los casos de uso. El resto del código solo recibe lo que necesita. Cambiar el proveedor de email es tocar una línea de este archivo.",
      },
      {
        type: "check",
        question: "Un caso de uso necesita la fecha actual para saber si un cupón venció. ¿Dónde debería decidirse que se usa el reloj real?",
        options: [
          "Dentro del caso de uso, con `new Date()`, porque es ahí donde se compara la fecha del cupón.",
          "En la raíz de composición, que le pasa un reloj real; en los tests se le pasa uno fijo.",
          "En el controlador HTTP, que lee la hora del pedido y se la pasa al caso de uso como texto.",
        ],
        answer: 1,
        explanation: "El reloj es una dependencia más. Si se crea en la raíz y se inyecta, el caso de uso se puede probar con cualquier fecha. Con `new Date()` adentro, los tests dependen del día en que se corren.",
      },
      { type: "h2", text: "Carpetas por funcionalidad" },
      {
        type: "p",
        text: "Muchos proyectos se organizan por tipo de archivo: una carpeta `controllers/`, otra `services/`, otra `repositories/`. Para cambiar algo de pedidos saltas entre tres carpetas llenas de cosas que no tienen que ver.",
      },
      {
        type: "compare",
        caption: "Dos formas de organizar las mismas carpetas",
        columns: ["Por tipo de archivo", "Por funcionalidad"],
        rows: [
          { label: "Estructura", values: ["controllers/, services/, repositories/", "pedidos/, usuarios/, pagos/ (y adentro, sus capas)"] },
          { label: "Cambiar algo de pedidos", values: ["Tocas tres carpetas", "Tocas una carpeta"] },
          { label: "Qué cuenta el proyecto", values: ["Qué tecnología usa", "De qué trata el negocio"] },
        ],
      },
      {
        type: "code",
        lang: "text",
        code: `src/
  pedidos/
    dominio/pedido.ts
    aplicacion/confirmar-pedido.ts
    infraestructura/repositorio-pedidos-postgres.ts
    http/rutas-pedidos.ts
  usuarios/
    ...
  main.ts            <- raíz de composición`,
        caption: "Todo lo de pedidos junto; dentro, separado por capa.",
      },
      {
        type: "try",
        prompt: "Tu proyecto tiene `controllers/`, `services/` y `models/`, con archivos de turnos, clientes y pagos mezclados. Propón una nueva estructura de carpetas.",
        answer: "Una carpeta por funcionalidad: `turnos/`, `clientes/`, `pagos/`. Dentro de cada una, sus capas (por ejemplo `dominio/`, `aplicacion/`, `infraestructura/`, `http/`) y un `main.ts` en la raíz que conecta todo. Lo compartido de verdad, como la conexión a la base, puede ir en `compartido/`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: leer `process.env` en cualquier parte del código. La configuración se lee en la raíz de composición y se pasa como parámetro. Así sabes qué necesita la app para arrancar y los tests no dependen de variables de entorno.",
      },
      {
        type: "check",
        question: "¿Cuál de estas señales indica que la app no tiene una raíz de composición clara?",
        options: [
          "Existe un `main.ts` que crea todos los repositorios y se los pasa a los casos de uso.",
          "Varios casos de uso hacen `new` de clientes de servicios externos por su cuenta.",
          "Los tests crean el caso de uso con un repositorio en memoria en lugar del real.",
        ],
        answer: 1,
        explanation: "Si los casos de uso crean sus propios adaptadores, la conexión está repartida y no se puede cambiar en un solo lugar. Las otras dos opciones son justamente lo que busca la raíz de composición.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes dónde va cada pieza y cómo se conectan. Falta lo más importante: escribir bien el centro de todo, el dominio, para que proteja las reglas del negocio por sí solo.",
      },
    ],
    keyTakeaways: [
      "La raíz de composición es el único lugar donde se crean los adaptadores reales y se conectan.",
      "La configuración y las dependencias, como el reloj, se crean ahí y se inyectan.",
      "Organizar por funcionalidad junta lo que cambia junto y cuenta de qué trata el negocio.",
      "No leas process.env en cualquier parte: pásalo desde la raíz.",
    ],
  },
  {
    slug: "arquitectura-modelar-el-dominio",
    title: "Modelar el dominio",
    summary: "Entidades y objetos de valor que protegen sus propias reglas, el lenguaje del negocio en el código y los contextos delimitados.",
    skillId: "arquitectura",
    level: "avanzado",
    minutes: 8,
    module: "Organizar una aplicación",
    objective: "escribir entidades y objetos de valor que protegen sus reglas y usar el lenguaje del negocio en el código.",
    blocks: [
      {
        type: "p",
        text: "En tu app de turnos médicos, la clase `Turno` es solo una bolsa de datos con campos públicos. Cualquier parte del código puede poner `turno.estado = \"cancelado\"` aunque el turno ya se atendió, o un precio negativo. Las reglas están repartidas en controladores y nadie sabe cuáles se cumplen.",
      },
      {
        type: "term",
        term: "Invariante",
        definition: "una regla que tiene que cumplirse siempre, pase lo que pase. Por ejemplo: «un turno atendido no se puede cancelar» o «un precio nunca es negativo».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cajero automático. No te deja abrir la caja y sacar billetes: te ofrece operaciones («retirar», «consultar saldo») que siempre verifican las reglas. Una entidad bien modelada hace lo mismo con sus datos.",
      },
      { type: "h2", text: "Entidades que se cuidan solas" },
      {
        type: "term",
        term: "Entidad",
        definition: "un objeto del negocio que tiene identidad propia y cambia con el tiempo, como un pedido o un turno. Dos turnos con los mismos datos siguen siendo turnos distintos.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `class Turno {
  private constructor(readonly id: string, private estado: "reservado" | "atendido" | "cancelado") {}

  static reservar(id: string) { return new Turno(id, "reservado"); }

  cancelar() {
    if (this.estado === "atendido") throw new Error("Un turno atendido no se puede cancelar");
    this.estado = "cancelado";
  }

  marcarAtendido() {
    if (this.estado !== "reservado") throw new Error("Solo se atiende un turno reservado");
    this.estado = "atendido";
  }
}`,
        caption: "El estado es privado: solo cambia a través de métodos que verifican las reglas.",
      },
      {
        type: "p",
        text: "Ya no hay forma de poner un estado inválido: el campo es `private` y los métodos `cancelar` y `marcarAtendido` verifican la regla antes de cambiarlo. La regla vive en un solo lugar y se prueba sin base de datos ni HTTP.",
      },
      {
        type: "check",
        question: "¿Qué ventaja tiene que `cancelar()` esté en la entidad y no en el controlador HTTP?",
        options: [
          "Ninguna: es solo una cuestión de gusto, y el controlador es el lugar más fácil de encontrar.",
          "La regla se cumple venga de donde venga la cancelación (web, app, tarea programada) y se prueba sola.",
          "El código corre más rápido, porque la entidad ya está cargada en memoria y no hace falta pasar por HTTP.",
        ],
        answer: 1,
        explanation: "Si la regla está en el controlador, otra entrada (una tarea nocturna, la app móvil) puede saltearla. En la entidad, nadie puede cancelar un turno atendido.",
      },
      { type: "h2", text: "Objetos de valor y lenguaje del negocio" },
      {
        type: "term",
        term: "Objeto de valor",
        definition: "un objeto que vale por su contenido y no cambia, como un monto de dinero o un email. Dos montos de 100 pesos son iguales e intercambiables.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `class Dinero {
  private constructor(readonly centavos: number, readonly moneda: "ARS" | "USD") {}
  static de(centavos: number, moneda: "ARS" | "USD") {
    if (!Number.isInteger(centavos) || centavos < 0) throw new Error("Monto inválido");
    return new Dinero(centavos, moneda);
  }
  sumar(otro: Dinero) {
    if (otro.moneda !== this.moneda) throw new Error("No se pueden sumar monedas distintas");
    return Dinero.de(this.centavos + otro.centavos, this.moneda);
  }
}`,
        caption: "Si existe un Dinero, es válido. Sumar devuelve uno nuevo en lugar de modificarlo.",
      },
      {
        type: "p",
        text: "Usar `Dinero` en lugar de un `number` suelto evita errores clásicos: sumar pesos con dólares o guardar montos negativos. Además, el código habla como habla el negocio. Si el área de ventas dice «turno» y «cancelar», tu código no debería decir `Appointment` y `setInactive`.",
      },
      {
        type: "try",
        prompt: "En una app de reservas de hotel, ¿qué modelarías como entidad y qué como objeto de valor: la reserva, el rango de fechas, el huésped, el precio por noche?",
        answer: "Entidades: la reserva y el huésped, porque tienen identidad y cambian con el tiempo. Objetos de valor: el rango de fechas (con la regla «la salida es después de la entrada») y el precio por noche, que valen por su contenido.",
      },
      {
        type: "callout",
        tone: "info",
        text: "En sistemas grandes, una misma palabra significa cosas distintas según el área: el «producto» de ventas tiene precio y fotos; el de logística, peso y medidas. Cada área con su propio modelo es un **contexto delimitado**. Suele ser una buena frontera para dividir módulos, como vas a ver en el siguiente módulo.",
      },
      {
        type: "check",
        question: "Un compañero guarda todos los montos como `number` con decimales (`10.1 + 0.2`) y aparecen centavos de diferencia. ¿Qué propondrías?",
        options: [
          "Redondear a dos decimales en cada pantalla donde se muestre un monto.",
          "Un objeto de valor `Dinero` que guarde centavos enteros y verifique la moneda al operar.",
          "Usar `string` para los montos y convertirlos a `number` solo en el momento de sumar.",
        ],
        answer: 1,
        explanation: "Los decimales con `number` tienen errores de precisión. Un `Dinero` que trabaja con centavos enteros y reglas propias elimina el problema en un solo lugar, en vez de parchearlo en cada pantalla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con un dominio bien modelado y fronteras claras, aparece la gran pregunta de cuando el sistema crece: ¿todo en una sola aplicación o dividido en servicios? Empiezas por la opción más subestimada: el monolito.",
      },
    ],
    keyTakeaways: [
      "Una entidad tiene identidad y protege sus invariantes: su estado solo cambia por métodos que verifican las reglas.",
      "Un objeto de valor vale por su contenido, no cambia y se valida al crearse, como Dinero o Email.",
      "Usa en el código las mismas palabras que usa el negocio.",
      "En sistemas grandes, cada área puede tener su propio modelo: son contextos delimitados.",
    ],
  },
];

export default lessons;
