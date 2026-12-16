import type { Track } from "../types";

const track: Track = {
  slug: "express",
  title: "Express 5 de cero a producción",
  description:
    "Construye APIs sólidas con Express 5: rutas, middleware, errores asíncronos, validación, autenticación, seguridad, testing con supertest y despliegue.",
  kind: "tecnologia",
  icon: "🚂",
  skillIds: ["express"],
  lessons: [
    {
      slug: "express-primeros-pasos-app-y-rutas",
      title: "Express 5: tu primera app y el enrutado",
      summary:
        "Crea tu primera API con Express 5, entiende cómo se registran rutas por método, cómo responder y por qué separar la app del servidor.",
      skillId: "express",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Express es el framework web más usado del ecosistema Node. Su propuesta es mínima a propósito: un **enrutador**, un sistema de **middleware** y unos cuantos atajos sobre `req` y `res`. No impone estructura de carpetas, ORM ni motor de plantillas. Esa libertad es su gran ventaja y también su trampa: las decisiones de arquitectura son tuyas, y en esta ruta aprenderás a tomarlas bien.",
        },
        {
          type: "p",
          text: "En 2025 Express 5 pasó a ser la versión por defecto en npm tras años de desarrollo. Requiere Node 18 o superior y trae cambios importantes: los errores de manejadores `async` se propagan solos, la sintaxis de rutas es más estricta y segura, y se eliminaron APIs antiguas. Todo lo que verás aquí es Express 5.",
        },
        { type: "h2", text: "Una API mínima" },
        {
          type: "code",
          lang: "js",
          code: `// src/app.js
import express from "express";

export function crearApp() {
  const app = express();
  app.use(express.json()); // parsea cuerpos JSON en req.body

  const libros = new Map([[1, { id: 1, titulo: "Rayuela", autor: "Cortázar" }]]);
  let siguienteId = 2;

  app.get("/salud", (req, res) => {
    res.json({ estado: "ok" });
  });

  app.get("/libros", (req, res) => {
    res.json([...libros.values()]);
  });

  app.post("/libros", (req, res) => {
    const libro = { id: siguienteId++, titulo: req.body.titulo, autor: req.body.autor };
    libros.set(libro.id, libro);
    res.status(201).location(\`/libros/\${libro.id}\`).json(libro);
  });

  app.delete("/libros/:id", (req, res) => {
    const borrado = libros.delete(Number(req.params.id));
    res.sendStatus(borrado ? 204 : 404);
  });

  return app;
}

// src/server.js
import { crearApp } from "./app.js";

const PORT = Number(process.env.PORT ?? 3000);
crearApp().listen(PORT, (err) => {
  if (err) throw err; // Express 5 pasa los errores de listen al callback
  console.log(\`API en http://localhost:\${PORT}\`);
});`,
          caption: "La app se construye en una función y el servidor solo la pone a escuchar.",
        },
        {
          type: "p",
          text: "Cada llamada `app.METODO(ruta, manejador)` registra una ruta para un método HTTP concreto. Express las recorre **en el orden en que las registraste** y ejecuta la primera que coincide con el método y la ruta. El manejador recibe `req` (la petición, enriquecida con `params`, `query`, `body`, `get()` para cabeceras…) y `res` (la respuesta, con métodos encadenables).",
        },
        {
          type: "p",
          text: "Express también responde automáticamente a `HEAD` usando tu ruta `GET` (sin enviar el cuerpo) y a `OPTIONS` con la cabecera `Allow`. No necesitas registrar esas rutas a mano, aunque middleware como `cors` interceptan `OPTIONS` para las peticiones preflight del navegador.",
        },
        { type: "h2", text: "Responder correctamente" },
        {
          type: "list",
          items: [
            "`res.json(obj)`: serializa a JSON y fija `Content-Type: application/json`.",
            "`res.status(201)`: fija el código de estado; es encadenable. En Express 5 solo acepta enteros entre 100 y 999.",
            "`res.sendStatus(204)`: fija el código y envía la respuesta en un solo paso.",
            "`res.send(texto)`: envía un string o un `Buffer`, adivinando el tipo de contenido.",
            "`res.set(cabecera, valor)`, `res.location(url)` y `res.redirect(303, url)` para cabeceras y redirecciones.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cada petición debe recibir **exactamente una** respuesta. Si llamas dos veces a `res.json` verás el error `ERR_HTTP_HEADERS_SENT`; si no llamas a ninguna, el cliente esperará hasta un timeout. Usa `return res.json(...)` en las ramas tempranas para no seguir ejecutando.",
        },
        { type: "h2", text: "Varias operaciones sobre un mismo recurso" },
        {
          type: "p",
          text: "Cuando una ruta admite varios métodos, `app.route` evita repetir la cadena y agrupa visualmente las operaciones del recurso. Si el cliente usa un método que no registraste, Express responde 404; si quieres el más preciso 405 Method Not Allowed, añade un `.all()` al final que lo devuelva con la cabecera `Allow`.",
        },
        {
          type: "code",
          lang: "js",
          code: `app
  .route("/libros/:id")
  .get(obtenerLibro)
  .put(reemplazarLibro)
  .patch(actualizarLibro)
  .all((req, res) => res.set("Allow", "GET, PUT, PATCH").sendStatus(405));`,
        },
        { type: "h2", text: "Por qué separar app y servidor" },
        {
          type: "p",
          text: "Separar `crearApp()` de la llamada a `listen` parece un detalle, pero tiene consecuencias: los tests pueden crear la app sin abrir un puerto, puedes pasarle dependencias (base de datos, logger, reloj) como argumentos, y el archivo del servidor se queda a cargo solo del ciclo de vida: puerto, señales y apagado. Para desarrollo, `node --watch --env-file=.env src/server.js` reinicia al guardar sin instalar nodemon.",
        },
        {
          type: "p",
          text: "El ejemplo anterior tiene problemas deliberados que resolveremos en las próximas lecciones: no valida `req.body`, convierte `req.params.id` con `Number` sin comprobar el resultado y guarda los datos en memoria. Son exactamente los atajos que llegan a producción cuando nadie los revisa.",
        },
      ],
      keyTakeaways: [
        "Express 5 es la versión por defecto: requiere Node 18+ y propaga errores async.",
        "Las rutas se evalúan en orden de registro y gana la primera que coincide.",
        "Cada petición debe recibir exactamente una respuesta; usa `return` en ramas tempranas.",
        "`app.route` agrupa los métodos de un recurso.",
        "Construye la app en una función y deja `listen` en un archivo aparte.",
      ],
    },
    {
      slug: "express-parametros-de-ruta-y-query",
      title: "Parámetros de ruta, query strings y la sintaxis de Express 5",
      summary:
        "Domina la sintaxis de rutas de Express 5: parámetros, segmentos opcionales, comodines con nombre, query strings y cómo convertir y validar sus valores.",
      skillId: "express",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Una API recibe datos por tres vías principales: la **ruta** (`/usuarios/42`), la **query string** (`?pagina=2&orden=fecha`) y el **cuerpo**. Esta lección cubre las dos primeras, que es donde Express 5 introdujo más cambios respecto a la versión 4.",
        },
        { type: "h2", text: "Parámetros de ruta" },
        {
          type: "p",
          text: "Un segmento que empieza por `:` es un parámetro: coincide con un segmento no vacío y su valor, ya decodificado, aparece en `req.params`. Los valores son siempre **strings**, así que `req.params.id` en `/usuarios/42` vale `\"42\"`, no `42`.",
        },
        {
          type: "code",
          lang: "js",
          code: `// Parámetro simple
app.get("/usuarios/:id", (req, res) => res.json({ id: req.params.id }));

// Varios parámetros y texto literal
app.get("/repos/:owner/:repo/issues/:numero", (req, res) => res.json(req.params));

// Segmento opcional con llaves: /archivos/informe y /archivos/informe.pdf
app.get("/archivos/:nombre{.:ext}", (req, res) => {
  res.json({ nombre: req.params.nombre, ext: req.params.ext ?? "html" });
});

// Comodín con nombre: captura uno o más segmentos como ARRAY
app.get("/docs/*ruta", (req, res) => {
  res.json({ segmentos: req.params.ruta }); // /docs/a/b/c → ["a", "b", "c"]
});

// Para que el comodín incluya también /docs, hazlo opcional
app.get("/ayuda{/*ruta}", (req, res) => res.json(req.params.ruta ?? []));`,
          caption: "Sintaxis de rutas de Express 5, basada en path-to-regexp v8.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Al migrar desde Express 4: `*` suelto ya no es válido (usa `/*splat` o `/{*splat}`), el `?` para opcionales se sustituye por llaves `{...}` y no se admiten caracteres de expresión regular dentro de los strings de ruta. Para patrones complejos pasa un objeto `RegExp`. Estas restricciones eliminan una familia entera de vulnerabilidades ReDoS de versiones anteriores.",
        },
        { type: "h2", text: "Coincidencia y orden" },
        {
          type: "p",
          text: "Por defecto, las rutas no distinguen mayúsculas (`/Usuarios` coincide con `/usuarios`) y toleran una barra final (`/usuarios/`). Como gana la primera ruta que coincide, registra las específicas antes que las genéricas: si `/usuarios/:id` va antes que `/usuarios/yo`, la segunda nunca se ejecutará porque `yo` encaja como `:id`.",
        },
        {
          type: "p",
          text: "`app.param('id', fn)` ejecuta una función cada vez que una ruta contiene ese parámetro. Es útil para cargar el recurso una sola vez, por ejemplo buscar el usuario y dejarlo en `res.locals.usuario`, o responder 404 de forma centralizada.",
        },
        {
          type: "p",
          text: "Recuerda que los parámetros se decodifican: `/usuarios/ana%20l%C3%B3pez` llega como `\"ana lópez\"`. Si el cliente envía una secuencia de escape malformada como `%E0%A4%A`, Express responde 400 antes de llegar a tu código. Y como un parámetro coincide con cualquier segmento no vacío, comprobar que `:id` es un UUID o un entero válido sigue siendo responsabilidad tuya; un `Number(\"abc\")` silencioso que devuelve `NaN` acaba en consultas extrañas a la base de datos.",
        },
        { type: "h2", text: "Query strings" },
        {
          type: "p",
          text: "`req.query` contiene los parámetros de la query string. En Express 5 el parser por defecto es el **simple**, basado en `node:querystring`: produce strings, y arrays cuando una clave se repite (`?tag=a&tag=b` da `[\"a\", \"b\"]`), pero no objetos anidados. Si necesitas la sintaxis `filtro[precio][min]=10`, activa el parser extendido con `app.set('query parser', 'extended')`, sabiendo que aceptar estructuras anidadas amplía la superficie de ataque.",
        },
        {
          type: "code",
          lang: "js",
          code: `app.get("/productos", (req, res) => {
  const pagina = Number.parseInt(String(req.query.pagina ?? "1"), 10);
  const porPagina = Math.min(Number.parseInt(String(req.query.porPagina ?? "20"), 10), 100);
  const orden = ["precio", "nombre", "fecha"].includes(req.query.orden) ? req.query.orden : "fecha";

  if (!Number.isInteger(pagina) || pagina < 1 || !Number.isInteger(porPagina) || porPagina < 1) {
    return res.status(400).json({ error: "Paginación inválida" });
  }
  const tags = [req.query.tag ?? []].flat(); // string o array → siempre array

  res.json(catalogo.buscar({ pagina, porPagina, orden, tags }));
});`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Nunca asumas el tipo de un valor de `req.query`: el cliente puede enviar una clave repetida y convertir tu string en un array. En la lección de validación verás cómo resolverlo de forma sistemática con un esquema, y por qué en Express 5 no puedes reasignar `req.query`.",
        },
        { type: "h2", text: "Qué va en la ruta y qué en la query" },
        {
          type: "list",
          items: [
            "La **ruta** identifica el recurso: `/pedidos/123`, `/usuarios/42/direcciones`.",
            "La **query** modifica cómo lo obtienes: filtros, orden, paginación, campos a incluir.",
            "Evita meter datos sensibles en cualquiera de las dos: las URLs acaban en logs de proxies, historiales y cabeceras `Referer`.",
            "Usa límites razonables (`porPagina` máximo 100) para que nadie pueda pedirte un millón de filas de golpe.",
          ],
        },
      ],
      keyTakeaways: [
        "`req.params` y `req.query` contienen strings: convierte y valida antes de usarlos.",
        "Express 5 usa llaves para opcionales y comodines con nombre que devuelven arrays.",
        "Registra las rutas específicas antes que las genéricas.",
        "El query parser por defecto es simple: claves repetidas dan arrays, sin objetos anidados.",
        "La ruta identifica el recurso; la query filtra, ordena y pagina.",
      ],
    },
    {
      slug: "express-middleware-y-orden",
      title: "Middleware: el corazón de Express",
      summary:
        "Entiende qué es un middleware, cómo funciona next(), por qué el orden de registro lo es todo y cuáles son los middleware imprescindibles.",
      skillId: "express",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Una aplicación Express es, en esencia, una **lista de funciones** por la que pasa cada petición. Cada función, llamada middleware, puede leer y modificar `req` y `res`, responder y terminar el ciclo, o pasar el control a la siguiente con `next()`. Las rutas que viste en la lección anterior también son middleware: simplemente solo se ejecutan para un método y una ruta concretos.",
        },
        { type: "h2", text: "Anatomía de un middleware" },
        {
          type: "code",
          lang: "js",
          code: `import { randomUUID } from "node:crypto";

// 1) Asigna un id a cada petición y lo devuelve en una cabecera
function idDePeticion(req, res, next) {
  req.id = req.get("x-request-id") ?? randomUUID();
  res.set("x-request-id", req.id);
  next();
}

// 2) Mide la duración cuando la respuesta termina
function cronometro(req, res, next) {
  const inicio = process.hrtime.bigint();
  res.on("finish", () => {
    const ms = Number(process.hrtime.bigint() - inicio) / 1e6;
    console.log(JSON.stringify({ id: req.id, metodo: req.method, ruta: req.originalUrl, status: res.statusCode, ms }));
  });
  next();
}

// 3) Una fábrica de middleware configurable
const requiereCabecera = (nombre) => (req, res, next) => {
  if (!req.get(nombre)) return res.status(400).json({ error: \`Falta la cabecera \${nombre}\` });
  next();
};

app.use(idDePeticion);
app.use(cronometro);
app.use("/api", express.json({ limit: "100kb" }));
app.post("/api/pedidos", requiereCabecera("idempotency-key"), crearPedido);`,
          caption: "Middleware global, montado en una ruta y aplicado a una sola ruta.",
        },
        {
          type: "p",
          text: "Un middleware tiene tres salidas posibles: **responder** (y no llamar a `next`), **continuar** con `next()`, o **señalar un error** con `next(err)`, que salta directamente al siguiente middleware de errores. Si no hace ninguna de las tres, la petición se queda colgada. El patrón de fábrica, una función que recibe opciones y devuelve el middleware, es el que usan casi todas las librerías: `express.json(opciones)`, `cors(opciones)`, `helmet(opciones)`.",
        },
        { type: "h2", text: "El orden lo es todo" },
        {
          type: "p",
          text: "Express ejecuta los middleware **en el orden en que los registras**. Un error clásico es registrar `express.json()` después de las rutas: cuando la ruta se ejecuta, `req.body` aún es `undefined`. Un orden razonable para una API es:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Infraestructura: id de petición, logs, `helmet`, CORS.",
            "Limitación: rate limiting y límites de tamaño, antes de gastar CPU en parsear.",
            "Parseo: `express.json()`, `express.urlencoded()`, cookies.",
            "Autenticación global o por grupo de rutas.",
            "Rutas de la aplicación.",
            "Manejador 404 para lo que no coincidió con nada.",
            "Middleware de errores, siempre el último.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Llamar a `next()` después de responder hace que la cadena siga y que otro middleware intente responder de nuevo, provocando `ERR_HTTP_HEADERS_SENT`. Usa `return res...` o `return next()` para dejar claro que la función termina ahí.",
        },
        { type: "h2", text: "app.use y montaje por ruta" },
        {
          type: "p",
          text: "`app.use(ruta, mw)` ejecuta el middleware para cualquier método cuando la ruta de la petición **empieza** por la indicada, respetando segmentos completos: `/api` coincide con `/api` y `/api/pedidos`, pero no con `/apix`. Dentro del middleware montado, `req.path` es relativo al punto de montaje, mientras que `req.originalUrl` conserva la URL completa, que es la que quieres en los logs.",
        },
        {
          type: "p",
          text: "Puedes pasar varios middleware a una misma ruta, o un array de ellos, y se ejecutarán en orden: `app.post('/pedidos', autenticar, validar(esquema), crearPedido)`. Dentro de un grupo de manejadores de una ruta, `next('route')` salta los manejadores restantes de esa ruta y continúa con la siguiente ruta que coincida, un recurso poco usado pero útil para variantes de una misma URL.",
        },
        { type: "h2", text: "Middleware integrados y habituales" },
        {
          type: "list",
          items: [
            "`express.json()`, `express.urlencoded()`, `express.text()` y `express.raw()`: parsean el cuerpo según el `Content-Type`.",
            "`express.static(carpeta)`: sirve archivos estáticos.",
            "`helmet`: cabeceras de seguridad. `cors`: política CORS. `express-rate-limit`: límites de peticiones.",
            "`pino-http`: logs estructurados por petición, mucho más útiles en producción que `morgan`.",
            "`cookie-parser` y `express-session` cuando trabajas con cookies y sesiones.",
          ],
        },
        { type: "h2", text: "Compartir datos entre middleware" },
        {
          type: "p",
          text: "Para pasar datos de un middleware al siguiente, usa `res.locals`, un objeto que vive solo durante la petición y que Express también expone a las plantillas. Añadir propiedades a `req` (como `req.id` o `req.usuario`) es igual de común; si usas TypeScript, declara esas propiedades ampliando la interfaz `Request` para que el compilador las conozca. Lo que nunca debes hacer es guardar datos de una petición en variables del módulo: las peticiones concurrentes se los pisarían entre sí.",
        },
      ],
      keyTakeaways: [
        "Un middleware responde, llama a `next()` o llama a `next(err)`; nunca nada.",
        "Express ejecuta los middleware en orden de registro: parsea antes de las rutas.",
        "`app.use('/api', mw)` coincide por segmentos completos de prefijo.",
        "No llames a `next()` después de responder; usa `return`.",
        "Comparte datos por petición con `res.locals` o `req`, nunca con variables globales.",
      ],
    },
    {
      slug: "express-manejo-de-errores",
      title: "Manejo de errores en Express 5",
      summary:
        "Aprovecha la propagación automática de errores async de Express 5, escribe un middleware de errores centralizado y responde con un formato consistente.",
      skillId: "express",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "En Express 4, un `throw` dentro de un manejador `async` producía una promesa rechazada que nadie capturaba: la petición se quedaba colgada y, en Node moderno, el proceso podía caerse. Medio ecosistema dependía de `express-async-errors` o de envolver cada ruta en un `try/catch`. **Express 5 lo resuelve de serie**: si un manejador o middleware devuelve una promesa rechazada, Express llama a `next(err)` por ti.",
        },
        { type: "h2", text: "Cómo llega un error al manejador" },
        {
          type: "list",
          items: [
            "Un `throw` síncrono dentro de un middleware o ruta.",
            "Una promesa rechazada devuelta por una función `async` (nuevo en Express 5).",
            "Una llamada explícita a `next(err)`, por ejemplo desde un callback.",
          ],
        },
        {
          type: "p",
          text: "En los tres casos, Express salta todos los middleware normales y busca el siguiente middleware **de errores**, que se reconoce porque declara exactamente cuatro parámetros: `(err, req, res, next)`. Express cuenta los parámetros de la función, así que aunque no uses `next`, tienes que declararlo.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "La propagación automática solo cubre la promesa que devuelve el manejador. Un error lanzado dentro de un `setTimeout`, de un callback de evento o de una promesa que no esperas con `await` sigue escapando de Express. Haz `await` de todo lo que lanzas.",
        },
        { type: "h2", text: "Errores de dominio con status" },
        {
          type: "code",
          lang: "js",
          code: `// src/errores.js
export class HttpError extends Error {
  constructor(status, mensaje, { code, detalles, cause } = {}) {
    super(mensaje, { cause });
    this.name = "HttpError";
    this.status = status;
    this.code = code;
    this.detalles = detalles;
  }
}
export const noEncontrado = (recurso) => new HttpError(404, \`\${recurso} no encontrado\`, { code: "NOT_FOUND" });

// src/rutas/pedidos.js
router.get("/:id", async (req, res) => {
  const pedido = await pedidos.buscar(req.params.id); // si la BD falla, Express 5 lo captura
  if (!pedido) throw noEncontrado("Pedido");
  res.json(pedido);
});`,
        },
        { type: "h2", text: "El manejador centralizado" },
        {
          type: "code",
          lang: "js",
          code: `// Después de todas las rutas
app.use((req, res) => {
  res.status(404).json({ error: { code: "NOT_FOUND", mensaje: \`No existe \${req.method} \${req.path}\` } });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err); // la respuesta ya empezó: deja que Express cierre la conexión

  // Errores del parser de JSON de express.json()
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: { code: "JSON_INVALIDO", mensaje: "El cuerpo no es JSON válido" } });
  }
  if (err.type === "entity.too.large") {
    return res.status(413).json({ error: { code: "CUERPO_GRANDE", mensaje: "Cuerpo demasiado grande" } });
  }

  const status = Number.isInteger(err.status) && err.status >= 400 && err.status < 600 ? err.status : 500;
  if (status >= 500) req.log?.error({ err }, "error no controlado");

  res.status(status).json({
    error: {
      code: err.code ?? (status >= 500 ? "INTERNAL" : "ERROR"),
      mensaje: status >= 500 ? "Error interno del servidor" : err.message,
      detalles: status < 500 ? err.detalles : undefined,
      requestId: req.id,
    },
  });
});`,
          caption: "Un solo lugar decide qué ve el cliente y qué se registra.",
        },
        {
          type: "p",
          text: "Hay varias decisiones importantes en ese código. Los errores 4xx muestran su mensaje porque los provocó el cliente y le ayudan a corregir la petición; los 5xx muestran un mensaje genérico porque podrían filtrar detalles internos como consultas SQL, rutas de archivos o nombres de tablas. El `requestId` permite al cliente reportar un problema y a ti encontrar exactamente esa petición en los logs.",
        },
        {
          type: "p",
          text: "Si no defines un manejador de errores, Express usa el suyo por defecto, que responde con HTML y, si `NODE_ENV` no es `production`, **incluye la traza completa**. Es útil en tu máquina, pero un servidor desplegado sin `NODE_ENV=production` y sin manejador propio regala información a cualquier atacante.",
        },
        { type: "h2", text: "Un formato de error consistente" },
        {
          type: "p",
          text: "Elige un formato y úsalo en toda la API. Una opción estándar es **Problem Details** (RFC 9457), con campos `type`, `title`, `status`, `detail` e `instance` y el tipo de contenido `application/problem+json`. Lo importante no es cuál elijas, sino que los clientes puedan programar contra él: un `code` estable y legible por máquinas, un mensaje legible por humanos y, en errores de validación, la lista de campos que fallaron.",
        },
        {
          type: "list",
          items: [
            "Registra los 5xx con traza y contexto; los 4xx suelen bastar como métricas.",
            "No uses 200 con `{ ok: false }`: los códigos de estado existen para que proxies, clientes y monitores entiendan qué pasó.",
            "Diferencia 401 (no autenticado), 403 (autenticado pero sin permiso), 404, 409 (conflicto) y 422 o 400 (datos inválidos).",
          ],
        },
      ],
      keyTakeaways: [
        "Express 5 convierte las promesas rechazadas de los manejadores en `next(err)`.",
        "Los middleware de errores declaran cuatro parámetros y van al final.",
        "Comprueba `res.headersSent` y delega en `next(err)` si la respuesta ya empezó.",
        "Muestra mensajes de errores 4xx; oculta los detalles de los 5xx y regístralos.",
        "Usa un formato de error consistente con un `code` estable y un id de petición.",
      ],
    },
    {
      slug: "express-body-parsing-y-validacion",
      title: "Parseo del cuerpo y validación de datos",
      summary:
        "Parsea JSON y formularios con límites seguros, valida cuerpo, query y parámetros con esquemas, y evita los errores típicos de Express 5.",
      skillId: "express",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Todo lo que llega en una petición es **no confiable**: el cliente puede enviar tipos inesperados, campos de más, strings de varios megas o JSON malformado. La regla de oro es validar en la frontera, justo al entrar, y que el resto de la aplicación trabaje solo con datos ya validados y con los tipos correctos.",
        },
        { type: "h2", text: "Parsear el cuerpo" },
        {
          type: "p",
          text: "Express incluye parsers para los formatos más comunes. Solo actúan si el `Content-Type` de la petición coincide; si no, dejan `req.body` sin tocar. En Express 5, cuando ningún parser actúa, `req.body` es `undefined` (en la versión 4 era `{}`), así que `req.body.nombre` lanzará un `TypeError` si el cliente olvidó la cabecera.",
        },
        {
          type: "code",
          lang: "js",
          code: `app.use(express.json({ limit: "100kb" }));                   // application/json
app.use(express.urlencoded({ limit: "100kb", extended: false })); // formularios HTML

// Para webhooks que verifican una firma necesitas los bytes originales
app.post(
  "/webhooks/pagos",
  express.raw({ type: "application/json", limit: "1mb" }),
  (req, res) => {
    verificarFirma(req.body, req.get("x-firma")); // req.body es un Buffer
    const evento = JSON.parse(req.body.toString("utf8"));
    res.sendStatus(204);
  },
);`,
        },
        {
          type: "list",
          items: [
            "El `limit` por defecto es 100 KB. Súbelo solo en las rutas que lo necesiten, no globalmente.",
            "Un JSON malformado genera un error con `status` 400 y `type: 'entity.parse.failed'` que llega a tu middleware de errores.",
            "Para subidas de archivos (`multipart/form-data`) usa `multer` o `busboy` con límites de tamaño y número de archivos, o mejor, URLs prefirmadas para subir directamente a almacenamiento de objetos.",
          ],
        },
        { type: "h2", text: "Validar con un esquema" },
        {
          type: "p",
          text: "Validar a mano con `if` acaba en código repetido e incompleto. Una librería de esquemas como **Zod**, Valibot o Ajv describe la forma esperada de los datos, convierte tipos cuando lo pides y genera mensajes de error detallados. Encapsúlala en un middleware reutilizable:",
        },
        {
          type: "code",
          lang: "js",
          code: `import { z } from "zod";

export const validar = (esquemas) => (req, res, next) => {
  const validado = {};
  const detalles = [];
  for (const parte of ["params", "query", "body"]) {
    if (!esquemas[parte]) continue;
    const r = esquemas[parte].safeParse(req[parte] ?? {});
    if (r.success) validado[parte] = r.data;
    else detalles.push(...r.error.issues.map((i) => ({ campo: [parte, ...i.path].join("."), mensaje: i.message })));
  }
  if (detalles.length) return res.status(400).json({ error: { code: "VALIDACION", detalles } });
  res.locals.validado = validado; // en Express 5 req.query es de solo lectura
  next();
};

const crearPedido = {
  body: z.object({
    productoId: z.string().uuid(),
    cantidad: z.number().int().min(1).max(50),
    notas: z.string().max(500).optional(),
  }),
};
const listarPedidos = {
  query: z.object({
    pagina: z.coerce.number().int().min(1).default(1),
    estado: z.enum(["pendiente", "enviado", "entregado"]).optional(),
  }),
};

router.post("/", validar(crearPedido), async (req, res) => {
  const { body } = res.locals.validado; // tipos garantizados, sin campos extra
  res.status(201).json(await pedidos.crear(req.usuario.id, body));
});
router.get("/", validar(listarPedidos), async (req, res) => {
  res.json(await pedidos.listar(req.usuario.id, res.locals.validado.query));
});`,
          caption: "Un middleware genérico que valida params, query y body y guarda el resultado.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "En Express 5, `req.query` es un getter: asignarle un valor no tiene efecto o lanza un error. Guarda los datos validados en `res.locals` o en una propiedad propia de `req`, nunca intentes sobrescribir `req.query`.",
        },
        { type: "h2", text: "Asignación masiva y campos de más" },
        {
          type: "p",
          text: "Un error de seguridad muy común es pasar `req.body` directamente al ORM: `Usuario.update(id, req.body)`. Si el cliente añade `\"rol\": \"admin\"`, acabas de darle privilegios. Los esquemas de objeto de Zod **descartan por defecto las claves desconocidas**, así que trabajar con el resultado validado, y no con `req.body`, te protege. Si prefieres rechazar la petición en lugar de ignorar los campos, usa un esquema estricto.",
        },
        {
          type: "p",
          text: "Valida también lo que parece inofensivo: longitudes máximas de strings, número máximo de elementos en arrays y rangos de números. Un campo `notas` sin límite permite guardar megas de texto por petición, y un array de un millón de ids en una consulta `IN` puede tumbar la base de datos.",
        },
        { type: "h2", text: "¿400 o 422?" },
        {
          type: "p",
          text: "Ambos se usan para errores de validación. Una convención extendida: **400** cuando la petición está mal formada (JSON inválido, tipos incorrectos) y **422** cuando es sintácticamente correcta pero viola reglas de negocio (la fecha de fin es anterior a la de inicio, el stock no alcanza). Elige una convención, documéntala y aplícala de forma uniforme; devuelve siempre la lista de campos que fallaron para que el frontend pueda marcarlos en el formulario.",
        },
      ],
      keyTakeaways: [
        "Los parsers solo actúan con el `Content-Type` correcto; en Express 5 `req.body` puede ser `undefined`.",
        "Fija límites de tamaño y súbelos solo en las rutas que lo necesiten.",
        "Valida params, query y body con esquemas en un middleware reutilizable.",
        "`req.query` es de solo lectura en Express 5: guarda lo validado en `res.locals`.",
        "Trabaja con el objeto validado, nunca con `req.body`, para evitar asignación masiva.",
      ],
    },
    {
      slug: "express-archivos-estaticos-y-descargas",
      title: "Archivos estáticos, descargas y aplicaciones SPA",
      summary:
        "Sirve archivos estáticos con caché eficaz, envía descargas de forma segura con sendFile y despliega una SPA junto a tu API en Express 5.",
      skillId: "express",
      level: "intermedio",
      minutes: 14,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Aunque muchas APIs no sirven HTML, casi todas acaban enviando archivos: un frontend compilado, imágenes subidas por usuarios, informes en PDF o exportaciones CSV. Express trae herramientas para hacerlo bien, y algunas trampas de seguridad y rendimiento que conviene conocer.",
        },
        { type: "h2", text: "express.static" },
        {
          type: "p",
          text: "`express.static(carpeta)` es un middleware que, si la ruta de la petición corresponde a un archivo dentro de la carpeta, lo envía con el `Content-Type` adecuado, gestiona peticiones condicionales con `ETag` y `Last-Modified` (respondiendo 304 cuando el cliente ya lo tiene) y soporta rangos para vídeo o descargas reanudables. Si el archivo no existe, llama a `next()` y la petición sigue su camino.",
        },
        {
          type: "code",
          lang: "js",
          code: `import express from "express";
import { join } from "node:path";

const PUBLICO = join(import.meta.dirname, "..", "public");

// Archivos con hash en el nombre (app.3f9c2a.js): se pueden cachear "para siempre"
app.use(
  "/assets",
  express.static(join(PUBLICO, "assets"), {
    maxAge: "1y",
    immutable: true,
    index: false,
    fallthrough: false, // si no existe, 404 directo en lugar de seguir a otras rutas
  }),
);

// Resto de archivos públicos (favicon, robots.txt): caché corta
app.use(express.static(PUBLICO, { maxAge: "10m" }));`,
          caption: "Caché larga solo para archivos versionados por contenido.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Usa `maxAge` largo con `immutable` **solo** para archivos cuyo nombre cambia cuando cambia su contenido, como los que generan Vite o webpack. Para `index.html` usa caché corta o `no-cache`: si no, los usuarios seguirán cargando una versión antigua de tu frontend después de desplegar.",
        },
        {
          type: "p",
          text: "Por defecto `express.static` ignora los archivos que empiezan por punto (`dotfiles: 'ignore'`), así que un `.env` olvidado en la carpeta pública no se sirve. Aun así, la carpeta estática debe contener **solo** lo que quieras publicar: nunca apuntes `express.static` a la raíz del proyecto.",
        },
        {
          type: "p",
          text: "Puedes registrar varios `express.static` y se consultan en orden, lo que permite, por ejemplo, superponer una carpeta de archivos personalizados sobre la de archivos por defecto. Las rutas de la carpeta se resuelven a partir del directorio de trabajo si son relativas, así que construye siempre rutas absolutas con `import.meta.dirname`.",
        },
        { type: "h2", text: "Enviar archivos concretos de forma segura" },
        {
          type: "p",
          text: "Para enviar un archivo que decide tu código, por ejemplo un informe de un usuario, usa `res.sendFile` con la opción `root`. Así Express resuelve la ruta relativa a esa carpeta y rechaza cualquier intento de salir de ella con `../`. `res.download` hace lo mismo y además añade `Content-Disposition: attachment` para que el navegador lo descargue con el nombre que elijas.",
        },
        {
          type: "code",
          lang: "js",
          code: `const INFORMES = join(import.meta.dirname, "..", "informes");

app.get("/informes/:id", requiereSesion, async (req, res, next) => {
  const informe = await informes.buscar(req.params.id);
  if (!informe || informe.usuarioId !== req.usuario.id) return res.sendStatus(404);

  res.download(informe.archivo, \`informe-\${informe.fecha}.pdf\`, { root: INFORMES }, (err) => {
    if (err && !res.headersSent) next(err);
  });
});`,
        },
        {
          type: "p",
          text: "Fíjate en dos detalles. El nombre del archivo en disco sale de la base de datos, no de la URL, así que el usuario no puede pedir archivos arbitrarios. Y la comprobación de propiedad devuelve 404 en lugar de 403 para no revelar que el informe existe. Para exportaciones grandes generadas al vuelo, como un CSV de un millón de filas, no las construyas en memoria: escribe en `res` con un stream y `pipeline`.",
        },
        { type: "h2", text: "Una SPA junto a la API" },
        {
          type: "p",
          text: "Una aplicación de página única con enrutado en el cliente necesita que cualquier ruta desconocida, como `/perfil/ajustes`, devuelva `index.html`. En Express 5 el comodín necesita nombre; con llaves también coincide con la raíz:",
        },
        {
          type: "code",
          lang: "js",
          code: `app.use("/api", rutasApi);           // la API primero
app.use(express.static(PUBLICO));    // luego los archivos

// Fallback de la SPA solo para GET que aceptan HTML
app.get("/{*ruta}", (req, res, next) => {
  if (!req.accepts("html")) return next();
  res.set("Cache-Control", "no-cache").sendFile("index.html", { root: PUBLICO });
});`,
        },
        { type: "h2", text: "Cuándo no servir archivos con Node" },
        {
          type: "p",
          text: "En producción con tráfico real, los estáticos se sirven mejor desde una **CDN** o un almacenamiento de objetos (S3, Cloud Storage) con URLs firmadas para contenido privado. Liberas al proceso Node de transferir bytes, reduces la latencia para usuarios lejanos y tus réplicas se dedican a lo que solo ellas pueden hacer: ejecutar la lógica de la API. `express.static` sigue siendo perfecto para desarrollo, herramientas internas y despliegues pequeños.",
        },
      ],
      keyTakeaways: [
        "`express.static` gestiona tipos, ETag, 304 y rangos; usa caché larga solo con nombres con hash.",
        "Los dotfiles se ignoran por defecto, pero publica solo una carpeta dedicada.",
        "Usa `res.sendFile` o `res.download` con `root` y nombres que salgan de tu base de datos.",
        "El fallback de una SPA en Express 5 se escribe con `/{*ruta}` después de la API.",
        "Con tráfico real, sirve estáticos desde una CDN o almacenamiento de objetos.",
      ],
    },
    {
      slug: "express-routers-y-estructura-de-proyecto",
      title: "Routers y estructura de un proyecto Express",
      summary:
        "Organiza una API Express que crezca sin dolor: express.Router, módulos por funcionalidad, capas de servicio e inyección de dependencias.",
      skillId: "express",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Con cinco rutas, un único `app.js` funciona. Con cincuenta, se convierte en un archivo de dos mil líneas donde nadie se atreve a tocar nada. Express no impone estructura, así que tienes que diseñarla tú. Las herramientas son `express.Router` para dividir el enrutado y una separación en capas para que la lógica de negocio no dependa de HTTP.",
        },
        { type: "h2", text: "express.Router" },
        {
          type: "p",
          text: "Un router es una «mini aplicación» con sus propias rutas y middleware, que montas en un prefijo con `app.use`. Las rutas del router se escriben relativas a ese prefijo, y los middleware registrados en el router solo se aplican a sus rutas, lo que es perfecto para proteger un grupo entero, como `/admin`.",
        },
        {
          type: "code",
          lang: "js",
          code: `// src/pedidos/pedidos.rutas.js
import { Router } from "express";
import { validar } from "../comun/validar.js";
import { esquemas } from "./pedidos.esquemas.js";

export function rutasPedidos({ servicio }) {
  const router = Router();

  router.get("/", validar(esquemas.listar), async (req, res) => {
    res.json(await servicio.listar(req.usuario.id, res.locals.validado.query));
  });

  router.post("/", validar(esquemas.crear), async (req, res) => {
    const pedido = await servicio.crear(req.usuario.id, res.locals.validado.body);
    res.status(201).json(pedido);
  });

  // Sub-router anidado: /pedidos/:pedidoId/lineas
  const lineas = Router({ mergeParams: true }); // permite leer req.params.pedidoId
  lineas.get("/", async (req, res) => res.json(await servicio.lineas(req.params.pedidoId)));
  router.use("/:pedidoId/lineas", lineas);

  return router;
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Por defecto un router anidado **no ve** los parámetros del router padre. Si montas un router en `/:pedidoId/lineas` y necesitas `pedidoId`, créalo con `Router({ mergeParams: true })`.",
        },
        {
          type: "p",
          text: "Un router también puede tener su propio manejador de errores, útil si un grupo de rutas, como un webhook de un proveedor externo, necesita un formato de error distinto. Pero en general es preferible un único manejador global al final de `crearApp` para que todas las respuestas de error sean coherentes.",
        },
        { type: "h2", text: "Organizar por funcionalidad" },
        {
          type: "p",
          text: "Hay dos formas clásicas de organizar carpetas: por **tipo técnico** (`routes/`, `controllers/`, `models/`) o por **funcionalidad** (`pedidos/`, `usuarios/`, `pagos/`). La segunda escala mucho mejor: cuando cambias algo de pedidos, todo está en una carpeta, y es más fácil extraer un módulo a otro servicio si algún día hace falta.",
        },
        {
          type: "code",
          lang: "text",
          code: `src/
  app.js                 # crearApp(deps): middleware global, montaje de routers, errores
  server.js              # config, conexión a la BD, listen y apagado ordenado
  config.js              # variables de entorno validadas
  comun/
    errores.js           # HttpError y utilidades
    validar.js           # middleware de validación
    autenticacion.js     # requiereSesion, requiereRol
  pedidos/
    pedidos.rutas.js     # HTTP: rutas, validación, códigos de estado
    pedidos.servicio.js  # reglas de negocio, sin req ni res
    pedidos.repo.js      # acceso a datos (SQL, ORM)
    pedidos.esquemas.js
    pedidos.test.js
  usuarios/
    ...`,
        },
        { type: "h2", text: "Capas: rutas, servicios y repositorios" },
        {
          type: "list",
          items: [
            "**Rutas** (o controladores): traducen HTTP a llamadas de la aplicación. Leen datos validados, llaman al servicio y eligen el código de estado. No contienen reglas de negocio.",
            "**Servicios**: la lógica de negocio. No conocen `req` ni `res`; reciben datos planos y lanzan errores de dominio. Se pueden probar sin HTTP y reutilizar desde una cola o un script.",
            "**Repositorios**: hablan con la base de datos. Si mañana cambias de ORM, solo cambia esta capa.",
          ],
        },
        { type: "h2", text: "Inyección de dependencias sin framework" },
        {
          type: "p",
          text: "Fíjate en que `rutasPedidos` recibe el servicio como argumento en lugar de importarlo. Esa es toda la inyección de dependencias que necesitas: funciones fábrica que reciben lo que usan. `crearApp` ensambla las piezas, y los tests pueden pasar un repositorio en memoria o un reloj falso sin mocks mágicos.",
        },
        {
          type: "code",
          lang: "js",
          code: `// src/app.js
export function crearApp({ db, logger, reloj = () => new Date() }) {
  const app = express();
  app.disable("x-powered-by");
  app.use(pinoHttp({ logger }));
  app.use(express.json({ limit: "100kb" }));

  const repoPedidos = crearRepoPedidos(db);
  const servicioPedidos = crearServicioPedidos({ repo: repoPedidos, reloj });

  const v1 = Router();
  v1.use("/pedidos", requiereSesion, rutasPedidos({ servicio: servicioPedidos }));
  v1.use("/usuarios", rutasUsuarios({ db }));
  app.use("/api/v1", v1);

  app.use(noEncontrado);
  app.use(manejadorDeErrores);
  return app;
}`,
        },
        {
          type: "p",
          text: "Montar todo bajo `/api/v1` te da margen para versionar: cuando necesites un cambio incompatible, creas `/api/v2` con los routers nuevos y mantienes el anterior mientras los clientes migran. Para equipos grandes que quieren más estructura impuesta, NestJS construye sobre Express con módulos y un contenedor de dependencias, pero los principios son exactamente estos.",
        },
      ],
      keyTakeaways: [
        "`express.Router` divide la app en módulos con sus propias rutas y middleware.",
        "Usa `mergeParams: true` para que un router anidado lea los parámetros del padre.",
        "Organiza carpetas por funcionalidad, no por tipo técnico.",
        "Las rutas traducen HTTP; los servicios no conocen `req` ni `res`.",
        "Inyecta dependencias con funciones fábrica y ensámblalas en `crearApp`.",
      ],
    },
    {
      slug: "express-autenticacion-sesiones-y-jwt",
      title: "Autenticación en Express: sesiones, JWT y autorización",
      summary:
        "Implementa login seguro en Express con sesiones o JWT: hash de contraseñas, cookies seguras, rotación de tokens y middleware de autorización.",
      skillId: "express",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "La autenticación responde a «¿quién eres?» y la autorización a «¿qué puedes hacer?». Express no trae ninguna de las dos, así que eliges las piezas. Hay dos modelos principales: **sesiones con estado en el servidor** y **tokens autocontenidos** como JWT. Ninguno es mejor en abstracto; cada uno tiene trade-offs claros.",
        },
        { type: "h2", text: "Contraseñas: lo primero" },
        {
          type: "p",
          text: "Nunca guardes contraseñas en claro ni con un hash rápido como SHA-256. Usa un algoritmo diseñado para ser lento y costoso en memoria: **Argon2id** (paquete `argon2`) o, si no está disponible, `bcrypt` o `crypto.scrypt` de Node. Compara siempre con la función de verificación de la librería, que es de tiempo constante, y responde con el mismo mensaje tanto si el usuario no existe como si la contraseña es incorrecta para no revelar qué cuentas existen.",
        },
        { type: "h2", text: "Modelo 1: sesiones" },
        {
          type: "p",
          text: "Con sesiones, el servidor guarda los datos del usuario autenticado en un almacén (Redis, la base de datos) y el navegador solo recibe una cookie con un identificador aleatorio. Revocar es trivial: borras la sesión. Es el modelo más sencillo y seguro para aplicaciones web con frontend propio en el mismo dominio.",
        },
        {
          type: "code",
          lang: "js",
          code: `import session from "express-session";
import { RedisStore } from "connect-redis";
import argon2 from "argon2";

app.set("trust proxy", 1); // detrás de un proxy TLS, para que secure funcione
app.use(
  session({
    store: new RedisStore({ client: redis, prefix: "sesion:" }),
    secret: config.SESSION_SECRET,
    name: "sid",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, secure: true, sameSite: "lax", maxAge: 8 * 60 * 60 * 1000 },
  }),
);

