import type { Track } from "../types";

const track: Track = {
  slug: "redis",
  title: "Redis de cero a producción",
  description:
    "Domina las estructuras de datos de Redis, los patrones de caché, streams, scripting y la operación de un despliegue con alta disponibilidad, seguro y eficiente en memoria.",
  kind: "tecnologia",
  icon: "🟥",
  skillIds: ["redis"],
  lessons: [
    // ───────────────────────────── FUNDAMENTOS ─────────────────────────────
    {
      slug: "redis-modelo-mental-e-instalacion",
      title: "Qué es Redis y cómo pensar en él",
      summary:
        "Entiende el modelo mental de Redis: servidor en memoria, un hilo para comandos, claves con tipos y el protocolo RESP. Instálalo y usa redis-cli.",
      skillId: "redis",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Redis es un **servidor de estructuras de datos en memoria**. No es solo una caché clave-valor: cada clave guarda un valor con un tipo concreto (string, hash, lista, set, sorted set, stream…) y el servidor te ofrece comandos atómicos para manipular ese tipo. Esa idea es el corazón del modelo mental: en lugar de leer un objeto, modificarlo en tu aplicación y volver a escribirlo, le pides a Redis que haga la operación por ti, en el servidor, sin carreras entre clientes.",
        },
        { type: "h2", text: "Por qué es tan rápido" },
        {
          type: "list",
          items: [
            "**Todo vive en RAM**: las lecturas y escrituras no tocan disco en el camino crítico. La persistencia, si la activas, ocurre en segundo plano.",
            "**Un hilo ejecuta los comandos**: no hay locks internos ni cambios de contexto entre comandos. Cada comando es atómico por construcción. Desde Redis 6 existen hilos de I/O para leer y escribir sockets, pero la ejecución sigue siendo secuencial.",
            "**Estructuras compactas**: para colecciones pequeñas Redis usa codificaciones como `listpack` o `intset`, que ocupan poca memoria y aprovechan la caché de la CPU.",
            "**Protocolo simple**: RESP (REdis Serialization Protocol) es texto con prefijos de tipo, barato de parsear. RESP3 añade mapas, sets y mensajes push.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Que la ejecución sea de un solo hilo implica que **un comando lento bloquea a todos los clientes**. `KEYS *` sobre millones de claves, un `SMEMBERS` de un set gigante o un script Lua largo congelan el servidor. Pensar en la complejidad (O(1), O(log N), O(N)) de cada comando es parte del trabajo diario.",
        },
        { type: "h2", text: "Redis, Valkey y las licencias en 2026" },
        {
          type: "p",
          text: "En 2024 Redis cambió su licencia y la comunidad creó **Valkey**, un fork bajo BSD respaldado por la Linux Foundation y adoptado por varios proveedores cloud. En 2025, **Redis 8** volvió a ofrecer una licencia open source (AGPLv3, junto a otras opciones) e integró en el núcleo lo que antes era Redis Stack: JSON, búsqueda y consultas, series temporales y estructuras probabilísticas. Los comandos que verás en esta ruta funcionan igual en Redis 7/8 y en Valkey, salvo que se indique lo contrario.",
        },
        { type: "h2", text: "Instalación local y primeros comandos" },
        {
          type: "p",
          text: "La forma más cómoda de tener Redis en desarrollo es un contenedor. Fija la versión, igual que harías con cualquier dependencia:",
        },
        {
          type: "code",
          lang: "bash",
          code: `docker run -d --name redis -p 6379:6379 redis:8.2-alpine
docker exec -it redis redis-cli

127.0.0.1:6379> PING
PONG
127.0.0.1:6379> SET saludo "hola"
OK
127.0.0.1:6379> GET saludo
"hola"
127.0.0.1:6379> TYPE saludo
string
127.0.0.1:6379> DEL saludo
(integer) 1
127.0.0.1:6379> EXISTS saludo
(integer) 0`,
          caption: "Redis en Docker y una sesión básica con redis-cli",
        },
        { type: "h2", text: "Claves: el espacio de nombres plano" },
        {
          type: "p",
          text: "Redis no tiene tablas ni colecciones: todas las claves conviven en un espacio plano (más las bases numeradas 0–15, que conviene no usar para separar aplicaciones). Por eso la convención es nombrar las claves con segmentos separados por dos puntos: `user:42`, `user:42:sessions`, `cache:product:981`. Esto hace las claves legibles, permite buscarlas con `SCAN MATCH user:*` y documenta quién es dueño de cada dato.",
        },
        {
          type: "list",
          items: [
            "Las claves y los valores son **binary-safe**: pueden contener cualquier byte. Un valor string puede ocupar hasta 512 MB, aunque nunca deberías acercarte a eso.",
            "Las claves cortas ahorran memoria, pero la legibilidad importa más: `u:42` frente a `user:42` rara vez es la optimización correcta.",
            "Usa `SCAN` en lugar de `KEYS` para recorrer claves en producción: itera por cursores en lotes pequeños y no bloquea el servidor.",
            "Elige un prefijo por servicio (`billing:`, `search:`) si varios equipos comparten instancia; así puedes aplicar ACLs por patrón de clave.",
          ],
        },
        { type: "h2", text: "Clientes desde tu aplicación" },
        {
          type: "p",
          text: "Cada lenguaje tiene clientes maduros: `node-redis` o `ioredis` en Node, `redis-py` en Python, `Lettuce` o `Jedis` en Java, `go-redis` en Go. Todos mantienen un pool o una conexión multiplexada; crea el cliente una vez al arrancar el proceso y reutilízalo. Abrir una conexión por petición es uno de los errores más comunes y agota los descriptores del servidor.",
        },
        {
          type: "code",
          lang: "javascript",
          code: `import { createClient } from "redis";

const redis = createClient({ url: process.env.REDIS_URL });
redis.on("error", (err) => console.error("redis error", err));
await redis.connect();

await redis.set("user:42:name", "Ana");
const name = await redis.get("user:42:name"); // "Ana"`,
          caption: "Cliente de Node.js (node-redis 5)",
        },
        {
          type: "p",
          text: "Con estas bases ya puedes leer el resto de la ruta con la pregunta correcta en mente: ¿qué estructura de datos y qué comando atómico resuelven mi problema sin mover datos de ida y vuelta?",
        },
      ],
      keyTakeaways: [
        "Redis es un servidor de estructuras de datos en memoria con comandos atómicos por tipo.",
        "Un único hilo ejecuta los comandos: cualquier comando O(N) grande bloquea a todos los clientes.",
        "Nombra las claves con segmentos `servicio:entidad:id` y recórrelas con `SCAN`, nunca con `KEYS`.",
        "Crea un cliente por proceso y reutilízalo; no abras conexiones por petición.",
      ],
    },
    {
      slug: "redis-strings-hashes-y-listas",
      title: "Strings, hashes y listas",
      summary:
        "Aprende a usar strings como contadores y blobs, hashes para objetos y listas como colas, con la complejidad de cada comando y sus errores típicos.",
      skillId: "redis",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Tres tipos cubren la mayoría de los casos de uso iniciales: **strings** para valores simples y contadores, **hashes** para objetos con campos y **listas** para secuencias ordenadas por inserción. Conocer bien sus comandos te evita el antipatrón más común: guardar todo como JSON en un string y reescribirlo completo en cada cambio.",
        },
        { type: "h2", text: "Strings: más que texto" },
        {
          type: "p",
          text: "Un string de Redis es una secuencia de bytes. Sirve para texto, JSON serializado, imágenes pequeñas o números. Cuando el contenido es un entero, Redis permite operar con él de forma atómica, lo que convierte a `INCR` en la base de contadores, generadores de ids y rate limiters.",
        },
        {
          type: "code",
          lang: "bash",
          code: `SET page:home:views 0
INCR page:home:views            # (integer) 1
INCRBY page:home:views 10       # (integer) 11
INCRBYFLOAT balance:7 2.5       # "2.5"

SET lock:report "worker-3" NX EX 30   # solo si no existe, expira en 30 s
SET config:flags '{"beta":true}' GET  # escribe y devuelve el valor anterior
MSET a 1 b 2                          # varias claves en un comando
MGET a b missing                      # 1) "1" 2) "2" 3) (nil)
APPEND log:today "linea\\n"
STRLEN log:today`,
          caption: "Comandos frecuentes sobre strings",
        },
        {
          type: "callout",
          tone: "tip",
          text: "`INCR` sobre una clave inexistente la crea con valor 0 y luego suma 1. Si el valor no es un entero válido, Redis responde `ERR value is not an integer or out of range`, no lo convierte en silencio.",
        },
        { type: "h2", text: "Hashes: objetos con campos" },
        {
          type: "p",
          text: "Un hash es un mapa de campo a valor dentro de una clave. Es ideal para representar una entidad: puedes leer o modificar un campo sin tocar los demás, incrementar un campo numérico con `HINCRBY` y, desde Redis 7.4, asignar expiración a campos individuales con `HEXPIRE`. Los hashes pequeños se guardan como `listpack`, una codificación muy compacta.",
        },
        {
          type: "code",
          lang: "bash",
          code: `HSET user:42 name "Ana" email "ana@example.com" plan "pro"
HGET user:42 plan              # "pro"
HMGET user:42 name email       # 1) "Ana" 2) "ana@example.com"
HINCRBY user:42 logins 1       # (integer) 1
HDEL user:42 plan
HEXISTS user:42 plan           # (integer) 0
HGETALL user:42                # todos los campos (O(N))`,
          caption: "Un usuario modelado como hash",
        },
        {
          type: "p",
          text: "¿Hash o JSON en un string? Usa hash cuando actualizas campos sueltos o necesitas contadores por campo. Usa string con JSON (o el tipo JSON de Redis 8) cuando el documento es anidado y siempre se lee entero. Evita hashes con millones de campos: `HGETALL` se vuelve O(N) peligroso y la clave no se puede repartir entre nodos de un clúster.",
        },
        { type: "h2", text: "Listas: colas y líneas de tiempo" },
        {
          type: "p",
          text: "Una lista es una secuencia de strings con inserción y extracción O(1) en ambos extremos. Funciona como pila, cola o buffer de los últimos N eventos. Acceder por índice en mitad de una lista larga es O(N), así que úsala por los extremos.",
        },
        {
          type: "code",
          lang: "bash",
          code: `LPUSH timeline:42 "post:900" "post:901"   # inserta por la izquierda
LTRIM timeline:42 0 99                    # conserva solo los 100 más recientes
LRANGE timeline:42 0 9                    # los 10 primeros (índices inclusivos)
LRANGE timeline:42 -3 -1                  # los 3 últimos

RPUSH jobs:email "job-1" "job-2"          # productor
BLPOP jobs:email 5                        # consumidor: espera hasta 5 s
LMOVE jobs:email jobs:email:processing LEFT RIGHT  # cola fiable`,
          caption: "Listas como timeline acotado y como cola de trabajos",
        },
        {
          type: "list",
          items: [
            "`LPUSH` + `LTRIM` es el patrón clásico para guardar \"los últimos N\" con memoria acotada.",
            "`BLPOP` bloquea la conexión del consumidor hasta que llegue un elemento; usa una conexión dedicada para comandos bloqueantes.",
            "`LMOVE` (sucesor de `RPOPLPUSH`) mueve atómicamente el trabajo a una lista de \"en proceso\", para recuperarlo si el consumidor muere.",
            "Para colas con varios consumidores, confirmación y reintentos, los **streams** son una opción mejor; los verás más adelante.",
          ],
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "**WRONGTYPE**: ejecutar `GET` sobre una lista o `LPUSH` sobre un string falla con `WRONGTYPE Operation against a key holding the wrong kind of value`. Un tipo por clave, siempre.",
            "**Leer, modificar y escribir en la aplicación**: `GET` + cálculo + `SET` tiene una carrera entre clientes; usa `INCR`, `HINCRBY` o un script atómico.",
            "**Valores gigantes**: un string de 50 MB bloquea el hilo al serializarlo y satura la red. Mantén los valores por debajo de unos pocos KB o cientos de KB.",
          ],
        },
      ],
      keyTakeaways: [
        "Los strings son bytes; si contienen enteros, `INCR` y `INCRBY` los modifican de forma atómica.",
        "Los hashes modelan entidades y permiten leer, actualizar o incrementar campos sueltos.",
        "Las listas son O(1) por los extremos: úsalas como colas o buffers acotados con `LTRIM`.",
        "Cada clave tiene un solo tipo; mezclar comandos produce errores `WRONGTYPE`.",
      ],
    },
    {
      slug: "redis-sets-sorted-sets-y-probabilisticos",
      title: "Sets, sorted sets, bitmaps e HyperLogLog",
      summary:
        "Usa sets para pertenencia, sorted sets para rankings y ventanas de tiempo, y bitmaps e HyperLogLog para contar millones de elementos con poca memoria.",
      skillId: "redis",
      level: "principiante",
      minutes: 17,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Cuando necesitas responder preguntas como \"¿este usuario ya votó?\", \"¿quiénes son los 10 mejores?\" o \"¿cuántos visitantes únicos hubo hoy?\", las estructuras de esta lección resuelven el problema en el servidor con complejidades muy bajas.",
        },
        { type: "h2", text: "Sets: pertenencia y operaciones de conjuntos" },
        {
          type: "p",
          text: "Un set es una colección de strings únicos y sin orden. `SADD`, `SREM` y `SISMEMBER` son O(1). Además, Redis calcula intersecciones, uniones y diferencias directamente, algo muy útil para etiquetas, permisos o relaciones sociales.",
        },
        {
          type: "code",
          lang: "bash",
          code: `SADD post:900:likes "u:1" "u:2" "u:3"
SADD post:900:likes "u:2"          # (integer) 0: ya existía
SISMEMBER post:900:likes "u:2"     # (integer) 1
SCARD post:900:likes               # (integer) 3

SADD user:1:follows "u:5" "u:7" "u:9"
SADD user:2:follows "u:7" "u:9" "u:11"
SINTER user:1:follows user:2:follows   # amigos en común: u:7, u:9
SRANDMEMBER post:900:likes 2           # muestra aleatoria sin quitar`,
          caption: "Likes únicos y seguidos en común",
        },
        { type: "h2", text: "Sorted sets: el tipo más versátil" },
        {
          type: "p",
          text: "Un sorted set (ZSET) asocia a cada miembro único un **score** numérico de coma flotante y mantiene los miembros ordenados por score. Internamente combina una skiplist con una tabla hash: insertar, borrar y consultar el rango de un miembro es O(log N). Si dos miembros tienen el mismo score, se ordenan lexicográficamente por el miembro.",
        },
        {
          type: "code",
          lang: "bash",
          code: `ZADD game:ranking 1500 "ana" 1320 "beto" 1710 "caro"
ZINCRBY game:ranking 50 "beto"                 # "1370"
ZRANGE game:ranking 0 2 REV WITHSCORES         # top 3 de mayor a menor
ZREVRANK game:ranking "ana"                    # (integer) 1 (0 = primero)
ZSCORE game:ranking "caro"                     # "1710"
ZRANGE game:ranking 1400 +inf BYSCORE          # todos con 1400 o más
ZADD game:ranking GT 1600 "ana"                # solo actualiza si sube`,
          caption: "Un leaderboard con sorted sets",
        },
        {
          type: "p",
          text: "Usar un timestamp como score convierte al sorted set en un índice temporal: puedes borrar lo antiguo con `ZREMRANGEBYSCORE` y contar lo reciente con `ZCOUNT`. Así se implementan colas con prioridad, trabajos programados y el rate limiter de ventana deslizante que verás más adelante.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Desde Redis 6.2, `ZRANGE` unifica `ZREVRANGE`, `ZRANGEBYSCORE` y `ZRANGEBYLEX` con las opciones `REV`, `BYSCORE`, `BYLEX` y `LIMIT`. Los comandos antiguos siguen existiendo, pero están marcados como obsoletos.",
        },
        { type: "h2", text: "Bitmaps: un bit por usuario" },
        {
          type: "p",
          text: "Un bitmap no es un tipo nuevo: son operaciones a nivel de bit sobre un string. Si tus usuarios tienen ids enteros densos, puedes guardar \"activo hoy\" con un bit por usuario. Diez millones de usuarios caben en unos 1,2 MB, y `BITCOUNT` o `BITOP` permiten contar y combinar días.",
        },
        {
          type: "code",
          lang: "bash",
          code: `SETBIT active:2026-12-14 1042 1
SETBIT active:2026-12-15 1042 1
GETBIT active:2026-12-15 1042                       # (integer) 1
BITCOUNT active:2026-12-15                          # usuarios activos hoy
BITOP AND active:both active:2026-12-14 active:2026-12-15   # activos ambos días`,
          caption: "Usuarios activos diarios con bitmaps",
        },
        { type: "h2", text: "HyperLogLog: cardinalidad aproximada" },
        {
          type: "p",
          text: "HyperLogLog estima cuántos elementos distintos has visto usando como máximo **12 KB** por clave, sin importar si son mil o mil millones, con un error estándar de aproximadamente **0,81 %**. No puedes listar los elementos ni preguntar si uno concreto está; solo contar. Es perfecto para visitantes únicos, búsquedas distintas o IPs únicas por día.",
        },
        {
          type: "code",
          lang: "bash",
          code: `PFADD visitors:2026-12-15 "ip:10.0.0.1" "ip:10.0.0.2" "ip:10.0.0.1"
PFCOUNT visitors:2026-12-15                         # (integer) 2
PFMERGE visitors:week visitors:2026-12-14 visitors:2026-12-15
PFCOUNT visitors:week`,
          caption: "Visitantes únicos aproximados",
        },
        { type: "h2", text: "Cómo elegir" },
        {
          type: "list",
          items: [
            "¿Necesitas saber **si** un elemento está y listarlos? Set.",
            "¿Necesitas **orden** o rangos por un número (puntos, tiempo, prioridad)? Sorted set.",
            "¿Ids enteros densos y solo un sí/no por id? Bitmap.",
            "¿Solo te importa **cuántos distintos**, a escala, con un pequeño error? HyperLogLog.",
            "¿Pertenencia aproximada con muy poca memoria? Redis 8 incluye filtros de Bloom y Cuckoo (`BF.ADD`, `BF.EXISTS`).",
          ],
        },
        { type: "h2", text: "Cuidado con las colecciones enormes" },
        {
          type: "p",
          text: "Sets y sorted sets crecen sin límite si no los controlas. `SMEMBERS` sobre un set de dos millones de miembros devuelve todo de golpe y bloquea el servidor; usa `SSCAN` y `ZSCAN` para recorrerlos por lotes, o `ZRANGE` con `LIMIT` para paginar. Las operaciones de conjuntos como `SINTER` o `SUNIONSTORE` cuestan en proporción al tamaño de los sets implicados, así que en datos grandes conviene precalcular resultados en segundo plano y guardarlos con `SINTERSTORE` y un TTL. Y recuerda que un leaderboard global con cien millones de jugadores es una sola clave: no se reparte entre nodos de un clúster. Si llegas a esa escala, particiona por región o por temporada.",
        },
      ],
      keyTakeaways: [
        "Los sets dan pertenencia O(1) y operaciones de conjuntos en el servidor.",
        "Los sorted sets ordenan por score con O(log N); con timestamps como score son índices temporales.",
        "Los bitmaps guardan un bit por id entero y se cuentan con `BITCOUNT`.",
        "HyperLogLog estima cardinalidades con 12 KB y ~0,81 % de error, pero no lista elementos.",
      ],
    },

    // ───────────────────────────── INTERMEDIO ─────────────────────────────
    {
      slug: "redis-expiracion-y-politicas-de-eviction",
      title: "Expiración de claves y políticas de eviction",
      summary:
        "Controla el ciclo de vida de tus claves con TTL, entiende cómo Redis expira claves y elige la política maxmemory adecuada para cachés y datos persistentes.",
      skillId: "redis",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La memoria es el recurso escaso de Redis. Dos mecanismos la mantienen bajo control: la **expiración**, que tú defines por clave, y la **eviction**, que Redis aplica cuando alcanza el límite `maxmemory`. Confundirlos es fuente de incidentes: la expiración es una decisión de negocio; la eviction es una red de seguridad.",
        },
        { type: "h2", text: "TTL: tiempo de vida por clave" },
        {
          type: "code",
          lang: "bash",
          code: `SET session:abc '{"user":42}' EX 1800   # expira en 30 minutos
TTL session:abc            # (integer) 1800
EXPIRE session:abc 3600    # renueva el TTL
PEXPIRE session:abc 500    # en milisegundos
EXPIREAT promo:navidad 1798761600       # timestamp Unix absoluto
PERSIST session:abc        # quita la expiración
TTL session:abc            # (integer) -1: existe sin TTL
TTL no-existe              # (integer) -2: la clave no existe

EXPIRE session:abc 60 GT   # solo si el nuevo TTL es mayor (Redis 7+)
SET session:abc '{...}' KEEPTTL         # sobrescribe conservando el TTL`,
          caption: "Comandos de expiración",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un `SET` sin `KEEPTTL` **borra el TTL** que tuviera la clave. Es un bug clásico: renuevas el valor de una sesión con `SET` y, sin darte cuenta, la conviertes en eterna. En cambio, `INCR`, `LPUSH` o `HSET` conservan el TTL existente.",
        },
        { type: "h2", text: "Cómo expira Redis las claves" },
        {
          type: "p",
          text: "Redis combina dos estrategias. La **expiración pasiva** (lazy): al acceder a una clave, si su TTL ya venció, se borra y se responde como si no existiera. La **expiración activa**: un ciclo en segundo plano toma muestras aleatorias de claves con TTL varias veces por segundo y borra las vencidas; si en la muestra hay muchas vencidas, repite. Consecuencia práctica: una clave vencida puede ocupar memoria un rato, pero nunca la verás como válida.",
        },
        {
          type: "p",
          text: "Si miles de claves expiran en el mismo segundo (por ejemplo, porque todas se crearon en un despliegue con el mismo TTL), el ciclo activo consume CPU y la caché se vacía de golpe. Añade **jitter** al TTL: en lugar de 3600 segundos fijos, usa 3600 más un aleatorio de 0 a 300.",
        },
        { type: "h2", text: "maxmemory y políticas de eviction" },
        {
          type: "p",
          text: "Con `maxmemory` defines cuánta RAM puede usar el dataset. Al superarla, `maxmemory-policy` decide qué hacer en cada escritura:",
        },
        {
          type: "list",
          items: [
            "`noeviction` (por defecto): rechaza las escrituras con error `OOM`. Correcto cuando Redis guarda datos que no puedes perder, como colas o sesiones.",
            "`allkeys-lru`: expulsa las claves menos usadas recientemente entre todas. La elección habitual para una caché pura.",
            "`allkeys-lfu`: expulsa las menos usadas por frecuencia. Mejor cuando hay claves \"calientes\" estables y ráfagas de claves que se leen una sola vez.",
            "`volatile-lru` / `volatile-lfu` / `volatile-random`: solo consideran claves con TTL. Útil si mezclas caché (con TTL) y datos permanentes (sin TTL) en la misma instancia.",
            "`volatile-ttl`: expulsa primero las que están más cerca de expirar.",
            "`allkeys-random`: aleatorio; solo si el acceso es uniforme.",
          ],
        },
        {
          type: "code",
          lang: "text",
          code: `# redis.conf para una caché
maxmemory 4gb
maxmemory-policy allkeys-lfu
maxmemory-samples 10      # más muestras = aproximación LRU/LFU más precisa
lazyfree-lazy-eviction yes  # libera memoria en un hilo aparte`,
          caption: "Configuración de una instancia usada como caché",
        },
        {
          type: "p",
          text: "LRU y LFU en Redis son **aproximados**: en lugar de mantener una lista ordenada perfecta (costosa en memoria), Redis toma muestras de claves y expulsa la mejor candidata de un pool. Con `maxmemory-samples 10` el resultado es casi idéntico al LRU exacto.",
        },
        { type: "h2", text: "Buenas prácticas" },
        {
          type: "list",
          items: [
            "Deja margen: fija `maxmemory` en torno al 70–80 % de la RAM del servidor, porque la fragmentación, los buffers de clientes y el `fork` de la persistencia necesitan memoria extra.",
            "No uses `noeviction` en una caché: cuando se llene, tu aplicación empezará a recibir errores en cada escritura.",
            "Separa instancias si mezclas caché y datos críticos; es más fácil razonar sobre una política por instancia.",
            "Vigila `evicted_keys` y `expired_keys` en `INFO stats`: un crecimiento brusco de evicciones indica que la caché es demasiado pequeña.",
          ],
        },
        { type: "h2", text: "Expiración en réplicas y en campos de hash" },
        {
          type: "p",
          text: "Las réplicas no expiran claves por su cuenta: esperan a que el primario borre la clave y propague un `DEL`. Aun así, una réplica nunca devuelve una clave lógicamente vencida en una lectura, porque comprueba el TTL al acceder. Por otro lado, desde Redis 7.4 puedes poner TTL a **campos individuales** de un hash con `HEXPIRE`, `HTTL` y `HPERSIST`. Es útil, por ejemplo, para guardar en un único hash los tokens de verificación de un usuario, cada uno con su propio vencimiento, en lugar de crear una clave por token. Comprueba que tu proveedor gestionado o Valkey soporten esta función antes de depender de ella.",
        },
      ],
      keyTakeaways: [
        "`TTL` devuelve -1 si la clave no expira y -2 si no existe; `SET` sin `KEEPTTL` borra el TTL.",
        "Redis expira claves de forma pasiva al accederlas y activa mediante muestreo periódico.",
        "Añade jitter a los TTL para evitar expiraciones masivas simultáneas.",
        "`allkeys-lru` o `allkeys-lfu` para cachés; `noeviction` para datos que no puedes perder.",
      ],
    },
    {
      slug: "redis-patrones-de-cache",
      title: "Patrones de caché: cache-aside, write-through y stampede",
      summary:
        "Implementa cache-aside y write-through con Redis, invalida bien y protege tu base de datos del efecto estampida con locks, jitter y refresco anticipado.",
      skillId: "redis",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Usar Redis como caché parece trivial hasta el primer incidente: datos obsoletos que no desaparecen, o una clave popular que expira y manda diez mil consultas simultáneas a la base de datos. Esta lección cubre los patrones que usan los equipos en producción y sus trade-offs.",
        },
        { type: "h2", text: "Cache-aside (lazy loading)" },
        {
          type: "p",
          text: "Es el patrón más común. La aplicación consulta la caché; si hay un fallo (miss), lee de la fuente de verdad, guarda el resultado con TTL y lo devuelve. La caché solo contiene lo que alguien pidió, y si Redis cae, la aplicación sigue funcionando (más lenta).",
        },
        {
          type: "code",
          lang: "javascript",
          code: `const TTL = 600;

async function getProduct(id) {
  const key = \`cache:product:\${id}\`;
  const cached = await redis.get(key);
  if (cached !== null) return JSON.parse(cached);

  const product = await db.products.findById(id);
  // Cacheamos también la ausencia para no golpear la BD con ids inexistentes
  const payload = JSON.stringify(product ?? null);
  const ttl = product ? TTL + Math.floor(Math.random() * 60) : 30;
  await redis.set(key, payload, { EX: ttl });
  return product;
}

async function updateProduct(id, changes) {
  await db.products.update(id, changes);
  await redis.del(\`cache:product:\${id}\`); // invalidar, no reescribir
}`,
          caption: "Cache-aside con caché negativa, jitter e invalidación",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Al actualizar, **borra** la clave en lugar de escribir el nuevo valor. Si dos escrituras concurrentes reescriben la caché, la más lenta puede dejar un valor viejo. Borrar hace que la siguiente lectura cargue el estado real. Aun así, existe una pequeña ventana de inconsistencia; el TTL es tu límite superior de obsolescencia.",
        },
        { type: "h2", text: "Write-through y write-behind" },
        {
          type: "p",
          text: "En **write-through**, cada escritura actualiza la base de datos y la caché en el mismo flujo, de modo que la caché siempre está caliente para los datos escritos. Cuesta latencia en cada escritura y llena la caché de datos que quizá nadie lea. En **write-behind** (write-back), la aplicación escribe en Redis y un proceso asíncrono vuelca los cambios a la base de datos; es rapidísimo, pero si pierdes Redis antes del volcado, pierdes datos. Úsalo solo con persistencia AOF y cuando la pérdida sea tolerable, como contadores de vistas.",
        },
        { type: "h2", text: "El efecto estampida (cache stampede)" },
        {
          type: "p",
          text: "Cuando una clave muy leída expira, todas las peticiones que llegan en ese instante encuentran un miss y recalculan el valor a la vez. Si el cálculo es una consulta pesada, la base de datos colapsa justo cuando más carga hay. Hay tres defensas complementarias:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Lock de recálculo**: solo quien consigue `SET lock:key token NX PX 5000` recalcula; el resto espera brevemente y reintenta la lectura, o sirve un valor obsoleto.",
            "**Expiración anticipada probabilística**: cada lector, al acercarse el vencimiento, decide con una probabilidad creciente refrescar el valor antes de que expire (algoritmo XFetch). Así un único cliente lo renueva sin coordinación.",
            "**Stale-while-revalidate**: guarda el valor con un TTL lógico dentro del payload y un TTL real más largo. Si el lógico venció, devuelve el valor viejo y dispara un refresco en segundo plano.",
          ],
        },
        {
          type: "code",
          lang: "javascript",
          code: `async function getWithLock(key, ttl, compute) {
  for (let attempt = 0; attempt < 50; attempt++) {
    const hit = await redis.get(key);
    if (hit !== null) return JSON.parse(hit);

    const token = crypto.randomUUID();
    const gotLock = await redis.set(\`lock:\${key}\`, token, { NX: true, PX: 5000 });
    if (gotLock) {
      try {
        const value = await compute();
        await redis.set(key, JSON.stringify(value), { EX: ttl });
        return value;
      } finally {
        await releaseLock(\`lock:\${key}\`, token); // script Lua compare-and-delete
      }
    }
    await new Promise((r) => setTimeout(r, 50)); // otro proceso está recalculando
  }
  return compute(); // degradación: evita colgar la petición
}`,
          caption: "Protección contra estampida con un lock de recálculo",
        },
        { type: "h2", text: "Decisiones que debes tomar explícitamente" },
        {
          type: "list",
          items: [
            "**Qué cachear**: resultados costosos y leídos a menudo. Cachear todo infla la memoria y complica la invalidación.",
            "**Cuánta obsolescencia toleras**: define el TTL según el negocio, no por costumbre. Un precio puede tolerar 30 s; un saldo bancario, ninguno.",
            "**Serialización**: JSON es legible; MessagePack o Protobuf ahorran memoria y CPU en objetos grandes.",
            "**Versionado de claves**: incluye una versión en la clave (`cache:v3:product:9`) para invalidar todo un formato tras un despliegue sin borrar claves una a una.",
            "**Caché local + Redis**: para claves extremadamente calientes, una caché en memoria del proceso con TTL de pocos segundos evita el hot key. Redis 6+ ofrece client-side caching con invalidación mediante `CLIENT TRACKING`.",
          ],
        },
      ],
      keyTakeaways: [
        "Cache-aside carga bajo demanda e invalida borrando la clave tras escribir en la base de datos.",
        "Write-through mantiene la caché caliente a costa de latencia; write-behind arriesga pérdida de datos.",
        "Cachea también los resultados vacíos con TTL corto para frenar consultas a ids inexistentes.",
        "Protege las claves calientes de la estampida con locks, jitter, refresco anticipado o stale-while-revalidate.",
      ],
    },
    {
      slug: "redis-pub-sub-y-streams",
      title: "Pub/Sub y Streams con consumer groups",
      summary:
        "Distingue la mensajería efímera de Pub/Sub de los Streams persistentes, y construye colas fiables con consumer groups, ACK, pendientes y reclamación.",
      skillId: "redis",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Redis ofrece dos modelos de mensajería con garantías muy distintas. **Pub/Sub** reparte mensajes a quien esté escuchando en ese momento y los olvida. **Streams** es un log persistente de solo anexado, con ids ordenados, lectura histórica y grupos de consumidores con confirmación. Elegir mal entre ellos es perder mensajes en silencio.",
        },
        { type: "h2", text: "Pub/Sub: fire-and-forget" },
        {
          type: "code",
          lang: "bash",
          code: `# Terminal 1 (suscriptor)
SUBSCRIBE chat:sala-1
PSUBSCRIBE notificaciones:*      # suscripción por patrón

# Terminal 2 (publicador)
PUBLISH chat:sala-1 "hola a todos"   # (integer) 1 = suscriptores que lo recibieron`,
          caption: "Publicar y suscribirse",
        },
        {
          type: "list",
          items: [
            "Si no hay suscriptores conectados, el mensaje se pierde. Si un suscriptor se desconecta 2 segundos, pierde lo publicado en esos 2 segundos.",
            "Una conexión en modo suscripción solo puede ejecutar comandos de suscripción (en RESP2); usa una conexión dedicada.",
            "Un suscriptor lento acumula mensajes en su buffer de salida; si supera `client-output-buffer-limit pubsub`, Redis lo desconecta.",
            "En Redis Cluster, `PUBLISH` se propaga a todos los nodos. **Sharded Pub/Sub** (`SPUBLISH`/`SSUBSCRIBE`, Redis 7) limita el canal a su slot y escala mucho mejor.",
          ],
        },
        {
          type: "p",
          text: "Pub/Sub encaja con notificaciones en tiempo real donde perder un mensaje es aceptable: invalidar cachés locales, avisar a websockets de que hay novedades o difundir cambios de configuración.",
        },
        { type: "h2", text: "Streams: un log con ids" },
        {
          type: "p",
          text: "Cada entrada de un stream tiene un id `<milisegundos>-<secuencia>` generado por Redis y un conjunto de pares campo-valor. Las entradas persisten hasta que las recortas, así que un consumidor puede leer desde cualquier punto.",
        },
        {
          type: "code",
          lang: "bash",
          code: `XADD orders MAXLEN ~ 100000 * order_id 981 total 59.90
# "1765800000000-0"
XLEN orders
XRANGE orders - + COUNT 10            # las 10 más antiguas
XREAD COUNT 10 BLOCK 5000 STREAMS orders $   # espera entradas nuevas`,
          caption: "Escribir y leer de un stream acotado",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Recorta siempre: `MAXLEN ~ 100000` mantiene aproximadamente las últimas 100 000 entradas. El `~` permite a Redis recortar por nodos completos de su estructura interna, mucho más barato que un recorte exacto. Sin recorte, un stream crece hasta agotar la memoria.",
        },
        { type: "h2", text: "Consumer groups: trabajo repartido y fiable" },
        {
          type: "p",
          text: "Un consumer group reparte las entradas entre varios consumidores: cada entrada se entrega a uno solo. Al entregarla, Redis la anota en la **PEL** (Pending Entries List) del grupo hasta que el consumidor confirma con `XACK`. Si el consumidor muere antes de confirmar, la entrada sigue pendiente y otro puede reclamarla.",
        },
        {
          type: "code",
          lang: "bash",
          code: `XGROUP CREATE orders billing $ MKSTREAM     # grupo que empieza por lo nuevo

# Cada worker lee con su nombre; ">" = entradas nunca entregadas al grupo
XREADGROUP GROUP billing worker-1 COUNT 10 BLOCK 5000 STREAMS orders >

# Tras procesar con éxito
XACK orders billing 1765800000000-0

# Inspeccionar pendientes: cuántas, de quién, desde cuándo
XPENDING orders billing - + 10

# Reclamar entradas pendientes hace más de 60 s (worker caído)
XAUTOCLAIM orders billing worker-2 60000 0-0 COUNT 10`,
          caption: "Ciclo de vida de un mensaje en un consumer group",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Al arrancar, cada worker lee primero sus propias pendientes con id `0` en lugar de `>`, para reprocesar lo que dejó a medias.",
            "Luego entra en un bucle de `XREADGROUP ... >` con `BLOCK`.",
            "Tras procesar, confirma con `XACK`. Procesar y confirmar no es atómico: la entrega es **al menos una vez**, así que el procesamiento debe ser idempotente.",
            "Un proceso periódico ejecuta `XAUTOCLAIM` para rescatar mensajes de workers muertos. Revisa el contador de entregas de `XPENDING` y manda a una \"dead letter\" lo que falle demasiadas veces.",
          ],
        },
        { type: "h2", text: "Streams frente a Kafka y listas" },
        {
          type: "p",
          text: "Frente a una lista con `BLPOP`, los streams añaden múltiples grupos independientes sobre los mismos datos, confirmación y relectura. Frente a Kafka, los streams son más sencillos de operar y con latencia muy baja, pero están limitados por la memoria de un nodo (o de un slot en clúster) y su durabilidad depende de la persistencia de Redis. Para volúmenes de terabytes o retención de meses, Kafka sigue siendo la herramienta adecuada.",
        },
      ],
      keyTakeaways: [
        "Pub/Sub no guarda mensajes: si nadie escucha, se pierden.",
        "Los Streams son un log persistente con ids ordenados; recórtalos con `MAXLEN ~`.",
        "Los consumer groups reparten entradas, las registran en la PEL y requieren `XACK`.",
        "La entrega es al menos una vez: procesa de forma idempotente y reclama pendientes con `XAUTOCLAIM`.",
      ],
    },
    {
      slug: "redis-transacciones-y-scripts-lua",
      title: "Transacciones, WATCH y scripting con Lua",
      summary:
        "Agrupa comandos con MULTI/EXEC, aplica concurrencia optimista con WATCH y escribe scripts Lua y Functions atómicos que funcionen en Redis Cluster.",
      skillId: "redis",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Cada comando de Redis es atómico, pero muchas operaciones de negocio necesitan varios comandos: mover saldo entre cuentas, reservar stock y registrar la venta, liberar un lock solo si es tuyo. Redis te da tres herramientas: transacciones `MULTI/EXEC`, concurrencia optimista con `WATCH` y scripts que se ejecutan en el servidor.",
        },
        { type: "h2", text: "MULTI / EXEC" },
        {
          type: "code",
          lang: "bash",
          code: `MULTI
INCRBY stock:sku-1 -1
LPUSH sales:today "sku-1"
EXEC
# 1) (integer) 9
# 2) (integer) 1`,
          caption: "Una transacción: los comandos se encolan y se ejecutan juntos",
        },
        {
          type: "p",
          text: "Entre `MULTI` y `EXEC` los comandos se encolan (el servidor responde `QUEUED`) y en `EXEC` se ejecutan en bloque, sin que otro cliente pueda intercalar comandos. Pero hay dos matices que sorprenden a quien viene de SQL:",
        },
        {
          type: "list",
          items: [
            "**No hay rollback.** Si un comando falla en tiempo de ejecución (por ejemplo, `WRONGTYPE`), los demás se ejecutan igualmente. Solo los errores de sintaxis detectados al encolar abortan todo el bloque.",
            "**No puedes leer y decidir dentro de la transacción.** Las respuestas llegan todas en `EXEC`, así que no puedes usar el resultado de un comando para elegir el siguiente.",
          ],
        },
        { type: "h2", text: "WATCH: concurrencia optimista" },
        {
          type: "p",
          text: "Para \"leer, decidir y escribir\" de forma segura, marca las claves con `WATCH` antes de leerlas. Si alguna cambia antes de tu `EXEC`, la transacción se aborta y `EXEC` devuelve nil; entonces reintentas. Es el mismo principio que el control de versiones optimista en bases de datos.",
        },
        {
          type: "code",
          lang: "javascript",
          code: `async function withdraw(accountKey, amount) {
  for (let i = 0; i < 5; i++) {
    const result = await redis.executeIsolated(async (conn) => {
      await conn.watch(accountKey);
      const balance = Number(await conn.get(accountKey) ?? 0);
      if (balance < amount) { await conn.unwatch(); return "INSUFFICIENT"; }
      return conn.multi().decrBy(accountKey, amount).exec(); // null si hubo conflicto
    });
    if (result !== null) return result;
  }
  throw new Error("demasiada contención, reintenta más tarde");
}`,
          caption: "Retiro de saldo con WATCH y reintentos",
        },
        { type: "h2", text: "Scripts Lua: lógica atómica en el servidor" },
        {
          type: "p",
          text: "Un script Lua se ejecuta de forma atómica: mientras corre, ningún otro comando se procesa. Puede leer, decidir y escribir sin ida y vuelta por la red y sin reintentos. Es la forma idiomática de implementar operaciones condicionales.",
        },
        {
          type: "code",
          lang: "lua",
          code: `-- KEYS[1] = stock:sku-1, KEYS[2] = sales:today
-- ARGV[1] = cantidad, ARGV[2] = id de venta
local stock = tonumber(redis.call("GET", KEYS[1]) or "0")
local qty = tonumber(ARGV[1])
if stock < qty then
  return redis.error_reply("OUT_OF_STOCK")
end
redis.call("DECRBY", KEYS[1], qty)
redis.call("RPUSH", KEYS[2], ARGV[2])
return stock - qty`,
          caption: "Reserva de stock atómica en Lua",
        },
        {
          type: "code",
          lang: "bash",
          code: `EVAL "<script>" 2 stock:sku-1 sales:today 3 sale-77
SCRIPT LOAD "<script>"          # devuelve el SHA1
EVALSHA <sha1> 2 stock:sku-1 sales:today 3 sale-77`,
          caption: "Ejecutar el script; EVALSHA evita reenviar el código",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Pasa **todas** las claves que el script toca en `KEYS`, nunca construidas dentro del script. Redis Cluster usa `KEYS` para enrutar el script al nodo correcto y exige que todas estén en el mismo hash slot. Además, un script lento bloquea el servidor entero: mantenlos cortos y sin bucles sobre colecciones grandes. `lua-time-limit` (o `busy-reply-threshold`) solo hace que Redis responda `BUSY`; no detiene el script.",
        },
        { type: "h2", text: "Redis Functions" },
        {
          type: "p",
          text: "Desde Redis 7, las **Functions** son la evolución de los scripts: se cargan como bibliotecas con nombre mediante `FUNCTION LOAD`, se persisten y replican junto con los datos, y se invocan con `FCALL`. Así dejan de depender de que cada cliente cargue el script y conozca su SHA, y se pueden versionar como código de la aplicación.",
        },
        {
          type: "code",
          lang: "lua",
          code: `#!lua name=inventory
redis.register_function('reserve', function(keys, args)
  local stock = tonumber(redis.call('GET', keys[1]) or '0')
  local qty = tonumber(args[1])
  if stock < qty then return redis.error_reply('OUT_OF_STOCK') end
  return redis.call('DECRBY', keys[1], qty)
end)
-- Uso: FCALL reserve 1 stock:sku-1 3`,
          caption: "Una biblioteca de Redis Functions",
        },
        {
          type: "p",
          text: "Regla práctica: `MULTI/EXEC` para agrupar escrituras independientes (y reducir round-trips con pipelining); Lua o Functions cuando la escritura depende de una lectura; `WATCH` cuando la lógica no cabe razonablemente en un script.",
        },
        { type: "h2", text: "Pipelining no es lo mismo que transacción" },
        {
          type: "p",
          text: "El **pipelining** consiste en enviar muchos comandos sin esperar cada respuesta, y leerlas todas al final. Reduce drásticamente la latencia acumulada: mil `HSET` en pipeline tardan casi lo mismo que uno solo, frente a mil viajes de ida y vuelta. Pero no ofrece atomicidad: otros clientes pueden intercalar comandos entre los tuyos. Los clientes modernos combinan ambas ideas: una transacción `MULTI/EXEC` se envía en pipeline, y puedes usar pipelines sin transacción para cargas masivas. Para cargar millones de claves, `redis-cli --pipe` lee comandos en formato RESP desde un archivo y es la vía más rápida.",
        },
      ],
      keyTakeaways: [
        "`MULTI/EXEC` ejecuta comandos sin intercalado, pero no hace rollback si uno falla.",
        "`WATCH` aborta el `EXEC` si una clave vigilada cambió: concurrencia optimista con reintentos.",
        "Los scripts Lua y las Functions son atómicos y permiten leer, decidir y escribir en el servidor.",
        "Declara todas las claves en `KEYS` y mantén los scripts cortos: bloquean el servidor mientras corren.",
      ],
    },

    // ───────────────────────────── AVANZADO ─────────────────────────────
    {
      slug: "redis-persistencia-rdb-y-aof",
      title: "Persistencia: snapshots RDB y AOF",
      summary:
        "Compara RDB y AOF, configura fsync, entiende el fork y copy-on-write y elige la combinación de persistencia que equilibra durabilidad y rendimiento.",
      skillId: "redis",
      level: "avanzado",
      minutes: 17,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Redis vive en memoria, pero puede sobrevivir a reinicios gracias a dos mecanismos de persistencia: **RDB**, que guarda instantáneas periódicas del dataset completo, y **AOF** (Append Only File), que registra cada escritura. Entender cómo funcionan te permite decidir cuántos datos puedes perder y qué coste de rendimiento aceptas.",
        },
        { type: "h2", text: "RDB: instantáneas compactas" },
        {
          type: "p",
          text: "Un archivo RDB es una foto binaria y comprimida del dataset en un instante. Redis la genera con `BGSAVE`: hace un `fork()` del proceso, y el hijo escribe la foto en disco mientras el padre sigue atendiendo clientes. Gracias al **copy-on-write** del sistema operativo, padre e hijo comparten las páginas de memoria hasta que el padre modifica alguna; solo entonces se duplica esa página.",
        },
        {
          type: "code",
          lang: "text",
          code: `# redis.conf
save 3600 1 300 100 60 10000   # snapshot si hubo 1 cambio en 1 h, 100 en 5 min o 10000 en 1 min
dbfilename dump.rdb
dir /data
rdbcompression yes
stop-writes-on-bgsave-error yes`,
          caption: "Configuración de snapshots RDB",
        },
        {
          type: "list",
          items: [
            "**Ventajas**: archivos compactos, ideales para backups y para arrancar rápido; impacto mínimo en el hilo principal.",
            "**Desventaja**: pierdes todo lo escrito desde la última instantánea si el proceso muere. Con snapshots cada 5 minutos, puedes perder hasta 5 minutos de datos.",
            "**Coste del fork**: con un dataset de 25 GB, el `fork` copia las tablas de páginas y puede pausar el servidor decenas o cientos de milisegundos. Con mucha escritura concurrente, copy-on-write puede llegar a duplicar la memoria usada.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Desactiva **Transparent Huge Pages** en el sistema operativo (`echo never > /sys/kernel/mm/transparent_hugepage/enabled`) y configura `vm.overcommit_memory = 1`. Con THP activado, cada página copiada en el copy-on-write ocupa 2 MB en lugar de 4 KB, disparando la latencia y la memoria durante `BGSAVE`; sin overcommit, el `fork` puede fallar.",
        },
        { type: "h2", text: "AOF: un registro de cada escritura" },
        {
          type: "p",
          text: "Con AOF, Redis añade cada comando de escritura a un archivo. Al reiniciar, lo reproduce para reconstruir el estado. La clave es `appendfsync`, que decide cada cuánto se fuerza el volcado a disco:",
        },
        {
          type: "list",
          items: [
            "`always`: `fsync` en cada escritura. Máxima durabilidad, rendimiento muy inferior.",
            "`everysec` (recomendado): `fsync` una vez por segundo en un hilo aparte. Pierdes como máximo alrededor de un segundo de escrituras.",
            "`no`: delega en el sistema operativo (típicamente cada 30 s). Rápido, pero con más riesgo.",
          ],
        },
        {
          type: "p",
          text: "El AOF crece sin parar, así que Redis lo **reescribe** periódicamente (`BGREWRITEAOF`): genera en un proceso hijo la secuencia mínima de comandos que recrea el estado actual. Desde Redis 7, el AOF es **multiparte**: un archivo base (en formato RDB si `aof-use-rdb-preamble yes`) más archivos incrementales, descritos por un manifiesto dentro de `appenddirname`. Esto hace la reescritura más segura y barata.",
        },
        {
          type: "code",
          lang: "text",
          code: `appendonly yes
appenddirname "appendonlydir"
appendfsync everysec
auto-aof-rewrite-percentage 100   # reescribe cuando dobla su tamaño
auto-aof-rewrite-min-size 64mb
aof-use-rdb-preamble yes          # base en formato RDB: arranque más rápido`,
          caption: "Configuración de AOF recomendada",
        },
        { type: "h2", text: "¿Qué combinación elegir?" },
        {
          type: "list",
          items: [
            "**Caché pura reconstruible**: puedes desactivar la persistencia (`save \"\"`, `appendonly no`) o dejar solo RDB para arrancar con la caché caliente.",
            "**Datos importantes** (sesiones, colas, contadores de negocio): AOF con `everysec` más RDB para backups. Es la configuración por defecto de muchos servicios gestionados.",
            "**Durabilidad estricta**: Redis no es una base de datos transaccional con garantías ACID. Incluso con `always`, la replicación es asíncrona. Si no puedes perder ni una escritura, la fuente de verdad debe ser otra base de datos.",
          ],
        },
        { type: "h2", text: "Backups y restauración" },
        {
          type: "p",
          text: "Copia los archivos RDB fuera del servidor (almacenamiento de objetos) con una política de retención, y **prueba la restauración** periódicamente: arranca una instancia con el archivo y verifica `DBSIZE` y algunas claves. Puedes inspeccionar archivos dañados con `redis-check-rdb` y `redis-check-aof`. Un backup que nunca has restaurado es solo una esperanza.",
        },
        {
          type: "p",
          text: "Dos detalles operativos más. Primero, en servidores con réplicas es habitual desactivar la persistencia en el primario y activarla en una réplica, para que el `fork` no afecte a la latencia de escritura; pero entonces **nunca** dejes que el primario se reinicie automáticamente con el dataset vacío, porque las réplicas se sincronizarían con él y borrarían todo. Segundo, vigila `rdb_last_bgsave_status` y `aof_last_write_status` en `INFO persistence`: si el disco se llena, Redis deja de aceptar escrituras con `stop-writes-on-bgsave-error yes`, lo cual es preferible a perder datos en silencio.",
        },
      ],
      keyTakeaways: [
        "RDB genera instantáneas compactas mediante `fork` y copy-on-write; puede perder minutos de datos.",
        "AOF registra cada escritura; con `appendfsync everysec` pierdes como máximo ~1 segundo.",
        "Desactiva Transparent Huge Pages y habilita overcommit para que el `fork` sea seguro.",
        "Combina AOF y RDB para datos importantes y prueba la restauración de los backups.",
      ],
    },
    {
      slug: "redis-replicacion-sentinel-y-cluster",
      title: "Replicación, Sentinel y Redis Cluster",
      summary:
        "Diseña alta disponibilidad con réplicas asíncronas y Sentinel, y escala horizontalmente con Redis Cluster: hash slots, hash tags y redirecciones MOVED/ASK.",
      skillId: "redis",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Una sola instancia de Redis es un punto único de fallo y está limitada por la RAM de una máquina. La **replicación** da copias para lectura y failover; **Sentinel** automatiza el failover; **Redis Cluster** reparte los datos entre varios primarios para escalar escrituras y memoria.",
        },
        { type: "h2", text: "Replicación asíncrona" },
        {
          type: "p",
          text: "Una réplica se conecta a un primario con `REPLICAOF host port`. La primera vez recibe una sincronización completa (un RDB generado al vuelo) y después el flujo continuo de comandos. Si la conexión se corta brevemente, la réplica pide una **resincronización parcial** (`PSYNC`) usando el **replication backlog**, un buffer circular del primario. Si el corte supera lo que cabe en el backlog, toca sincronización completa, costosa en CPU y red.",
        },
        {
          type: "code",
          lang: "text",
          code: `# En la réplica
replicaof 10.0.0.10 6379
masterauth <password-o-usuario-de-replicacion>
replica-read-only yes

# En el primario
repl-backlog-size 256mb
min-replicas-to-write 1     # rechaza escrituras si no hay réplicas sanas
min-replicas-max-lag 10`,
          caption: "Configuración básica de replicación",
        },
        {
          type: "callout",
          tone: "warning",
          text: "La replicación es **asíncrona**: el primario confirma la escritura al cliente antes de que llegue a la réplica. Si el primario cae y se promueve una réplica, las últimas escrituras pueden perderse. `WAIT 1 100` bloquea hasta que al menos una réplica confirme o pasen 100 ms, lo que reduce esa ventana, pero no convierte a Redis en un sistema de consenso fuerte.",
        },
        {
          type: "p",
          text: "Leer de réplicas descarga al primario, pero acepta **lecturas obsoletas**: una réplica puede ir unos milisegundos (o segundos, bajo carga) por detrás. No leas de una réplica justo después de escribir si necesitas ver tu propia escritura.",
        },
        { type: "h2", text: "Sentinel: failover automático" },
        {
          type: "p",
          text: "Sentinel es un proceso que vigila primarios y réplicas. Cuando un número de sentinels igual al **quorum** considera caído al primario, eligen entre ellos un líder que promueve la mejor réplica y reconfigura las demás. Los clientes no se conectan a una IP fija, sino que preguntan a los sentinels por la dirección del primario actual.",
        },
        {
          type: "code",
          lang: "text",
          code: `# sentinel.conf (en 3 máquinas distintas)
sentinel monitor app-cache 10.0.0.10 6379 2   # quorum 2
sentinel down-after-milliseconds app-cache 5000
sentinel failover-timeout app-cache 60000
sentinel parallel-syncs app-cache 1`,
          caption: "Tres sentinels con quorum 2",
        },
        {
          type: "list",
          items: [
            "Despliega **al menos tres** sentinels en zonas de fallo independientes; con dos, una partición de red impide alcanzar la mayoría.",
            "Sentinel no escala escrituras ni memoria: sigue habiendo un solo primario.",
            "Prueba el failover en un entorno de staging (`SENTINEL FAILOVER app-cache`) y verifica que tu cliente se reconecta.",
          ],
        },
        { type: "h2", text: "Redis Cluster: sharding con hash slots" },
        {
          type: "p",
          text: "Redis Cluster divide el espacio de claves en **16 384 hash slots**. Cada clave pertenece al slot `CRC16(clave) mod 16384`, y cada primario es dueño de un rango de slots, con sus propias réplicas. No hay proxy: el cliente conoce el mapa de slots y envía cada comando al nodo correcto.",
        },
        {
          type: "list",
          items: [
            "Si envías un comando al nodo equivocado, responde `MOVED 3999 10.0.0.12:6379` y el cliente actualiza su mapa.",
            "Durante una migración de slot, un nodo puede responder `ASK`: el cliente reintenta en el nodo destino solo esa vez, precedido de `ASKING`.",
            "Los comandos multiclave (`MGET`, `SINTER`, transacciones, scripts) solo funcionan si todas las claves están en el **mismo slot**; si no, falla con `CROSSSLOT`.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `# Hash tags: solo se hashea lo que está entre { }
SET {user:42}:profile "..."
SET {user:42}:cart "..."
MGET {user:42}:profile {user:42}:cart   # OK: mismo slot

CLUSTER KEYSLOT {user:42}:cart          # muestra el slot
redis-cli --cluster create 10.0.0.1:6379 10.0.0.2:6379 10.0.0.3:6379 \\
  10.0.0.4:6379 10.0.0.5:6379 10.0.0.6:6379 --cluster-replicas 1`,
          caption: "Hash tags y creación de un clúster de 3 primarios con 3 réplicas",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Los hash tags son una herramienta, no un hábito: si pones `{app}` en todas las claves, todas caen en el mismo slot y pierdes el reparto. Agrupa por la entidad que necesitas operar junta (un usuario, un pedido), no por la aplicación.",
        },
        { type: "h2", text: "¿Cuál necesitas?" },
        {
          type: "p",
          text: "Si tu dataset cabe holgadamente en una máquina y el throughput de un primario te basta (cientos de miles de operaciones por segundo), primario + réplicas + Sentinel, o un servicio gestionado equivalente, es más simple. Pasa a Cluster cuando necesites más memoria o más escrituras de las que da un nodo, y asume sus restricciones de diseño: claves multiclave con hash tags, una única base de datos (la 0) y clientes con soporte de clúster.",
        },
      ],
      keyTakeaways: [
        "La replicación es asíncrona: un failover puede perder las últimas escrituras confirmadas.",
        "Sentinel automatiza el failover con quorum; despliega al menos tres en zonas distintas.",
        "Redis Cluster reparte 16 384 hash slots entre primarios y redirige con `MOVED` y `ASK`.",
        "Las operaciones multiclave en Cluster requieren el mismo slot; usa hash tags por entidad.",
      ],
    },
    {
      slug: "redis-rate-limiting-y-locks-distribuidos",
      title: "Rate limiting y locks distribuidos",
      summary:
        "Implementa rate limiters de ventana fija, deslizante y token bucket, y locks distribuidos seguros con tokens, TTL y fencing, conociendo sus límites.",
      skillId: "redis",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Dos problemas de coordinación aparecen en casi cualquier sistema distribuido: limitar cuántas peticiones hace un cliente y garantizar que solo un proceso ejecute cierta tarea a la vez. Redis es una opción popular para ambos porque es rápido, compartido y atómico. Pero los detalles importan muchísimo.",
        },
        { type: "h2", text: "Ventana fija: INCR + EXPIRE" },
        {
          type: "code",
          lang: "lua",
          code: `-- KEYS[1] = rl:{api-key}:<minuto actual>, ARGV[1] = límite, ARGV[2] = ventana en s
local n = redis.call("INCR", KEYS[1])
if n == 1 then
  redis.call("EXPIRE", KEYS[1], ARGV[2])
end
if n > tonumber(ARGV[1]) then
  return 0
end
return 1`,
          caption: "Ventana fija atómica en Lua",
        },
        {
          type: "p",
          text: "Es barato (una clave por cliente y ventana) pero tiene un problema de bordes: con un límite de 100 por minuto, un cliente puede hacer 100 peticiones a las 12:00:59 y otras 100 a las 12:01:00, es decir, 200 en un segundo. Hacer `INCR` y `EXPIRE` en dos llamadas separadas desde la aplicación también es un bug: si el proceso muere entre ambas, la clave queda sin TTL y el cliente bloqueado para siempre.",
        },
        { type: "h2", text: "Ventana deslizante con sorted sets" },
        {
          type: "p",
          text: "El log deslizante guarda el timestamp de cada petición en un sorted set. En cada petición se borran las entradas más antiguas que la ventana, se cuentan las restantes y, si hay hueco, se añade la nueva. Es exacto, pero usa memoria proporcional al límite.",
        },
        {
          type: "code",
          lang: "lua",
          code: `-- KEYS[1] = rl:sliding:{user:42}; ARGV: now_ms, window_ms, limit, request_id
local now, window, limit = tonumber(ARGV[1]), tonumber(ARGV[2]), tonumber(ARGV[3])
redis.call("ZREMRANGEBYSCORE", KEYS[1], "-inf", now - window)
if redis.call("ZCARD", KEYS[1]) >= limit then
  return 0
end
redis.call("ZADD", KEYS[1], now, ARGV[4])
redis.call("PEXPIRE", KEYS[1], window)
return 1`,
          caption: "Rate limiter de ventana deslizante",
        },
        {
          type: "p",
          text: "Una alternativa más barata es la **ventana deslizante aproximada**: dos contadores de ventana fija (la actual y la anterior) y una media ponderada según cuánto de la ventana actual ha transcurrido. Y el **token bucket** permite ráfagas controladas: guardas en un hash los tokens disponibles y el último instante de recarga, y en cada petición recargas proporcionalmente al tiempo transcurrido. Todos deben ejecutarse en un script para ser atómicos.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Pasa el tiempo como argumento desde la aplicación o usa `redis.call('TIME')` dentro del script, pero sé coherente: si cada servidor de aplicación usa su reloj y hay desfase, la ventana se deforma. Usar `TIME` del propio Redis da una única fuente de tiempo.",
        },
        { type: "h2", text: "Locks distribuidos: la versión correcta" },
        {
          type: "code",
          lang: "bash",
          code: `# Adquirir: valor único por cliente, solo si no existe, con TTL
SET lock:invoice:981 "c1f3-9a77-token" NX PX 30000

# Liberar: SOLO si el valor sigue siendo tu token (script atómico)
EVAL "if redis.call('GET', KEYS[1]) == ARGV[1] then return redis.call('DEL', KEYS[1]) else return 0 end" 1 lock:invoice:981 c1f3-9a77-token`,
          caption: "Adquirir y liberar un lock de forma segura",
        },
        {
          type: "list",
          items: [
            "**El token único** evita borrar el lock de otro: si tu proceso tardó más que el TTL, el lock expiró y otro lo adquirió; un `DEL` ciego le quitaría el lock.",
            "**El TTL** evita bloqueos eternos si el dueño muere. Elige un valor mayor que la duración esperada de la tarea, y renuévalo periódicamente (con otro script que compare el token) si la tarea es larga.",
            "**`NX` y `PX` en el mismo `SET`** hacen la adquisición atómica. El viejo patrón `SETNX` + `EXPIRE` tiene la misma carrera que el rate limiter.",
          ],
        },
        { type: "h2", text: "Los límites: pausas, failover y fencing" },
        {
          type: "p",
          text: "Un lock basado en TTL no puede garantizar exclusión mutua absoluta. Si tu proceso sufre una pausa larga de GC o de red, el lock expira, otro proceso lo adquiere y, al despertar, el primero sigue escribiendo creyendo que lo tiene. Además, como la replicación es asíncrona, un failover puede promover una réplica que nunca recibió tu lock.",
        },
        {
          type: "p",
          text: "El algoritmo **Redlock** (adquirir en la mayoría de N instancias independientes) mitiga el problema del failover, pero sigue dependiendo de supuestos de tiempo, y su seguridad ha sido muy debatida. Si el lock protege **corrección** (no solo eficiencia), usa **fencing tokens**: un número creciente (`INCR lock:invoice:981:fence`) entregado con el lock, que el recurso protegido verifica para rechazar escrituras con un token antiguo. O usa un sistema de consenso como etcd o ZooKeeper, o una restricción de la base de datos.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Regla práctica: un lock de Redis es excelente para **eficiencia** (evitar que dos workers hagan el mismo trabajo caro). Para **corrección** (dos escrituras simultáneas corrompen datos), combínalo con fencing o con garantías transaccionales del almacenamiento final.",
        },
      ],
      keyTakeaways: [
        "Implementa los rate limiters en scripts para que leer, decidir y escribir sea atómico.",
        "La ventana fija es barata pero permite ráfagas de hasta el doble en los bordes; la deslizante es exacta.",
        "Adquiere locks con `SET clave token NX PX` y libéralos solo si el token coincide.",
        "Un lock con TTL no garantiza exclusión ante pausas o failover; usa fencing tokens si protege corrección.",
      ],
    },

    // ───────────────────────────── EN PRODUCCIÓN ─────────────────────────────
    {
      slug: "redis-optimizacion-de-memoria-y-observabilidad",
      title: "Optimización de memoria y observabilidad",
      summary:
        "Mide la memoria de Redis, aprovecha las codificaciones compactas, detecta big keys y hot keys y monitorea latencia, fragmentación y comandos lentos.",
      skillId: "redis",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "En Redis, memoria es dinero y latencia. Un dataset que crece sin control termina en evicciones inesperadas, errores OOM o un `fork` que tumba el servidor. Esta lección te da las herramientas para medir, encontrar los culpables y reducir el consumo.",
        },
        { type: "h2", text: "Medir antes de optimizar" },
        {
          type: "code",
          lang: "bash",
          code: `INFO memory
# used_memory_human:3.12G        memoria asignada por Redis
# used_memory_rss_human:3.80G    memoria que ve el sistema operativo
# mem_fragmentation_ratio:1.22
# maxmemory_human:4.00G

MEMORY USAGE user:42            # bytes que ocupa una clave (con overhead)
OBJECT ENCODING user:42         # "listpack" o "hashtable"
MEMORY DOCTOR                   # diagnóstico en lenguaje natural

redis-cli --bigkeys             # mayor clave por tipo (muestreo con SCAN)
redis-cli --memkeys             # claves que más memoria ocupan
redis-cli --hotkeys             # requiere política LFU`,
          caption: "Herramientas de diagnóstico de memoria",
        },
        {
          type: "p",
          text: "Un `mem_fragmentation_ratio` muy por encima de 1,5 indica fragmentación: el asignador (jemalloc) reserva más memoria de la que usa realmente. La **desfragmentación activa** (`activedefrag yes`) la recupera en segundo plano. Un ratio por debajo de 1 es peor: significa que el sistema está usando swap, y la latencia se dispara.",
        },
        { type: "h2", text: "Codificaciones compactas" },
        {
          type: "p",
          text: "Redis guarda las colecciones pequeñas en codificaciones compactas y las convierte a estructuras completas cuando superan ciertos umbrales. Un hash con 50 campos cortos en `listpack` puede ocupar diez veces menos que en `hashtable`.",
        },
        {
          type: "code",
          lang: "text",
          code: `hash-max-listpack-entries 128
hash-max-listpack-value 64
zset-max-listpack-entries 128
zset-max-listpack-value 64
set-max-intset-entries 512      # sets de solo enteros
set-max-listpack-entries 128
list-max-listpack-size -2       # nodos de quicklist de hasta 8 KB`,
          caption: "Umbrales de codificación compacta (valores por defecto en Redis 7+)",
        },
        {
          type: "list",
          items: [
            "**Agrupa claves pequeñas en hashes**: en lugar de un millón de strings `flag:user:N`, guarda `flags:bucket:<N/100>` con el campo `N`. Cada clave tiene un overhead fijo de decenas de bytes que así se amortiza.",
            "**Serializa de forma compacta**: nombres de campo cortos en JSON, o formatos binarios como MessagePack para objetos grandes.",
            "**Pon TTL a todo lo que sea temporal** y recorta streams y listas.",
            "**Usa la estructura adecuada**: HyperLogLog en lugar de sets para contar únicos; bitmaps para flags por id entero.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Borrar una **big key** con `DEL` (un set de 5 millones de miembros, por ejemplo) bloquea el hilo principal mientras libera la memoria. Usa `UNLINK`, que libera en un hilo de fondo, y activa `lazyfree-lazy-user-del yes` para que `DEL` se comporte igual. Mejor aún: no crees big keys; parte las colecciones por rangos o por hash.",
        },
        { type: "h2", text: "Latencia y comandos lentos" },
        {
          type: "code",
          lang: "bash",
          code: `CONFIG SET slowlog-log-slower-than 10000   # registra comandos de más de 10 ms
SLOWLOG GET 10
LATENCY DOCTOR
redis-cli --latency-history -i 5           # latencia de ida y vuelta cada 5 s
INFO commandstats                          # llamadas y tiempo medio por comando
CLIENT LIST                                # clientes, buffers y último comando`,
          caption: "Encontrar el origen de la latencia",
        },
        {
          type: "p",
          text: "Las causas típicas de latencia son: comandos O(N) sobre colecciones grandes (`HGETALL`, `SMEMBERS`, `LRANGE 0 -1`), scripts Lua largos, `fork` de persistencia con mucha memoria, swap, y saturación de red por valores enormes. El slowlog mide solo el tiempo de ejecución, no la espera en cola, así que combínalo con métricas del cliente.",
        },
        { type: "h2", text: "Métricas que debes vigilar" },
        {
          type: "list",
          items: [
            "`used_memory` frente a `maxmemory`, y `evicted_keys` por segundo.",
            "`instantaneous_ops_per_sec` y el ratio de aciertos: `keyspace_hits / (keyspace_hits + keyspace_misses)`.",
            "`connected_clients`, `blocked_clients` y `rejected_connections`.",
            "`master_link_status` y `master_repl_offset` frente al offset de las réplicas (lag de replicación).",
            "`rdb_last_bgsave_status`, `aof_last_write_status` y `latest_fork_usec`.",
          ],
        },
        {
          type: "p",
          text: "Expón estas métricas con `redis_exporter` para Prometheus o con el agente de tu proveedor, y define alertas sobre tendencias, no solo umbrales: una memoria que crece un 5 % diario sin TTL es un incidente anunciado.",
        },
        { type: "h2", text: "Hot keys y buffers de clientes" },
        {
          type: "p",
          text: "Una **hot key** es una clave que recibe una fracción desproporcionada del tráfico, como la configuración global o el producto estrella de una oferta. En un clúster, todo ese tráfico cae en un único nodo, que se satura mientras los demás están ociosos. Las soluciones habituales son una caché local de pocos segundos en la aplicación, replicar la clave en varias copias (`config:global:1` a `config:global:8`) y leer una al azar, o servir las lecturas desde réplicas. Revisa también la memoria de los **buffers de clientes** en `CLIENT LIST` (`omem`): un suscriptor lento o un `MONITOR` olvidado puede consumir gigas que no aparecen en el dataset.",
        },
      ],
      keyTakeaways: [
        "Mide con `INFO memory`, `MEMORY USAGE`, `--bigkeys` y `--memkeys` antes de optimizar.",
        "Las colecciones pequeñas usan `listpack` o `intset`; agrupar claves en hashes ahorra overhead.",
        "Borra big keys con `UNLINK` y evita crearlas partiendo colecciones grandes.",
        "Vigila evicciones, ratio de aciertos, fragmentación, slowlog y lag de replicación.",
      ],
    },
    {
      slug: "redis-seguridad-acl-tls-y-modo-protegido",
      title: "Seguridad: ACLs, TLS y modo protegido",
      summary:
        "Protege Redis en producción: red privada, modo protegido, usuarios ACL con mínimo privilegio, TLS y los errores de configuración que provocan brechas.",
      skillId: "redis",
      level: "avanzado",
      minutes: 16,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Redis fue diseñado para ejecutarse en redes de confianza. Un Redis expuesto a internet sin autenticación es encontrado por escáneres en minutos y usado para robar datos, borrarlos, minar criptomonedas o escribir claves SSH en el servidor mediante `CONFIG SET dir`. La seguridad de Redis empieza por la red y continúa con autenticación, autorización y cifrado.",
        },
        { type: "h2", text: "Capa 1: la red" },
        {
          type: "list",
          items: [
            "Nunca expongas el puerto 6379 a internet. Coloca Redis en una subred privada y permite el acceso solo desde los servidores de aplicación (security groups, NetworkPolicies de Kubernetes, firewall).",
            "Usa `bind` para escuchar solo en interfaces privadas: `bind 10.0.0.10 127.0.0.1`.",
            "Mantén `protected-mode yes`: si no hay `bind` explícito ni contraseña configurada, Redis solo acepta conexiones desde loopback.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un error recurrente en contenedores es arrancar con `--protected-mode no` y publicar el puerto con `-p 6379:6379` en un host con IP pública, \"porque si no, no conectaba\". Así nació una buena parte de las instancias comprometidas. La solución es configurar autenticación y redes privadas, no desactivar la protección.",
        },
        { type: "h2", text: "Capa 2: autenticación y ACLs" },
        {
          type: "p",
          text: "Desde Redis 6, las **ACLs** permiten crear usuarios con contraseña y permisos sobre comandos, categorías de comandos, patrones de claves y canales de Pub/Sub. `requirepass` sigue existiendo, pero solo establece la contraseña del usuario `default`. El principio es el de siempre: mínimo privilegio, un usuario por servicio.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Usuario de la API: solo lectura/escritura en sus claves, sin comandos peligrosos
ACL SETUSER api-orders on >S3cr3t-largo-y-aleatorio ~orders:* ~cache:orders:* &orders-events +@read +@write -@dangerous

# Usuario de métricas: solo comandos de inspección
ACL SETUSER metrics on >otra-clave ~* +info +ping +slowlog|get +latency|latest

# Deshabilitar el usuario por defecto sin contraseña
ACL SETUSER default off

ACL LIST
ACL WHOAMI
ACL LOG              # intentos denegados: útil para depurar permisos
ACL SAVE             # persiste en el archivo aclfile`,
          caption: "Usuarios ACL con mínimo privilegio",
        },
        {
          type: "list",
          items: [
            "`~patrón` limita claves; `%R~` y `%W~` separan lectura y escritura (Redis 7).",
            "`&canal` limita canales de Pub/Sub; por defecto, en Redis 7 los usuarios nuevos no tienen acceso a ninguno.",
            "`+@categoria` y `-@categoria` permiten o niegan grupos como `@dangerous`, `@admin`, `@keyspace` o `@scripting`. Lista las categorías con `ACL CAT`.",
            "Guarda las ACLs en un `aclfile` gestionado por tu herramienta de configuración, no editando a mano en producción.",
            "`rename-command` era la forma antigua de \"esconder\" comandos como `FLUSHALL` o `CONFIG`; hoy las ACLs son la herramienta correcta.",
          ],
        },
        { type: "h2", text: "Capa 3: cifrado con TLS" },
        {
          type: "p",
          text: "Sin TLS, contraseñas y datos viajan en claro. Desde Redis 6 puedes habilitar TLS para clientes, replicación y bus del clúster. En servicios gestionados suele bastar con activarlo en la consola y usar el esquema `rediss://` en la URL del cliente.",
        },
        {
          type: "code",
          lang: "text",
          code: `port 0                     # desactiva el puerto en claro
tls-port 6379
tls-cert-file /etc/redis/tls/redis.crt
tls-key-file /etc/redis/tls/redis.key
tls-ca-cert-file /etc/redis/tls/ca.crt
tls-auth-clients optional  # "yes" exige certificado de cliente (mTLS)
tls-replication yes
tls-cluster yes
tls-protocols "TLSv1.2 TLSv1.3"`,
          caption: "redis.conf con TLS para clientes, réplicas y clúster",
        },
        { type: "h2", text: "Otras prácticas imprescindibles" },
        {
          type: "list",
          items: [
            "**Actualiza**: varias vulnerabilidades críticas recientes afectaron al intérprete Lua embebido. Si no usas scripting, niega `@scripting` a los usuarios que no lo necesiten.",
            "**No ejecutes Redis como root** y limita los directorios donde puede escribir.",
            "**Gestiona secretos** con un vault o el gestor de secretos de tu nube, y rota contraseñas: un usuario ACL admite varias contraseñas a la vez, lo que permite rotación sin corte.",
            "**No guardes datos sensibles sin necesidad**: tokens y datos personales en una caché también están sujetos a tus obligaciones de protección de datos. Ponles TTL corto.",
            "**Audita**: revisa `ACL LOG` y alerta sobre autenticaciones fallidas repetidas.",
          ],
        },
        { type: "h2", text: "Conectarse de forma segura desde la aplicación" },
        {
          type: "code",
          lang: "javascript",
          code: `import { createClient } from "redis";

const redis = createClient({
  url: "rediss://redis.internal:6379",      // rediss:// = TLS
  username: "api-orders",
  password: process.env.REDIS_PASSWORD,      // desde el gestor de secretos
  socket: { tls: true, servername: "redis.internal" },
});
await redis.connect();`,
          caption: "Cliente con TLS y usuario ACL dedicado",
        },
        {
          type: "p",
          text: "Nunca escribas la contraseña en el código ni en la imagen del contenedor, y verifica el certificado del servidor en lugar de desactivar la validación con opciones como `rejectUnauthorized: false`, que anula la protección de TLS frente a ataques de intermediario.",
        },
      ],
      keyTakeaways: [
        "Redis nunca debe ser accesible desde internet: red privada, `bind` y `protected-mode yes`.",
        "Crea un usuario ACL por servicio con claves, canales y comandos mínimos, y desactiva `default`.",
        "Activa TLS para clientes, replicación y clúster, y usa `rediss://` en los clientes.",
        "Mantén Redis actualizado y niega `@dangerous` y `@scripting` a quien no los necesite.",
      ],
    },
  ],
};

export default track;
