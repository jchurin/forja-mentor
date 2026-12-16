import type { Track } from "../types";

const track: Track = {
  slug: "gcp",
  title: "Google Cloud de cero a producción",
  description:
    "Diseña y opera sistemas en Google Cloud con IAM de mínimo privilegio, serverless con Cloud Run, datos gestionados y observabilidad, cuidando seguridad y costos.",
  kind: "tecnologia",
  icon: "🌐",
  skillIds: ["gcp"],
  lessons: [
    // ───────────────────────────── Fundamentos ─────────────────────────────
    {
      slug: "gcp-jerarquia-de-recursos-proyectos-y-regiones",
      title: "El modelo mental de Google Cloud: organización, carpetas, proyectos y regiones",
      summary:
        "Entiende la jerarquía de recursos de Google Cloud, qué es un proyecto, cómo funcionan regiones y zonas, y cómo trabajar con gcloud.",
      skillId: "gcp",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En Google Cloud casi todo gira alrededor del **proyecto**. Antes de crear una sola máquina, entiende cómo se organizan los proyectos, porque de ahí dependen los permisos, la facturación, las cuotas y las políticas de la organización. Un mal diseño aquí se paga durante años en permisos imposibles de auditar.",
        },
        { type: "h2", text: "La jerarquía de recursos" },
        {
          type: "list",
          items: [
            "**Organización:** el nodo raíz, ligado a un dominio de Google Workspace o Cloud Identity (`ejemplo.com`). Aquí viven las políticas globales.",
            "**Carpetas:** agrupan proyectos por unidad de negocio, equipo o entorno (`produccion`, `no-produccion`). Pueden anidarse.",
            "**Proyectos:** el contenedor básico de recursos. Cada proyecto tiene un **ID** único global e inmutable (`pedidos-prod-4821`), un nombre editable y un número. Las APIs se habilitan por proyecto y la facturación se vincula por proyecto.",
            "**Recursos:** buckets, instancias, servicios de Cloud Run, datasets de BigQuery.",
          ],
        },
        {
          type: "p",
          text: "Las políticas de IAM y las **políticas de organización** se **heredan hacia abajo**: un rol concedido en una carpeta aplica a todos sus proyectos y recursos. La política efectiva de un recurso es la unión de la suya y la de sus ancestros, así que no puedes \"quitar\" en un proyecto un permiso concedido en la carpeta (salvo con políticas de denegación, que verás después).",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Usa **un proyecto por aplicación y entorno** (`pedidos-dev`, `pedidos-prod`). Aísla permisos, cuotas y costos, y permite borrar un entorno completo sin miedo. Los proyectos son baratos; los permisos mezclados, no.",
        },
        { type: "h2", text: "Regiones, zonas y recursos globales" },
        {
          type: "p",
          text: "Una **región** (`us-central1`, `europe-west1`, `southamerica-east1`) contiene normalmente tres o más **zonas** (`us-central1-a`, `-b`, `-c`), dominios de fallo independientes. Los recursos pueden ser **zonales** (una VM, un disco persistente), **regionales** (un servicio de Cloud Run, una subred, un clúster GKE regional) o **globales** (una red VPC, un balanceador HTTP(S) externo global, las imágenes). Cloud Storage añade ubicaciones **multirregión** (`US`, `EU`) y **birregión**.",
        },
        {
          type: "list",
          items: [
            "Elige región por latencia, residencia de datos, servicios disponibles y precio; algunos productos o tipos de máquina solo existen en ciertas regiones.",
            "Para alta disponibilidad dentro de una región, reparte entre zonas (grupos de instancias regionales, GKE regional, Cloud SQL con HA).",
            "Recuerda que el tráfico entre regiones tiene costo; mantén juntos los servicios que conversan mucho.",
          ],
        },
        { type: "h2", text: "Tus herramientas: gcloud, Cloud Shell y las APIs" },
        {
          type: "p",
          text: "Todo en Google Cloud es una API REST o gRPC. La consola web, la CLI `gcloud`, los SDK y Terraform son clientes de esas APIs. Antes de usar un servicio debes **habilitar su API** en el proyecto. Cloud Shell te da una terminal en el navegador con `gcloud` ya autenticado.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Autenticación de la CLI y credenciales para tus programas locales (ADC)
gcloud auth login
gcloud auth application-default login

# Crea un proyecto dentro de una carpeta y vincúlale la facturación
gcloud projects create pedidos-prod-4821 --folder=123456789012 \\
  --labels=entorno=prod,equipo=pedidos
gcloud billing projects link pedidos-prod-4821 --billing-account=0X0X0X-0X0X0X-0X0X0X

# Configuraciones con nombre para cambiar de contexto sin errores
gcloud config configurations create pedidos-prod
gcloud config set project pedidos-prod-4821
gcloud config set run/region us-central1

# Habilita solo las APIs que vas a usar
gcloud services enable run.googleapis.com artifactregistry.googleapis.com \\
  secretmanager.googleapis.com sqladmin.googleapis.com`,
          caption: "Las configuraciones con nombre evitan desplegar en producción creyendo que estás en desarrollo.",
        },
        {
          type: "p",
          text: "Las **etiquetas (labels)** son pares clave-valor en minúsculas que se propagan a la exportación de facturación: úsalas para atribuir costos por equipo o entorno. Las **tags** de Resource Manager son distintas: se definen a nivel de organización y sirven para condicionar políticas de IAM y de firewall. No las confundas.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Borrar un proyecto lo marca para eliminación durante unos 30 días y luego borra todo su contenido de forma irreversible. Protege los proyectos de producción con un **lien** (`gcloud alpha resource-manager liens create`) y limita quién tiene `resourcemanager.projects.delete`.",
        },
        { type: "h2", text: "Cuotas y límites" },
        {
          type: "p",
          text: "Cada proyecto tiene **cuotas** por región (vCPU, IPs externas, instancias de Cloud Run) y por API (peticiones por minuto). Revísalas en la consola o con `gcloud` antes de un lanzamiento y solicita aumentos con antelación: un pico de tráfico no es el momento de descubrir que tu límite de vCPU es 24.",
        },
      ],
      keyTakeaways: [
        "La jerarquía es organización, carpetas, proyectos y recursos; IAM y políticas se heredan hacia abajo.",
        "El proyecto es la unidad de APIs, facturación, cuotas y aislamiento: usa uno por aplicación y entorno.",
        "Los recursos pueden ser zonales, regionales o globales; reparte entre zonas para alta disponibilidad.",
        "Usa configuraciones con nombre de `gcloud`, habilita solo las APIs necesarias y etiqueta para atribuir costos.",
      ],
    },
    {
      slug: "gcp-iam-cuentas-de-servicio-y-workload-identity",
      title: "IAM en Google Cloud: roles, cuentas de servicio y Workload Identity",
      summary:
        "Aprende políticas de IAM, roles básicos, predefinidos y personalizados, cuentas de servicio sin claves y Workload Identity Federation.",
      skillId: "gcp",
      level: "principiante",
      minutes: 20,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "IAM responde a una pregunta: **quién** puede hacer **qué** sobre **qué recurso**. En Google Cloud la respuesta vive en **políticas de permiso** adjuntas a organizaciones, carpetas, proyectos o recursos individuales. Dominar IAM es lo que separa una cuenta en la nube segura de una que aparece en las noticias.",
        },
        { type: "h2", text: "Principales, roles y bindings" },
        {
          type: "p",
          text: "Una política es una lista de **bindings**: cada uno une un **rol** con una lista de **miembros** (principales) y, opcionalmente, una **condición**. Los miembros se escriben con prefijo: `user:ana@ejemplo.com`, `group:sre@ejemplo.com`, `serviceAccount:api@proyecto.iam.gserviceaccount.com`, `domain:ejemplo.com`, y los especiales `allUsers` (cualquiera en internet) y `allAuthenticatedUsers` (cualquier cuenta de Google, no solo las tuyas).",
        },
        {
          type: "code",
          lang: "json",
          code: `{
  "version": 3,
  "etag": "BwYxR2c9kQM=",
  "bindings": [
    { "role": "roles/run.developer", "members": ["group:pedidos-dev@ejemplo.com"] },
    { "role": "roles/cloudsql.client", "members": ["serviceAccount:sa-api@pedidos-prod-4821.iam.gserviceaccount.com"] },
    {
      "role": "roles/run.admin",
      "members": ["group:sre-guardia@ejemplo.com"],
      "condition": {
        "title": "acceso-temporal-incidente",
        "expression": "request.time < timestamp('2026-12-20T00:00:00Z')"
      }
    }
  ]
}`,
          caption: "El `etag` evita sobrescribir cambios concurrentes; las condiciones requieren `version: 3`.",
        },
        { type: "h2", text: "Tipos de rol" },
        {
          type: "list",
          items: [
            "**Básicos:** `roles/owner`, `roles/editor` y `roles/viewer`. Son enormes: `editor` puede modificar casi cualquier recurso del proyecto. Evítalos en producción.",
            "**Predefinidos:** mantenidos por Google por servicio, como `roles/storage.objectViewer`, `roles/pubsub.publisher` o `roles/secretmanager.secretAccessor`. Son tu opción por defecto.",
            "**Personalizados:** una lista de permisos que defines tú (`storage.objects.get`, `run.services.get`). Úsalos cuando ningún predefinido encaje, sabiendo que debes mantenerlos.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Concede roles a **grupos**, no a usuarios individuales, y al recurso más específico posible: `roles/storage.objectViewer` sobre un bucket es mucho mejor que sobre todo el proyecto. **IAM Recommender** te sugiere quitar permisos que no se usaron en 90 días.",
        },
        { type: "h2", text: "Cuentas de servicio" },
        {
          type: "p",
          text: "Una **cuenta de servicio** es la identidad de una carga de trabajo. Crea **una por aplicación** con solo los roles que necesita, y no uses la cuenta predeterminada de Compute Engine (`<número>-compute@developer.gserviceaccount.com`), que históricamente recibía `roles/editor` en el proyecto. En Google Cloud, una carga que corre en Cloud Run, GKE o Compute Engine obtiene tokens de su cuenta de servicio desde el servidor de metadatos: **no necesitas claves**.",
        },
        {
          type: "code",
          lang: "bash",
          code: `gcloud iam service-accounts create sa-api-pedidos --display-name="API de pedidos"
SA=sa-api-pedidos@pedidos-prod-4821.iam.gserviceaccount.com

# Rol en el recurso concreto: solo este secreto
gcloud secrets add-iam-policy-binding db-password \\
  --member="serviceAccount:$SA" --role=roles/secretmanager.secretAccessor

# Rol de proyecto solo cuando el servicio no admite IAM por recurso
gcloud projects add-iam-policy-binding pedidos-prod-4821 \\
  --member="serviceAccount:$SA" --role=roles/cloudsql.client

# Despliega usando esa identidad
gcloud run deploy api-pedidos --image=us-central1-docker.pkg.dev/pedidos-prod-4821/apps/api:1.4.2 \\
  --service-account="$SA" --no-allow-unauthenticated`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las **claves JSON de cuentas de servicio** son credenciales de larga duración que se filtran en repositorios, imágenes y laptops. Las organizaciones nuevas ya aplican por defecto la política `iam.disableServiceAccountKeyCreation`. Si una herramienta \"necesita\" una clave, busca primero la alternativa con federación o suplantación.",
        },
        { type: "h2", text: "Sin claves: suplantación y Workload Identity Federation" },
        {
          type: "list",
          items: [
            "**Suplantación (impersonation):** con `roles/iam.serviceAccountTokenCreator` puedes actuar temporalmente como una cuenta de servicio: `gcloud storage ls --impersonate-service-account=$SA`. Ideal para administradores y pruebas locales.",
            "**Workload Identity Federation:** permite que identidades externas (GitHub Actions, GitLab, AWS, Azure, cualquier proveedor OIDC o SAML) obtengan tokens de Google sin claves. Configuras un *pool* y un *proveedor* con condiciones sobre los atributos, como `assertion.repository == 'mi-org/pedidos'`.",
            "**Workload Identity Federation for GKE:** los pods de Kubernetes se autentican como principales de IAM a partir de su cuenta de servicio de Kubernetes, sin montar secretos.",
          ],
        },
        {
          type: "p",
          text: "Por último, existen las **políticas de denegación (deny policies)**, que bloquean permisos concretos aunque un rol los conceda, y las **políticas de límite de acceso de principales**. Úsalas como guardarraíles de plataforma, por ejemplo para que nadie fuera del grupo de seguridad pueda borrar claves de KMS.",
        },
        {
          type: "p",
          text: "Cuando algo falla con un 403, no adivines: el **Policy Troubleshooter** te dice qué binding concede o deniega un permiso concreto a un principal sobre un recurso, y el **Policy Analyzer** responde preguntas como \"¿quién puede leer este bucket?\" recorriendo toda la jerarquía. Y cuando modifiques políticas por API o con `gcloud projects set-iam-policy`, sigue siempre el ciclo **leer, modificar, escribir** conservando el `etag`: si otro proceso cambió la política entretanto, la escritura falla en lugar de borrar sus cambios en silencio.",
        },
      ],
      keyTakeaways: [
        "Una política de IAM es una lista de bindings de rol, miembros y condición opcional, heredada hacia abajo.",
        "Evita los roles básicos; usa predefinidos sobre el recurso más específico y concédelos a grupos.",
        "Una cuenta de servicio por aplicación, nunca la predeterminada de Compute Engine.",
        "Elimina las claves JSON: usa metadatos, suplantación y Workload Identity Federation.",
      ],
    },
    {
      slug: "gcp-vpc-firewall-y-balanceo-de-carga",
      title: "Redes en Google Cloud: VPC, reglas de firewall y balanceo de carga",
      summary:
        "Diseña una VPC global con subredes regionales, reglas de firewall por cuenta de servicio, Cloud NAT, Private Service Connect y balanceadores.",
      skillId: "gcp",
      level: "principiante",
      minutes: 20,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La red de Google Cloud tiene una particularidad que sorprende a quien viene de otras nubes: una **VPC es global**. Una sola red puede tener subredes en `us-central1` y en `europe-west1` que se comunican por IP privada a través de la red troncal de Google, sin VPNs ni peering. Las subredes, en cambio, son regionales.",
        },
        { type: "h2", text: "VPC y subredes" },
        {
          type: "p",
          text: "Crea redes en **modo personalizado** para controlar tus rangos; el modo automático crea una subred por región con rangos predefinidos que suelen solaparse con otras redes. Cada subred tiene un rango primario y puede tener **rangos secundarios** (usados por GKE para pods y servicios). Activa **Private Google Access** en las subredes para que las VMs sin IP pública lleguen a las APIs de Google.",
        },
        {
          type: "code",
          lang: "bash",
          code: `gcloud compute networks create vpc-pedidos --subnet-mode=custom
gcloud compute networks subnets create snet-app-us \\
  --network=vpc-pedidos --region=us-central1 --range=10.10.0.0/20 \\
  --enable-private-ip-google-access \\
  --secondary-range=pods=10.20.0.0/16,services=10.30.0.0/20

# Salida a internet sin IPs públicas en las VMs
gcloud compute routers create rt-us --network=vpc-pedidos --region=us-central1
gcloud compute routers nats create nat-us --router=rt-us --region=us-central1 \\
  --auto-allocate-nat-external-ips --nat-all-subnet-ip-ranges`,
        },
        { type: "h2", text: "Reglas de firewall" },
        {
          type: "p",
          text: "Las reglas de firewall de VPC tienen estado, dirección (`INGRESS` o `EGRESS`), prioridad (0 a 65535; menor gana) y una acción. Toda VPC tiene reglas implícitas: **denegar toda la entrada** y **permitir toda la salida**. Lo poderoso es el **objetivo**: puedes aplicar una regla a instancias con una etiqueta de red o, mejor, con una **cuenta de servicio** concreta, que no puede cambiarse sin permisos de IAM. Las **políticas de firewall jerárquicas** permiten imponer reglas desde la organización o carpetas.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Solo los rangos de los health checks y del proxy de Google llegan al backend
gcloud compute firewall-rules create permitir-lb-a-backend \\
  --network=vpc-pedidos --direction=INGRESS --priority=1000 \\
  --action=ALLOW --rules=tcp:8080 \\
  --source-ranges=130.211.0.0/22,35.191.0.0/16 \\
  --target-service-accounts=sa-backend@pedidos-prod-4821.iam.gserviceaccount.com

# Acceso SSH solo a través de Identity-Aware Proxy
gcloud compute firewall-rules create permitir-ssh-iap \\
  --network=vpc-pedidos --direction=INGRESS --action=ALLOW --rules=tcp:22 \\
  --source-ranges=35.235.240.0/20`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Una regla con `--source-ranges=0.0.0.0/0` hacia el puerto 22 o 3389 es una invitación a los bots. Usa **IAP TCP forwarding** (`gcloud compute ssh vm --tunnel-through-iap`) y OS Login, y deja las VMs sin IP externa.",
        },
        { type: "h2", text: "Conectividad privada con servicios" },
        {
          type: "list",
          items: [
            "**Private Service Access:** un peering con la red de Google para servicios como Cloud SQL o Memorystore con IP privada.",
            "**Private Service Connect (PSC):** un endpoint con IP de tu subred hacia APIs de Google o servicios publicados por terceros, sin peering ni rangos solapados. Es la opción recomendada hoy.",
            "**Shared VPC:** un proyecto host gestiona la red y los proyectos de servicio despliegan en sus subredes. Separa a quien gobierna la red de quien despliega aplicaciones.",
            "**VPC Service Controls:** perímetros que impiden exfiltrar datos de servicios como Cloud Storage o BigQuery fuera de un conjunto de proyectos, incluso con credenciales válidas.",
            "**Cloud VPN y Cloud Interconnect** conectan con tu red local; **Network Connectivity Center** orquesta topologías hub-and-spoke.",
          ],
        },
        { type: "h2", text: "Cloud Load Balancing" },
        {
          type: "p",
          text: "Google ofrece balanceadores gestionados sin instancias que escalar. El más usado es el **Application Load Balancer externo global**: una única IP anycast, terminación TLS con certificados gestionados, enrutamiento por host y ruta, **Cloud CDN** y **Cloud Armor** (WAF y protección DDoS). Hay variantes regionales e internas, y **Network Load Balancers** de capa 4 para TCP/UDP. Los backends pueden ser grupos de instancias, NEGs de GKE o **NEGs serverless** que apuntan a Cloud Run.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Cloud Run detrás de un Application Load Balancer global con Cloud Armor
gcloud compute network-endpoint-groups create neg-api --region=us-central1 \\
  --network-endpoint-type=serverless --cloud-run-service=api-pedidos
gcloud compute backend-services create be-api --global \\
  --load-balancing-scheme=EXTERNAL_MANAGED --security-policy=armor-api
gcloud compute backend-services add-backend be-api --global \\
  --network-endpoint-group=neg-api --network-endpoint-group-region=us-central1`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si pones Cloud Run detrás de un balanceador, configura su ingress como `internal-and-cloud-load-balancing`: así nadie puede saltarse Cloud Armor llamando directamente a la URL `run.app`.",
        },
      ],
      keyTakeaways: [
        "Una VPC es global y sus subredes son regionales; usa modo personalizado y Private Google Access.",
        "Las reglas de firewall por cuenta de servicio son más seguras que por etiqueta; nunca abras SSH a 0.0.0.0/0.",
        "Private Service Connect, Shared VPC y VPC Service Controls aíslan servicios y datos.",
        "El Application Load Balancer global ofrece IP anycast, TLS gestionado, CDN y Cloud Armor.",
      ],
    },

    // ───────────────────────────── Intermedio ─────────────────────────────
    {
      slug: "gcp-cloud-run-y-cloud-run-functions",
      title: "Serverless en Google Cloud: Cloud Run y Cloud Run functions",
      summary:
        "Despliega contenedores en Cloud Run con concurrencia, instancias mínimas y máximas, secretos y revisiones; y funciones orientadas a eventos.",
      skillId: "gcp",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "**Cloud Run** es probablemente el servicio más productivo de Google Cloud: le das una imagen de contenedor que escucha HTTP en el puerto de la variable `PORT` y te devuelve una URL HTTPS con escalado automático, incluido a cero, y facturación por uso. No hay clústeres que mantener. Las antiguas Cloud Functions ahora se llaman **Cloud Run functions** y corren sobre la misma plataforma.",
        },
        { type: "h2", text: "Servicios, revisiones y jobs" },
        {
          type: "list",
          items: [
            "Un **servicio** atiende peticiones HTTP, gRPC o WebSockets. Cada despliegue crea una **revisión** inmutable y puedes repartir tráfico entre revisiones para canary (`--to-revisions=rev-nueva=10`).",
            "Un **job** ejecuta tareas hasta completarlas (migraciones, procesos por lotes), con paralelismo y reintentos, sin escuchar peticiones.",
            "Los **worker pools** sirven para cargas que consumen de una cola sin exponer HTTP.",
          ],
        },
        { type: "h2", text: "Escalado: concurrencia, mínimos y máximos" },
        {
          type: "p",
          text: "A diferencia de muchas plataformas de funciones, una instancia de Cloud Run atiende **varias peticiones a la vez**: la **concurrencia** es de 80 por defecto y puede llegar a 1000. Cloud Run añade instancias cuando sube la concurrencia o la CPU. Configura siempre:",
        },
        {
          type: "list",
          items: [
            "`--min-instances`: instancias siempre calientes para evitar arranques en frío en APIs sensibles a la latencia. Cuestan aunque no haya tráfico.",
            "`--max-instances`: un tope para proteger tu base de datos (cada instancia abre conexiones) y tu factura ante un pico o un ataque.",
            "`--cpu` y `--memory`, y si la CPU se asigna **solo durante las peticiones** (por defecto) o **siempre** (`--no-cpu-throttling`), necesario para trabajo en segundo plano.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `gcloud run deploy api-pedidos \\
  --image=us-central1-docker.pkg.dev/pedidos-prod-4821/apps/api-pedidos:1.4.2 \\
  --region=us-central1 \\
  --service-account=sa-api-pedidos@pedidos-prod-4821.iam.gserviceaccount.com \\
  --no-allow-unauthenticated \\
  --ingress=internal-and-cloud-load-balancing \\
  --concurrency=80 --cpu=1 --memory=512Mi \\
  --min-instances=1 --max-instances=20 \\
  --set-secrets=DB_PASSWORD=db-password:latest \\
  --set-env-vars=NODE_ENV=production \\
  --network=vpc-pedidos --subnet=snet-app-us --vpc-egress=private-ranges-only`,
          caption: "Identidad propia, sin acceso anónimo, límites de escalado y secretos desde Secret Manager.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cloud Run no impide que dos instancias atiendan la misma petición reintentada, ni garantiza que una instancia viva para siempre: no guardes estado en memoria o en disco local. El sistema de archivos es en memoria y cuenta contra el límite de RAM.",
        },
        { type: "h2", text: "Autenticación y redes" },
        {
          type: "p",
          text: "Con `--no-allow-unauthenticated`, solo los principales con `roles/run.invoker` pueden llamar al servicio presentando un **token de identidad** con la URL del servicio como audiencia. Entre servicios, el llamante obtiene ese token de su cuenta de servicio. Para usuarios finales, pon delante un balanceador con **IAP** o valida tus propios JWT. Para llegar a recursos con IP privada (Cloud SQL, Memorystore) usa **Direct VPC egress** con `--network` y `--subnet`.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { GoogleAuth } from "google-auth-library";

const auth = new GoogleAuth();
const URL_INVENTARIO = "https://inventario-abc123-uc.a.run.app";

// El cliente añade un ID token con audiencia = URL del servicio destino
export async function reservarStock(sku: string, cantidad: number) {
  const client = await auth.getIdTokenClient(URL_INVENTARIO);
  const res = await client.request({ url: \`\${URL_INVENTARIO}/reservas\`, method: "POST", data: { sku, cantidad } });
  return res.data;
}`,
        },
        { type: "h2", text: "Cloud Run functions y eventos" },
        {
          type: "p",
          text: "Cuando solo quieres escribir una función, **Cloud Run functions** construye el contenedor por ti con Buildpacks. Los eventos llegan mediante **Eventarc**, que entrega en formato CloudEvents mensajes de Pub/Sub, cambios en Cloud Storage, registros de auditoría y más de cien fuentes. Los triggers de eventos garantizan entrega al menos una vez, así que tus funciones deben ser **idempotentes**.",
        },
        {
          type: "code",
          lang: "bash",
          code: `gcloud functions deploy miniaturas --gen2 --runtime=nodejs22 --region=us-central1 \\
  --source=. --entry-point=crearMiniatura \\
  --trigger-event-filters="type=google.cloud.storage.object.v1.finalized" \\
  --trigger-event-filters="bucket=pedidos-prod-4821-subidas" \\
  --service-account=sa-miniaturas@pedidos-prod-4821.iam.gserviceaccount.com \\
  --max-instances=10`,
        },
        {
          type: "p",
          text: "Antes de dar por bueno un servicio, configura sus **sondas**: una *startup probe* evita enviar tráfico a una instancia que aún carga su configuración, y una *liveness probe* reinicia instancias colgadas. Cuando Cloud Run reduce instancias envía `SIGTERM` y concede unos 10 segundos antes de `SIGKILL`: captura la señal, deja de aceptar trabajo, cierra el pool de conexiones y vacía los buffers de telemetría. Un servicio que ignora `SIGTERM` pierde peticiones en cada despliegue.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Las imágenes deben vivir en **Artifact Registry** (`REGION-docker.pkg.dev`); Container Registry (`gcr.io`) está retirado. Despliega por etiqueta inmutable o por digest, nunca `latest`.",
        },
      ],
      keyTakeaways: [
        "Cloud Run ejecuta contenedores HTTP con escalado a cero, revisiones y reparto de tráfico.",
        "Una instancia atiende muchas peticiones concurrentes; fija instancias mínimas y máximas conscientemente.",
        "Usa una cuenta de servicio propia, `--no-allow-unauthenticated` y secretos desde Secret Manager.",
        "Cloud Run functions y Eventarc reaccionan a eventos con entrega al menos una vez: sé idempotente.",
      ],
    },
    {
      slug: "gcp-compute-engine-y-gke",
      title: "Compute Engine y GKE: máquinas virtuales y Kubernetes gestionado",
      summary:
        "Elige tipos de máquina, usa grupos de instancias gestionados y VMs Spot, y compara GKE Autopilot con Standard para operar Kubernetes.",
      skillId: "gcp",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Cloud Run cubre muchos casos, pero no todos. Software que necesita un SO completo, GPUs con drivers específicos, procesos con estado o una plataforma Kubernetes para muchos equipos te llevan a **Compute Engine** o a **Google Kubernetes Engine (GKE)**. Ambos te dan más control a cambio de más responsabilidad operativa.",
        },
        { type: "h2", text: "Compute Engine: tipos de máquina y discos" },
        {
          type: "list",
          items: [
            "Familias de propósito general: **E2** (económica), **N2/N4** (equilibrada), **C3/C4** (alto rendimiento) y **C4A** o **T2A** sobre Arm (Axion y Ampere), con muy buen precio por rendimiento si tu software compila para Arm.",
            "Optimizadas: **C2/H3** para cómputo, **M** para memoria masiva y **A3/G2** con GPUs.",
            "Discos: **Persistent Disk** (balanced, SSD) e **Hyperdisk**, que permite ajustar IOPS y throughput independientemente del tamaño. Los discos son zonales; los regionales replican entre dos zonas.",
            "**Spot VMs**: hasta 60-91 % más baratas, pero Google puede recuperarlas en cualquier momento con 30 segundos de aviso. Perfectas para lotes tolerantes a fallos.",
          ],
        },
        {
          type: "p",
          text: "Google aplica **descuentos por uso sostenido** automáticamente en algunas familias y ofrece **descuentos por compromiso de uso (CUD)** a 1 o 3 años. También puedes crear tipos de máquina personalizados con la cantidad exacta de vCPU y memoria.",
        },
        {
          type: "p",
          text: "Endurece cada VM desde la plantilla: **Shielded VM** con arranque seguro y vTPM para detectar rootkits, **OS Login** para que el acceso SSH dependa de IAM y quede auditado, sin IP externa y con **programaciones de snapshots** para los discos con datos. Prefiere imágenes inmutables construidas en tu pipeline a scripts de arranque largos: un `startup-script` que descarga paquetes de internet hace que cada instancia nueva sea ligeramente distinta y lenta en arrancar.",
        },
        { type: "h2", text: "Grupos de instancias gestionados (MIG)" },
        {
          type: "p",
          text: "Para escalar horizontalmente no administres VMs a mano: crea una **plantilla de instancia** y un **MIG regional**. El MIG mantiene el número deseado de instancias repartidas entre zonas, las recrea si fallan su **health check** (autorreparación), escala con políticas de CPU o métricas personalizadas y hace **actualizaciones progresivas** al cambiar la plantilla.",
        },
        {
          type: "code",
          lang: "bash",
          code: `gcloud compute instance-templates create tpl-worker-v3 \\
  --machine-type=c4a-standard-4 --image-family=debian-12-arm64 --image-project=debian-cloud \\
  --service-account=sa-worker@pedidos-prod-4821.iam.gserviceaccount.com \\
  --scopes=cloud-platform --no-address --shielded-secure-boot \\
  --metadata=enable-oslogin=TRUE --network=vpc-pedidos --subnet=snet-app-us

gcloud compute instance-groups managed create mig-worker \\
  --region=us-central1 --template=tpl-worker-v3 --size=3 \\
  --health-check=hc-worker --initial-delay=120

gcloud compute instance-groups managed set-autoscaling mig-worker --region=us-central1 \\
  --min-num-replicas=3 --max-num-replicas=12 --target-cpu-utilization=0.65`,
          caption: "Sin IP pública, con OS Login, Shielded VM y una cuenta de servicio propia.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Los **scopes** de acceso son un mecanismo heredado. Usa `cloud-platform` y controla los permisos reales con los roles de IAM de la cuenta de servicio: así hay un solo lugar donde auditar.",
        },
        { type: "h2", text: "GKE: Autopilot o Standard" },
        {
          type: "p",
          text: "GKE es Kubernetes gestionado con el control plane a cargo de Google. En modo **Autopilot**, Google también gestiona los nodos: pagas por los recursos que piden tus pods, se aplican buenas prácticas de seguridad por defecto y no te preocupas por el tamaño de los node pools. En modo **Standard** gestionas node pools, tipos de máquina, autoescalado y actualizaciones de nodos, con control total. Autopilot es el punto de partida recomendado para la mayoría de equipos.",
        },
        {
          type: "code",
          lang: "bash",
          code: `gcloud container clusters create-auto gke-plataforma-prod \\
  --region=us-central1 --release-channel=regular \\
  --network=vpc-pedidos --subnetwork=snet-app-us \\
  --cluster-secondary-range-name=pods --services-secondary-range-name=services \\
  --enable-private-nodes

# Workload Identity Federation for GKE: concede un rol a una cuenta de servicio de Kubernetes
gcloud projects add-iam-policy-binding pedidos-prod-4821 \\
  --role=roles/pubsub.subscriber \\
  --member="principal://iam.googleapis.com/projects/123456789/locations/global/workloadIdentityPools/pedidos-prod-4821.svc.id.goog/subject/ns/pedidos/sa/worker"`,
        },
        {
          type: "list",
          items: [
            "Usa **canales de lanzamiento** (`rapid`, `regular`, `stable`) y ventanas de mantenimiento para que las actualizaciones sean predecibles.",
            "Activa nodos privados, autoriza redes para el API server y usa **Binary Authorization** para admitir solo imágenes firmadas.",
            "Con **Workload Identity Federation for GKE**, los pods obtienen credenciales de IAM a partir de su cuenta de servicio de Kubernetes, sin claves.",
            "Define `requests` realistas: en Autopilot determinan tu factura y en Standard el empaquetado de nodos.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un clúster GKE no es \"configurar y olvidar\". Las versiones menores de Kubernetes tienen soporte limitado y Google actualiza automáticamente los clústeres que quedan fuera de soporte. Prueba tus manifiestos con las APIs obsoletas eliminadas antes de cada versión.",
        },
      ],
      keyTakeaways: [
        "Elige familia de máquina por carga; las Arm C4A y las Spot VMs reducen mucho el costo.",
        "Escala con plantillas y MIGs regionales con health checks, autorreparación y actualizaciones progresivas.",
        "GKE Autopilot gestiona los nodos y aplica seguridad por defecto; Standard da control total.",
        "Usa Workload Identity Federation for GKE, nodos privados y canales de lanzamiento.",
      ],
    },
    {
      slug: "gcp-cloud-storage-buckets-y-seguridad",
      title: "Cloud Storage: buckets, clases de almacenamiento y acceso seguro",
      summary:
        "Configura buckets con acceso uniforme, prevención de acceso público, clases de almacenamiento, ciclo de vida, versionado y URLs firmadas.",
      skillId: "gcp",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "**Cloud Storage** guarda objetos de cualquier tamaño en **buckets** con durabilidad de once nueves. Es la base de backups, data lakes, sitios estáticos y subidas de usuarios. También es una fuente frecuente de filtraciones cuando alguien concede acceso a `allUsers` sin darse cuenta. Configurarlo bien desde el primer día es sencillo.",
        },
        { type: "h2", text: "Ubicación y clases de almacenamiento" },
        {
          type: "p",
          text: "Al crear un bucket eliges su **ubicación** (región como `us-central1`, birregión o multirregión como `US`), que no puede cambiarse después. La **clase de almacenamiento** define el costo: **Standard** (acceso frecuente), **Nearline** (mínimo 30 días), **Coldline** (90 días) y **Archive** (365 días). A diferencia de otros servicios de archivo, en todas las clases la lectura es inmediata; lo que cambia es el precio por GB almacenado frente al costo de recuperación y la duración mínima. **Autoclass** mueve objetos entre clases automáticamente según el acceso.",
        },
        { type: "h2", text: "Control de acceso" },
        {
          type: "list",
          items: [
            "**Acceso uniforme a nivel de bucket (UBLA):** desactiva las ACL por objeto y deja solo IAM. Actívalo siempre; las ACL son difíciles de auditar.",
            "**Prevención de acceso público (`publicAccessPrevention: enforced`):** impide conceder acceso a `allUsers` o `allAuthenticatedUsers`, aunque alguien lo intente. Aplícalo también con la política de organización `storage.publicAccessPrevention`.",
            "**Roles:** `roles/storage.objectViewer` para leer, `roles/storage.objectCreator` para subir sin poder leer ni borrar, `roles/storage.objectUser` para leer y escribir, `roles/storage.admin` para administrar.",
            "**URLs firmadas:** acceso temporal a un objeto concreto sin cuenta de Google, por ejemplo para que el navegador suba un archivo directamente.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `gcloud storage buckets create gs://pedidos-prod-4821-facturas \\
  --location=us-central1 --default-storage-class=STANDARD \\
  --uniform-bucket-level-access --public-access-prevention \\
  --default-encryption-key=projects/pedidos-prod-4821/locations/us-central1/keyRings/kr-datos/cryptoKeys/key-facturas \\
  --soft-delete-duration=7d

gcloud storage buckets update gs://pedidos-prod-4821-facturas --versioning
gcloud storage buckets update gs://pedidos-prod-4821-facturas --lifecycle-file=ciclo.json

gcloud storage buckets add-iam-policy-binding gs://pedidos-prod-4821-facturas \\
  --member=serviceAccount:sa-api-pedidos@pedidos-prod-4821.iam.gserviceaccount.com \\
  --role=roles/storage.objectCreator`,
          caption: "`gcloud storage` reemplaza a `gsutil` y es más rápido en transferencias paralelas.",
        },
        {
          type: "code",
          lang: "json",
          code: `{
  "rule": [
    { "action": { "type": "SetStorageClass", "storageClass": "NEARLINE" },
      "condition": { "age": 30, "matchesStorageClass": ["STANDARD"] } },
    { "action": { "type": "SetStorageClass", "storageClass": "ARCHIVE" },
      "condition": { "age": 365, "matchesStorageClass": ["NEARLINE"] } },
    { "action": { "type": "Delete" },
      "condition": { "daysSinceNoncurrentTime": 90 } }
  ]
}`,
          caption: "ciclo.json: abarata objetos viejos y borra versiones no actuales a los 90 días.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El versionado sin regla de ciclo de vida acumula versiones antiguas para siempre y tu factura crece sin que nadie lo note. Combina siempre versionado con un `Delete` por `daysSinceNoncurrentTime` o `numNewerVersions`.",
        },
        { type: "h2", text: "Protección de datos" },
        {
          type: "list",
          items: [
            "**Soft delete:** los objetos borrados se conservan durante un periodo configurable (7 días por defecto) y pueden restaurarse.",
            "**Políticas de retención y Bucket Lock:** imponen un tiempo mínimo antes de poder borrar; bloqueadas, ni el propietario del proyecto puede reducirlas. Útil para cumplimiento normativo.",
            "**Cifrado:** todo se cifra en reposo por defecto; con **CMEK** usas una clave de Cloud KMS que controlas, ubicada en la misma región que el bucket.",
          ],
        },
        { type: "h2", text: "Rendimiento y patrones" },
        {
          type: "p",
          text: "Para archivos grandes usa subidas reanudables o compuestas en paralelo (las librerías cliente lo hacen por ti). Evita nombres de objeto secuenciales en cargas masivas de escritura, como prefijos con marcas de tiempo crecientes, porque concentran la carga; Cloud Storage redistribuye automáticamente, pero necesita tiempo para escalar. Para servir contenido estático a usuarios, pon un **Application Load Balancer con Cloud CDN** delante del bucket.",
        },
        {
          type: "p",
          text: "Cloud Storage también es una fuente de eventos: con **Eventarc** o notificaciones de Pub/Sub puedes procesar cada objeto nuevo (generar miniaturas, escanear malware, cargar en BigQuery). Para mover grandes volúmenes desde otra nube o desde tu centro de datos usa **Storage Transfer Service**, que gestiona reintentos, verificación de integridad y programación sin que tengas que escribir scripts de copia.",
        },
        {
          type: "code",
          lang: "python",
          code: `from datetime import timedelta
from google.cloud import storage

client = storage.Client()  # usa la cuenta de servicio del entorno (ADC)
blob = client.bucket("pedidos-prod-4821-subidas").blob("pedido-981/comprobante.pdf")

# URL firmada V4 para que el navegador suba el archivo directamente, válida 15 minutos
url = blob.generate_signed_url(
    version="v4",
    expiration=timedelta(minutes=15),
    method="PUT",
    content_type="application/pdf",
)`,
          caption: "Desde Cloud Run la firma se hace con la API de IAM (signBlob); la cuenta de servicio necesita `roles/iam.serviceAccountTokenCreator` sobre sí misma.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si un bucket debe ser público de verdad (por ejemplo, recursos de un sitio web), ponlo en un **proyecto separado** donde la prevención de acceso público no esté forzada, para no tener que relajar la política en los proyectos con datos sensibles.",
        },
      ],
      keyTakeaways: [
        "La ubicación del bucket es permanente; la clase de almacenamiento determina costo y duración mínima.",
        "Activa siempre acceso uniforme y prevención de acceso público; concede roles de IAM al bucket.",
        "Combina versionado con reglas de ciclo de vida y usa soft delete y retención para proteger datos.",
        "Usa URLs firmadas de corta duración para acceso temporal sin abrir el bucket.",
      ],
    },
    {
      slug: "gcp-bases-de-datos-cloud-sql-spanner-y-firestore",
      title: "Bases de datos en Google Cloud: Cloud SQL, AlloyDB, Spanner y Firestore",
      summary:
        "Elige entre Cloud SQL, AlloyDB, Spanner y Firestore; conecta sin contraseñas con el conector y IAM, y configura alta disponibilidad y backups.",
      skillId: "gcp",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Google Cloud tiene una base de datos para casi cada patrón de acceso. Las más usadas en aplicaciones son **Cloud SQL** (PostgreSQL, MySQL y SQL Server gestionados), **AlloyDB** (PostgreSQL compatible de alto rendimiento), **Spanner** (relacional distribuida globalmente con consistencia fuerte) y **Firestore** (documentos NoSQL serverless). Elegir bien empieza por tus consultas, no por la moda.",
        },
        { type: "h2", text: "Cloud SQL" },
        {
          type: "p",
          text: "Cloud SQL es la opción por defecto para una aplicación relacional típica. Google gestiona parches, backups, réplicas y failover. La **alta disponibilidad** regional mantiene un standby síncrono en otra zona y conmuta en menos de un minuto; las **réplicas de lectura** escalan lecturas, incluso en otras regiones para recuperación ante desastres. La edición **Enterprise Plus** añade más rendimiento, caché de datos y mantenimiento con tiempo de inactividad casi nulo.",
        },
        {
          type: "code",
          lang: "bash",
          code: `gcloud sql instances create sql-pedidos-prod \\
  --database-version=POSTGRES_16 --edition=ENTERPRISE \\
  --tier=db-custom-4-16384 --region=us-central1 \\
  --availability-type=REGIONAL \\
  --no-assign-ip --network=projects/pedidos-prod-4821/global/networks/vpc-pedidos \\
  --backup-start-time=03:00 --enable-point-in-time-recovery \\
  --retained-backups-count=14 \\
  --database-flags=cloudsql.iam_authentication=on \\
  --deletion-protection

# La cuenta de servicio de la app como usuario de base de datos (sin contraseña)
gcloud sql users create sa-api-pedidos@pedidos-prod-4821.iam \\
  --instance=sql-pedidos-prod --type=cloud_iam_service_account`,
          caption: "Con IP privada, HA regional, PITR, protección contra borrado y autenticación IAM.",
        },
        {
          type: "p",
          text: "Para conectar, usa los **Cloud SQL Language Connectors** (Java, Python, Go, Node) o el **Cloud SQL Auth Proxy**. Ambos cifran con TLS usando certificados gestionados y autorizan con IAM (`roles/cloudsql.client`). Con la **autenticación IAM de base de datos** ni siquiera necesitas contraseña: el conector usa el token de la cuenta de servicio.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { Connector, IpAddressTypes, AuthTypes } from "@google-cloud/cloud-sql-connector";
import pg from "pg";

const connector = new Connector();
const clientOpts = await connector.getOptions({
  instanceConnectionName: "pedidos-prod-4821:us-central1:sql-pedidos-prod",
  ipType: IpAddressTypes.PRIVATE,
  authType: AuthTypes.IAM, // token de la cuenta de servicio en lugar de contraseña
});

export const pool = new pg.Pool({
  ...clientOpts,
  user: "sa-api-pedidos@pedidos-prod-4821.iam",
  database: "pedidos",
  max: 5, // conexiones por instancia de Cloud Run
});`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Calcula conexiones: `max-instances` de Cloud Run multiplicado por el tamaño del pool no debe superar `max_connections` de la base. Con 100 instancias y un pool de 10 necesitas 1000 conexiones; limita instancias, reduce el pool o usa **Managed Connection Pooling**.",
        },
        { type: "h2", text: "AlloyDB y Spanner" },
        {
          type: "list",
          items: [
            "**AlloyDB for PostgreSQL:** compatible con PostgreSQL, con almacenamiento desagregado, motor columnar para consultas analíticas y réplicas de lectura rápidas. Úsalo cuando Cloud SQL se queda corto en rendimiento.",
            "**Spanner:** base relacional con SQL (dialectos GoogleSQL y PostgreSQL), escalado horizontal prácticamente ilimitado, consistencia externa y disponibilidad de hasta 99,999 % en configuraciones multirregión. Se compra por **unidades de procesamiento** o nodos, con ediciones Standard, Enterprise y Enterprise Plus.",
            "En Spanner, evita claves primarias monótonas (autoincrementales o marcas de tiempo) porque concentran las escrituras en un solo *split*; usa UUIDv4 o secuencias con inversión de bits. Intercala tablas hijas (`INTERLEAVE IN PARENT`) para localidad.",
          ],
        },
        { type: "h2", text: "Firestore" },
        {
          type: "p",
          text: "**Firestore** es una base de documentos serverless organizada en **colecciones** y **documentos**, con consultas indexadas, transacciones, escucha en tiempo real y SDKs para web y móvil con soporte offline. Se factura por lecturas, escrituras y borrados de documentos, más almacenamiento. Cada consulta necesita un índice: los simples se crean solos y los compuestos se declaran.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { Firestore, FieldValue } from "@google-cloud/firestore";

const db = new Firestore();

// Transacción: decrementa stock solo si hay suficiente
export async function reservar(sku: string, cantidad: number) {
  const ref = db.collection("productos").doc(sku);
  await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const stock = snap.get("stock") ?? 0;
    if (stock < cantidad) throw new Error("Sin stock");
    tx.update(ref, { stock: FieldValue.increment(-cantidad), actualizado: FieldValue.serverTimestamp() });
  });
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si tu app es web o móvil y los clientes acceden directo a Firestore, las **reglas de seguridad** son tu backend de autorización: pruébalas con el emulador. Desde servidores con librerías de administración, las reglas no aplican y manda IAM.",
        },
        {
          type: "p",
          text: "Completan el catálogo **Bigtable** (columnar ancha para series temporales y cargas de escritura masiva con latencia de milisegundos), **Memorystore** (Redis y Valkey gestionados para caché y sesiones) y la búsqueda vectorial integrada en AlloyDB, Cloud SQL para PostgreSQL con `pgvector` y Firestore. La regla práctica: empieza con Cloud SQL y cambia solo cuando tengas una métrica concreta que lo justifique.",
        },
      ],
      keyTakeaways: [
        "Cloud SQL es la opción por defecto: HA regional, PITR, IP privada y protección contra borrado.",
        "Conecta con los conectores o el Auth Proxy y autenticación IAM, sin contraseñas.",
        "Spanner escala horizontalmente con consistencia fuerte; evita claves primarias monótonas.",
        "Firestore es documental y serverless; diseña índices y usa transacciones para invariantes.",
      ],
    },

    // ───────────────────────────── Avanzado ─────────────────────────────
    {
      slug: "gcp-bigquery-analitica-a-escala",
      title: "BigQuery: analítica a escala, particiones, clustering y costos",
      summary:
        "Entiende la arquitectura de BigQuery, particiona y agrupa tablas, controla el costo por bytes escaneados y protege datos con IAM y políticas.",
      skillId: "gcp",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "**BigQuery** es un almacén de datos serverless que separa almacenamiento y cómputo: los datos viven en formato columnar en el almacenamiento distribuido de Google y las consultas se ejecutan en miles de **slots** (unidades de cómputo) asignados dinámicamente. No hay servidores ni índices que mantener, pero sí decisiones de diseño que determinan si una consulta cuesta céntimos o cientos de dólares.",
        },
        { type: "h2", text: "Modelo de recursos y precios" },
        {
          type: "list",
          items: [
            "Los **datasets** agrupan tablas y vistas, tienen una ubicación fija (`US`, `EU`, `us-central1`) y son la unidad habitual de permisos.",
            "**Precio bajo demanda:** pagas por bytes procesados por consulta (del orden de 6,25 USD por TiB, con 1 TiB gratis al mes). Como es columnar, solo pagas las columnas que lees.",
            "**Ediciones (Standard, Enterprise, Enterprise Plus):** pagas capacidad en slots con autoescalado y compromisos opcionales. Convienen cuando el gasto bajo demanda es alto y predecible.",
            "El almacenamiento se cobra aparte y baja de precio automáticamente en tablas o particiones que no se modifican en 90 días.",
          ],
        },
        { type: "h2", text: "Particionado y clustering" },
        {
          type: "p",
          text: "**Particionar** divide una tabla por una columna de fecha o marca de tiempo, por hora de ingesta o por rango de enteros. Las consultas que filtran por esa columna solo leen las particiones necesarias (*partition pruning*). El **clustering** ordena los datos dentro de cada partición por hasta cuatro columnas, y BigQuery salta bloques que no coinciden con el filtro. Juntos pueden reducir el costo de una consulta en uno o dos órdenes de magnitud.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE analitica.eventos (
  evento_ts   TIMESTAMP NOT NULL,
  cliente_id  STRING NOT NULL,
  tipo        STRING,
  pais        STRING,
  importe     NUMERIC
)
PARTITION BY DATE(evento_ts)
CLUSTER BY cliente_id, tipo
OPTIONS (
  partition_expiration_days = 400,
  require_partition_filter = TRUE
);

