import type { Lesson } from "../../types";

/** Google Cloud desde cero (formato guiado): primeros pasos, IAM y Cloud Storage. Ver docs/curriculum/gcp.md. */
const lessons: Lesson[] = [
  // ───────────────────────────── Primeros pasos ─────────────────────────────
  {
    slug: "gcp-que-es-google-cloud-y-como-se-paga",
    title: "Qué es Google Cloud y cómo se paga",
    summary: "Qué ofrece Google Cloud, qué es una cuenta de facturación, cómo se cobra cada servicio y por qué crear un presupuesto con alertas el primer día.",
    skillId: "gcp",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué ofrece Google Cloud, qué es una cuenta de facturación y por qué crear un presupuesto con alertas el primer día.",
    blocks: [
      {
        type: "p",
        text: "Imagina que trabajas en una app de delivery de comida en Bogotá. Hoy corre en un servidor alquilado que se pone lentísimo cada viernes por la noche, justo cuando todos piden pizza. El equipo decide mudarse a Google Cloud. ¿Qué es eso exactamente, y cómo evitas que la primera factura sea un susto?",
      },
      {
        type: "term",
        term: "Nube",
        definition: "computadoras, discos y redes de otra empresa, ubicadas en sus centros de datos, que alquilas por internet en minutos y pagas según lo que usas.",
      },
      {
        type: "p",
        text: "**Google Cloud** es la nube de Google, una de las tres más grandes junto con AWS y Microsoft Azure. Corre sobre la misma infraestructura que usan Gmail, YouTube o Google Maps. Tú no ves las máquinas: pides lo que necesitas desde la consola web o con un comando, y en minutos está listo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el agua de tu casa. No cavas un pozo propio: abres el grifo y pagas los litros que consumes. Google Cloud funciona igual con computadoras. La analogía se rompe en un punto: un grifo cerrado no gasta, pero en la nube una máquina encendida cobra aunque nadie la use.",
      },
      { type: "h2", text: "Qué hay dentro de Google Cloud" },
      {
        type: "p",
        text: "Hay cientos de servicios, pero casi todos caen en pocas familias. En esta ruta vas a usar los más comunes de cada una, siempre partiendo del problema que resuelven:",
      },
      {
        type: "list",
        items: [
          "**Cómputo:** donde corre tu código, como Cloud Run (contenedores) o Compute Engine (máquinas virtuales).",
          "**Almacenamiento y datos:** Cloud Storage para archivos, Cloud SQL y Firestore para datos, BigQuery para análisis.",
          "**Redes:** cómo se conectan tus servicios entre sí y con internet.",
          "**Identidad y seguridad:** IAM decide quién puede hacer qué.",
          "**Operación:** logs, alertas y costos.",
        ],
      },
      {
        type: "check",
        question: "La app de delivery quiere guardar las fotos de los platos que suben los restaurantes. ¿En qué familia de servicios buscarías?",
        options: [
          "Cómputo, porque las fotos se muestran en la app.",
          "Almacenamiento, porque se trata de guardar archivos.",
          "Redes, porque las fotos viajan por internet hasta el celular del cliente.",
        ],
        answer: 1,
        explanation: "Guardar archivos es almacenamiento (en Google Cloud, Cloud Storage). Que después se muestren o viajen por la red no cambia qué servicio los guarda.",
      },
      { type: "h2", text: "Quién paga: la cuenta de facturación" },
      {
        type: "term",
        term: "Cuenta de facturación",
        definition: "el medio de pago de Google Cloud (una tarjeta o una factura empresarial) al que se conectan tus proyectos para que Google sepa a quién cobrarle lo que usan.",
      },
      {
        type: "p",
        text: "Todo lo que creas vive dentro de un **proyecto** (lo verás en la próxima lección), y cada proyecto se vincula a una cuenta de facturación. Una misma cuenta puede pagar muchos proyectos. Si un proyecto no tiene facturación vinculada, solo puede usar lo gratuito.",
      },
      {
        type: "compare",
        caption: "Qué se mide en algunos servicios típicos",
        columns: ["Qué te cobran", "Ejemplo"],
        rows: [
          { label: "Máquina virtual", values: ["Tiempo encendida, según su tamaño", "Una VM prendida todo el mes, aunque nadie la use"] },
          { label: "Cloud Run", values: ["Recursos usados mientras atiende pedidos", "Una API que de noche casi no recibe visitas"] },
          { label: "Cloud Storage", values: ["Gigabytes guardados y operaciones", "Fotos de platos que se leen mucho"] },
          { label: "BigQuery", values: ["Datos que lee cada consulta", "Un reporte que recorre toda una tabla gigante"] },
        ],
      },
      {
        type: "p",
        text: "Las cuentas nuevas suelen recibir un crédito de prueba por tiempo limitado, y varios servicios tienen un nivel gratuito con límites mensuales. Es ideal para aprender, pero lee las condiciones: cuando el crédito se termina o vence, lo que siga encendido empieza a cobrarse.",
      },
      {
        type: "try",
        prompt: "Mira la tabla. Un sábado creas una máquina virtual para practicar y te olvidas de ella. Otro día despliegas una API en Cloud Run que nadie llama. ¿Cuál de las dos te preocupa más a fin de mes?",
        answer: "La máquina virtual: cobra por tiempo encendida, así que suma horas todo el mes aunque no la uses. Cloud Run, configurado para bajar a cero, casi no cobra si nadie lo llama. Con recursos que cobran por tiempo, el riesgo es olvidarlos prendidos.",
      },
      { type: "h2", text: "Tu primera tarea: un presupuesto con alertas" },
      {
        type: "term",
        term: "Presupuesto",
        definition: "un monto mensual que defines en la sección Facturación para que Google Cloud te avise por correo cuando el gasto se acerca o supera ese límite.",
      },
      {
        type: "p",
        text: "Antes de crear cualquier cosa, entra a **Facturación → Presupuestos y alertas** y crea uno con avisos al 50 %, 90 % y 100 % del monto. También puedes pedir aviso por el gasto **previsto**: así te enteras a mitad de mes de que vas camino a pasarte.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un presupuesto avisa, pero no apaga nada. Si llega la alerta, eres tú quien tiene que detener o borrar lo que sobra. Error típico de principiante: creer que el presupuesto es un tope de gasto.",
      },
      {
        type: "check",
        question: "Configuraste un presupuesto de 20 dólares con alerta al 100 %. Te llega el correo de alerta un martes. ¿Qué pasó con tus recursos?",
        options: [
          "Google Cloud los detuvo automáticamente para que no te pases del monto que configuraste.",
          "Siguen funcionando y cobrando: la alerta solo avisa, tienes que actuar tú.",
          "Google Cloud borró el proyecto más caro y dejó funcionando los demás.",
        ],
        answer: 1,
        explanation: "Los presupuestos notifican, no frenan. Se pueden conectar a una automatización que apague cosas, pero eso lo construyes tú; por defecto, todo sigue corriendo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es Google Cloud y cómo cuidar la billetera. Antes de crear tu primer recurso necesitas entender el concepto alrededor del cual gira todo: el proyecto, y cómo se agrupan los proyectos en carpetas y organizaciones.",
      },
    ],
    keyTakeaways: [
      "Google Cloud es la nube de Google: alquilas cómputo, almacenamiento, redes y seguridad por internet.",
      "Cada proyecto se vincula a una cuenta de facturación, que es quien paga lo que usa.",
      "Cada servicio cobra por algo distinto: tiempo encendido, gigabytes, pedidos o datos leídos.",
      "Crea un presupuesto con alertas el primer día, sabiendo que avisa pero no apaga nada.",
    ],
  },
  {
    slug: "gcp-organizacion-carpetas-y-proyectos",
    title: "Proyectos, carpetas y organización",
    summary: "La jerarquía de Google Cloud: organización, carpetas, proyectos y recursos. Por qué el proyecto es la unidad de todo y cómo se heredan los permisos.",
    skillId: "gcp",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "ubicar un recurso en la jerarquía de Google Cloud y decidir cuántos proyectos crear para una app.",
    blocks: [
      {
        type: "p",
        text: "En la app de delivery, un desarrollador nuevo prueba un cambio y, sin querer, borra la base de datos de producción. ¿Cómo pudo pasar? Porque todo, pruebas y producción, estaba mezclado en el mismo lugar con los mismos permisos. Google Cloud tiene una forma de separar las cosas que evita este desastre.",
      },
      {
        type: "term",
        term: "Proyecto",
        definition: "el contenedor básico de Google Cloud: todo recurso vive en un proyecto, y cada proyecto tiene sus propios permisos, su facturación, sus límites de uso y sus servicios activados.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio de oficinas. La **organización** es el edificio, las **carpetas** son los pisos (un piso por área de la empresa) y cada **proyecto** es una oficina con su propia llave. Lo que pasa dentro de una oficina no afecta a la de al lado. Y quien tiene la llave maestra de un piso entra a todas sus oficinas.",
      },
      { type: "h2", text: "Los cuatro niveles" },
      {
        type: "diagram",
        caption: "Cada nivel contiene al siguiente. Los permisos que das arriba bajan a todo lo que hay adentro.",
        layout: "nested",
        root: {
          label: "Organización",
          sub: "delivery-ejemplo.com",
          children: [
            {
              label: "Carpeta produccion",
              children: [{ label: "Proyecto pedidos-prod", highlight: true, children: [{ label: "Base de datos" }, { label: "API en Cloud Run" }] }],
            },
            { label: "Carpeta no-produccion", children: [{ label: "Proyecto pedidos-dev", highlight: true }] },
          ],
        },
      },
      {
        type: "list",
        items: [
          "**Organización:** la raíz, ligada al dominio de tu empresa. Las cuentas personales de Gmail no tienen organización: sus proyectos quedan sueltos.",
          "**Carpetas:** agrupan proyectos por área o entorno y pueden anidarse.",
          "**Proyectos:** donde viven los recursos.",
          "**Recursos:** cada cosa que creas, como un bucket o un servicio.",
        ],
      },
      {
        type: "term",
        term: "Herencia",
        definition: "regla por la que un permiso dado en un nivel alto (organización o carpeta) aplica automáticamente a todo lo que está debajo.",
      },
      {
        type: "check",
        question: "Le das a Laura permiso de administradora en la carpeta `produccion`. Mañana alguien crea el proyecto `pagos-prod` dentro de esa carpeta. ¿Laura puede administrarlo?",
        options: [
          "No, porque el proyecto se creó después del permiso y la herencia solo vale para lo que ya existía.",
          "Sí, porque el permiso de la carpeta se hereda a todos los proyectos que contiene, incluso los nuevos.",
          "Solo si alguien le da el mismo permiso en el proyecto nuevo, porque cada proyecto empieza sin permisos heredados.",
        ],
        answer: 1,
        explanation: "La herencia funciona hacia abajo y en todo momento: lo que se da en la carpeta alcanza a cualquier proyecto que esté adentro, hoy o mañana. Por eso hay que pensar bien qué se da en los niveles altos.",
      },
      { type: "h2", text: "Un proyecto por app y por entorno" },
      {
        type: "p",
        text: "La regla práctica: **un proyecto por aplicación y entorno**, por ejemplo `pedidos-dev` y `pedidos-prod`. Así, quien prueba en desarrollo no tiene llave de producción, los costos se ven por separado y puedes borrar un entorno entero sin miedo. Los proyectos no cuestan nada; mezclar permisos sí.",
      },
      {
        type: "p",
        text: "Cada proyecto tiene tres datos: un **nombre** que puedes cambiar, un **ID** único en todo Google Cloud que no se puede cambiar nunca (como `pedidos-prod-4821`) y un **número** que asigna Google. En los comandos casi siempre vas a usar el ID.",
      },
      {
        type: "term",
        term: "Etiqueta (label)",
        definition: "un par clave-valor que le pones a un recurso, como `equipo=pagos` o `entorno=prod`, para poder filtrar y repartir los costos después.",
      },
      {
        type: "try",
        prompt: "La app de delivery tiene una API, una web para restaurantes y un panel interno. Cada una tiene desarrollo y producción. ¿Cuántos proyectos crearías y cómo los organizarías en carpetas?",
        answer: "Una propuesta razonable: seis proyectos (api-dev, api-prod, web-dev, web-prod, panel-dev, panel-prod) en dos carpetas, `produccion` y `no-produccion`. Así los permisos de producción se dan una sola vez en su carpeta. Otra opción válida es agrupar los tres componentes en un solo proyecto por entorno si los maneja el mismo equipo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Borrar un proyecto lo deja pendiente de eliminación unos 30 días y después borra todo su contenido para siempre. En producción, limita quién puede borrar proyectos y protégelos con un bloqueo de eliminación (en Google Cloud se llama *lien*).",
      },
      {
        type: "check",
        question: "Tu equipo usa un solo proyecto para desarrollo y producción. ¿Cuál es el problema principal?",
        options: [
          "Que Google Cloud cobra más por los proyectos grandes que mezclan varios entornos.",
          "Que los permisos de quien prueba alcanzan también a producción, y un error en pruebas rompe lo real.",
          "Que un proyecto no puede tener más de una base de datos, así que pruebas y producción comparten la misma.",
        ],
        answer: 1,
        explanation: "Los permisos se dan por proyecto (o por encima). Si todo está junto, no puedes darle libertad a alguien en desarrollo sin darle también acceso a producción. El precio no depende de cuántos proyectos tengas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes dónde se agrupa todo. La siguiente pregunta es física: ¿en qué parte del mundo corren tus recursos? Ahí entran las regiones y las zonas.",
      },
    ],
    keyTakeaways: [
      "La jerarquía es organización, carpetas, proyectos y recursos.",
      "Los permisos dados arriba se heredan a todo lo que está debajo, incluso lo que se cree después.",
      "Usa un proyecto por aplicación y entorno: aísla permisos, costos y errores.",
      "El ID del proyecto es único y permanente; las etiquetas ayudan a repartir costos.",
    ],
  },
  {
    slug: "gcp-regiones-zonas-y-recursos-globales",
    title: "Regiones, zonas y recursos globales",
    summary: "Dónde corre tu app: regiones, zonas y la diferencia entre recursos zonales, regionales y globales. Cómo elegir región para usuarios de Latinoamérica.",
    skillId: "gcp",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "elegir una región para un proyecto y decir si un recurso es zonal, regional o global.",
    blocks: [
      {
        type: "p",
        text: "Tus usuarios de la app de delivery están en Colombia, México y Chile. Cuando creas un servidor, Google Cloud te pregunta dónde lo quieres. Esa respuesta decide qué tan rápido responde la app, cuánto pagas y qué pasa si se corta la luz en un centro de datos.",
      },
      {
        type: "term",
        term: "Región",
        definition: "un lugar del mundo donde Google tiene centros de datos, con un código como `southamerica-east1` (São Paulo) o `northamerica-south1` (Querétaro, México).",
      },
      {
        type: "term",
        term: "Zona",
        definition: "una parte independiente de una región, con su propia energía y red, para que una falla en una no afecte a las otras. Se nombra con una letra: `southamerica-east1-a`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cadena de farmacias. Tiene locales en varias ciudades (regiones) y, dentro de cada ciudad, varios locales en barrios distintos (zonas). Si un local se inunda, los otros del mismo barrio de la ciudad siguen atendiendo.",
      },
      { type: "h2", text: "Zonal, regional o global" },
      {
        type: "p",
        text: "Algo particular de Google Cloud: no todo recurso vive en el mismo nivel. Algunos existen en una sola zona, otros se reparten solos en una región y otros son globales. Saber cuál es cuál te dice qué falla puede tumbarlo.",
      },
      {
        type: "compare",
        caption: "Ejemplos de recursos según dónde viven",
        columns: ["Dónde vive", "Ejemplos", "Si falla una zona…"],
        rows: [
          { label: "Zonal", values: ["En una sola zona", "Una máquina virtual, su disco", "Se cae si estaba en esa zona"] },
          { label: "Regional", values: ["Repartido en las zonas de una región", "Un servicio de Cloud Run, una subred", "Sigue funcionando en las otras zonas"] },
          { label: "Global", values: ["En todo el mundo", "Una red VPC, el balanceador de carga global", "No le afecta"] },
        ],
      },
      {
        type: "check",
        question: "Tu API corre en una única máquina virtual en `southamerica-east1-a`. Esa zona tiene un problema eléctrico. ¿Qué pasa?",
        options: [
          "Nada: la región tiene otras zonas y la máquina se mueve sola.",
          "La API se cae, porque una máquina virtual es un recurso zonal.",
          "La API pasa automáticamente a otra región cercana, como `southamerica-west1`.",
        ],
        answer: 1,
        explanation: "Una VM vive en una sola zona y no se muda sola. Para resistir la falla de una zona necesitas varias VMs en zonas distintas, o un servicio regional como Cloud Run, que ya se reparte por ti.",
      },
      { type: "h2", text: "Cómo elegir una región" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Cercanía con tus usuarios:** cuanto más cerca, menos tarda cada pedido.",
          "**Leyes y contratos:** algunos datos, como los de salud o bancos, deben quedarse en cierto país.",
          "**Servicios disponibles:** no todos los productos ni tipos de máquina existen en todas las regiones.",
          "**Precio:** el mismo servicio puede costar distinto según la región.",
        ],
      },
      {
        type: "p",
        text: "En Latinoamérica Google Cloud tiene regiones en São Paulo (`southamerica-east1`), Santiago (`southamerica-west1`) y Querétaro (`northamerica-south1`). Las regiones de Estados Unidos, como `us-central1`, suelen ser más baratas y recibir antes los servicios nuevos, a cambio de estar más lejos.",
      },
      {
        type: "try",
        prompt: "Vas a lanzar la app de delivery solo en México, con datos de pago de los clientes. ¿Qué región elegirías y qué revisarías antes de decidir?",
        answer: "Querétaro (`northamerica-south1`) es la candidata natural: está cerca de los usuarios y deja los datos en el país. Antes de decidir conviene revisar que los servicios que vas a usar estén disponibles ahí y comparar precios con una región de Estados Unidos. Lo importante es poder justificar la elección.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El tráfico entre regiones se cobra y suma demora. Error típico: la API en `us-central1` y la base de datos en `southamerica-east1`. Cada consulta cruza el continente. Mantén juntos los servicios que conversan mucho.",
      },
      {
        type: "check",
        question: "¿Qué configuración resiste mejor la caída de un centro de datos?",
        options: [
          "Una máquina virtual muy potente en una zona, con discos rápidos.",
          "Dos máquinas virtuales en la misma zona, una de reserva.",
          "Dos máquinas virtuales en dos zonas distintas de la misma región.",
          "La API en una región y la base de datos en otra, para repartir el riesgo.",
        ],
        answer: 2,
        explanation: "Dos máquinas en la misma zona caen juntas, y una sola máquina potente sigue siendo un único punto de falla. Repartir en zonas distintas es lo que da resistencia. Separar API y base en regiones distintas solo agrega demora.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes dónde vive cada cosa. Ahora toca la herramienta con la que vas a crear casi todo en esta ruta: la línea de comandos `gcloud`.",
      },
    ],
    keyTakeaways: [
      "Una región es un lugar del mundo; una zona es una parte independiente dentro de ella.",
      "Los recursos pueden ser zonales, regionales o globales, y eso define qué falla los afecta.",
      "Elige región por cercanía, leyes, servicios disponibles y precio.",
      "Mantén en la misma región los servicios que se hablan mucho.",
    ],
  },
  {
    slug: "gcp-gcloud-cloud-shell-y-apis",
    title: "gcloud, Cloud Shell y las APIs",
    summary: "Usa la CLI gcloud para elegir proyecto y región, habilitar APIs y cambiar de entorno con configuraciones con nombre, sin desplegar donde no querías.",
    skillId: "gcp",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "usar `gcloud` para elegir proyecto y región, habilitar una API y cambiar de entorno sin equivocarte.",
    blocks: [
      {
        type: "p",
        text: "La consola web de Google Cloud está bien para mirar, pero imagina repetir veinte clics cada vez que creas un entorno. Peor: no queda registro de qué hiciste. Por eso los equipos trabajan con comandos que se pueden copiar, revisar y automatizar.",
      },
      {
        type: "term",
        term: "API",
        definition: "la puerta por la que un programa le pide cosas a un servicio. En Google Cloud, cada servicio (Cloud Run, Cloud Storage…) tiene su API, y hay que activarla en el proyecto antes de usarlo.",
      },
      {
        type: "term",
        term: "gcloud",
        definition: "la herramienta de línea de comandos oficial de Google Cloud: escribes una orden en la terminal y ella llama a las APIs por ti.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. La consola web es pedir señalando fotos del menú; `gcloud` es dictarle el pedido exacto al mesero. Por detrás, los dos llegan a la misma cocina: las APIs. Lo que se hace con uno se puede hacer con el otro.",
      },
      { type: "h2", text: "Tus primeros comandos" },
      {
        type: "p",
        text: "Puedes instalar `gcloud` en tu computadora o usar **Cloud Shell**: una terminal en el navegador, ya conectada a tu cuenta, que se abre desde el ícono de terminal de la consola. Para empezar, Cloud Shell es lo más rápido.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Inicia sesión (en Cloud Shell ya lo estás)
gcloud auth login

# Elige con qué proyecto y región trabajas
gcloud config set project pedidos-dev-1234
gcloud config set run/region southamerica-east1

# Activa solo las APIs que vas a usar
gcloud services enable run.googleapis.com artifactregistry.googleapis.com

# ¿En qué proyecto y región estoy?
gcloud config list`,
        caption: "Cada comando dice qué servicio toca (`config`, `services`) y qué hace (`set`, `enable`).",
      },
      {
        type: "p",
        text: "Lee los comandos de arriba abajo. `auth login` abre el navegador para que inicies sesión. `config set project` fija el proyecto para los comandos siguientes, y `run/region` la región por defecto de Cloud Run. `services enable` activa las APIs. `config list` muestra qué proyecto y región están activos.",
      },
      {
        type: "check",
        question: "Ejecutas `gcloud run deploy` y recibes un error que dice que la API `run.googleapis.com` no está habilitada. ¿Qué haces?",
        options: [
          "Reinstalar `gcloud`, porque a tu versión le falta el comando de Cloud Run.",
          "Ejecutar `gcloud services enable run.googleapis.com` en ese proyecto.",
          "Cambiar de región, porque Cloud Run todavía no existe en la que elegiste.",
        ],
        answer: 1,
        explanation: "Las APIs se activan por proyecto. El comando existe; lo que falta es encender el servicio en ese proyecto. Es uno de los errores más comunes al empezar un proyecto nuevo.",
      },
      { type: "h2", text: "Configuraciones con nombre: no despliegues en el lugar equivocado" },
      {
        type: "p",
        text: "Cuando trabajas con desarrollo y producción, el peligro es olvidar qué proyecto tienes activo. Una **configuración con nombre** guarda proyecto, región y cuenta juntos, y cambias de una a otra con un solo comando.",
      },
      {
        type: "code",
        lang: "bash",
        code: `gcloud config configurations create pedidos-dev
gcloud config set project pedidos-dev-1234

gcloud config configurations create pedidos-prod
gcloud config set project pedidos-prod-4821

# Cambiar de entorno de forma explícita
gcloud config configurations activate pedidos-dev`,
      },
      {
        type: "try",
        prompt: "Abre Cloud Shell (o tu terminal) y ejecuta `gcloud config list`. ¿Qué proyecto aparece? Si no hay ninguno, ¿qué comando usarías para fijarlo?",
        answer: "La salida muestra la cuenta y, si está fijado, el proyecto bajo `[core]`. Si no aparece, lo fijas con `gcloud config set project TU-ID-DE-PROYECTO`. Recuerda que se usa el ID del proyecto, no su nombre.",
      },
      { type: "h2", text: "Credenciales para tus programas" },
      {
        type: "term",
        term: "ADC (Application Default Credentials)",
        definition: "la forma estándar en que las librerías de Google buscan credenciales solas: en tu computadora usan tu sesión; en la nube, la identidad del servicio donde corre el código.",
      },
      {
        type: "p",
        text: "`gcloud auth login` sirve para la terminal. Para que tu código local use tu identidad ejecuta `gcloud auth application-default login`. Así tu programa se conecta sin que guardes ninguna clave en el código, y en la nube el mismo código usa la identidad del servicio, sin cambiar nada.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Antes de un comando que crea o borra algo, mira qué proyecto está activo. Error típico: borrar recursos en producción creyendo que estabas en desarrollo. Las configuraciones con nombre y el flag `--project` en los scripts lo evitan.",
      },
      {
        type: "check",
        question: "Tu script de limpieza borra buckets viejos. ¿Cuál es la forma más segura de escribirlo?",
        options: [
          "Confiar en el proyecto activo de `gcloud`, porque siempre es el último que usaste.",
          "Pasar `--project=pedidos-dev-1234` de forma explícita en cada comando.",
          "Ejecutarlo desde la consola web para ver mejor.",
        ],
        answer: 1,
        explanation: "El proyecto activo depende de lo último que hizo cada persona en su terminal. Un `--project` explícito hace que el script haga siempre lo mismo, lo ejecute quien lo ejecute.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes la herramienta. Antes de crear recursos de verdad, toca la pregunta más importante de la nube: quién puede hacer qué. En Google Cloud la responde IAM.",
      },
    ],
    keyTakeaways: [
      "Todo en Google Cloud es una API; la consola y `gcloud` son dos formas de llamarlas.",
      "Las APIs se activan por proyecto con `gcloud services enable`.",
      "Las configuraciones con nombre y el flag `--project` evitan trabajar en el entorno equivocado.",
      "Con ADC tu código usa tu sesión en local y la identidad del servicio en la nube, sin claves.",
    ],
  },

  // ───────────────────────────── Quién puede hacer qué: IAM ─────────────────────────────
  {
    slug: "gcp-iam-principales-roles-y-politicas",
    title: "IAM: principales, roles y políticas",
    summary: "Cómo responde Google Cloud a «quién puede hacer qué sobre qué recurso»: principales, roles básicos, predefinidos y personalizados, y políticas de permiso.",
    skillId: "gcp",
    level: "principiante",
    minutes: 8,
    module: "Quién puede hacer qué: IAM",
    objective: "leer una política de IAM y decir quién puede hacer qué, y sobre qué recurso.",
    blocks: [
      {
        type: "p",
        text: "Llega una pasante al equipo de la app de delivery. Necesita ver los logs para aprender, pero no debería poder borrar la base de datos. Otra persona tiene que desplegar la API, pero no tocar la facturación. ¿Cómo le dices a Google Cloud qué puede hacer cada uno?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las tarjetas de acceso de un hospital. Cada tarjeta (rol) abre ciertas puertas (permisos), y recepción registra qué tarjeta tiene cada persona (política). La enfermera no tiene la tarjeta de farmacia, y nadie recibe la llave maestra «por si acaso».",
      },
      {
        type: "term",
        term: "Principal",
        definition: "quien pide hacer algo: una persona (`user:`), un grupo (`group:`), una cuenta de servicio de una app (`serviceAccount:`) o todo un dominio (`domain:`).",
      },
      {
        type: "term",
        term: "Rol",
        definition: "un paquete de permisos con nombre, como `roles/storage.objectViewer`, que permite leer archivos de Cloud Storage.",
      },
      {
        type: "term",
        term: "Política de permiso",
        definition: "la lista, pegada a un recurso, proyecto, carpeta u organización, que dice qué principales tienen qué roles ahí.",
      },
      { type: "h2", text: "Cómo se lee una política" },
      {
        type: "p",
        text: "En Google Cloud no le das permisos a una persona «en general»: los das **sobre algo**. Cada entrada de la política se llama *binding* y une un rol con uno o más principales. Mira esta, la del proyecto de producción:",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "bindings": [
    { "role": "roles/run.developer",
      "members": ["group:equipo-pedidos@delivery-ejemplo.com"] },
    { "role": "roles/logging.viewer",
      "members": ["user:pasante@delivery-ejemplo.com"] },
    { "role": "roles/cloudsql.client",
      "members": ["serviceAccount:sa-api@pedidos-prod-4821.iam.gserviceaccount.com"] }
  ],
  "etag": "BwYxR2c9kQM="
}`,
        caption: "Tres bindings: cada uno es «este rol, para estos principales».",
      },
      {
        type: "p",
        text: "Se lee así: el grupo del equipo puede desplegar y modificar servicios de Cloud Run; la pasante solo puede ver logs; y la app (su cuenta de servicio) puede conectarse a Cloud SQL. El `etag` es una huella de la versión de la política; lo vas a usar en la lección de mínimo privilegio.",
      },
      {
        type: "check",
        question: "Con la política de arriba, la pasante intenta desplegar una nueva versión de la API en Cloud Run. ¿Qué pasa?",
        options: [
          "Puede, porque está en el proyecto y eso le da acceso de lectura y despliegue.",
          "No puede: su único rol es `roles/logging.viewer`, que solo permite ver logs.",
          "Puede, porque los logs y Cloud Run son parte del mismo servicio.",
        ],
        answer: 1,
        explanation: "En IAM todo está negado salvo lo que un rol permite. Estar en una política no da acceso general: solo lo que dicen sus roles.",
      },
      { type: "h2", text: "Tres tipos de rol" },
      {
        type: "compare",
        caption: "Los tipos de rol de Google Cloud",
        columns: ["Qué son", "Cuándo usarlos"],
        rows: [
          { label: "Básicos (owner, editor, viewer)", values: ["Enormes: editor puede cambiar casi todo el proyecto", "Casi nunca, y menos en producción"] },
          { label: "Predefinidos", values: ["Hechos por Google para cada servicio, como `roles/pubsub.publisher`", "Tu opción por defecto"] },
          { label: "Personalizados", values: ["Una lista de permisos que armas tú", "Cuando ningún predefinido encaja"] },
        ],
      },
      {
        type: "p",
        text: "Los roles básicos vienen de la época en que Google Cloud tenía pocos servicios. `roles/viewer` parece inofensivo, pero deja leer casi todo el proyecto. Los predefinidos tienen nombres que dicen el servicio y la acción: `secretmanager.secretAccessor` lee secretos; `storage.objectCreator` sube archivos pero no los lee.",
      },
      {
        type: "try",
        prompt: "Alguien del equipo de soporte necesita ver los archivos que suben los restaurantes a un bucket, sin poder borrarlos. ¿Qué rol le darías y sobre qué? ¿Por qué no `roles/editor`?",
        answer: "`roles/storage.objectViewer` sobre ese bucket concreto. `roles/editor` le permitiría modificar casi cualquier cosa del proyecto, incluso borrar la base de datos. Lo correcto es el rol más chico que cubre la tarea, en el recurso más específico.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con `allUsers` (cualquiera en internet) y `allAuthenticatedUsers` (cualquier cuenta de Google del mundo, no solo las de tu empresa). Darle un rol a cualquiera de los dos sobre un bucket lo vuelve público.",
      },
      {
        type: "check",
        question: "Un compañero dice: «Le doy `roles/viewer` en el proyecto al bot de reportes; total, solo lee». ¿Qué le responderías?",
        options: [
          "Perfecto: un rol de solo lectura no tiene riesgo, porque el bot no puede cambiar nada.",
          "Que `viewer` deja leer casi todo el proyecto; mejor un rol de lectura solo para lo que el bot necesita.",
          "Que mejor le dé `roles/editor`, por si algún día el bot necesita escribir sus propios reportes.",
        ],
        answer: 1,
        explanation: "Leer también es peligroso: configuraciones, datos, nombres de recursos. Un rol predefinido como `roles/bigquery.dataViewer` sobre el dataset de reportes limita el daño si el bot se ve comprometido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En la política apareció un principal raro: `serviceAccount:sa-api@…`. No es una persona, es la identidad de una app. En la próxima lección vas a ver qué es una cuenta de servicio y por qué se usa sin claves.",
      },
    ],
    keyTakeaways: [
      "IAM responde quién (principal) puede hacer qué (rol) sobre qué recurso (dónde está la política).",
      "Una política es una lista de bindings: cada uno une un rol con uno o más principales.",
      "Evita los roles básicos; usa roles predefinidos y, si no alcanzan, personalizados.",
      "`allUsers` y `allAuthenticatedUsers` abren el recurso a todo internet.",
    ],
  },
  {
    slug: "gcp-cuentas-de-servicio-sin-claves",
    title: "Cuentas de servicio: la identidad de tu app",
    summary: "Qué es una cuenta de servicio, por qué crear una por app, por qué evitar la predeterminada y cómo usarla sin claves JSON, con metadatos y suplantación.",
    skillId: "gcp",
    level: "principiante",
    minutes: 8,
    module: "Quién puede hacer qué: IAM",
    objective: "crear una cuenta de servicio para una app y explicar por qué no hace falta una clave JSON para usarla.",
    blocks: [
      {
        type: "p",
        text: "Tu API de pedidos necesita leer un secreto y escribir en la base de datos. No es una persona: no puede iniciar sesión con usuario y contraseña. Entonces, ¿con qué identidad le pide permiso a Google Cloud?",
      },
      {
        type: "term",
        term: "Cuenta de servicio",
        definition: "una identidad para programas, no para personas. Tiene un correo como `sa-api@mi-proyecto.iam.gserviceaccount.com` y recibe roles igual que un usuario.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el gafete de un repartidor que entra a un edificio de oficinas. No es empleado, pero tiene una credencial que solo abre la recepción y el ascensor de carga. Si pierde el gafete, se desactiva uno solo y el resto del edificio sigue igual.",
      },
      { type: "h2", text: "Una cuenta por app, con lo justo" },
      {
        type: "p",
        text: "Crea **una cuenta de servicio por aplicación** y dale solo los roles que necesita, sobre los recursos que usa. Si la API de pedidos y el worker de facturación comparten cuenta, un fallo en uno le da al atacante los permisos de ambos.",
      },
      {
        type: "code",
        lang: "bash",
        code: `gcloud iam service-accounts create sa-api-pedidos \\
  --display-name="API de pedidos"
SA=sa-api-pedidos@pedidos-prod-4821.iam.gserviceaccount.com

# Puede leer solo ESTE secreto
gcloud secrets add-iam-policy-binding db-password \\
  --member="serviceAccount:$SA" \\
  --role=roles/secretmanager.secretAccessor

# Y conectarse a Cloud SQL (este rol se da en el proyecto)
gcloud projects add-iam-policy-binding pedidos-prod-4821 \\
  --member="serviceAccount:$SA" --role=roles/cloudsql.client`,
        caption: "La barra invertida al final de una línea continúa el comando en la siguiente.",
      },
      {
        type: "p",
        text: "Fíjate en la diferencia: el permiso del secreto se da **sobre el secreto** (`gcloud secrets add-iam-policy-binding`), y el de Cloud SQL sobre el proyecto, porque ese servicio no permite darlo por instancia. Siempre que el servicio lo permita, da el rol en el recurso concreto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No uses la cuenta de servicio predeterminada de Compute Engine (la que termina en `-compute@developer.gserviceaccount.com`). Durante años recibía `roles/editor` en todo el proyecto, y muchas apps la usan sin que nadie lo note. Crea siempre una propia.",
      },
      {
        type: "check",
        question: "La API de pedidos y el worker que envía correos usan la misma cuenta de servicio, con los roles de ambos. Un atacante encuentra un fallo en el worker. ¿Qué consigue?",
        options: [
          "Solo los permisos de enviar correos.",
          "Los permisos de las dos apps, porque comparten identidad.",
          "Nada, porque las cuentas de servicio no se pueden usar desde fuera.",
        ],
        answer: 1,
        explanation: "La cuenta de servicio es la identidad completa. Si dos apps la comparten, comprometer una entrega los permisos de las dos. Con una cuenta por app, el daño queda acotado.",
      },
      { type: "h2", text: "¿Y la contraseña de la app? No hace falta" },
      {
        type: "term",
        term: "Clave de cuenta de servicio",
        definition: "un archivo JSON con una credencial privada que permite actuar como la cuenta de servicio desde cualquier lugar. No vence sola.",
      },
      {
        type: "p",
        text: "Cuando tu código corre en Google Cloud (Cloud Run, GKE, Compute Engine), pide tokens de corta duración a un servidor interno de metadatos, y ese servidor responde con la identidad de la cuenta de servicio asignada. Las librerías lo hacen solas gracias a ADC. **No hay ningún archivo que guardar ni que perder.**",
      },
      {
        type: "diagram",
        caption: "Sin claves: el código pide un token temporal y Google responde según la cuenta asignada al servicio.",
        layout: "flow",
        nodes: [
          { label: "Tu código", sub: "en Cloud Run" },
          { label: "Servidor de metadatos", sub: "dentro de Google Cloud" },
          { label: "Token temporal", sub: "dura alrededor de una hora", highlight: true },
          { label: "API de Google", sub: "verifica los roles" },
        ],
      },
      {
        type: "p",
        text: "¿Y para probar en tu computadora como si fueras la app? Usa la **suplantación**: si tienes el rol `roles/iam.serviceAccountTokenCreator` sobre la cuenta, `gcloud` te presta su identidad por un rato, sin bajar ninguna clave.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Lista los archivos del bucket con los permisos de la app, no los tuyos
gcloud storage ls gs://pedidos-prod-4821-subidas \\
  --impersonate-service-account=sa-api-pedidos@pedidos-prod-4821.iam.gserviceaccount.com`,
      },
      {
        type: "try",
        prompt: "Un tutorial te dice: «Crea una clave JSON de la cuenta de servicio y súbela con tu app». Tu app va a correr en Cloud Run. ¿Qué harías en su lugar?",
        answer: "Asignarle la cuenta de servicio al servicio de Cloud Run al desplegarlo (`--service-account=...`). La librería obtiene tokens del servidor de metadatos sola. La clave JSON sobra y es un riesgo: puede terminar en el repositorio o en la imagen del contenedor.",
      },
      {
        type: "check",
        question: "¿Por qué una clave JSON de cuenta de servicio es más peligrosa que el token que entrega el servidor de metadatos?",
        options: [
          "Porque la clave da más roles que el token, ya que incluye los permisos del proyecto entero.",
          "Porque la clave no vence sola y funciona desde cualquier lugar: si se filtra, sirve hasta que la borren.",
          "Porque el token no se puede usar con `gcloud` y la clave sí, desde cualquier herramienta.",
        ],
        answer: 1,
        explanation: "Los roles son los mismos; la diferencia es la vida útil y el alcance. El token dura poco y se obtiene solo desde dentro del servicio. La clave filtrada en un repositorio sigue funcionando meses. Muchas organizaciones nuevas ya bloquean crear claves por defecto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes personas, grupos y apps con identidad. Falta lo más difícil: dar a cada uno solo lo que necesita. Eso es mínimo privilegio, y lo vas a practicar limpiando una política real.",
      },
    ],
    keyTakeaways: [
      "Una cuenta de servicio es la identidad de un programa y recibe roles como un usuario.",
      "Crea una por app, con roles sobre los recursos concretos que usa.",
      "Evita la cuenta predeterminada de Compute Engine, que suele tener permisos de más.",
      "En Google Cloud no hacen falta claves JSON: usa el servidor de metadatos y la suplantación.",
    ],
  },
  {
    slug: "gcp-iam-minimo-privilegio",
    title: "Mínimo privilegio en la práctica",
    summary: "Convierte una política de IAM con roles básicos y usuarios sueltos en una con roles predefinidos, grupos, recursos concretos y condiciones, sin pisar cambios.",
    skillId: "gcp",
    level: "intermedio",
    minutes: 9,
    module: "Quién puede hacer qué: IAM",
    objective: "limpiar una política de IAM con roles amplios y reemplazarlos por roles predefinidos, a grupos y sobre el recurso justo.",
    blocks: [
      {
        type: "p",
        text: "Te toca revisar el proyecto de producción de la app de delivery. Encuentras a cinco personas con `roles/owner`, una cuenta de servicio con `roles/editor` y un exempleado que todavía tiene acceso. Nadie sabe bien por qué. Así terminan casi todos los proyectos que crecieron sin reglas.",
      },
      {
        type: "term",
        term: "Mínimo privilegio",
        definition: "dar a cada persona o app solo los permisos que necesita para su tarea, sobre los recursos que usa, y nada más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como prestar tu auto a alguien para que lo lleve al taller. Le das la llave del auto, no la de tu casa. Y si solo lo va a usar hoy, se la pides de vuelta por la noche.",
      },
      { type: "h2", text: "Cuatro reglas para limpiar una política" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Roles predefinidos, no básicos:** cambia `owner` y `editor` por el rol del servicio que realmente usan.",
          "**Grupos, no personas:** da el rol a `group:equipo@…` y maneja quién entra y sale en el grupo.",
          "**El recurso más chico posible:** un bucket o un secreto antes que todo el proyecto.",
          "**Temporal si es temporal:** usa una condición con fecha de vencimiento.",
        ],
      },
      {
        type: "p",
        text: "La regla de los grupos tiene un beneficio enorme: cuando alguien se va de la empresa, lo sacas del grupo y pierde todos los accesos de golpe. Si los roles estaban dados persona por persona, tienes que buscarlos en cada proyecto.",
      },
      {
        type: "check",
        question: "Ana, Luis y Marta despliegan la API. Hoy cada uno tiene `roles/owner` en el proyecto. ¿Qué cambio aplica mejor las reglas?",
        options: [
          "Darles `roles/editor` a los tres, que es más chico que owner y alcanza para desplegar.",
          "Crear el grupo `plataforma@…`, meterlos y darle al grupo `roles/run.admin`.",
          "Dejar owner solo a Ana y que ella despliegue por los demás.",
        ],
        answer: 1,
        explanation: "`editor` sigue siendo un rol básico enorme. Un rol predefinido de Cloud Run dado a un grupo cubre la tarea y se mantiene fácil. Concentrar todo en una persona no reduce el riesgo, solo lo mueve.",
      },
      { type: "h2", text: "Permisos con fecha de vencimiento" },
      {
        type: "term",
        term: "Condición de IAM",
        definition: "una regla dentro de un binding que limita cuándo o dónde aplica el rol, por ejemplo «solo hasta el 20 de diciembre».",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "role": "roles/run.admin",
  "members": ["group:guardia@delivery-ejemplo.com"],
  "condition": {
    "title": "incidente-temporal",
    "expression": "request.time < timestamp('2026-12-20T00:00:00Z')"
  }
}`,
        caption: "Las políticas con condiciones deben declarar `\"version\": 3`.",
      },
      {
        type: "p",
        text: "El grupo de guardia puede administrar Cloud Run hasta la fecha indicada; después, el binding deja de valer solo. Ya no dependes de que alguien se acuerde de quitar el acceso cuando termina el incidente.",
      },
      { type: "h2", text: "Cambiar una política sin pisar a nadie" },
      {
        type: "term",
        term: "etag",
        definition: "una huella de la versión de una política. Si otra persona la cambió desde que la leíste, la huella no coincide y Google rechaza tu escritura en lugar de borrar sus cambios.",
      },
      {
        type: "p",
        text: "Para cambios grandes se sigue el ciclo **leer, modificar, escribir**. Lees la política con `get-iam-policy`, la editas conservando el `etag` y la aplicas con `set-iam-policy`. Ojo: `set-iam-policy` **reemplaza la política completa**; lo que no esté en tu archivo se elimina.",
      },
      {
        type: "code",
        lang: "bash",
        code: `gcloud projects get-iam-policy pedidos-prod-4821 --format=json > politica.json
# ...editas politica.json sin tocar el campo "etag"...
gcloud projects set-iam-policy pedidos-prod-4821 politica.json`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir la política desde cero en vez de partir de la leída. Al aplicarla borras bindings que no conocías, como los de los agentes de servicio de Google, y servicios enteros dejan de funcionar.",
      },
      {
        type: "try",
        prompt: "Esta política tiene: `roles/editor` para `serviceAccount:sa-api@…`, `roles/owner` para `user:ana@…` y `roles/viewer` para `allAuthenticatedUsers`. La API solo se conecta a Cloud SQL y publica en Pub/Sub. ¿Cómo la dejarías?",
        answer: "La cuenta de la API pasa a tener `roles/cloudsql.client` y `roles/pubsub.publisher`. Ana entra a un grupo (por ejemplo `plataforma@…`) que recibe un rol predefinido como `roles/run.admin`. El binding de `allAuthenticatedUsers` se elimina: abre el proyecto a cualquier cuenta de Google. Y conservas el `etag` original.",
      },
      {
        type: "p",
        text: "Dos herramientas ayudan. El **Recomendador de IAM** sugiere quitar permisos que no se usaron en los últimos meses. El **Policy Troubleshooter** te dice qué binding concede o niega un permiso cuando alguien recibe un error 403 y no sabes por qué.",
      },
      {
        type: "check",
        question: "Ejecutas `set-iam-policy` y recibes un error de conflicto por el `etag`. ¿Qué significa y qué haces?",
        options: [
          "Que el archivo JSON está mal escrito; lo corriges y reintentas con el mismo `etag` que tenías antes.",
          "Que alguien cambió la política después de que la leíste: la lees de nuevo, reaplicas tu cambio y la escribes.",
          "Que no tienes permisos para cambiar la política; pides `roles/owner` y vuelves a intentar.",
        ],
        answer: 1,
        explanation: "El conflicto de `etag` es una protección: evita que borres el cambio de otra persona. La solución es repetir el ciclo leer, modificar, escribir con la versión actual.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con IAM en orden, ya puedes crear recursos sin miedo. El primero es el más usado de todos: Cloud Storage, donde se guardan archivos de cualquier tamaño.",
      },
    ],
    keyTakeaways: [
      "Mínimo privilegio: solo lo necesario, sobre el recurso justo, por el tiempo justo.",
      "Cambia roles básicos por predefinidos y da los roles a grupos, no a personas.",
      "Las condiciones de IAM permiten accesos que vencen solos.",
      "`set-iam-policy` reemplaza todo: parte de la política leída y conserva el `etag`.",
    ],
    practice: ["gcp-politica-iam-sin-roles-basicos"],
  },

  // ───────────────────────────── Guardar archivos: Cloud Storage ─────────────────────────────
  {
    slug: "gcp-cloud-storage-buckets-clases-y-ciclo-de-vida",
    title: "Cloud Storage: buckets, clases y ciclo de vida",
    summary: "Guarda archivos en buckets de Cloud Storage: ubicación permanente, clases Standard a Archive, versionado y reglas de ciclo de vida que abaratan lo viejo.",
    skillId: "gcp",
    level: "principiante",
    minutes: 8,
    module: "Guardar archivos: Cloud Storage",
    objective: "crear un bucket en la ubicación correcta y diseñar reglas de ciclo de vida para archivos viejos y versiones.",
    blocks: [
      {
        type: "p",
        text: "La app de delivery guarda las fotos de los platos y los comprobantes de pago en el disco de su servidor. El disco se llena, y cuando el servidor muere, las fotos se van con él. Hace falta un lugar aparte, casi infinito y que no dependa de ninguna máquina.",
      },
      {
        type: "term",
        term: "Bucket",
        definition: "un contenedor de archivos en Cloud Storage, con un nombre único en todo el mundo, como `pedidos-prod-4821-fotos`.",
      },
      {
        type: "term",
        term: "Objeto",
        definition: "cada archivo guardado en un bucket, junto con sus datos extra (tipo de archivo, fecha). Su nombre puede tener barras, como `restaurante-12/pizza.jpg`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un depósito de cajas. El bucket es el depósito y cada objeto es una caja con etiqueta. Las barras del nombre parecen carpetas, pero son solo parte de la etiqueta: no hay estantes de verdad.",
      },
      { type: "h2", text: "Crear un bucket: la ubicación es para siempre" },
      {
        type: "code",
        lang: "bash",
        code: `gcloud storage buckets create gs://pedidos-prod-4821-fotos \\
  --location=southamerica-east1 \\
  --default-storage-class=STANDARD \\
  --uniform-bucket-level-access

gcloud storage cp pizza.jpg gs://pedidos-prod-4821-fotos/restaurante-12/
gcloud storage ls gs://pedidos-prod-4821-fotos/restaurante-12/`,
        caption: "`gcloud storage` reemplaza a la herramienta vieja `gsutil`.",
      },
      {
        type: "p",
        text: "El primer comando crea el bucket en São Paulo con la clase Standard y acceso uniforme (lo verás en la próxima lección). El segundo sube una foto y el tercero lista lo que hay bajo ese prefijo. La **ubicación** puede ser una región, dos regiones o una multirregión como `US`, y no se puede cambiar después.",
      },
      {
        type: "check",
        question: "Creaste el bucket en `us-central1` y después te das cuenta de que tus usuarios están en Chile. ¿Qué puedes hacer?",
        options: [
          "Editar la ubicación del bucket a `southamerica-west1` desde su configuración.",
          "Crear un bucket nuevo en la región correcta y copiar los objetos.",
          "Nada: la ubicación no afecta la velocidad.",
        ],
        answer: 1,
        explanation: "La ubicación de un bucket es permanente. La única salida es crear otro y mover los datos. Por eso conviene pensarla antes de crear el bucket.",
      },
      { type: "h2", text: "Clases de almacenamiento: pagar según cuánto lees" },
      {
        type: "p",
        text: "No todos los archivos se usan igual. Las fotos de los platos se ven a diario; los comprobantes del año pasado casi nunca, pero hay que guardarlos por ley. Cloud Storage cobra distinto según la **clase**:",
      },
      {
        type: "compare",
        caption: "Clases de almacenamiento: guardar más barato cuesta más al leer",
        columns: ["Para qué", "Tiempo mínimo"],
        rows: [
          { label: "Standard", values: ["Lo que se lee seguido", "Ninguno"] },
          { label: "Nearline", values: ["Se lee alrededor de una vez al mes", "30 días"] },
          { label: "Coldline", values: ["Se lee unas pocas veces al año", "90 días"] },
          { label: "Archive", values: ["Casi nunca, como respaldo o por ley", "365 días"] },
        ],
      },
      {
        type: "p",
        text: "En todas las clases el archivo se lee al instante; lo que cambia es el precio. Las clases frías cobran menos por guardar y más por leer, y si borras antes del tiempo mínimo pagas igual ese mínimo. Si no sabes cómo se usarán los datos, **Autoclass** mueve cada objeto de clase según su uso.",
      },
      { type: "h2", text: "Ciclo de vida y versiones" },
      {
        type: "term",
        term: "Regla de ciclo de vida",
        definition: "una instrucción que le das al bucket para que cambie de clase o borre objetos solo, según su edad u otras condiciones.",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "rule": [
    { "action": { "type": "SetStorageClass", "storageClass": "COLDLINE" },
      "condition": { "age": 90, "matchesPrefix": ["comprobantes/"] } },
    { "action": { "type": "Delete" },
      "condition": { "daysSinceNoncurrentTime": 30 } }
  ]
}`,
        caption: "Se aplica con `gcloud storage buckets update gs://… --lifecycle-file=ciclo.json`.",
      },
      {
        type: "p",
        text: "La primera regla pasa a Coldline los comprobantes con más de 90 días. La segunda borra las **versiones viejas** 30 días después de ser reemplazadas. Las versiones existen si activas el **versionado** (`--versioning`): al sobrescribir o borrar un objeto, la copia anterior se guarda y puedes recuperarla.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Versionado sin regla de ciclo de vida es una factura que crece en silencio: cada cambio guarda otra copia para siempre. Actívalos juntos.",
      },
      {
        type: "try",
        prompt: "Los comprobantes de pago se consultan mucho el primer mes, casi nunca después, y deben conservarse cinco años. Diseña en palabras las reglas de ciclo de vida.",
        answer: "Una propuesta: subir en Standard; a los 30 días pasar a Nearline o Coldline; al año pasar a Archive; y borrar a los cinco años (alrededor de 1.825 días de edad). Si hay versionado, agregar una regla que borre versiones no actuales después de un tiempo.",
      },
      {
        type: "check",
        question: "Activaste el versionado en el bucket de fotos. Un restaurante cambia la foto de su pizza cada semana. Un año después, ¿qué pasa si no tienes reglas de ciclo de vida?",
        options: [
          "Nada: solo se guarda la última foto.",
          "Se guardan unas 52 versiones de esa foto y pagas por todas.",
          "Google borra las versiones viejas a los 30 días, aunque no tengas reglas.",
        ],
        answer: 1,
        explanation: "El versionado guarda cada versión anterior hasta que alguien la borra. Sin una regla `Delete` para versiones no actuales, se acumulan indefinidamente.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus archivos ya están ordenados y no te cuestan de más. Ahora lo más importante: que nadie que no deba pueda verlos. En la próxima lección vas a dejar el bucket privado y compartir un archivo puntual de forma segura.",
      },
    ],
    keyTakeaways: [
      "Un bucket guarda objetos; las barras del nombre son prefijos, no carpetas reales.",
      "La ubicación del bucket es permanente: elígela antes de crearlo.",
      "Las clases frías cobran menos por guardar y más por leer, con un tiempo mínimo.",
      "Combina versionado con reglas de ciclo de vida para no acumular copias para siempre.",
    ],
  },
];

export default lessons;
