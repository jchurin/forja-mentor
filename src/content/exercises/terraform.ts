import type { Exercise } from "../exercise-types";

/* ───────────── Utilidades de análisis HCL (sin parser: regex + llaves) ───────────── */

/** Elimina comentarios (#, //, /* *\/) respetando strings de una línea. */
function stripComments(raw: string): string {
  const s = String(raw ?? "").replace(/\r\n?/g, "\n");
  let out = "";
  let inStr = false;
  let i = 0;
  while (i < s.length) {
    const c = s[i]!;
    const n = s[i + 1];
    if (inStr) {
      out += c;
      if (c === "\\" && n !== undefined) {
        out += n;
        i += 2;
        continue;
      }
      if (c === '"' || c === "\n") inStr = false;
      i++;
      continue;
    }
    if (c === '"') {
      inStr = true;
      out += c;
      i++;
      continue;
    }
    if (c === "#" || (c === "/" && n === "/")) {
      while (i < s.length && s[i] !== "\n") i++;
      continue;
    }
    if (c === "/" && n === "*") {
      const e = s.indexOf("*/", i + 2);
      i = e < 0 ? s.length : e + 2;
      continue;
    }
    out += c;
    i++;
  }
  return out;
}

interface HclBlock {
  labels: string[];
  body: string;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Encuentra bloques `tipo "l1" "l2" { ... }` (también anidados) y devuelve su cuerpo. */
function findBlocks(src: string, type: string, labels: (string | null)[] = []): HclBlock[] {
  const res: HclBlock[] = [];
  const re = new RegExp(`(?:^|\\n)[ \\t]*${escapeRe(type)}((?:[ \\t]+"[^"\\n]*")*)[ \\t]*\\{`, "g");
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    const labs = [...(m[1] ?? "").matchAll(/"([^"]*)"/g)].map((x) => x[1]!);
    const start = m.index + m[0].length;
    let depth = 1;
    let i = start;
    while (i < src.length && depth > 0) {
      if (src[i] === "{") depth++;
      else if (src[i] === "}") depth--;
      i++;
    }
    const body = src.slice(start, depth === 0 ? i - 1 : i);
    if (labels.every((l, k) => l === null || labs[k] === l)) res.push({ labels: labs, body });
  }
  return res;
}

/** Valor (texto crudo, recortado) del primer argumento `name = ...` del cuerpo. */
function attr(body: string | undefined, name: string): string | undefined {
  if (!body) return undefined;
  const m = new RegExp(`(?:^|\\n)[ \\t]*${escapeRe(name)}[ \\t]*=[ \\t]*([^\\n]*)`).exec(body);
  return m ? m[1]!.trim() : undefined;
}

const unquote = (v: string | undefined) => (v ?? "").trim().replace(/^"(.*)"$/, "$1");
const isTrue = (v: string | undefined) => (v ?? "").trim() === "true";
const norm = (v: string | undefined) => (v ?? "").replace(/\s+/g, "").replace(/'/g, '"');
const src = (raw: string) => stripComments(raw);

function hasHardcodedSecrets(code: string): boolean {
  return (
    /\b(access_key|secret_key|token)\s*=\s*"[^"]+"/.test(code) ||
    /AKIA[0-9A-Z]{16}/.test(code) ||
    /\b(password|secret)\s*=\s*"[^"$]{3,}"/.test(code)
  );
}

/* ───────────────────────────────── Ejercicios ───────────────────────────────── */

