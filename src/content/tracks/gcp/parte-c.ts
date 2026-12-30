import type { Lesson } from "../../types";

/** Google Cloud desde cero (formato guiado): datos, mensajes y producción. Ver docs/curriculum/gcp.md. */
const lessons: Lesson[] = [
  // ───────────────────────────── Datos y mensajes ─────────────────────────────
  {
    slug: "gcp-cloud-sql-base-relacional-gestionada",
    title: "Cloud SQL: tu base relacional gestionada",
    summary: "Crea una instancia de Cloud SQL con IP privada, alta disponibilidad y backups, y conecta tu app sin contraseña y sin agotar las conexiones.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 9,
    module: "Datos y mensajes",
    objective: "crear una instancia de Cloud SQL segura y conectar tu app sin contraseña y sin agotar conexiones.",
    blocks: [
      {
        type: "p",
        text: "La app de delivery guarda pedidos, restaurantes y clientes en PostgreSQL, instalado a mano en una VM. Alguien tiene que aplicar parches, hacer backups y despertarse a las tres de la mañana si el disco se llena. Además, nunca probaron restaurar un backup. ¿Y si Google se encargara de todo eso?",
      },
      {
        type: "term",
        term: "Base de datos gestionada",
        definition: "una base de datos en la que el proveedor se encarga de instalarla, actualizarla, respaldarla y reemplazar el servidor si falla. Tú solo te ocupas de tus tablas y tus consultas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como vivir en un departamento con encargado. Tú decides cómo amueblas (tus tablas), pero el encargado arregla las cañerías, revisa el ascensor y tiene la llave de repuesto. Pagas un poco más que por una casa sola, pero duermes tranquilo.",
      },
      { type: "h2", text: "Una instancia lista para producción" },
      {
        type: "p",
        text: "**Cloud SQL** ofrece PostgreSQL, MySQL y SQL Server gestionados. Es la opción por defecto para una app con datos relacionales. Lo que cambia entre una instancia de prueba y una de producción son unas pocas opciones:",
      },
      {
        type: "code",
        lang: "bash",
        code: `gcloud sql instances create sql-pedidos-prod \\
  --database-version=POSTGRES_16 --tier=db-custom-2-8192 \\
  --region=southamerica-east1 \\
  --availability-type=REGIONAL \\
  --no-assign-ip --network=vpc-pedidos \\
  --backup-start-time=03:00 --enable-point-in-time-recovery \\
  --database-flags=cloudsql.iam_authentication=on \\
  --deletion-protection`,
        caption: "Alta disponibilidad, solo IP privada, backups con recuperación a un momento exacto y protección contra borrado.",
      },
      {
        type: "list",
        items: [
          "`--availability-type=REGIONAL`: una copia en espera en otra zona que toma el control si la principal falla.",
          "`--no-assign-ip` y `--network`: la base solo tiene IP privada en tu VPC.",
          "`--enable-point-in-time-recovery`: permite restaurar la base a un minuto exacto, por ejemplo justo antes de un `DELETE` equivocado.",
          "`--deletion-protection`: evita que alguien borre la instancia por error.",
        ],
      },
      {
        type: "term",
        term: "Alta disponibilidad",
        definition: "tener una copia lista en otra zona que toma el lugar de la principal en pocos segundos o minutos si esta falla, sin que tengas que hacer nada.",
      },
      {
        type: "check",
        question: "A las 15:42 alguien ejecuta un `DELETE` sin `WHERE` y borra todos los pedidos del día. ¿Qué opción de la lista te salva?",
        options: [
          "La alta disponibilidad, porque la copia en otra zona todavía tiene los datos de antes del borrado.",
          "La recuperación a un momento exacto: restauras la base tal como estaba a las 15:41.",
          "La protección contra borrado, que impide borrar los datos de la base.",
        ],
        answer: 1,
        explanation: "La copia de alta disponibilidad replica todo al instante, incluido el `DELETE`. La protección contra borrado cuida la instancia, no las filas. Solo la recuperación a un momento exacto te devuelve los datos de antes del error.",
      },
      { type: "h2", text: "Conectar sin contraseña" },
      {
        type: "term",
        term: "Conector de Cloud SQL",
        definition: "una librería oficial (para Node.js, Python, Java y Go) que abre una conexión cifrada a la instancia y verifica con IAM que tu app tiene permiso para conectarse.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { Connector, IpAddressTypes, AuthTypes } from "@google-cloud/cloud-sql-connector";
import pg from "pg";

const connector = new Connector();
const opciones = await connector.getOptions({
  instanceConnectionName: "pedidos-prod-4821:southamerica-east1:sql-pedidos-prod",
  ipType: IpAddressTypes.PRIVATE,
  authType: AuthTypes.IAM, // usa la cuenta de servicio, no una contraseña
});

export const pool = new pg.Pool({
  ...opciones,
  user: "sa-api-pedidos@pedidos-prod-4821.iam",
  database: "pedidos",
  max: 5, // conexiones por instancia de Cloud Run
});`,
      },
      {
        type: "p",
        text: "El conector arma la conexión segura y, con `AuthTypes.IAM`, usa el token de la cuenta de servicio en lugar de una contraseña. El usuario de la base es la propia cuenta, creada con `gcloud sql users create … --type=cloud_iam_service_account`. La app necesita además el rol `roles/cloudsql.client`. No hay ninguna contraseña que robar.",
      },
      { type: "h2", text: "La cuenta que nadie hace: conexiones" },
      {
        type: "term",
        term: "Pool de conexiones",
        definition: "un grupo de conexiones abiertas a la base que tu app reutiliza, en lugar de abrir una nueva para cada consulta.",
      },
      {
        type: "p",
        text: "Cada base acepta un número máximo de conexiones. Cada instancia de Cloud Run abre su propio pool. La cuenta es simple: **instancias máximas × tamaño del pool** no debe superar lo que acepta la base. Con 20 instancias y pools de 5 necesitas 100 conexiones.",
      },
      {
        type: "try",
        prompt: "Tu base acepta 100 conexiones y reservas 10 para tareas de mantenimiento. La API tiene pools de 5. ¿Cuál es el `--max-instances` más alto que puedes ponerle sin riesgo? ¿Qué harías si necesitas más instancias?",
        answer: "Quedan 90 conexiones para la API: 90 ÷ 5 = 18 instancias como máximo. Si necesitas más, puedes achicar el pool (por ejemplo a 3), usar una instancia de base más grande que acepte más conexiones o poner un agrupador de conexiones gestionado delante de la base.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: dejar la base con IP pública y una contraseña simple «solo mientras probamos». Los bots encuentran bases expuestas en horas. Usa IP privada desde el primer día y, para conectarte desde tu computadora, el Cloud SQL Auth Proxy.",
      },
      {
        type: "check",
        question: "Durante un pico la API empieza a fallar con «too many connections». Cloud Run escaló a 60 instancias. ¿Cuál es la causa más probable?",
        options: [
          "La base es demasiado lenta para las consultas del pico y las conexiones se van acumulando.",
          "60 instancias por el tamaño del pool superan el máximo de conexiones de la base.",
          "Cloud SQL no admite tantas conexiones desde Cloud Run sin un balanceador.",
        ],
        answer: 1,
        explanation: "El error dice justamente que se acabaron las conexiones. La solución es poner un `--max-instances` acorde, achicar el pool o ampliar la capacidad de la base.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cloud SQL cubre la mayoría de las apps, pero no todas. En la próxima lección vas a ver Firestore, Spanner y otras opciones, y sobre todo cómo elegir.",
      },
    ],
    keyTakeaways: [
      "Cloud SQL es PostgreSQL, MySQL o SQL Server gestionados: la opción por defecto para datos relacionales.",
      "En producción: alta disponibilidad, IP privada, recuperación a un momento exacto y protección contra borrado.",
      "Conecta con el conector oficial y autenticación IAM, sin contraseñas.",
      "Instancias máximas por tamaño del pool no debe superar las conexiones de la base.",
    ],
  },
  {
    slug: "gcp-firestore-spanner-y-como-elegir",
    title: "Firestore, Spanner y cómo elegir base de datos",
    summary: "Cuándo conviene Firestore (documentos), Spanner (relacional global), Bigtable o Memorystore en lugar de Cloud SQL, y cómo probar Firestore con el emulador.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 8,
    module: "Datos y mensajes",
    objective: "elegir entre Cloud SQL, Firestore, Spanner y otras opciones según cómo tu app lee y escribe datos.",
    blocks: [
      {
        type: "p",
        text: "El equipo móvil de la app de delivery quiere que el repartidor vea en tiempo real cuando el restaurante marca un pedido como listo, incluso con mala señal. Al mismo tiempo, el equipo de pagos quiere una base que nunca se detenga y funcione en varios países a la vez. Cloud SQL no es la mejor respuesta para ninguno de los dos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Elegir base de datos es como elegir un mueble para guardar cosas. Una planilla con columnas fijas (relacional) es perfecta para facturas. Una caja de fichas, donde cada ficha puede tener datos distintos (documentos), sirve para perfiles. No hay un mueble mejor; hay uno que encaja con lo que guardas y cómo lo buscas.",
      },
      { type: "h2", text: "Firestore: documentos y tiempo real" },
      {
        type: "term",
        term: "Documento",
        definition: "un registro con campos y valores, parecido a un objeto JSON, como `{ estado: \"listo\", total: 25 }`. Los documentos se agrupan en colecciones, como `pedidos`.",
      },
      {
        type: "p",
        text: "**Firestore** es una base de documentos sin servidores que administrar. Sus librerías para web y móvil pueden escuchar cambios en tiempo real y seguir funcionando sin conexión. Se cobra por lecturas, escrituras y almacenamiento, y cada consulta necesita un índice: los simples se crean solos y los compuestos los declaras tú.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { Firestore, FieldValue } from "@google-cloud/firestore";

const db = new Firestore();

// Transacción: descuenta stock solo si alcanza
export async function reservar(platoId: string, cantidad: number) {
  const ref = db.collection("platos").doc(platoId);
  await db.runTransaction(async (tx) => {
    const plato = await tx.get(ref);
    const stock = plato.get("stock") ?? 0;
    if (stock < cantidad) throw new Error("Sin stock");
    tx.update(ref, { stock: FieldValue.increment(-cantidad) });
  });
}`,
      },
      {
        type: "p",
        text: "El código abre el documento del plato dentro de una **transacción**: lee el stock, verifica que alcance y lo descuenta. Si otro pedido modifica el mismo plato al mismo tiempo, Firestore reintenta la transacción, así nunca vendes más platos de los que hay.",
      },
      {
        type: "check",
        question: "El panel de los repartidores tiene que mostrar al instante cuando un pedido cambia a «listo», incluso si el celular pierde señal un rato. ¿Qué base encaja mejor?",
        options: [
          "Cloud SQL, consultando cada cinco segundos desde el celular si el pedido cambió.",
          "Firestore, con librerías móviles que escuchan cambios en tiempo real y funcionan sin conexión.",
          "BigQuery, porque procesa muchos datos y responde rápido a consultas sobre pedidos.",
        ],
        answer: 1,
        explanation: "Escuchar cambios en tiempo real y tolerar la falta de señal son justo lo que ofrecen las librerías móviles de Firestore. Consultar cada pocos segundos gasta batería y carga la base; BigQuery es para análisis, no para la app.",
      },
      { type: "h2", text: "Spanner y el resto del catálogo" },
      {
        type: "term",
        term: "Spanner",
        definition: "una base relacional con SQL que se reparte sola entre muchas máquinas e incluso regiones, sin perder consistencia. Pensada para sistemas enormes que no pueden detenerse.",
      },
      {
        type: "compare",
        caption: "Qué base elegir según el problema",
        columns: ["Base", "Cuándo elegirla"],
        rows: [
          { label: "Datos relacionales típicos", values: ["Cloud SQL", "La opción por defecto para casi cualquier app"] },
          { label: "Apps web y móviles en tiempo real", values: ["Firestore", "Documentos, sin servidores, funciona sin conexión"] },
          { label: "Relacional a escala global", values: ["Spanner", "Cuando una sola base de Cloud SQL ya no alcanza"] },
          { label: "Series de tiempo masivas", values: ["Bigtable", "Millones de escrituras por segundo, como lecturas de sensores"] },
          { label: "Caché y sesiones", values: ["Memorystore", "Redis o Valkey gestionados, en memoria"] },
        ],
      },
      {
        type: "p",
        text: "También existe **AlloyDB**, compatible con PostgreSQL y pensada para más rendimiento que Cloud SQL. La regla práctica: empieza con Cloud SQL y cambia solo cuando tengas un número concreto (latencia, volumen de escrituras, disponibilidad entre regiones) que lo justifique.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico en Spanner: usar claves primarias que crecen en orden (un número autoincremental o una fecha). Todas las escrituras nuevas caen en el mismo tramo de datos y un solo servidor hace todo el trabajo. Usa identificadores aleatorios como UUID.",
      },
      {
        type: "try",
        prompt: "Antes de tocar la nube, quieres probar la función `reservar` en tu computadora sin gastar ni ensuciar datos reales. ¿Cómo lo harías?",
        answer: "Con el emulador de Firestore: `gcloud emulators firestore start` levanta una base local y la variable `FIRESTORE_EMULATOR_HOST` hace que la librería se conecte a ella. Tus tests pueden crear platos, llamar a `reservar` y verificar el stock sin tocar Google Cloud.",
      },
      {
        type: "check",
        question: "Una startup lanza su primera versión: usuarios, pedidos y pagos con relaciones entre tablas y unos pocos miles de clientes. ¿Qué base elegirías?",
        options: [
          "Spanner, por si algún día crece mucho y necesita varias regiones.",
          "Cloud SQL: relacional, conocida y suficiente para esa escala.",
          "Bigtable, porque es la más rápida para cualquier tipo de datos.",
        ],
        answer: 1,
        explanation: "Elegir por un futuro hipotético suele salir caro y complicado. Cloud SQL cubre esa escala de sobra; si algún día un número concreto lo exige, se migra. Bigtable no tiene relaciones ni SQL de uso general.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus servicios ya guardan datos. Ahora necesitan avisarse cosas entre sí sin esperarse unos a otros: «se creó un pedido», «se cobró un pago». Para eso está Pub/Sub.",
      },
    ],
    keyTakeaways: [
      "Cloud SQL es la opción por defecto; cambia solo con un motivo medible.",
      "Firestore guarda documentos, escucha cambios en tiempo real y funciona sin conexión en móviles.",
      "Spanner es relacional y global; evita en él claves que crecen en orden.",
      "Usa los emuladores para probar tu código de datos sin tocar la nube.",
    ],
  },
  {
    slug: "gcp-pub-sub-mensajeria-y-eventos",
    title: "Pub/Sub: mensajes entre servicios",
    summary: "Desacopla servicios con Pub/Sub: temas, suscripciones pull y push, confirmación de mensajes, reintentos, cola de fallidos, orden por clave e idempotencia.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 9,
    module: "Datos y mensajes",
    objective: "diseñar un tema con suscripciones, reintentos y cola de mensajes fallidos, y escribir un consumidor idempotente.",
    blocks: [
      {
        type: "p",
        text: "Cuando un cliente confirma un pedido, pasan cuatro cosas: se avisa al restaurante, se cobra, se asigna un repartidor y se manda un correo. Si la API hace todo seguido y el servicio de correos se cuelga, el cliente se queda esperando y el pedido falla. ¿Por qué el correo tendría que frenar el pedido?",
      },
      {
        type: "term",
        term: "Tema",
        definition: "un canal con nombre, como `pedidos-creados`, donde un servicio publica mensajes sin saber quién los va a leer.",
      },
      {
        type: "term",
        term: "Suscripción",
        definition: "la fila de mensajes de un consumidor concreto. Cada suscripción de un tema recibe su propia copia de cada mensaje.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un grupo de mensajería del trabajo. Alguien escribe «entró un pedido» una sola vez y cada integrante lo lee a su ritmo. Si el de correos está ocupado, el mensaje lo espera; los demás no se enteran ni se frenan.",
      },
      { type: "h2", text: "Publicar una vez, consumir muchas" },
      {
        type: "diagram",
        caption: "La API publica una vez; cada suscripción recibe su copia y la procesa a su propio ritmo.",
        layout: "nested",
        root: {
          label: "Tema pedidos-creados",
          highlight: true,
          children: [
            { label: "Suscripción cobros", sub: "worker de pagos" },
            { label: "Suscripción restaurantes", sub: "avisa al local" },
            { label: "Suscripción correos", sub: "manda la confirmación" },
          ],
        },
      },
      {
        type: "p",
        text: "Las suscripciones pueden ser **pull** (tu proceso pide los mensajes), **push** (Pub/Sub los envía a la URL de tu servicio, por ejemplo uno de Cloud Run) o de **exportación** directa a BigQuery o Cloud Storage. Si el servicio de correos cae una hora, sus mensajes se acumulan y los procesa al volver.",
      },
      {
        type: "check",
        question: "Agregas un nuevo servicio que calcula puntos de fidelidad por cada pedido. ¿Qué tienes que cambiar en la API que publica?",
        options: [
          "Agregar en la API una llamada al servicio de puntos justo después de publicar cada pedido.",
          "Nada: creas una suscripción nueva en el tema y el servicio de puntos recibe su copia.",
          "Publicar el mensaje dos veces, una para cada servicio que lo necesita.",
        ],
        answer: 1,
        explanation: "Esa es la ventaja de desacoplar: quien publica no conoce a los consumidores. Agregar uno nuevo es crear otra suscripción, sin tocar la API.",
      },
      { type: "h2", text: "Confirmar, reintentar y no perder nada" },
      {
        type: "term",
        term: "Confirmación (ack)",
        definition: "el aviso que el consumidor le da a Pub/Sub para decir «este mensaje ya lo procesé, no me lo mandes más». Si no llega a tiempo, Pub/Sub lo reenvía.",
      },
      {
        type: "p",
        text: "Pub/Sub entrega **al menos una vez**: si tu `ack` no llega dentro del plazo, el mensaje vuelve. Y si un mensaje falla siempre (por ejemplo, porque viene mal armado), lo mejor es apartarlo después de varios intentos en un **tema de mensajes fallidos** (*dead-letter*), donde alguien lo revisa sin trabar al resto.",
      },
      {
        type: "code",
        lang: "bash",
        code: `gcloud pubsub topics create pedidos-creados
gcloud pubsub topics create pedidos-creados-fallidos

gcloud pubsub subscriptions create cobros \\
  --topic=pedidos-creados --ack-deadline=60 \\
  --min-retry-delay=10s --max-retry-delay=600s \\
  --dead-letter-topic=pedidos-creados-fallidos \\
  --max-delivery-attempts=5`,
        caption: "Reintentos cada vez más espaciados y, tras 5 intentos, el mensaje va al tema de fallidos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Para mover mensajes al tema de fallidos, el agente de servicio de Pub/Sub (una cuenta que administra Google) necesita permiso de publicar en ese tema y de suscriptor en la suscripción original. Sin esos permisos, los mensajes que fallan se reintentan para siempre en silencio.",
      },
      { type: "h2", text: "Un consumidor idempotente" },
      {
        type: "code",
        lang: "typescript",
        code: `import { PubSub, Message } from "@google-cloud/pubsub";

const sub = new PubSub().subscription("cobros", { flowControl: { maxMessages: 20 } });

sub.on("message", async (msg: Message) => {
  try {
    const pedido = JSON.parse(msg.data.toString());
    await cobrarSiNoSeCobro(pedido.id, pedido.total); // revisa antes de cobrar
    msg.ack();
  } catch {
    msg.nack(); // vuelve a intentarse más tarde
  }
});`,
        caption: "`cobrarSiNoSeCobro` registra el id del pedido para no cobrar dos veces.",
      },
      {
        type: "p",
        text: "El consumidor procesa hasta 20 mensajes a la vez (`flowControl`). Si el cobro sale bien, confirma con `ack`; si falla, `nack` lo devuelve para reintentar. Como un mensaje puede llegar dos veces, cobrar se hace solo si ese pedido no figura ya como cobrado.",
      },
      {
        type: "try",
        prompt: "Necesitas que los mensajes de un mismo pedido («creado», «pagado», «entregado») se procesen en orden, pero los de pedidos distintos en paralelo. ¿Cómo lo pedirías a Pub/Sub?",
        answer: "Publicando cada mensaje con una clave de ordenación igual al id del pedido y activando el orden en la suscripción (`--enable-message-ordering`). Los mensajes con la misma clave llegan en orden; los de claves distintas se siguen procesando en paralelo.",
      },
      {
        type: "check",
        question: "El servicio de cobros procesa un mensaje, cobra, y se apaga justo antes de enviar el `ack`. ¿Qué pasa?",
        options: [
          "El mensaje se pierde, porque Pub/Sub ya lo entregó una vez y lo da por recibido.",
          "Pub/Sub reenvía el mensaje; si el consumidor no es idempotente, cobra dos veces.",
          "Pub/Sub sabe que el cobro se hizo y no lo reenvía al consumidor.",
        ],
        answer: 1,
        explanation: "Pub/Sub no sabe qué hizo tu código, solo si recibió el `ack`. Sin confirmación, reenvía. Por eso el consumidor tiene que verificar que ese pedido no se cobró antes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con los servicios conversando por mensajes, la app genera muchísimos datos. Para analizarlos sin frenar la base de la app existe BigQuery.",
      },
    ],
    keyTakeaways: [
      "Un tema reparte cada mensaje a todas sus suscripciones; quien publica no conoce a los consumidores.",
      "La entrega es al menos una vez: confirma con `ack` y haz consumidores idempotentes.",
      "Configura reintentos con espera y un tema de mensajes fallidos, con los permisos del agente de servicio.",
      "Las claves de ordenación dan orden por entidad sin perder paralelismo.",
    ],
  },
  {
    slug: "gcp-bigquery-analitica-a-escala",
    title: "BigQuery: analítica sin servidores",
    summary: "Analiza millones de filas con BigQuery: datasets, cobro por datos leídos, tablas particionadas y agrupadas, y cómo estimar el costo antes de consultar.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 9,
    module: "Datos y mensajes",
    objective: "crear una tabla particionada y escribir consultas que lean solo lo necesario para no pagar de más.",
    blocks: [
      {
        type: "p",
        text: "El gerente quiere saber cuántos pedidos hubo por ciudad cada hora del último año. Si lanzas esa consulta en la base de la app, la pones lentísima justo cuando los clientes están pidiendo. Los datos para analizar necesitan su propio lugar, pensado para recorrer millones de filas en segundos.",
      },
      {
        type: "term",
        term: "Almacén de datos",
        definition: "una base pensada para analizar grandes volúmenes de datos (reportes, tendencias), no para atender a la app pedido por pedido.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La base de la app es la caja del supermercado: atiende a un cliente por vez, rápido. BigQuery es la oficina donde se analizan las ventas de todo el año. Separarlas evita que el analista frene la fila de la caja.",
      },
      { type: "h2", text: "Cómo cobra: por datos leídos" },
      {
        type: "p",
        text: "**BigQuery** no tiene servidores que encender. Las tablas viven en **datasets** (grupos de tablas con una ubicación fija), y en el modelo por demanda pagas por los **bytes que lee cada consulta**, con un tramo gratuito mensual. Guarda los datos por columna, así que solo pagas las columnas que pides.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`SELECT *` con `LIMIT 10` **no** abarata la consulta: BigQuery lee todas las columnas de toda la tabla y recién después recorta. Para mirar datos usa la vista previa de la tabla, que es gratis, y en las consultas pide solo las columnas que necesitas.",
      },
      {
        type: "check",
        question: "Una tabla tiene 50 columnas y necesitas el total de pedidos por ciudad. ¿Qué consulta cuesta menos?",
        options: [
          "`SELECT * FROM pedidos` y sumar en una planilla.",
          "`SELECT ciudad, COUNT(*) FROM pedidos GROUP BY ciudad`.",
          "`SELECT * FROM pedidos LIMIT 1000` y contar en la app.",
        ],
        answer: 1,
        explanation: "BigQuery cobra por columnas leídas. La segunda lee una sola columna (`ciudad`); las otras leen las 50. El `LIMIT` no cambia cuántos datos se recorren.",
      },
      { type: "h2", text: "Particionar y agrupar" },
      {
        type: "term",
        term: "Partición",
        definition: "una división de la tabla, normalmente por día. Si filtras por fecha, BigQuery lee solo los días que pediste.",
      },
      {
        type: "term",
        term: "Clustering",
        definition: "ordenar los datos dentro de cada partición por algunas columnas, como `ciudad`, para que BigQuery salte los bloques que no coinciden con tu filtro.",
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE analitica.pedidos (
  creado_ts   TIMESTAMP NOT NULL,
  ciudad      STRING,
  restaurante STRING,
  total       NUMERIC
)
PARTITION BY DATE(creado_ts)
CLUSTER BY ciudad
OPTIONS (require_partition_filter = TRUE);

SELECT ciudad, COUNT(*) AS pedidos, SUM(total) AS ventas
FROM analitica.pedidos
WHERE DATE(creado_ts) BETWEEN '2026-12-01' AND '2026-12-07'
GROUP BY ciudad;`,
        caption: "`require_partition_filter` rechaza consultas sin filtro de fecha, que leerían la tabla entera.",
      },
      {
        type: "p",
        text: "La tabla se parte por el día del pedido y se ordena por ciudad. La consulta lee solo siete particiones y tres columnas. En una tabla de un año, eso puede ser una fracción pequeña de lo que costaría leerla entera. La opción `require_partition_filter` protege de quien se olvida el `WHERE`.",
      },
      {
        type: "try",
        prompt: "Antes de ejecutar una consulta grande, quieres saber cuánto va a leer. ¿Qué harías desde la consola o desde la terminal?",
        answer: "En la consola, el editor muestra arriba a la derecha cuántos datos va a procesar la consulta antes de ejecutarla. Desde la terminal, `bq query --use_legacy_sql=false --dry_run '…'` hace la misma estimación sin cobrar. También puedes poner `--maximum_bytes_billed` para que la consulta falle si pasaría de un límite.",
      },
      { type: "h2", text: "Quién puede ver qué" },
      {
        type: "p",
        text: "Los permisos se dan sobre el dataset o la tabla: `roles/bigquery.dataViewer` para leer datos y `roles/bigquery.jobUser` en el proyecto donde se ejecutan (y se pagan) las consultas. Para datos sensibles hay seguridad por fila y por columna, por ejemplo para que el equipo de México solo vea los pedidos de México.",
      },
      {
        type: "check",
        question: "Una analista tiene `roles/bigquery.dataViewer` en el dataset `analitica`, pero al consultar recibe un error de permisos para crear trabajos. ¿Qué le falta?",
        options: [
          "`roles/owner` en el proyecto, porque es el único que puede crear trabajos.",
          "`roles/bigquery.jobUser` en el proyecto desde donde ejecuta la consulta.",
          "Que el dataset sea público dentro de la organización.",
        ],
        answer: 1,
        explanation: "Leer datos y ejecutar consultas son permisos distintos. Cada consulta es un trabajo que corre en un proyecto, y ese proyecto paga. `jobUser` permite ejecutarlas sin dar más acceso a los datos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes la app completa: red, cómputo, datos y mensajes. Ahora empieza la parte de producción. Lo primero: enterarte de qué pasa antes de que te lo cuente un cliente enojado.",
      },
    ],
    keyTakeaways: [
      "BigQuery es un almacén de datos sin servidores para análisis, separado de la base de la app.",
      "En el modelo por demanda pagas por bytes leídos: elige columnas y nunca confíes en `LIMIT` para ahorrar.",
      "Particiona por fecha, agrupa por las columnas que filtras y exige filtro de partición.",
      "Estima antes de ejecutar con la vista previa del editor o `--dry_run`.",
    ],
  },

  // ───────────────────────────── En producción ─────────────────────────────
  {
    slug: "gcp-observabilidad-cloud-logging-y-monitoring",
    title: "Saber qué pasa: logs, métricas y trazas",
    summary: "Escribe logs estructurados, búscalos en Cloud Logging, crea alertas útiles en Cloud Monitoring y sigue una petición lenta con Cloud Trace.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 9,
    module: "En producción",
    objective: "escribir logs estructurados, buscarlos en Cloud Logging y proponer una alerta útil para tu servicio.",
    blocks: [
      {
        type: "p",
        text: "Un cliente escribe: «mi pedido ped-981 se cobró pero nunca llegó al restaurante». Tienes tres servicios, decenas de instancias y miles de pedidos por hora. Sin buenas herramientas, encontrar qué pasó con ese pedido es buscar una aguja en un pajar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el tablero y la caja negra de un avión. Los **logs** son la caja negra: qué pasó, momento a momento. Las **métricas** son los relojes del tablero: velocidad, combustible. Las **trazas** son el plan de vuelo marcado con cuánto tardó cada tramo.",
      },
      { type: "h2", text: "Logs que se pueden buscar" },
      {
        type: "term",
        term: "Log estructurado",
        definition: "una línea de log escrita como JSON, con campos con nombre (`severity`, `pedidoId`), en lugar de texto libre. Permite filtrar por cada campo.",
      },
      {
        type: "p",
        text: "En Cloud Run y GKE, todo lo que tu app escribe en la salida estándar llega solo a **Cloud Logging**. Si escribes JSON, Google reconoce campos especiales como `severity` (la gravedad) y `message`, y el resto queda disponible para filtrar.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `type Gravedad = "INFO" | "WARNING" | "ERROR";

export function log(severity: Gravedad, message: string, datos: object = {}) {
  console.log(JSON.stringify({ severity, message, ...datos }));
}

log("ERROR", "No se pudo avisar al restaurante", {
  pedidoId: "ped-981",
  restauranteId: "rest-12",
});`,
      },
      {
        type: "p",
        text: "Cada llamada escribe una sola línea JSON. Ahora en el **Explorador de registros** puedes buscar exactamente lo que necesitas, con condiciones que se unen como «y»:",
      },
      {
        type: "code",
        lang: "text",
        code: `resource.type="cloud_run_revision"
severity>=ERROR
jsonPayload.pedidoId="ped-981"`,
        caption: "Todos los errores del pedido ped-981, en cualquier servicio de Cloud Run del proyecto.",
      },
      {
        type: "check",
        question: "Tu app escribe logs como `Error en pedido ped-981: timeout`. ¿Qué problema tiene para investigar?",
        options: [
          "Ninguno, el texto se entiende bien y Cloud Logging lo indexa solo por campos.",
          "No se puede filtrar por campos ni por gravedad de forma confiable: todo queda como texto.",
          "Cloud Logging no acepta texto libre y descarta las líneas que no son JSON.",
        ],
        answer: 1,
        explanation: "Cloud Logging guarda el texto, pero buscar por partes de una frase es frágil y la gravedad no queda marcada. Con JSON, `pedidoId` y `severity` son campos exactos.",
      },
      { type: "h2", text: "Métricas y alertas que importan" },
      {
        type: "term",
        term: "SLO (objetivo de nivel de servicio)",
        definition: "una meta medible de calidad, como «el 99,9 % de los pedidos responde bien en los últimos 28 días». Sirve para decidir cuándo alertar.",
      },
      {
        type: "p",
        text: "**Cloud Monitoring** ya recibe métricas de tus servicios: pedidos por segundo, errores, latencia, uso de CPU. Una mala alerta suena por cada pico de un minuto y el equipo aprende a ignorarla. Una buena alerta se basa en un SLO: suena cuando estás gastando el margen de error demasiado rápido.",
      },
      {
        type: "try",
        prompt: "Propón una alerta útil para la API de pedidos y una que sería ruido. ¿Qué diferencia hay entre las dos?",
        answer: "Útil: «más del 2 % de los pedidos devuelve error durante 10 minutos», porque afecta a clientes y pide acción. Ruido: «la CPU pasó del 70 % un minuto», porque Cloud Run escala solo y no siempre hay un problema. Una buena alerta mide lo que sufre el usuario y siempre requiere que alguien haga algo.",
      },
      { type: "h2", text: "Trazas: dónde se fue el tiempo" },
      {
        type: "term",
        term: "Traza",
        definition: "el recorrido completo de una petición a través de tus servicios, con cuánto tardó cada paso. Se ve en Cloud Trace.",
      },
      {
        type: "p",
        text: "Si instrumentas tu app con **OpenTelemetry** (un estándar abierto para medir aplicaciones), Cloud Trace muestra que el pedido tardó 3 segundos y que 2,5 fueron una consulta a la base. Y si tus logs incluyen el identificador de la traza, saltas del log al recorrido completo con un clic.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cloud Logging cobra por volumen ingerido después de un tramo gratuito. Dejar logs de depuración encendidos en un servicio con mucho tráfico puede costar más que el servicio. Revisa qué logs pesan más y exclúyelos o reduce su nivel.",
      },
      {
        type: "check",
        question: "La API está lenta, pero la CPU y la memoria están normales. ¿Qué herramienta te dice qué paso de la petición tarda?",
        options: [
          "Las métricas de CPU de Cloud Monitoring, separadas por cada instancia.",
          "Una traza en Cloud Trace, que muestra el tiempo de cada paso.",
          "El presupuesto de facturación, que muestra qué servicio se usa más.",
        ],
        answer: 1,
        explanation: "Si los recursos están normales, la demora está probablemente en una llamada a otro servicio o a la base. La traza muestra exactamente qué tramo se lleva el tiempo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ahora que ves lo que pasa, toca proteger lo más delicado de tu app: contraseñas, claves de APIs y el cifrado de tus datos.",
      },
    ],
    keyTakeaways: [
      "Logs, métricas y trazas responden preguntas distintas: qué pasó, cómo está y dónde se fue el tiempo.",
      "Escribe logs en JSON con `severity` y los ids de tu negocio para poder filtrarlos.",
      "Alerta por lo que sufre el usuario, idealmente con SLOs, no por cada pico.",
      "Los logs cuestan por volumen: no dejes la depuración encendida en producción.",
    ],
  },
  {
    slug: "gcp-secret-manager-y-cloud-kms",
    title: "Secretos y cifrado: Secret Manager y Cloud KMS",
    summary: "Guarda contraseñas y claves en Secret Manager, entrégaselas a Cloud Run sin exponerlas y cifra un bucket con una clave propia de Cloud KMS.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 9,
    module: "En producción",
    objective: "guardar un secreto en Secret Manager, dárselo a Cloud Run y cifrar un bucket con una clave propia.",
    blocks: [
      {
        type: "p",
        text: "Un desarrollador sube por error el archivo `.env` al repositorio. Adentro está la clave de la pasarela de pagos. Pocas horas después hay cobros extraños. Los secretos repartidos en archivos, variables y mensajes de chat terminan filtrándose; necesitan un único lugar con candado y registro de quién los usa.",
      },
      {
        type: "term",
        term: "Secreto",
        definition: "un dato que da acceso a algo, como una contraseña o la clave de una API externa. En Secret Manager cada secreto tiene versiones que no se pueden modificar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Secret Manager es como la caja fuerte del hotel con registro. Solo abren quienes figuran en la lista, cada apertura queda anotada y, si cambias la combinación, la vieja deja de servir. Nadie anda con la combinación escrita en un papel.",
      },
      { type: "h2", text: "Guardar y entregar un secreto" },
      {
        type: "code",
        lang: "bash",
        code: `printf '%s' "$CLAVE_PASARELA" | gcloud secrets create pasarela-api-key \\
  --replication-policy=automatic --data-file=-

# Solo la API puede leer ESTE secreto
gcloud secrets add-iam-policy-binding pasarela-api-key \\
  --member=serviceAccount:sa-api-pedidos@pedidos-prod-4821.iam.gserviceaccount.com \\
  --role=roles/secretmanager.secretAccessor

# Cloud Run lo entrega como variable de entorno, versión fija
gcloud run services update api-pedidos --update-secrets=PASARELA_API_KEY=pasarela-api-key:3`,
        caption: "`printf '%s'` evita guardar un salto de línea al final del secreto.",
      },
      {
        type: "p",
        text: "El primer comando crea el secreto leyendo el valor de una variable, sin escribirlo en un archivo. El segundo da permiso de lectura solo a la cuenta de la API. El tercero le dice a Cloud Run que cargue la **versión 3** como variable. Rotar es agregar una versión nueva y deshabilitar la anterior.",
      },
      {
        type: "p",
        text: "Lo mismo, escrito como archivo de configuración del servicio. Fíjate en que el valor nunca aparece: solo el nombre del secreto y su versión.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: api-pedidos
spec:
  template:
    spec:
      serviceAccountName: sa-api-pedidos@pedidos-prod-4821.iam.gserviceaccount.com
      containers:
        - image: southamerica-east1-docker.pkg.dev/pedidos-prod-4821/apps/api-pedidos:1.4.2
          env:
            - name: DB_PASSWORD
              valueFrom:
                secretKeyRef: { name: db-password, key: "3" }`,
        caption: "Se aplica con `gcloud run services replace servicio.yaml`; `key` es la versión del secreto.",
      },
      {
        type: "check",
        question: "Un compañero despliega con `--set-env-vars=DB_PASSWORD=Sup3rClave`. ¿Cuál es el problema?",
        options: [
          "Ninguno: las variables de entorno son privadas y solo las ve el contenedor que corre.",
          "La contraseña queda en texto plano en la configuración del servicio y en el historial de comandos.",
          "Cloud Run no acepta variables con mayúsculas y el despliegue falla al validar.",
        ],
        answer: 1,
        explanation: "Las variables normales son parte de la configuración de la revisión: cualquiera con permiso de lectura sobre el servicio las ve. Con `--set-secrets` solo viaja la referencia, y el valor lo lee la app con su identidad.",
      },
      { type: "h2", text: "Cifrado con tu propia clave" },
      {
        type: "term",
        term: "Cloud KMS",
        definition: "el servicio de Google Cloud para crear y administrar claves de cifrado. Las claves se agrupan en llaveros (*keyrings*) que viven en una ubicación.",
      },
      {
        type: "term",
        term: "CMEK (clave administrada por el cliente)",
        definition: "una clave de Cloud KMS que controlas tú y que un servicio, como Cloud Storage, usa para cifrar tus datos. Si la deshabilitas, los datos quedan ilegibles.",
      },
      {
        type: "p",
        text: "Google cifra todo en reposo por defecto, con claves que administra él. Algunas normas o contratos exigen que la clave la controle tu empresa: poder rotarla, auditar cada uso o «apagarla». Para eso existe CMEK, y la clave tiene que estar en la **misma ubicación** que el recurso.",
      },
      {
        type: "code",
        lang: "bash",
        code: `gcloud kms keyrings create kr-datos --location=southamerica-east1
gcloud kms keys create key-comprobantes --keyring=kr-datos \\
  --location=southamerica-east1 --purpose=encryption --rotation-period=90d

# El agente de servicio de Cloud Storage debe poder usar la clave
gcloud storage service-agent --project=pedidos-prod-4821 \\
  --authorize-cmek=projects/pedidos-prod-4821/locations/southamerica-east1/keyRings/kr-datos/cryptoKeys/key-comprobantes`,
        caption: "Después, el bucket se crea o actualiza con `--default-encryption-key=` y esa misma ruta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: crear la clave en `global` o en otra región y querer usarla en un bucket de `southamerica-east1`. Falla. Otro error típico: olvidar darle permiso al agente de servicio de Cloud Storage sobre la clave, y la creación del bucket falla con un error de permisos.",
      },
      {
        type: "try",
        prompt: "Tu bucket de comprobantes está en `US-CENTRAL1`. ¿En qué ubicación crearías el llavero y la clave? ¿Qué rol necesita el agente de servicio de Cloud Storage?",
        answer: "En `us-central1`, la misma ubicación del bucket (las mayúsculas no importan). El agente de servicio necesita `roles/cloudkms.cryptoKeyEncrypterDecrypter` sobre la clave; el comando `gcloud storage service-agent --authorize-cmek` se lo da.",
      },
      {
        type: "check",
        question: "¿Quién debería tener el rol para usar la clave y descifrar datos (`cryptoKeyEncrypterDecrypter`)?",
        options: [
          "Todo el equipo de desarrollo, por si alguien necesita leer los datos durante un incidente.",
          "Solo el agente del servicio que cifra los datos (como el de Cloud Storage), no quienes administran las claves.",
          "Los administradores de KMS, que ya tienen `cloudkms.admin` y gestionan el ciclo de vida de las claves.",
        ],
        answer: 1,
        explanation: "Conviene separar funciones: quien administra claves no debería poder usarlas para leer datos, y quien usa la clave es el servicio, no una persona. Así nadie tiene, por sí solo, todo el poder.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes configurar cada pieza de forma segura. Falta que esa configuración llegue a producción sola, siempre igual y sin claves guardadas: el camino del commit a producción.",
      },
    ],
    keyTakeaways: [
      "Guarda los secretos en Secret Manager, con permiso de lectura por secreto.",
      "Entrégaselos a Cloud Run con `--set-secrets` o `secretKeyRef`, nunca como variables en texto plano.",
      "Con CMEK, la clave de Cloud KMS va en la misma ubicación que el recurso.",
      "El agente de servicio necesita permiso para usar la clave; las personas, idealmente no.",
    ],
    practice: ["gcp-cloud-run-servicio-yaml", "gcp-bucket-cmek-y-ciclo-de-vida"],
  },
  {
    slug: "gcp-del-commit-a-produccion",
    title: "Del commit a producción: Cloud Build, Terraform y despliegues sin claves",
    summary: "Un pipeline que prueba, construye y despliega en Cloud Run con Cloud Build, infraestructura en Terraform y GitHub Actions autenticado sin claves.",
    skillId: "gcp",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "leer un pipeline de Cloud Build que prueba, construye y despliega, y explicar cómo se autentica sin claves.",
    blocks: [
      {
        type: "p",
        text: "Hoy, en la app de delivery, desplegar es que Martín ejecute comandos desde su laptop. Cuando Martín está de vacaciones nadie despliega, y una vez subió una versión sin correr los tests. Además, su laptop tiene una clave de una cuenta de servicio con permisos de editor. Hay que automatizarlo.",
      },
      {
        type: "term",
        term: "Pipeline (CI/CD)",
        definition: "una serie de pasos automáticos que corre en cada cambio de código: probar, construir y desplegar, siempre igual y sin depender de la computadora de nadie.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la línea de producción de una fábrica de alimentos. Cada lote pasa por los mismos controles en el mismo orden; si uno falla, el lote no sale. Nadie lo lleva a mano al camión saltándose el control porque «está apurado».",
      },
      { type: "h2", text: "Un pipeline con Cloud Build" },
      {
        type: "term",
        term: "Cloud Build",
        definition: "el servicio de Google Cloud que ejecuta los pasos de un pipeline, cada uno dentro de un contenedor, a partir de un archivo `cloudbuild.yaml`.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `steps:
  - name: node:24
    entrypoint: bash
    args: ["-c", "npm ci && npm test"]
  - name: gcr.io/cloud-builders/docker
    args: ["build", "-t", "$_IMG:$SHORT_SHA", "."]
  - name: gcr.io/cloud-builders/docker
    args: ["push", "$_IMG:$SHORT_SHA"]
  - name: gcr.io/google.com/cloudsdktool/cloud-sdk:slim
    entrypoint: gcloud
    args: ["run", "deploy", "api-pedidos", "--image=$_IMG:$SHORT_SHA", "--region=southamerica-east1", "--service-account=sa-api-pedidos@$PROJECT_ID.iam.gserviceaccount.com", "--no-allow-unauthenticated"]
substitutions:
  _IMG: southamerica-east1-docker.pkg.dev/pedidos-prod-4821/apps/api-pedidos
serviceAccount: projects/pedidos-prod-4821/serviceAccounts/sa-build@pedidos-prod-4821.iam.gserviceaccount.com
options: { logging: CLOUD_LOGGING_ONLY }`,
        caption: "Cuatro pasos en orden: si uno falla, los siguientes no corren.",
      },
      {
        type: "p",
        text: "Paso por paso: corre los tests; construye la imagen etiquetada con el commit (`$SHORT_SHA`); la sube a Artifact Registry; y despliega con la cuenta de la app y sin acceso anónimo. El build corre con su propia cuenta `sa-build`, y como no es la predeterminada, los logs van a Cloud Logging (`CLOUD_LOGGING_ONLY`).",
      },
      {
        type: "check",
        question: "Un test falla en el primer paso. ¿Qué pasa con producción?",
        options: [
          "Se despliega igual, pero con una advertencia en el resumen del pipeline.",
          "Nada: el pipeline se detiene y la versión anterior sigue funcionando.",
          "Se despliega la imagen anterior con la etiqueta `latest`.",
        ],
        answer: 1,
        explanation: "Los pasos corren en orden y un fallo detiene el build. Esa es la garantía: a producción solo llega lo que pasó los controles.",
      },
      {
        type: "p",
        text: "Si un paso necesita un secreto (por ejemplo, migrar la base), declaras el secreto en `availableSecrets.secretManager` con un nombre de variable, y en ese paso lo pides con `secretEnv`. El valor nunca queda escrito en el archivo. La lista `images` registra además qué imagen produjo cada build.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "La cuenta `sa-build` necesita poco: `roles/artifactregistry.writer` en el repositorio, `roles/run.developer` para desplegar y `roles/iam.serviceAccountUser` solo sobre la cuenta de la app. Nada de `roles/editor`.",
      },
      { type: "h2", text: "Desde GitHub, sin claves" },
      {
        type: "term",
        term: "Workload Identity Federation",
        definition: "un mecanismo que permite que un sistema externo, como GitHub Actions, demuestre quién es y reciba un token temporal de Google Cloud, sin ninguna clave guardada.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `permissions:
  contents: read
  id-token: write   # GitHub emite un token que dice qué repositorio es
steps:
  - uses: actions/checkout@v7
  - uses: google-github-actions/auth@v3
    with:
      workload_identity_provider: projects/123456789/locations/global/workloadIdentityPools/github/providers/delivery
      service_account: sa-deploy@pedidos-prod-4821.iam.gserviceaccount.com`,
        caption: "Fragmento de un job de GitHub Actions: el permiso `id-token: write` es imprescindible.",
      },
      {
        type: "p",
        text: "GitHub emite un token firmado que dice «soy el repositorio `delivery/api`, rama `main`». Google Cloud lo verifica contra las condiciones que configuraste en el proveedor y entrega un token temporal de `sa-deploy`. Si alguien copia el workflow en otro repositorio, la condición no se cumple y no recibe nada.",
      },
      { type: "h2", text: "La infraestructura también es código" },
      {
        type: "p",
        text: "Las redes, buckets y servicios también conviene declararlos en archivos. **Terraform**, con el proveedor `google`, es la herramienta más usada: describes lo que quieres, revisas el plan (la lista de cambios que va a hacer) en cada propuesta de cambio del repositorio y el pipeline lo aplica. Terraform anota lo que ya creó en un archivo de estado, que se guarda en un bucket con versionado. Terraform tiene su propia ruta en Forja.",
      },
      {
        type: "try",
        prompt: "Quieres probar la versión nueva con el 10 % de los usuarios antes de pasarle todo. ¿Cómo cambiarías el último paso del pipeline usando lo que viste de revisiones en Cloud Run?",
        answer: "Desplegar con `--no-traffic --tag=candidata` y después mover el 10 % con `gcloud run services update-traffic api-pedidos --to-tags=candidata=10`. Si las métricas y los errores se ven bien, pasas al 100 %; si no, vuelves al 0 %. Cloud Deploy puede automatizar esta promoción entre entornos.",
      },
      {
        type: "check",
        question: "¿Por qué Workload Identity Federation es más seguro que guardar una clave JSON en los secretos de GitHub?",
        options: [
          "Porque da más permisos al pipeline y así no hace falta administrar roles para cada repositorio de GitHub.",
          "Porque no hay credenciales de larga duración que filtrar: cada ejecución recibe un token temporal si viene del repo permitido.",
          "Porque GitHub cifra mejor las claves federadas que los secretos comunes, y nunca las muestra en los logs.",
        ],
        answer: 1,
        explanation: "Una clave guardada sirve desde cualquier lugar hasta que alguien la borra. Con federación no existe tal clave: el token dura poco y solo se entrega si se cumplen las condiciones del repositorio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya llega sola a producción. Queda la última pieza: que la factura no te dé sustos, que nadie pueda romper las reglas básicas y conocer los errores que más se repiten.",
      },
    ],
    keyTakeaways: [
      "Un pipeline prueba, construye y despliega siempre igual: si un paso falla, no llega a producción.",
      "Cloud Build usa su propia cuenta de servicio con permisos mínimos y secretos de Secret Manager.",
      "Workload Identity Federation deja desplegar desde GitHub sin claves guardadas.",
      "Declara la infraestructura con Terraform y prueba versiones nuevas con una parte del tráfico.",
    ],
    practice: ["gcp-cloud-build-pipeline-seguro"],
  },
  {
    slug: "gcp-costos-guardarrailes-y-errores-comunes",
    title: "Costos, guardarraíles y errores típicos",
    summary: "Encuentra de dónde sale un gasto con la exportación de facturación, impón reglas con políticas de organización y evita los errores más comunes.",
    skillId: "gcp",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "encontrar de dónde sale un gasto inesperado, aplicar políticas de organización básicas y evitar los errores más comunes en producción.",
    blocks: [
      {
        type: "p",
        text: "Llega la factura del mes y es el triple de lo normal. Nadie sabe por qué. Mientras investigas, encuentras un bucket público que alguien creó en un proyecto de pruebas y una VM con el puerto 22 abierto. Las tres cosas tienen la misma raíz: nadie estaba mirando y no había reglas que lo impidieran.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las barandas de una ruta de montaña. No manejan por ti, pero evitan que un descuido termine en el precipicio. Las políticas de organización son esas barandas: siguen ahí aunque alguien tenga permiso para manejar como quiera.",
      },
      { type: "h2", text: "¿De dónde sale el gasto?" },
      {
        type: "term",
        term: "Exportación de facturación",
        definition: "una opción que copia cada línea de tu facturación a una tabla de BigQuery, con proyecto, servicio, etiquetas y costo, para analizarla con SQL.",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT
  project.id AS proyecto,
  service.description AS servicio,
  ROUND(SUM(cost), 2) AS costo
FROM \`facturacion.gcp_billing_export_v1_XXXXXX\`
WHERE invoice.month = '202612'
GROUP BY proyecto, servicio
ORDER BY costo DESC
LIMIT 10;`,
        caption: "Los diez proyectos y servicios que más gastaron en el mes (sin restar créditos).",
      },
      {
        type: "p",
        text: "Actívala desde el primer día: solo guarda datos desde que la enciendes. Con las etiquetas que viste al principio (`equipo`, `entorno`) puedes agrupar también por equipo. Y el **Recomendador** te sugiere ahorros concretos: VMs subutilizadas, discos sin usar, IPs reservadas que nadie usa.",
      },
      {
        type: "check",
        question: "La factura se triplicó. La consulta muestra que casi todo es BigQuery en el proyecto `analitica-dev`. ¿Qué revisarías primero?",
        options: [
          "Las VMs de producción, porque suelen ser lo más caro de cualquier factura.",
          "Las consultas más caras de ese proyecto, como una que corre cada hora sobre una tabla sin particionar.",
          "El precio de Cloud Storage, por si subió la tarifa del almacenamiento que usan las tablas de BigQuery.",
        ],
        answer: 1,
        explanation: "La exportación ya te dijo dónde está el gasto. En BigQuery por demanda, el sospechoso habitual es una consulta repetida que lee tablas enteras. Particionar y limitar los bytes facturados lo corrige.",
      },
      { type: "h2", text: "Guardarraíles: políticas de organización" },
      {
        type: "term",
        term: "Política de organización",
        definition: "una regla que se aplica a una organización, carpeta o proyecto y prohíbe ciertas configuraciones para todos, sin importar qué roles de IAM tengan.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `# politica.yaml: nadie puede crear claves de cuentas de servicio
name: organizations/123456789012/policies/iam.disableServiceAccountKeyCreation
spec:
  rules:
    - enforce: true`,
        caption: "Se aplica con `gcloud org-policies set-policy politica.yaml`.",
      },
      {
        type: "list",
        items: [
          "`iam.disableServiceAccountKeyCreation`: sin claves JSON de cuentas de servicio.",
          "`storage.publicAccessPrevention`: ningún bucket puede ser público.",
          "`compute.vmExternalIpAccess`: VMs sin IP pública.",
          "`gcp.resourceLocations`: solo las regiones que tu empresa permite.",
          "`iam.allowedPolicyMemberDomains`: solo identidades de tu dominio.",
        ],
      },
      {
        type: "p",
        text: "Antes de forzar una política en toda la organización, pruébala en **modo de simulación**: te muestra qué recursos existentes la incumplirían, sin romper nada. Y para ver los riesgos que ya existen, **Security Command Center** revisa tus proyectos y lista hallazgos como buckets públicos, firewalls abiertos o claves viejas, ordenados por gravedad.",
      },
      {
        type: "try",
        prompt: "Con las políticas de la lista, ¿cuáles habrían evitado el bucket público y la VM expuesta del comienzo de la lección?",
        answer: "`storage.publicAccessPrevention` habría impedido que el bucket se volviera público, y `compute.vmExternalIpAccess` habría impedido darle IP pública a la VM (con IAP no la necesita para SSH). Las dos aplican aunque quien lo intente tenga permisos de administrador del proyecto.",
      },
      { type: "h2", text: "Los errores que más se repiten" },
      {
        type: "compare",
        caption: "Errores típicos en Google Cloud y cómo evitarlos",
        columns: ["El error", "La defensa"],
        rows: [
          { label: "Permisos", values: ["`roles/editor` a apps y personas", "Roles predefinidos, a grupos, sobre el recurso"] },
          { label: "Credenciales", values: ["Claves JSON en repositorios", "Servidor de metadatos y Workload Identity Federation"] },
          { label: "Escalado", values: ["Cloud Run sin `--max-instances`", "Un máximo acorde a la base y al presupuesto"] },
          { label: "Datos", values: ["Base con IP pública y sin recuperación a un momento exacto", "IP privada, backups probados, protección contra borrado"] },
          { label: "Costos", values: ["Recursos olvidados y logs de depuración", "Presupuestos, etiquetas, exportación y limpieza"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las APIs que cobran por uso (BigQuery por demanda, mapas, modelos de IA) pueden generar un gasto enorme en horas si una clave se filtra o un bucle se descontrola. El presupuesto solo avisa: pon además **cuotas** por API y por usuario, que sí cortan.",
      },
      {
        type: "check",
        question: "Tu empresa quiere garantizar que ningún proyecto, ni siquiera uno de pruebas creado mañana, tenga buckets públicos. ¿Qué usas?",
        options: [
          "Un recordatorio fijo en la wiki del equipo, para que nadie cree buckets públicos en ningún proyecto.",
          "La política de organización `storage.publicAccessPrevention`, aplicada en la organización.",
          "Revisar los buckets a mano cada mes y cerrar los que estén públicos.",
        ],
        answer: 1,
        explanation: "Una política de organización se hereda a todos los proyectos, incluso los nuevos, y se aplica sin importar los roles. Los recordatorios y las revisiones manuales dependen de que nadie se olvide.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: sabes organizar proyectos, dar permisos justos, desplegar en Cloud Run, elegir datos y mensajería, y operar en producción. El mejor siguiente paso es construir una app pequeña de punta a punta con todo esto y resolver los ejercicios de práctica de Google Cloud.",
      },
    ],
    keyTakeaways: [
      "Exporta la facturación a BigQuery desde el primer día y usa etiquetas para repartir costos.",
      "Las políticas de organización son reglas que aplican a todos, sin importar los roles de IAM.",
      "Prueba las políticas en modo de simulación y revisa los riesgos en Security Command Center.",
      "Presupuestos avisan; las cuotas cortan. Usa los dos en APIs que cobran por uso.",
    ],
  },
];

export default lessons;
