import type { Exercise, ConfigContext } from "../exercise-types";

// ───────────── Utilidades de chequeo (solo servidor) ─────────────

type Obj = Record<string, any>;

const isObj = (v: unknown): v is Obj => !!v && typeof v === "object" && !Array.isArray(v);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const objs = (v: unknown): Obj[] => arr(v).filter(isObj);

/** Documentos YAML (uno o varios separados por ---) que son objetos. */
function docs(ctx: ConfigContext): Obj[] {
  const d = ctx.data;
  return (Array.isArray(d) ? d : [d]).filter(isObj);
}
function findKind(ctx: ConfigContext, kind: string, name?: string): Obj | undefined {
  return docs(ctx).find((o) => o.kind === kind && (name === undefined || o.metadata?.name === name));
}
function allKind(ctx: ConfigContext, kind: string): Obj[] {
  return docs(ctx).filter((o) => o.kind === kind);
}
const podSpec = (workload: Obj | undefined): Obj | undefined => (isObj(workload?.spec?.template?.spec) ? workload!.spec.template.spec : undefined);
const containersOf = (workload: Obj | undefined): Obj[] => objs(podSpec(workload)?.containers);

/** true si todos los pares de `selector` están en `labels` (y selector no está vacío). */
function selectorMatches(selector: unknown, labels: unknown): boolean {
  if (!isObj(selector) || !isObj(labels)) return false;
  const entries = Object.entries(selector);
  return entries.length > 0 && entries.every(([k, v]) => labels[k] === v);
}

function imagePinned(image: unknown): boolean {
  if (typeof image !== "string" || !image) return false;
  if (/@sha256:[a-f0-9]{16,}/i.test(image)) return true;
  const last = image.split("/").pop() ?? "";
  if (!last.includes(":")) return false;
  const tag = last.split(":").pop()!;
  return /\d/.test(tag) && !/latest/i.test(tag);
}

const ns = (o: Obj | undefined) => (typeof o?.metadata?.namespace === "string" ? o.metadata.namespace : undefined);

// ───────────── Ejercicios ─────────────

