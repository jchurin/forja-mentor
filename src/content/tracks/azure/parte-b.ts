import type { Lesson } from "../../types";

/** Azure desde cero (formato guiado): Storage seguro, redes privadas y cómputo. Ver docs/curriculum/azure.md. */
const lessons: Lesson[] = [
  // ───────────────────────────── Guardar archivos: Azure Storage ─────────────────────────────
  {
    slug: "azure-storage-acceso-seguro",
    title: "Acceso seguro a Storage: Entra ID, claves y SAS",
    summary: "Las tres formas de autorizar acceso a tus blobs, por qué apagar claves y acceso público, y cómo compartir un archivo con una SAS corta.",
    skillId: "azure",
    level: "principiante",
    minutes: 8,
    module: "Guardar archivos: Azure Storage",
    objective: "elegir cómo autorizar el acceso a tus blobs y compartir un archivo puntual con una SAS de corta duración.",
    blocks: [
      {
        type: "p",
        text: "Un cliente de la tienda pide descargar su factura desde la app. Otro desarrollador propone hacer público el contenedor `facturas` «para que sea fácil». Así, cualquiera que adivine la URL de un PDF ve la factura de otra persona, con su nombre y dirección. Hay formas mucho mejores de dar acceso.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio con caja fuerte. Puedes dejar la puerta abierta (acceso público), darle a alguien la llave maestra (clave de cuenta), registrarlo en recepción con su documento (Entra ID) o darle un pase de visita que abre una sola puerta por quince minutos (SAS).",
      },
      { type: "h2", text: "Tres formas de autorizar" },
      {
        type: "term",
        term: "Clave de cuenta",
        definition: "una de las dos contraseñas largas que tiene cada cuenta de almacenamiento. Da acceso total a todos sus datos y no vence sola.",
      },
      {
        type: "term",
        term: "SAS (firma de acceso compartido)",
        definition: "un texto que se agrega a la URL de un blob o contenedor y da permisos limitados (leer, escribir) hasta una fecha y hora de vencimiento.",
      },
      {
        type: "compare",
        caption: "Cómo se comparan las tres formas de autorizar",
        columns: ["Cómo funciona", "Cuándo usarla"],
        rows: [
          { label: "Entra ID + RBAC", values: ["Identidad con un rol de datos; queda registrada", "Siempre que el que accede sea tu app o tu equipo"] },
          { label: "SAS de delegación de usuario", values: ["URL temporal firmada con credenciales de Entra ID", "Que un cliente suba o baje un archivo puntual"] },
          { label: "Clave de cuenta", values: ["Contraseña con acceso total", "Casi nunca: apágala cuando todo use Entra ID"] },
        ],
      },
      {
        type: "check",
        question: "La app de pedidos necesita escribir facturas en el contenedor. ¿Cómo la autorizas?",
        options: [
          "Con la clave de la cuenta, guardada en la configuración de la app y no en el código.",
          "Con su identidad administrada y el rol `Storage Blob Data Contributor`.",
          "Con una SAS que vence dentro de diez años, para no tener que renovarla.",
        ],
        answer: 1,
        explanation: "La app es tuya y tiene identidad: usa Entra ID con un rol de datos. Una SAS de diez años es casi tan peligrosa como una clave, y la clave da acceso total.",
      },
      { type: "h2", text: "Compartir una factura sin hacerla pública" },
      {
        type: "p",
        text: "Para que el cliente descargue **su** factura, tu app genera una SAS solo para ese blob, solo de lectura y que vence en minutos. Se la devuelve al navegador y el cliente descarga directo desde Storage, sin pasar el archivo por tu servidor.",
      },
      {
        type: "p",
        text: "Usa la variante **de delegación de usuario**: se firma con una credencial temporal de Entra ID en lugar de la clave de la cuenta. Así funciona aunque apagues las claves, y si hay que revocarla, alcanza con quitar el permiso a la identidad que la firmó.",
      },
      {
        type: "code",
        lang: "bash",
        caption: "SAS de delegación de usuario: solo lectura de un blob, válida 15 minutos",
        code: `az storage blob generate-sas \\
  --account-name stpedidosprod01 --container-name facturas \\
  --name 2026/12/ped-981.pdf \\
  --permissions r \\
  --expiry $(date -u -d "+15 minutes" '+%Y-%m-%dT%H:%MZ') \\
  --auth-mode login --as-user --https-only --full-uri`,
      },
      {
        type: "p",
        text: "`--permissions r` es solo lectura (`w` sería escritura). `--expiry` calcula la hora de vencimiento dentro de 15 minutos. `--auth-mode login --as-user` hace que sea de delegación de usuario, y `--https-only` evita que el enlace funcione sin cifrar. `--full-uri` devuelve la URL completa lista para usar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una SAS es como dinero en efectivo: quien la tiene, la usa. No la guardes en logs, dale el vencimiento más corto posible y el permiso mínimo. Error típico: generar SAS de un año «para no tener que renovarlas».",
      },
      { type: "h2", text: "La configuración segura por defecto" },
      {
        type: "code",
        lang: "bash",
        code: `az storage account update --name stpedidosprod01 \\
  --resource-group rg-pedidos-prod \\
  --https-only true --min-tls-version TLS1_2 \\
  --allow-blob-public-access false \\
  --allow-shared-key-access false`,
      },
      {
        type: "list",
        items: [
          "`--https-only true` y `--min-tls-version TLS1_2`: nada viaja sin cifrar ni con versiones viejas del cifrado.",
          "`--allow-blob-public-access false`: nadie puede marcar un contenedor como público, ni por error.",
          "`--allow-shared-key-access false`: las claves de cuenta dejan de funcionar; todo pasa por Entra ID.",
        ],
      },
      {
        type: "p",
        text: "Las cuentas nuevas ya vienen con el acceso público apagado, pero conviene declararlo igual: así queda escrito y nadie lo cambia sin darse cuenta. Antes de apagar las claves, verifica que ningún sistema viejo las use, o dejará de funcionar.",
      },
      {
        type: "try",
        prompt: "Un proveedor externo necesita subir una vez por día un archivo de precios a un contenedor `precios`. No tiene cuenta en tu Entra ID. ¿Cómo le das acceso?",
        answer: "Con una SAS de delegación de usuario sobre el contenedor `precios`, con permiso solo de crear y escribir (`cw`), vencimiento corto y generada por tu sistema cada día. Así no le das una clave, no puede leer ni borrar otros archivos y el acceso se vence solo.",
      },
      {
        type: "check",
        question: "Quieres mostrar las fotos de productos en la tienda, que son públicas por naturaleza. ¿Qué es lo más recomendable?",
        options: [
          "Abrir el acceso público de toda la cuenta de almacenamiento, ya que las fotos son públicas de todos modos.",
          "Mantener la cuenta privada y servir las fotos con una CDN (servidores con copias cerca de los usuarios) como Azure Front Door.",
          "Compartir la clave de la cuenta en el código del navegador, para que cada visitante descargue las fotos.",
        ],
        answer: 1,
        explanation: "Aunque las fotos sean públicas, abrir la cuenta arriesga que se exponga otro contenedor por error. Una CDN delante sirve las fotos rápido en todo el continente y mantiene la cuenta cerrada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El acceso está bajo control. Pero guardar miles de facturas durante años cuesta dinero, y alguien puede borrar una por error. En la próxima lección ves cómo bajar costos con los niveles de acceso y cómo recuperarte de un borrado.",
      },
    ],
    keyTakeaways: [
      "Autoriza tus apps con Entra ID y roles de datos; es auditable y no tiene secretos.",
      "Para compartir un archivo puntual, usa una SAS de delegación de usuario corta y con permiso mínimo.",
      "Apaga el acceso público y las claves de cuenta, y exige HTTPS con TLS 1.2 o superior.",
      "Una SAS es como efectivo: quien la tiene la usa, así que dale vencimiento corto.",
    ],
    practice: ["azure-cli-storage-seguro"],
  },
  {
    slug: "azure-storage-niveles-y-ciclo-de-vida",
    title: "Niveles de acceso, ciclo de vida y protección de datos",
    summary: "Hot, Cool, Cold y Archive: elige el nivel según cuánto se lee un archivo, automatiza con ciclo de vida y protégete con versionado y borrado suave.",
    skillId: "azure",
    level: "principiante",
    minutes: 8,
    module: "Guardar archivos: Azure Storage",
    objective: "elegir un nivel de acceso según cuánto se lee un archivo, escribir una regla de ciclo de vida y activar versionado y borrado suave.",
    blocks: [
      {
        type: "p",
        text: "La ley obliga a la tienda a guardar las facturas durante años. Las del mes se descargan seguido; las de hace dos años casi nadie las abre. Sin embargo, todas pagan el mismo precio de almacenamiento. Y un día alguien borra por error una carpeta entera. ¿Se puede pagar menos por lo viejo y recuperar lo borrado?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en tu ropa. La de esta temporada está en el armario, a mano. La del invierno pasado, en cajas en lo más alto. Los recuerdos, en el depósito de la casa de tus padres: ocupan poco lugar caro, pero buscarlos lleva tiempo. Los niveles de acceso funcionan igual.",
      },
      { type: "h2", text: "Los cuatro niveles" },
      {
        type: "term",
        term: "Nivel de acceso",
        definition: "una categoría de precio de cada blob: cuanto más «frío», más barato guardarlo y más caro leerlo. Se puede cambiar en cualquier momento.",
      },
      {
        type: "compare",
        caption: "Niveles de acceso de los blobs, de más caliente a más frío",
        columns: ["Pensado para", "A tener en cuenta"],
        rows: [
          { label: "Hot", values: ["Archivos que se leen seguido", "Guardar es lo más caro; leer, lo más barato"] },
          { label: "Cool", values: ["Archivos que se leen poco", "Cobra extra si lo borras antes de 30 días"] },
          { label: "Cold", values: ["Archivos que casi no se leen", "Mínimo 90 días"] },
          { label: "Archive", values: ["Archivos que se guardan por obligación", "No se lee directo: hay que rehidratarlo, tarda horas. Mínimo 180 días"] },
        ],
      },
      {
        type: "term",
        term: "Rehidratar",
        definition: "pasar un blob del nivel Archive a uno que se pueda leer (Hot, Cool o Cold). Puede tardar horas, así que no sirve si alguien necesita el archivo ya.",
      },
      {
        type: "check",
        question: "Un cliente pide, por un reclamo urgente, la factura de hace tres años, y la quiere hoy. La factura está en Archive. ¿Qué pasa?",
        options: [
          "Se descarga al instante como cualquier otra.",
          "Hay que rehidratarla primero, lo que puede tardar horas.",
          "Ya no existe: Archive borra los archivos después de un año.",
        ],
        answer: 1,
        explanation: "Archive es el nivel más barato justamente porque los datos no están listos para leer. Si a veces necesitas archivos viejos rápido, conviene Cold en lugar de Archive.",
      },
      { type: "h2", text: "Que los archivos se muevan solos" },
      {
        type: "term",
        term: "Política de ciclo de vida",
        definition: "reglas que pones en la cuenta para que Azure cambie de nivel o borre blobs automáticamente según su antigüedad.",
      },
      {
        type: "code",
        lang: "json",
        caption: "Facturas: a Cool a los 30 días, a Archive a los 180 y borradas a los 7 años",
        code: `{
  "rules": [{
    "name": "facturas-viejas",
    "enabled": true,
    "type": "Lifecycle",
    "definition": {
      "filters": { "blobTypes": ["blockBlob"], "prefixMatch": ["facturas/"] },
      "actions": { "baseBlob": {
        "tierToCool": { "daysAfterModificationGreaterThan": 30 },
        "tierToArchive": { "daysAfterModificationGreaterThan": 180 },
        "delete": { "daysAfterModificationGreaterThan": 2555 }
      } }
    }
  }]
}`,
      },
      {
        type: "p",
        text: "`filters` dice a qué blobs aplica: los que empiezan con `facturas/` (contenedor `facturas`). `actions` dice qué hacer según los días desde la última modificación: 2555 días son unos siete años. Se aplica con `az storage account management-policy create --policy @politica.json`.",
      },
      {
        type: "try",
        prompt: "Las fotos de productos dados de baja quedan en `fotos/baja/` y nadie las mira, pero el equipo legal pide conservarlas un año. ¿Qué regla escribirías?",
        answer: "Una regla con `prefixMatch: [\"fotos/baja/\"]` que las pase a Cool o Cold a los pocos días (por ejemplo `tierToCold` a los 7) y las borre con `delete` a los 365 días. Archive no conviene si se borran antes de pasar los 180 días mínimos.",
      },
      { type: "h2", text: "Protegerte de los errores humanos" },
      {
        type: "list",
        items: [
          "**Borrado suave:** lo borrado queda recuperable durante los días que elijas (por ejemplo, 14).",
          "**Versionado:** cada vez que se sobrescribe un blob, Azure guarda la versión anterior.",
          "**Inmutabilidad:** una política que impide borrar o cambiar blobs hasta una fecha, ni siquiera con `Owner`.",
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `az storage account blob-service-properties update \\
  --account-name stpedidosprod01 --resource-group rg-pedidos-prod \\
  --enable-versioning true \\
  --enable-delete-retention true --delete-retention-days 14 \\
  --enable-container-delete-retention true --container-delete-retention-days 14`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las versiones viejas y lo borrado con borrado suave también ocupan espacio y se cobran. Error típico: activar versionado y olvidarse de una regla de ciclo de vida que borre las versiones antiguas, por ejemplo a los 90 días.",
      },
      {
        type: "check",
        question: "Un script borró por error el contenedor `fotos` completo. Tenías activado el borrado suave de contenedores por 14 días. ¿Qué haces?",
        options: [
          "Nada: borrar un contenedor es irreversible aunque tengas el borrado suave.",
          "Restaurar el contenedor desde el borrado suave, antes de que pasen los 14 días.",
          "Pedirle a Microsoft una copia de seguridad del contenedor desde soporte.",
        ],
        answer: 1,
        explanation: "El borrado suave de contenedores existe justamente para esto: el contenedor queda recuperable durante el período configurado. Sin él, el borrado sí sería definitivo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus archivos están protegidos por permisos. Ahora vas a agregar una segunda capa: que los servicios ni siquiera se puedan alcanzar desde internet. Para eso necesitas tu propia red privada en Azure.",
      },
    ],
    keyTakeaways: [
      "Hot, Cool, Cold y Archive cambian el precio de guardar y de leer: más frío, más barato guardar.",
      "Archive no se lee directo: hay que rehidratar, y tarda horas.",
      "Una política de ciclo de vida mueve y borra blobs solos según su antigüedad.",
      "Versionado y borrado suave te salvan de errores humanos; limita cuánto guardan para no pagar de más.",
    ],
  },

  // ───────────────────────────── Redes privadas ─────────────────────────────
  {
    slug: "azure-vnet-y-subredes",
    title: "VNet y subredes: tu red privada",
    summary: "Qué es una VNet, cómo dividirla en subredes con rangos que no se pisen, qué es el peering y cómo salen tus recursos a internet.",
    skillId: "azure",
    level: "principiante",
    minutes: 8,
    module: "Redes privadas",
    objective: "planificar el rango de una VNet y sus subredes sin solapamientos, y explicar qué hace el peering.",
    blocks: [
      {
        type: "p",
        text: "Hasta ahora, la cuenta de almacenamiento y la base de datos tienen una dirección pública en internet, protegida solo por permisos. Si un día se filtra una credencial, cualquiera desde cualquier lugar puede intentar usarla. La tienda quiere que la base solo se pueda alcanzar desde sus propias apps, por dentro.",
      },
      {
        type: "term",
        term: "VNet (red virtual)",
        definition: "tu red privada dentro de una región de Azure. Los recursos conectados a ella se hablan con direcciones privadas, que no existen en internet.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un barrio cerrado. Adentro, las casas se comunican por calles internas y tienen números propios. Las subredes son las manzanas: cada una agrupa casas de un tipo, con sus propias reglas de acceso. La comparación se rompe en algo: en Azure, nada entra ni sale del barrio si no lo configuras.",
      },
      { type: "h2", text: "Direcciones y rangos" },
      {
        type: "term",
        term: "Rango CIDR",
        definition: "una forma corta de escribir un bloque de direcciones IP. En `10.20.0.0/16`, el número después de la barra indica el tamaño: `/16` son unas 65.000 direcciones; `/24`, 256.",
      },
      {
        type: "p",
        text: "Una VNet tiene un rango grande, por ejemplo `10.20.0.0/16`, y lo divides en **subredes** más chicas, como `10.20.1.0/24`. Cada recurso con conexión de red vive en una subred. Azure se reserva cinco direcciones de cada subred, así que una `/24` deja 251 utilizables.",
      },
      {
        type: "diagram",
        caption: "Una VNet de la región se divide en subredes, una por tipo de pieza de la app.",
        layout: "nested",
        root: {
          label: "vnet-tienda-prod",
          sub: "10.20.0.0/16 en brazilsouth",
          children: [
            { label: "snet-app", sub: "10.20.1.0/24: apps", highlight: true },
            { label: "snet-datos", sub: "10.20.2.0/24: bases de datos" },
            { label: "snet-private-endpoints", sub: "10.20.3.0/24: accesos privados" },
          ],
        },
      },
      {
        type: "code",
        lang: "bash",
        code: `az network vnet create -g rg-red-prod -n vnet-tienda-prod \\
  --location brazilsouth --address-prefixes 10.20.0.0/16 \\
  --subnet-name snet-app --subnet-prefixes 10.20.1.0/24

az network vnet subnet create -g rg-red-prod \\
  --vnet-name vnet-tienda-prod -n snet-datos \\
  --address-prefixes 10.20.2.0/24`,
      },
      {
        type: "p",
        text: "El primer comando crea la VNet con su rango y una primera subred. El segundo agrega otra subred dentro del mismo rango. Fíjate que la red está en su propio grupo, `rg-red-prod`: suele tener otro ciclo de vida que las apps y la comparten varios equipos.",
      },
      {
        type: "check",
        question: "Ya tienes una subred `10.20.1.0/24`. ¿Cuál de estos rangos NO puedes usar para otra subred de la misma VNet?",
        options: ["`10.20.2.0/24`", "`10.20.1.128/25`", "`10.20.3.0/24`"],
        answer: 1,
        explanation: "`10.20.1.128/25` es la mitad superior de `10.20.1.0/24`: se solapa con la subred que ya existe. Las otras dos son bloques distintos dentro de `10.20.0.0/16`.",
      },
      { type: "h2", text: "Conectar redes entre sí" },
      {
        type: "p",
        text: "Si el equipo de pagos tiene su propia VNet y necesita hablar con la de pedidos, las unes con **peering**: el tráfico viaja por la red interna de Microsoft, nunca por internet, incluso entre regiones. El peering no es transitivo: si A está conectada con B y B con C, A no llega a C.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El peering no funciona si los rangos se solapan. Error típico: que todos los equipos usen `10.0.0.0/16` «porque es el ejemplo de la documentación». Acuerda un plan de rangos para toda la empresa desde el principio, incluida la red de la oficina.",
      },
      {
        type: "p",
        text: "En empresas grandes se usa el modelo **hub-spoke**: una VNet central (hub) con lo compartido, como el firewall y la conexión a la oficina, y una VNet por app (spoke) conectada al hub por peering.",
      },
      {
        type: "try",
        prompt: "Pedidos usa `10.20.0.0/16` y pagos `10.21.0.0/16`, conectadas por peering. Un equipo nuevo, catálogo, propone `10.20.0.0/16` porque «es lo que ya funciona». ¿Qué le dices?",
        answer: "Que elija otro rango libre, como `10.22.0.0/16`. Con el mismo rango que pedidos no podrá conectarse por peering con ella, y sus direcciones se confundirían. Conviene llevar un registro de qué rango usa cada VNet.",
      },
      { type: "h2", text: "¿Y la salida a internet?" },
      {
        type: "p",
        text: "Desde 2026, las VNet nuevas vienen con subredes privadas por defecto: las máquinas no salen a internet salvo que lo configures. Para darles salida controlada se usa un **NAT Gateway**, que les presta una IP pública fija. Así sabes por dónde sale el tráfico y un proveedor externo puede permitir esa IP.",
      },
      {
        type: "check",
        question: "Una máquina virtual en `snet-app` tiene que llamar a la API de un banco, que solo acepta IP conocidas. ¿Qué configuras?",
        options: [
          "Nada: Azure le da salida a internet con IPs al azar y eso alcanza.",
          "Un NAT Gateway en la subred, y le pasas al banco su IP pública fija.",
          "Un peering con la red del banco, para que vea la IP privada de la VM.",
        ],
        answer: 1,
        explanation: "El NAT Gateway da salida explícita con una IP fija que el banco puede aceptar. Un peering solo conecta VNets de Azure, y sin salida configurada la máquina no llega a internet.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tienes una red con subredes. Ahora falta decidir qué tráfico puede entrar a cada una y cuál no: eso lo hacen los NSG, el portero de tus subredes.",
      },
    ],
    keyTakeaways: [
      "Una VNet es tu red privada en una región; se divide en subredes con rangos que no se solapan.",
      "Azure reserva cinco direcciones por subred: dimensiona con margen.",
      "El peering une VNets por la red de Microsoft, no es transitivo y exige rangos distintos.",
      "En redes nuevas la salida a internet se configura explícitamente, por ejemplo con un NAT Gateway.",
    ],
  },
  {
    slug: "azure-nsg-reglas-de-red",
    title: "NSG: las reglas de quién entra y quién no",
    summary: "Cómo funcionan los Network Security Groups: prioridades, reglas predeterminadas, etiquetas de servicio y por qué nunca abrir SSH a internet.",
    skillId: "azure",
    level: "principiante",
    minutes: 8,
    module: "Redes privadas",
    objective: "leer y escribir las reglas de un NSG para un servidor web sin abrir SSH ni RDP a internet.",
    blocks: [
      {
        type: "p",
        text: "Pones un servidor web en `snet-app`. Necesitas que los clientes lleguen a la página por HTTPS, pero que nadie de internet pueda intentar entrar por SSH a administrarlo. Los bots prueban contraseñas en las IP de las nubes públicas a los pocos minutos de que aparecen.",
      },
      {
        type: "term",
        term: "NSG (Network Security Group)",
        definition: "un conjunto de reglas que asocias a una subred o a la tarjeta de red de una máquina, y que permite o bloquea tráfico según origen, destino y puerto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un NSG es como el portero de un edificio con una lista ordenada de instrucciones. Lee de arriba hacia abajo y, en cuanto una coincide con quien llega («visitas al consultorio del 3: pasan»), la aplica y deja de leer.",
      },
      { type: "h2", text: "Cómo se lee una regla" },
      {
        type: "term",
        term: "Puerto",
        definition: "un número que identifica a qué servicio va una conexión dentro de una máquina: 443 es HTTPS, 22 es SSH, 3389 es escritorio remoto de Windows (RDP).",
      },
      {
        type: "list",
        items: [
          "**Prioridad:** número de 100 a 4096. Se evalúa primero el más chico y la primera que coincide gana.",
          "**Dirección:** entrada (`Inbound`) o salida (`Outbound`).",
          "**Origen y destino:** IP, rangos o etiquetas como `Internet` o `VirtualNetwork`.",
          "**Puerto, protocolo y acción:** por ejemplo 443, TCP, permitir (`Allow`) o denegar (`Deny`).",
        ],
      },
      {
        type: "compare",
        caption: "Un NSG para un servidor web: se evalúa de arriba hacia abajo",
        columns: ["Regla", "Resultado"],
        rows: [
          { label: "100", values: ["Entrada desde Internet al puerto 443", "Permitir"] },
          { label: "200", values: ["Entrada desde Internet al puerto 22", "Denegar"] },
          { label: "65000+ (predeterminadas)", values: ["Tráfico dentro de la VNet / resto desde Internet", "Permitir / Denegar"] },
        ],
      },
      {
        type: "p",
        text: "Todo NSG trae **reglas predeterminadas** con prioridad 65000 en adelante: permiten el tráfico entre recursos de la misma VNet y del balanceador de Azure, y bloquean todo lo demás que venga de internet. Tus reglas, con números menores, se evalúan antes.",
      },
      {
        type: "check",
        question: "Un NSG tiene la regla 300 «permitir desde Internet al puerto 22» y la regla 200 «denegar desde Internet al puerto 22». ¿Qué pasa con un intento de SSH desde internet?",
        options: [
          "Se permite, porque la regla 300 es más nueva y reemplaza a la anterior.",
          "Se deniega, porque la 200 tiene número menor y se evalúa primero.",
          "Depende del orden en que se crearon las dos reglas en el NSG.",
        ],
        answer: 1,
        explanation: "Gana la prioridad con número más chico, sin importar cuándo se creó. Como la 200 coincide primero, el tráfico se deniega y la 300 nunca se lee.",
      },
      { type: "h2", text: "Escribir las reglas" },
      {
        type: "code",
        lang: "bash",
        code: `az network nsg create -g rg-red-prod -n nsg-snet-app

# HTTPS desde internet hacia la subred de apps
az network nsg rule create -g rg-red-prod --nsg-name nsg-snet-app \\
  -n permitir-https --priority 100 --direction Inbound \\
  --source-address-prefixes Internet --destination-port-ranges 443 \\
  --protocol Tcp --access Allow

# El NSG se aplica a toda la subred
az network vnet subnet update -g rg-red-prod --vnet-name vnet-tienda-prod \\
  -n snet-app --network-security-group nsg-snet-app`,
      },
      {
        type: "p",
        text: "`Internet` en el origen es una **etiqueta de servicio**: un nombre que Azure traduce a los rangos de IP correctos y mantiene al día. Hay otras, como `AzureLoadBalancer` o `Storage.BrazilSouth`. Son más seguras que escribir IP a mano, que cambian con el tiempo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca abras SSH (22) ni RDP (3389) con origen `Internet` o `*`. Para administrar una máquina, usa **Azure Bastion**: un servicio que te deja entrar desde el portal o la CLI sin que la máquina tenga IP pública ni puerto abierto a internet.",
      },
      {
        type: "try",
        prompt: "La base de datos vive en `snet-datos` (`10.20.2.0/24`) y escucha en el puerto 5432. Solo las apps de `snet-app` (`10.20.1.0/24`) deberían llegar. Describe las reglas del NSG de `snet-datos`.",
        answer: "Una regla de entrada, por ejemplo prioridad 100, que permita TCP al puerto 5432 con origen `10.20.1.0/24`. Y otra, prioridad 200, que deniegue el resto del tráfico desde `VirtualNetwork` a ese puerto, porque la regla predeterminada permite todo el tráfico interno de la VNet.",
      },
      {
        type: "check",
        question: "Un desarrollador necesita entrar por SSH a una máquina de producción para revisar un problema. ¿Qué es lo más seguro?",
        options: [
          "Abrir el puerto 22 desde Internet por una hora y cerrarlo después.",
          "Entrar con Azure Bastion, sin IP pública ni puerto abierto.",
          "Abrir el puerto 22 solo desde la IP de su casa, para siempre.",
        ],
        answer: 1,
        explanation: "Bastion evita exponer el puerto. Abrir 22 «un rato» suele olvidarse, y la IP de una casa cambia y puede ser compartida. Con Bastion, el acceso además queda registrado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los NSG controlan el tráfico entre tus subredes. Pero los servicios como Storage o SQL siguen teniendo una dirección pública. En la próxima lección les das una dirección privada dentro de tu red y apagas la pública.",
      },
    ],
    keyTakeaways: [
      "Un NSG filtra tráfico por origen, destino, puerto y protocolo, y se asocia a subredes o tarjetas de red.",
      "Las reglas se evalúan por prioridad, del número más chico al más grande, y gana la primera que coincide.",
      "Las reglas predeterminadas permiten el tráfico interno y bloquean el resto desde internet.",
      "Usa etiquetas de servicio y nunca abras SSH ni RDP a internet: entra con Azure Bastion.",
    ],
  },
  {
    slug: "azure-private-endpoints-y-dns-privado",
    title: "Private Endpoints: servicios sin puerta a internet",
    summary: "Da a Storage, SQL o Key Vault una IP privada en tu VNet con un Private Endpoint, apaga el acceso público y configura el DNS privado.",
    skillId: "azure",
    level: "intermedio",
    minutes: 8,
    module: "Redes privadas",
    objective: "explicar el recorrido de una conexión por un Private Endpoint y por qué sin su zona DNS privada no funciona.",
    blocks: [
      {
        type: "p",
        text: "La cuenta `stpedidosprod01` responde en `stpedidosprod01.blob.core.windows.net` a cualquiera en internet que tenga permisos. La tienda quiere que solo responda a sus apps, desde su VNet, y que desde afuera ni siquiera exista la puerta. Los NSG no alcanzan, porque la cuenta no vive en tu subred.",
      },
      {
        type: "term",
        term: "Private Endpoint",
        definition: "una tarjeta de red con una IP privada de tu subred que apunta a un servicio concreto de Azure, como el servicio de blobs de una cuenta. Tus apps llegan al servicio por esa IP, sin pasar por internet.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina que el banco abre una ventanilla dentro de tu barrio cerrado, solo para vecinos. Después tapia la puerta que daba a la avenida. Los vecinos siguen operando igual, pero desde afuera ya no hay entrada.",
      },
      { type: "h2", text: "El recorrido de una conexión" },
      {
        type: "diagram",
        caption: "La app pregunta por el nombre de siempre, el DNS privado responde con la IP privada y el tráfico nunca sale de la red de Microsoft.",
        layout: "flow",
        nodes: [
          { label: "App en snet-app", sub: "pide stpedidosprod01.blob..." },
          { label: "DNS privado", sub: "responde 10.20.3.4", highlight: true },
          { label: "Private Endpoint", sub: "en snet-private-endpoints" },
          { label: "Cuenta de almacenamiento", sub: "acceso público apagado" },
        ],
      },
      {
        type: "term",
        term: "DNS",
        definition: "el sistema que traduce nombres como `stpedidosprod01.blob.core.windows.net` a direcciones IP. Es la guía telefónica de internet.",
      },
      {
        type: "p",
        text: "El nombre de la cuenta no cambia: tu código sigue usando la misma URL. Lo que cambia es la respuesta del DNS. Desde tu VNet, el nombre tiene que resolver a la IP privada del Private Endpoint. Para eso existe la **zona DNS privada** `privatelink.blob.core.windows.net`, vinculada a tu VNet.",
      },
      {
        type: "check",
        question: "Creaste el Private Endpoint y apagaste el acceso público, pero olvidaste la zona DNS privada. La app recibe un error 403 (acceso denegado). ¿Por qué?",
        options: [
          "Porque el Private Endpoint tarda varios días en activarse después de crearlo en la VNet.",
          "Porque el nombre sigue resolviendo a la IP pública, y el acceso público está apagado.",
          "Porque la app necesita una clave nueva para usar el Private Endpoint.",
        ],
        answer: 1,
        explanation: "Sin zona DNS privada, la app pregunta por el nombre y recibe la IP pública de siempre. Va por internet, llega a una puerta cerrada y la cuenta la rechaza. El DNS es la pieza que más falla.",
      },
      { type: "h2", text: "Los cuatro pasos" },
      {
        type: "code",
        lang: "bash",
        code: `ST_ID=$(az storage account show -n stpedidosprod01 --query id -o tsv)
# 1. El Private Endpoint para el servicio de blobs
az network private-endpoint create -g rg-red-prod -n pe-stpedidos-blob \\
  --vnet-name vnet-tienda-prod --subnet snet-private-endpoints \\
  --private-connection-resource-id "$ST_ID" --group-id blob \\
  --connection-name stpedidos-blob
# 2. La zona DNS privada, vinculada a la VNet
az network private-dns zone create -g rg-red-prod -n privatelink.blob.core.windows.net
az network private-dns link vnet create -g rg-red-prod -n link-tienda \\
  --zone-name privatelink.blob.core.windows.net \\
  --virtual-network vnet-tienda-prod --registration-enabled false
# 3. El registro DNS del endpoint se mantiene solo
az network private-endpoint dns-zone-group create -g rg-red-prod \\
  --endpoint-name pe-stpedidos-blob -n default \\
  --private-dns-zone privatelink.blob.core.windows.net --zone-name blob`,
      },
      {
        type: "p",
        text: "`--group-id blob` elige qué parte del servicio recibe la IP privada: una cuenta tiene `blob`, `file`, `queue` y otras, y cada una necesita su propio endpoint. El *dns-zone-group* del paso 3 crea y actualiza solo el registro DNS. El paso 4 es apagar la puerta pública:",
      },
      {
        type: "code",
        lang: "bash",
        code: `az storage account update -n stpedidosprod01 -g rg-pedidos-prod \\
  --public-network-access Disabled`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Al apagar el acceso público, tu computadora y los despliegues automáticos (pipelines) que corren fuera de la VNet tampoco llegan a la cuenta. Error típico: apagarlo un viernes y descubrir el lunes que el despliegue automático falla. Planifica desde dónde se accede antes de cerrar.",
      },
      {
        type: "try",
        prompt: "La app también usa una base Azure SQL y un Key Vault (la bóveda de secretos de Azure). Sin escribir comandos, ¿qué necesitas para que cada uno quede privado?",
        answer: "Para cada servicio: un Private Endpoint con su `group-id` (`sqlServer` para Azure SQL, `vault` para Key Vault), su zona DNS privada vinculada a la VNet (`privatelink.database.windows.net` y `privatelink.vaultcore.azure.net`) y, al final, apagar el acceso público de cada uno.",
      },
      {
        type: "p",
        text: "Existe una alternativa más simple, los **Service Endpoints**: el servicio mantiene su IP pública pero solo acepta tráfico de las subredes que elijas. Es útil para casos sencillos, pero los Private Endpoints aíslan mejor y también sirven desde la red de la oficina conectada a Azure.",
      },
      {
        type: "check",
        question: "¿Qué combinación deja una cuenta de almacenamiento accesible solo desde tu VNet?",
        options: [
          "Un NSG en la subred de la app que bloquee todo el tráfico que viene de internet.",
          "Un Private Endpoint con su zona DNS privada y el acceso público apagado.",
          "Cambiar el nombre de la cuenta por uno difícil de adivinar.",
          "Un Private Endpoint, dejando el acceso público encendido por las dudas.",
        ],
        answer: 1,
        explanation: "El endpoint da la entrada privada, el DNS hace que las apps la usen y apagar el acceso público cierra la otra puerta. Con el acceso público encendido, la cuenta sigue alcanzable desde internet.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes identidad, almacenamiento y una red privada. Falta lo más importante: dónde corre tu código. En el próximo módulo comparas las opciones de cómputo de Azure, empezando por la más clásica, la máquina virtual.",
      },
    ],
    keyTakeaways: [
      "Un Private Endpoint da a un servicio de Azure una IP privada dentro de tu subred.",
      "El nombre del servicio no cambia: la zona DNS privada hace que resuelva a la IP privada.",
      "Sin DNS privado, la app sigue yendo a la IP pública y falla si el acceso público está apagado.",
      "Cierra la puerta pública con `publicNetworkAccess` deshabilitado, sabiendo desde dónde necesitas entrar.",
    ],
  },

  // ───────────────────────────── Dónde corre tu app ─────────────────────────────
  {
    slug: "azure-maquinas-virtuales-y-opciones-de-computo",
    title: "Máquinas virtuales y el abanico de opciones de cómputo",
    summary: "Del control total a solo escribir código: VMs, App Service, Functions y contenedores, cuándo elegir cada uno y cómo crear una VM segura.",
    skillId: "azure",
    level: "principiante",
    minutes: 8,
    module: "Dónde corre tu app",
    objective: "elegir entre una VM, App Service, Functions o contenedores para un caso concreto y crear una VM sin IP pública.",
    blocks: [
      {
        type: "p",
        text: "Tu API de pedidos está lista. Azure te ofrece al menos cinco lugares para correrla. Elegir mal no rompe nada el primer día, pero define cuántas horas por semana tu equipo va a pasar actualizando sistemas operativos en lugar de programar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la comida. Puedes comprar ingredientes y cocinar todo (máquina virtual), pedir comida lista y solo servirla (App Service), o contratar un servicio que aparece solo cuando hay invitados (Functions). Cuanto menos haces tú, menos controlas los detalles.",
      },
      {
        type: "term",
        term: "Máquina virtual (VM)",
        definition: "una computadora completa, con su sistema operativo, que corre dentro de un servidor físico de Azure. La controlas tú: instalas, configuras y actualizas todo.",
      },
      { type: "h2", text: "El abanico de opciones" },
      {
        type: "compare",
        caption: "De más control (arriba) a menos operación (abajo)",
        columns: ["Tú te encargas de", "Ideal para"],
        rows: [
          { label: "Máquina virtual", values: ["Sistema operativo, parches, escalado", "Software viejo, licencias, GPU o control total"] },
          { label: "AKS (Kubernetes)", values: ["Clúster, nodos y actualizaciones", "Muchos equipos y servicios con Kubernetes"] },
          { label: "Container Apps", values: ["Tu imagen de contenedor", "APIs y workers en contenedores"] },
          { label: "App Service", values: ["Tu código o imagen", "Webs y APIs HTTP"] },
          { label: "Functions", values: ["Funciones cortas", "Reaccionar a eventos"] },
        ],
      },
      {
        type: "p",
        text: "La pregunta correcta no es «qué es más moderno», sino **qué es lo mínimo que necesito administrar para cumplir mis requisitos**. Cada nivel hacia abajo te ahorra trabajo de operación a cambio de algo de control.",
      },
      {
        type: "check",
        question: "La tienda tiene un programa de facturación viejo que solo corre en Windows Server con una configuración muy específica. ¿Dónde lo pondrías?",
        options: [
          "En Azure Functions, porque es lo más barato y solo cobra cuando el programa corre.",
          "En una máquina virtual, porque necesita un sistema operativo concreto y configurado a mano.",
          "En App Service, porque todo cabe ahí, incluso los programas de Windows antiguos.",
        ],
        answer: 1,
        explanation: "Cuando el software depende del sistema operativo y su configuración, la VM es la opción natural. Functions y App Service esperan código que se adapte a su plataforma.",
      },
      { type: "h2", text: "Cuando eliges una VM" },
      {
        type: "list",
        items: [
          "**Tamaño:** se elige por familia, como `B` (barata, con ráfagas), `D` (uso general) o `E` (mucha memoria).",
          "**Spot:** mucho más barata, pero Azure puede quitártela con 30 segundos de aviso. Solo para trabajos que se pueden interrumpir.",
          "**Varias iguales:** con Virtual Machine Scale Sets creas un grupo que crece y se achica, repartido en zonas.",
          "**Parches:** Azure Update Manager programa las actualizaciones del sistema operativo.",
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `az vm create -g rg-facturacion-prod -n vm-facturacion-01 \\
  --image Ubuntu2404 --size Standard_D2s_v5 --zone 1 \\
  --vnet-name vnet-tienda-prod --subnet snet-app \\
  --public-ip-address "" --nsg "" \\
  --admin-username azureuser --generate-ssh-keys \\
  --assign-identity`,
      },
      {
        type: "p",
        text: "`--image` elige el sistema operativo y `--size`, la potencia. `--zone 1` la fija en una zona. `--public-ip-address \"\"` y `--nsg \"\"` hacen que no tenga IP pública ni NSG propio: usa el de la subred. `--generate-ssh-keys` crea claves SSH en lugar de contraseña y `--assign-identity` le da identidad administrada.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una VM **detenida** desde el sistema operativo sigue reservada y cobrando. Para dejar de pagar el cómputo, hay que **desasignarla** (`az vm deallocate`) o borrarla. Y aun desasignada, su disco se sigue cobrando.",
      },
      {
        type: "try",
        prompt: "Para cada caso, elige una opción del abanico: (a) una web de la tienda en Node.js; (b) redimensionar cada foto que suben los vendedores; (c) un modelo de IA que necesita GPU y drivers concretos.",
        answer: "(a) App Service: es una web HTTP y no quieres administrar servidores. (b) Functions: es una tarea corta que reacciona a un evento, la subida de un archivo. (c) Una máquina virtual con GPU, porque necesita hardware y drivers específicos.",
      },
      {
        type: "check",
        question: "Un trabajo nocturno procesa reportes y, si se interrumpe, puede volver a empezar sin problema. ¿Qué tipo de VM es la más económica para él?",
        options: [
          "Una VM normal encendida todo el día, lista para cuando arranque el trabajo.",
          "Una VM Spot, que es mucho más barata pero puede ser retirada.",
          "La VM más grande disponible, para que termine rápido.",
        ],
        answer: 1,
        explanation: "Spot aprovecha capacidad que sobra en Azure a un precio mucho menor. Que pueda ser retirada no importa si el trabajo puede reintentarse.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Para la mayoría de webs y APIs, no quieres administrar un sistema operativo. En la próxima lección publicas tu app en App Service y aprendes a sacar versiones nuevas sin cortes.",
      },
    ],
    keyTakeaways: [
      "Elige la opción de cómputo que menos te obligue a administrar y cumpla tus requisitos.",
      "Una VM da control total y, con él, la responsabilidad de parches, escalado y seguridad.",
      "Crea VMs sin IP pública, con claves SSH e identidad administrada; entra con Bastion.",
      "Detener no es desasignar: para dejar de pagar el cómputo, desasigna o borra.",
    ],
  },
  {
    slug: "azure-app-service-tu-web-app",
    title: "App Service: publicar tu web app",
    summary: "Planes y web apps en App Service, configuración segura por defecto, escalado y slots de despliegue para publicar sin cortes y volver atrás.",
    skillId: "azure",
    level: "principiante",
    minutes: 9,
    module: "Dónde corre tu app",
    objective: "crear una web app con configuración segura y publicar una versión nueva sin cortes usando slots.",
    blocks: [
      {
        type: "p",
        text: "La API de pedidos está en Node.js. Quieres publicarla sin instalar Linux, sin configurar un servidor web y sin preocuparte por los parches. Y cada vez que subes una versión nueva, la tienda no puede quedar caída ni un minuto, porque se pierden ventas.",
      },
      {
        type: "term",
        term: "App Service",
        definition: "el servicio de Azure que corre webs y APIs (Node, .NET, Java, Python, PHP o un contenedor) sin que administres el sistema operativo ni el servidor web.",
      },
      {
        type: "term",
        term: "Plan de App Service",
        definition: "la capacidad que alquilas para tus web apps: el tamaño de las máquinas y cuántas hay. Varias apps pueden compartir un plan, y por lo tanto su CPU y memoria.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El plan es como alquilar un local en un centro comercial: pagas por los metros, uses mucho o poco. Las web apps son los negocios que pones adentro. Si pones tres negocios en el mismo local, comparten espacio: uno que crece mucho le quita lugar a los otros.",
      },
      { type: "h2", text: "Crear la app, segura desde el principio" },
      {
        type: "code",
        lang: "bash",
        code: `az appservice plan create -g rg-pedidos-prod -n plan-pedidos-prod \\
  --sku P1v3 --is-linux --zone-redundant --number-of-workers 3

az webapp create -g rg-pedidos-prod -p plan-pedidos-prod \\
  -n app-pedidos-prod --runtime "NODE:22-lts" --assign-identity [system]

az webapp update -g rg-pedidos-prod -n app-pedidos-prod --https-only true
az webapp config set -g rg-pedidos-prod -n app-pedidos-prod \\
  --min-tls-version 1.2 --ftps-state Disabled`,
      },
      {
        type: "list",
        items: [
          "El plan `P1v3` en Linux, con tres instancias repartidas entre zonas (`--zone-redundant`).",
          "La web app con Node.js 22 e identidad administrada para hablar con otros servicios sin claves.",
          "`--https-only true`: quien entre por HTTP es redirigido a HTTPS.",
          "TLS 1.2 como mínimo y FTP apagado: nadie sube archivos por un canal viejo.",
        ],
      },
      {
        type: "check",
        question: "Pones la API de pedidos y un panel interno poco usado en el mismo plan. Un día, la API recibe un pico enorme. ¿Qué le pasa al panel?",
        options: [
          "Nada: cada app del plan tiene su propia CPU y memoria reservadas.",
          "Puede ponerse lento, porque comparte CPU y memoria con la API en el mismo plan.",
          "Azure lo mueve solo a otro plan con capacidad libre mientras dure el pico.",
        ],
        answer: 1,
        explanation: "Las apps de un plan comparten sus máquinas. Si una app crítica necesita aislamiento, va en su propio plan.",
      },
      { type: "h2", text: "Escalar" },
      {
        type: "p",
        text: "Puedes **escalar verticalmente** (pasar a un plan más grande) o **horizontalmente** (más instancias del mismo tamaño). Lo segundo es lo habitual: con escalado automático, el plan agrega instancias cuando la CPU sube y las quita cuando baja. Tu app debe estar preparada: nada de guardar sesiones o archivos en el disco local.",
      },
      { type: "h2", text: "Publicar sin cortes con slots" },
      {
        type: "term",
        term: "Slot de despliegue",
        definition: "una copia de tu web app con su propia URL, por ejemplo `staging`. Publicas ahí, lo pruebas y luego lo intercambias con producción en segundos.",
      },
      {
        type: "diagram",
        caption: "Con slots, producción nunca recibe código sin probar, y volver atrás es otro intercambio.",
        layout: "flow",
        nodes: [
          { label: "Publicas v2", sub: "en el slot staging" },
          { label: "Pruebas", sub: "en la URL de staging" },
          { label: "Swap", sub: "staging ↔ producción", highlight: true },
          { label: "v2 en producción", sub: "v1 queda en staging" },
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `az webapp deployment slot create -g rg-pedidos-prod \\
  -n app-pedidos-prod --slot staging

# Publica un .zip con la app en staging
az webapp deploy -g rg-pedidos-prod -n app-pedidos-prod \\
  --slot staging --src-path app.zip --type zip

# Si todo anda, intercambia con producción
az webapp deployment slot swap -g rg-pedidos-prod \\
  -n app-pedidos-prod --slot staging --target-slot production`,
      },
      {
        type: "p",
        text: "Antes del intercambio, Azure «calienta» la versión nueva para que la primera visita no espere. Si algo falla después, vuelves a hacer swap: la versión anterior quedó en staging. Los slots necesitan un plan de nivel Standard o superior.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Algunas configuraciones no deben viajar con el swap, como la dirección de una base de datos de pruebas. Márcalas como **configuración del slot** (*slot setting*). Error típico: hacer swap y que producción quede conectada a la base de staging.",
      },
      {
        type: "try",
        prompt: "Hiciste swap a las 10:00 y a las 10:05 los clientes reportan errores al pagar. ¿Qué haces primero y por qué?",
        answer: "Otro swap entre staging y producción: la versión anterior, que funcionaba, quedó en staging y vuelve a producción en segundos. Después investigas con calma el error de la versión nueva, sin clientes afectados.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Publica desde un pipeline, un proceso automático de despliegue (GitHub Actions con identidad federada, que ves en la lección de Bicep), y no con credenciales de publicación descargadas del portal. En apps nuevas, Azure ya deja apagada esa autenticación básica.",
      },
      {
        type: "check",
        question: "¿Cuál de estas prácticas publica una versión nueva con menos riesgo?",
        options: [
          "Subir los archivos directamente a producción por FTP.",
          "Publicar en el slot staging, probarlo y hacer swap.",
          "Borrar la app y crearla de nuevo con la versión nueva.",
        ],
        answer: 1,
        explanation: "Con staging y swap, producción solo recibe código probado y ya caliente, y volver atrás es inmediato. FTP está apagado por seguridad, y recrear la app corta el servicio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "App Service es ideal para algo que atiende pedidos HTTP todo el día. Pero hay tareas que solo ocurren cuando pasa algo, como llegar un pedido nuevo. Para esas existe Azure Functions.",
      },
    ],
    keyTakeaways: [
      "App Service corre tu web o API sin administrar sistema operativo; el plan define capacidad y costo.",
      "Las apps de un mismo plan comparten recursos: separa en otro plan lo crítico.",
      "Configura HTTPS obligatorio, TLS 1.2+, FTP apagado e identidad administrada desde el inicio.",
      "Publica en un slot, prueba y haz swap; volver atrás es otro swap.",
    ],
  },
  {
    slug: "azure-functions-codigo-por-eventos",
    title: "Azure Functions: código que reacciona a eventos",
    summary: "Triggers y planes de Azure Functions, una función en TypeScript con Service Bus, entrega al menos una vez e idempotencia.",
    skillId: "azure",
    level: "intermedio",
    minutes: 8,
    module: "Dónde corre tu app",
    objective: "leer una función con su trigger, escribir un handler idempotente y elegir el plan adecuado.",
    blocks: [
      {
        type: "p",
        text: "Cada vez que entra un pedido hay que mandar un correo, descontar stock y avisar al depósito. Hacerlo dentro de la API vuelve lenta la compra. Tener un servidor esperando todo el día por pedidos que llegan de a ratos es pagar por nada. Quieres código que se ejecute solo cuando llega un pedido.",
      },
      {
        type: "term",
        term: "Azure Functions",
        definition: "un servicio que ejecuta funciones cortas de tu código cuando ocurre algo, sin que administres servidores. Pagas según las ejecuciones, en los planes por consumo.",
      },
      {
        type: "term",
        term: "Trigger",
        definition: "el evento que hace que se ejecute una función: una petición HTTP, un mensaje en una cola, un archivo nuevo en Storage o una hora programada.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una función es como un timbre conectado a un ayudante. Nadie espera parado en la puerta: cuando alguien toca (el trigger), aparece el ayudante, hace su tarea y se va. Si tocan cien personas a la vez, aparecen más ayudantes.",
      },
      { type: "h2", text: "Una función por dentro" },
      {
        type: "code",
        lang: "typescript",
        code: `import { app, InvocationContext } from "@azure/functions";

type Pedido = { pedidoId: string; email: string };

app.serviceBusQueue("avisarPedido", {
  queueName: "pedidos",
  connection: "ServiceBus", // usa identidad administrada, ver texto
  handler: async (mensaje: unknown, context: InvocationContext) => {
    const pedido = mensaje as Pedido;
    if (await yaAvisado(pedido.pedidoId)) return; // idempotencia
    await enviarCorreo(pedido.email, \`Recibimos tu pedido \${pedido.pedidoId}\`);
    await marcarAvisado(pedido.pedidoId);
    context.log("Aviso enviado", pedido.pedidoId);
  },
});`,
      },
      {
        type: "p",
        text: "`app.serviceBusQueue` registra una función cuyo trigger es la cola `pedidos` de Service Bus, el servicio de colas de mensajes de Azure que ves a fondo más adelante. `connection: \"ServiceBus\"` indica el prefijo de la configuración: si defines `ServiceBus__fullyQualifiedNamespace`, la función se conecta con su identidad administrada en lugar de una cadena con clave. El `handler` recibe cada mensaje ya convertido en objeto.",
      },
      {
        type: "p",
        text: "Las funciones de yaAvisado, enviarCorreo y marcarAvisado son tuyas: guardan y consultan en tu base qué pedidos ya se avisaron. Este es el modelo de programación v4 para Node.js, donde el trigger se declara en el código.",
      },
      {
        type: "check",
        question: "Quieres que una función genere un reporte todos los días a las 3 de la mañana. ¿Qué trigger usas?",
        options: ["Un trigger HTTP que se llama desde la app.", "Un trigger de temporizador (timer).", "Un trigger de cola con un mensaje diario."],
        answer: 1,
        explanation: "El trigger de temporizador ejecuta la función según un horario. HTTP espera que alguien la llame y la cola espera mensajes.",
      },
      { type: "h2", text: "Al menos una vez: por qué importa la idempotencia" },
      {
        type: "term",
        term: "Idempotente",
        definition: "que da el mismo resultado si se ejecuta una vez o varias con los mismos datos. Mandar «el correo del pedido 981» dos veces debería terminar en un solo correo.",
      },
      {
        type: "p",
        text: "Los triggers de colas garantizan entrega **al menos una vez**: si la función falla o se corta a mitad de camino, el mensaje vuelve y se procesa de nuevo. Si la función ya había mandado el correo, el cliente recibe dos. Por eso el código de arriba revisa primero si el pedido ya se avisó.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: suponer que cada mensaje llega exactamente una vez. En un cobro, eso significa cobrar dos veces. Toda función disparada por colas o eventos debe tolerar repeticiones.",
      },
      { type: "h2", text: "Elegir el plan" },
      {
        type: "compare",
        caption: "Planes principales de Azure Functions",
        columns: ["Cómo cobra y escala", "Ideal para"],
        rows: [
          { label: "Flex Consumption", values: ["Por uso, escala rápido, admite VNet", "La mayoría de las funciones nuevas"] },
          { label: "Premium", values: ["Instancias siempre calientes", "Sin arranque en frío y ejecuciones largas"] },
          { label: "Dedicated", values: ["Sobre un plan de App Service", "Si ya pagas un plan con capacidad libre"] },
        ],
      },
      {
        type: "p",
        text: "En los planes por uso, si una función no se usa por un rato, la primera ejecución tarda un poco más: es el **arranque en frío**. Para una tarea en segundo plano casi no importa; para una API que el cliente espera, puede notarse. Flex Consumption permite dejar instancias siempre listas a cambio de un costo fijo.",
      },
      {
        type: "try",
        prompt: "El cobro de un pedido llama a la pasarela de pagos y puede tardar hasta 20 minutos con reintentos y esperas de confirmación. ¿Lo harías en una sola función HTTP? ¿Qué alternativa propondrías?",
        answer: "No: una función HTTP que tarda minutos se corta por tiempo y deja al cliente esperando. Mejor que la API ponga un mensaje en una cola y responda enseguida, y que una función lo procese. Para procesos largos con varios pasos, Durable Functions permite orquestarlos y retomarlos.",
      },
      {
        type: "check",
        question: "Una función procesa la cola de cobros. Se cae justo después de cobrar y antes de terminar. ¿Qué pasará y cómo te proteges?",
        options: [
          "El mensaje se pierde, porque ya se leyó de la cola, y hay que cobrar a mano.",
          "El mensaje vuelve a la cola y se procesa de nuevo; te proteges revisando si ese pedido ya se cobró.",
          "Azure detecta que el cobro ya se hizo y no reintenta, así que no tienes que hacer nada.",
        ],
        answer: 1,
        explanation: "Como la función no terminó, el mensaje vuelve. Si el código revisa primero si el pedido ya está cobrado (o usa una clave de idempotencia con la pasarela), el reintento no cobra dos veces.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Si tu equipo ya empaqueta las apps en contenedores, hay otra opción que combina lo mejor de App Service y de Functions. En la próxima lección ves Container Registry, Container Apps y cuándo hace falta Kubernetes.",
      },
    ],
    keyTakeaways: [
      "Azure Functions ejecuta código cuando ocurre un evento: HTTP, cola, archivo o temporizador.",
      "Con el sufijo `__fullyQualifiedNamespace`, la conexión de la función usa identidad administrada en lugar de claves.",
      "Los triggers de cola entregan al menos una vez: escribe handlers idempotentes.",
      "Flex Consumption es el punto de partida; Premium evita el arranque en frío.",
    ],
  },
];

export default lessons;
