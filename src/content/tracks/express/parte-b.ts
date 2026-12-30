import type { Lesson } from "../../types";

/** Express (formato guiado): lecciones 9–16. Ver docs/curriculum/express.md */
const lessons: Lesson[] = [
  {
    slug: "express-validar-datos-con-esquemas",
    title: "Validar lo que entra con un esquema",
    summary: "Valida body, query y params con un esquema de Zod dentro de un middleware reutilizable, y evita que un campo de más te convierta en admin.",
    skillId: "express",
    level: "principiante",
    minutes: 9,
    module: "Middleware: el corazón de Express",
    objective: "validar `body`, `query` y `params` con un middleware reutilizable y evitar la asignación masiva.",
    blocks: [
      {
        type: "p",
        text: "Tu ruta de pedidos espera una cantidad entre 1 y 50. Un día llega `{ \"cantidad\": \"muchas\" }`, otro día `{ \"cantidad\": -3 }` y otro un campo `notas` con dos megas de texto. Todo lo que entra a tu API viene de afuera y puede traer cualquier cosa. La regla de oro: **validar en la puerta**.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control de equipaje de un avión. Se revisa una vez, en la entrada, con reglas claras: tamaño, peso, objetos prohibidos. Una vez adentro, nadie vuelve a revisar tu valija en cada asiento. Validar en la frontera deja al resto de tu código trabajar tranquilo.",
      },
      {
        type: "term",
        term: "Esquema",
        definition: "una descripción de la forma que deben tener los datos: qué campos hay, de qué tipo es cada uno y qué límites tiene. Una librería lo usa para revisar datos reales.",
      },
      { type: "h2", text: "Un esquema con Zod" },
      {
        type: "p",
        text: "Validar a mano con `if` termina en código repetido y siempre falta algún caso. Librerías como **Zod**, Valibot o Ajv te dejan describir los datos y te dicen exactamente qué falló. Instala Zod con `npm install zod` y describe el pedido:",
      },
      {
        type: "code",
        lang: "js",
        code: `import { z } from "zod";

export const crearPedido = {
  body: z.object({
    productoId: z.number().int().positive(),
    cantidad: z.number().int().min(1).max(50),
    notas: z.string().max(500).optional(),
  }),
};
export const listarPedidos = {
  query: z.object({
    pagina: z.coerce.number().int().min(1).default(1), // convierte "2" en 2
    estado: z.enum(["pendiente", "enviado", "entregado"]).optional(),
  }),
};`,
        caption: "`z.coerce` convierte texto en número antes de validar: ideal para `query` y `params`.",
      },
      {
        type: "check",
        question: "Con el esquema de `listarPedidos`, llega `?pagina=abc`. ¿Qué pasa?",
        options: [
          "`pagina` queda en 1, el valor por defecto, porque el esquema descarta lo que no entiende.",
          "La validación falla: `\"abc\"` no se puede convertir en un entero mayor o igual a 1.",
          "`pagina` queda como el texto `\"abc\"`.",
        ],
        answer: 1,
        explanation: "El valor por defecto solo se usa si la clave **falta**. Si llega algo que no se puede convertir, el esquema lo rechaza y tú respondes 400 con el detalle del campo.",
      },
      { type: "h2", text: "Un middleware que valida todo" },
      {
        type: "code",
        lang: "js",
        code: `export const validar = (esquemas) => (req, res, next) => {
  const validado = {};
  const detalles = [];
  for (const parte of ["params", "query", "body"]) {
    if (!esquemas[parte]) continue;
    const r = esquemas[parte].safeParse(req[parte] ?? {});
    if (r.success) validado[parte] = r.data;
    else detalles.push(...r.error.issues.map((i) => ({ campo: [parte, ...i.path].join("."), mensaje: i.message })));
  }
  if (detalles.length) return res.status(400).json({ error: { code: "VALIDACION", detalles } });
  res.locals.validado = validado;
  next();
};`,
        caption: "Una fábrica: recibe los esquemas y devuelve el middleware.",
      },
      {
        type: "p",
        text: "`safeParse` revisa los datos sin lanzar errores: devuelve `success` y los datos limpios, o la lista de problemas. El middleware junta todos los problemas, responde 400 con cada campo que falló y, si todo está bien, guarda lo validado en `res.locals.validado`. Se usa así: `router.post(\"/\", validar(crearPedido), crear)`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En Express 5, `req.query` es de solo lectura: asignarle los datos validados no funciona. Por eso el middleware los guarda en `res.locals`. Si ves código como `req.query = resultado`, viene de Express 4.",
      },
      { type: "h2", text: "El campo que no pediste" },
      {
        type: "term",
        term: "Asignación masiva",
        definition: "el error de guardar en la base de datos todo lo que mandó el cliente, tal cual. Si manda un campo que no esperabas, como `rol`, también se guarda.",
      },
      {
        type: "p",
        text: "Imagina `usuarios.actualizar(id, req.body)` en la ruta de editar perfil. Alguien agrega `\"rol\": \"admin\"` al cuerpo y se convierte en administrador. Los esquemas de objeto de Zod **descartan por defecto los campos desconocidos**: si trabajas con `res.locals.validado.body` y nunca con `req.body`, ese campo extra desaparece.",
      },
      {
        type: "try",
        prompt: "Escribe el esquema del cuerpo para «editar perfil»: `nombre` (texto de 1 a 80 caracteres) y `telefono` (texto opcional de hasta 20). ¿Qué pasa si alguien manda además `rol: \"admin\"`?",
        answer: "`z.object({ nombre: z.string().min(1).max(80), telefono: z.string().max(20).optional() })`. El campo `rol` no está en el esquema, así que Zod lo descarta del resultado. Si prefieres rechazar la petición, usa `z.strictObject(...)`, que falla con campos desconocidos.",
      },
      {
        type: "p",
        text: "Sobre el código de error: una convención común es **400** cuando los datos están mal formados (tipos incorrectos, campos faltantes) y **422** cuando están bien formados pero rompen una regla del negocio (no hay stock). Lo importante es elegir una, documentarla y devolver siempre qué campo falló.",
      },
      {
        type: "check",
        question: "Tu ruta valida el cuerpo con un esquema, pero después hace `pedidos.crear(req.body)`. ¿Qué problema queda?",
        options: [
          "Ninguno: si pasó la validación, `req.body` ya quedó limpio y es seguro pasarlo tal cual al servicio.",
          "`req.body` sigue teniendo los campos extra que el esquema descartó; hay que usar el resultado validado.",
          "Que `req.body` queda vacío después de validar, porque el esquema consume los datos al leerlos y los descarta.",
        ],
        answer: 1,
        explanation: "Validar no cambia `req.body`: el resultado limpio es un objeto aparte. Si usas `req.body`, los campos extra vuelven a colarse. Trabaja siempre con `res.locals.validado`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya rechazas los datos malos. Pero también fallan cosas que no son culpa del cliente: la base de datos se cae, un servicio externo no responde. En el próximo módulo vas a atrapar todos esos errores en un solo lugar.",
      },
    ],
    keyTakeaways: [
      "Todo lo que entra a la API es no confiable: valida en la puerta, una sola vez.",
      "Un esquema describe los datos esperados; `safeParse` dice qué campo falló.",
      "Guarda lo validado en `res.locals`: en Express 5 `req.query` es de solo lectura.",
      "Trabaja con el resultado validado, nunca con `req.body`, para evitar la asignación masiva.",
    ],
    practice: ["express-middleware-de-validacion"],
  },
  {
    slug: "express-errores-async-y-manejador",
    title: "Cuando algo falla: errores async y el manejador de errores",
    summary: "Aprovecha que Express 5 atrapa los errores de funciones async, lanza errores con su código de estado y atrápalos todos en un middleware de errores.",
    skillId: "express",
    level: "intermedio",
    minutes: 9,
    module: "Errores y organización",
    objective: "lanzar errores con status desde cualquier ruta y atraparlos todos en un middleware de errores.",
    blocks: [
      {
        type: "p",
        text: "Tu ruta busca un pedido en la base de datos. Un martes por la noche la base no responde y la consulta lanza un error. ¿Qué recibe el cliente? Sin un plan, puede quedarse esperando, recibir una página con detalles internos o tumbar el proceso entero. Necesitas que todos los errores terminen en el mismo lugar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un hospital: cada sala atiende lo suyo, pero cuando pasa algo grave no improvisa, deriva a la guardia. La guardia tiene un protocolo único. En Express, las rutas son las salas y el **middleware de errores** es la guardia.",
      },
      { type: "h2", text: "Cómo llega un error a la guardia" },
      {
        type: "list",
        items: [
          "Un `throw` dentro de una ruta o middleware.",
          "Una función `async` cuya promesa termina en error, por ejemplo, un `await` a la base que falla.",
          "Una llamada explícita a `next(err)`, típica en código con callbacks.",
        ],
      },
      {
        type: "p",
        text: "En los tres casos, Express saltea todos los middleware normales y busca el siguiente **middleware de errores**. Lo reconoce porque declara exactamente cuatro parámetros: `(err, req, res, next)`. Express cuenta los parámetros, así que aunque no uses `next`, tienes que escribirlo.",
      },
      {
        type: "term",
        term: "Middleware de errores",
        definition: "un middleware con cuatro parámetros, `(err, req, res, next)`, que Express solo ejecuta cuando algo falló. Va al final, después de todas las rutas.",
      },
      {
        type: "check",
        question: "Escribes el manejador de errores como `app.use((err, req, res) => res.status(500).json({ error: \"Falló\" }))`. ¿Qué pasa cuando una ruta lanza un error?",
        options: [
          "Funciona igual: `next` no se usa adentro, así que Express detecta el manejador por su posición al final.",
          "Express no lo reconoce como manejador de errores porque tiene tres parámetros: lo trata como middleware común.",
          "Express lanza un error al arrancar, porque los manejadores necesitan exactamente cuatro nombres fijos.",
        ],
        answer: 1,
        explanation: "Con tres parámetros, Express cree que es un middleware normal (y que `err` es `req`). Tu error sigue de largo y lo atiende el manejador por defecto. Declara siempre los cuatro.",
      },
      { type: "h2", text: "Lo nuevo de Express 5: async sin miedo" },
      {
        type: "p",
        text: "En Express 4, un error dentro de una ruta `async` se perdía: la petición quedaba colgada y había que envolver cada ruta en `try/catch` o instalar `express-async-errors`. **Express 5 lo resuelve solo**: si la función de una ruta devuelve una promesa que falla, Express llama a `next(err)` por ti.",
      },
      {
        type: "code",
        lang: "js",
        code: `// src/comun/errores.js
export class HttpError extends Error {
  constructor(status, mensaje, { code, detalles, cause } = {}) {
    super(mensaje, { cause });
    this.status = status;   // 404, 409, 422…
    this.code = code;       // texto estable para que el cliente lo use
    this.detalles = detalles;
  }
}

router.get("/:id", async (req, res) => {
  const pedido = await pedidos.buscar(req.params.id); // si la base falla, Express 5 lo atrapa
  if (!pedido) throw new HttpError(404, "Pedido no encontrado", { code: "NOT_FOUND" });
  res.json(pedido);
});`,
        caption: "Sin `try/catch`: tanto el `throw` como el `await` que falla llegan al manejador.",
      },
      {
        type: "p",
        text: "La clase `HttpError` le agrega a un error común el código de estado que corresponde. Así una ruta puede decir «esto es un 404» con un `throw` y no tiene que armar la respuesta. Quien decide cómo se ve la respuesta es el manejador.",
      },
      {
        type: "code",
        lang: "js",
        code: `// Al final de app.js, después de todas las rutas
app.use((err, req, res, next) => {
  const status = Number.isInteger(err.status) && err.status >= 400 && err.status < 600 ? err.status : 500;
  if (status >= 500) console.error(err); // los 5xx se registran completos
  res.status(status).json({
    error: { code: err.code ?? "ERROR", mensaje: status < 500 ? err.message : "Error interno" },
  });
});`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Express 5 solo atrapa la promesa que **devuelve** la ruta. Un error dentro de un `setTimeout`, de un evento o de una promesa que lanzas sin `await` se escapa igual y puede tumbar el proceso. Haz `await` de todo lo que inicias dentro de una ruta.",
      },
      {
        type: "try",
        prompt: "Cada vez que falla el envío del email, esta ruta tumba el servidor: `router.post(\"/registro\", async (req, res) => { enviarBienvenida(req.body.email); res.sendStatus(201); })`. `enviarBienvenida` es async. ¿Por qué pasa y qué cambiarías?",
        answer: "La ruta responde 201, pero la promesa de `enviarBienvenida` falla sin que nadie la espere: Express no la ve y Node registra un rechazo sin manejar, que por defecto termina el proceso. Si el email es obligatorio, usa `await enviarBienvenida(...)` antes de responder. Si es secundario, atrapa su error: `enviarBienvenida(...).catch((e) => log.error(e))`.",
      },
      {
        type: "check",
        question: "En una ruta `async`, la consulta a la base lanza un error de conexión. Tienes un manejador de errores bien escrito y no usaste `try/catch`. ¿Qué recibe el cliente en Express 5?",
        options: [
          "Nada: la petición se queda colgada, porque Express 5 no captura los errores que lanzan las funciones `async`.",
          "Un 500 con el formato de tu manejador, porque Express 5 pasa la promesa rechazada a `next(err)`.",
          "Un 404, porque al fallar la consulta Express asume que no se encontró el pedido.",
        ],
        answer: 1,
        explanation: "El error de conexión no tiene `status`, así que el manejador lo trata como 500, lo registra y responde con un mensaje genérico. Eso que en Express 4 requería `try/catch`, en Express 5 es automático.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu manejador ya atrapa todo. Pero ¿qué debería ver el cliente? ¿Y el 404 de las rutas que no existen? En la próxima lección vas a diseñar respuestas de error que ayudan al frontend y no le regalan nada a un atacante.",
      },
    ],
    keyTakeaways: [
      "Los errores de todas las rutas deben terminar en un único middleware de errores.",
      "El middleware de errores declara cuatro parámetros y va después de todas las rutas.",
      "Express 5 pasa solo a `next(err)` las promesas rechazadas que devuelve una ruta.",
      "Un `HttpError` con `status` permite que la ruta lance y el manejador responda.",
    ],
    practice: ["express-ejecutor-de-middleware"],
  },
  {
    slug: "express-respuestas-de-error-consistentes",
    title: "Respuestas de error que ayudan (y no filtran nada)",
    summary: "Responde 404 y 5xx con un formato estable, separa lo que ve el cliente de lo que se registra y evita filtrar trazas en producción.",
    skillId: "express",
    level: "intermedio",
    minutes: 8,
    module: "Errores y organización",
    objective: "responder 404 y 5xx con un formato estable, sin filtrar trazas ni detalles internos.",
    blocks: [
      {
        type: "p",
        text: "El equipo de frontend se queja: a veces tu API responde `{ error: \"...\" }`, otras `{ message: \"...\" }`, otras una página HTML. Y un día alguien ve en la respuesta una consulta SQL completa con el nombre de tus tablas. Los errores también son parte de tu API, y necesitan diseño.",
      },
      {
        type: "term",
        term: "Traza (stack trace)",
        definition: "la lista de funciones y archivos por los que pasó el programa hasta el error. Es oro para quien depura y también para quien quiere atacar tu servidor.",
      },
      { type: "h2", text: "Qué ve el cliente y qué ves tú" },
      {
        type: "compare",
        caption: "Errores del cliente frente a errores del servidor",
        columns: ["4xx: culpa del cliente", "5xx: culpa del servidor"],
        rows: [
          { label: "Ejemplos", values: ["Datos inválidos, sin permiso, no existe", "Base caída, bug, servicio externo"] },
          { label: "Mensaje al cliente", values: ["El real: le ayuda a corregir", "Uno genérico: «Error interno»"] },
          { label: "En tus logs", values: ["Suele bastar contarlos", "Completo, con traza y contexto"] },
        ],
      },
      {
        type: "p",
        text: "La lógica: un 4xx lo provocó el cliente y el mensaje le sirve para arreglar la petición. Un 5xx es un problema tuyo, y su mensaje original puede incluir rutas de archivos, consultas o nombres de tablas. El cliente recibe un texto genérico con un id; tú buscas ese id en los logs.",
      },
      {
        type: "check",
        question: "La base de datos falla con el mensaje «relation pedidos_2026 does not exist». ¿Qué debería recibir el cliente?",
        options: [
          "Ese mensaje exacto, con el nombre de la tabla incluido, para que el cliente sepa qué pasó.",
          "Un 500 con «Error interno» y un id de petición; el mensaje real va solo a tus logs.",
          "Un 404, porque la tabla no existe y por lo tanto el recurso pedido tampoco.",
        ],
        answer: 1,
        explanation: "El mensaje revela el nombre de una tabla y que usas PostgreSQL. No ayuda al cliente y sí a un atacante. El id de petición permite que soporte encuentre el error exacto en los logs.",
      },
      { type: "h2", text: "El manejador completo" },
      {
        type: "code",
        lang: "js",
        code: `// 404: ninguna ruta coincidió
app.use((req, res) => {
  res.status(404).json({ error: { code: "NOT_FOUND", mensaje: \`No existe \${req.method} \${req.path}\` } });
});`,
      },
      {
        type: "code",
        lang: "js",
        code: `app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);         // ya se empezó a responder
  if (err.type === "entity.parse.failed") err = new HttpError(400, "JSON inválido", { code: "JSON_INVALIDO" });
  if (err.type === "entity.too.large") err = new HttpError(413, "Cuerpo demasiado grande", { code: "CUERPO_GRANDE" });

  const status = err.status >= 400 && err.status < 600 ? err.status : 500;
  if (status >= 500) req.log?.error({ err }, "error no controlado");
  res.status(status).json({ error: {
    code: err.code ?? (status >= 500 ? "INTERNAL" : "ERROR"),
    mensaje: status >= 500 ? "Error interno del servidor" : err.message,
    detalles: status < 500 ? err.detalles : undefined,
    requestId: req.id,
  } });
});`,
        caption: "Primero el 404, después los errores. Los dos van al final de la app.",
      },
      {
        type: "p",
        text: "Recorrido: el primer middleware no tiene `err` y atiende lo que ninguna ruta respondió. En el segundo, si la respuesta ya empezó, se lo deja a Express. Los errores del parser JSON traen un `type` y se traducen a 400 y 413. El `requestId` lo agrega un middleware de logs que verás en producción.",
      },
      {
        type: "term",
        term: "res.headersSent",
        definition: "vale `true` si la respuesta ya empezó a enviarse. En ese caso no puedes cambiar el código ni las cabeceras: solo queda cortar la conexión, y eso lo hace Express con `next(err)`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si no defines un manejador, Express usa el suyo: responde HTML y, si `NODE_ENV` no vale `production`, incluye la traza completa. Un servidor desplegado sin `NODE_ENV=production` y sin manejador propio le muestra tu código a cualquiera que provoque un error.",
      },
      { type: "h2", text: "Un formato estable" },
      {
        type: "list",
        items: [
          "Un `code` corto y estable (`NOT_FOUND`, `VALIDACION`) para que el frontend decida qué hacer sin leer textos.",
          "Un `mensaje` para personas y, en validación, la lista de campos que fallaron.",
          "Nada de 200 con `{ ok: false }`: los códigos de estado existen para que clientes y monitores entiendan qué pasó.",
        ],
      },
      {
        type: "p",
        text: "Si prefieres un estándar, existe **Problem Details** (RFC 9457), con campos como `type`, `title`, `status` y `detail` y el tipo `application/problem+json`. Lo importante no es cuál eliges, sino usar el mismo en toda la API.",
      },
      {
        type: "try",
        prompt: "Piensa en qué código y `code` devolverías en cada caso: el email ya está registrado; el token venció; el usuario no tiene permiso para borrar; la ruta `/api/v9/x` no existe.",
        answer: "Email repetido: 409 con `EMAIL_EN_USO` (conflicto con algo que ya existe). Token vencido: 401 con `TOKEN_VENCIDO`. Sin permiso: 403 con `SIN_PERMISO` (sabemos quién es, pero no puede). Ruta inexistente: 404 con `NOT_FOUND`.",
      },
      {
        type: "check",
        question: "El frontend muestra «Sesión vencida, vuelve a entrar» cuando el error es de token vencido. ¿Qué es lo más robusto para detectarlo?",
        options: [
          "Buscar la palabra «vencido» dentro de `mensaje`, que ya llega en español.",
          "Comparar el `code` estable, por ejemplo `TOKEN_VENCIDO`.",
          "Revisar si el código de estado es 4xx.",
        ],
        answer: 1,
        explanation: "Los mensajes cambian: alguien los corrige o los traduce y el frontend se rompe. Un `code` estable es un contrato. El 401 solo no alcanza para distinguir «vencido» de «token inválido».",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu `app.js` ya tiene middleware, rutas, 404 y errores. Con veinte recursos más, sería un archivo de mil líneas. En la próxima lección vas a dividirlo con `express.Router`.",
      },
    ],
    keyTakeaways: [
      "Los 4xx muestran su mensaje; los 5xx responden algo genérico y se registran completos.",
      "El 404 y el manejador de errores van al final, en ese orden.",
      "Si `res.headersSent` es `true`, delega en `next(err)`.",
      "Usa un formato de error único con un `code` estable y un id de petición.",
    ],
  },
  {
    slug: "express-routers",
    title: "Dividir la API con express.Router",
    summary: "Reparte las rutas en routers montados en prefijos, protégelos en bloque, anídalos con mergeParams y versiona la API con /api/v1.",
    skillId: "express",
    level: "intermedio",
    minutes: 8,
    module: "Errores y organización",
    objective: "repartir las rutas en routers montados en prefijos, anidarlos y versionar la API.",
    blocks: [
      {
        type: "p",
        text: "Tu API tiene pedidos, productos, usuarios y pagos, todo en un `app.js` de 900 líneas. Tres personas lo editan a la vez y cada semana hay conflictos en Git. Cada vez que agregas una ruta de pedidos, escribes de nuevo `/api/pedidos` al principio. Hace falta dividir.",
      },
      {
        type: "term",
        term: "Router",
        definition: "una mini aplicación de Express con sus propias rutas y middleware, que después montas en un prefijo de la app principal con `app.use`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un centro comercial. La entrada principal (la app) te dirige por pisos: «ropa, segundo piso». Dentro de cada piso (un router), las tiendas tienen sus propios números. El piso no necesita saber en qué edificio está, y puedes mudarlo sin cambiar sus tiendas.",
      },
      { type: "h2", text: "Tu primer router" },
      {
        type: "code",
        lang: "js",
        code: `// src/pedidos/pedidos.rutas.js
import { Router } from "express";

export const rutasPedidos = Router();

rutasPedidos.get("/", listarPedidos);       // GET  /api/v1/pedidos
rutasPedidos.post("/", crearPedido);        // POST /api/v1/pedidos
rutasPedidos.get("/:id", obtenerPedido);    // GET  /api/v1/pedidos/7

// src/app.js
app.use("/api/v1/pedidos", rutasPedidos);
app.use("/api/v1/productos", rutasProductos);`,
        caption: "Dentro del router, las rutas se escriben relativas al prefijo donde se monta.",
      },
      {
        type: "p",
        text: "`Router()` crea un router vacío y le agregas rutas igual que a `app`. Después lo montas con `app.use(prefijo, router)`. Dentro del router escribes `\"/\"` y `\"/:id\"`, sin repetir `/api/v1/pedidos`. Si mañana cambias el prefijo, tocas una sola línea.",
      },
      {
        type: "check",
        question: "Montaste `app.use(\"/api/v1/productos\", rutasProductos)` y dentro tienes `rutasProductos.get(\"/destacados\", ...)`. ¿Qué dirección responde esa ruta?",
        options: [
          "`GET /destacados`, la ruta tal como se escribió dentro del router",
          "`GET /api/v1/productos/destacados`: el prefijo se suma delante",
          "`GET /api/v1/destacados`, porque el router solo suma la versión",
        ],
        answer: 1,
        explanation: "La ruta del router se suma al prefijo donde se montó. Por eso el router no necesita conocer el prefijo y lo puedes mover sin cambiar sus rutas.",
      },
      { type: "h2", text: "Proteger un grupo entero" },
      {
        type: "p",
        text: "Los middleware que registras en un router solo se aplican a sus rutas. Eso es perfecto para proteger un área completa, como el panel de administración, sin repetir el control en cada ruta:",
      },
      {
        type: "code",
        lang: "js",
        code: `export const rutasAdmin = Router();
rutasAdmin.use(exigirSesion, exigirRol("admin")); // vale para todo lo de abajo

rutasAdmin.get("/ventas", verVentas);
rutasAdmin.delete("/usuarios/:id", borrarUsuario);

// Anidado: /pedidos/:pedidoId/lineas necesita leer pedidoId del padre
const rutasLineas = Router({ mergeParams: true });
rutasLineas.get("/", (req, res) => res.json(lineas.de(req.params.pedidoId)));
rutasPedidos.use("/:pedidoId/lineas", rutasLineas);`,
      },
      {
        type: "term",
        term: "mergeParams",
        definition: "una opción de `Router` que le permite a un router anidado leer los parámetros de la ruta donde se montó, como `pedidoId`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: crear el router anidado sin `{ mergeParams: true }` y encontrarte `req.params.pedidoId` en `undefined`. Por defecto, un router solo ve sus propios parámetros, no los del padre.",
      },
      { type: "h2", text: "Versionar la API" },
      {
        type: "p",
        text: "Las apps móviles viejas siguen usando tu API meses después de que publicas una versión nueva. Si cambias la forma de una respuesta, esas apps se rompen. Montar todo bajo `/api/v1` te da salida: el cambio incompatible va en `/api/v2` y la versión anterior sigue funcionando mientras los clientes actualizan.",
      },
      {
        type: "diagram",
        caption: "La app monta un router por versión, y cada versión monta un router por recurso.",
        layout: "nested",
        root: {
          label: "app",
          children: [
            { label: "/api/v1", children: [{ label: "/pedidos" }, { label: "/productos" }] },
            { label: "/api/v2", highlight: true, children: [{ label: "/pedidos", sub: "nueva forma de respuesta" }, { label: "/productos" }] },
          ],
        },
      },
      {
        type: "try",
        prompt: "Quieres que todas las rutas de `/api/v1/pedidos` exijan sesión, pero que `GET /api/v1/productos` sea pública. ¿Dónde pones `exigirSesion`?",
        answer: "En el montaje de pedidos: `app.use(\"/api/v1/pedidos\", exigirSesion, rutasPedidos)`, o dentro del router con `rutasPedidos.use(exigirSesion)`. No lo pongas en `app.use(\"/api/v1\", exigirSesion)`, porque protegería también los productos.",
      },
      {
        type: "check",
        question: "Necesitas cambiar `precio` de número a un objeto `{ monto, moneda }` en la respuesta de productos. Hay apps viejas instaladas que esperan un número. ¿Qué haces?",
        options: [
          "Cambias la respuesta en `/api/v1` y avisas a los usuarios que actualicen las apps esa misma semana.",
          "Creas `/api/v2/productos` con la forma nueva y mantienes `/api/v1` hasta que las apps viejas dejen de usarse.",
          "Mandas los dos formatos en el mismo campo, para que cada app tome el que entienda.",
        ],
        answer: 1,
        explanation: "Un cambio incompatible en la misma versión rompe a quien no actualizó. Con un router por versión, ambas conviven y retiras la vieja cuando ya nadie la usa.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Dividiste las rutas. Pero si cada ruta tiene adentro las reglas del negocio y las consultas a la base, los archivos siguen siendo enormes y difíciles de probar. En la próxima lección vas a separar el proyecto en capas.",
      },
    ],
    keyTakeaways: [
      "`express.Router` crea una mini app que montas en un prefijo con `app.use`.",
      "Las rutas de un router son relativas a su prefijo; los middleware del router valen solo para él.",
      "Un router anidado necesita `{ mergeParams: true }` para leer los parámetros del padre.",
      "Montar bajo `/api/v1` te permite publicar cambios incompatibles en `/api/v2`.",
    ],
  },
  {
    slug: "express-capas-e-inyeccion-de-dependencias",
    title: "Capas, carpetas e inyección de dependencias",
    summary: "Separa rutas, servicios y repositorios, organiza las carpetas por funcionalidad y ensambla todo en crearApp(deps), separada del servidor.",
    skillId: "express",
    level: "intermedio",
    minutes: 9,
    module: "Errores y organización",
    objective: "separar rutas, servicios y repositorios y ensamblarlos en `crearApp(deps)`.",
    blocks: [
      {
        type: "p",
        text: "La regla «un pedido no puede superar 50 unidades» está copiada en la ruta de la API, en el script que importa pedidos de un Excel y en el proceso que lee pedidos de una cola. Cambia a 100 y la actualizas en dos de los tres lugares. Además, para probar esa regla tienes que levantar el servidor y la base de datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. El mesero toma el pedido y lo traduce a la cocina; el cocinero sabe las recetas, pero no habla con los clientes; el encargado del depósito trae los ingredientes. Si el mesero cocinara y además fuera al depósito, cambiar un plato obligaría a reentrenar a todos.",
      },
      { type: "h2", text: "Tres capas" },
      {
        type: "diagram",
        caption: "Cada capa solo conoce a la de abajo. Las reglas del negocio no saben nada de HTTP.",
        layout: "flow",
        nodes: [
          { label: "Rutas", sub: "HTTP: lee, valida, responde" },
          { label: "Servicios", sub: "reglas del negocio", highlight: true },
          { label: "Repositorios", sub: "hablan con la base" },
          { label: "Base de datos" },
        ],
      },
      {
        type: "list",
        items: [
          "**Rutas**: traducen HTTP. Toman los datos validados, llaman al servicio y eligen el código de estado.",
          "**Servicios**: la lógica del negocio. No conocen `req` ni `res`: reciben datos simples y lanzan errores. Se pueden usar desde una cola o un script.",
          "**Repositorios**: las consultas a la base. Si cambias de librería de base de datos, solo cambia esta capa.",
        ],
      },
      {
        type: "term",
        term: "Servicio",
        definition: "un módulo con las reglas del negocio de un tema, como «crear un pedido verificando stock y límites». No sabe si lo llamó una API, un script o un test.",
      },
      {
        type: "check",
        question: "¿En qué capa va la regla «un cliente no puede tener más de 3 pedidos pendientes»?",
        options: [
          "En la ruta, porque es la primera que recibe el pedido y puede cortarlo antes que nadie.",
          "En el servicio, porque es una regla del negocio que vale venga de donde venga el pedido.",
          "En el repositorio, porque necesita consultar la base para contar los pedidos pendientes.",
        ],
        answer: 1,
        explanation: "La regla es del negocio y debe cumplirse también si el pedido llega por un script o una cola. El servicio pide al repositorio cuántos pendientes hay y decide; el repositorio solo ejecuta la consulta.",
      },
      { type: "h2", text: "Carpetas por funcionalidad" },
      {
        type: "code",
        lang: "text",
        code: `src/
  app.js               # crearApp(deps): middleware, routers, errores
  server.js            # configuración, conexión a la base y listen
  comun/               # errores.js, validar.js, autenticacion.js
  pedidos/
    pedidos.rutas.js
    pedidos.servicio.js
    pedidos.repo.js
    pedidos.esquemas.js
    pedidos.test.js
  usuarios/
    ...`,
        caption: "Todo lo de pedidos vive junto: cambiar pedidos es tocar una carpeta.",
      },
      {
        type: "p",
        text: "La alternativa clásica es por tipo técnico: `routes/`, `controllers/`, `models/`. Con pocas rutas da igual, pero cuando crece, un cambio en pedidos te obliga a saltar por cinco carpetas. Agrupar por funcionalidad escala mejor y facilita separar un módulo si algún día hace falta.",
      },
      { type: "h2", text: "Pasar las piezas en lugar de importarlas" },
      {
        type: "term",
        term: "Inyección de dependencias",
        definition: "en lugar de que cada módulo importe lo que usa, se lo pasas como argumento al crearlo. Así, en un test, puedes pasarle una base de datos falsa.",
      },
      {
        type: "code",
        lang: "js",
        code: `// src/app.js
export function crearApp({ db, reloj = () => new Date() }) {
  const app = express();
  app.use(express.json({ limit: "100kb" }));
  const repo = crearRepoPedidos(db);
  const servicio = crearServicioPedidos({ repo, reloj });
  app.use("/api/v1/pedidos", crearRutasPedidos({ servicio }));

  app.use(noEncontrado);
  app.use(manejarErrores);
  return app;                  // no llama a listen
}

// src/server.js
crearApp({ db: await conectarBase() }).listen(Number(process.env.PORT ?? 3000));`,
      },
      {
        type: "p",
        text: "Cada pieza es una función que recibe lo que necesita y devuelve un objeto. `crearApp` las ensambla y **no abre ningún puerto**: eso queda en `server.js`, junto con la configuración y la conexión a la base. Gracias a esa separación, un test puede crear la app con una base en memoria y un reloj fijo.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "No hace falta una librería de inyección de dependencias: funciones que reciben sus piezas alcanzan. Si tu equipo quiere más estructura impuesta, NestJS construye sobre Express con módulos y un contenedor de dependencias, pero la idea de fondo es esta misma.",
      },
      {
        type: "try",
        prompt: "El servicio de pedidos hace `if (new Date().getHours() >= 22) throw ...` para no aceptar pedidos de noche. ¿Cómo pruebas esa regla a las 10 de la mañana sin esperar por la noche?",
        answer: "Inyecta el reloj: `crearServicioPedidos({ repo, reloj })` y adentro usa `reloj().getHours()`. En el test pasas `reloj: () => new Date(\"2026-05-10T23:00:00\")` y compruebas que lanza el error. En producción usa el valor por defecto, `() => new Date()`.",
      },
      {
        type: "check",
        question: "¿Por qué conviene que `crearApp` no llame a `listen`?",
        options: [
          "Porque `listen` es lento y, si se llama al importar el archivo, demora el arranque de cada ruta.",
          "Porque así los tests crean la app con dependencias de prueba sin abrir un puerto, y `server.js` solo arranca.",
          "Porque Express 5 no permite llamar a `listen` dentro de una función y lanza un error al intentarlo.",
        ],
        answer: 1,
        explanation: "Separar construir de arrancar permite crear muchas apps de prueba en paralelo, cada una con su base falsa, sin pelear por puertos. Lo vas a aprovechar en la lección de testing con supertest.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con la estructura lista, falta un tipo de respuesta que casi toda API termina enviando: archivos. En la próxima lección vas a servir un frontend, mandar descargas sin agujeros de seguridad y montar una SPA junto a la API.",
      },
    ],
    keyTakeaways: [
      "Rutas traducen HTTP, servicios tienen las reglas del negocio, repositorios hablan con la base.",
      "Los servicios no conocen `req` ni `res`: así se reutilizan y se prueban sin HTTP.",
      "Organiza las carpetas por funcionalidad, no por tipo técnico.",
      "Pasa las dependencias como argumentos y deja `listen` fuera de `crearApp`.",
    ],
  },
  {
    slug: "express-archivos-estaticos-y-descargas",
    title: "Archivos estáticos, descargas y una SPA",
    summary: "Sirve un frontend con express.static y caché correcta, envía descargas con sendFile sin path traversal y monta el fallback de una SPA en Express 5.",
    skillId: "express",
    level: "intermedio",
    minutes: 9,
    module: "Errores y organización",
    objective: "servir un frontend con caché correcta, enviar descargas sin path traversal y montar el fallback de una SPA.",
    blocks: [
      {
        type: "p",
        text: "Tu API también tiene que entregar el frontend ya compilado, los PDF de las facturas y alguna imagen. Parece fácil: «devuelve el archivo que me pidan». Pero si alguien pide `/facturas/../../.env`, ¿le devuelves tus contraseñas? Y si cachea mal, tus usuarios ven el frontend viejo después de cada despliegue.",
      },
      {
        type: "term",
        term: "Archivo estático",
        definition: "un archivo que se entrega tal cual está en el disco, igual para todos: imágenes, hojas de estilo, el JavaScript ya compilado del frontend.",
      },
      { type: "h2", text: "express.static" },
      {
        type: "code",
        lang: "js",
        code: `import { join } from "node:path";
const PUBLICO = join(import.meta.dirname, "..", "public");

// Archivos con hash en el nombre (app.3f9c2a.js): caché larga
app.use("/assets", express.static(join(PUBLICO, "assets"), {
  maxAge: "1y",
  immutable: true,
  fallthrough: false, // si no existe, 404 directo
}));

// El resto (favicon, robots.txt): caché corta
app.use(express.static(PUBLICO, { maxAge: "10m" }));`,
      },
      {
        type: "p",
        text: "`express.static(carpeta)` es un middleware: si la dirección pedida corresponde a un archivo de esa carpeta, lo envía con el tipo correcto; si no, llama a `next()`. Además responde 304 («no cambió») cuando el navegador ya tiene la versión actual. Arma la ruta absoluta con `import.meta.dirname` para que no dependa de desde dónde arrancas Node.",
      },
      {
        type: "term",
        term: "Caché",
        definition: "una copia guardada para no volver a pedir algo. El servidor le dice al navegador cuánto tiempo puede usar su copia sin preguntar con la opción `maxAge`.",
      },
      {
        type: "check",
        question: "Configuraste `maxAge: \"1y\"` para todo, incluido `index.html`. Despliegas una versión nueva del frontend. ¿Qué ven los usuarios que ya habían entrado?",
        options: [
          "La versión nueva, porque al desplegar el servidor cambia y el navegador lo detecta solo.",
          "La versión vieja, posiblemente durante meses, porque el navegador usa su copia sin preguntar.",
          "Un error 404 en todas las páginas, hasta que cada usuario borre a mano su caché.",
        ],
        answer: 1,
        explanation: "Caché larga solo para archivos cuyo nombre cambia cuando cambia el contenido, como los que generan Vite o webpack con un hash. `index.html` mantiene su nombre: dale caché corta o `no-cache`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca apuntes `express.static` a la raíz del proyecto. Por defecto ignora los archivos que empiezan con punto, como `.env`, pero publicaría tu código, tu `package.json` y cualquier otra cosa. Usa una carpeta dedicada con **solo** lo que quieres publicar.",
      },
      { type: "h2", text: "Descargas sin agujeros" },
      {
        type: "term",
        term: "Path traversal",
        definition: "un ataque que usa `../` en una ruta de archivo para salir de la carpeta permitida y leer otros archivos del servidor.",
      },
      {
        type: "code",
        lang: "js",
        code: `const FACTURAS = join(import.meta.dirname, "..", "facturas");

app.get("/facturas/:id", exigirSesion, async (req, res, next) => {
  const factura = await facturas.buscar(req.params.id);
  if (!factura || factura.usuarioId !== req.usuario.id) return res.sendStatus(404);

  // el nombre en disco sale de la base, no de la URL; root impide salir de la carpeta
  res.download(factura.archivo, \`factura-\${factura.numero}.pdf\`, { root: FACTURAS }, (err) => {
    if (err && !res.headersSent) next(err);
  });
});`,
      },
      {
        type: "p",
        text: "Tres defensas juntas. El nombre del archivo en disco sale de **tu base de datos**, no de lo que escribió el cliente. La opción `root` hace que Express rechace cualquier ruta que intente salir de esa carpeta. Y si la factura es de otra persona, respondes 404 en lugar de 403, para no confirmar que existe. `res.sendFile` funciona igual, pero muestra el archivo en vez de descargarlo.",
      },
      { type: "h2", text: "Una SPA junto a la API" },
      {
        type: "p",
        text: "Una SPA, como una app de React, maneja sus propias direcciones en el navegador. Si alguien recarga `/perfil/ajustes`, el servidor tiene que devolver `index.html` y dejar que el frontend decida. En Express 5 el comodín necesita nombre:",
      },
      {
        type: "code",
        lang: "js",
        code: `app.use("/api", rutasApi);            // 1) la API primero
app.use(express.static(PUBLICO));     // 2) los archivos

app.get("/{*ruta}", (req, res, next) => {   // 3) todo lo demás → index.html
  if (!req.accepts("html")) return next();  // un fetch que espera JSON recibe 404
  res.set("Cache-Control", "no-cache").sendFile("index.html", { root: PUBLICO });
});`,
      },
      {
        type: "try",
        prompt: "¿Qué pasaría si registras el fallback `/{*ruta}` antes de `app.use(\"/api\", rutasApi)`?",
        answer: "El fallback coincidiría con todas las peticiones GET, incluidas `/api/productos`, y el navegador recibiría `index.html` en lugar de JSON. El orden de siempre: la API, después los estáticos y al final el fallback.",
      },
      {
        type: "check",
        question: "Tu API tiene mucho tráfico y sirve miles de imágenes de productos con `express.static`. ¿Qué mejora conviene más?",
        options: [
          "Subir `maxAge` de `index.html` a un año, para que el navegador pida menos veces la página principal.",
          "Servir las imágenes desde una CDN o un almacenamiento de objetos, y dejar a Node solo la lógica de la API.",
          "Agregar más rutas `express.static`, una por carpeta, para repartir las imágenes entre ellas.",
        ],
        answer: 1,
        explanation: "Una CDN entrega archivos desde servidores cerca del usuario y libera a Node de transferir bytes. `express.static` es perfecto para desarrollo, herramientas internas y proyectos chicos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Usaste `exigirSesion` varias veces sin saber cómo funciona. En el próximo módulo empieza la seguridad: vas a guardar contraseñas como se debe e iniciar sesión con una cookie segura.",
      },
    ],
    keyTakeaways: [
      "`express.static` sirve una carpeta dedicada; caché larga solo para archivos con hash en el nombre.",
      "Para descargas, usa `res.download` o `res.sendFile` con `root` y nombres que salgan de tu base.",
      "Si un archivo es de otra persona, responde 404 para no revelar que existe.",
      "El fallback de una SPA es `/{*ruta}`, registrado después de la API y los estáticos.",
    ],
  },
  {
    slug: "express-contrasenas-y-sesiones",
    title: "Login con contraseñas y sesiones",
    summary: "Guarda contraseñas con Argon2id, inicia sesión con express-session, configura la cookie para que sea segura y usa un almacén compartido.",
    skillId: "express",
    level: "intermedio",
    minutes: 9,
    module: "Usuarios y seguridad",
    objective: "guardar contraseñas con un hash lento e iniciar sesión con una cookie segura y un almacén compartido.",
    blocks: [
      {
        type: "p",
        text: "Tu app necesita que cada persona entre con su email y contraseña, y que después de entrar no tenga que escribirla en cada pantalla. Son dos problemas: guardar contraseñas sin que una filtración las exponga, y recordar quién es cada visitante entre una petición y la siguiente.",
      },
      {
        type: "term",
        term: "Hash",
        definition: "una transformación de un texto en otro de la que no se puede volver atrás. Guardas el hash de la contraseña y, al iniciar sesión, comparas hashes.",
      },
      { type: "h2", text: "Contraseñas: un hash lento" },
      {
        type: "p",
        text: "Nunca guardes contraseñas tal cual, ni con un hash rápido como SHA-256: un atacante que robe la base puede probar miles de millones por segundo. Usa un algoritmo **lento a propósito**, como Argon2id (paquete `argon2`) o bcrypt. Cada intento le cuesta tiempo y memoria, y adivinar se vuelve carísimo.",
      },
      {
        type: "code",
        lang: "js",
        code: `import argon2 from "argon2";

// Registro: guardas solo el hash
const hash = await argon2.hash(password); // por defecto usa Argon2id
await usuarios.crear({ email, hash });

// Login: misma respuesta si no existe el usuario o si la contraseña no coincide
const usuario = await usuarios.porEmail(email);
const valido = usuario ? await argon2.verify(usuario.hash, password) : false;
if (!valido) throw new HttpError(401, "Email o contraseña incorrectos");`,
      },
      {
        type: "check",
        question: "Tu login responde «El usuario no existe» o «Contraseña incorrecta» según el caso. ¿Qué problema tiene?",
        options: [
          "Ninguno: ayuda a la persona a saber qué escribió mal y le ahorra intentos innecesarios al entrar.",
          "Le permite a un atacante averiguar qué emails están registrados, y concentrar sus intentos en esos.",
          "Que es más lento que responder un solo mensaje, porque hay que consultar la base de datos dos veces seguidas.",
        ],
        answer: 1,
        explanation: "Con mensajes distintos, cualquiera puede probar una lista de emails y saber cuáles son clientes tuyos. El mismo mensaje y el mismo código para ambos casos cierra esa puerta.",
      },
      { type: "h2", text: "Recordar quién es: la sesión" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el guardarropa de un teatro. Dejas tu abrigo y te dan un número. El abrigo queda adentro; tú solo llevas el número. En una sesión, los datos del usuario quedan en el servidor y el navegador solo guarda una cookie con un identificador al azar.",
      },
      {
        type: "term",
        term: "Cookie",
        definition: "un dato chico que el servidor le pide al navegador que guarde y que el navegador devuelve solo en cada petición a ese sitio.",
      },
      {
        type: "code",
        lang: "js",
        code: `import session from "express-session";
import { RedisStore } from "connect-redis";

app.use(session({
  store: new RedisStore({ client: redis }),  // compartido entre servidores
  secret: process.env.SESSION_SECRET,        // firma la cookie
  name: "sid",
  resave: false,
  saveUninitialized: false,                  // sin login, no crea sesión
  cookie: { httpOnly: true, secure: true, sameSite: "lax", maxAge: 8 * 60 * 60 * 1000 },
}));`,
        caption: "`express-session` guarda los datos en Redis y manda al navegador solo el id.",
      },
      {
        type: "list",
        items: [
          "`httpOnly`: el JavaScript de la página no puede leer la cookie, así que un script malicioso inyectado no la roba.",
          "`secure`: la cookie viaja solo por HTTPS.",
          "`sameSite: \"lax\"`: el navegador no la manda en la mayoría de las peticiones que otros sitios disparan hacia el tuyo.",
          "`maxAge`: la sesión vence sola, en este caso a las 8 horas.",
        ],
      },
      {
        type: "p",
        text: "Al iniciar sesión, primero llamas a `req.session.regenerate(...)` para obtener un id nuevo y después guardas `req.session.usuarioId = usuario.id`. Regenerar evita que alguien te haga usar un id que él ya conoce. Para cerrar sesión, `req.session.destroy(...)` borra la sesión del almacén: revocar es así de simple.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El almacén por defecto de `express-session` guarda las sesiones en la memoria del proceso: se pierden al reiniciar y no funciona con más de un servidor. Además, la propia librería avisa que no es para producción. Usa Redis o tu base de datos.",
      },
      {
        type: "try",
        prompt: "Tu API corre en dos servidores detrás de un balanceador y usa el almacén en memoria. Ana inicia sesión. ¿Qué pasa en su siguiente petición?",
        answer: "Depende de a qué servidor caiga. Si cae en el otro, ese servidor no tiene su sesión en memoria y Ana aparece como desconectada. Con un almacén compartido como Redis, ambos servidores ven la misma sesión.",
      },
      {
        type: "check",
        question: "Un atacante logra inyectar un script en tu página (XSS). La cookie de sesión tiene `httpOnly: true`. ¿Qué cambia?",
        options: [
          "Nada: el script puede leer la cookie igual, porque `httpOnly` solo impide mandarla por HTTP sin cifrar.",
          "El script no puede leer la cookie con `document.cookie`, así que no puede llevársela para usarla en otro lado.",
          "La cookie se borra automáticamente en cuanto el navegador detecta que se ejecutó un script ajeno.",
        ],
        answer: 1,
        explanation: "`httpOnly` esconde la cookie del JavaScript de la página. No arregla el XSS (el script podría hacer peticiones desde la misma página), pero impide el robo directo de la sesión.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las sesiones funcionan muy bien con un frontend web en tu mismo dominio. Cuando tu API la usan apps móviles u otros servicios, aparecen los tokens JWT. Es la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Guarda contraseñas con un hash lento (Argon2id o bcrypt), nunca en claro ni con SHA-256.",
      "Responde lo mismo si el usuario no existe o si la contraseña es incorrecta.",
      "En una sesión, el servidor guarda los datos y el navegador solo una cookie con el id.",
      "Cookie `httpOnly`, `secure` y `sameSite`, `regenerate` al iniciar sesión y un almacén compartido.",
    ],
  },
  {
    slug: "express-tokens-jwt",
    title: "Tokens JWT para APIs y apps móviles",
    summary: "Emite y verifica un JWT de vida corta con jose, entiende qué se puede leer de un token y decide cuándo conviene frente a una sesión.",
    skillId: "express",
    level: "intermedio",
    minutes: 9,
    module: "Usuarios y seguridad",
    objective: "emitir y verificar un JWT de vida corta y decidir cuándo conviene frente a una sesión.",
    blocks: [
      {
        type: "p",
        text: "Tu API ahora la usan una app de Android, una de iPhone y otro servicio de tu empresa. Las cookies son cosa de navegadores y cada consulta al almacén de sesiones suma tiempo. Te gustaría que el propio pedido traiga una prueba de quién es, que puedas verificar sin preguntarle a nadie.",
      },
      {
        type: "term",
        term: "JWT (JSON Web Token)",
        definition: "un texto con datos en JSON, como el id del usuario y un vencimiento, **firmado** por tu servidor. Cualquiera puede leerlo, pero nadie puede cambiarlo sin romper la firma.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un JWT es como una pulsera de un festival: dice «acceso general, válida hasta el domingo» y tiene un sello difícil de falsificar. El guardia no llama a nadie: mira el sello y la fecha. El problema es que, si la pulsera se pierde, sirve hasta el domingo.",
      },
      { type: "h2", text: "Emitir y verificar" },
      {
        type: "code",
        lang: "js",
        code: `import { SignJWT, jwtVerify } from "jose";

const clave = new TextEncoder().encode(process.env.JWT_SECRET); // 32+ bytes al azar
const opciones = { issuer: "api.tienda.com", audience: "app.tienda.com" };

export const emitirToken = (usuario) =>
  new SignJWT({ rol: usuario.rol })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(usuario.id))
    .setIssuer(opciones.issuer).setAudience(opciones.audience)
    .setIssuedAt().setExpirationTime("10m")   // vida corta
    .sign(clave);`,
        caption: "La librería `jose` firma el token con tu clave secreta.",
      },
      {
        type: "p",
        text: "El token lleva quién es (`sub`), su rol, quién lo emitió (`iss`), para quién es (`aud`) y cuándo vence. El cliente lo manda en cada petición en la cabecera `Authorization: Bearer <token>`. Tu API lo verifica con un middleware:",
      },
      {
        type: "code",
        lang: "js",
        code: `export async function exigirToken(req, res, next) {
  const [tipo, token] = (req.get("authorization") ?? "").split(" ");
  if (tipo !== "Bearer" || !token) return res.status(401).json({ error: "Falta el token" });
  try {
    const { payload } = await jwtVerify(token, clave, { ...opciones, algorithms: ["HS256"] });
    req.usuario = { id: payload.sub, rol: payload.rol };
    next();
  } catch {
    res.status(401).json({ error: "Token inválido o vencido" });
  }
}`,
      },
      {
        type: "check",
        question: "Un compañero quiere guardar el email, el número de documento y el saldo de la cuenta dentro del JWT «porque está cifrado». ¿Qué le dices?",
        options: [
          "Bien pensado: así no hace falta consultar la base en cada petición, y el cifrado del token protege esos datos.",
          "Un JWT está firmado, no cifrado: cualquiera que lo tenga puede leer su contenido. No pongas datos sensibles.",
          "Solo si el token dura menos de 10 minutos, porque después el cifrado se puede romper.",
        ],
        answer: 1,
        explanation: "La firma impide modificarlo, no leerlo: el contenido es base64 y se decodifica en segundos. Pon solo lo mínimo (id, rol) y busca el resto en la base.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Al verificar, fija siempre los algoritmos aceptados con `algorithms` y comprueba `issuer` y `audience`. Sin eso, existen trucos conocidos para que un servidor acepte tokens que no firmó. Y si tu frontend es web, guardar el token en `localStorage` lo deja al alcance de cualquier script inyectado.",
      },
      { type: "h2", text: "El precio: no puedes revocarlo" },
      {
        type: "p",
        text: "Como nadie consulta un almacén, un token robado vale hasta que vence. Por eso el **access token** dura poco, entre 5 y 15 minutos. Para no pedir la contraseña cada 10 minutos se combina con un **refresh token**: un valor al azar, guardado en tu base, que sirve solo para pedir un access token nuevo y se cambia por otro en cada uso.",
      },
      {
        type: "term",
        term: "Refresh token",
        definition: "un token de vida larga que se guarda en el servidor y solo sirve para obtener nuevos access tokens. Como está en tu base, lo puedes borrar para cerrar la sesión.",
      },
      {
        type: "compare",
        caption: "Sesiones frente a JWT",
        columns: ["Sesión con cookie", "JWT"],
        rows: [
          { label: "Dónde están los datos", values: ["En el servidor (Redis, base)", "Dentro del token"] },
          { label: "Verificar cada pedido", values: ["Consulta al almacén", "Solo comprobar la firma"] },
          { label: "Cerrar sesión al instante", values: ["Fácil: borras la sesión", "Difícil: vale hasta que vence"] },
          { label: "Encaja mejor con", values: ["Frontend web en tu dominio", "Apps móviles, otros servicios"] },
        ],
      },
      {
        type: "try",
        prompt: "Una persona avisa que le robaron el celular. Tu app usa access tokens de 10 minutos y refresh tokens guardados en la base. ¿Qué haces para cortarle el acceso al ladrón?",
        answer: "Borras (o marcas como revocados) los refresh tokens de esa persona en tu base. El ladrón conserva el access token actual como máximo 10 minutos; cuando venza, no podrá pedir otro. Por eso la vida corta del access token importa tanto.",
      },
      {
        type: "check",
        question: "Estás creando el panel web de tu tienda, servido desde tu mismo dominio. ¿Qué es lo más simple y seguro?",
        options: [
          "JWT guardado en `localStorage`, porque es más moderno y el navegador lo protege del XSS.",
          "Sesión con cookie `httpOnly`, `secure` y `sameSite`, con un almacén compartido.",
          "Mandar email y contraseña en cada petición.",
        ],
        answer: 1,
        explanation: "Para un frontend web propio, la sesión con cookie es más simple, se revoca al instante y no expone el token a scripts. JWT brilla cuando hay apps móviles u otros servicios.",
      },
      {
        type: "p",
        text: "Una última pregunta: ¿necesitas manejar contraseñas tú? Un proveedor de identidad con OpenID Connect, como Auth0, Keycloak o el login de Google, se ocupa del registro, la recuperación de cuenta y el segundo factor. Tu API solo verifica los tokens que emite.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes quién hace cada pedido. Falta decidir qué puede hacer: en la próxima lección vas a proteger rutas por rol y a evitar el error de seguridad más común en APIs, ver los datos de otra persona.",
      },
    ],
    keyTakeaways: [
      "Un JWT está firmado, no cifrado: cualquiera puede leerlo, nadie puede cambiarlo.",
      "Verifica fijando algoritmos, `issuer` y `audience`, y guarda solo lo mínimo en el token.",
      "Access tokens de vida corta más refresh tokens guardados en el servidor y rotados.",
      "Sesiones para frontends web propios; JWT para apps móviles y otros servicios.",
    ],
  },
];

export default lessons;