const exercises: Exercise[] = [
  {
    id: "kubernetes-deployment-basico",
    skillId: "kubernetes",
    kind: "config",
    language: "yaml",
    title: "Tu primer Deployment",
    difficulty: 1,
    minutes: 12,
    prompt: [
      { type: "p", text: "Escribe un Deployment llamado `web` que ejecute nginx de forma fiable. Requisitos:" },
      {
        type: "list",
        items: [
          "`apiVersion: apps/v1` y `kind: Deployment`, con `metadata.name: web`.",
          "`replicas: 3`.",
          "Un `selector.matchLabels` (p.ej. `app: web`) que coincida con las labels de `template.metadata.labels`.",
          "Un contenedor con nombre, imagen `nginx` con versión fija (p.ej. `nginx:1.27-alpine`, nunca `latest`) y `containerPort: 80`.",
        ],
      },
      { type: "callout", tone: "info", text: "El selector de un Deployment es inmutable y el API server rechaza el objeto si no coincide con las labels de la plantilla." },
    ],
    hints: ["La estructura es `spec.selector.matchLabels` y `spec.template.metadata.labels`, con los mismos pares clave-valor."],
    starterCode: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 1
  template:
    spec:
      containers:
        - name: nginx
          image: nginx:latest
`,
    solution: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
  labels:
    app: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: nginx
          image: nginx:1.27-alpine
          ports:
            - containerPort: 80
              name: http
`,
    checks: [
      {
        name: "es un Deployment apps/v1 llamado web",
        test: (ctx) => {
          const d = docs(ctx)[0];
          if (!d) return "El archivo debe contener un objeto YAML";
          if (d.apiVersion !== "apps/v1" || d.kind !== "Deployment") return "Usa `apiVersion: apps/v1` y `kind: Deployment`";
          return d.metadata?.name === "web" || "El Deployment debe llamarse `web` (metadata.name)";
        },
      },
      {
        name: "tres réplicas",
        test: (ctx) => findKind(ctx, "Deployment")?.spec?.replicas === 3 || "Define `spec.replicas: 3`",
      },
      {
        name: "el selector coincide con las labels de la plantilla",
        test: (ctx) => {
          const d = findKind(ctx, "Deployment");
          const sel = d?.spec?.selector?.matchLabels;
          if (!isObj(sel) || !Object.keys(sel).length) return "Agrega `spec.selector.matchLabels`, p.ej. `app: web`";
          return selectorMatches(sel, d?.spec?.template?.metadata?.labels) || "Las labels de `spec.template.metadata.labels` deben incluir todos los pares de `matchLabels`";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "imagen nginx con versión fija",
        test: (ctx) => {
          const c = containersOf(findKind(ctx, "Deployment"));
          if (!c.length) return "Define al menos un contenedor en `spec.template.spec.containers`";
          const img = c[0]!.image;
          if (typeof img !== "string" || !/(^|\/)nginx[:@]/.test(img)) return "Usa la imagen `nginx` con etiqueta";
          return imagePinned(img) || "Fija la versión de nginx (p.ej. `nginx:1.27-alpine`), nunca `latest`";
        },
      },
      {
        name: "contenedor con nombre",
        test: (ctx) => {
          const c = containersOf(findKind(ctx, "Deployment"));
          return (c.length > 0 && c.every((x) => typeof x.name === "string" && x.name !== "")) || "Cada contenedor necesita un `name`";
        },
      },
      {
        name: "containerPort 80",
        test: (ctx) =>
          containersOf(findKind(ctx, "Deployment")).some((c) => objs(c.ports).some((p) => p.containerPort === 80)) ||
          "Declara `ports: [{ containerPort: 80 }]` en el contenedor",
      },
      {
        name: "réplicas como número entero",
        test: (ctx) => {
          const r = findKind(ctx, "Deployment")?.spec?.replicas;
          return (typeof r === "number" && Number.isInteger(r)) || "`replicas` debe ser un número, no un string";
        },
      },
    ],
  },

  {
    id: "kubernetes-deployment-y-service",
    skillId: "kubernetes",
    kind: "config",
    language: "yaml",
    title: "Deployment con probes y recursos, expuesto por un Service",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "Escribe **dos documentos** separados por `---`: un Deployment `api` y un Service `api` que lo exponga dentro del clúster." },
      {
        type: "list",
        items: [
          "El Deployment usa la imagen `ghcr.io/acme/api` con versión fija y escucha en `containerPort: 8080` con nombre `http`.",
          "El contenedor tiene `readinessProbe` y `livenessProbe` HTTP (p.ej. `/ready` y `/healthz`).",
          "El contenedor define `resources.requests` de `cpu` y `memory`, y `resources.limits.memory`.",
          "El Service es de tipo ClusterIP (explícito o por defecto), escucha en el puerto `80` y su `targetPort` apunta al puerto del contenedor (por número `8080` o por nombre `http`).",
          "El `selector` del Service coincide con las labels de los Pods del Deployment.",
        ],
      },
      { type: "callout", tone: "warning", text: "La liveness no debe comprobar dependencias externas como la base de datos: usa un endpoint que solo verifique que el proceso responde." },
    ],
    hints: [
      "`targetPort: http` funciona si el contenedor declara un puerto con `name: http`.",
      "Las requests de CPU se expresan en milicores, p.ej. `cpu: 250m`.",
    ],
    starterCode: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: ghcr.io/acme/api:1.4.2
          ports:
            - containerPort: 8080
`,
    solution: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
  labels:
    app: api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: ghcr.io/acme/api:1.4.2
          ports:
            - name: http
              containerPort: 8080
          readinessProbe:
            httpGet:
              path: /ready
              port: http
            periodSeconds: 5
          livenessProbe:
            httpGet:
              path: /healthz
              port: http
            periodSeconds: 10
            failureThreshold: 3
          resources:
            requests:
              cpu: 250m
              memory: 256Mi
            limits:
              memory: 256Mi
---
apiVersion: v1
kind: Service
metadata:
  name: api
spec:
  type: ClusterIP
  selector:
    app: api
  ports:
    - name: http
      port: 80
      targetPort: http
`,
    checks: [
      {
        name: "hay un Deployment y un Service llamados api",
        test: (ctx) => {
          if (!findKind(ctx, "Deployment", "api")) return "Falta el Deployment `api`";
          return !!findKind(ctx, "Service", "api") || "Agrega un segundo documento (tras `---`) con un Service llamado `api`";
        },
      },
      {
        name: "el selector del Service coincide con los Pods",
        test: (ctx) => {
          const svc = findKind(ctx, "Service", "api");
          const dep = findKind(ctx, "Deployment", "api");
          if (!svc) return "Falta el Service `api`";
          return selectorMatches(svc.spec?.selector, dep?.spec?.template?.metadata?.labels) || "El `spec.selector` del Service debe coincidir con las labels de la plantilla del Deployment";
        },
      },
      {
        name: "targetPort apunta al puerto del contenedor",
        test: (ctx) => {
          const svc = findKind(ctx, "Service", "api");
          const ports = objs(svc?.spec?.ports);
          if (!ports.length) return "Define `spec.ports` en el Service";
          const cports = containersOf(findKind(ctx, "Deployment", "api")).flatMap((c) => objs(c.ports));
          const ok = ports.some((p) => {
            const t = p.targetPort ?? p.port;
            return cports.some((cp) => (typeof t === "number" && cp.containerPort === t) || (typeof t === "string" && cp.name === t));
          });
          return ok || "`targetPort` debe ser `8080` o el nombre (`http`) de un puerto declarado en el contenedor";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "Service ClusterIP en el puerto 80",
        test: (ctx) => {
          const svc = findKind(ctx, "Service", "api");
          const type = svc?.spec?.type ?? "ClusterIP";
          if (type !== "ClusterIP") return "El Service debe ser de tipo ClusterIP (es para tráfico interno)";
          return objs(svc?.spec?.ports).some((p) => p.port === 80) || "El Service debe escuchar en `port: 80`";
        },
      },
      {
        name: "puerto 8080 con nombre http e imagen fija",
        test: (ctx) => {
          const c = containersOf(findKind(ctx, "Deployment", "api"))[0];
          if (!c) return "Falta el contenedor";
          if (!imagePinned(c.image) || !String(c.image).startsWith("ghcr.io/acme/api")) return "Usa `ghcr.io/acme/api` con versión fija";
          return objs(c.ports).some((p) => p.containerPort === 8080 && p.name === "http") || "Declara el puerto `{ name: http, containerPort: 8080 }`";
        },
      },
      {
        name: "readiness y liveness probes",
        test: (ctx) => {
          const c = containersOf(findKind(ctx, "Deployment", "api"))[0];
          const probe = (p: unknown) => isObj(p) && (isObj(p.httpGet) || isObj(p.grpc) || isObj(p.tcpSocket) || isObj(p.exec));
          if (!probe(c?.readinessProbe)) return "Agrega una `readinessProbe` (p.ej. `httpGet` a `/ready`)";
          return probe(c?.livenessProbe) || "Agrega una `livenessProbe` (p.ej. `httpGet` a `/healthz`)";
        },
      },
      {
        name: "requests de CPU y memoria",
        test: (ctx) => {
          const r = containersOf(findKind(ctx, "Deployment", "api"))[0]?.resources?.requests;
          return (isObj(r) && r.cpu != null && r.memory != null) || "Define `resources.requests.cpu` y `resources.requests.memory`";
        },
      },
      {
        name: "límite de memoria",
        test: (ctx) => {
          const l = containersOf(findKind(ctx, "Deployment", "api"))[0]?.resources?.limits;
          return (isObj(l) && l.memory != null) || "Define `resources.limits.memory` para acotar el consumo";
        },
      },
    ],
  },

  {
    id: "kubernetes-configmap-y-secret",
    skillId: "kubernetes",
    kind: "config",
    language: "yaml",
    title: "Configuración con ConfigMap y Secret",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "El Deployment `api` tiene la configuración y la URL de la base de datos escritas a mano en `env`. Sepáralas en tres documentos:" },
      {
        type: "list",
        items: [
          "Un ConfigMap `api-config` con `LOG_LEVEL: info` y `FEATURE_PAGOS: \"true\"` (todos los valores deben ser **strings**), y una clave `app.yaml` con configuración en varias líneas.",
          "Un Secret `api-secrets` (tipo `Opaque`) con la clave `DATABASE_URL`, usando `stringData`.",
          "El Deployment `api` carga todo el ConfigMap con `envFrom` + `configMapRef`.",
          "La variable `DATABASE_URL` sale del Secret con `valueFrom.secretKeyRef` (nombre `api-secrets`, clave `DATABASE_URL`); ninguna variable con valor literal contiene la URL.",
          "El ConfigMap también se monta como volumen de solo lectura en `/etc/api`.",
        ],
      },
      { type: "callout", tone: "info", text: "En YAML, `true` sin comillas es un booleano y `8080` es un número. Los valores de `data` de un ConfigMap deben ser strings: ponlos entre comillas." },
    ],
    hints: ["Un volumen de ConfigMap se declara en `spec.template.spec.volumes` con `configMap: { name: api-config }` y se monta en el contenedor con `volumeMounts`."],
    starterCode: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: ghcr.io/acme/api:1.4.2
          env:
            - name: LOG_LEVEL
              value: info
            - name: DATABASE_URL
              value: postgres://app:s3cr3t@db:5432/app
