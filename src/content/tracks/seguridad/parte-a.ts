import type { Lesson } from "../../types";

/**
 * Parte A del temario guiado de Seguridad de aplicaciones: "Primeros pasos", "Cuando los datos se vuelven órdenes"
 * y el inicio de "Quién eres: autenticación". Ver docs/LESSON_GUIDE.md y docs/curriculum/seguridad.md.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Primeros pasos ─────────────────────────────
  {
    slug: "seguridad-por-que-importa",
    title: "Por qué la seguridad es tu problema",
    summary: "Qué es una vulnerabilidad, quién ataca apps comunes (casi siempre bots) y qué protege la seguridad: confidencialidad, integridad y disponibilidad.",
    skillId: "seguridad",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué es una vulnerabilidad, quién ataca apps comunes y qué protege la seguridad (confidencialidad, integridad y disponibilidad).",
    blocks: [
      {
        type: "p",
        text: "Imagina que armaste una tienda online pequeña para una panadería de tu barrio. Tiene pocos clientes y piensas: «¿quién va a querer atacar esto?». Es la idea más común entre quienes empiezan, y también la más peligrosa.",
      },
      {
        type: "p",
        text: "La mayoría de los ataques no los hace una persona que eligió tu tienda. Los hacen **programas automáticos** que recorren internet día y noche probando los mismos trucos en millones de sitios. No buscan a la panadería: buscan cualquier puerta abierta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en alguien que camina por un estacionamiento probando la manija de todos los autos. No le importa de quién es el auto: entra en el que quedó sin llave. Los bots hacen lo mismo con las apps. Tu trabajo es no ser el auto abierto.",
      },
      {
        type: "term",
        term: "Vulnerabilidad",
        definition: "un error en el diseño, el código o la configuración de una app que permite a alguien hacer algo que no debería: ver datos ajenos, cambiar precios, entrar sin contraseña.",
      },
      {
        type: "term",
        term: "Atacante",
        definition: "quien intenta aprovechar una vulnerabilidad. Puede ser un bot automático, un usuario curioso de tu propia app o, más raro, alguien que te eligió a propósito.",
      },
      { type: "h2", text: "Qué protege la seguridad" },
      {
        type: "p",
        text: "Cuando hablamos de «hacer segura una app» buscamos tres cosas. Los equipos de seguridad las llaman la **tríada CIA**, por sus iniciales en inglés, pero la idea es simple:",
      },
      {
        type: "list",
        items: [
          "**Confidencialidad:** cada persona ve solo lo que le corresponde. Que nadie lea los pedidos ni las tarjetas de otros.",
          "**Integridad:** los datos no se cambian sin permiso. Que nadie pueda poner un pastel a 1 peso.",
          "**Disponibilidad:** la app funciona cuando la necesitan. Que nadie pueda tirarla abajo el día de más ventas.",
        ],
      },
      {
        type: "check",
        question: "Un cliente descubre que cambiando un número en la dirección web puede ver los pedidos de otros clientes, con nombres y direcciones. ¿Qué se rompió?",
        options: [
          "La disponibilidad, porque la app no funciona como debería con esa dirección.",
          "La confidencialidad, porque alguien ve datos que no le corresponden.",
          "La integridad, porque los pedidos de otros clientes cambiaron al verlos.",
        ],
        answer: 1,
        explanation: "Nadie modificó nada ni la app se cayó: el problema es que alguien ve información ajena. Eso es confidencialidad. Este error es tan común que tiene su propia lección más adelante.",
      },
      { type: "h2", text: "Por qué te toca a ti, que programas" },
      {
        type: "p",
        text: "Podrías pensar que la seguridad es trabajo de un equipo especial. En la práctica, casi todas las vulnerabilidades nacen en decisiones de todos los días: cómo armas una consulta, dónde guardas una clave, qué devuelve un mensaje de error.",
      },
      {
        type: "p",
        text: "Arreglar un problema mientras escribes el código cuesta minutos. Arreglarlo después de que alguien lo aprovechó cuesta mucho más: datos de clientes expuestos, avisos obligatorios, confianza perdida y, a veces, multas.",
      },
      {
        type: "term",
        term: "Superficie de ataque",
        definition: "todos los lugares por donde alguien de afuera puede interactuar con tu app: formularios, direcciones web, archivos que se suben, la API, el panel de administración.",
      },
      {
        type: "try",
        prompt: "Haz una lista rápida de la superficie de ataque de la tienda de la panadería: ¿por qué lugares puede entrar información desde afuera?",
        answer: "Algunos ejemplos: el formulario de registro e inicio de sesión, el buscador de productos, el carrito y el checkout, el formulario de contacto, la subida de una foto de perfil, el panel de administración y cualquier API que use la app del celular. Cada uno es un lugar donde alguien puede enviar datos inesperados.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: pensar que, si nadie conoce la dirección del panel de administración, está protegido. Los bots prueban direcciones comunes como `/admin` todo el tiempo. Esconder algo no es protegerlo.",
      },
      {
        type: "check",
        question: "Tu app recién lanzada tiene 30 usuarios. En los registros ves miles de intentos de inicio de sesión desde direcciones de todo el mundo. ¿Qué es lo más probable?",
        options: [
          "Que alguien eligió atacar tu app en particular, porque sabe que es nueva y todavía no tiene defensas.",
          "Que bots automáticos están probando contraseñas en todos los sitios que encuentran, incluido el tuyo.",
          "Que tus 30 usuarios olvidaron su contraseña y están probando todas las que recuerdan desde varios lugares.",
        ],
        answer: 1,
        explanation: "Los bots no necesitan saber quién eres: prueban de forma masiva. Por eso una app chica necesita las mismas defensas básicas que una grande.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Casi todos los ataques empiezan igual: alguien envía datos que tu app no esperaba. En la próxima lección vas a ver la regla más importante de toda la ruta y cómo aplicarla en tu código.",
      },
    ],
    keyTakeaways: [
      "Una vulnerabilidad es un error de diseño, código o configuración que permite hacer algo indebido.",
      "La mayoría de los ataques son automáticos y masivos: una app chica también es un blanco.",
      "La seguridad protege confidencialidad, integridad y disponibilidad.",
      "Esconder algo no es protegerlo: la superficie de ataque es todo lo que llega desde afuera.",
    ],
  },
  {
    slug: "seguridad-nunca-confies-en-la-entrada",
    title: "Nunca confíes en lo que llega de afuera",
    summary: "La regla de oro de la seguridad: todo lo que envía el cliente puede estar manipulado. Cómo validar en el servidor con un esquema.",
    skillId: "seguridad",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "validar en el servidor los datos de una petición con un esquema y decidir qué datos nunca deben venir del cliente.",
    blocks: [
      {
        type: "p",
        text: "En la tienda de la panadería, el formulario de compra solo permite elegir entre 1 y 10 unidades. Un día ves un pedido de −5 panes, con un total negativo. ¿Cómo pasó, si el formulario no lo permite?",
      },
      {
        type: "p",
        text: "Pasó porque el formulario vive en el navegador del cliente, y el navegador es **suyo**. Cualquiera puede abrir las herramientas de desarrollo, cambiar el formulario o directamente enviar la petición con un programa, sin usar tu página.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cajero de banco que recibe un papel donde el cliente escribió «mi saldo es un millón». El cajero no le cree: revisa el sistema del banco. Tu servidor tiene que ser ese cajero. Lo que dice el cliente es un pedido, nunca un hecho.",
      },
      {
        type: "term",
        term: "Cliente",
        definition: "el programa que usa la persona para hablar con tu app: el navegador, una app de celular o cualquier herramienta que envíe peticiones. Está fuera de tu control.",
      },
      {
        type: "term",
        term: "Validación",
        definition: "revisar que un dato tenga la forma y los valores esperados (tipo, largo, rango, formato) antes de usarlo. Si no cumple, se rechaza.",
      },
      { type: "h2", text: "La validación que cuenta es la del servidor" },
      {
        type: "p",
        text: "Validar en el navegador está bien para la experiencia: avisa rápido que falta un dato. Pero no protege nada, porque se puede saltar. La validación de seguridad siempre ocurre en el servidor, en cada petición.",
      },
      {
        type: "diagram",
        caption: "La validación del navegador ayuda al usuario honesto; la del servidor es la que frena al que hace trampa.",
        layout: "flow",
        nodes: [
          { label: "Navegador", sub: "validación de comodidad" },
          { label: "Internet", sub: "cualquiera puede enviar datos" },
          { label: "Servidor valida", sub: "rechaza lo inválido", highlight: true },
          { label: "Lógica y base de datos", sub: "solo datos válidos" },
        ],
      },
      {
        type: "p",
        text: "«Lo que llega de afuera» es mucho más que los formularios: parámetros de la dirección web, cabeceras, cookies, archivos subidos y hasta respuestas de servicios de terceros. Todo eso se trata como sospechoso hasta validarlo.",
      },
      {
        type: "check",
        question: "Tu formulario de registro ya revisa en el navegador que la edad sea un número entre 18 y 120. ¿Hace falta revisarlo también en el servidor?",
        options: [
          "No, el navegador ya lo revisó y repetirlo en el servidor sería trabajo duplicado.",
          "Sí, porque alguien puede enviar la petición directamente, sin pasar por tu formulario.",
          "Solo si la app maneja dinero o datos de salud; en el resto de los casos alcanza con el navegador.",
        ],
        answer: 1,
        explanation: "La revisión del navegador se salta en segundos. La del servidor es la única que no depende de la buena fe del cliente, así que siempre hace falta.",
      },
      { type: "h2", text: "Validar con un esquema" },
      {
        type: "p",
        text: "En lugar de escribir muchos `if` a mano, se describe la forma esperada de los datos con un **esquema** y una biblioteca hace la revisión. En JavaScript y TypeScript, una muy usada es Zod. Este ejemplo es una ruta de Express que recibe un pedido:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { z } from "zod";

const Pedido = z.object({
  productoId: z.uuid(),
  cantidad: z.number().int().min(1).max(10),
});

app.post("/pedidos", async (req, res) => {
  const resultado = Pedido.safeParse(req.body);
  if (!resultado.success) {
    return res.status(400).json({ error: "Datos inválidos" });
  }
  const producto = await db.productos.buscar(resultado.data.productoId);
  // el precio sale de tu base de datos, nunca de la petición
});`,
        caption: "El esquema dice qué se acepta; todo lo demás se rechaza con un 400.",
      },
      {
        type: "p",
        text: "`z.object` describe el pedido: un `productoId` con formato de identificador y una `cantidad` entera entre 1 y 10. `safeParse` revisa `req.body` y devuelve si salió bien. Si no, respondes `400` (petición inválida) sin tocar la base de datos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: recibir el precio, el descuento o el rol del usuario desde el cliente. Si un dato decide cuánto se cobra o qué puede hacer alguien, sale de tu servidor. El cliente solo dice qué quiere; tu servidor decide cuánto cuesta.",
      },
      {
        type: "try",
        prompt: "Una app de delivery recibe en el checkout: `restauranteId`, `platos`, `direccion`, `costoEnvio` y `esUsuarioPremium`. ¿Qué campos no deberían venir del cliente?",
        answer: "`costoEnvio` y `esUsuarioPremium`. El costo de envío lo calcula el servidor según la dirección y el restaurante, y si alguien es premium se consulta en tu base de datos. Si los aceptas del cliente, cualquiera puede ponerse envío gratis o hacerse premium.",
      },
      {
        type: "check",
        question: "Un esquema acepta `cantidad` como número entre 1 y 10. Llega `{ \"cantidad\": 3, \"esAdmin\": true }`. ¿Qué conviene que pase con `esAdmin`?",
        options: [
          "Guardarlo junto con el pedido, por si sirve después para algún reporte del equipo.",
          "Ignorarlo o rechazar la petición: si no está en el esquema, no se usa.",
          "Usarlo solo si el usuario ya inició sesión, porque entonces ya sabemos quién es.",
        ],
        answer: 1,
        explanation: "Lo que no está en el esquema no debe llegar a tu lógica. Zod, por defecto, descarta las claves desconocidas al devolver `data`. Guardar campos extra sin revisar es una puerta para que alguien se dé permisos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Validar es la primera capa. Antes de ver los ataques uno por uno, conviene tener un mapa: la lista que usa la industria para ordenar los riesgos más comunes de las apps web.",
      },
    ],
    keyTakeaways: [
      "El cliente está fuera de tu control: todo lo que envía puede estar manipulado.",
      "La validación de seguridad ocurre en el servidor, en cada petición; la del navegador es solo comodidad.",
      "Un esquema describe qué datos se aceptan y rechaza todo lo demás.",
      "Precios, roles y permisos salen del servidor, nunca de la petición.",
    ],
  },
  {
    slug: "seguridad-owasp-top-10",
    title: "El mapa: OWASP Top 10",
    summary: "La lista que usa la industria para ordenar los riesgos más comunes de las apps web, edición 2025, y dónde se trata cada uno en esta ruta.",
    skillId: "seguridad",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "ubicar un problema de seguridad dentro de las categorías del OWASP Top 10:2025 y saber en qué lección de esta ruta se trata.",
    blocks: [
      {
        type: "p",
        text: "Hay cientos de tipos de vulnerabilidades con nombres raros. Si intentas aprenderlas todas a la vez, te abrumas. La buena noticia: unas pocas categorías explican la mayoría de los problemas reales, y alguien ya se tomó el trabajo de ordenarlas.",
      },
      {
        type: "term",
        term: "OWASP",
        definition: "una fundación sin fines de lucro y una comunidad abierta que publica guías y herramientas gratuitas para hacer software más seguro.",
      },
      {
        type: "term",
        term: "OWASP Top 10",
        definition: "la lista de las diez categorías de riesgo más importantes en aplicaciones web, armada con datos de vulnerabilidades reales y opiniones de la comunidad. Se actualiza cada pocos años.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la lista de las causas más comunes de accidentes de tránsito. No cubre todo lo que puede pasar en una ruta, pero si respetas los semáforos, no usas el celular y no excedes la velocidad, evitas la mayoría. El Top 10 es eso para las apps web.",
      },
      { type: "h2", text: "Las diez categorías de 2025" },
      {
        type: "p",
        text: "La edición vigente se publicó a fines de 2025. Los nombres en inglés son los que vas a ver en informes y entrevistas; aquí van con su traducción y la lección de esta ruta donde se trabajan:",
      },
      {
        type: "compare",
        caption: "OWASP Top 10:2025 y dónde lo ves en esta ruta",
        columns: ["Qué significa", "Dónde se ve"],
        rows: [
          { label: "A01 Broken Access Control", values: ["Control de acceso roto: alguien ve o hace lo que no debe (incluye SSRF)", "Control de acceso, SSRF"] },
          { label: "A02 Security Misconfiguration", values: ["Configuración insegura: modo de depuración, claves por defecto", "Configuración segura"] },
          { label: "A03 Software Supply Chain Failures", values: ["Fallos en la cadena de suministro: dependencias y herramientas comprometidas", "Dependencias"] },
          { label: "A04 Cryptographic Failures", values: ["Fallos criptográficos: datos sin cifrar o mal cifrados", "HTTPS y cifrado, contraseñas"] },
          { label: "A05 Injection", values: ["Inyección: datos que se ejecutan como órdenes (SQL, XSS, comandos)", "Inyección SQL, XSS, comandos"] },
          { label: "A06 Insecure Design", values: ["Diseño inseguro: el problema está en la idea, no en el código", "Modelado de amenazas"] },
          { label: "A07 Authentication Failures", values: ["Fallos de autenticación: contraseñas, sesiones, MFA", "Módulo «Quién eres»"] },
          { label: "A08 Software or Data Integrity Failures", values: ["Fallos de integridad: código o datos que no se verifican", "Dependencias, pruebas"] },
          { label: "A09 Security Logging & Alerting Failures", values: ["No registrar ni alertar: ataques que nadie nota", "Logs y alertas"] },
          { label: "A10 Mishandling of Exceptional Conditions", values: ["Errores mal manejados: fallas que dejan todo abierto", "Configuración y errores"] },
        ],
      },
      {
        type: "check",
        question: "Una app muestra, ante un error, toda la traza interna con rutas de archivos y la versión de la base de datos. ¿En qué categorías encaja mejor?",
        options: [
          "Inyección (A05), porque la traza muestra partes de las consultas a la base de datos.",
          "Configuración insegura y errores mal manejados (A02 y A10).",
          "Fallos de autenticación (A07), porque cualquiera puede ver el error sin haber iniciado sesión.",
        ],
        answer: 1,
        explanation: "Nadie inyectó nada ni hay un problema de contraseñas: la app está configurada para mostrar detalles internos y maneja mal sus errores. Esa información le ahorra trabajo a un atacante.",
      },
      { type: "h2", text: "Cómo usar el mapa" },
      {
        type: "p",
        text: "El Top 10 no es una lista para memorizar en orden. Sirve para tres cosas: tener un vocabulario común con tu equipo, revisar una funcionalidad nueva preguntando «¿cuál de estas podría aparecer aquí?» y priorizar qué aprender primero.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Los nombres y el orden cambian entre ediciones. En 2021, por ejemplo, SSRF era una categoría propia y en 2025 pasó a formar parte del control de acceso roto. Las ideas de fondo se mantienen: por eso esta ruta se organiza por conceptos, no por números.",
      },
      {
        type: "try",
        prompt: "Tu equipo va a sumar una función para que los usuarios suban su foto de perfil desde una dirección web («pega el enlace de tu foto»). Mira la tabla: ¿qué dos categorías te preocuparían primero?",
        answer: "Control de acceso roto, porque incluye SSRF: tu servidor descargaría cualquier dirección que le pasen, incluso direcciones internas. Y configuración insegura o errores mal manejados, si al fallar la descarga devuelves detalles internos. También podrías pensar en inyección si el nombre del archivo se usa sin validar.",
      },
      {
        type: "check",
        question: "Una compañera dice: «Ya cubrimos todo el Top 10, así que la app es segura». ¿Qué le responderías?",
        options: [
          "Que tiene razón: el Top 10 incluye todos los riesgos posibles, por eso se actualiza cada pocos años.",
          "Que es un muy buen piso, pero no una lista completa: puede haber riesgos propios de su app que no estén.",
          "Que el Top 10 solo sirve para auditores y certificaciones, no para quienes programan día a día.",
        ],
        answer: 1,
        explanation: "El Top 10 junta los riesgos más frecuentes, no todos. Una app de pagos o de salud tiene riesgos propios que se descubren pensando en su diseño, algo que verás al final de la ruta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Empezamos por la categoría que mejor muestra la regla de la lección anterior: la inyección, donde un dato de afuera termina ejecutándose como una orden. Su versión más famosa es la inyección SQL.",
      },
    ],
    keyTakeaways: [
      "OWASP es una comunidad abierta que publica guías y herramientas de seguridad gratuitas.",
      "El Top 10:2025 agrupa los riesgos más frecuentes de las apps web en diez categorías.",
      "Sirve como vocabulario común y como lista para revisar funcionalidades nuevas.",
      "Es un piso, no un techo: cada app puede tener riesgos propios.",
    ],
  },
  // ───────────────────────────── Cuando los datos se vuelven órdenes ─────────────────────────────
  {
    slug: "seguridad-inyeccion-sql",
    title: "Inyección SQL y consultas parametrizadas",
    summary: "Cómo un texto escrito en un formulario puede cambiar una consulta a tu base de datos, y cómo las consultas parametrizadas lo evitan.",
    skillId: "seguridad",
    level: "principiante",
    minutes: 8,
    module: "Cuando los datos se vuelven órdenes",
    objective: "detectar una consulta vulnerable a inyección SQL y reescribirla con parámetros.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda tiene un buscador de pedidos por email. El código arma la consulta juntando textos: el comienzo de la consulta, lo que escribió el usuario y unas comillas al final. Funciona perfecto con emails normales. Ahora alguien escribe esto en el buscador: `' OR '1'='1`.",
      },
      {
        type: "p",
        text: "La consulta resultante ya no dice «busca los pedidos de este email», sino «busca los pedidos donde el email sea vacío **o donde 1 sea igual a 1**». Como 1 siempre es igual a 1, la base de datos devuelve los pedidos de todos los clientes.",
      },
      {
        type: "term",
        term: "SQL",
        definition: "el lenguaje con el que una app le pide cosas a una base de datos relacional: buscar, guardar, cambiar o borrar filas.",
      },
      {
        type: "term",
        term: "Inyección SQL",
        definition: "un ataque en el que el texto que envía alguien se mezcla con tu consulta y la base de datos lo interpreta como parte de la orden, no como un dato.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina que dictas una carta a una secretaria que escribe todo lo que escucha. Le dices: «Escribe: estimado, y el nombre que diga el cliente». El cliente dice: «Juan. Y además, transfiérele mil pesos». Si la secretaria no distingue dónde termina el nombre, la carta incluye una orden nueva.",
      },
      { type: "h2", text: "Dónde está el error" },
      {
        type: "p",
        text: "El problema no es el usuario malicioso: es mezclar **código** (la consulta) con **datos** (lo que escribió alguien) en un mismo texto. Una vez mezclados, la base de datos no tiene forma de saber qué parte escribiste tú y qué parte vino de afuera.",
      },
      {
        type: "code",
        lang: "python",
        code: `# Vulnerable: el email se pega dentro del texto de la consulta
cursor.execute("SELECT * FROM pedidos WHERE email = '" + email + "'")

# Seguro: la consulta y el dato viajan por separado
cursor.execute("SELECT * FROM pedidos WHERE email = %s", (email,))`,
        caption: "En la versión segura, `%s` es un lugar reservado: el driver envía el email solo como dato.",
      },
      {
        type: "term",
        term: "Consulta parametrizada",
        definition: "una consulta con lugares reservados (como `%s`, `?` o `$1`) donde van los datos. La base de datos recibe la orden y los datos por separado, así que un dato nunca se ejecuta.",
      },
      {
        type: "p",
        text: "En la segunda línea, el texto de la consulta nunca cambia. El email viaja aparte, en la tupla `(email,)`. Aunque alguien escriba `' OR '1'='1`, la base de datos busca un email que se llame literalmente así, y no encuentra nada.",
      },
      {
        type: "check",
        question: "¿Cuál de estas líneas en Node.js con la biblioteca `pg` es segura frente a inyección SQL?",
        options: [
          "db.query(\"SELECT * FROM productos WHERE nombre = '\" + nombre + \"'\")",
          "db.query(\"SELECT * FROM productos WHERE nombre = $1\", [nombre])",
          "db.query(\"SELECT * FROM productos WHERE nombre = '\" + nombre.trim() + \"'\")",
        ],
        answer: 1,
        explanation: "Solo la segunda separa la consulta del dato con el lugar reservado `$1`. Quitar espacios con `trim()` no cambia nada: el texto del usuario sigue pegado dentro de la consulta.",
      },
      { type: "h2", text: "En el día a día" },
      {
        type: "list",
        items: [
          "Usa siempre parámetros. Los ORM, como Prisma, Django ORM o SQLAlchemy, los usan por ti mientras no escribas SQL a mano pegando textos.",
          "Cuidado con las «salidas de emergencia» de los ORM para SQL crudo: ahí vuelves a ser responsable.",
          "Los nombres de tabla o columna no se pueden parametrizar: si dependen del usuario, elige de una lista fija de opciones permitidas.",
          "Da a la app un usuario de base de datos con permisos mínimos: si algo falla, el daño es menor.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: intentar «limpiar» el texto quitando comillas o palabras como `DROP`. Siempre hay otra forma de escribir lo mismo. La defensa correcta no es filtrar: es no mezclar nunca datos con código.",
      },
      {
        type: "try",
        prompt: "Tu app permite ordenar productos por precio o por nombre, y recibe `?orden=precio`. Un compañero escribe `\"... ORDER BY \" + orden`. Como los nombres de columna no se parametrizan, ¿cómo lo harías seguro?",
        answer: "Con una lista de opciones permitidas: por ejemplo, un objeto que traduce `precio` a la columna `precio` y `nombre` a la columna `nombre`. Si `orden` no está en la lista, usas un valor por defecto o respondes 400. Así el texto del usuario nunca llega a la consulta: solo elige entre opciones que escribiste tú.",
      },
      {
        type: "p",
        text: "La misma idea vale para bases de datos que no usan SQL, como MongoDB: si el usuario puede enviar un objeto donde esperabas un texto, puede colar un operador de consulta. Validar el tipo con un esquema, como viste antes, cierra esa puerta.",
      },
      {
        type: "check",
        question: "Tu app usa un ORM, pero para un buscador avanzado un compañero usa la función de SQL crudo del ORM y pega ahí el texto que escribió el usuario. ¿Está protegido por usar un ORM?",
        options: [
          "Sí: todo lo que pasa por un ORM queda protegido automáticamente, incluso cuando usas su propia función de SQL crudo.",
          "No: al pegar el texto en SQL crudo vuelve a mezclar datos con código. Debe usar los parámetros de esa función.",
          "Sí, siempre que la base de datos sea PostgreSQL, que escapa por su cuenta los textos que llegan del ORM.",
        ],
        answer: 1,
        explanation: "El ORM te protege cuando arma la consulta por ti. En SQL crudo, la responsabilidad vuelve a ser tuya: casi todas esas funciones aceptan parámetros, y hay que usarlos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La inyección no pasa solo en la base de datos. En la próxima lección vas a ver qué ocurre cuando el texto de un usuario termina ejecutándose en el navegador de otra persona.",
      },
    ],
    keyTakeaways: [
      "La inyección SQL ocurre cuando un dato de afuera se mezcla con el texto de una consulta.",
      "Las consultas parametrizadas envían la orden y los datos por separado: el dato nunca se ejecuta.",
      "Filtrar comillas o palabras no es una defensa; separar código de datos sí.",
      "Lo que no se puede parametrizar, como columnas, se elige de una lista fija de opciones.",
    ],
  },
  {
    slug: "seguridad-xss",
    title: "XSS: cuando tu página ejecuta código ajeno",
    summary: "Cómo un comentario puede ejecutar JavaScript en el navegador de otros usuarios, y cómo mostrar texto del usuario sin ese riesgo.",
    skillId: "seguridad",
    level: "principiante",
    minutes: 8,
    module: "Cuando los datos se vuelven órdenes",
    objective: "explicar cómo un comentario puede ejecutar código en el navegador de otra persona y mostrar texto del usuario sin ese riesgo.",
    blocks: [
      {
        type: "p",
        text: "La tienda de la panadería ahora permite dejar reseñas. Una persona escribe como reseña un pedazo de HTML con una etiqueta de imagen rota y un código que se ejecuta cuando la imagen falla. Tu página muestra la reseña tal cual. Cada cliente que abre el producto ejecuta ese código sin saberlo.",
      },
      {
        type: "p",
        text: "Ese código corre dentro de tu página, con los mismos permisos que tu propio JavaScript: puede leer lo que se ve en pantalla, enviar peticiones en nombre del usuario o mostrar un formulario falso pidiendo la tarjeta.",
      },
      {
        type: "term",
        term: "XSS (cross-site scripting)",
        definition: "un ataque en el que alguien logra que tu página ejecute su JavaScript en el navegador de otros usuarios, normalmente colando código en un texto que la página muestra.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cartelera de un club donde cualquiera pega avisos. Un aviso normal se lee. Un aviso con XSS es como uno que, al leerlo, hace que el lector entregue sus llaves sin darse cuenta. El problema no es el aviso: es que la cartelera lo «obedece» en lugar de solo mostrarlo.",
      },
      { type: "h2", text: "Mostrar texto, no interpretarlo" },
      {
        type: "p",
        text: "Es la misma idea de la inyección SQL: un dato termina tratado como código. Aquí el «código» es HTML y JavaScript. La defensa es asegurarte de que el navegador muestre el texto del usuario como texto, letra por letra, sin interpretarlo.",
      },
      {
        type: "term",
        term: "Escapar",
        definition: "convertir los caracteres especiales de un texto, como `<` o `\"`, en una forma que el navegador muestra tal cual en lugar de interpretarla como HTML.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `const resena = obtenerResenaDelServidor();

// Peligroso: el texto se interpreta como HTML
caja.innerHTML = resena.texto;

// Seguro: el texto se muestra tal cual, sin interpretar
caja.textContent = resena.texto;`,
        caption: "`textContent` nunca crea etiquetas: un `<img>` se ve como texto en pantalla.",
      },
      {
        type: "p",
        text: "Con `innerHTML`, el navegador lee el texto como HTML y crea las etiquetas que encuentre. Con `textContent`, el texto se muestra exactamente como se escribió. La reseña maliciosa se vería como un montón de símbolos raros, sin ejecutar nada.",
      },
      {
        type: "check",
        question: "Una página de un banco muestra «Hola, NOMBRE» usando `innerHTML` con el nombre que el usuario guardó en su perfil. ¿Cuál es el riesgo?",
        options: [
          "Ninguno, porque cada usuario solo ve su propio nombre y nadie se atacaría a sí mismo desde su perfil.",
          "Si otros ven ese nombre, como en una transferencia, alguien puede guardar código como nombre y ejecutarlo en su navegador.",
          "Que el nombre se vea con otra tipografía o con etiquetas raras si la persona usa acentos o eñes.",
        ],
        answer: 1,
        explanation: "Los datos de un usuario suelen terminar en pantallas de otros: el destinatario de una transferencia, un panel de soporte. Si ahí se usa `innerHTML`, el código guardado se ejecuta en un navegador ajeno.",
      },
      { type: "h2", text: "Los frameworks te protegen… casi siempre" },
      {
        type: "p",
        text: "React, Vue, Angular, Svelte y las plantillas de Django o Laravel escapan el texto por defecto. Si en React escribes `<p>{resena.texto}</p>`, el contenido se muestra como texto. El peligro aparece cuando usas las «salidas de emergencia» que desactivan esa protección:",
      },
      {
        type: "list",
        items: [
          "`dangerouslySetInnerHTML` en React o `v-html` en Vue.",
          "Filtros como `|safe` en Django o `{!! !!}` en Laravel.",
          "Enlaces cuyo destino escribe el usuario: una dirección que empieza con `javascript:` ejecuta código al hacer clic.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si de verdad necesitas mostrar HTML de usuarios, como un editor de texto con negritas, no lo filtres a mano. Pásalo antes por una biblioteca probada que limpie el HTML, como DOMPurify, y deja solo las etiquetas que necesitas.",
      },
      {
        type: "try",
        prompt: "Tu app permite que cada usuario ponga «mi sitio web» en su perfil y lo muestra como enlace. ¿Qué validarías antes de guardar esa dirección?",
        answer: "Que empiece con `https://` (o `http://`). Así descartas direcciones como `javascript:...`, que ejecutan código al hacer clic. Conviene validarlo en el servidor con un esquema, y usar el `URL` del lenguaje para revisar el protocolo en lugar de buscar textos a mano.",
      },
      {
        type: "check",
        question: "Un compañero propone quitar las palabras `<script>` de las reseñas antes de guardarlas. ¿Alcanza?",
        options: [
          "Sí, porque el código siempre va dentro de `<script>`, y sin esa etiqueta el navegador no ejecuta nada.",
          "No: hay muchas formas de ejecutar código sin `<script>`, como atributos de imágenes. Lo correcto es escapar al mostrar.",
          "Sí, si además se pasa todo a minúsculas, para que no se escape una variante como `<SCRIPT>`.",
        ],
        answer: 1,
        explanation: "Las listas de palabras prohibidas siempre se pueden esquivar, como viste con la imagen rota del inicio. Escapar al mostrar funciona para cualquier texto, sin adivinar qué trucos existen.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya viste inyección en la base de datos y en el navegador. Queda un lugar más: el propio servidor, cuando tu app ejecuta programas del sistema o abre archivos con nombres que vienen de afuera.",
      },
    ],
    keyTakeaways: [
      "XSS es lograr que tu página ejecute JavaScript ajeno en el navegador de otros usuarios.",
      "La defensa es mostrar el texto como texto: escapar al mostrar, por ejemplo con `textContent`.",
      "Los frameworks escapan por defecto; el riesgo está en sus salidas de emergencia.",
      "Si necesitas HTML de usuarios, límpialo con una biblioteca probada, no a mano.",
    ],
  },
  {
    slug: "seguridad-comandos-y-rutas-de-archivos",
    title: "Comandos del sistema y rutas de archivos",
    summary: "Cómo evitar que un dato de afuera ejecute comandos en tu servidor o abra archivos fuera de su carpeta: sin shell y con rutas verificadas.",
    skillId: "seguridad",
    level: "intermedio",
    minutes: 8,
    module: "Cuando los datos se vuelven órdenes",
    objective: "ejecutar un programa externo sin pasar por la shell y aceptar nombres de archivo sin permitir que se salgan de su carpeta.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo arma un panel interno para revisar si un servidor responde. Tiene un campo «dirección» y el código ejecuta el programa `ping` con lo que escribas. Alguien escribe `ejemplo.com; cat /etc/passwd` y en pantalla aparece el contenido de un archivo del sistema.",
      },
      {
        type: "term",
        term: "Shell",
        definition: "el programa que interpreta comandos de texto en un sistema operativo, como Bash. Entiende símbolos especiales: `;` separa comandos, `|` conecta uno con otro.",
      },
      {
        type: "p",
        text: "El código armaba un único texto, `\"ping -c 1 \" + direccion`, y se lo pasaba a la shell. La shell vio un `;` y entendió «haz esto y después esto otro». Otra vez el mismo patrón: un dato mezclado con una orden.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como darle a un mensajero una nota escrita a mano para que la lea en voz alta en una oficina. Si el cliente agregó una línea al final, el mensajero también la lee. Si en cambio le das un formulario con casillas fijas, el cliente solo puede completar su casilla.",
      },
      { type: "h2", text: "Ejecutar programas sin shell" },
      {
        type: "p",
        text: "La primera pregunta es si hace falta un programa externo: muchas veces el lenguaje ya tiene una biblioteca para lo mismo. Si hace falta, ejecútalo **sin shell**, pasando el programa y cada argumento por separado, como casillas de un formulario.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `import { execFile } from "node:child_process";

// Peligroso: exec("ping -c 1 " + direccion) pasa todo por la shell

const HOST_VALIDO = /^[a-z0-9.-]{1,253}$/i;

function hacerPing(direccion, alTerminar) {
  if (!HOST_VALIDO.test(direccion) || direccion.startsWith("-")) {
    throw new Error("Dirección inválida");
  }
  // Sin shell: cada argumento viaja separado; un ; es solo un carácter más
  execFile("ping", ["-c", "1", direccion], alTerminar);
}`,
        caption: "`execFile` no usa shell, y la validación evita que el dato se haga pasar por una opción.",
      },
      {
        type: "p",
        text: "`execFile` recibe el nombre del programa y una lista de argumentos. Como no hay shell, el `;` no significa nada especial. La validación agrega otra capa: solo letras, números, puntos y guiones, y nada que empiece con `-`, para que el dato no se confunda con una opción de `ping`.",
      },
      {
        type: "check",
        question: "En Python, ¿cuál de estas formas de ejecutar un programa con un nombre de archivo que vino del usuario es la más segura?",
        options: [
          "subprocess.run(\"wc -l \" + nombre, shell=True)",
          "subprocess.run([\"wc\", \"-l\", nombre])",
          "os.system(\"wc -l \" + nombre)",
        ],
        answer: 1,
        explanation: "Pasar una lista sin `shell=True` ejecuta el programa directamente, con cada argumento separado. Las otras dos arman un texto que interpreta la shell, igual que el ejemplo del `ping`.",
      },
      { type: "h2", text: "Rutas que se escapan de su carpeta" },
      {
        type: "p",
        text: "Un problema parecido aparece al abrir archivos. Tu app descarga facturas con `/descargas?archivo=factura-15.pdf` y lee el archivo de la carpeta `facturas`. Alguien pide `archivo=../../config/.env` y recibe las claves de tu servidor.",
      },
      {
        type: "term",
        term: "Path traversal (recorrido de rutas)",
        definition: "un ataque que usa `../` (subir una carpeta) en un nombre de archivo para salir de la carpeta permitida y leer o escribir archivos de otro lugar.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `import path from "node:path";

const BASE = path.resolve("facturas");

function rutaSegura(nombre) {
  const ruta = path.resolve(BASE, nombre);
  // Si después de resolver no sigue dentro de BASE, se rechaza
  if (!ruta.startsWith(BASE + path.sep)) {
    throw new Error("Ruta no permitida");
  }
  return ruta;
}`,
        caption: "Primero se calcula la ruta final real; después se comprueba que siga dentro de la carpeta.",
      },
      {
        type: "p",
        text: "`path.resolve` convierte la ruta en absoluta y resuelve los `../`. Si el resultado ya no empieza con la carpeta `facturas`, alguien intentó salir. Mejor todavía: no uses el nombre que envía el usuario y busca el archivo por un identificador guardado en tu base de datos.",
      },
      {
        type: "check",
        question: "¿Cuál de estos nombres rechazaría la función `rutaSegura`?",
        options: [
          "`factura-15.pdf`",
          "`2026/factura-3.pdf`",
          "`../../config/.env`",
        ],
        answer: 2,
        explanation: "Los dos primeros, una vez resueltos, siguen dentro de la carpeta `facturas`. El tercero sube dos carpetas y termina afuera, así que la comprobación con `startsWith` lo rechaza.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: borrar los `../` del texto y darlo por resuelto. Existen variantes codificadas que el filtro no ve. Compara siempre la ruta final ya resuelta, y recuerda que además hay que verificar que esa factura pertenezca a quien la pide.",
      },
      {
        type: "try",
        prompt: "Tu app guarda las fotos que suben los usuarios con el nombre original del archivo. ¿Qué problemas ves y cómo los evitarías?",
        answer: "El nombre puede traer `../` para escribir fuera de la carpeta, pisar archivos de otros usuarios o tener una extensión peligrosa. Lo más seguro: generar tú el nombre (por ejemplo, un identificador aleatorio), guardar el nombre original solo como dato en la base, validar el tipo y el tamaño del archivo, y guardarlo en una carpeta o almacenamiento que no ejecute código.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto cierras el módulo de inyecciones: separar datos de órdenes en la base, el navegador y el sistema. Ahora pasas a otra pregunta fundamental: cómo sabe tu app quién es cada persona, empezando por guardar contraseñas.",
      },
    ],
    keyTakeaways: [
      "Pasar texto armado a la shell permite que un `;` o un `|` agreguen comandos.",
      "Ejecuta programas sin shell, con cada argumento separado, y valida los datos igual.",
      "Para archivos, resuelve la ruta final y comprueba que siga dentro de la carpeta permitida.",
      "Mejor aún: genera tú los nombres y busca archivos por identificadores de tu base de datos.",
    ],
  },
  // ───────────────────────────── Quién eres: autenticación ─────────────────────────────
  {
    slug: "seguridad-guardar-contrasenas",
    title: "Cómo guardar contraseñas",
    summary: "Por qué las contraseñas no se guardan ni en texto plano ni cifradas, sino como hash lento con sal, y cómo hacerlo con Argon2id.",
    skillId: "seguridad",
    level: "principiante",
    minutes: 8,
    module: "Quién eres: autenticación",
    objective: "explicar por qué una contraseña se guarda como hash lento con sal y usar Argon2id para registrar y verificar usuarios.",
    blocks: [
      {
        type: "p",
        text: "Supón lo peor: alguien logra copiar la base de datos de tu tienda. Si las contraseñas están ahí tal cual, no solo entra a tu app: muchas personas usan la misma contraseña en su correo y su banco. Tu filtración se vuelve la filtración de ellas.",
      },
      {
        type: "p",
        text: "Antes de seguir, dos palabras que se confunden todo el tiempo y que vas a usar en todo este módulo:",
      },
      {
        type: "term",
        term: "Autenticación",
        definition: "comprobar quién eres. Responde «¿eres quien dices ser?», por ejemplo con una contraseña.",
      },
      {
        type: "term",
        term: "Autorización",
        definition: "decidir qué puedes hacer una vez que se sabe quién eres. Responde «¿tienes permiso para esto?». La verás en el próximo módulo.",
      },
      { type: "h2", text: "Ni texto plano ni cifrado: un hash" },
      {
        type: "p",
        text: "Cifrar las contraseñas parece buena idea, pero tiene un problema: lo que se cifra se puede descifrar con la clave, y si roban la base, suelen robar la clave también. Para verificar una contraseña no necesitas recuperarla. Te alcanza con una huella.",
      },
      {
        type: "term",
        term: "Hash",
        definition: "el resultado de pasar un texto por una función que lo convierte en una huella de largo fijo. La misma entrada siempre da la misma huella, pero de la huella no se puede volver al texto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las huellas dactilares. Con la huella de alguien puedes comprobar si una persona es esa persona, pero no puedes reconstruir a la persona a partir de la huella. Tu app guarda la huella de la contraseña y, al iniciar sesión, compara huellas.",
      },
      {
        type: "p",
        text: "Pero no sirve cualquier hash. Funciones como MD5 o SHA-256 son **rápidas**: una computadora prueba miles de millones por segundo. Un atacante con la base robada prueba contraseñas comunes hasta que una huella coincide. Para contraseñas necesitas lo contrario: un hash **lento a propósito**.",
      },
      {
        type: "check",
        question: "Un compañero guarda las contraseñas con SHA-256 y dice que «como es irreversible, es seguro». ¿Qué le falta?",
        options: [
          "Nada: si es irreversible, nadie puede averiguar las contraseñas aunque se lleve la base de datos completa.",
          "SHA-256 es tan rápido que un atacante puede probar millones de contraseñas comunes por segundo hasta dar con ellas.",
          "Debería cifrar las contraseñas además de calcular el hash, y guardar la clave de cifrado en el mismo servidor que la base.",
        ],
        answer: 1,
        explanation: "Irreversible no significa imposible de adivinar. El atacante no invierte el hash: prueba contraseñas y compara. Un hash rápido hace que probar sea baratísimo; uno lento lo vuelve muy caro.",
      },
      { type: "h2", text: "La sal y los algoritmos correctos" },
      {
        type: "p",
        text: "Si dos personas usan `superman123`, sus huellas serían iguales, y alguien podría tener tablas ya calculadas con las huellas de contraseñas comunes. La solución es agregar una **sal**: un valor aleatorio distinto por usuario que se mezcla con la contraseña antes de calcular el hash.",
      },
      {
        type: "list",
        items: [
          "**Argon2id:** la opción recomendada hoy para proyectos nuevos.",
          "**bcrypt** o **scrypt:** opciones probadas, muy comunes en proyectos existentes.",
          "Todas generan la sal y la guardan dentro del mismo resultado, junto con sus parámetros.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `import argon2 from "argon2";

// Registro: se guarda solo el hash (ya incluye la sal y los parámetros)
export async function registrar(email: string, password: string) {
  const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
  await db.usuarios.crear({ email, passwordHash });
}

// Inicio de sesión: la biblioteca rehace el cálculo y compara
export async function verificarCredenciales(email: string, password: string) {
  const usuario = await db.usuarios.buscarPorEmail(email);
  if (!usuario) return null;
  const ok = await argon2.verify(usuario.passwordHash, password);
  return ok ? usuario : null;
}`,
        caption: "La biblioteca se ocupa de la sal y de comparar de forma segura.",
      },
      {
        type: "p",
        text: "`argon2.hash` genera la sal, calcula el hash lento y devuelve un texto que lo incluye todo. Ese texto es lo único que guardas. `argon2.verify` toma la contraseña que escribió la persona, rehace el cálculo con la misma sal y te dice si coincide.",
      },
      {
        type: "check",
        question: "Ana y Bruno eligen la misma contraseña y tu app usa Argon2id. ¿Qué ves en la columna `passwordHash`?",
        options: [
          "Dos textos idénticos, porque la contraseña es la misma.",
          "Dos textos distintos, porque cada uno tiene su propia sal aleatoria.",
          "La contraseña de los dos, porque Argon2id la guarda para poder compararla.",
        ],
        answer: 1,
        explanation: "La sal es distinta para cada usuario, así que el resultado también. Así un atacante no puede ver quiénes comparten contraseña ni usar tablas de huellas ya calculadas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca escribas tu propio sistema de hash ni compares huellas con `==` a mano. Usa la función `verify` de la biblioteca. Y nunca guardes la contraseña en otro lado «por las dudas»: ni en logs ni en correos de bienvenida.",
      },
      {
        type: "try",
        prompt: "Un usuario pide «recordar mi contraseña» y tu soporte quiere enviársela por email. Con lo que viste, ¿por qué es imposible y qué ofrecerías en su lugar?",
        answer: "Porque guardas solo el hash, y del hash no se puede volver a la contraseña. Eso es justamente lo correcto. En su lugar ofreces un flujo de recuperación: un enlace de un solo uso, que vence en poco tiempo, para que la persona elija una contraseña nueva. Si una app puede enviarte tu contraseña, la está guardando mal.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Guardar bien las contraseñas protege a tus usuarios si te roban la base. Pero también hay que impedir que alguien las adivine probando desde afuera. De eso se trata la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Autenticación es comprobar quién eres; autorización, decidir qué puedes hacer.",
      "Las contraseñas se guardan como hash, nunca en texto plano ni cifradas de forma reversible.",
      "Para contraseñas se usa un hash lento con sal: Argon2id, bcrypt o scrypt.",
      "Usa la función de verificación de la biblioteca y nunca guardes la contraseña en otro lado.",
    ],
  },
];

export default lessons;
