import type { Lesson } from "../../types";

/** Terraform, formato guiado: Primeros pasos y Describir infraestructura (lecciones 1–8). */
const lessons: Lesson[] = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "terraform-que-es-infraestructura-como-codigo",
    title: "Qué es la infraestructura como código",
    summary: "Por qué crear servidores y redes a mano en la consola deja de funcionar, y cómo Terraform lo resuelve describiendo la infraestructura en archivos.",
    skillId: "terraform",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve la infraestructura como código y qué significa que Terraform sea declarativo.",
    blocks: [
      {
        type: "p",
        text: "Imagina una tienda online que corre en AWS. Hace un año, alguien entró a la consola web e hizo clic en treinta pantallas para crear la red, los servidores, la base de datos y los permisos. Esa persona ya no trabaja en la empresa. Hoy te piden armar una copia idéntica para hacer pruebas. ¿Por dónde empiezas?",
      },
      {
        type: "p",
        text: "Nadie anotó cada clic. Nadie sabe si esa regla de firewall abierta es necesaria o un olvido. Y si algo se rompe en producción, no hay forma de ver qué cambió ni quién lo cambió. Es como cocinar un plato famoso sin receta: cada vez sale un poco distinto.",
      },
      {
        type: "term",
        term: "Infraestructura",
        definition: "todo lo que tu app necesita para funcionar además del código: servidores, redes, bases de datos, almacenamiento, permisos y nombres de dominio.",
      },
      {
        type: "term",
        term: "Infraestructura como código (IaC)",
        definition: "describir esa infraestructura en archivos de texto que una herramienta lee para crearla, cambiarla o borrarla por ti.",
      },
      { type: "h2", text: "La receta en lugar de los clics" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como la diferencia entre cocinar de memoria y seguir una receta escrita. La receta se puede copiar, corregir y compartir, y cualquiera obtiene el mismo plato. Los archivos de Terraform son la receta de tu infraestructura. La analogía se rompe en un punto: Terraform no solo sigue la receta, también mira qué hay ya en la cocina antes de empezar.",
      },
      {
        type: "p",
        text: "Cuando la infraestructura vive en archivos, esos archivos se guardan en Git como cualquier otro código. Eso trae ventajas inmediatas:",
      },
      {
        type: "list",
        items: [
          "**Reproducir:** el mismo código crea un entorno de pruebas igual al de producción.",
          "**Revisar:** cada cambio pasa por un pull request antes de tocar nada real.",
          "**Recordar:** el historial de Git dice quién abrió ese puerto, cuándo y por qué.",
          "**Recuperar:** si pierdes un entorno, lo vuelves a crear con un comando.",
        ],
      },
      {
        type: "check",
        question: "Tu equipo crea un entorno de pruebas a mano en la consola cada vez que lo necesita. Siempre aparece alguna diferencia con producción. ¿Qué resuelve la infraestructura como código?",
        options: [
          "Que el entorno se cree más rápido con scripts, aunque cada vez quede algo distinto según quién lo arme.",
          "Que ambos entornos salgan de los mismos archivos, así las diferencias quedan escritas y a la vista.",
          "Que ya no haga falta un proveedor de nube, porque el código reemplaza a la consola.",
        ],
        answer: 1,
        explanation: "La ganancia principal no es la velocidad, sino la repetibilidad: los dos entornos salen de la misma descripción. Si deben diferir en algo, como el tamaño, esa diferencia queda escrita. La nube sigue haciendo falta.",
      },
      { type: "h2", text: "Declarativo: dices qué, no cómo" },
      {
        type: "p",
        text: "Un script común da órdenes paso a paso: «crea una red, después dos subredes, después un servidor». Si lo ejecutas dos veces, probablemente crees todo dos veces. Terraform funciona distinto: escribes **qué** quieres que exista y él calcula qué le falta al mundo real para llegar ahí.",
      },
      {
        type: "term",
        term: "Declarativo",
        definition: "una forma de trabajar en la que describes el resultado final deseado y la herramienta decide los pasos para llegar a él.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `# "Quiero que exista un bucket llamado tienda-fotos-2026"
resource "aws_s3_bucket" "fotos" {
  bucket = "tienda-fotos-2026"
}`,
        caption: "Un archivo de Terraform describe un resultado, no una secuencia de órdenes.",
      },
      {
        type: "p",
        text: "Estas tres líneas no dicen «crea». Dicen «debe existir». La primera vez, Terraform ve que el bucket no existe y lo crea. La segunda, ve que ya existe y no hace nada. Esa propiedad se llama **idempotencia**: aplicar lo mismo diez veces deja todo igual que aplicarlo una vez.",
      },
      {
        type: "compare",
        caption: "Un script de órdenes frente a Terraform",
        columns: ["Script paso a paso", "Terraform (declarativo)"],
        rows: [
          { label: "Qué escribes", values: ["Los pasos: crea, luego configura", "El resultado: esto debe existir"] },
          { label: "Si lo ejecutas dos veces", values: ["Puede duplicar todo o fallar", "La segunda vez no cambia nada"] },
          { label: "Si alguien cambió algo a mano", values: ["El script no se entera", "Lo detecta y propone corregirlo"] },
        ],
      },
      {
        type: "check",
        question: "Ejecutas Terraform con un archivo que describe 3 servidores. Ya existen 2 de ellos, creados por Terraform ayer. ¿Qué hace?",
        options: [
          "Crea 3 servidores nuevos, y quedan 5 en total.",
          "Crea solo el que falta, y quedan 3.",
          "Falla porque ya hay servidores creados.",
        ],
        answer: 1,
        explanation: "Terraform compara lo que describiste (3) con lo que ya gestiona (2) y hace solo la diferencia: crear 1. Esa es la idea declarativa.",
      },
      { type: "h2", text: "Terraform y sus parientes" },
      {
        type: "p",
        text: "Terraform es de la empresa HashiCorp y funciona con cientos de servicios: AWS, Azure, Google Cloud, Cloudflare, GitHub y muchos más. Existe **OpenTofu**, una versión de código abierto mantenida por la Linux Foundation que usa la misma sintaxis: casi todo lo que aprendas aquí vale para las dos.",
      },
      {
        type: "p",
        text: "Hay otras herramientas para lo mismo. CloudFormation funciona solo con AWS. Pulumi te deja escribir la infraestructura en lenguajes como TypeScript o Python. Terraform es de las más usadas en empresas que trabajan con varios proveedores a la vez.",
      },
      {
        type: "try",
        prompt: "Piensa en un proyecto tuyo o de tu trabajo. Haz una lista de todo lo que hubo que crear o configurar fuera del código: dominio, base de datos, servidor, variables, permisos. ¿Cuántas de esas cosas sabrías recrear de memoria mañana?",
        answer: "Casi siempre la lista es más larga de lo que parece, y varias cosas se configuraron una vez y se olvidaron: un registro DNS, una clave, un permiso. Cada una de ellas es una candidata a vivir en un archivo de Terraform, donde queda escrita y revisable.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico al empezar: crear la mitad de las cosas con Terraform y la otra mitad a mano. Terraform solo conoce lo que él creó o lo que le presentas. Decide desde el inicio qué gestiona Terraform y respeta esa regla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes para qué sirve Terraform. En la próxima lección vas a instalarlo y crear tu primer recurso real recorriendo los cuatro comandos del día a día: `init`, `plan`, `apply` y `destroy`.",
      },
    ],
    keyTakeaways: [
      "La infraestructura como código describe servidores, redes y permisos en archivos versionados en Git.",
      "Terraform es declarativo: describes el resultado y él calcula la diferencia con lo que existe.",
      "Es idempotente: aplicar la misma configuración varias veces deja todo igual.",
      "OpenTofu es una alternativa de código abierto con la misma sintaxis.",
    ],
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "terraform-tu-primer-proyecto",
    title: "Tu primer proyecto: init, plan y apply",
    summary: "Instala Terraform y crea un bucket de S3 real recorriendo init, plan, apply y destroy, entendiendo qué hace cada comando.",
    skillId: "terraform",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear un bucket de S3 con Terraform recorriendo init, plan, apply y destroy, y explicar qué hace cada paso.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda online necesita un lugar donde guardar las fotos de los productos. En AWS eso es un bucket de S3. Podrías crearlo en la consola en un minuto, pero vas a hacerlo con Terraform: así queda escrito y cualquiera del equipo puede repetirlo.",
      },
      {
        type: "p",
        text: "Para empezar necesitas dos cosas: el programa `terraform` instalado y una forma de que hable con tu cuenta de AWS. Terraform se descarga desde la web de HashiCorp o con el gestor de paquetes de tu sistema, como `brew` en macOS o `apt` en Ubuntu. Comprueba que funciona con `terraform version`.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Las credenciales de AWS no van en los archivos de Terraform. Terraform las toma de tu sesión, la misma que usa la herramienta de línea de comandos de AWS (por ejemplo, después de `aws sso login`). Lo verás en detalle en la lección de providers.",
      },
      { type: "h2", text: "El archivo" },
      {
        type: "p",
        text: "Crea una carpeta vacía y, dentro, un archivo `main.tf`. Terraform lee todos los archivos que terminan en `.tf` de la carpeta en la que estás.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region = "sa-east-1" # São Paulo
}

resource "aws_s3_bucket" "fotos" {
  bucket = "tienda-fotos-tu-nombre-2026"
}`,
        caption: "main.tf: qué plugin usar, en qué región trabajar y qué recurso debe existir.",
      },
      {
        type: "p",
        text: "El primer bloque dice que vas a usar el plugin de AWS. El segundo elige la región de São Paulo. El tercero declara el bucket. El nombre de un bucket debe ser único en todo AWS, entre todas las cuentas del mundo, así que agrégale algo tuyo.",
      },
      {
        type: "term",
        term: "Provider",
        definition: "el plugin que le enseña a Terraform a hablar con un servicio concreto, como AWS o GitHub. Traduce tus archivos a llamadas a la API de ese servicio.",
      },
      { type: "h2", text: "Los cuatro comandos" },
      {
        type: "code",
        lang: "bash",
        code: `terraform init      # descarga el provider de AWS
terraform plan      # muestra qué va a hacer, sin hacerlo
terraform apply     # vuelve a mostrar el plan y pide "yes"
terraform destroy   # borra todo lo que creó esta carpeta`,
      },
      {
        type: "diagram",
        caption: "El ciclo de trabajo: preparas una vez, y después escribes, miras el plan y aplicas cada vez que cambias algo.",
        layout: "flow",
        nodes: [
          { label: "init", sub: "prepara la carpeta" },
          { label: "Editas los .tf", sub: "describes lo que quieres" },
          { label: "plan", sub: "ves la diferencia", highlight: true },
          { label: "apply", sub: "Terraform la ejecuta" },
        ],
      },
      {
        type: "p",
        text: "`init` se ejecuta una vez por carpeta, o cuando agregas providers. Descarga el plugin en una carpeta oculta `.terraform` y crea el archivo `.terraform.lock.hcl`. `plan` compara tus archivos con lo que existe y te muestra la lista de cambios. `apply` hace esos cambios después de que escribes `yes`.",
      },
      {
        type: "check",
        question: "Ejecutaste `terraform plan` y viste que va a crear el bucket. Abres la consola de AWS. ¿Qué encuentras?",
        options: [
          "El bucket ya creado, porque el plan lo crea en AWS y el `apply` solo confirma que quedó bien.",
          "Nada todavía: el plan solo muestra lo que haría, y el bucket aparece después de `apply`.",
          "Un bucket vacío marcado como pendiente, que AWS activa recién cuando ejecutes `apply`.",
        ],
        answer: 1,
        explanation: "`plan` es un ensayo: lee y compara, pero no cambia nada. Solo `apply` crea, modifica o borra. Por eso puedes ejecutar `plan` todas las veces que quieras sin riesgo.",
      },
      { type: "h2", text: "Después del apply" },
      {
        type: "p",
        text: "Tras el `apply`, en la carpeta aparece un archivo nuevo: `terraform.tfstate`. Es la memoria de Terraform, donde anota qué creó. Tiene su propia lección más adelante; por ahora, no lo borres ni lo edites, y no lo subas a Git.",
      },
      {
        type: "try",
        prompt: "Sin ejecutar nada, piensa: ¿qué mostraría `terraform plan` si lo corres justo después de un `apply` exitoso, sin tocar el archivo?",
        answer: "Diría que no hay cambios («No changes. Your infrastructure matches the configuration»). Lo que describe el archivo ya existe, así que no hay diferencia que aplicar. Es la idempotencia de la lección anterior en acción.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Todo lo que creas en la nube puede costar dinero. Un bucket vacío cuesta prácticamente nada, pero un servidor o una base de datos olvidados sí. Cuando termines de practicar, ejecuta `terraform destroy` y revisa la lista antes de confirmar.",
      },
      {
        type: "check",
        question: "Tu compañera clona el repositorio con tu `main.tf` y ejecuta `terraform plan` directamente. Le aparece un error que pide inicializar. ¿Qué le falta?",
        options: [
          "Ejecutar `terraform init` para descargar el provider en su computadora.",
          "Copiar tu carpeta `.terraform` por chat, para que tenga el mismo provider.",
          "Ejecutar `terraform apply` primero, porque el plan necesita un estado previo.",
        ],
        answer: 0,
        explanation: "Cada persona inicializa su propia copia con `init`. La carpeta `.terraform` no se comparte ni se sube a Git: se regenera. Lo que sí se comparte es el archivo `.terraform.lock.hcl`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El paso más importante de todo el ciclo es el `plan`. Leerlo bien es lo que evita que borres una base de datos sin querer. En la próxima lección vas a aprender a leerlo como lo hace alguien con experiencia.",
      },
    ],
    keyTakeaways: [
      "Terraform lee todos los archivos `.tf` de la carpeta en la que lo ejecutas.",
      "`init` prepara la carpeta, `plan` muestra los cambios, `apply` los hace y `destroy` borra todo.",
      "`plan` nunca cambia nada: puedes correrlo cuantas veces quieras.",
      "Tras practicar, ejecuta `destroy` para no pagar por recursos olvidados.",
    ],
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "terraform-leer-un-plan",
    title: "Leer un plan antes de aplicarlo",
    summary: "Aprende a leer la salida de terraform plan: qué significan +, ~, -/+ y -, dónde mirar primero y cómo detectar un reemplazo peligroso.",
    skillId: "terraform",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "leer la salida de `terraform plan`, distinguir crear, modificar, reemplazar y destruir, y frenar un plan peligroso.",
    blocks: [
      {
        type: "p",
        text: "Un viernes, alguien cambia el nombre de la base de datos de producción en el código «para que sea más claro». Ejecuta `apply`, escribe `yes` sin mirar y Terraform borra la base de datos para crear una nueva, vacía. El plan lo advertía en una sola línea. Nadie la leyó.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El plan es como el presupuesto que te da un mecánico antes de tocar el auto: «cambio las pastillas de freno y reemplazo el motor». Firmas después de leerlo. Si aparece «reemplazar el motor» y solo llevaste el auto por un ruido, preguntas antes de aceptar.",
      },
      { type: "h2", text: "Los símbolos del plan" },
      {
        type: "p",
        text: "Cada recurso del plan lleva un símbolo a la izquierda que dice qué le va a pasar. Son pocos y conviene saberlos de memoria:",
      },
      {
        type: "compare",
        caption: "Qué significa cada símbolo",
        columns: ["Símbolo", "Qué pasa"],
        rows: [
          { label: "Crear", values: ["`+`", "El recurso no existe y se crea"] },
          { label: "Modificar", values: ["`~`", "Se cambia algo sin borrarlo"] },
          { label: "Reemplazar", values: ["`-/+`", "Se borra y se crea otro nuevo"] },
          { label: "Destruir", values: ["`-`", "Se borra y no vuelve"] },
          { label: "Leer", values: ["`<=`", "Solo se consulta un dato"] },
        ],
      },
      {
        type: "term",
        term: "Reemplazo",
        definition: "cuando el servicio no permite cambiar un dato de un recurso ya creado, Terraform lo borra y crea uno nuevo con el dato cambiado. Lo que tenía adentro se pierde.",
      },
      {
        type: "p",
        text: "Que algo se modifique o se reemplace no lo decides tú: depende del servicio. Cambiar las etiquetas de un servidor se hace en el lugar. Cambiar el identificador de una base de datos, no: AWS obliga a crear otra.",
      },
      {
        type: "code",
        lang: "text",
        code: `  # aws_db_instance.main must be replaced
-/+ resource "aws_db_instance" "main" {
      ~ identifier = "tienda-db" -> "tienda-database" # forces replacement
      ~ tags       = { "Equipo" = "pagos" -> "ventas" }
        # (30 unchanged attributes hidden)
    }

Plan: 1 to add, 0 to change, 1 to destroy.`,
        caption: "La línea que salva bases de datos: «forces replacement» dice qué argumento obliga a reemplazar.",
      },
      {
        type: "p",
        text: "Este plan cambia dos cosas. Las etiquetas se podrían cambiar en el lugar, pero el identificador no, y el comentario `# forces replacement` lo marca. Como un solo argumento obliga a reemplazar, todo el recurso se reemplaza. El resumen final lo confirma: 1 a crear y 1 a destruir.",
      },
      {
        type: "check",
        question: "En el plan ves `~ resource \"aws_instance\" \"web\"` con un cambio en `tags`, y el resumen dice `0 to add, 1 to change, 0 to destroy`. ¿Qué le pasa al servidor?",
        options: [
          "Se borra y se crea otro servidor igual, pero con las etiquetas nuevas.",
          "Se actualizan las etiquetas y el servidor sigue siendo el mismo.",
          "No pasa nada hasta que reinicies el servidor y lea las etiquetas.",
        ],
        answer: 1,
        explanation: "El símbolo `~` y el resumen «1 to change» indican una modificación en el lugar. Un reemplazo se vería como `-/+` y sumaría uno en «add» y otro en «destroy».",
      },
      { type: "h2", text: "Cómo leerlo, en orden" },
      {
        type: "list",
        ordered: true,
        items: [
          "**El resumen final:** `Plan: X to add, Y to change, Z to destroy`. ¿Coincide con lo que esperabas cambiar?",
          "**Cada destroy y cada reemplazo:** busca `must be replaced` y `forces replacement`, sobre todo en bases de datos, discos y buckets.",
          "**Recursos que no tocaste:** si cambian, alguien los modificó a mano o cambió la versión de un provider.",
          "**Permisos y firewalls:** cambios en IAM o en reglas de red son los de mayor impacto en seguridad.",
        ],
      },
      {
        type: "p",
        text: "Verás muchos valores `(known after apply)`. No es un error: son datos que el servicio decide al crear el recurso, como su identificador. Terraform los conocerá solo después del `apply`.",
      },
      {
        type: "try",
        prompt: "Tu pull request solo agrega una etiqueta a un bucket. El plan dice `Plan: 0 to add, 1 to change, 2 to destroy`. ¿Aplicarías? ¿Qué harías?",
        answer: "No. Agregar una etiqueta debería dar «0 to add, 1 to change, 0 to destroy». Esas dos destrucciones no las explica tu cambio: busca en el plan qué recursos tienen `-` y por qué. Puede ser que alguien borró código en otra rama o que algo cambió fuera de Terraform. Se aplica solo cuando cada destrucción está justificada.",
      },
      { type: "h2", text: "Aplicar exactamente lo que revisaste" },
      {
        type: "p",
        text: "Entre el momento en que lees el plan y el `apply` pueden pasar cosas: otra persona aplica un cambio o alguien edita un archivo. Para que se aplique justo lo que revisaste, guarda el plan en un archivo y aplica ese archivo.",
      },
      {
        type: "code",
        lang: "bash",
        code: `terraform plan -out=tfplan   # guarda el plan revisado
terraform show tfplan        # vuelve a mostrarlo cuando quieras
terraform apply tfplan       # aplica ese plan, sin recalcular`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si el estado cambió desde que guardaste el plan, Terraform se niega a aplicarlo y te pide uno nuevo. Es una protección, no un error: el plan viejo describía un mundo que ya no existe.",
      },
      {
        type: "check",
        question: "¿Cuál de estos planes es el más urgente de frenar antes de aplicar?",
        options: [
          "`~ aws_s3_bucket.fotos` con un cambio de etiquetas.",
          "`+ aws_iam_user.nuevo` para una persona que entra al equipo.",
          "`-/+ aws_db_instance.main` con `engine` marcado `# forces replacement`.",
          "`<= data.aws_caller_identity.current` leído durante el apply.",
        ],
        answer: 2,
        explanation: "Reemplazar una base de datos significa borrarla y crear otra vacía: se pierden los datos. Los demás son cambios normales: una etiqueta, un usuario nuevo y una simple lectura.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes leer lo que Terraform va a hacer. Ahora toca entender bien lo que escribes: en la próxima lección vas a conocer HCL, el idioma de los archivos `.tf`, pieza por pieza.",
      },
    ],
    keyTakeaways: [
      "`+` crea, `~` modifica en el lugar, `-/+` reemplaza (borra y crea) y `-` destruye.",
      "Lee primero el resumen y después cada destrucción o reemplazo, buscando «forces replacement».",
      "Un reemplazo en un recurso con datos, como una base de datos, significa perderlos.",
      "Guarda el plan con `-out` y aplica ese archivo para aplicar exactamente lo revisado.",
    ],
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "terraform-sintaxis-hcl",
    title: "HCL: el idioma de Terraform",
    summary: "Bloques, etiquetas, argumentos, referencias y tipos de valor: aprende a leer cualquier archivo .tf pieza por pieza.",
    skillId: "terraform",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "leer un bloque de HCL e identificar su tipo, sus etiquetas, sus argumentos, sus referencias y los tipos de valor.",
    blocks: [
      {
        type: "p",
        text: "Abres por primera vez el repositorio de infraestructura de tu empresa y ves cientos de líneas con llaves, comillas y signos igual. Parece otro lenguaje de programación, pero es mucho más simple: con cinco ideas puedes leer casi cualquier archivo.",
      },
      {
        type: "term",
        term: "HCL",
        definition: "HashiCorp Configuration Language, el formato de los archivos `.tf`. Está pensado para describir configuraciones de forma legible, no para escribir programas.",
      },
      { type: "h2", text: "Todo es un bloque" },
      {
        type: "callout",
        tone: "analogy",
        text: "Un bloque de HCL es como una ficha de un formulario: arriba dice qué tipo de ficha es («Alta de empleado») y a quién corresponde («Ana López»). Adentro hay campos con su valor, y a veces una sección dentro de otra («Contacto de emergencia»).",
      },
      {
        type: "code",
        lang: "hcl",
        code: `# tipo     etiqueta 1           etiqueta 2
resource   "aws_security_group" "web" {
  name        = "web-sg"            # argumento: nombre = valor
  description = "HTTPS desde internet"
  vpc_id      = aws_vpc.main.id     # referencia a otro recurso

  ingress {                         # bloque anidado
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]     # lista
  }
}`,
        caption: "Un firewall para un servidor web: tipo, etiquetas, argumentos y un bloque anidado.",
      },
      {
        type: "list",
        items: [
          "**Tipo de bloque:** `resource` dice qué clase de bloque es. Otros tipos son `variable`, `output` o `provider`.",
          "**Etiquetas:** el tipo de recurso (`aws_security_group`) y el nombre que tú elegiste (`web`).",
          "**Argumentos:** pares `nombre = valor` entre las llaves.",
          "**Bloques anidados:** como `ingress`, agrupan argumentos relacionados.",
        ],
      },
      {
        type: "check",
        question: "En `resource \"aws_s3_bucket\" \"fotos\" { bucket = \"tienda-fotos\" }`, ¿qué es `fotos`?",
        options: [
          "El nombre real del bucket en AWS, el que verás en la consola.",
          "El nombre que tú le pones al recurso dentro de tu código para referirte a él.",
          "La carpeta dentro del bucket donde se guardan los archivos que sube tu código.",
        ],
        answer: 1,
        explanation: "La segunda etiqueta es un nombre local: solo existe en tu configuración. El nombre real en AWS es el argumento `bucket`. Puedes tener un recurso llamado `fotos` cuyo bucket se llame de cualquier otra forma.",
      },
      { type: "h2", text: "Valores y referencias" },
      {
        type: "p",
        text: "Los valores tienen tipos sencillos. Los **textos** van entre comillas dobles, los **números** y los **booleanos** (`true` o `false`) van sin comillas. Las **listas** van entre corchetes y los **mapas**, que son pares clave y valor, entre llaves.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `nombre    = "tienda"                 # string (texto)
replicas  = 3                        # number
publico   = false                    # bool
zonas     = ["sa-east-1a", "sa-east-1b"]   # list
etiquetas = { Equipo = "ventas" }    # map

vpc_id    = aws_vpc.main.id          # referencia: sin comillas
nombre_sg = "web-\${var.entorno}"     # interpolación dentro de un texto`,
      },
      {
        type: "p",
        text: "Una **referencia** apunta al valor de otra cosa de tu configuración, como `aws_vpc.main.id`: el identificador de la red llamada `main`. Va sin comillas. Si necesitas meter un valor dentro de un texto, usas `\${...}`: eso se llama interpolación.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir `vpc_id = \"aws_vpc.main.id\"` con comillas. Eso no es una referencia, es el texto literal «aws_vpc.main.id», y AWS lo rechazará como identificador inválido.",
      },
      {
        type: "check",
        question: "Quieres que el nombre de un bucket sea «tienda-» seguido del valor de la variable `entorno`. ¿Cuál es la forma correcta?",
        options: [
          "`bucket = \"tienda-\" + var.entorno`",
          "`bucket = \"tienda-\${var.entorno}\"`",
          "`bucket = tienda-var.entorno`",
        ],
        answer: 1,
        explanation: "Dentro de un texto, una referencia solo se evalúa si va dentro de `\${...}`. La primera opción produce literalmente «tienda-var.entorno» y la tercera no es válida porque `tienda-` no es nada que Terraform conozca.",
      },
      { type: "h2", text: "Archivos y formato" },
      {
        type: "p",
        text: "Terraform junta todos los `.tf` de la carpeta como si fueran uno solo, así que el orden no importa. Por costumbre, los equipos separan las cosas en archivos con nombres conocidos para encontrarlas rápido.",
      },
      {
        type: "diagram",
        caption: "Una carpeta típica: Terraform lee los cuatro archivos juntos; la división es solo para las personas.",
        layout: "nested",
        root: {
          label: "infra/",
          sub: "una configuración",
          children: [
            { label: "versions.tf", sub: "versiones y providers" },
            { label: "main.tf", sub: "los recursos", highlight: true },
            { label: "variables.tf", sub: "las entradas" },
            { label: "outputs.tf", sub: "las salidas" },
          ],
        },
      },
      {
        type: "try",
        prompt: "Ejecuta `terraform fmt` en la carpeta de tu primer proyecto después de desordenar a propósito la sangría y los espacios alrededor de los `=`. ¿Qué pasó con el archivo?",
        answer: "`terraform fmt` reescribe los archivos con el formato estándar: sangría de dos espacios y los `=` alineados. Así todo el equipo escribe igual y los pull requests muestran solo cambios reales. En CI se usa `terraform fmt -check` para fallar si alguien olvidó formatear.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes leer HCL. En tu primer archivo apareció un bloque `required_providers` con una versión rara, `~> 6.0`. En la próxima lección vas a ver qué significa y por qué fijar versiones evita que tu infraestructura se rompa un lunes cualquiera.",
      },
    ],
    keyTakeaways: [
      "Un archivo `.tf` se compone de bloques con un tipo, etiquetas, argumentos y bloques anidados.",
      "Las referencias como `aws_vpc.main.id` van sin comillas; dentro de un texto se usa `\${...}`.",
      "Terraform junta todos los `.tf` de la carpeta: la división en archivos es para las personas.",
      "`terraform fmt` deja todo con el formato estándar del equipo.",
    ],
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "terraform-providers-y-versiones",
    title: "Providers y versiones fijas",
    summary: "Declara providers con versiones acotadas, entiende el lock file y configura credenciales sin escribir claves en el código.",
    skillId: "terraform",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "declarar un provider con una versión acotada, explicar para qué sirve el lock file y configurar credenciales sin escribirlas en el código.",
    blocks: [
      {
        type: "p",
        text: "El lunes, el pipeline de tu equipo falla sin que nadie haya tocado el código. ¿Qué pasó? El fin de semana salió una versión nueva del provider de AWS, con cambios incompatibles, y el pipeline la descargó sola. Tu código no decía qué versión usar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Fijar versiones es como pedir en una receta «harina 000 de tal marca» en lugar de «harina». Con la segunda, un día alguien compra otra y el pan no leva. Con la primera, todos cocinan con lo mismo hasta que deciden probar otra harina.",
      },
      { type: "h2", text: "Declarar los providers y sus versiones" },
      {
        type: "code",
        lang: "hcl",
        code: `terraform {
  required_version = ">= 1.10.0, < 2.0.0"   # versión del programa terraform

  required_providers {
    aws = {
      source  = "hashicorp/aws"   # dónde está en el registry
      version = "~> 6.0"          # cualquier 6.x, nunca 7.0
    }
  }
}`,
        caption: "versions.tf: qué versión del programa y de cada provider acepta este proyecto.",
      },
      {
        type: "term",
        term: "Registry",
        definition: "el catálogo público de Terraform donde se publican providers y módulos. `hashicorp/aws` es la dirección del provider de AWS en ese catálogo.",
      },
      {
        type: "p",
        text: "`required_version` limita la versión del propio programa `terraform`. Así nadie del equipo usa una versión demasiado vieja o demasiado nueva para este proyecto. `version` dentro de cada provider hace lo mismo con el plugin.",
      },
      {
        type: "compare",
        caption: "Cómo se leen las restricciones de versión",
        columns: ["Restricción", "Acepta"],
        rows: [
          { label: "Tolerante en el último número", values: ["`~> 6.0`", "6.0, 6.5, 6.20… pero no 7.0"] },
          { label: "Más estricta", values: ["`~> 6.10.0`", "6.10.0, 6.10.3… pero no 6.11"] },
          { label: "Rango explícito", values: ["`>= 6.2, < 7.0`", "Desde 6.2 hasta antes de 7.0"] },
          { label: "Abierta (peligrosa)", values: ["`>= 5.0`", "Cualquier versión futura, incluso con cambios incompatibles"] },
        ],
      },
      {
        type: "check",
        question: "Tu proyecto dice `version = \"~> 6.0\"`. Sale la versión 7.0 del provider de AWS. ¿Qué descarga `terraform init -upgrade`?",
        options: [
          "La 7.0, porque `-upgrade` siempre baja la versión más nueva.",
          "La versión 6.x más reciente, porque `~> 6.0` no acepta la 7.0.",
          "Nada: `~> 6.0` obliga a usar exactamente la 6.0 y nunca la cambia.",
        ],
        answer: 1,
        explanation: "`~>` deja subir solo el número más a la derecha que escribiste. Con `~> 6.0` puede subir el segundo número (6.1, 6.2…) pero nunca el primero. Pasar a la 7 es una decisión que tomas tú cambiando la restricción.",
      },
      { type: "h2", text: "El lock file" },
      {
        type: "p",
        text: "Una restricción como `~> 6.0` todavía deja elegir entre muchas versiones. Por eso `init` anota en `.terraform.lock.hcl` la versión exacta que eligió y una huella digital del archivo descargado. Las próximas veces, todos usan esa misma versión.",
      },
      {
        type: "term",
        term: "Lock file",
        definition: "el archivo `.terraform.lock.hcl`, que registra la versión exacta y la huella de cada provider para que todo el equipo y el pipeline usen el mismo.",
      },
      {
        type: "list",
        items: [
          "**Súbelo a Git.** Es como el `package-lock.json` de Node.",
          "**Actualízalo a propósito** con `terraform init -upgrade`, en un pull request propio.",
          "**No subas** la carpeta `.terraform`: se regenera con `init`.",
        ],
      },
      {
        type: "check",
        question: "En tu computadora el plan usa la versión 6.12 del provider, pero en el pipeline usa la 6.15 y muestra cambios distintos. ¿Qué es lo más probable?",
        options: [
          "Que el lock file no está en Git, y cada lugar eligió su propia versión dentro de `~> 6.0`.",
          "Que el pipeline tiene una restricción de versión distinta, guardada aparte en sus variables.",
          "Que la versión 6.15 tiene un error y hay que bajar a la 5.",
        ],
        answer: 0,
        explanation: "Sin el lock file, cada `init` elige la versión más nueva que permite la restricción en ese momento. Con el lock file en Git, todos usan la misma versión exacta hasta que alguien la actualiza a propósito.",
      },
      { type: "h2", text: "Credenciales sin escribirlas" },
      {
        type: "p",
        text: "El bloque `provider` configura cómo se conecta el plugin: la región, por ejemplo. Lo que **nunca** debe llevar son claves de acceso. El provider de AWS las busca solo, en este orden aproximado: variables de entorno, tu perfil de la herramienta de AWS o tu sesión de SSO y, en un pipeline, credenciales temporales.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `provider "aws" {
  region = var.region     # sin access_key ni secret_key

  default_tags {          # etiquetas que reciben TODOS los recursos
    tags = {
      ManagedBy = "terraform"
      Proyecto  = "tienda"
    }
  }
}`,
      },
      {
        type: "p",
        text: "`default_tags` pone las mismas etiquetas a cada recurso que crea este provider. Sirve para saber quién gestiona cada cosa y para repartir los costos por proyecto en la factura.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si alguna vez subes una clave de AWS a Git, desactívala y crea otra de inmediato. Borrar el commit no alcanza: el historial, las copias y los forks la conservan, y hay programas que buscan claves en repositorios públicos todo el tiempo.",
      },
      {
        type: "try",
        prompt: "Necesitas crear una copia de un bucket en otra región, Virginia (`us-east-1`), además de São Paulo. ¿Cómo lo resolverías con dos configuraciones del mismo provider? Pista: existe el argumento `alias`.",
        answer: "Declaras un segundo bloque `provider \"aws\"` con `alias = \"virginia\"` y `region = \"us-east-1\"`. En el recurso que debe ir allá escribes `provider = aws.virginia`. Los recursos sin ese argumento siguen usando el provider por defecto, el de São Paulo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes el proyecto bien preparado. Es momento de describir infraestructura de verdad: en el próximo módulo vas a ver los recursos en detalle y cómo se conectan unos con otros.",
      },
    ],
    keyTakeaways: [
      "Fija la versión del programa con `required_version` y la de cada provider con `~>`.",
      "`~> 6.0` acepta cualquier 6.x pero nunca la 7.0; pasar de versión mayor es una decisión explícita.",
      "Sube `.terraform.lock.hcl` a Git y actualízalo a propósito con `init -upgrade`.",
      "Nunca escribas claves en el provider: las credenciales vienen del entorno, SSO u OIDC.",
    ],
    practice: ["terraform-versiones-y-provider"],
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "terraform-recursos-y-atributos",
    title: "Recursos, argumentos y atributos",
    summary: "Qué es un recurso, cómo se identifica en Terraform, qué datos le das y cuáles te devuelve, y cómo conectar dos recursos con una referencia.",
    skillId: "terraform",
    level: "principiante",
    minutes: 8,
    module: "Describir infraestructura",
    objective: "escribir un recurso, conectar dos recursos con una referencia y explicar qué significa `(known after apply)`.",
    blocks: [
      {
        type: "p",
        text: "Tu bucket de fotos ya existe, pero si alguien sube una foto encima de otra, la anterior se pierde. Quieres activar el versionado: que S3 guarde las versiones viejas de cada archivo. ¿Cómo le dices a Terraform que esa configuración es para ese bucket y no para otro?",
      },
      {
        type: "term",
        term: "Recurso",
        definition: "un bloque `resource` que representa una cosa real que Terraform crea, cambia y borra: un bucket, un servidor, un usuario, un registro DNS.",
      },
      { type: "h2", text: "El nombre completo de un recurso" },
      {
        type: "p",
        text: "Cada recurso tiene dos etiquetas. La primera es el **tipo**, definido por el provider: `aws_s3_bucket`. La segunda es el **nombre local** que eliges tú: `fotos`. Juntas forman la **dirección** del recurso, `aws_s3_bucket.fotos`, y así lo identifica Terraform en todos lados.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La dirección es como el número de legajo de un empleado. La persona se llama Ana López (el nombre real del bucket en AWS), pero en el sistema de la empresa la buscan por su legajo. Si le cambias el legajo sin avisar, el sistema cree que es una persona nueva.",
      },
      { type: "h2", text: "Lo que das y lo que recibes" },
      {
        type: "compare",
        caption: "Argumentos y atributos de un recurso",
        columns: ["Argumentos", "Atributos"],
        rows: [
          { label: "Quién los define", values: ["Tú, en el archivo", "El servicio, al crear el recurso"] },
          { label: "Ejemplos en un bucket", values: ["`bucket`, `tags`", "`id`, `arn`, `bucket_domain_name`"] },
          { label: "Cuándo se conocen", values: ["Desde el plan", "Muchos, solo después del apply"] },
        ],
      },
      {
        type: "term",
        term: "Atributo",
        definition: "un dato que el recurso tiene disponible para leer, como su identificador o su ARN (el nombre único que AWS le da a cada recurso). Incluye tus argumentos y también los que calcula el servicio.",
      },
      {
        type: "p",
        text: "Cuando el plan muestra `(known after apply)`, te dice que ese atributo todavía no existe: AWS lo inventa al crear el recurso. Por ejemplo, el identificador de un servidor nuevo. Es completamente normal en recursos que se van a crear.",
      },
      {
        type: "check",
        question: "En el plan de un servidor nuevo ves `instance_type = \"t4g.small\"` y `private_ip = (known after apply)`. ¿Por qué uno se conoce y el otro no?",
        options: [
          "Porque el tipo de servidor lo escribiste tú, y la IP la asigna AWS al crearlo.",
          "Porque el plan está incompleto y hay que ejecutarlo de nuevo hasta que muestre todo.",
          "Porque la IP es un dato secreto y Terraform la oculta en el plan.",
        ],
        answer: 0,
        explanation: "`instance_type` es un argumento: lo definiste en el archivo. La IP privada es un atributo que AWS decide al lanzar el servidor, así que nadie la sabe hasta el apply. Los datos ocultos por ser secretos se ven como `(sensitive value)`.",
      },
      { type: "h2", text: "Conectar recursos con referencias" },
      {
        type: "p",
        text: "En el provider de AWS, muchas opciones de un bucket son recursos aparte. El versionado es `aws_s3_bucket_versioning`, y necesita saber a qué bucket se aplica. En lugar de escribir el nombre a mano, lo tomas del otro recurso con una referencia.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `resource "aws_s3_bucket" "fotos" {
  bucket = "tienda-fotos-2026"
}

resource "aws_s3_bucket_versioning" "fotos" {
  bucket = aws_s3_bucket.fotos.id   # el id del bucket de arriba

  versioning_configuration {
    status = "Enabled"
  }
}`,
        caption: "El segundo recurso apunta al primero: tipo.nombre.atributo.",
      },
      {
        type: "p",
        text: "La referencia se lee de izquierda a derecha: tipo `aws_s3_bucket`, nombre `fotos`, atributo `id`. Ventaja: si mañana cambias el nombre del bucket, el versionado lo sigue solo. Y Terraform entiende que debe crear el bucket antes que su versionado.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Prefiere siempre referencias a valores copiados. Escribir `bucket = \"tienda-fotos-2026\"` en el segundo recurso funciona hoy, pero Terraform no sabe que dependen uno del otro y tu código deja de ser reutilizable en otro entorno.",
      },
      {
        type: "try",
        prompt: "Escribe, sin mirar arriba, la referencia al ARN de un usuario de IAM declarado como `resource \"aws_iam_user\" \"ana\"`.",
        answer: "`aws_iam_user.ana.arn`: tipo de recurso, nombre local y atributo, separados por puntos y sin comillas. La documentación de cada recurso en el registry tiene una sección «Attribute Reference» con todos los atributos disponibles.",
      },
      {
        type: "check",
        question: "Cambias el nombre local de `resource \"aws_s3_bucket\" \"fotos\"` a `\"imagenes\"`, sin tocar nada más. ¿Qué propondrá el plan?",
        options: [
          "Nada, porque el nombre real del bucket sigue igual y Terraform lo reconoce por él.",
          "Borrar `aws_s3_bucket.fotos` y crear `aws_s3_bucket.imagenes`, porque la dirección cambió.",
          "Renombrar el bucket en AWS para que coincida con el nuevo nombre del código.",
        ],
        answer: 1,
        explanation: "Terraform identifica cada recurso por su dirección. Una dirección nueva parece un recurso nuevo, y la vieja, uno que ya no quieres. Más adelante vas a ver el bloque `moved`, que le avisa que es el mismo recurso con otro nombre.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las referencias hacen algo más que pasar datos: le dicen a Terraform en qué orden trabajar. En la próxima lección vas a ver cómo arma ese orden y en qué caso raro tienes que ayudarlo.",
      },
    ],
    keyTakeaways: [
      "La dirección de un recurso es `tipo.nombre`, por ejemplo `aws_s3_bucket.fotos`.",
      "Los argumentos los escribes tú; los atributos incluyen datos que calcula el servicio, como `id` o `arn`.",
      "`(known after apply)` marca datos que existirán solo al crear el recurso.",
      "Conecta recursos con referencias como `aws_s3_bucket.fotos.id`, no con valores copiados.",
    ],
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "terraform-grafo-de-dependencias",
    title: "El grafo de dependencias",
    summary: "Cómo decide Terraform qué crear primero, qué hacer en paralelo y qué borrar al final, y cuándo hace falta depends_on.",
    skillId: "terraform",
    level: "intermedio",
    minutes: 7,
    module: "Describir infraestructura",
    objective: "explicar en qué orden crea y destruye Terraform los recursos y decidir cuándo hace falta `depends_on`.",
    blocks: [
      {
        type: "p",
        text: "Tu configuración tiene una red, dos subredes, un firewall y un servidor, escritos en cualquier orden y repartidos en varios archivos. Sin embargo, Terraform nunca intenta crear el servidor antes que la red. ¿Cómo sabe qué va primero?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como construir una casa: los cimientos antes que las paredes y las paredes antes que el techo. Pero la electricidad y la plomería pueden hacerse a la vez, porque una no depende de la otra. Para demoler, el orden se invierte: primero el techo.",
      },
      { type: "h2", text: "Las referencias arman el orden" },
      {
        type: "p",
        text: "Cada vez que un recurso usa una referencia a otro, como `vpc_id = aws_vpc.main.id`, Terraform anota que el primero depende del segundo. Con todas esas anotaciones arma un mapa de dependencias y lo recorre en orden.",
      },
      {
        type: "term",
        term: "Grafo de dependencias",
        definition: "el mapa que arma Terraform con todos los recursos y las flechas de «este necesita a este otro». Decide el orden de creación y de borrado.",
      },
      {
        type: "term",
        term: "Dependencia implícita",
        definition: "la que Terraform deduce solo, porque un recurso usa una referencia a otro. Es la forma normal de ordenar recursos.",
      },
      {
        type: "diagram",
        caption: "La red va primero; las dos subredes se crean a la vez porque no dependen entre sí; el servidor espera a su subred y al firewall.",
        layout: "flow",
        nodes: [
          { label: "aws_vpc.main", sub: "la red" },
          { label: "Subredes y firewall", sub: "en paralelo" },
          { label: "aws_instance.web", sub: "el servidor", highlight: true },
        ],
      },
      {
        type: "p",
        text: "Lo que no depende entre sí se hace en paralelo, hasta 10 operaciones a la vez por defecto. Por eso un `apply` grande no tarda la suma de todos los recursos. Al destruir, Terraform recorre el mismo mapa al revés: primero el servidor, al final la red.",
      },
      {
        type: "check",
        question: "Tienes un bucket y una base de datos que no se referencian entre sí. ¿En qué orden los crea Terraform?",
        options: [
          "Primero el que está escrito más arriba en el archivo.",
          "Al mismo tiempo, porque no hay dependencia entre ellos.",
          "En orden alfabético por el nombre de cada recurso en el código.",
        ],
        answer: 1,
        explanation: "El orden en el archivo no importa: lo único que cuenta son las dependencias. Si dos recursos no se relacionan, Terraform los crea en paralelo.",
      },
      { type: "h2", text: "Cuando la dependencia es invisible" },
      {
        type: "p",
        text: "A veces un recurso necesita que otro exista, pero no usa ningún dato suyo. El caso clásico son los permisos. Una función Lambda (código que AWS ejecuta por ti) usa el ARN de un rol, la identidad con la que trabaja, así que espera al rol. Pero los permisos se pegan al rol con otro recurso que la Lambda no menciona.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `resource "aws_iam_role_policy_attachment" "logs" {
  role       = aws_iam_role.lambda.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_lambda_function" "fotos" {
  function_name = "procesar-fotos"
  role          = aws_iam_role.lambda.arn   # espera al rol...
  # ...pero no sabe que debe esperar a sus permisos:
  depends_on    = [aws_iam_role_policy_attachment.logs]
  # (runtime, handler y código del paquete, omitidos)
}`,
        caption: "depends_on agrega una flecha que Terraform no podía deducir de las referencias.",
      },
      {
        type: "p",
        text: "Sin `depends_on`, Terraform podría crear la función mientras los permisos todavía se están pegando. Si la función se ejecuta en ese instante, falla al escribir sus logs. Con `depends_on`, la función espera a que el permiso esté listo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No pongas `depends_on` «por las dudas». Cada uno vuelve el plan más lento y más conservador, y esconde la relación real. Úsalo solo cuando puedas explicar qué dependencia no ve Terraform; en la gran mayoría de los casos, las referencias alcanzan.",
      },
      {
        type: "try",
        prompt: "Revisas un pull request con `depends_on = [aws_vpc.main]` en una subred que ya tiene `vpc_id = aws_vpc.main.id`. ¿Qué comentario dejarías?",
        answer: "Que sobra: la referencia `aws_vpc.main.id` ya crea esa dependencia de forma implícita. El `depends_on` no agrega nada y confunde a quien lea el código, que buscará una razón oculta que no existe.",
      },
      {
        type: "check",
        question: "¿En cuál de estos casos se justifica `depends_on`?",
        options: [
          "Un servidor que usa `subnet_id = aws_subnet.privada.id` y debe esperar a que la subred termine de crearse.",
          "Una app que lee un bucket al arrancar, cuando la política que le da permiso se asigna en un recurso que la app no referencia.",
          "Dos buckets independientes que quieres crear en un orden prolijo, para que el plan se lea mejor.",
        ],
        answer: 1,
        explanation: "En la primera opción la referencia ya crea la dependencia. En la tercera no hay dependencia real. En la segunda, la app necesita el permiso pero no usa ningún dato suyo: Terraform no puede saberlo sin `depends_on`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora todo lo creaba tu configuración. Pero muchas veces necesitas usar algo que ya existe y que no es tuyo, como la red que armó otro equipo. Para eso están los data sources, en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Las referencias crean dependencias implícitas y, con ellas, Terraform arma el grafo.",
      "Lo que no depende entre sí se crea en paralelo; al destruir, el orden se invierte.",
      "El orden de los bloques en los archivos no importa.",
      "Usa `depends_on` solo para dependencias que las referencias no muestran, como permisos.",
    ],
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "terraform-data-sources",
    title: "Data sources: leer lo que ya existe",
    summary: "Usa data sources para encontrar redes, imágenes o datos de tu cuenta que creó otro equipo, sin adueñarte de ellos.",
    skillId: "terraform",
    level: "intermedio",
    minutes: 8,
    module: "Describir infraestructura",
    objective: "usar un data source para encontrar algo que otro equipo creó y explicar por qué un recurso tiene un solo dueño.",
    blocks: [
      {
        type: "p",
        text: "En tu empresa, el equipo de plataforma administra la red: la VPC y sus subredes. Tú tienes que lanzar un servidor dentro de esa red. No quieres crearla de nuevo, ni copiar su identificador a mano en tu código. ¿Cómo la encuentras?",
      },
      {
        type: "term",
        term: "Data source",
        definition: "un bloque `data` que consulta algo que ya existe para usar sus datos, sin crearlo ni gestionarlo. Solo lee.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un recurso es como ser dueño de una casa: la construyes, la reformas y puedes demolerla. Un data source es como buscar una dirección en el mapa: la usas para llegar, pero no puedes cambiarla ni demolerla.",
      },
      { type: "h2", text: "Buscar por etiquetas" },
      {
        type: "code",
        lang: "hcl",
        code: `data "aws_vpc" "compartida" {
  tags = { Name = "red-compartida" }   # la busca por su etiqueta
}

data "aws_subnets" "privadas" {
  filter {
    name   = "vpc-id"
    values = [data.aws_vpc.compartida.id]
  }
  tags = { Tier = "privada" }
}

resource "aws_instance" "api" {
  ami           = var.ami_id
  instance_type = "t4g.small"
  subnet_id     = data.aws_subnets.privadas.ids[0]
}`,
        caption: "Encuentra la red de otro equipo por etiquetas y lanza tu servidor en una de sus subredes privadas.",
      },
      {
        type: "p",
        text: "Las referencias a un data source empiezan con `data.`: `data.aws_vpc.compartida.id`. El resto funciona igual que con recursos. Terraform consulta la red durante el plan y usa su identificador real, sin que lo copies a mano.",
      },
      {
        type: "check",
        question: "Ejecutas `terraform destroy` en tu configuración, que usa `data \"aws_vpc\" \"compartida\"`. ¿Qué pasa con la red del equipo de plataforma?",
        options: [
          "Se borra, porque tu configuración la usa y destroy elimina todo lo que aparece en ella.",
          "Nada: un data source solo lee, así que destroy no la toca.",
          "Se desconecta de tus servidores, pero sigue existiendo.",
        ],
        answer: 1,
        explanation: "Terraform solo borra lo que gestiona con bloques `resource`. Un data source es una consulta: no hay nada que destruir. Tu servidor sí se borra, pero la red queda intacta.",
      },
      { type: "h2", text: "Otros usos frecuentes" },
      {
        type: "list",
        items: [
          "**Datos de tu cuenta:** `data.aws_caller_identity.current.account_id` da el número de la cuenta en la que estás trabajando.",
          "**Imágenes de servidor:** `aws_ami` busca la imagen más reciente de un sistema operativo.",
          "**Secretos:** `aws_secretsmanager_secret_version` lee una contraseña guardada en AWS.",
          "**Zonas DNS:** `aws_route53_zone` encuentra el dominio de tu empresa para agregarle registros.",
        ],
      },
      {
        type: "p",
        text: "Si el data source no encuentra nada, el plan falla con un error. Es una buena noticia: mejor fallar antes de crear algo que lanzar tu servidor en la red equivocada. Lo mismo si encuentra varios resultados donde esperaba uno.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con los datos que cambian solos. Si buscas «la imagen más reciente» de un sistema, un día sale una nueva y el plan propone reemplazar todos tus servidores. En producción, fija la imagen con una variable y actualízala a propósito.",
      },
      {
        type: "check",
        question: "Usas `data \"aws_ami\"` con `most_recent = true` para tus servidores. Un lunes, el plan muestra que todos van a reemplazarse, sin que cambies el código. ¿Por qué?",
        options: [
          "Porque AWS publicó una imagen más nueva y el data source ahora devuelve otra, lo que fuerza el reemplazo.",
          "Porque los data sources caducan cada semana y Terraform vuelve a crear lo que depende de ellos.",
          "Porque alguien borró el lock file y Terraform eligió otra versión del provider de AWS.",
        ],
        answer: 0,
        explanation: "El data source se consulta en cada plan. Si la imagen más reciente cambió, el argumento `ami` de tus servidores cambia, y eso fuerza su reemplazo. Fijar la imagen evita la sorpresa.",
      },
      { type: "h2", text: "Un recurso, un solo dueño" },
      {
        type: "p",
        text: "La regla más importante de esta lección: cada cosa real la gestiona **una sola** configuración. Si dos configuraciones declaran el mismo bucket como `resource`, cada una intentará deshacer los cambios de la otra en cada apply, como dos personas peleando por el control de la tele.",
      },
      {
        type: "compare",
        caption: "¿Recurso o data source?",
        columns: ["Usa resource", "Usa data"],
        rows: [
          { label: "Quién lo creó", values: ["Tu configuración", "Otro equipo, otra configuración o AWS"] },
          { label: "Quién lo cambia", values: ["Tú, desde este código", "Su dueño, desde otro lado"] },
          { label: "Qué hace destroy", values: ["Lo borra", "No lo toca"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu configuración necesita agregar un registro DNS `api.tienda.com` en la zona `tienda.com`, que administra el equipo de plataforma. ¿Qué declaras como recurso y qué como data source?",
        answer: "La zona `tienda.com` es de otro equipo: la lees con `data \"aws_route53_zone\"`. El registro `api` es tuyo: lo creas con `resource \"aws_route53_record\"`, usando `zone_id = data.aws_route53_zone.principal.zone_id`. Así gestionas solo lo tuyo y el resto lo consultas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código ya crea y consulta infraestructura, pero tiene valores escritos a mano, como la región o el tamaño del servidor. En la próxima lección vas a convertirlos en variables para usar la misma configuración en desarrollo y en producción.",
      },
    ],
    keyTakeaways: [
      "Un data source (`data`) consulta algo que ya existe; no lo crea ni lo borra.",
      "Sus referencias empiezan con `data.`, como `data.aws_vpc.compartida.id`.",
      "Si no encuentra lo que busca, el plan falla antes de crear nada en el lugar equivocado.",
      "Cada cosa real tiene un solo dueño: una configuración la gestiona y las demás la leen.",
    ],
  },
];

export default lessons;
