import type { Lesson } from "../../types";

/** Redis (formato guiado) — Primeros pasos y tipos de datos. Plan: docs/curriculum/redis.md */
const lessons: Lesson[] = [
  // ───────────── Primeros pasos ─────────────
  {
    slug: "redis-que-es-y-por-que-es-rapido",
    title: "Qué es Redis y por qué es tan rápido",
    summary: "Entiende qué problema resuelve Redis con un caso real: una tienda online lenta, miles de visitas y una base de datos que no da abasto.",
    skillId: "redis",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve Redis, por qué responde tan rápido y para qué datos no conviene usarlo.",
    blocks: [
      {
        type: "p",
        text: "Imagina una tienda online en pleno día de ofertas. La página del producto estrella tarda casi un segundo en cargar, porque cada visita le pide los mismos datos a la base de datos: nombre, precio, stock, fotos. Mil personas mirando el mismo producto son mil consultas iguales.",
      },
      {
        type: "p",
        text: "La base de datos no es lenta por capricho: guarda todo en disco, revisa permisos, arma la respuesta. Lo que necesitas es un lugar donde dejar esa respuesta ya preparada, para entregarla en un instante a quien la pida después.",
      },
      {
        type: "term",
        term: "Memoria RAM",
        definition: "la memoria de trabajo de una computadora. Es muchísimo más rápida que el disco, pero se borra si la máquina se apaga.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una oficina. El disco es el archivo del sótano: guarda todo, pero bajar a buscar una carpeta lleva tiempo. La RAM es tu escritorio: lo que está ahí lo tomas al instante. Redis es un escritorio compartido por toda tu app. La analogía se rompe en un punto: si se corta la luz, el escritorio se vacía, salvo que Redis guarde copias en disco (lo verás en producción).",
      },
      { type: "h2", text: "Qué es Redis" },
      {
        type: "p",
        text: "Redis es un programa servidor que guarda datos en memoria RAM. Tu app se conecta a él por la red y le pide cosas: «guarda esto», «dame aquello». Cada dato se guarda bajo un nombre, que se llama **clave**.",
      },
      {
        type: "term",
        term: "Clave-valor",
        definition: "forma de guardar datos donde cada valor tiene un nombre único (la clave), como un casillero con etiqueta. Pides la etiqueta y te dan el contenido.",
      },
      {
        type: "p",
        text: "Lo que distingue a Redis de otros almacenes clave-valor es que el valor no es solo texto. Puede ser una lista, un conjunto, un ranking ordenado o un contador, y Redis trae operaciones para cada tipo: «suma 1», «agrega al final», «dame los 10 primeros».",
      },
      {
        type: "diagram",
        caption: "El uso más común: la app pregunta primero a Redis y solo va a la base de datos si Redis no tiene el dato.",
        layout: "flow",
        nodes: [
          { label: "Visitante", sub: "abre el producto" },
          { label: "Tu app" },
          { label: "Redis", sub: "¿lo tengo en memoria?", highlight: true },
          { label: "Base de datos", sub: "solo si Redis no lo tiene" },
        ],
      },
      {
        type: "check",
        question: "La página de un producto se consulta 5.000 veces por minuto y su precio cambia una vez por día. ¿Qué haría Redis en este caso?",
        options: [
          "Reemplazar a la base de datos y guardar ahí todos los pedidos de la tienda, ya que Redis también los persiste.",
          "Guardar en memoria la respuesta ya armada, para que la mayoría de las visitas no lleguen a la base.",
          "Hacer que el disco de la base de datos sea más rápido, copiando sus archivos a la memoria RAM.",
        ],
        answer: 1,
        explanation: "Es el caso típico de caché: un dato muy leído y que cambia poco. Redis lo entrega desde memoria y la base de datos queda libre para lo importante. No reemplaza a la base de datos ni acelera su disco.",
      },
      { type: "h2", text: "Por qué es tan rápido" },
      {
        type: "list",
        items: [
          "**Todo vive en RAM**: leer y escribir no toca el disco en el camino de cada pedido.",
          "**Un solo hilo ejecuta los comandos**: atiende uno a la vez, sin pelearse consigo mismo por los datos.",
          "**Estructuras compactas**: las colecciones pequeñas se guardan de forma muy apretada en memoria.",
        ],
      },
      {
        type: "term",
        term: "Atómico",
        definition: "que ocurre entero o no ocurre, sin que nadie pueda meterse a la mitad. Un comando de Redis nunca se mezcla con otro.",
      },
      {
        type: "p",
        text: "Que Redis ejecute un comando a la vez tiene una consecuencia muy útil: cada comando es atómico. Si dos personas dan «me gusta» en el mismo milisegundo y tu app usa el comando que suma 1, Redis las procesa en fila y el contador queda bien.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La otra cara: un comando lento frena a todos. Si alguien pide «dame todas las claves» con `KEYS *` sobre millones de claves, Redis deja de atender al resto mientras responde. Vas a ver cómo evitarlo en la próxima lección.",
      },
      {
        type: "check",
        question: "Dos servidores de tu app suman 1 al mismo contador de visitas en el mismo instante, usando el comando de Redis para sumar. El contador estaba en 10. ¿Cómo queda?",
        options: [
          "En 11, porque las dos sumas leen el 10 a la vez y una pisa a la otra.",
          "En 12, porque Redis ejecuta los dos comandos uno detrás del otro.",
          "Depende de cuál servidor llegó primero: puede quedar en 11 o en 12.",
        ],
        answer: 1,
        explanation: "Cada comando es atómico y se ejecuta en fila: primero 10 → 11, después 11 → 12. El orden no cambia el resultado. El problema de las sumas perdidas aparece cuando la app lee, suma por su cuenta y vuelve a escribir.",
      },
      { type: "h2", text: "Para qué se usa (y para qué no)" },
      {
        type: "compare",
        caption: "Redis brilla con datos rápidos y temporales; la base de datos principal sigue siendo la fuente de verdad.",
        columns: ["Buen uso de Redis", "Mejor en otra base de datos"],
        rows: [
          { label: "Ejemplo", values: ["Caché de productos, sesiones, contadores", "Pedidos, pagos, historial de clientes"] },
          { label: "Si se pierde", values: ["Se reconstruye o molesta poco", "Es un problema serio para el negocio"] },
          { label: "Tamaño", values: ["Cabe en la memoria", "Puede crecer mucho más que la RAM"] },
        ],
      },
      {
        type: "p",
        text: "Un dato de contexto: en 2024 Redis cambió su licencia y la comunidad creó **Valkey**, una copia libre que hoy ofrecen varios proveedores de nube. Redis 8 volvió a tener una licencia de código abierto. Los comandos de esta ruta funcionan igual en ambos.",
      },
      {
        type: "try",
        prompt: "Piensa en una app de delivery. Nombra dos datos que guardarías en Redis y uno que nunca dejarías solo en Redis.",
        answer: "Buenos candidatos para Redis: la sesión de cada usuario logueado, el menú de un restaurante muy visitado, la posición actual del repartidor o un contador de pedidos del día. Lo que no dejarías solo en Redis: los pedidos y los pagos, porque perderlos es grave; esos van en la base de datos principal.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es Redis y por qué es rápido. En la próxima lección lo instalas en tu computadora y le das tus primeras órdenes desde la terminal.",
      },
    ],
    keyTakeaways: [
      "Redis es un servidor que guarda datos en memoria RAM, bajo claves, y los entrega muy rápido.",
      "Cada valor tiene un tipo (texto, lista, conjunto, ranking…) con operaciones propias.",
      "Ejecuta un comando a la vez: cada comando es atómico, pero uno lento frena a todos.",
      "Sirve para datos rápidos o temporales; los datos críticos del negocio van en una base de datos principal.",
    ],
  },
  {
    slug: "redis-primeros-comandos",
    title: "Instala Redis y habla con él",
    summary: "Levanta Redis con Docker, usa redis-cli para guardar, leer y borrar claves, y aprende a nombrarlas y recorrerlas sin frenar al servidor.",
    skillId: "redis",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "levantar Redis en tu computadora, guardar y leer claves con `redis-cli` y nombrarlas con una convención clara.",
    blocks: [
      {
        type: "p",
        text: "Para aprender Redis no necesitas un servidor en la nube: puedes tenerlo en tu computadora en un minuto. La forma más cómoda es con Docker, que te deja correr programas empaquetados sin instalar nada más en tu sistema.",
      },
      {
        type: "term",
        term: "Contenedor",
        definition: "un programa empaquetado con todo lo que necesita para funcionar, que corre aislado del resto de tu computadora. Docker es la herramienta que los crea.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Descarga y arranca Redis 8 en segundo plano
docker run -d --name redis -p 127.0.0.1:6379:6379 redis:8

# Abre la consola de Redis dentro del contenedor
docker exec -it redis redis-cli`,
        caption: "Redis en tu computadora, accesible solo desde ella",
      },
      {
        type: "p",
        text: "La primera línea arranca Redis y conecta su puerto, el 6379, con tu computadora. El `127.0.0.1` delante hace que solo tú puedas conectarte: nadie de tu red wifi. La segunda línea abre `redis-cli`, la consola donde escribes comandos.",
      },
      {
        type: "term",
        term: "redis-cli",
        definition: "la consola oficial de Redis: escribes un comando, presionas Enter y ves la respuesta del servidor.",
      },
      { type: "h2", text: "Tus primeros comandos" },
      {
        type: "code",
        lang: "bash",
        code: `127.0.0.1:6379> PING
PONG
127.0.0.1:6379> SET saludo "hola"
OK
127.0.0.1:6379> GET saludo
"hola"
127.0.0.1:6379> TYPE saludo
string
127.0.0.1:6379> DEL saludo
(integer) 1
127.0.0.1:6379> GET saludo
(nil)`,
        caption: "Una sesión con redis-cli",
      },
      {
        type: "p",
        text: "`PING` comprueba que Redis te escucha. `SET` guarda un valor bajo una clave y `GET` lo lee. `TYPE` dice qué tipo de valor hay. `DEL` borra la clave y responde cuántas borró. Cuando pides una clave que no existe, Redis responde `(nil)`: «no hay nada».",
      },
      {
        type: "check",
        question: "Ejecutas `GET carrito:7` y Redis responde `(nil)`. ¿Qué significa?",
        options: [
          "Que el carrito existe pero todavía está vacío.",
          "Que no hay ninguna clave llamada `carrito:7`.",
          "Que Redis no está funcionando.",
        ],
        answer: 1,
        explanation: "`(nil)` es la forma en que Redis dice «esa clave no existe». Si Redis no funcionara, `redis-cli` ni siquiera podría conectarse y verías un error de conexión.",
      },
      { type: "h2", text: "Cómo nombrar las claves" },
      {
        type: "p",
        text: "Redis no tiene tablas ni carpetas: todas las claves conviven en un mismo espacio. Para no perderte, la convención es armar nombres con partes separadas por dos puntos, de lo general a lo particular: `user:42`, `user:42:cart`, `cache:product:981`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la dirección de una carta: país, ciudad, calle, número. Con `tienda:user:42:cart` cualquiera del equipo sabe de qué app es, de qué entidad y de qué registro, sin abrir el valor.",
      },
      {
        type: "list",
        items: [
          "Usa un prefijo por app o servicio si varios comparten el mismo Redis: `billing:`, `search:`.",
          "Prefiere nombres legibles a nombres cortísimos: `user:42` es mejor que `u42`.",
          "Mantén los valores chicos: unos pocos KB está bien; decenas de MB frenan al servidor.",
        ],
      },
      { type: "h2", text: "Recorrer claves sin frenar a nadie" },
      {
        type: "p",
        text: "A veces quieres ver qué claves de un tipo hay. Existe `KEYS user:*`, pero revisa todas las claves de una sola vez y, con millones, deja a Redis ocupado y a tu app esperando. En su lugar usa `SCAN`, que recorre de a poco.",
      },
      {
        type: "code",
        lang: "bash",
        code: `SCAN 0 MATCH user:* COUNT 100
1) "1792"          # cursor para la próxima vuelta
2) 1) "user:42"
   2) "user:7"

