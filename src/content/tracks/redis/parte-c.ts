import type { Lesson } from "../../types";

/** Redis (formato guiado) — Mensajería y coordinación, y Redis en producción. Plan: docs/curriculum/redis.md */
const lessons: Lesson[] = [
  {
    slug: "redis-streams-y-consumer-groups",
    title: "Streams: colas que no pierden mensajes",
    summary: "Arma una cola fiable con streams y consumer groups: agrega mensajes, repártelos entre workers, confírmalos con XACK y rescata los pendientes.",
    skillId: "redis",
    level: "intermedio",
    minutes: 9,
    module: "Operaciones atómicas y mensajería",
    objective: "armar una cola fiable con streams y consumer groups: leer, confirmar y rescatar mensajes de un worker caído.",
    blocks: [
      {
        type: "p",
        text: "Cada pedido de tu tienda tiene que facturarse. Tres workers se reparten el trabajo. Si uno se reinicia en medio de una factura, ese pedido no puede perderse ni facturarse dos veces por error. Con Pub/Sub se perdería; con una lista y `BLPOP`, también.",
      },
      {
        type: "term",
        term: "Stream",
        definition: "un registro de mensajes en Redis donde cada uno se agrega al final con un id ordenado por tiempo, y queda guardado hasta que lo recortes.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un stream es como el libro de pedidos de una cocina: cada comanda se anota en orden con su hora, y los cocineros se reparten las comandas. Cuando terminan un plato, lo tachan. Si un cocinero se va a mitad de turno, sus comandas sin tachar siguen ahí para que otro las tome.",
      },
      { type: "h2", text: "Escribir y leer un stream" },
      {
        type: "code",
        lang: "bash",
        code: `XADD orders MAXLEN ~ 100000 * order_id 981 total 59.90
# "1765800000000-0"   <- id: milisegundos-secuencia
XLEN orders                                   # cuántos mensajes hay
XRANGE orders - + COUNT 10                    # los 10 más antiguos
XREAD COUNT 10 BLOCK 5000 STREAMS orders $    # espera mensajes nuevos`,
        caption: "Agregar y leer de un stream con tamaño acotado",
      },
      {
        type: "p",
        text: "`XADD` agrega un mensaje con pares campo-valor; el `*` le pide a Redis que genere el id. `MAXLEN ~ 100000` recorta para guardar unos 100.000 mensajes: el `~` deja que el recorte sea aproximado, mucho más barato. Sin recorte, el stream crece hasta llenar la memoria.",
      },
      { type: "h2", text: "Consumer groups: repartir y confirmar" },
      {
        type: "term",
        term: "Consumer group",
        definition: "un grupo de workers que se reparten los mensajes de un stream: cada mensaje se entrega a uno solo del grupo.",
      },
      {
        type: "term",
        term: "Confirmación (ACK)",
        definition: "el aviso del worker a Redis de que terminó un mensaje. Hasta que llega, Redis lo anota como pendiente.",
      },
      {
        type: "diagram",
        caption: "El mensaje queda pendiente desde que se entrega hasta que el worker lo confirma con XACK.",
        layout: "flow",
        nodes: [
          { label: "XADD", sub: "la tienda agrega el pedido" },
          { label: "Stream orders" },
          { label: "Grupo billing", sub: "entrega a un worker" },
          { label: "Pendiente", sub: "hasta confirmar", highlight: true },
          { label: "XACK", sub: "el worker terminó" },
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `XGROUP CREATE orders billing $ MKSTREAM      # crea el grupo (y el stream si no existe)

# Cada worker lee con su nombre; ">" = mensajes nunca entregados al grupo
XREADGROUP GROUP billing worker-1 COUNT 10 BLOCK 5000 STREAMS orders >

XACK orders billing 1765800000000-0            # terminado
XPENDING orders billing - + 10                 # pendientes: de quién y desde cuándo
XAUTOCLAIM orders billing worker-2 60000 0-0 COUNT 10   # rescata los de +60 s`,
        caption: "Ciclo de vida de un mensaje en un consumer group",
      },
      {
        type: "p",
        text: "El worker lee con `XREADGROUP`, procesa y confirma con `XACK`. Si se cae antes de confirmar, el mensaje queda pendiente a su nombre. `XAUTOCLAIM` le pasa a otro worker los mensajes que llevan demasiado tiempo pendientes. Al arrancar, cada worker lee primero sus propios pendientes usando `0` en lugar de `>`.",
      },
      {
        type: "check",
        question: "El worker-1 lee un pedido con `XREADGROUP` y se cae antes de hacer `XACK`. ¿Qué pasa con ese pedido?",
        options: [
          "Se pierde, igual que con `BLPOP`: el mensaje ya salió del stream al leerlo.",
          "Queda pendiente a nombre de worker-1, y otro worker puede rescatarlo con `XAUTOCLAIM`.",
          "Redis lo vuelve a entregar al instante y automáticamente a todos los workers del grupo.",
        ],
        answer: 1,
        explanation: "Esa es la gran diferencia con listas y Pub/Sub: el mensaje entregado no desaparece hasta que alguien lo confirma. Un proceso periódico con `XAUTOCLAIM` reparte lo que quedó colgado.",
      },
      { type: "h2", text: "Al menos una vez: procesa sin duplicar" },
      {
        type: "term",
        term: "Idempotente",
        definition: "una operación que puedes repetir sin cambiar el resultado: hacerla dos veces deja todo igual que hacerla una.",
      },
      {
        type: "p",
        text: "Si un worker factura el pedido y se cae justo antes del `XACK`, otro lo va a rescatar y procesar de nuevo. Los streams garantizan que cada mensaje se procesa **al menos una vez**, no exactamente una vez. Tu procesamiento tiene que ser idempotente: por ejemplo, antes de facturar, revisa si ese `order_id` ya tiene factura.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un mensaje que falla siempre (un pedido con datos rotos) se va a rescatar y reintentar para siempre. `XPENDING` muestra cuántas veces se entregó cada mensaje: si pasa de un límite, guárdalo en un stream aparte de «mensajes fallidos» para revisarlo a mano, y confírmalo en el original.",
      },
      {
        type: "compare",
        caption: "¿Cuál usar para mensajes?",
        columns: ["Si se cae el consumidor", "Bueno para"],
        rows: [
          { label: "Pub/Sub", values: ["Pierde lo publicado mientras no estaba", "Avisos en tiempo real"] },
          { label: "Lista + BLPOP", values: ["Pierde el trabajo que tenía en la mano", "Colas simples, un solo consumidor"] },
          { label: "Stream + grupo", values: ["El mensaje queda pendiente y se rescata", "Trabajos que no pueden perderse"] },
          { label: "Kafka", values: ["Igual que stream, con retención larga en disco", "Volúmenes enormes o meses de historial"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu worker de emails procesa el mensaje «enviar bienvenida a user:42» y se cae antes del `XACK`. Otro worker lo rescata. ¿Cómo evitas que el usuario reciba dos emails?",
        answer: "Haz el envío idempotente: antes de mandar, ejecuta `SET email:bienvenida:user:42 enviado NX EX 86400`. Si responde `OK`, envías; si responde nulo, ya se envió y solo confirmas con `XACK`. Así un reintento no duplica el email.",
      },
      {
        type: "check",
        question: "Tienes dos sistemas que deben recibir **todos** los pedidos: facturación y analítica. ¿Cómo lo armas con streams?",
        options: [
          "Un solo consumer group con un worker de cada sistema, para que los dos lean a la vez cada uno de los mensajes.",
          "Dos consumer groups sobre el mismo stream: cada grupo recibe todos los mensajes y los reparte entre sus workers.",
          "Dos streams y que la tienda escriba cada pedido en ambos, uno por sistema.",
        ],
        answer: 1,
        explanation: "Dentro de un grupo, cada mensaje va a un solo worker; entre grupos distintos, cada grupo ve todos los mensajes. Así facturación y analítica avanzan a su ritmo sobre los mismos datos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con contadores, sorted sets y scripts ya tienes todo para resolver un problema clásico: frenar a quien hace demasiadas peticiones a tu API.",
      },
    ],
    keyTakeaways: [
      "Un stream guarda mensajes en orden con id de tiempo; recórtalo con `MAXLEN ~`.",
      "Un consumer group reparte mensajes entre workers y los deja pendientes hasta el `XACK`.",
      "`XAUTOCLAIM` rescata mensajes de workers caídos.",
      "La entrega es al menos una vez: tu procesamiento debe ser idempotente.",
    ],
    practice: ["redis-comandos-streams-consumer-group"],
  },
  {
    slug: "redis-rate-limiting",
    title: "Rate limiting: frenar a quien pide demasiado",
    summary: "Implementa límites de peticiones con ventana fija y ventana deslizante en scripts Lua atómicos, y elige el algoritmo según el caso.",
    skillId: "redis",
    level: "intermedio",
    minutes: 8,
    module: "Operaciones atómicas y mensajería",
    objective: "implementar un límite de peticiones de ventana fija y de ventana deslizante, y elegir entre ellos.",
    blocks: [
      {
        type: "p",
        text: "Tu pantalla de login recibe 50.000 intentos por minuto desde la misma IP: alguien prueba contraseñas al azar. O un cliente de tu API pública manda tantas peticiones que deja sin servicio al resto. Necesitas una regla: «máximo 100 peticiones por minuto por cliente».",
      },
      {
        type: "term",
        term: "Rate limiting",
        definition: "limitar cuántas peticiones puede hacer un cliente en un período de tiempo. Si se pasa, recibe un error (en HTTP, el código 429) hasta que pueda volver a intentar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el límite de extracciones de un cajero automático: «hasta 3 por día». No importa cuántas veces lo intentes; pasada la cuarta, el cajero dice que no hasta que cambie el período. Redis sirve porque todos los servidores de tu app consultan el mismo contador.",
      },
      { type: "h2", text: "Ventana fija: un contador por minuto" },
      {
        type: "term",
        term: "Ventana",
        definition: "el período en que se cuentan las peticiones. En ventana fija es un bloque del reloj (de 12:00 a 12:01); en deslizante, «los últimos 60 segundos».",
      },
      {
        type: "code",
        lang: "lua",
        code: `-- KEYS[1] = rl:{ip:200.1.2.3}:202612151200 (cliente + minuto actual)
-- ARGV[1] = límite   ARGV[2] = duración de la ventana en segundos
local n = redis.call("INCR", KEYS[1])
if n == 1 then
  redis.call("EXPIRE", KEYS[1], ARGV[2])
end
if n > tonumber(ARGV[1]) then
  return 0   -- rechazar
end
return 1     -- permitir`,
        caption: "Ventana fija atómica en Lua",
      },
      {
        type: "p",
        text: "La clave incluye el minuto actual, así que cada minuto empieza un contador nuevo. La primera petición pone el vencimiento para que la clave se borre sola. Es muy barato: una clave pequeña por cliente y por minuto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Hacer `INCR` y después `EXPIRE` como dos llamadas separadas desde tu app es un bug clásico: si el proceso se cae entre las dos, la clave queda sin vencimiento y ese cliente queda bloqueado para siempre. Por eso van juntos dentro del script.",
      },
      {
        type: "check",
        question: "Con ventana fija de 100 por minuto, un cliente hace 100 peticiones a las 12:00:59 y otras 100 a las 12:01:00. ¿Qué pasa?",
        options: [
          "Se rechazan las segundas 100, porque la ventana fija recuerda las peticiones del minuto anterior.",
          "Se permiten todas: son dos minutos distintos, aunque fueron 200 peticiones en un segundo.",
          "Se rechazan todas, porque fueron 200 peticiones en un segundo.",
        ],
        answer: 1,
        explanation: "Es el punto débil de la ventana fija: en el borde entre dos ventanas un cliente puede hacer el doble del límite en muy poco tiempo. Si eso es un problema, usa la ventana deslizante.",
      },
      { type: "h2", text: "Ventana deslizante con un sorted set" },
      {
        type: "p",
        text: "La ventana deslizante cuenta siempre «los últimos 60 segundos», sin bordes. Guardas cada petición en un sorted set con su hora como score. En cada petición nueva borras las que quedaron fuera de la ventana, cuentas las que quedan y, si hay lugar, agregas la nueva.",
      },
      {
        type: "code",
        lang: "lua",
        code: `-- KEYS[1] = rl:sliding:{user:42}   ARGV: ahora_ms, ventana_ms, límite, id_petición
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
        text: "Es exacto, pero guarda una entrada por petición: con un límite de 10.000 por hora, son hasta 10.000 elementos por cliente. Cada petición necesita un id único, para que dos peticiones del mismo milisegundo no se pisen dentro del set.",
      },
      {
        type: "compare",
        caption: "Tres algoritmos comunes",
        columns: ["Precisión", "Memoria por cliente"],
        rows: [
          { label: "Ventana fija", values: ["Permite el doble en los bordes", "Un contador"] },
          { label: "Ventana deslizante (sorted set)", values: ["Exacta", "Una entrada por petición"] },
          { label: "Token bucket (hash)", values: ["Permite ráfagas controladas", "Dos campos: fichas y última recarga"] },
        ],
      },
      {
        type: "p",
        text: "El token bucket guarda una cantidad de «fichas» que se recargan con el tiempo; cada petición gasta una. Permite ráfagas cortas sin pasarse del promedio. Los tres comparten una regla: van en un script, para que leer, decidir y escribir sea atómico.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Cuidado con los relojes. Si cada servidor de tu app manda su propia hora y están desfasados, la ventana se deforma. Puedes usar `redis.call(\"TIME\")` dentro del script para que la hora venga siempre de Redis.",
      },
      {
        type: "try",
        prompt: "Para cada caso elige algoritmo: (1) login: máximo 5 intentos por minuto por usuario, sin trampas en los bordes; (2) API pública: 1.000 peticiones por minuto por cliente, con millones de clientes.",
        answer: "(1) Ventana deslizante: el límite es chico (5 entradas por usuario) y quieres que sea exacto. (2) Ventana fija o token bucket: con millones de clientes y límites altos, guardar cada petición ocuparía demasiada memoria, y un pequeño exceso en los bordes es aceptable.",
      },
      {
        type: "check",
        question: "Tu API corre en 8 servidores. Un compañero propone contar las peticiones en una variable en memoria de cada servidor, sin Redis. ¿Qué problema tiene?",
        options: [
          "Ninguno: es más rápido y cada servidor aplica el límite completo por su cuenta.",
          "Cada servidor cuenta solo lo que le llega: un cliente repartido entre los 8 podría hacer 8 veces el límite.",
          "Las variables en memoria no pueden contar números grandes y se desbordan cuando hay mucho tráfico.",
        ],
        answer: 1,
        explanation: "El balanceador reparte las peticiones entre servidores, así que cada uno ve una parte. Redis da un contador compartido y atómico que todos consultan, y por eso es la herramienta habitual para esto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Limitar peticiones es una forma de coordinar. La otra gran necesidad es asegurarte de que solo un proceso haga cierta tarea a la vez: los locks distribuidos.",
      },
    ],
    keyTakeaways: [
      "Rate limiting limita cuántas peticiones hace cada cliente por período; Redis da un contador compartido.",
      "La ventana fija es barata pero permite el doble en los bordes; la deslizante es exacta pero usa más memoria.",
      "`INCR` y `EXPIRE` van juntos en un script, nunca en dos llamadas separadas.",
      "Usa una sola fuente de tiempo, por ejemplo `TIME` de Redis.",
    ],
    practice: ["redis-rate-limiter-ventana-deslizante"],
  },
  {
    slug: "redis-locks-distribuidos",
    title: "Locks distribuidos sin sorpresas",
    summary: "Adquiere un lock con SET NX PX y un token único, libéralo solo si es tuyo y entiende cuándo un lock de Redis no garantiza exclusión.",
    skillId: "redis",
    level: "avanzado",
    minutes: 8,
    module: "Operaciones atómicas y mensajería",
    objective: "adquirir y liberar un lock de forma segura y explicar cuándo un lock de Redis no alcanza.",
    blocks: [
      {
        type: "p",
        text: "Tu app tiene una tarea que genera las facturas del mes y corre en tres servidores, por si alguno se cae. El primer día del mes, los tres la ejecutan a la vez y cada cliente recibe tres facturas. Necesitas que solo uno la ejecute.",
      },
      {
        type: "term",
        term: "Lock distribuido",
        definition: "una marca compartida que dice «esta tarea ya la está haciendo alguien»: el proceso que la consigue trabaja y los demás esperan o se van.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es la llave de un baño compartido colgada en la recepción: quien la tiene puede entrar; los demás esperan. Con un detalle: esta llave vuelve sola a la recepción pasado un tiempo, por si alguien se la lleva a su casa por error.",
      },
      { type: "h2", text: "La versión correcta" },
      {
        type: "code",
        lang: "bash",
        code: `# Adquirir: valor único, solo si no existe, con vencimiento
SET lock:invoices:2026-12 "c1f3-9a77" NX PX 30000

# Liberar: borrar SOLO si el valor sigue siendo mi token (atómico)
EVAL "if redis.call('GET', KEYS[1]) == ARGV[1] then return redis.call('DEL', KEYS[1]) else return 0 end" 1 lock:invoices:2026-12 c1f3-9a77`,
        caption: "Adquirir y liberar un lock de forma segura",
      },
      {
        type: "term",
        term: "Token del lock",
        definition: "un valor al azar y único (por ejemplo, un UUID) que cada proceso guarda como valor del lock para poder demostrar que es suyo.",
      },
      {
        type: "list",
        items: [
          "**`NX` y `PX` en el mismo `SET`**: tomar el lock y ponerle vencimiento es un solo paso atómico.",
          "**El vencimiento** evita un lock eterno si el dueño se cae. Elige un tiempo mayor que lo que dura la tarea.",
          "**El token** evita borrar el lock de otro, como verás en el caso de abajo.",
        ],
      },
      {
        type: "check",
        question: "El proceso A toma el lock por 30 s, pero su tarea tarda 40 s. A los 30 s el lock vence y lo toma B. A los 40 s, A termina y hace `DEL lock:invoices` sin revisar nada. ¿Qué pasó?",
        options: [
          "Nada grave: A liberó su lock y B sigue con el suyo, que es otra clave.",
          "A borró el lock de B: ahora un tercer proceso puede entrar mientras B sigue trabajando.",
          "Nada, porque Redis impide que A borre una clave que creó otro proceso con otra conexión.",
        ],
        answer: 1,
        explanation: "Redis no sabe quién creó una clave. Por eso la liberación compara el token antes de borrar: A vería que el valor ya no es el suyo y no borraría nada. Y por eso el vencimiento debe ser holgado o renovarse mientras la tarea sigue.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Las versiones recientes traen comandos para «borrar solo si el valor coincide» sin escribir un script: `DELEX ... IFEQ` en Redis 8.4 y `DELIFEQ` en Valkey. El script de arriba funciona en todas las versiones, así que es una opción segura si no controlas cuál usas.",
      },
      { type: "h2", text: "Los límites: pausas y fallas" },
      {
        type: "p",
        text: "Un lock con vencimiento no puede garantizar exclusión absoluta. Si tu proceso se congela 40 segundos (una pausa larga del recolector de basura, una red lenta), el lock vence, otro lo toma y, al despertar, el primero sigue trabajando convencido de que todavía es el dueño.",
      },
      {
        type: "diagram",
        caption: "Una pausa larga deja a dos procesos creyendo que tienen el lock.",
        layout: "flow",
        nodes: [
          { label: "A toma el lock", sub: "30 s" },
          { label: "A se congela", sub: "40 s sin avanzar", highlight: true },
          { label: "El lock vence" },
          { label: "B toma el lock" },
          { label: "A despierta", sub: "y sigue escribiendo", highlight: true },
        ],
      },
      {
        type: "term",
        term: "Fencing token",
        definition: "un número que crece cada vez que alguien toma el lock. El recurso protegido rechaza a quien llega con un número más viejo que el último que vio.",
      },
      {
        type: "p",
        text: "Con un fencing token, al tomar el lock haces `INCR lock:invoices:fence` y le pasas ese número a la base de datos con cada escritura. Si A despierta con el 7 y B ya escribió con el 8, la base de datos rechaza a A. Además, como la copia de Redis a sus réplicas no es instantánea, una falla del servidor puede perder un lock recién tomado.",
      },
      {
        type: "compare",
        caption: "¿Para qué alcanza un lock de Redis?",
        columns: ["Lock de Redis solo", "Lock + fencing u otra garantía"],
        rows: [
          { label: "Objetivo", values: ["Eficiencia: no hacer dos veces un trabajo caro", "Corrección: dos escrituras juntas corrompen datos"] },
          { label: "Si falla de vez en cuando", values: ["Se repite un trabajo; molesta, no rompe", "Datos dañados o cobros dobles"] },
          { label: "Ejemplo", values: ["Regenerar un reporte", "Facturar, mover dinero"] },
        ],
      },
      {
        type: "try",
        prompt: "Para las facturas del mes, ¿qué agregarías además del lock para que, aunque dos procesos corran a la vez por una pausa, ningún cliente reciba dos facturas?",
        answer: "Una garantía en la base de datos: por ejemplo, una restricción única sobre (cliente, mes) en la tabla de facturas, o un fencing token verificado al escribir. Así, aunque el lock falle, la segunda factura se rechaza. El lock queda para ahorrar trabajo, no como única defensa.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Existe un algoritmo llamado Redlock, que toma el lock en varias instancias de Redis independientes. Reduce el problema de las fallas, pero su seguridad es muy discutida porque sigue dependiendo de supuestos de tiempo. Si necesitas garantías fuertes, usa fencing, restricciones de la base de datos o un sistema de consenso como etcd.",
      },
      {
        type: "check",
        question: "Un proceso usa `SETNX lock:x 1` y después, en otra llamada, `EXPIRE lock:x 30`. ¿Qué riesgo tiene?",
        options: [
          "Ninguno: es lo mismo que `SET ... NX PX`, solo que repartido en dos comandos más fáciles de leer.",
          "Si el proceso se cae entre las dos llamadas, el lock queda sin vencimiento y nadie más puede tomarlo.",
          "Que `SETNX` no existe en Redis y la primera llamada falla siempre con un error.",
        ],
        answer: 1,
        explanation: "Es la misma carrera que viste con el rate limiter: dos pasos separados pueden quedar a medias. `SET clave token NX PX 30000` hace todo en un solo comando atómico.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes usar Redis para casi todo lo que se le pide en un equipo. Ahora toca que sobreviva en producción, empezando por lo más básico: que un reinicio no borre tus datos.",
      },
    ],
    keyTakeaways: [
      "Toma el lock con `SET clave token NX PX` en un solo comando.",
      "Libéralo solo si el valor sigue siendo tu token, con un script o `DELEX ... IFEQ`.",
      "Un lock con vencimiento puede fallar ante pausas largas o caídas del servidor.",
      "Para operaciones que no pueden duplicarse, suma fencing tokens o una restricción en la base de datos.",
    ],
  },

  // ───────────── En producción ─────────────
  {
    slug: "redis-persistencia-snapshots-y-aof",
    title: "Persistencia: que un reinicio no borre todo",
    summary: "Compara snapshots RDB y AOF, configura fsync, prepara el servidor para el fork y planea backups que de verdad se puedan restaurar.",
    skillId: "redis",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "elegir entre RDB, AOF o ambos según cuántos datos puedes perder, y planear backups que funcionen.",
    blocks: [
      {
        type: "p",
        text: "Un sábado reinician el servidor de Redis para actualizar el sistema operativo. Al volver, las sesiones de todos los usuarios y la cola de pedidos pendientes desaparecieron. Redis guarda en RAM, y la RAM se borra al apagar. Salvo que le pidas que guarde copias en disco.",
      },
      {
        type: "term",
        term: "Persistencia",
        definition: "que los datos sobrevivan a un reinicio porque se guardaron también en disco.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Redis tiene dos formas de recordar. Una es sacar una foto de todo cada tanto (RDB): rápida de mirar, pero pierdes lo que pasó después de la última foto. La otra es llevar un diario donde anota cada cambio (AOF): pierdes muy poco, pero el diario es más largo de leer.",
      },
      { type: "h2", text: "RDB: fotos periódicas" },
      {
        type: "p",
        text: "Un archivo RDB es una copia comprimida de todos los datos en un momento. Para generarla, Redis crea un proceso hijo que escribe la foto mientras el original sigue atendiendo. Es compacto, ideal para backups y para arrancar rápido.",
      },
      {
        type: "code",
        lang: "text",
        code: `# redis.conf
save 3600 1 300 100 60 10000   # foto si hubo 1 cambio en 1 h, 100 en 5 min o 10000 en 1 min
dbfilename dump.rdb
dir /data
stop-writes-on-bgsave-error yes  # si la foto falla, deja de aceptar escrituras`,
        caption: "Configuración de snapshots RDB",
      },
      {
        type: "check",
        question: "Tu Redis saca una foto RDB cada 5 minutos. El servidor se apaga de golpe 4 minutos después de la última. ¿Qué pierdes?",
        options: [
          "Nada, porque RDB guarda cada cambio apenas ocurre.",
          "Unos 4 minutos de cambios: todo lo escrito desde la última foto.",
          "Todos los datos, porque el archivo RDB queda corrupto tras el apagón.",
        ],
        answer: 1,
        explanation: "Al reiniciar, Redis carga la última foto. Lo que pasó entre esa foto y el apagón no estaba en ningún archivo. Si eso es demasiado, necesitas AOF.",
      },
      { type: "h2", text: "AOF: un diario de cada cambio" },
      {
        type: "term",
        term: "fsync",
        definition: "la orden que obliga al sistema operativo a escribir de verdad en el disco lo que tenía guardado en memoria para escribir después.",
      },
      {
        type: "p",
        text: "Con AOF, Redis agrega cada escritura a un archivo y, al reiniciar, la repite para reconstruir el estado. La opción clave es `appendfsync`: `always` fuerza el disco en cada escritura (muy lento), `everysec` una vez por segundo y `no` deja que el sistema decida.",
      },
      {
        type: "code",
        lang: "text",
        code: `appendonly yes
appendfsync everysec              # pierdes como máximo ~1 segundo
auto-aof-rewrite-percentage 100   # compacta el archivo cuando duplica su tamaño
auto-aof-rewrite-min-size 64mb
aof-use-rdb-preamble yes          # base en formato RDB: arranca más rápido`,
        caption: "Configuración de AOF recomendada",
      },
      {
        type: "p",
        text: "El diario crece sin parar, así que Redis lo reescribe cada tanto con la mínima secuencia de cambios que recrea el estado actual. Desde Redis 7 el AOF se guarda en varias partes (una base y archivos incrementales), lo que hace esa reescritura más segura.",
      },
      {
        type: "compare",
        caption: "¿Qué combinación elegir?",
        columns: ["Configuración", "Por qué"],
        rows: [
          { label: "Caché que se reconstruye", values: ["Sin persistencia, o solo RDB", "Perderla solo cuesta recalcular; RDB permite arrancar con la caché llena"] },
          { label: "Sesiones, colas, contadores", values: ["AOF `everysec` + RDB", "Pierdes un segundo como máximo y tienes fotos para backup"] },
          { label: "Datos que no pueden perderse", values: ["No solo en Redis", "La fuente de verdad debe ser una base de datos transaccional"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Para crear la foto, Redis duplica su proceso. Si el servidor no está preparado, eso puede fallar o disparar la memoria. En Linux, la documentación de Redis recomienda desactivar Transparent Huge Pages y poner `vm.overcommit_memory = 1`. En un servicio gestionado, esto ya viene resuelto.",
      },
      { type: "h2", text: "Backups que funcionan" },
      {
        type: "p",
        text: "Copia los archivos RDB fuera del servidor, por ejemplo a un almacenamiento de objetos, y guarda varios días. Y lo más importante: **prueba restaurarlos**. Levanta un Redis con el archivo y revisa con `DBSIZE` y algunas claves que esté todo. Un backup que nunca restauraste es solo una esperanza.",
      },
      {
        type: "try",
        prompt: "En tu Redis local, guarda algunas claves, ejecuta `BGSAVE` y después `LASTSAVE`. Luego reinicia el contenedor con `docker restart redis`. ¿Siguen tus claves? ¿Por qué?",
        answer: "Sí: `BGSAVE` generó el archivo RDB dentro del contenedor y Redis lo cargó al reiniciar. Ojo: si borras el contenedor (`docker rm`) sin un volumen para `/data`, el archivo se va con él. En producción, los datos de Redis van en un volumen o disco persistente.",
      },
      {
        type: "check",
        question: "Tu Redis guarda la cola de pedidos pendientes y el negocio acepta perder como mucho un par de segundos ante un apagón. ¿Qué configuras?",
        options: [
          "Solo RDB cada hora, que guarda una foto completa.",
          "AOF con `appendfsync everysec`, más RDB para backups.",
          "AOF con `appendfsync always`, la única opción que no pierde nada.",
        ],
        answer: 1,
        explanation: "`everysec` limita la pérdida a alrededor de un segundo con buen rendimiento. `always` es mucho más lento y no hace falta para ese requisito. RDB cada hora podría perder una hora de pedidos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La persistencia te protege de un reinicio, pero no de que el servidor muera y tarde horas en volver. Para eso necesitas copias en otras máquinas: réplicas.",
      },
    ],
    keyTakeaways: [
      "RDB saca fotos periódicas: compactas, pero pierdes lo posterior a la última.",
      "AOF anota cada cambio; con `appendfsync everysec` pierdes como mucho un segundo.",
      "Para datos importantes combina AOF y RDB; para una caché, puede alcanzar con nada o RDB.",
      "Guarda backups fuera del servidor y prueba restaurarlos.",
    ],
  },
  {
    slug: "redis-alta-disponibilidad-y-cluster",
    title: "Réplicas, Sentinel y Cluster",
    summary: "Mantén Redis en pie con réplicas y Sentinel, y reparte datos entre servidores con Redis Cluster: hash slots, hash tags y sus límites.",
    skillId: "redis",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "decidir si un proyecto necesita réplicas con Sentinel o Redis Cluster, y diseñar claves que funcionen en un clúster.",
    blocks: [
      {
        type: "p",
        text: "Tu Redis vive en un solo servidor. Si esa máquina muere, la app se queda sin sesiones y sin caché hasta que alguien levante otra. Y meses después aparece el otro problema: los datos ya no entran en la memoria de una sola máquina.",
      },
      {
        type: "term",
        term: "Réplica",
        definition: "un servidor de Redis que recibe una copia continua de todo lo que se escribe en el principal y puede reemplazarlo si falla.",
      },
      {
        type: "term",
        term: "Failover",
        definition: "el cambio automático (o manual) que convierte a una réplica en el nuevo servidor principal cuando el anterior se cae.",
      },
      { type: "h2", text: "Réplicas: copias que siguen al principal" },
      {
        type: "p",
        text: "Una réplica se conecta al principal, recibe primero una copia completa y después cada cambio. Puedes leer de ella para repartir carga. Pero la copia es **asíncrona**: el principal le dice «listo» a tu app antes de que el cambio llegue a la réplica.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Consecuencia de la copia asíncrona: si el principal muere justo después de confirmar una escritura, la réplica que lo reemplaza puede no tenerla. Y una réplica puede ir unos milisegundos atrás: si escribes y enseguida lees de una réplica, quizá no veas tu propio cambio.",
      },
      { type: "h2", text: "Sentinel: el que decide el failover" },
      {
        type: "p",
        text: "Sentinel es un proceso aparte que vigila al principal. Cuando varios sentinels coinciden en que se cayó, eligen la mejor réplica, la promueven a principal y avisan a los clientes de la nueva dirección. Tu app no se conecta a una IP fija: le pregunta a Sentinel quién es el principal.",
      },
      {
        type: "code",
        lang: "text",
        code: `# sentinel.conf (en 3 máquinas distintas)
sentinel monitor app-cache 10.0.0.10 6379 2   # 2 sentinels deben coincidir
sentinel down-after-milliseconds app-cache 5000
sentinel failover-timeout app-cache 60000`,
        caption: "Tres sentinels que necesitan acuerdo de dos",
      },
      {
        type: "check",
        question: "Tu equipo instala un solo Sentinel para ahorrar. ¿Qué problema tiene?",
        options: [
          "Ninguno: uno alcanza para vigilar al principal y, si cae, promover una réplica en pocos segundos.",
          "Si cae su máquina, nadie decide el failover; y si pierde la red, puede dar por muerto a un principal sano.",
          "Que Sentinel necesita como mínimo diez instancias para poder arrancar.",
        ],
        answer: 1,
        explanation: "Por eso se usan al menos tres sentinels en lugares distintos: el failover solo ocurre si una mayoría coincide. Con uno solo, Sentinel se vuelve otro punto único de falla.",
      },
      { type: "h2", text: "Redis Cluster: repartir los datos" },
      {
        type: "term",
        term: "Hash slot",
        definition: "cada uno de los 16.384 casilleros en que Redis Cluster divide las claves. Cada clave cae en un casillero según su nombre, y cada servidor principal es dueño de un rango.",
      },
      {
        type: "diagram",
        caption: "Cada principal es dueño de una parte de los 16.384 slots y tiene su propia réplica.",
        layout: "nested",
        root: {
          label: "Redis Cluster",
          sub: "16.384 hash slots",
          children: [
            { label: "Principal A", sub: "slots 0–5460", children: [{ label: "Réplica A" }] },
            { label: "Principal B", sub: "slots 5461–10922", highlight: true, children: [{ label: "Réplica B" }] },
            { label: "Principal C", sub: "slots 10923–16383", children: [{ label: "Réplica C" }] },
          ],
        },
      },
      {
        type: "p",
        text: "El cliente conoce el mapa de slots y manda cada comando al servidor correcto. Si se equivoca, el servidor responde `MOVED` con la dirección buena. La gran restricción: un comando con varias claves (`MGET`, una transacción, un script) solo funciona si todas caen en el mismo slot; si no, falla con `CROSSSLOT`.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Hash tags: solo se usa lo que está entre { } para elegir el slot
SET {user:42}:profile "..."
SET {user:42}:cart "..."
MGET {user:42}:profile {user:42}:cart   # OK: mismo slot
CLUSTER KEYSLOT {user:42}:cart          # muestra el número de slot`,
        caption: "Hash tags para mantener juntas las claves de un usuario",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Agrupa con hash tags por la entidad que operas junta (un usuario, un pedido), no por la app entera. Si pones `{tienda}` en todas las claves, todas caen en el mismo slot y un solo servidor carga con todo.",
      },
      {
        type: "compare",
        caption: "¿Qué necesitas?",
        columns: ["Principal + réplicas + Sentinel", "Redis Cluster"],
        rows: [
          { label: "Resuelve", values: ["Que una caída no te deje sin Redis", "Más memoria y escrituras que un servidor"] },
          { label: "Límite de datos", values: ["La RAM de una máquina", "La suma de varias máquinas"] },
          { label: "Restricciones", values: ["Casi ninguna", "Multiclave solo en el mismo slot; clientes con soporte de clúster"] },
          { label: "Cuándo", values: ["La mayoría de los proyectos", "Cuando un servidor ya no alcanza"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu script Lua reserva stock con las claves `stock:sku-1` y `sales:sku-1`. Al pasar a Redis Cluster falla con `CROSSSLOT`. ¿Cómo lo arreglas?",
        answer: "Renombra las claves con un hash tag común para que caigan en el mismo slot: `{sku-1}:stock` y `{sku-1}:sales`. Así el script puede tocar las dos. Agrupas por producto, que es la entidad que operas junta.",
      },
      {
        type: "check",
        question: "Tu Redis usa 6 GB, el servidor tiene 32 GB y la carga es moderada. Tu prioridad es que una caída no deje a la app sin Redis. ¿Qué eliges?",
        options: [
          "Redis Cluster con 6 servidores, para repartir los 6 GB entre varias máquinas distintas.",
          "Un principal con réplicas y Sentinel, o el equivalente de un servicio gestionado.",
          "Un solo servidor más grande, con el doble de memoria y discos más rápidos.",
        ],
        answer: 1,
        explanation: "Los datos entran de sobra en una máquina, así que no necesitas repartir. Lo que necesitas es failover, y eso lo dan las réplicas con Sentinel, con menos restricciones que un clúster. Un servidor más grande sigue siendo un punto único de falla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con varias máquinas de Redis en la red, crece también la superficie de ataque. La próxima lección es sobre algo que no se negocia: la seguridad.",
      },
    ],
    keyTakeaways: [
      "Las réplicas copian al principal de forma asíncrona: un failover puede perder lo último.",
      "Sentinel detecta caídas y promueve una réplica; usa al menos tres en lugares distintos.",
      "Redis Cluster reparte 16.384 hash slots entre varios principales.",
      "En un clúster, los comandos multiclave requieren el mismo slot: usa hash tags por entidad.",
    ],
  },
  {
    slug: "redis-seguridad-red-acl-y-tls",
    title: "Seguridad: red, usuarios y TLS",
    summary: "Protege Redis en producción con red privada y modo protegido, un usuario ACL por servicio con mínimo privilegio y TLS desde tu app.",
    skillId: "redis",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "proteger un Redis con red privada, un usuario ACL por servicio y TLS, y conectar tu app de forma segura.",
    blocks: [
      {
        type: "p",
        text: "Alguien del equipo levanta Redis en un servidor con IP pública y desactiva la protección «porque si no, no conectaba». Unas horas después, los datos desaparecieron y el servidor está minando criptomonedas. Hay programas que recorren internet buscando justamente eso: Redis abiertos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Proteger Redis es como proteger una casa con capas: la casa no da a la calle (red privada), la puerta tiene llave y cada persona tiene la suya con acceso solo a sus cuartos (usuarios ACL), y las cartas viajan en sobre cerrado (TLS).",
      },
      {
        type: "diagram",
        caption: "Tres capas: si una falla, las otras siguen protegiendo.",
        layout: "flow",
        nodes: [
          { label: "1. Red privada", sub: "nadie de afuera llega" },
          { label: "2. Usuarios ACL", sub: "quién puede hacer qué", highlight: true },
          { label: "3. TLS", sub: "nadie lee en el camino" },
        ],
      },
      { type: "h2", text: "Capa 1: que no se vea desde internet" },
      {
        type: "list",
        items: [
          "Nunca expongas el puerto 6379 a internet. Pon Redis en una red privada y deja entrar solo a tus servidores de aplicación.",
          "Usa `bind` para escuchar solo en direcciones internas, por ejemplo `bind 10.0.0.10 127.0.0.1`.",
          "Mantén `protected-mode yes`: sin `bind` ni contraseña configurados, Redis solo acepta conexiones locales.",
        ],
      },
      {
        type: "term",
        term: "Modo protegido",
        definition: "una opción de Redis que, si no configuraste ni direcciones ni contraseña, rechaza cualquier conexión que no venga de la misma máquina.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El error que más instancias comprometidas generó: arrancar con `--protected-mode no` y publicar el puerto con `-p 6379:6379` en un servidor con IP pública. Si no conecta, la solución es configurar usuarios y redes privadas, nunca apagar la protección.",
      },
      { type: "h2", text: "Capa 2: un usuario por servicio" },
      {
        type: "term",
        term: "ACL",
        definition: "lista de control de acceso: los usuarios de Redis, cada uno con contraseña y permisos sobre qué comandos, qué claves y qué canales puede usar.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# La API de pedidos: solo sus claves, sin comandos peligrosos
ACL SETUSER api-orders on >clave-larga-y-aleatoria ~orders:* ~cache:orders:* +@read +@write -@dangerous

# El sistema de métricas: solo comandos de inspección
ACL SETUSER metrics on >otra-clave-larga +info +ping +slowlog|get

ACL SETUSER default off     # apaga el usuario por defecto
ACL LOG                     # intentos rechazados: útil para depurar permisos`,
        caption: "Usuarios ACL con mínimo privilegio",
      },
      {
        type: "p",
        text: "`~orders:*` limita las claves a las que empiezan con `orders:`. `+@read` y `+@write` permiten grupos de comandos; `-@dangerous` niega los peligrosos, como `FLUSHALL` o `CONFIG`. Así, si roban la contraseña de la API de pedidos, no pueden borrar todo Redis ni leer las sesiones.",
      },
      {
        type: "check",
        question: "Tres servicios comparten Redis y usan el mismo usuario con todos los permisos. Un atacante consigue la contraseña del servicio de notificaciones. ¿Qué puede hacer?",
        options: [
          "Solo leer las notificaciones, porque es la contraseña de ese servicio.",
          "Todo: leer sesiones, borrar la cola de pedidos o cambiar la configuración.",
          "Nada, porque Redis detecta que la conexión viene de otro servicio y la rechaza de entrada.",
        ],
        answer: 1,
        explanation: "Con un usuario compartido y sin límites, una contraseña robada abre todo. Un usuario por servicio, con sus prefijos de claves y sin comandos peligrosos, limita el daño a lo de ese servicio.",
      },
      { type: "h2", text: "Capa 3: TLS y la conexión desde tu app" },
      {
        type: "p",
        text: "Sin TLS, las contraseñas y los datos viajan legibles por la red. En servicios gestionados suele bastar con activarlo y usar `rediss://` (con dos «s») en la dirección. La contraseña llega en una variable de entorno, que tu plataforma carga desde su gestor de secretos.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `import { createClient } from "redis";

const redis = createClient({
  url: process.env.REDIS_URL,              // rediss://redis.internal:6379 (TLS)
  username: "api-orders",                  // su propio usuario ACL
  password: process.env.REDIS_PASSWORD,    // nunca escrita en el código
});
redis.on("error", (err) => console.error("Redis:", err));
await redis.connect();`,
        caption: "Cliente con TLS y usuario ACL dedicado",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si el certificado da error, no lo «arregles» desactivando la validación con opciones como `rejectUnauthorized: false`: eso anula la protección de TLS. Configura el certificado de la autoridad correcta (`ca`) en las opciones del socket.",
      },
      {
        type: "check",
        question: "Tu app corre en la misma red privada que Redis. Un compañero dice: «como la red es privada, no hace falta TLS ni contraseña». ¿Qué le respondes?",
        options: [
          "Que tiene razón: si la red es privada, nadie de afuera puede llegar a Redis, así que alcanza.",
          "Que la red es solo una capa: si un servidor vecino cae en malas manos, sin usuarios ni TLS el atacante llega a Redis.",
          "Que TLS y contraseña solo sirven si Redis está expuesto en internet, no dentro de una red privada como esta.",
        ],
        answer: 1,
        explanation: "Las capas existen porque cualquiera puede fallar: una regla de red mal puesta o un servidor vecino comprometido. Con usuarios ACL y TLS, quien llegue a la red todavía necesita una contraseña y no puede leer el tráfico.",
      },
      {
        type: "try",
        prompt: "En tu Redis local, crea un usuario `lector` que solo pueda hacer `GET` sobre claves `public:*`. Conéctate con `redis-cli --user lector --pass ...` y prueba un `SET`. ¿Qué responde?",
        answer: "Con `ACL SETUSER lector on >clave ~public:* +get` el usuario solo puede leer esas claves. Un `SET` responde `NOPERM`, y `ACL LOG` (desde un usuario administrador) muestra el intento rechazado con el usuario, el comando y la clave.",
      },
      {
        type: "list",
        items: [
          "**Actualiza Redis**: varias fallas graves recientes estaban en el intérprete de Lua. Niega `@scripting` a quien no use scripts.",
          "**No guardes datos sensibles sin necesidad** y ponles TTL corto: una caché también es responsabilidad tuya.",
          "**Rota contraseñas**: un usuario ACL acepta dos contraseñas a la vez, así cambias sin cortar el servicio.",
        ],
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un Redis seguro todavía puede volverse lento o llenarse. En la próxima lección aprendes a medir su memoria y su latencia, y a encontrar las claves que causan problemas.",
      },
    ],
    keyTakeaways: [
      "Redis nunca debe verse desde internet: red privada, `bind` y `protected-mode yes`.",
      "Crea un usuario ACL por servicio, con sus claves y sin `@dangerous`, y apaga `default`.",
      "Usa TLS (`rediss://`) y lee la contraseña de variables de entorno o un gestor de secretos.",
      "Mantén Redis actualizado y nunca desactives la validación de certificados.",
    ],
  },
  {
    slug: "redis-memoria-y-observabilidad",
    title: "Rendimiento: memoria, latencia y métricas",
    summary: "Mide la memoria de Redis, encuentra big keys y hot keys, detecta comandos lentos con el slowlog y elige las métricas que debes vigilar.",
    skillId: "redis",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "encontrar big keys, hot keys y comandos lentos, y elegir las métricas que conviene vigilar.",
    blocks: [
      {
        type: "p",
        text: "Desde hace una semana, tu API tiene picos de lentitud de medio segundo, siempre a la misma hora. Redis no se cayó y la CPU del servidor parece normal. ¿Cómo encuentras al culpable dentro de Redis, sin adivinar?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un médico: antes de recetar, mide. Temperatura, presión, análisis. En Redis, `INFO` es el chequeo general, `SLOWLOG` es el análisis específico y `--bigkeys` es la radiografía que muestra qué ocupa lugar.",
      },
      { type: "h2", text: "Medir la memoria" },
      {
        type: "code",
        lang: "bash",
        code: `INFO memory
# used_memory_human:3.12G        lo que usan tus datos
# used_memory_rss_human:3.80G    lo que ve el sistema operativo
# mem_fragmentation_ratio:1.22

MEMORY USAGE user:42             # bytes de una clave
OBJECT ENCODING user:42          # "listpack" (compacto) o "hashtable"
redis-cli --bigkeys              # la clave más grande de cada tipo
redis-cli --memkeys              # las que más memoria ocupan`,
        caption: "Herramientas de diagnóstico de memoria",
      },
      {
        type: "term",
        term: "Big key",
        definition: "una clave enorme, como un set con millones de elementos o un string de decenas de MB. Leerla, copiarla o borrarla frena a Redis.",
      },
      {
        type: "p",
        text: "Las herramientas `--bigkeys` y `--memkeys` recorren las claves con `SCAN`, así que no bloquean al servidor. Una big key es peligrosa porque cualquier operación completa sobre ella (leerla entera, borrarla) ocupa al único hilo de Redis mientras dura.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Borrar una big key con `DEL` congela a Redis mientras libera la memoria. Usa `UNLINK`, que la libera en segundo plano. Mejor aún: no crees big keys. Parte las colecciones grandes en varias claves, por ejemplo por día o por rango de ids.",
      },
      {
        type: "check",
        question: "`--bigkeys` muestra un set `online:users` con 8 millones de elementos, y tu código hace `SMEMBERS online:users` cada minuto. ¿Qué relación tiene con los picos de lentitud?",
        options: [
          "Ninguna: `SMEMBERS` es instantáneo, porque Redis guarda el set ya listo para enviar.",
          "Mucha: devolver 8 millones de elementos ocupa a Redis y todos los demás comandos esperan.",
          "Solo afecta si el set tiene TTL, porque Redis revisa el vencimiento de cada uno de los elementos.",
        ],
        answer: 1,
        explanation: "Un comando que recorre toda una colección grande bloquea el único hilo que ejecuta comandos. Cambia a `SCARD` si solo necesitas contar, a `SSCAN` para recorrer de a poco, o replantea la estructura.",
      },
      { type: "h2", text: "Comandos lentos y hot keys" },
      {
        type: "code",
        lang: "bash",
        code: `CONFIG SET slowlog-log-slower-than 10000   # anota comandos de más de 10 ms
SLOWLOG GET 10                             # los últimos 10 lentos, con su duración
LATENCY DOCTOR                             # diagnóstico en lenguaje natural
redis-cli --latency                        # latencia medida desde tu máquina
redis-cli --hotkeys                        # claves más pedidas (requiere política LFU)`,
        caption: "Encontrar el origen de la latencia",
      },
      {
        type: "term",
        term: "Slowlog",
        definition: "el registro de comandos que tardaron más de un umbral en ejecutarse dentro de Redis, con su duración y argumentos.",
      },
      {
        type: "term",
        term: "Hot key",
        definition: "una clave que recibe una parte desproporcionada del tráfico, como la configuración global o el producto estrella de una oferta.",
      },
      {
        type: "p",
        text: "En un clúster, una hot key satura un solo servidor mientras los demás descansan. Las soluciones habituales: una caché local de pocos segundos en la app, varias copias de la clave (`config:1` a `config:8`) leídas al azar, o leer desde réplicas.",
      },
      { type: "h2", text: "Las métricas que hay que vigilar" },
      {
        type: "compare",
        caption: "Qué mirar en INFO y qué significa",
        columns: ["Métrica", "Señal de alarma"],
        rows: [
          { label: "Memoria", values: ["`used_memory` frente a `maxmemory`", "Crece día a día sin bajar"] },
          { label: "Evicciones", values: ["`evicted_keys`", "Sube rápido en una caché"] },
          { label: "Aciertos de caché", values: ["`keyspace_hits` / (`hits` + `misses`)", "Cae de golpe"] },
          { label: "Clientes", values: ["`connected_clients`, `rejected_connections`", "Conexiones que crecen sin parar"] },
          { label: "Réplicas y disco", values: ["`master_link_status`, `rdb_last_bgsave_status`", "Enlace caído o foto fallida"] },
        ],
      },
      {
        type: "p",
        text: "No mires estas cifras a mano: expórtalas a tu sistema de monitoreo (por ejemplo, Prometheus con `redis_exporter`, o el panel de tu proveedor) y define alertas por tendencia. Una memoria que sube todos los días sin TTL es un incidente anunciado.",
      },
      {
        type: "try",
        prompt: "En tu Redis local crea una lista grande con un bucle en redis-cli o desde Node (100.000 elementos), y después ejecuta `redis-cli --bigkeys` y `MEMORY USAGE` sobre ella. ¿Qué codificación muestra `OBJECT ENCODING`?",
        answer: "`--bigkeys` la marcará como la lista más grande y `MEMORY USAGE` dará unos cuantos MB. `OBJECT ENCODING` mostrará `quicklist`: con pocos elementos chicos Redis usa `listpack`, una forma compacta, y al crecer pasa a una estructura más grande.",
      },
      {
        type: "check",
        question: "El porcentaje de aciertos de tu caché bajó del 95 % al 40 % justo después de un despliegue. La memoria y las evicciones están normales. ¿Qué revisas primero?",
        options: [
          "Agrandar Redis, para que entren más claves en la caché sin que ninguna se borre por falta de lugar.",
          "Si el despliegue cambió los nombres de las claves o el TTL que usa la app.",
          "Reiniciar Redis, para que las claves se vuelvan a cargar desde cero.",
        ],
        answer: 1,
        explanation: "Si no hay evicciones, la caché no se quedó chica. Un cambio de nombres (por ejemplo, una nueva versión en la clave) o un TTL mucho más corto hace que la app falle en encontrar lo que busca. Mira primero qué cambió.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Última lección: cómo testear el código que usa Redis, cómo desplegarlo y una lista de errores comunes para revisar antes de salir a producción.",
      },
    ],
    keyTakeaways: [
      "Mide con `INFO memory`, `MEMORY USAGE`, `--bigkeys` y `--memkeys` antes de optimizar.",
      "Las big keys bloquean a Redis: pártelas y bórralas con `UNLINK`.",
      "El slowlog muestra los comandos lentos; las hot keys se alivian con caché local o copias.",
      "Vigila memoria, evicciones, aciertos, clientes y réplicas con alertas por tendencia.",
    ],
  },
  {
    slug: "redis-testing-despliegue-y-errores-comunes",
    title: "Tests, despliegue y errores comunes",
    summary: "Testea tu código contra un Redis real con Testcontainers, elige entre servicio gestionado o propio y repasa los errores más comunes.",
    skillId: "redis",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "testear código que usa Redis contra un Redis real, elegir cómo desplegarlo y revisar una lista de errores típicos antes de salir a producción.",
    blocks: [
      {
        type: "p",
        text: "Tu rate limiter pasa todos los tests, pero en producción deja pasar el doble de peticiones. El problema: los tests usaban un objeto falso que imitaba a Redis, y ese objeto no tenía el mismo comportamiento con los vencimientos. Probaste tu imitación, no Redis.",
      },
      {
        type: "term",
        term: "Testcontainers",
        definition: "una librería que, desde tus tests, levanta un contenedor real (por ejemplo, de Redis) y lo elimina al terminar.",
      },
      { type: "h2", text: "Testear contra un Redis de verdad" },
      {
        type: "code",
        lang: "javascript",
        code: `import { RedisContainer } from "@testcontainers/redis";
import { createClient } from "redis";
import { beforeAll, afterAll, beforeEach, test, expect } from "vitest";
let container, redis;
beforeAll(async () => {
  container = await new RedisContainer("redis:8").start();
  redis = await createClient({ url: container.getConnectionUrl() }).connect();
});
afterAll(async () => { await redis.close(); await container.stop(); });
beforeEach(() => redis.flushAll());              // cada test arranca vacío
test("el limitador rechaza la petición 6", async () => {
  for (let i = 0; i < 5; i++) expect(await allow(redis, "user:1")).toBe(true);
  expect(await allow(redis, "user:1")).toBe(false);
});`,
        caption: "Un test con Vitest contra un Redis real en un contenedor",
      },
      {
        type: "p",
        text: "El contenedor se levanta una vez para todo el archivo y `flushAll` lo vacía antes de cada test, así ninguno depende de lo que dejó otro. `allow` es la función de rate limiting que estás probando. Usa la misma versión de Redis que en producción. Para lógica que depende del tiempo, pasa el «ahora» como argumento: así no tienes que esperar segundos reales.",
      },
      {
        type: "check",
        question: "Tu equipo quiere testear un script Lua de reserva de stock. ¿Qué enfoque da más confianza?",
        options: [
          "Un objeto falso en JavaScript que imita `GET` y `DECRBY`, así los tests no dependen de nada.",
          "Un Redis real en un contenedor, ejecutando el script tal cual corre en producción.",
          "Probarlo a mano una vez en producción, con datos reales, antes de cada despliegue.",
        ],
        answer: 1,
        explanation: "Un objeto falso no ejecuta Lua ni reproduce detalles como los tipos o los vencimientos. Un Redis real en un contenedor es rápido, desechable y se comporta igual que producción.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`FLUSHALL` borra todo. Úsalo solo contra el Redis de tus tests, nunca con la `REDIS_URL` de un entorno compartido. Una buena defensa: en producción, el usuario ACL de la app no tiene `@dangerous`, así que ese comando ni siquiera se permite.",
      },
      { type: "h2", text: "¿Gestionado o propio?" },
      {
        type: "term",
        term: "Servicio gestionado",
        definition: "un Redis que opera tu proveedor de nube: él instala, actualiza, hace backups y resuelve el failover. Tú pagas y lo usas.",
      },
      {
        type: "compare",
        caption: "Dos formas de tener Redis en producción",
        columns: ["Servicio gestionado", "Lo instalas tú"],
        rows: [
          { label: "Ejemplos", values: ["ElastiCache o MemoryDB (AWS), Memorystore (Google Cloud), Azure Managed Redis, Redis Cloud", "Redis o Valkey en tus servidores o en Kubernetes"] },
          { label: "Backups y failover", values: ["Incluidos, se configuran", "Los armas y pruebas tú"] },
          { label: "Costo", values: ["Más caro por GB", "Más barato en máquinas, más caro en horas de tu equipo"] },
          { label: "Control", values: ["Algunos comandos y opciones limitados", "Total"] },
        ],
      },
      {
        type: "p",
        text: "Para la mayoría de los equipos, el servicio gestionado es la opción sensata: la persistencia, las réplicas y las actualizaciones vienen resueltas. Varios proveedores ofrecen hoy Valkey además de Redis; los comandos que aprendiste funcionan igual. Revisa en tu proveedor las funciones más nuevas antes de usarlas.",
      },
      {
        type: "try",
        prompt: "Tu startup tiene un equipo de 3 personas, nadie es experto en infraestructura, y Redis guarda sesiones y una cola de trabajos. ¿Gestionado o propio? Justifica en una frase.",
        answer: "Gestionado: con un equipo chico, el tiempo de las personas es lo más caro. El proveedor resuelve backups, failover y actualizaciones de seguridad, y tú te ocupas de tu producto. Instalarlo tú tiene sentido cuando hay gente dedicada a operar infraestructura.",
      },
      { type: "h2", text: "Errores comunes antes de salir a producción" },
      {
        type: "list",
        items: [
          "Claves temporales sin TTL, o un `SET` que borró el vencimiento.",
          "`KEYS *`, `SMEMBERS` o `HGETALL` sobre colecciones enormes en el camino de cada petición.",
          "Un cliente nuevo por petición en lugar de uno compartido.",
          "Leer, calcular en la app y escribir, en vez de usar un comando atómico o un script.",
          "Caché y colas en el mismo Redis con una política de eviction que saca cualquier cosa.",
        ],
      },
      {
        type: "list",
        items: [
          "Redis expuesto a internet, sin ACL o con el usuario `default` activo.",
          "Pub/Sub usado como cola de trabajos que no pueden perderse.",
          "Un lock de Redis como única defensa de una operación de dinero.",
          "Backups que nunca se probaron restaurar.",
        ],
      },
      {
        type: "check",
        question: "En una revisión de código ves esto en el handler de cada petición: `const r = createClient(); await r.connect(); const keys = await r.keys(\"session:*\")`. ¿Cuántos errores de la lista hay?",
        options: [
          "Ninguno: es el uso habitual del cliente y de `KEYS`.",
          "Dos: un cliente nuevo por petición y `KEYS` en el camino de cada petición.",
          "Uno: solo falta el manejo de errores alrededor de `connect` y de `keys`.",
        ],
        answer: 1,
        explanation: "Crear y conectar un cliente en cada petición agota conexiones, y `KEYS session:*` recorre todas las claves y bloquea a Redis. Además falta el `on(\"error\")`. Lo correcto: un cliente compartido y una estructura (por ejemplo, un set de sesiones activas) en lugar de buscar por patrón.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes elegir estructuras, armar cachés, colas y límites, y operar Redis con cuidado. Haz los ejercicios de práctica y, si trabajas con IA, mira la ruta de RAG: Redis 8 también sirve como base de búsqueda vectorial.",
      },
    ],
    keyTakeaways: [
      "Testea contra un Redis real en un contenedor, con la misma versión que en producción.",
      "Vacía Redis antes de cada test y nunca uses `FLUSHALL` contra un entorno compartido.",
      "Para la mayoría de los equipos, un servicio gestionado es la opción sensata.",
      "Antes de salir a producción, repasa la lista de errores comunes: TTL, comandos lentos, clientes, atomicidad y seguridad.",
    ],
  },
];

export default lessons;
