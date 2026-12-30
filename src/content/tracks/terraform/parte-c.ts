import type { Lesson } from "../../types";

/** Terraform, formato guiado: módulos propios, cambios seguros y producción (lecciones 17–24). */
const lessons: Lesson[] = [
  // ───────────────────────── 17 ─────────────────────────
  {
    slug: "terraform-modulos-disenar",
    title: "Diseñar un buen módulo",
    summary: "Diseña módulos pequeños, seguros por defecto y versionados: qué variables exponer, qué outputs devolver y cómo componerlos sin anidarlos.",
    skillId: "terraform",
    level: "intermedio",
    minutes: 8,
    module: "Repetir y reutilizar",
    objective: "diseñar la interfaz de un módulo pequeño, seguro por defecto y versionado, y componer módulos sin anidarlos en exceso.",
    blocks: [
      {
        type: "p",
        text: "Te toca escribir el módulo «bucket seguro» que usarán cinco equipos. Si expones las cuarenta opciones de S3, nadie sabrá cuáles importan y alguno dejará el bucket público. Si no expones ninguna, cada equipo copiará tu módulo para cambiarle algo. El arte está en el medio.",
      },
      {
        type: "term",
        term: "Interfaz de un módulo",
        definition: "sus variables (lo que recibe) y sus outputs (lo que devuelve). Es lo único que quien lo usa necesita conocer.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un microondas: tiene pocos botones, los más usados, y no se puede encender con la puerta abierta. Un buen módulo es igual: pocas opciones claras y una configuración segura que no se puede saltar por descuido.",
      },
      { type: "h2", text: "La estructura de una carpeta de módulo" },
      {
        type: "code",
        lang: "text",
        code: `modules/bucket-seguro/
├── main.tf        # los recursos
├── variables.tf   # la interfaz de entrada
├── outputs.tf     # la interfaz de salida
├── versions.tf    # required_providers, sin bloque provider
├── README.md      # cómo se usa, con un ejemplo
└── tests/
    └── basico.tftest.hcl`,
      },
      {
        type: "p",
        text: "Un detalle clave: el módulo declara qué providers necesita en `required_providers`, pero **no** incluye un bloque `provider` con región ni credenciales. Esa configuración la pone el módulo raíz. Así el mismo módulo funciona en cualquier región y cualquier cuenta.",
      },
      {
        type: "check",
        question: "Tu módulo incluye `provider \"aws\" { region = \"sa-east-1\" }`. Un equipo quiere usarlo en Virginia. ¿Qué problema tiene?",
        options: [
          "Ninguno: la región del módulo raíz siempre pisa la que defina un módulo hijo, así que basta con cambiarla allí.",
          "El módulo queda atado a São Paulo; la región debe configurarla quien lo usa, en el módulo raíz.",
          "Que Virginia no tiene S3 con las mismas opciones que São Paulo.",
        ],
        answer: 1,
        explanation: "Un bloque `provider` dentro del módulo fija la configuración para todos. Los módulos reutilizables solo declaran qué provider necesitan y heredan la configuración del módulo raíz, que decide región y cuenta.",
      },
      { type: "h2", text: "Variables pocas y seguras por defecto" },
      {
        type: "code",
        lang: "hcl",
        code: `variable "nombre" {
  type        = string
  description = "Nombre único del bucket"
}

variable "opciones" {
  type = object({
    versionado      = optional(bool, true)    # activado salvo que digas lo contrario
    expirar_en_dias = optional(number)        # null = nunca expira
  })
  default     = {}
  description = "Ajustes opcionales del bucket"
}`,
        caption: "Una sola variable obligatoria y un objeto con opciones que ya traen valores seguros.",
      },
      {
        type: "p",
        text: "`optional(bool, true)` dice que el campo puede faltar y, si falta, vale `true`. Así quien lo usa escribe solo `nombre` y obtiene un bucket con versionado. Lo que nunca debe cambiar, como el cifrado o el bloqueo de acceso público, ni siquiera es una variable: va fijo adentro.",
      },
      {
        type: "list",
        items: [
          "**Pocas variables obligatorias**, cada una con `type` y `description`.",
          "**Valores por defecto seguros:** cifrado activado, nada público.",
          "**Outputs útiles:** el nombre, el ID y el ARN; no todo «por si acaso».",
          "**Nada de módulos envoltorio** que solo reenvían variables a un único recurso sin agregar reglas.",
        ],
      },
      {
        type: "check",
        question: "Un equipo te pide agregar una variable `acceso_publico` al módulo «bucket seguro» porque necesita servir imágenes a internet. ¿Qué respondes?",
        options: [
          "Agregarla con `default = true`, para que sea más fácil de usar para los equipos que la necesiten.",
          "Mantener el bucket privado y proponer otra vía, como una CDN: el módulo existe para que eso no se pueda desactivar.",
          "Que copie el módulo a su repositorio y lo cambie a su gusto, sin tocar el original.",
        ],
        answer: 1,
        explanation: "La garantía del módulo es «nunca público». Si se puede desactivar, deja de ser una garantía. Lo habitual es servir los archivos con una CDN que lee del bucket privado; si de verdad hace falta otro caso, va en otro módulo con otro nombre.",
      },
      { type: "h2", text: "Versionar y componer" },
      {
        type: "p",
        text: "Un módulo compartido es un producto con usuarios. Publícalo con etiquetas de **versionado semántico**: el último número sube con arreglos, el del medio con opciones nuevas compatibles y el primero con cambios que rompen, como quitar una variable o forzar reemplazos.",
      },
      {
        type: "diagram",
        caption: "Composición plana: el módulo raíz conecta los módulos pasándoles outputs como variables. Ningún módulo llama a otro por dentro.",
        layout: "nested",
        root: {
          label: "envs/prod (módulo raíz)",
          children: [
            { label: "module.red", sub: "devuelve vpc_id y subredes" },
            { label: "module.datos", sub: "recibe las subredes" },
            { label: "module.app", sub: "recibe red y datos", highlight: true },
          ],
        },
      },
      {
        type: "p",
        text: "Evita cadenas de módulos que llaman a módulos que llaman a módulos. Si el módulo de la app recibe `vpc_id` como variable, en lugar de crear su propia red, puedes usarlo con la red de hoy o con una que ya existía. Ese flujo explícito es más fácil de leer y de cambiar.",
      },
      {
        type: "try",
        prompt: "Sacas la variable `expirar_en_dias` de tu módulo porque nadie la usaba. ¿Qué número de versión publicas si la anterior era `v2.3.1`?",
        answer: "`v3.0.0`. Quitar una variable rompe a quien sí la usaba, aunque creas que no hay nadie: su configuración dejaría de funcionar. Agregar una variable opcional nueva habría sido `v2.4.0` y un arreglo interno sin efecto en el plan, `v2.3.2`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus módulos ya protegen a quien los usa. Pero hay recursos que necesitan protección extra contra borrados y cortes. En el próximo módulo vas a ver `lifecycle`, la forma de decirle a Terraform cómo tratar los cambios en un recurso.",
      },
    ],
    keyTakeaways: [
      "La interfaz de un módulo son sus variables y outputs: mantenla pequeña y documentada.",
      "Un módulo reutilizable declara providers pero no los configura.",
      "Usa valores por defecto seguros y deja fijo adentro lo que nunca debe cambiar.",
      "Versiona con versionado semántico y compón módulos en el raíz, sin anidarlos.",
    ],
  },

  // ───────────────────────── 18 ─────────────────────────
  {
    slug: "terraform-lifecycle",
    title: "Lifecycle: proteger y controlar reemplazos",
    summary: "Protege bases de datos de borrados accidentales, evita cortes al reemplazar recursos e ignora cambios que hace otro sistema, con el bloque lifecycle.",
    skillId: "terraform",
    level: "avanzado",
    minutes: 8,
    module: "Cambiar sin romper",
    objective: "proteger una base de datos de un borrado accidental y evitar cortes al reemplazar un recurso.",
    blocks: [
      {
        type: "p",
        text: "Recuerdas el plan que reemplazaba la base de datos de producción por un cambio de nombre. Leer el plan con atención ayuda, pero un viernes a la tarde cualquiera se distrae. Quieres que Terraform mismo se niegue a borrar ciertos recursos, pase lo que pase.",
      },
      {
        type: "term",
        term: "lifecycle",
        definition: "un bloque que va dentro de cualquier recurso y cambia cómo Terraform maneja su creación, sus cambios y su borrado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como las reglas de la casa que le dejas a quien la cuida: «no tires nada de este armario», «antes de cambiar la heladera, trae la nueva y después saca la vieja», «no toques el termostato, lo maneja el sistema». Cada regla cambia un comportamiento concreto.",
      },
      { type: "h2", text: "Las cuatro reglas más usadas" },
      {
        type: "code",
        lang: "hcl",
        code: `resource "aws_db_instance" "main" {
  identifier          = "tienda-prod-db"
  deletion_protection = true          # protección del lado de AWS
  # (motor, tamaño y credenciales, omitidos)

  lifecycle {
    prevent_destroy = true            # el plan falla si intenta borrarla
  }
}

resource "aws_ecs_service" "api" {
  name            = "api"
  desired_count   = 2
  # (cluster y definición de tarea, omitidos)
  lifecycle {
    ignore_changes = [desired_count]  # lo ajusta el autoescalado
  }
}`,
      },
      {
        type: "list",
        items: [
          "`prevent_destroy`: cualquier plan que intente borrar o reemplazar el recurso falla con un error.",
          "`create_before_destroy`: al reemplazar, primero crea el nuevo y después borra el viejo.",
          "`ignore_changes`: deja de vigilar ciertos atributos que cambia otro sistema.",
          "`replace_triggered_by`: fuerza el reemplazo cuando cambia otro recurso.",
        ],
      },
      {
        type: "check",
        question: "Tu base de datos tiene `prevent_destroy = true`. Alguien cambia su `identifier`, lo que fuerza un reemplazo. ¿Qué pasa en el plan?",
        options: [
          "Terraform reemplaza la base de datos igual, pero muestra un aviso en el plan.",
          "El plan falla con un error y no se puede aplicar mientras exista esa regla.",
          "Terraform cambia el identificador en el lugar, sin reemplazar la base.",
        ],
        answer: 1,
        explanation: "`prevent_destroy` bloquea cualquier plan que destruya el recurso, y un reemplazo incluye una destrucción. Para seguir, alguien tiene que deshacer el cambio o quitar la regla a propósito, en un pull request visible.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`prevent_destroy` tiene un punto ciego: si alguien borra el bloque completo del recurso del código, la regla se va con él y el plan propone destruirlo sin quejarse. Por eso, en recursos con datos, suma la protección del propio servicio, como `deletion_protection` en RDS. Son dos cinturones independientes.",
      },
      { type: "h2", text: "Reemplazar sin cortes" },
      {
        type: "p",
        text: "Por defecto, un reemplazo borra primero y crea después. Durante ese rato, el recurso no existe: si es un certificado o un grupo de servidores detrás de un balanceador (el que reparte las visitas), tu app se corta. Con `create_before_destroy = true`, Terraform crea el nuevo, mueve las referencias y solo después borra el viejo.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `resource "aws_lb_target_group" "api" {
  name_prefix = "api-"     # nombre único, generado
  port        = 8080
  protocol    = "HTTP"
  vpc_id      = var.vpc_id

  lifecycle {
    create_before_destroy = true
  }
}`,
      },
      {
        type: "p",
        text: "Fíjate en `name_prefix` en lugar de `name`. Durante unos segundos van a existir los dos recursos a la vez, y si los dos se llaman igual, AWS rechaza el nuevo. Con un prefijo, Terraform agrega un sufijo distinto en cada uno.",
      },
      {
        type: "compare",
        caption: "El orden de un reemplazo",
        columns: ["Por defecto", "create_before_destroy"],
        rows: [
          { label: "Orden", values: ["Borra el viejo, crea el nuevo", "Crea el nuevo, borra el viejo"] },
          { label: "En el plan", values: ["`-/+`", "`+/-`"] },
          { label: "Corte de servicio", values: ["Sí, mientras no existe ninguno", "No, si el resto se adapta al nuevo"] },
          { label: "Requisito", values: ["Ninguno", "Que los dos puedan existir a la vez"] },
        ],
      },
      {
        type: "try",
        prompt: "Un sistema de despliegue actualiza la etiqueta `UltimoDeploy` de tus servidores en cada versión. Cada plan de Terraform propone borrarla. ¿Cómo lo resuelves sin dejar de vigilar el resto de las etiquetas?",
        answer: "Con `lifecycle { ignore_changes = [tags[\"UltimoDeploy\"]] }`: Terraform ignora solo esa etiqueta y sigue vigilando las demás. Evita `ignore_changes = all`, que desactiva la vigilancia de todo el recurso y esconde cualquier cambio manual.",
      },
      {
        type: "check",
        question: "¿Qué recurso se beneficia más de `create_before_destroy`?",
        options: [
          "Un certificado TLS que usa el balanceador de tu tienda en producción.",
          "Un bucket con un nombre fijo que nadie usa todavía.",
          "Un usuario de IAM de una persona que se fue de la empresa.",
        ],
        answer: 0,
        explanation: "Si el certificado se borra antes de que exista el nuevo, la tienda deja de responder por HTTPS. Creando primero el nuevo, el balanceador pasa a usarlo sin corte. Un bucket con nombre fijo ni siquiera podría coexistir con su reemplazo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora, todo lo que gestionabas lo había creado Terraform. En la vida real heredarás muchos recursos hechos a mano. En la próxima lección vas a traerlos bajo Terraform sin borrarlos ni recrearlos.",
      },
    ],
    keyTakeaways: [
      "`prevent_destroy` hace fallar cualquier plan que borre o reemplace el recurso.",
      "Combínalo con la protección del servicio, como `deletion_protection`, porque borrar el bloque la anula.",
      "`create_before_destroy` evita cortes al reemplazar; requiere nombres que puedan coexistir.",
      "`ignore_changes` con atributos concretos, nunca `all`.",
    ],
  },

  // ───────────────────────── 19 ─────────────────────────
  {
    slug: "terraform-importar-recursos",
    title: "Importar lo que se creó a mano",
    summary: "Trae recursos creados en la consola bajo Terraform con bloques import, genera un borrador del código e itera hasta un plan sin cambios.",
    skillId: "terraform",
    level: "avanzado",
    minutes: 8,
    module: "Cambiar sin romper",
    objective: "traer un recurso creado en la consola bajo Terraform con un bloque `import` hasta lograr un plan sin cambios.",
    blocks: [
      {
        type: "p",
        text: "Tu empresa tiene un bucket `acme-reportes-2019` que alguien creó a mano hace años. Tiene millones de archivos y no se puede borrar ni recrear. Quieres que pase a gestionarlo Terraform, con el resto de la infraestructura. Si solo escribes el recurso, el plan intentará crearlo y fallará porque ya existe.",
      },
      {
        type: "term",
        term: "Importar",
        definition: "anotar en el estado que un recurso de tu código corresponde a una cosa que ya existe, sin crearla ni modificarla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Importar es como registrar a tu nombre un auto que ya tienes. El auto no cambia, no se fabrica uno nuevo: solo se agrega al registro que es tuyo. A partir de ahí, cualquier trámite pasa por el registro.",
      },
      { type: "h2", text: "El bloque import" },
      {
        type: "code",
        lang: "hcl",
        code: `import {
  to = aws_s3_bucket.reportes      # la dirección en tu código
  id = "acme-reportes-2019"         # el identificador real en AWS
}

resource "aws_s3_bucket" "reportes" {
  bucket = "acme-reportes-2019"

  lifecycle {
    prevent_destroy = true
  }
}`,
        caption: "Un bloque import dice qué cosa real corresponde a qué dirección.",
      },
      {
        type: "p",
        text: "`to` es la dirección del recurso en tu código y `id`, el identificador que usa AWS. Qué es el `id` depende del tipo de recurso: para un bucket es su nombre, para un servidor es algo como `i-0a1b2c…`. La documentación de cada recurso lo indica al final, en la sección «Import».",
      },
      {
        type: "p",
        text: "Lo mejor del bloque es que pasa por el plan. Primero ves `1 to import` y lo revisas; solo el `apply` escribe el estado. Así el import queda en un pull request, como cualquier otro cambio.",
      },
      {
        type: "check",
        question: "Ejecutas `terraform plan` con el bloque import y el recurso de arriba. ¿Qué deberías ver si todo está bien?",
        options: [
          "`Plan: 1 to import, 1 to add, 0 to change, 0 to destroy`.",
          "`Plan: 1 to import, 0 to add, 0 to change, 0 to destroy`.",
          "`Plan: 0 to import, 1 to add, 0 to change, 0 to destroy`.",
        ],
        answer: 1,
        explanation: "La meta es importar sin crear ni cambiar nada. Si el plan dice «1 to add», Terraform intenta crear algo nuevo; si muestra cambios, tu código no coincide con la realidad y hay que ajustarlo antes de aplicar.",
      },
      { type: "h2", text: "Que Terraform escriba el borrador" },
      {
        type: "p",
        text: "Escribir a mano el código de un recurso complejo, con todos sus atributos, es lento. Terraform puede generar un borrador: dejas solo el bloque `import`, sin el `resource`, y le pides que escriba el código.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Solo con el bloque import, sin el resource:
terraform plan -generate-config-out=generado.tf

# Revisas generado.tf, lo limpias y lo mueves a su archivo.
terraform plan    # repites hasta "1 to import, 0 to change"
terraform apply`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "El código generado es un punto de partida, no el final. Trae todos los atributos con valores literales. Reemplaza los identificadores por referencias, quita lo que coincide con el valor por defecto y usa variables donde corresponda.",
      },
      {
        type: "diagram",
        caption: "El ciclo de un import: se repite el plan hasta que no queden cambios pendientes.",
        layout: "flow",
        nodes: [
          { label: "Bloque import", sub: "to + id" },
          { label: "Borrador", sub: "-generate-config-out" },
          { label: "Ajustar código", sub: "referencias y variables" },
          { label: "Plan sin cambios", sub: "solo «to import»", highlight: true },
          { label: "Apply", sub: "se escribe el estado" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: importar el bucket y olvidarse del resto. En el provider de AWS, el versionado, el cifrado, la política y el bloqueo de acceso público de un bucket son recursos separados. Cada uno se importa con su propio bloque, o el siguiente plan querrá cambiarlos.",
      },
      {
        type: "try",
        prompt: "Tienes diez firewalls creados a mano, todos parecidos. ¿Cómo los importarías sin escribir diez bloques import? Pista: el bloque import acepta `for_each`.",
        answer: "Con un mapa de nombre a identificador y `for_each` en el import: `import { for_each = var.firewalls_existentes, to = aws_security_group.legacy[each.key], id = each.value }`, junto con un `resource` que también use `for_each` sobre el mismo mapa. Un solo par de bloques importa los diez.",
      },
      {
        type: "check",
        question: "Importaste un servidor y el plan siguiente propone cambiar su `instance_type` de `m5.large` a `t3.micro`. ¿Qué significa?",
        options: [
          "Que el import falló a medias y hay que repetirlo indicando el tipo de servidor correcto.",
          "Que tu código dice `t3.micro` pero el servidor real es `m5.large`: si aplicas, lo achicas.",
          "Que AWS recomienda un tamaño más barato y Terraform lo propone solo.",
        ],
        answer: 1,
        explanation: "El import funcionó, pero tu código no coincide con la realidad. Antes de aplicar, decide: si el tamaño correcto es el real, corrige el código a `m5.large` hasta que el plan no muestre cambios.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Importar es traer cosas al código. Su pariente cercano es reorganizar el código sin tocar las cosas: renombrar recursos, pasarlos a módulos o soltarlos. Eso es la próxima lección, con los bloques `moved` y `removed`.",
      },
    ],
    keyTakeaways: [
      "Un bloque `import` con `to` e `id` vincula un recurso existente a tu código sin recrearlo.",
      "El import pasa por el plan: revísalo como cualquier cambio.",
      "`-generate-config-out` escribe un borrador que debes limpiar.",
      "La meta es un plan con «to import» y cero cambios; importa también los recursos asociados.",
    ],
  },

  // ───────────────────────── 20 ─────────────────────────
  {
    slug: "terraform-refactorizar-con-moved",
    title: "Refactorizar sin destruir: moved y removed",
    summary: "Renombra recursos, pasa de count a for_each, mueve recursos a un módulo o deja de gestionarlos, con un plan que no destruye nada.",
    skillId: "terraform",
    level: "avanzado",
    minutes: 8,
    module: "Cambiar sin romper",
    objective: "renombrar recursos, pasar de `count` a `for_each` y soltar un recurso sin borrarlo, con un plan que no destruye nada.",
    blocks: [
      {
        type: "p",
        text: "Tu código tiene un servidor llamado `aws_instance.web`, pero hoy es la API, y quieres llamarlo `aws_instance.api`. Ya viste lo que pasa si solo cambias el nombre: Terraform cree que quieres borrar uno y crear otro. Necesitas decirle «es el mismo, solo cambió su nombre».",
      },
      {
        type: "term",
        term: "Refactorizar",
        definition: "reorganizar el código para que sea más claro o más fácil de mantener, sin cambiar lo que hace. En Terraform, sin tocar la infraestructura real.",
      },
      { type: "h2", text: "El bloque moved" },
      {
        type: "code",
        lang: "hcl",
        code: `# 1. Renombrar un recurso
moved {
  from = aws_instance.web
  to   = aws_instance.api
}

# 2. De count a for_each: un moved por cada elemento
moved {
  from = aws_iam_user.dev[0]
  to   = aws_iam_user.dev["ana"]
}

# 3. Meter un recurso dentro de un módulo
moved {
  from = aws_s3_bucket.fotos
  to   = module.bucket_fotos.aws_s3_bucket.this
}`,
      },
      {
        type: "p",
        text: "Cada `moved` le dice a Terraform que el objeto que estaba en `from` ahora está en `to`. En el plan aparece como `has moved to`, sin crear ni destruir nada. También sirve para renombrar un módulo entero: `from = module.red` y `to = module.vpc`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el aviso de mudanza que dejas en el correo: «lo que llegue a la dirección vieja, mándalo a la nueva». Las cartas no se pierden y nadie piensa que te fuiste del país.",
      },
      {
        type: "check",
        question: "Pasas `aws_iam_user.dev` de `count` a `for_each` con los nombres «ana», «beto» y «caro», pero escribes un solo `moved` para «ana». ¿Qué propone el plan para Beto y Caro?",
        options: [
          "Moverlos solos, porque Terraform deduce el resto a partir del primero.",
          "Borrar `dev[1]` y `dev[2]` y crear `dev[\"beto\"]` y `dev[\"caro\"]`.",
          "Nada, porque los usuarios siguen existiendo.",
        ],
        answer: 1,
        explanation: "Terraform no adivina qué posición corresponde a qué nombre. Cada objeto que cambia de dirección necesita su propio `moved`; sin él, la dirección vieja sobra y la nueva falta, y el plan propone borrar y crear.",
      },
      { type: "h2", text: "El bloque removed" },
      {
        type: "p",
        text: "A veces quieres lo contrario: que Terraform deje de gestionar algo, **sin borrarlo**. Por ejemplo, porque ese bucket pasa a ser responsabilidad de otro equipo, que lo va a importar en su configuración.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `removed {
  from = aws_s3_bucket.artefactos_compartidos

  lifecycle {
    destroy = false   # olvídalo, pero no lo borres
  }
}`,
      },
      {
        type: "p",
        text: "Borras el bloque `resource` del código y agregas este `removed`. El plan muestra que el recurso sale del estado y sigue existiendo en AWS. Sin el `removed`, quitar el `resource` del código significa destruirlo.",
      },
      {
        type: "compare",
        caption: "Tres herramientas para reorganizar sin destruir",
        columns: ["Para qué", "Qué ves en el plan"],
        rows: [
          { label: "`import`", values: ["Traer algo que ya existe", "«will be imported»"] },
          { label: "`moved`", values: ["Cambiar la dirección de algo tuyo", "«has moved to»"] },
          { label: "`removed`", values: ["Dejar de gestionar algo sin borrarlo", "«will no longer be managed»"] },
        ],
      },
      { type: "h2", text: "Una refactorización segura, paso a paso" },
      {
        type: "list",
        ordered: true,
        items: [
          "Empieza desde un plan limpio, sin cambios pendientes, para que todo lo nuevo sea culpa de tu refactorización.",
          "Agrega los bloques `moved`, `import` o `removed` en una rama.",
          "Ejecuta el plan hasta que solo muestre movimientos e imports: cero creaciones y cero destrucciones.",
          "Revísalo en un pull request y aplica el plan guardado.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Los bloques `moved` pueden quedarse en el código un tiempo. En un módulo compartido son importantes: quienes actualicen desde una versión vieja los necesitan para migrar su estado. Cuando ya nadie usa la dirección vieja, se pueden borrar.",
      },
      {
        type: "try",
        prompt: "Antes de los bloques declarativos se usaban los comandos `terraform state mv` y `terraform state rm`. ¿Por qué hoy se prefieren `moved` y `removed`?",
        answer: "Los bloques quedan en el código: pasan por un pull request, se ven en el plan antes de aplicar y funcionan igual en el pipeline, sin que nadie tenga que tocar el estado a mano desde su computadora. Un comando suelto no deja rastro en Git y, si te equivocas, nadie lo revisó antes.",
      },
      {
        type: "check",
        question: "Tu plan de refactorización dice `Plan: 0 to add, 0 to change, 1 to destroy` además de tres movimientos. ¿Aplicas?",
        options: [
          "Sí, una destrucción es normal al refactorizar, porque Terraform limpia lo que ya no usa.",
          "No: una refactorización no debería destruir nada; falta un `moved` o un `removed` para ese recurso.",
          "Sí, si el recurso destruido es pequeño y se puede volver a crear después.",
        ],
        answer: 1,
        explanation: "Por definición, refactorizar no cambia la infraestructura. Una destrucción indica que algún recurso cambió de dirección sin `moved` o salió del código sin `removed`. Busca cuál es y agrega el bloque que falta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cambiar código e infraestructura sin romper. Falta lo que hace todo esto confiable en un equipo: probarlo automáticamente. En el último módulo empiezas por las pruebas.",
      },
    ],
    keyTakeaways: [
      "`moved` cambia la dirección de un recurso sin destruirlo: renombres, `count` a `for_each`, módulos.",
      "Cada objeto que cambia de dirección necesita su propio `moved`.",
      "`removed` con `destroy = false` deja de gestionar un recurso sin borrarlo.",
      "Una refactorización correcta termina en un plan sin creaciones ni destrucciones.",
    ],
    practice: ["terraform-refactor-con-moved-e-import"],
  },

  // ───────────────────────── 21 ─────────────────────────
  {
    slug: "terraform-testing",
    title: "Probar tu infraestructura: de fmt a terraform test",
    summary: "Arma las capas de verificación de un repositorio de Terraform y escribe pruebas con terraform test, aserciones y un provider simulado.",
    skillId: "terraform",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "armar las capas de verificación de un repositorio y escribir pruebas con `terraform test` y un provider simulado.",
    blocks: [
      {
        type: "p",
        text: "Alguien cambia el módulo «bucket seguro» y, sin querer, apaga el bloqueo de acceso público. El código se ve bien, el plan es pequeño y el revisor lo aprueba. Una semana después, un bucket con datos de clientes es público. La infraestructura también tiene errores, y se pueden atrapar antes.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los controles de un aeropuerto: primero revisan tu pasaje en segundos, después tu equipaje con una máquina y solo a algunos les hacen una revisión a fondo. Con la infraestructura igual: muchas pruebas rápidas y baratas, y pocas lentas y caras.",
      },
      { type: "h2", text: "Las capas de verificación" },
      {
        type: "diagram",
        caption: "De lo más rápido a lo más lento: cada capa atrapa errores distintos.",
        layout: "flow",
        nodes: [
          { label: "fmt y validate", sub: "formato, sintaxis, tipos" },
          { label: "tflint", sub: "errores y convenciones" },
          { label: "Trivy o Checkov", sub: "configuraciones inseguras" },
          { label: "terraform test", sub: "la lógica de tus módulos", highlight: true },
        ],
      },
      {
        type: "list",
        items: [
          "`terraform fmt -check` y `terraform validate`: segundos, sin credenciales.",
          "**Linter** (`tflint` con el plugin de AWS): tipos de servidor que no existen, argumentos en desuso.",
          "**Escáner de seguridad** (Trivy o Checkov): buckets públicos, cifrado apagado, puertos abiertos a internet.",
          "**`terraform test`**: tus propias reglas, como «este módulo siempre bloquea el acceso público».",
        ],
      },
      {
        type: "term",
        term: "terraform test",
        definition: "el comando que ejecuta archivos `*.tftest.hcl` con casos de prueba: cada caso hace un plan o un apply y comprueba condiciones sobre el resultado.",
      },
      { type: "h2", text: "Escribir una prueba" },
      {
        type: "code",
        lang: "hcl",
        code: `# tests/bucket_seguro.tftest.hcl
mock_provider "aws" {}           # AWS simulado: sin credenciales

variables {
  nombre = "tienda-test-bucket"
}

run "bloquea_acceso_publico" {
  command = plan
  assert {
    condition     = aws_s3_bucket_public_access_block.this.block_public_acls == true
    error_message = "El bucket debe bloquear ACLs públicas."
  }
}`,
        caption: "Un caso de prueba: hace un plan del módulo y verifica una condición.",
      },
      {
        type: "p",
        text: "Cada bloque `run` es un caso. Con `command = plan` no crea nada: solo calcula el plan y evalúa los `assert`. El bloque `variables` da valores de entrada a todos los casos. Si una condición da `false`, la prueba falla con tu `error_message`.",
      },
      {
        type: "term",
        term: "Provider simulado (mock)",
        definition: "una versión falsa de un provider que responde sin llamar a la API real. Permite probar en CI sin credenciales ni costos.",
      },
      {
        type: "check",
        question: "Quieres que las pruebas de tu módulo corran en cada pull request, rápido y sin acceso a ninguna cuenta de AWS. ¿Qué combinación usas?",
        options: [
          "`command = apply` con las credenciales de producción.",
          "`mock_provider \"aws\" {}` con `command = plan`.",
          "Solo `terraform validate`.",
        ],
        answer: 1,
        explanation: "El provider simulado evita llamar a AWS y `command = plan` evita crear recursos. `validate` es útil pero no comprueba tus reglas. Y nunca se prueba con credenciales de producción.",
      },
      { type: "h2", text: "Probar también lo que debe fallar" },
      {
        type: "code",
        lang: "hcl",
        code: `run "rechaza_nombres_invalidos" {
  command = plan
  variables {
    nombre = "Nombre_Invalido"   # mayúsculas y guion bajo
  }
  expect_failures = [var.nombre]
}`,
      },
      {
        type: "p",
        text: "`expect_failures` invierte la lógica: el caso pasa si la validación de `var.nombre` rechaza el valor. Así compruebas que tus bloques `validation` funcionan de verdad. Un caso puede tener su propio bloque `variables`, que pisa el general.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las pruebas con `command = apply` crean recursos reales y después los destruyen. Son valiosas para probar integración, pero córrelas en una cuenta de AWS aislada, con alerta de gastos, nunca en la de producción.",
      },
      {
        type: "try",
        prompt: "Tu módulo «bucket seguro» activa el versionado por defecto. Escribe en palabras un caso de prueba que lo verifique.",
        answer: "Un `run \"versionado_activo\"` con `command = plan` y un `assert` cuya condición sea `aws_s3_bucket_versioning.this.versioning_configuration[0].status == \"Enabled\"`, con un mensaje como «El versionado debe estar activado». El `[0]` hace falta porque el bloque anidado se guarda como una lista.",
      },
      {
        type: "check",
        question: "El escáner de seguridad marca un bucket sin cifrado en un módulo de la comunidad que usas. ¿Qué capa lo atrapó y qué haces?",
        options: [
          "`terraform validate`; ignoras el aviso porque el código es válido y el plan funciona.",
          "El escáner de seguridad; revisas si el módulo permite activar el cifrado o si conviene otro, y lo documentas.",
          "`terraform fmt`; reformateas el archivo para que el escáner pueda leer bien la configuración.",
        ],
        answer: 1,
        explanation: "`validate` y `fmt` solo miran sintaxis y formato. Los escáneres conocen cientos de configuraciones inseguras. Ante un hallazgo, se corrige o se acepta como excepción justificada y escrita, nunca se ignora en silencio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las pruebas sirven si se ejecutan siempre, no cuando alguien se acuerda. En la próxima lección vas a armar el pipeline que las corre en cada pull request, publica el plan y aplica solo lo revisado.",
      },
    ],
    keyTakeaways: [
      "Combina capas: fmt y validate, un linter, un escáner de seguridad y `terraform test`.",
      "Cada `run` hace un plan o un apply y comprueba condiciones con `assert`.",
      "`mock_provider` y `command = plan` permiten probar en CI sin credenciales ni costos.",
      "`expect_failures` prueba que las validaciones rechazan entradas inválidas.",
    ],
    practice: ["terraform-pruebas-con-terraform-test"],
  },

  // ───────────────────────── 22 ─────────────────────────
  {
    slug: "terraform-pipeline-ci-cd",
    title: "Un pipeline que planifica y aplica",
    summary: "Arma un pipeline que publica el plan en cada pull request, aplica solo lo revisado con credenciales OIDC y detecta drift cada noche.",
    skillId: "terraform",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "describir un pipeline que publica el plan en el pull request y aplica solo el plan revisado con credenciales OIDC.",
    blocks: [
      {
        type: "p",
        text: "En tu equipo, cada persona ejecuta `apply` desde su computadora. Uno tiene una versión vieja de Terraform, otra olvidó hacer `git pull` y aplicó código desactualizado. Nadie sabe con certeza qué se aplicó ni cuándo. El objetivo es que solo un pipeline aplique, siempre de la misma forma.",
      },
      {
        type: "term",
        term: "Pipeline de CI/CD",
        definition: "una serie de pasos automáticos que se ejecutan en un servidor ante eventos como abrir un pull request o hacer merge; por ejemplo, con GitHub Actions.",
      },
      {
        type: "diagram",
        caption: "El flujo de un cambio: el plan se revisa en el pull request y el apply lo hace el pipeline, con aprobación.",
        layout: "flow",
        nodes: [
          { label: "Pull request", sub: "cambias el código" },
          { label: "Pipeline: plan", sub: "pruebas + plan publicado" },
          { label: "Revisión", sub: "código y plan" },
          { label: "Merge y aprobación", sub: "entorno protegido" },
          { label: "Pipeline: apply", sub: "solo lo revisado", highlight: true },
        ],
      },
      { type: "h2", text: "El plan en cada pull request" },
      {
        type: "code",
        lang: "yaml",
        code: `on: pull_request
permissions: { id-token: write, contents: read, pull-requests: write }
jobs:
  plan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: hashicorp/setup-terraform@v3
      - uses: aws-actions/configure-aws-credentials@v5
        with:
          role-to-assume: arn:aws:iam::123456789012:role/terraform-plan
          aws-region: sa-east-1
      - run: terraform init -input=false && terraform validate && terraform test
      - run: terraform plan -input=false -out=tfplan`,
        caption: "GitHub Actions: credenciales temporales por OIDC, pruebas y plan guardado.",
      },
      {
        type: "p",
        text: "El paso clave es el de credenciales. No hay claves de AWS guardadas como secretos del repositorio: el pipeline le muestra a AWS un comprobante firmado por GitHub y recibe credenciales que vencen en minutos. Ese mecanismo se llama OIDC, y `id-token: write` es el permiso que lo habilita.",
      },
      {
        type: "term",
        term: "OIDC",
        definition: "un estándar con el que GitHub prueba ante AWS «soy el pipeline de tal repositorio y tal rama», para recibir credenciales temporales sin guardar claves.",
      },
      {
        type: "p",
        text: "Después del plan, se publica como comentario en el pull request, con `terraform show -no-color tfplan` o una herramienta que lo resuma. Así quien revisa ve el efecto real del cambio, no solo el diff del código.",
      },
      {
        type: "check",
        question: "¿Por qué el pipeline de plan usa un rol distinto, de solo lectura, que el de apply?",
        options: [
          "Porque AWS no permite que el mismo rol se use dos veces en un mismo pipeline de despliegue.",
          "Porque el plan corre en cada pull request, aun con código sin revisar, y ese código no debe poder cambiar nada.",
          "Porque el rol de lectura es más rápido y el plan termina antes en los pull requests.",
        ],
        answer: 1,
        explanation: "El plan corre con código que todavía nadie aprobó. Limitar ese rol a leer reduce lo que un error o un pull request malicioso puede hacer. El rol que escribe solo se usa desde la rama principal, después de la revisión.",
      },
      { type: "h2", text: "El apply: solo lo revisado" },
      {
        type: "list",
        items: [
          "Se ejecuta al hacer merge a la rama principal, nunca desde un pull request.",
          "Usa un **entorno protegido** de GitHub que exige la aprobación de alguien para producción.",
          "Asume el rol con permisos de escritura, que AWS solo entrega a la rama principal de ese repositorio.",
          "Aplica el plan guardado o, si genera uno nuevo, falla cuando difiere del revisado.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si las personas siguen pudiendo aplicar contra producción desde su computadora, el pipeline es solo una sugerencia. Quita esos permisos de escritura a las personas y deja una cuenta de emergencia, con registro y alerta, para los incidentes.",
      },
      {
        type: "p",
        text: "Herramientas como Atlantis, HCP Terraform, Spacelift o env0 empaquetan este mismo flujo: plan en el pull request, comentario con el resultado, bloqueo y apply con aprobación. Conocer las piezas te permite entender cualquiera de ellas.",
      },
      { type: "h2", text: "Detectar drift cada noche" },
      {
        type: "p",
        text: "Un pipeline programado puede ejecutar `terraform plan -detailed-exitcode` cada noche en cada estado. Ese comando termina con el código 0 si no hay cambios, 1 si hubo un error y 2 si hay diferencias. Con un 2, el pipeline abre un aviso para el equipo.",
      },
      {
        type: "try",
        prompt: "El pipeline nocturno da código 2 en el estado de la red de producción, sin pull requests abiertos. ¿Qué investigas primero?",
        answer: "Que alguien o algo cambió la red por fuera de Terraform: un cambio a mano en la consola o un proceso automático. Mira qué recurso aparece en el plan y busca en CloudTrail, el registro de AWS de quién hizo qué, quién lo cambió. Después decides si pasar el cambio al código o revertirlo con un apply. También puede ser una versión nueva del provider que interpreta algo distinto, si no fijaste versiones.",
      },
      {
        type: "check",
        question: "Un pull request se aprobó hace tres días. Mientras tanto, otro cambio se aplicó en el mismo estado. ¿Qué debería hacer el pipeline de apply?",
        options: [
          "Aplicar el plan de hace tres días tal cual, porque ya fue aprobado en el pull request.",
          "Detectar que el plan guardado está desactualizado y pedir un plan nuevo para revisar.",
          "Aplicar con `-auto-approve` sin plan, para incluir también el cambio que llegó después.",
        ],
        answer: 1,
        explanation: "Un plan guardado describe el mundo de cuando se calculó. Si el estado cambió, Terraform lo rechaza por desactualizado. Lo correcto es generar un plan nuevo y que alguien lo vuelva a revisar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El pipeline tiene permisos para crear y borrar casi todo, lo que lo vuelve un objetivo valioso. En la próxima lección vas a asegurar las tres puntas: secretos, permisos y reglas automáticas.",
      },
    ],
    keyTakeaways: [
      "El plan corre en cada pull request y se publica para que el revisor vea su efecto real.",
      "OIDC da credenciales temporales al pipeline sin guardar claves de AWS.",
      "Usa un rol de lectura para el plan y uno de escritura, con aprobación, para el apply.",
      "`plan -detailed-exitcode` en un pipeline nocturno detecta drift (código 2).",
    ],
  },

  // ───────────────────────── 23 ─────────────────────────
  {
    slug: "terraform-seguridad-y-politicas",
    title: "Seguridad: secretos, permisos y políticas",
    summary: "Mantén secretos fuera del código y del estado, acota los permisos del pipeline con OIDC y bloquea cambios peligrosos con policy as code.",
    skillId: "terraform",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "mantener los secretos fuera del código y del estado, acotar los permisos del pipeline y bloquear cambios peligrosos con policy as code.",
    blocks: [
      {
        type: "p",
        text: "Terraform puede crear y borrar casi cualquier cosa en tu cuenta. Eso lo vuelve muy útil y muy peligroso: un atacante que roba sus credenciales tiene las llaves de todo, y un error se multiplica en segundos. La seguridad en Terraform tiene tres frentes: los secretos, los permisos y las reglas automáticas.",
      },
      { type: "h2", text: "Secretos: que no pasen por Terraform" },
      {
        type: "p",
        text: "Ya sabes que el estado guarda todo en texto plano. La mejor forma de proteger una contraseña es que ni siquiera llegue al estado. Muchos servicios pueden generarla y guardarla ellos mismos.",
      },
      {
        type: "code",
        lang: "hcl",
        code: `resource "aws_db_instance" "main" {
  identifier                  = "tienda-prod-db"
  engine                      = "postgres"
  instance_class              = "db.r7g.large"
  allocated_storage           = 100
  username                    = "app"
  manage_master_user_password = true   # RDS la genera y la guarda en Secrets Manager
  storage_encrypted           = true
  publicly_accessible         = false
  deletion_protection         = true
}`,
        caption: "La contraseña nunca pasa por Terraform: la app la lee de Secrets Manager.",
      },
      {
        type: "list",
        items: [
          "**Nada de secretos** en `.tf` ni `.tfvars` versionados; un escáner como gitleaks en CI lo vigila.",
          "**Que el servicio lo genere**, como arriba, cuando sea posible.",
          "**Valores efímeros:** desde Terraform 1.10, una variable con `ephemeral = true` se usa sin guardarse en el plan ni en el estado.",
          "**Argumentos de solo escritura** (Terraform 1.11 o posterior), como `password_wo`: se envían al servicio y no se guardan en el estado.",
        ],
      },
      {
        type: "check",
        question: "Tu configuración pasa la contraseña de la base de datos con `password = var.db_password`, marcada `sensitive`. ¿Dónde puede leerla alguien?",
        options: [
          "En ningún lado, porque al ser sensible Terraform no la guarda.",
          "En el archivo de estado, donde se guarda en texto plano.",
          "Solo en la consola de RDS, con permisos de administrador.",
        ],
        answer: 1,
        explanation: "`sensitive` la oculta en pantalla y en los logs, pero el estado la guarda igual. Por eso conviene que la genere el servicio o usar un argumento de solo escritura: así no llega al estado.",
      },
      { type: "h2", text: "Permisos mínimos para el pipeline" },
      {
        type: "term",
        term: "Mínimo privilegio",
        definition: "dar a cada persona o sistema solo los permisos que necesita para su tarea, y nada más.",
      },
      {
        type: "p",
        text: "El rol del pipeline no debería tener permisos de administrador. Limítalo a los servicios que gestiona esa configuración: el rol del estado de la red no necesita tocar bases de datos. Y restringe quién puede asumirlo con la condición de confianza de OIDC.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La confianza de OIDC debe fijar el repositorio y la rama, con el dato `sub`, por ejemplo `repo:tu-empresa/infra:ref:refs/heads/main`. Si solo compruebas que el comprobante viene de GitHub, cualquier repositorio de GitHub, incluso de otra persona, podría asumir tu rol.",
      },
      { type: "h2", text: "Policy as code: reglas que se aplican solas" },
      {
        type: "term",
        term: "Policy as code",
        definition: "escribir las reglas de la empresa, como «ningún bucket público», como código que revisa cada plan automáticamente y lo bloquea si no las cumple.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el control de calidad de una fábrica: no depende de que el operario se acuerde de cada norma, una máquina revisa cada pieza antes de que salga. Si una no cumple, la línea se detiene y alguien decide.",
      },
      {
        type: "code",
        lang: "text",
        code: `# policy/terraform.rego — se ejecuta con: conftest test plan.json
package main

import rego.v1

deny contains msg if {
  some rc in input.resource_changes
  startswith(rc.type, "aws_db_")
  "delete" in rc.change.actions
  msg := sprintf("%s: borrar una base de datos requiere aprobación manual", [rc.address])
}`,
        caption: "Una regla de Conftest (lenguaje Rego) que bloquea cualquier plan que borre una base de datos.",
      },
      {
        type: "p",
        text: "La regla recorre los cambios del plan en JSON (`terraform show -json tfplan`). Revisar el **plan** y no solo el código tiene una ventaja: ve los valores finales, ya resueltas las variables y los módulos. Otras opciones son Sentinel, integrado en HCP Terraform, y escáneres como Checkov o Trivy, que traen cientos de reglas listas.",
      },
      {
        type: "try",
        prompt: "Propón tres reglas de policy as code para tu empresa y decide cuál bloquearía el plan y cuál solo avisaría.",
        answer: "Ejemplos: «ningún bucket público» y «ningún puerto 22 abierto a internet» bloquean siempre; «todo recurso lleva la etiqueta CostCenter» puede empezar avisando y bloquear más adelante. Define también cómo se pide una excepción justificada: una regla que nadie puede saltar ni entender termina desactivada.",
      },
      {
        type: "check",
        question: "Tu pipeline usa módulos públicos y providers de terceros. ¿Qué práctica reduce el riesgo de que se cuele código no revisado?",
        options: [
          "Usar siempre la última versión de todo, para tener los últimos parches de seguridad apenas salen.",
          "Fijar versiones, revisar el lock file en los pull requests que lo cambian y preferir providers oficiales o verificados.",
          "Copiar los módulos a tu repositorio sin leerlos, así no dependes de que el autor los cambie.",
        ],
        answer: 1,
        explanation: "Providers y módulos son código ajeno que corre con tus credenciales. Fijar versiones y revisar el lock file hace que cada actualización sea visible y deliberada. Actualizar sin control es justamente lo que permite que entre algo que nadie revisó.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes un flujo seguro de punta a punta. Para cerrar la ruta, vas a repasar los errores que todo equipo encuentra tarde o temprano y cómo salir de ellos sin pánico.",
      },
    ],
    keyTakeaways: [
      "Que los secretos no pasen por Terraform: que el servicio los genere, o usa valores efímeros y de solo escritura.",
      "`sensitive` no protege el estado: el estado se cuida aparte.",
      "Roles del pipeline con mínimo privilegio y confianza OIDC atada a repositorio y rama.",
      "Policy as code revisa cada plan y bloquea lo que viola las reglas de la empresa.",
    ],
  },

  // ───────────────────────── 24 ─────────────────────────
  {
    slug: "terraform-errores-comunes-y-rendimiento",
    title: "Errores comunes, recuperación y rendimiento",
    summary: "Qué hacer cuando un apply falla a medias, queda un bloqueo huérfano o un recurso está roto, y cómo acelerar un plan que tarda demasiado.",
    skillId: "terraform",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "recuperarte de un apply que falló a medias o de un bloqueo huérfano y acelerar un plan que tarda demasiado.",
    blocks: [
      {
        type: "p",
        text: "Es martes, el apply del pipeline creó cuatro de diez recursos y se cortó con un error de permisos. La mitad de la infraestructura nueva existe, la otra mitad no. Lo primero que pide el cuerpo es borrar todo a mano y empezar de cero. No hace falta.",
      },
      { type: "h2", text: "Un apply que falla a medias" },
      {
        type: "p",
        text: "Terraform no deshace lo hecho si algo falla: no es como una transacción de base de datos. Lo que se creó queda creado y anotado en el estado. La buena noticia es que eso es justo lo que necesitas: corriges la causa, ejecutas plan y apply de nuevo, y Terraform sigue desde donde quedó.",
      },
      {
        type: "term",
        term: "Recurso tainted",
        definition: "un recurso que se creó pero cuya configuración falló a la mitad. Terraform lo marca como dañado y lo reemplaza en el próximo apply.",
      },
      {
        type: "check",
        question: "Un apply creó 4 de 10 recursos y falló por un permiso faltante en el rol del pipeline. Ya agregaste el permiso. ¿Qué haces?",
        options: [
          "Borrar a mano los 4 recursos creados y aplicar todo de nuevo desde cero.",
          "Ejecutar plan y apply otra vez: Terraform crea los 6 que faltan.",
          "Borrar el estado para empezar limpio.",
        ],
        answer: 1,
        explanation: "Los 4 recursos creados ya están en el estado, así que el nuevo plan solo propone los 6 que faltan. Borrar a mano generaría drift, y borrar el estado haría que Terraform pierda la pista de lo que ya existe.",
      },
      { type: "h2", text: "Herramientas para casos puntuales" },
      {
        type: "code",
        lang: "bash",
        code: `# Recrear un recurso que funciona mal (antes: terraform taint)
terraform plan -replace=aws_instance.api

# Planificar solo una parte, en una emergencia
terraform plan -target=module.app

# Liberar un bloqueo de un proceso que murió
terraform force-unlock <ID-DEL-BLOQUEO>`,
      },
      {
        type: "p",
        text: "`-replace` fuerza el reemplazo de un recurso sin cambiar el código, por ejemplo un servidor que quedó en mal estado. `-target` limita el plan a una parte. Úsalo solo en emergencias: deja el resto sin aplicar y el próximo plan completo puede traer sorpresas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si te encuentras usando `-target` todas las semanas, el problema no es Terraform: tu estado es demasiado grande o tiene piezas con ritmos distintos mezcladas. Es la señal para dividirlo, como viste en la lección de entornos.",
      },
      { type: "h2", text: "Síntomas frecuentes y qué hacer" },
      {
        type: "compare",
        caption: "Errores que todo equipo encuentra tarde o temprano",
        columns: ["Causa probable", "Qué hacer"],
        rows: [
          { label: "«Error acquiring the state lock»", values: ["Otro apply en curso o uno que murió", "Esperar; si murió, `force-unlock` tras verificar"] },
          { label: "«Invalid for_each argument»", values: ["Claves que se conocen solo en el apply", "Usar claves definidas en tu configuración"] },
          { label: "«Cycle» en el plan", values: ["Dos recursos se referencian entre sí", "Separar la relación en un tercer recurso"] },
          { label: "Cambios en recursos que nadie tocó", values: ["Drift o un provider actualizado", "`plan -refresh-only` y revisar el lock file"] },
          { label: "El estado «fue creado por una versión más nueva»", values: ["Alguien aplicó con un Terraform más nuevo", "Fijar `required_version` y la versión del equipo"] },
        ],
      },
      {
        type: "try",
        prompt: "El firewall A permite tráfico desde el firewall B, y B permite tráfico desde A, cada uno con su regla dentro del propio recurso. El plan dice «Cycle». ¿Cómo lo destrabas?",
        answer: "Saca las reglas de dentro de los firewalls a recursos separados, como `aws_vpc_security_group_ingress_rule`. Primero se crean los dos firewalls sin reglas, y después las reglas, que referencian a ambos. Ya no hay un círculo: las flechas del grafo van en un solo sentido.",
      },
      { type: "h2", text: "Cuando el plan tarda demasiado" },
      {
        type: "p",
        text: "Un plan lento casi siempre tiene la misma causa: demasiados recursos en un solo estado. En cada plan, Terraform le pregunta a la API por cada uno. Con miles de recursos, eso son miles de consultas, y algunas APIs además limitan cuántas aceptan por segundo.",
      },
      {
        type: "list",
        items: [
          "**Dividir el estado** por componente: es la solución de fondo y además reduce el blast radius.",
          "**Bajar `-parallelism`** si la API devuelve errores por exceso de pedidos; subirlo rara vez ayuda.",
          "**Evitar data sources innecesarios**, porque cada uno es una consulta más en cada plan.",
          "**`-refresh=false`** acelera, pero decides con datos viejos: solo para diagnósticos puntuales, nunca para aplicar.",
        ],
      },
      {
        type: "check",
        question: "El plan de tu equipo tarda 20 minutos y gestiona 3.000 recursos de 15 servicios distintos. ¿Cuál es la mejor solución de fondo?",
        options: [
          "Usar siempre `-refresh=false` para saltarse las consultas a AWS en cada plan.",
          "Dividirlo en varios estados, por ejemplo uno por servicio y otro para la red compartida.",
          "Subir `-parallelism` a 200, para que Terraform consulte muchos más recursos al mismo tiempo.",
        ],
        answer: 1,
        explanation: "Saltarse el refresco esconde el drift, y subir el paralelismo choca con los límites de la API. Dividir el estado hace cada plan más rápido y además limita lo que puede romper un error.",
      },
      { type: "h2", text: "Cierre de la ruta" },
      {
        type: "p",
        text: "Recorriste el camino completo: de describir un bucket a operar infraestructura en equipo con estado remoto, módulos, pruebas, un pipeline y reglas de seguridad. El próximo paso es practicar con los ejercicios de la ruta y llevar a código, de a una, las piezas que hoy siguen hechas a mano.",
      },
    ],
    keyTakeaways: [
      "Un apply fallido no se deshace: corrige la causa y vuelve a aplicar, Terraform sigue desde ahí.",
      "`-replace` recrea un recurso puntual; `-target` es solo para emergencias.",
      "Un bloqueo huérfano se libera con `force-unlock`, después de confirmar que no hay otro apply.",
      "Un plan lento suele pedir dividir el estado, no trucos para saltarse el refresco.",
    ],
  },
];

export default lessons;