const regenerar = (req) => new Promise((ok, mal) => req.session.regenerate((e) => (e ? mal(e) : ok())));

app.post("/login", validar(esquemaLogin), async (req, res) => {
  const { email, password } = res.locals.validado.body;
  const usuario = await usuarios.porEmail(email);
  const valido = usuario ? await argon2.verify(usuario.hash, password) : false;
  if (!valido) return res.status(401).json({ error: "Credenciales incorrectas" });

  await regenerar(req); // nuevo id de sesión: evita la fijación de sesión
  req.session.usuarioId = usuario.id;
  res.json({ id: usuario.id, nombre: usuario.nombre });
});

app.post("/logout", (req, res, next) => {
  req.session.destroy((err) => (err ? next(err) : res.clearCookie("sid").sendStatus(204)));
});`,
          caption: "Cookie httpOnly y secure, almacén compartido y regeneración del id al iniciar sesión.",
        },
        {
          type: "list",
          items: [
            "`httpOnly` impide que JavaScript lea la cookie, así que un XSS no puede robarla directamente.",
            "`secure` la envía solo por HTTPS; `sameSite: 'lax'` bloquea su envío en la mayoría de peticiones entre sitios, la principal defensa moderna contra CSRF.",
            "El almacén por defecto de `express-session` es en memoria: pierde sesiones al reiniciar y no funciona con varias réplicas. En producción usa Redis o la base de datos.",
          ],
        },
        { type: "h2", text: "Modelo 2: JWT" },
        {
          type: "p",
          text: "Un JWT es un JSON **firmado** (no cifrado) con datos como el id del usuario y una caducidad. El servidor lo verifica sin consultar ningún almacén, lo que encaja bien con APIs consumidas por apps móviles, otros servicios o varios dominios. El precio es la revocación: un token válido sigue siéndolo hasta que caduca. Por eso los access tokens deben durar poco (5 a 15 minutos) y se combinan con un **refresh token** opaco, guardado en el servidor y rotado en cada uso.",
        },
        {
          type: "code",
          lang: "js",
          code: `import { SignJWT, jwtVerify } from "jose";

