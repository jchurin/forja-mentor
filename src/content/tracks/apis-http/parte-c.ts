import type { Lesson } from "../../types";

/** HTTP y diseño de APIs — lecciones 16 a 22. Plan: docs/curriculum/http-y-diseno-de-apis.md */
const lessons: Lesson[] = [
  // ───────────────────────── 16 ─────────────────────────
  {
    slug: "apis-oauth-y-openid-connect",
    title: "OAuth 2.0 y OpenID Connect: entrar con otra cuenta",
    summary: "Cómo funciona el flujo authorization code con PKCE, para qué sirven los scopes y qué agrega OpenID Connect para iniciar sesión.",
    skillId: "apis",
    level: "avanzado",
    minutes: 9,
    module: "Quién entra y cuánto puede pedir",
    objective: "explicar el flujo authorization code con PKCE, para qué sirven los scopes y qué agrega OpenID Connect.",
    blocks: [
      {
        type: "p",
        text: "Una app para organizar viajes quiere leer los vuelos que tienes en tu calendario de Google. Una forma sería pedirte tu contraseña de Google. Pésima idea: la app tendría acceso a todo tu correo y la única forma de quitárselo sería cambiar la contraseña. Hace falta algo mejor.",
      },
      {
        type: "term",
        term: "OAuth 2.0",
        definition: "un estándar para que una persona autorice a una app a acceder a sus datos en otro servicio, sin darle su contraseña y con permisos limitados.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la llave de valet de algunos autos: abre la puerta y arranca, pero no abre la guantera ni el baúl. Se la das al valet sin darle tu llavero completo, y la puedes recuperar cuando quieras. OAuth le da a la app una llave de valet para tus datos.",
      },
      { type: "h2", text: "Los actores y el flujo" },
      {
        type: "p",
        text: "Hay tres actores: **tú**, la **app** que quiere acceso y el **servidor de autorización** (por ejemplo, el de Google) que te conoce. La app nunca ve tu contraseña: te manda a iniciar sesión directamente en Google, y Google le entrega a la app un permiso limitado.",
      },
      {
        type: "diagram",
        caption: "El flujo authorization code: la contraseña solo se escribe en el servidor de autorización; la app recibe un código y lo cambia por un token.",
        layout: "flow",
        nodes: [
          { label: "App te redirige", sub: "a Google, con los scopes" },
          { label: "Inicias sesión", sub: "en Google, no en la app" },
          { label: "Aceptas permisos", sub: "«ver tu calendario»" },
          { label: "Vuelve con un código", sub: "de un solo uso" },
          { label: "App canjea el código", sub: "→ access token", highlight: true },
        ],
      },
      {
        type: "term",
        term: "Access token",
        definition: "la credencial de corta duración que la app envía a la API, en la cabecera `Authorization: Bearer`, para actuar en tu nombre.",
      },
      {
        type: "term",
        term: "Scope",
        definition: "un permiso concreto que la app pide, como `calendar.readonly`. El token solo sirve para lo que se aceptó.",
      },
      {
        type: "check",
        question: "La app de viajes pide el scope «leer calendario». Con el token que recibe, intenta borrar un evento. ¿Qué debería pasar?",
        options: [
          "Lo borra: el usuario ya autorizó a la app y el token sirve para cualquier operación.",
          "La API de calendario lo rechaza con `403`, porque el token no incluye ese permiso.",
          "La API pide la contraseña del usuario para confirmar el borrado antes de hacerlo.",
        ],
        answer: 1,
        explanation: "El token lleva los scopes aceptados, y la API debe controlarlos en cada ruta. Pedir solo los scopes necesarios es parte del diseño: menos permisos, menos daño si el token se filtra.",
      },
      { type: "h2", text: "PKCE: el candado del código" },
      {
        type: "term",
        term: "PKCE",
        definition: "una protección del flujo OAuth: la app genera un secreto temporal y solo quien tiene ese secreto puede canjear el código por un token.",
      },
      {
        type: "p",
        text: "El código vuelve a la app dentro de una URL, y en un teléfono otra app maliciosa podría interceptarlo. Con PKCE no le sirve: la app legítima mandó al principio un resumen de su secreto, y al canjear el código debe mostrar el secreto original. Hoy se recomienda PKCE para **todo** tipo de app.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// 1. Secreto temporal y su resumen (SHA-256 en base64url)
const verificador = base64url(crypto.getRandomValues(new Uint8Array(32)));
const resumen = base64url(new Uint8Array(
  await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verificador))
));

// 2. Redirigir al servidor de autorización con el resumen
const url = new URL("https://auth.ejemplo.com/authorize");
url.search = new URLSearchParams({
  response_type: "code", client_id: "app-viajes", scope: "openid calendar.read",
  redirect_uri: "https://viajes.app/callback", code_challenge: resumen,
  code_challenge_method: "S256", state: crypto.randomUUID(),
}).toString();
location.href = url; // al volver: canjear code + verificador en /token`,
        caption: "`base64url` es una función auxiliar. `state` protege contra respuestas falsificadas: compruébalo al volver.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Errores típicos: usar el viejo flujo «implicit», que devolvía el token en la URL y hoy se desaconseja; aceptar cualquier `redirect_uri` en lugar de una lista exacta; y no comprobar `state`. En la práctica, usa una librería certificada o el SDK de tu proveedor en vez de programar el flujo a mano.",
      },
      { type: "h2", text: "OpenID Connect: además, saber quién eres" },
      {
        type: "p",
        text: "OAuth responde «¿qué puede hacer esta app?», no «¿quién es esta persona?». **OpenID Connect** agrega esa parte: si pides el scope `openid`, además del access token recibes un **ID token**, un JWT con tu identidad. Es lo que hay detrás de «Iniciar sesión con Google».",
      },
      {
        type: "try",
        prompt: "Estás construyendo un sistema de reservas y quieres (a) que la gente inicie sesión con su cuenta de Microsoft y (b) agregar los turnos a su calendario de Outlook. ¿Qué necesitas para cada cosa?",
        answer: "(a) OpenID Connect: pides `openid` (y quizás `email`, `profile`), validas el ID token y creas tu propia sesión. (b) OAuth con el scope de escritura del calendario, y usas el access token para llamar a la API de calendario. Se pueden pedir en el mismo flujo.",
      },
      {
        type: "check",
        question: "Una app recibe un access token de Google y lo usa como prueba de identidad para iniciar sesión en su propio backend, sin verificar para quién fue emitido. ¿Qué problema hay?",
        options: [
          "Ninguno: si Google emitió el token y no venció, la identidad del usuario ya está garantizada.",
          "El access token puede haberse emitido para otra app; para identidad se usa el ID token y se valida su `aud`.",
          "Que los access tokens no tienen vencimiento, así que alguien podría reutilizarlo para siempre.",
        ],
        answer: 1,
        explanation: "Un access token es para llamar a una API, no prueba que el usuario haya iniciado sesión en tu app. El ID token sí, siempre que verifiques firma, emisor y que `aud` sea tu app.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes quién entra y con qué permisos. Pero incluso un cliente legítimo puede pedir demasiado, por error o a propósito. En la próxima lección vas a limitar el tráfico con rate limiting.",
      },
    ],
    keyTakeaways: [
      "OAuth 2.0 le da a una app acceso limitado a tus datos sin darle tu contraseña.",
      "El flujo recomendado es authorization code con PKCE, para todo tipo de app.",
      "Los scopes limitan lo que puede hacer el token: pide solo los necesarios.",
      "OpenID Connect agrega identidad con un ID token: es la base de «Iniciar sesión con…».",
    ],
  },
  // ───────────────────────── 17 ─────────────────────────
  {
    slug: "apis-rate-limiting",
    title: "Limitar el tráfico: rate limiting",
    summary: "Por qué limitar peticiones, cómo funcionan la ventana fija y el token bucket, cómo responder 429 con Retry-After y dónde guardar el contador.",
    skillId: "apis",
    level: "avanzado",
    minutes: 8,
    module: "Quién entra y cuánto puede pedir",
    objective: "elegir un algoritmo de rate limiting, responder `429` con `Retry-After` y explicar por qué el contador debe ser compartido.",
    blocks: [
      {
        type: "p",
        text: "Un cliente integra tu API con un bug: un bucle que llama a `GET /productos` mil veces por segundo. En minutos, la base de datos está al límite y todos los demás usuarios ven errores. Un solo cliente roto tiró el servicio para todos.",
      },
      {
        type: "term",
        term: "Rate limiting",
        definition: "limitar cuántas peticiones puede hacer cada cliente en un período de tiempo, para proteger el servicio y repartirlo de forma justa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un tobogán de un parque acuático. El guardavidas deja bajar a una persona cada pocos segundos. No es para castigar a nadie: si bajaran todos a la vez, nadie disfrutaría y alguien se lastimaría. El rate limit es ese guardavidas.",
      },
      { type: "h2", text: "Dos algoritmos para empezar" },
      {
        type: "p",
        text: "La **ventana fija** es la más simple: cuentas peticiones por minuto de reloj y, al llegar a 100, rechazas hasta el minuto siguiente. Su defecto: alguien puede hacer 100 peticiones a las 10:00:59 y otras 100 a las 10:01:00, el doble en dos segundos.",
      },
      {
        type: "term",
        term: "Token bucket",
        definition: "un algoritmo donde cada cliente tiene un balde de fichas que se rellena a ritmo constante. Cada petición gasta una ficha; sin fichas, se rechaza.",
      },
      {
        type: "diagram",
        caption: "Token bucket: el balde admite ráfagas cortas (su capacidad) y un ritmo promedio estable (la recarga).",
        layout: "flow",
        nodes: [
          { label: "Recarga", sub: "ej.: 2 fichas por segundo" },
          { label: "Balde", sub: "capacidad: 20 fichas", highlight: true },
          { label: "Petición", sub: "gasta 1 ficha" },
          { label: "Sin fichas", sub: "→ 429 Too Many Requests" },
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `function permitir(balde, ahora = Date.now()) {
  const segundos = (ahora - balde.ultimo) / 1000;
  balde.fichas = Math.min(balde.capacidad, balde.fichas + segundos * balde.recarga);
  balde.ultimo = ahora;
  if (balde.fichas < 1) return false;
  balde.fichas -= 1;
  return true;
}
// balde de un cliente: { capacidad: 20, recarga: 2, fichas: 20, ultimo: Date.now() }`,
        caption: "Versión en memoria para entender la idea: recarga según el tiempo pasado y gasta una ficha.",
      },
      {
        type: "check",
        question: "Con un token bucket de capacidad 20 y recarga de 2 fichas por segundo, un cliente inactivo hace 25 peticiones en el mismo instante. ¿Qué pasa?",
        options: [
          "Pasan las 25, porque el cliente estaba inactivo y acumuló fichas de sobra.",
          "Pasan 20 y se rechazan 5; después puede hacer unas 2 por segundo.",
          "Se rechazan todas por ser una ráfaga.",
        ],
        answer: 1,
        explanation: "El balde lleno permite una ráfaga de hasta su capacidad. Las que sobran no tienen ficha. Luego el ritmo sostenido queda limitado por la recarga.",
      },
      { type: "h2", text: "Comunicar el límite" },
      {
        type: "code",
        lang: "http",
        code: `HTTP/1.1 429 Too Many Requests
Retry-After: 30
Content-Type: application/problem+json

{ "type": "https://api.mitienda.com/errores/limite", "title": "Demasiadas peticiones", "status": 429 }`,
        caption: "`Retry-After` dice cuántos segundos esperar antes de reintentar.",
      },
      {
        type: "p",
        text: "Muchas APIs también informan cuánto margen queda en cada respuesta, con cabeceras como `X-RateLimit-Remaining`; hay un estándar en preparación para unificarlas. Lo esencial es el `429` con `Retry-After`: así un buen cliente espera en vez de reintentar a ciegas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: guardar el contador en la memoria de cada servidor. Si tienes cuatro instancias detrás de un balanceador, cada una cuenta por su lado y el límite real se multiplica por cuatro. El contador debe ser compartido, normalmente en Redis (una base de datos en memoria muy rápida) con operaciones que no se pisan entre sí, o lo aplica el gateway, el servidor de entrada delante de la API.",
      },
      {
        type: "try",
        prompt: "Tu API limita a 100 peticiones por minuto **por IP**. Una empresa con 300 empleados detrás de la misma conexión se queja de errores 429. ¿Qué cambiarías?",
        answer: "Limitar por identidad autenticada (usuario, API key o token) en lugar de por IP: todos esos empleados comparten una IP pública y cuentan como un único cliente. La IP sigue siendo útil para rutas sin autenticación, como el login, con límites propios.",
      },
      {
        type: "check",
        question: "¿Qué ruta merece el límite más estricto?",
        options: [
          "`GET /productos`, porque es la más usada.",
          "`POST /login`, porque un atacante puede probar miles de contraseñas.",
          "`GET /salud`, que usa el balanceador para saber si el servidor vive.",
        ],
        answer: 1,
        explanation: "Los límites se ajustan al riesgo y al costo de cada ruta. El login es blanco de fuerza bruta, así que se limita por usuario y por IP. Limitar el chequeo de salud podría hacer que el balanceador crea que el servidor cayó.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya está protegida y lista para crecer. En el próximo módulo la llevas a producción, empezando por el desafío que más integraciones rompe: cambiarla sin romper a quienes ya la usan.",
      },
    ],
    keyTakeaways: [
      "El rate limiting protege el servicio y lo reparte de forma justa entre clientes.",
      "Token bucket permite ráfagas controladas y un ritmo promedio estable.",
      "Responde `429` con `Retry-After` para que los clientes sepan cuánto esperar.",
      "Con varias instancias, el contador debe ser compartido; limita por identidad cuando puedas.",
    ],
  },
  // ───────────────────────── 18 ─────────────────────────
  {
    slug: "apis-versionado-y-evolucion",
    title: "Cambiar una API sin romper a nadie",
    summary: "Qué cambios son compatibles y cuáles no, cómo versionar una API, cómo diseñar clientes tolerantes y cómo retirar una versión con aviso.",
    skillId: "apis",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "distinguir un cambio compatible de uno incompatible, elegir una estrategia de versionado y retirar una versión con aviso.",
    blocks: [
      {
        type: "p",
        text: "Renombras el campo `precio` a `precioFinal` porque suena más claro. Publicas un viernes a la tarde. El sábado, la app móvil muestra todos los productos a $0, y la mitad de los usuarios tiene una versión de la app que no se actualiza hasta dentro de semanas. Tu cambio «menor» rompió a miles de personas.",
      },
      {
        type: "term",
        term: "Cambio incompatible (breaking change)",
        definition: "un cambio en la API que hace fallar a clientes que funcionaban, como borrar o renombrar un campo, o cambiar su tipo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los enchufes de una casa. Puedes agregar enchufes nuevos cuando quieras sin molestar a nadie. Pero si cambias la forma de los existentes, todos los aparatos dejan de funcionar. Agregar es seguro; cambiar lo que ya existe es lo peligroso.",
      },
      { type: "h2", text: "Compatible o incompatible" },
      {
        type: "compare",
        caption: "Qué puedes cambiar sin aviso y qué necesita una versión nueva",
        columns: ["Compatible (se publica sin más)", "Incompatible (necesita versión nueva)"],
        rows: [
          { label: "Campos", values: ["Agregar un campo nuevo en la respuesta", "Renombrar, quitar o cambiar el tipo de un campo"] },
          { label: "Rutas", values: ["Agregar una ruta nueva", "Quitar o mover una ruta"] },
          { label: "Entradas", values: ["Agregar un parámetro opcional", "Volver obligatorio un parámetro, o validar más estricto"] },
          { label: "Valores", values: ["Aceptar un valor nuevo en un filtro", "Cambiar el significado de un valor existente"] },
        ],
      },
      {
        type: "check",
        question: "¿Cuál de estos cambios es incompatible?",
        options: [
          "Agregar el campo `moneda` a la respuesta de `GET /productos`.",
          "Cambiar `total` de número (`1500`) a texto (`\"1500.00\"`).",
          "Agregar la ruta `GET /productos/destacados`.",
        ],
        answer: 1,
        explanation: "Un cliente que hacía cuentas con `total` ahora recibe texto y falla, o concatena en vez de sumar. Agregar campos o rutas no afecta a quien no los usa.",
      },
      {
        type: "p",
        text: "La mitad del trabajo está en el cliente. Un **cliente tolerante** ignora los campos que no conoce en vez de fallar. Si tus clientes lo son, puedes agregar información con libertad. Y nunca asumas que un cliente no usa un campo: alguien siempre lo usa.",
      },
      { type: "h2", text: "Cómo versionar" },
      {
        type: "list",
        items: [
          "**En la URL:** `/v1/pedidos` y `/v2/pedidos`. Explícito, fácil de enrutar y de ver en los logs. Es lo más común.",
          "**En una cabecera:** `Api-Version: 2026-06-01`. URLs limpias; algunas plataformas de pagos versionan por fecha.",
          "**En el tipo de medio:** `Accept: application/vnd.mitienda.v2+json`. Muy formal, pero incómodo para los clientes.",
        ],
      },
      {
        type: "p",
        text: "Elegir el mecanismo importa menos que la disciplina: versión nueva **solo** para cambios incompatibles, y pocas versiones vivas a la vez. Mantener cinco versiones es mantener cinco APIs.",
      },
      { type: "h2", text: "Retirar una versión" },
      {
        type: "term",
        term: "Deprecación",
        definition: "anunciar que algo seguirá funcionando un tiempo, pero que se va a retirar y conviene dejar de usarlo.",
      },
      {
        type: "code",
        lang: "http",
        code: `HTTP/1.1 200 OK
Deprecation: @1799971200
Sunset: Wed, 30 Jun 2027 23:59:59 GMT
Link: <https://docs.mitienda.com/migrar-a-v2>; rel="deprecation"`,
        caption: "`Deprecation`: desde cuándo está desaconsejada. `Sunset`: cuándo deja de funcionar. `Link`: la guía de migración.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Publica la versión nueva y una guía de migración.",
          "Marca la vieja con las cabeceras de arriba y avisa por correo a quienes la usan.",
          "Mide en tus logs quién sigue llamando a la versión vieja y contáctalos.",
          "Retírala en la fecha anunciada, con meses de margen, no semanas.",
        ],
      },
      {
        type: "try",
        prompt: "Quieres separar el campo `nombre` en `nombre` y `apellido` en `GET /clientes`. ¿Puedes hacerlo sin una versión nueva?",
        answer: "Sí, en dos pasos. Primero agrega `apellido` y un campo nuevo para el nombre de pila, manteniendo `nombre` como estaba: es un cambio compatible. Después marca el uso viejo como deprecado, avisa y mide quién lo usa. Solo cuando nadie lo lea, lo cambias o retiras. Expandir primero y contraer después evita la v2.",
      },
      {
        type: "check",
        question: "Tu API empieza a rechazar con `422` los teléfonos sin código de país, que antes aceptaba. ¿Es un cambio compatible?",
        options: [
          "Sí: solo es una validación más, y los clientes bien hechos ya mandaban el código de país.",
          "No: clientes que funcionaban empiezan a fallar; hay que avisar antes o aplicarlo solo en una versión nueva.",
          "Sí, siempre que el mensaje de error del `422` explique con claridad qué formato de teléfono se espera ahora.",
        ],
        answer: 1,
        explanation: "Validar más estricto es incompatible aunque parezca una mejora: cualquier cliente que enviaba teléfonos sin código empieza a fallar. Un buen mensaje de error ayuda, pero no evita la rotura.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora, el cliente siempre pregunta y la API responde. A veces es al revés: la API necesita avisarte que algo pasó, como un pago aprobado. En la próxima lección vas a ver los webhooks.",
      },
    ],
    keyTakeaways: [
      "Agregar es compatible; renombrar, quitar, cambiar tipos o validar más estricto no lo es.",
      "Los clientes deben ignorar campos desconocidos para que la API pueda crecer.",
      "Versiona solo por cambios incompatibles y mantén pocas versiones vivas.",
      "Retira con aviso: `Deprecation`, `Sunset`, guía de migración y meses de margen.",
    ],
  },
  // ───────────────────────── 19 ─────────────────────────
  {
    slug: "apis-webhooks",
    title: "Webhooks: cuando la API te avisa a ti",
    summary: "Cómo recibir webhooks verificando su firma, respondiendo rápido y tolerando entregas repetidas, y cuándo convienen GraphQL, gRPC o SSE.",
    skillId: "apis",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "recibir un webhook verificando su firma, responder rápido y tolerar entregas repetidas, y ubicar GraphQL, gRPC y SSE frente a REST.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda cobra con un proveedor de pagos. El pago con transferencia puede aprobarse en un minuto o en tres horas. ¿Tu servidor tiene que preguntar «¿ya se aprobó?» cada diez segundos durante tres horas? Sería un desperdicio para los dos lados.",
      },
      {
        type: "term",
        term: "Webhook",
        definition: "una petición HTTP que un servicio envía a una URL tuya cuando ocurre un evento, como un pago aprobado. Tú pasas a ser el servidor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la diferencia entre llamar al restaurante cada cinco minutos para preguntar si tu pedido está listo, o dejar tu número para que te avisen. El webhook es dejar tu número. La analogía tiene un límite: cualquiera podría llamarte diciendo ser el restaurante, así que hay que verificar quién llama.",
      },
      { type: "h2", text: "Recibir un webhook de forma segura" },
      {
        type: "p",
        text: "Tu URL de webhooks es pública, así que cualquiera puede enviarle un falso «pago aprobado». Por eso los proveedores **firman** cada envío con un secreto que comparten solo contigo, y tú verificas la firma antes de creer nada.",
      },
      {
        type: "term",
        term: "Firma HMAC",
        definition: "un código calculado a partir del mensaje y un secreto compartido. Si el mensaje cambia o el secreto no es el correcto, la firma no coincide.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `import { createHmac, timingSafeEqual } from "node:crypto";

export async function recibirWebhook(req) {
  const cuerpo = await req.text(); // el texto exacto, antes de parsear
  const firma = req.headers.get("X-Firma") ?? "";
  const esperada = createHmac("sha256", process.env.WEBHOOK_SECRET).update(cuerpo).digest("hex");
  const ok = firma.length === esperada.length && timingSafeEqual(Buffer.from(firma), Buffer.from(esperada));
  if (!ok) return new Response(null, { status: 401 });

  const evento = JSON.parse(cuerpo);
  await cola.encolar(evento); // procesar después, no aquí
  return new Response(null, { status: 200 });
}`,
        caption: "El nombre de la cabecera y el formato de la firma cambian según el proveedor: sigue su documentación.",
      },
      {
        type: "p",
        text: "Tres detalles. La firma se calcula sobre el **texto exacto** recibido: si parseas y vuelves a serializar, cambia. `timingSafeEqual` compara sin revelar, por el tiempo que tarda, cuántos caracteres coinciden. Y muchos proveedores incluyen una marca de tiempo firmada para rechazar envíos viejos reenviados.",
      },
      {
        type: "check",
        question: "Un webhook tarda 40 segundos en procesarse porque genera la factura y manda correos antes de responder. ¿Qué problema aparece?",
        options: [
          "Ninguno: el proveedor espera lo que haga falta, porque necesita saber si el evento se procesó bien.",
          "El proveedor corta por timeout, lo da por fallido y lo reenvía, y procesas el mismo evento varias veces.",
          "El webhook se pierde y nunca se reenvía, porque el proveedor solo intenta una vez por evento.",
        ],
        answer: 1,
        explanation: "Los proveedores esperan una respuesta rápida y reintentan si no llega. Lo correcto es verificar, guardar o encolar el evento, responder `2xx` enseguida y hacer el trabajo pesado después.",
      },
      { type: "h2", text: "Entregas repetidas y desordenadas" },
      {
        type: "p",
        text: "Los proveedores garantizan, como mucho, que el evento llega **al menos una vez**. Puede llegar dos veces o en otro orden. Guarda el identificador de cada evento procesado e ignora los repetidos: es la misma idea de idempotencia de la lección sobre reintentos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: confiar ciegamente en los datos del webhook, como el monto. Ante un evento importante, muchos equipos consultan la API del proveedor con el id recibido para confirmar el estado real antes de, por ejemplo, despachar un pedido.",
      },
      { type: "h2", text: "Otros estilos además de REST" },
      {
        type: "compare",
        caption: "Cuándo mirar más allá de REST",
        columns: ["Qué es", "Conviene cuando"],
        rows: [
          { label: "GraphQL", values: ["Una sola ruta donde el cliente pide exactamente los campos que quiere", "Muchas pantallas distintas necesitan combinaciones distintas de datos"] },
          { label: "gRPC", values: ["Llamadas a funciones remotas con mensajes binarios y contratos estrictos", "Comunicación interna entre servicios, con mucho tráfico"] },
          { label: "SSE", values: ["El servidor envía eventos por una respuesta HTTP que queda abierta", "Notificaciones o progreso en vivo hacia el navegador"] },
          { label: "Webhooks", values: ["El servidor llama a una URL tuya cuando algo pasa", "Avisos entre sistemas de distintas empresas"] },
        ],
      },
      {
        type: "try",
        prompt: "Para cada caso, ¿REST, webhook o SSE? (a) Una app muestra el avance de la subida de un video en vivo. (b) Un ERP necesita enterarse cuando se crea un pedido en tu tienda. (c) Una app móvil lista los productos de una categoría.",
        answer: "(a) SSE: el servidor va mandando el progreso al navegador. (b) Webhook: tu tienda avisa al ERP cuando ocurre el evento, sin que el ERP pregunte todo el tiempo. (c) REST: un `GET /productos?categoria=…` clásico, que además se puede cachear.",
      },
      {
        type: "check",
        question: "Recibes dos veces el webhook `pago.aprobado` con el mismo id de evento. ¿Qué haces con el segundo?",
        options: [
          "Lo procesas igual, para no perder información si el segundo trae algún cambio.",
          "Respondes `2xx` y no lo vuelves a procesar, porque ya registraste ese id.",
          "Respondes `500` para que el proveedor entienda que es un duplicado y deje de enviarlo.",
        ],
        answer: 1,
        explanation: "Responder `2xx` le dice al proveedor que lo recibiste y corta los reintentos. Procesarlo de nuevo podría despachar dos veces. Un `500` haría que siga reintentando.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya tiene muchas piezas que pueden romperse con un cambio inocente. En la próxima lección vas a escribir tests que la llaman por HTTP, como lo haría un cliente real.",
      },
    ],
    keyTakeaways: [
      "Un webhook es una petición que un servicio te envía cuando pasa algo: tu URL es pública.",
      "Verifica la firma sobre el cuerpo exacto, con comparación segura, antes de creer nada.",
      "Responde rápido, encola el trabajo e ignora eventos repetidos por su id.",
      "GraphQL, gRPC y SSE resuelven problemas que REST no cubre bien; elige según el caso.",
    ],
  },
  // ───────────────────────── 20 ─────────────────────────
  {
    slug: "apis-testing-de-apis",
    title: "Probar una API",
    summary: "Cómo escribir tests de integración que llaman a tu API por HTTP, qué casos no pueden faltar y qué agregan los tests de contrato.",
    skillId: "apis",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "escribir tests de integración que llaman a tu API por HTTP y explicar qué agregan los tests de contrato.",
    blocks: [
      {
        type: "p",
        text: "Cambias una validación y todos los tests unitarios pasan. En producción, `POST /pedidos` empieza a responder `500` porque el cuerpo ahora llega con otra forma. Las funciones estaban bien por separado; lo que falló fue la API como la ve un cliente. Ese hueco se cubre con otro tipo de test.",
      },
      {
        type: "term",
        term: "Test de integración de API",
        definition: "un test que levanta tu API y le hace peticiones HTTP reales, comprobando códigos, cabeceras y cuerpos, como lo haría un cliente.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en probar un auto. Revisar el motor, los frenos y las luces por separado es útil, pero alguien tiene que manejarlo por la calle. El test de integración maneja tu API: entra por la puerta, como un cliente, y mira qué sale.",
      },
      { type: "h2", text: "Un test que habla HTTP" },
      {
        type: "code",
        lang: "javascript",
        code: `import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { crearApp } from "../src/app.js";
let servidor, base;
before(async () => { servidor = await crearApp().listen(0); base = servidor.url; });
after(() => servidor.close());

test("POST /pedidos con cantidad negativa responde 422", async () => {
  const res = await fetch(base + "/pedidos", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productoId: 17, cantidad: -1 }),
  });
  assert.equal(res.status, 422);
  assert.equal(res.headers.get("content-type"), "application/problem+json");
});`,
        caption: "`listen(0)` elige un puerto libre; `crearApp` y `servidor.url` dependen de cómo armes tu app.",
      },
      {
        type: "p",
        text: "El test no llama funciones internas: usa `fetch`, como un cliente. Así comprueba juntas la ruta, la validación, el formato de error y las cabeceras. Si mañana cambias el framework, el test sigue sirviendo.",
      },
      {
        type: "check",
        question: "¿Qué comprueba este test que un test unitario de la función de validación no comprobaría?",
        options: [
          "Que `-1` es un número negativo y que la función de validación lo rechaza con el mensaje de error correcto.",
          "Que la API responde de verdad `422` con `application/problem+json` cuando ese cuerpo llega por HTTP.",
          "Que la base de datos tiene índices y responde rápido cuando la ruta busca el pedido.",
        ],
        answer: 1,
        explanation: "La función puede detectar el error y, aun así, la ruta devolver `500` o un formato distinto. El test de integración mira el resultado que recibe el cliente.",
      },
      { type: "h2", text: "Qué casos no pueden faltar" },
      {
        type: "list",
        items: [
          "**El camino feliz** de cada ruta, con el código y la forma del cuerpo.",
          "**Errores de entrada:** campos faltantes, tipos incorrectos, límites (`limit=0`, `limit=101`).",
          "**Acceso:** sin token → `401`; con token de otro usuario → `403` o `404`, nunca los datos ajenos.",
          "**Idempotencia:** repetir el `POST` con la misma clave no crea dos recursos.",
        ],
      },
      {
        type: "try",
        prompt: "Escribe, en palabras, tres tests para `GET /pedidos/{id}`: uno de éxito, uno de error y uno de acceso.",
        answer: "1) Con el token de Ana, `GET /pedidos/981` (que es de Ana) responde `200` y un pedido con `id` 981. 2) `GET /pedidos/999999` responde `404` con problem+json. 3) Con el token de Bruno, `GET /pedidos/981` responde `404` o `403` y el cuerpo no contiene datos del pedido de Ana.",
      },
      { type: "h2", text: "Tests de contrato" },
      {
        type: "term",
        term: "Test de contrato",
        definition: "un test que comprueba que la API real cumple su contrato, por ejemplo la especificación OpenAPI, o lo que sus clientes esperan de ella.",
      },
      {
        type: "p",
        text: "Hay dos enfoques. Puedes validar cada respuesta de tus tests contra el esquema OpenAPI, o usar herramientas que generan cientos de peticiones a partir de la especificación buscando respuestas que la violen. Con muchos equipos consumidores, existen también contratos definidos por cada cliente, que el backend corre en su CI.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: tests que dependen de datos que «ya están» en una base compartida, o del orden en que se ejecutan. Fallan al azar y el equipo deja de confiar en ellos. Cada test crea sus propios datos, o usa una base de prueba que se reinicia, y no depende de otro.",
      },
      {
        type: "check",
        question: "Tu API llama al proveedor de pagos real dentro de los tests, y a veces fallan porque el proveedor está lento. ¿Qué conviene?",
        options: [
          "Borrar esos tests, porque una integración que depende de otro sistema no se puede probar de forma automática.",
          "Simular al proveedor con un servidor falso en los tests, y dejar unas pocas pruebas contra su sandbox en otra etapa.",
          "Subir el timeout de los tests a cinco minutos, para que el proveedor tenga tiempo de responder aunque esté lento.",
        ],
        answer: 1,
        explanation: "Los tests de cada cambio deben ser rápidos y deterministas. Simular dependencias externas los estabiliza, y unas pocas pruebas aparte contra el sandbox del proveedor confirman que la integración real sigue viva.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los tests confirman que la API hace lo que debe. La próxima lección mira el otro lado: lo que un atacante intentará que haga, con los fallos de seguridad más comunes en APIs reales.",
      },
    ],
    keyTakeaways: [
      "Los tests de integración llaman a la API por HTTP y comprueban código, cabeceras y cuerpo.",
      "Cubre camino feliz, errores de entrada, acceso e idempotencia en cada ruta importante.",
      "Los tests de contrato verifican que la API real cumple su especificación.",
      "Tests independientes y deterministas: datos propios y dependencias externas simuladas.",
    ],
  },
  // ───────────────────────── 21 ─────────────────────────
  {
    slug: "apis-seguridad-owasp-api",
    title: "Seguridad de APIs: los ataques más comunes",
    summary: "Los fallos más frecuentes del OWASP API Security Top 10: acceso a objetos ajenos, asignación masiva, datos de más y consumo sin límites.",
    skillId: "apis",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "detectar y corregir los fallos del OWASP API Security Top 10 más frecuentes: acceso a objetos ajenos, asignación masiva y consumo sin límites.",
    blocks: [
      {
        type: "p",
        text: "Un usuario curioso abre las herramientas del navegador en tu app y ve la petición `GET /api/facturas/1043`. Cambia el número a 1042. Aparece la factura de otra persona, con nombre, dirección y monto. No usó ninguna herramienta de hacker: solo cambió un número. Es el fallo más común en APIs reales.",
      },
      {
        type: "term",
        term: "OWASP API Security Top 10",
        definition: "una lista, publicada por la fundación OWASP, de los riesgos de seguridad más frecuentes y graves en APIs. Su edición vigente es de 2023.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un hotel. La llave de tu habitación abre la puerta del edificio y tu cuarto, no los demás. Si cualquier llave abriera cualquier puerta con solo cambiar el número, tener llave no protegería a nadie. Cada puerta debe comprobar que esa llave es para ella.",
      },
      { type: "h2", text: "1. Acceso a objetos ajenos (BOLA)" },
      {
        type: "term",
        term: "BOLA",
        definition: "«Broken Object Level Authorization»: la API devuelve o modifica un recurso sin comprobar que pertenece a quien lo pide. También se conoce como IDOR.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// ❌ Vulnerable: cualquier usuario autenticado ve cualquier factura
const factura = await db.facturas.buscar(req.params.id);

// ✅ Correcto: la consulta incluye al dueño
const factura = await db.facturas.buscarUna({ id: req.params.id, clienteId: usuario.id });
if (!factura) return problema(404, "no-encontrado", "Factura no encontrada");`,
        caption: "Filtrar por dueño en la misma consulta evita olvidar el control en algún camino del código.",
      },
      {
        type: "p",
        text: "Usar identificadores al azar, como UUID, en vez de números seguidos dificulta adivinar, pero **no** reemplaza el control: un id puede filtrarse en un enlace compartido o en un log. Responder `404` en lugar de `403` evita confirmar que el recurso existe.",
      },
      {
        type: "check",
        question: "Un equipo dice: «Cambiamos los ids a UUID, así que ya no tenemos el problema de facturas ajenas». ¿Tiene razón?",
        options: [
          "Sí: un UUID no se puede adivinar, así que nadie llega a una factura ajena si no conoce su id exacto.",
          "No del todo: un UUID es difícil de adivinar, pero si se filtra la API lo entrega igual; falta comprobar el dueño.",
          "Sí, siempre que usen HTTPS, porque así nadie puede ver ni copiar los UUID que viajan en las URL de la API.",
        ],
        answer: 1,
        explanation: "La defensa real es la autorización en el servidor. Los UUID son una capa extra útil, no un sustituto.",
      },
      { type: "h2", text: "2. Propiedades que no debían tocarse" },
      {
        type: "term",
        term: "Asignación masiva",
        definition: "cuando la API copia todos los campos que envía el cliente al objeto guardado, incluidos campos que el usuario nunca debió poder cambiar.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// ❌ El cliente manda {"nombre": "Ana", "rol": "admin"} y se vuelve admin
await db.usuarios.actualizar(usuario.id, await req.json());

// ✅ Solo los campos permitidos, validados
const { nombre, telefono } = esquemaPerfil.parse(await req.json());
await db.usuarios.actualizar(usuario.id, { nombre, telefono });`,
        caption: "Lista explícita de campos editables. Lo mismo al responder: devuelve solo los campos que el cliente debe ver.",
      },
      {
        type: "p",
        text: "El mismo problema existe al revés: devolver el objeto entero de la base, con `hashContrasena` o datos internos, y confiar en que la app «no los muestra». La app no los muestra, pero cualquiera los ve en la respuesta.",
      },
      { type: "h2", text: "3. Consumo sin límites y el resto de la lista" },
      {
        type: "list",
        items: [
          "**Consumo sin límites:** sin tope de `limit`, de tamaño de cuerpo, de archivos subidos ni rate limit, un pedido puede tirar el servicio o tu factura.",
          "**Funciones sin control:** rutas de administración que solo «se esconden» del menú pero responden a cualquiera.",
          "**SSRF:** la API descarga una URL que manda el cliente y termina pidiendo datos de tu red interna.",
          "**Inventario:** versiones viejas o rutas de prueba olvidadas, publicadas y sin los controles nuevos.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: confiar en que la app es el único cliente. La API es pública aunque no la publiques: cualquiera puede ver las peticiones de tu app y repetirlas con `curl`, cambiando lo que quiera. Cada control vive en el servidor.",
      },
      {
        type: "try",
        prompt: "Revisa esta ruta y nombra dos problemas: `PATCH /pedidos/:id` busca el pedido por id, copia todo el cuerpo recibido sobre él (incluido `estado` y `total`) y devuelve el pedido completo de la base.",
        answer: "1) BOLA: no comprueba que el pedido sea de quien lo pide. 2) Asignación masiva: el cliente podría cambiar `total` a 1 o `estado` a «pagado». Además, devolver el registro completo puede exponer campos internos. Arreglo: filtrar por dueño, aceptar solo campos editables y responder con un esquema de salida.",
      },
      {
        type: "check",
        question: "Una ruta `POST /avatar` acepta una URL de imagen y el servidor la descarga. Alguien envía `http://169.254.169.254/latest/meta-data/`. ¿Qué riesgo es?",
        options: [
          "Ninguno: es solo una URL, y el servidor solo descarga lo que el usuario ya podría abrir.",
          "SSRF: tu servidor pide una dirección interna de la nube que puede devolver credenciales.",
          "Asignación masiva: el cliente manda un campo que el servidor no esperaba guardar.",
        ],
        answer: 1,
        explanation: "Esa dirección es el servicio de metadatos de muchas nubes, solo accesible desde dentro. Si tu servidor la descarga por encargo de un usuario, puede filtrar secretos. La defensa es una lista de destinos permitidos; la ruta de Seguridad lo trata a fondo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya es segura y está probada. La última lección te prepara para el día a día en producción: que sea rápida, que puedas entender qué pasa cuando algo falla y que evites los errores clásicos antes de publicar.",
      },
    ],
    keyTakeaways: [
      "El fallo más común es BOLA: comprueba en el servidor que cada recurso pertenece a quien lo pide.",
      "Acepta y devuelve solo los campos permitidos, con esquemas explícitos de entrada y salida.",
      "Pon topes a todo lo que consume recursos: paginación, cuerpos, archivos y peticiones.",
      "La API es pública aunque no la anuncies: cada control vive en el servidor.",
    ],
  },
  // ───────────────────────── 22 ─────────────────────────
  {
    slug: "apis-rendimiento-y-observabilidad",
    title: "Rápida y observable: la API en producción",
    summary: "Timeouts, compresión y el problema N+1; logs con id de correlación, métricas clave y la lista de errores comunes antes de publicar.",
    skillId: "apis",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "ajustar timeouts, comprimir respuestas, rastrear una petición con un id de correlación y repasar los errores más comunes antes de publicar.",
    blocks: [
      {
        type: "p",
        text: "Un lunes a la mañana, un cliente escribe: «la API anduvo lenta entre las 9 y las 10». Abres los logs y encuentras miles de líneas sueltas, sin forma de saber cuáles pertenecen a la misma petición ni dónde se fue el tiempo. Si no puedes ver qué pasa, no puedes arreglarlo.",
      },
      {
        type: "term",
        term: "Latencia",
        definition: "el tiempo que tarda una petición desde que sale hasta que llega la respuesta. Se mide en milisegundos.",
      },
      { type: "h2", text: "Dónde se va el tiempo" },
      {
        type: "list",
        items: [
          "**N+1 consultas:** listas 50 pedidos y, por cada uno, consultas su cliente por separado: 51 viajes a la base en lugar de 2.",
          "**Respuestas enormes:** devolver campos que nadie usa o colecciones sin paginar.",
          "**Sin compresión:** el JSON se comprime muy bien con `gzip` o `br`, y casi todos los clientes lo aceptan.",
          "**Llamadas a otros servicios sin timeout:** si el proveedor se cuelga, tu API se cuelga con él.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en hacer las compras. Ir al almacén 51 veces a buscar un producto por vez tarda muchísimo más que ir una vez con la lista completa, aunque cada viaje sea corto. Las consultas N+1 son esos 51 viajes.",
      },
      {
        type: "check",
        question: "Una ruta tarda 2 segundos. Ves que hace una consulta para listar 100 productos y luego una consulta de stock por cada producto. ¿Qué arreglo atacas primero?",
        options: [
          "Contratar un servidor más potente, para que cada una de las consultas de stock tarde menos.",
          "Traer el stock de los 100 productos en una sola consulta que una las dos tablas, no en 100.",
          "Quitar la paginación, para que el listado traiga todo el stock en una sola respuesta grande.",
        ],
        answer: 1,
        explanation: "Es un N+1 clásico: el costo está en los 101 viajes, no en la potencia del servidor. Agrupar las consultas suele bajar el tiempo drásticamente.",
      },
      {
        type: "p",
        text: "Ajusta los timeouts en cadena. Cada llamada a otro servicio necesita su timeout, y debe ser menor que el de tu propia API, que a su vez debe ser menor que el del balanceador. Si no, el balanceador corta primero y tu código sigue trabajando para nadie.",
      },
      { type: "h2", text: "Ver qué pasa: logs, métricas y trazas" },
      {
        type: "term",
        term: "Id de correlación",
        definition: "un identificador único por petición que aparece en todos sus logs y viaja a los servicios que llama, para poder seguirla de punta a punta.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `async function conRegistro(req, manejador) {
  const id = req.headers.get("X-Request-Id") ?? crypto.randomUUID();
  const inicio = performance.now();
  const res = await manejador(req, id);
  console.log(JSON.stringify({
    id, metodo: req.method, ruta: new URL(req.url).pathname,
    status: res.status, ms: Math.round(performance.now() - inicio),
  }));
  res.headers.set("X-Request-Id", id); // el cliente puede citarlo en un reclamo
  return res;
}`,
        caption: "Un log en JSON por petición: fácil de filtrar por id, ruta, código o duración.",
      },
      {
        type: "p",
        text: "Con logs estructurados así, encontrar una petición lenta es filtrar por `ms`. Para seguirla entre servicios existe un estándar: la cabecera `traceparent` de W3C Trace Context, que herramientas como OpenTelemetry propagan solas y convierten en trazas que muestran cuánto tardó cada paso.",
      },
      {
        type: "term",
        term: "Percentil 99 (p99)",
        definition: "el tiempo por debajo del cual quedan el 99 % de las peticiones. Muestra lo que sufren los usuarios más afectados, que el promedio esconde.",
      },
      {
        type: "compare",
        caption: "Las métricas mínimas de una API, por ruta",
        columns: ["Qué mide", "Te avisa de"],
        rows: [
          { label: "Tráfico", values: ["Peticiones por segundo", "Picos, caídas, un cliente en bucle"] },
          { label: "Errores", values: ["Porcentaje de 5xx (y de 4xx aparte)", "Bugs, dependencias caídas"] },
          { label: "Latencia", values: ["p50, p95 y p99", "Lentitud que el promedio esconde"] },
          { label: "Saturación", values: ["CPU, memoria, conexiones a la base", "Que estás cerca del límite"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: registrar el cuerpo completo de cada petición «por las dudas». Terminas con contraseñas, tokens y datos de tarjetas en los logs, que suelen tener menos protección que la base. Registra metadatos y enmascara lo sensible.",
      },
      { type: "h2", text: "Antes de publicar: la lista de errores comunes" },
      {
        type: "try",
        prompt: "Repasa tu API con esta lista y marca lo que falta: HTTPS en todas partes; CORS con lista explícita; errores en problem+json sin trazas; colecciones paginadas con tope; `Idempotency-Key` en cobros; autorización por recurso; rate limit; contrato OpenAPI al día; tests de integración en CI; timeouts en cadena; logs con id de correlación y sin datos sensibles.",
        answer: "Si te faltan varias, prioriza por riesgo: primero lo que expone datos (HTTPS, autorización por recurso, errores sin trazas, logs limpios), después lo que tira el servicio (topes, rate limit, timeouts) y por último lo que facilita el trabajo diario (contrato, tests, trazas). Es una lista viva: revísala en cada revisión de código de una ruta nueva.",
      },
      {
        type: "check",
        question: "El promedio de latencia de tu API es 80 ms y todo parece bien, pero hay quejas de lentitud. ¿Qué métrica revisarías?",
        options: [
          "El promedio de nuevo, pero medido en otro horario con menos tráfico de usuarios.",
          "El p99: puede mostrar que una de cada cien peticiones tarda varios segundos.",
          "La cantidad de rutas de la API.",
        ],
        answer: 1,
        explanation: "Un promedio bajo puede esconder una cola de peticiones muy lentas. Si una pantalla hace diez peticiones, la probabilidad de toparse con una lenta crece mucho. El p99 muestra esa cola.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: sabes cómo habla HTTP, cómo diseñar, proteger, evolucionar, probar y operar una API. Para llevarlo a código, sigue con la ruta de tu framework (Node.js, Express, FastAPI…) y profundiza la defensa en Seguridad de aplicaciones.",
      },
    ],
    keyTakeaways: [
      "Las causas típicas de lentitud son N+1 consultas, respuestas enormes, falta de compresión y dependencias sin timeout.",
      "Los timeouts van en cadena: dependencia < tu API < balanceador.",
      "Un id de correlación en cada log permite seguir una petición de punta a punta.",
      "Mide tráfico, errores, latencia (p95 y p99) y saturación por ruta.",
    ],
  },
];

export default lessons;
