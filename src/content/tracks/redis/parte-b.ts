import type { Lesson } from "../../types";

/** Redis (formato guiado) — Redis en tu aplicación y operaciones atómicas. Plan: docs/curriculum/redis.md */
const lessons: Lesson[] = [
  // ───────────── Redis en tu aplicación ─────────────
  {
    slug: "redis-clientes-desde-tu-app",
    title: "Conectar tu app a Redis",
    summary: "Conecta una app de Node.js a Redis con node-redis, reutiliza un único cliente, maneja errores y agrupa comandos con pipelining.",
    skillId: "redis",
    level: "principiante",
    minutes: 7,
    module: "Redis en tu aplicación",
    objective: "conectar una app de Node.js a Redis con un único cliente reutilizable y agrupar comandos con pipelining.",
    blocks: [
      {
        type: "p",
        text: "Tu API anda bien en pruebas, pero el día del lanzamiento Redis empieza a rechazar conexiones. Revisas el código: cada petición HTTP abre una conexión nueva a Redis y nunca la cierra. Con miles de visitas, Redis llegó a su límite de conexiones.",
      },
      {
        type: "term",
        term: "Cliente de Redis",
        definition: "la librería que usa tu app para hablar con Redis. Abre la conexión, traduce tus llamadas a comandos y te devuelve las respuestas.",
      },
      { type: "h2", text: "Un cliente para todo el proceso" },
      {
        type: "p",
        text: "La regla es simple: creas el cliente una vez, al arrancar la app, y lo reutilizas en todas las peticiones. En Node.js la librería oficial se llama `redis` (también conocida como node-redis). La dirección de Redis llega en una variable de entorno, así no queda escrita en el código.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// redis.js: se importa desde cualquier parte de la app
import { createClient } from "redis";

export const redis = createClient({ url: process.env.REDIS_URL });
redis.on("error", (err) => console.error("Redis:", err)); // sin esto, un error tumba el proceso
await redis.connect();

// En cualquier ruta de tu API:
await redis.hSet("user:42", { name: "Ana", plan: "pro" });
const user = await redis.hGetAll("user:42"); // { name: "Ana", plan: "pro" }
await redis.set("otp:user:42", "839201", { expiration: { type: "EX", value: 300 } });`,
        caption: "Un único cliente de node-redis, creado al arrancar",
      },
      {
        type: "p",
        text: "Cada comando de Redis tiene su método con el mismo nombre: `hSet`, `hGetAll`, `incr`, `zAdd`. Todos devuelven promesas, así que usas `await`. Las opciones, como el vencimiento, van en un objeto. Si la conexión se corta, el cliente intenta reconectar solo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En Node.js, si el cliente emite un error y nadie lo escucha, el proceso entero se cae. Siempre registra `redis.on(\"error\", ...)`. Y nunca crees un cliente dentro de una función que se llama en cada petición.",
      },
      {
        type: "check",
        question: "Un compañero propone crear el cliente de Redis dentro del handler de cada petición «para que esté siempre fresco». ¿Qué le dices?",
        options: [
          "Que está bien, porque así cada petición tiene su propia conexión limpia y los comandos de dos usuarios no se mezclan.",
          "Que es un error: cada petición abriría una conexión nueva hasta agotar el límite. Se crea una vez al arrancar.",
          "Que da igual, porque Redis cierra solo cada conexión apenas termina el comando que la abrió.",
        ],
        answer: 1,
        explanation: "Abrir una conexión es caro y Redis tiene un límite. Un cliente compartido mantiene una conexión abierta y la reutiliza; node-redis incluso manda por ella varios comandos a la vez sin problema.",
      },
      {
        type: "compare",
        caption: "Clientes habituales por lenguaje: la idea es la misma",
        columns: ["Cliente más usado", "Otra opción común"],
        rows: [
          { label: "Node.js", values: ["`redis` (node-redis)", "`ioredis`"] },
          { label: "Python", values: ["`redis-py` (incluye versión async)", "—"] },
          { label: "Java", values: ["Jedis", "Lettuce"] },
          { label: "Go", values: ["go-redis", "rueidis"] },
        ],
      },
      { type: "h2", text: "Pipelining: muchos comandos, un solo viaje" },
      {
        type: "term",
        term: "Ida y vuelta (round trip)",
        definition: "el tiempo que tarda un comando en viajar de tu app a Redis y la respuesta en volver. Redis responde en microsegundos; la red suele ser lo lento.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina ir al supermercado por diez cosas haciendo diez viajes, uno por producto. Es absurdo: llevas la lista entera y vuelves una vez. El pipelining es eso: mandar muchos comandos juntos y recibir todas las respuestas de una vez.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// Comandos lanzados a la vez viajan juntos por la misma conexión
const [views, likes] = await Promise.all([
  redis.incr("article:15:views"),
  redis.sCard("post:900:likes"),
]);

// Pipeline explícito para cargar muchos productos de una vez
const pipe = redis.multi();
for (const p of products) pipe.set(\`cache:product:\${p.id}\`, JSON.stringify(p));
await pipe.execAsPipeline();`,
        caption: "Pipelining con node-redis",
      },
      {
        type: "p",
        text: "Si haces mil `await redis.set(...)` uno detrás de otro, pagas mil viajes de ida y vuelta. Con `execAsPipeline()` los mandas en bloque y tarda casi lo mismo que uno solo. Ojo: un pipeline acelera, pero no es atómico; otros clientes pueden meter comandos en medio.",
      },
      {
        type: "check",
        question: "Un script de carga hace 50.000 `await redis.set(...)` seguidos y tarda varios minutos. Redis casi no usa CPU. ¿Qué lo mejora más?",
        options: [
          "Comprar un servidor de Redis más grande, con más núcleos para atender los comandos.",
          "Mandar los comandos en pipelines por lotes, para no pagar 50.000 viajes de ida y vuelta.",
          "Cambiar `set` por `hSet`, que guarda varios campos en cada comando y por eso escribe mucho más rápido.",
        ],
        answer: 1,
        explanation: "Si Redis está ocioso, el cuello de botella es la espera en la red entre comando y comando. Agrupar en pipelines elimina esa espera. Un servidor más grande no ayuda, porque Redis no era el lento.",
      },
      {
        type: "try",
        prompt: "En tu proyecto de Node.js, instala `redis`, conecta con `REDIS_URL=redis://localhost:6379` y guarda un hash con tu nombre. Después léelo con `redis-cli` usando `HGETALL`. ¿Coinciden?",
        answer: "Sí: lo que escribe tu app y lo que ves en `redis-cli` es el mismo dato, porque los dos hablan con el mismo servidor. Esto es muy útil para depurar: si tu app hace algo raro, mira en `redis-cli` qué quedó guardado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con tu app conectada, el primer uso real suele ser guardar cosas temporales: sesiones, códigos de verificación, cachés. Todo eso necesita una fecha de vencimiento.",
      },
    ],
    keyTakeaways: [
      "Crea un único cliente al arrancar la app y reutilízalo en todas las peticiones.",
      "Registra siempre el evento `error` del cliente para que un fallo no tumbe el proceso.",
      "La dirección de Redis va en una variable de entorno, no en el código.",
      "El pipelining manda muchos comandos en un solo viaje: acelera, pero no es atómico.",
    ],
  },
  {
    slug: "redis-expiracion-con-ttl",
    title: "Expiración: datos con fecha de vencimiento",
    summary: "Dale un tiempo de vida a cada clave con EX y EXPIRE, lee el TTL, evita que un SET vuelva eterna una sesión y añade jitter.",
    skillId: "redis",
    level: "principiante",
    minutes: 8,
    module: "Redis en tu aplicación",
    objective: "darle un tiempo de vida a una clave, leer su TTL y evitar el error típico que vuelve eterna una sesión.",
    blocks: [
      {
        type: "p",
        text: "Tu app guarda en Redis la sesión de cada usuario que inicia sesión y el código de 6 dígitos que manda por SMS. Un mes después, Redis tiene millones de sesiones de gente que nunca volvió y códigos que ya no sirven. Nadie los borró.",
      },
      {
        type: "term",
        term: "TTL (time to live)",
        definition: "el tiempo de vida que le queda a una clave. Cuando llega a cero, Redis la borra sola.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El TTL es como la fecha de vencimiento de un yogur, pero con un empleado que lo saca de la góndola apenas vence. Tú decides la fecha al guardarlo; Redis se encarga de que nadie lo vea vencido.",
      },
      { type: "h2", text: "Poner, leer y quitar el vencimiento" },
      {
        type: "code",
        lang: "bash",
        code: `SET session:abc '{"user":42}' EX 1800   # vence en 30 minutos
TTL session:abc                         # (integer) 1800: segundos que quedan
EXPIRE session:abc 3600                 # renueva: ahora vence en 1 hora
PEXPIRE otp:user:42 500                 # en milisegundos
PERSIST session:abc                     # quita el vencimiento
TTL session:abc                         # (integer) -1: existe, sin vencimiento
TTL no-existe                           # (integer) -2: la clave no existe
EXPIRE session:abc 60 GT                # solo si el nuevo TTL es mayor`,
        caption: "Comandos de expiración",
      },
      {
        type: "p",
        text: "`EX` en el `SET` guarda y pone el vencimiento en un solo paso. `EXPIRE` lo pone o lo cambia después. `TTL` responde los segundos que quedan, `-1` si la clave no vence y `-2` si no existe. `PERSIST` vuelve eterna una clave.",
      },
      {
        type: "check",
        question: "Haces `TTL cart:user:9` y responde `(integer) -1`. ¿Qué pasa con ese carrito?",
        options: [
          "Ya venció y Redis la va a borrar en la próxima limpieza.",
          "Existe y no tiene vencimiento: va a quedarse para siempre si nadie lo borra.",
          "No existe: `-1` es la forma en que Redis avisa que no encontró ninguna clave con ese nombre.",
        ],
        answer: 1,
        explanation: "`-1` significa «existe, pero sin TTL». `-2` sería «no existe». Una clave con `-1` que debería ser temporal es una pérdida de memoria lenta: revisa dónde se creó sin vencimiento.",
      },
      { type: "h2", text: "El error que vuelve eterna una sesión" },
      {
        type: "callout",
        tone: "warning",
        text: "Un `SET` normal **borra el TTL** que tenía la clave. Si renuevas los datos de una sesión con `SET session:abc ...` sin `EX`, acabas de convertirla en eterna. Usa `SET ... EX` otra vez, o `SET ... KEEPTTL` para conservar el vencimiento que tenía. En cambio, `INCR`, `HSET` o `LPUSH` no tocan el TTL.",
      },
      {
        type: "p",
        text: "Este error es silencioso: nada falla, la app funciona. Solo ves que la memoria de Redis sube semana a semana. Por eso conviene revisar con `TTL` algunas claves que deberían vencer, sobre todo después de un cambio en el código.",
      },
      {
        type: "check",
        question: "Una sesión se creó con `SET session:abc datos EX 1800`. Al cambiar el idioma del usuario, el código hace `SET session:abc datos-nuevos`. ¿Qué responde `TTL session:abc` después?",
        options: [
          "Los segundos que le quedaban, porque el TTL se conserva.",
          "`-1`: el `SET` sin opciones borró el vencimiento.",
          "`1800` otra vez, porque el `SET` lo reinicia.",
        ],
        answer: 1,
        explanation: "Un `SET` sin `EX` ni `KEEPTTL` reemplaza el valor y quita el vencimiento. La sesión ya no vence nunca. La solución es `SET session:abc datos-nuevos KEEPTTL` o volver a pasar `EX 1800`.",
      },
      { type: "h2", text: "Cómo borra Redis lo vencido" },
      {
        type: "p",
        text: "Redis no revisa cada clave cada segundo. Usa dos mecanismos. Cuando alguien pide una clave, mira si venció y, si es así, la borra y responde como si no existiera. Además, varias veces por segundo revisa una muestra al azar de claves con TTL y borra las vencidas.",
      },
      {
        type: "p",
        text: "Resultado práctico: una clave vencida puede ocupar memoria un rato, pero nunca la verás como válida. Y si miles de claves vencen en el mismo segundo, por ejemplo porque todas se crearon juntas con el mismo TTL, se vacían de golpe y la base de datos recibe todas las consultas a la vez.",
      },
      {
        type: "term",
        term: "Jitter",
        definition: "un pequeño valor al azar que sumas a un tiempo para que no coincida con el de los demás, por ejemplo 3600 segundos más entre 0 y 300.",
      },
      {
        type: "try",
        prompt: "Al arrancar, tu app precarga 50.000 productos en caché con `EX 3600`. ¿Qué pasa exactamente una hora después y cómo lo evitarías?",
        answer: "Los 50.000 productos vencen a la vez y la siguiente ola de visitas va toda a la base de datos. Se evita sumando jitter: cada producto con un TTL de 3600 más un número al azar entre 0 y 300 segundos, para que los vencimientos se repartan.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Desde Redis 7.4 también puedes poner vencimiento a campos sueltos de un hash con `HEXPIRE` y leerlo con `HTTL`. Sirve, por ejemplo, para guardar en un solo hash los tokens de un usuario, cada uno con su vencimiento. Verifica que tu versión o proveedor lo soporte antes de depender de ello.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El TTL borra lo que tú decides que vence. Pero ¿qué pasa si la memoria se llena antes? En la próxima lección vas a ver cómo decide Redis qué sacar cuando ya no entra nada más.",
      },
    ],
    keyTakeaways: [
      "Usa `SET ... EX` para guardar con vencimiento en un solo paso; `EXPIRE` lo cambia después.",
      "`TTL` responde segundos restantes, `-1` si no vence y `-2` si la clave no existe.",
      "Un `SET` sin `EX` ni `KEEPTTL` borra el vencimiento: es el error más común.",
      "Suma jitter al TTL para que miles de claves no venzan en el mismo segundo.",
    ],
    practice: ["redis-comandos-sesion-de-usuario", "redis-mini-interprete-de-comandos"],
  },
  {
    slug: "redis-memoria-llena-y-eviction",
    title: "Cuando se llena la memoria: eviction",
    summary: "Configura maxmemory y elige la política de eviction correcta: LRU o LFU para una caché, noeviction para colas y sesiones.",
    skillId: "redis",
    level: "intermedio",
    minutes: 7,
    module: "Redis en tu aplicación",
    objective: "elegir la política de `maxmemory` correcta para una caché y para datos que no se pueden perder.",
    blocks: [
      {
        type: "p",
        text: "Tu caché de productos funcionaba perfecto hasta que el catálogo creció al triple. Un día, todas las escrituras a Redis empiezan a fallar con `OOM command not allowed`. La memoria se llenó y Redis, con su configuración de fábrica, se niega a guardar nada más.",
      },
      {
        type: "term",
        term: "Eviction",
        definition: "cuando Redis saca claves por su cuenta para hacer lugar, porque la memoria llegó al límite que le pusiste.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una heladera llena. Puedes no dejar entrar nada más hasta que alguien la vacíe, o sacar lo que hace más tiempo nadie toca. Una caché es como las sobras: se pueden tirar. Los remedios de la abuela, no.",
      },
      { type: "h2", text: "El límite y las políticas" },
      {
        type: "p",
        text: "Con `maxmemory` le dices a Redis cuánta memoria puede usar para datos. Con `maxmemory-policy` le dices qué hacer cuando llega al límite y alguien quiere escribir. Las opciones más usadas:",
      },
      {
        type: "list",
        items: [
          "`noeviction` (la de fábrica): rechaza las escrituras con error. Bien para colas o sesiones que no puedes perder.",
          "`allkeys-lru`: saca las claves que hace más tiempo nadie usa. La elección habitual para una caché.",
          "`allkeys-lfu`: saca las que se usan con menos frecuencia. Mejor si hay claves populares estables.",
          "`volatile-lru` / `volatile-lfu`: igual, pero solo entre claves con TTL; las demás no se tocan.",
        ],
      },
      {
        type: "term",
        term: "LRU y LFU",
        definition: "dos criterios para elegir qué sacar. LRU: «lo que hace más tiempo no se usa». LFU: «lo que se usa menos veces».",
      },
      {
        type: "code",
        lang: "text",
        code: `# redis.conf para una instancia que es solo caché
maxmemory 4gb
maxmemory-policy allkeys-lfu
maxmemory-samples 10          # más muestras = elección más precisa
lazyfree-lazy-eviction yes    # libera la memoria en segundo plano`,
        caption: "Configuración de una caché",
      },
      {
        type: "p",
        text: "Redis no ordena todas las claves para saber cuál es la menos usada: sería carísimo. Toma una muestra al azar y saca la mejor candidata de esa muestra. Con `maxmemory-samples 10` el resultado es casi igual al de un orden perfecto.",
      },
      {
        type: "check",
        question: "Un Redis guarda solo una caché de páginas que se puede reconstruir desde la base de datos. Hoy tiene `noeviction` y, al llenarse, la app recibe errores. ¿Qué cambias?",
        options: [
          "Nada: es correcto que falle para avisar que hace falta más memoria en el servidor.",
          "Pasar a `allkeys-lru` o `allkeys-lfu`, para que Redis haga lugar sacando lo menos usado.",
          "Poner `volatile-lru`, que saca las claves menos usadas aunque ninguna de ellas tenga un TTL.",
        ],
        answer: 1,
        explanation: "En una caché, sacar lo que menos se usa es justo lo que quieres. `volatile-lru` sin claves con TTL no encuentra nada que sacar y se comporta como `noeviction`: seguirías con errores.",
      },
      { type: "h2", text: "Caché y datos importantes no se mezclan" },
      {
        type: "compare",
        caption: "La política depende de qué guardas",
        columns: ["Solo caché", "Colas, sesiones, contadores de negocio"],
        rows: [
          { label: "Si se pierde una clave", values: ["Se recalcula desde la base de datos", "Se pierde un trabajo o se desloguea a alguien"] },
          { label: "Política", values: ["`allkeys-lru` o `allkeys-lfu`", "`noeviction` y alertas de memoria"] },
          { label: "Al llenarse", values: ["Sale lo menos usado, sin errores", "Errores en escrituras: hay que agrandar o limpiar"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar el mismo Redis para la caché y para la cola de trabajos con `allkeys-lru`. Un día de mucho tráfico, Redis saca trabajos de la cola para hacer lugar a la caché. Si los mezclas, al menos usa `volatile-lru` y pon TTL solo a la caché. Lo más simple es separar instancias.",
      },
      {
        type: "p",
        text: "Deja margen: no le des a `maxmemory` toda la RAM de la máquina. Redis necesita memoria extra para las conexiones, la fragmentación y las copias a disco que verás en producción. Y vigila `evicted_keys` en `INFO stats`: si sube rápido, la caché quedó chica.",
      },
      {
        type: "try",
        prompt: "En tu Redis local, ejecuta `CONFIG GET maxmemory-policy` y `INFO stats`. Busca `evicted_keys` y `expired_keys`. ¿Qué diferencia hay entre las dos métricas?",
        answer: "`expired_keys` cuenta claves que vencieron por su TTL: lo que tú decidiste. `evicted_keys` cuenta claves que Redis sacó para hacer lugar porque se llenó la memoria. En tu Redis local, la política será `noeviction` y `evicted_keys` estará en 0.",
      },
      {
        type: "check",
        question: "Tu caché usa `allkeys-lru`. En el panel ves que `evicted_keys` sube a miles por segundo y el porcentaje de aciertos de la caché cae. ¿Qué indica?",
        options: [
          "Que todo anda bien: la eviction está funcionando y libera memoria justo como se esperaba.",
          "Que la caché es chica para lo que se usa: Redis saca claves que enseguida se vuelven a pedir.",
          "Que hay un error de TTL en el código y las claves vencen mucho antes de lo que deberían.",
        ],
        answer: 1,
        explanation: "Algo de eviction es normal en una caché, pero muchas evicciones con aciertos en caída significan que lo útil no entra. Toca darle más memoria, cachear menos cosas o guardar valores más chicos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes guardar con vencimiento y qué pasa cuando la memoria se llena. Ahora vas a armar tu primera caché de verdad, con el patrón que usan casi todos los equipos.",
      },
    ],
    keyTakeaways: [
      "`maxmemory` pone el límite; `maxmemory-policy` decide qué hacer al llegar.",
      "Para una caché: `allkeys-lru` o `allkeys-lfu`. Para datos que no puedes perder: `noeviction`.",
      "LRU saca lo que hace más tiempo no se usa; LFU, lo que se usa menos veces.",
      "No mezcles caché y colas con la misma política; deja margen de memoria y vigila `evicted_keys`.",
    ],
    practice: ["redis-cache-lru-con-ttl"],
  },
  {
    slug: "redis-cache-aside",
    title: "Tu primera caché: cache-aside",
    summary: "Implementa cache-aside en Node.js: busca en Redis, si no está ve a la base de datos, guarda con TTL e invalida al escribir.",
    skillId: "redis",
    level: "intermedio",
    minutes: 8,
    module: "Redis en tu aplicación",
    objective: "implementar cache-aside, invalidar al escribir y comparar este patrón con write-through y write-behind.",
    blocks: [
      {
        type: "p",
        text: "La ficha de cada producto se arma con tres consultas a la base de datos y tarda 400 ms. Casi siempre se pide la misma ficha muchas veces seguidas. Quieres que la primera visita pague esos 400 ms y las siguientes reciban la respuesta en un par de milisegundos.",
      },
      {
        type: "term",
        term: "Caché",
        definition: "una copia de datos guardada en un lugar rápido para no tener que buscarlos o calcularlos otra vez. No es la fuente de verdad: es un atajo.",
      },
      {
        type: "term",
        term: "Acierto y fallo (hit y miss)",
        definition: "acierto: el dato estaba en la caché. Fallo: no estaba y hubo que ir a buscarlo a la fuente original.",
      },
      { type: "h2", text: "Cómo funciona cache-aside" },
      {
        type: "diagram",
        caption: "En cache-aside la app es la que busca, decide y guarda; Redis solo almacena.",
        layout: "flow",
        nodes: [
          { label: "1. Buscar en Redis", highlight: true },
          { label: "2. Si está: devolver", sub: "acierto" },
          { label: "3. Si no: ir a la BD", sub: "fallo" },
          { label: "4. Guardar en Redis", sub: "con TTL" },
          { label: "5. Devolver" },
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `async function getProduct(id) {
  const key = \`cache:product:\${id}\`;
  const cached = await redis.get(key);
  if (cached !== null) return JSON.parse(cached);        // acierto

  const product = await db.products.findById(id);         // fallo: vamos a la BD
  const ttl = product ? 600 + Math.floor(Math.random() * 60) : 30;
  await redis.set(key, JSON.stringify(product ?? null), {
    expiration: { type: "EX", value: ttl },
  });
  return product;
}`,
        caption: "Cache-aside con TTL, jitter y caché de «no existe»",
      },
      {
        type: "p",
        text: "Fíjate en tres detalles. El TTL de 600 segundos más un poco al azar evita vencimientos en masa. Si el producto no existe, se guarda `null` con un TTL corto: así, alguien que pide ids inventados no golpea la base de datos cada vez. Y la caché solo guarda lo que alguien pidió.",
      },
      {
        type: "check",
        question: "Un bot pide miles de veces por minuto productos con ids que no existen. Tu caché solo guarda los productos encontrados. ¿Qué pasa?",
        options: [
          "Nada: la caché los frena igual, porque Redis recuerda por su cuenta los ids que ya fallaron.",
          "Cada pedido es un fallo y llega a la base de datos, porque «no existe» nunca se guardó.",
          "Redis detecta el patrón de pedidos y bloquea al bot automáticamente.",
        ],
        answer: 1,
        explanation: "Si no guardas la ausencia, cada id inventado es un fallo garantizado y una consulta a la base de datos. Guardar `null` con un TTL corto, como en el ejemplo, corta ese tráfico.",
      },
      { type: "h2", text: "Invalidar: borrar, no reescribir" },
      {
        type: "p",
        text: "Cuando alguien cambia el precio de un producto, la copia en Redis queda vieja. Lo más seguro es actualizar la base de datos y después **borrar** la clave de la caché. La próxima lectura no la encuentra, va a la base de datos y guarda la versión nueva.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `async function updateProduct(id, changes) {
  await db.products.update(id, changes);
  await redis.del(\`cache:product:\${id}\`);   // invalidar: la próxima lectura recarga
}`,
        caption: "Invalidar después de escribir",
      },
      {
        type: "callout",
        tone: "tip",
        text: "¿Por qué borrar y no escribir el valor nuevo en la caché? Si dos cambios llegan casi juntos, el más lento puede escribir su versión en Redis después, y la caché queda con el dato viejo hasta que venza. Borrar evita esa carrera. El TTL es tu red de seguridad: lo máximo que un dato puede quedar viejo.",
      },
      { type: "h2", text: "Otros patrones y cuándo elegirlos" },
      {
        type: "compare",
        caption: "Tres formas de combinar caché y base de datos",
        columns: ["Cache-aside", "Write-through", "Write-behind"],
        rows: [
          { label: "Al leer", values: ["Busca en caché; si falla, carga", "Siempre está en caché", "Siempre está en caché"] },
          { label: "Al escribir", values: ["BD y luego borrar caché", "BD y caché en el mismo paso", "Solo caché; la BD se actualiza después"] },
          { label: "Riesgo", values: ["Primer pedido lento", "Escrituras más lentas, caché llena de datos poco leídos", "Si Redis cae antes de copiar, se pierden datos"] },
          { label: "Bueno para", values: ["Casi todo", "Datos que se leen apenas se escriben", "Contadores de vistas, métricas"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si Redis se cae, una buena caché no tumba la app: la vuelve más lenta. Envuelve las llamadas a Redis en `try/catch` y, si falla, ve directo a la base de datos. Y decide el TTL por negocio: un precio puede tolerar 30 segundos viejo; un saldo bancario, nunca debería salir de una caché.",
      },
      {
        type: "try",
        prompt: "Tu equipo cambia el formato de la ficha de producto en un despliegue y las claves viejas tienen el formato anterior. ¿Cómo invalidas todo sin borrar claves una por una?",
        answer: "Pon una versión en el nombre de la clave: `cache:v2:product:9`. Al desplegar el formato nuevo, el código pasa a usar `v3`; las claves `v2` ya no se leen y vencen solas por su TTL. Es más seguro que recorrer y borrar millones de claves.",
      },
      {
        type: "check",
        question: "Un compañero propone cachear el saldo de las cuentas por 5 minutos para aliviar la base de datos. ¿Qué le respondes?",
        options: [
          "Perfecto: 5 minutos es un TTL corto y en ese tiempo el saldo casi nunca cambia.",
          "Que no: un saldo viejo puede autorizar un gasto sin fondos; para decidir pagos se lee de la base.",
          "Que mejor 1 hora, para aliviar más a la base y que casi todas las lecturas de saldo salgan de Redis.",
        ],
        answer: 1,
        explanation: "La pregunta clave antes de cachear es cuánta «vejez» tolera el dato. Un saldo usado para decidir pagos no tolera ninguna. La caché es ideal para datos que pueden estar un poco viejos sin daño.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cache-aside tiene un punto débil: ¿qué pasa cuando vence la clave más pedida y mil peticiones la buscan en el mismo instante? Lo resuelves en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Cache-aside: buscar en Redis, si falla ir a la base de datos, guardar con TTL y devolver.",
      "Al actualizar, escribe en la base de datos y borra la clave de la caché.",
      "Guarda también los «no existe» con TTL corto y suma jitter a los TTL.",
      "Si Redis falla, la app debe seguir funcionando contra la base de datos.",
    ],
  },
  {
    slug: "redis-estampida-de-cache",
    title: "La estampida: cuando expira la clave más leída",
    summary: "Entiende el efecto estampida y protege una clave popular con un lock de recálculo, jitter, refresco anticipado o stale-while-revalidate.",
    skillId: "redis",
    level: "intermedio",
    minutes: 8,
    module: "Redis en tu aplicación",
    objective: "explicar qué es una estampida de caché y proteger una clave popular con un lock, jitter o stale-while-revalidate.",
    blocks: [
      {
        type: "p",
        text: "La portada de un diario se arma con una consulta pesada y se guarda en caché por un minuto. Hay 3.000 lectores por segundo. Cuando la clave vence, todas las peticiones de ese instante encuentran un fallo y lanzan la misma consulta pesada a la vez. La base de datos colapsa.",
      },
      {
        type: "term",
        term: "Estampida de caché (cache stampede)",
        definition: "cuando una clave muy pedida vence y muchísimas peticiones intentan recalcularla al mismo tiempo, sobrecargando la base de datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es la puerta de una tienda que abre el día de ofertas: si todos entran juntos, nadie avanza y algo se rompe. La solución no es una puerta más grande, sino organizar la entrada: que uno entre a buscar y los demás esperen un momento.",
      },
      { type: "h2", text: "Defensa 1: que solo uno recalcule" },
      {
        type: "p",
        text: "La idea: cuando falta el dato, cada petición intenta tomar un «turno» con `SET ... NX`. Solo la primera lo consigue y recalcula. Las demás esperan unos milisegundos y vuelven a mirar la caché, donde el dato ya estará. En node-redis, la opción `NX` se escribe `condition: \"NX\"`.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `async function getWithLock(key, ttl, compute) {
  for (let i = 0; i < 20; i++) {
    const hit = await redis.get(key);
    if (hit !== null) return JSON.parse(hit);
    const opts = { condition: "NX", expiration: { type: "PX", value: 5000 } };
    if (await redis.set(\`lock:\${key}\`, "1", opts)) {   // solo uno entra aquí
      const value = await compute();
      await redis.set(key, JSON.stringify(value), { expiration: { type: "EX", value: ttl } });
      await redis.del(\`lock:\${key}\`);
      return value;
    }
    await new Promise((r) => setTimeout(r, 100));     // otro está recalculando
  }
  return compute(); // plan B: no dejar la petición colgada
}`,
        caption: "Protección contra la estampida con un lock de recálculo",
      },
      {
        type: "p",
        text: "El lock tiene vencimiento propio (5 segundos): si el proceso que recalcula se cae, el turno se libera solo. El bucle tiene un límite y un plan B para no dejar a nadie esperando para siempre. En la lección de locks vas a ver cómo liberar el lock de forma aún más segura.",
      },
      {
        type: "check",
        question: "En el código anterior, ¿qué pasa si el proceso que tomó el lock se cae antes de guardar el valor?",
        options: [
          "Las demás peticiones esperan para siempre, porque el lock queda tomado sin dueño.",
          "El lock vence a los 5 segundos y otra petición toma el turno y recalcula.",
          "Redis detecta que el proceso cayó y recalcula el valor por su cuenta.",
        ],
        answer: 1,
        explanation: "Por eso el lock se crea con `PX 5000`. Sin vencimiento, un proceso caído dejaría el lock tomado y nadie podría recalcular. Redis nunca ejecuta tu función de cálculo: solo guarda datos.",
      },
      { type: "h2", text: "Otras defensas" },
      {
        type: "list",
        items: [
          "**Jitter en el TTL**: que las claves no venzan todas juntas. No salva a una sola clave muy popular, pero evita estampidas masivas.",
          "**Refresco anticipado**: poco antes de vencer, alguna petición al azar recalcula el valor. Así casi nunca llega a faltar.",
          "**Stale-while-revalidate**: guardas el dato más tiempo del necesario y, si está «viejo», lo devuelves igual y lo refrescas en segundo plano.",
        ],
      },
      {
        type: "term",
        term: "Stale-while-revalidate",
        definition: "«sirve lo viejo mientras buscas lo nuevo»: entregar un dato un poco desactualizado de inmediato y actualizarlo por detrás.",
      },
      {
        type: "compare",
        caption: "Qué defensa elegir",
        columns: ["Ventaja", "Costo"],
        rows: [
          { label: "Lock de recálculo", values: ["Solo una consulta a la BD", "Algunas peticiones esperan unos milisegundos"] },
          { label: "Jitter", values: ["Trivial de agregar", "No protege una única clave muy pedida"] },
          { label: "Refresco anticipado", values: ["El dato casi nunca falta", "Recalculas un poco más seguido"] },
          { label: "Stale-while-revalidate", values: ["Nadie espera", "A veces se sirve un dato algo viejo"] },
        ],
      },
      {
        type: "try",
        prompt: "La lista de precios de un e-commerce se recalcula en 3 segundos y se lee 5.000 veces por segundo. Mostrar precios con 30 segundos de atraso es aceptable. ¿Qué defensa elegirías y por qué?",
        answer: "Stale-while-revalidate encaja muy bien: como el atraso es aceptable, nadie espera 3 segundos y una sola tarea refresca la lista en segundo plano. Puedes combinarlo con un lock para que solo un proceso haga ese refresco.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Para claves extremadamente leídas, como la configuración global, suma una caché en la memoria de cada proceso por unos segundos. Así muchas lecturas ni siquiera llegan a Redis. Redis también ofrece «client-side caching» (`CLIENT TRACKING`), que avisa a los clientes cuando una clave cambia.",
      },
      {
        type: "check",
        question: "Tu caché tiene 100.000 productos y todos vencen a la medianoche porque se cargan con un proceso nocturno. A las 00:00 la base de datos se satura. ¿Cuál es la primera defensa que agregas?",
        options: [
          "Un lock por producto, para que solo uno recalcule cada uno.",
          "Jitter en el TTL, para repartir los vencimientos.",
          "Subir el TTL a una semana, así vencen con menos frecuencia.",
        ],
        answer: 1,
        explanation: "El problema no es una clave popular, sino muchas que vencen juntas. El jitter reparte los vencimientos a lo largo del tiempo. Subir el TTL solo cambia el horario del problema y deja precios viejos más tiempo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El lock de recálculo funciona porque `SET ... NX` es atómico. Pero muchas operaciones necesitan varios comandos juntos, sin que nadie se meta en el medio. En el próximo módulo vas a ver cómo lograrlo.",
      },
    ],
    keyTakeaways: [
      "Una estampida es cuando vence una clave muy pedida y todos la recalculan a la vez.",
      "Un lock con `SET ... NX PX` hace que solo una petición recalcule.",
      "El jitter evita vencimientos masivos; stale-while-revalidate evita que alguien espere.",
      "Para claves calientes, una caché local de pocos segundos alivia a Redis.",
    ],
  },

  // ───────────── Operaciones atómicas y mensajería ─────────────
  {
    slug: "redis-transacciones-multi-y-watch",
    title: "Transacciones: MULTI, EXEC y WATCH",
    summary: "Agrupa comandos con MULTI/EXEC, conoce sus límites (no hay rollback) y usa WATCH para leer, decidir y escribir sin carreras.",
    skillId: "redis",
    level: "intermedio",
    minutes: 8,
    module: "Operaciones atómicas y mensajería",
    objective: "agrupar comandos con `MULTI/EXEC`, saber qué no garantiza y usar `WATCH` para «leer, decidir y escribir».",
    blocks: [
      {
        type: "p",
        text: "Cuando alguien compra la última entrada de un recital, tu app tiene que restar 1 al stock y registrar la venta. Si entre esos dos comandos otro cliente lee el stock, puede ver una situación a medias. Necesitas que los dos pasos ocurran juntos.",
      },
      {
        type: "term",
        term: "Transacción",
        definition: "un grupo de comandos que se ejecutan juntos, uno detrás de otro, sin que otro cliente pueda meter comandos entre ellos.",
      },
      { type: "h2", text: "MULTI y EXEC" },
      {
        type: "code",
        lang: "bash",
        code: `MULTI
DECRBY stock:recital-12 1        # QUEUED
LPUSH sales:recital-12 "user:42" # QUEUED
EXEC
# 1) (integer) 0
# 2) (integer) 1`,
        caption: "Los comandos se encolan y se ejecutan todos juntos en EXEC",
      },
      {
        type: "p",
        text: "Después de `MULTI`, Redis no ejecuta los comandos: los anota y responde `QUEUED`. Con `EXEC`, los ejecuta todos seguidos y devuelve todas las respuestas juntas. Ningún otro cliente puede intercalar comandos en ese bloque.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si vienes de bases de datos SQL, cuidado: en Redis **no hay rollback**. Si un comando del bloque falla al ejecutarse (por ejemplo, un `WRONGTYPE`), los demás se ejecutan igual. Solo un error de escritura del comando, detectado al encolarlo, cancela todo el bloque.",
      },
      {
        type: "check",
        question: "En un `MULTI`, el primer comando funciona y el segundo falla con `WRONGTYPE` al ejecutarse en `EXEC`. ¿Qué pasa con el primero?",
        options: [
          "Se deshace, porque si un comando falla la transacción entera vuelve atrás.",
          "Queda aplicado: Redis no deshace comandos ya ejecutados.",
          "Nunca se ejecutó, porque Redis revisa todo antes.",
        ],
        answer: 1,
        explanation: "`MULTI/EXEC` garantiza que nadie se mete en el medio, no que todo se deshaga si algo falla. Por eso conviene que los comandos de una transacción no puedan fallar por tipo: usa claves bien nombradas y un tipo por clave.",
      },
      { type: "h2", text: "El límite: no puedes decidir a mitad de camino" },
      {
        type: "p",
        text: "Las respuestas llegan todas en `EXEC`, así que dentro del bloque no puedes decir «si el stock es mayor que 0, resta». Si lees el stock antes del `MULTI`, otro cliente puede cambiarlo entre tu lectura y tu `EXEC`. Para eso existe `WATCH`.",
      },
      {
        type: "term",
        term: "Concurrencia optimista",
        definition: "trabajar suponiendo que nadie más va a tocar el dato y, justo antes de guardar, comprobar que nadie lo hizo. Si alguien lo cambió, reintentas.",
      },
      {
        type: "code",
        lang: "bash",
        code: `WATCH stock:recital-12          # vigila la clave
GET stock:recital-12            # "1": hay stock, decides vender
MULTI
DECRBY stock:recital-12 1
LPUSH sales:recital-12 "user:42"
EXEC                            # si alguien cambió el stock desde WATCH: (nil)`,
        caption: "Leer, decidir y escribir con WATCH",
      },
      {
        type: "p",
        text: "`WATCH` marca la clave. Si otro cliente la modifica antes de tu `EXEC`, Redis cancela tu transacción y `EXEC` responde nulo: nada se aplicó. Tu código vuelve a empezar: lee de nuevo, decide de nuevo. En node-redis, ese caso llega como un error `WatchError` que capturas para reintentar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como editar un documento compartido que te avisa «alguien cambió esto mientras escribías; recarga antes de guardar». No bloqueas a nadie mientras piensas: solo compruebas al final.",
      },
      {
        type: "try",
        prompt: "Abre dos redis-cli. En el primero: `SET saldo 100`, `WATCH saldo`, `MULTI`, `DECRBY saldo 30`. Antes de `EXEC`, en el segundo ejecuta `SET saldo 50`. Ahora haz `EXEC` en el primero. ¿Qué responde y cuánto vale `saldo`?",
        answer: "`EXEC` responde `(nil)` porque la clave vigilada cambió, y `saldo` vale 50: tu `DECRBY` nunca se aplicó. Tu app debería volver a leer el saldo (50), decidir otra vez y reintentar.",
      },
      { type: "h2", text: "Transacción no es lo mismo que pipeline" },
      {
        type: "compare",
        caption: "Dos herramientas que suelen confundirse",
        columns: ["Pipeline", "MULTI/EXEC"],
        rows: [
          { label: "Para qué", values: ["Ahorrar viajes de red", "Que nadie se meta en el medio"] },
          { label: "¿Otros pueden intercalar?", values: ["Sí", "No"] },
          { label: "¿Deshace si falla?", values: ["No", "No"] },
          { label: "Se combinan", values: ["Los clientes mandan un MULTI/EXEC en un solo viaje", "Igual"] },
        ],
      },
      {
        type: "check",
        question: "Quieres vender una entrada solo si queda stock, y muchas personas compran a la vez. ¿Qué enfoque es correcto?",
        options: [
          "`GET` del stock y, si es mayor que 0, un `MULTI` con `DECRBY` y `LPUSH`.",
          "`WATCH` del stock, `GET`, decidir y `MULTI/EXEC`, reintentando si `EXEC` responde nulo.",
          "Un pipeline con `GET`, `DECRBY` y `LPUSH`, que manda los tres comandos juntos y sin que otro cliente se meta.",
        ],
        answer: 1,
        explanation: "Sin `WATCH`, otro cliente puede vender la última entrada entre tu `GET` y tu `EXEC`, y venderías de más. Un pipeline tampoco evita intercalados. `WATCH` detecta el cambio y te hace reintentar. En la próxima lección verás una forma aún más simple: un script.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "`WATCH` funciona, pero con mucha competencia los reintentos se acumulan. Un script que corre dentro de Redis puede leer, decidir y escribir en un solo paso, sin reintentos.",
      },
    ],
    keyTakeaways: [
      "`MULTI/EXEC` ejecuta un grupo de comandos sin que nadie se meta en el medio.",
      "No hay rollback: si un comando falla al ejecutarse, los demás quedan aplicados.",
      "`WATCH` cancela el `EXEC` si la clave vigilada cambió: lees, decides y reintentas.",
      "Pipeline ahorra viajes; transacción evita intercalados. No son lo mismo.",
    ],
  },
  {
    slug: "redis-scripts-lua-y-functions",
    title: "Scripts Lua y Functions",
    summary: "Escribe scripts Lua que leen, deciden y escriben de forma atómica dentro de Redis, ejecútalos con EVAL y conoce las Functions.",
    skillId: "redis",
    level: "intermedio",
    minutes: 8,
    module: "Operaciones atómicas y mensajería",
    objective: "leer y escribir un script Lua corto que lee, decide y escribe de forma atómica en el servidor.",
    blocks: [
      {
        type: "p",
        text: "Volvamos a las entradas del recital: «si queda stock, resta y registra la venta; si no, avisa que se agotó». Con `WATCH` funciona, pero en una preventa con miles de compradores por segundo, casi todos los intentos chocan y reintentan una y otra vez.",
      },
      {
        type: "term",
        term: "Script Lua",
        definition: "un pequeño programa escrito en Lua, un lenguaje simple, que le mandas a Redis para que lo ejecute él mismo, de principio a fin, sin interrupciones.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Sin script, tu app es un cliente que pregunta al cajero «¿hay stock?», se va a pensar y vuelve a comprar, mientras otros se le adelantan. Con un script, le das al cajero la instrucción completa: «si hay, véndeme una; si no, avísame». El cajero la resuelve sin atender a nadie más en el medio.",
      },
      { type: "h2", text: "Un script que lee, decide y escribe" },
      {
        type: "code",
        lang: "lua",
        code: `-- KEYS[1] = stock:recital-12   KEYS[2] = sales:recital-12
-- ARGV[1] = cantidad            ARGV[2] = id del comprador
local stock = tonumber(redis.call("GET", KEYS[1]) or "0")
local qty = tonumber(ARGV[1])
if stock < qty then
  return redis.error_reply("AGOTADO")
end
redis.call("DECRBY", KEYS[1], qty)
redis.call("RPUSH", KEYS[2], ARGV[2])
return stock - qty`,
        caption: "Reserva de entradas atómica en Lua",
      },
      {
        type: "p",
        text: "`redis.call` ejecuta un comando de Redis desde el script. Las claves llegan en `KEYS` y los demás datos en `ARGV`; en Lua las posiciones empiezan en 1. `tonumber` convierte el texto en número, y el `or \"0\"` cubre el caso en que la clave no existe.",
      },
      {
        type: "check",
        question: "Mil compradores ejecutan este script a la vez y queda 1 entrada. ¿Cuántos reciben la venta?",
        options: [
          "Uno solo: los scripts se ejecutan de a uno y el segundo ya ve stock 0.",
          "Varios, porque todos los scripts leen el stock al mismo tiempo antes de restar.",
          "Ninguno: Redis rechaza los scripts que llegan mientras otro se está ejecutando.",
        ],
        answer: 0,
        explanation: "Mientras un script corre, Redis no ejecuta nada más. El primero lee 1, resta y registra; el siguiente lee 0 y recibe «AGOTADO». Sin reintentos y sin ventas de más.",
      },
      { type: "h2", text: "Cómo se ejecuta" },
      {
        type: "code",
        lang: "bash",
        code: `# EVAL <script> <cantidad de claves> <claves...> <argumentos...>
EVAL "...script..." 2 stock:recital-12 sales:recital-12 1 user:42

SCRIPT LOAD "...script..."          # guarda el script y devuelve su SHA1
EVALSHA 9f1c...e2 2 stock:recital-12 sales:recital-12 1 user:42`,
        caption: "EVAL manda el script; EVALSHA lo invoca por su huella",
      },
      {
        type: "p",
        text: "El número después del script dice cuántos de los valores siguientes son claves. `SCRIPT LOAD` guarda el script en Redis y te da una huella (SHA1); con `EVALSHA` lo invocas sin reenviar el código. Los clientes como node-redis hacen esto por ti.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos reglas de oro. Primero, pasa **todas** las claves que el script usa en `KEYS`, nunca armadas dentro del script: Redis Cluster las necesita para saber a qué servidor mandarlo. Segundo, scripts cortos: mientras uno corre, Redis no atiende a nadie más, así que un bucle sobre un millón de elementos congela todo.",
      },
      { type: "h2", text: "Functions: scripts con nombre" },
      {
        type: "p",
        text: "Desde Redis 7 existen las **Functions**: scripts que se cargan una vez como una librería con nombre, quedan guardados junto con los datos y se replican a las copias. Se invocan con `FCALL`, como si fueran comandos nuevos.",
      },
      {
        type: "code",
        lang: "lua",
        code: `#!lua name=tickets
redis.register_function("reserve", function(keys, args)
  local stock = tonumber(redis.call("GET", keys[1]) or "0")
  if stock < tonumber(args[1]) then return redis.error_reply("AGOTADO") end
  return redis.call("DECRBY", keys[1], args[1])
end)
-- Carga: FUNCTION LOAD "<este código>"   Uso: FCALL reserve 1 stock:recital-12 1`,
        caption: "Una librería de Redis Functions",
      },
      {
        type: "compare",
        caption: "¿Qué herramienta usar?",
        columns: ["Cuándo", "Ejemplo"],
        rows: [
          { label: "MULTI/EXEC", values: ["Varias escrituras que no dependen de una lectura previa", "Registrar la venta y sumar al total del día"] },
          { label: "Script Lua o Function", values: ["La escritura depende de lo que leíste", "«Si hay stock, resta»"] },
          { label: "WATCH", values: ["La lógica no cabe en un script corto", "Decisión que necesita datos de tu app"] },
        ],
      },
      {
        type: "try",
        prompt: "Escribe en palabras (o en Lua, si te animas) un script que reciba la clave de un contador y un límite, sume 1 y devuelva 0 si se pasó del límite o 1 si no.",
        answer: "En Lua: `local n = redis.call(\"INCR\", KEYS[1])` y luego `if n > tonumber(ARGV[1]) then return 0 end return 1`. Es la base de un rate limiter, que vas a construir en unas lecciones.",
      },
      {
        type: "check",
        question: "Un script arma internamente el nombre de la clave como `\"cart:\" .. ARGV[1]` en lugar de recibirla en `KEYS`. Funciona en tu Redis local. ¿Qué problema puede traer?",
        options: [
          "Ninguno: el resultado es el mismo y además el script queda más corto y fácil de leer.",
          "En Redis Cluster el script puede ir al servidor equivocado: Redis no sabe qué claves toca.",
          "Que Lua no permite unir textos con `..` y el script falla en las versiones nuevas de Redis.",
        ],
        answer: 1,
        explanation: "Redis usa `KEYS` para saber a qué servidor del clúster mandar el script y para validar que todas las claves estén juntas. Una clave armada adentro queda invisible para ese mecanismo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta acá, Redis guarda y modifica datos. También puede llevar mensajes entre partes de tu sistema. Empiezas por la forma más simple: Pub/Sub.",
      },
    ],
    keyTakeaways: [
      "Un script Lua corre entero dentro de Redis sin interrupciones: lee, decide y escribe en un paso.",
      "Las claves van en `KEYS` y los demás datos en `ARGV`; en Lua se cuenta desde 1.",
      "Mantén los scripts cortos: mientras corren, Redis no atiende a nadie más.",
      "Las Functions son scripts con nombre que se guardan y replican con los datos.",
    ],
  },
  {
    slug: "redis-pub-sub",
    title: "Pub/Sub: avisos en tiempo real",
    summary: "Publica y recibe mensajes en tiempo real con Pub/Sub, entiende por qué se pierden si nadie escucha y cuándo eso es aceptable.",
    skillId: "redis",
    level: "intermedio",
    minutes: 7,
    module: "Operaciones atómicas y mensajería",
    objective: "publicar y recibir mensajes con Pub/Sub y decidir cuándo perder un mensaje es aceptable.",
    blocks: [
      {
        type: "p",
        text: "Tu app corre en diez servidores y cada uno guarda en su memoria una copia de la configuración para no preguntar a Redis todo el tiempo. Cuando alguien cambia la configuración, ¿cómo avisas a los diez al mismo tiempo de que deben refrescar su copia?",
      },
      {
        type: "term",
        term: "Pub/Sub",
        definition: "«publicar y suscribirse»: unos procesos publican mensajes en un canal y Redis se los entrega al instante a todos los que están escuchando ese canal.",
      },
      {
        type: "term",
        term: "Canal",
        definition: "el nombre al que se publica y al que se suscribe, como `config:changed`. No es una clave: no guarda nada.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Pub/Sub es una radio en vivo. Quien está sintonizado escucha el programa; quien prende la radio media hora después, se lo perdió. No hay grabación. Esa es su mayor virtud (es simple y rápido) y su mayor límite.",
      },
      { type: "h2", text: "Publicar y escuchar" },
      {
        type: "code",
        lang: "bash",
        code: `# Terminal 1 (suscriptor)
SUBSCRIBE config:changed
PSUBSCRIBE chat:sala:*            # por patrón: todas las salas

# Terminal 2 (publicador)
PUBLISH config:changed "v42"      # (integer) 1 = cuántos lo recibieron`,
        caption: "Suscribirse y publicar desde redis-cli",
      },
      {
        type: "p",
        text: "`SUBSCRIBE` deja la conexión escuchando. `PUBLISH` manda el mensaje y responde a cuántos suscriptores les llegó. Si responde 0, nadie lo recibió y el mensaje se perdió: Redis no lo guarda en ningún lado.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// Una conexión aparte, solo para escuchar
const sub = redis.duplicate();
await sub.connect();
await sub.subscribe("config:changed", (message) => {
  localConfig.reload(message);      // cada servidor refresca su copia
});

// Desde el panel de administración, con el cliente normal:
await redis.publish("config:changed", "v42");`,
        caption: "Pub/Sub con node-redis",
      },
      {
        type: "check",
        question: "Uno de los diez servidores se estaba reiniciando justo cuando se publicó el cambio de configuración. ¿Qué pasa con ese servidor?",
        options: [
          "Recibe el mensaje cuando vuelve, porque Redis lo guardó.",
          "Se pierde el aviso: no estaba escuchando cuando se publicó.",
          "Redis reintenta enviarlo cada segundo hasta que el servidor confirma.",
        ],
        answer: 1,
        explanation: "Pub/Sub no guarda mensajes. Por eso, al arrancar, cada servidor debería leer la configuración actual (por ejemplo, de una clave en Redis) y usar Pub/Sub solo para enterarse de los cambios siguientes.",
      },
      { type: "h2", text: "Lo que tienes que saber antes de usarlo" },
      {
        type: "list",
        items: [
          "Si nadie escucha, el mensaje se pierde. Si un suscriptor se desconecta dos segundos, pierde esos dos segundos.",
          "Una conexión suscrita queda dedicada a escuchar: usa una conexión aparte, como en el ejemplo con `duplicate()`.",
          "Un suscriptor lento acumula mensajes en memoria; si se atrasa demasiado, Redis lo desconecta.",
          "En Redis Cluster, `SPUBLISH` y `SSUBSCRIBE` (Pub/Sub por fragmento) escalan mucho mejor que el Pub/Sub clásico.",
        ],
      },
      {
        type: "compare",
        caption: "¿Pub/Sub sirve para esto?",
        columns: ["¿Sirve?", "Por qué"],
        rows: [
          { label: "Avisar «refresca tu caché»", values: ["Sí", "Si se pierde un aviso, el TTL lo corrige igual"] },
          { label: "Mensajes de chat en vivo", values: ["Sí, con cuidado", "El historial debe guardarse aparte"] },
          { label: "Pedidos para facturar", values: ["No", "Perder uno es perder dinero: usa streams"] },
          { label: "Emails de bienvenida", values: ["No", "Si el worker está caído, nadie los envía"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar Pub/Sub como cola de trabajos. Funciona en las pruebas, porque el worker siempre está escuchando. El día que el worker se reinicia en un despliegue, los trabajos publicados en ese momento desaparecen sin rastro.",
      },
      {
        type: "try",
        prompt: "Abre tres redis-cli. En dos ejecuta `SUBSCRIBE avisos`. En el tercero, `PUBLISH avisos hola`. Después cierra uno de los suscriptores y publica otra vez. ¿Qué número responde `PUBLISH` cada vez?",
        answer: "La primera vez responde `(integer) 2`: los dos suscriptores recibieron el mensaje. Después de cerrar uno, responde `(integer) 1`. Si cierras los dos, responde 0 y el mensaje se pierde: no queda guardado en ningún lado.",
      },
      {
        type: "check",
        question: "Tienes que avisar al navegador de cada usuario que «hay mensajes nuevos» a través de websockets, repartidos en varios servidores. Si un aviso se pierde, el usuario igual los ve al recargar. ¿Pub/Sub es buena opción?",
        options: [
          "Sí: es un aviso en tiempo real donde perder uno de vez en cuando no causa daño.",
          "No: cualquier aviso perdido es inaceptable, aunque el usuario lo vea al recargar.",
          "No, porque Pub/Sub solo entrega a un suscriptor y no funciona con varios servidores.",
        ],
        answer: 0,
        explanation: "Es el caso ideal de Pub/Sub: rápido, para muchos a la vez y sin estado. Los mensajes reales viven en la base de datos; Pub/Sub solo avisa que hay novedades.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "¿Y cuando no puedes perder ni un mensaje, como con los pedidos? Para eso Redis tiene los streams: mensajes que quedan guardados hasta que alguien confirma que los procesó.",
      },
    ],
    keyTakeaways: [
      "Pub/Sub entrega mensajes al instante a quien está escuchando un canal.",
      "No guarda nada: si nadie escucha, el mensaje se pierde.",
      "Usa una conexión aparte para suscribirte.",
      "Sirve para avisos donde perder uno no causa daño; para trabajos que no pueden perderse, usa streams.",
    ],
  },
];

export default lessons;
