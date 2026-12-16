import type { Track } from "../types";

const track: Track = {
  slug: "azure",
  title: "Microsoft Azure de cero a producción",
  description:
    "Aprende a diseñar, desplegar y operar sistemas en Azure con identidades administradas, redes privadas, infraestructura como código y gobierno desde el primer día.",
  kind: "tecnologia",
  icon: "☁️",
  skillIds: ["azure"],
  lessons: [
    // ───────────────────────────── Fundamentos ─────────────────────────────
    {
      slug: "azure-suscripciones-grupos-de-recursos-y-regiones",
      title: "El modelo mental de Azure: tenants, suscripciones, grupos de recursos y regiones",
      summary:
        "Entiende la jerarquía de Azure (tenant, grupos de administración, suscripciones y grupos de recursos), las regiones y zonas, y cómo usar la CLI az.",
      skillId: "azure",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Antes de crear tu primera máquina virtual conviene entender **dónde vive cada cosa** en Azure. Casi todos los problemas de permisos, costos y organización que verás en equipos reales vienen de no tener claro este modelo. Azure organiza todo en una jerarquía, y cada nivel sirve para algo concreto: identidad, facturación, permisos y ciclo de vida.",
        },
        { type: "h2", text: "La jerarquía: de tenant a recurso" },
        {
          type: "list",
          items: [
            "**Tenant de Microsoft Entra ID:** el directorio de identidades de tu organización (usuarios, grupos, aplicaciones). Todo lo demás confía en él para autenticar.",
            "**Grupos de administración (management groups):** carpetas que agrupan suscripciones para aplicar políticas y permisos en bloque, por ejemplo `Producción` y `No producción`.",
            "**Suscripción:** unidad de facturación y límite de cuotas. Cada recurso pertenece a exactamente una suscripción. Muchas empresas usan una suscripción por aplicación y entorno.",
            "**Grupo de recursos (resource group):** contenedor lógico de recursos que comparten ciclo de vida. Si borras el grupo, borras todo lo que contiene.",
            "**Recurso:** la cosa real: una cuenta de almacenamiento, una base de datos, una red virtual.",
          ],
        },
        {
          type: "p",
          text: "Los permisos (RBAC) y las políticas (Azure Policy) se **heredan hacia abajo**: lo que asignas en un grupo de administración aplica a todas sus suscripciones, grupos de recursos y recursos. Por eso se asignan los permisos amplios lo más arriba posible solo para equipos de plataforma, y los permisos de aplicación lo más abajo posible.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Regla práctica para grupos de recursos: agrupa lo que nace, se despliega y muere junto. `rg-pedidos-prod` con la App Service, su base de datos y su Key Vault es un buen grupo; un grupo `rg-todas-las-bases-de-datos` suele ser una mala idea.",
        },
        { type: "h2", text: "Regiones, pares y zonas de disponibilidad" },
        {
          type: "p",
          text: "Una **región** es un conjunto de centros de datos en una zona geográfica, como `eastus2`, `westeurope` o `brazilsouth`. Muchas regiones ofrecen **zonas de disponibilidad**: tres o más ubicaciones físicamente separadas, con energía, red y refrigeración independientes. Desplegar en varias zonas te protege de la caída de un centro de datos; desplegar en varias regiones te protege de la caída de una región entera, a cambio de más complejidad y costo.",
        },
        {
          type: "list",
          items: [
            "Elige la región por **latencia a tus usuarios**, **residencia de datos** (requisitos legales), **disponibilidad de servicios** (no todo existe en todas las regiones) y **precio**, que varía entre regiones.",
            "Los servicios pueden ser **zonales** (fijados a una zona, como una VM), **redundantes por zona** (Azure los replica entre zonas, como un almacenamiento ZRS) o **no regionales** (globales, como Front Door o Entra ID).",
            "Algunas regiones tienen un **par de región** usado para replicación geográfica (GRS) y actualizaciones escalonadas.",
          ],
        },
        { type: "h2", text: "Tus herramientas: portal, CLI y Cloud Shell" },
        {
          type: "p",
          text: "El portal es perfecto para explorar, pero en un trabajo real automatizas con la **Azure CLI** (`az`), PowerShell o infraestructura como código. Todo pasa por **Azure Resource Manager (ARM)**, la API que recibe cada petición, valida permisos y políticas, y orquesta los proveedores de recursos (`Microsoft.Storage`, `Microsoft.Web`, etc.).",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Inicia sesión y elige la suscripción de trabajo
az login
az account list --output table
az account set --subscription "app-pedidos-prod"

# Crea un grupo de recursos con etiquetas de costo y responsable
az group create \\
  --name rg-pedidos-prod \\
  --location eastus2 \\
  --tags entorno=prod equipo=pedidos centroCosto=CC-104

# Lista lo que hay dentro, con consultas JMESPath
az resource list --resource-group rg-pedidos-prod \\
  --query "[].{nombre:name, tipo:type}" --output table

# Comprueba qué regiones tienen zonas de disponibilidad
az account list-locations \\
  --query "[?availabilityZoneMappings != null].name" --output tsv`,
          caption: "La CLI es idempotente en muchos comandos: volver a crear un grupo existente con los mismos datos no falla.",
        },
        {
          type: "p",
          text: "Fíjate en las **etiquetas (tags)**. Son pares clave-valor que no cambian el comportamiento del recurso, pero son la base para repartir costos, saber a quién llamar a las tres de la mañana y automatizar limpiezas. Acuerda un esquema mínimo desde el primer día (`entorno`, `equipo`, `centroCosto`) y hazlo obligatorio con Azure Policy, que verás más adelante.",
        },
        { type: "h2", text: "Convenciones de nombres y límites" },
        {
          type: "p",
          text: "Cada tipo de recurso tiene reglas distintas: una cuenta de almacenamiento debe tener entre 3 y 24 caracteres en minúsculas y números, y su nombre es **globalmente único** porque forma parte de su URL (`https://<nombre>.blob.core.windows.net`). Usa un patrón como `<tipo>-<app>-<entorno>-<región>` (`app-pedidos-prod-eus2`) y abreviaturas estándar del Cloud Adoption Framework (`rg`, `vnet`, `kv`, `st`). Recuerda también que las suscripciones tienen **cuotas** (por ejemplo, vCPU por familia de VM y región); pide aumentos antes de un lanzamiento, no durante.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Borrar un grupo de recursos es irreversible para la mayoría de recursos. En producción protege los críticos con un **bloqueo** (`az lock create --lock-type CanNotDelete`) y no des permisos de `Owner` a nivel de suscripción a personas que no los necesitan.",
        },
      ],
      keyTakeaways: [
        "Azure se organiza en tenant, grupos de administración, suscripciones, grupos de recursos y recursos; permisos y políticas se heredan hacia abajo.",
        "Un grupo de recursos agrupa lo que comparte ciclo de vida; la suscripción es el límite de facturación y cuotas.",
        "Las zonas de disponibilidad protegen contra la caída de un centro de datos; varias regiones, contra la caída de una región.",
        "Toda operación pasa por Azure Resource Manager; automatiza con `az` o infraestructura como código y etiqueta todo desde el inicio.",
      ],
    },
    {
      slug: "azure-entra-id-rbac-e-identidades-administradas",
      title: "Microsoft Entra ID, RBAC e identidades administradas",
      summary:
        "Cómo se autentican usuarios y aplicaciones en Azure, cómo funciona RBAC por alcance y por qué las identidades administradas reemplazan a las claves.",
      skillId: "azure",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La seguridad en la nube empieza por la identidad, no por la red. En Azure hay dos preguntas separadas: **¿quién eres?** (autenticación, resuelta por Microsoft Entra ID, antes llamado Azure Active Directory) y **¿qué puedes hacer y dónde?** (autorización, resuelta por Azure RBAC). Si dominas ambas, eliminas la mayoría de incidentes por credenciales filtradas.",
        },
        { type: "h2", text: "Principales de seguridad" },
        {
          type: "list",
          items: [
            "**Usuarios:** personas, idealmente con MFA obligatorio y acceso condicional.",
            "**Grupos:** asigna permisos a grupos, no a personas sueltas; así un alta o baja es un cambio de pertenencia y no una auditoría.",
            "**Service principals:** la identidad de una aplicación registrada. Requieren un secreto o certificado, o una **credencial federada** (por ejemplo, para GitHub Actions con OIDC).",
            "**Identidades administradas:** service principals cuyo ciclo de vida y credenciales gestiona Azure. Pueden ser **asignadas por el sistema** (atadas a un recurso, mueren con él) o **asignadas por el usuario** (un recurso independiente que puedes compartir entre varias apps).",
          ],
        },
        { type: "h2", text: "RBAC: rol + principal + alcance" },
        {
          type: "p",
          text: "Una **asignación de rol** une tres cosas: un principal, una definición de rol (una lista de acciones permitidas) y un **alcance** (grupo de administración, suscripción, grupo de recursos o recurso). Los permisos son aditivos: el acceso efectivo es la unión de todas las asignaciones que aplican, incluidas las heredadas de niveles superiores.",
        },
        {
          type: "list",
          items: [
            "`Owner`: control total, incluida la capacidad de asignar roles. Resérvalo para muy pocas personas, idealmente con activación temporal mediante **Privileged Identity Management (PIM)**.",
            "`Contributor`: crea y modifica todo, pero no asigna permisos. Aun así es demasiado para una aplicación.",
            "`Reader`: solo lectura del plano de control.",
            "Roles específicos como `Storage Blob Data Reader`, `Key Vault Secrets User` o `Azure Service Bus Data Sender`: lo que tu aplicación realmente necesita.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Distingue **plano de control** (`Actions`: crear o configurar la cuenta de almacenamiento) de **plano de datos** (`DataActions`: leer un blob). `Contributor` sobre una cuenta de almacenamiento no da acceso a los blobs vía Entra ID; necesitas un rol de datos como `Storage Blob Data Contributor`.",
        },
        { type: "h2", text: "Identidades administradas en la práctica" },
        {
          type: "p",
          text: "El patrón inseguro clásico es guardar una cadena de conexión con `AccountKey=` en la configuración de la app. Esa clave da acceso total a la cuenta, no caduca sola y termina copiada en laptops y pipelines. Con una identidad administrada, la app pide un token a Entra ID en tiempo de ejecución y el SDK lo renueva automáticamente: **no hay secreto que filtrar**.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# 1. Activa la identidad administrada del sistema en la Web App
az webapp identity assign --name app-pedidos-prod --resource-group rg-pedidos-prod

# 2. Obtén su principalId y el id de la cuenta de almacenamiento
PRINCIPAL_ID=$(az webapp identity show -n app-pedidos-prod -g rg-pedidos-prod --query principalId -o tsv)
ST_ID=$(az storage account show -n stpedidosprod01 -g rg-pedidos-prod --query id -o tsv)

# 3. Asigna SOLO el rol de datos necesario y SOLO sobre esa cuenta
az role assignment create \\
  --assignee-object-id "$PRINCIPAL_ID" \\
  --assignee-principal-type ServicePrincipal \\
  --role "Storage Blob Data Contributor" \\
  --scope "$ST_ID"`,
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { DefaultAzureCredential } from "@azure/identity";
import { BlobServiceClient } from "@azure/storage-blob";

// En Azure usa la identidad administrada; en tu máquina, tu sesión de "az login".
const credential = new DefaultAzureCredential();
const blobs = new BlobServiceClient("https://stpedidosprod01.blob.core.windows.net", credential);

export async function guardarFactura(id: string, pdf: Buffer) {
  const container = blobs.getContainerClient("facturas");
  await container.getBlockBlobClient(\`\${id}.pdf\`).uploadData(pdf);
}`,
          caption: "El mismo código funciona en local y en Azure sin una sola clave.",
        },
        { type: "h2", text: "Roles personalizados y mínimo privilegio" },
        {
          type: "p",
          text: "Cuando ningún rol integrado encaja, crea un **rol personalizado** con la lista exacta de acciones y `AssignableScopes` limitados a tus suscripciones. Evita comodines como `*` o `Microsoft.Authorization/*`, que permiten escalar privilegios asignándose roles a uno mismo. Revisa periódicamente las asignaciones con `az role assignment list --all` y elimina las huérfanas, que aparecen como \"Identity not found\" cuando se borra el principal.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las asignaciones de rol tardan unos minutos en propagarse. Si tu despliegue falla con 403 justo después de asignar un rol, no amplíes el permiso a `Contributor`: espera o reintenta con backoff.",
        },
      ],
      keyTakeaways: [
        "Entra ID autentica; Azure RBAC autoriza combinando principal, rol y alcance, con herencia hacia abajo.",
        "Asigna roles a grupos e identidades de aplicación, con el rol más específico y el alcance más pequeño posible.",
        "Las identidades administradas eliminan secretos: la app obtiene tokens de Entra ID y el SDK los renueva.",
        "Plano de control y plano de datos usan permisos distintos (`Actions` frente a `DataActions`).",
      ],
    },
    {
      slug: "azure-redes-vnet-nsg-y-private-link",
      title: "Redes en Azure: VNets, NSGs y Private Link",
      summary:
        "Diseña redes virtuales con subredes, NSGs y peering, y expone servicios PaaS de forma privada con Private Endpoints y DNS privado.",
      skillId: "azure",
      level: "principiante",
      minutes: 20,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Por defecto, muchos servicios PaaS de Azure (Storage, SQL, Key Vault) tienen un **endpoint público** en internet protegido por autenticación. Eso es cómodo, pero en producción quieres una segunda capa: que esos servicios ni siquiera sean alcanzables desde fuera de tu red. Para eso necesitas entender las redes virtuales.",
        },
        { type: "h2", text: "VNets y subredes" },
        {
          type: "p",
          text: "Una **red virtual (VNet)** es tu red privada aislada dentro de una región, con uno o varios rangos de direcciones (por ejemplo `10.20.0.0/16`). La divides en **subredes**, y cada recurso con interfaz de red vive en una. Azure reserva 5 direcciones en cada subred. Planifica rangos que no se solapen con tus otras VNets ni con tu red local, porque el peering y la VPN no funcionan con rangos solapados.",
        },
        {
          type: "code",
          lang: "bash",
          code: `az network vnet create -g rg-red-prod -n vnet-pedidos-prod-eus2 \\
  --address-prefixes 10.20.0.0/16 \\
  --subnet-name snet-app --subnet-prefixes 10.20.1.0/24

az network vnet subnet create -g rg-red-prod --vnet-name vnet-pedidos-prod-eus2 \\
  -n snet-private-endpoints --address-prefixes 10.20.2.0/24

# Subred delegada para la integración de red de App Service
az network vnet subnet create -g rg-red-prod --vnet-name vnet-pedidos-prod-eus2 \\
  -n snet-appservice --address-prefixes 10.20.3.0/26 \\
  --delegations Microsoft.Web/serverFarms`,
        },
        { type: "h2", text: "Network Security Groups (NSG)" },
        {
          type: "p",
          text: "Un **NSG** es un firewall con estado que asocias a una subred o a una interfaz de red. Sus reglas tienen prioridad (de 100 a 4096; gana el número menor), dirección, origen, destino, puerto y acción. Incluye reglas predeterminadas que permiten el tráfico dentro de la VNet y bloquean la entrada desde internet. Puedes usar **etiquetas de servicio** como `AzureLoadBalancer`, `Internet` o `Storage.EastUS2` en lugar de IPs, y **grupos de seguridad de aplicación (ASG)** para agrupar VMs por rol.",
        },
        {
          type: "code",
          lang: "bash",
          code: `az network nsg create -g rg-red-prod -n nsg-snet-app
az network nsg rule create -g rg-red-prod --nsg-name nsg-snet-app \\
  -n permitir-https-desde-appgw --priority 100 --direction Inbound \\
  --source-address-prefixes 10.20.0.0/24 --destination-port-ranges 443 \\
  --protocol Tcp --access Allow
az network vnet subnet update -g rg-red-prod --vnet-name vnet-pedidos-prod-eus2 \\
  -n snet-app --network-security-group nsg-snet-app`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca abras SSH (22) ni RDP (3389) a `Internet` o `*`. Usa **Azure Bastion** o acceso just-in-time de Defender for Cloud. Los bots escanean rangos de IP de nubes públicas en minutos.",
        },
        { type: "h2", text: "Conectar redes: peering, hub-spoke y salida a internet" },
        {
          type: "list",
          items: [
            "**VNet peering** conecta dos VNets (incluso entre regiones) por la red troncal de Microsoft, sin pasar por internet. No es transitivo: si A conecta con B y B con C, A no llega a C.",
            "El patrón **hub-spoke** pone en un hub central el firewall, la VPN o ExpressRoute y el DNS, y cada aplicación en su spoke. Azure Virtual WAN es la versión gestionada.",
            "Para salida a internet usa un **NAT Gateway** o Azure Firewall con IPs públicas conocidas. Azure está retirando el acceso de salida implícito de las VMs, así que hazlo explícito en tus diseños.",
          ],
        },
        { type: "h2", text: "Private Endpoints y Private Link" },
        {
          type: "p",
          text: "Un **Private Endpoint** es una interfaz de red con una IP privada de tu subred que apunta a un servicio concreto, por ejemplo el subrecurso `blob` de una cuenta de almacenamiento o `sqlServer` de un servidor de Azure SQL. El tráfico viaja por la red de Microsoft y, combinado con `publicNetworkAccess: Disabled`, el servicio deja de ser alcanzable desde internet. **Private Link** es la tecnología subyacente; también te permite publicar tus propios servicios a otros clientes.",
        },
        {
          type: "p",
          text: "La pieza que más falla es el **DNS**. El nombre `stpedidosprod01.blob.core.windows.net` debe resolverse a la IP privada desde tu VNet. Para eso creas una zona DNS privada (`privatelink.blob.core.windows.net`), la vinculas a la VNet y asocias el Private Endpoint mediante un *DNS zone group*. Sin eso, tu app sigue resolviendo la IP pública y recibe un 403 si el acceso público está deshabilitado.",
        },
        {
          type: "code",
          lang: "bash",
          code: `ST_ID=$(az storage account show -n stpedidosprod01 -g rg-pedidos-prod --query id -o tsv)
az network private-endpoint create -g rg-red-prod -n pe-stpedidos-blob \\
  --vnet-name vnet-pedidos-prod-eus2 --subnet snet-private-endpoints \\
  --private-connection-resource-id "$ST_ID" --group-id blob \\
  --connection-name stpedidos-blob

az network private-dns zone create -g rg-red-prod -n privatelink.blob.core.windows.net
az network private-dns link vnet create -g rg-red-prod -n link-pedidos \\
  --zone-name privatelink.blob.core.windows.net \\
  --virtual-network vnet-pedidos-prod-eus2 --registration-enabled false
az network private-endpoint dns-zone-group create -g rg-red-prod \\
  --endpoint-name pe-stpedidos-blob -n default \\
  --private-dns-zone privatelink.blob.core.windows.net --zone-name blob`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Los **Service Endpoints** son una alternativa más simple que mantiene la IP pública del servicio pero restringe el acceso a subredes concretas. Private Endpoints son preferibles cuando necesitas acceso desde redes locales o un aislamiento estricto.",
        },
      ],
      keyTakeaways: [
        "Planifica rangos de direcciones sin solapamientos; una VNet se divide en subredes con NSGs asociados.",
        "Los NSGs filtran por prioridad; usa etiquetas de servicio y nunca abras SSH o RDP a internet.",
        "Private Endpoints dan una IP privada a un servicio PaaS; combínalos con `publicNetworkAccess` deshabilitado.",
        "Sin zona DNS privada vinculada, el Private Endpoint no sirve: el nombre seguirá resolviendo a la IP pública.",
      ],
    },

    // ───────────────────────────── Intermedio ─────────────────────────────
    {
      slug: "azure-computo-vms-app-service-y-functions",
      title: "Cómputo en Azure: Máquinas Virtuales, App Service y Azure Functions",
      summary:
        "Compara VMs, App Service y Azure Functions: cuándo usar cada uno, planes y escalado, slots de despliegue y configuración segura por defecto.",
      skillId: "azure",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Azure ofrece un espectro de opciones de cómputo que va de \"tú gestionas casi todo\" a \"solo escribes una función\". Elegir bien no es una cuestión de moda: cuanto más arriba en la abstracción, menos parches, menos configuración de red y menos operación, a cambio de menos control. La pregunta correcta es: **¿qué es lo mínimo que necesito gestionar para cumplir mis requisitos?**",
        },
        { type: "h2", text: "Máquinas virtuales: control total, operación total" },
        {
          type: "p",
          text: "Una VM te da un sistema operativo completo. Tiene sentido para software heredado, licencias atadas a la máquina, cargas que necesitan GPU o kernels específicos. A cambio, tú parcheas el SO, gestionas el antivirus, los backups y el escalado. Para escalar horizontalmente usa **Virtual Machine Scale Sets (VMSS)** detrás de un balanceador, repartidos en zonas.",
        },
        {
          type: "list",
          items: [
            "Familias: `B` (ráfagas, barata), `D` (propósito general), `E` (memoria), `F` (CPU), `N` (GPU). Las versiones recientes (`v5`, `v6`) y las Arm (`Dpsv6`, basadas en Cobalt) suelen dar mejor precio por rendimiento.",
            "Las **VMs Spot** cuestan una fracción del precio, pero Azure puede desalojarlas con 30 segundos de aviso: úsalas solo para trabajo interrumpible.",
            "Autentica por SSH con claves o con Entra ID, sin IP pública, entrando por Azure Bastion. Activa **Azure Update Manager** para parches.",
          ],
        },
        { type: "h2", text: "App Service: aplicaciones web gestionadas" },
        {
          type: "p",
          text: "**App Service** ejecuta aplicaciones web y APIs (Node, .NET, Java, Python, PHP o contenedores) sobre un **App Service Plan** que define la capacidad: SKU (`B1`, `P1v3`, `P0v4`...) y número de instancias. Varias apps pueden compartir un plan, y por lo tanto su CPU y memoria. Incluye escalado automático, certificados gestionados, autenticación integrada (Easy Auth), integración con VNet y **slots de despliegue**.",
        },
        {
          type: "code",
          lang: "bash",
          code: `az appservice plan create -g rg-pedidos-prod -n plan-pedidos-prod \\
  --sku P1v3 --is-linux --zone-redundant --number-of-workers 3

az webapp create -g rg-pedidos-prod -p plan-pedidos-prod -n app-pedidos-prod \\
  --runtime "NODE:22-lts" --assign-identity [system]

# Configuración segura por defecto
az webapp update -g rg-pedidos-prod -n app-pedidos-prod --https-only true
az webapp config set -g rg-pedidos-prod -n app-pedidos-prod \\
  --min-tls-version 1.2 --ftps-state Disabled --http20-enabled true

# Slot de staging para desplegar sin downtime
az webapp deployment slot create -g rg-pedidos-prod -n app-pedidos-prod --slot staging
az webapp deployment slot swap -g rg-pedidos-prod -n app-pedidos-prod --slot staging`,
        },
        {
          type: "p",
          text: "Los **slots** son copias de la app con su propia URL. Despliegas en `staging`, Azure lo calienta, haces humo y luego intercambias (swap) con producción: el cambio es casi instantáneo y, si algo sale mal, vuelves a intercambiar. Marca como *slot setting* la configuración que no debe viajar con el swap, como una cadena de conexión a la base de datos de pruebas.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Deshabilita FTP/FTPS y la autenticación básica de publicación (SCM). Despliega con `az webapp deploy`, GitHub Actions con OIDC o Azure DevOps usando Entra ID, no con credenciales de publicación descargadas.",
        },
        { type: "h2", text: "Azure Functions: serverless orientado a eventos" },
        {
          type: "p",
          text: "Una **Function App** ejecuta código en respuesta a **triggers**: una petición HTTP, un mensaje de Service Bus, un blob nuevo, un temporizador. Los **bindings** de entrada y salida conectan servicios sin escribir código de cliente. Los planes principales son **Flex Consumption** (pago por uso con escalado rápido, integración con VNet e instancias siempre listas opcionales), **Premium** (instancias precalentadas, sin arranque en frío) y **Dedicated** (sobre un App Service Plan).",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { app, InvocationContext } from "@azure/functions";

// Modelo de programación v4: el trigger se declara en código
app.serviceBusQueue("procesarPedido", {
  queueName: "pedidos",
  connection: "ServiceBus", // ServiceBus__fullyQualifiedNamespace => identidad administrada
  handler: async (mensaje: unknown, context: InvocationContext) => {
    context.log("Procesando pedido", context.triggerMetadata?.messageId);
    // Si lanzas una excepción, el mensaje se reintenta y luego va a la dead-letter queue
  },
});`,
          caption: "Con el sufijo `__fullyQualifiedNamespace` el binding se autentica con identidad administrada en vez de cadena de conexión.",
        },
        {
          type: "list",
          items: [
            "Diseña funciones **idempotentes**: los triggers de colas garantizan entrega al menos una vez.",
            "Evita funciones HTTP que tarden minutos; para orquestaciones largas usa **Durable Functions**.",
            "La cuenta de almacenamiento interna (`AzureWebJobsStorage`) también puede usar identidad administrada con `AzureWebJobsStorage__accountName`.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si ya empaquetas tu app en un contenedor y necesitas escalar a cero o trabajar con microservicios, mira Azure Container Apps en la siguiente lección antes de decidir entre App Service y Functions.",
        },
      ],
      keyTakeaways: [
        "Elige el nivel de abstracción más alto que cumpla tus requisitos: VMs, App Service, Functions o contenedores gestionados.",
        "App Service corre sobre un plan compartido; configura HTTPS obligatorio, TLS 1.2+, FTPS deshabilitado e identidad administrada.",
        "Los slots de despliegue permiten publicar sin downtime y revertir con un swap.",
        "Azure Functions es orientado a eventos con entrega al menos una vez: escribe handlers idempotentes.",
      ],
    },
    {
      slug: "azure-contenedores-container-apps-y-aks",
      title: "Contenedores en Azure: Container Registry, Container Apps y AKS",
      summary:
        "Publica imágenes en Azure Container Registry y elige entre Azure Container Apps y AKS según control, escalado y esfuerzo operativo.",
      skillId: "azure",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Si tu equipo ya empaqueta las aplicaciones en contenedores, Azure ofrece dos destinos principales: **Azure Container Apps (ACA)**, una plataforma serverless de contenedores, y **Azure Kubernetes Service (AKS)**, Kubernetes gestionado. Ambos leen imágenes de **Azure Container Registry (ACR)**. La decisión entre ellos es una de las más importantes que tomarás, porque determina cuánta gente necesitas para operar la plataforma.",
        },
        { type: "h2", text: "Azure Container Registry" },
        {
          type: "p",
          text: "ACR es un registro OCI privado. En producción usa el SKU **Premium** si necesitas Private Endpoints o geo-replicación. Deshabilita el usuario administrador y autentica los consumidores con identidad administrada y el rol `AcrPull`. Etiqueta las imágenes con el SHA del commit o una versión semántica, nunca solo con `latest`, y considera fijar el despliegue al digest (`@sha256:...`).",
        },
        {
          type: "code",
          lang: "bash",
          code: `az acr create -g rg-plataforma-prod -n acrforjaprod --sku Premium \\
  --admin-enabled false --public-network-enabled false

# Construye en la nube (ACR Tasks) sin Docker local
az acr build -r acrforjaprod -t pedidos-api:1.8.3 -t pedidos-api:$(git rev-parse --short HEAD) .`,
        },
        { type: "h2", text: "Azure Container Apps: contenedores sin gestionar Kubernetes" },
        {
          type: "p",
          text: "Container Apps corre sobre Kubernetes, pero no lo ves: no hay nodos, ni control plane, ni actualizaciones de versión que gestionar. Las apps viven en un **entorno** (que comparte VNet y Log Analytics) y escalan con reglas basadas en **KEDA**: peticiones HTTP concurrentes, longitud de una cola de Service Bus, métricas de CPU, etc., incluido **escalar a cero**. Cada despliegue crea una **revisión** inmutable, y puedes repartir tráfico entre revisiones para canary o blue-green. Trae Dapr integrado y soporta trabajos (*jobs*) programados o por eventos.",
        },
        {
          type: "code",
          lang: "bash",
          code: `az containerapp env create -g rg-pedidos-prod -n cae-pedidos-prod \\
  --location eastus2 --logs-workspace-id "$LAW_ID" --logs-workspace-key "$LAW_KEY" \\
  --infrastructure-subnet-resource-id "$SUBNET_ID" --internal-only true

az containerapp create -g rg-pedidos-prod -n ca-pedidos-api \\
  --environment cae-pedidos-prod \\
  --image acrforjaprod.azurecr.io/pedidos-api:1.8.3 \\
  --registry-server acrforjaprod.azurecr.io --registry-identity system \\
  --ingress internal --target-port 8080 \\
  --min-replicas 1 --max-replicas 20 \\
  --scale-rule-name http-concurrencia --scale-rule-type http \\
  --scale-rule-http-concurrency 50 \\
  --cpu 0.5 --memory 1.0Gi`,
          caption: "Ingress interno, imagen con versión fija, identidad administrada para tirar de ACR y límites de réplicas explícitos.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "`--min-replicas 0` ahorra dinero en entornos de desarrollo, pero añade arranque en frío. Para una API de producción con tráfico constante, una réplica mínima suele valer lo que cuesta.",
        },
        { type: "h2", text: "AKS: Kubernetes gestionado" },
        {
          type: "p",
          text: "AKS te da un clúster Kubernetes conforme a la especificación, con el control plane gestionado por Azure. Tú decides los **node pools** (tipos de VM, zonas, autoescalado), la red (Azure CNI overlay es la opción recomendada para la mayoría de casos), el ingress, los add-ons y la cadencia de actualización. A cambio obtienes todo el ecosistema: Helm, operadores, service mesh, GitOps con Flux, políticas con Gatekeeper.",
        },
        {
          type: "list",
          items: [
            "Activa **Microsoft Entra Workload ID** para que los pods obtengan tokens de Entra ID con una identidad administrada federada, sin secretos montados.",
            "Usa **clúster privado** o restringe el API server con rangos IP autorizados, e integra la autenticación del clúster con Entra ID y Azure RBAC para Kubernetes.",
            "Separa un node pool de sistema y node pools de usuario; habilita el autoescalador de clúster y canales de actualización automática.",
            "**AKS Automatic** preconfigura muchas de estas buenas prácticas si quieres Kubernetes con menos decisiones.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `az aks create -g rg-plataforma-prod -n aks-plataforma-prod \\
  --tier standard --zones 1 2 3 \\
  --network-plugin azure --network-plugin-mode overlay \\
  --enable-oidc-issuer --enable-workload-identity \\
  --enable-aad --enable-azure-rbac --disable-local-accounts \\
  --attach-acr acrforjaprod \\
  --enable-cluster-autoscaler --min-count 3 --max-count 10 \\
  --auto-upgrade-channel patch`,
        },
        { type: "h2", text: "¿Container Apps o AKS?" },
        {
          type: "p",
          text: "Empieza por Container Apps si tienes un puñado de microservicios HTTP o workers de colas y un equipo pequeño. Elige AKS cuando necesites APIs de Kubernetes concretas (CRDs, operadores, DaemonSets), control fino de red y nodos, cargas con GPU muy específicas o una plataforma interna para muchos equipos. Migrar de ACA a AKS más adelante es razonable porque ambos usan imágenes OCI estándar.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Kubernetes tiene ciclos de soporte cortos: AKS da soporte a cada versión menor aproximadamente un año. Un clúster sin plan de actualización termina fuera de soporte y con parches de seguridad pendientes.",
        },
      ],
      keyTakeaways: [
        "ACR guarda tus imágenes; deshabilita el usuario administrador y usa identidad administrada con `AcrPull`.",
        "Container Apps ofrece revisiones, escalado KEDA y escalado a cero sin gestionar Kubernetes.",
        "AKS da Kubernetes completo a cambio de operar node pools, red, add-ons y actualizaciones.",
        "Usa Workload ID en AKS y versiones de imagen inmutables en ambos servicios.",
      ],
    },
    {
      slug: "azure-storage-blobs-colas-y-seguridad",
      title: "Azure Storage: blobs, redundancia, ciclo de vida y acceso seguro",
      summary:
        "Domina las cuentas de almacenamiento: tipos de servicio, redundancia LRS/ZRS/GRS, niveles de acceso, ciclo de vida, SAS y acceso con Entra ID.",
      skillId: "azure",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Una **cuenta de almacenamiento** es uno de los recursos más usados de Azure y también uno de los más expuestos en incidentes: contenedores públicos por error, claves en repositorios, tokens SAS sin caducidad. Esta lección te da el modelo y una configuración segura que puedes aplicar siempre.",
        },
        { type: "h2", text: "Qué hay dentro de una cuenta" },
        {
          type: "list",
          items: [
            "**Blob Storage:** objetos (archivos, imágenes, backups) en contenedores. Con **Data Lake Storage** (espacio de nombres jerárquico) se usa para analítica.",
            "**Queue Storage:** colas simples y baratas. Para mensajería empresarial usa Service Bus.",
            "**Table Storage:** clave-valor NoSQL básico.",
            "**Azure Files:** recursos compartidos SMB/NFS montables desde VMs y contenedores.",
          ],
        },
        { type: "h2", text: "Redundancia y niveles de acceso" },
        {
          type: "p",
          text: "La redundancia se elige con el SKU: **LRS** (3 copias en un centro de datos), **ZRS** (3 copias en zonas distintas de la región), **GRS/RA-GRS** (LRS más copia asíncrona en la región par) y **GZRS/RA-GZRS** (ZRS más copia geográfica). Para producción, ZRS es un buen mínimo; GZRS si necesitas sobrevivir a la pérdida de una región. Los prefijos `RA-` permiten leer de la región secundaria.",
        },
        {
          type: "p",
          text: "Los blobs tienen **niveles de acceso**: `Hot` (acceso frecuente), `Cool` (mínimo 30 días), `Cold` (mínimo 90 días) y `Archive` (mínimo 180 días, sin lectura directa: hay que rehidratar, lo que tarda horas). Cuanto más frío, más barato el almacenamiento y más caro el acceso. Automatiza los movimientos con una **política de ciclo de vida**.",
        },
        {
          type: "code",
          lang: "json",
          code: `{
  "rules": [
    {
      "name": "facturas-a-frio-y-borrado",
      "enabled": true,
      "type": "Lifecycle",
      "definition": {
        "filters": { "blobTypes": ["blockBlob"], "prefixMatch": ["facturas/"] },
        "actions": {
          "baseBlob": {
            "tierToCool": { "daysAfterModificationGreaterThan": 30 },
            "tierToArchive": { "daysAfterModificationGreaterThan": 180 },
            "delete": { "daysAfterModificationGreaterThan": 2555 }
          },
          "version": { "delete": { "daysAfterCreationGreaterThan": 90 } }
        }
      }
    }
  ]
}`,
          caption: "Mueve facturas a Cool a los 30 días, a Archive a los 180 y las borra a los 7 años; las versiones antiguas se borran a los 90 días.",
        },
        { type: "h2", text: "Autorización: Entra ID, SAS y claves" },
        {
          type: "p",
          text: "Hay tres formas de autorizar el acceso a los datos. **Entra ID con RBAC** es la recomendada: auditable, revocable y sin secretos. Las **claves de cuenta** dan acceso total y son el equivalente a la contraseña de root; deshabilítalas con `allowSharedKeyAccess: false` cuando todo tu código use Entra ID. Las **firmas de acceso compartido (SAS)** son URLs con permisos y caducidad; si las necesitas para que un cliente suba un archivo directamente, usa una **SAS de delegación de usuario**, firmada con credenciales de Entra ID, de corta duración y con el mínimo permiso.",
        },
        {
          type: "code",
          lang: "bash",
          code: `az storage account create -g rg-pedidos-prod -n stpedidosprod01 \\
  --location eastus2 --sku Standard_ZRS --kind StorageV2 \\
  --https-only true --min-tls-version TLS1_2 \\
  --allow-blob-public-access false --allow-shared-key-access false \\
  --public-network-access Disabled

# Protección de datos: versionado y borrado suave
az storage account blob-service-properties update -g rg-pedidos-prod \\
  --account-name stpedidosprod01 --enable-versioning true \\
  --enable-delete-retention true --delete-retention-days 14 \\
  --enable-container-delete-retention true --container-delete-retention-days 14

# SAS de delegación de usuario, solo escritura, válida 15 minutos
az storage blob generate-sas --account-name stpedidosprod01 -c subidas -n "pedido-981.pdf" \\
  --permissions cw --expiry $(date -u -d "+15 minutes" '+%Y-%m-%dT%H:%MZ') \\
  --auth-mode login --as-user --https-only`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`--allow-blob-public-access false` impide que alguien marque un contenedor como público por error. Para servir contenido estático a internet, pon **Azure Front Door** delante con origen privado en lugar de abrir el contenedor.",
        },
        { type: "h2", text: "Rendimiento y errores comunes" },
        {
          type: "list",
          items: [
            "Sube archivos grandes por bloques en paralelo: los SDK lo hacen por ti con `uploadFile`/`uploadData` y parámetros de concurrencia.",
            "Una cuenta tiene límites de peticiones por segundo; reparte cargas extremas en varias cuentas y reintenta los `503 ServerBusy` con backoff exponencial.",
            "No uses el nombre de la cuenta como secreto: es público y predecible. La seguridad viene de la autorización y la red.",
            "Activa **Defender for Storage** para detectar malware en subidas y patrones de acceso anómalos.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para inmutabilidad legal (WORM), configura políticas de retención inmutable en el contenedor o a nivel de versión: ni siquiera un `Owner` podrá borrar los blobs antes de tiempo.",
        },
      ],
      keyTakeaways: [
        "Elige redundancia según el riesgo: ZRS como mínimo en producción, GZRS para resiliencia regional.",
        "Automatiza niveles Hot, Cool, Cold y Archive con políticas de ciclo de vida.",
        "Autoriza con Entra ID; deshabilita claves de cuenta y acceso público, y usa SAS de delegación de usuario cortas.",
        "Fuerza HTTPS y TLS 1.2+, activa versionado y borrado suave para recuperarte de errores humanos.",
      ],
    },
    {
      slug: "azure-bases-de-datos-azure-sql-y-cosmos-db",
      title: "Bases de datos en Azure: Azure SQL y Cosmos DB",
      summary:
        "Elige entre Azure SQL, PostgreSQL flexible y Cosmos DB; aprende modelos de compra, autenticación con Entra ID, particionado y niveles de consistencia.",
      skillId: "azure",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Azure ofrece bases de datos relacionales gestionadas (**Azure SQL Database**, **Azure SQL Managed Instance**, **Azure Database for PostgreSQL y MySQL – servidor flexible**) y una base de datos NoSQL distribuida globalmente (**Azure Cosmos DB**). Todas incluyen parches, backups automáticos y alta disponibilidad, pero se diseñan de forma muy distinta. Elegir mal aquí es caro de corregir.",
        },
        { type: "h2", text: "Azure SQL Database" },
        {
          type: "p",
          text: "Azure SQL Database es SQL Server como servicio. Un **servidor lógico** agrupa bases de datos y define el endpoint, el firewall y el administrador de Entra ID. Cada base se compra por **vCore** (General Purpose, Business Critical o Hyperscale) o por DTU (modelo antiguo). La opción **serverless** pausa la base cuando no hay actividad y factura por segundo de cómputo: ideal para desarrollo, no para APIs con latencia estricta. Los **elastic pools** comparten recursos entre muchas bases pequeñas, típico en SaaS multi-tenant.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Servidor con autenticación SOLO de Entra ID (sin usuario/contraseña SQL)
az sql server create -g rg-pedidos-prod -n sql-pedidos-prod-eus2 -l eastus2 \\
  --enable-ad-only-auth --external-admin-principal-type Group \\
  --external-admin-name "sg-dba-pedidos" --external-admin-sid "$GROUP_OBJECT_ID" \\
  --minimal-tls-version 1.2

az sql db create -g rg-pedidos-prod -s sql-pedidos-prod-eus2 -n pedidos \\
  --edition GeneralPurpose --family Gen5 --capacity 4 --zone-redundant true \\
  --backup-storage-redundancy Zone

az sql server update -g rg-pedidos-prod -n sql-pedidos-prod-eus2 --enable-public-network false`,
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Dentro de la base "pedidos", conectado como administrador de Entra ID:
CREATE USER [app-pedidos-prod] FROM EXTERNAL PROVIDER;  -- la identidad administrada de la Web App
ALTER ROLE db_datareader ADD MEMBER [app-pedidos-prod];
ALTER ROLE db_datawriter ADD MEMBER [app-pedidos-prod];`,
          caption: "La app se conecta con `Authentication=Active Directory Default` en la cadena de conexión, sin contraseña.",
        },
        {
          type: "list",
          items: [
            "Los backups son automáticos con restauración a un punto en el tiempo (PITR) de 1 a 35 días; configura retención a largo plazo (LTR) si tu regulación lo exige.",
            "Para recuperación ante desastres usa **grupos de conmutación por error (failover groups)**: replican a otra región y te dan un nombre DNS estable que sigue al primario.",
            "Activa **Transparent Data Encryption** (activo por defecto), auditoría hacia Log Analytics y Microsoft Defender for SQL.",
          ],
        },
        { type: "h2", text: "Azure Cosmos DB" },
        {
          type: "p",
          text: "Cosmos DB es una base de datos NoSQL con latencias de milisegundos de un dígito, replicación multirregión y varias APIs: **NoSQL** (la nativa, documentos JSON), MongoDB, Cassandra, Gremlin y Table. También existe **Azure Cosmos DB for PostgreSQL** para Postgres distribuido. Se factura en **Request Units (RU/s)**: leer un documento de 1 KB por id y clave de partición cuesta 1 RU; las consultas y escrituras cuestan más. Puedes usar throughput aprovisionado, autoscale o serverless.",
        },
        {
          type: "p",
          text: "La decisión más importante es la **clave de partición**. Debe tener alta cardinalidad, repartir la carga uniformemente y aparecer en el filtro de tus consultas más frecuentes. `/tenantId` o `/usuarioId` suelen ser buenas; `/pais` o `/estado` crean particiones calientes. Una partición lógica tiene un límite de 20 GB, así que para tenants enormes considera claves jerárquicas (`/tenantId`, `/usuarioId`).",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { CosmosClient } from "@azure/cosmos";
import { DefaultAzureCredential } from "@azure/identity";

const client = new CosmosClient({
  endpoint: "https://cosmos-pedidos-prod.documents.azure.com",
  aadCredentials: new DefaultAzureCredential(), // rol de datos "Cosmos DB Built-in Data Contributor"
});
const pedidos = client.database("tienda").container("pedidos"); // clave de partición: /clienteId

// Lectura puntual: la operación más barata (1 RU por KB)
const { resource } = await pedidos.item("ped-981", "cli-42").read();

// Consulta dentro de una sola partición: barata y predecible
const { resources } = await pedidos.items
  .query({ query: "SELECT * FROM c WHERE c.clienteId = @c AND c.estado = 'pendiente'",
           parameters: [{ name: "@c", value: "cli-42" }] })
  .fetchAll();`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Una consulta sin la clave de partición es **cross-partition**: se envía a todas las particiones físicas, consume muchas más RU y su latencia crece con el tamaño del contenedor. Si aparece en tu ruta crítica, tu modelo de datos o tu clave de partición está mal elegido.",
        },
        { type: "h2", text: "Niveles de consistencia" },
        {
          type: "p",
          text: "Cosmos DB ofrece cinco niveles: **Strong**, **Bounded Staleness**, **Session** (el predeterminado), **Consistent Prefix** y **Eventual**. Session garantiza que un cliente lee sus propias escrituras, que es lo que casi todas las aplicaciones necesitan, con buen equilibrio entre latencia y costo. Strong con varias regiones de escritura no está disponible y añade latencia entre regiones.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "¿Relacional o Cosmos DB? Si tus datos tienen relaciones, transacciones entre entidades y consultas ad hoc, empieza con Azure SQL o PostgreSQL flexible. Elige Cosmos DB cuando conoces tus patrones de acceso, necesitas escala horizontal masiva o distribución global con escrituras multirregión.",
        },
      ],
      keyTakeaways: [
        "Azure SQL se compra por vCore; usa autenticación solo de Entra ID, red privada y failover groups para DR.",
        "Las identidades administradas se convierten en usuarios de base de datos con `CREATE USER ... FROM EXTERNAL PROVIDER`.",
        "En Cosmos DB la clave de partición determina costo y escalabilidad; las consultas deben incluirla.",
        "Session es el nivel de consistencia predeterminado y el adecuado para la mayoría de aplicaciones.",
      ],
    },

    // ───────────────────────────── Avanzado ─────────────────────────────
    {
      slug: "azure-mensajeria-service-bus-y-event-grid",
      title: "Mensajería en Azure: Service Bus, Event Grid y Event Hubs",
      summary:
        "Diferencia comandos y eventos y elige Service Bus, Event Grid o Event Hubs; aprende sesiones, dead-lettering, duplicados e idempotencia.",
      skillId: "azure",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Desacoplar servicios con mensajería es la forma más eficaz de que un pico de tráfico o la caída de un componente no tumbe todo el sistema. Azure tiene tres servicios que suelen confundirse. La clave para elegir es distinguir **mensajes** (comandos que alguien debe procesar, como \"cobra este pedido\"), **eventos discretos** (avisos de que algo pasó, como \"se subió un blob\") y **flujos de eventos** (telemetría de alto volumen).",
        },
        { type: "h2", text: "Service Bus: mensajería empresarial" },
        {
          type: "p",
          text: "**Azure Service Bus** ofrece **colas** (un consumidor procesa cada mensaje) y **temas con suscripciones** (publicación/suscripción; cada suscripción recibe una copia y puede filtrar con reglas SQL o de correlación). Incluye transacciones, mensajes programados, detección de duplicados y **sesiones** para procesar en orden los mensajes de una misma entidad. El nivel **Premium** da recursos dedicados, Private Endpoints y mensajes de hasta 100 MB.",
        },
        {
          type: "list",
          items: [
            "**Peek-lock:** el receptor bloquea el mensaje, lo procesa y llama a `complete`. Si falla o el bloqueo expira, el mensaje vuelve a la cola e incrementa `deliveryCount`.",
            "**Dead-letter queue (DLQ):** al superar `maxDeliveryCount` (10 por defecto), o si caduca el TTL, el mensaje pasa a la subcola de mensajes fallidos. Monitorízala: una DLQ que crece es un incidente silencioso.",
            "**Detección de duplicados:** descarta mensajes con el mismo `messageId` dentro de una ventana de tiempo, útil cuando el emisor reintenta.",
            "**Sesiones:** con `sessionId = pedidoId` garantizas orden FIFO por pedido sin perder paralelismo entre pedidos distintos.",
          ],
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { ServiceBusClient } from "@azure/service-bus";
import { DefaultAzureCredential } from "@azure/identity";

const sb = new ServiceBusClient("sb-pedidos-prod.servicebus.windows.net", new DefaultAzureCredential());
const receiver = sb.createReceiver("cobros", { receiveMode: "peekLock" });

receiver.subscribe({
  async processMessage(msg) {
    const { pedidoId, importe } = msg.body as { pedidoId: string; importe: number };
    // Idempotencia: si ya cobramos este pedido, no lo repetimos
    if (await yaCobrado(pedidoId)) return; // se completa automáticamente al volver sin error
    await cobrar(pedidoId, importe, { idempotencyKey: msg.messageId });
  },
  async processError(args) {
    console.error("Error en Service Bus", args.errorSource, args.error);
  },
}, { autoCompleteMessages: true, maxConcurrentCalls: 8 });

declare function yaCobrado(id: string): Promise<boolean>;
declare function cobrar(id: string, importe: number, opts: { idempotencyKey: string }): Promise<void>;`,
          caption: "Con identidad administrada, el emisor necesita `Azure Service Bus Data Sender` y el receptor `Azure Service Bus Data Receiver`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Service Bus garantiza entrega **al menos una vez**, no exactamente una vez. Un consumidor que se cae después de cobrar pero antes de completar el mensaje recibirá el mismo mensaje otra vez. Diseña siempre handlers idempotentes.",
        },
        { type: "h2", text: "Event Grid: enrutamiento de eventos" },
        {
          type: "p",
          text: "**Event Grid** distribuye eventos discretos mediante push hacia suscriptores: Functions, webhooks, colas de Service Bus, Event Hubs. Los servicios de Azure publican eventos en **temas del sistema** (por ejemplo `Microsoft.Storage.BlobCreated` o los cambios de recursos de una suscripción), y tú puedes crear **temas personalizados** para tus propios eventos de dominio. Usa el esquema **CloudEvents 1.0** para interoperabilidad. Event Grid reintenta con backoff hasta 24 horas y puede enviar los eventos no entregados a un contenedor de *dead-letter*.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Cuando se suba un PDF a "facturas", envía el evento a una cola de Service Bus
az eventgrid event-subscription create \\
  --name blob-facturas-a-cola \\
  --source-resource-id "$ST_ID" \\
  --endpoint-type servicebusqueue --endpoint "$SB_QUEUE_ID" \\
  --included-event-types Microsoft.Storage.BlobCreated \\
  --subject-begins-with /blobServices/default/containers/facturas/ \\
  --subject-ends-with .pdf \\
  --event-delivery-schema cloudeventschemav1_0 \\
  --deadletter-endpoint "$ST_ID/blobServices/default/containers/eventgrid-dlq"`,
        },
        { type: "h2", text: "Event Hubs: streaming de alto volumen" },
        {
          type: "p",
          text: "**Event Hubs** ingiere millones de eventos por segundo (telemetría, clics, logs) en un registro particionado que los consumidores leen a su ritmo con **offsets** y **grupos de consumidores**, como Apache Kafka. De hecho expone un endpoint compatible con el protocolo Kafka. El orden solo se garantiza dentro de una partición, y el número de particiones limita el paralelismo de lectura.",
        },
        {
          type: "list",
          items: [
            "Un pedido que debe procesarse exactamente una vez de negocio: **Service Bus** con idempotencia.",
            "Reaccionar a que se creó un blob o un recurso: **Event Grid**.",
            "Telemetría de miles de dispositivos para analítica en tiempo real: **Event Hubs**.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para publicar un mensaje y actualizar la base de datos de forma consistente, usa el **patrón outbox**: guarda el mensaje en una tabla dentro de la misma transacción y un proceso aparte lo envía a Service Bus.",
        },
      ],
      keyTakeaways: [
        "Service Bus es para comandos con garantías empresariales; Event Grid para eventos discretos push; Event Hubs para streaming masivo.",
        "Peek-lock, `maxDeliveryCount` y la dead-letter queue forman el ciclo de vida de un mensaje en Service Bus.",
        "La entrega es al menos una vez: usa idempotencia, detección de duplicados y el patrón outbox.",
        "Las sesiones de Service Bus dan orden por entidad sin sacrificar paralelismo global.",
      ],
    },
    {
      slug: "azure-infraestructura-como-codigo-bicep-y-arm",
      title: "Infraestructura como código en Azure: ARM y Bicep",
      summary:
        "Escribe Bicep con parámetros, módulos y recursos existentes; entiende su relación con ARM, what-if, modos de despliegue y deployment stacks.",
      skillId: "azure",
      level: "avanzado",
      minutes: 24,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Crear recursos con clics en el portal no escala: no es repetible, no se revisa en un pull request y nadie recuerda por qué un ajuste está así. **Infraestructura como código (IaC)** resuelve esto. En Azure la base son las **plantillas ARM** (JSON declarativo que entiende Azure Resource Manager), y **Bicep** es un lenguaje más legible que compila a ARM. Terraform también es muy usado; los conceptos de esta lección se trasladan.",
        },
        { type: "h2", text: "De ARM JSON a Bicep" },
        {
          type: "p",
          text: "Una plantilla ARM tiene `$schema`, `parameters`, `variables`, `resources` y `outputs`. Cada recurso declara `type`, `apiVersion`, `name` y `properties`, y usa funciones como `[resourceId(...)]` o `[parameters('location')]`. Bicep expresa lo mismo con menos ruido, tipado, autocompletado y dependencias implícitas: si un recurso referencia `st.id`, Bicep sabe que debe esperar a `st`.",
        },
        {
          type: "code",
          lang: "bicep",
          code: `@description('Región de despliegue')
param location string = resourceGroup().location

@allowed([ 'dev', 'prod' ])
param entorno string

param logAnalyticsId string

var nombreApp = 'app-pedidos-\${entorno}'
var tags = { entorno: entorno, equipo: 'pedidos' }

resource plan 'Microsoft.Web/serverfarms@2023-12-01' = {
  name: 'plan-pedidos-\${entorno}'
  location: location
  tags: tags
  sku: { name: entorno == 'prod' ? 'P1v3' : 'B1' }
  kind: 'linux'
  properties: { reserved: true }
}

resource app 'Microsoft.Web/sites@2023-12-01' = {
  name: nombreApp
  location: location
  tags: tags
  identity: { type: 'SystemAssigned' }
  properties: {
    serverFarmId: plan.id
    httpsOnly: true
    siteConfig: {
      linuxFxVersion: 'NODE|22-lts'
      minTlsVersion: '1.2'
      ftpsState: 'Disabled'
    }
  }
}

resource diag 'Microsoft.Insights/diagnosticSettings@2021-05-01-preview' = {
  name: 'diag-\${nombreApp}'
  scope: app
  properties: {
    workspaceId: logAnalyticsId
    logs: [ { categoryGroup: 'allLogs', enabled: true } ]
    metrics: [ { category: 'AllMetrics', enabled: true } ]
  }
}

output principalId string = app.identity.principalId`,
          caption: "La configuración de diagnóstico es un recurso de extensión: se aplica a otro recurso mediante `scope`.",
        },
        { type: "h2", text: "Módulos, recursos existentes y alcances" },
        {
          type: "list",
          items: [
            "Un **módulo** es otro archivo Bicep que llamas con `module red './red.bicep' = { params: {...} }`. Encapsula patrones como \"cuenta de almacenamiento segura con Private Endpoint\".",
            "La palabra clave `existing` referencia un recurso que no gestionas en este archivo, por ejemplo una VNet compartida: `resource vnet 'Microsoft.Network/virtualNetworks@2024-05-01' existing = { name: 'vnet-hub', scope: resourceGroup('rg-red') }`.",
            "`targetScope` puede ser `resourceGroup` (predeterminado), `subscription`, `managementGroup` o `tenant`. Por ejemplo, crea grupos de recursos o asignaciones de políticas a nivel de suscripción.",
            "Los **Azure Verified Modules (AVM)** son módulos oficiales mantenidos por Microsoft que ya aplican buenas prácticas; úsalos desde el registro público `br/public:avm/res/...`.",
          ],
        },
        { type: "h2", text: "Desplegar con seguridad: what-if y modos" },
        {
          type: "code",
          lang: "bash",
          code: `# Valida y muestra qué cambiaría, sin aplicar nada
az deployment group what-if -g rg-pedidos-prod \\
  --template-file main.bicep --parameters main.prod.bicepparam

# Aplica (modo incremental por defecto)
az deployment group create -g rg-pedidos-prod \\
  --template-file main.bicep --parameters main.prod.bicepparam

# Deployment stack: gestiona el ciclo de vida y bloquea cambios manuales
az stack group create -g rg-pedidos-prod -n stack-pedidos \\
  --template-file main.bicep --parameters main.prod.bicepparam \\
  --action-on-unmanage deleteResources --deny-settings-mode denyWriteAndDelete`,
        },
        {
          type: "p",
          text: "En **modo incremental**, ARM crea o actualiza lo que está en la plantilla y deja intacto el resto del grupo. El **modo completo** borra lo que no esté en la plantilla, algo potente y peligroso. Los **deployment stacks** son la evolución recomendada: recuerdan qué recursos gestionan, pueden eliminar los que dejas de declarar y aplican *deny settings* para que nadie los modifique a mano fuera de la IaC.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca pongas secretos en parámetros sin `@secure()` ni en `outputs`: quedan en el historial de despliegues. Mejor aún, no pases secretos: usa identidades administradas y referencias a Key Vault (`getSecret` en archivos de parámetros).",
        },
        { type: "h2", text: "IaC en el pipeline" },
        {
          type: "p",
          text: "Un pipeline maduro ejecuta `bicep lint` (o `az bicep build`) y `what-if` en cada pull request, publica el resultado como comentario y aplica en `main` tras la aprobación. Autentica GitHub Actions con **credenciales federadas (OIDC)** contra una identidad administrada asignada por el usuario, con el rol mínimo en el grupo de recursos destino, sin secretos de cliente guardados en el repositorio.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si alguien cambia algo en el portal, la siguiente ejecución de la IaC lo revertirá o, peor, fallará. Trata el portal como de solo lectura en producción y usa deny settings o Azure Policy para hacerlo cumplir.",
        },
      ],
      keyTakeaways: [
        "Bicep compila a ARM JSON con sintaxis más clara, tipado y dependencias implícitas.",
        "Usa módulos, `existing` y Azure Verified Modules para reutilizar patrones seguros.",
        "Ejecuta `what-if` antes de cada despliegue y prefiere deployment stacks al modo completo.",
        "No pases secretos por la IaC; usa `@secure()`, Key Vault e identidades federadas en los pipelines.",
      ],
    },
    {
      slug: "azure-monitor-application-insights-y-kql",
      title: "Observabilidad en Azure: Azure Monitor, Log Analytics y Application Insights",
      summary:
        "Centraliza logs y métricas con Log Analytics y configuraciones de diagnóstico, instrumenta con OpenTelemetry y consulta con KQL para crear alertas.",
      skillId: "azure",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Si no puedes ver lo que pasa en producción, no puedes operarlo. **Azure Monitor** es el paraguas de observabilidad de Azure: recoge **métricas** (series numéricas baratas y casi en tiempo real), **logs** (registros detallados que consultas con KQL), **trazas distribuidas** y **registros de actividad** (quién cambió qué en el plano de control). Application Insights es la parte de Azure Monitor dedicada a aplicaciones.",
        },
        { type: "h2", text: "Log Analytics y configuraciones de diagnóstico" },
        {
          type: "p",
          text: "Un **área de trabajo de Log Analytics** es el almacén central de logs. Los recursos de Azure no envían sus logs de recursos (peticiones HTTP de App Service, auditoría de Key Vault, consultas de SQL) a ningún sitio hasta que creas una **configuración de diagnóstico** (*diagnostic setting*) que los dirija a Log Analytics, a una cuenta de almacenamiento para archivado o a Event Hubs para un SIEM externo. Las métricas de plataforma sí están disponibles por defecto.",
        },
        {
          type: "code",
          lang: "bash",
          code: `az monitor log-analytics workspace create -g rg-observabilidad-prod -n law-plataforma-prod \\
  --location eastus2 --retention-time 90

KV_ID=$(az keyvault show -n kv-pedidos-prod --query id -o tsv)
LAW_ID=$(az monitor log-analytics workspace show -g rg-observabilidad-prod -n law-plataforma-prod --query id -o tsv)

az monitor diagnostic-settings create --name diag-kv \\
  --resource "$KV_ID" --workspace "$LAW_ID" \\
  --logs '[{"categoryGroup":"audit","enabled":true}]' \\
  --metrics '[{"category":"AllMetrics","enabled":true}]'`,
          caption: "Sin esta configuración no sabrías quién leyó un secreto de Key Vault.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "No crees las configuraciones de diagnóstico a mano recurso por recurso. Usa Azure Policy con efecto `deployIfNotExists` (hay iniciativas integradas que lo hacen) para que todo recurso nuevo envíe sus logs automáticamente.",
        },
        { type: "h2", text: "Application Insights y OpenTelemetry" },
        {
          type: "p",
          text: "**Application Insights** recopila peticiones, dependencias (llamadas a SQL, HTTP, Service Bus), excepciones y trazas con correlación distribuida, y almacena los datos en un área de trabajo de Log Analytics. La forma recomendada de instrumentar hoy es la **distribución de Azure Monitor para OpenTelemetry**, que usa estándares abiertos y te permite cambiar de backend sin reescribir código.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// instrumentacion.ts: impórtalo antes que cualquier otro módulo
import { useAzureMonitor } from "@azure/monitor-opentelemetry";
import { trace } from "@opentelemetry/api";

useAzureMonitor({
  azureMonitorExporterOptions: {
    connectionString: process.env.APPLICATIONINSIGHTS_CONNECTION_STRING,
  },
  samplingRatio: 0.2, // conserva el 20 % de las trazas en producción
});

const tracer = trace.getTracer("pedidos-api");
export async function confirmarPedido(id: string) {
  return tracer.startActiveSpan("confirmarPedido", async (span) => {
    span.setAttribute("pedido.id", id);
    try { /* lógica de negocio */ } finally { span.end(); }
  });
}`,
        },
        {
          type: "p",
          text: "La cadena de conexión de Application Insights no es un secreto de acceso a datos (solo permite enviar telemetría), pero puedes exigir **autenticación con Entra ID** para la ingesta y evitar que terceros te inyecten datos falsos.",
        },
        { type: "h2", text: "KQL: consultar para entender" },
        {
          type: "code",
          lang: "kusto",
          code: `// Latencia p95 y tasa de errores por operación en la última hora
AppRequests
| where TimeGenerated > ago(1h)
| summarize p95 = percentile(DurationMs, 95),
            total = count(),
            errores = countif(Success == false)
            by OperationName
| extend tasaError = round(100.0 * errores / total, 2)
| order by p95 desc`,
          caption: "KQL encadena operadores con `|`: filtra pronto con `where` para abaratar la consulta.",
        },
        {
          type: "p",
          text: "Aprende un puñado de operadores y cubrirás el 90 % de tus investigaciones: `where` para filtrar, `summarize` para agregar, `extend` para calcular columnas, `join` para cruzar tablas (por ejemplo `AppRequests` con `AppExceptions` por `OperationId`), `bin()` para agrupar por intervalos de tiempo y `render timechart` para graficar. Guarda las consultas útiles en **workbooks** compartidos con el equipo: un buen workbook de servicio reemplaza decenas de pestañas abiertas durante un incidente.",
        },
        { type: "h2", text: "Alertas que sirven" },
        {
          type: "list",
          items: [
            "**Alertas de métricas** para síntomas inmediatos: CPU, 5xx, longitud de la DLQ de Service Bus.",
            "**Alertas de búsqueda de logs** con consultas KQL para condiciones complejas, como la tasa de error por operación.",
            "**Alertas del registro de actividad** para cambios sensibles: asignaciones de rol, borrado de recursos.",
            "Envía todas a **grupos de acciones** (correo, SMS, webhook a tu herramienta de guardias) y alerta por síntomas que ve el usuario, no por cada causa posible.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Log Analytics se factura por GB ingerido. Un nivel de log `Debug` en producción puede multiplicar la factura. Usa muestreo, filtra en origen, envía logs verbosos a tablas con plan **Basic** o **Auxiliary** y fija límites diarios de ingesta en áreas de trabajo de prueba.",
        },
      ],
      keyTakeaways: [
        "Azure Monitor agrupa métricas, logs, trazas y registro de actividad; Log Analytics es el almacén central.",
        "Los logs de recursos solo se recogen si creas configuraciones de diagnóstico; automatízalas con Azure Policy.",
        "Instrumenta con la distribución de Azure Monitor para OpenTelemetry y muestreo en producción.",
        "Consulta con KQL y alerta por síntomas, vigilando el costo de ingesta.",
      ],
    },

    // ───────────────────────────── En producción ─────────────────────────────
    {
      slug: "azure-seguridad-key-vault-y-defender-for-cloud",
      title: "Seguridad en producción: Key Vault, Defender for Cloud y defensa en profundidad",
      summary:
        "Gestiona secretos, claves y certificados con Key Vault y RBAC, aplica defensa en profundidad y prioriza riesgos con Defender for Cloud.",
      skillId: "azure",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "La seguridad en Azure es un **modelo de responsabilidad compartida**: Microsoft protege los centros de datos, el hardware y los servicios gestionados; tú eres responsable de identidades, configuración, datos y código. Casi todos los incidentes reales en la nube vienen de tu lado: una clave filtrada, un recurso público por error, permisos excesivos. Esta lección reúne las piezas que usarás en todo sistema de producción.",
        },
        { type: "h2", text: "Azure Key Vault" },
        {
          type: "p",
          text: "**Key Vault** almacena **secretos** (cadenas de conexión de terceros, API keys), **claves** criptográficas (para cifrado con claves gestionadas por el cliente, CMK) y **certificados** con renovación automática. Usa el **modelo de permisos RBAC** en vez de las antiguas directivas de acceso: es coherente con el resto de Azure, admite PIM y se audita igual. Los roles típicos son `Key Vault Secrets User` para apps que leen secretos y `Key Vault Secrets Officer` para quien los gestiona.",
        },
        {
          type: "code",
          lang: "bash",
          code: `az keyvault create -g rg-pedidos-prod -n kv-pedidos-prod -l eastus2 \\
  --enable-rbac-authorization true \\
  --enable-purge-protection true --retention-days 90 \\
  --public-network-access Disabled

# La Web App solo puede LEER secretos de este vault
az role assignment create --assignee-object-id "$PRINCIPAL_ID" \\
  --assignee-principal-type ServicePrincipal \\
  --role "Key Vault Secrets User" \\
  --scope "$(az keyvault show -n kv-pedidos-prod --query id -o tsv)"

# Referencia desde App Service: la app ve una variable normal
az webapp config appsettings set -g rg-pedidos-prod -n app-pedidos-prod --settings \\
  "PASARELA_API_KEY=@Microsoft.KeyVault(SecretUri=https://kv-pedidos-prod.vault.azure.net/secrets/pasarela-api-key/)"`,
          caption: "Sin versión en la URI, App Service toma la versión más reciente del secreto y la refresca periódicamente.",
        },
        {
          type: "list",
          items: [
            "**Borrado suave y protección de purga:** evitan que un error o un atacante elimine claves de forma irreversible. La protección de purga no se puede desactivar una vez activada.",
            "**Un vault por aplicación y entorno:** limita el radio de impacto y simplifica los permisos.",
            "**Rotación:** configura políticas de rotación de claves y notificaciones de Event Grid (`SecretNearExpiry`) para secretos de terceros.",
            "Para cargas con requisitos FIPS 140-3 nivel 3 usa **Managed HSM**.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "El mejor secreto es el que no existe. Antes de guardar una contraseña en Key Vault, pregúntate si el servicio destino admite Entra ID: Storage, SQL, Service Bus, Cosmos DB, Event Hubs y ACR lo admiten.",
        },
        { type: "h2", text: "Defensa en profundidad" },
        {
          type: "list",
          items: [
            "**Identidad:** MFA y acceso condicional para personas, PIM para roles privilegiados, identidades administradas para cargas.",
            "**Red:** Private Endpoints, `publicNetworkAccess` deshabilitado, NSGs restrictivos, WAF en Front Door o Application Gateway para tráfico web.",
            "**Datos:** cifrado en reposo (activo por defecto con claves de Microsoft; CMK si lo exige tu regulación), TLS 1.2+ en tránsito, backups inmutables.",
            "**Aplicación:** dependencias actualizadas, escaneo de imágenes de contenedor, cabeceras de seguridad, validación de entradas.",
            "**Detección:** logs centralizados en Log Analytics y Microsoft Sentinel como SIEM.",
          ],
        },
        { type: "h2", text: "Microsoft Defender for Cloud" },
        {
          type: "p",
          text: "**Defender for Cloud** tiene dos caras. La gestión de postura (**CSPM**) evalúa continuamente tus recursos frente al estándar **Microsoft Cloud Security Benchmark** y te da un *secure score* con recomendaciones priorizadas; el plan Defender CSPM añade análisis de rutas de ataque y exploración del grafo de seguridad. La protección de cargas (**CWPP**) añade planes por tipo de recurso: Defender for Servers, Containers, Storage, SQL, Key Vault, App Service y APIs, que detectan amenazas en tiempo de ejecución y envían alertas.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Activa planes de Defender en la suscripción
az security pricing create -n VirtualMachines --tier Standard
az security pricing create -n StorageAccounts --tier Standard
az security pricing create -n Containers --tier Standard
az security pricing create -n KeyVaults --tier Standard

# Revisa evaluaciones no saludables
az security assessment list \\
  --query "[?status.code=='Unhealthy'].{recurso:resourceDetails.Id, hallazgo:displayName}" -o table`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "No intentes llegar al 100 % del secure score de golpe. Empieza por las recomendaciones de mayor impacto: MFA, exposición a internet de puertos de administración, almacenamiento público y vulnerabilidades críticas en recursos expuestos.",
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "p",
          text: "Los fallos que más se repiten en auditorías son siempre los mismos: cadenas de conexión con claves en `appSettings` o en el repositorio, service principals con `Contributor` en toda la suscripción y secretos que nunca caducan, cuentas de almacenamiento con acceso público, puertos 22 o 3389 abiertos, Key Vaults sin protección de purga y ausencia total de configuraciones de diagnóstico. Si tu IaC impide estos seis errores por defecto, ya estás por delante de la mayoría.",
        },
      ],
      keyTakeaways: [
        "La seguridad es compartida: tú respondes de identidades, configuración, datos y código.",
        "Usa Key Vault con RBAC, protección de purga y acceso privado; referencia secretos desde App Service sin copiarlos.",
        "Aplica defensa en profundidad: identidad, red, datos, aplicación y detección.",
        "Defender for Cloud mide la postura con el secure score y protege cargas con planes específicos.",
      ],
    },
    {
      slug: "azure-gobierno-azure-policy-y-costos",
      title: "Gobierno y costos: Azure Policy, landing zones y FinOps",
      summary:
        "Aplica reglas a escala con Azure Policy, organiza suscripciones con landing zones y controla el gasto con presupuestos, reservas y etiquetas.",
      skillId: "azure",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Cuando tienes tres recursos, puedes revisarlos a mano. Cuando tienes trescientos equipos desplegando, necesitas **guardarraíles automáticos** que impidan los errores antes de que ocurran y una forma de saber quién gasta qué. Esa es la función del gobierno en la nube: no frenar a los equipos, sino hacer que el camino seguro sea el camino fácil.",
        },
        { type: "h2", text: "Azure Policy" },
        {
          type: "p",
          text: "Una **definición de política** describe una condición sobre las propiedades de los recursos (`if`) y un efecto (`then`). Se agrupan en **iniciativas** y se **asignan** a un alcance: grupo de administración, suscripción o grupo de recursos. Azure Policy evalúa los recursos al crearlos o modificarlos y periódicamente, y reporta el cumplimiento.",
        },
        {
          type: "list",
          items: [
            "`deny`: bloquea la petición que no cumple. Ideal para reglas no negociables, como prohibir almacenamiento sin HTTPS.",
            "`audit`: permite, pero marca como no conforme. Úsalo para medir antes de bloquear.",
            "`modify`: añade o cambia propiedades, como heredar la etiqueta `centroCosto` del grupo de recursos.",
            "`deployIfNotExists`: despliega un recurso relacionado si falta, como una configuración de diagnóstico. Necesita una identidad administrada en la asignación.",
            "`append`, `auditIfNotExists`, `denyAction` (impide acciones como el borrado) y `disabled` completan el catálogo.",
          ],
        },
        {
          type: "code",
          lang: "json",
          code: `{
  "properties": {
    "displayName": "Solo regiones permitidas",
    "policyType": "Custom",
    "mode": "Indexed",
    "parameters": {
      "regionesPermitidas": { "type": "Array", "metadata": { "displayName": "Regiones" } }
    },
    "policyRule": {
      "if": {
        "allOf": [
          { "field": "location", "notIn": "[parameters('regionesPermitidas')]" },
          { "field": "location", "notEquals": "global" }
        ]
      },
      "then": { "effect": "deny" }
    }
  }
}`,
          caption: "`mode: Indexed` evalúa solo tipos que admiten etiquetas y ubicación; `All` evalúa también grupos de recursos y otros tipos.",
        },
        {
          type: "code",
          lang: "bash",
          code: `az policy definition create -n solo-regiones-permitidas --rules politica.json --mode Indexed
az policy assignment create -n regiones-prod \\
  --policy solo-regiones-permitidas \\
  --scope "/providers/Microsoft.Management/managementGroups/mg-produccion" \\
  --params '{"regionesPermitidas":{"value":["eastus2","centralus"]}}' \\
  --enforcement-mode Default

az policy state summarize --management-group mg-produccion`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Despliega las políticas nuevas primero con `audit` o con `--enforcement-mode DoNotEnforce`, revisa el informe de cumplimiento y solo después pasa a `deny`. Bloquear de golpe rompe pipelines de otros equipos sin aviso. Para casos justificados usa **exenciones** con fecha de caducidad.",
        },
        { type: "h2", text: "Landing zones" },
        {
          type: "p",
          text: "Una **landing zone** es una suscripción preparada de antemano con red, identidad, políticas, logs y presupuesto, lista para que un equipo despliegue su aplicación. El **Cloud Adoption Framework** propone una jerarquía de grupos de administración (Plataforma con Identidad, Gestión y Conectividad; Landing zones con Corp y Online; Sandbox; Retiradas) con iniciativas de política asignadas en cada nivel. La **suscripción por aplicación y entorno** simplifica la facturación, los límites de cuota y el radio de impacto.",
        },
        { type: "h2", text: "Costos: visibilidad, control y optimización" },
        {
          type: "list",
          items: [
            "**Visibilidad:** Cost Management analiza el gasto por suscripción, grupo de recursos y etiqueta. Exige etiquetas con Azure Policy para que la asignación de costos sea fiable.",
            "**Control:** crea **presupuestos** con alertas al 50 %, 80 % y 100 %, y alertas de anomalías de costo. Un presupuesto no detiene recursos por sí solo; puedes conectar su grupo de acciones a una automatización.",
            "**Compromisos:** las **reservas** (1 o 3 años para VMs, SQL, Cosmos DB) y los **Azure Savings Plans for compute** (compromiso de gasto por hora) ahorran mucho en cargas estables. **Azure Hybrid Benefit** reutiliza licencias de Windows Server y SQL Server.",
            "**Ajuste de tamaño:** sigue las recomendaciones de **Azure Advisor**, apaga entornos de desarrollo fuera de horario, usa escalado a cero y VMs Spot donde puedas.",
            "**Lo que se olvida:** discos sin VM, IPs públicas sin uso, snapshots antiguos, áreas de Log Analytics con ingesta excesiva y transferencia de datos entre regiones.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `az consumption budget create --budget-name presupuesto-pedidos-prod \\
  --amount 3000 --category cost --time-grain monthly \\
  --start-date 2026-01-01 --end-date 2026-12-31 \\
  --resource-group rg-pedidos-prod`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "La transferencia de datos de salida a internet y entre regiones se cobra, y suele ser la partida que nadie presupuestó. Mantén juntos en la misma región los servicios que hablan mucho entre sí y usa CDN para contenido estático.",
        },
      ],
      keyTakeaways: [
        "Azure Policy evalúa recursos con reglas `if`/`then`; empieza en `audit` y pasa a `deny` cuando tengas datos.",
        "Asigna políticas e iniciativas en grupos de administración para que se hereden a todas las suscripciones.",
        "Las landing zones entregan suscripciones listas con red, identidad, políticas y presupuesto.",
        "Controla costos con etiquetas obligatorias, presupuestos, reservas o savings plans y limpieza de recursos huérfanos.",
      ],
    },
  ],
};

export default track;
