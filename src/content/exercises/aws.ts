import type { Exercise } from "../exercise-types";

/* ───────────── Utilidades defensivas para JSON/YAML de AWS ───────────── */

type Obj = Record<string, unknown>;

const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : v === undefined || v === null ? [] : [v]);
const strs = (v: unknown): string[] => arr(v).filter((x): x is string => typeof x === "string");
const get = (o: unknown, ...path: string[]): unknown => {
  let cur: unknown = o;
  for (const p of path) {
    if (!isObj(cur)) return undefined;
    cur = cur[p];
  }
  return cur;
};

/** Statements de una política IAM (acepta Statement objeto o array). */
const statements = (data: unknown): Obj[] => arr(get(data, "Statement")).filter(isObj);
const actionsOf = (st: Obj) => strs(st.Action).map((a) => a.toLowerCase());
const resourcesOf = (st: Obj) => strs(st.Resource);
const allows = (data: unknown) => statements(data).filter((s) => s.Effect === "Allow");
const denies = (data: unknown) => statements(data).filter((s) => s.Effect === "Deny");

/** ¿Algún statement Allow concede `action` (respetando comodines de AWS) sobre `resource`? */
function wildcardMatch(pattern: string, value: string): boolean {
  const re = new RegExp("^" + pattern.split("*").map((p) => p.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*") + "$", "i");
  return re.test(value);
}
function grants(data: unknown, action: string, resource: string): boolean {
  return allows(data).some(
    (s) => actionsOf(s).some((a) => wildcardMatch(a, action)) && resourcesOf(s).some((r) => wildcardMatch(r, resource)),
  );
}

/** Lee un valor de condición sin importar mayúsculas del operador o de la clave. */
function condValues(st: Obj, op: string, key: string): string[] {
  const cond = st.Condition;
  if (!isObj(cond)) return [];
  const out: string[] = [];
  for (const [o, block] of Object.entries(cond)) {
    if (o.toLowerCase() !== op.toLowerCase() || !isObj(block)) continue;
    for (const [k, v] of Object.entries(block)) if (k.toLowerCase() === key.toLowerCase()) out.push(...arr(v).map((x) => String(x)));
  }
  return out;
}

/** Recursos de una plantilla CloudFormation/SAM con su id lógico. */
const cfnResources = (data: unknown): [string, Obj][] =>
  isObj(get(data, "Resources")) ? Object.entries(get(data, "Resources") as Obj).filter((e): e is [string, Obj] => isObj(e[1])) : [];
const ofType = (data: unknown, type: string) => cfnResources(data).filter(([, r]) => r.Type === type);

/* ─────────────────────────────── Ejercicios ─────────────────────────────── */

const FARGATE_MEM: Record<number, number[]> = (() => {
  const range = (a: number, b: number, step: number) => Array.from({ length: (b - a) / step + 1 }, (_, i) => a + i * step);
  return {
    256: [512, 1024, 2048],
    512: range(1024, 4096, 1024),
    1024: range(2048, 8192, 1024),
    2048: range(4096, 16384, 1024),
    4096: range(8192, 30720, 1024),
    8192: range(16384, 61440, 4096),
    16384: range(32768, 122880, 8192),
  };
})();

const exercises: Exercise[] = [
  // 1 ─────────────────────────────────────────────────────────────
  {
    id: "aws-politica-iam-minimo-privilegio",
    skillId: "aws",
    kind: "config",
    language: "json",
    title: "Política IAM de mínimo privilegio para una Lambda",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "Una función Lambda procesa facturas: lee archivos del prefijo `entrantes/` del bucket `forja-facturas` y guarda un registro en la tabla DynamoDB `facturas` (cuenta `123456789012`, región `us-east-1`). Alguien le dio un rol con permisos totales. Escribe la política de identidad correcta.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "`\"Version\": \"2012-10-17\"` y un array `Statement`.",
          "Permitir `s3:GetObject` solo sobre `arn:aws:s3:::forja-facturas/entrantes/*`.",
          "Permitir `dynamodb:PutItem` solo sobre `arn:aws:dynamodb:us-east-1:123456789012:table/facturas`.",
          "Ninguna acción `*` ni comodín de servicio (`s3:*`, `dynamodb:*`), ningún `Resource: \"*\"` y nada de `NotAction`.",
          "La función no debe poder borrar (`Delete*`) nada.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Los permisos para escribir logs en CloudWatch se suelen añadir con la política administrada `AWSLambdaBasicExecutionRole`; aquí no hace falta incluirlos.",
      },
    ],
    hints: ["Usa un statement por servicio con un `Sid` descriptivo.", "Los ARN de objetos de S3 no llevan región ni cuenta: `arn:aws:s3:::bucket/prefijo/*`."],
    starterCode: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "*",
      "Resource": "*"
    }
  ]
}
`,
    solution: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "LeerFacturasEntrantes",
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": ["arn:aws:s3:::forja-facturas/entrantes/*"]
    },
    {
      "Sid": "RegistrarFactura",
      "Effect": "Allow",
      "Action": ["dynamodb:PutItem"],
      "Resource": ["arn:aws:dynamodb:us-east-1:123456789012:table/facturas"]
    }
  ]
}
`,
    checks: [
      {
        name: "Version y Statement correctos",
        test: ({ data }) => {
          if (get(data, "Version") !== "2012-10-17") return "Usa `\"Version\": \"2012-10-17\"`.";
          return statements(data).length ? true : "Añade al menos un statement en `Statement`.";
        },
      },
      {
        name: "sin acciones ni recursos comodín totales",
        test: ({ data }) => {
          const st = allows(data);
          if (st.some((s) => actionsOf(s).includes("*"))) return "Elimina `\"Action\": \"*\"`.";
          return st.some((s) => resourcesOf(s).includes("*")) ? "Elimina `\"Resource\": \"*\"`: indica ARNs concretos." : true;
        },
      },
    ],
    hiddenChecks: [
      {
        name: "lee solo del prefijo entrantes/",
        test: ({ data }) => {
          if (!grants(data, "s3:GetObject", "arn:aws:s3:::forja-facturas/entrantes/f-001.pdf")) return "Permite `s3:GetObject` sobre `arn:aws:s3:::forja-facturas/entrantes/*`.";
          return grants(data, "s3:GetObject", "arn:aws:s3:::forja-facturas/procesadas/f-001.pdf") ? "La lectura debe limitarse al prefijo `entrantes/`." : true;
        },
      },
      {
        name: "escribe solo en la tabla facturas",
        test: ({ data }) => {
          const t = "arn:aws:dynamodb:us-east-1:123456789012:table/facturas";
          if (!grants(data, "dynamodb:PutItem", t)) return "Permite `dynamodb:PutItem` sobre la tabla `facturas`.";
          return grants(data, "dynamodb:PutItem", "arn:aws:dynamodb:us-east-1:123456789012:table/usuarios") ? "Limita el permiso a la tabla `facturas`." : true;
        },
      },
      {
        name: "sin comodines de servicio ni NotAction",
        test: ({ data }) => {
          const st = allows(data);
          if (st.some((s) => "NotAction" in s || "NotResource" in s)) return "No uses `NotAction` ni `NotResource` en statements Allow.";
          const wild = st.flatMap(actionsOf).filter((a) => /^[a-z0-9-]+:\*$/.test(a));
          return wild.length ? `Sustituye ${wild.join(", ")} por acciones concretas.` : true;
        },
      },
      {
        name: "no puede borrar",
        test: ({ data }) => {
          const del = ["s3:DeleteObject", "dynamodb:DeleteItem", "dynamodb:DeleteTable", "s3:DeleteBucket"];
          const bad = del.filter((a) => allows(data).some((s) => actionsOf(s).some((x) => wildcardMatch(x, a))));
          return bad.length ? `La función no debe poder ejecutar: ${bad.join(", ")}.` : true;
        },
      },
      {
        name: "sin acciones de más",
        test: ({ data }) => {
          const extra = allows(data)
            .flatMap(actionsOf)
            .filter((a) => !["s3:getobject", "dynamodb:putitem"].includes(a));
          return extra.length ? `Quita las acciones innecesarias: ${extra.join(", ")}.` : true;
        },
      },
    ],
  },

  // 2 ─────────────────────────────────────────────────────────────
  {
    id: "aws-politica-de-bucket-segura",
    skillId: "aws",
    kind: "config",
    language: "json",
    title: "Política de bucket S3: TLS obligatorio y cifrado KMS",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "El bucket `forja-docs` guarda documentos de clientes. La política actual lo hace público. Reescribe la **política de bucket** para que:",
      },
      {
        type: "list",
        items: [
          "Deniegue **cualquier** acción `s3:*` a cualquier principal (`\"Principal\": \"*\"`) cuando `aws:SecureTransport` sea `\"false\"`, tanto sobre el bucket (`arn:aws:s3:::forja-docs`) como sobre sus objetos (`arn:aws:s3:::forja-docs/*`).",
          "Deniegue `s3:PutObject` si la cabecera `s3:x-amz-server-side-encryption` no es `\"aws:kms\"` (operador `StringNotEquals`).",
          "Permita `s3:GetObject` y `s3:PutObject` sobre los objetos **solo** al rol `arn:aws:iam::123456789012:role/docs-api`.",
          "No contenga ningún `Allow` con principal público.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "`Principal: \"*\"` está bien en un **Deny** (aplica a todos); en un **Allow** sin condiciones, hace el bucket público.",
      },
    ],
    hints: ["Las condiciones booleanas usan el operador `Bool`: `{ \"Bool\": { \"aws:SecureTransport\": \"false\" } }`.", "Puedes tener tres statements: DenegarSinTLS, DenegarSinKMS y AccesoApp."],
    starterCode: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "Publico",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::forja-docs/*"
    }
  ]
}
`,
    solution: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "DenegarSinTLS",
      "Effect": "Deny",
      "Principal": "*",
      "Action": "s3:*",
      "Resource": ["arn:aws:s3:::forja-docs", "arn:aws:s3:::forja-docs/*"],
      "Condition": { "Bool": { "aws:SecureTransport": "false" } }
    },
    {
      "Sid": "DenegarSubidasSinKMS",
      "Effect": "Deny",
      "Principal": "*",
      "Action": "s3:PutObject",
      "Resource": "arn:aws:s3:::forja-docs/*",
      "Condition": { "StringNotEquals": { "s3:x-amz-server-side-encryption": "aws:kms" } }
    },
    {
      "Sid": "AccesoDesdeLaApp",
      "Effect": "Allow",
      "Principal": { "AWS": "arn:aws:iam::123456789012:role/docs-api" },
      "Action": ["s3:GetObject", "s3:PutObject"],
      "Resource": "arn:aws:s3:::forja-docs/*"
    }
  ]
}
`,
    checks: [
      {
        name: "deniega tráfico sin TLS",
        test: ({ data }) =>
          denies(data).some((s) => condValues(s, "Bool", "aws:SecureTransport").includes("false"))
            ? true
            : "Añade un Deny con `\"Condition\": { \"Bool\": { \"aws:SecureTransport\": \"false\" } }`.",
      },
      {
        name: "sin Allow público",
        test: ({ data }) => {
          const pub = allows(data).filter((s) => s.Principal === "*" || strs(get(s, "Principal", "AWS")).includes("*"));
          return pub.length ? "Ningún statement Allow puede tener `Principal: \"*\"`." : true;
        },
      },
    ],
    hiddenChecks: [
      {
        name: "el Deny de TLS cubre bucket y objetos con s3:*",
        test: ({ data }) => {
          const st = denies(data).find((s) => condValues(s, "Bool", "aws:SecureTransport").includes("false"));
          if (!st) return "Falta el Deny de TLS.";
          if (st.Principal !== "*" && !strs(get(st, "Principal", "AWS")).includes("*")) return "El Deny de TLS debe aplicar a `\"Principal\": \"*\"`.";
          if (!actionsOf(st).includes("s3:*")) return "El Deny de TLS debe cubrir `\"Action\": \"s3:*\"`.";
          const r = resourcesOf(st);
          return r.includes("arn:aws:s3:::forja-docs") && r.includes("arn:aws:s3:::forja-docs/*")
            ? true
            : "Incluye `arn:aws:s3:::forja-docs` y `arn:aws:s3:::forja-docs/*` en el Deny de TLS.";
        },
      },
      {
        name: "exige cifrado KMS en las subidas",
        test: ({ data }) =>
          denies(data).some(
            (s) =>
              actionsOf(s).some((a) => wildcardMatch(a, "s3:PutObject")) &&
              condValues(s, "StringNotEquals", "s3:x-amz-server-side-encryption").includes("aws:kms"),
          )
            ? true
            : "Deniega `s3:PutObject` con `StringNotEquals` sobre `s3:x-amz-server-side-encryption` = `aws:kms`.",
      },
      {
        name: "acceso solo para el rol docs-api",
        test: ({ data }) => {
          const role = "arn:aws:iam::123456789012:role/docs-api";
          const st = allows(data);
          if (!st.length) return "Falta el statement Allow para la aplicación.";
          const others = st.filter((s) => strs(get(s, "Principal", "AWS")).some((p) => p !== role) || !strs(get(s, "Principal", "AWS")).length);
          if (others.length) return `Los Allow solo deben tener como principal \`${role}\`.`;
          const acts = st.flatMap(actionsOf);
          return acts.includes("s3:getobject") && acts.includes("s3:putobject") ? true : "Permite `s3:GetObject` y `s3:PutObject` al rol docs-api.";
        },
      },
      {
        name: "Allow limitado a objetos y acciones concretas",
        test: ({ data }) => {
          const st = allows(data);
          if (st.some((s) => actionsOf(s).some((a) => a.includes("*")))) return "No uses comodines en las acciones del Allow.";
          return st.every((s) => resourcesOf(s).length && resourcesOf(s).every((r) => r === "arn:aws:s3:::forja-docs/*"))
            ? true
            : "El Allow debe aplicar solo a `arn:aws:s3:::forja-docs/*`.";
        },
      },
      {
        name: "Version correcta",
        test: ({ data }) => (get(data, "Version") === "2012-10-17" ? true : "Usa `\"Version\": \"2012-10-17\"`."),
      },
    ],
  },

  // 3 ─────────────────────────────────────────────────────────────
  {
    id: "aws-task-definition-fargate-segura",
    skillId: "aws",
    kind: "config",
    language: "json",
    title: "Task definition de ECS en Fargate lista para producción",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Convierte esta task definition de pruebas en una apta para producción en **Fargate**. La app escucha en el puerto 8080 y necesita la contraseña de la base de datos.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "`requiresCompatibilities: [\"FARGATE\"]`, `networkMode: \"awsvpc\"` y una combinación válida de `cpu`/`memory` para Fargate (p.ej. `\"512\"`/`\"1024\"`).",
          "`executionRoleArn` y `taskRoleArn` definidos y **distintos**.",
          "Imagen con etiqueta fija (no `latest` ni sin etiqueta) o con digest `@sha256:`.",
          "Contraseña en `secrets` (Secrets Manager o Parameter Store), nunca en `environment`: ninguna variable de entorno con nombre que contenga PASSWORD, SECRET, TOKEN o KEY.",
          "Logs con `logDriver: \"awslogs\"` y su grupo.",
          "Contenedor endurecido: `readonlyRootFilesystem: true`, `user` distinto de root/0, y un `healthCheck`.",
        ],
      },
      { type: "callout", tone: "tip", text: "El execution role descarga la imagen, lee secretos y escribe logs; el task role es el que usa tu código para llamar a AWS." },
    ],
    hints: ["Combinaciones Fargate: 256 CPU → 512/1024/2048 MB; 512 → 1024–4096; 1024 → 2048–8192 (en pasos de 1024).", "Un secreto se declara como `{ \"name\": \"DB_PASSWORD\", \"valueFrom\": \"arn:aws:secretsmanager:...\" }`."],
    starterCode: `{
  "family": "api",
  "networkMode": "bridge",
  "cpu": "300",
  "memory": "1024",
  "containerDefinitions": [
    {
      "name": "api",
      "image": "123456789012.dkr.ecr.us-east-1.amazonaws.com/api:latest",
      "portMappings": [{ "containerPort": 8080 }],
      "environment": [
        { "name": "NODE_ENV", "value": "production" },
        { "name": "DB_PASSWORD", "value": "supersecreta" }
      ]
    }
  ]
}
`,
    solution: `{
  "family": "api",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512",
  "memory": "1024",
  "runtimePlatform": { "cpuArchitecture": "ARM64", "operatingSystemFamily": "LINUX" },
  "executionRoleArn": "arn:aws:iam::123456789012:role/api-execution",
  "taskRoleArn": "arn:aws:iam::123456789012:role/api-task",
  "containerDefinitions": [
    {
      "name": "api",
      "image": "123456789012.dkr.ecr.us-east-1.amazonaws.com/api:1.4.2",
      "essential": true,
      "readonlyRootFilesystem": true,
      "user": "1000",
      "portMappings": [{ "containerPort": 8080, "protocol": "tcp" }],
      "environment": [{ "name": "NODE_ENV", "value": "production" }],
      "secrets": [
        { "name": "DB_PASSWORD", "valueFrom": "arn:aws:secretsmanager:us-east-1:123456789012:secret:prod/api/db-AbCdEf" }
      ],
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/api",
          "awslogs-region": "us-east-1",
          "awslogs-stream-prefix": "api"
        }
      },
      "healthCheck": {
        "command": ["CMD-SHELL", "wget -qO- http://localhost:8080/health || exit 1"],
        "interval": 30,
        "timeout": 5,
        "retries": 3
      }
    }
  ]
}
`,
    checks: [
      {
        name: "Fargate con awsvpc",
        test: ({ data }) => {
          if (!strs(get(data, "requiresCompatibilities")).includes("FARGATE")) return "Añade `\"requiresCompatibilities\": [\"FARGATE\"]`.";
          return get(data, "networkMode") === "awsvpc" ? true : "Fargate exige `\"networkMode\": \"awsvpc\"`.";
        },
      },
      {
        name: "sin secretos en environment",
        test: ({ data }) => {
          const bad = arr(get(data, "containerDefinitions"))
            .flatMap((c) => arr(get(c, "environment")))
            .map((e) => String(get(e, "name") ?? ""))
            .filter((n) => /PASSWORD|SECRET|TOKEN|KEY/i.test(n));
          return bad.length ? `Mueve a \`secrets\`: ${bad.join(", ")}.` : true;
        },
      },
    ],
    hiddenChecks: [
      {
        name: "combinación cpu/memory válida en Fargate",
        test: ({ data }) => {
          const cpu = Number(get(data, "cpu"));
          const mem = Number(get(data, "memory"));
          const ok = FARGATE_MEM[cpu];
          if (!ok) return "`cpu` debe ser 256, 512, 1024, 2048, 4096, 8192 o 16384 (como string).";
          return ok.includes(mem) ? true : `Con cpu ${cpu}, memory debe ser uno de: ${ok.slice(0, 6).join(", ")}${ok.length > 6 ? "…" : ""}.`;
        },
      },
      {
        name: "roles de ejecución y de tarea separados",
        test: ({ data }) => {
          const e = get(data, "executionRoleArn");
          const t = get(data, "taskRoleArn");
          if (typeof e !== "string" || !e.startsWith("arn:aws:iam::")) return "Define `executionRoleArn` con el ARN de un rol.";
          if (typeof t !== "string" || !t.startsWith("arn:aws:iam::")) return "Define `taskRoleArn` con el ARN de un rol.";
          return e !== t ? true : "Usa roles distintos para ejecución y para la tarea.";
        },
      },
      {
        name: "imagen con versión fija",
        test: ({ data }) => {
          const imgs = arr(get(data, "containerDefinitions")).map((c) => String(get(c, "image") ?? ""));
          if (!imgs.length) return "Falta `containerDefinitions`.";
          const bad = imgs.filter((i) => !/@sha256:[0-9a-f]{64}$/.test(i) && (!/:[^/:]+$/.test(i) || /:latest$/.test(i)));
          return bad.length ? "Usa una etiqueta fija (p.ej. `:1.4.2`) o un digest, nunca `latest`." : true;
        },
      },
      {
        name: "secreto desde Secrets Manager o SSM",
        test: ({ data }) => {
          const secrets = arr(get(data, "containerDefinitions")).flatMap((c) => arr(get(c, "secrets")));
          const db = secrets.find((s) => get(s, "name") === "DB_PASSWORD");
          return db && /^arn:aws:(secretsmanager|ssm):/.test(String(get(db, "valueFrom") ?? ""))
            ? true
            : "Declara `DB_PASSWORD` en `secrets` con `valueFrom` apuntando a Secrets Manager o Parameter Store.";
        },
      },
      {
        name: "logs con awslogs",
        test: ({ data }) => {
          const cs = arr(get(data, "containerDefinitions"));
          return cs.length && cs.every((c) => get(c, "logConfiguration", "logDriver") === "awslogs" && get(c, "logConfiguration", "options", "awslogs-group"))
            ? true
            : "Configura `logConfiguration` con `awslogs` y `awslogs-group`.";
        },
      },
      {
        name: "contenedor endurecido",
        test: ({ data }) => {
          const cs = arr(get(data, "containerDefinitions"));
          if (!cs.length) return "Falta `containerDefinitions`.";
          for (const c of cs) {
            if (get(c, "readonlyRootFilesystem") !== true) return "Activa `readonlyRootFilesystem: true`.";
            const u = String(get(c, "user") ?? "");
            if (!u || /^(root|0)(:|$)/.test(u)) return "Define `user` con un usuario no root (p.ej. `\"1000\"`).";
            if (!arr(get(c, "healthCheck", "command")).length) return "Añade un `healthCheck` con `command`.";
          }
          return true;
        },
      },
    ],
  },

  // 4 ─────────────────────────────────────────────────────────────
  {
    id: "aws-cloudformation-bucket-seguro",
    skillId: "aws",
    kind: "config",
    language: "yaml",
    title: "Plantilla CloudFormation de un bucket S3 seguro",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Escribe una plantilla de CloudFormation que cree el bucket de documentos con todos los controles de seguridad, y su política de bucket.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "`AWSTemplateFormatVersion: \"2010-09-09\"` y un recurso `AWS::S3::Bucket` con `DeletionPolicy: Retain` y `UpdateReplacePolicy: Retain`.",
          "Cifrado con `BucketEncryption` y `SSEAlgorithm: aws:kms` (con `BucketKeyEnabled: true`).",
          "`PublicAccessBlockConfiguration` con los cuatro flags en `true`.",
          "`VersioningConfiguration` con `Status: Enabled`.",
          "`OwnershipControls` con `ObjectOwnership: BucketOwnerEnforced` (sin ACLs).",
          "Un recurso `AWS::S3::BucketPolicy` que referencie el bucket y deniegue tráfico sin TLS (`aws:SecureTransport: false`).",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Puedes usar la forma corta (`!Ref`, `!GetAtt`, `!Sub`) o la larga (`Ref:`, `Fn::GetAtt:`, `Fn::Sub:`) de las funciones intrínsecas.",
      },
    ],
    hints: ["Los flags son BlockPublicAcls, BlockPublicPolicy, IgnorePublicAcls y RestrictPublicBuckets.", "En la política, el ARN de objetos puede construirse con `!Sub \"${DocsBucket.Arn}/*\"`."],
    starterCode: `AWSTemplateFormatVersion: "2010-09-09"
Resources:
  DocsBucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: forja-docs
`,
    solution: `AWSTemplateFormatVersion: "2010-09-09"
Description: Bucket de documentos con cifrado, versionado y sin acceso público

Resources:
  DocsBucket:
    Type: AWS::S3::Bucket
    DeletionPolicy: Retain
    UpdateReplacePolicy: Retain
    Properties:
      BucketName: forja-docs
      BucketEncryption:
        ServerSideEncryptionConfiguration:
          - ServerSideEncryptionByDefault:
              SSEAlgorithm: aws:kms
            BucketKeyEnabled: true
      PublicAccessBlockConfiguration:
        BlockPublicAcls: true
        BlockPublicPolicy: true
        IgnorePublicAcls: true
        RestrictPublicBuckets: true
      VersioningConfiguration:
        Status: Enabled
      OwnershipControls:
        Rules:
          - ObjectOwnership: BucketOwnerEnforced
      Tags:
        - Key: Environment
          Value: prod

  DocsBucketPolicy:
    Type: AWS::S3::BucketPolicy
    Properties:
      Bucket: !Ref DocsBucket
      PolicyDocument:
        Version: "2012-10-17"
        Statement:
          - Sid: DenegarSinTLS
            Effect: Deny
            Principal: "*"
            Action: "s3:*"
            Resource:
              - !GetAtt DocsBucket.Arn
              - !Sub "\${DocsBucket.Arn}/*"
            Condition:
              Bool:
                aws:SecureTransport: "false"

Outputs:
  BucketArn:
    Value: !GetAtt DocsBucket.Arn
`,
    checks: [
      {
        name: "bucket con cifrado KMS",
        test: ({ data }) => {
          const b = ofType(data, "AWS::S3::Bucket")[0]?.[1];
          if (!b) return "Declara un recurso `Type: AWS::S3::Bucket`.";
          const rules = arr(get(b, "Properties", "BucketEncryption", "ServerSideEncryptionConfiguration"));
          return rules.some((r) => get(r, "ServerSideEncryptionByDefault", "SSEAlgorithm") === "aws:kms")
            ? true
            : "Configura `BucketEncryption` con `SSEAlgorithm: aws:kms`.";
        },
      },
      {
        name: "acceso público bloqueado",
        test: ({ data }) => {
          const b = ofType(data, "AWS::S3::Bucket")[0]?.[1];
          const pab = get(b, "Properties", "PublicAccessBlockConfiguration");
          const flags = ["BlockPublicAcls", "BlockPublicPolicy", "IgnorePublicAcls", "RestrictPublicBuckets"];
          const off = flags.filter((f) => get(pab, f) !== true);
          return off.length ? `Pon en true: ${off.join(", ")}.` : true;
        },
      },
    ],
    hiddenChecks: [
      {
        name: "versión de plantilla y políticas de retención",
        test: ({ data }) => {
          if (String(get(data, "AWSTemplateFormatVersion")) !== "2010-09-09") return "Añade `AWSTemplateFormatVersion: \"2010-09-09\"`.";
          const b = ofType(data, "AWS::S3::Bucket")[0]?.[1];
          return get(b, "DeletionPolicy") === "Retain" && get(b, "UpdateReplacePolicy") === "Retain"
            ? true
            : "Añade `DeletionPolicy: Retain` y `UpdateReplacePolicy: Retain` al bucket para no perder datos.";
        },
      },
      {
        name: "versionado y sin ACLs",
        test: ({ data }) => {
          const b = ofType(data, "AWS::S3::Bucket")[0]?.[1];
          if (get(b, "Properties", "VersioningConfiguration", "Status") !== "Enabled") return "Activa `VersioningConfiguration: { Status: Enabled }`.";
          const rules = arr(get(b, "Properties", "OwnershipControls", "Rules"));
          return rules.some((r) => get(r, "ObjectOwnership") === "BucketOwnerEnforced") ? true : "Añade `OwnershipControls` con `ObjectOwnership: BucketOwnerEnforced`.";
        },
      },
      {
        name: "bucket key activada",
        test: ({ data }) => {
          const b = ofType(data, "AWS::S3::Bucket")[0]?.[1];
          const rules = arr(get(b, "Properties", "BucketEncryption", "ServerSideEncryptionConfiguration"));
          return rules.some((r) => get(r, "BucketKeyEnabled") === true) ? true : "Activa `BucketKeyEnabled: true` para reducir llamadas (y costo) a KMS.";
        },
      },
      {
        name: "política de bucket referencia el bucket",
        test: ({ data }) => {
          const [id] = ofType(data, "AWS::S3::Bucket")[0] ?? [];
          const p = ofType(data, "AWS::S3::BucketPolicy")[0]?.[1];
          if (!p) return "Declara un recurso `AWS::S3::BucketPolicy`.";
          const ref = get(p, "Properties", "Bucket");
          return ref === id || get(ref, "Ref") === id ? true : "La política debe usar `Bucket: !Ref <IdDelBucket>`.";
        },
      },
      {
        name: "política deniega tráfico sin TLS",
        test: ({ data }) => {
          const p = ofType(data, "AWS::S3::BucketPolicy")[0]?.[1];
          const doc = get(p, "Properties", "PolicyDocument");
          const ok = denies(doc).some((s) => condValues(s, "Bool", "aws:SecureTransport").includes("false") && arr(s.Resource).length >= 2);
          return ok ? true : "Añade un Deny con `aws:SecureTransport: \"false\"` sobre el bucket y sus objetos.";
        },
      },
    ],
  },

  // 5 ─────────────────────────────────────────────────────────────
  {
    id: "aws-sam-lambda-con-cola-y-dlq",
    skillId: "aws",
    kind: "config",
    language: "yaml",
    title: "Plantilla SAM: Lambda consumidora de SQS con DLQ",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Escribe una plantilla de **AWS SAM** para un consumidor de pedidos: una cola SQS, su dead-letter queue y una función Lambda que guarda pedidos en la tabla DynamoDB `pedidos`.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "`Transform: AWS::Serverless-2016-10-31`.",
          "Función `AWS::Serverless::Function` con runtime vigente (`nodejs22.x`, `nodejs24.x`, `python3.12`, `python3.13`, `java21`), `Architectures: [arm64]`, `Timeout` de 30 segundos o menos y `Tracing: Active`.",
          "Evento de tipo `SQS` sobre la cola con `FunctionResponseTypes: [ReportBatchItemFailures]`.",
          "Cola principal `AWS::SQS::Queue` cifrada (`SqsManagedSseEnabled: true` o `KmsMasterKeyId`), con `VisibilityTimeout` de al menos 6 veces el `Timeout` de la función y `RedrivePolicy` hacia la DLQ con `maxReceiveCount` entre 1 y 10.",
          "Permisos con la plantilla de política SAM `DynamoDBCrudPolicy` o `DynamoDBWritePolicy` con `TableName: pedidos`; nada de políticas administradas `FullAccess` ni statements con `Action` `*`.",
          "`ReservedConcurrentExecutions` definido para no saturar la base de datos.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si el visibility timeout es menor que la duración de la función, SQS volverá a entregar mensajes que aún se están procesando y tendrás duplicados.",
      },
    ],
    hints: [
      "La DLQ se referencia con `deadLetterTargetArn: !GetAtt OrdersDLQ.Arn` dentro de `RedrivePolicy`.",
      "El evento SQS va en `Events: { Cola: { Type: SQS, Properties: { Queue: !GetAtt OrdersQueue.Arn, ... } } }`.",
    ],
    starterCode: `AWSTemplateFormatVersion: "2010-09-09"
Transform: AWS::Serverless-2016-10-31
Resources:
  OrdersFunction:
    Type: AWS::Serverless::Function
    Properties:
      Runtime: nodejs16.x
      Handler: index.handler
      CodeUri: src/
      Timeout: 900
      Policies:
        - AmazonDynamoDBFullAccess
  OrdersQueue:
    Type: AWS::SQS::Queue
`,
    solution: `AWSTemplateFormatVersion: "2010-09-09"
Transform: AWS::Serverless-2016-10-31
Description: Consumidor de pedidos con SQS, DLQ y DynamoDB

Resources:
  OrdersDLQ:
    Type: AWS::SQS::Queue
    Properties:
      SqsManagedSseEnabled: true
      MessageRetentionPeriod: 1209600

  OrdersQueue:
    Type: AWS::SQS::Queue
    Properties:
      SqsManagedSseEnabled: true
      VisibilityTimeout: 180
      RedrivePolicy:
        deadLetterTargetArn: !GetAtt OrdersDLQ.Arn
        maxReceiveCount: 5

  OrdersFunction:
    Type: AWS::Serverless::Function
    Properties:
      Runtime: nodejs22.x
      Architectures:
        - arm64
      Handler: index.handler
      CodeUri: src/
      MemorySize: 512
      Timeout: 30
      Tracing: Active
      ReservedConcurrentExecutions: 20
      Environment:
        Variables:
          TABLE_NAME: pedidos
      Policies:
        - DynamoDBWritePolicy:
            TableName: pedidos
      Events:
        Cola:
          Type: SQS
          Properties:
            Queue: !GetAtt OrdersQueue.Arn
            BatchSize: 10
            FunctionResponseTypes:
              - ReportBatchItemFailures
`,
    checks: [
      {
        name: "transform SAM y runtime vigente",
        test: ({ data }) => {
          if (!strs(get(data, "Transform")).includes("AWS::Serverless-2016-10-31")) return "Añade `Transform: AWS::Serverless-2016-10-31`.";
          const f = ofType(data, "AWS::Serverless::Function")[0]?.[1];
          if (!f) return "Declara una `AWS::Serverless::Function`.";
          const rt = String(get(f, "Properties", "Runtime") ?? get(data, "Globals", "Function", "Runtime") ?? "");
          return /^(nodejs2[24]\.x|python3\.1[23]|java21)$/.test(rt) ? true : "Usa un runtime vigente, p.ej. `nodejs22.x` o `python3.13`.";
        },
      },
      {
        name: "evento SQS con fallos parciales de lote",
        test: ({ data }) => {
          const f = ofType(data, "AWS::Serverless::Function")[0]?.[1];
          const events = Object.values((get(f, "Properties", "Events") as Obj) ?? {});
          const sqs = events.find((e) => get(e, "Type") === "SQS");
          if (!sqs) return "Añade un evento `Type: SQS` a la función.";
          return strs(get(sqs, "Properties", "FunctionResponseTypes")).includes("ReportBatchItemFailures")
            ? true
            : "Añade `FunctionResponseTypes: [ReportBatchItemFailures]` al evento SQS.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "arm64, timeout corto y trazas",
        test: ({ data }) => {
          const f = ofType(data, "AWS::Serverless::Function")[0]?.[1];
          const p = (get(f, "Properties") as Obj) ?? {};
          const g = (get(data, "Globals", "Function") as Obj) ?? {};
          if (!strs(p.Architectures ?? g.Architectures).includes("arm64")) return "Usa `Architectures: [arm64]`.";
          const t = Number(p.Timeout ?? g.Timeout ?? 3);
          if (!(t > 0 && t <= 30)) return "Pon un `Timeout` de 30 segundos o menos.";
          return (p.Tracing ?? g.Tracing) === "Active" ? true : "Activa `Tracing: Active` para X-Ray.";
        },
      },
      {
        name: "cola con DLQ y maxReceiveCount razonable",
        test: ({ data }) => {
          const queues = ofType(data, "AWS::SQS::Queue");
          const main = queues.find(([, q]) => get(q, "Properties", "RedrivePolicy"));
          if (!main) return "Configura `RedrivePolicy` en la cola principal.";
          const rp = get(main[1], "Properties", "RedrivePolicy");
          const n = Number(get(rp, "maxReceiveCount"));
          if (!(n >= 1 && n <= 10)) return "`maxReceiveCount` debe estar entre 1 y 10.";
          const target = get(rp, "deadLetterTargetArn");
          const tid = typeof target === "string" ? target.split(".")[0] : String((get(target, "Fn::GetAtt") as unknown[] | undefined)?.[0] ?? "");
          return queues.some(([id]) => id === tid && id !== main[0]) ? true : "`deadLetterTargetArn` debe apuntar al ARN de otra cola (la DLQ) de la plantilla.";
        },
      },
      {
        name: "visibility timeout ≥ 6 × timeout",
        test: ({ data }) => {
          const f = ofType(data, "AWS::Serverless::Function")[0]?.[1];
          const t = Number(get(f, "Properties", "Timeout") ?? get(data, "Globals", "Function", "Timeout") ?? 3);
          const main = ofType(data, "AWS::SQS::Queue").find(([, q]) => get(q, "Properties", "RedrivePolicy"));
          const vt = Number(get(main?.[1], "Properties", "VisibilityTimeout") ?? 30);
          return vt >= 6 * t ? true : `Con Timeout ${t}, VisibilityTimeout debe ser al menos ${6 * t}.`;
        },
      },
      {
        name: "colas cifradas",
        test: ({ data }) => {
          const queues = ofType(data, "AWS::SQS::Queue");
          if (queues.length < 2) return "Declara la cola principal y la DLQ.";
          const bad = queues.filter(([, q]) => get(q, "Properties", "SqsManagedSseEnabled") !== true && !get(q, "Properties", "KmsMasterKeyId")).map(([id]) => id);
          return bad.length ? `Cifra estas colas: ${bad.join(", ")}.` : true;
        },
      },
      {
        name: "permisos mínimos sobre la tabla",
        test: ({ data }) => {
          const f = ofType(data, "AWS::Serverless::Function")[0]?.[1];
          const pols = arr(get(f, "Properties", "Policies"));
          if (pols.some((p) => typeof p === "string" && /FullAccess|AdministratorAccess|PowerUser/i.test(p))) return "Elimina las políticas administradas de acceso total.";
          const stmts = pols.flatMap((p) => statements(p));
          if (stmts.some((s) => actionsOf(s).some((a) => a === "*" || a.endsWith(":*")))) return "No uses comodines en las acciones.";
          const tpl = pols.find((p) => isObj(p) && (get(p, "DynamoDBWritePolicy", "TableName") === "pedidos" || get(p, "DynamoDBCrudPolicy", "TableName") === "pedidos"));
          return tpl ? true : "Usa `DynamoDBWritePolicy` (o `DynamoDBCrudPolicy`) con `TableName: pedidos`.";
        },
      },
      {
        name: "concurrencia reservada",
        test: ({ data }) => {
          const f = ofType(data, "AWS::Serverless::Function")[0]?.[1];
          const n = Number(get(f, "Properties", "ReservedConcurrentExecutions"));
          return n >= 1 ? true : "Define `ReservedConcurrentExecutions` para limitar la concurrencia.";
        },
      },
    ],
  },

  // 6 ─────────────────────────────────────────────────────────────
  {
    id: "aws-politica-de-confianza-oidc",
    skillId: "aws",
    kind: "config",
    language: "json",
    title: "Política de confianza OIDC para GitHub Actions",
    difficulty: 3,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "El pipeline del repositorio `forja/infra` debe desplegar con un rol de IAM usando OIDC, sin claves de acceso. Escribe la **política de confianza** del rol para que solo la rama `main` de ese repositorio pueda asumirlo.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "Un statement `Allow` con `Principal.Federated` = `arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com`.",
          "`Action`: exactamente `sts:AssumeRoleWithWebIdentity`.",
          "Condición `StringEquals` con `token.actions.githubusercontent.com:aud` = `sts.amazonaws.com`.",
          "Condición sobre `token.actions.githubusercontent.com:sub` = `repo:forja/infra:ref:refs/heads/main` (sin comodines).",
          "Ningún principal `AWS: \"*\"` ni acción `sts:*`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Sin la condición `sub`, cualquier repositorio de GitHub del mundo que configure OIDC contra tu cuenta podría asumir el rol.",
      },
    ],
    hints: ["Ambas condiciones pueden ir en el mismo bloque `StringEquals`.", "Las claves de condición incluyen el host del proveedor como prefijo."],
    starterCode: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": { "AWS": "*" },
      "Action": "sts:AssumeRole"
    }
  ]
}
`,
    solution: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "GitHubActionsMain",
      "Effect": "Allow",
      "Principal": {
        "Federated": "arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com"
      },
      "Action": "sts:AssumeRoleWithWebIdentity",
      "Condition": {
        "StringEquals": {
          "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
          "token.actions.githubusercontent.com:sub": "repo:forja/infra:ref:refs/heads/main"
        }
      }
    }
  ]
}
`,
    checks: [
      {
        name: "principal federado de GitHub",
        test: ({ data }) =>
          allows(data).some((s) => strs(get(s, "Principal", "Federated")).includes("arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com"))
            ? true
            : "Usa `\"Principal\": { \"Federated\": \"arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com\" }`.",
      },
      {
        name: "acción AssumeRoleWithWebIdentity",
        test: ({ data }) => {
          const acts = allows(data).flatMap(actionsOf);
          return acts.length === 1 && acts[0] === "sts:assumerolewithwebidentity" ? true : "La única acción debe ser `sts:AssumeRoleWithWebIdentity`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "audiencia restringida",
        test: ({ data }) =>
          allows(data).every((s) => condValues(s, "StringEquals", "token.actions.githubusercontent.com:aud").includes("sts.amazonaws.com")) && allows(data).length > 0
            ? true
            : "Añade `StringEquals` con `token.actions.githubusercontent.com:aud` = `sts.amazonaws.com`.",
      },
      {
        name: "sub limitado a forja/infra en main",
        test: ({ data }) => {
          const st = allows(data);
          if (!st.length) return "Falta el statement Allow.";
          for (const s of st) {
            const subs = [...condValues(s, "StringEquals", "token.actions.githubusercontent.com:sub"), ...condValues(s, "StringLike", "token.actions.githubusercontent.com:sub")];
            if (!subs.length) return "Restringe `token.actions.githubusercontent.com:sub`.";
            if (subs.some((v) => v !== "repo:forja/infra:ref:refs/heads/main")) return "El `sub` debe ser exactamente `repo:forja/infra:ref:refs/heads/main`, sin comodines.";
          }
          return true;
        },
      },
      {
        name: "sin principales ni acciones abiertas",
        test: ({ data }) => {
          const st = statements(data);
          if (st.some((s) => s.Principal === "*" || strs(get(s, "Principal", "AWS")).includes("*"))) return "Elimina el principal `*`.";
          return st.some((s) => actionsOf(s).some((a) => a === "*" || a === "sts:*")) ? "No uses `sts:*` ni `*` en las acciones." : true;
        },
      },
      {
        name: "Version correcta",
        test: ({ data }) => (get(data, "Version") === "2012-10-17" ? true : "Usa `\"Version\": \"2012-10-17\"`."),
      },
    ],
  },
  // 7 ─────────────────────────────────────────────────────────────
  {
    id: "aws-politica-solo-lectura-s3",
    skillId: "aws",
    kind: "config",
    language: "json",
    title: "Política IAM de solo lectura para un bucket",
    difficulty: 1,
    minutes: 8,
    prompt: [
      {
        type: "p",
        text: "Tu app guarda las fotos de sus usuarios en el bucket `fotos-de-mi-app`. Un compañero necesita ver qué fotos hay y descargarlas, pero no debe poder subir, cambiar ni borrar nada. Escribe la política de IAM que le darías, en JSON.",
      },
      { type: "h2", text: "Qué tiene que permitir" },
      {
        type: "list",
        items: [
          "`\"Version\": \"2012-10-17\"` y una lista `Statement` con una o más reglas `\"Effect\": \"Allow\"`.",
          "`s3:ListBucket` (ver la lista de fotos) sobre el bucket mismo: `arn:aws:s3:::fotos-de-mi-app`, sin `/*`.",
          "`s3:GetObject` (descargar una foto) sobre los objetos del bucket: `arn:aws:s3:::fotos-de-mi-app/*`.",
          "Nada más: ninguna otra acción, ningún otro bucket y ningún comodín en las acciones (`*`, `s3:*`, `s3:Get*`).",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Recuerda la lección: listar se aplica al bucket (ARN sin `/*`) y leer se aplica a los objetos (ARN con `/*`). Por eso lo más claro es usar dos reglas, una para cada acción. El único `*` permitido es el `/*` final del ARN de los objetos.",
      },
    ],
    hints: [
      "Escribe dos objetos dentro de `Statement`: uno con `s3:ListBucket` y otro con `s3:GetObject`, cada uno con su `Resource`.",
      "Los ARN de S3 no llevan región ni número de cuenta: por eso aparecen los tres dos puntos seguidos `:::`.",
    ],
    starterCode: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:*",
      "Resource": "*"
    }
  ]
}
`,
    solution: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "VerListaDeFotos",
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::fotos-de-mi-app"
    },
    {
      "Sid": "DescargarFotos",
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::fotos-de-mi-app/*"
    }
  ]
}
`,
    checks: [
      {
        name: "Version y Statement correctos",
        test: ({ data }) => {
          if (!isObj(data)) return "El archivo debe ser un objeto JSON que empiece con `{` y termine con `}`.";
          if (get(data, "Version") !== "2012-10-17") return "Escribe `\"Version\": \"2012-10-17\"` tal cual (no es la fecha de hoy).";
          if (!allows(data).length) return "Agrega en `Statement` al menos una regla con `\"Effect\": \"Allow\"`.";
          return true;
        },
      },
      {
        name: "sin comodines en acciones ni recursos",
        test: ({ data }) => {
          const st = allows(data);
          const wildActions = st.flatMap(actionsOf).filter((a) => a.includes("*"));
          if (wildActions.length) return `Quita los comodines de las acciones (${wildActions.join(", ")}): escribe \`s3:ListBucket\` y \`s3:GetObject\`.`;
          const wildRes = st.flatMap(resourcesOf).filter((r) => r.includes("*") && r !== "arn:aws:s3:::fotos-de-mi-app/*");
          if (wildRes.length) return `Quita los recursos con comodín (${wildRes.join(", ")}): el único \`*\` permitido es el de \`arn:aws:s3:::fotos-de-mi-app/*\`.`;
          return true;
        },
      },
    ],
    hiddenChecks: [
      {
        name: "puede ver la lista de fotos",
        test: ({ data }) => {
          if (grants(data, "s3:ListBucket", "arn:aws:s3:::fotos-de-mi-app")) return true;
          if (grants(data, "s3:ListBucket", "arn:aws:s3:::fotos-de-mi-app/x")) return "`s3:ListBucket` se aplica al bucket mismo: usa `arn:aws:s3:::fotos-de-mi-app`, sin `/*`.";
          return "Permite `s3:ListBucket` sobre `arn:aws:s3:::fotos-de-mi-app`.";
        },
      },
      {
        name: "puede descargar las fotos",
        test: ({ data }) => {
          if (grants(data, "s3:GetObject", "arn:aws:s3:::fotos-de-mi-app/perfiles/ana.jpg")) return true;
          if (grants(data, "s3:GetObject", "arn:aws:s3:::fotos-de-mi-app")) return "`s3:GetObject` se aplica a los objetos: usa `arn:aws:s3:::fotos-de-mi-app/*`, con `/*` al final.";
          return "Permite `s3:GetObject` sobre `arn:aws:s3:::fotos-de-mi-app/*`.";
        },
      },
      {
        name: "nada más que listar y leer ese bucket",
        test: ({ data }) => {
          const st = statements(data);
          if (st.some((s) => "NotAction" in s || "NotResource" in s)) return "No uses `NotAction` ni `NotResource`: escribe las acciones y los recursos permitidos.";
          const extra = allows(data)
            .flatMap(actionsOf)
            .filter((a) => a !== "s3:listbucket" && a !== "s3:getobject");
          if (extra.length) return `Quita las acciones que no hacen falta: ${extra.join(", ")}. El compañero solo debe listar y descargar.`;
          const okRes = ["arn:aws:s3:::fotos-de-mi-app", "arn:aws:s3:::fotos-de-mi-app/*"];
          const otherRes = allows(data)
            .flatMap(resourcesOf)
            .filter((r) => !okRes.includes(r));
          if (otherRes.length) return `Quita los recursos de más: ${otherRes.join(", ")}. Solo debe tener acceso al bucket \`fotos-de-mi-app\`.`;
          if (grants(data, "s3:GetObject", "arn:aws:s3:::otro-bucket/foto.jpg")) return "La política no debe dar acceso a otros buckets.";
          return true;
        },
      },
    ],
  },

  // 8 ─────────────────────────────────────────────────────────────
  {
    id: "aws-security-group-web",
    skillId: "aws",
    kind: "config",
    language: "json",
    title: "Security group para un servidor web público",
    difficulty: 1,
    minutes: 8,
    prompt: [
      {
        type: "p",
        text: "Vas a publicar un servidor web en AWS. Quieres que cualquier persona pueda abrir tu página con HTTPS, pero que solo tú puedas administrarlo por SSH, y únicamente desde la red de tu oficina. Escribe las reglas de entrada de su security group.",
      },
      {
        type: "term",
        term: "Security group",
        definition: "el firewall de un servidor en AWS: una lista de reglas que dice qué conexiones pueden entrar. Todo lo que no está en la lista queda bloqueado.",
      },
      {
        type: "list",
        items: [
          "**Puerto:** el número de «puerta» por la que entra una conexión. HTTPS usa el `443` y SSH, la conexión para administrar el servidor, usa el `22`.",
          "**Origen (`source`):** desde dónde se permite conectarse. `0.0.0.0/0` significa «desde cualquier lugar de internet».",
          "`203.0.113.10/32` significa «solo desde la dirección `203.0.113.10`», que en este ejercicio es la IP de tu oficina.",
        ],
      },
      { type: "h2", text: "El formato" },
      {
        type: "p",
        text: "Para el ejercicio usamos un formato simplificado. El archivo es un objeto con una lista `ingress` (reglas de entrada). Cada regla tiene exactamente tres campos: `protocol` (texto, aquí siempre `\"tcp\"`), `port` (un número, sin comillas) y `source` (texto). Por ejemplo, una regla se ve así:",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "ingress": [
    { "protocol": "tcp", "port": 443, "source": "0.0.0.0/0" }
  ]
}`,
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "Permitir HTTPS: `tcp`, puerto `443`, desde `0.0.0.0/0`.",
          "Permitir SSH: `tcp`, puerto `22`, solo desde `203.0.113.10/32`.",
          "Nada más: ningún otro puerto, ningún puerto `22` abierto a `0.0.0.0/0` y ninguna regla con protocolo `\"all\"`.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "En AWS real, las reglas usan otros nombres de campos (por ejemplo, un rango de puertos «desde» y «hasta»), pero la idea es la misma: protocolo, puerto y origen.",
      },
    ],
    hints: [
      "Tu lista `ingress` debería terminar con exactamente dos reglas.",
      "Abrir SSH a `0.0.0.0/0` deja que cualquiera en internet intente entrar a tu servidor: limítalo a la IP de la oficina con `/32`.",
    ],
    starterCode: `{
  "ingress": [
    { "protocol": "all", "port": 0, "source": "0.0.0.0/0" }
  ]
}
`,
    solution: `{
  "ingress": [
    { "protocol": "tcp", "port": 443, "source": "0.0.0.0/0" },
    { "protocol": "tcp", "port": 22, "source": "203.0.113.10/32" }
  ]
}
`,
    checks: [
      {
        name: "lista ingress con reglas bien formadas",
        test: ({ data }) => {
          const ing = get(data, "ingress");
          if (!Array.isArray(ing) || !ing.length) return "El archivo debe tener una lista `\"ingress\": [ ... ]` con al menos una regla.";
          for (const [i, r] of ing.entries()) {
            if (!isObj(r)) return `La regla ${i + 1} debe ser un objeto entre llaves: \`{ "protocol": ..., "port": ..., "source": ... }\`.`;
            if (typeof r.protocol !== "string") return `La regla ${i + 1} necesita \`"protocol"\` como texto, por ejemplo \`"tcp"\`.`;
            if (typeof r.port !== "number") return `En la regla ${i + 1}, \`"port"\` debe ser un número sin comillas, por ejemplo \`443\`.`;
            if (typeof r.source !== "string") return `La regla ${i + 1} necesita \`"source"\` como texto, por ejemplo \`"0.0.0.0/0"\`.`;
          }
          return true;
        },
      },
      {
        name: "HTTPS abierto a todo internet",
        test: ({ data }) => {
          const ok = arr(get(data, "ingress"))
            .filter(isObj)
            .some((r) => String(r.protocol).toLowerCase() === "tcp" && r.port === 443 && r.source === "0.0.0.0/0");
          return ok ? true : "Agrega la regla `{ \"protocol\": \"tcp\", \"port\": 443, \"source\": \"0.0.0.0/0\" }` para que cualquiera pueda abrir tu página.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "SSH permitido desde la oficina",
        test: ({ data }) => {
          const ok = arr(get(data, "ingress"))
            .filter(isObj)
            .some((r) => String(r.protocol).toLowerCase() === "tcp" && r.port === 22 && r.source === "203.0.113.10/32");
          return ok ? true : "Agrega la regla `{ \"protocol\": \"tcp\", \"port\": 22, \"source\": \"203.0.113.10/32\" }` para administrar el servidor desde la oficina.";
        },
      },
      {
        name: "SSH no abierto a internet",
        test: ({ data }) => {
          const bad = arr(get(data, "ingress"))
            .filter(isObj)
            .filter((r) => r.port === 22 && r.source !== "203.0.113.10/32");
          return bad.length ? `El puerto 22 solo debe aceptar conexiones desde \`203.0.113.10/32\`; quita el origen ${bad.map((r) => `\`${String(r.source)}\``).join(", ")}.` : true;
        },
      },
      {
        name: "ninguna regla de más",
        test: ({ data }) => {
          const rules = arr(get(data, "ingress")).filter(isObj);
          if (rules.some((r) => ["all", "-1", "*"].includes(String(r.protocol).toLowerCase()))) return "No uses el protocolo `\"all\"`: abre todos los puertos a la vez. Usa `\"tcp\"` con un puerto concreto.";
          const allowed = (r: Obj) =>
            String(r.protocol).toLowerCase() === "tcp" &&
            ((r.port === 443 && r.source === "0.0.0.0/0") || (r.port === 22 && r.source === "203.0.113.10/32"));
          const extra = rules.filter((r) => !allowed(r));
          if (extra.length) return `Quita las reglas que no se pidieron (puertos ${extra.map((r) => String(r.port)).join(", ")}): solo deben quedar HTTPS para todos y SSH para la oficina.`;
          return rules.length === 2 ? true : "Deja exactamente dos reglas, sin repetir ninguna.";
        },
      },
    ],
  },
];

export default exercises;
