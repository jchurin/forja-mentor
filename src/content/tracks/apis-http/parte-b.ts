import type { Lesson } from "../../types";

/** HTTP y diseño de APIs — lecciones 9 a 15. Plan: docs/curriculum/http-y-diseno-de-apis.md */
const lessons: Lesson[] = [
  // ───────────────────────── 9 ─────────────────────────
  {
    slug: "apis-recursos-y-rutas",
    title: "Recursos y rutas: diseñar con sustantivos",
    summary: "Cómo pasar de un negocio a las rutas de una API REST: recursos con sustantivos, métodos como verbos y acciones que no son CRUD.",
    skillId: "apis",
    level: "intermedio",
    minutes: 8,
    module: "Diseñar una API REST",
    objective: "diseñar las rutas de una API REST a partir de los recursos de un negocio y modelar acciones que no son CRUD.",
    blocks: [
      {
        type: "p",
        text: "Heredas una API con rutas como `/crearPedido`, `/obtenerPedidosDelCliente`, `/pedido_borrar` y `/CancelarPedidoAhora`. Para usar cada una tienes que buscarla en la documentación, porque ninguna se parece a otra. Una API así se integra en semanas en vez de en una tarde.",
      },
      {
        type: "term",
        term: "REST",
        definition: "un estilo para diseñar APIs sobre HTTP: el negocio se modela como recursos con su propia URL y los métodos HTTP dicen qué hacer con ellos.",
      },
      {
        type: "term",
        term: "Recurso",
        definition: "cualquier «cosa» de tu negocio que se puede nombrar y tiene datos: un cliente, un pedido, un producto, un pago.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las direcciones de una ciudad. «Calle Corrientes 1234, departamento 5B» sigue una regla: con la regla ya sabes encontrar cualquier otro departamento. Las rutas REST son direcciones de recursos con una regla fija; el método es lo que vas a hacer al llegar.",
      },
      { type: "h2", text: "Sustantivos en la ruta, verbos en el método" },
      {
        type: "code",
        lang: "text",
        code: `GET    /pedidos              lista pedidos
POST   /pedidos              crea un pedido
GET    /pedidos/981          obtiene el pedido 981
PATCH  /pedidos/981          modifica campos del pedido
DELETE /pedidos/981          borra el pedido
GET    /clientes/42/pedidos  pedidos del cliente 42`,
        caption: "Dos formas de ruta (la colección y un elemento) y cinco métodos cubren casi todo.",
      },
      {
        type: "p",
        text: "Con dos formas de ruta resuelves la mayoría: la **colección** (`/pedidos`) y un **elemento** con su identificador (`/pedidos/981`). La acción la dice el método que ya conoces. Si alguien entiende un recurso, entiende todos.",
      },
      {
        type: "list",
        items: [
          "Sustantivos en plural y minúsculas: `/pedidos`, `/productos`, no `/Pedido` ni `/getProductos`.",
          "Palabras separadas con guion: `/metodos-de-pago`.",
          "Anida un nivel cuando hay pertenencia clara: `/clientes/42/pedidos`. Más niveles vuelven las URLs frágiles.",
          "Una sola convención para los campos del JSON (`camelCase` o `snake_case`), en toda la API.",
        ],
      },
      {
        type: "check",
        question: "¿Cuál de estas rutas sigue mejor el estilo REST para obtener las reseñas del producto 17?",
        options: [
          "`GET /obtenerResenas?producto=17`",
          "`GET /productos/17/resenas`",
          "`POST /productos/17/verResenas`",
        ],
        answer: 1,
        explanation: "La ruta nombra el recurso (las reseñas, que pertenecen al producto 17) y el método `GET` dice que es una lectura. Un verbo en la ruta duplica lo que ya dice el método, y `POST` para leer confunde a cachés y clientes.",
      },
      { type: "h2", text: "Acciones que no son crear, leer, cambiar o borrar" },
      {
        type: "p",
        text: "Cancelar un pedido, reembolsar un pago o reenviar un correo no encajan bien en los cinco métodos. El truco es preguntarte qué **cosa nueva** aparece con esa acción. Un reembolso es un recurso: tiene monto, fecha y estado. Entonces se crea.",
      },
      {
        type: "code",
        lang: "text",
        code: `POST  /pagos/77/reembolsos      crea un reembolso del pago 77
POST  /pedidos/981/cancelacion  cancela (registra quién y por qué)
PATCH /pedidos/981              {"estado": "cancelado"}  (alternativa simple)`,
        caption: "Dos maneras válidas de modelar acciones: un subrecurso que se crea o un cambio de estado.",
      },
      {
        type: "try",
        prompt: "Diseña las rutas de una API para una clínica: listar turnos, reservar un turno, ver un turno, reprogramarlo y cancelarlo. Usa solo sustantivos y los métodos HTTP.",
        answer: "Una propuesta: `GET /turnos`, `POST /turnos`, `GET /turnos/{id}`, `PATCH /turnos/{id}` con la nueva fecha para reprogramar, y `DELETE /turnos/{id}` o `POST /turnos/{id}/cancelacion` si necesitas guardar el motivo. Lo importante es que todas giran alrededor del recurso «turnos».",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: copiar la estructura de las tablas de la base de datos en las rutas, como `/tabla_pedido_detalle`. La API es para quien la usa, no un espejo de tu base. Si mañana cambias las tablas, la API debería seguir igual.",
      },
      {
        type: "check",
        question: "Necesitas una ruta para que un administrador apruebe una solicitud de crédito, guardando quién aprobó y cuándo. ¿Qué diseño es más claro?",
        options: [
          "`GET /solicitudes/12/aprobar`, que es simple y se puede probar desde el navegador.",
          "`POST /solicitudes/12/aprobacion` con el comentario del administrador.",
          "`POST /aprobarSolicitud?id=12&admin=3`",
        ],
        answer: 1,
        explanation: "La aprobación es una cosa nueva con datos propios (quién, cuándo, comentario), así que se crea como subrecurso. `GET` nunca debe cambiar datos, y pasar el administrador en la URL permitiría falsearlo: el servidor debe saberlo por la sesión.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las rutas ordenan lo que sale bien. Pero quien integra tu API pasa la mitad del tiempo lidiando con lo que sale mal. En la próxima lección vas a diseñar errores que un programa pueda entender y manejar.",
      },
    ],
    keyTakeaways: [
      "En REST, la ruta nombra recursos con sustantivos y el método dice la acción.",
      "Dos formas de ruta resuelven casi todo: la colección y el elemento con su id.",
      "Las acciones que no son CRUD se modelan como un subrecurso que se crea o como un cambio de estado.",
      "La API es para quien la usa: no copies la estructura de tu base de datos.",
    ],
  },
  // ───────────────────────── 10 ─────────────────────────
  {
    slug: "apis-errores-consistentes",
    title: "Errores que el cliente puede entender",
    summary: "Cómo devolver errores con el código correcto y un cuerpo estable con application/problem+json, sin filtrar detalles internos.",
    skillId: "apis",
    level: "intermedio",
    minutes: 8,
    module: "Diseñar una API REST",
    objective: "devolver errores con el código correcto y un cuerpo con forma estable (`application/problem+json`).",
    blocks: [
      {
        type: "p",
        text: "En una API, un endpoint responde `{\"error\": \"falta nombre\"}`, otro `{\"mensaje\": \"Invalid\"}` y un tercero una página HTML con la traza de Java. Quien la integra tiene que escribir código distinto para cada caso. Y la traza le muestra a cualquiera cómo está construido tu sistema.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los carteles de error de un cajero automático. Siempre aparecen en el mismo lugar, con un código y una frase clara: «Fondos insuficientes». No te muestran el cableado interno del cajero. Un buen error de API es igual: forma fija, motivo claro y nada de entrañas.",
      },
      { type: "h2", text: "Un formato único: problem+json" },
      {
        type: "term",
        term: "Problem Details",
        definition: "un formato estándar de HTTP (RFC 9457) para describir errores en JSON, con el tipo `application/problem+json` y campos como `type`, `title`, `status` y `detail`.",
      },
      {
        type: "code",
        lang: "http",
        code: `HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://api.mitienda.com/errores/validacion",
  "title": "Datos no válidos",
  "status": 422,
  "detail": "Revisa los campos marcados.",
  "errors": [{ "campo": "cantidad", "mensaje": "Debe ser mayor que 0" }]
}`,
        caption: "`type` identifica la clase de error; `errors` es un campo propio para detallar la validación.",
      },
      {
        type: "p",
        text: "Cada campo tiene un trabajo. `type` es un identificador estable que el programa puede comparar. `title` es una frase corta para humanos, `status` repite el código y `detail` explica este caso concreto. Puedes agregar campos propios, como `errors`.",
      },
      {
        type: "check",
        question: "Un cliente quiere mostrar un mensaje especial cuando el error es «stock insuficiente». ¿En qué campo debería basarse su código?",
        options: [
          "En `title`, comparando el texto exacto que muestra el mensaje al usuario.",
          "En `type`, que es un identificador estable para esa clase de error.",
          "Solo en `status`, porque el código lo dice todo.",
        ],
        answer: 1,
        explanation: "El texto de `title` puede cambiar o traducirse, y muchos errores distintos comparten el mismo `status` (409, por ejemplo). `type` existe justamente para que un programa distinga un error de otro.",
      },
      { type: "h2", text: "Elegir el código correcto" },
      {
        type: "compare",
        caption: "Errores frecuentes en una API y el código que les corresponde",
        columns: ["Qué pasa", "Código"],
        rows: [
          { label: "JSON roto o falta un campo obligatorio", values: ["La petición está mal armada", "`400`"] },
          { label: "Cantidad negativa o correo inválido", values: ["Bien armada, dato inválido", "`422` (muchas APIs usan `400`)"] },
          { label: "Correo ya registrado", values: ["Choca con el estado actual", "`409`"] },
          { label: "El pedido no existe", values: ["No hay recurso en esa ruta", "`404`"] },
          { label: "Excepción no prevista en el servidor", values: ["Bug o caída de algo interno", "`500`"] },
        ],
      },
      {
        type: "p",
        text: "Entre `400` y `422` hay debate, y está bien: lo importante es elegir una regla y aplicarla en toda la API. Lo que nunca cambia es que un error del cliente va en 4xx y un fallo tuyo en 5xx.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `function problema(status, type, title, extra = {}) {
  return Response.json(
    { type: "https://api.mitienda.com/errores/" + type, title, status, ...extra },
    { status, headers: { "Content-Type": "application/problem+json" } }
  );
}

// Uso en un manejador de pedidos
if (cuerpo.cantidad <= 0) {
  return problema(422, "validacion", "Datos no válidos", {
    errors: [{ campo: "cantidad", mensaje: "Debe ser mayor que 0" }],
  });
}`,
        caption: "Una sola función arma todos los errores: así la forma no puede variar entre endpoints.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: devolver el mensaje de la excepción al cliente («duplicate key value violates unique constraint users_email_key»). Revela tablas, versiones y librerías. Registra el detalle en tus logs con un identificador y devuelve al cliente un mensaje genérico con ese mismo identificador.",
      },
      {
        type: "try",
        prompt: "Escribe el cuerpo de error para este caso: un usuario intenta reservar un turno que otra persona reservó un segundo antes. Elige código, `type`, `title` y `detail`.",
        answer: "Por ejemplo: código `409`, `type` `https://api.clinica.com/errores/turno-ocupado`, `title` «El turno ya no está disponible», `detail` «El turno del 12 de marzo a las 10:00 fue reservado por otra persona. Elige otro horario.» El `type` le permite a la app reaccionar mostrando otros horarios libres.",
      },
      {
        type: "check",
        question: "Tu API captura cualquier excepción y responde `400 Bad Request` con el mensaje «Algo salió mal». ¿Qué problema crea?",
        options: [
          "Ninguno: el cliente igual sabe que falló, y para su código un 400 y un 500 se manejan exactamente igual.",
          "El cliente cree que su petición está mal aunque falló el servidor, y el monitoreo no ve esos fallos como 5xx.",
          "Solo que el mensaje está en español; con un texto en inglés y un código de error interno estaría bien.",
        ],
        answer: 1,
        explanation: "Un 4xx le dice al cliente «cambia tu petición», así que nunca reintenta, y tus alertas de errores del servidor no se disparan. Los fallos inesperados son `500`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus rutas y tus errores ya son predecibles. Ahora aparece otro problema clásico: ¿qué pasa cuando `GET /pedidos` tiene un millón de pedidos? En la próxima lección vas a paginar, filtrar y ordenar.",
      },
    ],
    keyTakeaways: [
      "Todos los errores de la API deben tener la misma forma; `application/problem+json` es el estándar.",
      "`type` es para programas, `title` y `detail` para personas.",
      "Errores del cliente en 4xx, fallos del servidor en 5xx, sin excepciones.",
      "Nunca devuelvas trazas ni mensajes internos: regístralos en logs con un identificador.",
    ],
  },
  // ───────────────────────── 11 ─────────────────────────
  {
    slug: "apis-paginacion-filtros-y-orden",
    title: "Paginación, filtros y orden",
    summary: "Por qué ninguna colección se devuelve entera, cuándo paginar con offset o con cursor, y cómo exponer filtros y orden validados.",
    skillId: "apis",
    level: "intermedio",
    minutes: 8,
    module: "Diseñar una API REST",
    objective: "paginar una colección con offset o con cursor según el caso, y exponer filtros y orden que se validan.",
    blocks: [
      {
        type: "p",
        text: "El primer mes, `GET /pedidos` devuelve 50 pedidos y vuela. Un año después devuelve 400.000: la respuesta pesa decenas de megas, la base de datos sufre y la app del teléfono se cuelga al procesarla. Nadie cambió el código; cambió la cantidad de datos.",
      },
      {
        type: "term",
        term: "Paginación",
        definition: "devolver una colección en partes de tamaño fijo, llamadas páginas, en lugar de toda de una vez.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un buscador web: te muestra diez resultados y un botón «siguiente», no los millones que encontró. Tú pides más solo si los necesitas. Una colección de API funciona igual.",
      },
      { type: "h2", text: "Dos formas de paginar" },
      {
        type: "term",
        term: "Cursor",
        definition: "un marcador opaco que la API te da con cada página y que dice dónde seguir, como un señalador en un libro.",
      },
      {
        type: "code",
        lang: "http",
        code: `GET /pedidos?limit=20&offset=40        (offset: «salta los primeros 40»)

GET /pedidos?limit=20&cursor=eyJpZCI6OTgxfQ
HTTP/1.1 200 OK
Content-Type: application/json

{ "datos": [ ... ], "siguiente": "eyJpZCI6OTYxfQ" }`,
        caption: "Con offset pides por posición; con cursor, la API te dice dónde sigue la próxima página.",
      },
      {
        type: "compare",
        caption: "Offset frente a cursor",
        columns: ["Offset", "Cursor"],
        rows: [
          { label: "Saltar a la página 37", values: ["Sí, fácil", "No, solo «siguiente»"] },
          { label: "Con muchos datos", values: ["Se vuelve lento: la base recorre todo lo que salta", "Rápido con un índice adecuado"] },
          { label: "Si entran datos mientras paginas", values: ["Puede repetir o saltarse elementos", "Estable: sigue desde el último visto"] },
          { label: "Ideal para", values: ["Tablas de administración chicas", "Feeds, historiales, sincronización"] },
        ],
      },
      {
        type: "check",
        question: "Una app muestra el historial de movimientos de una billetera virtual con scroll infinito, y entran movimientos nuevos todo el tiempo. ¿Qué paginación conviene?",
        options: [
          "Offset, porque permite saltar a cualquier página y los números de página no cambian.",
          "Cursor, porque no repite ni se salta movimientos aunque entren nuevos.",
          "Ninguna: conviene devolver todo el historial una vez.",
        ],
        answer: 1,
        explanation: "Con offset, si entra un movimiento nuevo mientras paginas, todo se corre un lugar y ves uno repetido. El cursor recuerda el último elemento visto, así que sigue exactamente desde ahí.",
      },
      {
        type: "p",
        text: "El cursor suele ser el último valor de orden visto, por ejemplo la fecha y el id, codificado para que el cliente no dependa de su formato. Así puedes cambiar cómo lo armas sin romper a nadie. Fija siempre un `limit` máximo, por ejemplo 100.",
      },
      { type: "h2", text: "Filtros y orden" },
      {
        type: "p",
        text: "Los filtros y el orden van en la query string, con nombres legibles: `GET /pedidos?estado=pagado&desde=2026-01-01&orden=-creadoEn`. El signo menos indica orden descendente, una convención común. Documenta qué campos aceptan filtro y orden.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `const ORDENES = new Set(["creadoEn", "-creadoEn", "total", "-total"]);

const url = new URL(req.url);
const orden = url.searchParams.get("orden") ?? "-creadoEn";
const limit = Number(url.searchParams.get("limit") ?? 20);

if (!ORDENES.has(orden)) {
  return problema(400, "parametro-invalido", "Orden no permitido");
}
if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
  return problema(400, "parametro-invalido", "limit debe estar entre 1 y 100");
}`,
        caption: "Lista cerrada de órdenes permitidos y un tope para `limit`; `problema` es la función de la lección anterior.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: pasar el parámetro `orden` directo a la consulta SQL. Es una puerta a la inyección SQL y a ordenar por columnas que nunca quisiste exponer. Compara siempre contra una lista cerrada de valores permitidos.",
      },
      {
        type: "try",
        prompt: "Un cliente pide `GET /productos?categoria=libros&precioMax=abc&colr=rojo`. ¿Qué debería responder la API y por qué?",
        answer: "Un `400` con un error claro: `precioMax` no es un número y `colr` no es un filtro conocido (probablemente quiso decir `color`). Ignorar en silencio un filtro mal escrito devolvería productos de todos los colores y el cliente creería que el filtro funcionó.",
      },
      {
        type: "check",
        question: "Tu API acepta `?limit=` sin tope. ¿Qué riesgo concreto corres?",
        options: [
          "Ninguno: el cliente sabe cuánto necesita, y pedir mucho de una vez ahorra peticiones.",
          "Que alguien pida `limit=1000000` y sature la base de datos y la memoria del servidor.",
          "Que la paginación por cursor deje de funcionar cuando el límite supera el total.",
        ],
        answer: 1,
        explanation: "Un solo pedido enorme, por error o a propósito, puede tirar el servicio para todos. Un tope en el servidor es una defensa barata; lo verás de nuevo en la lección de seguridad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las lecturas ya escalan. Falta resolver el problema más delicado de las escrituras: qué hacer cuando un cliente no sabe si su `POST /pagos` llegó. En la próxima lección vas a hacer seguros los reintentos.",
      },
    ],
    keyTakeaways: [
      "Toda colección se pagina, con un `limit` por defecto y un máximo en el servidor.",
      "Offset permite saltar páginas pero es lento y se desordena con datos nuevos; el cursor es estable y rápido.",
      "Filtros y orden van en la query string y se validan contra una lista cerrada.",
      "Un parámetro desconocido o inválido merece un `400` claro, no ser ignorado.",
    ],
  },
  // ───────────────────────── 12 ─────────────────────────
  {
    slug: "apis-idempotencia-y-reintentos",
    title: "Reintentar sin cobrar dos veces",
    summary: "Cómo hacer seguro el reintento de un POST con Idempotency-Key, y cómo reintentar desde el cliente con timeout y backoff exponencial.",
    skillId: "apis",
    level: "intermedio",
    minutes: 9,
    module: "Diseñar una API REST",
    objective: "hacer seguro el reintento de un `POST` con una clave de idempotencia y reintentar desde el cliente con timeout y backoff.",
    blocks: [
      {
        type: "p",
        text: "Una persona paga su compra desde el autobús. La app envía `POST /pagos`, entra en un túnel y la conexión se corta. ¿El pago se hizo? La app no lo sabe. Si no reintenta, quizás no cobró. Si reintenta, quizás cobra dos veces. Ninguna opción es buena… todavía.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un número de comprobante escrito a mano. Si llevas al banco el mismo comprobante dos veces, el cajero ve que el número ya se procesó y te devuelve el mismo recibo en vez de cobrarte otra vez. La clave de idempotencia es ese número.",
      },
      {
        type: "term",
        term: "Clave de idempotencia",
        definition: "un identificador único que el cliente genera para una operación y envía en cada intento, para que el servidor la ejecute una sola vez.",
      },
      { type: "h2", text: "Del lado del servidor" },
      {
        type: "p",
        text: "El cliente envía la clave en la cabecera `Idempotency-Key`, una convención muy extendida en APIs de pagos. El servidor guarda el resultado asociado a esa clave. Si llega otra vez la misma clave, devuelve la respuesta guardada sin repetir el cobro.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `async function crearPago(req) {
  const clave = req.headers.get("Idempotency-Key");
  if (!clave) return problema(400, "falta-clave", "Falta Idempotency-Key");

  // reservar() inserta la clave de forma atómica; falla si ya existía
  const previo = await claves.reservar(clave);
  if (previo?.respuesta) return Response.json(previo.respuesta.cuerpo, { status: previo.respuesta.status });
  if (previo) return problema(409, "en-proceso", "Este pago todavía se está procesando");

  const pago = await procesarPago(await req.json());
  await claves.guardarRespuesta(clave, { status: 201, cuerpo: pago });
  return Response.json(pago, { status: 201 });
}`,
        caption: "La reserva atómica evita que dos intentos simultáneos con la misma clave cobren los dos.",
      },
      {
        type: "list",
        items: [
          "Primera vez: reserva la clave en un solo paso indivisible (así dos intentos simultáneos no pueden reservarla a la vez), cobra, guarda la respuesta y la devuelve.",
          "Reintento después: encuentra la respuesta guardada y la devuelve igual.",
          "Reintento mientras el primero sigue en curso: responde `409` para que el cliente espere.",
        ],
      },
      {
        type: "check",
        question: "Un cliente genera una clave de idempotencia nueva en cada reintento del mismo pago. ¿Qué pasa?",
        options: [
          "Funciona igual: el servidor detecta que es el mismo pago porque compara el monto, la tarjeta y el usuario.",
          "Se pierde la protección: para el servidor cada intento es otra operación y puede cobrar varias veces.",
          "El servidor rechaza todas las peticiones, porque cada clave nueva le parece un intento de ataque.",
        ],
        answer: 1,
        explanation: "La clave identifica la operación, no el intento. Se genera una vez (por ejemplo con `crypto.randomUUID()`) cuando el usuario toca «Pagar», y se reutiliza en todos los reintentos de ese pago.",
      },
      { type: "h2", text: "Del lado del cliente: reintentar con cuidado" },
      {
        type: "term",
        term: "Timeout",
        definition: "el tiempo máximo que esperas una respuesta antes de darte por vencido. Sin timeout, una petición colgada puede esperar indefinidamente.",
      },
      {
        type: "term",
        term: "Backoff exponencial",
        definition: "esperar cada vez más entre reintentos (por ejemplo 0,5 s, 1 s, 2 s), con un poco de azar, para no saturar a un servidor que ya está con problemas.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `async function conReintentos(url, opciones, intentos = 3) {
  for (let i = 0; i < intentos; i++) {
    try {
      const res = await fetch(url, { ...opciones, signal: AbortSignal.timeout(5000) });
      if (res.status < 500 && res.status !== 429) return res; // éxito o error del cliente
    } catch (e) { /* timeout o red caída: se puede reintentar */ }
    const espera = 500 * 2 ** i + Math.random() * 250;
    await new Promise((r) => setTimeout(r, espera));
  }
  throw new Error("La API no respondió después de varios intentos");
}`,
        caption: "Timeout de 5 s por intento; reintenta solo ante fallas de red, 5xx o 429, con espera creciente.",
      },
      {
        type: "p",
        text: "Fíjate qué **no** se reintenta: un `400` o un `422`. Si los datos están mal, mandarlos otra vez da el mismo error. Y este reintento automático solo es seguro para `POST` si incluyes la misma `Idempotency-Key` en las `opciones` de todos los intentos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: reintentar al instante y sin límite. Si el servidor cayó por exceso de carga, miles de clientes reintentando a la vez lo vuelven a tirar apenas se levanta. Usa pocos intentos, backoff y azar. Si el servidor envía `Retry-After`, respeta ese tiempo.",
      },
      {
        type: "try",
        prompt: "Tu equipo de frontend pregunta si puede reintentar automáticamente estas peticiones cuando falla la red: `GET /productos`, `PUT /perfil`, `POST /mensajes` sin clave y `DELETE /favoritos/8`. ¿Qué respondes para cada una?",
        answer: "`GET`, `PUT` y `DELETE` son idempotentes: se pueden reintentar con backoff. `POST /mensajes` sin clave no: un reintento podría enviar el mensaje dos veces. Para reintentarlo, la API debería aceptar `Idempotency-Key` y la app debería mandar la misma clave en cada intento.",
      },
      {
        type: "check",
        question: "Una API de cobros recibe la misma `Idempotency-Key` pero con un monto distinto al del primer intento. ¿Qué debería hacer?",
        options: [
          "Cobrar el monto nuevo, porque el intento más reciente es el que refleja lo que quiere el cliente.",
          "Devolver la respuesta guardada del primer cobro sin mirar el cuerpo nuevo, como en un reintento normal.",
          "Rechazar la petición con un error, porque la misma clave se está usando para otra operación.",
        ],
        answer: 2,
        explanation: "Una clave identifica una sola operación. Si el cuerpo cambia, es un error del cliente que conviene avisar (con un 4xx, como `422`) en vez de ocultarlo devolviendo el resultado de otra operación.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tomaste muchas decisiones de diseño: rutas, errores, paginación, idempotencia. Si solo viven en tu cabeza, cada integrador las va a descubrir a los golpes. En la próxima lección las escribes en un contrato con OpenAPI.",
      },
    ],
    keyTakeaways: [
      "Una clave de idempotencia identifica una operación: el cliente la genera una vez y la repite en cada intento.",
      "El servidor reserva la clave en un solo paso indivisible y devuelve la respuesta guardada ante repeticiones.",
      "Reintenta solo fallas de red, 5xx y 429, con timeout, pocos intentos, backoff y azar.",
      "Nunca reintentes un 4xx de validación: el resultado será el mismo.",
    ],
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    slug: "apis-contrato-con-openapi",
    title: "El contrato: documentar con OpenAPI",
    summary: "Qué es una especificación OpenAPI, cómo se lee y se escribe una ruta, y por qué conviene diseñar el contrato antes de programar.",
    skillId: "apis",
    level: "intermedio",
    minutes: 8,
    module: "Diseñar una API REST",
    objective: "leer y escribir una especificación OpenAPI básica y explicar por qué conviene diseñar el contrato antes del código.",
    blocks: [
      {
        type: "p",
        text: "El equipo móvil empieza a integrar tu API leyendo un documento de texto desactualizado. Descubre que `precio` a veces llega como número y a veces como texto, y que un campo «opcional» en realidad es obligatorio. Dos semanas de idas y vueltas por mensajes. Faltaba un contrato.",
      },
      {
        type: "term",
        term: "Contrato de API",
        definition: "la descripción exacta de qué rutas existen, qué reciben, qué devuelven y qué errores pueden dar. Cliente y servidor se comprometen a respetarlo.",
      },
      {
        type: "term",
        term: "OpenAPI",
        definition: "un formato estándar, en YAML o JSON, para escribir el contrato de una API HTTP de forma que lo entiendan personas y programas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el plano de una casa. Albañiles, electricistas y plomeros trabajan a la vez porque todos miran el mismo plano. Cambiar una pared en el plano cuesta una goma de borrar; cambiarla ya construida cuesta romperla. El contrato OpenAPI es el plano de tu API.",
      },
      { type: "h2", text: "Cómo se lee una especificación" },
      {
        type: "code",
        lang: "yaml",
        code: `openapi: 3.1.0
info: { title: API de la tienda, version: 1.0.0 }
paths:
  /pedidos/{id}:
    get:
      summary: Obtener un pedido
      parameters:
        - { name: id, in: path, required: true, schema: { type: integer } }
      responses:
        "200":
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Pedido" }
        "404": { description: El pedido no existe }`,
        caption: "Una ruta: dónde está (`paths`), qué método, qué parámetros y qué respuestas puede dar.",
      },
      {
        type: "p",
        text: "Se lee de arriba hacia abajo. `paths` lista las rutas; dentro de cada una, los métodos. Cada método declara sus `parameters`, su cuerpo si lo tiene y sus `responses` por código. `$ref` apunta a un esquema definido una sola vez y reutilizado.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `components:
  schemas:
    Pedido:
      type: object
      required: [id, estado, total]
      properties:
        id: { type: integer }
        estado: { type: string, enum: [pendiente, pagado, enviado] }
        total: { type: number, minimum: 0 }
        cupon: { type: [string, "null"] }`,
        caption: "El esquema dice tipos, campos obligatorios, valores posibles y límites.",
      },
      {
        type: "check",
        question: "Según el esquema `Pedido` de arriba, ¿cuál de estas respuestas rompe el contrato?",
        options: [
          "`{\"id\": 5, \"estado\": \"pagado\", \"total\": 100}`",
          "`{\"id\": 5, \"estado\": \"entregado\", \"total\": 100, \"cupon\": null}`",
          "`{\"id\": 5, \"estado\": \"enviado\", \"total\": 0, \"cupon\": \"VERANO\"}`",
        ],
        answer: 1,
        explanation: "`estado` solo admite `pendiente`, `pagado` o `enviado`. «entregado» no está en la lista. `cupon` puede faltar porque no es obligatorio, y `total` 0 cumple `minimum: 0`.",
      },
      { type: "h2", text: "Diseñar primero, programar después" },
      {
        type: "p",
        text: "Con el contrato escrito antes del código, frontend y backend trabajan en paralelo. Además, la especificación no es solo documentación: las herramientas la convierten en trabajo ahorrado.",
      },
      {
        type: "list",
        items: [
          "**Documentación navegable** generada sola, con botón para probar cada ruta.",
          "**Servidores simulados (mocks)** que responden según el contrato, para que el frontend avance sin backend.",
          "**Clientes generados** en TypeScript, Kotlin o Swift, sin escribir las llamadas a mano.",
          "**Validación** de peticiones y respuestas contra el esquema, en el servidor y en los tests.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Muchos frameworks generan la especificación desde el código, como FastAPI o los plugins de NestJS y Spring. Es válido. Lo importante es que el contrato se revise en cada cambio, igual que el código, y que un test falle si la API real se aparta de él.",
      },
      {
        type: "try",
        prompt: "Agrega a la especificación la ruta `POST /pedidos`. ¿Qué tendrías que declarar como mínimo para que el equipo móvil la pueda usar sin preguntarte nada?",
        answer: "El cuerpo esperado (`requestBody` con su esquema: producto, cantidad y qué campos son obligatorios), la respuesta `201` con el esquema del pedido creado, y los errores posibles: `400` o `422` por datos inválidos, `401` sin sesión y `409` sin stock, todos con el esquema de problem+json.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir la especificación una vez y no tocarla más. Un contrato desactualizado es peor que ninguno, porque la gente confía en él. Guárdalo en el mismo repositorio que el código y valídalo en la integración continua.",
      },
      {
        type: "check",
        question: "Tu equipo genera el cliente móvil desde la especificación OpenAPI. Un desarrollador de backend renombra un campo en el código pero no en la especificación. ¿Qué va a pasar?",
        options: [
          "Nada: el cliente generado lee el código del backend al compilar y se adapta solo al nombre nuevo.",
          "El cliente sigue esperando el nombre viejo y falla o recibe el campo vacío en producción.",
          "OpenAPI corrige el código automáticamente.",
        ],
        answer: 1,
        explanation: "El cliente generado solo conoce lo que dice el contrato. Por eso conviene un test que compare la API real con la especificación: atrapa ese desfase antes de publicar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya tiene forma y contrato. Falta decidir quién puede usarla. En el próximo módulo vas a ver cómo una API sabe quién le habla y qué le deja hacer.",
      },
    ],
    keyTakeaways: [
      "El contrato describe rutas, entradas, salidas y errores; OpenAPI es el formato estándar para escribirlo.",
      "Los esquemas definen tipos, campos obligatorios, valores permitidos y límites.",
      "Diseñar el contrato primero permite trabajar en paralelo, simular, generar clientes y validar.",
      "Un contrato desactualizado es peor que ninguno: versiónalo con el código y valídalo en CI.",
    ],
  },
  // ───────────────────────── 14 ─────────────────────────
  {
    slug: "apis-autenticacion-y-autorizacion",
    title: "Quién eres y qué puedes hacer: API keys y sesiones",
    summary: "La diferencia entre autenticar y autorizar, cuándo responder 401 o 403, y cómo elegir entre una API key y una sesión con cookie.",
    skillId: "apis",
    level: "intermedio",
    minutes: 8,
    module: "Quién entra y cuánto puede pedir",
    objective: "distinguir autenticación de autorización, responder `401` o `403` correctamente y elegir entre API key y sesión con cookie.",
    blocks: [
      {
        type: "p",
        text: "HTTP no tiene memoria: cada petición llega sola, sin recordar las anteriores. Entonces, cuando llega `GET /pedidos/981`, ¿cómo sabe el servidor que la manda Ana y no un desconocido? ¿Y cómo decide si Ana puede ver ese pedido?",
      },
      {
        type: "term",
        term: "Autenticación",
        definition: "comprobar quién hace la petición, por ejemplo con una contraseña, una clave o un token.",
      },
      {
        type: "term",
        term: "Autorización",
        definition: "decidir si esa identidad tiene permiso para hacer lo que pide.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un recital. En la entrada te piden la entrada y el documento: eso es autenticación, saber quién eres. Después, la pulsera VIP decide si puedes pasar al sector de adelante: eso es autorización. Que hayas entrado no significa que puedas ir a cualquier lado.",
      },
      { type: "h2", text: "401 o 403" },
      {
        type: "compare",
        caption: "Dos errores que se confunden mucho",
        columns: ["401 Unauthorized", "403 Forbidden"],
        rows: [
          { label: "Qué significa", values: ["No sé quién eres", "Sé quién eres y no tienes permiso"] },
          { label: "Ejemplo", values: ["Falta el token o venció", "Un cliente intenta usar una ruta de administración"] },
          { label: "Qué hace el cliente", values: ["Inicia sesión o renueva el token", "Nada: reintentar no sirve"] },
        ],
      },
      {
        type: "check",
        question: "Un usuario con sesión válida pide `DELETE /usuarios/7`, pero solo los administradores pueden borrar usuarios. ¿Qué respondes?",
        options: [
          "`401 Unauthorized`",
          "`403 Forbidden`",
          "`400 Bad Request`",
        ],
        answer: 1,
        explanation: "La identidad es conocida, así que no es 401. Lo que falta es permiso. El nombre «Unauthorized» del 401 confunde: en la práctica significa «no autenticado».",
      },
      { type: "h2", text: "Dos formas de decir quién eres" },
      {
        type: "term",
        term: "API key",
        definition: "un secreto largo y aleatorio que identifica a un programa cliente. Se envía en una cabecera en cada petición.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Un servidor de tu empresa consulta la API de un proveedor
curl -H "Authorization: Bearer sk_live_8f3K..." \\
  "https://api.proveedor.com/v1/envios/551"`,
        caption: "La API key va en una cabecera, nunca en la URL: las URLs quedan en logs e historiales.",
      },
      {
        type: "p",
        text: "Las API keys son ideales entre **servidores**: tu backend llamando a un proveedor de pagos o de envíos. Guárdalas en el servidor como hash, como una contraseña, permite tener varias a la vez para poder rotarlas y deja revocar una sin afectar a las demás.",
      },
      {
        type: "p",
        text: "Para **personas en un navegador** se usa una **sesión**: al iniciar sesión, el servidor guarda una ficha con quién eres y le da al navegador una cookie con un identificador al azar. El navegador la envía sola en cada petición, y el servidor busca la ficha.",
      },
      {
        type: "code",
        lang: "http",
        code: `HTTP/1.1 200 OK
Set-Cookie: sesion=Qm9x...; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600`,
        caption: "`HttpOnly`: JavaScript no la lee. `Secure`: solo viaja por HTTPS. `SameSite`: limita envíos desde otros sitios.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: poner una API key secreta dentro del código de una web o de una app móvil. Todo lo que llega al usuario se puede leer, y en minutos alguien la usa a tu nombre. Las claves secretas viven solo en servidores; una app pública habla con tu backend, y es tu backend quien usa la clave.",
      },
      {
        type: "try",
        prompt: "Elige el mecanismo para cada caso: (a) el panel web donde tus clientes ven sus facturas; (b) un script nocturno de un socio que descarga los pedidos del día; (c) tu backend que consulta el servicio de geolocalización de otra empresa.",
        answer: "(a) Sesión con cookie: son personas en un navegador. (b) API key propia para ese socio, con permisos solo de lectura de pedidos. (c) La API key que te dé ese proveedor, guardada como secreto en tu servidor. En el próximo par de lecciones verás tokens y OAuth, la otra gran opción.",
      },
      {
        type: "check",
        question: "Un compañero propone: «Si el usuario está logueado, ya puede hacer `GET /pedidos/{id}` con cualquier id». ¿Qué falla?",
        options: [
          "Nada: si el token del usuario es válido, la API ya sabe quién es y puede devolverle cualquier pedido que pida.",
          "Falta autorización: hay que verificar que el pedido es de ese usuario, o cualquiera ve pedidos ajenos cambiando el número.",
          "Debería usar `POST` en lugar de `GET`, porque así el id viaja en el cuerpo y nadie puede cambiarlo en la URL.",
        ],
        answer: 1,
        explanation: "Autenticar no alcanza: cada petición debe comprobar que el recurso es de quien lo pide. Es el fallo más común en APIs reales y tiene lección propia más adelante.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las sesiones necesitan que el servidor guarde una ficha por usuario. Hay otra forma muy usada en apps móviles y entre servicios: un token que se verifica solo. En la próxima lección vas a leer y validar un JWT.",
      },
    ],
    keyTakeaways: [
      "Autenticar es saber quién eres; autorizar es decidir qué puedes hacer.",
      "401 significa «no autenticado»; 403, «autenticado pero sin permiso».",
      "Las API keys sirven entre servidores; las sesiones con cookie, para personas en un navegador.",
      "Una clave secreta nunca va dentro de una web o una app: solo en servidores.",
    ],
  },
  // ───────────────────────── 15 ─────────────────────────
  {
    slug: "apis-tokens-jwt",
    title: "Tokens JWT: credenciales que se verifican solas",
    summary: "Qué es un JWT, cómo se lee, cómo verificarlo en el servidor comprobando firma, emisor, audiencia y vencimiento, y cuándo no usarlo.",
    skillId: "apis",
    level: "intermedio",
    minutes: 8,
    module: "Quién entra y cuánto puede pedir",
    objective: "leer un JWT, verificarlo en el servidor comprobando firma, emisor, audiencia y vencimiento, y saber cuándo no usarlo.",
    blocks: [
      {
        type: "p",
        text: "Tu empresa tiene diez servicios: pedidos, pagos, envíos… Con sesiones, cada uno tendría que consultar la misma base de sesiones en cada petición para saber quién eres. Se vuelve un cuello de botella. ¿Y si la credencial trajera adentro quién eres, de forma que nadie la pueda falsificar?",
      },
      {
        type: "term",
        term: "JWT (JSON Web Token)",
        definition: "un texto con datos en JSON y una firma digital. Cualquier servicio con la clave adecuada puede comprobar que lo emitió quien dice y que nadie lo modificó.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un pasaporte. Trae tus datos y el sello del país que lo emitió. En cualquier frontera lo revisan sin llamar a tu país, porque confían en el sello. Pero un pasaporte robado sigue sirviendo hasta que vence: esa es también la debilidad de un JWT.",
      },
      { type: "h2", text: "Las tres partes de un JWT" },
      {
        type: "diagram",
        caption: "Un JWT son tres partes en Base64 (texto con letras y números que codifica los datos) separadas por puntos. La firma protege a las otras dos.",
        layout: "flow",
        nodes: [
          { label: "Cabecera", sub: "algoritmo de firma" },
          { label: "Datos (claims)", sub: "sub, exp, iss, aud…", highlight: true },
          { label: "Firma", sub: "prueba que nadie lo cambió" },
        ],
      },
      {
        type: "term",
        term: "Claims",
        definition: "los datos dentro del token: `sub` (de quién es), `exp` (cuándo vence), `iss` (quién lo emitió) y `aud` (para qué API es), entre otros.",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "sub": "usuario-42",
  "iss": "https://auth.mitienda.com",
  "aud": "api-pedidos",
  "exp": 1797638400,
  "scope": "pedidos:leer pedidos:crear"
}`,
        caption: "La parte de datos decodificada. `exp` es una fecha en segundos desde 1970.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un JWT está **firmado, no cifrado**. Cualquiera puede decodificar la parte de datos y leerla, sin ninguna clave. Nunca metas ahí contraseñas, documentos ni datos sensibles.",
      },
      {
        type: "check",
        question: "Un atacante decodifica un JWT, cambia `\"rol\": \"cliente\"` por `\"rol\": \"admin\"` y lo vuelve a armar. ¿Qué pasa si la API verifica bien el token?",
        options: [
          "La API lo acepta como admin, porque confía en los datos que vienen dentro del token.",
          "La API lo rechaza, porque la firma ya no coincide con los datos modificados.",
          "La API no puede saberlo, porque el token no está cifrado y cualquiera puede leerlo.",
        ],
        answer: 1,
        explanation: "Leer el token es fácil, pero modificarlo invalida la firma. Sin la clave privada del emisor, el atacante no puede generar una firma válida. Por eso verificar la firma es obligatorio.",
      },
      { type: "h2", text: "Verificarlo en el servidor" },
      {
        type: "code",
        lang: "javascript",
        code: `import { jwtVerify, createRemoteJWKSet } from "jose";

// Claves públicas del emisor, publicadas en una URL estándar
const claves = createRemoteJWKSet(new URL("https://auth.mitienda.com/.well-known/jwks.json"));

export async function autenticar(req) {
  const auth = req.headers.get("Authorization") ?? "";
  if (!auth.startsWith("Bearer ")) return null; // → responder 401
  const { payload } = await jwtVerify(auth.slice(7), claves, {
    issuer: "https://auth.mitienda.com",
    audience: "api-pedidos",
    algorithms: ["RS256"],
  }); // lanza error si la firma, iss, aud o exp no son válidos → 401
  return { usuarioId: payload.sub, permisos: String(payload.scope ?? "").split(" ") };
}`,
        caption: "Con la librería `jose`: firma, emisor, audiencia, algoritmo y vencimiento en una sola llamada.",
      },
      {
        type: "p",
        text: "Cada opción cierra una puerta. `issuer` evita aceptar tokens de otro emisor; `audience`, tokens emitidos para otra API de tu empresa; `algorithms`, que el atacante elija un algoritmo débil. El vencimiento (`exp`) se verifica solo.",
      },
      { type: "h2", text: "Cuándo un JWT no es buena idea" },
      {
        type: "p",
        text: "Como el servidor no consulta a nadie, no puede «cerrar» un token antes de que venza. Si alguien lo roba, sirve hasta su `exp`. Por eso los tokens de acceso duran poco, minutos, y se renuevan con un **refresh token** que sí se guarda y se puede revocar.",
      },
      {
        type: "try",
        prompt: "Una web tradicional, con un solo backend, quiere cerrar la sesión de un usuario en todos sus dispositivos al instante cuando cambia la contraseña. ¿Usarías JWT de larga duración o sesiones? ¿Por qué?",
        answer: "Sesiones: el servidor borra las fichas y la próxima petición ya falla. Con JWT de larga duración, los tokens robados seguirían valiendo hasta vencer. Con un solo backend, la ventaja principal del JWT (no consultar a nadie) casi no pesa.",
      },
      {
        type: "check",
        question: "¿Dónde es más arriesgado guardar un JWT de acceso en una web?",
        options: [
          "En una cookie `HttpOnly` y `Secure`, que el navegador envía sola en cada petición.",
          "En `localStorage`, donde cualquier script de la página puede leerlo.",
          "En memoria de la app, que se pierde al recargar.",
        ],
        answer: 1,
        explanation: "Si un script malicioso entra a tu página (XSS), puede leer `localStorage` y llevarse el token. Una cookie `HttpOnly` no es accesible desde JavaScript. La ruta de Seguridad profundiza en este tema.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora tu API emite y verifica sus propias credenciales. ¿Y si quieres que la gente entre con su cuenta de Google, o que otra app acceda a datos de tus usuarios sin conocer su contraseña? Para eso existe OAuth 2.0.",
      },
    ],
    keyTakeaways: [
      "Un JWT trae datos y una firma: se verifica sin consultar una base de sesiones.",
      "Está firmado, no cifrado: cualquiera lo lee, nadie lo modifica sin romper la firma.",
      "Verifica siempre firma, `iss`, `aud`, algoritmo y `exp`.",
      "No se puede revocar antes de que venza: usa duraciones cortas y refresh tokens.",
    ],
  },
];

export default lessons;
