import type { Track } from "../types";

const track: Track = {
  slug: "terraform",
  title: "Terraform: infraestructura como código de cero a producción",
  description:
    "Aprende a describir, versionar y desplegar infraestructura real con Terraform: HCL, providers, estado remoto, módulos, refactorización, testing y seguridad en pipelines de CI/CD.",
  kind: "tecnologia",
  icon: "🏗️",
  skillIds: ["terraform"],
  lessons: [
    // ───────────────────────── FUNDAMENTOS ─────────────────────────
    {
      slug: "terraform-infraestructura-como-codigo",
      title: "Infraestructura como código y el flujo de Terraform",
      summary:
        "Qué es la infraestructura como código, por qué el enfoque declarativo de Terraform cambia la forma de operar y cómo es su flujo init, plan y apply.",
      skillId: "terraform",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Durante años la infraestructura se creaba a mano: alguien entraba a la consola del proveedor, hacía clic en una docena de pantallas y, con suerte, documentaba lo que había hecho. El resultado eran entornos imposibles de reproducir, diferencias misteriosas entre staging y producción y miedo a tocar cualquier cosa. La **infraestructura como código** (IaC) resuelve esto tratando servidores, redes, bases de datos y permisos como archivos de texto que viven en Git, se revisan en pull requests y se aplican de forma automática.",
        },
        { type: "h2", text: "Declarativo frente a imperativo" },
        {
          type: "p",
          text: "Un script imperativo dice **cómo** llegar a un estado: «crea una VPC, luego dos subredes, luego una instancia». Si lo ejecutas dos veces, probablemente crees todo duplicado. Terraform es **declarativo**: describes **qué** quieres que exista y él calcula la diferencia entre lo que declaraste y lo que ya existe. Esa propiedad se llama **idempotencia**: aplicar la misma configuración diez veces deja el mundo igual que aplicarla una.",
        },
        {
          type: "list",
          items: [
            "**Reproducibilidad:** el mismo código crea entornos equivalentes en otra región o cuenta.",
            "**Revisión:** los cambios de infraestructura pasan por code review como cualquier otro código.",
            "**Historial:** Git te dice quién cambió qué regla de firewall y por qué.",
            "**Recuperación ante desastres:** reconstruir un entorno es ejecutar un comando, no buscar capturas de pantalla.",
          ],
        },
        { type: "h2", text: "Terraform, OpenTofu y el ecosistema" },
        {
          type: "p",
          text: "Terraform es una herramienta de HashiCorp escrita en Go que habla con cientos de APIs a través de **providers**: AWS, Azure, Google Cloud, Kubernetes, GitHub, Cloudflare, Datadog y muchos más. Desde 2023 Terraform usa la licencia BSL, y la comunidad creó **OpenTofu**, un fork open source bajo la Linux Foundation que mantiene compatibilidad casi total con la sintaxis. Todo lo que aprendas aquí aplica a ambos. Otras herramientas de IaC, como CloudFormation (solo AWS) o Pulumi (lenguajes de propósito general), resuelven el mismo problema con trade-offs distintos.",
        },
        { type: "h2", text: "El ciclo básico: init, plan, apply" },
        {
          type: "code",
          lang: "bash",
          code: `# 1. Descarga providers y módulos, configura el backend de estado
terraform init

# 2. Formatea y valida la sintaxis
terraform fmt -recursive
terraform validate

# 3. Calcula la diferencia entre el código y la realidad
terraform plan -out=tfplan

# 4. Aplica exactamente el plan revisado
terraform apply tfplan

# 5. (Solo entornos efímeros) destruye todo
terraform destroy`,
          caption: "El flujo que repetirás miles de veces.",
        },
        {
          type: "p",
          text: "`init` prepara el directorio de trabajo: descarga los providers al directorio `.terraform` y crea el archivo `.terraform.lock.hcl` con los hashes exactos de cada provider. `plan` lee el **estado** (el registro de lo que Terraform gestiona), consulta a la API del proveedor qué existe realmente y muestra qué va a crear (`+`), modificar (`~`), reemplazar (`-/+`) o destruir (`-`). `apply` ejecuta esos cambios respetando el grafo de dependencias, en paralelo cuando puede.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Guarda el plan con `-out` y aplica ese archivo. Así garantizas que lo que se aplica es exactamente lo que alguien revisó, aunque el código o la realidad cambien entre ambos pasos.",
        },
        { type: "h2", text: "Tu primer archivo" },
        {
          type: "code",
          lang: "hcl",
          code: `terraform {
  required_version = ">= 1.9.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.80"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}

resource "aws_s3_bucket" "logs" {
  bucket = "forja-ejemplo-logs-2026"
}`,
        },
        {
          type: "p",
          text: "Con estas pocas líneas, `terraform apply` crea un bucket de S3. Si cambias el nombre, el plan mostrará un reemplazo porque el nombre de un bucket no se puede modificar en sitio. Leer el plan con atención, sobre todo las líneas `must be replaced`, es la habilidad más importante que vas a desarrollar.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca modifiques a mano en la consola un recurso gestionado por Terraform. Ese **drift** se revertirá en el siguiente apply o, peor, provocará un reemplazo inesperado.",
        },
        { type: "h2", text: "Errores comunes al empezar" },
        {
          type: "list",
          items: [
            "**Mezclar clics y código:** crear la mitad de un entorno a mano y la otra mitad con Terraform. Decide desde el principio qué gestiona Terraform y respétalo.",
            "**Aplicar sin leer el plan:** `terraform apply -auto-approve` en tu portátil es la receta clásica de un incidente. Reserva la aprobación automática para pipelines que aplican un plan ya revisado.",
            "**Un solo directorio gigante:** empezar con todo en un `main.tf` está bien para aprender, pero divide pronto por componente y entorno.",
            "**Ignorar la versión del binario:** si cada persona usa una versión distinta de Terraform, el estado puede actualizarse a un formato que los demás no leen. Herramientas como `tfenv` o `mise` fijan la versión por repositorio.",
          ],
        },
        { type: "p", text: "El objetivo final es que nadie necesite permisos de escritura en la consola de producción para el trabajo diario: todo cambio entra por un pull request, se revisa con su plan y lo aplica un pipeline. Llegar ahí lleva tiempo, pero cada recurso que pasa a código es un recurso menos que depende de la memoria de alguien." },
      ],
      keyTakeaways: [
        "IaC convierte la infraestructura en código versionado, revisable y reproducible.",
        "Terraform es declarativo e idempotente: describes el estado deseado y calcula la diferencia.",
        "El flujo es init → plan → apply; aplica siempre un plan guardado y revisado.",
        "OpenTofu es un fork open source compatible con la misma sintaxis.",
      ],
    },
    {
      slug: "terraform-sintaxis-hcl-y-providers",
      title: "Sintaxis HCL, providers y restricciones de versión",
      summary:
        "Bloques, argumentos, expresiones y tipos de HCL; cómo declarar providers, fijar versiones con required_providers y usar el lock file.",
      skillId: "terraform",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Terraform usa **HCL** (HashiCorp Configuration Language), un lenguaje diseñado para ser legible por humanos y fácil de procesar por máquinas. No es un lenguaje de programación general: no hay bucles `while` ni funciones definidas por el usuario, y eso es intencional. Una configuración debe poder leerse de arriba abajo y entenderse sin ejecutar nada.",
        },
        { type: "h2", text: "Bloques, etiquetas y argumentos" },
        {
          type: "p",
          text: "Todo en HCL es un **bloque** con un tipo, cero o más etiquetas y un cuerpo entre llaves. Dentro del cuerpo hay **argumentos** (`nombre = expresión`) y bloques anidados. Terraform carga todos los archivos `.tf` del directorio como si fueran uno solo, así que el orden de los archivos no importa; por convención se separan en `main.tf`, `variables.tf`, `outputs.tf`, `versions.tf` y `providers.tf`.",
        },
        {
          type: "code",
          lang: "hcl",
          code: `# tipo      etiqueta 1          etiqueta 2
resource    "aws_security_group" "web" {
  name        = "web-sg"                  # argumento string
  description = "Tráfico HTTPS entrante"
  vpc_id      = aws_vpc.main.id           # referencia a otro recurso

  ingress {                               # bloque anidado
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]           # lista
  }

  tags = {                                # mapa
    Name = "web-\${var.environment}"       # interpolación
  }
}`,
        },
        { type: "h2", text: "Tipos y expresiones" },
        {
          type: "list",
          items: [
            "**Primitivos:** `string`, `number` y `bool`.",
            "**Colecciones:** `list(string)`, `set(string)` y `map(number)`, con elementos del mismo tipo.",
            "**Estructurales:** `object({ name = string, port = number })` y `tuple([string, number])`.",
            "**Condicional:** `var.env == \"prod\" ? 3 : 1`.",
            "**Expresiones for:** `[for s in var.subnets : upper(s)]` o `{ for k, v in var.tags : k => lower(v) }`.",
            "**Splat:** `aws_instance.web[*].id` devuelve la lista de ids de todas las instancias.",
          ],
        },
        {
          type: "p",
          text: "Terraform trae decenas de funciones integradas: `merge`, `lookup`, `cidrsubnet`, `jsonencode`, `templatefile`, `try`, `coalesce`, `format`. Puedes probarlas en vivo con `terraform console`, una herramienta subestimada para depurar expresiones complicadas antes de meterlas en el código.",
        },
        { type: "h2", text: "Providers y restricciones de versión" },
        {
          type: "p",
          text: "Un **provider** es un plugin que traduce recursos de Terraform a llamadas de API. Se declara en `required_providers` con su `source` (dirección en el registry) y una restricción de `version`. Sin restricción, un `init` futuro podría descargar una versión mayor con cambios incompatibles y romper tu pipeline un lunes por la mañana.",
        },
        {
          type: "code",
          lang: "hcl",
          code: `terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.80"   # >= 5.80.0 y < 6.0.0
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }
}

provider "aws" {
  region = var.region
  default_tags {
    tags = {
      ManagedBy = "terraform"
      Project   = "forja"
    }
  }
}

# Segunda configuración del mismo provider con alias
provider "aws" {
  alias  = "dr"
  region = "us-west-2"
}`,
        },
        {
          type: "p",
          text: "El operador `~>` (pessimistic constraint) permite incrementar solo el componente más a la derecha: `~> 5.80` acepta 5.81 o 5.99 pero no 6.0. `required_version` restringe la versión del binario de Terraform, lo que evita que alguien con una versión vieja o demasiado nueva corrompa el estado. Los **alias** permiten usar varias regiones o cuentas en la misma configuración, pasando `provider = aws.dr` al recurso.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Versiona siempre `.terraform.lock.hcl` en Git. Registra la versión exacta y los hashes de cada provider, igual que un `package-lock.json`. Actualízalo de forma deliberada con `terraform init -upgrade`.",
        },
        { type: "h2", text: "Autenticación del provider" },
        {
          type: "p",
          text: "Nunca escribas `access_key` ni `secret_key` en el bloque provider. El provider de AWS lee las credenciales de la cadena estándar: variables de entorno, perfiles de `~/.aws/config`, SSO o, en CI, credenciales temporales obtenidas por **OIDC**. Así el código es idéntico en tu portátil y en el pipeline, y ningún secreto acaba en el repositorio.",
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "**Comillas en referencias:** `vpc_id = \"aws_vpc.main.id\"` es un string literal, no una referencia. Las referencias van sin comillas o dentro de `\\${...}` en una interpolación.",
            "**Confundir list y set:** un `set` no tiene orden ni duplicados; no puedes indexarlo con `[0]`. Convierte con `tolist()` si lo necesitas.",
            "**Restricciones abiertas:** `version = \">= 4.0\"` acepta la 6.0 y cualquier versión futura con cambios incompatibles.",
            "**Olvidar `terraform fmt`:** un formato consistente reduce el ruido en los diffs; ejecútalo en un hook de pre-commit y con `-check` en CI.",
          ],
        },
      ],
      keyTakeaways: [
        "HCL se compone de bloques, etiquetas y argumentos; todos los .tf de un directorio forman una configuración.",
        "Usa tipos explícitos, expresiones for y `terraform console` para trabajar con datos.",
        "Fija `required_version` y la versión de cada provider con `~>`.",
        "Versiona el lock file y autentica providers sin credenciales en el código.",
      ],
    },
    {
      slug: "terraform-recursos-y-data-sources",
      title: "Recursos, data sources y el grafo de dependencias",
      summary:
        "Cómo declarar recursos, leer infraestructura existente con data sources y entender las dependencias implícitas que ordenan el apply.",
      skillId: "terraform",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Los **recursos** son el corazón de Terraform: cada bloque `resource` representa un objeto de infraestructura que Terraform crea, actualiza y destruye. Los **data sources**, en cambio, solo leen: consultan algo que ya existe (una AMI, una zona DNS, una VPC creada por otro equipo) para usar sus atributos sin gestionarlo.",
        },
        { type: "h2", text: "Anatomía de un recurso" },
        {
          type: "p",
          text: "Un recurso tiene un **tipo** (`aws_instance`), definido por el provider, y un **nombre local** (`web`) que solo existe dentro de tu configuración. La dirección completa, `aws_instance.web`, es como Terraform lo identifica en el estado. Los argumentos son las entradas que tú defines; los **atributos** son las salidas que el proveedor calcula tras crearlo, como `id`, `arn` o `private_ip`. Muchos atributos se muestran como `(known after apply)` en el plan porque todavía no existen.",
        },
        {
          type: "code",
          lang: "hcl",
          code: `data "aws_ami" "al2023" {
  most_recent = true
  owners      = ["amazon"]

  filter {
    name   = "name"
    values = ["al2023-ami-*-x86_64"]
  }
}

data "aws_vpc" "shared" {
  tags = { Name = "shared-network" }
}

data "aws_subnets" "private" {
  filter {
    name   = "vpc-id"
    values = [data.aws_vpc.shared.id]
  }
  tags = { Tier = "private" }
}

resource "aws_instance" "web" {
  ami           = data.aws_ami.al2023.id
  instance_type = "t4g.small"
  subnet_id     = data.aws_subnets.private.ids[0]

  metadata_options {
    http_tokens = "required"   # fuerza IMDSv2
  }

  tags = { Name = "web" }
}`,
          caption: "Data sources para buscar la AMI y la red; un recurso que las usa.",
        },
        { type: "h2", text: "Dependencias implícitas y el grafo" },
        {
          type: "p",
          text: "Cuando un argumento referencia a otro objeto (`data.aws_ami.al2023.id`), Terraform registra una **dependencia implícita**. Con todas ellas construye un grafo dirigido acíclico y lo recorre: crea primero lo que no depende de nada, en paralelo (10 operaciones por defecto, ajustable con `-parallelism`), y destruye en orden inverso. Puedes visualizarlo con `terraform graph | dot -Tsvg > grafo.svg`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Prefiere siempre las referencias a los valores literales. Escribir `vpc_id = \"vpc-0abc\"` funciona hoy, pero rompe el grafo: Terraform no sabrá que debe crear la VPC antes y tu código dejará de ser portable entre entornos.",
        },
        { type: "h2", text: "Crear, actualizar en sitio o reemplazar" },
        {
          type: "p",
          text: "Cuando cambias un argumento, el provider decide si la API permite modificarlo en sitio o si exige destruir y recrear el objeto. Cambiar las etiquetas de una instancia es una actualización (`~`); cambiar su AMI o su zona de disponibilidad es un reemplazo (`-/+`). En una base de datos, un reemplazo significa **perder datos**, así que lee el plan buscando la frase `forces replacement` junto al argumento culpable.",
        },
        {
          type: "list",
          items: [
            "`+ create`: el recurso no existe en el estado.",
            "`~ update in-place`: se modifican atributos sin recrear.",
            "`-/+ destroy and then create replacement`: el orden por defecto al reemplazar.",
            "`+/- create replacement and then destroy`: ocurre con `create_before_destroy`.",
            "`<= read`: un data source que se lee durante el apply porque depende de valores aún desconocidos.",
          ],
        },
        { type: "h2", text: "Cuándo usar data sources" },
        {
          type: "p",
          text: "Los data sources son ideales para conectar configuraciones que pertenecen a equipos distintos: el equipo de plataforma gestiona la red y tu equipo la descubre por etiquetas. También sirven para valores dinámicos como la AMI más reciente o la identidad de la cuenta actual (`data.aws_caller_identity.current.account_id`). Un riesgo: si el data source devuelve algo distinto en cada plan (por ejemplo, una AMI nueva cada semana), tus instancias se reemplazarán. Para producción, fija la AMI mediante una variable o usa `lifecycle { ignore_changes = [ami] }` conscientemente.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un data source que no encuentra nada hace fallar el plan. Es una buena señal: es mejor fallar pronto que crear recursos en la VPC equivocada.",
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "**Gestionar el mismo objeto desde dos configuraciones:** cada una intentará revertir los cambios de la otra. Un recurso pertenece a un único estado; los demás lo leen con data sources.",
            "**Data sources demasiado amplios:** un filtro que devuelve varias VPC o varias AMIs puede fallar o, peor, elegir una inesperada. Filtra por etiquetas y propietario.",
            "**Asumir que todo cambio es en sitio:** consulta la documentación del provider; muchos argumentos aparecen marcados como `Forces new resource`.",
          ],
        },
        { type: "p", text: "Un buen hábito es nombrar los recursos por su función (`aws_security_group.web`, `aws_iam_role.lambda_exec`) y usar `this` cuando un módulo crea un único recurso de ese tipo. Los nombres locales forman parte de la dirección en el estado, así que cambiarlos más tarde requiere bloques `moved`." },
      ],
      keyTakeaways: [
        "Los recursos gestionan el ciclo de vida completo; los data sources solo leen.",
        "Las referencias entre objetos crean dependencias implícitas que ordenan el grafo.",
        "Distingue en el plan entre actualización en sitio y reemplazo, sobre todo en recursos con datos.",
        "Evita ids literales: usa referencias o data sources para mantener el código portable.",
      ],
    },

    // ───────────────────────── INTERMEDIO ─────────────────────────
    {
      slug: "terraform-variables-outputs-y-locals",
      title: "Variables, outputs y locals bien diseñados",
      summary:
        "Parametriza tu configuración con variables tipadas y validadas, expone outputs (sensibles cuando toca) y simplifica expresiones con locals.",
      skillId: "terraform",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Una configuración útil se reutiliza en varios entornos sin copiar y pegar. Para eso existen tres piezas: las **variables** (entradas), los **outputs** (salidas) y los **locals** (valores intermedios con nombre). Diseñarlas bien es la diferencia entre un módulo que cualquiera entiende y uno que nadie se atreve a tocar.",
        },
        { type: "h2", text: "Variables con tipo, validación y descripción" },
        {
          type: "code",
          lang: "hcl",
          code: `variable "environment" {
  type        = string
  description = "Entorno de despliegue"

  validation {
    condition     = contains(["dev", "staging", "prod"], var.environment)
    error_message = "environment debe ser dev, staging o prod."
  }
}

variable "instance_count" {
  type    = number
  default = 2

  validation {
    condition     = var.instance_count >= 1 && var.instance_count <= 10
    error_message = "instance_count debe estar entre 1 y 10."
  }
}

variable "db_password" {
  type      = string
  sensitive = true
  nullable  = false
}

variable "services" {
  type = map(object({
    port     = number
    replicas = optional(number, 1)
  }))
}`,
        },
        {
          type: "p",
          text: "El **tipo** convierte errores en tiempo de ejecución en errores en tiempo de plan. La **validación** documenta y hace cumplir las reglas del negocio. `optional()` con valor por defecto permite objetos flexibles sin obligar a rellenar cada campo. `sensitive = true` oculta el valor en la salida del plan, aunque **no** lo cifra en el estado.",
        },
        { type: "h2", text: "Cómo se asignan valores" },
        {
          type: "list",
          ordered: true,
          items: [
            "Valor `default` de la propia variable (menor prioridad).",
            "Variables de entorno `TF_VAR_nombre`.",
            "El archivo `terraform.tfvars` y los `*.auto.tfvars`.",
            "Archivos indicados con `-var-file=prod.tfvars`.",
            "Flags `-var 'nombre=valor'` en la línea de comandos (mayor prioridad).",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "No guardes secretos en archivos `.tfvars` versionados. Pásalos por `TF_VAR_` desde el gestor de secretos de tu CI, o mejor aún, léelos en tiempo de apply con un data source de Secrets Manager o Vault.",
        },
        { type: "h2", text: "Locals: nombra tus expresiones" },
        {
          type: "p",
          text: "Los locals evitan repetir expresiones y les dan un nombre con significado. Un patrón muy común es calcular etiquetas y prefijos de nombre una sola vez. Úsalos con moderación: un local que solo se usa una vez y no aclara nada es indirección innecesaria.",
        },
        {
          type: "code",
          lang: "hcl",
          code: `locals {
  name_prefix = "forja-\${var.environment}"
  is_prod     = var.environment == "prod"

  common_tags = {
    Environment = var.environment
    Owner       = "plataforma"
    CostCenter  = "cc-1234"
  }
}

resource "aws_db_instance" "main" {
  identifier          = "\${local.name_prefix}-db"
  engine              = "postgres"
  engine_version      = "16.4"
  instance_class      = local.is_prod ? "db.r7g.large" : "db.t4g.micro"
  allocated_storage   = 20
  username            = "app"
  password            = var.db_password
  multi_az            = local.is_prod
  storage_encrypted   = true
  deletion_protection = local.is_prod
  skip_final_snapshot = !local.is_prod
  tags                = local.common_tags
}`,
        },
        { type: "h2", text: "Outputs" },
        {
          type: "p",
          text: "Los outputs exponen valores al usuario (`terraform output`), a otros módulos y a otras configuraciones mediante `terraform_remote_state`. Documenta cada uno con `description` y marca como `sensitive` cualquiera que contenga credenciales, cadenas de conexión o tokens: si un output deriva de un valor sensible y no lo marcas, Terraform se niega a aplicar.",
        },
        {
          type: "code",
          lang: "hcl",
          code: `output "db_endpoint" {
  description = "Endpoint de la base de datos"
  value       = aws_db_instance.main.endpoint
}

output "db_connection_string" {
  description = "Cadena de conexión completa"
  value       = "postgres://app:\${var.db_password}@\${aws_db_instance.main.endpoint}/app"
  sensitive   = true
}`,
        },
        {
          type: "p",
          text: "Para leer un output sensible en un script usa `terraform output -raw db_connection_string`. Recuerda que el estado guarda todos los valores en texto plano, sensibles o no; la protección real es cifrar y restringir el acceso al backend, como veremos en la siguiente lección.",
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "**Variables sin tipo:** sin `type`, Terraform acepta cualquier valor y el error aparece tarde, dentro de un recurso, con un mensaje difícil de entender.",
            "**Valores por defecto para secretos:** un `default = \"changeme\"` acabará en producción. Un secreto nunca tiene valor por defecto.",
            "**Exceso de variables:** exponer cada argumento del recurso convierte el módulo en un envoltorio inútil. Expón lo que realmente varía entre entornos.",
            "**Outputs sin descripción:** son la documentación de tu módulo para quien lo consume.",
          ],
        },
        { type: "p", text: "Una regla práctica para decidir: si un valor cambia entre entornos o consumidores, es una variable; si se calcula a partir de otros y se usa varias veces, es un local; si alguien fuera del módulo lo necesita, es un output. Mantener esa disciplina hace que el código sea fácil de leer años después." },
      ],
      keyTakeaways: [
        "Declara variables con `type`, `description` y bloques `validation`.",
        "`sensitive` oculta valores en la salida pero no los cifra en el estado.",
        "Usa locals para etiquetas y nombres comunes, sin abusar de la indirección.",
        "Marca como sensibles los outputs que contienen secretos y documenta todos.",
      ],
    },
    {
      slug: "terraform-estado-remoto-bloqueo-y-workspaces",
      title: "Estado remoto, bloqueo y workspaces",
      summary:
        "Qué guarda el archivo de estado, por qué debe vivir en un backend remoto con bloqueo y cifrado, y cuándo usar workspaces o directorios separados.",
      skillId: "terraform",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El **estado** es el mapa que relaciona cada dirección de tu código (`aws_instance.web`) con el objeto real en el proveedor (`i-0a1b2c3d`). Sin él, Terraform no sabría qué instancia es suya ni podría calcular diferencias. También guarda atributos para acelerar planes y las dependencias necesarias para destruir en orden. Es el activo más delicado de tu infraestructura.",
        },
        { type: "h2", text: "Por qué el estado local no escala" },
        {
          type: "list",
          items: [
            "**Colaboración:** si el `terraform.tfstate` vive en tu portátil, tu compañera no puede aplicar cambios.",
            "**Concurrencia:** dos apply simultáneos sobre el mismo estado lo corrompen.",
            "**Secretos:** el estado contiene contraseñas y claves en texto plano; nunca debe ir a Git.",
            "**Durabilidad:** perder el estado obliga a importar a mano cada recurso.",
          ],
        },
        { type: "h2", text: "Backend S3 con bloqueo nativo" },
        {
          type: "p",
          text: "El backend más usado en AWS es S3. Desde Terraform 1.10 admite **bloqueo nativo** con `use_lockfile = true`, que crea un objeto `.tflock` usando escrituras condicionales de S3; antes se necesitaba una tabla de DynamoDB (`dynamodb_table`), opción que hoy está deprecada pero que verás en muchos proyectos. Activa el versionado del bucket para poder recuperar estados anteriores y cifra con KMS.",
        },
        {
          type: "code",
          lang: "hcl",
          code: `terraform {
  backend "s3" {
    bucket       = "forja-terraform-state-123456789012"
    key          = "network/prod/terraform.tfstate"
    region       = "us-east-1"
    encrypt      = true
    kms_key_id   = "alias/terraform-state"
    use_lockfile = true
  }
}`,
          caption: "Los argumentos del backend no admiten variables; usa -backend-config para parametrizarlos.",
        },
        {
          type: "p",
          text: "Otros backends populares son HCP Terraform (antes Terraform Cloud), Azure Blob Storage (`azurerm`, con bloqueo por lease), Google Cloud Storage (`gcs`) y Kubernetes. Todos ofrecen almacenamiento compartido y bloqueo. Si un proceso muere a mitad de un apply puede quedar un lock huérfano; se libera con `terraform force-unlock <ID>`, **solo** después de confirmar que nadie más está aplicando.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Restringe el acceso al bucket de estado con IAM: quien puede leer el estado puede leer cada secreto que contenga. Bloquea el acceso público, exige TLS y habilita el versionado.",
        },
        { type: "h2", text: "Separar estados: blast radius" },
        {
          type: "p",
          text: "Un único estado con toda la empresa es lento y peligroso: un error en un plan puede destruir cualquier cosa. Divide por **ciclo de vida y propiedad**: red, datos, cómputo de cada servicio, en estados separados. Un plan pequeño es rápido y su radio de impacto (blast radius) es limitado. Para leer salidas de otro estado usa el data source `terraform_remote_state` o, mejor, data sources del proveedor que descubren recursos por etiquetas, lo que reduce el acoplamiento.",
        },
        { type: "h2", text: "Workspaces" },
        {
          type: "code",
          lang: "bash",
          code: `terraform workspace new staging
terraform workspace select staging
terraform workspace list
# en el código: terraform.workspace devuelve "staging"`,
        },
        {
          type: "p",
          text: "Los workspaces de la CLI permiten tener varios estados para la **misma** configuración, con la clave de estado prefijada por el nombre del workspace. Son útiles para entornos efímeros, como uno por pull request. Para dev, staging y prod, la mayoría de equipos prefiere **directorios separados** (o archivos `.tfvars` y claves de backend distintas) porque cada entorno suele vivir en otra cuenta de AWS, con otras credenciales y otros permisos, y porque un `workspace select` olvidado es una forma fácil de aplicar en producción por error.",
        },
        { type: "h2", text: "Comandos de estado" },
        {
          type: "list",
          items: [
            "`terraform state list`: lista las direcciones gestionadas.",
            "`terraform state show aws_instance.web`: muestra los atributos de un objeto.",
            "`terraform state rm`: deja de gestionar un objeto sin destruirlo (hoy es preferible el bloque `removed`).",
            "`terraform plan -refresh-only`: detecta drift sin proponer cambios de configuración.",
          ],
        },
        { type: "h2", text: "Arrancar el backend: el problema del huevo y la gallina" },
        { type: "p", text: "El bucket que guarda el estado también es infraestructura, pero no puede guardarse a sí mismo antes de existir. La solución habitual es una configuración de **bootstrap** pequeña, aplicada una sola vez con estado local, que crea el bucket con versionado, cifrado, bloqueo de acceso público y una política que exige TLS. Después puedes migrar ese propio estado al bucket con `terraform init -migrate-state`. Documenta este paso: es lo primero que necesitarás en una recuperación ante desastres." },
        {
          type: "list",
          items: [
            "**Error común:** compartir un único bucket de estado entre cuentas sin separar permisos por prefijo de `key`.",
            "**Error común:** borrar el `.tflock` a mano en lugar de usar `force-unlock` tras verificar que no hay procesos activos.",
            "**Error común:** editar el JSON del estado directamente; usa siempre comandos o bloques declarativos.",
          ],
        },
      ],
      keyTakeaways: [
        "El estado vincula código y recursos reales y contiene secretos en texto plano.",
        "Usa un backend remoto con bloqueo, cifrado y versionado; en S3, `use_lockfile = true`.",
        "Divide estados por propiedad y ciclo de vida para reducir el blast radius.",
        "Workspaces sirven para entornos efímeros; para dev/staging/prod prefiere directorios o cuentas separadas.",
      ],
    },
    {
      slug: "terraform-modulos-reutilizables",
      title: "Módulos reutilizables y composición",
      summary:
        "Cómo diseñar, versionar y consumir módulos de Terraform: estructura, interfaces claras, fuentes del registry y Git, y errores de diseño comunes.",
      skillId: "terraform",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un **módulo** es simplemente un directorio con archivos `.tf`. Tu directorio de trabajo es el **módulo raíz**, y cada bloque `module` llama a un **módulo hijo**. Los módulos son la unidad de reutilización: encapsulan un patrón (una VPC con subredes, un servicio en ECS, un bucket seguro) detrás de una interfaz de variables y outputs.",
        },
        { type: "h2", text: "Estructura estándar" },
        {
          type: "code",
          lang: "text",
          code: `modules/secure-bucket/
├── main.tf          # recursos
├── variables.tf     # interfaz de entrada
├── outputs.tf       # interfaz de salida
├── versions.tf      # required_providers (sin bloque provider)
├── README.md
└── tests/
    └── basic.tftest.hcl`,
        },
        {
          type: "p",
          text: "Un módulo reutilizable **no** debe contener bloques `provider` con configuración; declara qué providers necesita en `required_providers` y deja que el módulo raíz los configure. Así el mismo módulo funciona en cualquier región o cuenta, y puedes pasarle providers con alias mediante el argumento `providers`.",
        },
        { type: "h2", text: "Consumir módulos" },
        {
          type: "code",
          lang: "hcl",
          code: `module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 5.16"

  name            = "forja-prod"
  cidr            = "10.20.0.0/16"
  azs             = ["us-east-1a", "us-east-1b", "us-east-1c"]
  private_subnets = ["10.20.1.0/24", "10.20.2.0/24", "10.20.3.0/24"]
  public_subnets  = ["10.20.101.0/24", "10.20.102.0/24", "10.20.103.0/24"]

  enable_nat_gateway = true
  single_nat_gateway = false
}

module "assets_bucket" {
  source = "git::https://github.com/forja/tf-modules.git//secure-bucket?ref=v2.3.1"

  name = "forja-prod-assets"
  tags = local.common_tags
}

module "app" {
  source     = "./modules/app"
  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnets
}`,
          caption: "Registry público, Git con etiqueta y ruta local.",
        },
        {
          type: "p",
          text: "Las fuentes del **registry** admiten el argumento `version`; las fuentes Git se fijan con `?ref=` apuntando a una etiqueta o un commit, nunca a una rama. Las rutas locales (`./modules/app`) siempre usan el código actual del repositorio. Tras añadir o cambiar un módulo debes ejecutar `terraform init` de nuevo.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Los módulos de la comunidad como `terraform-aws-modules` ahorran semanas, pero léelos antes de usarlos: aportan decenas de variables y recursos. Para tu organización, un módulo interno pequeño y opinado suele ser más mantenible que exponer las 200 opciones del recurso original.",
        },
        { type: "h2", text: "Diseñar buenas interfaces" },
        {
          type: "list",
          items: [
            "**Pocas variables obligatorias** con valores por defecto seguros (cifrado activado, acceso público bloqueado).",
            "**Variables tipadas** con `object` y `optional` en lugar de veinte variables sueltas relacionadas.",
            "**Outputs útiles:** ids, ARNs y nombres que los consumidores necesitarán; no expongas todo por si acaso.",
            "**Versionado semántico:** un cambio que fuerce reemplazos o elimine variables es una versión mayor.",
            "**Sin módulos envoltorio triviales:** un módulo que solo reenvía variables a un recurso añade complejidad sin valor.",
          ],
        },
        { type: "h2", text: "Composición en lugar de anidación profunda" },
        {
          type: "p",
          text: "Evita cadenas de módulos que llaman a módulos que llaman a módulos. Es preferible una composición plana en el módulo raíz, donde la red se pasa explícitamente al cómputo y el cómputo a la observabilidad. Esa **inyección de dependencias** mediante variables hace visible el flujo de datos y permite sustituir piezas, por ejemplo usar una VPC existente en lugar de crear una nueva.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Renombrar un bloque `module` o mover recursos dentro de él cambia sus direcciones en el estado. Sin un bloque `moved`, Terraform planeará destruir y recrear todo su contenido.",
        },
        { type: "h2", text: "Publicar y evolucionar un módulo" },
        { type: "p", text: "Un módulo compartido es un producto interno con consumidores. Publícalo en un registry privado (HCP Terraform, GitLab o un repositorio Git con etiquetas semánticas), acompáñalo de un `CHANGELOG` y de ejemplos ejecutables en un directorio `examples/`. Herramientas como `terraform-docs` generan automáticamente la tabla de variables y outputs del README a partir del código, así la documentación nunca queda desactualizada." },
        {
          type: "list",
          items: [
            "**Versión menor:** nuevas variables opcionales o nuevos outputs.",
            "**Versión de parche:** correcciones que no alteran el plan de los consumidores.",
            "**Versión mayor:** variables eliminadas, renombres sin `moved` o cambios que fuerzan reemplazos.",
          ],
        },
        { type: "p", text: "Antes de publicar una versión, ejecuta el plan de un consumidor real con la nueva versión: si aparecen cambios inesperados, tu cambio no es tan compatible como creías." },
        { type: "callout", tone: "info", text: "Un módulo raíz por entorno (`envs/prod`, `envs/staging`) que llama a los mismos módulos con distintas variables es el patrón más común. La diferencia entre entornos queda reducida a un puñado de valores visibles, y el código compartido se prueba una vez." },
      ],
      keyTakeaways: [
        "Un módulo es un directorio; el módulo raíz compone módulos hijos.",
        "Los módulos reutilizables declaran providers pero no los configuran.",
        "Fija versiones del registry con `version` y de Git con `?ref=` a una etiqueta.",
        "Diseña interfaces pequeñas, tipadas y seguras por defecto, con composición plana.",
      ],
    },
    {
      slug: "terraform-ciclo-plan-apply",
      title: "El ciclo de vida plan y apply en detalle",
      summary:
        "Refresh, drift, planes guardados, -target, -replace, destroy y cómo leer un plan como un revisor experto antes de aplicarlo.",
      skillId: "terraform",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Ejecutar `terraform apply` es fácil; entender exactamente qué va a pasar es lo que separa a un operador junior de uno senior. Esta lección desmonta lo que ocurre en cada fase y te da las herramientas para operar con seguridad.",
        },
        { type: "h2", text: "Qué hace un plan" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Carga** la configuración y el estado, y evalúa variables, locals y data sources que puede resolver.",
            "**Refresca:** pregunta al proveedor el estado real de cada recurso gestionado y detecta drift.",
            "**Compara** la configuración deseada con el estado refrescado.",
            "**Propone** acciones (crear, actualizar, reemplazar, destruir) ordenadas según el grafo.",
          ],
        },
        {
          type: "p",
          text: "Si alguien cambió algo en la consola, el plan lo mostrará bajo `Objects have changed outside of Terraform` y propondrá revertirlo. Para solo aceptar la realidad en el estado sin tocar recursos usa `terraform apply -refresh-only`. En configuraciones grandes puedes acelerar con `-refresh=false`, sabiendo que te arriesgas a decisiones basadas en información vieja.",
        },
        { type: "h2", text: "Planes guardados y salida JSON" },
        {
          type: "code",
          lang: "bash",
          code: `terraform plan -out=tfplan -var-file=prod.tfvars
terraform show tfplan                 # versión legible
terraform show -json tfplan > plan.json

# ¿Cuántos recursos se destruyen?
jq '[.resource_changes[] | select(.change.actions | index("delete"))] | length' plan.json

terraform apply tfplan                # sin pedir confirmación: ya se revisó`,
        },
        {
          type: "p",
          text: "El plan en JSON es la base de casi toda la automatización: comentarios en pull requests, políticas que bloquean destrucciones, estimaciones de coste con Infracost. Un plan guardado caduca si el estado cambia: Terraform rechazará aplicarlo si otro apply ocurrió entretanto, lo que protege de aplicar sobre una realidad distinta.",
        },
        {
          type: "callout",
          tone: "info",
          text: "`terraform plan -detailed-exitcode` devuelve 0 si no hay cambios, 1 si hay error y 2 si hay cambios. Es perfecto para un job nocturno que detecte drift y avise al equipo.",
        },
        { type: "h2", text: "Herramientas quirúrgicas" },
        {
          type: "list",
          items: [
            "`-replace=aws_instance.web`: fuerza recrear un recurso (sustituye al antiguo `terraform taint`).",
            "`-target=module.app`: limita el plan a un subconjunto. Úsalo solo para emergencias; el estado queda parcialmente aplicado y el siguiente plan completo puede sorprenderte.",
            "`-destroy`: genera un plan de destrucción revisable, igual que `terraform destroy`.",
            "`-lock-timeout=5m`: espera al lock en lugar de fallar de inmediato si otro proceso aplica.",
            "`-parallelism=n`: reduce la concurrencia cuando una API aplica rate limiting.",
          ],
        },
        { type: "h2", text: "Leer un plan como revisor" },
        {
          type: "p",
          text: "Revisa primero el resumen final: `Plan: 3 to add, 1 to change, 2 to destroy`. Cualquier destrucción en un cambio que no la esperaba es una alarma. Después busca `forces replacement` en recursos con datos (bases de datos, volúmenes, buckets) o con identidad (balanceadores con DNS, IPs elásticas). Comprueba que los valores `(known after apply)` sean razonables y que no aparezcan cambios en recursos que no tocaste, señal de drift o de una actualización de provider.",
        },
        {
          type: "code",
          lang: "text",
          code: `  # aws_db_instance.main must be replaced
-/+ resource "aws_db_instance" "main" {
      ~ engine_version    = "15.8" -> "16.4"
      ~ identifier        = "app-db" -> "app-database" # forces replacement
        # (32 unchanged attributes hidden)
    }

Plan: 1 to add, 0 to change, 1 to destroy.`,
          caption: "Renombrar el identificador destruiría la base de datos de producción.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "En recursos críticos añade `lifecycle { prevent_destroy = true }` y protección de borrado del propio proveedor (`deletion_protection`). Son dos cinturones de seguridad independientes.",
        },
        { type: "h2", text: "Cuando un apply falla a medias" },
        {
          type: "p",
          text: "Terraform no es transaccional: si falla el quinto de diez cambios, los cuatro primeros ya ocurrieron y quedan registrados en el estado. No entres en pánico: corrige la causa y vuelve a ejecutar plan y apply, que continuará desde donde quedó. Si un recurso quedó creado pero con errores, aparecerá como `tainted` y se reemplazará en el siguiente apply.",
        },
        { type: "h2", text: "Un procedimiento de revisión" },
        {
          type: "list",
          items: [
            "Lee el resumen y confirma que el número de cambios coincide con lo que esperas del pull request.",
            "Busca cualquier `destroy` o `replace` y justifícalo uno por uno.",
            "Revisa cambios en IAM, grupos de seguridad y políticas de buckets: son los de mayor impacto en seguridad.",
            "Comprueba que no hay drift sin explicar en recursos ajenos al cambio.",
            "Aplica el plan guardado desde el pipeline, nunca un plan nuevo generado sin revisión.",
          ],
        },
        { type: "p", text: "Este procedimiento parece lento las primeras veces, pero en pocos días se vuelve automático y evita la mayoría de incidentes causados por infraestructura." },
      ],
      keyTakeaways: [
        "El plan refresca, compara y propone; el drift aparece como cambios fuera de Terraform.",
        "Guarda planes, analízalos en JSON y aplica exactamente lo revisado.",
        "`-replace` y `-target` son herramientas puntuales, no parte del flujo normal.",
        "Busca destrucciones y `forces replacement` antes de aprobar cualquier plan.",
      ],
    },

    // ───────────────────────── AVANZADO ─────────────────────────
    {
      slug: "terraform-meta-argumentos-count-for-each-lifecycle",
      title: "Meta-argumentos: count, for_each, depends_on y lifecycle",
      summary:
        "Cuándo usar count o for_each, cómo evitar recreaciones al cambiar listas, dependencias explícitas y reglas de lifecycle con precondiciones.",
      skillId: "terraform",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Los **meta-argumentos** funcionan en cualquier recurso o módulo, independientemente del provider: `count`, `for_each`, `depends_on`, `provider` y `lifecycle`. Dominar los dos primeros es clave para escribir configuraciones que crezcan sin destruir infraestructura por accidente.",
        },
        { type: "h2", text: "count y su trampa" },
        {
          type: "p",
          text: "`count` crea N instancias indexadas por número: `aws_iam_user.dev[0]`, `[1]`, `[2]`. El problema aparece al iterar sobre una lista: si eliminas el primer elemento, todos los índices se desplazan y Terraform cree que debe modificar o reemplazar cada recurso posterior. Reserva `count` para dos casos: crear N copias idénticas y el **interruptor condicional** `count = var.enabled ? 1 : 0`.",
        },
        {
          type: "code",
          lang: "hcl",
          code: `# MAL: quitar "ana" desplaza a "beto" y "caro" de índice
variable "users" {
  type    = list(string)
  default = ["ana", "beto", "caro"]
}

resource "aws_iam_user" "dev" {
  count = length(var.users)
  name  = var.users[count.index]
}

# BIEN: cada instancia se identifica por su clave
resource "aws_iam_user" "dev_v2" {
  for_each = toset(var.users)
  name     = each.key
}
# direcciones: aws_iam_user.dev_v2["ana"], ["beto"], ["caro"]`,
        },
        { type: "h2", text: "for_each con mapas y objetos" },
        {
          type: "p",
          text: "`for_each` acepta un mapa o un set de strings. Cada instancia expone `each.key` y `each.value`. Con un mapa de objetos puedes describir recursos heterogéneos de forma declarativa, y las claves estables garantizan que añadir o quitar uno no afecta a los demás.",
        },
        {
          type: "code",
          lang: "hcl",
          code: `variable "buckets" {
  type = map(object({
    versioning = bool
    expire_days = optional(number)
  }))
  default = {
    logs    = { versioning = false, expire_days = 90 }
    backups = { versioning = true }
  }
}

resource "aws_s3_bucket" "this" {
  for_each = var.buckets
  bucket   = "forja-\${var.environment}-\${each.key}"
}

resource "aws_s3_bucket_versioning" "this" {
  for_each = { for k, v in var.buckets : k => v if v.versioning }
  bucket   = aws_s3_bucket.this[each.key].id
  versioning_configuration {
    status = "Enabled"
  }
}

output "bucket_arns" {
  value = { for k, b in aws_s3_bucket.this : k => b.arn }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las claves de `for_each` deben conocerse en tiempo de plan. Usar como clave un atributo `(known after apply)`, como el id de otro recurso, produce el error `Invalid for_each argument`. Usa nombres definidos en tu configuración.",
        },
        { type: "h2", text: "Bloques dynamic" },
        {
          type: "p",
          text: "Para generar bloques anidados repetidos, como reglas `ingress`, existe `dynamic`. Úsalo con mesura: un bloque dynamic dentro de otro rápidamente se vuelve ilegible. Muchos providers modernos ofrecen recursos separados (por ejemplo `aws_vpc_security_group_ingress_rule`), que combinan mejor con `for_each`.",
        },
        { type: "h2", text: "depends_on" },
        {
          type: "p",
          text: "Las dependencias implícitas cubren el 95 % de los casos. `depends_on` se usa cuando existe una dependencia que Terraform no puede ver en las referencias, típicamente permisos: una Lambda que necesita que la política IAM esté adjunta antes de invocarse. Abusar de él vuelve los planes más lentos y conservadores, porque los data sources dependientes se difieren al apply.",
        },
        { type: "h2", text: "lifecycle" },
        {
          type: "code",
          lang: "hcl",
          code: `resource "aws_lb_target_group" "app" {
  name_prefix = "app-"
  port        = 8080
  protocol    = "HTTP"
  vpc_id      = var.vpc_id

  lifecycle {
    create_before_destroy = true          # sin corte al reemplazar
    ignore_changes        = [tags["LastDeployedBy"]]
    replace_triggered_by  = [terraform_data.app_version]

    precondition {
      condition     = var.environment != "prod" || var.health_check_path != "/"
      error_message = "En prod define un health check específico."
    }
  }
}`,
        },
        {
          type: "list",
          items: [
            "`create_before_destroy`: crea el reemplazo antes de borrar el original; exige nombres únicos (por eso `name_prefix`).",
            "`prevent_destroy`: el plan falla si intenta destruir el recurso.",
            "`ignore_changes`: ignora atributos que otro sistema modifica (autoscaling, despliegues).",
            "`replace_triggered_by`: fuerza el reemplazo cuando cambia otro objeto.",
            "`precondition` y `postcondition`: validaciones de supuestos con mensajes claros.",
          ],
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "**Pasar una lista a `for_each`:** solo acepta mapas o sets; convierte con `toset()` y asegúrate de que no hay duplicados que quieras conservar.",
            "**`ignore_changes = all`:** desactiva la gestión de Terraform sobre el recurso y oculta el drift. Ignora atributos concretos.",
            "**`create_before_destroy` con nombres fijos:** el recurso nuevo choca con el antiguo porque ambos existen a la vez; usa `name_prefix` o sufijos aleatorios.",
          ],
        },
      ],
      keyTakeaways: [
        "Usa `for_each` con claves estables para colecciones; `count` para copias idénticas o condicionales.",
        "Las claves de `for_each` deben conocerse durante el plan.",
        "`depends_on` solo para dependencias invisibles, como permisos IAM.",
        "`lifecycle` controla reemplazos, protege recursos críticos y valida supuestos.",
      ],
    },
    {
      slug: "terraform-import-y-refactorizacion-moved",
      title: "Importar recursos y refactorizar con bloques moved",
      summary:
        "Trae infraestructura existente bajo gestión con bloques import, genera configuración y refactoriza sin destruir usando moved y removed.",
      skillId: "terraform",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Casi ningún equipo empieza con una cuenta vacía. Lo normal es heredar recursos creados a mano o con otra herramienta, y con el tiempo necesitar reorganizar el código: renombrar recursos, convertir `count` en `for_each`, extraer módulos. Terraform ofrece bloques declarativos para todo esto, de modo que la refactorización también pase por plan y code review.",
        },
        { type: "h2", text: "Bloques import" },
        {
          type: "p",
          text: "Desde Terraform 1.5, el bloque `import` reemplaza al comando imperativo `terraform import`. Declara qué id real corresponde a qué dirección, y el plan muestra la importación antes de aplicarla. Desde 1.7 admite `for_each`, útil para importar decenas de recursos similares.",
        },
        {
          type: "code",
          lang: "hcl",
          code: `import {
  to = aws_s3_bucket.legacy_reports
  id = "acme-reports-2019"
}

import {
  for_each = {
    web = "sg-0a1b2c3d4e5f60001"
    db  = "sg-0a1b2c3d4e5f60002"
  }
  to = aws_security_group.legacy[each.key]
  id = each.value
}`,
        },
        {
          type: "code",
          lang: "bash",
          code: `# Genera un borrador de configuración para los imports sin código
terraform plan -generate-config-out=generated.tf

# Revisa, limpia y mueve el código a su archivo definitivo, luego:
terraform plan    # objetivo: "1 to import, 0 to add, 0 to change, 0 to destroy"
terraform apply`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "La configuración generada es un punto de partida: incluye todos los atributos con valores literales. Sustituye ids por referencias, elimina valores por defecto y extrae variables antes de hacer merge. El objetivo es un plan sin cambios después de importar.",
        },
        { type: "h2", text: "Bloques moved" },
        {
          type: "p",
          text: "Renombrar `aws_instance.web` a `aws_instance.frontend` en el código hace que Terraform planee destruir el viejo y crear el nuevo, porque las direcciones no coinciden. El bloque `moved` le dice que es el mismo objeto con otra dirección. Funciona para renombrar, para pasar de `count` a `for_each` y para mover recursos dentro o fuera de módulos.",
        },
        {
          type: "code",
          lang: "hcl",
          code: `# Renombrado simple
moved {
  from = aws_instance.web
  to   = aws_instance.frontend
}

# De count a for_each
moved {
  from = aws_iam_user.dev[0]
  to   = aws_iam_user.dev["ana"]
}

# Extraer recursos a un módulo
moved {
  from = aws_s3_bucket.assets
  to   = module.assets_bucket.aws_s3_bucket.this
}

# Renombrar una llamada a módulo completa
moved {
  from = module.network
  to   = module.vpc
}`,
        },
        {
          type: "p",
          text: "Mantén los bloques `moved` en el código un tiempo prudente, sobre todo en módulos publicados: los consumidores que actualicen desde versiones antiguas los necesitan para migrar su estado. Si nadie depende ya de la dirección antigua, puedes eliminarlos. A diferencia de `terraform state mv`, los bloques moved son revisables, funcionan en CI sin acceso manual al estado y se aplican de forma atómica junto al resto del plan.",
        },
        { type: "h2", text: "Bloques removed" },
        {
          type: "p",
          text: "Para dejar de gestionar un recurso **sin destruirlo** (por ejemplo, porque otro equipo lo adopta), Terraform 1.7 introdujo `removed`. Sustituye a `terraform state rm` con la misma ventaja: queda en el historial de Git y en el plan.",
        },
        {
          type: "code",
          lang: "hcl",
          code: `removed {
  from = aws_s3_bucket.shared_artifacts

  lifecycle {
    destroy = false
  }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Antes de refactorizar, asegúrate de que el plan actual está limpio (sin cambios pendientes). Así cualquier diferencia que aparezca después se debe a tu refactorización y es fácil de diagnosticar.",
        },
        { type: "h2", text: "Una estrategia de migración segura" },
        {
          type: "list",
          ordered: true,
          items: [
            "Congela los cambios manuales en los recursos afectados.",
            "Añade bloques import o moved en una rama y ejecuta plan.",
            "Itera hasta que el plan solo muestre imports o moves, sin creaciones ni destrucciones.",
            "Revisa en pull request y aplica con un plan guardado.",
            "Programa la eliminación de los bloques moved cuando ya no sean necesarios.",
          ],
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "**Importar con una configuración incompleta:** el import funciona, pero el plan siguiente propone cambiar atributos para que coincidan con tu código. Revisa esas diferencias antes de aplicar.",
            "**Importar el mismo objeto en dos estados:** dos configuraciones se pelearán por él. Un objeto, un dueño.",
            "**Olvidar los recursos asociados:** importar un bucket no importa su política, su cifrado ni su versionado, que en el provider de AWS son recursos separados.",
          ],
        },
      ],
      keyTakeaways: [
        "Los bloques `import` traen recursos existentes con plan revisable; `-generate-config-out` crea un borrador.",
        "`moved` renombra o reubica direcciones sin destruir infraestructura.",
        "`removed` con `destroy = false` deja de gestionar sin borrar.",
        "Refactoriza desde un plan limpio hasta lograr cero creaciones y destrucciones.",
      ],
    },

    // ───────────────────────── EN PRODUCCIÓN ─────────────────────────
    {
      slug: "terraform-testing-y-ci-cd",
      title: "Testing con terraform test y pipelines de CI/CD",
      summary:
        "Escribe pruebas con terraform test y mocks, y monta un pipeline con fmt, validate, tflint, plan en pull requests y apply con OIDC.",
      skillId: "terraform",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "La infraestructura también tiene bugs: una regla de firewall demasiado abierta, una variable mal validada, un módulo que rompe a sus consumidores al actualizarse. Un buen proceso combina varias capas de verificación, desde las más baratas, que se ejecutan en segundos, hasta las más caras, que crean recursos reales.",
        },
        { type: "h2", text: "La pirámide de verificación" },
        {
          type: "list",
          items: [
            "`terraform fmt -check` y `terraform validate`: sintaxis y tipos, en segundos.",
            "**Linters** como `tflint` con el plugin de AWS: tipos de instancia inexistentes, argumentos deprecados, convenciones.",
            "**Escáneres de seguridad** como Trivy o Checkov: buckets públicos, cifrado desactivado, puertos abiertos.",
            "**terraform test** con `command = plan` o con mocks: lógica de módulos sin crear nada.",
            "**terraform test** con `command = apply`: integración real en una cuenta de pruebas.",
          ],
        },
        { type: "h2", text: "terraform test" },
        {
          type: "p",
          text: "Desde Terraform 1.6, los archivos `*.tftest.hcl` en el directorio `tests/` definen bloques `run` con aserciones. Cada `run` ejecuta un plan o un apply y evalúa condiciones sobre recursos, outputs y variables. Al terminar, Terraform destruye lo que haya creado. Con `mock_provider` (1.7+) puedes simular providers y probar sin credenciales.",
        },
        {
          type: "code",
          lang: "hcl",
          code: `# tests/secure_bucket.tftest.hcl
mock_provider "aws" {}

variables {
  name = "forja-test-bucket"
  tags = { Environment = "test" }
}

run "bloquea_acceso_publico" {
  command = plan

  assert {
    condition     = aws_s3_bucket_public_access_block.this.block_public_acls == true
    error_message = "El bucket debe bloquear ACLs públicas."
  }
}

run "rechaza_nombres_invalidos" {
  command = plan
  variables {
    name = "Nombre_Invalido"
  }
  expect_failures = [var.name]
}

run "versionado_activo" {
  command = plan
  assert {
    condition     = aws_s3_bucket_versioning.this.versioning_configuration[0].status == "Enabled"
    error_message = "El versionado debe estar habilitado."
  }
}`,
          caption: "Ejecuta con `terraform test`; filtra con `-filter=tests/secure_bucket.tftest.hcl`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "`expect_failures` es ideal para probar tus bloques `validation`: confirma que una entrada incorrecta se rechaza. Las pruebas negativas son tan importantes como las positivas.",
        },
        { type: "h2", text: "Un pipeline de pull request" },
        {
          type: "code",
          lang: "yaml",
          code: `name: terraform
on:
  pull_request:
    paths: ["infra/**"]

permissions:
  id-token: write      # OIDC
  contents: read
  pull-requests: write

jobs:
  plan:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: infra/prod
    steps:
      - uses: actions/checkout@v4
      - uses: hashicorp/setup-terraform@v3
        with:
          terraform_version: 1.10.5
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::123456789012:role/gha-terraform-plan
          aws-region: us-east-1
      - run: terraform fmt -check -recursive
      - run: terraform init -input=false
      - run: terraform validate
      - run: terraform test
      - run: terraform plan -input=false -out=tfplan
      - run: terraform show -no-color tfplan > plan.txt`,
        },
        {
          type: "p",
          text: "Puntos clave: **OIDC** en lugar de claves de acceso guardadas como secretos; un rol de solo lectura para el plan en pull requests y otro con permisos de escritura, restringido a la rama principal y a un environment con aprobación, para el apply. Publica el plan como comentario para que el revisor vea los cambios reales, no solo el diff del código. Herramientas como Atlantis, HCP Terraform, Spacelift o env0 empaquetan este flujo.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Que el pipeline sea el único que aplica. Si las personas pueden ejecutar apply desde su portátil contra producción, el estado y la realidad acabarán divergiendo y perderás la trazabilidad.",
        },
        { type: "h2", text: "Detección de drift y promoción" },
        {
          type: "p",
          text: "Programa un job diario con `terraform plan -detailed-exitcode` en cada estado; un código 2 significa drift y debe abrir una alerta o un issue. Para promocionar cambios entre entornos, aplica primero en staging con el mismo código y la misma versión de módulos, y luego en producción. Fijar versiones de módulos y providers es lo que hace que staging sea una prueba fiable de producción.",
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "**Pruebas que solo cubren el camino feliz:** prueba también entradas inválidas y combinaciones de variables opcionales.",
            "**Integración en la cuenta de producción:** las pruebas con `command = apply` deben correr en una cuenta aislada con límites de presupuesto.",
            "**Planes sin publicar:** si el revisor no ve el plan, revisa solo intenciones, no efectos.",
          ],
        },
        { type: "p", text: "Por último, mide la salud del pipeline como mides la de tu aplicación: duración del plan, frecuencia de drift y número de applies fallidos. Si un plan tarda veinte minutos, el estado probablemente es demasiado grande y conviene dividirlo." },
      ],
      keyTakeaways: [
        "Combina fmt, validate, tflint, escáneres y `terraform test` en capas.",
        "`terraform test` usa bloques run, assert, expect_failures y mock_provider.",
        "Usa OIDC y roles distintos para plan y apply, con aprobación para producción.",
        "Solo el pipeline aplica; un job de drift diario mantiene la realidad alineada.",
      ],
    },
    {
      slug: "terraform-seguridad-y-policy-as-code",
      title: "Seguridad y policy as code en Terraform",
      summary:
        "Protege estado y secretos, aplica mínimo privilegio a los pipelines y automatiza reglas con OPA, Conftest, Sentinel y escáneres estáticos.",
      skillId: "terraform",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Terraform tiene, por diseño, permisos para crear y destruir casi cualquier cosa. Eso lo convierte en un objetivo valioso para un atacante y en un amplificador de errores. La seguridad en IaC tiene tres frentes: proteger la herramienta (credenciales, estado), asegurar lo que despliegas (configuraciones seguras) y automatizar las reglas para que no dependan de la memoria de un revisor.",
        },
        { type: "h2", text: "Secretos: fuera del código y bajo control en el estado" },
        {
          type: "list",
          items: [
            "Nunca escribas contraseñas, tokens ni claves en `.tf` o `.tfvars` versionados; un escáner como gitleaks en CI lo detecta.",
            "Lee secretos en tiempo de apply con data sources (`aws_secretsmanager_secret_version`) o deja que el servicio los genere, por ejemplo `manage_master_user_password = true` en RDS.",
            "Desde Terraform 1.10 existen **valores efímeros** (`ephemeral = true` en variables y recursos `ephemeral`) que nunca se persisten en el plan ni en el estado; 1.11 añadió argumentos de solo escritura como `password_wo`.",
            "Marca variables y outputs con `sensitive = true` para que no aparezcan en logs de CI.",
          ],
        },
        {
          type: "code",
          lang: "hcl",
          code: `resource "aws_db_instance" "main" {
  identifier                  = "forja-prod-db"
  engine                      = "postgres"
  engine_version              = "16.4"
  instance_class              = "db.r7g.large"
  allocated_storage           = 100
  username                    = "app"
  manage_master_user_password = true   # RDS guarda la clave en Secrets Manager
  storage_encrypted           = true
  kms_key_id                  = aws_kms_key.db.arn
  publicly_accessible         = false
  deletion_protection         = true
  iam_database_authentication_enabled = true
}`,
          caption: "La contraseña nunca pasa por Terraform ni llega al estado.",
        },
        { type: "h2", text: "Mínimo privilegio para los pipelines" },
        {
          type: "p",
          text: "El rol que asume tu CI no debería ser `AdministratorAccess`. Separa el rol de plan (lectura, más acceso al estado) del rol de apply, limita este último a los servicios que la configuración realmente gestiona y restringe con condiciones OIDC qué repositorio y qué rama pueden asumirlo. En organizaciones grandes, combina esto con Service Control Policies que impidan acciones peligrosas incluso a roles con permisos amplios.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "La condición de confianza OIDC debe fijar el claim `sub` (por ejemplo `repo:forja/infra:ref:refs/heads/main`). Si solo compruebas la audiencia, cualquier repositorio de GitHub podría asumir tu rol.",
        },
        { type: "h2", text: "Policy as code" },
        {
          type: "p",
          text: "Las políticas como código convierten reglas como «ningún bucket público» o «toda instancia debe tener etiqueta CostCenter» en pruebas automáticas que se ejecutan sobre el plan. Las opciones más comunes son **OPA/Conftest** con el lenguaje Rego (open source, evalúa el JSON del plan), **Sentinel** (integrado en HCP Terraform Enterprise), y escáneres estáticos con cientos de reglas predefinidas como **Checkov** y **Trivy**.",
        },
        {
          type: "code",
          lang: "text",
          code: `# policy/terraform.rego  — ejecuta: conftest test plan.json
package main

import rego.v1

deny contains msg if {
  some rc in input.resource_changes
  rc.type == "aws_security_group_rule"
  rc.change.after.type == "ingress"
  "0.0.0.0/0" in rc.change.after.cidr_blocks
  rc.change.after.from_port <= 22
  rc.change.after.to_port >= 22
  msg := sprintf("%s abre SSH a internet", [rc.address])
}

deny contains msg if {
  some rc in input.resource_changes
  rc.change.actions[_] == "delete"
  startswith(rc.type, "aws_db_")
  msg := sprintf("%s: borrar bases de datos requiere aprobación manual", [rc.address])
}`,
        },
        {
          type: "p",
          text: "Evaluar el **plan** y no solo el código tiene una ventaja enorme: ves los valores finales tras resolver variables, módulos y expresiones. Define niveles de severidad: unas reglas bloquean (advisory frente a mandatory en Sentinel), otras solo avisan, y documenta cómo pedir una excepción justificada. Las políticas que nadie entiende acaban desactivadas.",
        },
        { type: "h2", text: "Lista de verificación de producción" },
        {
          type: "list",
          items: [
            "Estado remoto cifrado, versionado, con bloqueo y acceso restringido.",
            "Versiones fijadas de Terraform, providers y módulos; lock file en Git.",
            "Etiquetas obligatorias (`default_tags`) para coste y propiedad.",
            "Cifrado por defecto, sin acceso público, IMDSv2, logs habilitados.",
            "`prevent_destroy` y protección de borrado en recursos con datos.",
            "Plan en pull request, políticas automáticas, apply solo desde el pipeline.",
          ],
        },
        { type: "h2", text: "Cadena de suministro" },
        { type: "p", text: "Providers y módulos son código de terceros que se ejecuta con tus credenciales. Usa providers oficiales o verificados, fija versiones, revisa el lock file en los pull requests que lo actualicen y considera un mirror interno del registry (`provider_installation` en el archivo de configuración de la CLI) en entornos regulados. Un módulo público sin fijar a una etiqueta puede cambiar bajo tus pies y desplegar recursos que nadie revisó." },
      ],
      keyTakeaways: [
        "Mantén secretos fuera del código; usa valores gestionados por el servicio o efímeros.",
        "Roles de CI con mínimo privilegio y confianza OIDC restringida por repositorio y rama.",
        "Evalúa el plan JSON con OPA/Conftest, Sentinel o Checkov para automatizar reglas.",
        "Combina estado protegido, versiones fijadas, etiquetas y protección de borrado.",
      ],
    },
  ],
};

export default track;
