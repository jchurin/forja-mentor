import type { Lesson } from "../../types";

/** Google Cloud desde cero (formato guiado): acceso a Cloud Storage, redes y dónde corre tu app. Ver docs/curriculum/gcp.md. */
const lessons: Lesson[] = [
  {
    slug: "gcp-cloud-storage-acceso-seguro-y-urls-firmadas",
    title: "Buckets privados y URLs firmadas",
    summary: "Mantén tus buckets privados con acceso uniforme y prevención de acceso público, elige el rol justo y comparte archivos puntuales con URLs firmadas.",
    skillId: "gcp",
    level: "principiante",
    minutes: 8,
    module: "Guardar archivos: Cloud Storage",
    objective: "mantener un bucket privado y dar acceso temporal a un archivo con una URL firmada.",
    blocks: [
      {
        type: "p",
        text: "Un día alguien avisa en redes sociales que puede descargar los comprobantes de pago de cualquier cliente de la app de delivery. Un compañero, para probar algo rápido, le había dado lectura a `allUsers` en el bucket. Pasa en empresas grandes todo el tiempo, y se evita con dos configuraciones.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una caja de seguridad de un banco. Está cerrada por defecto, solo abren quienes figuran en la lista y, si necesitas que alguien retire un sobre, le das una autorización por escrito válida por unas horas. Nunca dejas la caja abierta «un ratito».",
      },
      { type: "h2", text: "Dos interruptores que siempre van encendidos" },
      {
        type: "term",
        term: "Acceso uniforme a nivel de bucket",
        definition: "una opción que apaga los permisos sueltos por archivo (las ACL) y deja que solo IAM decida quién entra. Un único lugar para revisar.",
      },
      {
        type: "term",
        term: "Prevención de acceso público",
        definition: "una opción que impide darle acceso a `allUsers` o `allAuthenticatedUsers` en el bucket, aunque alguien lo intente.",
      },
      {
        type: "code",
        lang: "bash",
        code: `gcloud storage buckets update gs://pedidos-prod-4821-comprobantes \\
  --uniform-bucket-level-access \\
  --public-access-prevention

# La API puede subir comprobantes, pero no leerlos ni borrarlos
gcloud storage buckets add-iam-policy-binding gs://pedidos-prod-4821-comprobantes \\
  --member=serviceAccount:sa-api-pedidos@pedidos-prod-4821.iam.gserviceaccount.com \\
  --role=roles/storage.objectCreator`,
        caption: "Los dos interruptores y un rol dado sobre el bucket, no sobre todo el proyecto.",
      },
      {
        type: "p",
        text: "Con la prevención de acceso público activa, el error de tu compañero ni siquiera se hubiera podido cometer: Google rechaza el cambio. En una organización puedes forzarla en todos los proyectos con una política de organización, que verás al final de la ruta.",
      },
      {
        type: "check",
        question: "El bucket tiene prevención de acceso público activada. Un desarrollador ejecuta un comando para dar `roles/storage.objectViewer` a `allUsers`. ¿Qué pasa?",
        options: [
          "Funciona, porque el desarrollador tiene permisos de administrador.",
          "Google rechaza el cambio: el bucket no admite acceso público.",
          "Funciona, pero solo para archivos nuevos.",
        ],
        answer: 1,
        explanation: "La prevención de acceso público es un candado sobre la configuración: no importa quién lo intente, el bucket no puede volverse público mientras esté activa.",
      },
      { type: "h2", text: "El rol justo para cada tarea" },
      {
        type: "compare",
        caption: "Roles de Cloud Storage más usados, de menor a mayor poder",
        columns: ["Qué permite", "Ejemplo de uso"],
        rows: [
          { label: "`storage.objectViewer`", values: ["Leer y listar objetos", "Soporte que revisa comprobantes"] },
          { label: "`storage.objectCreator`", values: ["Subir objetos, sin leer ni borrar", "La API que guarda comprobantes"] },
          { label: "`storage.objectUser`", values: ["Leer, subir y borrar objetos", "Un proceso que reorganiza archivos"] },
          { label: "`storage.admin`", values: ["Todo, incluso cambiar permisos", "Solo el equipo de plataforma"] },
        ],
      },
      {
        type: "check",
        question: "La API sube un comprobante y después tiene que mostrarlo al mismo cliente. Con `roles/storage.objectCreator`, ¿alcanza?",
        options: [
          "Sí, porque quien sube un archivo siempre puede leerlo, aunque su rol solo permita crear.",
          "No: `objectCreator` solo sube. También necesita leer, por ejemplo con `objectViewer`, o una URL firmada.",
          "Sí, si el bucket es público o si el cliente tiene la URL directa del objeto.",
        ],
        answer: 1,
        explanation: "Cada rol hace exactamente lo que dice. Para leer necesita un rol de lectura, o puede entregarle al cliente una URL firmada para ese archivo puntual.",
      },
      { type: "h2", text: "URLs firmadas: acceso temporal a un archivo" },
      {
        type: "term",
        term: "URL firmada",
        definition: "un enlace a un objeto concreto que incluye una firma y una fecha de vencimiento. Quien lo tenga puede leer (o subir) ese archivo hasta que vence, sin cuenta de Google.",
      },
      {
        type: "code",
        lang: "python",
        code: `from datetime import timedelta
from google.cloud import storage

cliente = storage.Client()  # usa la identidad del entorno (ADC)
blob = cliente.bucket("pedidos-prod-4821-comprobantes").blob("pedido-981.pdf")

url = blob.generate_signed_url(
    version="v4",
    expiration=timedelta(minutes=15),  # vence en 15 minutos
    method="GET",
)
# La app le devuelve esta URL al navegador del cliente`,
      },
      {
        type: "p",
        text: "El código pide al bucket el objeto `pedido-981.pdf` y genera un enlace de lectura (`GET`) que vence en 15 minutos. Con `method=\"PUT\"` el navegador podría **subir** un archivo directo al bucket, sin pasar por tu servidor. El bucket sigue privado: el enlace abre solo ese archivo, solo por ese rato.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Desde Cloud Run no hay clave privada para firmar, y está bien que no la haya. La librería firma pidiéndole a la API de IAM que lo haga, y para eso la cuenta de servicio necesita `roles/iam.serviceAccountTokenCreator` sobre sí misma.",
      },
      {
        type: "try",
        prompt: "Los restaurantes descargan un reporte mensual en PDF desde su panel. ¿Harías público el bucket de reportes, darías a cada restaurante un rol de IAM o usarías URLs firmadas? ¿Por qué?",
        answer: "URLs firmadas. Hacerlo público expone los reportes de todos. Los restaurantes no tienen cuentas de IAM en tu proyecto, y manejar miles de bindings sería inmanejable. Tu app verifica que el restaurante tiene sesión y le entrega una URL firmada de corta duración solo para su reporte.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: firmar URLs que duran días «para que no fallen». Una URL firmada es como una contraseña: si se reenvía o queda en un log, cualquiera la usa hasta que vence. Mantenlas cortas, de minutos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus archivos están seguros. Ahora pasamos a cómo se conectan tus servidores entre sí y con internet: la red privada de Google Cloud, que tiene una particularidad que sorprende a quien viene de otras nubes.",
      },
    ],
    keyTakeaways: [
      "Activa siempre el acceso uniforme y la prevención de acceso público en tus buckets.",
      "Da el rol de Storage más chico que cubra la tarea, sobre el bucket concreto.",
      "Una URL firmada da acceso temporal a un solo objeto sin abrir el bucket.",
      "Las URLs firmadas son como contraseñas: que duren minutos, no días.",
    ],
  },

  // ───────────────────────────── Redes ─────────────────────────────
  {
    slug: "gcp-vpc-global-y-subredes",
    title: "VPC: una red global con subredes regionales",
    summary: "Diseña tu red privada en Google Cloud: VPC global en modo personalizado, subredes por región, Cloud NAT para salir a internet y acceso privado a las APIs.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 8,
    module: "Redes",
    objective: "diseñar una VPC en modo personalizado con subredes, salida por Cloud NAT y acceso privado a las APIs de Google.",
    blocks: [
      {
        type: "p",
        text: "Tu base de datos y tus servidores internos no deberían ser visibles desde internet. Pero tienen que hablar entre sí, y a veces salir a internet para, por ejemplo, llamar a la pasarela de pagos. ¿Cómo armas una red donde todo eso pase sin dejar puertas abiertas?",
      },
      {
        type: "term",
        term: "VPC (nube privada virtual)",
        definition: "tu red privada dentro de Google Cloud: los recursos conectados a ella se hablan por direcciones IP internas que no existen en internet.",
      },
      {
        type: "term",
        term: "Subred",
        definition: "un tramo de direcciones IP de la VPC, como `10.10.0.0/20`, que vive en una región concreta. Cada máquina recibe una IP de la subred donde está.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la red interna de teléfonos de una empresa con sucursales en varios países. Marcas un interno de cuatro cifras y suena en otra oficina, sin pasar por la red pública. La VPC es esa central; cada subred, el rango de internos de una sucursal.",
      },
      { type: "h2", text: "Lo distinto de Google Cloud: la VPC es global" },
      {
        type: "p",
        text: "En otras nubes cada red vive en una región. En Google Cloud **una VPC es global**: puede tener una subred en São Paulo y otra en Querétaro, y sus máquinas se hablan por IP privada a través de la red de Google, sin túneles extra. Las subredes, en cambio, son regionales.",
      },
      {
        type: "diagram",
        caption: "Una sola VPC global contiene subredes en regiones distintas que se comunican por IP privada.",
        layout: "nested",
        root: {
          label: "VPC vpc-pedidos",
          sub: "global",
          children: [
            { label: "Subred snet-sp", sub: "southamerica-east1 · 10.10.0.0/20", highlight: true, children: [{ label: "API" }, { label: "Base de datos" }] },
            { label: "Subred snet-mx", sub: "northamerica-south1 · 10.20.0.0/20", highlight: true, children: [{ label: "Worker" }] },
          ],
        },
      },
      {
        type: "p",
        text: "Al crear una VPC eliges entre **modo automático**, que crea una subred en cada región con rangos fijos, y **modo personalizado**, donde creas solo las subredes que necesitas con los rangos que elijas. Usa siempre el personalizado: los rangos automáticos chocan con otras redes cuando quieres conectarlas.",
      },
      {
        type: "check",
        question: "Tu API está en una subred de São Paulo y el worker en una subred de Querétaro, ambas en la misma VPC. ¿Qué necesitas para que se hablen por IP privada?",
        options: [
          "Una VPN entre las dos regiones, porque cada subred vive aislada en la suya.",
          "Nada especial: la VPC es global y sus subredes se comunican (si el firewall lo permite).",
          "Darles IP pública a las dos máquinas y abrir el firewall entre esas direcciones.",
        ],
        answer: 1,
        explanation: "Ese es el beneficio de la VPC global: las subredes de distintas regiones ya están conectadas por la red de Google. Solo falta que las reglas de firewall dejen pasar ese tráfico, como verás en la próxima lección.",
      },
      { type: "h2", text: "Salir a internet sin estar en internet" },
      {
        type: "term",
        term: "Cloud NAT",
        definition: "un servicio que deja que las máquinas sin IP pública salgan a internet (para descargar algo o llamar a una API externa) sin que nadie de afuera pueda iniciar una conexión hacia ellas.",
      },
      {
        type: "code",
        lang: "bash",
        code: `gcloud compute networks create vpc-pedidos --subnet-mode=custom

gcloud compute networks subnets create snet-sp \\
  --network=vpc-pedidos --region=southamerica-east1 \\
  --range=10.10.0.0/20 --enable-private-ip-google-access

# Salida a internet para máquinas sin IP pública
gcloud compute routers create rt-sp --network=vpc-pedidos --region=southamerica-east1
gcloud compute routers nats create nat-sp --router=rt-sp \\
  --region=southamerica-east1 \\
  --auto-allocate-nat-external-ips --nat-all-subnet-ip-ranges`,
      },
      {
        type: "p",
        text: "El primer comando crea la VPC en modo personalizado. El segundo, una subred en São Paulo con **acceso privado a Google** (`--enable-private-ip-google-access`): las máquinas sin IP pública pueden usar Cloud Storage o BigQuery sin salir a internet. Los dos últimos crean un router y le agregan Cloud NAT para el resto de la salida.",
      },
      {
        type: "try",
        prompt: "Tu worker no tiene IP pública. Necesita leer archivos de Cloud Storage y llamar a la API de una pasarela de pagos externa. ¿Qué dos cosas de esta lección configurarías y para qué sirve cada una?",
        answer: "El acceso privado a Google en la subred, para llegar a Cloud Storage sin salir a internet. Y Cloud NAT, para llamar a la pasarela externa. Ninguna de las dos le da una IP pública al worker: nadie de afuera puede iniciarle una conexión.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: planear los rangos sin pensar en el futuro. Si mañana conectas esta VPC con la red de tu oficina o con otra VPC, los rangos no pueden solaparse. Reserva rangos amplios y anótalos en un documento del equipo.",
      },
      {
        type: "check",
        question: "Una VM sin IP pública intenta descargar actualizaciones de internet y falla. La subred tiene acceso privado a Google. ¿Qué falta?",
        options: [
          "Nada: con acceso privado a Google ya puede salir a cualquier sitio; hay que revisar el DNS.",
          "Cloud NAT: el acceso privado a Google solo sirve para las APIs de Google, no para el resto de internet.",
          "Pasar la VPC a modo automático, para que Google cree las rutas de salida a internet.",
        ],
        answer: 1,
        explanation: "El acceso privado a Google abre el camino solo hacia los servicios de Google. Para el resto de internet, una máquina sin IP pública necesita Cloud NAT.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes la red. Falta decidir qué tráfico puede entrar y salir de cada máquina. Eso lo hacen las reglas de firewall, y en Google Cloud tienen un truco muy útil: se pueden aplicar por identidad.",
      },
    ],
    keyTakeaways: [
      "Una VPC es tu red privada; en Google Cloud es global y sus subredes son regionales.",
      "Crea las VPC en modo personalizado y planifica rangos que no se solapen.",
      "El acceso privado a Google deja usar sus APIs sin IP pública.",
      "Cloud NAT da salida a internet sin permitir conexiones entrantes.",
    ],
  },
  {
    slug: "gcp-reglas-de-firewall",
    title: "Reglas de firewall: quién entra y quién sale",
    summary: "Lee y escribe reglas de firewall de VPC: dirección, prioridad, reglas implícitas, objetivos por cuenta de servicio y SSH seguro con Identity-Aware Proxy.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 8,
    module: "Redes",
    objective: "leer y escribir reglas de firewall que dejen pasar solo el tráfico necesario, sin abrir SSH a internet.",
    blocks: [
      {
        type: "p",
        text: "Creas una máquina virtual con IP pública para probar algo y, a los pocos minutos, sus logs muestran cientos de intentos de entrar por SSH desde todo el mundo. Son bots que recorren internet buscando puertos abiertos. Las reglas de firewall deciden si los dejas golpear la puerta.",
      },
      {
        type: "term",
        term: "Regla de firewall",
        definition: "una instrucción de la VPC que permite o bloquea conexiones según su dirección (entrada o salida), el origen, el puerto y las máquinas a las que aplica.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el portero de un edificio con una lista. Por defecto no deja entrar a nadie de afuera, pero deja salir a todos. Cada regla es una línea de la lista: «a los técnicos del ascensor, déjalos pasar al piso 3». Si dos líneas se contradicen, manda la de mayor prioridad.",
      },
      { type: "h2", text: "Cómo decide el firewall" },
      {
        type: "list",
        items: [
          "**Dirección:** `INGRESS` (entrada) o `EGRESS` (salida).",
          "**Prioridad:** un número de 0 a 65535; **el número menor gana**.",
          "**Acción:** `ALLOW` (permitir) o `DENY` (bloquear).",
          "**Objetivo:** a qué máquinas aplica: todas, las que tengan una etiqueta de red o las que usen cierta cuenta de servicio.",
        ],
      },
      {
        type: "p",
        text: "Toda VPC trae dos reglas implícitas con la prioridad más baja: **bloquear toda la entrada** y **permitir toda la salida**. Por eso una máquina nueva no recibe conexiones hasta que agregas una regla que las permita. Las reglas además recuerdan las conexiones: si permites la entrada de un pedido, la respuesta sale sola.",
      },
      {
        type: "check",
        question: "Tienes una regla `ALLOW` al puerto 8080 con prioridad 1000 y una regla `DENY` a todo el tráfico desde `0.0.0.0/0` con prioridad 900. ¿Qué pasa con una conexión al puerto 8080 desde internet?",
        options: [
          "Se permite, porque la regla `ALLOW` es más específica y apunta a ese puerto.",
          "Se bloquea, porque la regla `DENY` tiene número de prioridad menor y gana.",
          "Se permite, porque las reglas `ALLOW` siempre ganan sobre las `DENY`.",
        ],
        answer: 1,
        explanation: "En Google Cloud no gana la regla más específica, sino la de número de prioridad más bajo. 900 es menor que 1000, así que el bloqueo se aplica primero.",
      },
      { type: "h2", text: "Reglas por identidad, no por dirección" },
      {
        type: "p",
        text: "Las IP internas cambian cuando las máquinas se recrean. Por eso Google Cloud permite que una regla apunte a **las máquinas que usan cierta cuenta de servicio**. Es más seguro que una etiqueta de red, que cualquiera con permiso para editar la VM puede ponerle; cambiar la cuenta de servicio, en cambio, exige permisos de IAM.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Solo el balanceador de Google y sus chequeos de salud llegan al backend
gcloud compute firewall-rules create permitir-lb-a-backend \\
  --network=vpc-pedidos --direction=INGRESS --priority=1000 \\
  --action=ALLOW --rules=tcp:8080 \\
  --source-ranges=130.211.0.0/22,35.191.0.0/16 \\
  --target-service-accounts=sa-backend@pedidos-prod-4821.iam.gserviceaccount.com`,
        caption: "Los dos rangos de origen son los que Google documenta para sus balanceadores y chequeos de salud.",
      },
      {
        type: "p",
        text: "Se lee: «permite entrada TCP al puerto 8080, desde los rangos de los balanceadores de Google, solo hacia las máquinas que corren como `sa-backend`». Ninguna otra máquina de la VPC recibe ese tráfico, y nadie de internet llega directo al backend.",
      },
      { type: "h2", text: "SSH sin abrir el puerto 22 al mundo" },
      {
        type: "term",
        term: "IAP (Identity-Aware Proxy)",
        definition: "un servicio de Google que hace de intermediario: verifica con IAM quién eres y, si tienes permiso, abre un túnel hasta tu máquina sin que esta tenga IP pública.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Solo el rango de IAP puede llegar al puerto 22
gcloud compute firewall-rules create permitir-ssh-iap \\
  --network=vpc-pedidos --direction=INGRESS --action=ALLOW \\
  --rules=tcp:22 --source-ranges=35.235.240.0/20

# Conectarte a una VM sin IP pública
gcloud compute ssh vm-worker --zone=southamerica-east1-a --tunnel-through-iap`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una regla con `--source-ranges=0.0.0.0/0` al puerto 22 (SSH) o 3389 (escritorio remoto) es una invitación a los bots. Es uno de los hallazgos más comunes en revisiones de seguridad. Usa IAP y deja las VMs sin IP externa.",
      },
      {
        type: "try",
        prompt: "Tu base de datos corre en VMs con la cuenta `sa-db@…` y escucha en el puerto 5432. Solo la API (cuenta `sa-api@…`) debería conectarse. Describe en palabras la regla de firewall.",
        answer: "Una regla de entrada (`INGRESS`), acción `ALLOW`, protocolo `tcp:5432`, con origen las máquinas que usan `sa-api@…` (`--source-service-accounts`) y objetivo las que usan `sa-db@…` (`--target-service-accounts`). El resto queda bloqueado por la regla implícita de entrada.",
      },
      {
        type: "check",
        question: "Un compañero necesita entrar por SSH a una VM para revisar un problema. ¿Cuál es la opción más segura?",
        options: [
          "Abrir el puerto 22 a `0.0.0.0/0` un rato, mientras revisa el problema, y cerrarlo apenas termine.",
          "Abrir el 22 solo desde el rango de IAP y que entre con `--tunnel-through-iap`, con permisos de IAM.",
          "Darle a la VM una IP pública y una contraseña fuerte que cambias después de cada uso.",
        ],
        answer: 1,
        explanation: "Con IAP, la VM no está expuesta a internet y cada conexión pasa por IAM, que queda registrada. Abrir «un rato» suele terminar abierto para siempre.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus máquinas internas están protegidas. ¿Y la puerta de entrada para los usuarios? En la próxima lección vas a ver el balanceador de carga global de Google y cómo protegerlo de ataques.",
      },
    ],
    keyTakeaways: [
      "Por defecto se bloquea toda la entrada y se permite toda la salida.",
      "Entre reglas en conflicto gana el número de prioridad más bajo.",
      "Apunta las reglas a cuentas de servicio: es más seguro que usar IPs o etiquetas.",
      "Nunca abras SSH a `0.0.0.0/0`: usa IAP y VMs sin IP pública.",
    ],
  },
  {
    slug: "gcp-balanceador-de-carga-y-cloud-armor",
    title: "Balanceador de carga y Cloud Armor",
    summary: "El recorrido de una visita por el Application Load Balancer global: una IP para todo el mundo, certificados gestionados, CDN y protección con Cloud Armor.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 8,
    module: "Redes",
    objective: "explicar el recorrido de una visita a través del balanceador global hasta tu app y por qué protegerlo con Cloud Armor.",
    blocks: [
      {
        type: "p",
        text: "La app de delivery ya tiene usuarios en tres países. Quieres una sola dirección, `app.delivery-ejemplo.com`, con HTTPS, que reparta las visitas entre tus servidores, sirva rápido las imágenes y frene a quien intente tumbarte con miles de pedidos falsos. Todo eso empieza en el balanceador de carga.",
      },
      {
        type: "term",
        term: "Balanceador de carga",
        definition: "un servicio que recibe todas las visitas en una dirección y las reparte entre varios servidores, mandando cada una a uno que esté sano.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la recepción de un hospital grande. Hay una sola puerta de entrada; la recepcionista revisa a cada persona, rechaza a quien no debe pasar y la manda al consultorio libre más cercano. Si un consultorio cierra, deja de mandar gente ahí.",
      },
      { type: "h2", text: "Una IP para todo el mundo" },
      {
        type: "p",
        text: "El más usado es el **Application Load Balancer externo global**. Tiene una única IP que se anuncia desde muchos puntos de la red de Google: el usuario de Santiago entra por un punto cercano a Santiago y viaja por la red de Google hasta tu app. Además, maneja los certificados HTTPS por ti y los renueva solo.",
      },
      {
        type: "term",
        term: "Backend",
        definition: "lo que está detrás del balanceador y atiende de verdad los pedidos: un grupo de máquinas virtuales, un clúster de Kubernetes o un servicio de Cloud Run.",
      },
      {
        type: "diagram",
        caption: "El recorrido de una visita: cada pieza revisa algo antes de pasarla a la siguiente.",
        layout: "flow",
        nodes: [
          { label: "Usuario", sub: "app.delivery-ejemplo.com" },
          { label: "IP global", sub: "certificado HTTPS gestionado" },
          { label: "Cloud Armor", sub: "filtra ataques", highlight: true },
          { label: "Cloud CDN", sub: "responde lo que tiene guardado" },
          { label: "Backend", sub: "Cloud Run, VMs o GKE" },
        ],
      },
      {
        type: "check",
        question: "Un usuario de México y otro de Chile entran a la misma IP del balanceador global. Tu app corre en São Paulo. ¿Qué pasa?",
        options: [
          "Cada uno entra a la red de Google por un punto cercano y viaja por ella hasta São Paulo.",
          "Necesitas una IP distinta para cada país, porque cada IP del balanceador atiende a una sola región.",
          "El de México no puede entrar, porque la app está en otra región y la IP es local.",
        ],
        answer: 0,
        explanation: "La IP global se anuncia desde muchos lugares. El usuario entra cerca de su casa y el resto del viaje va por la red de Google, que suele ser más rápida y estable que internet pública.",
      },
      { type: "h2", text: "Cloud Armor y Cloud CDN" },
      {
        type: "term",
        term: "Cloud Armor",
        definition: "el filtro de seguridad del balanceador: bloquea ataques comunes, limita cuántos pedidos puede hacer cada visitante y te protege de avalanchas de tráfico falso.",
      },
      {
        type: "p",
        text: "Con Cloud Armor defines reglas como «bloquear pedidos que intenten colar comandos de base de datos en un formulario» (lo que se conoce como inyección SQL), «máximo 100 pedidos por minuto por IP» o «solo tráfico de estos países». **Cloud CDN** guarda copias de lo que no cambia (imágenes, archivos de la web) en puntos cercanos a los usuarios, así tu app no tiene que responderlo cada vez.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Cloud Run como backend del balanceador, protegido por Cloud Armor
gcloud compute network-endpoint-groups create neg-api \\
  --region=southamerica-east1 --network-endpoint-type=serverless \\
  --cloud-run-service=api-pedidos

gcloud compute backend-services create be-api --global \\
  --load-balancing-scheme=EXTERNAL_MANAGED --security-policy=armor-api

gcloud compute backend-services add-backend be-api --global \\
  --network-endpoint-group=neg-api \\
  --network-endpoint-group-region=southamerica-east1`,
        caption: "Faltan pasos (mapa de URLs, certificado, IP): aquí se ve cómo se engancha el backend.",
      },
      {
        type: "p",
        text: "El primer comando crea un **grupo de extremos de red sin servidor** (NEG serverless): la forma de decirle al balanceador «el backend es este servicio de Cloud Run». El segundo crea el servicio de backend con la política de Cloud Armor `armor-api`, y el tercero los une.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si pones Cloud Run detrás del balanceador pero dejas su URL `run.app` abierta, un atacante puede saltarse Cloud Armor llamándola directo. Configura el ingreso del servicio como `internal-and-cloud-load-balancing` para que solo acepte tráfico del balanceador.",
      },
      {
        type: "try",
        prompt: "Durante un evento de descuentos, alguien lanza miles de pedidos por segundo a `/login` desde unas pocas IPs. ¿Qué parte de esta lección usarías y cómo?",
        answer: "Una regla de Cloud Armor que limite la cantidad de pedidos por IP en `/login` (limitación de frecuencia) y bloquee temporalmente a quien la supere. Así el tráfico abusivo se frena en el borde de la red de Google, antes de llegar a tu app.",
      },
      {
        type: "check",
        question: "¿Qué tipo de contenido conviene que responda Cloud CDN?",
        options: [
          "El carrito de compras de cada usuario, para que cargue más rápido en el celular.",
          "Las fotos de los platos y los archivos de la web, que son iguales para todos y cambian poco.",
          "Las respuestas del pago con tarjeta, para no esperar a la pasarela en cada compra.",
        ],
        answer: 1,
        explanation: "La CDN guarda copias para servirlas a muchos. Sirve para contenido igual para todos y que cambia poco. Lo personal o lo que cambia a cada momento debe ir siempre al backend.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conoces la red de punta a punta. Ahora sí, lo central: dónde corre tu código. Empiezas por el servicio más productivo de Google Cloud, Cloud Run.",
      },
    ],
    keyTakeaways: [
      "El balanceador global da una única IP para todo el mundo con HTTPS gestionado.",
      "El backend puede ser Cloud Run, un grupo de VMs o GKE.",
      "Cloud Armor filtra ataques y limita pedidos; Cloud CDN sirve lo estático cerca del usuario.",
      "Detrás de un balanceador, cierra el acceso directo a tu servicio para que nadie se salte Cloud Armor.",
    ],
  },

  // ───────────────────────────── Dónde corre tu app ─────────────────────────────
  {
    slug: "gcp-cloud-run-tu-contenedor-en-una-url",
    title: "Cloud Run: tu contenedor en una URL",
    summary: "Despliega una app en Cloud Run: imagen en Artifact Registry, la variable PORT, revisiones inmutables, reparto de tráfico y escalado a cero.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 8,
    module: "Dónde corre tu app",
    objective: "desplegar un contenedor en Cloud Run desde Artifact Registry y explicar qué es una revisión.",
    blocks: [
      {
        type: "p",
        text: "Tu API de pedidos funciona en tu computadora. Para ponerla en internet podrías alquilar una máquina virtual, instalar el sistema, actualizarla, configurar HTTPS y vigilar que no se caiga. O podrías entregarle tu app empaquetada a Google y recibir una dirección HTTPS lista. Eso último es Cloud Run.",
      },
      {
        type: "term",
        term: "Contenedor",
        definition: "tu app empaquetada junto con todo lo que necesita para correr (lenguaje, librerías, archivos), de modo que funcione igual en cualquier máquina.",
      },
      {
        type: "term",
        term: "Artifact Registry",
        definition: "el depósito de Google Cloud donde se guardan las imágenes de contenedor (el paquete listo para ejecutar), con direcciones como `southamerica-east1-docker.pkg.dev/...`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cocina fantasma para delivery. Tú entregas la receta exacta (la imagen) y la cocina pone hornos, personal y luz. Si llegan muchos pedidos, abre más hornos; si no hay pedidos, los apaga. Tú no administras la cocina, solo la receta.",
      },
      { type: "h2", text: "Del código a una URL" },
      {
        type: "p",
        text: "Cloud Run tiene una sola exigencia: tu app debe escuchar HTTP en el puerto que indica la variable de entorno `PORT` (normalmente 8080). Si tu API lee ese valor al arrancar, ya está lista.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Un repositorio para tus imágenes (una sola vez)
gcloud artifacts repositories create apps \\
  --repository-format=docker --location=southamerica-east1

# Construye la imagen en la nube y la guarda con una versión
IMG=southamerica-east1-docker.pkg.dev/pedidos-dev-1234/apps/api-pedidos:1.0.0
gcloud builds submit --tag "$IMG"

# Despliega: Cloud Run devuelve una URL HTTPS
gcloud run deploy api-pedidos --image="$IMG" --region=southamerica-east1`,
        caption: "Si no tienes Dockerfile, `gcloud run deploy --source .` construye la imagen por ti.",
      },
      {
        type: "p",
        text: "Paso a paso: creas un repositorio Docker en Artifact Registry; `gcloud builds submit` sube tu código, lo construye con Cloud Build y guarda la imagen con la etiqueta `1.0.0`; y `gcloud run deploy` crea el servicio a partir de esa imagen. Al terminar, la salida muestra la URL.",
      },
      {
        type: "check",
        question: "Despliegas tu API y Cloud Run marca error: «el contenedor no escuchó en el puerto definido por PORT». Tu código hace `app.listen(3000)`. ¿Qué cambias?",
        options: [
          "Nada: Cloud Run detecta solo el puerto en el que escucha tu app al arrancar el contenedor.",
          "Que la app escuche en `process.env.PORT` (con 8080 como valor por defecto).",
          "Pedir una IP pública para el servicio, así el puerto 3000 queda accesible.",
        ],
        answer: 1,
        explanation: "Cloud Run le avisa a tu app en qué puerto escuchar a través de `PORT`. Si escuchas en un número fijo distinto, Cloud Run no puede mandarte tráfico y el despliegue falla.",
      },
      { type: "h2", text: "Revisiones: cada despliegue es una foto" },
      {
        type: "term",
        term: "Revisión",
        definition: "una versión inmutable de tu servicio: la imagen más su configuración en el momento de desplegar. Cada despliegue crea una nueva y las anteriores quedan guardadas.",
      },
      {
        type: "p",
        text: "Como las revisiones viejas siguen existiendo, volver atrás es mandarles el tráfico de nuevo. Y puedes repartir: mandar el 10 % de los usuarios a la revisión nueva para probarla con tráfico real antes de pasarle todo. Eso se llama **despliegue canario**.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Despliega sin mandar tráfico todavía
gcloud run deploy api-pedidos --image="$IMG_NUEVA" --no-traffic --tag=candidata

# 10 % a la nueva revisión, 90 % a la anterior
gcloud run services update-traffic api-pedidos \\
  --to-tags=candidata=10`,
      },
      {
        type: "try",
        prompt: "Antes de desplegar, quieres probar la imagen en tu computadora. Si tienes Docker, ¿cómo simularías lo que hace Cloud Run con la variable `PORT`?",
        answer: "Ejecutando el contenedor con la variable y el puerto publicados, por ejemplo `docker run -p 8080:8080 -e PORT=8080 api-pedidos:1.0.0`, y abriendo `http://localhost:8080`. Si responde ahí, es muy probable que responda en Cloud Run.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No despliegues con la etiqueta `latest`. Si mañana la imagen cambia, no sabes qué versión corre ni puedes volver atrás con seguridad. Usa etiquetas con versión o el commit (`api-pedidos:1.0.0`, `api-pedidos:a1b2c3d`).",
      },
      {
        type: "check",
        question: "Desplegaste la versión 2.0 y los usuarios reportan errores. La revisión anterior sigue existiendo. ¿Cuál es la forma más rápida de volver atrás?",
        options: [
          "Reconstruir la imagen de la versión 1.0 desde el código viejo.",
          "Mandar el 100 % del tráfico a la revisión anterior con `update-traffic`.",
          "Borrar el servicio y crearlo de nuevo con la imagen de la versión anterior.",
        ],
        answer: 1,
        explanation: "Las revisiones son inmutables y quedan guardadas, así que volver atrás es solo mover el tráfico. Tarda segundos y no requiere reconstruir nada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya está en internet, pero con la configuración por defecto: abierta a cualquiera y con la identidad predeterminada. En la próxima lección la dejas lista para producción.",
      },
    ],
    keyTakeaways: [
      "Cloud Run ejecuta tu contenedor y te da una URL HTTPS sin administrar servidores.",
      "Tu app debe escuchar en el puerto que indica la variable `PORT`.",
      "Cada despliegue crea una revisión inmutable: volver atrás es mover el tráfico.",
      "Guarda las imágenes en Artifact Registry con etiquetas de versión, nunca `latest`.",
    ],
  },
  {
    slug: "gcp-cloud-run-escalado-e-identidad",
    title: "Cloud Run en serio: escalado, identidad y acceso",
    summary: "Prepara un servicio de Cloud Run para producción: concurrencia, instancias mínimas y máximas, cuenta de servicio propia, acceso autenticado y secretos.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 9,
    module: "Dónde corre tu app",
    objective: "configurar un servicio de Cloud Run con su propia cuenta de servicio, sin acceso anónimo y con límites de escalado.",
    blocks: [
      {
        type: "p",
        text: "Es viernes por la noche y la app de delivery recibe diez veces más pedidos que un martes. Cloud Run agrega instancias solo… hasta que la base de datos colapsa porque cada instancia abrió sus propias conexiones. Y el lunes descubres que la API de inventario, pensada para uso interno, estaba abierta a todo internet.",
      },
      {
        type: "term",
        term: "Instancia",
        definition: "una copia de tu contenedor corriendo. Cloud Run crea más cuando llegan muchos pedidos y las apaga cuando bajan.",
      },
      {
        type: "term",
        term: "Concurrencia",
        definition: "cuántos pedidos atiende a la vez una misma instancia. En Cloud Run es 80 por defecto y se puede ajustar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las cajas de un supermercado. La concurrencia es cuántos clientes atiende cada cajero a la vez; las instancias mínimas, los cajeros que siempre están, aunque no haya nadie; y las máximas, cuántas cajas existen. Sin máximo, podrías abrir tantas que el depósito no alcanza a reponer.",
      },
      { type: "h2", text: "Escalado: mínimos y máximos" },
      {
        type: "term",
        term: "Arranque en frío",
        definition: "la demora del primer pedido cuando Cloud Run tiene que encender una instancia nueva desde cero, porque no había ninguna lista.",
      },
      {
        type: "list",
        items: [
          "`--min-instances`: instancias siempre encendidas para evitar arranques en frío. Cuestan aunque no haya tráfico.",
          "`--max-instances`: un tope que protege tu base de datos y tu factura ante un pico o un ataque.",
          "`--concurrency`: bájala si cada pedido usa mucha CPU o memoria.",
        ],
      },
      {
        type: "check",
        question: "Tu base de datos acepta 200 conexiones. Cada instancia abre hasta 10. Sin `--max-instances`, un pico crea 50 instancias. ¿Qué pasa?",
        options: [
          "Nada: Cloud Run reparte las conexiones solo entre las instancias que crea.",
          "Se necesitan 500 conexiones y la base empieza a rechazarlas: los pedidos fallan.",
          "Cloud Run detecta el límite de la base y baja la concurrencia para no pasar de 200.",
        ],
        answer: 1,
        explanation: "50 instancias por 10 conexiones son 500, más del doble de lo que acepta la base. Un `--max-instances` de 20 o menos lo evita. Lo vas a ver de nuevo en la lección de Cloud SQL.",
      },
      { type: "h2", text: "Identidad propia y sin acceso anónimo" },
      {
        type: "p",
        text: "Por defecto, un servicio corre con la cuenta de servicio predeterminada, que suele tener permisos de más. En producción, despliega con la cuenta propia de la app (`--service-account`) y con `--no-allow-unauthenticated`: solo quien tenga el rol `roles/run.invoker` puede llamarlo.",
      },
      {
        type: "code",
        lang: "bash",
        code: `gcloud run deploy api-pedidos \\
  --image=southamerica-east1-docker.pkg.dev/pedidos-prod-4821/apps/api-pedidos:1.4.2 \\
  --region=southamerica-east1 \\
  --service-account=sa-api-pedidos@pedidos-prod-4821.iam.gserviceaccount.com \\
  --no-allow-unauthenticated \\
  --ingress=internal-and-cloud-load-balancing \\
  --min-instances=1 --max-instances=20 --concurrency=80 \\
  --set-secrets=DB_PASSWORD=db-password:latest`,
        caption: "Identidad propia, sin acceso anónimo, solo tráfico del balanceador y límites de escalado.",
      },
      {
        type: "p",
        text: "Las líneas nuevas: `--service-account` asigna la identidad; `--no-allow-unauthenticated` exige autenticación; `--ingress` acepta solo tráfico interno o del balanceador; los límites de escalado van en `--min-instances` y `--max-instances`. Y `--set-secrets` entrega la contraseña desde **Secret Manager**, el servicio de secretos que verás a fondo más adelante.",
      },
      {
        type: "term",
        term: "Token de identidad",
        definition: "una credencial firmada por Google que dice «soy esta cuenta de servicio» y para qué servicio es. Un servicio protegido la exige en cada llamada.",
      },
      {
        type: "p",
        text: "Cuando la API de pedidos llama a la de inventario, que también es privada, pide un token de identidad con la URL de inventario como destino. Las librerías de Google lo hacen solas: `getIdTokenClient(url)` en Node.js agrega el token a cada pedido.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cloud Run puede apagar una instancia en cualquier momento: no guardes nada importante en memoria ni en el disco local. Antes de apagarla envía la señal `SIGTERM` y espera unos segundos. Aprovéchalos para cerrar conexiones y terminar lo que estabas haciendo.",
      },
      {
        type: "try",
        prompt: "Tu servicio de reportes recibe dos pedidos por hora y nadie se queja si el primero tarda un poco. Tu API de pagos recibe pedidos todo el día y cada segundo de demora cuesta ventas. ¿Qué `--min-instances` le pondrías a cada uno?",
        answer: "Reportes: `--min-instances=0`, porque escalar a cero ahorra y el arranque en frío no molesta a nadie. Pagos: al menos 1 (o más según el tráfico), para que siempre haya una instancia lista. La decisión es costo contra demora.",
      },
      {
        type: "check",
        question: "Desplegaste la API de inventario con `--no-allow-unauthenticated`. La API de pedidos la llama y recibe 403. ¿Qué falta?",
        options: [
          "Volver a desplegar inventario con `--allow-unauthenticated`, para que pedidos pueda llamarla sin token.",
          "Darle a la cuenta de servicio de pedidos `roles/run.invoker` sobre inventario, y que envíe un token de identidad.",
          "Poner los dos servicios en la misma región, porque las llamadas entre regiones se bloquean.",
        ],
        answer: 1,
        explanation: "Un servicio privado exige que quien llama tenga `run.invoker` y presente un token de identidad. Abrirlo a todos resuelve el error creando un problema de seguridad mucho peor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cloud Run atiende pedidos HTTP. Pero a veces el código tiene que reaccionar a otra cosa: un archivo nuevo en un bucket, un mensaje, un cambio en la base de datos. Para eso están las funciones y los eventos.",
      },
    ],
    keyTakeaways: [
      "Una instancia de Cloud Run atiende varios pedidos a la vez (concurrencia).",
      "Instancias mínimas evitan arranques en frío; las máximas protegen tu base y tu factura.",
      "En producción: cuenta de servicio propia, `--no-allow-unauthenticated` y secretos desde Secret Manager.",
      "No guardes estado en la instancia y atiende `SIGTERM` para apagarte bien.",
    ],
    practice: ["gcp-gcloud-cloud-run-minimo-privilegio"],
  },
  {
    slug: "gcp-cloud-run-functions-y-eventarc",
    title: "Cloud Run functions y eventos",
    summary: "Escribe una función que reacciona a un archivo nuevo en Cloud Storage, conéctala con Eventarc y hazla idempotente frente a entregas repetidas.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 8,
    module: "Dónde corre tu app",
    objective: "escribir una función que reaccione a un archivo nuevo en un bucket y explicar por qué debe ser idempotente.",
    blocks: [
      {
        type: "p",
        text: "Cada vez que un restaurante sube la foto de un plato, la app necesita una miniatura para mostrarla rápido en el celular. No quieres un servidor preguntando cada minuto «¿hay fotos nuevas?». Quieres que subir la foto, por sí solo, dispare el código que crea la miniatura.",
      },
      {
        type: "term",
        term: "Evento",
        definition: "un aviso de que algo pasó, como «se subió el archivo `pizza.jpg` al bucket de fotos». Llega con los datos de lo que pasó.",
      },
      {
        type: "term",
        term: "Eventarc",
        definition: "el servicio de Google Cloud que recibe eventos de muchas fuentes (Cloud Storage, Pub/Sub, registros de auditoría) y se los entrega a tu servicio o función.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el timbre de una casa. No miras por la ventana cada minuto para ver si llegó alguien: el timbre te avisa. Eventarc es el cableado del timbre, y tu función es quien abre la puerta.",
      },
      { type: "h2", text: "Una función, no un servidor" },
      {
        type: "p",
        text: "**Cloud Run functions** te deja escribir solo la función; Google arma el contenedor por ti. Corre sobre Cloud Run, así que hereda todo lo que ya sabes: identidad, escalado y revisiones. Así se ve una función en TypeScript que reacciona a un archivo nuevo:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import * as functions from "@google-cloud/functions-framework";

type ObjetoSubido = { bucket: string; name: string };

functions.cloudEvent<ObjetoSubido>("crearMiniatura", async (evento) => {
  const { bucket, name } = evento.data!;
  if (name.startsWith("miniaturas/")) return; // no procesar lo que creamos

  const destino = \`miniaturas/\${name}\`;
  if (await existe(bucket, destino)) return; // ya se hizo: no repetir

  await generarMiniatura(bucket, name, destino);
});`,
        caption: "`existe` y `generarMiniatura` son funciones tuyas que usan la librería de Cloud Storage.",
      },
      {
        type: "p",
        text: "`cloudEvent` registra la función `crearMiniatura`, que recibe el evento con el bucket y el nombre del archivo. La primera condición evita procesar las miniaturas mismas. La segunda revisa si la miniatura ya existe antes de crearla. Las dos tienen una razón importante, que viene ahora.",
      },
      {
        type: "check",
        question: "Si la función guarda la miniatura en el mismo bucket y quitas la línea de `startsWith(\"miniaturas/\")`, ¿qué pasa?",
        options: [
          "Nada, porque Eventarc ignora los archivos que crea una función dentro de su propio bucket.",
          "Cada miniatura dispara otro evento, que crea otra miniatura, y así sin fin: un bucle que cobra cada vuelta.",
          "La función falla al guardar, porque no puede escribir en el mismo bucket que le dispara los eventos.",
        ],
        answer: 1,
        explanation: "Subir la miniatura también es «un archivo nuevo en el bucket». Sin un filtro, la función se dispara a sí misma una y otra vez. Otra opción es guardar las miniaturas en otro bucket.",
      },
      { type: "h2", text: "Al menos una vez: por eso, idempotente" },
      {
        type: "term",
        term: "Idempotente",
        definition: "que hacerlo dos veces deja el mismo resultado que hacerlo una. Crear la miniatura «si no existe» es idempotente; cobrar «otra vez» no lo es.",
      },
      {
        type: "p",
        text: "Eventarc garantiza que cada evento llega **al menos una vez**. Si tu función tarda o falla, el evento puede llegar de nuevo, y a veces llega duplicado aunque todo haya salido bien. Por eso cada función que reacciona a eventos tiene que soportar recibir el mismo evento dos veces.",
      },
      {
        type: "code",
        lang: "bash",
        code: `gcloud run deploy crear-miniatura --source=. \\
  --function=crearMiniatura --base-image=nodejs24 \\
  --region=southamerica-east1 --no-allow-unauthenticated \\
  --service-account=sa-miniaturas@pedidos-prod-4821.iam.gserviceaccount.com

gcloud eventarc triggers create miniaturas-fotos \\
  --location=southamerica-east1 \\
  --destination-run-service=crear-miniatura \\
  --destination-run-region=southamerica-east1 \\
  --event-filters="type=google.cloud.storage.object.v1.finalized" \\
  --event-filters="bucket=pedidos-prod-4821-fotos" \\
  --service-account=sa-eventos@pedidos-prod-4821.iam.gserviceaccount.com`,
      },
      {
        type: "p",
        text: "El primer comando despliega la función desde el código fuente. El segundo crea el disparador: «cuando se termine de subir un objeto (`finalized`) al bucket de fotos, llama a `crear-miniatura`». El disparador usa su propia cuenta de servicio, que necesita permiso para invocar la función.",
      },
      {
        type: "try",
        prompt: "Otra función envía un correo de bienvenida cuando se registra un restaurante. El evento llega dos veces y el restaurante recibe dos correos. ¿Cómo la harías idempotente?",
        answer: "Guardando, por ejemplo en la base de datos, que el correo de bienvenida de ese restaurante ya se envió (usando el id del restaurante o el id del evento). Al recibir el evento, si ya figura como enviado, la función termina sin hacer nada.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Pon siempre un `--max-instances` en las funciones. Un error que dispara eventos en bucle, o una carga masiva de archivos, puede crear cientos de instancias en minutos, y la factura llega igual.",
      },
      {
        type: "check",
        question: "¿Cuál de estas acciones es idempotente sin cambios extra?",
        options: [
          "Sumar 1 al contador de pedidos del restaurante cada vez que llega el evento.",
          "Guardar la miniatura en `miniaturas/pizza.jpg`, sobrescribiendo si ya existe.",
          "Cobrar el pedido con la pasarela de pagos usando el monto que trae el mensaje.",
        ],
        answer: 1,
        explanation: "Sobrescribir el mismo archivo con el mismo contenido deja el mismo resultado. Sumar o cobrar dos veces cambia el resultado: necesitan registrar que ya se hicieron.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cloud Run y las funciones cubren la mayoría de las apps. Pero hay casos que piden más control: una máquina entera o una plataforma de Kubernetes. Ahí entran Compute Engine y GKE.",
      },
    ],
    keyTakeaways: [
      "Cloud Run functions ejecuta solo tu función, sobre la misma plataforma de Cloud Run.",
      "Eventarc entrega eventos de Cloud Storage, Pub/Sub y más a tus servicios.",
      "Los eventos llegan al menos una vez: tus funciones deben ser idempotentes.",
      "Evita bucles (la función no debe dispararse a sí misma) y pon un máximo de instancias.",
    ],
  },
  {
    slug: "gcp-compute-engine-y-gke",
    title: "Cuando Cloud Run no alcanza: Compute Engine y GKE",
    summary: "Cuándo usar una máquina virtual de Compute Engine, grupos de instancias gestionados o Kubernetes con GKE Autopilot en lugar de Cloud Run.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 9,
    module: "Dónde corre tu app",
    objective: "decidir entre Cloud Run, una VM de Compute Engine y GKE para un caso concreto.",
    blocks: [
      {
        type: "p",
        text: "El equipo de datos de la app de delivery quiere correr un programa de optimización de rutas que necesita una GPU y horas de cálculo. Otro equipo usa un software viejo que solo se instala en un servidor completo. Cloud Run no encaja en ninguno de los dos. ¿Qué opciones hay?",
      },
      {
        type: "term",
        term: "Máquina virtual (VM)",
        definition: "una computadora completa simulada dentro de un servidor físico de Google. Eliges procesador, memoria, disco y sistema operativo, y la administras tú.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en tres formas de comer fuera. Cloud Run es pedir delivery: eliges el plato y llega. Una VM es alquilar una cocina: tienes todo el control, pero lavas los platos. GKE es administrar un patio de comidas: muchos puestos, reglas comunes y alguien que coordina.",
      },
      { type: "h2", text: "Compute Engine: máquinas virtuales" },
      {
        type: "p",
        text: "Las VMs vienen en **familias**: las E2 son económicas para uso general, otras familias apuntan a alto rendimiento o mucha memoria, y hay máquinas con GPU. También hay opciones con procesadores Arm, que suelen dar buen precio por rendimiento si tu software funciona en Arm.",
      },
      {
        type: "term",
        term: "Spot VM",
        definition: "una VM mucho más barata que Google puede recuperar en cualquier momento, con un aviso de segundos. Sirve para trabajos que pueden cortarse y retomarse.",
      },
      {
        type: "code",
        lang: "bash",
        code: `gcloud compute instances create vm-rutas \\
  --zone=southamerica-east1-a --machine-type=e2-standard-4 \\
  --image-family=debian-12 --image-project=debian-cloud \\
  --service-account=sa-rutas@pedidos-prod-4821.iam.gserviceaccount.com \\
  --scopes=cloud-platform \\
  --no-address --shielded-secure-boot \\
  --metadata=enable-oslogin=TRUE \\
  --provisioning-model=SPOT`,
        caption: "Sin IP pública, con cuenta de servicio propia, arranque seguro y acceso SSH controlado por IAM.",
      },
      {
        type: "p",
        text: "Las líneas importantes: `--no-address` deja la VM sin IP pública (entras con IAP); `--service-account` le da su propia identidad; `--shielded-secure-boot` verifica que el arranque no fue alterado; `enable-oslogin` hace que el SSH dependa de IAM; y `SPOT` la vuelve barata pero interrumpible. Las VMs cobran mientras están encendidas.",
      },
      {
        type: "term",
        term: "Grupo de instancias gestionado (MIG)",
        definition: "un conjunto de VMs idénticas creadas desde una plantilla. Google mantiene la cantidad deseada, recrea las que fallan y agrega o quita según la carga.",
      },
      {
        type: "check",
        question: "Tu programa de rutas procesa lotes de una hora y puede retomar desde el último punto guardado si se corta. ¿Qué tipo de VM conviene?",
        options: [
          "Una VM normal, porque las Spot pueden apagarse en cualquier momento.",
          "Una Spot VM: el trabajo tolera cortes y el ahorro es grande.",
          "Ninguna: es mejor Cloud Run con instancias mínimas.",
        ],
        answer: 1,
        explanation: "Las Spot VMs son ideales justo para esto: trabajo que puede interrumpirse y retomarse. Para un servidor que atiende usuarios todo el día, en cambio, una interrupción sería un problema.",
      },
      { type: "h2", text: "GKE: Kubernetes gestionado" },
      {
        type: "term",
        term: "GKE (Google Kubernetes Engine)",
        definition: "el servicio de Google que administra Kubernetes, una plataforma para correr muchos contenedores en un grupo de máquinas con reglas comunes.",
      },
      {
        type: "p",
        text: "GKE tiene dos modos. En **Autopilot**, Google también administra las máquinas: pagas por lo que piden tus contenedores y la seguridad viene configurada. En **Standard** eliges y administras los grupos de máquinas. Autopilot es el punto de partida recomendado; Kubernetes en sí se aprende en su propia ruta de Forja.",
      },
      {
        type: "compare",
        caption: "Dónde correr tu código en Google Cloud",
        columns: ["Cloud Run", "Compute Engine", "GKE"],
        rows: [
          { label: "Qué administras", values: ["Solo tu contenedor", "Toda la máquina", "Tus contenedores y la configuración de Kubernetes"] },
          { label: "Escala a cero", values: ["Sí", "No (con MIG escala, pero no a cero por sí solo)", "No el clúster"] },
          { label: "Ideal para", values: ["APIs y webs con contenedores", "Software que necesita una máquina entera, GPUs, Spot", "Muchos servicios y equipos sobre una plataforma común"] },
        ],
      },
      {
        type: "try",
        prompt: "Clasifica: (a) una API nueva en Node.js, (b) un software de facturación que solo se instala en Windows Server, (c) una empresa con 40 microservicios y un equipo de plataforma que ya conoce Kubernetes.",
        answer: "(a) Cloud Run: contenedor HTTP, sin servidores que mantener. (b) Compute Engine: necesita un sistema operativo completo. (c) GKE, probablemente en modo Autopilot: Kubernetes da reglas comunes para muchos servicios y el equipo ya lo sabe operar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: elegir GKE «porque es lo profesional» para una sola API. Kubernetes agrega actualizaciones de versión, configuración y monitoreo que alguien tiene que mantener. Empieza por Cloud Run y cambia cuando tengas un motivo concreto.",
      },
      {
        type: "check",
        question: "Tu API en una sola VM se cae cuando falla su zona. Quieres que se recupere sola y escale con la carga. ¿Qué usas?",
        options: [
          "Una VM más grande, que aguante más carga y tarde más en caerse.",
          "Un grupo de instancias gestionado regional, con un chequeo de salud y autoescalado.",
          "Una Spot VM, porque es más barata y Google la vuelve a crear si se apaga.",
        ],
        answer: 1,
        explanation: "Un MIG regional reparte VMs en varias zonas, recrea las que fallan el chequeo de salud y agrega o quita VMs según la carga. Una VM más grande sigue siendo un único punto de falla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes dónde correr el código. Ahora, dónde guardar los datos. Empiezas por la base de datos que usa casi toda app: una relacional, gestionada con Cloud SQL.",
      },
    ],
    keyTakeaways: [
      "Compute Engine da máquinas virtuales completas: más control, más mantenimiento.",
      "Las Spot VMs son muy baratas pero interrumpibles: úsalas para lotes que se pueden retomar.",
      "Los grupos de instancias gestionados recrean VMs que fallan y escalan con la carga.",
      "GKE Autopilot administra Kubernetes por ti; elige Cloud Run salvo que tengas un motivo para cambiar.",
    ],
  },
];

export default lessons;
