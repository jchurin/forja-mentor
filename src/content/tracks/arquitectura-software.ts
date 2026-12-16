import type { Track } from "../types";

const track: Track = {
  slug: "arquitectura-de-software",
  title: "Arquitectura de software",
  description:
    "Principios y patrones para escribir código que se pueda cambiar sin miedo: SOLID, capas, arquitectura limpia, patrones de diseño y la decisión entre monolito y microservicios.",
  kind: "diseno-sistemas",
  icon: "🏛️",
  skillIds: ["arquitectura"],
  lessons: [
    {
      slug: "principios-solid-con-ejemplos",
      title: "Principios SOLID con ejemplos",
      summary:
        "Los cinco principios SOLID explicados con ejemplos en TypeScript: qué problema resuelve cada uno y cuándo no aplicarlos a rajatabla.",
      skillId: "arquitectura",
      level: "intermedio",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "SOLID es un acrónimo de cinco principios de diseño orientado a objetos. No son leyes, sino heurísticas que apuntan a lo mismo: que un cambio en los requisitos implique tocar pocas piezas de código, y que esas piezas sean fáciles de probar. Vamos uno por uno, con el problema que resuelve cada principio.",
        },
        { type: "h2", text: "S: responsabilidad única" },
        {
          type: "p",
          text: "Un módulo debería tener **una sola razón para cambiar**. La clave no es que haga una sola cosa, sino que responda a un solo actor. Si la clase `Factura` calcula impuestos (lo pide finanzas), genera el PDF (lo pide diseño) y se guarda en base de datos (lo decide el equipo técnico), tres equipos distintos la modificarán por motivos independientes y se pisarán.",
        },
        {
          type: "p",
          text: "La solución es separar: `CalculadoraImpuestos`, `RenderizadorFactura` y `RepositorioFacturas`. Cada una cambia por un motivo y se prueba en aislamiento.",
        },
        { type: "h2", text: "O: abierto/cerrado" },
        {
          type: "p",
          text: "El código debería estar **abierto a la extensión y cerrado a la modificación**: añadir un comportamiento nuevo no debería obligarte a editar código que ya funciona. El síntoma típico de su violación es un `switch` sobre un tipo que crece cada vez que aparece un caso nuevo.",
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

class EnvioExpres implements MetodoEnvio {
  costo(pesoKg: number) { return 12 + pesoKg * 1.2; }
}

// Añadir "EnvioInternacional" no exige tocar esta función.
function totalPedido(subtotal: number, pesoKg: number, envio: MetodoEnvio) {
  return subtotal + envio.costo(pesoKg);
}`,
        },
        { type: "h2", text: "L: sustitución de Liskov" },
        {
          type: "p",
          text: "Si `B` es un subtipo de `A`, deberías poder usar un `B` en cualquier sitio donde se espera un `A` sin sorpresas. El ejemplo clásico: `Cuadrado` hereda de `Rectangulo`, pero al cambiar el ancho también cambia el alto. El código que asumía que podía ajustar ambos por separado se rompe. Si un subtipo necesita lanzar `no implementado` o debilitar garantías, la jerarquía está mal planteada; suele ser mejor componer que heredar.",
        },
        { type: "h2", text: "I: segregación de interfaces" },
        {
          type: "p",
          text: "Ningún cliente debería depender de métodos que no usa. Una interfaz `Almacenamiento` con `leer`, `escribir`, `borrar` y `generarInforme` obliga a un componente que solo lee a conocer todo lo demás, y a cualquier implementación a soportarlo. Prefiere interfaces pequeñas y específicas, como `Lector` y `Escritor`, que se combinan cuando hace falta.",
        },
        { type: "h2", text: "D: inversión de dependencias" },
        {
          type: "p",
          text: "Los módulos de alto nivel (tu lógica de negocio) no deberían depender de detalles de bajo nivel (una base de datos concreta, un proveedor de email). Ambos deberían depender de **abstracciones**, y la abstracción la define quien la necesita.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// Definida por el dominio, no por la infraestructura
interface Notificador {
  enviar(destino: string, mensaje: string): Promise<void>;
}

class RegistroUsuarios {
  constructor(private readonly notificador: Notificador) {}

  async registrar(email: string) {
    // ... validar y guardar
    await this.notificador.enviar(email, "Bienvenida a Forja");
  }
}

// En producción: new RegistroUsuarios(new NotificadorSmtp(config))
// En tests:      new RegistroUsuarios({ enviar: async () => {} })`,
          caption: "La dependencia se inyecta: el dominio no sabe qué hay detrás.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "La inversión de dependencias es lo que hace que tu código sea testeable sin montar una base de datos ni un servidor de correo: inyectas un doble en los tests y la implementación real en producción.",
        },
        { type: "h2", text: "Usar SOLID con criterio" },
        {
          type: "p",
          text: "Aplicar SOLID de forma dogmática produce el problema contrario: decenas de interfaces con una sola implementación y capas de indirección que nadie entiende. Introduce una abstracción cuando tengas una segunda implementación real, una necesidad de testear en aislamiento o un punto de variación claro en el dominio.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si para seguir el flujo de una funcionalidad sencilla tienes que abrir diez ficheros, probablemente has abstraído demasiado pronto.",
        },
      ],
      keyTakeaways: [
        "Responsabilidad única: un módulo, un actor, una razón para cambiar.",
        "Abierto/cerrado: extiende con nuevas implementaciones en lugar de editar código estable.",
        "Liskov: un subtipo debe poder sustituir a su tipo base sin sorpresas.",
        "Interfaces pequeñas e inversión de dependencias facilitan cambiar y testear.",
        "Abstrae cuando haya un motivo real, no por anticipado.",
      ],
    },
    {
      slug: "arquitectura-en-capas-y-arquitectura-limpia",
      title: "Arquitectura en capas y arquitectura limpia",
      summary:
        "De la arquitectura en capas clásica a la arquitectura limpia y hexagonal: la regla de dependencias, puertos y adaptadores en TypeScript.",
      skillId: "arquitectura",
      level: "intermedio",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "Cuando un proyecto pasa de unos cientos de líneas a decenas de miles, la pregunta deja de ser «cómo escribo esta función» y pasa a ser «dónde va este código». Una arquitectura es, sobre todo, un conjunto de reglas sobre qué partes pueden conocer a qué otras. Esas reglas son las que mantienen el sistema comprensible a medida que crece.",
        },
        { type: "h2", text: "La arquitectura en capas clásica" },
        {
          type: "p",
          text: "El modelo más extendido divide la aplicación en capas horizontales, donde cada una solo llama a la inmediatamente inferior:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Presentación:** controladores HTTP, vistas, CLI. Traduce el mundo exterior a llamadas de la aplicación.",
            "**Aplicación o servicios:** orquesta casos de uso, como registrar un usuario o confirmar un pedido.",
            "**Dominio:** reglas de negocio y entidades.",
            "**Persistencia o infraestructura:** acceso a base de datos, colas y servicios externos.",
          ],
        },
        {
          type: "p",
          text: "Funciona bien y es fácil de explicar, pero tiene un defecto sutil: si el dominio depende de la capa de persistencia, tus reglas de negocio terminan acopladas al ORM, a los tipos de la base de datos y a sus limitaciones. Cambiar de base de datos o testear el dominio sin ella se vuelve difícil.",
        },
        { type: "h2", text: "Invertir la dirección: arquitectura limpia" },
        {
          type: "p",
          text: "La arquitectura limpia, la hexagonal (puertos y adaptadores) y la de cebolla comparten una idea: el **dominio está en el centro y no depende de nada externo**. Todas las dependencias del código fuente apuntan hacia dentro. A esto se le llama la **regla de dependencias**.",
        },
        {
          type: "code",
          lang: "text",
          code: `+--------------------------------------------------+
|  Infraestructura: Express, Postgres, Stripe, SMTP |
|   +------------------------------------------+   |
|   |  Adaptadores: controladores, repositorios |   |
|   |   +----------------------------------+   |   |
|   |   |  Casos de uso (aplicación)       |   |   |
|   |   |   +--------------------------+   |   |   |
|   |   |   |  Dominio: entidades,     |   |   |   |
|   |   |   |  reglas de negocio       |   |   |   |
|   |   |   +--------------------------+   |   |   |
|   |   +----------------------------------+   |   |
|   +------------------------------------------+   |
+--------------------------------------------------+
        Las dependencias apuntan hacia el centro`,
        },
        { type: "h2", text: "Puertos y adaptadores en la práctica" },
        {
          type: "p",
          text: "Un **puerto** es una interfaz definida por el núcleo que expresa lo que necesita (guardar un pedido, cobrar un importe). Un **adaptador** es la implementación concreta que vive en la periferia (un repositorio en Postgres, un cliente de Stripe).",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// dominio/pedido.ts
export class Pedido {
  constructor(readonly id: string, private estado: "borrador" | "confirmado") {}
  confirmar() {
    if (this.estado !== "borrador") throw new Error("El pedido ya está confirmado");
    this.estado = "confirmado";
  }
}

// aplicacion/puertos.ts
export interface RepositorioPedidos {
  buscar(id: string): Promise<Pedido | null>;
  guardar(pedido: Pedido): Promise<void>;
}

// aplicacion/confirmar-pedido.ts
export class ConfirmarPedido {
  constructor(private readonly pedidos: RepositorioPedidos) {}
  async ejecutar(id: string) {
    const pedido = await this.pedidos.buscar(id);
    if (!pedido) throw new Error("Pedido no encontrado");
    pedido.confirmar();
    await this.pedidos.guardar(pedido);
  }
}

// infraestructura/repositorio-pedidos-postgres.ts
// export class RepositorioPedidosPostgres implements RepositorioPedidos { ... }`,
          caption: "El caso de uso no sabe si los pedidos viven en Postgres, en memoria o en una API.",
        },
        {
          type: "p",
          text: "El cableado ocurre en un único punto, la **raíz de composición** (normalmente el arranque de la aplicación), donde instancias los adaptadores reales y los inyectas en los casos de uso. En los tests, inyectas un repositorio en memoria y pruebas la lógica en milisegundos.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Organiza las carpetas por funcionalidad (`pedidos/`, `usuarios/`) y, dentro de cada una, por capa. Es más fácil encontrar todo lo relacionado con pedidos que saltar entre carpetas globales de controladores y servicios.",
        },
        { type: "h2", text: "El coste de la pureza" },
        {
          type: "p",
          text: "Separar dominio e infraestructura implica mapear entre modelos y escribir más interfaces. Para una aplicación CRUD con poca lógica de negocio, ese coste puede no compensar. Para un dominio rico, como facturación, logística o seguros, donde las reglas cambian a menudo, es una inversión que se recupera rápido.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si tu entidad de dominio importa el ORM o el framework web, la regla de dependencias está rota. Es la señal más fácil de detectar en una revisión de código.",
        },
      ],
      keyTakeaways: [
        "Una arquitectura es un conjunto de reglas sobre qué código puede depender de qué otro.",
        "La arquitectura limpia pone el dominio en el centro: las dependencias apuntan hacia dentro.",
        "Los puertos los define el núcleo; los adaptadores los implementa la infraestructura.",
        "La raíz de composición cablea todo en un único lugar y facilita los tests.",
      ],
    },
    {
      slug: "patrones-de-diseno-que-si-vas-a-usar",
      title: "Patrones de diseño que sí vas a usar",
      summary:
        "Strategy, Adapter, Decorator, Observer, Factory y Repository: los patrones de diseño más útiles en el día a día, con ejemplos claros.",
      skillId: "arquitectura",
      level: "intermedio",
      minutes: 14,
      blocks: [
        {
          type: "p",
          text: "El catálogo clásico de patrones de diseño tiene veintitrés entradas, y muchas nacieron para resolver limitaciones de lenguajes de los años noventa. En TypeScript moderno, con funciones de primera clase y tipos estructurales, varios se reducen a unas pocas líneas. Aquí tienes los que vas a encontrar y usar de verdad, y cómo reconocer cuándo los necesitas.",
        },
        { type: "h2", text: "Strategy" },
        {
          type: "p",
          text: "Encapsula una familia de algoritmos intercambiables detrás de una misma interfaz. Lo necesitas cuando ves condicionales que eligen entre variantes de un comportamiento: cálculo de descuentos, algoritmos de ordenación, proveedores de pago. En TypeScript, a menudo basta con pasar una función.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `type Descuento = (subtotal: number) => number;

const sinDescuento: Descuento = (s) => s;
const porcentaje = (pct: number): Descuento => (s) => s * (1 - pct / 100);
const fijo = (monto: number): Descuento => (s) => Math.max(0, s - monto);

function totalConDescuento(subtotal: number, descuento: Descuento) {
  return descuento(subtotal);
}

totalConDescuento(100, porcentaje(15)); // 85`,
          caption: "Strategy con funciones: sin clases ni jerarquías.",
        },
        { type: "h2", text: "Adapter" },
        {
          type: "p",
          text: "Convierte la interfaz de un componente en la que tu código espera. Es el pegamento entre tu dominio y librerías de terceros. Si envuelves el SDK de un proveedor de pagos en una clase que implementa tu interfaz `PasarelaPago`, cambiar de proveedor afecta a un fichero, no a cincuenta. Es exactamente el adaptador de la arquitectura hexagonal.",
        },
        { type: "h2", text: "Decorator" },
        {
          type: "p",
          text: "Añade comportamiento a un objeto envolviéndolo con otro que implementa la misma interfaz. Es ideal para preocupaciones transversales como caché, reintentos, logging o métricas, sin ensuciar la lógica original.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `interface RepositorioProductos {
  buscar(id: string): Promise<Producto | null>;
}

class RepositorioConCache implements RepositorioProductos {
  private cache = new Map<string, Producto | null>();

  constructor(private readonly interno: RepositorioProductos) {}

  async buscar(id: string) {
    if (this.cache.has(id)) return this.cache.get(id) ?? null;
    const producto = await this.interno.buscar(id);
    this.cache.set(id, producto);
    return producto;
  }
}`,
          caption: "Un decorador que añade caché sin modificar el repositorio original.",
        },
        { type: "h2", text: "Observer y eventos" },
        {
          type: "p",
          text: "Permite que un objeto notifique a varios interesados cuando algo ocurre, sin conocerlos. Lo usas cada vez que escribes `addEventListener` o te suscribes a un `EventEmitter`. A escala de sistema, el mismo principio da lugar a la arquitectura dirigida por eventos: el módulo de pedidos publica `PedidoConfirmado` y facturación, inventario y email reaccionan por separado.",
        },
        { type: "h2", text: "Factory" },
        {
          type: "p",
          text: "Centraliza la creación de objetos cuando esta es compleja o depende de configuración. Una función `crearNotificador(config)` que devuelve un `NotificadorSmtp` o un `NotificadorConsola` según el entorno evita que esa decisión se repita por todo el código.",
        },
        { type: "h2", text: "Repository" },
        {
          type: "p",
          text: "Ofrece una interfaz con aspecto de colección para acceder a entidades de dominio, ocultando cómo se almacenan. Métodos como `buscarPorEmail` o `guardar` expresan intención de negocio, mientras que el SQL o el ORM quedan encerrados en la implementación.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Otros patrones que verás con frecuencia: **Builder** para construir objetos con muchos parámetros opcionales, **Middleware** o cadena de responsabilidad en frameworks HTTP y **Singleton**, que en la práctica se sustituye por un módulo que exporta una instancia.",
        },
        { type: "h2", text: "Cómo usar los patrones bien" },
        {
          type: "list",
          items: [
            "Parte del problema, no del patrón. Si no identificas la fuerza que lo motiva, no lo uses.",
            "Los nombres de patrones son vocabulario compartido: decir «es un decorador» ahorra un párrafo en una revisión.",
            "Prefiere la versión más simple que tu lenguaje permita: una función antes que una jerarquía de clases.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un `FabricaAbstractaDeEstrategiasDeNotificacion` con una única implementación es un síntoma de patrones aplicados por anticipado. El código simple y directo también es buen diseño.",
        },
      ],
      keyTakeaways: [
        "Strategy y Factory gestionan variantes de comportamiento y de creación.",
        "Adapter aísla tu código de librerías externas; Decorator añade comportamiento sin modificarlo.",
        "Observer desacopla quien emite un evento de quienes reaccionan.",
        "Repository expresa el acceso a datos en lenguaje de dominio.",
        "Aplica un patrón cuando reconozcas el problema que resuelve, no antes.",
      ],
    },
    {
      slug: "monolito-vs-microservicios",
      title: "Monolito vs microservicios",
      summary:
        "Ventajas y costes reales de monolitos, monolitos modulares y microservicios, y cómo decidir qué arquitectura necesita tu equipo.",
      skillId: "arquitectura",
      level: "avanzado",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "Pocas decisiones de arquitectura generan tanto debate como esta. Y pocas se toman tan a menudo por los motivos equivocados: porque lo hace una gran empresa tecnológica o porque suena moderno. La pregunta correcta no es cuál es mejor, sino qué problemas tienes hoy y cuáles estás dispuesto a asumir.",
        },
        { type: "h2", text: "El monolito" },
        {
          type: "p",
          text: "Un monolito es una aplicación que se despliega como una sola unidad. Todo el código comparte proceso y, normalmente, base de datos. Tiene ventajas enormes que se subestiman:",
        },
        {
          type: "list",
          items: [
            "Una llamada entre módulos es una llamada a función: rápida, tipada y sin fallos de red.",
            "Las transacciones de base de datos garantizan consistencia entre módulos sin esfuerzo.",
            "Un solo pipeline, un solo despliegue, un solo sitio donde buscar logs.",
            "Refactorizar a través de módulos es trivial con las herramientas del editor.",
          ],
        },
        {
          type: "p",
          text: "Sus problemas aparecen con el tamaño: builds y tests lentos, equipos que se bloquean entre sí en cada despliegue y, sobre todo, la tentación de que cualquier módulo acceda a los datos de cualquier otro, hasta convertir el código en una gran bola de barro.",
        },
        { type: "h2", text: "Microservicios" },
        {
          type: "p",
          text: "Una arquitectura de microservicios divide el sistema en servicios pequeños, desplegables de forma independiente, cada uno con su propia base de datos y alineado con una capacidad de negocio. Lo que realmente compras es **autonomía**: cada equipo puede desplegar, escalar y elegir tecnología sin coordinarse con los demás.",
        },
        {
          type: "p",
          text: "El precio es alto. Pasas a tener un **sistema distribuido**, con todo lo que implica:",
        },
        {
          type: "list",
          items: [
            "La red falla, tiene latencia y entrega mensajes duplicados o desordenados.",
            "Ya no hay transacciones entre servicios: necesitas patrones como sagas y consistencia eventual.",
            "Depurar requiere trazas distribuidas; desplegar requiere orquestación, descubrimiento de servicios y mucha automatización.",
            "Cambiar un contrato entre servicios exige versionado y coordinación.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un monolito distribuido es lo peor de ambos mundos: servicios separados que deben desplegarse juntos porque comparten base de datos o se llaman en cadenas síncronas. Si no puedes desplegar un servicio solo, no tienes microservicios.",
        },
        { type: "h2", text: "El punto intermedio: el monolito modular" },
        {
          type: "p",
          text: "Un monolito modular se despliega como una unidad, pero internamente está dividido en módulos con fronteras estrictas: cada uno expone una interfaz pública, es dueño de sus tablas y no accede a los datos de los demás. Obtienes buena parte de la claridad de los microservicios sin la complejidad operativa.",
        },
        {
          type: "code",
          lang: "text",
          code: `src/
  pedidos/
    api.ts          <- lo único que otros módulos pueden importar
    dominio/
    infraestructura/
  facturacion/
    api.ts
    ...
  inventario/
    api.ts
    ...`,
          caption: "Fronteras explícitas: un linter puede prohibir importar fuera de api.ts.",
        },
        {
          type: "p",
          text: "Si algún día un módulo necesita escalar aparte o un equipo necesita autonomía total, extraerlo como servicio es mucho más sencillo porque las fronteras ya existen.",
        },
        { type: "h2", text: "Cómo decidir" },
        {
          type: "list",
          items: [
            "**Tamaño del equipo:** con uno o dos equipos, el coste de coordinación de un monolito es bajo. Los microservicios suelen justificarse cuando varios equipos se bloquean entre sí.",
            "**Conocimiento del dominio:** dibujar fronteras de servicio antes de entender el dominio garantiza fronteras equivocadas, y moverlas entre servicios es caro.",
            "**Necesidades de escala diferenciadas:** si una parte tiene una carga cien veces mayor que el resto, separarla puede tener sentido.",
            "**Madurez operativa:** sin CI/CD sólido, observabilidad y automatización de infraestructura, los microservicios multiplican los problemas.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Empieza con un monolito modular bien estructurado y extrae servicios cuando tengas un motivo concreto y medible. Es reversible; empezar con veinte microservicios casi nunca lo es.",
        },
      ],
      keyTakeaways: [
        "El monolito es simple de operar y consistente; su riesgo es el acoplamiento interno.",
        "Los microservicios compran autonomía de equipos a cambio de la complejidad de un sistema distribuido.",
        "Un monolito modular ofrece fronteras claras sin coste operativo extra.",
        "Decide según tamaño de equipo, conocimiento del dominio, escala y madurez operativa.",
      ],
    },
  ],
};

export default track;