-- Barata: lee una semana de particiones y solo tres columnas
SELECT tipo, COUNT(*) AS total, SUM(importe) AS ingresos
FROM analitica.eventos
WHERE DATE(evento_ts) BETWEEN '2026-12-01' AND '2026-12-07'
  AND cliente_id = 'cli-42'
GROUP BY tipo;`,
          caption: "`require_partition_filter` rechaza consultas que escanearían la tabla completa.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`SELECT *` con `LIMIT 10` **no** abarata la consulta: BigQuery lee todas las columnas de todas las particiones antes de limitar. Usa la vista previa de la tabla o selecciona columnas y filtra por partición.",
        },
        { type: "h2", text: "Controlar el gasto" },
        {
          type: "code",
          lang: "bash",
          code: `# Estima bytes procesados sin ejecutar
bq query --use_legacy_sql=false --dry_run \\
  'SELECT tipo, COUNT(*) FROM analitica.eventos WHERE DATE(evento_ts) = "2026-12-01" GROUP BY tipo'

# Falla la consulta si superaría 50 GB facturados
bq query --use_legacy_sql=false --maximum_bytes_billed=53687091200 \\
  'SELECT ...'`,
        },
        {
          type: "list",
          items: [
            "Fija **cuotas personalizadas** de bytes consultados por día y por usuario o proyecto.",
            "Consulta `INFORMATION_SCHEMA.JOBS` para encontrar las consultas más caras y quién las lanza.",
            "Usa **vistas materializadas** para agregaciones que se repiten y **BI Engine** para paneles interactivos.",
            "Para ingesta continua usa la **Storage Write API**; para cargas por lotes desde Cloud Storage, los trabajos de carga son gratuitos.",
          ],
        },
        { type: "h2", text: "Seguridad y gobierno de datos" },
        {
          type: "p",
          text: "Concede `roles/bigquery.dataViewer` a nivel de dataset o tabla, y `roles/bigquery.jobUser` en el proyecto donde se ejecutan las consultas (quien paga). Para datos sensibles usa **seguridad a nivel de fila** (políticas de acceso por fila) y **seguridad a nivel de columna** con *policy tags* de Dataplex, o **enmascaramiento dinámico de datos** para mostrar valores ofuscados a quien no deba verlos. Las **vistas autorizadas** permiten compartir un subconjunto de datos sin dar acceso a la tabla original.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE ROW ACCESS POLICY solo_mi_pais
ON analitica.eventos
GRANT TO ('group:analistas-mx@ejemplo.com')
FILTER USING (pais = 'MX');`,
        },
        {
          type: "p",
          text: "Recuerda también el **viaje en el tiempo** (*time travel*): durante una ventana configurable de hasta 7 días puedes consultar una tabla tal como estaba con `FOR SYSTEM_TIME AS OF`, o restaurarla tras un `DELETE` equivocado. Los **snapshots de tabla** conservan copias baratas a largo plazo, y la replicación entre regiones de datasets protege frente a la pérdida de una región.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "BigQuery también ejecuta ML con `CREATE MODEL`, consulta datos externos en Cloud Storage con tablas **BigLake** en formato Iceberg o Parquet y se integra con Looker. Antes de mover datos a otro sistema para analizarlos, comprueba si puedes hacerlo donde ya están.",
        },
      ],
      keyTakeaways: [
        "BigQuery separa almacenamiento y cómputo; bajo demanda pagas por bytes procesados.",
        "Particiona por fecha, agrupa por columnas de filtro frecuentes y exige filtro de partición.",
        "Usa `--dry_run`, `maximum_bytes_billed` y cuotas para evitar sorpresas en la factura.",
        "Protege datos con IAM por dataset, seguridad por fila y columna, y vistas autorizadas.",
      ],
    },
    {
      slug: "gcp-pub-sub-mensajeria-y-eventos",
      title: "Pub/Sub: mensajería asíncrona, entrega, orden y dead-letter",
      summary:
        "Diseña sistemas desacoplados con Pub/Sub: temas y suscripciones pull, push y export, ack deadlines, reintentos, orden, dead-letter y exactly-once.",
      skillId: "gcp",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "**Pub/Sub** es el servicio de mensajería global de Google Cloud. Los publicadores envían mensajes a un **tema** y cada **suscripción** recibe una copia de cada mensaje, de modo que varios sistemas pueden reaccionar al mismo evento de forma independiente. Escala automáticamente a millones de mensajes por segundo sin particiones que gestionar, y es la columna vertebral de muchas arquitecturas orientadas a eventos en GCP.",
        },
        { type: "h2", text: "Tipos de suscripción" },
        {
          type: "list",
          items: [
            "**Pull:** tu proceso pide mensajes (normalmente con *streaming pull* desde las librerías cliente). Ideal para workers en GKE, Compute Engine o worker pools de Cloud Run.",
            "**Push:** Pub/Sub hace un POST HTTPS a tu endpoint, por ejemplo un servicio de Cloud Run, con un token OIDC de una cuenta de servicio para autenticarse.",
            "**Export:** escribe mensajes directamente en **BigQuery** o **Cloud Storage** sin código intermedio.",
          ],
        },
        { type: "h2", text: "Ciclo de vida de un mensaje" },
        {
          type: "p",
          text: "Cuando un suscriptor recibe un mensaje, tiene un **ack deadline** (10 segundos por defecto, hasta 600) para confirmarlo con `ack`. Si no lo hace, o responde con `nack`, Pub/Sub lo reenvía. Las librerías cliente extienden el plazo automáticamente mientras procesas. La entrega es **al menos una vez**: un mensaje puede llegar duplicado, por ejemplo si tu `ack` se pierde. Los mensajes sin confirmar se retienen 7 días por defecto.",
        },
        {
          type: "code",
          lang: "bash",
          code: `gcloud pubsub topics create pedidos-creados \\
  --message-retention-duration=7d \\
  --topic-encryption-key=projects/pedidos-prod-4821/locations/us-central1/keyRings/kr-datos/cryptoKeys/key-pubsub

gcloud pubsub topics create pedidos-creados-dlq
gcloud pubsub subscriptions create facturacion-pedidos \\
  --topic=pedidos-creados \\
  --ack-deadline=60 \\
  --min-retry-delay=10s --max-retry-delay=600s \\
  --dead-letter-topic=pedidos-creados-dlq --max-delivery-attempts=5 \\
  --enable-message-ordering \\
  --enable-exactly-once-delivery`,
          caption: "Reintentos con backoff, cola de mensajes fallidos tras 5 intentos, orden por clave y exactly-once.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Para que la dead-letter funcione, el agente de servicio de Pub/Sub (`service-<número>@gcp-sa-pubsub.iam.gserviceaccount.com`) necesita `roles/pubsub.publisher` en el tema DLQ y `roles/pubsub.subscriber` en la suscripción original. Sin esos permisos los mensajes fallidos se siguen reintentando en silencio.",
        },
        { type: "h2", text: "Orden y exactly-once" },
        {
          type: "p",
          text: "Por defecto Pub/Sub no garantiza orden. Si publicas con una **clave de ordenación** (`orderingKey: pedidoId`) en una suscripción con orden habilitado, los mensajes con la misma clave se entregan en el orden de publicación dentro de una región, sin perder paralelismo entre claves distintas. El orden cuesta algo de throughput y, si un mensaje falla, bloquea los siguientes de su clave hasta resolverse.",
        },
        {
          type: "p",
          text: "La **entrega exactamente una vez** (solo en suscripciones pull, dentro de una región) garantiza que un mensaje confirmado con éxito no se vuelva a entregar. Aun así, tu efecto secundario externo (un cobro, un correo) puede ocurrir dos veces si el proceso muere entre ejecutarlo y confirmar. La idempotencia de negocio sigue siendo tu responsabilidad.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { PubSub, Message } from "@google-cloud/pubsub";

const pubsub = new PubSub();

export async function publicarPedido(pedido: { id: string; total: number }) {
  const topic = pubsub.topic("pedidos-creados", { messageOrdering: true });
  return topic.publishMessage({
    json: pedido,
    orderingKey: pedido.id,
    attributes: { tipo: "pedido.creado", version: "1" },
  });
}

const sub = pubsub.subscription("facturacion-pedidos", { flowControl: { maxMessages: 50 } });
sub.on("message", async (msg: Message) => {
  try {
    const pedido = JSON.parse(msg.data.toString());
    await facturarSiNoExiste(pedido.id, pedido.total); // idempotente por id
    await msg.ackWithResponse();                       // confirma con exactly-once
  } catch (err) {
    msg.nack(); // se reintenta con backoff y, tras 5 intentos, va a la DLQ
  }
});

declare function facturarSiNoExiste(id: string, total: number): Promise<void>;`,
        },
        { type: "h2", text: "Buenas prácticas" },
        {
          type: "list",
          items: [
            "Define un **esquema** (Avro o Protocol Buffers) en el tema para rechazar mensajes mal formados en la publicación.",
            "Usa **filtros** en las suscripciones (`attributes.tipo = \"pedido.creado\"`) para no pagar por mensajes que descartarías.",
            "Monitoriza `subscription/oldest_unacked_message_age` y `num_undelivered_messages`: son tus señales de que los consumidores no dan abasto.",
            "Para reprocesar, usa **snapshots** y `seek` a una marca de tiempo dentro de la retención.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si necesitas streaming con particiones y offsets al estilo Kafka, **Google Cloud Managed Service for Apache Kafka** es la opción gestionada. Pub/Sub es más simple de operar cuando no necesitas compatibilidad con Kafka.",
        },
      ],
      keyTakeaways: [
        "Un tema distribuye cada mensaje a todas sus suscripciones: pull, push o export.",
        "La entrega es al menos una vez; usa ack deadlines, reintentos con backoff y dead-letter topics.",
        "Las claves de ordenación dan orden por entidad; exactly-once evita reentregas tras un ack exitoso.",
        "Aun con exactly-once, los efectos externos deben ser idempotentes.",
      ],
    },
    {
      slug: "gcp-observabilidad-cloud-logging-y-monitoring",
      title: "Observabilidad en Google Cloud: Cloud Logging, Monitoring y Trace",
      summary:
        "Escribe logs estructurados, enrútalos con sinks, crea métricas basadas en logs, SLOs y alertas, e instrumenta con OpenTelemetry y Cloud Trace.",
      skillId: "gcp",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Google Cloud Observability agrupa **Cloud Logging**, **Cloud Monitoring**, **Cloud Trace** y **Error Reporting**. Muchos servicios (Cloud Run, GKE, Cloud Functions) envían sus logs y métricas automáticamente, así que el trabajo real está en producir buena telemetría, enrutarla con criterio y alertar por lo que importa.",
        },
        { type: "h2", text: "Logs estructurados" },
        {
          type: "p",
          text: "En Cloud Run y GKE, cualquier línea JSON que escribas en stdout se ingiere como **log estructurado**. Campos especiales como `severity`, `message`, `logging.googleapis.com/trace` y `httpRequest` se mapean a la entrada de log, lo que permite filtrar por severidad y correlacionar logs con trazas.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `const PROJECT = process.env.GOOGLE_CLOUD_PROJECT;

export function log(severity: "INFO" | "WARNING" | "ERROR", message: string, traceHeader?: string, extra: object = {}) {
  const [traceId] = (traceHeader ?? "").split("/");
  console.log(JSON.stringify({
    severity,
    message,
    ...(traceId && { "logging.googleapis.com/trace": \`projects/\${PROJECT}/traces/\${traceId}\` }),
    ...extra,
  }));
}

// log("ERROR", "Cobro rechazado", req.header("X-Cloud-Trace-Context"), { pedidoId: "ped-981" });`,
        },
        {
          type: "code",
          lang: "text",
          code: `resource.type="cloud_run_revision"
resource.labels.service_name="api-pedidos"
severity>=ERROR
jsonPayload.pedidoId="ped-981"
timestamp>="2026-12-14T00:00:00Z"`,
          caption: "Lenguaje de consulta de Logging: cada línea es una condición unida con AND.",
        },
        { type: "h2", text: "Router de logs, sinks y retención" },
        {
          type: "p",
          text: "Cada entrada pasa por el **Log Router**, que la envía a destinos según **sinks**: buckets de logs (`_Default` con 30 días de retención, `_Required` con auditoría de administración durante 400 días), BigQuery, Cloud Storage o Pub/Sub. Puedes crear **sinks agregados** a nivel de organización para centralizar la auditoría de todos los proyectos, y **filtros de exclusión** para no pagar la ingesta de logs ruidosos.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Centraliza los logs de auditoría de toda la organización en un proyecto de seguridad
gcloud logging sinks create auditoria-central \\
  logging.googleapis.com/projects/seguridad-logs/locations/global/buckets/auditoria \\
  --organization=123456789012 --include-children \\
  --log-filter='logName:"cloudaudit.googleapis.com"'

# Excluye los health checks exitosos del bucket predeterminado
gcloud logging sinks update _Default --project=pedidos-prod-4821 \\
  --add-exclusion=name=health-ok,filter='httpRequest.requestUrl:"/healthz" AND httpRequest.status=200'`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Los **registros de auditoría de actividad de administración** están siempre activos y son gratuitos. Los de **acceso a datos** (quién leyó qué objeto o tabla) están desactivados por defecto para la mayoría de servicios: actívalos en los recursos sensibles, sabiendo que generan volumen.",
        },
        { type: "h2", text: "Métricas, SLOs y alertas" },
        {
          type: "list",
          items: [
            "Cloud Monitoring recoge métricas de sistema de cada servicio y acepta métricas propias vía OpenTelemetry o Managed Service for Prometheus (PromQL).",
            "Las **métricas basadas en logs** convierten patrones de log en series temporales, por ejemplo, cobros rechazados por minuto.",
            "Define **SLOs** sobre servicios de Cloud Run, GKE o métricas propias (disponibilidad 99,9 % en 28 días) y alerta por **tasa de consumo del presupuesto de error** (*burn rate*), no por cada pico.",
            "Las **uptime checks** prueban tus endpoints desde varias regiones del mundo.",
            "Envía las alertas a canales de notificación (correo, PagerDuty, Slack, Pub/Sub) con documentación del runbook en la propia política.",
          ],
        },
        { type: "h2", text: "Trazas distribuidas" },
        {
          type: "p",
          text: "**Cloud Trace** muestra el recorrido de una petición entre servicios con la latencia de cada tramo. Instrumenta con **OpenTelemetry** y exporta mediante el exportador de Google Cloud o el endpoint OTLP de Telemetry API; Cloud Run y los balanceadores propagan el contexto de traza. Junto con los logs correlacionados por `trace`, pasas de \"la API está lenta\" a \"la consulta de inventario tarda 2 segundos para este cliente\" en minutos.",
        },
        {
          type: "p",
          text: "**Error Reporting** agrupa automáticamente las excepciones de tus logs por firma de pila, cuenta ocurrencias y te avisa cuando aparece un error nuevo tras un despliegue. Para cargas en GKE, **Managed Service for Prometheus** recoge métricas con la misma sintaxis de Prometheus que ya conoces y las consultas con PromQL desde Cloud Monitoring o Grafana, sin operar servidores de Prometheus ni preocuparte por la retención. Así, métricas de infraestructura, de aplicación y de negocio conviven en los mismos paneles y políticas de alerta.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cloud Logging se cobra por GiB ingerido más allá del tramo gratuito mensual. Un log de nivel debug en un servicio con mucho tráfico puede costar más que el propio servicio. Revisa el volumen por log en la página de almacenamiento de logs y excluye o muestrea lo que no aporta.",
        },
      ],
      keyTakeaways: [
        "Escribe logs JSON con `severity` y el campo de traza para filtrar y correlacionar.",
        "El Log Router y los sinks centralizan, retienen y excluyen logs; agrégalos a nivel de organización.",
        "Alerta por SLOs y burn rate en lugar de umbrales sueltos.",
        "Instrumenta con OpenTelemetry y vigila el costo de ingesta de logs.",
      ],
    },

    // ───────────────────────────── En producción ─────────────────────────────
    {
      slug: "gcp-seguridad-secret-manager-kms-y-security-command-center",
      title: "Seguridad en producción: Secret Manager, Cloud KMS, CMEK y Security Command Center",
      summary:
        "Gestiona secretos con Secret Manager, cifra con claves propias en Cloud KMS y prioriza riesgos con políticas de organización y Security Command Center.",
      skillId: "gcp",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "La seguridad en la nube es **responsabilidad compartida**: Google protege la infraestructura, y tú, las identidades, configuraciones, datos y código. En producción necesitas tres capacidades: guardar secretos sin esparcirlos, controlar las claves de cifrado de tus datos y detectar configuraciones peligrosas antes que un atacante.",
        },
        { type: "h2", text: "Secret Manager" },
        {
          type: "p",
          text: "**Secret Manager** almacena secretos versionados (API keys de terceros, contraseñas que no puedes eliminar, certificados) con IAM por secreto, auditoría de cada acceso, replicación automática o por regiones elegidas y cifrado opcional con CMEK. Las versiones son inmutables: rotar es añadir una versión nueva y deshabilitar la anterior.",
        },
        {
          type: "code",
          lang: "bash",
          code: `printf '%s' "$NUEVA_API_KEY" | gcloud secrets create pasarela-api-key \\
  --replication-policy=user-managed --locations=us-central1,us-east1 \\
  --data-file=-

# Solo la cuenta de servicio de la API puede leer ESTE secreto
gcloud secrets add-iam-policy-binding pasarela-api-key \\
  --member=serviceAccount:sa-api-pedidos@pedidos-prod-4821.iam.gserviceaccount.com \\
  --role=roles/secretmanager.secretAccessor

# Cloud Run lo monta como variable de entorno o como archivo
gcloud run services update api-pedidos \\
  --update-secrets=PASARELA_API_KEY=pasarela-api-key:3,/secrets/cert.pem=cert-mtls:latest`,
          caption: "Fijar la versión (`:3`) hace los despliegues reproducibles; `latest` como variable se resuelve al arrancar cada instancia.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca pases secretos con `--set-env-vars`, en el `Dockerfile`, en `cloudbuild.yaml` ni en Terraform en texto plano: terminan en la configuración de la revisión, en logs de build o en el estado. Usa referencias a Secret Manager y, si un secreto aparece en un repositorio, rótalo de inmediato.",
        },
        { type: "h2", text: "Cloud KMS y CMEK" },
        {
          type: "p",
          text: "Todo dato en Google Cloud se cifra en reposo por defecto con claves gestionadas por Google. Con **claves de cifrado gestionadas por el cliente (CMEK)**, el servicio (Cloud Storage, BigQuery, Cloud SQL, Pub/Sub, discos) cifra tus datos con una clave de **Cloud KMS** que tú controlas: puedes rotarla, auditar su uso y deshabilitarla para dejar los datos inaccesibles. Las claves se organizan en **keyrings** por ubicación, y la ubicación de la clave debe ser compatible con la del recurso (un bucket en `us-central1` necesita una clave en `us-central1`).",
        },
        {
          type: "code",
          lang: "bash",
          code: `gcloud kms keyrings create kr-datos --location=us-central1
gcloud kms keys create key-facturas --keyring=kr-datos --location=us-central1 \\
  --purpose=encryption --rotation-period=90d \\
  --next-rotation-time=2027-01-01T00:00:00Z --protection-level=hsm

# El agente de servicio de Cloud Storage necesita usar la clave
gcloud storage service-agent --project=pedidos-prod-4821 \\
  --authorize-cmek=projects/pedidos-prod-4821/locations/us-central1/keyRings/kr-datos/cryptoKeys/key-facturas`,
        },
        {
          type: "list",
          items: [
            "Separa funciones: quien administra claves (`roles/cloudkms.admin`) no debería poder usarlas para descifrar datos (`roles/cloudkms.cryptoKeyEncrypterDecrypter`).",
            "Las versiones de clave destruidas pasan por un periodo programado de destrucción (30 días por defecto) para evitar pérdidas accidentales.",
            "**Cloud HSM** guarda las claves en HSMs validados FIPS 140-2 nivel 3; **Cloud External Key Manager** las mantiene fuera de Google.",
            "La política de organización `gcp.restrictNonCmekServices` obliga a usar CMEK en los servicios que elijas.",
          ],
        },
        { type: "h2", text: "Políticas de organización: guardarraíles" },
        {
          type: "p",
          text: "Las **políticas de organización** restringen configuraciones en toda la jerarquía, independientemente de los permisos de IAM. Algunas imprescindibles: `iam.allowedPolicyMemberDomains` (solo identidades de tu dominio), `iam.disableServiceAccountKeyCreation`, `storage.publicAccessPrevention`, `storage.uniformBucketLevelAccess`, `compute.vmExternalIpAccess` (prohíbe IPs públicas en VMs), `gcp.resourceLocations` (regiones permitidas) y `sql.restrictPublicIp`. Usa el modo de simulación (*dry run*) antes de forzarlas.",
        },
        {
          type: "p",
          text: "Para cargas especialmente sensibles añade capas: **VPC Service Controls** crea perímetros que impiden exfiltrar datos de BigQuery o Cloud Storage aunque alguien robe credenciales válidas; **Binary Authorization** solo admite en GKE y Cloud Run imágenes firmadas por tu pipeline; y **Assured Workloads** aplica controles de residencia y personal de soporte para marcos regulatorios como FedRAMP o la soberanía de datos en la Unión Europea.",
        },
        { type: "h2", text: "Security Command Center" },
        {
          type: "p",
          text: "**Security Command Center (SCC)** es la consola central de riesgos: inventario de activos, detección de configuraciones erróneas (Security Health Analytics: buckets públicos, firewall abierto, claves de cuenta de servicio antiguas), detección de amenazas (Event Threat Detection sobre logs, Container Threat Detection en GKE), escaneo de vulnerabilidades web y, en el nivel Premium o Enterprise, simulación de rutas de ataque y cumplimiento frente a estándares como CIS o PCI DSS. Exporta los hallazgos a Pub/Sub para integrarlos con tu SIEM o tu sistema de tickets.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Prioriza hallazgos por **exposición**: un bucket público con datos personales o una VM con IP pública y una vulnerabilidad crítica valen más que cien avisos de bajo impacto en recursos internos. Las puntuaciones de exposición a ataques de SCC te ayudan a ordenarlos.",
        },
      ],
      keyTakeaways: [
        "Secret Manager guarda secretos versionados con IAM por secreto; nunca los pases en texto plano.",
        "CMEK con Cloud KMS te da control sobre las claves; la clave debe estar en la ubicación del recurso.",
        "Las políticas de organización son guardarraíles que aplican aunque IAM lo permita.",
        "Security Command Center centraliza configuraciones erróneas, amenazas y vulnerabilidades priorizadas.",
      ],
    },
    {
      slug: "gcp-costos-iac-y-despliegue-en-produccion",
      title: "Producción en Google Cloud: costos, infraestructura como código y despliegue continuo",
      summary:
        "Controla el gasto con presupuestos, etiquetas y descuentos; gestiona infraestructura como código y despliega con Cloud Build y Cloud Deploy.",
      skillId: "gcp",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Llevar un sistema a producción en Google Cloud no termina con un `gcloud run deploy` exitoso. Necesitas que la infraestructura sea reproducible, que cada cambio llegue a producción por un camino automatizado y auditable, y que la factura no te dé sustos. Esta lección une esas tres piezas.",
        },
        { type: "h2", text: "Visibilidad y control de costos" },
        {
          type: "list",
          items: [
            "**Exporta la facturación a BigQuery** desde el primer día: es la única forma de analizar costos por proyecto, servicio, SKU y etiqueta con detalle.",
            "Crea **presupuestos** con alertas al 50 %, 90 % y 100 % del gasto real y previsto. Un presupuesto no detiene el gasto; para eso conecta su notificación de Pub/Sub a una función que actúe.",
            "Exige **labels** (`equipo`, `entorno`, `app`) en todos los recursos para atribuir costos.",
            "Revisa el **Recommender**: VMs infrautilizadas, discos sin usar, IPs reservadas sin asignar, compromisos recomendados.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `gcloud billing budgets create --billing-account=0X0X0X-0X0X0X-0X0X0X \\
  --display-name="pedidos-prod mensual" --budget-amount=2500USD \\
  --filter-projects=projects/pedidos-prod-4821 \\
  --threshold-rule=percent=0.5 --threshold-rule=percent=0.9 \\
  --threshold-rule=percent=1.0,basis=forecasted-spend \\
  --notifications-rule-pubsub-topic=projects/pedidos-prod-4821/topics/alertas-costo`,
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Costo neto del mes por servicio y equipo, desde la exportación de facturación
SELECT
  service.description AS servicio,
  (SELECT value FROM UNNEST(labels) WHERE key = 'equipo') AS equipo,
  ROUND(SUM(cost) + SUM(IFNULL((SELECT SUM(c.amount) FROM UNNEST(credits) c), 0)), 2) AS costo_neto
FROM \`facturacion.gcp_billing_export_v1_XXXXXX\`
WHERE invoice.month = '202612'
GROUP BY servicio, equipo
ORDER BY costo_neto DESC;`,
        },
        { type: "h2", text: "Palancas de ahorro" },
        {
          type: "list",
          items: [
            "**Descuentos por compromiso (CUD):** basados en recursos (vCPU y memoria de Compute Engine) o en gasto (flexibles, aplican a Cloud Run, GKE, Cloud SQL y más), a 1 o 3 años.",
            "**Spot VMs** para lotes; **Autopilot** y Cloud Run para no pagar nodos ociosos; escalado a cero en entornos de desarrollo.",
            "Clases de almacenamiento frías y ciclo de vida en Cloud Storage; particionado en BigQuery.",
            "Cuida la **transferencia de red**: la salida a internet y entre regiones se cobra; la entrada es gratuita. Coloca juntos los servicios que conversan.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las APIs con facturación por uso (Maps, Vertex AI, BigQuery bajo demanda) pueden generar miles de dólares en horas si una clave se filtra o un bucle se descontrola. Fija **cuotas** por API y por usuario, además de los presupuestos.",
        },
        { type: "h2", text: "Infraestructura como código" },
        {
          type: "p",
          text: "**Terraform** con el proveedor `google` es el estándar de facto en GCP, con estado remoto en un bucket de Cloud Storage con versionado. **Infrastructure Manager** ejecuta Terraform como servicio gestionado. **Config Connector** gestiona recursos de GCP como objetos de Kubernetes. **Deployment Manager** es la herramienta histórica basada en YAML y plantillas Jinja o Python, y Google la está retirando en favor de Infrastructure Manager: no empieces proyectos nuevos con ella. Sea cual sea la herramienta, revisa el plan en cada pull request y aplica desde el pipeline con una identidad federada.",
        },
        {
          type: "code",
          lang: "hcl",
          code: `terraform {
  backend "gcs" {
    bucket = "pedidos-tfstate-prod"
    prefix = "infra/api"
  }
}

resource "google_cloud_run_v2_service" "api" {
  name     = "api-pedidos"
  location = "us-central1"
  ingress  = "INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER"

  template {
    service_account = google_service_account.api.email
    scaling {
      min_instance_count = 1
      max_instance_count = 20
    }
    containers {
      image = "us-central1-docker.pkg.dev/pedidos-prod-4821/apps/api-pedidos:1.4.2"
    }
  }
}`,
          caption: "Estado remoto en un bucket versionado y un servicio de Cloud Run declarado con límites de escalado.",
        },
        { type: "h2", text: "CI/CD: Cloud Build, Artifact Registry y Cloud Deploy" },
        {
          type: "p",
          text: "**Cloud Build** ejecuta pasos en contenedores definidos en `cloudbuild.yaml`, disparados por pushes o pull requests. Publica imágenes en **Artifact Registry**, que además escanea vulnerabilidades. **Cloud Deploy** gestiona la promoción entre entornos (dev, staging, prod) con aprobaciones, canary y rollback para Cloud Run y GKE.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `steps:
  - id: tests
    name: node:22
    entrypoint: npm
    args: ["ci"]
  - id: build
    name: gcr.io/cloud-builders/docker
    args: ["build", "-t", "us-central1-docker.pkg.dev/$PROJECT_ID/apps/api-pedidos:$SHORT_SHA", "."]
  - id: deploy
    name: gcr.io/google.com/cloudsdktool/cloud-sdk:slim
    entrypoint: gcloud
    args:
      - run
      - deploy
      - api-pedidos
      - --image=us-central1-docker.pkg.dev/$PROJECT_ID/apps/api-pedidos:$SHORT_SHA
      - --region=us-central1
      - --service-account=sa-api-pedidos@$PROJECT_ID.iam.gserviceaccount.com
      - --no-allow-unauthenticated
images:
  - us-central1-docker.pkg.dev/$PROJECT_ID/apps/api-pedidos:$SHORT_SHA
serviceAccount: projects/$PROJECT_ID/serviceAccounts/sa-cloudbuild-deploy@$PROJECT_ID.iam.gserviceaccount.com
options:
  logging: CLOUD_LOGGING_ONLY`,
          caption: "Imagen etiquetada con el commit, despliegue con identidad propia y una cuenta de servicio de build con mínimos permisos.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "La cuenta de servicio del build necesita `roles/run.developer` en el servicio, `roles/artifactregistry.writer` en el repositorio y `roles/iam.serviceAccountUser` solo sobre la cuenta de servicio de runtime que despliega. Nada de `roles/editor`.",
        },
      ],
      keyTakeaways: [
        "Exporta la facturación a BigQuery, exige labels y crea presupuestos con alertas.",
        "Ahorra con CUD, Spot, Autopilot, escalado a cero, ciclo de vida y cuidando la transferencia de red.",
        "Gestiona la infraestructura con Terraform o Infrastructure Manager; Deployment Manager está en retirada.",
        "Despliega con Cloud Build, Artifact Registry y Cloud Deploy usando cuentas de servicio de mínimo privilegio.",
      ],
    },
  ],
};

export default track;
