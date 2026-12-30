import type { Lesson } from "../../types";

/** Azure desde cero (formato guiado): primeros pasos y quién puede hacer qué. Ver docs/curriculum/azure.md. */
const lessons: Lesson[] = [
  // ───────────────────────────── Primeros pasos ─────────────────────────────
  {
    slug: "azure-que-es-azure-y-como-se-paga",
    title: "Qué es Azure y cómo se paga",
    summary: "Qué ofrece Microsoft Azure, cómo se cobra cada tipo de servicio y por qué tu primer paso debe ser un presupuesto con alertas.",
    skillId: "azure",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué tipo de servicios ofrece Azure, cómo se cobra cada uno y por qué crear un presupuesto con alertas el primer día.",
    blocks: [
      {
        type: "p",
        text: "Imagina que trabajas en una tienda online de ropa en Ciudad de México. La app corre en un servidor viejo de la oficina, y cada Buen Fin (el gran fin de semana de ofertas en México) se cae justo cuando más se vende. Tu jefa te dice: «Vamos a mudarnos a Azure». ¿Qué significa eso, concretamente, y cuánto va a costar?",
      },
      {
        type: "term",
        term: "Nube",
        definition: "computadoras, discos y redes de otra empresa, ubicadas en sus centros de datos, que alquilas por internet en minutos y pagas según lo que usas.",
      },
      {
        type: "p",
        text: "**Microsoft Azure** es la nube de Microsoft, una de las tres más grandes junto con AWS y Google Cloud. Tiene centros de datos en decenas de países, incluidos Brasil, México y Chile. Tú no ves las máquinas: pides lo que necesitas desde una página web o un comando y en minutos está listo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el servicio de luz. No construyes una central eléctrica en tu casa: enchufas y pagas lo que consumes cada mes. Azure hace lo mismo con computadoras. La comparación se rompe en un punto: la luz se corta si no pagas, pero en la nube lo que dejas encendido sigue sumando a la factura aunque nadie lo use.",
      },
      { type: "h2", text: "Qué hay dentro de Azure" },
      {
        type: "term",
        term: "Recurso",
        definition: "cada cosa que creas en Azure y que puede costar dinero: una máquina virtual, una base de datos, una cuenta para guardar archivos, una red.",
      },
      {
        type: "p",
        text: "Azure tiene cientos de servicios, pero casi todo cae en pocas familias. En esta ruta vas a usar una o dos de cada una, siempre empezando por el problema que resuelven:",
      },
      {
        type: "list",
        items: [
          "**Cómputo:** donde corre tu código, desde una máquina virtual entera hasta una función que se ejecuta cuando llega un evento.",
          "**Almacenamiento y bases de datos:** archivos, tablas y documentos.",
          "**Redes:** cómo se conectan tus recursos entre sí y con internet.",
          "**Identidad y seguridad:** quién puede entrar y qué puede hacer.",
          "**Operación:** logs, alertas, costos y reglas para toda la empresa.",
        ],
      },
      {
        type: "check",
        question: "La tienda quiere guardar las fotos de sus productos en Azure. ¿En qué familia de servicios buscarías?",
        options: [
          "Cómputo, porque las fotos se muestran en la app.",
          "Almacenamiento, porque se trata de guardar archivos.",
          "Redes, porque las fotos viajan por internet hasta los clientes.",
        ],
        answer: 1,
        explanation: "Guardar archivos es almacenamiento. Que después se muestren en la app o viajen por la red no cambia qué tipo de servicio los guarda.",
      },
      { type: "h2", text: "Cómo se cobra" },
      {
        type: "p",
        text: "Cada servicio tiene su forma de medir el uso. No necesitas memorizar precios, que cambian según la región y el tiempo, pero sí entender qué hace crecer cada línea de la factura:",
      },
      {
        type: "compare",
        caption: "Qué se mide en algunos servicios típicos",
        columns: ["Qué te cobran", "Ejemplo"],
        rows: [
          { label: "Máquina virtual", values: ["Horas encendida, según su tamaño", "Una VM prendida todo el mes, aunque nadie la use"] },
          { label: "Almacenamiento", values: ["Gigabytes guardados y operaciones", "Fotos de productos que se leen mucho"] },
          { label: "Funciones", values: ["Ejecuciones y tiempo de cómputo", "Una función que procesa cada pedido"] },
          { label: "Tráfico de salida", values: ["Datos que salen de Azure hacia internet", "Usuarios descargando imágenes"] },
        ],
      },
      {
        type: "p",
        text: "Muchos servicios tienen una capa gratuita con límites, y las cuentas nuevas suelen recibir un crédito inicial por tiempo limitado. Es ideal para aprender, pero lee las condiciones: cuando el crédito se termina o vence, lo que sigue encendido empieza a cobrarse.",
      },
      {
        type: "try",
        prompt: "Mira la tabla de arriba. Creas una máquina virtual para practicar un sábado y te olvidas de ella. ¿Qué pasa con la factura? ¿Y si en lugar de eso hubieras usado una función que nadie llama?",
        answer: "La máquina virtual cobra por cada hora encendida, así que sigue sumando todo el mes aunque no la uses. La función cobra por ejecución: si nadie la llama, el costo es prácticamente nulo. Por eso, con recursos que cobran por tiempo, el riesgo es olvidarlos prendidos.",
      },
      { type: "h2", text: "Tu primera tarea: un presupuesto con alertas" },
      {
        type: "term",
        term: "Presupuesto",
        definition: "un monto mensual que defines en Azure (en la sección Cost Management) para que te avise por correo cuando el gasto se acerca o supera ese límite.",
      },
      {
        type: "p",
        text: "Antes de crear cualquier cosa, entra al portal de Azure, busca **Cost Management** y crea un presupuesto con alertas, por ejemplo al 50 %, 80 % y 100 % del monto. Así te enteras de un gasto raro el mismo día, no cuando llega la tarjeta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un presupuesto avisa, pero no apaga nada por sí solo. Si llega la alerta, eres tú quien tiene que entrar y detener o borrar lo que sobra. Error típico de principiante: creer que el presupuesto es un tope.",
      },
      {
        type: "check",
        question: "Configuraste un presupuesto de 20 dólares con alerta al 100 %. Un día llega el correo de alerta. ¿Qué pasó con tus recursos?",
        options: [
          "Azure los detuvo automáticamente para no pasarse del monto que configuraste en el presupuesto.",
          "Siguen funcionando y cobrando: la alerta solo te avisa, tienes que actuar tú.",
          "Azure borró los recursos más caros y dejó encendidos los demás.",
        ],
        answer: 1,
        explanation: "Los presupuestos de Azure notifican, no frenan. Se pueden conectar a una automatización que apague cosas, pero eso lo configuras tú; por defecto, todo sigue corriendo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es Azure y cómo cuidar la billetera. Antes de crear tu primer recurso, necesitas entender cómo organiza Azure todo lo que creas: tenants, suscripciones y grupos de recursos.",
      },
    ],
    keyTakeaways: [
      "Azure es la nube de Microsoft: alquilas cómputo, almacenamiento, redes y seguridad por internet.",
      "Cada servicio cobra por algo distinto: horas encendido, gigabytes guardados, ejecuciones o datos que salen.",
      "Lo que cobra por tiempo sigue cobrando aunque nadie lo use: apaga o borra lo que no necesitas.",
      "Crea un presupuesto con alertas el primer día, sabiendo que avisa pero no apaga nada.",
    ],
  },
  {
    slug: "azure-tenants-suscripciones-y-grupos-de-recursos",
    title: "Cómo se organiza todo: tenant, suscripciones y grupos de recursos",
    summary: "La jerarquía de Azure: tenant, grupos de administración, suscripciones, grupos de recursos y recursos, y cómo se heredan los permisos.",
    skillId: "azure",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "ubicar un recurso en la jerarquía de Azure y decidir en qué grupo de recursos va cada parte de una app.",
    blocks: [
      {
        type: "p",
        text: "La tienda online tiene tres equipos: pedidos, pagos y catálogo. Cada uno crea bases de datos, servidores y redes. A los seis meses nadie sabe qué es de quién, cuánto gasta cada equipo ni qué se puede borrar. Azure tiene una estructura pensada justamente para evitar ese desorden.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un archivo de oficina. El edificio es la empresa; cada mueble tiene una cuenta de gastos propia; dentro hay carpetas, y en cada carpeta, documentos. Si tiras una carpeta, tiras todo lo que tiene adentro. En Azure, los muebles son las suscripciones y las carpetas, los grupos de recursos.",
      },
      { type: "h2", text: "Los cinco niveles" },
      {
        type: "term",
        term: "Tenant",
        definition: "el espacio de tu organización en Microsoft Entra ID, donde viven sus usuarios, grupos y aplicaciones. Es lo que verifica quién eres cuando entras a Azure.",
      },
      {
        type: "term",
        term: "Suscripción",
        definition: "la cuenta de facturación de Azure: todo recurso pertenece a exactamente una, y su gasto se cobra ahí. También tiene límites (cuotas) de cuántas cosas puedes crear.",
      },
      {
        type: "term",
        term: "Grupo de recursos",
        definition: "una carpeta lógica dentro de una suscripción que agrupa recursos que nacen, se despliegan y se borran juntos.",
      },
      {
        type: "diagram",
        caption: "De arriba hacia abajo: tenant, grupo de administración, suscripción, grupo de recursos y, adentro, los recursos reales.",
        layout: "nested",
        root: {
          label: "Tenant de la tienda",
          sub: "usuarios y grupos (Entra ID)",
          children: [
            {
              label: "Grupo de administración: Producción",
              sub: "reglas para muchas suscripciones",
              children: [
                {
                  label: "Suscripción: tienda-prod",
                  sub: "aquí se factura",
                  children: [
                    { label: "rg-pedidos-prod", sub: "app, base y secretos de pedidos", highlight: true },
                    { label: "rg-pagos-prod", sub: "todo lo de pagos" },
                  ],
                },
              ],
            },
          ],
        },
      },
      {
        type: "p",
        text: "Los **grupos de administración** son opcionales: sirven cuando una empresa tiene muchas suscripciones y quiere aplicar reglas a todas de una vez. Si estás aprendiendo con tu propia cuenta, tendrás un tenant, una suscripción y los grupos de recursos que crees.",
      },
      {
        type: "check",
        question: "Quieres saber cuánto gastó en total el entorno de producción de la tienda el mes pasado. ¿Qué nivel de la jerarquía te da esa respuesta más directamente?",
        options: [
          "El tenant, porque ahí están los usuarios y sus permisos.",
          "La suscripción, porque es la unidad de facturación.",
          "Cada recurso por separado, sumándolos a mano.",
        ],
        answer: 1,
        explanation: "La suscripción es donde se factura. Por eso muchas empresas usan una suscripción por entorno (producción, pruebas) o por aplicación: el gasto queda separado sin hacer cuentas.",
      },
      { type: "h2", text: "Los permisos bajan como una cascada" },
      {
        type: "p",
        text: "Lo que configuras en un nivel se **hereda** hacia abajo. Si le das a alguien permiso de lectura en una suscripción, puede leer todos sus grupos de recursos y todos sus recursos. Lo mismo pasa con las reglas de la empresa, que verás al final de la ruta.",
      },
      {
        type: "p",
        text: "La consecuencia práctica: los permisos amplios se dan arriba, a muy pocas personas, y los permisos de una app se dan lo más abajo posible, en su grupo de recursos o en un recurso puntual.",
      },
      { type: "h2", text: "Cómo armar buenos grupos de recursos" },
      {
        type: "p",
        text: "La regla de oro: agrupa lo que comparte **ciclo de vida**, es decir, lo que se crea y se borra junto. La app de pedidos, su base de datos y su bóveda de secretos van en `rg-pedidos-prod`. Si mañana se da de baja pedidos, borras ese grupo y no queda basura.",
      },
      {
        type: "code",
        lang: "bash",
        caption: "Crear un grupo de recursos con etiquetas desde la terminal (vas a instalar la CLI en la lección 4)",
        code: `# Un grupo para todo lo de pedidos en producción
az group create \\
  --name rg-pedidos-prod \\
  --location brazilsouth \\
  --tags entorno=prod equipo=pedidos`,
      },
      {
        type: "p",
        text: "`--name` es el nombre del grupo, `--location` la región donde Azure guarda sus datos de control y `--tags` agrega **etiquetas**: pares clave-valor que no cambian cómo funciona nada, pero permiten filtrar costos por equipo o entorno y saber a quién llamar si algo falla.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Borrar un grupo de recursos borra todo lo que contiene, y casi nada se puede recuperar. Error típico: crear un grupo «rg-pruebas», meter ahí algo que después se usa en producción y borrarlo para limpiar.",
      },
      {
        type: "try",
        prompt: "La tienda tiene una base de datos de clientes que usan pedidos, pagos y catálogo. ¿La pondrías en `rg-pedidos-prod`? ¿Dónde sí?",
        answer: "En `rg-pedidos-prod` no: si un día se da de baja pedidos y se borra su grupo, se perdería una base que usan otros dos equipos. Va en un grupo propio, como `rg-clientes-prod`, porque tiene su propio ciclo de vida.",
      },
      {
        type: "check",
        question: "¿Cuál de estos grupos de recursos está mejor pensado?",
        options: [
          "`rg-todas-las-bases-de-datos`, con las bases de todos los equipos juntas.",
          "`rg-catalogo-prod`, con la app de catálogo, su base y su almacenamiento de imágenes.",
          "Un único `rg-tienda` con absolutamente todo, para encontrarlo fácil.",
          "Un grupo por cada recurso suelto, para aislar los permisos.",
        ],
        answer: 1,
        explanation: "Agrupar por tipo de recurso mezcla ciclos de vida distintos, y un grupo gigante impide borrar o dar permisos por partes. Un grupo por app y entorno sigue la regla: lo que vive y muere junto, va junto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cada grupo de recursos y cada recurso vive en una región. En la próxima lección ves qué son las regiones y las zonas de disponibilidad, y cómo elegir dónde poner tu app.",
      },
    ],
    keyTakeaways: [
      "La jerarquía es tenant, grupos de administración, suscripciones, grupos de recursos y recursos.",
      "La suscripción es la unidad de facturación y de cuotas.",
      "Permisos y reglas se heredan hacia abajo: lo amplio arriba y para pocos, lo de cada app abajo.",
      "Un grupo de recursos agrupa lo que nace y muere junto; borrarlo borra todo su contenido.",
    ],
  },
  {
    slug: "azure-regiones-y-zonas-de-disponibilidad",
    title: "Regiones y zonas de disponibilidad",
    summary: "Dónde vive tu app en Azure: regiones, zonas de disponibilidad, recursos zonales y redundantes por zona, y cómo elegir una región.",
    skillId: "azure",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "elegir una región para un proyecto y explicar la diferencia entre un recurso zonal y uno redundante por zona.",
    blocks: [
      {
        type: "p",
        text: "Cuando creas cualquier recurso, Azure te pregunta la ubicación. La tienda tiene clientes en México, Colombia y Argentina. ¿Conviene poner todo en Brasil, en México o en Estados Unidos? Esa decisión afecta la velocidad, el precio y qué pasa cuando falla un centro de datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un banco con sucursales. Opera en varias ciudades, y en cada ciudad tiene varias sucursales en barrios distintos, con su propia luz. Si una sucursal se inunda, las demás de la ciudad siguen atendiendo. Las ciudades son las regiones; las sucursales, las zonas de disponibilidad.",
      },
      {
        type: "term",
        term: "Región",
        definition: "una zona geográfica donde Azure tiene centros de datos, con un código como `brazilsouth` (São Paulo), `mexicocentral` (Querétaro) o `eastus2` (Virginia).",
      },
      {
        type: "term",
        term: "Zona de disponibilidad",
        definition: "uno o más centros de datos dentro de una región, con electricidad, refrigeración y red propias. Una región con zonas tiene al menos tres.",
      },
      { type: "h2", text: "Zonal o redundante por zona" },
      {
        type: "p",
        text: "No todos los recursos usan las zonas igual. Algunos se crean en una zona concreta y, si esa zona falla, caen. Otros los reparte Azure entre zonas por ti. Saber cuál es cuál te dice qué tienes que hacer tú para que la app resista.",
      },
      {
        type: "compare",
        caption: "Tres formas en que un recurso se relaciona con las zonas",
        columns: ["Qué significa", "Ejemplo"],
        rows: [
          { label: "Zonal", values: ["Vive en una zona que tú eliges", "Una máquina virtual en la zona 1"] },
          { label: "Redundante por zona", values: ["Azure lo copia en varias zonas", "Una cuenta de almacenamiento ZRS"] },
          { label: "No regional", values: ["Es global, no depende de una región", "Entra ID o Azure Front Door"] },
        ],
      },
      {
        type: "check",
        question: "Tu app corre en dos máquinas virtuales, ambas en la zona 1 de `brazilsouth`. Se corta la luz en esa zona. ¿Qué pasa?",
        options: [
          "Nada: Azure mueve las máquinas a la zona 2 automáticamente cuando se corta la luz.",
          "La app se cae, porque las dos máquinas son zonales y estaban en la misma zona.",
          "La app sigue, porque están en la misma región y la región las protege.",
        ],
        answer: 1,
        explanation: "Una VM es zonal: vive donde la pusiste. Dos máquinas en la misma zona caen juntas. Para resistir, ponlas en zonas distintas (por ejemplo, 1 y 2).",
      },
      { type: "h2", text: "Cómo elegir la región" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Cercanía con tus usuarios:** cuanto más cerca, menos tarda cada respuesta.",
          "**Leyes y contratos:** algunos datos, como los de salud o bancos, deben quedarse en cierto país.",
          "**Servicios disponibles:** no todo servicio existe en todas las regiones, sobre todo los más nuevos.",
          "**Precio:** el mismo recurso puede costar distinto según la región.",
        ],
      },
      {
        type: "p",
        text: "Algunas regiones tienen además un **par de región**, otra región del mismo continente o cercana que Azure usa para copias geográficas y para no actualizar las dos a la vez. Por ejemplo, Brazil South está emparejada con South Central US. Muchas regiones nuevas no tienen par y se apoyan solo en sus zonas.",
      },
      {
        type: "code",
        lang: "bash",
        caption: "Listar las regiones físicas disponibles para tu suscripción",
        code: `az account list-locations \\
  --query "[?metadata.regionType=='Physical'].{codigo:name, nombre:displayName}" \\
  --output table`,
      },
      {
        type: "p",
        text: "Este comando pregunta a Azure qué regiones puedes usar. La parte `--query` filtra las regiones físicas y muestra solo el código (lo que escribes en `--location`) y el nombre legible. Vas a usar mucho este estilo de filtro en la lección 4.",
      },
      {
        type: "try",
        prompt: "La tienda vende sobre todo en México y guarda datos de tarjetas que, por contrato con su banco, deben quedarse en México. ¿Qué región elegirías y qué revisarías antes de decidir?",
        answer: "`mexicocentral`, porque está cerca de los clientes y cumple el requisito de dejar los datos en México. Antes revisaría que todos los servicios que necesitas estén disponibles en esa región y que tenga zonas de disponibilidad para repartir la app.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: crear la base de datos en una región y la app en otra. Cada consulta viaja cientos o miles de kilómetros, la app se siente lenta y además pagas el tráfico entre regiones. Lo que habla mucho entre sí, va en la misma región.",
      },
      {
        type: "check",
        question: "¿Qué configuración resiste mejor la caída de un centro de datos sin agregar la complejidad de varias regiones?",
        options: [
          "Una máquina virtual muy potente en una zona, con discos premium.",
          "Dos máquinas virtuales en zonas distintas de la misma región, más almacenamiento ZRS.",
          "Dos máquinas virtuales en la misma zona, una de reserva de la otra.",
          "Una máquina en `brazilsouth` y la base en `eastus2`, para repartir el riesgo.",
        ],
        answer: 1,
        explanation: "Repartir en zonas de una misma región protege de la caída de un centro de datos con baja latencia entre las partes. Usar varias regiones protege de algo más grave, pero cuesta más y es más complejo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cómo se organiza Azure y dónde vive cada cosa. Ahora toca la herramienta con la que vas a trabajar todos los días: la CLI `az`, y la pieza que hay detrás de cada clic y cada comando.",
      },
    ],
    keyTakeaways: [
      "Una región es una zona geográfica; una zona de disponibilidad es un grupo independiente de centros de datos dentro de ella.",
      "Los recursos zonales viven en una zona elegida; los redundantes por zona los reparte Azure.",
      "Elige la región por cercanía, leyes, servicios disponibles y precio.",
      "Pon en la misma región lo que se comunica mucho, y reparte entre zonas lo que no puede caerse.",
    ],
  },
  {
    slug: "azure-cli-y-resource-manager",
    title: "La CLI az y Azure Resource Manager",
    summary: "Portal, CLI y Cloud Shell: inicia sesión, elige suscripción, crea y consulta recursos con az, nómbralos bien y protégelos con bloqueos.",
    skillId: "azure",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "iniciar sesión, elegir suscripción, crear y consultar recursos con `az`, y proteger lo crítico con un bloqueo.",
    blocks: [
      {
        type: "p",
        text: "El portal de Azure es cómodo para mirar, pero imagina que tienes que crear lo mismo en tres entornos: pruebas, staging y producción. Con clics, tardas horas y te equivocas en alguna casilla. Con comandos, copias, cambias un nombre y listo. Por eso en los equipos reales casi todo se hace desde la terminal o con código.",
      },
      {
        type: "term",
        term: "Azure CLI",
        definition: "el programa de terminal `az` que te permite hacer en Azure lo mismo que en el portal, escribiendo comandos que puedes guardar y repetir.",
      },
      {
        type: "term",
        term: "Azure Resource Manager (ARM)",
        definition: "la puerta de entrada de Azure: recibe cada pedido (desde el portal, la CLI o el código), verifica que tengas permiso y le dice al servicio correspondiente que cree o cambie el recurso.",
      },
      {
        type: "diagram",
        caption: "Portal, CLI e infraestructura como código terminan en el mismo lugar: Resource Manager decide y delega.",
        layout: "flow",
        nodes: [
          { label: "Tú", sub: "portal, az o Bicep" },
          { label: "Resource Manager", sub: "¿quién eres? ¿puedes?", highlight: true },
          { label: "Proveedor del servicio", sub: "p. ej. Microsoft.Storage" },
          { label: "Recurso creado", sub: "en tu grupo de recursos" },
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Resource Manager es como la mesa de entradas de una municipalidad. No importa si llegas en persona, por correo o por la web: todo trámite pasa por la misma ventanilla, que revisa tus papeles y lo deriva a la oficina que corresponde.",
      },
      { type: "h2", text: "Tus primeros comandos" },
      {
        type: "p",
        text: "Puedes instalar `az` en tu computadora o usar **Cloud Shell**, una terminal que se abre desde el propio portal con la CLI ya instalada y tu sesión iniciada. Para empezar, Cloud Shell es lo más rápido.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# 1. Inicia sesión (abre el navegador)
az login

# 2. Mira tus suscripciones y elige con cuál trabajar
az account list --output table
az account set --subscription "tienda-dev"

# 3. Crea un grupo y lista lo que contiene
az group create --name rg-pruebas-dev --location brazilsouth
az resource list --resource-group rg-pruebas-dev \\
  --query "[].{nombre:name, tipo:type}" --output table`,
      },
      {
        type: "p",
        text: "El paso 2 es el que más se olvida: si tienes varias suscripciones, `az` trabaja con la que esté activa. En el paso 3, `--query` usa un lenguaje de filtros llamado JMESPath: `[]` recorre la lista y `{nombre:name, tipo:type}` elige qué columnas mostrar. `--output table` lo deja legible.",
      },
      {
        type: "check",
        question: "Corriste `az group create` y el grupo no aparece en el portal. Tu compañero dice que el comando funcionó. ¿Qué revisas primero?",
        options: [
          "Que el portal esté mirando la misma suscripción que tenías activa en `az`.",
          "Reinstalar la CLI, porque puede haber quedado desactualizada.",
          "Que el nombre no tenga mayúsculas, porque el portal oculta los grupos que las usan.",
        ],
        answer: 0,
        explanation: "Cada suscripción tiene sus propios recursos. Si la CLI estaba en `tienda-dev` y el portal filtra `tienda-prod`, el grupo existe pero no lo ves. `az account show` te dice cuál está activa.",
      },
      { type: "h2", text: "Nombres que se entienden" },
      {
        type: "p",
        text: "Un buen nombre dice qué es, de qué app y de qué entorno: `<tipo>-<app>-<entorno>`, como `rg-pedidos-prod` o `app-pedidos-dev`. Microsoft publica abreviaturas estándar: `rg` para grupo de recursos, `vnet` para red, `kv` para bóveda de secretos, `st` para almacenamiento.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Algunos nombres son **globalmente únicos** porque forman parte de una dirección web. Una cuenta de almacenamiento llamada `stpedidosprod01` tendrá la URL `stpedidosprod01.blob.core.windows.net`, así que nadie más en el mundo puede usar ese nombre. Además solo admite minúsculas y números, de 3 a 24 caracteres.",
      },
      { type: "h2", text: "Cuotas y bloqueos" },
      {
        type: "p",
        text: "Cada suscripción tiene **cuotas**: límites de cuántos núcleos de máquina virtual o de cierto recurso puedes usar por región. Si un lanzamiento necesita más, pide el aumento con días de anticipación, no el día del evento.",
      },
      {
        type: "term",
        term: "Bloqueo (lock)",
        definition: "una protección que pones sobre un recurso o grupo para que nadie pueda borrarlo (`CanNotDelete`) o modificarlo (`ReadOnly`), ni siquiera alguien con todos los permisos, hasta quitar el bloqueo.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Nadie puede borrar el grupo de producción por accidente
az lock create --name no-borrar \\
  --resource-group rg-pedidos-prod \\
  --lock-type CanNotDelete`,
      },
      {
        type: "try",
        prompt: "Escribe el comando para dejar activa la suscripción `tienda-prod` y luego listar, en tabla, solo los nombres de los recursos de `rg-pedidos-prod`.",
        answer: "`az account set --subscription \"tienda-prod\"` y después `az resource list --resource-group rg-pedidos-prod --query \"[].name\" --output table`. Si quieres más columnas, usa la forma `{nombre:name, tipo:type}`.",
      },
      {
        type: "check",
        question: "La base de datos de producción no debe borrarse nunca por error, pero el equipo sí necesita cambiar su configuración. ¿Qué bloqueo pones?",
        options: [
          "`ReadOnly`, para que nadie la toque ni la borre por error.",
          "`CanNotDelete`, que impide borrarla pero permite cambiarla.",
          "Ninguno: alcanza con no darle a nadie permisos de borrado sobre ella.",
        ],
        answer: 1,
        explanation: "`ReadOnly` también impediría los cambios de configuración que el equipo necesita. `CanNotDelete` protege justo contra el error grave, borrarla, sin frenar el trabajo diario.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Resource Manager pregunta siempre dos cosas: quién eres y si puedes hacer lo que pides. En la próxima lección ves cómo responde Azure a esas dos preguntas con Entra ID y RBAC.",
      },
    ],
    keyTakeaways: [
      "Todo pedido a Azure, desde el portal, la CLI o el código, pasa por Azure Resource Manager.",
      "Con `az` creas y consultas recursos de forma repetible; revisa siempre qué suscripción está activa.",
      "Nombra con `<tipo>-<app>-<entorno>`; algunos nombres son globales porque forman parte de una URL.",
      "Protege lo crítico con un bloqueo `CanNotDelete` y pide aumentos de cuota con anticipación.",
    ],
  },

  // ───────────────────────────── Quién puede hacer qué ─────────────────────────────
  {
    slug: "azure-entra-id-y-rbac",
    title: "Entra ID y RBAC: quién eres y qué puedes hacer",
    summary: "Autenticación con Microsoft Entra ID y autorización con Azure RBAC: principal, rol y alcance, plano de control y plano de datos.",
    skillId: "azure",
    level: "principiante",
    minutes: 9,
    module: "Quién puede hacer qué",
    objective: "distinguir autenticación de autorización y armar una asignación de rol con principal, rol y alcance.",
    blocks: [
      {
        type: "p",
        text: "Entra al equipo de pedidos una desarrolladora nueva, Lucía. Necesita ver los recursos de pedidos y reiniciar la app si se cuelga, pero no debería poder borrar la base de datos de pagos. ¿Cómo le das exactamente eso, ni más ni menos?",
      },
      { type: "h2", text: "Dos preguntas distintas" },
      {
        type: "p",
        text: "Azure separa dos preguntas. **¿Quién eres?** se llama autenticación, y la responde **Microsoft Entra ID** (antes llamado Azure Active Directory). **¿Qué puedes hacer y dónde?** se llama autorización, y la responde **Azure RBAC**.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio de oficinas. En la recepción muestras tu documento: eso es autenticación. Te dan una tarjeta que abre solo el piso 3 y la sala de reuniones: eso es autorización. Tener documento no te deja entrar a todos los pisos.",
      },
      {
        type: "term",
        term: "Principal",
        definition: "quien pide hacer algo en Azure: una persona, un grupo de personas o una aplicación con identidad propia (llamada service principal).",
      },
      {
        type: "term",
        term: "Rol",
        definition: "una lista con nombre de acciones permitidas, como `Reader` (solo mirar) o `Contributor` (crear y cambiar, pero no dar permisos).",
      },
      {
        type: "term",
        term: "Alcance (scope)",
        definition: "dónde aplica el permiso: un grupo de administración, una suscripción, un grupo de recursos o un recurso puntual.",
      },
      { type: "h2", text: "Una asignación une tres piezas" },
      {
        type: "diagram",
        caption: "Una asignación de rol responde: quién, qué puede hacer y sobre qué.",
        layout: "flow",
        nodes: [
          { label: "Principal", sub: "grupo dev-pedidos" },
          { label: "Rol", sub: "Reader" },
          { label: "Alcance", sub: "rg-pedidos-prod" },
          { label: "Asignación de rol", sub: "permiso efectivo", highlight: true },
        ],
      },
      {
        type: "p",
        text: "Los permisos se suman: lo que Lucía puede hacer es la unión de todas las asignaciones que le aplican, incluidas las heredadas de niveles superiores. Y se asignan a **grupos**, no a personas sueltas: cuando alguien entra o sale del equipo, solo cambias quién está en el grupo.",
      },
      {
        type: "code",
        lang: "bash",
        code: `RG_ID=$(az group show --name rg-pedidos-prod --query id -o tsv)
GRUPO_ID=$(az ad group show --group dev-pedidos --query id -o tsv)

# El grupo puede mirar todo lo de pedidos
az role assignment create \\
  --assignee-object-id "$GRUPO_ID" --assignee-principal-type Group \\
  --role "Reader" --scope "$RG_ID"

# ¿Qué asignaciones hay en ese grupo de recursos?
az role assignment list --scope "$RG_ID" --output table`,
      },
      {
        type: "p",
        text: "Las dos primeras líneas guardan en variables los identificadores del grupo de recursos y del grupo de personas. Después, `az role assignment create` une las tres piezas: el principal (`--assignee-object-id`), el rol (`--role`) y el alcance (`--scope`).",
      },
      {
        type: "check",
        question: "El grupo `dev-pedidos` tiene `Reader` en la suscripción `tienda-prod` y `Contributor` en `rg-pedidos-prod`. ¿Qué puede hacer Lucía en `rg-pagos-prod`?",
        options: [
          "Nada, porque no tiene ninguna asignación en ese grupo.",
          "Mirar sus recursos, porque hereda `Reader` de la suscripción.",
          "Cambiar sus recursos, porque tiene `Contributor` en otro grupo de producción.",
        ],
        answer: 1,
        explanation: "`Reader` en la suscripción baja a todos sus grupos, incluido pagos. `Contributor` solo aplica en `rg-pedidos-prod`, así que en pagos únicamente puede mirar.",
      },
      { type: "h2", text: "Los roles que más vas a ver" },
      {
        type: "compare",
        caption: "Roles integrados comunes y cuándo darlos",
        columns: ["Qué permite", "A quién"],
        rows: [
          { label: "Owner", values: ["Todo, incluso dar permisos", "Poquísimas personas, idealmente de forma temporal"] },
          { label: "Contributor", values: ["Crear y cambiar todo, sin dar permisos", "Quien administra un entorno; nunca a una app"] },
          { label: "Reader", values: ["Solo mirar la configuración", "Quien necesita ver, no tocar"] },
          { label: "Roles de datos", values: ["Leer o escribir datos de un servicio", "Apps: p. ej. Storage Blob Data Reader"] },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Azure distingue el **plano de control** (configurar el recurso: crear una cuenta de almacenamiento, cambiar su red) del **plano de datos** (usar lo que contiene: leer un archivo). `Contributor` sobre una cuenta de almacenamiento no te deja leer sus archivos con tu identidad: para eso necesitas un rol de datos como `Storage Blob Data Reader`.",
      },
      {
        type: "check",
        question: "La app de pedidos tiene que leer las fotos guardadas en una cuenta de almacenamiento. ¿Qué rol le das?",
        options: [
          "`Contributor` sobre la cuenta, porque puede hacer de todo, incluso leer los blobs.",
          "`Storage Blob Data Reader` sobre la cuenta, porque solo necesita leer datos.",
          "`Owner` sobre la suscripción, para no tener problemas.",
        ],
        answer: 1,
        explanation: "La app usa datos, no configura la cuenta: necesita un rol del plano de datos, y solo de lectura. `Contributor` no da acceso a los archivos con su identidad y además le permitiría reconfigurar o borrar la cuenta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las asignaciones tardan unos minutos en aplicarse. Error típico: recibir un error 403 (acceso denegado) justo después de asignar un rol y, para «arreglarlo», dar `Owner`. Espera unos minutos y vuelve a intentar antes de ampliar permisos.",
      },
      {
        type: "try",
        prompt: "Vuelve al caso de Lucía: ver todo lo de pedidos y reiniciar la app de pedidos, sin tocar pagos. Piensa qué principal, qué rol y qué alcance usarías, aunque no conozcas el nombre exacto del rol.",
        answer: "Principal: el grupo `dev-pedidos`, no Lucía sola. Para mirar: `Reader` con alcance `rg-pedidos-prod`. Para reiniciar: un rol que solo incluya reiniciar la app, con alcance en esa app. Si ningún rol integrado encaja, se crea uno personalizado, como verás dos lecciones más adelante.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para las personas, exige verificación en dos pasos (MFA) en Entra ID. Para quien necesita `Owner`, las empresas usan **Privileged Identity Management (PIM)**: el permiso se activa por unas horas cuando hace falta y queda registrado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las personas inician sesión con usuario y MFA. ¿Y una app? No puede escribir su contraseña en el navegador. En la próxima lección ves cómo una app obtiene identidad propia sin guardar ningún secreto.",
      },
    ],
    keyTakeaways: [
      "Entra ID responde quién eres (autenticación); RBAC responde qué puedes hacer y dónde (autorización).",
      "Una asignación de rol une principal, rol y alcance, y se hereda hacia abajo.",
      "Asigna roles a grupos, con el rol más específico y el alcance más chico posible.",
      "Configurar un recurso (plano de control) y usar sus datos (plano de datos) piden roles distintos.",
    ],
  },
  {
    slug: "azure-identidades-administradas",
    title: "Identidades administradas: apps sin contraseñas",
    summary: "Cómo una app se autentica en Azure sin claves: identidades administradas, roles de datos y DefaultAzureCredential en local y en la nube.",
    skillId: "azure",
    level: "principiante",
    minutes: 8,
    module: "Quién puede hacer qué",
    objective: "conectar una app a un servicio de Azure con una identidad administrada y `DefaultAzureCredential`, sin guardar claves.",
    blocks: [
      {
        type: "p",
        text: "La app de pedidos guarda las facturas en PDF en Azure Storage. El primer impulso es copiar la «cadena de conexión» del portal, que trae una clave, y pegarla en la configuración. Funciona. Hasta que alguien la sube a GitHub por error, y esa clave da acceso total a todas las facturas y no vence nunca.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una clave guardada es como una llave de la casa copiada muchas veces: cuantas más copias, más difícil saber quién entra. Una identidad administrada es como una tarjeta del edificio que la recepción emite al momento, vence en un rato y se renueva sola. No hay llave que perder.",
      },
      {
        type: "term",
        term: "Identidad administrada",
        definition: "una identidad en Entra ID que Azure crea para un recurso (una web app, una función, una VM). Azure guarda y renueva sus credenciales por ti: tu código nunca las ve.",
      },
      {
        type: "term",
        term: "Token",
        definition: "un permiso temporal firmado que dice «esta app es quien dice ser». Vence en poco tiempo, así que si alguien lo roba sirve por muy poco.",
      },
      { type: "h2", text: "Cómo funciona" },
      {
        type: "diagram",
        caption: "La app nunca guarda una clave: pide un token cuando lo necesita y el servicio verifica su rol.",
        layout: "flow",
        nodes: [
          { label: "App de pedidos", sub: "con identidad administrada" },
          { label: "Entra ID", sub: "entrega un token temporal" },
          { label: "Azure Storage", sub: "¿tiene rol de datos?", highlight: true },
          { label: "Factura guardada" },
        ],
      },
      {
        type: "p",
        text: "Hay dos sabores. La **asignada por el sistema** nace con un recurso y se borra con él: ideal para una sola app. La **asignada por el usuario** es un recurso aparte que puedes ponerle a varias apps, útil cuando muchas comparten los mismos permisos o cuando necesitas los permisos antes de crear la app.",
      },
      {
        type: "check",
        question: "Tienes cinco funciones que leen de la misma cola, y las borras y recreas seguido en cada despliegue. ¿Qué tipo de identidad conviene?",
        options: [
          "Asignada por el sistema, una por función, y reasignar los permisos en cada despliegue.",
          "Asignada por el usuario, una sola compartida, con el rol asignado una vez.",
          "Ninguna: una clave compartida es más simple.",
        ],
        answer: 1,
        explanation: "Si los recursos se recrean seguido, una identidad del sistema nace y muere con cada uno y hay que volver a darle permisos. Una asignada por el usuario sobrevive a los despliegues y se comparte.",
      },
      { type: "h2", text: "Paso 1: activar la identidad y darle un rol" },
      {
        type: "code",
        lang: "bash",
        code: `# Activa la identidad asignada por el sistema de la web app
az webapp identity assign --name app-pedidos-prod --resource-group rg-pedidos-prod

PRINCIPAL_ID=$(az webapp identity show -n app-pedidos-prod -g rg-pedidos-prod \\
  --query principalId -o tsv)
ST_ID=$(az storage account show -n stpedidosprod01 --query id -o tsv)

# Solo el rol de datos necesario y solo sobre esa cuenta
az role assignment create --assignee-object-id "$PRINCIPAL_ID" \\
  --assignee-principal-type ServicePrincipal \\
  --role "Storage Blob Data Contributor" --scope "$ST_ID"`,
      },
      {
        type: "p",
        text: "Fíjate en las dos decisiones: el rol es de **datos** (leer y escribir archivos, no reconfigurar la cuenta) y el alcance es **una sola cuenta**, no la suscripción. Si la app tuviera un error que la hiciera borrar cosas, solo podría afectar ese lugar.",
      },
      { type: "h2", text: "Paso 2: el código, sin claves" },
      {
        type: "code",
        lang: "typescript",
        code: `import { DefaultAzureCredential } from "@azure/identity";
import { BlobServiceClient } from "@azure/storage-blob";

// En Azure usa la identidad administrada; en tu compu, tu sesión de "az login"
const credencial = new DefaultAzureCredential();
const blobs = new BlobServiceClient(
  "https://stpedidosprod01.blob.core.windows.net", credencial);

export async function guardarFactura(id: string, pdf: Buffer) {
  const contenedor = blobs.getContainerClient("facturas");
  await contenedor.getBlockBlobClient(\`\${id}.pdf\`).uploadData(pdf);
}`,
      },
      {
        type: "p",
        text: "`DefaultAzureCredential` prueba varias formas de identificarse, en orden. En Azure encuentra la identidad administrada; en tu computadora usa tu sesión de `az login`. Por eso el mismo código funciona en los dos lugares. Lo único que configuras es la URL de la cuenta, que no es secreta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En tu computadora, el código corre con **tus** permisos. Si tienes `Owner`, todo funcionará localmente aunque a la app le falte un rol, y fallará solo en Azure con un 403. Prueba con una cuenta o identidad con los mismos permisos que la app.",
      },
      {
        type: "try",
        prompt: "La app ahora también tiene que leer mensajes de una cola de Service Bus, el servicio de colas de mensajes de Azure. Sin saber los comandos exactos, ¿qué dos cosas harías para que la app los lea sin clave?",
        answer: "Asignarle a su identidad administrada un rol de datos de Service Bus para recibir (`Azure Service Bus Data Receiver`) con alcance en esa cola o espacio de nombres, y en el código crear el cliente de Service Bus con la dirección del servicio y `DefaultAzureCredential`, sin cadena de conexión.",
      },
      {
        type: "check",
        question: "Un compañero propone guardar la cadena de conexión con `AccountKey=` en una variable de entorno «porque así no está en el código». ¿Qué le respondes?",
        options: [
          "Está bien: las variables de entorno son seguras porque no quedan en el repositorio.",
          "La clave sigue existiendo, da acceso total y no vence: mejor una identidad administrada con un rol.",
          "Mejor la ponemos en el código pero cifrada con base64, así nadie la puede leer.",
        ],
        answer: 1,
        explanation: "Moverla de lugar no elimina el problema: la clave da control total de la cuenta y se termina copiando en laptops y en los procesos de despliegue automático. Con identidad administrada no hay secreto que filtrar. Base64 no cifra nada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Le diste a la app un rol integrado. Pero ¿qué pasa cuando ningún rol encaja con lo que necesitas? En la próxima lección escribes tu propio rol con solo las acciones justas.",
      },
    ],
    keyTakeaways: [
      "Una identidad administrada le da a un recurso identidad propia sin claves que guardar.",
      "La asignada por el sistema vive y muere con el recurso; la asignada por el usuario se comparte.",
      "Dale a la identidad un rol de datos específico, con el alcance más chico posible.",
      "`DefaultAzureCredential` usa la identidad en Azure y tu `az login` en local, con el mismo código.",
    ],
  },
  {
    slug: "azure-roles-personalizados-y-minimo-privilegio",
    title: "Roles personalizados y mínimo privilegio",
    summary: "Cuando ningún rol integrado encaja: escribe un rol personalizado con Actions y AssignableScopes, evita comodines peligrosos y revisa asignaciones.",
    skillId: "azure",
    level: "intermedio",
    minutes: 8,
    module: "Quién puede hacer qué",
    objective: "escribir un rol personalizado con solo las acciones necesarias y detectar uno que permite escalar privilegios.",
    blocks: [
      {
        type: "p",
        text: "El equipo de guardias atiende alertas de madrugada. Necesita ver las web apps, reiniciarlas y mirar sus métricas. `Reader` no alcanza porque no deja reiniciar; `Contributor` sobra porque deja borrarlas. ¿Qué haces cuando ningún rol integrado encaja?",
      },
      {
        type: "term",
        term: "Mínimo privilegio",
        definition: "la regla de dar a cada persona o app solo los permisos que necesita para su tarea, sobre los recursos que usa, y nada más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el llavero de un portero de edificio. No necesita la llave de cada departamento: necesita la de la puerta principal, la del cuarto de máquinas y la del portón. Un rol personalizado es armar ese llavero a medida, en lugar de darle la llave maestra.",
      },
      { type: "h2", text: "Cómo se ve un rol por dentro" },
      {
        type: "term",
        term: "Acción",
        definition: "una operación concreta en Azure escrita como `Proveedor/tipo/operación`, por ejemplo `Microsoft.Web/sites/restart/action` (reiniciar una web app).",
      },
      {
        type: "code",
        lang: "json",
        caption: "rol-guardias.json: ver, reiniciar y leer métricas de web apps",
        code: `{
  "Name": "Operador de guardias de Web Apps",
  "IsCustom": true,
  "Description": "Ver y reiniciar web apps y leer sus métricas.",
  "Actions": [
    "Microsoft.Web/sites/read",
    "Microsoft.Web/sites/restart/action",
    "Microsoft.Insights/metrics/read"
  ],
  "NotActions": [],
  "DataActions": [],
  "AssignableScopes": ["/subscriptions/00000000-0000-0000-0000-000000000000"]
}`,
      },
      {
        type: "list",
        items: [
          "`Actions`: lo que el rol permite en el plano de control. Aquí, tres acciones exactas.",
          "`NotActions`: acciones que se restan de las permitidas. Vacío porque la lista ya es mínima.",
          "`DataActions`: permisos sobre datos (leer un archivo, un mensaje). Este rol no los necesita.",
          "`AssignableScopes`: dónde se puede asignar este rol. Limítalo a tus suscripciones o grupos.",
        ],
      },
      {
        type: "p",
        text: "Lo creas con `az role definition create --role-definition rol-guardias.json` y lo asignas como cualquier otro rol, al grupo de guardias y con el alcance que corresponda.",
      },
      {
        type: "check",
        question: "Un compañero escribe `\"Actions\": [\"Microsoft.Web/*\"]` para el rol de guardias «porque es más corto». ¿Qué problema tiene?",
        options: [
          "Ninguno: el comodín solo incluye las acciones de lectura de las web apps.",
          "El comodín incluye escribir y borrar web apps, justo lo que no querías permitir.",
          "Que Azure no acepta comodines en roles personalizados, así que el rol no se llega a crear.",
        ],
        answer: 1,
        explanation: "`*` incluye todas las operaciones del proveedor, también `write` y `delete`. Los comodines se aceptan, pero solo son razonables en acciones de lectura, como `Microsoft.Web/sites/*/read`.",
      },
      { type: "h2", text: "El comodín más peligroso" },
      {
        type: "p",
        text: "Hay un proveedor especial: `Microsoft.Authorization`, que gestiona los propios permisos. Un rol con `Microsoft.Authorization/*` o con `Microsoft.Authorization/roleAssignments/write` permite asignar roles, incluso asignarse `Owner` a uno mismo. Eso se llama **escalada de privilegios**.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Revisa siempre que un rol personalizado no tenga escritura sobre `Microsoft.Authorization` ni `AssignableScopes` igual a `/` (todo el tenant). Son los dos errores que convierten un rol «chiquito» en una llave maestra.",
      },
      {
        type: "try",
        prompt: "Mira el JSON de arriba. El equipo de guardias pide además poder ver la configuración de los planes de App Service. ¿Qué agregarías y qué no?",
        answer: "Agregaría una acción de solo lectura, como `Microsoft.Web/serverfarms/read`. No agregaría `Microsoft.Web/serverfarms/write` ni un comodín `Microsoft.Web/*`, porque permitirían cambiar o borrar los planes.",
      },
      { type: "h2", text: "Mantener los permisos ordenados" },
      {
        type: "list",
        items: [
          "Revisa cada cierto tiempo las asignaciones con `az role assignment list --all --output table`.",
          "Borra las asignaciones huérfanas, que aparecen como «Identity not found» cuando se eliminó el principal.",
          "Prefiere un rol integrado si existe: Microsoft lo mantiene cuando aparecen acciones nuevas.",
          "Documenta en `Description` para qué existe el rol: dentro de un año nadie lo recordará.",
        ],
      },
      {
        type: "check",
        question: "¿Cuál de estos roles personalizados es más peligroso?",
        options: [
          "Uno con `Microsoft.Web/sites/read` y `AssignableScopes` en un grupo de recursos.",
          "Uno con `Microsoft.Insights/metrics/read` en una suscripción.",
          "Uno con `Microsoft.Authorization/roleAssignments/write` en una suscripción.",
          "Uno con `Microsoft.Web/sites/restart/action` en un grupo de recursos.",
        ],
        answer: 2,
        explanation: "Poder escribir asignaciones de rol permite darse cualquier permiso, incluido `Owner`, en toda la suscripción. Las otras opciones permiten leer o reiniciar, con un impacto mucho menor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes quién puede hacer qué. Ahora toca usar esos permisos con datos reales: en el próximo módulo guardas archivos en Azure Storage, el servicio más usado de Azure y también uno de los más expuestos en incidentes.",
      },
    ],
    keyTakeaways: [
      "Un rol personalizado lista acciones exactas en `Actions` y limita dónde se asigna con `AssignableScopes`.",
      "Los comodines solo son razonables en lectura; `*` incluye escribir y borrar.",
      "Escribir en `Microsoft.Authorization` permite escalar privilegios: evítalo.",
      "Revisa y limpia asignaciones con regularidad, y prefiere roles integrados cuando existen.",
    ],
    practice: ["azure-rol-personalizado-minimo"],
  },
  // ───────────────────────────── Guardar archivos: Azure Storage ─────────────────────────────
  {
    slug: "azure-storage-cuentas-y-blobs",
    title: "Azure Storage: cuentas, contenedores y blobs",
    summary: "Qué es una cuenta de almacenamiento, cómo se organizan contenedores y blobs, qué redundancia elegir y cómo subir un archivo con tu identidad.",
    skillId: "azure",
    level: "principiante",
    minutes: 8,
    module: "Guardar archivos: Azure Storage",
    objective: "crear una cuenta de almacenamiento, elegir su redundancia y subir un archivo con tu identidad.",
    blocks: [
      {
        type: "p",
        text: "La tienda tiene miles de fotos de productos y facturas en PDF. Guardarlas en el disco del servidor parece simple, hasta que agregas un segundo servidor y cada uno tiene fotos distintas, o se rompe el disco y se pierden. Necesitas un lugar aparte, al que todos los servidores accedan, que no se llene y que no se pierda.",
      },
      {
        type: "term",
        term: "Cuenta de almacenamiento",
        definition: "un recurso de Azure que guarda datos y tiene una dirección propia en internet, como `stpedidosprod01.blob.core.windows.net`. Adentro puede ofrecer varios servicios de almacenamiento.",
      },
      {
        type: "term",
        term: "Blob",
        definition: "un archivo guardado en Azure Storage, de cualquier tipo: una foto, un PDF, un video, una copia de seguridad.",
      },
      {
        type: "term",
        term: "Contenedor",
        definition: "una carpeta de primer nivel dentro de una cuenta que agrupa blobs, por ejemplo `facturas` o `fotos`. No tiene nada que ver con los contenedores de Docker.",
      },
      {
        type: "diagram",
        caption: "Una cuenta contiene contenedores, y cada contenedor, blobs. Las «subcarpetas» son parte del nombre del blob.",
        layout: "nested",
        root: {
          label: "Cuenta stpedidosprod01",
          sub: "dirección única en internet",
          children: [
            { label: "Contenedor facturas", children: [{ label: "2026/12/ped-981.pdf", highlight: true }] },
            { label: "Contenedor fotos", children: [{ label: "camiseta-azul.jpg" }] },
          ],
        },
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un guardamuebles: la empresa (cuenta) tiene depósitos (contenedores) y en cada depósito hay cajas etiquetadas (blobs). La etiqueta «2026/12/ped-981.pdf» parece una ruta de carpetas, pero es solo el nombre de la caja.",
      },
      { type: "h2", text: "Qué más hay en una cuenta" },
      {
        type: "list",
        items: [
          "**Blobs:** archivos de cualquier tipo. Es lo que más vas a usar.",
          "**Azure Files:** carpetas compartidas que se montan como un disco de red desde máquinas o contenedores.",
          "**Colas (Queue Storage):** colas de mensajes simples y baratas.",
          "**Tablas (Table Storage):** datos clave-valor muy básicos.",
        ],
      },
      {
        type: "check",
        question: "Dos servidores de la tienda necesitan guardar y leer las mismas fotos subidas por los vendedores. ¿Dónde las pondrías?",
        options: [
          "En el disco de cada servidor, copiándolas de uno a otro cada pocos minutos.",
          "En blobs de una cuenta de almacenamiento, a la que acceden los dos servidores.",
          "Dentro de la base de datos, como texto, para tenerlas junto a los productos.",
        ],
        answer: 1,
        explanation: "Los blobs viven fuera de los servidores: cualquiera puede leerlos, no se pierden si un servidor se rompe y puedes agregar servidores sin copiar nada.",
      },
      { type: "h2", text: "Cuántas copias: la redundancia" },
      {
        type: "p",
        text: "Azure siempre guarda varias copias de cada blob. Lo que eliges es **dónde** están esas copias, y eso define de qué te protege. Se elige con el SKU al crear la cuenta:",
      },
      {
        type: "compare",
        caption: "Opciones de redundancia más usadas",
        columns: ["Dónde están las copias", "Te protege de"],
        rows: [
          { label: "LRS", values: ["Tres copias en un centro de datos", "Un disco roto"] },
          { label: "ZRS", values: ["Tres copias en zonas distintas de la región", "La caída de un centro de datos"] },
          { label: "GRS", values: ["LRS más copia en la región par", "La pérdida de una región entera"] },
          { label: "GZRS", values: ["ZRS más copia en la región par", "Ambas cosas: zona y región"] },
        ],
      },
      {
        type: "p",
        text: "Para producción, **ZRS** es un buen mínimo; GZRS si necesitas sobrevivir a la pérdida de la región. LRS es la más barata y alcanza para pruebas o datos que puedes regenerar.",
      },
      { type: "h2", text: "Crear la cuenta y subir un archivo" },
      {
        type: "code",
        lang: "bash",
        code: `az storage account create \\
  --name stpedidosprod01 --resource-group rg-pedidos-prod \\
  --location brazilsouth --sku Standard_ZRS --kind StorageV2

# Contenedor y subida usando tu identidad (no la clave de la cuenta)
az storage container create --account-name stpedidosprod01 \\
  --name facturas --auth-mode login
az storage blob upload --account-name stpedidosprod01 \\
  --container-name facturas --name 2026/12/ped-981.pdf \\
  --file ./ped-981.pdf --auth-mode login`,
      },
      {
        type: "p",
        text: "`--sku Standard_ZRS` elige la redundancia y `--kind StorageV2` es el tipo de cuenta de uso general. La clave está en `--auth-mode login`: la CLI usa tu sesión de Entra ID en lugar de la clave de la cuenta, así que necesitas un rol de datos como `Storage Blob Data Contributor`.",
      },
      {
        type: "try",
        prompt: "Corriste el `az storage blob upload` con `--auth-mode login` y te devolvió un error de permisos, aunque eres `Owner` de la suscripción. ¿Por qué puede pasar?",
        answer: "Porque `Owner` es un rol del plano de control: deja configurar la cuenta, pero no leer ni escribir blobs con tu identidad. Necesitas un rol de datos, como `Storage Blob Data Contributor`, sobre la cuenta o el contenedor (y esperar unos minutos a que se aplique).",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El nombre de la cuenta es público y predecible, porque forma parte de la URL. No confíes en que «nadie lo conoce»: la seguridad viene de los permisos y la red, que ves en las próximas lecciones.",
      },
      {
        type: "check",
        question: "Las facturas deben conservarse aunque falle un centro de datos de São Paulo, pero no hace falta copiarlas a otra región. ¿Qué SKU eliges?",
        options: ["`Standard_LRS`", "`Standard_ZRS`", "`Standard_GRS`"],
        answer: 1,
        explanation: "ZRS reparte las copias en zonas distintas de la misma región: sobrevive a la caída de un centro de datos. LRS no, porque las tres copias están en el mismo lugar, y GRS agrega una región que no pediste.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes una cuenta con facturas. Ahora la pregunta importante: ¿quién puede leerlas? En la próxima lección ves las tres formas de dar acceso y por qué dos de ellas se apagan en producción.",
      },
    ],
    keyTakeaways: [
      "Una cuenta de almacenamiento tiene una URL única y contiene contenedores con blobs.",
      "Las «carpetas» de un blob son parte de su nombre.",
      "La redundancia define dónde están las copias: ZRS es un buen mínimo para producción.",
      "Con `--auth-mode login` usas tu identidad y un rol de datos, no la clave de la cuenta.",
    ],
  },
];

export default lessons;
