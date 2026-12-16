import type { Exercise } from "../exercise-types";

// ── Utilidades defensivas para los chequeos ──
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown): string => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "");
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const get = (v: unknown, ...path: string[]): unknown => {
  let cur: unknown = v;
  for (const k of path) cur = isObj(cur) ? cur[k] : undefined;
  return cur;
};

/** Une líneas con continuación `\` y devuelve comandos sin comentarios. */
function commands(raw: string): string[] {
  return raw
    .replace(/\r\n?/g, "\n")
    .replace(/\\\s*\n/g, " ")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));
}
const flag = (cmd: string, name: string): string | undefined => {
  const m = cmd.match(new RegExp(`(?:^|\\s)--${name}(?:=|\\s+)("[^"]*"|'[^']*'|\\S+)`));
  return m ? m[1]!.replace(/^["']|["']$/g, "") : undefined;
};

const BASIC_ROLES = ["roles/owner", "roles/editor", "roles/viewer"];
const SECRET_NAME = /(PASSWORD|PASSWD|SECRET|TOKEN|API_?KEY|PRIVATE_KEY)/i;
const isPinnedImage = (img: string) => /@sha256:[0-9a-f]{64}$/.test(img) || (/:[\w.$-]+$/.test(img.split("/").pop() ?? "") && !/:latest$/.test(img));

const exercises: Exercise[] = [
  // 1 ─────────────────────────────────────────────────────────────
  {
    id: "gcp-gcloud-cloud-run-minimo-privilegio",
    skillId: "gcp",
    kind: "config",
    language: "text",
    title: "Desplegar en Cloud Run con una cuenta de servicio de mínimo privilegio",
    difficulty: 1,
    minutes: 15,
    prompt: [
      { type: "p", text: "Este despliegue de `api-pedidos` en el proyecto `mi-proyecto` es público, usa `latest` y lleva la contraseña en texto plano. Escribe los comandos `gcloud` (uno por línea; puedes usar `\\` para continuar) que:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Creen la cuenta de servicio `sa-api-pedidos` con `gcloud iam service-accounts create`.",
          "Le concedan `roles/secretmanager.secretAccessor` (por ejemplo sobre el secreto `db-password` con `gcloud secrets add-iam-policy-binding`) y `roles/cloudsql.client`. No uses roles básicos (`roles/owner`, `roles/editor`, `roles/viewer`) en ningún comando.",
          "Desplieguen con `gcloud run deploy api-pedidos` usando `--service-account=sa-api-pedidos@mi-proyecto.iam.gserviceaccount.com` y `--no-allow-unauthenticated`.",
          "Usen una imagen con versión fija (etiqueta distinta de `latest` o digest `@sha256:`).",
          "Pasen `DB_PASSWORD` con `--set-secrets=DB_PASSWORD=db-password:latest` (nada de secretos en `--set-env-vars`) y fijen `--min-instances` y `--max-instances`, con un máximo entre el mínimo y 100.",
          "No creen claves de la cuenta de servicio (`gcloud iam service-accounts keys create`).",
        ],
      },
      { type: "callout", tone: "tip", text: "Las líneas que empiezan con `#` se ignoran." },
    ],
    hints: [
      "El miembro se escribe `--member=serviceAccount:sa-api-pedidos@mi-proyecto.iam.gserviceaccount.com`.",
      "`roles/cloudsql.client` se concede con `gcloud projects add-iam-policy-binding mi-proyecto ...`.",
    ],
    starterCode: `gcloud run deploy api-pedidos \\
  --image=us-central1-docker.pkg.dev/mi-proyecto/apps/api-pedidos:latest \\
  --region=us-central1 \\
  --allow-unauthenticated \\
  --set-env-vars=DB_PASSWORD=SuperSecreta123
`,
    solution: `# Identidad propia para la API
gcloud iam service-accounts create sa-api-pedidos --display-name="API de pedidos"

# Permisos mínimos: leer SOLO este secreto y conectarse a Cloud SQL
gcloud secrets add-iam-policy-binding db-password \\
  --member=serviceAccount:sa-api-pedidos@mi-proyecto.iam.gserviceaccount.com \\
  --role=roles/secretmanager.secretAccessor
gcloud projects add-iam-policy-binding mi-proyecto \\
  --member=serviceAccount:sa-api-pedidos@mi-proyecto.iam.gserviceaccount.com \\
  --role=roles/cloudsql.client

# Despliegue privado, imagen fija, secreto desde Secret Manager y límites de escalado
gcloud run deploy api-pedidos \\
  --image=us-central1-docker.pkg.dev/mi-proyecto/apps/api-pedidos:1.4.2 \\
  --region=us-central1 \\
  --service-account=sa-api-pedidos@mi-proyecto.iam.gserviceaccount.com \\
  --no-allow-unauthenticated \\
  --set-secrets=DB_PASSWORD=db-password:latest \\
  --set-env-vars=NODE_ENV=production \\
  --min-instances=1 \\
  --max-instances=20
`,
    checks: [
      {
        name: "crea una cuenta de servicio propia",
        test: ({ raw }) =>
          commands(raw).some((c) => /^gcloud\s+iam\s+service-accounts\s+create\s+sa-api-pedidos\b/.test(c)) ||
          "Crea la cuenta con `gcloud iam service-accounts create sa-api-pedidos`.",
      },
      {
        name: "despliega con esa identidad y sin acceso anónimo",
        test: ({ raw }) => {
          const d = commands(raw).find((c) => /^gcloud\s+run\s+deploy\s+api-pedidos\b/.test(c));
          if (!d) return "Falta `gcloud run deploy api-pedidos`.";
          if (/--allow-unauthenticated\b/.test(d.replace(/--no-allow-unauthenticated/g, ""))) return "Quita `--allow-unauthenticated`: el servicio no debe ser público.";
          if (!/--no-allow-unauthenticated\b/.test(d)) return "Agrega `--no-allow-unauthenticated`.";
          return flag(d, "service-account") === "sa-api-pedidos@mi-proyecto.iam.gserviceaccount.com" ||
            "Usa `--service-account=sa-api-pedidos@mi-proyecto.iam.gserviceaccount.com`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "sin roles básicos",
        test: ({ raw }) => {
          const bad = commands(raw).find((c) => BASIC_ROLES.some((r) => new RegExp(`${r.replace("/", "\\/")}\\b`).test(c)));
          return bad === undefined || "No concedas roles básicos (owner, editor, viewer): usa roles predefinidos.";
        },
      },
      {
        name: "permisos de secreto y Cloud SQL para la cuenta",
        test: ({ raw }) => {
          const cs = commands(raw).filter((c) => /add-iam-policy-binding/.test(c) && /serviceAccount:sa-api-pedidos@mi-proyecto\.iam\.gserviceaccount\.com/.test(c));
          if (!cs.some((c) => flag(c, "role") === "roles/secretmanager.secretAccessor")) return "Concede `roles/secretmanager.secretAccessor` a la cuenta de servicio.";
          return cs.some((c) => flag(c, "role") === "roles/cloudsql.client") || "Concede `roles/cloudsql.client` a la cuenta de servicio.";
        },
      },
      {
        name: "sin claves de cuenta de servicio",
        test: ({ raw }) => !commands(raw).some((c) => /service-accounts\s+keys\s+create/.test(c)) || "No crees claves JSON: Cloud Run obtiene tokens sin claves.",
      },
      {
        name: "secretos desde Secret Manager",
        test: ({ raw }) => {
          const d = commands(raw).find((c) => /^gcloud\s+run\s+deploy\b/.test(c)) ?? "";
          const env = flag(d, "set-env-vars") ?? "";
          if (env.split(",").some((kv) => SECRET_NAME.test(kv.split("=")[0] ?? ""))) return "No pases secretos con `--set-env-vars`.";
          const sec = flag(d, "set-secrets") ?? "";
          return /(^|,)DB_PASSWORD=db-password:(latest|\d+)\b/.test(sec) || "Usa `--set-secrets=DB_PASSWORD=db-password:latest`.";
        },
      },
      {
        name: "imagen fija",
        test: ({ raw }) => {
          const d = commands(raw).find((c) => /^gcloud\s+run\s+deploy\b/.test(c)) ?? "";
          const img = flag(d, "image") ?? "";
          return (img && isPinnedImage(img)) || "Usa una imagen con etiqueta de versión o digest, nunca `latest`.";
        },
      },
      {
        name: "límites de escalado",
        test: ({ raw }) => {
          const d = commands(raw).find((c) => /^gcloud\s+run\s+deploy\b/.test(c)) ?? "";
          const min = Number(flag(d, "min-instances"));
          const max = Number(flag(d, "max-instances"));
          if (!Number.isInteger(min) || !Number.isInteger(max) || flag(d, "min-instances") === undefined || flag(d, "max-instances") === undefined) return "Fija `--min-instances` y `--max-instances` con números enteros.";
          if (min < 0) return "`--min-instances` no puede ser negativo.";
          return (max >= Math.max(min, 1) && max <= 100) || "`--max-instances` debe estar entre el mínimo y 100.";
        },
      },
    ],
  },

  // 2 ─────────────────────────────────────────────────────────────
  {
    id: "gcp-politica-iam-sin-roles-basicos",
    skillId: "gcp",
    kind: "config",
    language: "json",
    title: "Limpiar una política de IAM de proyecto",
    difficulty: 2,
    minutes: 18,
    prompt: [
      { type: "p", text: "Esta es la política de IAM del proyecto `mi-proyecto` (salida de `gcloud projects get-iam-policy --format=json`). Reescríbela para aplicarla con `set-iam-policy` cumpliendo:" },
      {
        type: "list",
        items: [
          "Ningún `roles/owner`, `roles/editor` ni `roles/viewer` concedido a miembros `user:` o `serviceAccount:`.",
          "La cuenta `serviceAccount:sa-api@mi-proyecto.iam.gserviceaccount.com` tiene exactamente lo que necesita la API: `roles/cloudsql.client` y `roles/pubsub.publisher`.",
          "Las personas acceden mediante grupos: ningún miembro `user:`. `group:plataforma@ejemplo.com` debe tener `roles/run.admin` para desplegar.",
          "Ningún `allUsers` ni `allAuthenticatedUsers`.",
          "Conserva el `etag` original (`BwYabc123=`) para que la escritura no pise cambios concurrentes.",
          "Cada binding tiene un `role` válido (`roles/...` o rol personalizado `projects/.../roles/...` u `organizations/.../roles/...`) y una lista `members` no vacía, sin roles repetidos en bindings distintos sin condición.",
        ],
      },
      { type: "callout", tone: "warning", text: "Un `set-iam-policy` reemplaza la política completa: lo que no incluyas se elimina. Por eso conviene partir siempre de la política leída." },
    ],
    hints: [
      "Puedes agrupar varios miembros en un mismo binding si comparten rol.",
      "Para el acceso de lectura del equipo usa un rol predefinido como `roles/logging.viewer` en vez de `roles/viewer`.",
    ],
    starterCode: `{
  "version": 1,
  "etag": "BwYabc123=",
  "bindings": [
    { "role": "roles/owner", "members": ["user:ana@ejemplo.com", "user:luis@ejemplo.com"] },
    { "role": "roles/editor", "members": ["serviceAccount:sa-api@mi-proyecto.iam.gserviceaccount.com"] },
    { "role": "roles/storage.objectViewer", "members": ["allUsers"] },
    { "role": "roles/run.admin", "members": ["group:plataforma@ejemplo.com"] }
  ]
}
`,
    solution: `{
  "version": 1,
  "etag": "BwYabc123=",
  "bindings": [
    { "role": "roles/run.admin", "members": ["group:plataforma@ejemplo.com"] },
    { "role": "roles/logging.viewer", "members": ["group:desarrollo@ejemplo.com"] },
    { "role": "roles/cloudsql.client", "members": ["serviceAccount:sa-api@mi-proyecto.iam.gserviceaccount.com"] },
    { "role": "roles/pubsub.publisher", "members": ["serviceAccount:sa-api@mi-proyecto.iam.gserviceaccount.com"] }
  ]
}
`,
    checks: [
      {
        name: "sin roles básicos para usuarios y cuentas de servicio",
        test: ({ data }) => {
          const bs = arr(get(data, "bindings")).filter(isObj);
          if (!bs.length) return "La política necesita una lista `bindings`.";
          const bad = bs.find((b) => BASIC_ROLES.includes(str(b.role)) && arr(b.members).some((m) => /^(user|serviceAccount):/.test(str(m))));
          return bad === undefined || `Quita \`${str(bad.role)}\` de usuarios y cuentas de servicio: usa roles predefinidos.`;
        },
      },
      {
        name: "la API tiene sus roles necesarios",
        test: ({ data }) => {
          const sa = "serviceAccount:sa-api@mi-proyecto.iam.gserviceaccount.com";
          const roles = arr(get(data, "bindings")).filter(isObj).filter((b) => arr(b.members).map(str).includes(sa)).map((b) => str(b.role));
          const miss = ["roles/cloudsql.client", "roles/pubsub.publisher"].filter((r) => !roles.includes(r));
          return miss.length === 0 || `A la cuenta de la API le falta: ${miss.join(", ")}.`;
        },
      },
    ],
    hiddenChecks: [
      {
        name: "sin acceso público",
        test: ({ data }) => {
          const all = arr(get(data, "bindings")).filter(isObj).flatMap((b) => arr(b.members).map(str));
          return !all.some((m) => m === "allUsers" || m === "allAuthenticatedUsers") || "Elimina `allUsers` y `allAuthenticatedUsers` de la política del proyecto.";
        },
      },
      {
        name: "personas mediante grupos",
        test: ({ data }) => {
          const bs = arr(get(data, "bindings")).filter(isObj);
          if (bs.some((b) => arr(b.members).some((m) => /^user:/.test(str(m))))) return "No concedas roles a `user:` individuales: usa grupos.";
          return bs.some((b) => str(b.role) === "roles/run.admin" && arr(b.members).map(str).includes("group:plataforma@ejemplo.com")) ||
            "`group:plataforma@ejemplo.com` debe conservar `roles/run.admin`.";
        },
      },
      {
        name: "la cuenta de la API no tiene roles de más",
        test: ({ data }) => {
          const sa = "serviceAccount:sa-api@mi-proyecto.iam.gserviceaccount.com";
          const roles = arr(get(data, "bindings")).filter(isObj).filter((b) => arr(b.members).map(str).includes(sa)).map((b) => str(b.role));
          const extra = roles.filter((r) => !["roles/cloudsql.client", "roles/pubsub.publisher"].includes(r));
          return extra.length === 0 || `La cuenta de la API no necesita: ${extra.join(", ")}.`;
        },
      },
      {
        name: "conserva el etag",
        test: ({ data }) => str(get(data, "etag")) === "BwYabc123=" || "Conserva el `etag` original \"BwYabc123=\".",
      },
      {
        name: "bindings bien formados",
        test: ({ data }) => {
          const bs = arr(get(data, "bindings"));
          const seen = new Set<string>();
          for (const b of bs) {
            if (!isObj(b)) return "Cada binding debe ser un objeto.";
            const role = str(b.role);
            if (!/^(roles\/[\w.]+|(projects|organizations)\/[\w-]+\/roles\/[\w.]+)$/.test(role)) return `Rol inválido: \`${role}\`.`;
            const ms = arr(b.members);
            if (!ms.length || ms.some((m) => !/^(user|group|serviceAccount|domain|principal|principalSet):|^(allUsers|allAuthenticatedUsers)$/.test(str(m)))) return `El binding de \`${role}\` necesita miembros válidos con prefijo.`;
            if (!b.condition) {
              if (seen.has(role)) return `El rol \`${role}\` aparece en dos bindings: únelos en uno.`;
              seen.add(role);
            }
          }
          return true;
        },
      },
    ],
  },

  // 3 ─────────────────────────────────────────────────────────────
  {
    id: "gcp-cloud-run-servicio-yaml",
    skillId: "gcp",
    kind: "config",
    language: "yaml",
    title: "Servicio de Cloud Run declarativo y seguro",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "Escribe el YAML del servicio de Cloud Run `api-pedidos` (formato Knative que acepta `gcloud run services replace servicio.yaml`) con:" },
      {
        type: "list",
        items: [
          "`apiVersion: serving.knative.dev/v1`, `kind: Service` y `metadata.name: api-pedidos`.",
          "En `spec.template.metadata.annotations`: `autoscaling.knative.dev/minScale` de al menos 1 y `autoscaling.knative.dev/maxScale` entre minScale y 100.",
          "`spec.template.spec.serviceAccountName` con una cuenta propia (`...@<proyecto>.iam.gserviceaccount.com`), no la predeterminada de Compute (`-compute@developer.gserviceaccount.com`).",
          "Contenedor con imagen fija (etiqueta distinta de `latest` o digest) y `resources.limits` con `cpu` y `memory`.",
          "`DB_PASSWORD` desde Secret Manager con `valueFrom.secretKeyRef` (`name: db-password`, `key: latest` o un número de versión). Ninguna variable con nombre de secreto (`PASSWORD`, `SECRET`, `TOKEN`, `API_KEY`) con `value` en texto plano.",
          "En `metadata.annotations`, `run.googleapis.com/ingress` igual a `internal` o `internal-and-cloud-load-balancing`.",
        ],
      },
      { type: "callout", tone: "info", text: "Las anotaciones son strings: escribe `\"1\"` entre comillas." },
    ],
    hints: [
      "Las anotaciones de escalado van en la plantilla (`spec.template.metadata`), no en el servicio.",
      "`secretKeyRef.name` es el nombre del secreto en Secret Manager y `key` su versión.",
    ],
    starterCode: `apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: api-pedidos
spec:
  template:
    spec:
      containers:
        - image: us-central1-docker.pkg.dev/mi-proyecto/apps/api-pedidos:latest
          env:
            - name: DB_PASSWORD
              value: SuperSecreta123
`,
    solution: `apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: api-pedidos
  annotations:
    run.googleapis.com/ingress: internal-and-cloud-load-balancing
spec:
  template:
    metadata:
      annotations:
        autoscaling.knative.dev/minScale: "1"
        autoscaling.knative.dev/maxScale: "20"
    spec:
      serviceAccountName: sa-api-pedidos@mi-proyecto.iam.gserviceaccount.com
      containerConcurrency: 80
      timeoutSeconds: 60
      containers:
        - image: us-central1-docker.pkg.dev/mi-proyecto/apps/api-pedidos:1.4.2
          ports:
            - containerPort: 8080
          env:
            - name: NODE_ENV
              value: production
            - name: DB_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: db-password
                  key: latest
          resources:
            limits:
              cpu: "1"
              memory: 512Mi
`,
    checks: [
      {
        name: "servicio Knative con escalado acotado",
        test: ({ data }) => {
          if (str(get(data, "apiVersion")) !== "serving.knative.dev/v1" || str(get(data, "kind")) !== "Service") return "Usa `apiVersion: serving.knative.dev/v1` y `kind: Service`.";
          if (str(get(data, "metadata", "name")) !== "api-pedidos") return "El servicio debe llamarse `api-pedidos`.";
          const ann = get(data, "spec", "template", "metadata", "annotations");
          const minS = get(ann, "autoscaling.knative.dev/minScale");
          const maxS = get(ann, "autoscaling.knative.dev/maxScale");
          if (minS === undefined || maxS === undefined) return "Agrega `autoscaling.knative.dev/minScale` y `maxScale` en `spec.template.metadata.annotations`.";
          const min = Number(minS), max = Number(maxS);
          if (!Number.isInteger(min) || min < 1) return "`minScale` debe ser al menos 1 para evitar arranques en frío.";
          return (Number.isInteger(max) && max >= min && max <= 100) || "`maxScale` debe estar entre minScale y 100.";
        },
      },
      {
        name: "cuenta de servicio propia",
        test: ({ data }) => {
          const sa = str(get(data, "spec", "template", "spec", "serviceAccountName"));
          if (!sa) return "Define `spec.template.spec.serviceAccountName`.";
          if (/-compute@developer\.gserviceaccount\.com$/.test(sa)) return "No uses la cuenta predeterminada de Compute Engine.";
          return /^[a-z][a-z0-9-]{4,28}[a-z0-9]@[a-z][a-z0-9-]+\.iam\.gserviceaccount\.com$/.test(sa) || "Usa una cuenta propia con formato `nombre@proyecto.iam.gserviceaccount.com`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "secretos desde Secret Manager",
        test: ({ data }) => {
          const cs = arr(get(data, "spec", "template", "spec", "containers")).filter(isObj);
          if (!cs.length) return "Define al menos un contenedor.";
          const env = cs.flatMap((c) => arr(c.env)).filter(isObj);
          const plain = env.find((e) => SECRET_NAME.test(str(e.name)) && e.value !== undefined);
          if (plain) return `La variable \`${str(plain.name)}\` tiene un secreto en texto plano: usa \`valueFrom.secretKeyRef\`.`;
          const db = env.find((e) => str(e.name) === "DB_PASSWORD");
          const ref = get(db, "valueFrom", "secretKeyRef");
          if (!isObj(ref)) return "`DB_PASSWORD` debe venir de `valueFrom.secretKeyRef`.";
          return (str(ref.name) === "db-password" && /^(latest|\d+)$/.test(str(ref.key))) || "Usa `secretKeyRef` con `name: db-password` y `key: latest` (o un número de versión).";
        },
      },
      {
        name: "imagen fija",
        test: ({ data }) => {
          const cs = arr(get(data, "spec", "template", "spec", "containers")).filter(isObj);
          const bad = cs.find((c) => !isPinnedImage(str(c.image)));
          return (cs.length > 0 && bad === undefined) || "Cada contenedor necesita una imagen con versión fija o digest, nunca `latest`.";
        },
      },
      {
        name: "límites de recursos",
        test: ({ data }) => {
          const cs = arr(get(data, "spec", "template", "spec", "containers")).filter(isObj);
          const ok = cs.length > 0 && cs.every((c) => str(get(c, "resources", "limits", "cpu")) && str(get(c, "resources", "limits", "memory")));
          return ok || "Define `resources.limits.cpu` y `resources.limits.memory` en cada contenedor.";
        },
      },
      {
        name: "ingress restringido",
        test: ({ data }) => {
          const ing = str(get(data, "metadata", "annotations", "run.googleapis.com/ingress"));
          return ["internal", "internal-and-cloud-load-balancing"].includes(ing) || "Pon `run.googleapis.com/ingress` en `internal` o `internal-and-cloud-load-balancing` (en `metadata.annotations` del servicio).";
        },
      },
    ],
  },

  // 4 ─────────────────────────────────────────────────────────────
  {
    id: "gcp-cloud-build-pipeline-seguro",
    skillId: "gcp",
    kind: "config",
    language: "yaml",
    title: "Pipeline de Cloud Build con secretos y despliegue seguro",
    difficulty: 3,
    minutes: 25,
    prompt: [
      { type: "p", text: "Reescribe este `cloudbuild.yaml` para que construya, publique y despliegue `api-pedidos` en Cloud Run de forma segura:" },
      {
        type: "list",
        items: [
          "Todas las imágenes de la app en **Artifact Registry** (`<región>-docker.pkg.dev/...`), etiquetadas con `$SHORT_SHA` o `$COMMIT_SHA`; ninguna con `:latest`. Lista la imagen en `images`.",
          "La contraseña de la base de datos se obtiene en `availableSecrets.secretManager` (`versionName: projects/$PROJECT_ID/secrets/db-password/versions/...` y `env: DB_PASSWORD`) y se usa en el paso de migración con `secretEnv: [DB_PASSWORD]`. Ningún paso define secretos en `env` en texto plano.",
          "El paso que ejecuta `gcloud run deploy` incluye `--service-account=...` y `--no-allow-unauthenticated`, y no `--allow-unauthenticated`.",
          "El build corre con una cuenta de servicio propia en `serviceAccount` (`projects/$PROJECT_ID/serviceAccounts/<cuenta>@...`), no con la heredada `@cloudbuild.gserviceaccount.com`.",
          "Como usas una cuenta propia, define `options.logging: CLOUD_LOGGING_ONLY` (o un `logsBucket`).",
        ],
      },
      { type: "callout", tone: "tip", text: "Dentro de `args` con `entrypoint: bash`, un secreto se referencia como `$$DB_PASSWORD` (doble `$`) para que Cloud Build no intente sustituirlo." },
    ],
    hints: [
      "Cada elemento de `secretEnv` debe coincidir con un `env` declarado en `availableSecrets.secretManager`.",
      "La imagen del SDK es `gcr.io/google.com/cloudsdktool/cloud-sdk:slim` con `entrypoint: gcloud`; las imágenes de builders no son las de tu app.",
    ],
    starterCode: `steps:
  - name: gcr.io/cloud-builders/docker
    args: ["build", "-t", "gcr.io/$PROJECT_ID/api-pedidos:latest", "."]
  - name: gcr.io/cloud-builders/docker
    args: ["push", "gcr.io/$PROJECT_ID/api-pedidos:latest"]
  - name: gcr.io/$PROJECT_ID/api-pedidos:latest
    entrypoint: bash
    args: ["-c", "npm run migrate"]
    env:
      - DB_PASSWORD=SuperSecreta123
  - name: gcr.io/google.com/cloudsdktool/cloud-sdk:slim
    entrypoint: gcloud
    args: ["run", "deploy", "api-pedidos", "--image=gcr.io/$PROJECT_ID/api-pedidos:latest", "--region=us-central1", "--allow-unauthenticated"]
`,
    solution: `steps:
  - id: build
    name: gcr.io/cloud-builders/docker
    args: ["build", "-t", "us-central1-docker.pkg.dev/$PROJECT_ID/apps/api-pedidos:$SHORT_SHA", "."]
  - id: push
    name: gcr.io/cloud-builders/docker
    args: ["push", "us-central1-docker.pkg.dev/$PROJECT_ID/apps/api-pedidos:$SHORT_SHA"]
  - id: migrate
    name: us-central1-docker.pkg.dev/$PROJECT_ID/apps/api-pedidos:$SHORT_SHA
    entrypoint: bash
    args: ["-c", "DATABASE_PASSWORD=$$DB_PASSWORD npm run migrate"]
    secretEnv: ["DB_PASSWORD"]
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
availableSecrets:
  secretManager:
    - versionName: projects/$PROJECT_ID/secrets/db-password/versions/latest
      env: DB_PASSWORD
images:
  - us-central1-docker.pkg.dev/$PROJECT_ID/apps/api-pedidos:$SHORT_SHA
serviceAccount: projects/$PROJECT_ID/serviceAccounts/sa-cloudbuild-deploy@$PROJECT_ID.iam.gserviceaccount.com
options:
  logging: CLOUD_LOGGING_ONLY
`,
    checks: [
      {
        name: "imágenes en Artifact Registry con etiqueta del commit",
        test: ({ data }) => {
          const steps = arr(get(data, "steps")).filter(isObj);
          if (!steps.length) return "Define `steps`.";
          const texts = steps.flatMap((s) => [str(s.name), ...arr(s.args).map(str)]);
          if (texts.some((t) => /api-pedidos:latest\b/.test(t))) return "No uses `:latest` para la imagen de la app.";
          if (texts.some((t) => /gcr\.io\/\$PROJECT_ID\/api-pedidos/.test(t))) return "Publica la imagen en Artifact Registry (`us-central1-docker.pkg.dev/...`), no en gcr.io.";
          const appImgs = texts.filter((t) => /api-pedidos:/.test(t));
          if (!appImgs.length) return "No encuentro la imagen `api-pedidos` en los pasos.";
          const ok = appImgs.every((t) => /[a-z0-9-]+-docker\.pkg\.dev\/.+\/api-pedidos:\$(SHORT_SHA|COMMIT_SHA)\b/.test(t));
          if (!ok) return "Etiqueta la imagen como `<región>-docker.pkg.dev/$PROJECT_ID/<repo>/api-pedidos:$SHORT_SHA`.";
          const imgs = arr(get(data, "images")).map(str);
          return imgs.some((i) => /-docker\.pkg\.dev\/.+\/api-pedidos:\$(SHORT_SHA|COMMIT_SHA)$/.test(i)) || "Lista la imagen en `images`.";
        },
      },
      {
        name: "secretos desde Secret Manager",
        test: ({ data }) => {
          const steps = arr(get(data, "steps")).filter(isObj);
          const plain = steps.flatMap((s) => arr(s.env).map(str)).find((e) => SECRET_NAME.test(e.split("=")[0] ?? ""));
          if (plain) return "No pongas secretos en `env` de un paso: usa `availableSecrets` y `secretEnv`.";
          const sm = arr(get(data, "availableSecrets", "secretManager")).filter(isObj);
          const db = sm.find((x) => str(x.env) === "DB_PASSWORD");
          if (!db) return "Declara `availableSecrets.secretManager` con `env: DB_PASSWORD`.";
          return /^projects\/[^/]+\/secrets\/db-password\/versions\/(latest|\d+)$/.test(str(db.versionName)) || "Usa `versionName: projects/$PROJECT_ID/secrets/db-password/versions/latest`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "secretEnv coherente",
        test: ({ data }) => {
          const steps = arr(get(data, "steps")).filter(isObj);
          const declared = new Set(arr(get(data, "availableSecrets", "secretManager")).filter(isObj).map((x) => str(x.env)));
          const used = steps.flatMap((s) => arr(s.secretEnv).map(str));
          if (!used.includes("DB_PASSWORD")) return "El paso de migración debe usar `secretEnv: [\"DB_PASSWORD\"]`.";
          const missing = used.find((u) => !declared.has(u));
          return missing === undefined || `\`${missing}\` se usa en secretEnv pero no está declarado en availableSecrets.`;
        },
      },
      {
        name: "despliegue privado con identidad propia",
        test: ({ data }) => {
          const steps = arr(get(data, "steps")).filter(isObj);
          const dep = steps.find((s) => {
            const a = arr(s.args).map(str).join(" ");
            return /\brun\s+deploy\b/.test(a) || /gcloud\s+run\s+deploy/.test(a);
          });
          if (!dep) return "Falta un paso con `gcloud run deploy`.";
          const a = arr(dep.args).map(str).join(" ");
          if (/(^|\s)--allow-unauthenticated\b/.test(a)) return "Quita `--allow-unauthenticated`.";
          if (!/--no-allow-unauthenticated\b/.test(a)) return "Agrega `--no-allow-unauthenticated` al despliegue.";
          return /--service-account(=|\s+)\S+@\S+\.iam\.gserviceaccount\.com/.test(a) || "Agrega `--service-account=<cuenta>@$PROJECT_ID.iam.gserviceaccount.com` al despliegue.";
        },
      },
      {
        name: "cuenta de servicio propia para el build",
        test: ({ data }) => {
          const sa = str(get(data, "serviceAccount"));
          if (!sa) return "Define `serviceAccount` con una cuenta propia para el build.";
          if (/@cloudbuild\.gserviceaccount\.com$/.test(sa)) return "No uses la cuenta heredada de Cloud Build.";
          return /^projects\/[^/]+\/serviceAccounts\/[^@\s]+@[^\s]+\.iam\.gserviceaccount\.com$/.test(sa) || "Usa el formato `projects/$PROJECT_ID/serviceAccounts/<cuenta>@$PROJECT_ID.iam.gserviceaccount.com`.";
        },
      },
      {
        name: "destino de logs definido",
        test: ({ data }) => {
          const lg = str(get(data, "options", "logging"));
          return lg === "CLOUD_LOGGING_ONLY" || !!str(get(data, "logsBucket")) || "Con una cuenta propia define `options.logging: CLOUD_LOGGING_ONLY` o un `logsBucket`.";
        },
      },
    ],
  },

  // 5 ─────────────────────────────────────────────────────────────
  {
    id: "gcp-bucket-cmek-y-ciclo-de-vida",
    skillId: "gcp",
    kind: "config",
    language: "json",
    title: "Bucket de facturas con CMEK, acceso uniforme y ciclo de vida",
    difficulty: 3,
    minutes: 22,
    prompt: [
      { type: "p", text: "Escribe el recurso JSON del bucket (cuerpo de la API JSON de Cloud Storage) `mi-proyecto-facturas` para datos financieros:" },
      {
        type: "list",
        items: [
          "`iamConfiguration.uniformBucketLevelAccess.enabled: true` e `iamConfiguration.publicAccessPrevention: \"enforced\"`.",
          "`encryption.defaultKmsKeyName` con el formato `projects/<p>/locations/<loc>/keyRings/<kr>/cryptoKeys/<clave>`, y la ubicación de la clave igual a la del bucket (`location`, sin distinguir mayúsculas; nunca `global`).",
          "`versioning.enabled: true`.",
          "`lifecycle.rule` con al menos una regla `Delete` para versiones no actuales (`daysSinceNoncurrentTime`, `numNewerVersions` o `isLive: false`).",
          "`labels` con `entorno` y `equipo` no vacíos, para atribuir costos.",
          "Sin `acl` ni `defaultObjectAcl` (con acceso uniforme no se usan).",
        ],
      },
      { type: "code", lang: "json", code: `{ "name": "mi-proyecto-facturas", "location": "US-CENTRAL1", "storageClass": "STANDARD" }` },
      { type: "callout", tone: "warning", text: "Antes de crear el bucket, el agente de servicio de Cloud Storage necesita `roles/cloudkms.cryptoKeyEncrypterDecrypter` sobre la clave, o la creación fallará." },
    ],
    hints: [
      "Si `location` es `US-CENTRAL1`, la clave debe estar en `locations/us-central1`.",
      "Una regla de ciclo de vida es `{ \"action\": { \"type\": \"Delete\" }, \"condition\": { ... } }`.",
    ],
    starterCode: `{
  "name": "mi-proyecto-facturas",
  "location": "US-CENTRAL1",
  "storageClass": "STANDARD",
  "iamConfiguration": {
    "uniformBucketLevelAccess": { "enabled": false }
  },
  "defaultObjectAcl": [
    { "entity": "allUsers", "role": "READER" }
  ]
}
`,
    solution: `{
  "name": "mi-proyecto-facturas",
  "location": "US-CENTRAL1",
  "storageClass": "STANDARD",
  "iamConfiguration": {
    "uniformBucketLevelAccess": { "enabled": true },
    "publicAccessPrevention": "enforced"
  },
  "encryption": {
    "defaultKmsKeyName": "projects/mi-proyecto/locations/us-central1/keyRings/kr-datos/cryptoKeys/key-facturas"
  },
  "versioning": { "enabled": true },
  "lifecycle": {
    "rule": [
      { "action": { "type": "SetStorageClass", "storageClass": "NEARLINE" }, "condition": { "age": 30, "matchesStorageClass": ["STANDARD"] } },
      { "action": { "type": "Delete" }, "condition": { "daysSinceNoncurrentTime": 90 } }
    ]
  },
  "labels": { "entorno": "prod", "equipo": "finanzas" }
}
`,
    checks: [
      {
        name: "acceso uniforme y prevención de acceso público",
        test: ({ data }) => {
          if (get(data, "iamConfiguration", "uniformBucketLevelAccess", "enabled") !== true) return "Activa `iamConfiguration.uniformBucketLevelAccess.enabled`.";
          return str(get(data, "iamConfiguration", "publicAccessPrevention")) === "enforced" || "Pon `iamConfiguration.publicAccessPrevention` en \"enforced\".";
        },
      },
      {
        name: "clave CMEK con formato válido",
        test: ({ data }) => {
          const k = str(get(data, "encryption", "defaultKmsKeyName"));
          if (!k) return "Define `encryption.defaultKmsKeyName` con tu clave de Cloud KMS.";
          return /^projects\/[a-z][a-z0-9-]+\/locations\/[a-z0-9-]+\/keyRings\/[\w-]+\/cryptoKeys\/[\w-]+$/.test(k) || "La clave debe tener el formato projects/<p>/locations/<loc>/keyRings/<kr>/cryptoKeys/<clave> (sin /cryptoKeyVersions).";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "la clave está en la ubicación del bucket",
        test: ({ data }) => {
          const loc = str(get(data, "location")).toLowerCase();
          const m = str(get(data, "encryption", "defaultKmsKeyName")).match(/\/locations\/([^/]+)\//);
          if (!loc) return "Define `location` del bucket.";
          if (!m) return "Falta la ubicación en la clave CMEK.";
          if (m[1] === "global") return "Una clave `global` no sirve para un bucket regional.";
          return m[1]!.toLowerCase() === loc || `La clave está en \`${m[1]}\` pero el bucket en \`${loc}\`: deben coincidir.`;
        },
      },
      {
        name: "versionado activo",
        test: ({ data }) => get(data, "versioning", "enabled") === true || "Activa `versioning.enabled`.",
      },
      {
        name: "borra versiones no actuales",
        test: ({ data }) => {
          const rules = arr(get(data, "lifecycle", "rule")).filter(isObj);
          const ok = rules.some((r) => {
            if (str(get(r, "action", "type")) !== "Delete") return false;
            const c = get(r, "condition");
            if (!isObj(c)) return false;
            const days = Number(c.daysSinceNoncurrentTime);
            const newer = Number(c.numNewerVersions);
            return (Number.isFinite(days) && days > 0) || (Number.isFinite(newer) && newer > 0) || c.isLive === false;
          });
          return ok || "Agrega una regla `Delete` para versiones no actuales (p.ej. `daysSinceNoncurrentTime: 90`).";
        },
      },
      {
        name: "etiquetas de costo",
        test: ({ data }) => {
          const l = get(data, "labels");
          return (isObj(l) && str(l.entorno).trim() !== "" && str(l.equipo).trim() !== "") || "Agrega `labels` con `entorno` y `equipo`.";
        },
      },
      {
        name: "sin ACLs",
        test: ({ data }) => (isObj(data) && !("acl" in data) && !("defaultObjectAcl" in data)) || "Elimina `acl` y `defaultObjectAcl`: con acceso uniforme solo se usa IAM.",
      },
    ],
  },
];

export default exercises;