`,
    solution: `apiVersion: v1
kind: ConfigMap
metadata:
  name: api-config
data:
  LOG_LEVEL: info
  FEATURE_PAGOS: "true"
  app.yaml: |
    cache:
      ttlSeconds: 300
---
apiVersion: v1
kind: Secret
metadata:
  name: api-secrets
type: Opaque
stringData:
  DATABASE_URL: postgres://app:s3cr3t@db:5432/app
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: ghcr.io/acme/api:1.4.2
          envFrom:
            - configMapRef:
                name: api-config
          env:
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: api-secrets
                  key: DATABASE_URL
          volumeMounts:
            - name: config
              mountPath: /etc/api
              readOnly: true
      volumes:
        - name: config
          configMap:
            name: api-config
`,
    checks: [
      {
        name: "existen ConfigMap, Secret y Deployment",
        test: (ctx) => {
          if (!findKind(ctx, "ConfigMap", "api-config")) return "Falta el ConfigMap `api-config`";
          if (!findKind(ctx, "Secret", "api-secrets")) return "Falta el Secret `api-secrets`";
          return !!findKind(ctx, "Deployment", "api") || "Falta el Deployment `api`";
        },
      },
      {
        name: "el Deployment carga el ConfigMap con envFrom",
        test: (ctx) => {
          const c = containersOf(findKind(ctx, "Deployment", "api"));
          return c.some((x) => objs(x.envFrom).some((e) => e.configMapRef?.name === "api-config")) || "Agrega `envFrom: [{ configMapRef: { name: api-config } }]` al contenedor";
        },
      },
      {
        name: "DATABASE_URL desde el Secret",
        test: (ctx) => {
          const env = containersOf(findKind(ctx, "Deployment", "api")).flatMap((x) => objs(x.env));
          const v = env.find((e) => e.name === "DATABASE_URL");
          const ref = v?.valueFrom?.secretKeyRef;
          return (isObj(ref) && ref.name === "api-secrets" && ref.key === "DATABASE_URL") || "Define `DATABASE_URL` con `valueFrom.secretKeyRef` (name: api-secrets, key: DATABASE_URL)";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "valores del ConfigMap como strings",
        test: (ctx) => {
          const data = findKind(ctx, "ConfigMap", "api-config")?.data;
          if (!isObj(data)) return "El ConfigMap necesita una sección `data`";
          const bad = Object.entries(data).find(([, v]) => typeof v !== "string");
          if (bad) return `El valor de \`${bad[0]}\` no es un string: ponlo entre comillas`;
          if (data.LOG_LEVEL !== "info" || data.FEATURE_PAGOS !== "true") return "Incluye `LOG_LEVEL: info` y `FEATURE_PAGOS: \"true\"`";
          return (typeof data["app.yaml"] === "string" && data["app.yaml"].includes("\n")) || "Agrega la clave `app.yaml` con un bloque de varias líneas (`|`)";
        },
      },
      {
        name: "Secret Opaque con stringData.DATABASE_URL",
        test: (ctx) => {
          const s = findKind(ctx, "Secret", "api-secrets");
          if ((s?.type ?? "Opaque") !== "Opaque") return "Usa `type: Opaque`";
          return (isObj(s?.stringData) && typeof s.stringData.DATABASE_URL === "string" && s.stringData.DATABASE_URL !== "") || "Pon `DATABASE_URL` en `stringData` del Secret";
        },
      },
      {
        name: "sin secretos literales en el Deployment",
        test: (ctx) => {
          const env = containersOf(findKind(ctx, "Deployment", "api")).flatMap((x) => objs(x.env));
          const leak = env.find((e) => typeof e.value === "string" && /postgres(ql)?:\/\/|s3cr3t/i.test(e.value));
          return !leak || `La variable \`${leak.name}\` tiene la URL en texto plano: muévela al Secret`;
        },
      },
      {
        name: "ConfigMap montado en /etc/api solo lectura",
        test: (ctx) => {
          const dep = findKind(ctx, "Deployment", "api");
          const vol = objs(podSpec(dep)?.volumes).find((v) => v.configMap?.name === "api-config");
          if (!vol) return "Declara un volumen con `configMap: { name: api-config }`";
          const m = containersOf(dep).flatMap((c) => objs(c.volumeMounts)).find((x) => x.name === vol.name);
          if (!m || m.mountPath !== "/etc/api") return `Monta el volumen \`${vol.name}\` en \`/etc/api\``;
          return m.readOnly === true || "Marca el montaje con `readOnly: true`";
        },
      },
    ],
  },

  {
    id: "kubernetes-pod-endurecido",
    skillId: "kubernetes",
    kind: "config",
    language: "yaml",
    title: "Un Deployment que cumple Pod Security «restricted»",
    difficulty: 3,
    minutes: 25,
    prompt: [
      { type: "p", text: "El namespace `pagos` va a aplicar el perfil **restricted** de Pod Security Standards. Escribe dos documentos: el Namespace y un Deployment `api` que pase la admisión y además siga buenas prácticas." },
      {
        type: "list",
        ordered: true,
        items: [
          "Namespace `pagos` con la label `pod-security.kubernetes.io/enforce: restricted`.",
          "Deployment `api` en `metadata.namespace: pagos`, con imagen de versión fija o digest.",
          "A nivel de Pod: `runAsNonRoot: true`, `seccompProfile.type: RuntimeDefault` y `automountServiceAccountToken: false`.",
          "En cada contenedor: `allowPrivilegeEscalation: false`, `readOnlyRootFilesystem: true` y `capabilities.drop` con `ALL`.",
          "Si defines `runAsUser`, no puede ser 0. Nada de `privileged`, `hostNetwork`, `hostPID` ni `hostPath`.",
          "Como la raíz es de solo lectura, monta un volumen `emptyDir` en `/tmp`.",
        ],
      },
      { type: "callout", tone: "tip", text: "Puedes poner `seccompProfile` a nivel de Pod para que aplique a todos los contenedores; `allowPrivilegeEscalation` y `capabilities` solo existen a nivel de contenedor." },
    ],
    hints: [
      "Pod: `spec.template.spec.securityContext`. Contenedor: `spec.template.spec.containers[].securityContext`.",
      "`kubectl apply --dry-run=server` te diría qué campos incumple el perfil restricted.",
    ],
    starterCode: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: ghcr.io/acme/pagos-api:latest
          securityContext:
            privileged: true
            runAsUser: 0
`,
    solution: `apiVersion: v1
kind: Namespace
metadata:
  name: pagos
  labels:
    pod-security.kubernetes.io/enforce: restricted
    pod-security.kubernetes.io/warn: restricted
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
  namespace: pagos
spec:
  replicas: 2
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      automountServiceAccountToken: false
      securityContext:
        runAsNonRoot: true
        runAsUser: 10001
        runAsGroup: 10001
        seccompProfile:
          type: RuntimeDefault
      containers:
        - name: api
          image: ghcr.io/acme/pagos-api:2.3.1
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities:
              drop: ["ALL"]
          volumeMounts:
            - name: tmp
              mountPath: /tmp
      volumes:
        - name: tmp
          emptyDir: {}
`,
    checks: [
      {
        name: "Namespace con enforce restricted",
        test: (ctx) => {
          const n = findKind(ctx, "Namespace", "pagos");
          if (!n) return "Agrega un documento `kind: Namespace` llamado `pagos`";
          return n.metadata?.labels?.["pod-security.kubernetes.io/enforce"] === "restricted" || "Agrega la label `pod-security.kubernetes.io/enforce: restricted` al Namespace";
        },
      },
      {
        name: "runAsNonRoot y seccomp RuntimeDefault",
        test: (ctx) => {
          const dep = findKind(ctx, "Deployment", "api");
          const ps = podSpec(dep);
          const cs = containersOf(dep);
          if (!cs.length) return "Falta el Deployment `api` con contenedores";
          const nonRoot = ps?.securityContext?.runAsNonRoot === true || cs.every((c) => c.securityContext?.runAsNonRoot === true);
          if (!nonRoot) return "Define `runAsNonRoot: true` en el securityContext del Pod";
          const sec = (o: unknown) => isObj(o) && (o as Obj).seccompProfile?.type;
          const seccomp = ["RuntimeDefault", "Localhost"].includes(sec(ps?.securityContext)) || cs.every((c) => ["RuntimeDefault", "Localhost"].includes(sec(c.securityContext)));
          return seccomp || "Define `seccompProfile: { type: RuntimeDefault }`";
        },
      },
      {
        name: "contenedores sin escalada ni capabilities",
        test: (ctx) => {
          const cs = containersOf(findKind(ctx, "Deployment", "api"));
          if (!cs.length) return "Falta el Deployment `api` con contenedores";
          for (const c of cs) {
            const sc = c.securityContext;
            if (sc?.allowPrivilegeEscalation !== false) return `Pon \`allowPrivilegeEscalation: false\` en el contenedor \`${c.name}\``;
            const drop = arr(sc?.capabilities?.drop).map((x) => String(x).toUpperCase());
            if (!drop.includes("ALL")) return `Agrega \`capabilities: { drop: [\"ALL\"] }\` en \`${c.name}\``;
          }
          return true;
        },
      },
    ],
    hiddenChecks: [
      {
        name: "Deployment en el namespace pagos con imagen fija",
        test: (ctx) => {
          const dep = findKind(ctx, "Deployment", "api");
          if (ns(dep) !== "pagos") return "Pon `metadata.namespace: pagos` en el Deployment";
          return containersOf(dep).every((c) => imagePinned(c.image)) || "Usa una imagen con versión fija o digest, nunca `latest`";
        },
      },
      {
        name: "raíz de solo lectura con emptyDir en /tmp",
        test: (ctx) => {
          const dep = findKind(ctx, "Deployment", "api");
          const cs = containersOf(dep);
          if (!cs.length || !cs.every((c) => c.securityContext?.readOnlyRootFilesystem === true)) return "Pon `readOnlyRootFilesystem: true` en cada contenedor";
          const vols = objs(podSpec(dep)?.volumes).filter((v) => "emptyDir" in v).map((v) => v.name);
          const ok = cs.some((c) => objs(c.volumeMounts).some((m) => m.mountPath === "/tmp" && vols.includes(m.name)));
          return ok || "Monta un volumen `emptyDir` en `/tmp`";
        },
      },
      {
        name: "sin token de ServiceAccount montado",
        test: (ctx) => podSpec(findKind(ctx, "Deployment", "api"))?.automountServiceAccountToken === false || "Agrega `automountServiceAccountToken: false` al spec del Pod",
      },
      {
        name: "sin root, privileged ni acceso al host",
        test: (ctx) => {
          const dep = findKind(ctx, "Deployment", "api");
          const ps = podSpec(dep);
          if (!ps) return "Falta el spec del Pod";
          if (ps.hostNetwork === true || ps.hostPID === true || ps.hostIPC === true) return "Quita `hostNetwork`, `hostPID` y `hostIPC`";
          if (objs(ps.volumes).some((v) => "hostPath" in v)) return "No uses volúmenes `hostPath`";
          if (ps.securityContext?.runAsUser === 0) return "`runAsUser` no puede ser 0";
          for (const c of containersOf(dep)) {
            if (c.securityContext?.privileged === true) return `Quita \`privileged: true\` de \`${c.name}\``;
            if (c.securityContext?.runAsUser === 0) return `\`runAsUser\` no puede ser 0 en \`${c.name}\``;
            if (arr(c.securityContext?.capabilities?.add).length) return `No añadas capabilities en \`${c.name}\``;
          }
          return true;
        },
      },
    ],
  },

  {
    id: "kubernetes-networkpolicy-y-rbac",
    skillId: "kubernetes",
    kind: "config",
    language: "yaml",
    title: "Aislar la red y aplicar mínimo privilegio",
    difficulty: 3,
    minutes: 25,
    prompt: [
      { type: "p", text: "En el namespace `tienda` hay Pods `app: frontend` y `app: api`. Hoy todo puede hablar con todo y un job de informes usa `cluster-admin`. Escribe estos documentos, todos con `metadata.namespace: tienda`:" },
      {
        type: "list",
        ordered: true,
        items: [
          "NetworkPolicy `denegar-ingress`: selecciona **todos** los Pods (`podSelector: {}`), `policyTypes: [Ingress]` y ninguna regla de ingreso.",
          "NetworkPolicy `api-desde-frontend`: se aplica a `app: api` y solo permite tráfico desde Pods `app: frontend` al puerto TCP `8080`.",
          "ServiceAccount `informes`.",
          "Role `leer-configmaps` que solo permite `get`, `list` y `watch` sobre `configmaps` (sin comodines ni secrets).",
          "RoleBinding que asigna ese Role a la ServiceAccount `informes`.",
        ],
      },
      { type: "callout", tone: "warning", text: "Una regla `ingress: [{}]` o un `from` con `podSelector: {}` permite tráfico desde cualquier Pod: justo lo contrario de lo que buscas." },
    ],
    hints: [
      "Los ConfigMaps pertenecen al grupo de API core: `apiGroups: [\"\"]`.",
      "En el RoleBinding, `roleRef` necesita `kind: Role`, `name` y `apiGroup: rbac.authorization.k8s.io`.",
    ],
    starterCode: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api-desde-frontend
  namespace: tienda
spec:
  podSelector:
    matchLabels:
      app: api
  ingress:
    - {}
---
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata:
  name: informes-admin
subjects:
  - kind: ServiceAccount
    name: informes
    namespace: tienda
roleRef:
  kind: ClusterRole
  name: cluster-admin
  apiGroup: rbac.authorization.k8s.io
`,
    solution: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: denegar-ingress
  namespace: tienda
spec:
  podSelector: {}
  policyTypes:
    - Ingress
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api-desde-frontend
  namespace: tienda
spec:
  podSelector:
    matchLabels:
      app: api
  policyTypes:
    - Ingress
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: frontend
      ports:
        - protocol: TCP
          port: 8080
---
apiVersion: v1
kind: ServiceAccount
metadata:
  name: informes
  namespace: tienda
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: leer-configmaps
  namespace: tienda
rules:
  - apiGroups: [""]
    resources: ["configmaps"]
    verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: informes-leer-configmaps
  namespace: tienda
subjects:
  - kind: ServiceAccount
    name: informes
    namespace: tienda
roleRef:
  kind: Role
  name: leer-configmaps
  apiGroup: rbac.authorization.k8s.io
`,
    checks: [
      {
        name: "política de denegación por defecto",
        test: (ctx) => {
          const p = findKind(ctx, "NetworkPolicy", "denegar-ingress");
          if (!p) return "Agrega la NetworkPolicy `denegar-ingress`";
          const sel = p.spec?.podSelector;
          if (!isObj(sel) || Object.keys(sel).some((k) => (isObj(sel[k]) ? Object.keys(sel[k]).length : arr(sel[k]).length) > 0)) return "Usa `podSelector: {}` para seleccionar todos los Pods del namespace";
          if (!arr(p.spec?.policyTypes).includes("Ingress")) return "Incluye `policyTypes: [Ingress]`";
          return arr(p.spec?.ingress).length === 0 || "La política de denegación no debe tener reglas `ingress`";
        },
      },
      {
        name: "api solo acepta tráfico de frontend",
        test: (ctx) => {
          const p = findKind(ctx, "NetworkPolicy", "api-desde-frontend");
          if (!p) return "Agrega la NetworkPolicy `api-desde-frontend`";
          if (p.spec?.podSelector?.matchLabels?.app !== "api") return "La política debe aplicarse a los Pods `app: api`";
          const rules = objs(p.spec?.ingress);
          if (!rules.length) return "Agrega una regla `ingress` con `from`";
          const okFrom = rules.every((r) => {
            const from = objs(r.from);
            return from.length > 0 && from.every((f) => f.podSelector?.matchLabels?.app === "frontend" && !("ipBlock" in f) && !("namespaceSelector" in f));
          });
          return okFrom || "Cada regla debe tener `from` con `podSelector.matchLabels.app: frontend` (y nada más amplio)";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "solo el puerto TCP 8080",
        test: (ctx) => {
          const rules = objs(findKind(ctx, "NetworkPolicy", "api-desde-frontend")?.spec?.ingress);
          if (!rules.length) return "Falta la regla de ingreso";
          const ok = rules.every((r) => {
            const ports = objs(r.ports);
            return ports.length > 0 && ports.every((pt) => pt.port === 8080 && (pt.protocol ?? "TCP") === "TCP" && pt.endPort == null);
          });
          return ok || "Limita la regla a `ports: [{ protocol: TCP, port: 8080 }]`";
        },
      },
      {
        name: "Role de solo lectura sobre configmaps",
        test: (ctx) => {
          const r = findKind(ctx, "Role", "leer-configmaps");
          if (!r) return "Agrega el Role `leer-configmaps`";
          const rules = objs(r.rules);
          if (!rules.length) return "El Role necesita `rules`";
          const allowed = new Set(["get", "list", "watch"]);
          for (const rule of rules) {
            const res = arr(rule.resources).map(String);
            const verbs = arr(rule.verbs).map(String);
            if (res.includes("*") || verbs.includes("*") || arr(rule.apiGroups).includes("*")) return "No uses comodines `*` en el Role";
            if (res.some((x) => x !== "configmaps")) return "El Role solo debe dar acceso a `configmaps`";
            if (verbs.some((v) => !allowed.has(v))) return "Solo se permiten los verbos `get`, `list` y `watch`";
          }
          return rules.some((x) => arr(x.resources).includes("configmaps") && arr(x.apiGroups).includes("")) || "Incluye `apiGroups: [\"\"]` y `resources: [configmaps]`";
        },
      },
      {
        name: "RoleBinding a la ServiceAccount informes",
        test: (ctx) => {
          if (!findKind(ctx, "ServiceAccount", "informes")) return "Agrega la ServiceAccount `informes`";
          const b = allKind(ctx, "RoleBinding").find((x) => x.roleRef?.name === "leer-configmaps");
          if (!b) return "Agrega un RoleBinding cuyo `roleRef.name` sea `leer-configmaps`";
          if (b.roleRef?.kind !== "Role" || b.roleRef?.apiGroup !== "rbac.authorization.k8s.io") return "`roleRef` debe tener `kind: Role` y `apiGroup: rbac.authorization.k8s.io`";
          return objs(b.subjects).some((s) => s.kind === "ServiceAccount" && s.name === "informes" && (s.namespace ?? ns(b)) === "tienda") || "El sujeto debe ser la ServiceAccount `informes` del namespace `tienda`";
        },
      },
      {
        name: "sin cluster-admin ni objetos de clúster",
        test: (ctx) => {
          const bad = docs(ctx).find((o) => o.kind === "ClusterRoleBinding" || o.kind === "ClusterRole" || o.roleRef?.name === "cluster-admin");
          return !bad || `Elimina \`${bad.kind} ${bad.metadata?.name ?? ""}\`: no hace falta ningún permiso a nivel de clúster`;
        },
      },
      {
        name: "todo en el namespace tienda",
        test: (ctx) => {
          const ds = docs(ctx);
          if (!ds.length) return "El archivo está vacío";
          const out = ds.find((o) => ns(o) !== "tienda");
          return !out || `Pon \`metadata.namespace: tienda\` en \`${out.kind} ${out.metadata?.name ?? ""}\``;
        },
      },
    ],
  },
];

export default exercises;
