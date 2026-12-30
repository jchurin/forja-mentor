import type { Lesson } from "../../types";

/** Express (formato guiado): lecciones 17–23. Ver docs/curriculum/express.md */
const lessons: Lesson[] = [
  {
    slug: "express-autorizacion-roles-y-recursos",
    title: "Autorización: roles y dueños de los datos",
    summary: "Protege rutas por rol con un middleware y evita el fallo más común en APIs: que un usuario vea o cambie los datos de otro (IDOR).",
    skillId: "express",
    level: "intermedio",
    minutes: 8,
    module: "Usuarios y seguridad",
    objective: "proteger rutas por rol y evitar que un usuario vea los datos de otro (IDOR).",
    blocks: [
      {
        type: "p",
        text: "Luis inició sesión en tu tienda y mira su pedido en `/api/v1/pedidos/1041`. Por curiosidad cambia el número a `1040` y aparece el pedido de otra persona, con su dirección y su teléfono. Luis no rompió nada: tu API sabía quién era, pero nunca se preguntó si ese pedido era suyo.",
      },
      {
        type: "compare",
        caption: "Dos preguntas distintas",
        columns: ["Autenticación", "Autorización"],
        rows: [
          { label: "Pregunta", values: ["¿Quién eres?", "¿Qué puedes hacer?"] },
          { label: "Si falla", values: ["401: no sé quién eres", "403: sé quién eres, pero no puedes"] },
          { label: "Lo viste en", values: ["Sesiones y JWT", "Esta lección"] },
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En un edificio de departamentos, la credencial de la entrada prueba que vives ahí (autenticación). Pero tu llave abre solo tu departamento (autorización). Un edificio que deja entrar a cualquier vecino a cualquier departamento tiene un problema grave, aunque controle muy bien la puerta principal.",
      },
      { type: "h2", text: "Por rol: un middleware" },
      {
        type: "code",
        lang: "js",
        code: `export const exigirRol = (...roles) => (req, res, next) => {
  if (!req.usuario) return res.status(401).json({ error: "No autenticado" });
  if (!roles.includes(req.usuario.rol)) return res.status(403).json({ error: "Sin permiso" });
  next();
};

rutasAdmin.use(exigirToken, exigirRol("admin"));        // todo el panel
rutasProductos.post("/", exigirToken, exigirRol("admin", "editor"), crearProducto);`,
        caption: "Una fábrica: `exigirRol(\"admin\")` devuelve el middleware configurado.",
      },
      {
        type: "p",
        text: "El middleware supone que antes alguien llenó `req.usuario`, como hace `exigirToken`. Si no hay usuario, responde 401; si lo hay pero su rol no está en la lista, 403. Lo montas en un router entero o en una sola ruta, igual que cualquier middleware.",
      },
      {
        type: "check",
        question: "Una persona con rol «cliente» y un token válido intenta `DELETE /api/v1/admin/usuarios/5`. ¿Qué debería responder la API?",
        options: [
          "401, porque no es administradora y por eso no está autorizada.",
          "403: sabemos quién es, pero su rol no le permite esa acción.",
          "404, porque la ruta no existe para clientes.",
        ],
        answer: 1,
        explanation: "401 es para cuando no sabes quién es (falta el token o es inválido). Aquí la identidad está clara y lo que falta es permiso: eso es 403.",
      },
      { type: "h2", text: "Por recurso: el dueño en cada consulta" },
      {
        type: "term",
        term: "IDOR",
        definition: "acceso a un objeto de otra persona cambiando su identificador en la petición. También se llama BOLA y encabeza las listas de fallos más explotados en APIs.",
      },
      {
        type: "p",
        text: "El rol no alcanza: Luis y la dueña del pedido 1040 tienen el mismo rol, «cliente». La pregunta correcta es «¿este pedido es de esta persona?», y se responde **en la consulta misma**, filtrando por el dueño:",
      },
      {
        type: "code",
        lang: "js",
        code: `// Mal: busca solo por id, cualquier cliente ve cualquier pedido
const pedido = await db.pedidos.buscar({ id: req.params.id });

// Bien: el dueño es parte de la búsqueda
router.get("/:id", async (req, res) => {
  const pedido = await db.pedidos.buscar({ id: req.params.id, usuarioId: req.usuario.id });
  if (!pedido) return res.sendStatus(404); // no existe o no es tuyo: misma respuesta
  res.json(pedido);
});`,
      },
      {
        type: "p",
        text: "Si el pedido no es suyo, la consulta no encuentra nada y respondes 404, igual que si no existiera. Así no confirmas que el pedido 1040 existe. Y no dependes de acordarte de un `if` aparte: el filtro está en el único lugar por donde pasan los datos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los ids correlativos (1040, 1041…) facilitan probar números, pero cambiarlos por ids al azar no arregla nada: solo hace más difícil adivinar. La defensa real es filtrar siempre por el dueño. Y no olvides las rutas que modifican y borran, no solo las que leen.",
      },
      {
        type: "try",
        prompt: "Revisa esta ruta: `router.patch(\"/direcciones/:id\", exigirToken, async (req, res) => { await db.direcciones.actualizar(req.params.id, res.locals.validado.body); res.sendStatus(204); })`. ¿Qué falla y cómo lo arreglas?",
        answer: "Cualquier usuario autenticado puede cambiar la dirección de otro con solo poner su id. Hay que incluir al dueño en la operación: `actualizar({ id: req.params.id, usuarioId: req.usuario.id }, datos)` y responder 404 si no se actualizó ninguna fila.",
      },
      {
        type: "check",
        question: "Un servicio permite a una tienda ver sus ventas en `/tiendas/:tiendaId/ventas`. ¿Cuál es la protección correcta?",
        options: [
          "Exigir el rol «tienda», porque solo las tiendas pueden entrar a ese tipo de rutas.",
          "Exigir el rol «tienda» y además comprobar que `tiendaId` es una tienda de la persona que pide.",
          "Usar ids al azar para las tiendas, así nadie puede adivinar los ids de las otras.",
        ],
        answer: 1,
        explanation: "El rol dice qué tipo de usuario es; el recurso dice si esos datos le pertenecen. Hacen falta los dos. Los ids al azar dificultan adivinar, pero no son control de acceso.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya decide quién puede qué. Ahora toca protegerla de lo que hace el navegador por su cuenta: cabeceras de seguridad y CORS, el mecanismo que decide qué sitios pueden llamar a tu API desde una página.",
      },
    ],
    keyTakeaways: [
      "Autenticación es quién eres (401); autorización es qué puedes hacer (403).",
      "Controla los roles con una fábrica de middleware como `exigirRol(\"admin\")`.",
      "Para cada recurso, filtra por el dueño en la propia consulta, también al modificar y borrar.",
      "Si el recurso no es de quien pide, responde 404 para no confirmar que existe.",
    ],
  },
  {
    slug: "express-cabeceras-seguras-y-cors",
    title: "Cabeceras seguras con helmet y CORS sin malentendidos",
    summary: "Agrega cabeceras de seguridad con helmet y configura CORS con una lista de orígenes exactos, credenciales y preflight sin abrir de más.",
    skillId: "express",
    level: "avanzado",
    minutes: 9,
    module: "Usuarios y seguridad",
    objective: "configurar `helmet` y una política CORS con orígenes exactos y credenciales.",
    blocks: [
      {
        type: "p",
        text: "Tu frontend vive en `https://app.tienda.com` y tu API en `https://api.tienda.com`. El primer `fetch` del frontend falla con un error rojo en la consola que dice «CORS». Buscas en internet y la primera respuesta dice «pon `origin: \"*\"`». Funciona. Y acabas de abrir la puerta de más.",
      },
      {
        type: "term",
        term: "Origen",
        definition: "la combinación de protocolo, dominio y puerto de una página, como `https://app.tienda.com`. Para el navegador, `app.tienda.com` y `api.tienda.com` son orígenes distintos.",
      },
      { type: "h2", text: "Cabeceras de seguridad con helmet" },
      {
        type: "p",
        text: "Las respuestas HTTP pueden traer cabeceras que le dicen al navegador cómo protegerse: forzar HTTPS, no adivinar tipos de archivo, no dejar que otro sitio meta tu página en un recuadro. El paquete `helmet` las agrega con valores seguros en una sola línea y, de paso, quita la cabecera `X-Powered-By: Express`.",
      },
      {
        type: "code",
        lang: "js",
        code: `import helmet from "helmet";
import cors from "cors";

app.use(helmet()); // cabeceras seguras por defecto

app.use(cors({
  origin: ["https://app.tienda.com", "https://admin.tienda.com"], // lista exacta
  credentials: true,           // permite cookies o Authorization
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  maxAge: 600,                 // el navegador recuerda la respuesta 10 minutos
}));`,
        caption: "Ambos van al principio, antes de las rutas.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Para una API que solo responde JSON, la configuración por defecto de `helmet` casi siempre alcanza. Si además sirves HTML, revisa la `Content-Security-Policy`: limita de dónde se cargan scripts y puede bloquear los de una CDN que no hayas permitido.",
      },
      { type: "h2", text: "Qué es CORS de verdad" },
      {
        type: "term",
        term: "Política del mismo origen",
        definition: "una regla del navegador: el JavaScript de una página no puede leer respuestas de otro origen, salvo que ese otro origen lo autorice.",
      },
      {
        type: "p",
        text: "Esa regla protege a tus usuarios: sin ella, cualquier sitio que visiten podría leer, desde su navegador, los datos de su banco. **CORS** es la forma en que tu API dice «a estos orígenes sí les dejo leer mis respuestas». No es una defensa del servidor: es una excepción controlada a una defensa del navegador.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la portería de un edificio que solo deja subir a quien está en la lista del departamento. CORS es esa lista. Pero la portería solo controla a quien entra por la puerta principal, el navegador. Alguien con `curl` o un script en su servidor no pasa por la portería: CORS no lo frena.",
      },
      {
        type: "check",
        question: "Un compañero dice: «Configuré CORS solo para nuestro frontend, así que nadie más puede llamar a la API». ¿Es cierto?",
        options: [
          "Sí: CORS bloquea en el servidor las peticiones de cualquier otro origen, vengan del navegador o de `curl`.",
          "No: CORS lo aplica el navegador. Con `curl`, Postman o desde un servidor se llama igual; lo que protege es la autenticación.",
          "Sí, siempre que la API use HTTPS, porque así el origen de cada petición queda verificado.",
        ],
        answer: 1,
        explanation: "CORS evita que el JavaScript de otro sitio lea tus respuestas desde el navegador de tus usuarios. No es control de acceso: para eso están la autenticación y la autorización.",
      },
      { type: "h2", text: "Credenciales y preflight" },
      {
        type: "list",
        items: [
          "Con cookies o `Authorization`, el servidor debe responder el origen exacto y `credentials: true`. El comodín `*` no se acepta con credenciales.",
          "Si respondes distinto según el origen, hace falta `Vary: Origin` para que las cachés no mezclen; la librería `cors` lo agrega sola.",
          "Métodos como `PATCH` o cabeceras como `Authorization` disparan antes una petición `OPTIONS` de consulta, el **preflight**. `maxAge` evita repetirla en cada llamada.",
        ],
      },
      {
        type: "term",
        term: "Preflight",
        definition: "una petición `OPTIONS` que el navegador manda antes de la real para preguntar «¿me dejas hacer un PATCH con esta cabecera desde este origen?».",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El error más peligroso: devolver como permitido cualquier origen que llegue, con `credentials: true`. Equivale a no tener la política del mismo origen: cualquier sitio podría leer los datos de tus usuarios con sus cookies. Usa siempre una lista exacta.",
      },
      {
        type: "try",
        prompt: "Tu frontend en `https://app.tienda.com` manda `PATCH /api/v1/perfil` con `Authorization: Bearer ...`. ¿Cuántas peticiones ve tu API y qué debe responder en la primera?",
        answer: "Dos. Primero un preflight `OPTIONS /api/v1/perfil` con `Origin`, `Access-Control-Request-Method: PATCH` y `Access-Control-Request-Headers: authorization`. La API responde con `Access-Control-Allow-Origin: https://app.tienda.com`, los métodos y cabeceras permitidos y `Access-Control-Allow-Credentials: true`. Si todo coincide, el navegador manda el `PATCH` real.",
      },
      {
        type: "check",
        question: "Tu API usa cookies de sesión y configuraste `cors({ origin: \"*\", credentials: true })`. Los `fetch` con `credentials: \"include\"` fallan. ¿Por qué?",
        options: [
          "Porque falta `helmet`, que es el que agrega las cabeceras necesarias para que viajen las cookies.",
          "Porque el navegador rechaza `Access-Control-Allow-Origin: *` si la petición lleva credenciales: pide el origen exacto.",
          "Porque las cookies no funcionan con `fetch`: para mandarlas hay que usar formularios HTML clásicos o XHR.",
        ],
        answer: 1,
        explanation: "La regla existe justamente para que no puedas abrir tus datos con cookies a todo el mundo con un asterisco. Pasa una lista de orígenes exactos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las cabeceras y CORS cuidan a tus usuarios en el navegador. Falta defender a la API de quien la llama miles de veces seguidas, por ejemplo para adivinar contraseñas: el rate limiting.",
      },
    ],
    keyTakeaways: [
      "`helmet()` agrega cabeceras de seguridad y quita `X-Powered-By` en una línea.",
      "CORS es una excepción controlada a una regla del navegador, no un control de acceso.",
      "Con credenciales, responde orígenes exactos de una lista; nunca `*` ni cualquier origen.",
      "El preflight `OPTIONS` pregunta antes de la petición real; `maxAge` evita repetirlo.",
    ],
    practice: ["express-decision-cors"],
  },
  {
    slug: "express-rate-limiting-y-trust-proxy",
    title: "Limitar peticiones y confiar en el proxy correcto",
    summary: "Limita las peticiones por cliente con express-rate-limit, compártelas entre servidores con Redis y configura trust proxy sin abrir agujeros.",
    skillId: "express",
    level: "avanzado",
    minutes: 8,
    module: "Usuarios y seguridad",
    objective: "limitar peticiones por cliente con un almacén compartido y configurar `trust proxy` sin abrir agujeros.",
    blocks: [
      {
        type: "p",
        text: "Un programa prueba contraseñas en tu `/login`: miles por minuto, día y noche. Otro copia tu catálogo entero cada hora. Ninguno rompe nada a propósito, pero tu base de datos sufre y alguna cuenta con contraseña débil va a caer. Necesitas poner un tope a cuántas veces puede llamarte cada cliente.",
      },
      {
        type: "term",
        term: "Rate limiting",
        definition: "limitar cuántas peticiones puede hacer un cliente en un período, por ejemplo 300 por minuto. Al pasarse, recibe un 429 («demasiadas peticiones») hasta que se renueva el período.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el límite de extracciones de un cajero: puedes sacar dinero las veces que quieras, pero no más de cierto monto por día. El límite no te impide usar el cajero; impide que alguien con tu tarjeta lo vacíe en una noche.",
      },
      { type: "h2", text: "express-rate-limit" },
      {
        type: "code",
        lang: "js",
        code: `import { rateLimit } from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";

const general = rateLimit({
  windowMs: 60_000, limit: 300,          // 300 por minuto por IP
  standardHeaders: "draft-8", legacyHeaders: false,
  store: new RedisStore({ sendCommand: (...args) => redis.sendCommand(args) }),
});
const login = rateLimit({ windowMs: 15 * 60_000, limit: 10, skipSuccessfulRequests: true });

app.use("/api", general);
app.use("/api/v1/login", login);           // mucho más estricto`,
        caption: "Un límite general y otro estricto para el login.",
      },
      {
        type: "p",
        text: "`windowMs` es el período y `limit`, cuántas peticiones se aceptan en él. `standardHeaders` le avisa al cliente cuánto le queda con las cabeceras `RateLimit` estándar. En el login, `skipSuccessfulRequests` cuenta solo los intentos fallidos: quien entra bien no gasta su cupo. `store` guarda los contadores en Redis; la línea de `sendCommand` es el adaptador que esa librería pide para hablar con tu cliente de Redis.",
      },
      {
        type: "check",
        question: "Tu API corre en 4 servidores detrás de un balanceador y el rate limit usa el almacén en memoria con `limit: 10`. ¿Cuántos intentos de login puede hacer un atacante por ventana?",
        options: [
          "10, porque es el límite configurado y el balanceador lo respeta en los 4 servidores.",
          "Hasta unos 40: cada servidor lleva su propio contador y el balanceador reparte las peticiones.",
          "Ninguno: el almacén en memoria bloquea todo cuando hay más de un servidor.",
        ],
        answer: 1,
        explanation: "Cada proceso cuenta por su cuenta. Con varios servidores necesitas un almacén compartido, como Redis, para que todos sumen en el mismo contador.",
      },
      { type: "h2", text: "¿Quién es el cliente? trust proxy" },
      {
        type: "p",
        text: "El límite se cuenta por IP. Pero en producción casi siempre hay un balanceador o proxy delante: para Express, todas las peticiones vienen de la IP del balanceador. El proxy agrega la IP real en la cabecera `X-Forwarded-For`, y Express la usa **solo si le dices que confíe** en ese proxy.",
      },
      {
        type: "term",
        term: "Proxy inverso",
        definition: "un servidor que recibe las peticiones de internet y se las pasa a tu app, como un balanceador de la nube o nginx. Tu app solo ve la IP del proxy.",
      },
      {
        type: "code",
        lang: "js",
        code: `// Hay exactamente un proxy delante (el balanceador de tu plataforma)
app.set("trust proxy", 1);

app.get("/quien-soy", (req, res) => {
  res.json({ ip: req.ip, protocolo: req.protocol }); // IP real y "https"
});`,
      },
      {
        type: "diagram",
        caption: "Con `trust proxy` en 1, Express toma la IP que agregó el último proxy, que es el tuyo.",
        layout: "flow",
        nodes: [
          { label: "Cliente", sub: "IP 200.45.1.9" },
          { label: "Balanceador", sub: "agrega X-Forwarded-For" },
          { label: "Express", sub: "req.ip = 200.45.1.9", highlight: true },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "No pongas `app.set(\"trust proxy\", true)` a ciegas: Express confiaría en toda la cabecera `X-Forwarded-For`, que el cliente también puede escribir. Un atacante cambiaría de «IP» en cada intento y tu límite no serviría. Indica el número exacto de proxies o sus direcciones.",
      },
      {
        type: "try",
        prompt: "Tu API está detrás de una CDN y, detrás de ella, del balanceador de tu nube. Sin `trust proxy`, todos los usuarios comparten el mismo límite. ¿Qué valor pones y cómo lo compruebas?",
        answer: "Hay dos proxies, así que `app.set(\"trust proxy\", 2)`. Para comprobarlo, despliega una ruta temporal como `/quien-soy` que devuelva `req.ip` y mira que muestre tu IP pública real, no la de la CDN ni la del balanceador. Después bórrala.",
      },
      {
        type: "p",
        text: "`trust proxy` también arregla otras cosas: con el proxy configurado, `req.protocol` devuelve `https` y las cookies con `secure: true` de tu sesión funcionan detrás del balanceador. Si tus cookies de sesión «no se guardan» en producción, revisa esto primero.",
      },
      {
        type: "check",
        question: "Configuraste `trust proxy` en `true` porque «así seguro funciona». ¿Qué puede hacer un atacante con tu límite de login?",
        options: [
          "Nada: `true` es lo más seguro, porque Express solo acepta la cabecera del proxy si viene firmada.",
          "Mandar un `X-Forwarded-For` distinto en cada intento: cada uno cuenta como una IP nueva y nunca llega al límite.",
          "Desactivar `helmet` desde el navegador y, con eso, saltearse todas las protecciones de la API.",
        ],
        answer: 1,
        explanation: "Con `true`, Express cree lo que sea que diga la cabecera, aunque lo haya escrito el cliente. Con el número exacto de proxies, solo cuenta lo que agregaron tus propios proxies.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya está protegida. ¿Cómo sabes que todo eso sigue funcionando después del próximo cambio? En el último módulo empiezas por los tests: vas a probar la API completa por HTTP con supertest.",
      },
    ],
    keyTakeaways: [
      "El rate limiting pone un tope de peticiones por cliente y responde 429 al pasarse.",
      "Usa un límite general y otro mucho más estricto para login y recuperación de contraseña.",
      "Con varios servidores, el contador debe vivir en un almacén compartido como Redis.",
      "Configura `trust proxy` con el número exacto de proxies, nunca `true` a ciegas.",
    ],
    practice: ["express-limitador-de-peticiones"],
  },
  {
    slug: "express-testing-con-supertest",
    title: "Probar la API con supertest",
    summary: "Escribe tests HTTP con supertest y node:test que cubran el camino feliz, la validación, la autenticación y el acceso a datos ajenos, sin abrir puertos.",
    skillId: "express",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests HTTP con supertest y `node:test` que cubran contrato, errores y acceso a datos ajenos.",
    blocks: [
      {
        type: "p",
        text: "Cambiaste el orden de dos middleware para arreglar un log. Sin darte cuenta, la ruta de pedidos dejó de exigir sesión. Nadie lo notó en una semana. Un test que hiciera `GET /pedidos` sin token y esperara un 401 lo habría atrapado en segundos, antes de subir el cambio.",
      },
      {
        type: "term",
        term: "Test de integración HTTP",
        definition: "un test que manda una petición real a tu app y revisa la respuesta, pasando por todos los middleware, la validación, las rutas y el manejo de errores.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como probar un auto manejándolo, no revisando cada pieza por separado. Las pruebas de cada pieza sirven, pero la vuelta a la manzana te dice si el auto, armado, frena cuando pisas el freno.",
      },
      { type: "h2", text: "supertest y node:test" },
      {
        type: "p",
        text: "`supertest` recibe tu app de Express y le manda peticiones sin abrir un puerto. Aquí rinde la decisión de la lección de capas: como `crearApp(deps)` no llama a `listen`, cada test crea su propia app con una base en memoria. Los tests corren con `node --test`, sin instalar otro framework.",
      },
      {
        type: "code",
        lang: "js",
        code: `import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { crearApp } from "../src/app.js";

describe("pedidos", () => {
  let app, db;
  beforeEach(() => { db = crearDbEnMemoria(); app = crearApp({ db }); });

  it("crea un pedido y responde 201", async () => {
    const res = await request(app).post("/api/v1/pedidos").set("Authorization", \`Bearer \${tokenDe("u1")}\`)
      .send({ productoId: 7, cantidad: 2 }).expect("Content-Type", /json/).expect(201);
    assert.equal(res.body.cantidad, 2);
  });
});`,
        caption: "`crearDbEnMemoria` y `tokenDe` son ayudas de prueba que escribes una vez.",
      },
      {
        type: "p",
        text: "`request(app)` arma la petición: `.post(...)` elige método y dirección, `.set(...)` agrega cabeceras y `.send(...)` manda un cuerpo JSON. Los `.expect(...)` comprueban cabeceras y código; si fallan, muestran el cuerpo de la respuesta, lo que acelera mucho la depuración. Para el contenido, usa `assert`.",
      },
      {
        type: "check",
        question: "¿Por qué supertest funciona tan bien cuando la app se arma en `crearApp(deps)`?",
        options: [
          "Porque supertest solo funciona con funciones llamadas `crearApp`, que es el nombre que busca al importar.",
          "Porque cada test crea una app nueva con sus propias dependencias de prueba, sin abrir puertos ni compartir estado.",
          "Porque así los tests usan la base de datos de producción y prueban con los datos reales de los clientes.",
        ],
        answer: 1,
        explanation: "Si la app abriera su puerto y su conexión real al importarse, todos los tests compartirían esa conexión y pelearían por el puerto. Con la app como función, cada test es independiente.",
      },
      { type: "h2", text: "Qué probar" },
      {
        type: "code",
        lang: "js",
        code: `it("exige autenticación", async () => {
  await request(app).get("/api/v1/pedidos").expect(401);
});

it("rechaza cantidades inválidas y dice qué campo falló", async () => {
  const res = await request(app).post("/api/v1/pedidos").set("Authorization", \`Bearer \${tokenDe("u1")}\`)
    .send({ productoId: 7, cantidad: 0 }).expect(400);
  assert.deepEqual(res.body.error.detalles.map((d) => d.campo), ["body.cantidad"]);
});

it("no deja ver pedidos de otro usuario", async () => {
  db.pedidos.push({ id: "p9", usuarioId: "otra" });
  await request(app).get("/api/v1/pedidos/p9").set("Authorization", \`Bearer \${tokenDe("u1")}\`).expect(404);
});`,
      },
      {
        type: "list",
        items: [
          "**Contrato**: códigos de estado, forma del cuerpo y cabeceras como `Location`.",
          "**Errores**: JSON mal escrito (400), cuerpo enorme (413), inexistente (404), y que un 500 no muestre trazas.",
          "**Seguridad**: sin token, token vencido, rol insuficiente y, sobre todo, datos de otra persona.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "El test «no deja ver pedidos de otro usuario» es probablemente el más valioso de toda la suite: protege del fallo más común en APIs y casi nadie lo escribe. Agrega uno así por cada recurso que tenga dueño.",
      },
      {
        type: "try",
        prompt: "Quieres probar el middleware `exigirRol(\"admin\")` solo, sin el resto de la app. ¿Cómo armarías la prueba con supertest?",
        answer: "Crea una mini app en el test: `const app = express(); app.use((req, res, next) => { req.usuario = usuario; next(); }); app.get(\"/x\", exigirRol(\"admin\"), (req, res) => res.sendStatus(204));`. Después prueba tres casos: sin usuario espera 401, con rol «cliente» 403 y con rol «admin» 204.",
      },
      {
        type: "p",
        text: "Una base en memoria es rápida, pero no detecta errores de SQL ni de restricciones. Lo usual es combinar: la mayoría de los tests con repositorios falsos y una suite más chica contra una base real en un contenedor, con Testcontainers o un servicio de la CI. Mantén todo en pocos minutos, o el equipo dejará de correrlos.",
      },
      {
        type: "check",
        question: "Tu suite pasa en verde, pero en producción falla una consulta por una restricción `UNIQUE` de la base. ¿Qué faltaba?",
        options: [
          "Más tests con la base en memoria, que es más rápida y cubre los mismos casos que la base real.",
          "Algunos tests de integración contra una base real, que aplica las mismas restricciones que producción.",
          "Quitar la restricción `UNIQUE` de la base, porque los tests demuestran que el código está bien.",
        ],
        answer: 1,
        explanation: "Un repositorio falso solo hace lo que tú programaste; no conoce las restricciones reales. Un puñado de tests contra la base real cubre esa distancia sin volver lenta toda la suite.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los tests te avisan antes de desplegar. Una vez en producción necesitas otra cosa: ver qué está pasando. En la próxima lección vas a registrar cada petición con un id y a encontrar dónde se va el tiempo.",
      },
    ],
    keyTakeaways: [
      "supertest prueba la app por HTTP sin abrir puertos; necesita la app separada de `listen`.",
      "Cada test crea su propia app con dependencias de prueba a través de `crearApp(deps)`.",
      "Prueba el contrato, los errores, la autenticación y, sobre todo, el acceso a datos ajenos.",
      "Combina repositorios falsos rápidos con unos pocos tests contra una base real.",
    ],
  },
  {
    slug: "express-logs-y-rendimiento",
    title: "Logs, métricas y rendimiento",
    summary: "Registra cada petición con pino-http y un id, sigue las métricas que importan y evita los frenos típicos de una API Express.",
    skillId: "express",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "registrar cada petición con un id, encontrar dónde se va el tiempo y evitar los frenos típicos de una API.",
    blocks: [
      {
        type: "p",
        text: "Una clienta escribe a soporte: «el pago me dio error hace un rato». En tu servidor hay miles de líneas de `console.log` sin orden, de cientos de peticiones mezcladas. ¿Cuál era la suya? Sin un id por petición y logs ordenados, encontrarla es buscar una aguja en un pajar.",
      },
      {
        type: "term",
        term: "Log estructurado",
        definition: "un registro escrito como JSON con campos fijos (hora, nivel, id de petición, ruta, código), que una herramienta puede filtrar y buscar, en vez de texto libre.",
      },
      { type: "h2", text: "Un log por petición" },
      {
        type: "code",
        lang: "js",
        code: `import { randomUUID } from "node:crypto";
import { pino } from "pino";
import pinoHttp from "pino-http";

const logger = pino({ redact: ["req.headers.authorization", "req.headers.cookie"] });

app.use(pinoHttp({
  logger,
  genReqId: (req, res) => {
    const id = req.get("x-request-id") ?? randomUUID(); // reusa el del proxy si viene
    res.set("x-request-id", id);
    return id;                                          // queda en req.id
  },
}));`,
        caption: "Va primero, para registrar todo, incluso lo que después se rechaza.",
      },
      {
        type: "p",
        text: "`pino-http` escribe un log JSON por petición con método, ruta, código y duración. `genReqId` le da a cada petición un id, que devuelves en una cabecera y que tu manejador de errores incluye en la respuesta. `redact` tapa las cabeceras con credenciales. Y en tus rutas, `req.log.info(...)` registra con el mismo id.",
      },
      {
        type: "check",
        question: "¿Para qué sirve devolverle al cliente el id de petición en la respuesta de error?",
        options: [
          "Para que el cliente pueda reintentar la misma petición y el servidor no la procese dos veces.",
          "Para que, cuando alguien reporte el error, puedas buscar ese id en los logs y ver exactamente qué pasó.",
          "Para que el navegador guarde la respuesta de error en caché y no vuelva a pedirla si el error se repite.",
        ],
        answer: 1,
        explanation: "La clienta le pasa el id a soporte y tú filtras los logs por ese valor: aparecen todas las líneas de su petición, con la traza del error. Sin id, solo te queda adivinar por la hora.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca registres contraseñas, tokens, cookies ni datos de tarjetas. Un log se copia a muchas herramientas y lo lee mucha gente. Usa `redact` y revisa qué campos del cuerpo registras.",
      },
      { type: "h2", text: "Las métricas que importan" },
      {
        type: "term",
        term: "Percentil (p99)",
        definition: "el tiempo por debajo del cual queda el 99 % de las peticiones. Un p99 de 800 ms quiere decir que una de cada cien tarda más que eso.",
      },
      {
        type: "p",
        text: "El promedio engaña: si 99 peticiones tardan 50 ms y una tarda 10 segundos, el promedio se ve bien y una persona de cada cien sufre. Mira la latencia por percentil (p50, p95, p99), la tasa de errores y las peticiones por segundo. OpenTelemetry puede medir Express, `fetch` y la base de datos automáticamente.",
      },
      { type: "h2", text: "Dónde se va el tiempo" },
      {
        type: "p",
        text: "Express en sí casi nunca es el problema. El tiempo se va en la base de datos, en llamadas a otros servicios y en el trabajo pesado que hace el código. Los frenos más comunes:",
      },
      {
        type: "list",
        items: [
          "**Funciones síncronas** en las rutas, como `readFileSync` o `bcrypt.hashSync`: congelan el servidor para todos mientras corren.",
          "**Consultas N+1**: una consulta por cada elemento de una lista dentro de un bucle, en lugar de una sola.",
          "**Sin límites**: listas sin paginar o `JSON.stringify` de objetos gigantes en cada respuesta.",
          "**Compresión en Node**: comprimir en el proxy o la CDN libera CPU para tu lógica.",
        ],
      },
      {
        type: "compare",
        caption: "Promedio frente a percentiles en la misma API",
        columns: ["Promedio", "p99"],
        rows: [
          { label: "Qué cuenta", values: ["La experiencia «típica»", "La experiencia del 1 % más lento"] },
          { label: "Una consulta lenta cada 100", values: ["Casi no se mueve", "Se dispara: la ves enseguida"] },
          { label: "Para alertas", values: ["Llega tarde", "Avisa a tiempo"] },
        ],
      },
      {
        type: "try",
        prompt: "La ruta `GET /pedidos` tarda 3 segundos con 50 pedidos. En el código ves un `for` que, por cada pedido, hace `await db.clientes.buscar(pedido.clienteId)`. ¿Qué pasa y cómo lo arreglas?",
        answer: "Es un N+1: 1 consulta para los pedidos y 50 más para los clientes, una detrás de otra. Se arregla con una sola consulta que traiga todos los clientes juntos (por ejemplo, con `WHERE id IN (...)` o un `JOIN`) y uniéndolos en memoria.",
      },
      {
        type: "check",
        question: "Antes de un evento de ofertas, ¿cuál es la mejor forma de saber cuántos servidores vas a necesitar?",
        options: [
          "Calcularlo a partir del promedio de latencia de un día normal, multiplicado por el tráfico que esperas.",
          "Hacer una prueba de carga con `autocannon` o k6 contra un entorno parecido a producción y mirar el p99 y los errores.",
          "Duplicar los servidores por las dudas, porque en ofertas el tráfico nunca pasa del doble de lo normal.",
        ],
        answer: 1,
        explanation: "Una prueba de carga muestra cómo se comporta la API con el tráfico esperado, dónde aparece el cuello de botella y cuántas réplicas necesitas para mantener el p99 en tu objetivo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya ves lo que pasa dentro de tu API. En la próxima lección la llevas a producción: health checks, timeouts que no peleen con el balanceador y un apagado que no corte peticiones a la mitad.",
      },
    ],
    keyTakeaways: [
      "Usa logs estructurados en JSON con un id por petición, que también va en la respuesta.",
      "Nunca registres contraseñas, tokens ni cookies: usa `redact`.",
      "Mira la latencia por percentiles (p95, p99), no el promedio.",
      "Los frenos típicos son código síncrono, consultas N+1 y respuestas sin límites.",
    ],
  },
  {
    slug: "express-despliegue-y-apagado-ordenado",
    title: "Desplegar y apagar sin cortar peticiones",
    summary: "Prepara Express para producción: NODE_ENV, health checks, keepAliveTimeout alineado con el balanceador y apagado ordenado ante SIGTERM.",
    skillId: "express",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "preparar una API para producción con health checks, timeouts alineados con el balanceador y apagado ante `SIGTERM`.",
    blocks: [
      {
        type: "p",
        text: "Cada vez que despliegas una versión nueva, algunos usuarios ven un error 502 y unos pedidos quedan a medio guardar. Y bajo carga aparecen 502 sueltos que nadie puede reproducir. El código de la API está bien: lo que falla es cómo arranca, cómo se apaga y cómo convive con el balanceador.",
      },
      { type: "h2", text: "Antes de arrancar" },
      {
        type: "list",
        items: [
          "`NODE_ENV=production`: Express y muchas librerías activan optimizaciones y el manejador por defecto deja de mostrar trazas.",
          "`helmet` o `app.disable(\"x-powered-by\")` y `trust proxy` con el número exacto de proxies.",
          "Una versión LTS de Node, instalación con `npm ci --omit=dev` y el proceso corriendo como un usuario sin privilegios.",
        ],
      },
      {
        type: "term",
        term: "Health check",
        definition: "una ruta que la plataforma consulta cada pocos segundos para saber si tu app está viva y si puede recibir tráfico. Si falla, deja de mandarle pedidos o la reinicia.",
      },
      {
        type: "code",
        lang: "js",
        code: `let listo = true;
app.get("/healthz", (req, res) => res.sendStatus(200));           // ¿el proceso vive?
app.get("/readyz", (req, res) => res.sendStatus(listo ? 200 : 503)); // ¿le mando tráfico?

const server = app.listen(Number(process.env.PORT ?? 3000));
server.keepAliveTimeout = 65_000; // más que el tiempo de inactividad del balanceador
server.headersTimeout = 66_000;   // y este, un poco más`,
        caption: "Dos health checks y los timeouts alineados con el balanceador.",
      },
      {
        type: "p",
        text: "`/healthz` responde si el proceso está vivo; `/readyz` responde si puede atender. Están separados porque al apagarte quieres decir «sigo vivo, pero no me mandes más» sin que te reinicien. Mantén `/healthz` simple: si consulta la base y la base tiene un problema, la plataforma reiniciará todos tus servidores a la vez sin arreglar nada.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Node cierra por defecto las conexiones inactivas a los 5 segundos. Muchos balanceadores de la nube las mantienen 60 segundos. El balanceador reusa una conexión que Node ya cerró y el usuario recibe un 502 al azar. Pon `keepAliveTimeout` por encima del tiempo de inactividad de tu balanceador.",
      },
      {
        type: "check",
        question: "Bajo carga ves errores 502 aleatorios, sin ningún error en los logs de tu app. El balanceador tiene un tiempo de inactividad de 60 segundos y no tocaste `keepAliveTimeout`. ¿Qué es lo más probable?",
        options: [
          "Un bug en una ruta que no se registra, porque los errores que ocurren bajo carga nunca llegan a los logs.",
          "Node cierra conexiones a los 5 segundos que el balanceador todavía cree abiertas y reutiliza.",
          "Falta memoria en el servidor y el proceso se reinicia sin dejar rastro en los logs.",
        ],
        answer: 1,
        explanation: "El pedido nunca llega a tu app, por eso no hay logs. Es un fallo clásico de Node detrás de un balanceador y se arregla subiendo `keepAliveTimeout` por encima de los 60 segundos.",
      },
      { type: "h2", text: "Apagar sin cortar a nadie" },
      {
        type: "term",
        term: "SIGTERM",
        definition: "la señal que la plataforma le manda a tu proceso para pedirle que termine. Después de unos segundos de gracia, si no terminó, lo mata a la fuerza.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como cerrar un restaurante: a las 23 pones el cartel de «cerrado» en la puerta, pero no echas a quien ya está comiendo. Cuando el último cliente paga, apagas las luces. Si te apuras y apagas las luces con gente adentro, quedan cuentas sin cobrar.",
      },
      {
        type: "code",
        lang: "js",
        code: `async function apagar() {
  listo = false;                                     // 1) /readyz pasa a 503
  setTimeout(() => process.exit(1), 25_000).unref(); // 2) tope por si algo se cuelga
  server.close(async () => {                         // 3) espera a que terminen las peticiones
    await db.end();                                  // 4) cierra la base
    process.exitCode = 0;
  });
  server.closeIdleConnections();                     // suelta las conexiones sin uso
}
process.on("SIGTERM", apagar);
process.on("SIGINT", apagar);`,
      },
      {
        type: "p",
        text: "Al recibir `SIGTERM`, `/readyz` empieza a fallar y el balanceador deja de mandarte tráfico. `server.close` deja de aceptar conexiones nuevas y espera a que terminen las que están en curso. Recién entonces cierras la base. El temporizador es un tope: si algo se cuelga, sales antes de que te maten.",
      },
      {
        type: "try",
        prompt: "Tu `Dockerfile` termina con `CMD npm start`. Al desplegar, el apagado ordenado nunca se ejecuta y el proceso muere a los 30 segundos. ¿Qué está pasando?",
        answer: "Con `npm start`, la señal `SIGTERM` la recibe `npm`, que no siempre se la pasa a Node, así que tu `apagar` nunca corre y la plataforma termina matando el proceso. Usa `CMD [\"node\", \"src/server.js\"]` para que Node reciba la señal directamente.",
      },
      {
        type: "p",
        text: "Para escalar, en lugar de un servidor más grande se suman réplicas detrás del balanceador. Eso funciona solo si tu app **no guarda estado en memoria**: sesiones, contadores de rate limiting y cachés compartidas tienen que vivir en Redis o en la base, como viste en las lecciones anteriores.",
      },
      {
        type: "check",
        question: "Pasas de 1 a 3 réplicas y de repente los usuarios «pierden» su sesión al azar. ¿Qué revisas primero?",
        options: [
          "Que las 3 réplicas tengan la misma versión de Node, porque cada versión firma la sesión distinto.",
          "Que las sesiones vivan en un almacén compartido y no en la memoria de cada proceso.",
          "Que `keepAliveTimeout` sea el mismo en las tres.",
        ],
        answer: 1,
        explanation: "Con el almacén en memoria, cada réplica conoce solo las sesiones que creó ella. Según adónde caiga la petición, la sesión «existe» o no. Un almacén compartido lo resuelve.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes una API lista para un equipo real. La última lección junta los errores más comunes que viste en la ruta, organizados por su síntoma, para que los reconozcas rápido cuando aparezcan.",
      },
    ],
    keyTakeaways: [
      "En producción: `NODE_ENV=production`, Node LTS, `npm ci --omit=dev` y `trust proxy` correcto.",
      "Separa `/healthz` (está vivo) de `/readyz` (puede recibir tráfico).",
      "Pon `keepAliveTimeout` por encima del tiempo de inactividad del balanceador.",
      "Ante `SIGTERM`: deja de estar listo, espera las peticiones en curso, cierra la base y sal.",
    ],
  },
  {
    slug: "express-errores-comunes",
    title: "Los errores más comunes (y cómo detectarlos)",
    summary: "Repasa los fallos típicos de una API Express ordenados por su síntoma: peticiones colgadas, body vacío, 502 al azar, sesiones perdidas y más.",
    skillId: "express",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "diagnosticar los fallos típicos de una API Express a partir de su síntoma, antes de que lleguen a producción.",
    blocks: [
      {
        type: "p",
        text: "Es viernes, alguien del equipo te escribe: «la API anda rara». Sin más datos. Los fallos de una API Express casi siempre vienen de un puñado de causas conocidas, y cada una deja un síntoma reconocible. Aprender a ir del síntoma a la causa te ahorra horas de prueba y error.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es lo que hace un buen mecánico: no desarma el motor entero. Escucha el ruido, pregunta cuándo aparece y, por experiencia, sabe que ese chirrido al frenar casi siempre son las pastillas. Esta lección es tu lista de ruidos conocidos.",
      },
      { type: "h2", text: "Síntomas en tu computadora" },
      {
        type: "compare",
        caption: "Del síntoma a la causa más probable",
        columns: ["Causa más probable", "Arreglo"],
        rows: [
          { label: "La petición queda esperando", values: ["Un middleware no responde ni llama a `next()`", "Revisa cada rama: responder o `next()`"] },
          { label: "`ERR_HTTP_HEADERS_SENT`", values: ["Se responde dos veces", "`return` en las ramas tempranas"] },
          { label: "`req.body` es `undefined`", values: ["Falta el parser, va después de la ruta o falta `Content-Type`", "Registra `express.json()` antes de las rutas"] },
          { label: "Una ruta nunca se ejecuta", values: ["Otra anterior coincide primero", "Rutas fijas antes que las de parámetros"] },
          { label: "La app no arranca tras actualizar", values: ["Rutas con sintaxis de Express 4", "`*nombre` y llaves para opcionales"] },
        ],
      },
      {
        type: "check",
        question: "Un `POST /api/v1/pedidos` desde Postman llega con `req.body` en `undefined`, pero desde el frontend funciona. ¿Qué revisas primero?",
        options: [
          "Que el router de pedidos esté montado en la misma ruta que usa el frontend.",
          "Que Postman esté mandando la cabecera `Content-Type: application/json`.",
          "Que el servidor tenga suficiente memoria.",
        ],
        answer: 1,
        explanation: "Si el frontend funciona, el parser está bien registrado. La diferencia está en la petición: sin el `Content-Type` correcto, `express.json()` no actúa y en Express 5 `req.body` queda `undefined`.",
      },
      { type: "h2", text: "Síntomas en producción" },
      {
        type: "compare",
        caption: "Los que solo aparecen con tráfico real",
        columns: ["Causa más probable", "Arreglo"],
        rows: [
          { label: "502 al azar bajo carga", values: ["`keepAliveTimeout` menor que el del balanceador", "Subirlo por encima"] },
          { label: "Sesiones que se pierden", values: ["Almacén en memoria con varias réplicas", "Redis o la base"] },
          { label: "Cookies de sesión que no se guardan", values: ["Falta `trust proxy` y `secure` no ve HTTPS", "`trust proxy` con los saltos exactos"] },
          { label: "Todos comparten el límite de peticiones", values: ["`req.ip` es la del balanceador", "Configurar `trust proxy`"] },
          { label: "Respuestas de error con trazas", values: ["Sin `NODE_ENV=production` ni manejador propio", "Ambas cosas"] },
        ],
      },
      {
        type: "p",
        text: "Fíjate en un patrón: casi todos los de producción vienen de que la app **no sabe que está detrás de un proxy** o **guarda estado en memoria**. Dos preguntas para cualquier fallo raro: ¿la app ve las IPs y el protocolo reales? ¿Funciona igual con varias réplicas?",
      },
      {
        type: "check",
        question: "La API funciona perfecto en tu computadora, pero en producción los usuarios inician sesión y en la siguiente pantalla aparecen desconectados. Hay una sola réplica. ¿Qué revisas primero?",
        options: [
          "Que el almacén de sesiones sea compartido, porque si no lo es cada pedido puede perder la sesión.",
          "Que esté configurado `trust proxy`: sin él, Express cree que la conexión es HTTP y no manda la cookie `secure`.",
          "Que el JWT no esté vencido, porque en producción los tokens duran menos que en tu computadora.",
        ],
        answer: 1,
        explanation: "Con una sola réplica, el almacén no es el problema. El balanceador termina HTTPS y le habla a tu app por HTTP; sin `trust proxy`, `express-session` no envía una cookie `secure` por una conexión que cree insegura.",
      },
      { type: "h2", text: "Los que no hacen ruido" },
      {
        type: "p",
        text: "Los peores errores no generan ningún mensaje: todo «funciona». Son los de seguridad, y solo se encuentran con revisión de código y tests escritos a propósito:",
      },
      {
        type: "list",
        items: [
          "**IDOR**: una consulta que busca por id sin filtrar por el dueño.",
          "**Asignación masiva**: guardar `req.body` en lugar del resultado validado.",
          "**Promesas sin `await`**: errores que se escapan del manejador y pueden tumbar el proceso.",
          "**CORS abierto con credenciales**: cualquier sitio lee los datos de tus usuarios.",
        ],
      },
      {
        type: "code",
        lang: "js",
        code: `// ¿Cuántos de los errores de esta lección encuentras aquí?
app.patch("/api/v1/perfil/:id", async (req, res) => {
  if (!req.usuario) res.sendStatus(401);
  enviarAviso(req.usuario.email);
  await db.usuarios.actualizar(req.params.id, req.body);
  res.json({ ok: true });
});
app.use(express.json());`,
      },
      {
        type: "try",
        prompt: "Encuentra al menos cinco problemas en la ruta de arriba y di cómo arreglarías cada uno.",
        answer: "1) Falta `return` en el 401: la función sigue y responde dos veces. 2) `enviarAviso` sin `await` ni `.catch`: si falla, el error se escapa. 3) Actualiza por `req.params.id` sin comprobar que sea el perfil de quien pide (IDOR): usa `req.usuario.id`. 4) Guarda `req.body` sin validar (asignación masiva): usa un esquema y el resultado validado. 5) `express.json()` está después de la ruta: `req.body` llega `undefined`. Extra: `{ ok: true }` con 200 en lugar de devolver el perfil actualizado o un 204.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Convierte esta lección en una lista de revisión para los pull requests de tu equipo: orden de middleware, `return` al responder, `await` en todo, validación con esquema, filtro por dueño, `trust proxy`, estado fuera de la memoria. Cinco minutos de revisión evitan la mayoría de estos fallos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes construir, proteger, probar y desplegar una API con Express 5 en un equipo real. Para seguir, la ruta de TypeScript le da tipos a todo esto, la de PostgreSQL profundiza en la base de datos y la de Docker empaqueta tu API para cualquier nube.",
      },
    ],
    keyTakeaways: [
      "Cada fallo típico de Express deja un síntoma reconocible: aprende a ir del síntoma a la causa.",
      "En local: peticiones colgadas, respuestas dobles, `req.body` indefinido y rutas en mal orden.",
      "En producción, casi todo viene de no conocer el proxy o de guardar estado en memoria.",
      "Los errores de seguridad no hacen ruido: búscalos con revisión de código y tests a propósito.",
    ],
  },
];

export default lessons;
