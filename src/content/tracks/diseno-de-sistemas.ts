import type { Track } from "../types";

const track: Track = {
  slug: "diseno-de-sistemas",
  title: "Diseño de sistemas",
  description:
    "Aprende a diseñar sistemas que escalan: un método para abordar problemas abiertos, escalabilidad, caché, bases de datos distribuidas, colas y un caso práctico completo.",
  kind: "diseno-sistemas",
  icon: "🧩",
  skillIds: ["diseno-sistemas"],
  lessons: [
    {
      slug: "diseno-de-sistemas-como-abordar-un-problema",
      title: "Cómo abordar un problema de diseño de sistemas",
      summary:
        "Un método en cinco pasos para entrevistas y problemas reales de diseño de sistemas: requisitos, estimaciones, API, diseño de alto nivel y trade-offs.",
      skillId: "diseno-sistemas",
      level: "intermedio",
      minutes: 13,
      blocks: [
        {
          type: "p",
          text: "Un problema de diseño de sistemas es deliberadamente ambiguo. «Diseña un sistema de chat» no tiene una respuesta correcta; tiene muchas respuestas razonables según los requisitos. Lo que se evalúa, tanto en una entrevista como en una reunión de diseño real, es tu capacidad para reducir la ambigüedad, tomar decisiones justificadas y reconocer sus costes.",
        },
        { type: "h2", text: "Paso 1: aclarar requisitos" },
        {
          type: "p",
          text: "Nunca empieces dibujando cajas. Dedica los primeros minutos a preguntar y a acotar. Separa dos tipos de requisitos:",
        },
        {
          type: "list",
          items: [
            "**Funcionales:** qué hace el sistema. Por ejemplo, los usuarios envían mensajes uno a uno y en grupos; ven si el otro está en línea; reciben mensajes que llegaron estando desconectados.",
            "**No funcionales:** cómo de bien lo hace. Latencia objetivo, disponibilidad, consistencia, durabilidad, volumen de usuarios, distribución geográfica.",
          ],
        },
        {
          type: "p",
          text: "Deja explícito lo que queda fuera de alcance. Decir «no voy a cubrir búsqueda de mensajes ni cifrado extremo a extremo en este diseño» demuestra criterio y te permite centrarte en lo importante.",
        },
        { type: "h2", text: "Paso 2: estimaciones de capacidad" },
        {
          type: "p",
          text: "Las estimaciones rápidas, a ojo de buen cubero, te dicen si estás ante un problema que cabe en un servidor o que requiere cientos. No busques precisión, busca el orden de magnitud.",
        },
        {
          type: "code",
          lang: "text",
          code: `Usuarios activos diarios:      10 M
Mensajes por usuario y día:     40
Mensajes por día:              400 M
Mensajes por segundo (media):  400 M / 86 400 s ~ 4 600 msg/s
Pico (x3):                     ~ 14 000 msg/s
Tamaño medio por mensaje:      ~ 200 bytes
Almacenamiento por día:        400 M x 200 B ~ 80 GB
Almacenamiento en 5 años:      80 GB x 365 x 5 ~ 146 TB`,
          caption: "Un día tiene unos 86 400 segundos; redondear a 100 000 simplifica el cálculo mental.",
        },
        {
          type: "p",
          text: "Estas cifras ya guían el diseño: 14 000 escrituras por segundo y 146 TB indican que una sola base de datos relacional sin particionar no bastará.",
        },
        { type: "h2", text: "Paso 3: definir la API" },
        {
          type: "p",
          text: "Escribir los endpoints o mensajes principales obliga a concretar qué entra y qué sale del sistema. Bastan tres o cuatro operaciones, como `POST /mensajes`, `GET /conversaciones/{id}/mensajes?cursor=` y un canal WebSocket para recibir en tiempo real.",
        },
        { type: "h2", text: "Paso 4: diseño de alto nivel" },
        {
          type: "p",
          text: "Ahora sí, dibuja los componentes principales y el flujo de una petición de principio a fin: clientes, balanceador, servicios, almacenamiento, caché y colas. Recorre en voz alta los casos de uso clave sobre el diagrama. Si un flujo no se puede explicar con tu dibujo, falta algo.",
        },
        { type: "h2", text: "Paso 5: profundizar y discutir trade-offs" },
        {
          type: "p",
          text: "Elige los dos o tres componentes más críticos y entra en detalle: el modelo de datos, la clave de particionado, la estrategia de caché, qué ocurre si un componente cae. Para cada decisión, explica la alternativa que descartaste y por qué.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Usa la fórmula «elijo X porque priorizamos Y, a costa de Z». Por ejemplo: «elijo consistencia eventual en los contadores de lectura porque priorizamos baja latencia, a costa de que el número tarde unos segundos en actualizarse».",
        },
        { type: "h2", text: "Errores frecuentes" },
        {
          type: "list",
          items: [
            "Saltar directamente a tecnologías concretas sin haber entendido el problema.",
            "Diseñar para una escala mil veces mayor de la necesaria, añadiendo complejidad que nadie pidió.",
            "Ignorar los modos de fallo: qué pasa si cae la base de datos, si la cola se llena o si un servicio responde lento.",
            "Quedarse callado pensando. En una entrevista, el razonamiento en voz alta es tan importante como el resultado.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "En un equipo real, este mismo proceso suele plasmarse en un documento de diseño (design doc) que se revisa antes de escribir código. Practicarlo te sirve para mucho más que para entrevistas.",
        },
      ],
      keyTakeaways: [
        "Empieza aclarando requisitos funcionales y no funcionales, y lo que queda fuera de alcance.",
        "Las estimaciones de orden de magnitud justifican las decisiones de arquitectura.",
        "Define la API y un diseño de alto nivel antes de profundizar.",
        "Cada decisión importante se acompaña de su alternativa y de su coste.",
      ],
    },
    {
      slug: "diseno-de-sistemas-escalabilidad-y-balanceo-de-carga",
      title: "Escalabilidad vertical, horizontal y balanceo de carga",
      summary:
        "Escalar vertical u horizontalmente, servicios sin estado y algoritmos de balanceo de carga: cómo un sistema pasa de un servidor a cientos.",
      skillId: "diseno-sistemas",
      level: "intermedio",
      minutes: 13,
      blocks: [
        {
          type: "p",
          text: "Escalabilidad es la capacidad de un sistema para atender más carga añadiendo recursos, idealmente de forma proporcional. No es lo mismo que rendimiento: un sistema puede ser rapidísimo con diez usuarios y desplomarse con diez mil. En esta lección vas a ver las dos formas fundamentales de escalar y la pieza que hace posible la segunda: el balanceador de carga.",
        },
        { type: "h2", text: "Escalado vertical" },
        {
          type: "p",
          text: "Escalar verticalmente (scale up) es darle a la misma máquina más CPU, memoria o disco. Es la opción más sencilla: no cambias ni una línea de código. Para muchas aplicaciones, un servidor moderno bien dimensionado aguanta mucho más de lo que se cree.",
        },
        {
          type: "list",
          items: [
            "**Ventajas:** simplicidad, sin problemas de coordinación entre nodos, transacciones locales.",
            "**Límites:** hay un techo físico y el precio crece más rápido que la capacidad.",
            "**Riesgo:** sigue siendo un único punto de fallo; si la máquina cae, cae el servicio.",
          ],
        },
        { type: "h2", text: "Escalado horizontal" },
        {
          type: "p",
          text: "Escalar horizontalmente (scale out) es añadir más máquinas que se reparten el trabajo. En teoría no tiene techo y mejora la disponibilidad, porque la caída de un nodo solo reduce la capacidad. A cambio, introduce un requisito fundamental: los servidores de aplicación deben ser **sin estado**.",
        },
        {
          type: "p",
          text: "Sin estado significa que ninguna petición depende de algo guardado en la memoria de un servidor concreto. Las sesiones van en un almacén compartido como Redis o en un token firmado; los ficheros subidos van a un almacenamiento de objetos, no al disco local. Así cualquier servidor puede atender cualquier petición y puedes añadir o quitar instancias libremente.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Guardar sesiones en memoria local y forzar que cada usuario vaya siempre al mismo servidor (sesiones pegajosas) funciona al principio, pero complica los despliegues y reparte mal la carga. Sácalas a un almacén compartido.",
        },
        { type: "h2", text: "El balanceador de carga" },
        {
          type: "p",
          text: "Un balanceador recibe el tráfico y lo distribuye entre un grupo de servidores sanos. Puede operar en **capa 4** (TCP/UDP, muy rápido, sin mirar el contenido) o en **capa 7** (HTTP, puede enrutar por ruta o cabecera, terminar TLS y reintentar).",
        },
        {
          type: "code",
          lang: "text",
          code: `                 +-------------------+
 clientes  --->  |  Balanceador L7   |
                 +---------+---------+
          +----------------+----------------+
          v                v                v
     +---------+      +---------+      +---------+
     |  app-1  |      |  app-2  |      |  app-3  |   (sin estado)
     +----+----+      +----+----+      +----+----+
          +----------------+----------------+
                  v                 v
            +-----------+     +-----------+
            |   Redis   |     |    BD     |
            +-----------+     +-----------+`,
        },
        { type: "h2", text: "Algoritmos de reparto" },
        {
          type: "list",
          items: [
            "**Round robin:** cada petición al siguiente servidor de la lista. Simple y eficaz si todas las peticiones cuestan parecido.",
            "**Round robin ponderado:** servidores con más capacidad reciben más peticiones.",
            "**Menos conexiones:** envía al servidor con menos conexiones activas; mejor cuando las peticiones tienen duraciones muy dispares.",
            "**Hash de la clave:** la misma clave (usuario, IP) siempre va al mismo servidor. Útil para afinidad de caché; con **hashing consistente** se minimiza la redistribución al añadir o quitar nodos.",
          ],
        },
        { type: "h2", text: "Health checks y autoescalado" },
        {
          type: "p",
          text: "El balanceador consulta periódicamente un endpoint como `/health` en cada instancia y deja de enviarle tráfico si falla. Distingue entre **liveness** (el proceso está vivo) y **readiness** (está listo para recibir tráfico, por ejemplo tras conectar con la base de datos). Combinado con un autoescalador que añade instancias cuando la CPU o la latencia superan un umbral, el sistema se adapta solo a la demanda.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Al escalar horizontalmente, el cuello de botella suele desplazarse a la base de datos. Antes de añadir servidores de aplicación, comprueba dónde está realmente el límite.",
        },
      ],
      keyTakeaways: [
        "El escalado vertical es simple pero tiene techo y es un punto único de fallo.",
        "El escalado horizontal exige servidores sin estado.",
        "Los balanceadores reparten tráfico en capa 4 o 7 y retiran instancias que fallan sus health checks.",
        "Elige el algoritmo de reparto según el perfil de las peticiones; el hashing consistente minimiza redistribuciones.",
      ],
    },
    {
      slug: "diseno-de-sistemas-cache",
      title: "Caché: estrategias e invalidación",
      summary:
        "Cache-aside, write-through y write-behind, TTL, políticas de expulsión e invalidación: cómo usar la caché sin servir datos incorrectos.",
      skillId: "diseno-sistemas",
      level: "avanzado",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "Una caché guarda el resultado de una operación costosa en un almacenamiento más rápido para no repetirla. Leer de memoria tarda microsegundos; una consulta a base de datos, milisegundos; una llamada a otra región, decenas o cientos de milisegundos. Bien usada, la caché reduce latencia y carga de forma drástica. Mal usada, sirve datos incorrectos de forma muy convincente.",
        },
        { type: "h2", text: "Dónde se cachea" },
        {
          type: "list",
          items: [
            "**Navegador y CDN:** respuestas HTTP y ficheros estáticos, controlados con `Cache-Control` y `ETag`.",
            "**Caché en proceso:** un mapa en la memoria de la aplicación. Rapidísima, pero cada instancia tiene la suya y se pierde al reiniciar.",
            "**Caché distribuida:** Redis o Memcached, compartida por todas las instancias.",
            "**Caché de la base de datos:** el propio motor mantiene páginas en memoria; a menudo es la primera que deberías aprovechar.",
          ],
        },
        { type: "h2", text: "Estrategias de lectura y escritura" },
        {
          type: "p",
          text: "La estrategia más extendida es **cache-aside** (carga perezosa): la aplicación busca en la caché; si no está, lee de la base de datos y guarda el resultado.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `async function obtenerPerfil(usuarioId: string): Promise<Perfil> {
  const clave = "perfil:" + usuarioId;
  const enCache = await redis.get(clave);
  if (enCache) return JSON.parse(enCache) as Perfil;

  const perfil = await db.perfiles.buscar(usuarioId);
  await redis.set(clave, JSON.stringify(perfil), { EX: 300 });
  return perfil;
}

async function actualizarPerfil(usuarioId: string, cambios: Partial<Perfil>) {
  await db.perfiles.actualizar(usuarioId, cambios);
  await redis.del("perfil:" + usuarioId); // invalidar, no reescribir
}`,
          caption: "Cache-aside con TTL de 5 minutos e invalidación al escribir.",
        },
        {
          type: "list",
          items: [
            "**Write-through:** cada escritura va a la caché y a la base de datos de forma síncrona. La caché siempre está al día, pero cada escritura es más lenta.",
            "**Write-behind (write-back):** se escribe en la caché y la base de datos se actualiza después, en lote. Escrituras muy rápidas, con riesgo de perder datos si la caché cae.",
            "**Read-through:** como cache-aside, pero la propia caché se encarga de cargar desde la fuente.",
          ],
        },
        { type: "h2", text: "Invalidación: el problema difícil" },
        {
          type: "p",
          text: "Saber cuándo un dato cacheado ha dejado de ser válido es el verdadero reto. Tienes tres herramientas principales:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**TTL (tiempo de vida):** el dato caduca solo tras X segundos. Acota cuánto tiempo puede estar obsoleto. Siempre deberías ponerlo, incluso si invalidas explícitamente.",
            "**Invalidación explícita:** al escribir en la fuente, borras la entrada. Fíjate en que en el ejemplo se borra en lugar de reescribir: si dos escrituras concurrentes reescriben la caché en orden distinto al de la base de datos, la caché queda con el valor antiguo.",
            "**Claves versionadas:** incluyes una versión en la clave (`perfil:42:v7`). Al cambiar el dato, cambias la versión y las entradas antiguas simplemente dejan de leerse y expiran.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cuidado con la estampida (thundering herd): cuando una clave muy popular expira, miles de peticiones van a la vez a la base de datos. Mitígalo con un bloqueo para que solo una petición recalcule, con TTL con variación aleatoria o refrescando antes de que caduque.",
        },
        { type: "h2", text: "Políticas de expulsión" },
        {
          type: "p",
          text: "La memoria es limitada, así que la caché debe decidir qué descartar cuando se llena. **LRU** (menos usado recientemente) es la opción por defecto razonable. **LFU** (menos usado en frecuencia) protege mejor los datos populares a largo plazo. **FIFO** es simple pero rara vez óptimo.",
        },
        { type: "h2", text: "Qué cachear y qué no" },
        {
          type: "p",
          text: "Los mejores candidatos son datos que se leen mucho más de lo que se escriben y que toleran estar algo desactualizados: catálogos, perfiles públicos, configuración, resultados de cálculos costosos. Piensa dos veces antes de cachear saldos, inventario en el momento de la compra o permisos de acceso, donde un dato obsoleto tiene consecuencias graves.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Mide la tasa de aciertos (hit ratio). Una caché con un 20% de aciertos añade complejidad y una llamada de red extra sin apenas beneficio.",
        },
      ],
      keyTakeaways: [
        "Cache-aside es la estrategia más común: lee de la caché y, si falla, de la fuente.",
        "Pon siempre un TTL e invalida borrando, no reescribiendo.",
        "Protege las claves populares contra estampidas al expirar.",
        "Cachea datos muy leídos y tolerantes a estar obsoletos; mide el hit ratio.",
      ],
    },
    {
      slug: "diseno-de-sistemas-bases-de-datos-a-escala",
      title: "Bases de datos a escala: réplicas, particionado y CAP",
      summary:
        "Réplicas de lectura, sharding, claves de particionado y el teorema CAP: cómo escalar el almacenamiento y qué consistencia sacrificas.",
      skillId: "diseno-sistemas",
      level: "avanzado",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "Los servidores de aplicación sin estado escalan fácilmente: añades más. La base de datos es otra historia, porque es precisamente donde vive el estado. Escalarla implica decidir cómo copiar y repartir los datos, y cada decisión tiene consecuencias sobre la consistencia que ven los usuarios.",
        },
        { type: "h2", text: "Replicación" },
        {
          type: "p",
          text: "Replicar es mantener copias de los mismos datos en varios nodos. El modelo más común es **líder-seguidores**: todas las escrituras van al líder, que envía los cambios a las réplicas, y las lecturas se pueden repartir entre ellas.",
        },
        {
          type: "list",
          items: [
            "**Replicación síncrona:** el líder espera a que la réplica confirme. No pierdes datos si el líder cae, pero cada escritura es más lenta y una réplica lenta frena todo.",
            "**Replicación asíncrona:** el líder confirma sin esperar. Escrituras rápidas, pero las réplicas van con retraso (replication lag) y una caída puede perder las últimas escrituras.",
            "**Multi-líder y sin líder:** varios nodos aceptan escrituras, lo que mejora la disponibilidad y la latencia geográfica a cambio de resolver conflictos.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Con réplicas asíncronas, un usuario puede guardar su perfil y, al recargar, ver la versión anterior porque leyó de una réplica retrasada. Para evitarlo, lee del líder durante unos segundos tras escribir (consistencia read-your-writes).",
        },
        { type: "h2", text: "Particionado (sharding)" },
        {
          type: "p",
          text: "Las réplicas escalan las lecturas, pero todas las escrituras siguen yendo a un nodo y todos los datos tienen que caber en él. Para escalar escrituras y almacenamiento, **particionas**: cada nodo guarda solo un subconjunto de los datos.",
        },
        {
          type: "list",
          items: [
            "**Por rango:** usuarios A-M en un shard, N-Z en otro; o por fechas. Facilita consultas por rango, pero tiende a crear puntos calientes.",
            "**Por hash:** `shard = hash(usuario_id) mod N`. Reparte uniformemente, pero las consultas por rango tocan todos los shards y cambiar N mueve casi todos los datos.",
            "**Hashing consistente:** coloca nodos y claves en un anillo; al añadir un nodo solo se mueve una fracción de las claves. Lo usan sistemas como Cassandra y DynamoDB.",
          ],
        },
        {
          type: "code",
          lang: "text",
          code: `Clave de particionado: conversacion_id

hash(conv_17) -> shard B   [mensajes de conv_17 juntos]
hash(conv_42) -> shard A
hash(conv_99) -> shard C

Consulta "mensajes de conv_42"           -> 1 shard  (barata)
Consulta "mensajes de un usuario en todas
           sus conversaciones"           -> N shards (scatter-gather)`,
          caption: "La clave de particionado decide qué consultas son baratas.",
        },
        {
          type: "p",
          text: "Elegir la **clave de particionado** es la decisión más importante: debe repartir la carga de forma uniforme y hacer que las consultas más frecuentes toquen un solo shard. Una mala clave produce un shard caliente que limita todo el sistema, como particionar por país cuando la mitad de tus usuarios están en uno.",
        },
        { type: "h2", text: "El teorema CAP" },
        {
          type: "p",
          text: "CAP dice que, ante una **partición de red** (P) entre nodos, un sistema distribuido debe elegir entre **consistencia** (C, toda lectura ve la última escritura confirmada) y **disponibilidad** (A, todo nodo que funciona responde). Como las particiones de red ocurren sí o sí, la elección real es qué hacer cuando suceden:",
        },
        {
          type: "list",
          items: [
            "**CP:** rechaza peticiones en el lado minoritario para no devolver datos desactualizados. Adecuado para saldos, inventario o reservas.",
            "**AP:** sigue respondiendo con los datos que tiene, aunque estén obsoletos, y reconcilia después. Adecuado para feeds, contadores o carritos de compra.",
          ],
        },
        {
          type: "p",
          text: "El modelo **PACELC** completa la idea: incluso sin particiones (E, else), hay un compromiso entre latencia (L) y consistencia (C). Esperar a que varias réplicas confirmen da consistencia, pero cuesta tiempo en cada operación.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Antes de particionar, agota las opciones más simples: índices adecuados, réplicas de lectura, caché y escalado vertical. El sharding complica joins, transacciones y operaciones, y es difícil de deshacer.",
        },
      ],
      keyTakeaways: [
        "Las réplicas escalan lecturas y aportan tolerancia a fallos; la replicación asíncrona introduce retraso.",
        "El particionado escala escrituras y almacenamiento; la clave de particionado decide qué consultas son baratas.",
        "CAP: durante una partición de red, eliges entre consistencia y disponibilidad.",
        "PACELC recuerda que, sin particiones, hay un compromiso entre latencia y consistencia.",
      ],
    },
    {
      slug: "diseno-de-sistemas-colas-y-eventos",
      title: "Colas, eventos y procesamiento asíncrono",
      summary:
        "Colas de mensajes, publicación/suscripción, garantías de entrega, idempotencia y dead letter queues para desacoplar servicios.",
      skillId: "diseno-sistemas",
      level: "avanzado",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "No todo tiene que pasar mientras el usuario espera. Cuando alguien se registra, debes guardar su cuenta antes de responder, pero el email de bienvenida, la actualización del CRM y el registro en analítica pueden ocurrir unos segundos después. Mover ese trabajo fuera del camino crítico hace el sistema más rápido y más resistente a fallos.",
        },
        { type: "h2", text: "Cola de mensajes" },
        {
          type: "p",
          text: "Una cola es un buffer duradero entre productores y consumidores. El productor deja un mensaje y sigue; uno o varios consumidores lo procesan a su ritmo. Esto aporta tres beneficios:",
        },
        {
          type: "list",
          items: [
            "**Desacoplamiento:** el productor no necesita saber quién procesa el mensaje ni que esté disponible en ese momento.",
            "**Absorción de picos:** si llegan diez mil pedidos en un minuto, la cola los guarda y los consumidores los procesan sin colapsar.",
            "**Escalado independiente:** añades consumidores cuando la cola crece, sin tocar a los productores.",
          ],
        },
        { type: "h2", text: "Colas frente a publicación/suscripción" },
        {
          type: "p",
          text: "En una **cola de trabajo** (RabbitMQ, SQS), cada mensaje lo procesa un solo consumidor: es ideal para repartir tareas. En **publicación/suscripción**, cada mensaje llega a todos los suscriptores interesados: es la base de la arquitectura dirigida por eventos. Un **log de eventos** como Kafka combina ambas ideas: los mensajes se guardan ordenados por partición durante días y cada grupo de consumidores lleva su propio puntero de lectura, lo que permite reprocesar el histórico.",
        },
        {
          type: "code",
          lang: "text",
          code: `                         +--> [facturacion]   genera factura
[servicio-pedidos]       |
   publica          -----+--> [inventario]    reserva stock
 PedidoConfirmado        |
                         +--> [notificaciones] envía email`,
          caption: "Un evento, varios consumidores que no se conocen entre sí.",
        },
        { type: "h2", text: "Garantías de entrega" },
        {
          type: "list",
          items: [
            "**Como máximo una vez:** el mensaje puede perderse, pero nunca se duplica. Aceptable para métricas no críticas.",
            "**Al menos una vez:** el mensaje nunca se pierde, pero puede llegar duplicado si el consumidor falla antes de confirmar. Es la garantía más habitual.",
            "**Exactamente una vez:** muy difícil de lograr de extremo a extremo. En la práctica se consigue combinando al menos una vez con consumidores idempotentes.",
          ],
        },
        {
          type: "code",
          lang: "typescript",
          code: `async function manejarPedidoConfirmado(evento: { id: string; pedidoId: string }) {
  await db.transaccion(async (tx) => {
    const insertado = await tx.eventosProcesados.insertarSiNoExiste(evento.id);
    if (!insertado) return; // duplicado: ya lo procesamos

    await tx.facturas.crearParaPedido(evento.pedidoId);
  });
}`,
          caption: "Consumidor idempotente: registrar el ID del evento en la misma transacción que el efecto.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El problema de la doble escritura: si guardas en la base de datos y luego publicas el evento, el proceso puede caer entre ambos pasos. El patrón **outbox** lo resuelve guardando el evento en una tabla dentro de la misma transacción y publicándolo después desde ahí.",
        },
        { type: "h2", text: "Cuando un mensaje falla" },
        {
          type: "p",
          text: "Si un mensaje falla, reintenta con **retroceso exponencial** y algo de aleatoriedad para no saturar un servicio que se está recuperando. Si sigue fallando tras varios intentos, muévelo a una **dead letter queue** (DLQ) para inspeccionarlo, en lugar de bloquear la cola o descartarlo en silencio. Un mensaje venenoso, que siempre falla, no debería detener el procesamiento del resto.",
        },
        { type: "h2", text: "Orden y contrapresión" },
        {
          type: "p",
          text: "El orden global es caro; normalmente solo necesitas orden **por entidad**, por ejemplo todos los eventos de un mismo pedido. Los sistemas de log lo garantizan dentro de una partición, así que usa el ID de la entidad como clave. Y vigila la longitud de la cola: si crece sin parar, tus consumidores no dan abasto y necesitas escalar o aplicar contrapresión a los productores.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Monitoriza la edad del mensaje más antiguo de cada cola. Es la métrica que mejor refleja si el procesamiento asíncrono va al día.",
        },
      ],
      keyTakeaways: [
        "Las colas desacoplan servicios, absorben picos y permiten escalar consumidores por separado.",
        "Colas de trabajo reparten tareas; pub/sub difunde eventos a varios suscriptores.",
        "Al menos una vez más consumidores idempotentes es el enfoque práctico.",
        "Usa el patrón outbox, reintentos con retroceso y dead letter queues.",
      ],
    },
    {
      slug: "diseno-de-sistemas-caso-practico-acortador-de-urls",
      title: "Caso práctico: diseñar un acortador de URLs",
      summary:
        "Aplica el método completo de diseño de sistemas a un acortador de URLs: requisitos, estimaciones, generación de IDs, caché y escalado.",
      skillId: "diseno-sistemas",
      level: "avanzado",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "Es hora de juntar todo lo aprendido en un problema clásico. Un acortador de URLs parece trivial, pero obliga a pensar en generación de identificadores únicos, sistemas con muchas más lecturas que escrituras, caché y particionado. Vamos a seguir el método paso a paso.",
        },
        { type: "h2", text: "Requisitos" },
        {
          type: "list",
          items: [
            "**Funcionales:** dada una URL larga, devolver una corta y única; al visitar la corta, redirigir a la larga; opcionalmente, alias personalizados y caducidad.",
            "**No funcionales:** redirección con latencia muy baja (p99 inferior a 50 ms), alta disponibilidad, enlaces que no deben ser adivinables de forma trivial.",
            "**Fuera de alcance:** analítica detallada de clics y gestión de cuentas de usuario.",
          ],
        },
        { type: "h2", text: "Estimaciones" },
        {
          type: "code",
          lang: "text",
          code: `Nuevas URLs por mes:          100 M  -> ~40 escrituras/s
Proporción lectura:escritura: 100:1  -> ~4 000 lecturas/s (pico ~12 000)
Tamaño por registro:          ~500 B
Almacenamiento en 10 años:    100 M x 12 x 10 x 500 B ~ 6 TB
Espacio de IDs con base62:    62^7 ~ 3,5 billones de combinaciones`,
          caption: "Siete caracteres en base62 sobran para décadas a este ritmo.",
        },
        {
          type: "p",
          text: "Conclusión clave: el sistema es **intensivo en lecturas**. La redirección es el camino crítico y la caché será protagonista. Las escrituras son modestas.",
        },
        { type: "h2", text: "API" },
        {
          type: "code",
          lang: "http",
          code: `POST /api/urls
Content-Type: application/json

{"url": "https://ejemplo.com/un/articulo/muy/largo", "alias": null}

HTTP/1.1 201 Created
{"codigo": "aZ3kP9q", "corta": "https://ejemplo.link/aZ3kP9q"}

GET /aZ3kP9q
HTTP/1.1 302 Found
Location: https://ejemplo.com/un/articulo/muy/largo`,
        },
        {
          type: "p",
          text: "¿Por qué `302` y no `301`? Una redirección `301` es permanente y el navegador la cachea, así que las visitas posteriores no pasan por tu servidor. Es más eficiente, pero pierdes la capacidad de contar clics o cambiar el destino. Es un trade-off que debes explicitar.",
        },
        { type: "h2", text: "Generar el código corto" },
        {
          type: "list",
          items: [
            "**Hash de la URL** (por ejemplo, los primeros caracteres de un SHA-256 en base62): la misma URL produce el mismo código, pero hay que detectar y resolver colisiones.",
            "**Contador global codificado en base62:** sin colisiones, pero el contador es un punto de coordinación y los códigos son secuenciales y adivinables.",
            "**Rangos preasignados:** cada servidor reserva un bloque de IDs (por ejemplo, de mil en mil) a un servicio central y los consume localmente. Sin coordinación por petición; se pueden barajar los bits para que no sean predecibles.",
            "**Aleatorio con comprobación:** generar siete caracteres aleatorios e insertar con restricción `UNIQUE`; si colisiona, se reintenta. Con un espacio de 3,5 billones, las colisiones son raras durante mucho tiempo.",
          ],
        },
        {
          type: "code",
          lang: "typescript",
          code: `const ALFABETO = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function aBase62(n: bigint): string {
  if (n === 0n) return "0";
  let resultado = "";
  while (n > 0n) {
    resultado = ALFABETO[Number(n % 62n)] + resultado;
    n = n / 62n;
  }
  return resultado;
}`,
          caption: "Codificar un ID numérico en base62.",
        },
        { type: "h2", text: "Diseño de alto nivel" },
        {
          type: "code",
          lang: "text",
          code: `cliente -> CDN / balanceador -> servicio de redirección (sin estado)
                                     |  1. buscar en Redis
                                     |  2. si falla, leer de la BD y cachear
                                     v
                     Redis (caché)    BD clave-valor particionada por código
                                     ^
cliente -> servicio de creación -----+  (rango de IDs del servicio de contadores)
                                     |
                                     +--> cola --> analítica de clics (asíncrona)`,
        },
        {
          type: "p",
          text: "El modelo de datos es simple: `codigo` (clave), `url_destino`, `creado_en` y `expira_en`. Como no hay joins y el acceso es siempre por clave, una base de datos clave-valor o un SQL particionado por `codigo` encajan muy bien. Los códigos aleatorios reparten la carga uniformemente entre shards.",
        },
        { type: "h2", text: "Caché y escalado" },
        {
          type: "p",
          text: "El tráfico de enlaces sigue una ley de potencias: un pequeño porcentaje recibe la mayoría de visitas. Una caché de Redis con LRU que guarde los enlaces más populares absorberá la mayor parte de las lecturas. Como los enlaces casi nunca cambian, la invalidación es sencilla: TTL largo y borrado explícito si se edita o elimina.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Registra los clics publicando un evento en una cola en lugar de escribir en la base de datos durante la redirección. Así la analítica nunca añade latencia al camino crítico.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No olvides el abuso: valida las URLs de destino contra listas de dominios maliciosos y aplica rate limiting a la creación. Un acortador abierto es una herramienta perfecta para campañas de phishing.",
        },
      ],
      keyTakeaways: [
        "Las estimaciones revelan que es un sistema intensivo en lecturas: la caché es central.",
        "Rangos preasignados o códigos aleatorios con restricción UNIQUE evitan coordinación por petición.",
        "302 permite medir y cambiar destinos; 301 ahorra tráfico pero cede el control al navegador.",
        "La analítica va por una cola para no penalizar la redirección.",
      ],
    },
  ],
};

export default track;
