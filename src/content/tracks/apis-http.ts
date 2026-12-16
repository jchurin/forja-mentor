import type { Track } from "../types";

const track: Track = {
  slug: "http-y-diseno-de-apis",
  title: "HTTP y diseño de APIs",
  description:
    "Entiende el protocolo sobre el que se construye la web y aprende a diseñar APIs claras, seguras y fáciles de evolucionar.",
  kind: "tecnologia",
  icon: "🔌",
  skillIds: ["apis"],
  lessons: [
    {
      slug: "como-funciona-http",
      title: "Cómo funciona HTTP",
      summary:
        "Peticiones, respuestas, métodos, códigos de estado y cabeceras: el modelo mental de HTTP que necesitas para depurar y diseñar APIs.",
      skillId: "apis",
      level: "principiante",
      minutes: 12,
      blocks: [
        {
          type: "p",
          text: "Cada vez que abres una página, una app móvil sincroniza datos o un servicio llama a otro, casi seguro hay HTTP de por medio. Entenderlo a fondo te convierte en alguien capaz de depurar problemas que otros solo pueden adivinar. La buena noticia: el modelo es sorprendentemente simple.",
        },
        { type: "h2", text: "Petición y respuesta" },
        {
          type: "p",
          text: "HTTP es un protocolo **cliente-servidor** y **sin estado**. El cliente envía una petición, el servidor devuelve una respuesta, y el servidor no recuerda nada de la petición anterior a menos que tú se lo indiques (con cookies, tokens o identificadores). Cada mensaje tiene tres partes: una línea inicial, cabeceras y un cuerpo opcional.",
        },
        {
          type: "code",
          lang: "http",
          code: `POST /api/pedidos HTTP/1.1
Host: tienda.ejemplo.com
Content-Type: application/json
Authorization: Bearer eyJhbGciOi...

{"productoId": 17, "cantidad": 2}

HTTP/1.1 201 Created
Content-Type: application/json
Location: /api/pedidos/981

{"id": 981, "estado": "pendiente"}`,
          caption: "Una petición POST y su respuesta, tal como viajan en HTTP/1.1.",
        },
        {
          type: "p",
          text: "En HTTP/2 y HTTP/3 el formato en el cable es binario y se multiplexan varias peticiones sobre la misma conexión, pero la semántica es idéntica: métodos, rutas, cabeceras y códigos de estado significan lo mismo.",
        },
        { type: "h2", text: "Métodos y sus propiedades" },
        {
          type: "list",
          items: [
            "**GET:** obtiene un recurso. Es **seguro** (no debería modificar nada) e **idempotente**.",
            "**POST:** crea un recurso o dispara una acción. No es idempotente: repetirlo puede crear dos pedidos.",
            "**PUT:** reemplaza el recurso completo en una URL conocida. Es idempotente: enviarlo dos veces deja el mismo estado.",
            "**PATCH:** modifica parcialmente un recurso. Su idempotencia depende de cómo lo diseñes.",
            "**DELETE:** elimina un recurso. Es idempotente: borrar algo ya borrado no cambia el estado final.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Idempotente significa que repetir la misma petición produce el mismo efecto en el servidor que hacerla una vez. Es clave porque las redes fallan y los clientes reintentan.",
        },
        { type: "h2", text: "Códigos de estado" },
        {
          type: "p",
          text: "El código de estado resume el resultado en tres dígitos. La primera cifra indica la familia, y respetarla permite que clientes, proxies y herramientas de monitorización reaccionen correctamente sin leer el cuerpo.",
        },
        {
          type: "list",
          items: [
            "**2xx, éxito:** `200 OK`, `201 Created` (incluye `Location`), `204 No Content`.",
            "**3xx, redirección:** `301` y `308` permanentes, `302` y `307` temporales, `304 Not Modified` para caché.",
            "**4xx, error del cliente:** `400` petición mal formada, `401` falta autenticación, `403` autenticado pero sin permiso, `404` no existe, `409` conflicto de estado, `422` validación fallida, `429` demasiadas peticiones.",
            "**5xx, error del servidor:** `500` error inesperado, `502` y `504` problemas con un servidor intermedio, `503` servicio no disponible temporalmente.",
          ],
        },
        { type: "h2", text: "Cabeceras que debes conocer" },
        {
          type: "p",
          text: "Las cabeceras son metadatos clave-valor que modifican cómo se interpreta el mensaje. Unas pocas aparecen constantemente:",
        },
        {
          type: "list",
          items: [
            "`Content-Type` y `Accept`: el formato del cuerpo enviado y el que el cliente prefiere recibir.",
            "`Authorization`: credenciales, normalmente `Bearer <token>`.",
            "`Cache-Control`, `ETag` e `If-None-Match`: controlan la caché y permiten respuestas `304` sin cuerpo.",
            "`Set-Cookie` y `Cookie`: la forma en que el navegador mantiene sesiones sobre un protocolo sin estado.",
            "Las cabeceras CORS como `Access-Control-Allow-Origin`: el navegador las exige antes de dejar que un script lea respuestas de otro origen.",
          ],
        },
        { type: "h2", text: "Qué pasa bajo HTTP" },
        {
          type: "p",
          text: "Antes de enviar el primer byte, el cliente resuelve el dominio por **DNS**, abre una conexión **TCP** (o QUIC sobre UDP en HTTP/3) y negocia **TLS** para cifrarla. Cada paso añade latencia, y por eso reutilizar conexiones con keep-alive o HTTP/2 tiene un impacto enorme en el rendimiento percibido.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Aprende a usar `curl -v` y la pestaña de red de las herramientas del navegador. Ver las cabeceras reales resuelve en minutos problemas de CORS, caché y autenticación que parecen misteriosos.",
        },
      ],
      keyTakeaways: [
        "HTTP es sin estado: cada petición lleva todo lo necesario para procesarla.",
        "GET, PUT y DELETE son idempotentes; POST no lo es por defecto.",
        "Los códigos de estado comunican el resultado a clientes y herramientas: úsalos con precisión.",
        "Cabeceras como Content-Type, Authorization y Cache-Control controlan buena parte del comportamiento.",
      ],
    },
    {
      slug: "disenar-una-api-rest",
      title: "Diseñar una API REST",
      summary:
        "Recursos, rutas, verbos, paginación, filtros y errores consistentes: principios prácticos para APIs REST que otros disfruten usar.",
      skillId: "apis",
      level: "intermedio",
      minutes: 14,
      blocks: [
        {
          type: "p",
          text: "Una API es una interfaz de usuario para programadores. Si es predecible, la gente la integra en una tarde; si es inconsistente, cada endpoint se convierte en una consulta a la documentación y en un ticket de soporte. REST no es un estándar estricto, sino un estilo que, aplicado con criterio, produce APIs muy predecibles.",
        },
        { type: "h2", text: "Piensa en recursos, no en acciones" },
        {
          type: "p",
          text: "El núcleo de REST es modelar tu dominio como **recursos** identificados por URLs, y usar los métodos HTTP como verbos. En lugar de `/crearPedido` o `/obtenerPedidosDeCliente`, expones sustantivos y dejas que el método diga qué hacer.",
        },
        {
          type: "code",
          lang: "text",
          code: `GET    /clientes/42/pedidos    -> lista los pedidos del cliente 42
POST   /clientes/42/pedidos    -> crea un pedido para el cliente 42
GET    /pedidos/981            -> obtiene un pedido
PATCH  /pedidos/981            -> modifica campos del pedido
DELETE /pedidos/981            -> cancela o elimina el pedido
POST   /pedidos/981/reembolsos -> crea un reembolso (acción como subrecurso)`,
          caption: "Rutas orientadas a recursos.",
        },
        {
          type: "list",
          items: [
            "Usa sustantivos en plural y en minúsculas: `/pedidos`, `/productos`.",
            "Anida solo un nivel cuando la relación es de pertenencia clara; más allá, las URLs se vuelven frágiles.",
            "Cuando una operación no encaja como CRUD, modélala como un subrecurso que se crea, por ejemplo `reembolsos` o `envios`.",
            "Elige una convención para los campos (`camelCase` o `snake_case`) y no la mezcles.",
          ],
        },
        { type: "h2", text: "Respuestas y errores consistentes" },
        {
          type: "p",
          text: "Los clientes escriben código para manejar tus errores, así que dales una forma estable. Una opción popular es el formato de problema definido en el RFC 9457 (`application/problem+json`), pero lo importante es que todos tus endpoints devuelvan la misma estructura.",
        },
        {
          type: "code",
          lang: "http",
          code: `HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://api.ejemplo.com/errores/validacion",
  "title": "Datos de entrada no válidos",
  "status": 422,
  "errors": [
    { "campo": "cantidad", "mensaje": "Debe ser mayor que 0" }
  ]
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca devuelvas `200 OK` con un cuerpo que diga `error: true`. Rompes reintentos, métricas, cachés y cualquier herramienta que confíe en los códigos de estado.",
        },
        { type: "h2", text: "Paginación, filtros y orden" },
        {
          type: "p",
          text: "Ninguna colección debería devolverse entera. Hay dos estrategias principales de paginación:",
        },
        {
          type: "list",
          items: [
            "**Offset:** `?limit=20&offset=40`. Es sencilla y permite saltar a la página 7, pero se vuelve lenta con offsets grandes y puede saltarse o repetir elementos si se insertan datos mientras paginas.",
            "**Cursor:** `?limit=20&cursor=eyJpZCI6OTgxfQ`. El cursor codifica la posición del último elemento visto. Es estable y eficiente con un índice adecuado, ideal para feeds e históricos.",
          ],
        },
        {
          type: "p",
          text: "Para filtros y orden, usa parámetros de consulta legibles: `GET /pedidos?estado=pagado&desde=2026-01-01&orden=-creadoEn`. Documenta qué campos admiten filtro y valida el resto: un parámetro desconocido debería producir un `400` claro, no ignorarse en silencio.",
        },
        { type: "h2", text: "Idempotencia en operaciones de escritura" },
        {
          type: "p",
          text: "Si un cliente envía un `POST /pagos` y la conexión se corta antes de recibir la respuesta, no sabe si el pago se hizo. Para permitir reintentos seguros, acepta una cabecera `Idempotency-Key` generada por el cliente: el servidor guarda el resultado asociado a esa clave y, si recibe la misma clave otra vez, devuelve la respuesta original en lugar de cobrar dos veces.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `async function crearPago(req: Request): Promise<Response> {
  const clave = req.headers.get("Idempotency-Key");
  if (!clave) {
    return new Response("Falta Idempotency-Key", { status: 400 });
  }

  const previa = await almacen.buscar(clave);
  if (previa) return Response.json(previa.cuerpo, { status: previa.status });

  const pago = await procesarPago(await req.json());
  await almacen.guardar(clave, { status: 201, cuerpo: pago });
  return Response.json(pago, { status: 201 });
}`,
          caption: "Esquema simplificado; en producción la búsqueda y el guardado deben ser atómicos.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Escribe la especificación OpenAPI antes de implementar. Discutir un contrato en YAML es mucho más barato que cambiar una API que ya tiene clientes.",
        },
      ],
      keyTakeaways: [
        "Modela recursos con sustantivos y deja que los métodos HTTP expresen la acción.",
        "Devuelve errores con códigos correctos y una estructura de cuerpo única en toda la API.",
        "Pagina siempre las colecciones; los cursores son más estables que los offsets.",
        "Las claves de idempotencia hacen seguros los reintentos de operaciones POST.",
      ],
    },
    {
      slug: "apis-autenticacion-rate-limiting-y-versionado",
      title: "Autenticación, rate limiting y versionado de APIs",
      summary:
        "API keys, sesiones, JWT y OAuth 2.0; cómo limitar el tráfico con token bucket y cómo evolucionar una API sin romper a sus clientes.",
      skillId: "apis",
      level: "avanzado",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "Una API pública o interna en producción tiene que responder a tres preguntas constantemente: ¿quién eres?, ¿cuánto puedes pedirme? y ¿qué versión del contrato esperas? Esta lección te da las herramientas para responderlas sin reinventar la rueda.",
        },
        { type: "h2", text: "Autenticación frente a autorización" },
        {
          type: "p",
          text: "**Autenticar** es verificar la identidad; **autorizar** es decidir qué puede hacer esa identidad. Un `401` significa que no sabemos quién eres; un `403` significa que lo sabemos y no tienes permiso. Mezclar ambos conceptos produce sistemas difíciles de razonar y de auditar.",
        },
        { type: "h2", text: "Mecanismos de autenticación" },
        {
          type: "list",
          items: [
            "**API keys:** un secreto largo por cliente, enviado en una cabecera. Simple y adecuado para comunicación servidor a servidor. Guárdalas hasheadas y permite rotarlas.",
            "**Sesiones con cookie:** el servidor guarda la sesión y el navegador envía un identificador opaco. Revocar es trivial. Usa cookies `HttpOnly`, `Secure` y `SameSite` para mitigar robo y CSRF.",
            "**JWT:** un token firmado que contiene afirmaciones (`sub`, `exp`, roles). El servidor lo valida sin consultar una base de datos, lo que escala bien, pero revocarlo antes de que caduque requiere listas de bloqueo o caducidades cortas.",
            "**OAuth 2.0 y OpenID Connect:** el estándar para delegar acceso. Un usuario autoriza a una aplicación a actuar en su nombre sin compartir su contraseña. Para apps públicas usa el flujo authorization code con PKCE.",
          ],
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { jwtVerify, createRemoteJWKSet } from "jose";

const jwks = createRemoteJWKSet(
  new URL("https://auth.ejemplo.com/.well-known/jwks.json")
);

export async function autenticar(authHeader: string | null) {
  if (!authHeader?.startsWith("Bearer ")) return null;
  const token = authHeader.slice("Bearer ".length);
  const { payload } = await jwtVerify(token, jwks, {
    issuer: "https://auth.ejemplo.com",
    audience: "api-pedidos",
  });
  return { usuarioId: payload.sub, scopes: String(payload.scope ?? "").split(" ") };
}`,
          caption: "Validar un JWT comprobando firma, emisor, audiencia y caducidad.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un JWT está firmado, no cifrado: cualquiera puede leer su contenido decodificando Base64. No metas datos sensibles en él y valida siempre firma, `exp`, `iss` y `aud`.",
        },
        { type: "h2", text: "Rate limiting" },
        {
          type: "p",
          text: "Limitar la tasa de peticiones protege tu servicio de abusos, de clientes con bugs que entran en bucle y de picos que degradarían la experiencia de todos. Los algoritmos más usados son:",
        },
        {
          type: "list",
          items: [
            "**Ventana fija:** cuenta peticiones por minuto natural. Fácil, pero permite ráfagas del doble en el cambio de ventana.",
            "**Ventana deslizante:** suaviza el problema anterior ponderando la ventana previa.",
            "**Token bucket:** cada cliente tiene un cubo con capacidad N que se rellena a ritmo constante; cada petición consume un token. Permite ráfagas controladas y un ritmo medio estable.",
          ],
        },
        {
          type: "code",
          lang: "http",
          code: `HTTP/1.1 429 Too Many Requests
Retry-After: 30
RateLimit-Limit: 100
RateLimit-Remaining: 0
RateLimit-Reset: 30`,
          caption: "Comunica el límite para que los clientes se adapten en lugar de reintentar a ciegas.",
        },
        {
          type: "p",
          text: "Si tienes varias instancias de tu API, el contador debe ser compartido, normalmente en Redis con operaciones atómicas. Y aplica límites por la identidad autenticada cuando puedas; limitar solo por IP castiga a usuarios detrás de la misma red corporativa.",
        },
        { type: "h2", text: "Versionado y evolución" },
        {
          type: "p",
          text: "Toda API cambia. La clave es distinguir cambios **compatibles** (añadir un campo opcional, un endpoint nuevo o un valor de filtro) de cambios **incompatibles** (renombrar o eliminar campos, cambiar tipos, endurecer validaciones). Los primeros se publican sin más; los segundos requieren una nueva versión.",
        },
        {
          type: "list",
          items: [
            "**En la URL:** `/v1/pedidos`. Es explícito y fácil de enrutar y cachear. Es la opción más habitual.",
            "**En una cabecera:** `Api-Version: 2026-06-01`. Mantiene URLs limpias y permite versiones por fecha, como hacen algunas plataformas de pagos.",
            "**Por tipo de medio:** `Accept: application/vnd.ejemplo.v2+json`. Muy purista, pero menos cómodo para los clientes.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Diseña clientes tolerantes: ignorar campos desconocidos en lugar de fallar permite que el servidor añada información sin romper a nadie. Y anuncia las retiradas con la cabecera `Sunset` y meses de antelación.",
        },
      ],
      keyTakeaways: [
        "401 indica identidad desconocida; 403 indica falta de permisos.",
        "Elige el mecanismo de autenticación según el cliente: API keys, sesiones, JWT u OAuth 2.0 con PKCE.",
        "El token bucket permite ráfagas controladas; comunica los límites con 429 y Retry-After.",
        "Solo los cambios incompatibles requieren una nueva versión; diseña para añadir sin romper.",
      ],
    },
  ],
};

export default track;