const exercises: Exercise[] = [
  // 1 ─────────────────────────────────────────────────────────────
  {
    id: "terraform-versiones-y-provider",
    skillId: "terraform",
    kind: "config",
    language: "hcl",
    title: "Fija versiones y configura el provider sin secretos",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "Heredaste un `providers.tf` que funciona en el portátil de su autor pero es una bomba de relojería: no fija versiones y tiene claves de acceso escritas a mano. Reescríbelo para que sea reproducible y seguro.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "Un bloque `terraform` con `required_version` (con límite inferior, p.ej. `\">= 1.9.0\"`).",
          "`required_providers` con `aws`, `source = \"hashicorp/aws\"` y una `version` acotada (usa `~>` o un límite superior `<`).",
          "Una variable `region` de tipo `string`, y el provider `aws` usando `region = var.region`.",
          "Sin `access_key`, `secret_key` ni claves literales: las credenciales vienen del entorno, SSO u OIDC.",
          "Un bloque `default_tags` en el provider con al menos la etiqueta `ManagedBy`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si alguna vez subiste una clave a Git, rótala de inmediato: borrar el commit no basta, el historial y los forks la conservan.",
      },
    ],
    hints: [
      "`~> 5.80` acepta 5.x a partir de 5.80 pero nunca 6.0.",
      "`default_tags` es un bloque anidado: `default_tags { tags = { ManagedBy = \"terraform\" } }`.",
    ],
    starterCode: `provider "aws" {
  region     = "us-east-1"
  access_key = "AKIAIOSFODNN7EXAMPLE"
  secret_key = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
}
`,
    solution: `terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.80"
    }
  }
}

variable "region" {
  type        = string
  description = "Región de AWS donde se despliega"
  default     = "us-east-1"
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
`,
    checks: [
      {
        name: "declara required_version",
        test: ({ raw }) => {
          const tf = findBlocks(src(raw), "terraform")[0];
          if (!tf) return "Falta el bloque `terraform { ... }`.";
          const v = attr(tf.body, "required_version");
          return v && /(>=|~>|=)\s*\d/.test(v) ? true : "Añade `required_version = \">= 1.9.0\"` dentro del bloque terraform.";
        },
      },
      {
        name: "provider aws con source y versión",
        test: ({ raw }) => {
          const rp = findBlocks(src(raw), "required_providers")[0];
          if (!rp) return "Falta `required_providers` dentro del bloque terraform.";
          if (!/aws\s*=\s*\{[^}]*source\s*=\s*"hashicorp\/aws"/s.test(rp.body)) return "Declara `aws = { source = \"hashicorp/aws\", version = ... }`.";
          return /aws\s*=\s*\{[^}]*version\s*=\s*"[^"]*\d[^"]*"/s.test(rp.body) ? true : "Indica una `version` para el provider aws.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "sin credenciales en el código",
        test: ({ raw }) => (hasHardcodedSecrets(src(raw)) ? "Elimina `access_key`/`secret_key` y cualquier clave literal: usa variables de entorno, SSO u OIDC." : true),
      },
      {
        name: "versión del provider acotada",
        test: ({ raw }) => {
          const rp = findBlocks(src(raw), "required_providers")[0];
          const m = rp && /aws\s*=\s*\{[^}]*version\s*=\s*"([^"]*)"/s.exec(rp.body);
          if (!m) return "Falta la versión del provider aws.";
          return /~>|</.test(m[1]!) ? true : "Acota la versión con `~>` o un límite superior `<` para evitar saltos de versión mayor.";
        },
      },
      {
        name: "región parametrizada con variable tipada",
        test: ({ raw }) => {
          const s = src(raw);
          const p = findBlocks(s, "provider", ["aws"]).find((b) => !attr(b.body, "alias"));
          if (!p || !/^var\.region\b/.test(attr(p.body, "region") ?? "")) return "El provider aws debe usar `region = var.region`.";
          const v = findBlocks(s, "variable", ["region"])[0];
          return v && /^string\b/.test(attr(v.body, "type") ?? "") ? true : "Declara `variable \"region\"` con `type = string`.";
        },
      },
      {
        name: "default_tags con ManagedBy",
        test: ({ raw }) => {
          const p = findBlocks(src(raw), "provider", ["aws"])[0];
          const dt = p && findBlocks(p.body, "default_tags")[0];
          return dt && /\bManagedBy\s*=/.test(dt.body) ? true : "Añade `default_tags { tags = { ManagedBy = \"terraform\" } }` al provider.";
        },
      },
    ],
  },

  // 2 ─────────────────────────────────────────────────────────────
  {
    id: "terraform-backend-s3-con-bloqueo",
    skillId: "terraform",
    kind: "config",
    language: "hcl",
    title: "Estado remoto en S3 con cifrado y bloqueo",
    difficulty: 2,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "El equipo crece y el estado local ya provocó un conflicto. Configura un backend remoto en S3 para el componente `network` del entorno `prod`.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "Un bloque `backend \"s3\"` dentro de `terraform` con `bucket`, `key` y `region`.",
          "La `key` debe ser una ruta con carpetas que termine en `.tfstate` (p.ej. `network/prod/terraform.tfstate`).",
          "Cifrado activado con `encrypt = true`.",
          "Bloqueo de estado: `use_lockfile = true` (Terraform 1.10+) o, en proyectos antiguos, `dynamodb_table`.",
          "Si usas `use_lockfile`, `required_version` debe exigir al menos la 1.10.",
          "Nada de `var.` ni `local.` dentro del backend (no se admiten) y nada de credenciales.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Para parametrizar el backend por entorno usa `terraform init -backend-config=prod.s3.tfbackend` en lugar de variables.",
      },
    ],
    hints: ["Los argumentos del backend deben ser literales.", "Revisa la lección de estado remoto: `use_lockfile` sustituye a la tabla de DynamoDB."],
    starterCode: `terraform {
  required_version = ">= 1.6.0"

  backend "local" {
    path = "terraform.tfstate"
  }
}
`,
    solution: `terraform {
  required_version = ">= 1.10.0"

  backend "s3" {
    bucket       = "forja-terraform-state-123456789012"
    key          = "network/prod/terraform.tfstate"
    region       = "us-east-1"
    encrypt      = true
    kms_key_id   = "alias/terraform-state"
    use_lockfile = true
  }
}
`,
    checks: [
      {
        name: "usa backend s3",
        test: ({ raw }) => (findBlocks(src(raw), "backend", ["s3"]).length ? true : "Sustituye el backend local por `backend \"s3\" { ... }`."),
      },
      {
        name: "bucket, key y region definidos",
        test: ({ raw }) => {
          const b = findBlocks(src(raw), "backend", ["s3"])[0];
          if (!b) return "Falta el backend s3.";
          const missing = ["bucket", "key", "region"].filter((k) => !unquote(attr(b.body, k)));
          return missing.length ? `Faltan argumentos en el backend: ${missing.join(", ")}.` : true;
        },
      },
    ],
    hiddenChecks: [
      {
        name: "cifrado activado",
        test: ({ raw }) => {
          const b = findBlocks(src(raw), "backend", ["s3"])[0];
          return b && isTrue(attr(b.body, "encrypt")) ? true : "Añade `encrypt = true` al backend.";
        },
      },
      {
        name: "bloqueo de estado",
        test: ({ raw }) => {
          const b = findBlocks(src(raw), "backend", ["s3"])[0];
          if (!b) return "Falta el backend s3.";
          return isTrue(attr(b.body, "use_lockfile")) || unquote(attr(b.body, "dynamodb_table"))
            ? true
            : "Activa el bloqueo con `use_lockfile = true` (o `dynamodb_table`).";
        },
      },
      {
        name: "key con ruta y extensión .tfstate",
        test: ({ raw }) => {
          const b = findBlocks(src(raw), "backend", ["s3"])[0];
          const k = unquote(attr(b?.body, "key"));
          return /^[\w.-]+(\/[\w.-]+)+\.tfstate$/.test(k) ? true : "Usa una key con carpetas por componente/entorno, p.ej. `network/prod/terraform.tfstate`.";
        },
      },
      {
        name: "backend sin variables ni credenciales",
        test: ({ raw }) => {
          const b = findBlocks(src(raw), "backend", ["s3"])[0];
          if (!b) return "Falta el backend s3.";
          if (/\b(var|local)\./.test(b.body)) return "El backend no admite `var.` ni `local.`: usa literales o `-backend-config`.";
          return /\b(access_key|secret_key|token)\s*=/.test(b.body) ? "No pongas credenciales en el backend." : true;
        },
      },
      {
        name: "required_version compatible con use_lockfile",
        test: ({ raw }) => {
          const s = src(raw);
          const b = findBlocks(s, "backend", ["s3"])[0];
          if (!b || !isTrue(attr(b.body, "use_lockfile"))) return true;
          const tf = findBlocks(s, "terraform")[0];
          const m = /(\d+)\.(\d+)/.exec(attr(tf?.body, "required_version") ?? "");
          if (!m) return "Declara `required_version = \">= 1.10.0\"`.";
          const major = Number(m[1]);
          const minor = Number(m[2]);
          return major > 1 || (major === 1 && minor >= 10) ? true : "`use_lockfile` requiere Terraform 1.10 o superior: actualiza `required_version`.";
        },
      },
    ],
  },

  // 3 ─────────────────────────────────────────────────────────────
  {
    id: "terraform-variables-validadas-y-outputs",
    skillId: "terraform",
    kind: "config",
    language: "hcl",
    title: "Variables tipadas, validadas y outputs sensibles",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "Este módulo de base de datos acepta cualquier cosa y filtra la contraseña en la salida del pipeline. Endurece su interfaz.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "Todas las variables con `type` y `description`.",
          "`environment`: `string` con un bloque `validation` que solo admita `dev`, `staging` y `prod` (usa `contains`), con `error_message`.",
          "`instance_count`: `number`, `default = 2` y validación entre 1 y 10.",
          "`db_password`: `string`, `sensitive = true` y **sin** valor por defecto.",
          "Un bloque `locals` con `common_tags` que incluya `Environment = var.environment`.",
          "El output `db_connection_string` (que contiene la contraseña) marcado con `sensitive = true`; `db_endpoint` puede ser público.",
        ],
      },
      {
        type: "code",
        lang: "hcl",
        code: `validation {
  condition     = contains(["a", "b"], var.x)
  error_message = "x debe ser a o b."
}`,
      },
      { type: "callout", tone: "tip", text: "Todo output que derive de una variable sensible debe marcarse como sensible; si no, Terraform se niega a aplicar." },
    ],
    hints: ["Cada bloque `validation` necesita `condition` y `error_message`.", "Un rango se valida con `var.instance_count >= 1 && var.instance_count <= 10`."],
    starterCode: `variable "environment" {}

variable "instance_count" {
  default = 2
}

variable "db_password" {
  default = "changeme"
}

resource "aws_db_instance" "main" {
  identifier        = "forja-\${var.environment}-db"
  engine            = "postgres"
  instance_class    = "db.t4g.micro"
  allocated_storage = 20
  username          = "app"
  password          = var.db_password
}

output "db_endpoint" {
  value = aws_db_instance.main.endpoint
}

output "db_connection_string" {
  value = "postgres://app:\${var.db_password}@\${aws_db_instance.main.endpoint}/app"
}
`,
    solution: `variable "environment" {
  type        = string
  description = "Entorno de despliegue"

  validation {
    condition     = contains(["dev", "staging", "prod"], var.environment)
    error_message = "environment debe ser dev, staging o prod."
  }
}

variable "instance_count" {
  type        = number
  description = "Número de réplicas de lectura"
  default     = 2

  validation {
    condition     = var.instance_count >= 1 && var.instance_count <= 10
    error_message = "instance_count debe estar entre 1 y 10."
  }
}

variable "db_password" {
  type        = string
  description = "Contraseña del usuario administrador"
  sensitive   = true
  nullable    = false
}

locals {
  common_tags = {
    Environment = var.environment
    ManagedBy   = "terraform"
  }
}

resource "aws_db_instance" "main" {
  identifier        = "forja-\${var.environment}-db"
  engine            = "postgres"
  instance_class    = "db.t4g.micro"
  allocated_storage = 20
  username          = "app"
  password          = var.db_password
  storage_encrypted = true
  tags              = local.common_tags
}

output "db_endpoint" {
  description = "Endpoint de la base de datos"
  value       = aws_db_instance.main.endpoint
}

output "db_connection_string" {
  description = "Cadena de conexión completa"
  value       = "postgres://app:\${var.db_password}@\${aws_db_instance.main.endpoint}/app"
  sensitive   = true
}
`,
    checks: [
      {
        name: "environment tipada y validada",
        test: ({ raw }) => {
          const v = findBlocks(src(raw), "variable", ["environment"])[0];
          if (!v) return "Falta `variable \"environment\"`.";
          if (!/^string\b/.test(attr(v.body, "type") ?? "")) return "`environment` debe tener `type = string`.";
          const val = findBlocks(v.body, "validation")[0];
          const cond = attr(val?.body, "condition") ?? "";
          return /contains\s*\(/.test(cond) && ["dev", "staging", "prod"].every((e) => cond.includes(`"${e}"`))
            ? true
            : "Valida `environment` con `contains([\"dev\", \"staging\", \"prod\"], var.environment)`.";
        },
      },
      {
        name: "db_password sensible",
        test: ({ raw }) => {
          const v = findBlocks(src(raw), "variable", ["db_password"])[0];
          return v && isTrue(attr(v.body, "sensitive")) ? true : "Marca `db_password` con `sensitive = true`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "todas las variables con type y description",
        test: ({ raw }) => {
          const vars = findBlocks(src(raw), "variable");
          if (vars.length < 3) return "Declara las variables environment, instance_count y db_password.";
          const bad = vars.filter((v) => !attr(v.body, "type") || !unquote(attr(v.body, "description"))).map((v) => v.labels[0]);
          return bad.length ? `Añade type y description a: ${bad.join(", ")}.` : true;
        },
      },
      {
        name: "db_password sin valor por defecto",
        test: ({ raw }) => {
          const v = findBlocks(src(raw), "variable", ["db_password"])[0];
          if (!v) return "Falta `db_password`.";
          return attr(v.body, "default") !== undefined ? "Quita el `default` de `db_password`: un secreto nunca debe tener valor por defecto." : true;
        },
      },
      {
        name: "instance_count tipada con rango 1..10",
        test: ({ raw }) => {
          const v = findBlocks(src(raw), "variable", ["instance_count"])[0];
          if (!v) return "Falta `instance_count`.";
          if (!/^number\b/.test(attr(v.body, "type") ?? "")) return "`instance_count` debe ser `number`.";
          if (attr(v.body, "default") !== "2") return "`instance_count` debe tener `default = 2`.";
          const cond = norm(attr(findBlocks(v.body, "validation")[0]?.body, "condition"));
          return /var\.instance_count>=1\b/.test(cond) && /var\.instance_count<=10\b/.test(cond)
            ? true
            : "Valida `var.instance_count >= 1 && var.instance_count <= 10`.";
        },
      },
      {
        name: "validaciones con error_message",
        test: ({ raw }) => {
          const vals = findBlocks(src(raw), "validation");
          if (vals.length < 2) return "Faltan bloques `validation`.";
          return vals.every((b) => unquote(attr(b.body, "error_message")).length > 5) ? true : "Cada `validation` necesita un `error_message` descriptivo.";
        },
      },
      {
        name: "outputs con secretos marcados sensitive",
        test: ({ raw }) => {
          const outs = findBlocks(src(raw), "output");
          const cs = outs.find((o) => o.labels[0] === "db_connection_string");
          if (!cs) return "Falta el output `db_connection_string`.";
          const leaking = outs.filter((o) => /var\.db_password/.test(o.body) && !isTrue(attr(o.body, "sensitive")));
          return leaking.length ? `Marca como sensitive: ${leaking.map((o) => o.labels[0]).join(", ")}.` : true;
        },
      },
      {
        name: "locals con common_tags",
        test: ({ raw }) => {
          const l = findBlocks(src(raw), "locals")[0];
          return l && /common_tags\s*=\s*\{[^}]*Environment\s*=\s*var\.environment/s.test(l.body)
            ? true
            : "Define `locals { common_tags = { Environment = var.environment ... } }`.";
        },
      },
    ],
  },

  // 4 ─────────────────────────────────────────────────────────────
  {
    id: "terraform-buckets-con-for-each",
    skillId: "terraform",
    kind: "config",
    language: "hcl",
    title: "Buckets seguros con for_each en lugar de count",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "La configuración actual crea buckets con `count` sobre una lista: cada vez que alguien quita un nombre, Terraform quiere recrear medio S3. Reescríbela con `for_each` y añade los controles de seguridad mínimos.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "Variable `buckets` de tipo `map(object({ versioning = bool }))` (puedes añadir más campos).",
          "`resource \"aws_s3_bucket\" \"this\"` con `for_each = var.buckets`, nombre que incluya `each.key` y `tags`.",
          "Ningún `count` ni `count.index` en el archivo.",
          "`aws_s3_bucket_public_access_block` con `for_each = aws_s3_bucket.this` y los cuatro flags (`block_public_acls`, `block_public_policy`, `ignore_public_acls`, `restrict_public_buckets`) en `true`.",
          "`aws_s3_bucket_server_side_encryption_configuration` con `for_each` y `sse_algorithm = \"aws:kms\"`.",
          "`aws_s3_bucket_versioning` solo para los buckets con `versioning = true` (filtra con una expresión `for ... if`).",
          "Output `bucket_arns` construido con una expresión `for` que mapee clave → ARN.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Al iterar sobre otro recurso con `for_each = aws_s3_bucket.this`, `each.value` es el objeto bucket completo: usa `each.value.id`.",
      },
    ],
    hints: [
      "Filtrar un mapa: `{ for k, v in var.buckets : k => v if v.versioning }`.",
      "La regla de cifrado va dentro de `rule { apply_server_side_encryption_by_default { ... } }`.",
    ],
    starterCode: `variable "bucket_names" {
  type    = list(string)
  default = ["logs", "backups", "assets"]
}

resource "aws_s3_bucket" "this" {
  count  = length(var.bucket_names)
  bucket = "forja-prod-\${var.bucket_names[count.index]}"
}
`,
    solution: `variable "buckets" {
  type = map(object({
    versioning = bool
  }))
  description = "Buckets a crear, indexados por nombre lógico"
  default = {
    logs    = { versioning = false }
    backups = { versioning = true }
    assets  = { versioning = true }
  }
}

resource "aws_s3_bucket" "this" {
  for_each = var.buckets
  bucket   = "forja-prod-\${each.key}"

  tags = {
    Name        = each.key
    Environment = "prod"
  }
}

resource "aws_s3_bucket_public_access_block" "this" {
  for_each = aws_s3_bucket.this
  bucket   = each.value.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "this" {
  for_each = aws_s3_bucket.this
  bucket   = each.value.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "aws:kms"
    }
    bucket_key_enabled = true
  }
}

resource "aws_s3_bucket_versioning" "this" {
  for_each = { for k, v in var.buckets : k => v if v.versioning }
  bucket   = aws_s3_bucket.this[each.key].id

  versioning_configuration {
    status = "Enabled"
  }
}

output "bucket_arns" {
  description = "ARN de cada bucket por nombre lógico"
  value       = { for k, b in aws_s3_bucket.this : k => b.arn }
}
`,
    checks: [
      {
        name: "aws_s3_bucket con for_each sobre var.buckets",
        test: ({ raw }) => {
          const b = findBlocks(src(raw), "resource", ["aws_s3_bucket", "this"])[0];
          if (!b) return "Falta `resource \"aws_s3_bucket\" \"this\"`.";
          if (!/^var\.buckets\b/.test(attr(b.body, "for_each") ?? "")) return "Usa `for_each = var.buckets` en el bucket.";
          return /each\.key/.test(attr(b.body, "bucket") ?? "") ? true : "Incluye `each.key` en el nombre del bucket.";
        },
      },
      {
        name: "sin count",
        test: ({ raw }) => (/\bcount(\.index)?\b\s*(=|\])|count\.index/.test(src(raw)) ? "Elimina `count`/`count.index`: usa `for_each` con claves estables." : true),
      },
    ],
    hiddenChecks: [
      {
        name: "variable buckets tipada como mapa de objetos",
        test: ({ raw }) => {
          const v = findBlocks(src(raw), "variable", ["buckets"])[0];
          return v && /type\s*=\s*map\s*\(\s*object\s*\(\s*\{[^}]*versioning\s*=\s*bool/s.test(v.body)
            ? true
            : "Declara `variable \"buckets\"` con `type = map(object({ versioning = bool }))`.";
        },
      },
      {
        name: "bloqueo de acceso público completo",
        test: ({ raw }) => {
          const b = findBlocks(src(raw), "resource", ["aws_s3_bucket_public_access_block", null])[0];
          if (!b) return "Falta `aws_s3_bucket_public_access_block`.";
          if (!/^aws_s3_bucket\.this\b/.test(attr(b.body, "for_each") ?? "")) return "Itera el bloqueo de acceso público con `for_each = aws_s3_bucket.this`.";
          const flags = ["block_public_acls", "block_public_policy", "ignore_public_acls", "restrict_public_buckets"];
          const off = flags.filter((f) => !isTrue(attr(b.body, f)));
          return off.length ? `Pon en true: ${off.join(", ")}.` : true;
        },
      },
      {
        name: "cifrado con KMS",
        test: ({ raw }) => {
          const e = findBlocks(src(raw), "resource", ["aws_s3_bucket_server_side_encryption_configuration", null])[0];
          if (!e) return "Falta `aws_s3_bucket_server_side_encryption_configuration`.";
          if (!attr(e.body, "for_each")) return "El cifrado también debe usar `for_each`.";
          return unquote(attr(e.body, "sse_algorithm")) === "aws:kms" ? true : "Usa `sse_algorithm = \"aws:kms\"`.";
        },
      },
      {
        name: "versionado filtrado con for ... if",
        test: ({ raw }) => {
          const v = findBlocks(src(raw), "resource", ["aws_s3_bucket_versioning", null])[0];
          if (!v) return "Falta `aws_s3_bucket_versioning`.";
          const fe = attr(v.body, "for_each") ?? "";
          if (!/\{\s*for\s+\w+\s*,\s*\w+\s+in\s+var\.buckets\s*:.*\bif\b.*versioning/.test(fe)) return "Filtra: `for_each = { for k, v in var.buckets : k => v if v.versioning }`.";
          return /status\s*=\s*"Enabled"/.test(v.body) ? true : "Configura `status = \"Enabled\"` en el versionado.";
        },
      },
      {
        name: "tags y output con expresión for",
        test: ({ raw }) => {
          const s = src(raw);
          const b = findBlocks(s, "resource", ["aws_s3_bucket", "this"])[0];
          if (!b || !/\btags\s*=/.test(b.body)) return "Añade `tags` al bucket.";
          const o = findBlocks(s, "output", ["bucket_arns"])[0];
          return o && /\{\s*for\s+.*aws_s3_bucket\.this.*=>.*\.arn/.test(attr(o.body, "value") ?? "")
            ? true
            : "Define `output \"bucket_arns\"` con `{ for k, b in aws_s3_bucket.this : k => b.arn }`.";
        },
      },
    ],
  },

  // 5 ─────────────────────────────────────────────────────────────
  {
    id: "terraform-pruebas-con-terraform-test",
    skillId: "terraform",
    kind: "config",
    language: "hcl",
    title: "Escribe pruebas con terraform test",
    difficulty: 3,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Tienes un módulo `secure-bucket` con una variable `name` validada (minúsculas, números y guiones), un `aws_s3_bucket_public_access_block.this` y un `aws_s3_bucket_versioning.this`. Escribe el archivo `tests/secure_bucket.tftest.hcl` para que corra en CI **sin credenciales**.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "Un `mock_provider \"aws\"` para no necesitar credenciales.",
          "Un bloque `variables` global con un `name` válido.",
          "Al menos 3 bloques `run`, todos con `command = plan`.",
          "Un run que verifique con `assert` que `aws_s3_bucket_public_access_block.this.block_public_acls` es `true`.",
          "Un run que verifique que el versionado está en `\"Enabled\"`.",
          "Un run negativo que sobrescriba `name` con un valor inválido y use `expect_failures = [var.name]`.",
          "Cada `assert` con `condition` y `error_message`.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Con `command = plan` las pruebas son rápidas y no crean recursos; reserva `command = apply` para pruebas de integración en una cuenta aislada.",
      },
    ],
    hints: [
      "El acceso a bloques anidados de lista se hace con índice: `versioning_configuration[0].status`.",
      "Un `run` puede tener su propio bloque `variables` que sobrescribe el global.",
    ],
    starterCode: `run "crea_bucket" {
  command = apply
}
`,
    solution: `mock_provider "aws" {}

variables {
  name = "forja-test-bucket"
}

run "bloquea_acceso_publico" {
  command = plan

  assert {
    condition     = aws_s3_bucket_public_access_block.this.block_public_acls == true
    error_message = "El bucket debe bloquear ACLs públicas."
  }

  assert {
    condition     = aws_s3_bucket_public_access_block.this.restrict_public_buckets == true
    error_message = "El bucket debe restringir el acceso público."
  }
}

run "versionado_activo" {
  command = plan

  assert {
    condition     = aws_s3_bucket_versioning.this.versioning_configuration[0].status == "Enabled"
    error_message = "El versionado debe estar habilitado."
  }
}

run "rechaza_nombre_invalido" {
  command = plan

  variables {
    name = "Nombre_Invalido"
  }

  expect_failures = [var.name]
}
`,
    checks: [
      {
        name: "usa mock_provider aws",
        test: ({ raw }) => (findBlocks(src(raw), "mock_provider", ["aws"]).length ? true : "Añade `mock_provider \"aws\" {}` para correr sin credenciales."),
      },
      {
        name: "al menos 3 runs con command = plan",
        test: ({ raw }) => {
          const runs = findBlocks(src(raw), "run");
          if (runs.length < 3) return "Escribe al menos 3 bloques `run`.";
          return runs.every((r) => attr(r.body, "command") === "plan") ? true : "Todos los runs deben usar `command = plan`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "assert sobre el bloqueo de acceso público",
        test: ({ raw }) => {
          const asserts = findBlocks(src(raw), "assert");
          return asserts.some((a) => /aws_s3_bucket_public_access_block\.this\.block_public_acls\s*==\s*true/.test(attr(a.body, "condition") ?? ""))
            ? true
            : "Comprueba `aws_s3_bucket_public_access_block.this.block_public_acls == true`.";
        },
      },
      {
        name: "assert sobre el versionado",
        test: ({ raw }) => {
          const asserts = findBlocks(src(raw), "assert");
          return asserts.some((a) => /aws_s3_bucket_versioning\.this\..*status\s*==\s*"Enabled"/.test(attr(a.body, "condition") ?? ""))
            ? true
            : "Comprueba que `aws_s3_bucket_versioning.this.versioning_configuration[0].status == \"Enabled\"`.";
        },
      },
      {
        name: "todos los assert con error_message",
        test: ({ raw }) => {
          const asserts = findBlocks(src(raw), "assert");
          if (asserts.length < 2) return "Escribe al menos dos bloques `assert`.";
          return asserts.every((a) => attr(a.body, "condition") && unquote(attr(a.body, "error_message")).length > 3)
            ? true
            : "Cada `assert` necesita `condition` y `error_message`.";
        },
      },
      {
        name: "prueba negativa con expect_failures",
        test: ({ raw }) => {
          const runs = findBlocks(src(raw), "run");
          const neg = runs.find((r) => /^\[\s*var\.name\s*\]$/.test(attr(r.body, "expect_failures") ?? ""));
          if (!neg) return "Añade un run con `expect_failures = [var.name]`.";
          const vars = findBlocks(neg.body, "variables")[0];
          const n = unquote(attr(vars?.body, "name"));
          return n && /[^a-z0-9-]/.test(n) ? true : "En el run negativo sobrescribe `name` con un valor inválido (mayúsculas, guiones bajos...).";
        },
      },
      {
        name: "variables globales con nombre válido",
        test: ({ raw }) => {
          const s = src(raw);
          const globals = findBlocks(s, "variables").filter((v) => !findBlocks(s, "run").some((r) => r.body.includes(v.body)));
          const n = unquote(attr(globals[0]?.body, "name"));
          return /^[a-z0-9][a-z0-9-]{2,62}$/.test(n) ? true : "Define un bloque `variables` global con un `name` válido (minúsculas, números y guiones).";
        },
      },
    ],
  },

  // 6 ─────────────────────────────────────────────────────────────
  {
    id: "terraform-refactor-con-moved-e-import",
    skillId: "terraform",
    kind: "config",
    language: "hcl",
    title: "Refactoriza sin destruir: moved, import y prevent_destroy",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Vas a hacer tres cambios en una configuración que ya está aplicada en producción, y el plan resultante no debe destruir **nada**.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        ordered: true,
        items: [
          "Convierte `aws_iam_user.dev` de `count` a `for_each = toset(var.users)` con `name = each.key`, y añade un bloque `moved` por cada usuario existente: `aws_iam_user.dev[0]` → `aws_iam_user.dev[\"ana\"]`, `[1]` → `[\"beto\"]`, `[2]` → `[\"caro\"]`.",
          "Renombra `aws_instance.web` a `aws_instance.frontend` con su bloque `moved`.",
          "Importa el bucket existente `acme-reports-2019` con un bloque `import` hacia `aws_s3_bucket.reports`, declara ese recurso con `bucket = \"acme-reports-2019\"` y protégelo con `lifecycle { prevent_destroy = true }`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si el orden de los moved no coincide con el de la lista original, renombrarías usuarios en IAM: el índice 0 era \"ana\", el 1 \"beto\" y el 2 \"caro\".",
      },
    ],
    hints: ["Las claves de un `for_each` sobre un set se escriben entre comillas: `aws_iam_user.dev[\"ana\"]`.", "El bloque import lleva `to` (dirección) e `id` (identificador real en AWS)."],
    starterCode: `variable "users" {
  type    = list(string)
  default = ["ana", "beto", "caro"]
}

variable "ami_id" {
  type = string
}

resource "aws_iam_user" "dev" {
  count = length(var.users)
  name  = var.users[count.index]
}

resource "aws_instance" "web" {
  ami           = var.ami_id
  instance_type = "t4g.small"
}

# TODO: importar el bucket existente "acme-reports-2019" como aws_s3_bucket.reports
`,
    solution: `variable "users" {
  type    = list(string)
  default = ["ana", "beto", "caro"]
}

variable "ami_id" {
  type = string
}

resource "aws_iam_user" "dev" {
  for_each = toset(var.users)
  name     = each.key
}

moved {
  from = aws_iam_user.dev[0]
  to   = aws_iam_user.dev["ana"]
}

moved {
  from = aws_iam_user.dev[1]
  to   = aws_iam_user.dev["beto"]
}

moved {
  from = aws_iam_user.dev[2]
  to   = aws_iam_user.dev["caro"]
}

resource "aws_instance" "frontend" {
  ami           = var.ami_id
  instance_type = "t4g.small"
}

moved {
  from = aws_instance.web
  to   = aws_instance.frontend
}

import {
  to = aws_s3_bucket.reports
  id = "acme-reports-2019"
}

resource "aws_s3_bucket" "reports" {
  bucket = "acme-reports-2019"

  lifecycle {
    prevent_destroy = true
  }
}
`,
    checks: [
      {
        name: "aws_iam_user.dev usa for_each",
        test: ({ raw }) => {
          const u = findBlocks(src(raw), "resource", ["aws_iam_user", "dev"])[0];
          if (!u) return "No renombres `aws_iam_user.dev`: solo cambia count por for_each.";
          if (attr(u.body, "count")) return "Quita `count` de `aws_iam_user.dev`.";
          if (!/^toset\s*\(\s*var\.users\s*\)$/.test(attr(u.body, "for_each") ?? "")) return "Usa `for_each = toset(var.users)`.";
          return attr(u.body, "name") === "each.key" ? true : "Usa `name = each.key`.";
        },
      },
      {
        name: "instancia renombrada con moved",
        test: ({ raw }) => {
          const s = src(raw);
          if (!findBlocks(s, "resource", ["aws_instance", "frontend"]).length) return "Renombra el recurso a `aws_instance.frontend`.";
          return findBlocks(s, "moved").some((m) => norm(attr(m.body, "from")) === "aws_instance.web" && norm(attr(m.body, "to")) === "aws_instance.frontend")
            ? true
            : "Añade `moved { from = aws_instance.web  to = aws_instance.frontend }`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "moved de cada índice a su clave correcta",
        test: ({ raw }) => {
          const moves = findBlocks(src(raw), "moved").map((m) => `${norm(attr(m.body, "from"))}->${norm(attr(m.body, "to"))}`);
          const expected = ["ana", "beto", "caro"].map((u, i) => `aws_iam_user.dev[${i}]->aws_iam_user.dev["${u}"]`);
          const missing = expected.filter((e) => !moves.includes(e));
          return missing.length ? `Faltan o son incorrectos estos moved: ${missing.join(", ")}.` : true;
        },
      },
      {
        name: "no queda el recurso antiguo",
        test: ({ raw }) => (findBlocks(src(raw), "resource", ["aws_instance", "web"]).length ? "Elimina `resource \"aws_instance\" \"web\"`: ahora se llama frontend." : true),
      },
      {
        name: "bloque import correcto",
        test: ({ raw }) => {
          const imp = findBlocks(src(raw), "import").find((b) => norm(attr(b.body, "to")) === "aws_s3_bucket.reports");
          if (!imp) return "Añade `import { to = aws_s3_bucket.reports  id = \"acme-reports-2019\" }`.";
          return unquote(attr(imp.body, "id")) === "acme-reports-2019" ? true : "El `id` del import debe ser `\"acme-reports-2019\"`.";
        },
      },
      {
        name: "bucket importado declarado y protegido",
        test: ({ raw }) => {
          const b = findBlocks(src(raw), "resource", ["aws_s3_bucket", "reports"])[0];
          if (!b) return "Declara `resource \"aws_s3_bucket\" \"reports\"`.";
          if (unquote(attr(b.body, "bucket")) !== "acme-reports-2019") return "El bucket debe llamarse `acme-reports-2019`.";
          const lc = findBlocks(b.body, "lifecycle")[0];
          return lc && isTrue(attr(lc.body, "prevent_destroy")) ? true : "Protege el bucket con `lifecycle { prevent_destroy = true }`.";
        },
      },
      {
        name: "sin count.index restante",
        test: ({ raw }) => (/count\.index/.test(src(raw)) ? "Elimina las referencias a `count.index`." : true),
      },
    ],
  },
];

export default exercises;
