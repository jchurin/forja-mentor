import type { Lesson } from "../../types";

/** Azure desde cero (formato guiado): contenedores, datos, mensajes y producción. Ver docs/curriculum/azure.md. */
const lessons: Lesson[] = [
  {
    slug: "azure-contenedores-acr-container-apps-y-aks",
    title: "Contenedores: Container Registry, Container Apps y AKS",
    summary: "Guarda imágenes en Azure Container Registry, despliégalas en Container Apps con escalado automático y decide cuándo hace falta AKS.",
    skillId: "azure",
    level: "intermedio",
    minutes: 9,
    module: "Dónde corre tu app",
    objective: "publicar una imagen en ACR, desplegarla en Container Apps y decidir cuándo hace falta AKS.",
    blocks: [
      {
        type: "p",
        text: "El equipo ya empaqueta la API de pedidos en una imagen de Docker, y además tiene un worker que procesa la cola de cobros. Quieren correr las dos cosas en Azure, que escalen solas con la demanda y no tener que aprender a operar un clúster de Kubernetes para lograrlo.",
      },
      {
        type: "term",
        term: "Imagen de contenedor",
        definition: "un paquete con tu app y todo lo que necesita para correr (librerías, runtime, configuración), que se ejecuta igual en cualquier lugar. Se construye con herramientas como Docker.",
      },
      {
        type: "term",
        term: "Azure Container Registry (ACR)",
        definition: "un registro privado de Azure donde guardas tus imágenes de contenedor para que tus servicios las descarguen.",
      },
      { type: "h2", text: "Paso 1: guardar la imagen en ACR" },
      {
        type: "code",
        lang: "bash",
        code: `az acr create -g rg-plataforma-prod -n acrtiendaprod \\
  --sku Standard --admin-enabled false

# Construye la imagen en la nube y la etiqueta con versión y commit
az acr build -r acrtiendaprod \\
  -t pedidos-api:1.8.3 -t pedidos-api:$(git rev-parse --short HEAD) .`,
      },
      {
        type: "p",
        text: "`--admin-enabled false` apaga el usuario administrador del registro, que es una contraseña compartida: los servicios descargan imágenes con su identidad administrada y el rol `AcrPull`. `az acr build` construye la imagen en Azure a partir de tu `Dockerfile`, sin necesitar Docker instalado.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No despliegues la etiqueta `latest`. Cambia de contenido con cada build, así que no sabes qué versión está corriendo ni puedes volver a la anterior con seguridad. Usa una versión (`1.8.3`) o el commit.",
      },
      { type: "h2", text: "Paso 2: correrla en Container Apps" },
      {
        type: "term",
        term: "Azure Container Apps",
        definition: "un servicio que corre tus contenedores y los escala solo, incluso hasta cero, sin que veas ni administres servidores ni Kubernetes.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Container Apps es como un servicio de catering que trae tantos meseros como invitados haya. Tú das la receta (la imagen) y la regla («un mesero cada 50 invitados»); ellos se ocupan de contratar y despedir. Kubernetes sería tener tu propio restaurante con personal fijo.",
      },
      {
        type: "code",
        lang: "bash",
        code: `az containerapp create -g rg-pedidos-prod -n ca-pedidos-api \\
  --environment cae-tienda-prod \\
  --image acrtiendaprod.azurecr.io/pedidos-api:1.8.3 \\
  --registry-server acrtiendaprod.azurecr.io --registry-identity system \\
  --ingress external --target-port 8080 \\
  --min-replicas 1 --max-replicas 20 \\
  --scale-rule-name http --scale-rule-type http \\
  --scale-rule-http-concurrency 50`,
      },
      {
        type: "list",
        items: [
          "`--environment`: el entorno donde viven varias apps; comparte red y logs.",
          "`--registry-identity system`: descarga la imagen de ACR con identidad administrada, sin contraseña.",
          "`--ingress external --target-port 8080`: recibe tráfico de internet y lo manda al puerto 8080 del contenedor.",
          "Las reglas de escala: entre 1 y 20 réplicas, una más cada 50 pedidos simultáneos.",
        ],
      },
      {
        type: "p",
        text: "Cada despliegue crea una **revisión** nueva que no se modifica. Puedes mandar el 10 % del tráfico a la revisión nueva y el resto a la anterior, y subir de a poco si todo va bien. Para el worker de cobros, la regla de escala puede mirar cuántos mensajes hay en la cola.",
      },
      {
        type: "check",
        question: "El entorno de pruebas casi no se usa de noche. ¿Qué configuración ahorra más?",
        options: [
          "`--min-replicas 0`, para que escale a cero cuando no hay tráfico.",
          "`--max-replicas 1`, para limitar el gasto a una sola copia.",
          "Una VM encendida todo el día con el contenedor, que tiene precio fijo.",
        ],
        answer: 0,
        explanation: "Con mínimo cero, si no hay tráfico no corre ninguna réplica de pago por uso. El costo es que la primera visita espera a que arranque una. En producción, con tráfico constante, suele convenir mínimo uno.",
      },
      { type: "h2", text: "¿Y Kubernetes?" },
      {
        type: "term",
        term: "AKS (Azure Kubernetes Service)",
        definition: "Kubernetes gestionado por Azure: Azure opera el cerebro del clúster y tú decides los nodos, la red, los complementos y cuándo actualizar.",
      },
      {
        type: "compare",
        caption: "Container Apps frente a AKS",
        columns: ["Container Apps", "AKS"],
        rows: [
          { label: "Qué administras", values: ["Tus apps y sus reglas de escala", "Nodos, red, complementos y actualizaciones"] },
          { label: "Escala a cero", values: ["Sí", "Con configuración extra"] },
          { label: "APIs de Kubernetes", values: ["No las ves", "Todas: Helm, operadores, CRDs"] },
          { label: "Equipo ideal", values: ["Pequeño o mediano", "Con experiencia en Kubernetes"] },
        ],
      },
      {
        type: "p",
        text: "Empieza por Container Apps si tienes un puñado de APIs y workers. Elige AKS cuando necesites funciones concretas de Kubernetes, control fino de los nodos o una plataforma para muchos equipos. Como ambos usan imágenes estándar, migrar más adelante es razonable. En AKS, los pods usan **Workload ID** para tener identidad sin secretos.",
      },
      {
        type: "try",
        prompt: "Una startup de tres personas tiene una API y un worker en contenedores. Un asesor les recomienda AKS «porque es lo que usan las grandes». ¿Qué les dirías?",
        answer: "Que empiecen con Container Apps: les da escalado automático, revisiones y escala a cero sin tener que operar un clúster ni seguir el ciclo de actualizaciones de Kubernetes, que AKS exige. Si algún día necesitan algo propio de Kubernetes, sus imágenes sirven igual en AKS.",
      },
      {
        type: "check",
        question: "Container Apps tiene que descargar la imagen privada de ACR. ¿Cuál es la forma más segura?",
        options: [
          "Activar el usuario administrador de ACR y pasar su contraseña como secreto de la app.",
          "Hacer público el registro.",
          "Usar la identidad administrada de la app con el rol `AcrPull` sobre el registro.",
        ],
        answer: 2,
        explanation: "La identidad administrada con `AcrPull` solo permite descargar imágenes y no tiene contraseña que filtrar. El usuario administrador es una credencial compartida con permisos amplios.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código ya corre en Azure. Ahora necesita guardar datos de pedidos y clientes de forma confiable. En el próximo módulo empiezas por las bases relacionales gestionadas.",
      },
    ],
    keyTakeaways: [
      "ACR guarda tus imágenes; apaga el usuario administrador y descarga con identidad y `AcrPull`.",
      "Etiqueta imágenes con versión o commit, nunca despliegues `latest`.",
      "Container Apps escala solo, hasta cero, y crea revisiones para repartir tráfico.",
      "AKS da Kubernetes completo a cambio de operar el clúster: elígelo cuando de verdad lo necesites.",
    ],
  },

  // ───────────────────────────── Datos y mensajes ─────────────────────────────
  {
    slug: "azure-sql-y-postgresql-gestionados",
    title: "Bases relacionales gestionadas: Azure SQL y PostgreSQL",
    summary: "Azure SQL Database y PostgreSQL flexible: qué te ahorran, autenticación solo con Entra ID, usuarios para identidades, backups y failover.",
    skillId: "azure",
    level: "intermedio",
    minutes: 9,
    module: "Datos y mensajes",
    objective: "elegir una base relacional gestionada, conectarle tu app sin contraseña y explicar cómo se recupera de un error.",
    blocks: [
      {
        type: "p",
        text: "Los pedidos de la tienda tienen clientes, productos, pagos y envíos, todo relacionado. Podrías instalar una base de datos en una VM, pero entonces tú haces las copias de seguridad, los parches y la alta disponibilidad. Un error en cualquiera de esas tareas, y se pierden ventas.",
      },
      {
        type: "term",
        term: "Base de datos gestionada",
        definition: "una base de datos que Azure instala, actualiza, respalda y mantiene disponible por ti. Tú solo creas tablas, consultas y defines quién entra.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Instalar tu propia base es como tener un auto: lo manejas, pero también cambias el aceite y lo llevas al mecánico. Una base gestionada es como un leasing con mantenimiento incluido: sigues manejando, y el mantenimiento lo hace otro.",
      },
      { type: "h2", text: "Las opciones" },
      {
        type: "compare",
        caption: "Bases relacionales gestionadas más usadas en Azure",
        columns: ["Motor", "Ideal si"],
        rows: [
          { label: "Azure SQL Database", values: ["SQL Server", "Tu equipo usa .NET o SQL Server"] },
          { label: "Azure Database for PostgreSQL (servidor flexible)", values: ["PostgreSQL", "Usas PostgreSQL o quieres un motor abierto"] },
          { label: "Azure Database for MySQL (servidor flexible)", values: ["MySQL", "Tu app ya usa MySQL"] },
        ],
      },
      {
        type: "p",
        text: "Todas incluyen copias de seguridad automáticas, parches y opciones de alta disponibilidad entre zonas. En Azure SQL eliges el tamaño por **vCores** (núcleos virtuales); la variante **serverless** se pausa cuando no se usa y cobra por segundo, ideal para desarrollo, aunque la primera consulta tras una pausa tarda.",
      },
      {
        type: "check",
        question: "La base de desarrollo se usa unas horas por día y nadie la toca los fines de semana. ¿Qué opción de Azure SQL ahorra más?",
        options: [
          "Una base con muchos vCores fijos, por si acaso.",
          "Una base serverless con pausa automática.",
          "Instalar SQL Server en una VM grande.",
        ],
        answer: 1,
        explanation: "Serverless se pausa cuando no hay actividad y cobra por segundo de uso, así que paga casi nada cuando nadie la usa. Para una API de producción con latencia estricta, la pausa podría molestar.",
      },
      { type: "h2", text: "Sin contraseñas: solo Entra ID" },
      {
        type: "code",
        lang: "bash",
        code: `az sql server create -g rg-pedidos-prod -n sql-pedidos-prod \\
  -l brazilsouth --enable-ad-only-auth \\
  --external-admin-principal-type Group \\
  --external-admin-name "dba-pedidos" --external-admin-sid "$GRUPO_ID" \\
  --minimal-tls-version 1.2

az sql db create -g rg-pedidos-prod -s sql-pedidos-prod -n pedidos \\
  --edition GeneralPurpose --family Gen5 --capacity 2 --zone-redundant true`,
      },
      {
        type: "p",
        text: "`--enable-ad-only-auth` deja entrar solo con identidades de Entra ID: no hay usuario y contraseña de SQL que filtrar. El administrador es un **grupo** (`dba-pedidos`), no una persona. Después, conectado como ese administrador, creas un usuario de base para la identidad administrada de la app:",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Dentro de la base "pedidos"
CREATE USER [app-pedidos-prod] FROM EXTERNAL PROVIDER;
ALTER ROLE db_datareader ADD MEMBER [app-pedidos-prod];
ALTER ROLE db_datawriter ADD MEMBER [app-pedidos-prod];`,
      },
      {
        type: "p",
        text: "`FROM EXTERNAL PROVIDER` le dice a SQL que el usuario es una identidad de Entra ID, con el mismo nombre que la web app. Los roles `db_datareader` y `db_datawriter` le permiten leer y escribir datos, pero no cambiar tablas. En PostgreSQL flexible existe lo mismo con autenticación de Entra ID.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: que la app se conecte con el usuario administrador «porque así funciona». Si hay una falla en el código, el atacante obtiene control total de la base. La app usa su propio usuario con el permiso mínimo.",
      },
      { type: "h2", text: "Cuando algo sale mal" },
      {
        type: "term",
        term: "Restauración a un punto en el tiempo",
        definition: "recuperar la base tal como estaba en un minuto concreto del pasado, dentro del período de retención de copias (en Azure SQL, configurable entre 1 y 35 días).",
      },
      {
        type: "list",
        items: [
          "**Error humano** (un `DELETE` sin `WHERE`): restauras a un punto en el tiempo, en una base nueva, y copias los datos que faltan.",
          "**Caída de una zona:** con `--zone-redundant true`, la base sigue funcionando en otra zona.",
          "**Caída de la región:** un **grupo de conmutación por error** replica la base a otra región y te da un nombre que siempre apunta a la principal.",
        ],
      },
      {
        type: "try",
        prompt: "A las 14:32 alguien ejecutó `DELETE FROM pedidos` sin `WHERE`. Son las 14:50. Describe los pasos para recuperar los pedidos sin perder los que entraron después.",
        answer: "Restaurar la base a las 14:31 como una base nueva (por ejemplo `pedidos-restaurada`), sin tocar la original. Luego copiar desde la restaurada a la original los pedidos borrados, y conservar los que entraron después de las 14:32. Finalmente, revisar cómo evitar que se repita, por ejemplo quitando ese permiso a quien lo ejecutó.",
      },
      {
        type: "check",
        question: "La app de pedidos tiene que conectarse a Azure SQL. ¿Cuál es la mejor forma?",
        options: [
          "Con el usuario administrador del servidor y su contraseña guardada en la configuración de la app.",
          "Con su identidad administrada, como usuario creado con `FROM EXTERNAL PROVIDER` y roles de lectura y escritura.",
          "Con un usuario SQL compartido por todos los equipos, así hay una sola contraseña que rotar.",
        ],
        answer: 1,
        explanation: "La identidad administrada no tiene contraseña, y el usuario propio con roles mínimos limita el daño si algo falla. Compartir usuarios impide saber quién hizo qué.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las bases relacionales son la opción por defecto. Pero hay casos, como un carrito de compras con millones de usuarios en varios países, donde conviene otra cosa. En la próxima lección ves Cosmos DB y la decisión que define su costo.",
      },
    ],
    keyTakeaways: [
      "Azure SQL y PostgreSQL flexible te dan backups, parches y alta disponibilidad gestionados.",
      "Usa autenticación solo con Entra ID y un grupo como administrador.",
      "La app entra con su identidad administrada y un usuario de base con permisos mínimos.",
      "Restauración a un punto en el tiempo para errores humanos; zonas y failover groups para caídas.",
    ],
  },
  {
    slug: "azure-cosmos-db-y-clave-de-particion",
    title: "Cosmos DB y la clave de partición",
    summary: "Cuándo elegir Cosmos DB, cómo se cobra en RU/s, cómo elegir una buena clave de partición y qué nivel de consistencia usar.",
    skillId: "azure",
    level: "intermedio",
    minutes: 9,
    module: "Datos y mensajes",
    objective: "decidir si un caso pide Cosmos DB, proponer una buena clave de partición y elegir un nivel de consistencia.",
    blocks: [
      {
        type: "p",
        text: "La tienda se expande a cinco países y el carrito de compras debe responder rapidísimo a millones de usuarios, cerca de cada uno. Cada carrito se lee y escribe por el id del usuario y casi nunca se cruzan datos entre carritos. Una base relacional en una sola región empieza a quedarse corta.",
      },
      {
        type: "term",
        term: "Azure Cosmos DB",
        definition: "una base de datos NoSQL de Azure que guarda documentos JSON, escala repartiendo los datos en muchas particiones y puede replicarse en varias regiones.",
      },
      {
        type: "term",
        term: "Clave de partición",
        definition: "el campo de cada documento (por ejemplo `/usuarioId`) que Cosmos DB usa para decidir en qué partición lo guarda. Se elige al crear el contenedor y no se cambia después.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un archivo con cajones por apellido. Si buscas a «Gómez», vas directo al cajón G. Si buscas «todos los que viven en Lima», tienes que abrir todos los cajones. La clave de partición es el criterio de los cajones: tiene que coincidir con cómo buscas.",
      },
      { type: "h2", text: "Cómo se cobra: RU/s" },
      {
        type: "term",
        term: "RU (unidad de solicitud)",
        definition: "la moneda de Cosmos DB: cada operación cuesta una cantidad de RU según cuánto trabajo exige. Leer un documento chico por su id y clave cuesta alrededor de 1 RU.",
      },
      {
        type: "p",
        text: "Contratas cierta capacidad en RU por segundo (fija o con escalado automático) o usas el modo serverless, que cobra por RU consumidas. Las lecturas directas son baratas; las consultas que recorren muchos documentos o muchas particiones, caras.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { CosmosClient } from "@azure/cosmos";
import { DefaultAzureCredential } from "@azure/identity";

const client = new CosmosClient({
  endpoint: "https://cosmos-tienda-prod.documents.azure.com",
  aadCredentials: new DefaultAzureCredential(),
});
const carritos = client.database("tienda").container("carritos"); // clave: /usuarioId

// Lectura puntual por id y clave de partición: la más barata
const { resource } = await carritos.item("carrito-actual", "usr-42").read();
// Consulta dentro de una sola partición: barata y predecible
const { resources } = await carritos.items
  .query({ query: "SELECT * FROM c WHERE c.usuarioId = @u", parameters: [{ name: "@u", value: "usr-42" }] })
  .fetchAll();`,
      },
      {
        type: "p",
        text: "El cliente usa `DefaultAzureCredential`, como Storage: la app necesita un rol de datos de Cosmos DB, no una clave. `item(id, clave)` lee un documento directo, sabiendo en qué partición está. La consulta filtra por `usuarioId`, así que Cosmos DB solo busca en una partición.",
      },
      {
        type: "check",
        question: "El contenedor `carritos` usa `/usuarioId` como clave. ¿Qué consulta es más cara?",
        options: [
          "Leer el carrito del usuario `usr-42` por su id.",
          "Buscar los carritos del usuario `usr-42` que tienen productos en oferta esta semana.",
          "Buscar todos los carritos que tienen un producto concreto, de cualquier usuario.",
        ],
        answer: 2,
        explanation: "Sin la clave de partición en el filtro, la consulta es **cross-partition**: va a todas las particiones y consume muchas más RU. Las otras dos se quedan en la partición de `usr-42`.",
      },
      { type: "h2", text: "Elegir una buena clave" },
      {
        type: "list",
        items: [
          "**Muchos valores distintos**, como `/usuarioId` o `/tenantId`, para repartir los datos.",
          "**Reparte la carga**: que ningún valor concentre la mayoría del tráfico.",
          "**Aparece en tus consultas más frecuentes**, para no recorrer todas las particiones.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: elegir `/pais` o `/estado`. Hay pocos valores, y uno (el país más grande, o «pendiente») concentra casi todo: se forma una **partición caliente** que se satura mientras las otras están ociosas. Además, cada valor de la clave tiene un límite de tamaño (20 GB).",
      },
      {
        type: "try",
        prompt: "Vas a guardar los pedidos en Cosmos DB. Lo más común es «ver los pedidos de un cliente» y «ver un pedido por su número». ¿Qué clave de partición propones y por qué no `/fecha`?",
        answer: "`/clienteId`: tiene muchos valores, reparte bien y está en la consulta más frecuente. Para ver un pedido por número, guardas también el `clienteId` en la app o en la URL. `/fecha` sería mala: todos los pedidos de hoy caerían en la misma partición, que se volvería caliente.",
      },
      { type: "h2", text: "Consistencia: qué tan fresco es lo que lees" },
      {
        type: "p",
        text: "Con datos copiados en varias regiones, una lectura puede ver un dato un instante desactualizado. Cosmos DB ofrece cinco niveles, de **Strong** (siempre lo último, más lento) a **Eventual** (más rápido, puede atrasarse). El predeterminado, **Session**, garantiza que cada usuario ve sus propias escrituras, y es lo que casi todas las apps necesitan.",
      },
      {
        type: "check",
        question: "¿Cuándo conviene elegir Azure SQL o PostgreSQL en lugar de Cosmos DB?",
        options: [
          "Cuando los datos tienen muchas relaciones, transacciones entre tablas y consultas que cambian seguido.",
          "Cuando necesitas millones de lecturas por segundo por clave, repartidas en varias regiones.",
          "Nunca: Cosmos DB siempre es mejor, porque escala más y no necesita esquema.",
        ],
        answer: 0,
        explanation: "Las bases relacionales brillan con relaciones, transacciones y consultas variadas. Cosmos DB conviene cuando conoces bien cómo accedes a los datos y necesitas escala o distribución global.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya guardas datos de forma confiable. Ahora vas a desacoplar las partes de la tienda para que un pico de pedidos o la caída del servicio de correo no tumben todo: mensajería con Service Bus, Event Grid y Event Hubs.",
      },
    ],
    keyTakeaways: [
      "Cosmos DB es NoSQL con documentos JSON, escala por particiones y puede replicarse en varias regiones.",
      "Se cobra en RU: las lecturas por id y clave son baratas; las consultas cross-partition, caras.",
      "Una buena clave de partición tiene muchos valores, reparte la carga y aparece en tus consultas.",
      "Session es el nivel de consistencia predeterminado y alcanza para la mayoría de las apps.",
    ],
  },
  {
    slug: "azure-mensajeria-service-bus-event-grid-y-event-hubs",
    title: "Mensajería: Service Bus, Event Grid y Event Hubs",
    summary: "Mensajes, eventos y flujos: cuándo usar Service Bus, Event Grid o Event Hubs, peek-lock, cola de mensajes fallidos e idempotencia.",
    skillId: "azure",
    level: "intermedio",
    minutes: 9,
    module: "Datos y mensajes",
    objective: "elegir el servicio de mensajería adecuado para un caso y procesar mensajes de Service Bus de forma idempotente.",
    blocks: [
      {
        type: "p",
        text: "En el Buen Fin, la API de pedidos llama directo al servicio de cobros. Cobros se pone lento, la API espera, los clientes también, y todo se cae en cadena. Si entre los dos hubiera una cola, la API dejaría el pedido y respondería al instante, y cobros los procesaría a su ritmo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la cocina de un restaurante. El mesero no espera parado al lado del cocinero: deja la comanda en el riel y vuelve a atender. El cocinero toma las comandas en orden. Si la cocina se atrasa, las comandas esperan en el riel, pero no se pierden.",
      },
      { type: "h2", text: "Tres servicios, tres problemas" },
      {
        type: "compare",
        caption: "Cuándo usar cada servicio de mensajería",
        columns: ["Qué transporta", "Ejemplo"],
        rows: [
          { label: "Service Bus", values: ["Mensajes: tareas que alguien debe hacer", "«Cobra el pedido 981»"] },
          { label: "Event Grid", values: ["Eventos: avisos de que algo pasó", "«Se subió una factura a Storage»"] },
          { label: "Event Hubs", values: ["Flujos de muchísimos eventos", "Clics y telemetría de millones de usuarios"] },
        ],
      },
      {
        type: "p",
        text: "**Service Bus** tiene **colas** (cada mensaje lo procesa un solo consumidor) y **temas con suscripciones** (cada suscripción recibe su copia). **Event Grid** empuja avisos a quien se suscriba, como una función. **Event Hubs** guarda flujos enormes que varios lectores consumen a su ritmo, al estilo de Apache Kafka, una herramienta muy usada para esto.",
      },
      {
        type: "check",
        question: "Cada vez que se sube una foto de producto a Storage, una función tiene que crear la miniatura. ¿Qué servicio conecta las dos cosas de forma más natural?",
        options: ["Event Hubs.", "Event Grid.", "Una base de datos que la función revisa cada minuto."],
        answer: 1,
        explanation: "Storage publica el evento «blob creado» en Event Grid, y Event Grid lo empuja a la función. Event Hubs está pensado para flujos masivos, y revisar cada minuto es más lento y más caro.",
      },
      { type: "h2", text: "La vida de un mensaje en Service Bus" },
      {
        type: "term",
        term: "Peek-lock",
        definition: "modo en que el consumidor toma un mensaje y lo bloquea mientras lo procesa. Si termina bien, lo completa y se borra; si falla, el mensaje vuelve a la cola.",
      },
      {
        type: "term",
        term: "Cola de mensajes fallidos (DLQ)",
        definition: "una subcola donde Service Bus aparta los mensajes que fallaron demasiadas veces o vencieron, para que no bloqueen al resto y alguien los revise.",
      },
      {
        type: "diagram",
        caption: "Un mensaje que falla vuelve a la cola; tras varios intentos (10 por defecto) va a la cola de mensajes fallidos.",
        layout: "flow",
        nodes: [
          { label: "API", sub: "envía «cobrar 981»" },
          { label: "Cola cobros", sub: "guarda el mensaje" },
          { label: "Worker", sub: "lo bloquea y procesa", highlight: true },
          { label: "Completado", sub: "o vuelve a la cola" },
          { label: "DLQ", sub: "si falla muchas veces" },
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { ServiceBusClient } from "@azure/service-bus";
import { DefaultAzureCredential } from "@azure/identity";

const sb = new ServiceBusClient("sb-tienda-prod.servicebus.windows.net", new DefaultAzureCredential());
const receptor = sb.createReceiver("cobros"); // peek-lock por defecto

receptor.subscribe({
  async processMessage(msg) {
    const { pedidoId, importe } = msg.body as { pedidoId: string; importe: number };
    if (await yaCobrado(pedidoId)) return; // idempotencia: no cobrar dos veces
    await cobrar(pedidoId, importe);        // si lanza error, el mensaje vuelve
  },
  async processError(args) { console.error("Error de Service Bus", args.error); },
});`,
      },
      {
        type: "p",
        text: "Si `processMessage` termina sin error, la librería de Service Bus completa el mensaje. Si lanza una excepción, lo libera y vuelve a la cola. Las funciones yaCobrado y cobrar son tuyas. La identidad del worker necesita el rol `Azure Service Bus Data Receiver`; la de la API, `Azure Service Bus Data Sender`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Service Bus entrega **al menos una vez**: si el worker se cae después de cobrar y antes de completar, el mensaje vuelve. Sin la verificación de idempotencia, cobras dos veces. Y vigila la DLQ con una alerta: si crece en silencio, hay pedidos sin procesar.",
      },
      {
        type: "try",
        prompt: "Los pagos de un mismo pedido (autorizar, capturar, reembolsar) deben procesarse en orden, pero pedidos distintos pueden ir en paralelo. Con lo que viste, ¿qué buscarías en Service Bus?",
        answer: "Las **sesiones** de Service Bus: si cada mensaje lleva como identificador de sesión el número de pedido, los de un mismo pedido se procesan en orden, uno tras otro, y los de pedidos distintos se procesan en paralelo por distintos consumidores.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si tu API guarda el pedido en la base y además envía el mensaje, puede fallar entre medio y quedar uno sin el otro. El **patrón outbox** lo resuelve: guardas el mensaje en una tabla dentro de la misma transacción y un proceso aparte lo envía.",
      },
      {
        type: "check",
        question: "El equipo de datos quiere recibir cada clic de la tienda, que son miles por segundo, para analizarlos en tiempo real. ¿Qué servicio eliges?",
        options: ["Una cola de Service Bus.", "Event Hubs.", "Event Grid con un webhook por clic."],
        answer: 1,
        explanation: "Event Hubs está hecho para ingerir flujos enormes que varios lectores consumen a su ritmo. Service Bus está pensado para tareas con garantías de procesamiento, y Event Grid para avisos discretos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya tiene muchas piezas. Cuando algo falle a las 3 de la mañana, necesitas saber dónde. En el último módulo empiezas por la observabilidad con Azure Monitor.",
      },
    ],
    keyTakeaways: [
      "Service Bus para tareas con garantías, Event Grid para avisos de que algo pasó, Event Hubs para flujos masivos.",
      "Peek-lock bloquea el mensaje mientras se procesa; si falla muchas veces, va a la cola de mensajes fallidos.",
      "La entrega es al menos una vez: los consumidores deben ser idempotentes.",
      "Vigila la cola de mensajes fallidos y usa el patrón outbox para no perder mensajes.",
    ],
  },

  // ───────────────────────────── En producción ─────────────────────────────
  {
    slug: "azure-monitor-logs-kql-y-alertas",
    title: "Observabilidad: Azure Monitor, KQL y alertas",
    summary: "Métricas, logs y trazas con Azure Monitor: configuraciones de diagnóstico, Application Insights, consultas KQL y alertas por síntomas.",
    skillId: "azure",
    level: "intermedio",
    minutes: 9,
    module: "En producción",
    objective: "enviar los logs de un recurso a Log Analytics, escribir una consulta KQL corta y definir una alerta útil.",
    blocks: [
      {
        type: "p",
        text: "Un sábado, los clientes se quejan en redes de que pagar tarda mucho. ¿Es la API, la base de datos, Service Bus o la pasarela de pagos? Sin datos, el equipo adivina y reinicia cosas al azar. Con buena observabilidad, en cinco minutos ves qué operación se volvió lenta y desde cuándo.",
      },
      {
        type: "term",
        term: "Azure Monitor",
        definition: "el conjunto de servicios de Azure que recoge métricas (números en el tiempo, como CPU), logs (registros detallados) y trazas de tus recursos y apps.",
      },
      {
        type: "term",
        term: "Log Analytics",
        definition: "el almacén central de logs de Azure Monitor. Guardas los logs en un **área de trabajo** y los consultas con el lenguaje KQL.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Las métricas son el tablero del auto: velocidad y temperatura de un vistazo. Los logs son la caja negra del avión: el detalle de cada cosa que pasó. Las alertas son la luz roja que se prende sola cuando algo se sale de lo normal.",
      },
      { type: "h2", text: "Encender los logs de cada recurso" },
      {
        type: "p",
        text: "Las métricas básicas de cada recurso están disponibles sin hacer nada. Los **logs de recursos** no: Azure no los guarda en ningún lado hasta que creas una **configuración de diagnóstico** que los mande a un área de trabajo. Sin ella, no sabrías, por ejemplo, quién leyó un secreto.",
      },
      {
        type: "code",
        lang: "bash",
        code: `az monitor log-analytics workspace create -g rg-observabilidad-prod \\
  -n law-tienda-prod --location brazilsouth --retention-time 90

LAW_ID=$(az monitor log-analytics workspace show -g rg-observabilidad-prod \\
  -n law-tienda-prod --query id -o tsv)
APP_ID=$(az webapp show -g rg-pedidos-prod -n app-pedidos-prod --query id -o tsv)

az monitor diagnostic-settings create --name diag-app \\
  --resource "$APP_ID" --workspace "$LAW_ID" \\
  --logs '[{"categoryGroup":"allLogs","enabled":true}]' \\
  --metrics '[{"category":"AllMetrics","enabled":true}]'`,
      },
      {
        type: "check",
        question: "Activaste la web app hace un mes y hoy quieres ver sus logs de peticiones HTTP de la semana pasada en Log Analytics. Nunca creaste una configuración de diagnóstico. ¿Qué encuentras?",
        options: [
          "Todos los logs: Azure los guarda siempre en Log Analytics durante los primeros 30 días.",
          "Nada de esos logs: sin configuración de diagnóstico no se enviaron al área de trabajo.",
          "Solo los de las últimas 24 horas, que Azure conserva por defecto.",
        ],
        answer: 1,
        explanation: "Los logs de recursos solo se guardan desde que existe la configuración de diagnóstico. Por eso se crea al mismo tiempo que el recurso, idealmente desde la infraestructura como código o una política.",
      },
      { type: "h2", text: "Ver dentro de tu app: Application Insights" },
      {
        type: "p",
        text: "**Application Insights** es la parte de Azure Monitor para apps: registra cada petición, cuánto tardó, a qué servicios llamó (SQL, Service Bus, APIs externas) y qué excepciones hubo, todo encadenado. La forma recomendada de instrumentar es la distribución de Azure Monitor para **OpenTelemetry**, un estándar abierto.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// instrumentacion.ts: impórtalo antes que cualquier otro módulo de la app
import { useAzureMonitor } from "@azure/monitor-opentelemetry";

useAzureMonitor({
  azureMonitorExporterOptions: {
    connectionString: process.env.APPLICATIONINSIGHTS_CONNECTION_STRING,
  },
  samplingRatio: 0.2, // guarda el 20 % de las trazas en producción
});`,
      },
      {
        type: "p",
        text: "Con esas líneas, las peticiones HTTP y las llamadas a bases y servicios se registran solas. `samplingRatio` guarda solo una parte de las trazas: en producción, guardar todo sale caro y rara vez hace falta.",
      },
      { type: "h2", text: "Preguntarle a los logs: KQL" },
      {
        type: "term",
        term: "KQL (Kusto Query Language)",
        definition: "el lenguaje para consultar logs en Azure. Empiezas por una tabla y encadenas pasos con `|`, como en una línea de montaje.",
      },
      {
        type: "code",
        lang: "kusto",
        code: `// Las operaciones más lentas y con más errores de la última hora
AppRequests
| where TimeGenerated > ago(1h)
| summarize p95 = percentile(DurationMs, 95),
            total = count(), errores = countif(Success == false)
            by OperationName
| order by p95 desc`,
      },
      {
        type: "p",
        text: "`AppRequests` es la tabla de peticiones. `where` filtra la última hora; `summarize` calcula, por operación, el **p95** (el 95 % de las peticiones tardó menos que esto), el total y los errores. `order by` deja arriba la más lenta. Filtra pronto con `where`: la consulta es más rápida y barata.",
      },
      {
        type: "try",
        prompt: "Modifica mentalmente la consulta para ver solo la operación `POST /pagos` en las últimas 24 horas. ¿Qué cambiarías?",
        answer: "Cambiar `ago(1h)` por `ago(24h)` y agregar un filtro `| where OperationName == \"POST /pagos\"` antes del `summarize`. Si quieres verlo en el tiempo, puedes agrupar también `by bin(TimeGenerated, 1h)` y terminar con `| render timechart`.",
      },
      { type: "h2", text: "Alertas que sirven" },
      {
        type: "list",
        items: [
          "Alerta por **síntomas que ve el usuario** (errores 5xx, pagos lentos), no por cada causa posible.",
          "Usa alertas de métricas para lo inmediato, como la cantidad de mensajes en la cola de fallidos.",
          "Usa alertas de logs con KQL para condiciones complejas, como la tasa de errores de una operación.",
          "Mándalas a un **grupo de acciones**: correo, SMS o la herramienta de guardias del equipo.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Log Analytics cobra por cada GB que recibe. Error típico: dejar el nivel de log en `Debug` en producción y multiplicar la factura. Usa muestreo, filtra en el origen y pon un límite diario de ingesta en las áreas de trabajo de prueba.",
      },
      {
        type: "check",
        question: "¿Cuál de estas alertas es más útil para el equipo de guardias?",
        options: [
          "Avisar cada vez que la CPU de cualquier instancia pase el 60 %.",
          "Avisar cuando más del 5 % de los pagos falla durante cinco minutos.",
          "Avisar cada vez que aparece un log de nivel informativo en cualquier app.",
        ],
        answer: 1,
        explanation: "La tasa de pagos fallidos es un síntoma que afecta a los clientes y exige actuar. Una CPU al 60 % puede ser normal, y los logs informativos generarían cientos de avisos que el equipo terminaría ignorando.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya ves qué pasa en producción. Ahora toca cuidar lo más sensible: los secretos que no se pueden evitar, como la clave de la pasarela de pagos, y la postura de seguridad general de tu suscripción.",
      },
    ],
    keyTakeaways: [
      "Azure Monitor reúne métricas, logs y trazas; Log Analytics es el almacén central de logs.",
      "Los logs de recursos solo se guardan si creas una configuración de diagnóstico.",
      "Instrumenta tu app con la distribución de Azure Monitor para OpenTelemetry y usa muestreo.",
      "Consulta con KQL, alerta por síntomas del usuario y vigila el costo de ingesta.",
    ],
  },
  {
    slug: "azure-key-vault-y-defender-for-cloud",
    title: "Secretos y postura de seguridad: Key Vault y Defender for Cloud",
    summary: "Guarda secretos en Key Vault con RBAC y protección de purga, úsalos desde App Service sin copiarlos y prioriza riesgos con Defender for Cloud.",
    skillId: "azure",
    level: "intermedio",
    minutes: 9,
    module: "En producción",
    objective: "guardar y usar un secreto desde Key Vault sin copiarlo, y priorizar los errores de seguridad más comunes.",
    blocks: [
      {
        type: "p",
        text: "La pasarela de pagos no acepta identidades de Azure: te da una API key y listo. Esa clave tiene que estar en algún lado para que la app la use. En el código no; en la configuración de la app, a la vista de cualquiera con acceso al portal, tampoco. Necesitas una caja fuerte.",
      },
      {
        type: "term",
        term: "Azure Key Vault",
        definition: "un servicio que guarda secretos (claves de API, contraseñas), claves de cifrado y certificados, controla quién los lee y registra cada acceso.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Key Vault es como la caja de seguridad de un banco. No te llevas el contenido a tu casa: vas, muestras quién eres, sacas lo que necesitas y queda registrado. Y si pierdes la llave, el banco no te deja destruir la caja de un día para otro.",
      },
      { type: "h2", text: "Crear la bóveda y dar acceso" },
      {
        type: "code",
        lang: "bash",
        code: `az keyvault create -g rg-pedidos-prod -n kv-pedidos-prod -l brazilsouth \\
  --enable-rbac-authorization true \\
  --enable-purge-protection true --retention-days 90

# La identidad de la web app solo puede LEER secretos de esta bóveda
KV_ID=$(az keyvault show -n kv-pedidos-prod --query id -o tsv)
az role assignment create --assignee-object-id "$PRINCIPAL_ID" \\
  --assignee-principal-type ServicePrincipal \\
  --role "Key Vault Secrets User" --scope "$KV_ID"`,
      },
      {
        type: "list",
        items: [
          "`--enable-rbac-authorization true`: los permisos se dan con roles, como en el resto de Azure.",
          "`--enable-purge-protection true`: lo borrado queda recuperable 90 días y nadie puede eliminarlo antes. No se puede desactivar.",
          "`Key Vault Secrets User`: solo leer secretos; para crearlos y cambiarlos existe `Key Vault Secrets Officer`.",
        ],
      },
      {
        type: "p",
        text: "Usa **una bóveda por app y entorno**: si alguien obtiene acceso a la de pedidos de pruebas, no ve los secretos de producción ni los de pagos.",
      },
      { type: "h2", text: "Usar el secreto sin copiarlo" },
      {
        type: "term",
        term: "Referencia de Key Vault",
        definition: "un valor especial en la configuración de App Service o Functions que apunta a un secreto de Key Vault. La plataforma lo busca con la identidad de la app y tu código ve una variable normal.",
      },
      {
        type: "code",
        lang: "bash",
        code: `az webapp config appsettings set -g rg-pedidos-prod -n app-pedidos-prod \\
  --settings "PASARELA_API_KEY=@Microsoft.KeyVault(SecretUri=https://kv-pedidos-prod.vault.azure.net/secrets/pasarela-api-key/)"`,
      },
      {
        type: "p",
        text: "Tu código lee `process.env.PASARELA_API_KEY` como siempre. El valor real nunca aparece en la configuración. Como la URI no indica versión, cuando rotas el secreto App Service toma la versión nueva al refrescar las referencias, sin volver a desplegar.",
      },
      {
        type: "check",
        question: "La pasarela de pagos te obliga a cambiar la API key cada 90 días. Con la referencia de Key Vault sin versión, ¿qué haces al rotarla?",
        options: [
          "Cambiar el código con la clave nueva, publicar una versión de la app y reiniciarla en producción.",
          "Crear una versión nueva del secreto en Key Vault; la app toma el valor al refrescar la referencia.",
          "Borrar la bóveda y crear otra con el mismo nombre y la clave nueva.",
        ],
        answer: 1,
        explanation: "La referencia sin versión apunta siempre a la última versión del secreto. Rotar es crear una versión nueva en Key Vault, sin tocar código ni configuración.",
      },
      {
        type: "callout",
        tone: "info",
        text: "El mejor secreto es el que no existe. Antes de guardar una contraseña en Key Vault, pregúntate si el servicio acepta Entra ID: Storage, SQL, Cosmos DB, Service Bus y ACR lo aceptan, y ahí usas identidad administrada.",
      },
      { type: "h2", text: "La foto general: Defender for Cloud" },
      {
        type: "p",
        text: "**Microsoft Defender for Cloud** revisa continuamente tu suscripción y te da una lista priorizada de recomendaciones con un puntaje (*secure score*). Además tiene planes pagos por tipo de recurso (servidores, contenedores, Storage, SQL, Key Vault) que detectan ataques en curso y te alertan.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "La seguridad en la nube es **compartida**: Microsoft protege edificios, máquinas y servicios; tú, tus identidades, configuración, datos y código. Casi todos los incidentes reales vienen de tu lado, por eso Defender for Cloud revisa justamente eso.",
      },
      {
        type: "p",
        text: "No intentes llegar al 100 % de golpe. Empieza por los errores que más se repiten en auditorías reales, que a esta altura de la ruta ya sabes evitar:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Claves y cadenas de conexión en el código o en la configuración, en lugar de identidad administrada.",
          "Personas o apps con `Owner` o `Contributor` en toda la suscripción.",
          "Cuentas de almacenamiento con acceso público o claves activas sin necesidad.",
          "Puertos 22 o 3389 abiertos a internet.",
          "Recursos sin configuración de diagnóstico y bóvedas sin protección de purga.",
        ],
      },
      {
        type: "try",
        prompt: "Heredas una suscripción con todos esos problemas a la vez y tienes una semana. ¿Por cuál empezarías y por qué?",
        answer: "Por lo que está expuesto a internet y da más acceso: cerrar los puertos 22 y 3389 y el acceso público de Storage, y reemplazar las claves filtrables por identidades administradas. Después, recortar los `Owner` y `Contributor` amplios. Los diagnósticos y la protección de purga son importantes, pero el riesgo inmediato es menor.",
      },
      {
        type: "check",
        question: "Alguien con permisos borra por error la bóveda `kv-pedidos-prod`. Tenía protección de purga con 90 días. ¿Qué pasa?",
        options: [
          "Los secretos se perdieron para siempre, porque la protección solo cubre secretos sueltos.",
          "Queda en estado borrado y se puede recuperar durante 90 días; nadie puede eliminarla del todo antes.",
          "Azure la recupera sola al día siguiente, con los secretos tal como estaban.",
        ],
        answer: 1,
        explanation: "El borrado suave guarda la bóveda borrada, y la protección de purga impide eliminarla definitivamente antes de que termine el plazo, aunque lo intente alguien con todos los permisos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora creaste todo con comandos sueltos. En la próxima lección escribes toda tu infraestructura en archivos Bicep, la revisas antes de aplicarla y la despliegas desde GitHub sin secretos.",
      },
    ],
    keyTakeaways: [
      "Key Vault guarda secretos, claves y certificados; usa RBAC y protección de purga.",
      "La app lee secretos con su identidad y el rol `Key Vault Secrets User`, con una bóveda por app y entorno.",
      "Las referencias de Key Vault evitan copiar secretos y facilitan rotarlos.",
      "Defender for Cloud prioriza tus riesgos: empieza por lo expuesto a internet y los permisos amplios.",
    ],
  },
  {
    slug: "azure-bicep-infraestructura-como-codigo",
    title: "Infraestructura como código con Bicep",
    summary: "Escribe tu infraestructura en Bicep, entiende su relación con ARM, revisa cambios con what-if y despliega desde GitHub Actions con OIDC.",
    skillId: "azure",
    level: "intermedio",
    minutes: 10,
    module: "En producción",
    objective: "leer un archivo Bicep, revisar sus cambios con `what-if` y desplegarlo desde GitHub Actions sin secretos guardados.",
    blocks: [
      {
        type: "p",
        text: "Creaste con comandos la red, Storage, App Service, la base y Key Vault. Ahora te piden un entorno de pruebas idéntico. Revisas tu historial de la terminal y faltan comandos, otros tenían errores y alguien cambió cosas desde el portal. Nadie sabe con certeza cómo está configurado producción.",
      },
      {
        type: "term",
        term: "Infraestructura como código (IaC)",
        definition: "describir en archivos de texto los recursos que quieres en la nube, para que una herramienta los cree siempre igual. Los archivos viven en Git y se revisan como cualquier código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el plano de una casa. Con el plano, cualquier constructor levanta la misma casa, puedes revisar cambios antes de tirar paredes y sabes cómo es sin recorrerla. Construir «a ojo» funciona una vez, pero no se puede repetir.",
      },
      {
        type: "term",
        term: "Bicep",
        definition: "el lenguaje de Azure para infraestructura como código. Se traduce a **plantillas ARM**, el formato JSON que entiende Resource Manager, pero es mucho más corto y legible.",
      },
      { type: "h2", text: "Un archivo Bicep, línea por línea" },
      {
        type: "code",
        lang: "bicep",
        code: `param location string = resourceGroup().location
@allowed([ 'dev', 'prod' ])
param entorno string

resource st 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  name: 'stpedidos\${entorno}01'
  location: location
  sku: { name: entorno == 'prod' ? 'Standard_ZRS' : 'Standard_LRS' }
  kind: 'StorageV2'
  properties: {
    supportsHttpsTrafficOnly: true
    minimumTlsVersion: 'TLS1_2'
    allowBlobPublicAccess: false
  }
}`,
      },
      {
        type: "list",
        items: [
          "`param`: valores que cambian entre entornos. `@allowed` limita `entorno` a `dev` o `prod`.",
          "`resource st '...@2023-05-01'`: un recurso de tipo cuenta de almacenamiento, con la versión de la API. `st` es el nombre interno.",
          "`name` arma el nombre con el entorno; `sku` elige ZRS en producción y LRS en pruebas.",
          "`properties`: la misma configuración segura que hiciste con `az`, ahora escrita y revisable.",
        ],
      },
      {
        type: "p",
        text: "Si otro recurso usa `st.id`, Bicep entiende que debe crearlo después de `st`: no escribes el orden a mano. Para reutilizar piezas existen los **módulos** (otro archivo Bicep que llamas con parámetros) y los **Azure Verified Modules**, módulos oficiales que ya aplican buenas prácticas.",
      },
      {
        type: "check",
        question: "Un compañero cambió desde el portal una propiedad de la cuenta que creó tu archivo Bicep. ¿Qué problema trae?",
        options: [
          "Ninguno: Bicep actualiza el archivo con los cambios del portal la próxima vez que despliegas.",
          "El archivo ya no describe la realidad, y el próximo despliegue puede deshacer el cambio sin aviso.",
          "Azure borra la cuenta porque no coincide con el archivo y la vuelve a crear vacía.",
        ],
        answer: 1,
        explanation: "Bicep no reescribe tu archivo. Si cambias algo a mano, la realidad y el código se separan, y el próximo despliegue vuelve a lo que dice el archivo. Si algo nace en código, se cambia en código.",
      },
      { type: "h2", text: "Mirar antes de aplicar: what-if" },
      {
        type: "code",
        lang: "bash",
        code: `# Muestra qué se crearía, cambiaría o borraría, sin aplicar nada
az deployment group what-if -g rg-pedidos-prod \\
  --template-file main.bicep --parameters entorno=prod

# Aplica los cambios
az deployment group create -g rg-pedidos-prod \\
  --template-file main.bicep --parameters entorno=prod`,
      },
      {
        type: "p",
        text: "`what-if` es tu prueba antes de producción: lista cada recurso con un símbolo (crear, modificar, borrar) y las propiedades que cambian. Revísalo siempre, y mejor aún, que el pipeline lo publique en cada pull request para que el revisor lo vea. `az bicep lint` detecta errores comunes antes incluso de llegar a Azure.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca pongas secretos como parámetros sin `@secure()` ni en `output`: quedan guardados en el historial de despliegues, visible para quien tenga acceso de lectura. Mejor aún, no pases secretos: usa identidades administradas y referencias a Key Vault.",
      },
      {
        type: "p",
        text: "Para que nadie cambie a mano lo que gestiona tu código, existen los **deployment stacks**: recuerdan qué recursos crearon, pueden borrar los que dejas de declarar y bloquean los cambios hechos fuera del código.",
      },
      { type: "h2", text: "Desplegar desde GitHub sin guardar claves" },
      {
        type: "term",
        term: "Credencial federada (OIDC)",
        definition: "una relación de confianza: Entra ID acepta la credencial temporal que GitHub firma para cada ejecución («soy el repo X, rama main») y a cambio entrega un token de Azure. No hay contraseña guardada.",
      },
      {
        type: "diagram",
        caption: "Ningún secreto queda guardado en GitHub: cada ejecución se identifica y recibe permisos temporales.",
        layout: "flow",
        nodes: [
          { label: "GitHub Actions", sub: "credencial firmada por GitHub" },
          { label: "Entra ID", sub: "¿es mi repo y mi rama?", highlight: true },
          { label: "Identidad administrada", sub: "rol en rg-pedidos-prod" },
          { label: "what-if y despliegue" },
        ],
      },
      {
        type: "p",
        text: "En la identidad (una administrada asignada por el usuario) configuras la credencial federada con tu repositorio y rama exactos, y le das el rol mínimo en el grupo de recursos destino. En el workflow, la acción `azure/login` recibe los ids de cliente, tenant y suscripción, que no son secretos.",
      },
      {
        type: "try",
        prompt: "Mira el archivo Bicep de arriba. ¿Qué agregarías dentro de `properties` para que la cuenta no acepte claves de cuenta ni acceso desde internet?",
        answer: "`allowSharedKeyAccess: false` y `publicNetworkAccess: 'Disabled'`. Con eso, el acceso pasa solo por Entra ID y por un Private Endpoint, que también se puede declarar en el mismo archivo como recurso `Microsoft.Network/privateEndpoints`.",
      },
      {
        type: "check",
        question: "¿Cuál es la forma más segura de que GitHub Actions despliegue tu Bicep?",
        options: [
          "Guardar en GitHub el secreto de un service principal con `Owner` en la suscripción, rotándolo cada año.",
          "Una credencial federada (OIDC) para tu repo y rama, con una identidad que solo tiene el rol necesario.",
          "Escribir tu usuario y contraseña de Azure en el workflow, en un paso que no muestre logs.",
        ],
        answer: 1,
        explanation: "Con OIDC no hay secreto que se filtre: cada ejecución recibe un token que vence. Y limitar repo, rama, rol y alcance reduce el daño si alguien abusa del pipeline.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu infraestructura es código revisable. Falta el último nivel: reglas que se apliquen a todos los equipos aunque no usen tu código, y una forma de saber quién gasta qué. Eso es Azure Policy y la gestión de costos.",
      },
    ],
    keyTakeaways: [
      "Infraestructura como código hace tus entornos repetibles, revisables y con historial.",
      "Bicep se traduce a plantillas ARM y entiende solo el orden de los recursos.",
      "Revisa cada cambio con `what-if` antes de aplicarlo, y no cambies a mano lo que gestiona el código.",
      "Despliega desde GitHub con credenciales federadas (OIDC), sin secretos guardados.",
    ],
    practice: ["azure-arm-app-service-segura", "azure-bicep-storage-private-endpoint"],
  },
  {
    slug: "azure-policy-y-costos",
    title: "Gobierno y costos: Azure Policy y presupuestos",
    summary: "Reglas automáticas con Azure Policy (audit, deny, deployIfNotExists), cómo introducirlas sin romper nada y costos con etiquetas y presupuestos.",
    skillId: "azure",
    level: "intermedio",
    minutes: 9,
    module: "En producción",
    objective: "escribir una política que bloquee configuraciones no permitidas, desplegarla sin romper a otros equipos y controlar el gasto con etiquetas y presupuestos.",
    blocks: [
      {
        type: "p",
        text: "La tienda ya tiene diez equipos creando recursos. Tú sabes configurar Storage con HTTPS, pero el equipo nuevo de marketing no. Revisar a mano cada recurso que crean es imposible. Y a fin de mes llega una factura que nadie sabe explicar. Hacen falta reglas automáticas y visibilidad.",
      },
      {
        type: "term",
        term: "Azure Policy",
        definition: "un servicio que evalúa cada recurso contra reglas que defines («las cuentas de almacenamiento deben exigir HTTPS») y bloquea, marca o corrige lo que no cumple.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el reglamento de un edificio en construcción. Algunas reglas impiden empezar la obra («sin extintores no se aprueba la obra»), otras solo generan una observación en la inspección y otras se cumplen solas porque el edificio ya trae lo necesario.",
      },
      { type: "h2", text: "Cómo se escribe una política" },
      {
        type: "code",
        lang: "json",
        code: `{
  "properties": {
    "displayName": "Solo regiones permitidas",
    "policyType": "Custom",
    "mode": "Indexed",
    "parameters": { "regiones": { "type": "Array" } },
    "policyRule": {
      "if": { "allOf": [
        { "field": "location", "notIn": "[parameters('regiones')]" },
        { "field": "location", "notEquals": "global" }
      ] },
      "then": { "effect": "deny" }
    }
  }
}`,
      },
      {
        type: "p",
        text: "La regla tiene un `if` (la condición) y un `then` (el efecto). Aquí: si la ubicación del recurso no está en la lista de regiones permitidas, y no es un recurso global, se **deniega**. `allOf` exige que se cumplan todas las condiciones; `anyOf`, que se cumpla al menos una. La lista llega como parámetro al **asignar** la política.",
      },
      {
        type: "term",
        term: "Asignación de política",
        definition: "aplicar una política a un alcance (grupo de administración, suscripción o grupo de recursos), con sus parámetros. Se hereda hacia abajo, como los roles.",
      },
      {
        type: "compare",
        caption: "Los efectos más usados",
        columns: ["Qué hace", "Para qué"],
        rows: [
          { label: "audit", values: ["Permite, pero marca como no conforme", "Medir antes de bloquear"] },
          { label: "deny", values: ["Rechaza la creación o el cambio", "Reglas no negociables, como exigir HTTPS"] },
          { label: "modify", values: ["Agrega o cambia propiedades", "Heredar la etiqueta de costo del grupo"] },
          { label: "deployIfNotExists", values: ["Crea un recurso relacionado si falta", "Configuraciones de diagnóstico automáticas"] },
        ],
      },
      {
        type: "check",
        question: "Quieres que toda web app nueva envíe sus logs a Log Analytics, aunque el equipo se olvide. ¿Qué efecto usas?",
        options: ["`deny`, que rechaza la web app si no tiene logs", "`audit`, que marca la web app como no conforme", "`deployIfNotExists`, que agrega lo que falta"],
        answer: 2,
        explanation: "`deployIfNotExists` crea la configuración de diagnóstico si falta, sin que el equipo haga nada. `deny` bloquearía la app y `audit` solo la marcaría.",
      },
      { type: "h2", text: "Introducirla sin romper nada" },
      {
        type: "code",
        lang: "bash",
        code: `az policy definition create -n solo-regiones --rules regla.json \\
  --params parametros.json --mode Indexed

# Primero sin aplicar el efecto: solo mide quién no cumple
az policy assignment create -n regiones-prod --policy solo-regiones \\
  --scope "/subscriptions/$SUB_ID" \\
  --params '{"regiones":{"value":["brazilsouth","mexicocentral"]}}' \\
  --enforcement-mode DoNotEnforce`,
      },
      {
        type: "p",
        text: "En `regla.json` va el contenido de `policyRule` y en `parametros.json`, el de `parameters`. Con `--enforcement-mode DoNotEnforce`, la política evalúa y reporta, pero no bloquea. Revisas el informe de cumplimiento, avisas a los equipos afectados y solo después pasas a `Default`, que aplica el efecto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: asignar una política nueva con `deny` directo en producción. Los pipelines de otros equipos empiezan a fallar sin aviso. Mide primero y, para casos justificados, usa **exenciones** con fecha de vencimiento.",
      },
      { type: "h2", text: "Costos: ver, avisar y recortar" },
      {
        type: "list",
        items: [
          "**Ver:** en Cost Management filtras el gasto por suscripción, grupo y etiqueta. Exige etiquetas como `equipo` con Policy para que el reparto sea confiable.",
          "**Avisar:** presupuestos con alertas por grupo de recursos o suscripción, y alertas de anomalías de costo.",
          "**Comprometer:** reservas y planes de ahorro abaratan lo que corre todo el tiempo, a cambio de comprometerte uno o tres años.",
          "**Recortar:** apaga entornos de prueba de noche, escala a cero y sigue las recomendaciones de Azure Advisor.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Lo que más se olvida y se paga igual: discos de VMs ya borradas, IP públicas sin usar, snapshots viejos (copias instantáneas de discos), áreas de Log Analytics con demasiados logs y el tráfico entre regiones.",
      },
      {
        type: "try",
        prompt: "Llega una factura de Log Analytics el triple de lo normal. Con lo que viste en esta ruta, ¿qué revisarías y qué pondrías para que no vuelva a pasar?",
        answer: "En Cost Management filtraría por recurso para confirmar qué área de trabajo creció, y con KQL buscaría qué tabla o app envía más datos (por ejemplo, logs `Debug`). Lo arreglaría bajando el nivel de log o usando muestreo, y agregaría un presupuesto con alerta y un límite diario de ingesta en pruebas.",
      },
      {
        type: "check",
        question: "La gerencia quiere saber cuánto gasta cada equipo, pero muchos recursos no tienen la etiqueta `equipo`. ¿Qué haces para que no vuelva a pasar?",
        options: [
          "Pedir por correo que todos etiqueten sus recursos y recordarlo en cada reunión de equipo.",
          "Una política que exija la etiqueta `equipo` al crear recursos y otra con `modify` que la herede del grupo.",
          "Revisar la factura a mano cada mes y asignar los recursos sin etiqueta a cada equipo.",
        ],
        answer: 1,
        explanation: "Las reglas automáticas se cumplen siempre, a diferencia de los pedidos por correo. Exigir la etiqueta y heredarla del grupo hace que el reparto de costos sea confiable desde el primer recurso.",
      },
      { type: "h2", text: "Todo junto" },
      {
        type: "p",
        text: "Recorriste el camino completo: una suscripción organizada, permisos mínimos con identidades sin claves, datos privados en tu red, cómputo elegido a conciencia, mensajes que no se pierden, observabilidad, secretos protegidos, infraestructura en código y reglas que cuidan a todos. Con esto puedes sumarte a un equipo que trabaja en Azure y entender por qué cada pieza está ahí.",
      },
    ],
    keyTakeaways: [
      "Azure Policy evalúa recursos con reglas `if`/`then` y efectos como `audit`, `deny`, `modify` y `deployIfNotExists`.",
      "Introduce políticas nuevas sin aplicar el efecto, mide y solo después bloquea.",
      "Las políticas se asignan a un alcance y se heredan hacia abajo.",
      "Controla costos con etiquetas obligatorias, presupuestos con alertas y limpieza de lo olvidado.",
    ],
    practice: ["azure-policy-storage-https-tls"],
  },
];

export default lessons;