SCAN 1792 MATCH user:* COUNT 100   # sigues hasta que el cursor vuelva a ser "0"`,
        caption: "SCAN devuelve un cursor y un lote de claves",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: usar `KEYS *` en producción «solo para mirar». Bloquea el servidor mientras responde. En tu computadora no pasa nada; en un Redis con millones de claves puede tirar la app unos segundos.",
      },
      {
        type: "check",
        question: "Tres equipos comparten un Redis: pagos, búsqueda y notificaciones. ¿Qué nombre de clave sigue la convención?",
        options: [
          "`42`",
          "`datos_usuario_42_pagos`",
          "`billing:user:42:invoices`",
          "`USER42`",
        ],
        answer: 2,
        explanation: "`billing:user:42:invoices` dice de qué servicio es, de qué entidad y qué contiene, separado por dos puntos. Además permite buscar con `SCAN MATCH billing:*` y dar permisos por prefijo, algo que verás en seguridad.",
      },
      {
        type: "try",
        prompt: "Con Redis corriendo, guarda tu nombre en `user:1:name`, léelo, pregunta su tipo con `TYPE` y bórralo. ¿Qué responde `EXISTS user:1:name` antes y después de borrarlo?",
        answer: "Antes de borrar responde `(integer) 1` (existe una clave) y después `(integer) 0`. `EXISTS` cuenta cuántas de las claves que le pasas existen, por eso responde un número y no «sí» o «no».",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora guardaste texto. Pero un string de Redis también puede ser un número que se suma de forma atómica: la base de contadores, límites de uso y mucho más.",
      },
    ],
    keyTakeaways: [
      "Con `docker run ... redis:8` tienes Redis local en un minuto; publícalo solo en `127.0.0.1`.",
      "`SET` guarda, `GET` lee, `DEL` borra, `TYPE` dice el tipo y `(nil)` significa que la clave no existe.",
      "Nombra las claves con partes separadas por dos puntos: `servicio:entidad:id`.",
      "Recorre claves con `SCAN`, nunca con `KEYS *` en producción.",
    ],
  },

  // ───────────── Los tipos de datos ─────────────
  {
    slug: "redis-strings-y-contadores",
    title: "Strings y contadores atómicos",
    summary: "Usa strings para valores simples y contadores con INCR, evita la carrera de leer-sumar-escribir y entiende el error WRONGTYPE.",
    skillId: "redis",
    level: "principiante",
    minutes: 7,
    module: "Los tipos de datos",
    objective: "guardar valores simples y construir un contador que no pierde sumas aunque muchos usuarios escriban a la vez.",
    blocks: [
      {
        type: "p",
        text: "Quieres mostrar «visto 1.204 veces» en cada artículo de tu blog. La primera idea: leer el número, sumarle 1 en tu código y guardarlo de nuevo. Funciona con pocos lectores. Con muchos a la vez, empiezas a perder visitas sin darte cuenta.",
      },
      {
        type: "term",
        term: "String (en Redis)",
        definition: "el tipo de valor más simple: una secuencia de bytes. Puede ser texto, un JSON, una imagen pequeña o un número.",
      },
      {
        type: "term",
        term: "Condición de carrera",
        definition: "error que aparece cuando dos procesos hacen lo mismo a la vez y el resultado depende de quién llega primero, como dos personas escribiendo en la misma hoja.",
      },
      { type: "h2", text: "La carrera de leer, sumar y escribir" },
      {
        type: "p",
        text: "Dos servidores leen el contador al mismo tiempo: los dos ven 100. Cada uno suma 1 y guarda 101. Hubo dos visitas, pero el contador subió una. Nadie ve un error: el número simplemente queda mal.",
      },
      {
        type: "compare",
        caption: "El mismo contador, dos formas de sumar",
        columns: ["GET + sumar + SET (en tu app)", "INCR (en Redis)"],
        rows: [
          { label: "Pasos", values: ["Tres: leer, calcular, escribir", "Uno solo"] },
          { label: "Dos visitas a la vez", values: ["Puede quedar en 101", "Siempre queda en 102"] },
          { label: "Viajes por la red", values: ["Dos", "Uno"] },
        ],
      },
      {
        type: "p",
        text: "`INCR` le pide a Redis que haga la suma él mismo. Como Redis ejecuta un comando a la vez, nunca hay dos sumas mezcladas. Esa es la idea más importante de Redis: en lugar de traer el dato y modificarlo, le pides al servidor la operación.",
      },
      {
        type: "code",
        lang: "bash",
        code: `INCR article:15:views          # (integer) 1  (si no existía, parte de 0)
INCR article:15:views          # (integer) 2
INCRBY article:15:views 10     # (integer) 12
DECR stock:sku-9               # resta 1
INCRBYFLOAT wallet:7 2.5       # "2.5"  (con decimales)

MSET color:a "rojo" color:b "azul"   # varias claves en un comando
MGET color:a color:b color:x         # 1) "rojo" 2) "azul" 3) (nil)`,
        caption: "Contadores atómicos y lectura de varias claves a la vez",
      },
      {
        type: "check",
        question: "Tu app guarda los puntos de un juego. Hoy hace `GET puntos:ana`, suma 50 en JavaScript y hace `SET`. A veces se pierden puntos. ¿Qué cambio lo arregla?",
        options: [
          "Hacer el `GET` y el `SET` más rápido, uno pegado al otro.",
          "Reemplazar los dos pasos por `INCRBY puntos:ana 50`.",
          "Guardar los puntos como texto en lugar de número.",
        ],
        answer: 1,
        explanation: "Por rápido que sea, entre tu `GET` y tu `SET` otro proceso puede escribir. `INCRBY` hace la suma dentro de Redis en un solo paso atómico, así que ninguna suma se pierde.",
      },
      { type: "h2", text: "Opciones útiles de SET" },
      {
        type: "p",
        text: "`SET` acepta opciones que lo vuelven más poderoso. Con `NX` solo escribe si la clave no existe: sirve para «el primero que llegue se lo queda». Con `EX` le das un tiempo de vida en segundos; lo verás a fondo en la lección de expiración.",
      },
      {
        type: "code",
        lang: "bash",
        code: `SET coupon:BIENVENIDA:user:42 "usado" NX     # OK la primera vez
SET coupon:BIENVENIDA:user:42 "usado" NX     # (nil): ya existía, no escribe
SET otp:user:42 "839201" EX 300               # código que vence en 5 minutos`,
        caption: "NX: solo si no existe. EX: con vencimiento.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cada clave tiene un solo tipo. Si `visitas` guarda la palabra «muchas», `INCR visitas` responde `ERR value is not an integer or out of range`. Y si intentas `GET` sobre una lista, recibes `WRONGTYPE Operation against a key holding the wrong kind of value`. Redis no convierte tipos en silencio.",
      },
      {
        type: "check",
        question: "Quieres que cada usuario pueda canjear un cupón de bienvenida una sola vez, aunque haga doble clic y lleguen dos pedidos juntos. ¿Qué comando usas?",
        options: [
          "`GET` para ver si ya lo usó y, si no, `SET` para marcarlo como usado y aplicar el cupón.",
          "`SET coupon:BIENVENIDA:user:42 usado NX` y aplicar el cupón solo si respondió `OK`.",
          "`INCR coupon:BIENVENIDA:user:42` y aplicar el cupón siempre, sin mirar lo que responde.",
        ],
        answer: 1,
        explanation: "`SET ... NX` decide en un solo paso atómico: el primer pedido recibe `OK` y el segundo `(nil)`. Con `GET` y luego `SET`, los dos pedidos podrían ver «no usado» a la vez. Con `INCR` podrías usarlo, pero solo si miras que el resultado sea 1.",
      },
      {
        type: "try",
        prompt: "En redis-cli, crea un contador `likes:post:1`, súmale 1 tres veces y 10 una vez. Después prueba `SET likes:post:1 hola` y otra vez `INCR`. ¿Qué pasa?",
        answer: "Llegas a 13. Después del `SET` con «hola», el `INCR` falla con `ERR value is not an integer or out of range`, porque el valor ya no es un número entero. El `SET` reemplazó el valor completo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un string guarda un solo valor. Pero un usuario tiene nombre, email, plan y más. En la próxima lección vas a ver los hashes, que guardan un objeto con campos que puedes leer y cambiar por separado.",
      },
    ],
    keyTakeaways: [
      "Un string guarda bytes: texto, JSON o números.",
      "`INCR` e `INCRBY` suman dentro de Redis en un solo paso: ninguna suma se pierde.",
      "Leer, calcular en tu app y escribir crea condiciones de carrera.",
      "`SET ... NX` escribe solo si la clave no existe; cada clave tiene un único tipo.",
    ],
  },
  {
    slug: "redis-hashes-objetos-con-campos",
    title: "Hashes: objetos con campos",
    summary: "Modela un usuario o un carrito como hash, lee y cambia campos sueltos, y decide entre hash y JSON en un string.",
    skillId: "redis",
    level: "principiante",
    minutes: 7,
    module: "Los tipos de datos",
    objective: "modelar un objeto (un usuario, un carrito) como hash y decidir cuándo conviene un hash y cuándo JSON en un string.",
    blocks: [
      {
        type: "p",
        text: "Quieres guardar el perfil de un usuario: nombre, email, plan y cantidad de inicios de sesión. Podrías meter todo en un JSON dentro de un string. Pero cada vez que el usuario inicia sesión, tendrías que leer el JSON entero, cambiar un número y volver a escribirlo todo.",
      },
      {
        type: "term",
        term: "Hash",
        definition: "un tipo de Redis que guarda, bajo una sola clave, varios pares campo → valor. Es como una ficha con renglones.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un hash es como la ficha de un paciente en un consultorio: una carpeta (la clave `user:42`) con renglones (los campos `name`, `email`, `plan`). Para cambiar el teléfono, corriges un renglón; no reescribes la ficha completa.",
      },
      { type: "h2", text: "Leer y cambiar campos sueltos" },
      {
        type: "code",
        lang: "bash",
        code: `HSET user:42 name "Ana" email "ana@example.com" plan "pro"
HGET user:42 plan              # "pro"
HMGET user:42 name email       # 1) "Ana" 2) "ana@example.com"
HINCRBY user:42 logins 1       # (integer) 1  (suma atómica en un campo)
HSET user:42 plan "free"       # cambia solo ese campo
HDEL user:42 email             # borra un campo
HGETALL user:42                # todos los campos y valores`,
        caption: "Un usuario guardado como hash",
      },
      {
        type: "p",
        text: "`HSET` crea o actualiza campos; puedes pasar varios de una vez. `HGET` lee uno y `HMGET` varios. `HINCRBY` suma de forma atómica dentro de un campo, igual que `INCR` en un string. `HGETALL` trae la ficha completa.",
      },
      {
        type: "check",
        question: "Cada vez que un usuario inicia sesión quieres sumar 1 a su contador de ingresos, sin tocar el resto de sus datos. ¿Qué haces?",
        options: [
          "`HGETALL user:42`, sumas en tu app y haces `HSET` con todos los campos.",
          "`HINCRBY user:42 logins 1`.",
          "`INCR user:42`.",
        ],
        answer: 1,
        explanation: "`HINCRBY` suma dentro del campo `logins` en un solo paso atómico. Leer todo y reescribir tiene la misma carrera que viste con strings. `INCR user:42` falla con `WRONGTYPE`, porque la clave guarda un hash.",
      },
      { type: "h2", text: "¿Hash o JSON en un string?" },
      {
        type: "p",
        text: "No hay una respuesta única: depende de cómo usas el dato. Un hash es plano: cada campo guarda un valor simple, sin objetos adentro. Un JSON puede tener listas y objetos anidados, pero Redis lo ve como un bloque de texto.",
      },
      {
        type: "compare",
        caption: "Dos formas de guardar el mismo usuario",
        columns: ["Hash", "JSON en un string"],
        rows: [
          { label: "Cambiar un campo", values: ["`HSET` de ese campo", "Leer todo, cambiar, reescribir todo"] },
          { label: "Contadores por campo", values: ["`HINCRBY`, atómico", "No: hay que leer y escribir"] },
          { label: "Datos anidados", values: ["No (todo es plano)", "Sí: listas y objetos adentro"] },
          { label: "Mejor cuando…", values: ["Actualizas campos sueltos", "Siempre lees y escribes el objeto entero"] },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Redis 8 también trae un tipo JSON propio, con comandos como `JSON.SET` y `JSON.GET`, que permite cambiar partes de un documento anidado. Es útil, pero no está en todas las versiones ni en todos los proveedores: revisa antes de depender de él.",
      },
      {
        type: "try",
        prompt: "Vas a guardar un carrito de compras: para cada producto, la cantidad. ¿Cómo lo modelarías como hash? Escribe los comandos para agregar 2 unidades del producto `sku-7` y luego sumar una más.",
        answer: "Una clave por carrito y un campo por producto: `HSET cart:user:42 sku-7 2` y después `HINCRBY cart:user:42 sku-7 1`, que deja 3. Para quitar el producto: `HDEL cart:user:42 sku-7`. Para ver el carrito completo: `HGETALL cart:user:42`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con los hashes gigantes. Un hash con millones de campos hace que `HGETALL` devuelva todo de golpe y frene a Redis. Si un hash crece sin límite (por ejemplo, un campo por cada visitante del sitio), es señal de que necesitas otra estructura o partirlo en varias claves.",
      },
      {
        type: "check",
        question: "Guardas la configuración de una tienda: un documento con listas de métodos de pago y horarios por día. Siempre se lee completa y cambia una vez por semana. ¿Qué conviene?",
        options: [
          "Un hash, porque es más moderno y guarda las listas internas de forma más compacta.",
          "JSON en un string (o el tipo JSON de Redis 8): el dato es anidado y se usa entero.",
          "Una clave separada por cada horario y cada método de pago, para leerlos de a uno.",
        ],
        answer: 1,
        explanation: "El dato tiene listas adentro, que un hash no puede representar, y nunca necesitas cambiar un campo suelto. Un JSON entero es más simple. El hash gana cuando actualizas campos por separado o usas contadores.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los hashes guardan objetos. Ahora vas a ver las listas, que guardan cosas en orden: los últimos pedidos, las últimas notificaciones o una fila de tareas pendientes.",
      },
    ],
    keyTakeaways: [
      "Un hash guarda varios campos bajo una clave, como una ficha con renglones.",
      "`HSET`, `HGET` y `HINCRBY` leen y cambian campos sueltos sin reescribir el objeto.",
      "Usa hash para objetos planos que actualizas por partes; JSON para documentos anidados que usas enteros.",
      "Evita hashes que crecen sin límite: `HGETALL` sobre millones de campos frena a Redis.",
    ],
  },
  {
    slug: "redis-listas-colas-y-ultimos-n",
    title: "Listas: colas y «los últimos N»",
    summary: "Usa listas para guardar los últimos N eventos con memoria acotada y como cola simple de trabajos con BLPOP y LMOVE.",
    skillId: "redis",
    level: "principiante",
    minutes: 7,
    module: "Los tipos de datos",
    objective: "usar una lista para guardar los últimos N eventos y como cola simple de trabajos.",
    blocks: [
      {
        type: "p",
        text: "Tu app muestra «tus últimas 10 notificaciones». Y, cada vez que alguien se registra, hay que enviarle un email de bienvenida sin que la página quede esperando. Los dos problemas tienen algo en común: necesitan cosas guardadas en orden.",
      },
      {
        type: "term",
        term: "Lista",
        definition: "un tipo de Redis que guarda valores en orden de llegada. Agregar o sacar por los extremos es instantáneo, tenga 10 o 10 millones de elementos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una fila de personas. Puedes sumar gente al principio o al final y sacar a quien está en una punta, al instante. Lo lento es buscar a alguien en el medio: hay que recorrer la fila. Con las listas de Redis pasa igual.",
      },
      { type: "h2", text: "Los últimos N, con memoria acotada" },
      {
        type: "code",
        lang: "bash",
        code: `LPUSH notif:user:42 "Tu pedido salió"     # agrega a la izquierda (al principio)
LPUSH notif:user:42 "Pago aprobado"
LTRIM notif:user:42 0 9                   # se queda solo con las 10 primeras
LRANGE notif:user:42 0 9                  # las 10 más recientes (índices inclusivos)
LRANGE notif:user:42 -3 -1                # las 3 últimas de la lista
LLEN notif:user:42                        # cuántas hay`,
        caption: "Guardar y leer las últimas notificaciones",
      },
      {
        type: "p",
        text: "`LPUSH` agrega al principio, así lo más nuevo queda primero. `LTRIM 0 9` recorta y deja solo las posiciones 0 a 9: la lista nunca pasa de 10 elementos. `LRANGE` lee un rango; los índices negativos cuentan desde el final.",
      },
      {
        type: "check",
        question: "Haces `LPUSH` de cada notificación pero nunca `LTRIM`. Tu app tiene un millón de usuarios activos. ¿Qué pasa con el tiempo?",
        options: [
          "Nada: Redis borra solo las notificaciones viejas cuando la lista se hace muy larga.",
          "Las listas crecen sin límite y la memoria de Redis se va llenando.",
          "`LPUSH` empieza a fallar cuando la lista tiene 10 elementos.",
        ],
        answer: 1,
        explanation: "Redis no recorta por su cuenta. Sin `LTRIM`, cada usuario acumula notificaciones para siempre y la memoria, que es el recurso más caro de Redis, se agota. `LPUSH` + `LTRIM` es el patrón para mantenerla acotada.",
      },
      { type: "h2", text: "Una cola simple de trabajos" },
      {
        type: "term",
        term: "Cola de trabajos",
        definition: "una lista de tareas pendientes: unos procesos dejan tareas (productores) y otros las toman y las hacen (consumidores), cada uno a su ritmo.",
      },
      {
        type: "diagram",
        caption: "La web deja el trabajo en la lista y responde al instante; el worker lo toma cuando puede.",
        layout: "flow",
        nodes: [
          { label: "Web", sub: "RPUSH: deja el email" },
          { label: "Lista jobs:email", highlight: true },
          { label: "Worker", sub: "BLPOP: toma y envía" },
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `# Productor (tu web): agrega al final
RPUSH jobs:email '{"to":"ana@example.com","tpl":"bienvenida"}'

# Consumidor (worker): saca del principio; espera hasta 5 s si está vacía
BLPOP jobs:email 5

# Versión más segura: mueve el trabajo a una lista "en proceso"
BLMOVE jobs:email jobs:email:processing LEFT RIGHT 5`,
        caption: "Productor y consumidor sobre la misma lista",
      },
      {
        type: "p",
        text: "`RPUSH` agrega al final y `BLPOP` saca del principio: primero en entrar, primero en salir. La «B» significa que bloquea: si la lista está vacía, el worker espera a que llegue algo en lugar de preguntar una y otra vez.",
      },
      {
        type: "p",
        text: "El problema de `BLPOP`: si el worker toma el trabajo y se cae antes de enviar el email, ese trabajo desaparece. `BLMOVE` lo pasa a una lista «en proceso» en un solo paso; el worker lo borra de ahí cuando termina, y si muere, el trabajo sigue ahí para reintentarlo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un comando bloqueante como `BLPOP` ocupa su conexión mientras espera. Usa una conexión aparte para él: si compartes la misma conexión con el resto de tu app, todo lo demás queda esperando detrás.",
      },
      {
        type: "check",
        question: "Tienes una cola de emails con `BLPOP`. Un worker se reinicia justo después de sacar un trabajo y antes de enviarlo. ¿Qué pasa con ese email?",
        options: [
          "Redis lo devuelve a la lista automáticamente.",
          "Se pierde: ya salió de la lista y nadie lo terminó.",
          "Otro worker lo recibe también, porque `BLPOP` entrega a todos.",
        ],
        answer: 1,
        explanation: "`BLPOP` saca el elemento y Redis se olvida de él. Para no perderlo, usa `BLMOVE` a una lista «en proceso», o los streams con confirmación que verás más adelante, pensados justamente para esto.",
      },
      {
        type: "try",
        prompt: "Abre dos terminales con redis-cli. En una ejecuta `BLPOP cola:prueba 30`. En la otra, `RPUSH cola:prueba hola`. ¿Qué ves en la primera?",
        answer: "La primera terminal queda esperando hasta que haces el `RPUSH`; en ese momento responde con el nombre de la lista y el valor: `1) \"cola:prueba\" 2) \"hola\"`. Si pasan 30 segundos sin nada, responde `(nil)`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las listas aceptan repetidos y guardan orden. A veces no te importa el orden sino otra pregunta: «¿este usuario ya votó?». Para eso están los sets.",
      },
    ],
    keyTakeaways: [
      "Una lista guarda valores en orden; los extremos son instantáneos, el medio es lento.",
      "`LPUSH` + `LTRIM` guarda «los últimos N» con memoria acotada.",
      "`RPUSH` + `BLPOP` arma una cola simple; `BLMOVE` evita perder trabajos si el worker se cae.",
      "Usa una conexión dedicada para comandos bloqueantes.",
    ],
  },
  {
    slug: "redis-sets-pertenencia-y-conjuntos",
    title: "Sets: ¿está o no está?",
    summary: "Usa sets para guardar elementos únicos, saber al instante si algo está y calcular intersecciones como «amigos en común».",
    skillId: "redis",
    level: "principiante",
    minutes: 7,
    module: "Los tipos de datos",
    objective: "usar un set para registrar elementos únicos y calcular intersecciones como «amigos en común».",
    blocks: [
      {
        type: "p",
        text: "En tu red social, cada publicación muestra cuántas personas le dieron «me gusta». Una persona no puede contar dos veces, y al tocar el corazón necesitas saber al instante si ya lo había tocado. Con una lista, tendrías que recorrerla entera para buscar repetidos.",
      },
      {
        type: "term",
        term: "Set (conjunto)",
        definition: "un tipo de Redis que guarda valores únicos y sin orden. Agregar uno repetido no hace nada, y preguntar si algo está es instantáneo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un set es la lista de invitados en la puerta de una fiesta. Cada nombre aparece una sola vez, y el portero responde «¿estás o no estás?» sin leer toda la lista en orden. Lo que no te dice es quién llegó primero: para eso hace falta otra estructura.",
      },
      { type: "h2", text: "Agregar, preguntar y contar" },
      {
        type: "code",
        lang: "bash",
        code: `SADD post:900:likes "user:1" "user:2" "user:3"   # (integer) 3
SADD post:900:likes "user:2"                     # (integer) 0: ya estaba
SISMEMBER post:900:likes "user:2"                # (integer) 1: sí está
SCARD post:900:likes                             # (integer) 3: cuántos hay
SREM post:900:likes "user:3"                     # quitar el like
SRANDMEMBER post:900:likes 2                     # 2 al azar, sin quitarlos`,
        caption: "Likes únicos con un set",
      },
      {
        type: "p",
        text: "`SADD` responde cuántos elementos nuevos agregó: si responde 0, ya estaba. `SISMEMBER` contesta 1 o 0. `SCARD` cuenta, y es instantáneo aunque haya millones. `SREM` quita y `SRANDMEMBER` elige al azar, útil para sorteos.",
      },
      {
        type: "check",
        question: "Un usuario toca dos veces «me gusta» por error y tu app ejecuta `SADD post:900:likes user:7` dos veces. ¿Cuánto suma `SCARD`?",
        options: [
          "2, porque se ejecutó dos veces.",
          "1, porque un set no guarda repetidos.",
          "Da error la segunda vez, porque el valor ya está.",
        ],
        answer: 1,
        explanation: "El set ignora el valor repetido: el segundo `SADD` responde 0 y no cambia nada. Por eso los sets son ideales para cosas que deben contarse una vez por persona.",
      },
      { type: "h2", text: "Operaciones entre conjuntos" },
      {
        type: "p",
        text: "Lo más poderoso de los sets es que Redis cruza conjuntos por ti. Con `SINTER` obtienes lo que está en todos; con `SUNION`, lo que está en alguno; con `SDIFF`, lo que está en el primero y no en los demás.",
      },
      {
        type: "code",
        lang: "bash",
        code: `SADD user:1:follows "user:5" "user:7" "user:9"
SADD user:2:follows "user:7" "user:9" "user:11"

SINTER user:1:follows user:2:follows    # en común: user:7, user:9
SDIFF  user:1:follows user:2:follows    # solo el 1 sigue a: user:5
SUNION user:1:follows user:2:follows    # todos los seguidos por alguno`,
        caption: "Seguidos en común, con una sola orden",
      },
      {
        type: "compare",
        caption: "Qué pregunta responde cada operación",
        columns: ["Comando", "Pregunta"],
        rows: [
          { label: "Intersección", values: ["`SINTER`", "¿A quién siguen los dos?"] },
          { label: "Diferencia", values: ["`SDIFF`", "¿A quién sigue el 1 y el 2 no? (sugerencias)"] },
          { label: "Unión", values: ["`SUNION`", "¿A quién sigue alguno de los dos?"] },
        ],
      },
      {
        type: "try",
        prompt: "Una tienda etiqueta productos: el set `tag:vegano` y el set `tag:sin-tacc` tienen ids de productos. ¿Qué comando te da los productos que son veganos y sin TACC a la vez?",
        answer: "`SINTER tag:vegano tag:sin-tacc`. Si quieres guardar el resultado un rato para no recalcularlo, `SINTERSTORE filtro:vegano-sintacc tag:vegano tag:sin-tacc` lo guarda en una clave nueva, a la que puedes darle un vencimiento.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`SMEMBERS` devuelve todo el set de una vez. Con un set de dos millones de elementos, frena a Redis mientras arma la respuesta. Para recorrer sets grandes usa `SSCAN`, que funciona por lotes como `SCAN`. Y recuerda que `SINTER` sobre sets enormes también cuesta en proporción a su tamaño.",
      },
      {
        type: "check",
        question: "Quieres mostrar «Ana y otras 3.400 personas que sigues le dieron me gusta». ¿Qué combinación de sets te sirve?",
        options: [
          "La intersección entre los likes de la publicación y las personas que sigues.",
          "La unión entre los likes de la publicación y las personas que sigues, sin repetidos.",
          "Un `SCARD` de los likes, que ya distingue a las personas que sigues.",
        ],
        answer: 0,
        explanation: "La intersección da exactamente quienes están en los dos conjuntos: le dieron like y además los sigues. La unión mezclaría a todos, y `SCARD` solo cuenta los likes sin saber si los sigues.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un set no tiene orden. ¿Y si necesitas los 10 mejores jugadores, o las peticiones del último minuto? Para eso existe el tipo más versátil de Redis: el sorted set.",
      },
    ],
    keyTakeaways: [
      "Un set guarda valores únicos y sin orden; preguntar si algo está es instantáneo.",
      "`SADD` ignora repetidos; `SCARD` cuenta y `SISMEMBER` responde 1 o 0.",
      "`SINTER`, `SUNION` y `SDIFF` cruzan conjuntos dentro de Redis.",
      "Recorre sets grandes con `SSCAN`, no con `SMEMBERS`.",
    ],
  },
  {
    slug: "redis-sorted-sets-rankings",
    title: "Sorted sets: rankings y orden por tiempo",
    summary: "Construye un ranking con sorted sets, consulta el top y la posición de cada jugador, y usa timestamps como score para ventanas de tiempo.",
    skillId: "redis",
    level: "principiante",
    minutes: 8,
    module: "Los tipos de datos",
    objective: "construir un ranking con sorted sets y usar timestamps como score para trabajar con ventanas de tiempo.",
    blocks: [
      {
        type: "p",
        text: "Tu juego para celulares tiene 200.000 jugadores y quieres mostrar el top 10 y, a cada uno, su posición: «estás en el puesto 1.532». Ordenar 200.000 puntajes en cada consulta sería lentísimo. Necesitas que el orden se mantenga solo, a medida que cambian los puntos.",
      },
      {
        type: "term",
        term: "Sorted set",
        definition: "un set donde cada elemento tiene un número asociado, y Redis los mantiene siempre ordenados por ese número.",
      },
      {
        type: "term",
        term: "Score",
        definition: "el número que acompaña a cada elemento de un sorted set y decide su lugar en el orden: puntos, precio, fecha, prioridad.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es la tabla de posiciones de una liga de fútbol que se reordena sola después de cada partido. Cada equipo aparece una vez (como en un set) y su lugar depende de los puntos (el score). Nunca tienes que ordenarla tú.",
      },
      { type: "h2", text: "Un ranking en pocos comandos" },
      {
        type: "code",
        lang: "bash",
        code: `ZADD game:ranking 1500 "ana" 1320 "beto" 1710 "caro"
ZINCRBY game:ranking 50 "beto"               # "1370": suma puntos
ZRANGE game:ranking 0 2 REV WITHSCORES       # top 3, de mayor a menor
ZREVRANK game:ranking "ana"                  # (integer) 1  (0 = primer puesto)
ZSCORE game:ranking "caro"                   # "1710"
ZCARD game:ranking                           # cuántos jugadores
ZADD game:ranking GT 1600 "ana"              # solo actualiza si el nuevo es mayor`,
        caption: "Un leaderboard con sorted set",
      },
      {
        type: "p",
        text: "`ZADD` agrega o actualiza el score; `ZINCRBY` lo suma de forma atómica. `ZRANGE` con `REV` lee de mayor a menor, y `WITHSCORES` incluye los puntos. `ZREVRANK` da la posición contando desde 0. Con `GT`, `ZADD` solo cambia el score si el nuevo es mayor: ideal para «mejor puntaje».",
      },
      {
        type: "check",
        question: "`ZREVRANK game:ranking beto` responde `(integer) 0`. ¿Qué significa?",
        options: [
          "Que Beto no tiene puntos.",
          "Que Beto está primero en el ranking.",
          "Que Beto no está en el ranking todavía.",
        ],
        answer: 1,
        explanation: "Las posiciones se cuentan desde 0, así que 0 es el primer puesto. Si Beto no estuviera en el sorted set, Redis respondería `(nil)`. Para mostrar el puesto a una persona, suma 1.",
      },
      {
        type: "p",
        text: "Dos detalles prácticos. Si dos jugadores tienen el mismo score, Redis los ordena alfabéticamente por nombre. Y las consultas son muy rápidas aunque haya millones de elementos: el costo crece muy despacio con el tamaño.",
      },
      { type: "h2", text: "El tiempo como score" },
      {
        type: "p",
        text: "El score puede ser cualquier número, también una fecha en milisegundos. Entonces el sorted set se convierte en una línea de tiempo: puedes pedir «lo de los últimos 60 segundos» o borrar «todo lo anterior a ayer».",
      },
      {
        type: "code",
        lang: "bash",
        code: `# score = momento del evento en milisegundos
ZADD logins:user:42 1765800000000 "req-1" 1765800030000 "req-2"
ZCOUNT logins:user:42 1765799970000 +inf            # cuántos en el último minuto
ZREMRANGEBYSCORE logins:user:42 -inf 1765799970000   # borra los anteriores
ZRANGE logins:user:42 1765799970000 +inf BYSCORE    # los del último minuto`,
        caption: "Un sorted set como ventana de tiempo",
      },
      {
        type: "compare",
        caption: "¿Set o sorted set?",
        columns: ["Set", "Sorted set"],
        rows: [
          { label: "Guarda", values: ["Valores únicos", "Valores únicos con un número"] },
          { label: "Orden", values: ["Ninguno", "Siempre ordenado por score"] },
          { label: "Pregunta típica", values: ["¿Está o no está?", "¿Quiénes son los 10 primeros? ¿Qué pasó en el último minuto?"] },
          { label: "Memoria", values: ["Menos", "Algo más, por guardar el score"] },
        ],
      },
      {
        type: "try",
        prompt: "Quieres programar recordatorios: cada uno debe enviarse en una fecha y hora concretas. ¿Cómo usarías un sorted set para que un worker encuentre los que ya hay que enviar?",
        answer: "Guarda cada recordatorio con su momento de envío como score: `ZADD reminders 1765803600000 reminder:77`. El worker pregunta cada tanto por los vencidos: `ZRANGE reminders -inf <ahora> BYSCORE LIMIT 0 100`, los envía y los quita con `ZREM`. Así funcionan muchas colas de tareas programadas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un ranking global es una sola clave, y una clave vive siempre en un único servidor. Con cientos de millones de jugadores, ese servidor carga con todo. Si llegas a esa escala, parte el ranking por región, por temporada o por liga.",
      },
      {
        type: "check",
        question: "Tu app guarda en un sorted set cada pedido a la API con la hora como score. ¿Qué comandos necesitas para saber si un usuario hizo más de 100 pedidos en el último minuto?",
        options: [
          "`SADD` para cada pedido y `SCARD` para contar los del último minuto.",
          "Borrar lo anterior a hace un minuto con `ZREMRANGEBYSCORE` y contar con `ZCARD`.",
          "`ZREVRANK` del usuario, que dice cuántos pedidos hizo dentro de la ventana del último minuto.",
        ],
        answer: 1,
        explanation: "Primero quitas lo que quedó fuera de la ventana; lo que queda son los pedidos del último minuto, y `ZCARD` los cuenta. Es la base del rate limiter de ventana deslizante que vas a construir más adelante.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Sets y sorted sets guardan cada elemento. ¿Y si solo necesitas contar millones de visitantes únicos, sin guardar quiénes fueron? Hay estructuras que lo hacen con muy poca memoria.",
      },
    ],
    keyTakeaways: [
      "Un sorted set guarda elementos únicos ordenados por un número: el score.",
      "`ZADD`, `ZINCRBY`, `ZRANGE ... REV` y `ZREVRANK` arman un ranking completo.",
      "Las posiciones empiezan en 0; empates se ordenan alfabéticamente.",
      "Con timestamps como score, un sorted set es una ventana de tiempo.",
    ],
    practice: ["redis-leaderboard-sorted-set"],
  },
  {
    slug: "redis-bitmaps-e-hyperloglog",
    title: "Contar millones con poca memoria",
    summary: "Usa bitmaps para un sí/no por usuario e HyperLogLog para contar únicos aproximados con 12 KB, y elige la estructura según la pregunta.",
    skillId: "redis",
    level: "principiante",
    minutes: 7,
    module: "Los tipos de datos",
    objective: "elegir entre set, sorted set, bitmap e HyperLogLog según la pregunta que necesitas responder.",
    blocks: [
      {
        type: "p",
        text: "Un diario online quiere saber cuántos visitantes distintos tuvo cada día. Son millones. Guardar cada visitante en un set funciona, pero ocupa mucha memoria, y la memoria es lo más caro de Redis. Además, nadie va a pedir la lista de quiénes fueron: solo el número.",
      },
      {
        type: "term",
        term: "Cardinalidad",
        definition: "cuántos elementos distintos hay en un grupo. «Hoy hubo 1,2 millones de visitantes únicos» es una cardinalidad.",
      },
      { type: "h2", text: "Bitmaps: un bit por usuario" },
      {
        type: "term",
        term: "Bitmap",
        definition: "una fila larguísima de casilleros que solo valen 0 o 1. En Redis se guarda dentro de un string y cada usuario usa un casillero.",
      },
      {
        type: "p",
        text: "Si tus usuarios tienen ids numéricos (1, 2, 3…), puedes usar el id como número de casillero. «El usuario 1042 entró hoy» es poner un 1 en el casillero 1042. Diez millones de usuarios caben en poco más de 1 MB.",
      },
      {
        type: "code",
        lang: "bash",
        code: `SETBIT active:2026-12-14 1042 1     # el usuario 1042 entró ese día
SETBIT active:2026-12-15 1042 1
GETBIT active:2026-12-15 1042        # (integer) 1
BITCOUNT active:2026-12-15           # cuántos usuarios activos ese día
BITOP AND active:ambos active:2026-12-14 active:2026-12-15   # activos los dos días`,
        caption: "Usuarios activos por día con bitmaps",
      },
      {
        type: "check",
        question: "Los ids de tus usuarios son textos como `a8f3-...` (no números). ¿Te sirve un bitmap para marcar quién entró hoy?",
        options: [
          "Sí, igual que con números: Redis convierte cada texto en una posición.",
          "No directamente: el bitmap necesita un número de posición por usuario.",
          "Sí, pero solo si son menos de 100 usuarios, porque el bitmap tiene ese tope.",
        ],
        answer: 1,
        explanation: "El bitmap usa el id como número de casillero. Con ids de texto tendrías que mantener aparte una tabla «texto → número». En ese caso suele ser más simple un set o, si solo quieres contar, HyperLogLog.",
      },
      { type: "h2", text: "HyperLogLog: contar sin guardar" },
      {
        type: "term",
        term: "HyperLogLog",
        definition: "una estructura que estima cuántos elementos distintos viste, con un error pequeño, usando siempre poca memoria y sin guardar los elementos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como estimar cuánta gente fue a un recital mirando fotos aéreas en lugar de pedir el documento a cada persona. No sabes quién fue, pero el número se acerca mucho al real y te cuesta muy poco. A diferencia de la foto, HyperLogLog no cuenta dos veces a la misma persona.",
      },
      {
        type: "code",
        lang: "bash",
        code: `PFADD visitors:2026-12-15 "ip:10.0.0.1" "ip:10.0.0.2" "ip:10.0.0.1"
PFCOUNT visitors:2026-12-15                        # (integer) 2
PFMERGE visitors:semana visitors:2026-12-14 visitors:2026-12-15
PFCOUNT visitors:semana                            # únicos de los dos días`,
        caption: "Visitantes únicos aproximados",
      },
      {
        type: "p",
        text: "Cada HyperLogLog ocupa como máximo 12 KB, sin importar si contaste mil o mil millones de elementos. El error típico ronda el 0,81 %. A cambio, no puedes listar los elementos ni preguntar si uno concreto está: solo contar.",
      },
      { type: "h2", text: "Cómo elegir" },
      {
        type: "compare",
        caption: "La pregunta que quieres responder elige la estructura",
        columns: ["Estructura", "Cuándo usarla"],
        rows: [
          { label: "¿Está? y listar quiénes", values: ["Set", "Likes, etiquetas, permisos"] },
          { label: "Orden o rangos por número", values: ["Sorted set", "Rankings, ventanas de tiempo, prioridades"] },
          { label: "Sí/no por id numérico", values: ["Bitmap", "Activos por día, funciones habilitadas"] },
          { label: "Solo cuántos distintos, a escala", values: ["HyperLogLog", "Visitantes únicos, búsquedas distintas"] },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Redis 8 incluye además filtros de Bloom (`BF.ADD`, `BF.EXISTS`): responden «seguro que no está» o «probablemente está» con muy poca memoria. Sirven, por ejemplo, para saber si un nombre de usuario ya se usó antes de consultar la base de datos. Revisa que tu proveedor los ofrezca.",
      },
      {
        type: "try",
        prompt: "Para cada caso elige estructura: (1) cuántas búsquedas distintas se hicieron hoy en una tienda; (2) qué usuarios activaron el modo oscuro, con ids numéricos; (3) los 20 productos más vendidos de la semana.",
        answer: "(1) HyperLogLog: solo te importa el número de búsquedas distintas. (2) Bitmap: un sí/no por id numérico, con muy poca memoria. (3) Sorted set: cada producto con sus ventas como score, y `ZRANGE ... REV` para el top 20.",
      },
      {
        type: "check",
        question: "Marketing pide «la lista de emails de los visitantes únicos de ayer para mandarles una promo». Hoy los cuentas con HyperLogLog. ¿Qué le respondes?",
        options: [
          "Que se la mandas con `PFCOUNT`, que devuelve los elementos que se fueron agregando.",
          "Que HyperLogLog solo estima cuántos fueron: no guarda quiénes, así que esa lista no está.",
          "Que la sacas con `PFMERGE`, juntando los registros de cada hora de ayer en uno solo y leyéndolo.",
        ],
        answer: 1,
        explanation: "HyperLogLog ahorra memoria justamente porque no guarda los elementos. Si necesitas la lista, tienes que guardarla en otro lado: un set o, mejor, la base de datos principal.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conoces los tipos de datos de Redis. Es hora de salir de la consola: en el próximo módulo conectas tu app de Node.js a Redis y empiezas a usarlo de verdad.",
      },
    ],
    keyTakeaways: [
      "Un bitmap guarda un sí/no por id numérico y se cuenta con `BITCOUNT`.",
      "HyperLogLog estima cuántos distintos viste con 12 KB como máximo y alrededor de 0,81 % de error.",
      "HyperLogLog no lista elementos ni dice si uno está: solo cuenta.",
      "Elige la estructura por la pregunta: ¿está?, ¿en qué orden?, ¿sí o no por id?, ¿cuántos distintos?",
    ],
  },
];

export default lessons;