const clave = new TextEncoder().encode(config.JWT_SECRET); // 32+ bytes aleatorios
const opciones = { issuer: "api.ejemplo.com", audience: "app.ejemplo.com" };

export async function emitirAccessToken(usuario) {
  return new SignJWT({ rol: usuario.rol })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(usuario.id))
    .setIssuer(opciones.issuer)
    .setAudience(opciones.audience)
    .setIssuedAt()
    .setExpirationTime("10m")
    .sign(clave);
}

export async function requiereToken(req, res, next) {
  const [tipo, token] = (req.get("authorization") ?? "").split(" ");
  if (tipo !== "Bearer" || !token) return res.status(401).json({ error: "Falta el token" });
  try {
    const { payload } = await jwtVerify(token, clave, { ...opciones, algorithms: ["HS256"] });
    req.usuario = { id: payload.sub, rol: payload.rol };
    next();
  } catch {
    res.status(401).json({ error: "Token inválido o caducado" });
  }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Fija siempre los algoritmos aceptados al verificar, valida `iss`, `aud` y `exp`, y no metas en el payload nada que no quieras que el usuario lea: cualquiera puede decodificar un JWT en base64. Guardar tokens en `localStorage` los expone a cualquier XSS; en navegadores, una cookie `httpOnly` suele ser mejor opción incluso para JWT.",
        },
        { type: "h2", text: "Autorización" },
        {
          type: "p",
          text: "Una vez sabes quién es el usuario, necesitas decidir qué puede hacer. Hay dos niveles. La autorización **por rol** se resuelve bien con un middleware. La autorización **por recurso** (este pedido es de este usuario) debe comprobarse en cada consulta: es la vulnerabilidad más común en APIs, conocida como BOLA o IDOR, y ocurre cuando una ruta como `/pedidos/:id` devuelve cualquier pedido a cualquier usuario autenticado.",
        },
        {
          type: "code",
          lang: "js",
          code: `export const requiereRol = (...roles) => (req, res, next) => {
  if (!req.usuario) return res.status(401).json({ error: "No autenticado" });
  if (!roles.includes(req.usuario.rol)) return res.status(403).json({ error: "Sin permiso" });
  next();
};

adminRouter.use(requiereToken, requiereRol("admin"));

// Por recurso: filtra SIEMPRE por el dueño en la propia consulta
router.get("/:id", async (req, res) => {
  const pedido = await db.pedidos.findFirst({ where: { id: req.params.id, usuarioId: req.usuario.id } });
  if (!pedido) return res.sendStatus(404);
  res.json(pedido);
});`,
        },
        {
          type: "p",
          text: "Por último, considera si de verdad quieres gestionar contraseñas. Para muchas aplicaciones, delegar en un proveedor de identidad con OpenID Connect (Auth0, Keycloak, Cognito, Entra ID, o el login de Google o GitHub) elimina el almacenamiento de contraseñas, aporta MFA y recuperación de cuenta, y deja a tu API solo la tarea de verificar tokens. Añade además rate limiting estricto en `/login` y en la recuperación de contraseña: son los primeros objetivos de los ataques automatizados.",
        },
      ],
      keyTakeaways: [
        "Hashea contraseñas con Argon2id o bcrypt y responde igual si el usuario no existe.",
        "Sesiones: cookie `httpOnly`, `secure`, `sameSite`, almacén compartido y `regenerate` al iniciar sesión.",
        "JWT: caducidad corta, algoritmos fijados, valida `iss` y `aud`, y nada secreto en el payload.",
        "Autoriza por rol con middleware y por recurso en cada consulta para evitar IDOR.",
        "Valora delegar la identidad en un proveedor OpenID Connect.",
      ],
    },
    {
      slug: "express-seguridad-helmet-cors-y-rate-limiting",
      title: "Seguridad en Express: helmet, CORS y rate limiting",
      summary:
        "Endurece tu API Express con cabeceras de seguridad, una política CORS correcta, límites de peticiones distribuidos y defensas frente a abusos comunes.",
      skillId: "express",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Una API Express recién creada es funcional pero ingenua: anuncia qué framework usa, no limita cuántas peticiones recibe y no indica al navegador cómo protegerse. Endurecerla no requiere magia, sino una lista de defensas bien configuradas en el orden correcto. Ninguna sustituye a la validación de entradas ni a la autorización por recurso, pero juntas cierran muchas puertas.",
        },
        { type: "h2", text: "Cabeceras de seguridad con helmet" },
        {
          type: "p",
          text: "`helmet` añade un conjunto de cabeceras HTTP con valores seguros: `Content-Security-Policy` para limitar de dónde se cargan scripts, `Strict-Transport-Security` para forzar HTTPS, `X-Content-Type-Options: nosniff`, protección contra clickjacking con `X-Frame-Options` y `frame-ancestors`, y elimina `X-Powered-By`. Para una API JSON casi todo funciona con la configuración por defecto; si sirves HTML, ajusta la CSP a los orígenes que realmente usas.",
        },
        {
          type: "code",
          lang: "js",
          code: `import helmet from "helmet";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";

app.set("trust proxy", 1); // un proxy delante: req.ip será la IP real del cliente
app.use(helmet({
  contentSecurityPolicy: {
    directives: { "script-src": ["'self'", "https://cdn.ejemplo.com"] },
  },
}));

const ORIGENES = new Set(["https://app.ejemplo.com", "https://admin.ejemplo.com"]);
app.use(cors({
  origin: (origen, cb) => cb(null, !origen || ORIGENES.has(origen)),
  credentials: true,
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  maxAge: 600,
}));

const limiteGeneral = rateLimit({
  windowMs: 60_000,
  limit: 300,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  store: new RedisStore({ sendCommand: (...args) => redis.sendCommand(args) }),
});
const limiteLogin = rateLimit({ windowMs: 15 * 60_000, limit: 10, skipSuccessfulRequests: true });

app.use("/api", limiteGeneral);
app.use("/api/login", limiteLogin);
app.use(express.json({ limit: "100kb" }));`,
          caption: "Cabeceras, CORS con lista de orígenes y límites compartidos entre réplicas.",
        },
        { type: "h2", text: "CORS sin malentendidos" },
        {
          type: "p",
          text: "CORS no es un mecanismo de seguridad del servidor sino una **relajación controlada** de la política del mismo origen del navegador. Por defecto, un script en `https://otro.com` no puede leer las respuestas de tu API; CORS te permite decir qué orígenes sí pueden. Herramientas como curl o un servidor atacante ignoran CORS por completo, así que nunca lo uses como sustituto de la autenticación.",
        },
        {
          type: "list",
          items: [
            "Para peticiones con cookies o `Authorization` desde el navegador, el servidor debe responder con el origen exacto y `Access-Control-Allow-Credentials: true`; el comodín `*` no es válido con credenciales.",
            "Si devuelves el origen según la petición, añade `Vary: Origin` para que las cachés no sirvan la respuesta de un origen a otro (la librería `cors` lo hace por ti).",
            "Las peticiones con métodos como `PATCH` o cabeceras como `Authorization` disparan una petición previa `OPTIONS` (preflight). `maxAge` permite al navegador cachear la respuesta y ahorrarse esa ida y vuelta.",
            "Nunca reflejes cualquier origen con credenciales activadas: equivale a desactivar la protección.",
          ],
        },
        { type: "h2", text: "Rate limiting" },
        {
          type: "p",
          text: "Limitar peticiones por cliente protege frente a fuerza bruta, scraping y picos que tumbarían la base de datos. `express-rate-limit` responde 429 con cabeceras `RateLimit` estándar cuando se supera el límite. Dos detalles críticos: con varias réplicas, cada una tiene su propio contador en memoria, así que necesitas un **almacén compartido** como Redis; y detrás de un balanceador, `req.ip` es la IP del balanceador salvo que configures `trust proxy` con el número correcto de saltos.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No pongas `app.set('trust proxy', true)` a ciegas: confiarías en cualquier cabecera `X-Forwarded-For` que envíe el cliente, y un atacante podría cambiar de «IP» en cada petición para saltarse el rate limiting. Indica el número exacto de proxies o sus direcciones.",
        },
        { type: "h2", text: "Otras defensas" },
        {
          type: "list",
          items: [
            "**Límites de tamaño** en todos los parsers y timeouts en el servidor y en las llamadas salientes.",
            "**Validación de entradas** con esquemas y consultas parametrizadas: la inyección SQL sigue en el top de vulnerabilidades.",
            "**Errores sin filtraciones**: `NODE_ENV=production` y un manejador propio que no devuelva trazas.",
            "**Dependencias al día**: Express 5 usa una versión de path-to-regexp que eliminó vulnerabilidades ReDoS de versiones anteriores; mantener el framework actualizado es una defensa en sí misma.",
            "**CSRF**: si autenticas con cookies, `sameSite` más una comprobación de la cabecera `Origin` en peticiones que modifican estado cubre la mayoría de casos; para formularios clásicos, añade tokens CSRF.",
            "**Logs de seguridad**: registra inicios de sesión fallidos, cambios de permisos y respuestas 429 para detectar ataques en curso.",
          ],
        },
        {
          type: "p",
          text: "Revisa tu API contra el **OWASP API Security Top 10**: autorización rota a nivel de objeto, autenticación rota, exposición excesiva de datos, falta de límites de recursos y configuración insegura son, año tras año, los fallos más explotados. La mayoría no se arreglan con un paquete, sino con revisiones de código y tests que comprueben que un usuario no puede acceder a los datos de otro.",
        },
      ],
      keyTakeaways: [
        "`helmet` aplica cabeceras seguras; ajusta la CSP si sirves HTML.",
        "CORS relaja la política del navegador: lista de orígenes exactos y nunca `*` con credenciales.",
        "Usa un almacén compartido para el rate limiting y límites estrictos en login.",
        "Configura `trust proxy` con el número exacto de proxies, nunca `true` a ciegas.",
        "Ningún middleware sustituye la validación de entradas ni la autorización por recurso.",
      ],
    },
    {
      slug: "express-testing-con-supertest",
      title: "Testing de APIs Express con supertest",
      summary:
        "Prueba tu API Express de punta a punta con supertest y node:test: rutas, validación, errores, autenticación y middleware aislado, sin abrir puertos.",
      skillId: "express",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Los tests más rentables de una API son los que la ejercitan **a través de HTTP**: envían una petición real, pasan por todo el middleware, la validación, las rutas y el manejador de errores, y comprueban la respuesta. `supertest` hace esto sin necesidad de abrir un puerto: recibe tu app de Express y crea un servidor efímero para cada petición.",
        },
        { type: "h2", text: "La app como función" },
        {
          type: "p",
          text: "Todo empieza por la decisión que tomaste en la primera lección: `crearApp(deps)` construye la app sin llamar a `listen`. En los tests puedes pasarle una base de datos de prueba, un reloj fijo o un cliente de pagos falso. Sin esa separación, tendrías que arrancar el servidor real, con su configuración y sus conexiones, para cada suite.",
        },
        {
          type: "code",
          lang: "js",
          code: `// src/pedidos/pedidos.test.js
import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { crearApp } from "../app.js";
import { crearDbEnMemoria } from "../../test/db-en-memoria.js";
import { tokenDePrueba } from "../../test/auth.js";

describe("API de pedidos", () => {
  let app, db, token;

  beforeEach(async () => {
    db = crearDbEnMemoria();
    app = crearApp({ db, logger: silencioso, reloj: () => new Date("2026-03-01T10:00:00Z") });
    token = await tokenDePrueba({ id: "u1", rol: "cliente" });
  });

  it("crea un pedido y responde 201", async () => {
    const res = await request(app)
      .post("/api/v1/pedidos")
      .set("Authorization", \`Bearer \${token}\`)
      .send({ productoId: "7b4c1d1e-8d1a-4a7e-9a59-1f0f2b6a1c11", cantidad: 2 })
      .expect("Content-Type", /json/)
      .expect(201);

    assert.equal(res.body.cantidad, 2);
    assert.equal(res.body.creadoEn, "2026-03-01T10:00:00.000Z");
    assert.equal(db.pedidos.length, 1);
  });

  it("rechaza cantidades inválidas con 400 y detalla el campo", async () => {
    const res = await request(app)
      .post("/api/v1/pedidos")
      .set("Authorization", \`Bearer \${token}\`)
      .send({ productoId: "7b4c1d1e-8d1a-4a7e-9a59-1f0f2b6a1c11", cantidad: 0 })
      .expect(400);

    assert.deepEqual(res.body.error.detalles.map((d) => d.campo), ["body.cantidad"]);
  });

  it("no deja ver pedidos de otro usuario", async () => {
    db.pedidos.push({ id: "p9", usuarioId: "otro", cantidad: 1 });
    await request(app).get("/api/v1/pedidos/p9").set("Authorization", \`Bearer \${token}\`).expect(404);
  });

  it("exige autenticación", async () => {
    await request(app).get("/api/v1/pedidos").expect(401);
  });
});`,
        },
        {
          type: "p",
          text: "Observa qué se prueba: el camino feliz, la validación, el aislamiento entre usuarios y la autenticación. Ese test de «no deja ver pedidos de otro usuario» es probablemente el más valioso de toda la suite: protege contra la vulnerabilidad más común en APIs y es justo el que nadie escribe.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Las aserciones `.expect(status)` de supertest muestran el cuerpo de la respuesta cuando fallan, lo que acelera mucho la depuración. Combínalas con `assert` de `node:assert/strict` para comprobar el contenido con precisión.",
        },
        { type: "h2", text: "Qué probar en una API Express" },
        {
          type: "list",
          items: [
            "**Contrato**: códigos de estado, forma del cuerpo y cabeceras importantes como `Location` o `Cache-Control`.",
            "**Errores**: JSON malformado (400), cuerpo demasiado grande (413), recurso inexistente (404), conflicto (409). Comprueba que los 500 no filtran trazas.",
            "**Seguridad**: rutas sin token, tokens caducados, roles insuficientes y acceso a recursos ajenos.",
            "**Middleware propio**: pruébalo también de forma aislada con una mini app que solo lo monte a él.",
            "**Casos borde**: paginación en los límites, strings unicode, valores repetidos en la query.",
          ],
        },
        { type: "h2", text: "Probar un middleware aislado" },
        {
          type: "code",
          lang: "js",
          code: `import express from "express";
import { requiereRol } from "../comun/autenticacion.js";

function appCon(usuario) {
  const app = express();
  app.use((req, res, next) => { req.usuario = usuario; next(); });
  app.get("/x", requiereRol("admin"), (req, res) => res.sendStatus(204));
  return app;
}

it("requiereRol: 401 sin usuario, 403 con otro rol, 204 con admin", async () => {
  await request(appCon(undefined)).get("/x").expect(401);
  await request(appCon({ rol: "cliente" })).get("/x").expect(403);
  await request(appCon({ rol: "admin" })).get("/x").expect(204);
});`,
        },
        { type: "h2", text: "Base de datos real y velocidad" },
        {
          type: "p",
          text: "Una base de datos en memoria es rápida, pero no detecta errores de SQL, de restricciones o de transacciones. Lo ideal es una mezcla: la mayoría de tests de rutas con repositorios falsos, y una suite de integración contra una base real en un contenedor (Testcontainers o un servicio de la CI), envolviendo cada test en una transacción que se revierte al final o truncando las tablas entre tests. Mantén la suite completa por debajo de unos pocos minutos: si los tests son lentos, el equipo dejará de ejecutarlos antes de hacer push.",
        },
      ],
      keyTakeaways: [
        "supertest prueba la app por HTTP sin abrir puertos; necesita la app separada de `listen`.",
        "Inyecta dependencias de prueba (BD, reloj, logger) a través de `crearApp`.",
        "Prueba contrato, errores, autenticación y, sobre todo, el acceso a recursos ajenos.",
        "Aísla los middleware propios montándolos en una mini app.",
        "Combina repositorios falsos rápidos con una suite de integración contra una BD real.",
      ],
    },
    {
      slug: "express-rendimiento-y-despliegue",
      title: "Rendimiento, observabilidad y despliegue de Express",
      summary:
        "Lleva tu API Express a producción: NODE_ENV, logs estructurados, compresión, timeouts detrás de un balanceador, health checks y apagado ordenado.",
      skillId: "express",
      level: "avanzado",
      minutes: 19,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Express en sí rara vez es el cuello de botella: el tiempo se va en la base de datos, en llamadas a otros servicios y en el trabajo de CPU que haces en los manejadores. Llevar una API a producción consiste sobre todo en **configurar bien el entorno**, **ver lo que pasa** y **desplegar sin cortar peticiones**.",
        },
        { type: "h2", text: "Configuración de producción" },
        {
          type: "list",
          items: [
            "`NODE_ENV=production`: Express cachea las plantillas compiladas y su manejador de errores por defecto deja de mostrar trazas. Muchas librerías también lo leen.",
            "`app.disable('x-powered-by')` (o `helmet`) para no anunciar el framework.",
            "`trust proxy` con el número exacto de proxies delante, para que `req.ip`, `req.protocol` y las cookies `secure` funcionen.",
            "Versión LTS de Node, instalación con `npm ci --omit=dev` y el proceso ejecutándose como usuario sin privilegios.",
          ],
        },
        { type: "h2", text: "Logs y observabilidad" },
        {
          type: "p",
          text: "En producción no puedes poner un `console.log` y mirar. Necesitas **logs estructurados** en JSON con un id por petición, **métricas** (latencia por percentil, tasa de errores, peticiones por segundo) y, si tienes varios servicios, **trazas distribuidas** que sigan una petición de punta a punta. `pino-http` genera un log por petición con método, ruta, status y duración, y expone `req.log` para que tus manejadores registren con el mismo contexto. OpenTelemetry instrumenta automáticamente Express, `http`, `fetch` y los drivers de base de datos más comunes.",
        },
        {
          type: "code",
          lang: "js",
          code: `// src/server.js
import { pino } from "pino";
import { crearApp } from "./app.js";
import { config } from "./config.js";
import { crearPool } from "./db.js";

const logger = pino({ level: config.LOG_LEVEL, redact: ["req.headers.authorization", "req.headers.cookie"] });
const db = crearPool(config.DATABASE_URL);
const app = crearApp({ db, logger });

let listo = true;
app.get("/healthz", (req, res) => res.sendStatus(200));                      // vivo
app.get("/readyz", (req, res) => res.sendStatus(listo ? 200 : 503));       // acepta tráfico

const server = app.listen(config.PORT, () => logger.info({ port: config.PORT }, "API arrancada"));
server.keepAliveTimeout = 65_000; // mayor que el idle timeout del balanceador (p.ej. 60 s)
server.headersTimeout = 66_000;

async function apagar(senal) {
  logger.info({ senal }, "apagando");
  listo = false;                          // el balanceador deja de enviarnos tráfico
  setTimeout(() => process.exit(1), 25_000).unref();
  server.close(async () => {
    await db.end();
    logger.info("apagado completo");
    process.exitCode = 0;
  });
  server.closeIdleConnections();
}
process.on("SIGTERM", apagar);
process.on("SIGINT", apagar);`,
          caption: "Health checks, timeouts alineados con el balanceador y apagado ordenado.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si el `keepAliveTimeout` de Node (5 s por defecto) es menor que el tiempo de inactividad del balanceador (60 s en muchos balanceadores de la nube), Node cerrará conexiones que el balanceador cree abiertas y verás errores 502 aleatorios bajo carga. Es uno de los fallos de producción más comunes y difíciles de diagnosticar en Express.",
        },
        { type: "h2", text: "Rendimiento" },
        {
          type: "list",
          items: [
            "**Compresión**: actívala en el proxy o la CDN (nginx, el balanceador) antes que con el middleware `compression`: libera CPU de Node y suele soportar Brotli.",
            "**Caché HTTP**: Express genera `ETag` para las respuestas y responde 304 cuando el cliente ya tiene la versión actual. Añade `Cache-Control` a las respuestas públicas para que la CDN las sirva.",
            "**Base de datos**: un pool de conexiones dimensionado, índices adecuados y nada de consultas N+1 en bucles.",
            "**Nada síncrono en las rutas**: sin `readFileSync`, sin `bcrypt.hashSync`, sin `JSON.stringify` de objetos gigantes; usa streaming para respuestas grandes.",
            "**Middleware solo donde hace falta**: monta los parsers y la autenticación en los routers que los usan, no globalmente para todo.",
          ],
        },
        { type: "h2", text: "Desplegar" },
        {
          type: "p",
          text: "El despliegue típico en 2026 es un contenedor por proceso, varias réplicas detrás de un balanceador y despliegues graduales. Construye la imagen en varias etapas, copia solo `node_modules` de producción y el código, ejecuta `node src/server.js` directamente en el `CMD` para que reciba `SIGTERM`, y define recursos de CPU y memoria. Escalar horizontalmente funciona solo si la app no guarda estado en memoria: sesiones, rate limiting y cachés compartidas deben vivir en Redis o en la base de datos.",
        },
        {
          type: "p",
          text: "Antes de cada lanzamiento importante, haz una prueba de carga con `autocannon` o k6 contra un entorno parecido a producción y fija tus objetivos, por ejemplo un p99 por debajo de 300 ms con el doble del tráfico habitual. Así sabrás cuántas réplicas necesitas y descubrirás los cuellos de botella antes que tus usuarios.",
        },
      ],
      keyTakeaways: [
        "Ejecuta con `NODE_ENV=production`, `trust proxy` correcto y Node LTS.",
        "Usa logs estructurados con id de petición y métricas por percentil.",
        "Pon `keepAliveTimeout` por encima del idle timeout del balanceador.",
        "Expón health checks y apaga de forma ordenada ante `SIGTERM`.",
        "Comprime en el proxy, cachea con HTTP y escala con réplicas sin estado.",
      ],
    },
  ],
};

export default track;
