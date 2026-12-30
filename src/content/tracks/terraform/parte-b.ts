import type { Lesson } from "../../types";

/** Terraform, formato guiado: variables, estado y reutilización (lecciones 9–16). */
const lessons: Lesson[] = [
  // ───────────────────────── 9 ─────────────────────────
  {
    slug: "terraform-variables-y-tfvars",
    title: "Variables: una configuración, muchos entornos",
    summary: "Convierte valores escritos a mano en variables con tipo y descripción, y dales valores por entorno con .tfvars o variables de entorno.",
    skillId: "terraform",
    level: "intermedio",
    minutes: 8,
    module: "Describir infraestructura",
    objective: "declarar variables con tipo y descripción y darles valores con archivos `.tfvars` o variables de entorno sin filtrar secretos.",
    blocks: [
      {
        type: "p",
        text: "Tu configuración crea un servidor `t4g.small` en São Paulo. Ahora necesitas lo mismo para producción, pero con un servidor más grande. La tentación es copiar la carpeta y cambiar dos valores. En un mes tendrás dos copias que ya no se parecen, y cada arreglo habrá que hacerlo dos veces.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una variable es como un casillero en blanco en un formulario. El formulario es siempre el mismo; lo que cambia es lo que escribes en el casillero. La configuración es el formulario y cada entorno lo completa con sus propios valores.",
      },
      {
        type: "term",
        term: "Variable de entrada",
        definition: "un valor que la configuración recibe desde afuera, declarado con un bloque `variable`. Dentro del código se lee como `var.nombre`.",
      },
      { type: "h2", text: "Declarar una variable" },
      {
        type: "code",
        lang: "hcl",
        code: `variable "region" {
  type        = string
  description = "Región de AWS donde se crea todo"
  default     = "sa-east-1"
}

variable "tamano_servidor" {
  type        = string
  description = "Tipo de instancia del servidor de la API"
}

resource "aws_instance" "api" {
  ami           = var.ami_id
  instance_type = var.tamano_servidor
}`,
        caption: "variables.tf: una con valor por defecto y otra obligatoria.",
      },
      {
        type: "p",
        text: "`type` dice qué clase de valor acepta: si alguien pasa una lista donde va un texto, el error aparece en el plan, con un mensaje claro. `description` es la documentación para quien use tu código. `default` la vuelve opcional; sin `default`, la variable es obligatoria.",
      },
      {
        type: "check",
        question: "La variable `tamano_servidor` no tiene `default` y nadie le dio un valor. ¿Qué pasa al ejecutar `terraform plan`?",
        options: [
          "Terraform usa el tamaño más chico disponible en la región, para no generar costos inesperados.",
          "Terraform pide el valor por la terminal o, si no puede preguntar, falla con un error.",
          "Se crea el servidor sin tipo, y AWS le asigna el que tenga por defecto en la cuenta.",
        ],
        answer: 1,
        explanation: "Una variable sin `default` es obligatoria. En tu terminal, Terraform te la pide. En un pipeline, donde nadie puede responder, conviene usar `-input=false` para que falle de inmediato en lugar de quedarse esperando.",
      },
      { type: "h2", text: "Darles valor: los archivos .tfvars" },
      {
        type: "p",
        text: "Lo más común es un archivo por entorno con los valores de cada variable. Se escribe con la misma sintaxis, pero solo con asignaciones.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `# prod.tfvars
region          = "sa-east-1"
tamano_servidor = "m7g.large"

# dev.tfvars
# region          = "sa-east-1"
# tamano_servidor = "t4g.small"`,
      },
      {
        type: "code",
        lang: "bash",
        code: `terraform plan -var-file=prod.tfvars

# también por variable de entorno, con el prefijo TF_VAR_
export TF_VAR_tamano_servidor="t4g.small"
terraform plan`,
      },
      {
        type: "p",
        text: "Si un valor llega por varios caminos, gana el más específico. De menor a mayor prioridad: el `default`, las variables de entorno `TF_VAR_`, el archivo `terraform.tfvars` y los `*.auto.tfvars` (que se cargan solos), y, por último, lo que escribes en la línea de comandos con `-var-file` o `-var`, que se aplica en el orden en que lo escribes.",
      },
      {
        type: "diagram",
        caption: "De dónde sale el valor de una variable: si hay varios, gana el de más a la derecha.",
        layout: "flow",
        nodes: [
          { label: "default", sub: "en el bloque variable" },
          { label: "TF_VAR_nombre", sub: "variable de entorno" },
          { label: "terraform.tfvars", sub: "y *.auto.tfvars" },
          { label: "-var-file y -var", sub: "línea de comandos", highlight: true },
        ],
      },
      {
        type: "check",
        question: "Tienes `terraform.tfvars` con `tamano_servidor = \"t4g.small\"` y ejecutas `terraform plan -var-file=prod.tfvars`, donde dice `\"m7g.large\"`. ¿Qué tamaño se usa?",
        options: [
          "`t4g.small`, porque `terraform.tfvars` se carga siempre y gana sobre cualquier otro archivo.",
          "`m7g.large`, porque `-var-file` tiene más prioridad que `terraform.tfvars`.",
          "Ninguno: Terraform falla porque hay dos valores.",
        ],
        answer: 1,
        explanation: "Los dos archivos se cargan, pero el de `-var-file` va después y sobrescribe. No es un error tener la misma variable en varios lugares: simplemente gana el de mayor prioridad.",
      },
      { type: "h2", text: "Los secretos no van en .tfvars" },
      {
        type: "p",
        text: "Los archivos `.tfvars` de cada entorno suelen subirse a Git, y así cualquiera ve qué diferencia a producción de desarrollo. Justamente por eso, una contraseña nunca va ahí.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Para un secreto, usa una variable con `sensitive = true` y pásale el valor desde el gestor de secretos de tu pipeline con `TF_VAR_`. Mejor todavía: que Terraform lo lea de AWS Secrets Manager con un data source, o que el servicio lo genere solo. Lo verás en la lección de seguridad.",
      },
      {
        type: "try",
        prompt: "Mira tu primer proyecto. ¿Qué valores escritos a mano convertirías en variables y cuáles dejarías fijos? Pista: piensa en qué cambia entre desarrollo y producción.",
        answer: "Buenos candidatos: la región, el tamaño de los servidores, la cantidad de réplicas y un prefijo con el nombre del entorno. Conviene dejar fijo lo que debe ser igual en todos lados, como el cifrado activado. Una variable para cada argumento vuelve el código difícil de leer: expón solo lo que realmente varía.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus variables tienen tipo, pero todavía aceptan cualquier texto, incluso un entorno llamado «prdo». En la próxima lección vas a validar las entradas, nombrar valores repetidos con `locals` y devolver resultados con outputs.",
      },
    ],
    keyTakeaways: [
      "Declara cada variable con `type` y `description`; sin `default`, es obligatoria.",
      "Usa un archivo `.tfvars` por entorno y pásalo con `-var-file`.",
      "Si un valor llega por varios caminos, gana el más específico: la línea de comandos gana a todos.",
      "Los secretos no van en `.tfvars` versionados: usa `sensitive` y el gestor de secretos.",
    ],
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    slug: "terraform-validaciones-locals-y-outputs",
    title: "Validaciones, locals y outputs",
    summary: "Rechaza entradas inválidas con validation, nombra valores repetidos con locals y devuelve resultados con outputs, sensibles cuando toca.",
    skillId: "terraform",
    level: "intermedio",
    minutes: 9,
    module: "Describir infraestructura",
    objective: "rechazar entradas inválidas con `validation`, nombrar valores repetidos con `locals` y exponer resultados con outputs sensibles.",
    blocks: [
      {
        type: "p",
        text: "Alguien ejecuta el plan con `entorno = \"prdo\"`. Terraform no se queja, crea recursos con nombres como `tienda-prdo-db` y nadie se da cuenta hasta que la factura muestra un entorno fantasma. El tipo `string` no alcanza: necesitas decir qué textos son válidos.",
      },
      { type: "h2", text: "Validar las entradas" },
      {
        type: "code",
        lang: "hcl",
        code: `variable "entorno" {
  type        = string
  description = "Entorno: dev, staging o prod"

  validation {
    condition     = contains(["dev", "staging", "prod"], var.entorno)
    error_message = "entorno debe ser dev, staging o prod."
  }
}`,
      },
      {
        type: "p",
        text: "`condition` es una expresión que debe dar `true`. La función `contains` revisa si el valor está en la lista. Si la condición da `false`, el plan se detiene y muestra tu `error_message`. Puedes tener varios bloques `validation` en la misma variable, cada uno con su mensaje.",
      },
      {
        type: "check",
        question: "Quieres que `replicas` solo acepte números entre 1 y 10. ¿Qué condición escribes?",
        options: [
          "`condition = var.replicas >= 1 && var.replicas <= 10`",
          "`condition = contains([1, 10], var.replicas)`",
          "`condition = var.replicas == \"1-10\"`",
        ],
        answer: 0,
        explanation: "`&&` exige que se cumplan las dos comparaciones. `contains([1, 10], …)` solo aceptaría exactamente 1 o 10, y la tercera compara el número con un texto, que nunca coincide.",
      },
      { type: "h2", text: "Locals: ponerles nombre a los valores" },
      {
        type: "p",
        text: "Hay valores que calculas a partir de otros y usas en muchos lugares: un prefijo para los nombres o las etiquetas comunes. Repetir la misma expresión diez veces es invitar a que una quede distinta. Para eso están los locals.",
      },
      {
        type: "term",
        term: "Local",
        definition: "un valor con nombre que calculas dentro de la configuración, declarado en un bloque `locals` y leído como `local.nombre`. No viene de afuera.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `locals {
  prefijo  = "tienda-\${var.entorno}"
  es_prod  = var.entorno == "prod"
  etiquetas = {
    Entorno = var.entorno
    Equipo  = "ventas"
  }
}

resource "aws_db_instance" "main" {
  identifier          = "\${local.prefijo}-db"
  instance_class      = local.es_prod ? "db.r7g.large" : "db.t4g.micro"
  deletion_protection = local.es_prod
  tags                = local.etiquetas
  # (motor, tamaño y credenciales, omitidos)
}`,
      },
      {
        type: "p",
        text: "`local.es_prod` vale `true` o `false`, y se usa dos veces. La expresión `condición ? si_es_verdad : si_es_falso` elige un valor u otro: base de datos grande en producción, chica en el resto.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Regla para decidir: si el valor cambia entre entornos, es una **variable**. Si se calcula a partir de otros y se repite, es un **local**. Un local que se usa una sola vez y no aclara nada es una vuelta innecesaria.",
      },
      { type: "h2", text: "Outputs: lo que la configuración devuelve" },
      {
        type: "term",
        term: "Output",
        definition: "un valor que la configuración muestra al terminar y que otras configuraciones o scripts pueden leer, como la dirección de una base de datos.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `output "db_endpoint" {
  description = "Dirección de la base de datos"
  value       = aws_db_instance.main.endpoint
}

output "db_url" {
  description = "Cadena de conexión completa"
  value       = "postgres://app:\${var.db_password}@\${aws_db_instance.main.endpoint}/app"
  sensitive   = true   # incluye la contraseña
}`,
      },
      {
        type: "p",
        text: "Después del apply, `terraform output` lista los outputs y oculta los sensibles. Para leer uno en un script, usa `terraform output -raw db_url`. Si un output usa una variable marcada `sensitive` y no lo marcas también, Terraform se niega a continuar: así no filtras secretos por descuido.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`sensitive = true` oculta el valor en la pantalla y en los logs del pipeline, pero **no** lo cifra. El archivo de estado guarda todo en texto plano, sensible o no. Por eso el estado se protege aparte, como verás en el próximo módulo.",
      },
      {
        type: "check",
        question: "Un output muestra la contraseña de la base de datos en los logs del pipeline, que ve toda la empresa. ¿Qué haces primero?",
        options: [
          "Borrar el output y listo, porque así la contraseña deja de aparecer.",
          "Marcar el output con `sensitive = true` y, como ya se vio, cambiar la contraseña.",
          "Cifrar el archivo `.tf` donde está el output, para que nadie pueda leerlo.",
        ],
        answer: 1,
        explanation: "Marcarlo como sensible evita que vuelva a aparecer. Pero la contraseña ya quedó expuesta en logs viejos, así que hay que cambiarla. Cifrar el `.tf` no sirve: el código no contiene la contraseña, solo la referencia.",
      },
      {
        type: "try",
        prompt: "Tu configuración crea un bucket para las fotos. ¿Qué outputs agregarías para que el equipo de la app pueda usarlo sin entrar a la consola?",
        answer: "Al menos el nombre del bucket (`aws_s3_bucket.fotos.bucket`) y su ARN (`aws_s3_bucket.fotos.arn`), para configurar la app y sus permisos. Cada output con su `description`. No hace falta exponer todo «por si acaso»: solo lo que alguien de afuera necesita.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya varias veces apareció el archivo de estado, ese que guarda todo en texto plano. Es hora de entenderlo bien: en el próximo módulo vas a ver qué guarda, por qué es tan delicado y cómo compartirlo con tu equipo.",
      },
    ],
    keyTakeaways: [
      "Un bloque `validation` frena el plan con tu mensaje si la entrada no cumple la condición.",
      "Los `locals` nombran valores calculados que se repiten, como prefijos y etiquetas.",
      "Los outputs exponen resultados; márcalos `sensitive` si contienen secretos.",
      "`sensitive` oculta en pantalla, pero el estado guarda todo en texto plano.",
    ],
    practice: ["terraform-variables-validadas-y-outputs"],
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    slug: "terraform-que-es-el-estado",
    title: "El estado: la memoria de Terraform",
    summary: "Qué guarda el archivo de estado, por qué contiene secretos, qué es el drift y cómo detectarlo sin cambiar nada.",
    skillId: "terraform",
    level: "intermedio",
    minutes: 8,
    module: "El estado",
    objective: "explicar qué guarda el archivo de estado, por qué contiene secretos y cómo detectar drift sin cambiar nada.",
    blocks: [
      {
        type: "p",
        text: "En tu cuenta de AWS hay cuarenta servidores. Tres los creó tu configuración y el resto, otros equipos. Cuando cambias el tamaño de `aws_instance.api`, ¿cómo sabe Terraform cuál de los cuarenta es el tuyo? Ningún servidor lleva escrito «soy aws_instance.api».",
      },
      {
        type: "term",
        term: "Estado",
        definition: "el archivo donde Terraform anota qué cosa real corresponde a cada recurso de tu código, con sus datos. Por defecto es `terraform.tfstate`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El estado es como el inventario de una biblioteca: relaciona cada número de catálogo con un libro concreto en un estante. Sin el inventario, los libros siguen ahí, pero nadie sabe cuál es cuál. Si pierdes el estado, tu infraestructura sigue existiendo, pero Terraform ya no la reconoce como suya.",
      },
      { type: "h2", text: "Qué hay adentro" },
      {
        type: "list",
        items: [
          "**El mapa:** cada dirección (`aws_instance.api`) con el identificador real (`i-0a1b2c3d…`).",
          "**Los atributos:** todos los datos de cada recurso tal como quedaron después del apply.",
          "**Las dependencias:** para saber en qué orden destruir, aunque ya hayas borrado el código.",
        ],
      },
      {
        type: "p",
        text: "En cada plan, Terraform lee el estado, le pregunta a AWS cómo está cada recurso hoy y compara ambas cosas con tu código. El estado es el puente entre lo que escribiste y lo que existe.",
      },
      {
        type: "diagram",
        caption: "El plan cruza tres fuentes: tu código, el estado y la realidad que informa el proveedor.",
        layout: "flow",
        nodes: [
          { label: "Tu código", sub: "lo que quieres" },
          { label: "El estado", sub: "lo que Terraform creó", highlight: true },
          { label: "AWS hoy", sub: "lo que realmente hay" },
          { label: "El plan", sub: "la diferencia" },
        ],
      },
      {
        type: "check",
        question: "Borras por accidente el archivo `terraform.tfstate` de tu proyecto, que ya había creado un bucket. Ejecutas `terraform plan`. ¿Qué propone?",
        options: [
          "Nada, porque el bucket sigue existiendo en AWS y Terraform lo encuentra por su nombre.",
          "Crear el bucket, como si no existiera, y el apply fallará porque el nombre ya está en uso.",
          "Borrar el bucket, porque ya no está en el estado y Terraform lo trata como un recurso sobrante.",
        ],
        answer: 1,
        explanation: "Sin estado, Terraform no sabe que ese bucket es suyo y propone crearlo. Como el nombre ya existe, AWS lo rechaza. Para recuperarte habría que importar el bucket, algo que verás más adelante. Por eso el estado se cuida tanto.",
      },
      { type: "h2", text: "El estado guarda secretos" },
      {
        type: "p",
        text: "Como guarda todos los atributos, el estado incluye contraseñas de bases de datos, claves generadas y cualquier output sensible, en texto plano. Quien puede leer el estado puede leer esos secretos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca subas `terraform.tfstate` a Git ni lo compartas por chat. Agrega `*.tfstate`, `*.tfstate.*` y `.terraform/` a tu `.gitignore` desde el primer día. En la próxima lección vas a guardarlo en un lugar seguro y compartido.",
      },
      { type: "h2", text: "Drift: cuando alguien toca a mano" },
      {
        type: "term",
        term: "Drift",
        definition: "la diferencia entre lo que Terraform cree que existe y lo que realmente existe, porque alguien cambió algo por fuera, por ejemplo en la consola.",
      },
      {
        type: "p",
        text: "Si alguien abre un puerto a mano en la consola, el próximo plan lo detecta y avisa con `Objects have changed outside of Terraform`. Después propone volver a lo que dice el código. A veces es justo lo que quieres; otras, el cambio manual era una urgencia y hay que pasarlo al código.",
      },
      {
        type: "code",
        lang: "bash",
        code: `terraform state list                    # qué recursos gestiona
terraform state show aws_instance.api   # los datos guardados de uno
terraform plan -refresh-only            # solo muestra el drift, sin proponer cambios`,
      },
      {
        type: "p",
        text: "`plan -refresh-only` compara el estado con la realidad y te muestra qué cambió por fuera. Si decides aceptar esos cambios en el estado sin tocar la infraestructura, `apply -refresh-only` los guarda.",
      },
      {
        type: "try",
        prompt: "Alguien del equipo agrandó a mano el servidor `aws_instance.api` durante una caída. ¿Qué pasa en el próximo `apply` si nadie actualiza el código? ¿Qué harías?",
        answer: "El plan detecta el drift y propone volver al tamaño del código, achicando el servidor otra vez, quizá en plena hora pico. Lo correcto es actualizar `instance_type` en el código con el tamaño nuevo, en un pull request, para que plan muestre «sin cambios». La regla: los arreglos urgentes a mano siempre se pasan al código después.",
      },
      {
        type: "check",
        question: "¿Cuál de estas acciones con el estado es una mala idea?",
        options: [
          "Ver qué recursos gestiona con `terraform state list`.",
          "Abrir el archivo JSON del estado y cambiar un identificador a mano.",
          "Detectar cambios hechos fuera de Terraform con `terraform plan -refresh-only`.",
        ],
        answer: 1,
        explanation: "Editar el JSON a mano puede dejarlo corrupto o inconsistente, y no queda registro de qué cambiaste. Para modificar el estado hay comandos y bloques declarativos, como `moved` e `import`, que se revisan en un plan.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Mientras el estado viva en tu computadora, nadie más puede trabajar en el proyecto y basta un disco roto para perderlo. En la próxima lección vas a moverlo a S3, cifrado y con bloqueo para que dos personas no apliquen a la vez.",
      },
    ],
    keyTakeaways: [
      "El estado relaciona cada recurso de tu código con la cosa real que creó Terraform.",
      "Contiene todos los atributos en texto plano, incluidos secretos: nunca va a Git.",
      "El drift son cambios hechos por fuera; `plan -refresh-only` los muestra sin tocar nada.",
      "No edites el JSON a mano: usa comandos y bloques declarativos.",
    ],
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    slug: "terraform-estado-remoto-y-bloqueo",
    title: "Estado remoto y bloqueo",
    summary: "Guarda el estado en S3 cifrado, con versionado y bloqueo, para que el equipo trabaje sobre el mismo estado sin pisarse.",
    skillId: "terraform",
    level: "intermedio",
    minutes: 9,
    module: "El estado",
    objective: "configurar un backend S3 cifrado con bloqueo y explicar qué pasa si dos personas aplican a la vez.",
    blocks: [
      {
        type: "p",
        text: "Tú y tu compañera trabajan en la misma infraestructura. Ella aplica un cambio desde su computadora, con su copia del estado. Tú aplicas otro desde la tuya, con una copia vieja. Ahora hay dos estados que no coinciden, y ninguno dice la verdad.",
      },
      {
        type: "term",
        term: "Backend",
        definition: "el lugar donde Terraform guarda el estado. Por defecto es un archivo local; un backend remoto lo guarda en un servicio compartido, como S3.",
      },
      {
        type: "term",
        term: "Bloqueo de estado",
        definition: "un candado que Terraform pone mientras alguien planifica o aplica, para que nadie más pueda modificar el mismo estado al mismo tiempo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El estado remoto con bloqueo es como un documento compartido en la nube con un cartel de «editando»: todos ven la misma versión, y mientras alguien lo modifica, los demás esperan su turno. La analogía tiene un límite: el cartel no se va solo si la persona se desconecta de golpe.",
      },
      { type: "h2", text: "Configurar el backend S3" },
      {
        type: "code",
        lang: "hcl",
        code: `terraform {
  required_version = ">= 1.10.0"   # use_lockfile lo necesita

  backend "s3" {
    bucket       = "tienda-terraform-state-123456789012"
    key          = "red/prod/terraform.tfstate"
    region       = "sa-east-1"
    encrypt      = true    # cifra el archivo guardado
    use_lockfile = true    # bloqueo con un archivo .tflock en S3
  }
}`,
        caption: "El estado de la red de producción, cifrado y con bloqueo, en un bucket dedicado.",
      },
      {
        type: "p",
        text: "`bucket` es el bucket donde se guardan los estados y `key`, la ruta del archivo dentro de él. Una buena `key` dice qué componente y qué entorno es, como `red/prod/terraform.tfstate`. Así un mismo bucket guarda los estados de muchos proyectos sin mezclarlos.",
      },
      {
        type: "p",
        text: "Desde Terraform 1.10, `use_lockfile = true` bloquea con un archivo `.tflock` dentro del mismo bucket. Antes hacía falta una tabla de DynamoDB, con el argumento `dynamodb_table`. Esa opción está en desuso, pero la verás en muchos proyectos existentes.",
      },
      {
        type: "check",
        question: "Ejecutas `terraform apply` y tu compañera hace lo mismo un segundo después, sobre el mismo estado con bloqueo. ¿Qué le pasa a ella?",
        options: [
          "Su apply se mezcla con el tuyo y los dos terminan bien, porque Terraform ordena los cambios.",
          "Recibe un error de que el estado está bloqueado, con quién lo tiene, y debe esperar a que termines.",
          "Su apply sobrescribe el tuyo, porque el estado siempre se queda con el cambio más reciente.",
        ],
        answer: 1,
        explanation: "El bloqueo es justamente eso: el segundo proceso no puede tomar el estado mientras el primero lo usa. Puede esperar con `-lock-timeout=5m` en lugar de fallar de inmediato.",
      },
      { type: "h2", text: "Cuidar el bucket del estado" },
      {
        type: "list",
        items: [
          "**Versionado activado:** si un estado se daña, recuperas la versión anterior.",
          "**Acceso público bloqueado** y una política que exija conexiones cifradas (TLS).",
          "**Permisos mínimos:** solo las personas y pipelines que aplican pueden leerlo, porque contiene secretos.",
          "**Cifrado:** `encrypt = true`, y si tu empresa lo exige, una clave propia de KMS con `kms_key_id`.",
        ],
      },
      {
        type: "check",
        question: "Un desarrollador pide permiso de lectura sobre el bucket de estados «solo para mirar cómo está armada la red». ¿Por qué conviene pensarlo dos veces?",
        options: [
          "Porque leer el estado lo bloquea, y nadie más del equipo podría aplicar cambios mientras lo tenga abierto.",
          "Porque el estado contiene secretos en texto plano, y leerlo equivale a leer esas contraseñas.",
          "Porque S3 cobra mucho por cada lectura y el estado se descarga completo cada vez.",
        ],
        answer: 1,
        explanation: "Leer no bloquea nada, y el costo es mínimo. El riesgo es otro: el estado guarda contraseñas y claves de todos los recursos. Para ver cómo está armada la red, alcanza con leer el código o los outputs.",
      },
      {
        type: "callout",
        tone: "info",
        text: "El bucket del estado tiene su propio problema del huevo y la gallina: no puede guardar su propio estado antes de existir. Lo habitual es una configuración pequeña de arranque que lo crea con estado local, una sola vez. Documenta ese paso: lo necesitarás si un día hay que reconstruir todo.",
      },
      { type: "h2", text: "Cambiar de backend y destrabar" },
      {
        type: "p",
        text: "Los argumentos del backend no aceptan variables, porque se leen antes que todo lo demás. Para usar valores distintos por entorno se pasan al inicializar, con `-backend-config`. Si ya tenías un estado local, `init -migrate-state` lo copia al backend nuevo.",
      },
      {
        type: "code",
        lang: "bash",
        code: `terraform init -migrate-state                    # mueve el estado local a S3
terraform init -backend-config=prod.s3.tfbackend # valores del backend por entorno

# Si un proceso murió a mitad de un apply y dejó el candado puesto:
terraform force-unlock <ID-DEL-BLOQUEO>`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Usa `force-unlock` solo después de confirmar que nadie más está aplicando, por ejemplo revisando el pipeline. Si quitas el candado mientras otro apply sigue vivo, los dos escriben el estado a la vez y puedes corromperlo. Y nunca borres el `.tflock` a mano.",
      },
      {
        type: "try",
        prompt: "Tu empresa tiene la red, la base de datos y la app, cada una con dev y prod. Propón la `key` de cada estado dentro de un único bucket.",
        answer: "Una opción clara: `red/dev/terraform.tfstate`, `red/prod/terraform.tfstate`, `datos/dev/terraform.tfstate`, `datos/prod/terraform.tfstate`, `app/dev/terraform.tfstate` y `app/prod/terraform.tfstate`. Con ese orden, también puedes dar permisos por prefijo: el pipeline de desarrollo no necesita leer nada bajo `*/prod/`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En el ejercicio anterior separaste estados por componente y entorno. ¿Por qué no uno solo con todo? En la próxima lección vas a ver cómo organizar entornos y cuánto meter en cada estado.",
      },
    ],
    keyTakeaways: [
      "Un backend remoto guarda el estado en un lugar compartido; en AWS, lo habitual es S3.",
      "`use_lockfile = true` (Terraform 1.10 o posterior) evita que dos procesos apliquen a la vez.",
      "El bucket del estado lleva versionado, cifrado, acceso público bloqueado y permisos mínimos.",
      "`force-unlock` solo tras confirmar que no hay otro apply en curso.",
    ],
    practice: ["terraform-backend-s3-con-bloqueo"],
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    slug: "terraform-entornos-y-workspaces",
    title: "Entornos: directorios, workspaces y blast radius",
    summary: "Cómo separar dev, staging y producción, cuándo usar workspaces y por qué conviene dividir la infraestructura en varios estados pequeños.",
    skillId: "terraform",
    level: "intermedio",
    minutes: 8,
    module: "El estado",
    objective: "decidir cómo separar dev, staging y producción y en cuántos estados dividir una infraestructura.",
    blocks: [
      {
        type: "p",
        text: "Una empresa tiene toda su infraestructura en un solo estado: red, bases de datos y veinte servicios. Cada plan tarda quince minutos. Un día, un cambio en un servicio menor incluye por error una línea que destruye la red, y el plan la muestra perdida entre doscientos cambios.",
      },
      {
        type: "term",
        term: "Blast radius",
        definition: "literalmente «radio de la explosión»: cuánto puede romper un error. Un estado con todo adentro tiene un radio enorme; uno pequeño, limitado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como los compartimentos estancos de un barco: si entra agua en uno, se cierra y el barco sigue a flote. Un barco sin divisiones se hunde por un solo agujero. Dividir los estados es poner esas paredes.",
      },
      { type: "h2", text: "Cómo dividir los estados" },
      {
        type: "p",
        text: "El criterio más útil es separar por **quién lo cambia** y **qué tan seguido cambia**. La red cambia pocas veces al año y la cuida el equipo de plataforma. Cada servicio cambia varias veces por semana y lo cuida su equipo. Juntarlos obliga a todos a cargar con el riesgo de todos.",
      },
      {
        type: "diagram",
        caption: "Una división típica: cada caja es un estado distinto con su propio plan, dueño y ritmo de cambios.",
        layout: "nested",
        root: {
          label: "Infraestructura de la tienda",
          children: [
            { label: "red", sub: "cambia poco · plataforma" },
            { label: "datos", sub: "bases de datos · cuidado extremo" },
            { label: "app-pagos", sub: "cambia a diario · equipo pagos", highlight: true },
            { label: "app-catalogo", sub: "cambia a diario · catálogo" },
          ],
        },
      },
      {
        type: "p",
        text: "Para que un estado use datos de otro, como el identificador de la red, hay dos caminos. El data source `terraform_remote_state` lee los outputs de otro estado. Más flexible es buscar el recurso con un data source del proveedor, por etiquetas, como viste en la lección de data sources.",
      },
      {
        type: "check",
        question: "Tu equipo quiere dividir un estado gigante. ¿Cuál es la mejor división?",
        options: [
          "Un estado por tipo de recurso: todos los buckets juntos, todos los servidores juntos.",
          "Un estado por componente y entorno, según quién lo cambia y con qué frecuencia.",
          "Un estado por persona del equipo.",
        ],
        answer: 1,
        explanation: "Agrupar por tipo de recurso mezcla piezas de servicios distintos y no reduce el riesgo. Separar por componente y entorno hace que cada plan sea pequeño, rápido y con un solo dueño.",
      },
      { type: "h2", text: "Dev, staging y prod: dos caminos" },
      {
        type: "p",
        text: "Terraform trae los **workspaces**: varios estados para la misma carpeta de código. Con `terraform workspace new staging` creas uno, y en el código `terraform.workspace` te dice en cuál estás. La otra opción es una carpeta por entorno, cada una con su backend y sus valores.",
      },
      {
        type: "code",
        lang: "text",
        code: `envs/
├── dev/
│   ├── main.tf          # llama a los mismos módulos
│   ├── backend.tf       # key = "app/dev/terraform.tfstate"
│   └── terraform.tfvars # valores de dev
└── prod/
    ├── main.tf
    ├── backend.tf       # key = "app/prod/terraform.tfstate"
    └── terraform.tfvars # valores de prod`,
        caption: "Una carpeta por entorno: el código compartido vive en módulos, piezas reutilizables que verás pronto.",
      },
      {
        type: "compare",
        caption: "Workspaces frente a una carpeta por entorno",
        columns: ["Workspaces", "Carpeta por entorno"],
        rows: [
          { label: "Qué cambia entre entornos", values: ["Solo el estado", "Estado, backend, credenciales y valores"] },
          { label: "En qué entorno estás", values: ["Depende de un comando que pudiste olvidar", "Lo dice la carpeta en la que estás"] },
          { label: "Cuentas de AWS separadas", values: ["Incómodo", "Natural: cada carpeta usa su cuenta"] },
          { label: "Ideal para", values: ["Entornos temporales, uno por pull request", "Dev, staging y producción"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "El error clásico con workspaces: creer que estás en `dev`, ejecutar `apply` y descubrir que habías dejado seleccionado `prod`. Por eso la mayoría de los equipos usa carpetas, y muchas veces cuentas de AWS distintas, para los entornos permanentes.",
      },
      {
        type: "try",
        prompt: "Tu equipo quiere un entorno completo por cada pull request, para probar cambios, y borrarlo al cerrar el pull request. ¿Workspaces o carpetas? ¿Por qué?",
        answer: "Workspaces encajan bien: el código es el mismo, solo hace falta un estado distinto por pull request, y se crean y borran con comandos (`workspace new pr-123`, `destroy`, `workspace delete pr-123`). Crear y borrar una carpeta por cada pull request sería mucho más trabajo.",
      },
      {
        type: "check",
        question: "Producción vive en una cuenta de AWS separada, con permisos más estrictos. ¿Qué organización encaja mejor?",
        options: [
          "Un workspace `prod` en la misma carpeta que `dev`, con el mismo backend y las mismas credenciales.",
          "Una carpeta `envs/prod` con su propio backend y la configuración de la cuenta de producción.",
          "Un solo estado que crea dev y prod a la vez, para que nunca se desincronicen.",
        ],
        answer: 1,
        explanation: "Con una carpeta propia, producción tiene su backend, sus credenciales y sus valores, y nadie la toca por accidente desde `dev`. Un solo estado para los dos entornos sería el máximo blast radius posible.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Dividir en carpetas tiene un costo: repetir código. Antes de resolverlo con módulos, falta una herramienta: crear muchos recursos parecidos sin copiar bloques. Eso es `count` y `for_each`, en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Divide la infraestructura en varios estados pequeños para limitar el blast radius.",
      "Separa por componente y entorno, según quién cambia cada parte y con qué frecuencia.",
      "Para dev, staging y prod, prefiere una carpeta por entorno con su backend y sus valores.",
      "Los workspaces sirven para entornos temporales con el mismo código.",
    ],
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    slug: "terraform-count-y-for-each",
    title: "Muchos recursos iguales: count y for_each",
    summary: "Crea varios recursos a partir de una lista o un mapa con for_each, y entiende por qué count sobre una lista puede recrear todo.",
    skillId: "terraform",
    level: "intermedio",
    minutes: 9,
    module: "Repetir y reutilizar",
    objective: "crear varios recursos con `for_each` y explicar por qué `count` sobre una lista puede recrear todo.",
    blocks: [
      {
        type: "p",
        text: "Llegan tres personas nuevas al equipo y cada una necesita su usuario de IAM. Copiar el bloque tres veces funciona, pero cuando sean treinta tendrás un archivo enorme. Quieres escribir el bloque una vez y que Terraform lo repita por cada nombre de una lista.",
      },
      {
        type: "term",
        term: "Meta-argumento",
        definition: "un argumento especial que funciona en cualquier recurso, sea del provider que sea, porque lo entiende Terraform mismo. `count` y `for_each` son meta-argumentos.",
      },
      { type: "h2", text: "count: copias numeradas" },
      {
        type: "code",
        lang: "hcl",
        code: `variable "usuarios" {
  type    = list(string)
  default = ["ana", "beto", "caro"]
}

resource "aws_iam_user" "dev" {
  count = length(var.usuarios)          # 3 copias
  name  = var.usuarios[count.index]     # 0, 1, 2
}
# direcciones: aws_iam_user.dev[0], [1] y [2]`,
      },
      {
        type: "p",
        text: "`count` crea tantas copias como diga el número, y `count.index` es la posición de cada una: 0, 1, 2. Parece perfecto, hasta que Ana se va del equipo y la quitas de la lista.",
      },
      {
        type: "diagram",
        caption: "Al quitar «ana», todos se corren un lugar: Terraform ve que [0] y [1] cambiaron de nombre y que [2] sobra.",
        layout: "flow",
        nodes: [
          { label: "Antes", sub: "[0] ana · [1] beto · [2] caro" },
          { label: "Quitas «ana»", sub: "la lista queda beto, caro" },
          { label: "Después", sub: "[0] beto · [1] caro · [2] ✗", highlight: true },
        ],
      },
      {
        type: "check",
        question: "Con el código de arriba, quitas «ana» de la lista. ¿Qué propone el plan?",
        options: [
          "Borrar solo el usuario de Ana, porque los demás conservan sus nombres.",
          "Cambiar el usuario [0] a «beto», el [1] a «caro» y borrar el [2]: toca a los tres.",
          "Nada, porque Beto y Caro siguen en la lista y Ana ya no se gestiona.",
        ],
        answer: 1,
        explanation: "Con `count`, cada recurso se identifica por su posición. Si quitas el primero, todos se corren y Terraform cree que cambiaron. En usuarios de IAM, cambiar el nombre puede borrar claves y permisos; en otros recursos, provoca reemplazos.",
      },
      { type: "h2", text: "for_each: copias con nombre" },
      {
        type: "p",
        text: "`for_each` resuelve el problema identificando cada copia por una **clave** en lugar de por su posición. Acepta un conjunto de textos (un `set`) o un mapa. Dentro del recurso, `each.key` es la clave y `each.value`, su valor.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `resource "aws_iam_user" "dev" {
  for_each = toset(var.usuarios)   # convierte la lista en set
  name     = each.key
}
# direcciones: aws_iam_user.dev["ana"], ["beto"] y ["caro"]

variable "buckets" {
  type = map(object({ versionado = bool }))
  default = {
    fotos    = { versionado = true }
    reportes = { versionado = false }
  }
}

resource "aws_s3_bucket" "this" {
  for_each = var.buckets
  bucket   = "tienda-\${each.key}"     # tienda-fotos, tienda-reportes
}`,
      },
      {
        type: "p",
        text: "Ahora quitar a Ana solo borra `aws_iam_user.dev[\"ana\"]`: Beto y Caro no se enteran. Con un mapa de objetos, cada bucket puede tener su propia configuración en `each.value`, como `each.value.versionado`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Puedes usar `for_each` sobre otro recurso que ya tiene `for_each`. Por ejemplo, `for_each = aws_s3_bucket.this` en el bloqueo de acceso público crea uno por bucket; ahí `each.value` es el bucket completo y usas `each.value.id`.",
      },
      {
        type: "compare",
        caption: "¿count o for_each?",
        columns: ["count", "for_each"],
        rows: [
          { label: "Identifica cada copia por", values: ["Su posición: [0], [1]", "Su clave: [\"ana\"], [\"fotos\"]"] },
          { label: "Quitar un elemento del medio", values: ["Corre a todos los siguientes", "Afecta solo a ese"] },
          { label: "Úsalo para", values: ["N copias idénticas o un recurso que existe o no", "Colecciones de cosas con nombre propio"] },
        ],
      },
      {
        type: "p",
        text: "`count` sigue siendo útil en un caso muy común: crear un recurso solo si se cumple algo. Con `count = var.crear_alarma ? 1 : 0` el recurso existe o no según una variable.",
      },
      {
        type: "check",
        question: "Usas `for_each = var.buckets` y agregas un bucket nuevo, «facturas», al mapa. ¿Qué propone el plan?",
        options: [
          "Crear solo `aws_s3_bucket.this[\"facturas\"]`, sin tocar los demás.",
          "Reemplazar todos los buckets para reordenarlos dentro del mapa.",
          "Nada hasta que borres los buckets anteriores y vuelvas a aplicar.",
        ],
        answer: 0,
        explanation: "Con `for_each`, cada bucket se identifica por su clave. Agregar una clave nueva crea solo ese recurso; las claves existentes no cambian, así que los demás quedan intactos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las claves de `for_each` tienen que conocerse durante el plan. Si usas como clave algo que AWS decide al crear, como un identificador `(known after apply)`, el plan falla con `Invalid for_each argument`. Usa nombres que tú definas en la configuración.",
      },
      {
        type: "try",
        prompt: "Necesitas tres colas de mensajes: «pedidos», «pagos» y «envios», y una alarma de monitoreo solo en producción. ¿Qué meta-argumento usas para cada cosa?",
        answer: "Las colas, con `for_each = toset([\"pedidos\", \"pagos\", \"envios\"])`: cada una tiene nombre propio y quitar una no afecta a las demás. La alarma, con `count = var.entorno == \"prod\" ? 1 : 0`: existe o no según el entorno.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con `for_each` sobre mapas empiezas a transformar datos: filtrar buckets, armar mapas de nombres a ARNs. En la próxima lección vas a ver las expresiones `for`, los condicionales y las funciones que lo hacen posible.",
      },
    ],
    keyTakeaways: [
      "`count` identifica cada copia por posición; quitar un elemento del medio corre a todos.",
      "`for_each` identifica cada copia por clave, con `each.key` y `each.value`.",
      "Usa `for_each` para colecciones con nombre y `count = condición ? 1 : 0` para recursos opcionales.",
      "Las claves de `for_each` deben conocerse durante el plan.",
    ],
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    slug: "terraform-expresiones-y-funciones",
    title: "Expresiones for, condicionales y funciones",
    summary: "Transforma y filtra listas y mapas con expresiones for, elige valores con condicionales, usa funciones y pruébalo todo en terraform console.",
    skillId: "terraform",
    level: "intermedio",
    minutes: 8,
    module: "Repetir y reutilizar",
    objective: "transformar listas y mapas con expresiones `for`, usar condicionales y funciones, y probarlas en `terraform console`.",
    blocks: [
      {
        type: "p",
        text: "Tienes un mapa de buckets y solo algunos llevan versionado. Además, el equipo de la app te pide un output con el ARN de cada bucket, por nombre. No quieres escribir cada caso a mano: quieres derivar esos datos del mapa que ya tienes.",
      },
      {
        type: "term",
        term: "Expresión for",
        definition: "una forma de crear una lista o un mapa nuevo recorriendo otro, transformando cada elemento y, si quieres, filtrando algunos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una expresión `for` es como pasar una pila de fichas por una máquina: cada ficha entra, sale transformada (en mayúsculas, con otro formato), y un filtro opcional descarta las que no cumplen una condición. La pila original no cambia: sale una pila nueva.",
      },
      { type: "h2", text: "Transformar y filtrar" },
      {
        type: "code",
        lang: "hcl",
        code: `# lista → lista: nombres en mayúscula
nombres = [for u in var.usuarios : upper(u)]

# mapa → mapa, filtrando: solo los buckets con versionado
con_versionado = { for k, v in var.buckets : k => v if v.versionado }

resource "aws_s3_bucket_versioning" "this" {
  for_each = { for k, v in var.buckets : k => v if v.versionado }
  bucket   = aws_s3_bucket.this[each.key].id
  versioning_configuration { status = "Enabled" }
}

output "bucket_arns" {
  value = { for k, b in aws_s3_bucket.this : k => b.arn }
}`,
      },
      {
        type: "p",
        text: "Con corchetes `[ ]` el resultado es una lista; con llaves `{ }`, un mapa, y entonces escribes `clave => valor`. El `if` al final filtra. En el output, `b` es cada bucket completo y `b.arn` su ARN: el resultado es un mapa como `{ fotos = \"arn:aws:s3:::tienda-fotos\" }`.",
      },
      {
        type: "check",
        question: "¿Qué devuelve `{ for k, v in var.buckets : k => v if v.versionado }` si `fotos` tiene versionado y `reportes` no?",
        options: [
          "La lista `[\"fotos\"]`.",
          "Un mapa con solo la clave `fotos` y su objeto.",
          "Un mapa con las dos claves, con `reportes` vacío.",
        ],
        answer: 1,
        explanation: "Las llaves indican que el resultado es un mapa, y el `if` deja afuera las entradas que no cumplen la condición. `reportes` no aparece.",
      },
      { type: "h2", text: "Condicionales y funciones" },
      {
        type: "p",
        text: "El condicional `condición ? valor_si : valor_no` ya apareció con los locals. Terraform no permite crear funciones propias, pero trae muchas incluidas. Estas son de las más usadas:",
      },
      {
        type: "list",
        items: [
          "`merge(a, b)`: junta dos mapas, por ejemplo etiquetas comunes con etiquetas propias.",
          "`lookup(mapa, clave, por_defecto)`: busca una clave y, si no está, devuelve un valor por defecto.",
          "`length`, `contains`, `toset`: tamaño, pertenencia y conversión a conjunto.",
          "`jsonencode(objeto)`: arma un JSON válido, ideal para políticas de IAM.",
          "`try(expresion, por_defecto)`: si la expresión falla, usa el valor por defecto.",
        ],
      },
      {
        type: "try",
        prompt: "Abre `terraform console` en la carpeta de tu proyecto y escribe `merge({ Equipo = \"ventas\" }, { Entorno = \"dev\" })` y después `[for n in [\"a\", \"b\"] : upper(n)]`. ¿Qué devuelve cada una?",
        answer: "La primera devuelve un mapa con las dos claves: `{ Entorno = \"dev\", Equipo = \"ventas\" }`. La segunda, la lista `[\"A\", \"B\"]`. `terraform console` evalúa expresiones con tus variables y tu estado reales, sin aplicar nada: es la mejor forma de probar una expresión complicada antes de meterla en el código.",
      },
      { type: "h2", text: "Bloques repetidos: dynamic" },
      {
        type: "p",
        text: "A veces lo que se repite no es un recurso entero sino un bloque anidado, como las reglas `ingress` de un firewall. Para eso existe `dynamic`, que genera un bloque por cada elemento de una colección.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `resource "aws_security_group" "web" {
  name   = "web"
  vpc_id = var.vpc_id

  dynamic "ingress" {
    for_each = toset([80, 443])
    content {
      from_port   = ingress.value
      to_port     = ingress.value
      protocol    = "tcp"
      cidr_blocks = ["0.0.0.0/0"]
    }
  }
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Úsalo con moderación: un `dynamic` dentro de otro se vuelve ilegible enseguida. Cuando el provider ofrece un recurso separado para lo mismo, como `aws_vpc_security_group_ingress_rule` para cada regla, suele ser más claro combinar ese recurso con `for_each`.",
      },
      {
        type: "check",
        question: "Quieres que cada bucket tenga las etiquetas comunes `local.etiquetas` más una etiqueta `Nombre` propia. ¿Qué escribes en `tags`?",
        options: [
          "`tags = local.etiquetas + { Nombre = each.key }`",
          "`tags = merge(local.etiquetas, { Nombre = each.key })`",
          "`tags = [local.etiquetas, { Nombre = each.key }]`",
        ],
        answer: 1,
        explanation: "`merge` combina mapas en uno solo. En Terraform `+` no junta mapas, y la tercera opción crea una lista de dos mapas, que no es lo que espera `tags`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes escribir configuraciones flexibles. El paso siguiente es empaquetarlas para reutilizarlas en todos tus entornos y proyectos: los módulos, en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`[for x in lista : ...]` crea una lista; `{ for k, v in mapa : k => ... }` crea un mapa.",
      "Un `if` al final de la expresión `for` filtra elementos.",
      "Funciones como `merge`, `lookup`, `jsonencode` y `try` cubren la mayoría de los casos.",
      "Prueba expresiones en `terraform console` y usa `dynamic` solo con moderación.",
    ],
    practice: ["terraform-buckets-con-for-each"],
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    slug: "terraform-modulos-usar",
    title: "Módulos: usar piezas reutilizables",
    summary: "Qué es un módulo, cómo llamar a uno local, del registry o de Git con una versión fija, y cómo usar sus outputs en tu configuración.",
    skillId: "terraform",
    level: "intermedio",
    minutes: 8,
    module: "Repetir y reutilizar",
    objective: "llamar a un módulo local, del registry o de Git con una versión fija y usar sus outputs.",
    blocks: [
      {
        type: "p",
        text: "Cada bucket de tu empresa necesita lo mismo: cifrado, acceso público bloqueado, versionado y etiquetas. Son cuatro o cinco recursos por bucket. Si cada equipo los escribe a su manera, alguno se olvidará del bloqueo público. Quieres una pieza «bucket seguro» que todos usen igual.",
      },
      {
        type: "term",
        term: "Módulo",
        definition: "una carpeta con archivos `.tf` que se puede usar como pieza desde otra configuración, pasándole variables y leyendo sus outputs.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un módulo es como un electrodoméstico: lo enchufas, eliges el programa con unos botones (las variables) y obtienes un resultado (los outputs), sin saber cómo está cableado por dentro. Tu carpeta principal, la que ejecutas, es el **módulo raíz**: la cocina donde enchufas todo.",
      },
      { type: "h2", text: "Llamar a un módulo" },
      {
        type: "code",
        lang: "hcl",
        code: `module "bucket_fotos" {
  source = "./modules/bucket-seguro"   # carpeta local

  nombre    = "tienda-fotos-prod"      # variables del módulo
  etiquetas = local.etiquetas
}

module "bucket_reportes" {             # la misma pieza, otra vez
  source = "./modules/bucket-seguro"
  nombre = "tienda-reportes-prod"
}

output "fotos_arn" {
  value = module.bucket_fotos.arn      # output del módulo
}`,
        caption: "Un bloque module con source, sus variables y la lectura de un output del módulo.",
      },
      {
        type: "p",
        text: "`source` dice dónde está el módulo. El resto de los argumentos son sus variables. Para leer un output del módulo escribes `module.nombre.output`, como `module.bucket_fotos.arn`. Los recursos internos del módulo no se ven desde afuera: solo lo que el módulo decide exponer.",
      },
      {
        type: "check",
        question: "Dentro del módulo `bucket-seguro` hay un recurso `aws_s3_bucket.this`. Desde tu configuración principal, ¿cómo obtienes su ARN?",
        options: [
          "Con `aws_s3_bucket.this.arn`, porque los recursos del módulo son visibles desde la raíz.",
          "Con `module.bucket_fotos.arn`, siempre que el módulo tenga un output `arn`.",
          "No se puede: los módulos no devuelven datos a quien los usa.",
        ],
        answer: 1,
        explanation: "Lo de adentro del módulo es privado. Si el módulo declara `output \"arn\"`, lo lees como `module.<nombre>.arn`. Si no lo declara, no hay forma de leerlo desde afuera: habría que agregar ese output al módulo.",
      },
      { type: "h2", text: "De dónde vienen los módulos" },
      {
        type: "code",
        lang: "hcl",
        code: `# Del registry público, con versión fija
module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 6.0"
  # ...variables del módulo
}

# De un repositorio Git, fijado a una etiqueta
module "bucket_logs" {
  source = "git::https://github.com/tu-empresa/tf-modulos.git//bucket-seguro?ref=v2.3.1"
  nombre = "tienda-logs-prod"
}`,
      },
      {
        type: "compare",
        caption: "Tres fuentes de módulos y cómo fijar su versión",
        columns: ["Cómo se escribe", "Cómo fijas la versión"],
        rows: [
          { label: "Carpeta local", values: ["`./modules/...`", "Usa siempre el código del repositorio"] },
          { label: "Registry", values: ["`organizacion/nombre/proveedor`", "Argumento `version`"] },
          { label: "Git", values: ["`git::https://...//carpeta`", "`?ref=` con una etiqueta o un commit"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca apuntes un módulo de Git a una rama, como `?ref=main`. El día que alguien la cambie, tu próximo plan traerá código que nadie de tu equipo revisó. Usa una etiqueta de versión o un commit.",
      },
      {
        type: "p",
        text: "Cada vez que agregas un módulo o cambias su `source` o su `version`, ejecuta `terraform init` de nuevo: es el paso que lo descarga a la carpeta `.terraform`.",
      },
      {
        type: "try",
        prompt: "Encontraste en el registry un módulo popular para crear redes. ¿Qué revisarías antes de usarlo en producción?",
        answer: "Quién lo mantiene y si se actualiza seguido; qué recursos crea (a veces más de los que necesitas, y algunos cuestan dinero, como los NAT gateways); qué valores trae por defecto, por ejemplo si deja algo público; y qué versión fijar. Léelo como si fuera código propio, porque se ejecutará con tus credenciales.",
      },
      {
        type: "check",
        question: "Cambias `version = \"~> 5.0\"` a `\"~> 6.0\"` en un módulo y ejecutas `terraform plan` directamente. Terraform dice que el módulo no está instalado en la versión pedida. ¿Qué falta?",
        options: [
          "Ejecutar `terraform init` para descargar la versión nueva.",
          "Borrar el estado, porque guarda la versión vieja del módulo.",
          "Ejecutar `terraform apply` para que lo instale.",
        ],
        answer: 0,
        explanation: "Los módulos, como los providers, se descargan en `init`. Al cambiar la versión hay que volver a inicializar. Y como es un salto de versión mayor, conviene leer el plan con atención: puede traer cambios incompatibles.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes usar módulos. En la próxima lección vas a ponerte del otro lado: diseñar un módulo propio que los demás quieran usar y que sea difícil de usar mal.",
      },
    ],
    keyTakeaways: [
      "Un módulo es una carpeta de `.tf` que se usa como pieza con un bloque `module`.",
      "Sus variables se pasan como argumentos y sus outputs se leen como `module.nombre.output`.",
      "Fija la versión: `version` en el registry, `?ref=` con etiqueta o commit en Git.",
      "Ejecuta `terraform init` cada vez que agregas un módulo o cambias su versión.",
    ],
  },
];

export default lessons;
