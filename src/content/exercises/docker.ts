import type { Exercise, ConfigContext } from "../exercise-types";

// ───────────── Utilidades de chequeo (solo servidor) ─────────────

/** Instrucciones lógicas de un Dockerfile: une líneas con `\` y omite comentarios. */
function instructions(raw: string): string[] {
  const out: string[] = [];
  let cur = "";
  for (const l of raw.replace(/\r\n?/g, "\n").split("\n")) {
    const line = l.trim();
    if (line.startsWith("#")) continue;
    if (!cur && !line) continue;
    if (line.endsWith("\\")) {
      cur += line.slice(0, -1).trim() + " ";
      continue;
    }
    cur += line;
    if (cur.trim()) out.push(cur.trim());
    cur = "";
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const is = (inst: string, kw: string) => new RegExp(`^${kw}\\s`, "i").test(inst);

interface Stage {
  from: string;
  image: string;
  name?: string;
  body: string[];
}

function stages(raw: string): Stage[] {
  const res: Stage[] = [];
  for (const inst of instructions(raw)) {
    if (is(inst, "FROM")) {
      const toks = inst.split(/\s+/).slice(1).filter((t) => !t.startsWith("--"));
      const asIdx = toks.findIndex((t) => /^as$/i.test(t));
      res.push({ from: inst, image: toks[0] ?? "", name: asIdx >= 0 ? toks[asIdx + 1]?.toLowerCase() : undefined, body: [] });
    } else if (res.length) {
      res[res.length - 1]!.body.push(inst);
    }
  }
  return res;
}

function pinned(image: string, stageNames: string[]): boolean {
  if (!image) return false;
  if (stageNames.includes(image.toLowerCase())) return true;
  if (image === "scratch") return true;
  if (/@sha256:[a-f0-9]{16,}/i.test(image)) return true;
  const lastSeg = image.split("/").pop() ?? "";
  const tag = lastSeg.includes(":") ? lastSeg.split(":").pop()! : "";
  return /\d/.test(tag) && !/latest/i.test(tag);
}

function lastUserNonRoot(body: string[]): boolean {
  const u = [...body].reverse().find((i) => is(i, "USER"));
  if (!u) return false;
  const who = u.split(/\s+/)[1] ?? "";
  const user = who.split(":")[0] ?? "";
  return !!user && !/^(root|0)$/i.test(user);
}

const isExecForm = (inst: string) => /^(CMD|ENTRYPOINT)\s*\[/i.test(inst);

/** Raíz de un documento compose. */
function compose(ctx: ConfigContext): Record<string, any> | null {
  const d = ctx.data;
  return d && typeof d === "object" && !Array.isArray(d) ? (d as Record<string, any>) : null;
}
function service(ctx: ConfigContext, name: string): Record<string, any> | null {
  const s = compose(ctx)?.services?.[name];
  return s && typeof s === "object" && !Array.isArray(s) ? s : null;
}
function asList(v: unknown): unknown[] {
  return Array.isArray(v) ? v : v == null ? [] : [v];
}
/** Volúmenes de un servicio como pares {source, target}. */
function serviceVolumes(s: Record<string, any> | null): { source: string; target: string }[] {
  return asList(s?.volumes).flatMap((v) => {
    if (typeof v === "string") {
      const [source = "", target = ""] = v.split(":");
      return [{ source, target }];
    }
    if (v && typeof v === "object") {
      const o = v as Record<string, unknown>;
      return [{ source: String(o.source ?? ""), target: String(o.target ?? "") }];
    }
    return [];
  });
}
/** Puertos publicados como {hostIp, published, target}. */
function servicePorts(s: Record<string, any> | null): { hostIp: string; published: string; target: string }[] {
  return asList(s?.ports).flatMap((p) => {
    if (typeof p === "number") return [{ hostIp: "", published: "", target: String(p) }];
    if (typeof p === "string") {
      const parts = p.split("/")[0]!.split(":");
      if (parts.length === 3) return [{ hostIp: parts[0]!, published: parts[1]!, target: parts[2]! }];
      if (parts.length === 2) return [{ hostIp: "", published: parts[0]!, target: parts[1]! }];
      return [{ hostIp: "", published: "", target: parts[0]! }];
    }
    if (p && typeof p === "object") {
      const o = p as Record<string, unknown>;
      return [{ hostIp: String(o.host_ip ?? ""), published: String(o.published ?? ""), target: String(o.target ?? "") }];
    }
    return [];
  });
}
/** Variables de entorno (mapa o lista) como objeto. */
function envOf(s: Record<string, any> | null): Record<string, string> {
  const e = s?.environment;
  const out: Record<string, string> = {};
  if (Array.isArray(e)) {
    for (const x of e) {
      if (typeof x !== "string") continue;
      const i = x.indexOf("=");
      if (i > 0) out[x.slice(0, i)] = x.slice(i + 1);
      else out[x] = "";
    }
  } else if (e && typeof e === "object") {
    for (const [k, v] of Object.entries(e)) out[k] = v == null ? "" : String(v);
  }
  return out;
}

// ───────────── Ejercicios ─────────────

const exercises: Exercise[] = [
  {
    id: "docker-dockerfile-api-python",
    skillId: "docker",
    kind: "config",
    language: "dockerfile",
    title: "Dockerfile correcto para una API en Python",
    difficulty: 1,
    minutes: 12,
    prompt: [
      { type: "p", text: "Tienes una API FastAPI con `requirements.txt` y `main.py`. El Dockerfile actual funciona, pero reinstala todas las dependencias en cada cambio de código, corre como root y usa una imagen sin versión. Reescríbelo cumpliendo estos requisitos:" },
      {
        type: "list",
        items: [
          "Imagen base `python` con versión fija (p.ej. `python:3.13-slim`), nunca `latest` ni sin etiqueta.",
          "Define `WORKDIR /app`.",
          "Copia `requirements.txt` e instala las dependencias con `pip install --no-cache-dir` **antes** de copiar el resto del código.",
          "Crea o usa un usuario sin privilegios y decláralo con `USER`.",
          "Documenta el puerto con `EXPOSE 8000`.",
          "Arranca con `CMD` en forma exec, p.ej. `CMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]`.",
        ],
      },
      { type: "callout", tone: "tip", text: "Ordena las instrucciones de la que menos cambia a la que más cambia para aprovechar la caché de capas." },
    ],
    hints: [
      "`RUN useradd --uid 10001 --no-create-home appuser` crea un usuario en imágenes Debian slim.",
      "La forma exec usa un array JSON con comillas dobles.",
    ],
    starterCode: `FROM python
COPY . /app
RUN pip install -r /app/requirements.txt
CMD python /app/main.py
`,
    solution: `FROM python:3.13-slim
ENV PYTHONUNBUFFERED=1
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN useradd --uid 10001 --no-create-home appuser
USER appuser
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
`,
    checks: [
      {
        name: "imagen base python con versión fija",
        test: ({ raw }) => {
          const st = stages(raw);
          const img = st[0]?.image ?? "";
          if (!/^(docker\.io\/)?(library\/)?python[:@]/i.test(img)) return "Usa una imagen base `python` con etiqueta, p.ej. `FROM python:3.13-slim`";
          return pinned(img, []) || "Fija la versión de la imagen base (p.ej. `python:3.13-slim`) y evita `latest`";
        },
      },
      {
        name: "define WORKDIR",
        test: ({ raw }) => instructions(raw).some((i) => is(i, "WORKDIR")) || "Agrega `WORKDIR /app` en lugar de usar rutas absolutas en cada instrucción",
      },
      {
        name: "CMD en forma exec",
        test: ({ raw }) => {
          const c = [...instructions(raw)].reverse().find((i) => is(i, "CMD") || /^CMD\[/i.test(i) || is(i, "ENTRYPOINT"));
          return (c && isExecForm(c)) || "Usa la forma exec: `CMD [\"uvicorn\", \"main:app\", ...]`, para que el proceso sea PID 1 y reciba SIGTERM";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "dependencias antes que el código (caché)",
        test: ({ raw }) => {
          const ins = instructions(raw);
          const req = ins.findIndex((i) => is(i, "COPY") && /requirements[^\s]*\.txt/i.test(i) && !/^COPY\s+(--\S+\s+)*\.\s/i.test(i));
          const pip = ins.findIndex((i) => is(i, "RUN") && /pip\s+install/i.test(i) && /-r\s/.test(i));
          const all = ins.findIndex((i) => is(i, "COPY") && /^COPY\s+(--\S+\s+)*\.\s/i.test(i));
          if (req < 0) return "Copia `requirements.txt` en una instrucción COPY propia";
          if (pip < 0) return "Instala las dependencias con `RUN pip install ... -r requirements.txt`";
          if (all < 0) return "Copia el resto del código con `COPY . .` después de instalar dependencias";
          return (req < pip && pip < all) || "Orden correcto: COPY requirements.txt → RUN pip install → COPY . .";
        },
      },
      {
        name: "pip sin caché",
        test: ({ raw }) => instructions(raw).some((i) => is(i, "RUN") && /pip\s+install/i.test(i) && /--no-cache-dir/.test(i)) || "Agrega `--no-cache-dir` a `pip install` para no guardar la caché en la imagen",
      },
      {
        name: "corre como usuario no root",
        test: ({ raw }) => lastUserNonRoot(instructions(raw)) || "Declara `USER` con un usuario sin privilegios (no root ni 0)",
      },
      {
        name: "EXPOSE 8000",
        test: ({ raw }) => instructions(raw).some((i) => is(i, "EXPOSE") && /\b8000\b/.test(i)) || "Documenta el puerto con `EXPOSE 8000`",
      },
    ],
  },

  {
    id: "docker-multi-stage-go",
    skillId: "docker",
    kind: "config",
    language: "dockerfile",
    title: "Build multi-stage para un servicio en Go",
    difficulty: 2,
    minutes: 18,
    prompt: [
      { type: "p", text: "El servicio `./cmd/api` está escrito en Go. La imagen actual pesa casi 1 GB porque lleva el compilador a producción. Conviértela en un build **multi-stage**:" },
      {
        type: "list",
        items: [
          "Una primera etapa con nombre (p.ej. `FROM golang:1.25 AS build`) basada en una imagen `golang` con versión fija.",
          "Copia `go.mod` y `go.sum` y ejecuta `go mod download` **antes** de copiar el resto del código.",
          "Compila un binario estático con `CGO_ENABLED=0`.",
          "Una etapa final que **no** sea `golang`: `gcr.io/distroless/static-debian12`, `scratch` o `alpine` con versión.",
          "La etapa final copia el binario con `COPY --from=<nombre-de-la-etapa>`.",
          "La etapa final corre como usuario no root y arranca con `ENTRYPOINT` o `CMD` en forma exec.",
        ],
      },
      { type: "callout", tone: "info", text: "La imagen distroless `static-debian12:nonroot` ya incluye el usuario `nonroot` (UID 65532). Con `scratch` puedes usar `USER 65532:65532`." },
    ],
    hints: ["Recuerda nombrar la etapa con `AS build` y referenciarla igual en `COPY --from=build`."],
    starterCode: `FROM golang:1.25
WORKDIR /src
COPY . .
RUN go build -o /api ./cmd/api
CMD ["/api"]
`,
    solution: `FROM golang:1.25 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/api ./cmd/api

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /out/api /api
USER nonroot:nonroot
EXPOSE 8080
ENTRYPOINT ["/api"]
`,
    checks: [
      {
        name: "al menos dos etapas",
        test: ({ raw }) => stages(raw).length >= 2 || "Usa al menos dos instrucciones FROM: una para compilar y otra final",
      },
      {
        name: "la etapa final no es golang",
        test: ({ raw }) => {
          const st = stages(raw);
          const last = st[st.length - 1];
          if (!last) return "Falta FROM";
          if (st.length < 2) return "Agrega una etapa final distinta de la de compilación";
          return !/golang/i.test(last.image) || "La etapa final debe usar una imagen mínima (distroless, scratch o alpine), no `golang`";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "primera etapa golang con versión y nombre",
        test: ({ raw }) => {
          const s0 = stages(raw)[0];
          if (!s0 || !/golang/i.test(s0.image)) return "La primera etapa debe basarse en una imagen `golang`";
          if (!pinned(s0.image, [])) return "Fija la versión de golang, p.ej. `golang:1.25`";
          return !!s0.name || "Nombra la etapa de compilación con `AS build`";
        },
      },
      {
        name: "COPY --from referencia una etapa existente",
        test: ({ raw }) => {
          const st = stages(raw);
          const last = st[st.length - 1];
          const names = st.slice(0, -1).map((s) => s.name).filter(Boolean) as string[];
          const cp = last?.body.find((i) => is(i, "COPY") && /--from=/i.test(i));
          if (!cp) return "En la etapa final copia el binario con `COPY --from=build ...`";
          const ref = /--from=(\S+)/i.exec(cp)?.[1]?.toLowerCase() ?? "";
          return names.includes(ref) || /^\d+$/.test(ref) || `\`--from=${ref}\` no coincide con el nombre de ninguna etapa anterior`;
        },
      },
      {
        name: "binario estático con CGO_ENABLED=0",
        test: ({ raw }) => {
          const ins = instructions(raw);
          return ins.some((i) => (is(i, "RUN") || is(i, "ENV") || is(i, "ARG")) && /CGO_ENABLED=0/.test(i)) || "Compila con `CGO_ENABLED=0` para obtener un binario estático que funcione en distroless o scratch";
        },
      },
      {
        name: "go mod download antes de copiar el código",
        test: ({ raw }) => {
          const body = stages(raw)[0]?.body ?? [];
          const mod = body.findIndex((i) => is(i, "COPY") && /go\.mod/.test(i));
          const dl = body.findIndex((i) => is(i, "RUN") && /go\s+mod\s+download/.test(i));
          const all = body.findIndex((i) => /^COPY\s+(--\S+\s+)*\.\s/i.test(i));
          if (mod < 0 || dl < 0) return "Copia `go.mod go.sum` y ejecuta `go mod download` en una capa propia";
          return (mod < dl && (all < 0 || dl < all)) || "Orden: COPY go.mod go.sum → RUN go mod download → COPY . .";
        },
      },
      {
        name: "etapa final no root y forma exec",
        test: ({ raw }) => {
          const st = stages(raw);
          const body = st[st.length - 1]?.body ?? [];
          const finalImg = st[st.length - 1]?.image ?? "";
          const user = lastUserNonRoot(body) || (/:nonroot\b/.test(finalImg) && !body.some((i) => /^USER\s+(root|0)\b/i.test(i)));
          if (!user) return "La etapa final debe correr como usuario no root (USER nonroot o un UID distinto de 0)";
          const start = [...body].reverse().find((i) => /^(CMD|ENTRYPOINT)/i.test(i));
          return (start && isExecForm(start)) || "Arranca con `ENTRYPOINT [\"/api\"]` en forma exec";
        },
      },
    ],
  },

  {
    id: "docker-compose-api-y-base-de-datos",
    skillId: "docker",
    kind: "config",
    language: "yaml",
    title: "Compose: API y Postgres bien conectados",
    difficulty: 2,
    minutes: 18,
    prompt: [
      { type: "p", text: "Corrige este `compose.yaml` con una API (`api`, puerto interno 3000) y una base de datos Postgres (`db`). Requisitos:" },
      {
        type: "list",
        items: [
          "Servicios llamados exactamente `api` y `db`.",
          "`db` usa `postgres` con una versión fija (p.ej. `postgres:17`).",
          "Los datos de Postgres (`/var/lib/postgresql/data`) se guardan en un **volumen con nombre** declarado en la sección `volumes:` de nivel superior.",
          "`db` tiene un `healthcheck` (p.ej. con `pg_isready`) y `api` espera a que esté sano con `depends_on` y `condition: service_healthy`.",
          "`db` **no** publica puertos.",
          "`api` publica su puerto 3000 en el 8080 del host, solo en `127.0.0.1`.",
          "La contraseña no está escrita en el archivo: usa interpolación (`\${POSTGRES_PASSWORD}`) o `POSTGRES_PASSWORD_FILE` con un secreto.",
        ],
      },
      { type: "callout", tone: "warning", text: "`depends_on` en su forma corta solo ordena el arranque; no espera a que Postgres acepte conexiones." },
    ],
    hints: [
      "La forma larga es `depends_on: { db: { condition: service_healthy } }`.",
      "Un puerto ligado a localhost se escribe `\"127.0.0.1:8080:3000\"`.",
    ],
    starterCode: `services:
  api:
    build: .
    ports:
      - "8080:3000"
    depends_on:
      - db
  db:
    image: postgres:latest
    ports:
      - "5432:5432"
    environment:
      POSTGRES_PASSWORD: supersecreto
`,
    solution: `services:
  api:
    build: .
    ports:
      - "127.0.0.1:8080:3000"
    environment:
      DATABASE_URL: postgres://app:\${POSTGRES_PASSWORD}@db:5432/app
    depends_on:
      db:
        condition: service_healthy
    restart: unless-stopped

  db:
    image: postgres:17
    environment:
      POSTGRES_USER: app
      POSTGRES_DB: app
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD:?falta POSTGRES_PASSWORD}
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d app"]
      interval: 5s
      timeout: 3s
      retries: 10

volumes:
  pgdata:
`,
    checks: [
      {
        name: "existen los servicios api y db",
        test: (ctx) => (service(ctx, "api") && service(ctx, "db") ? true : "Define los servicios `api` y `db` dentro de `services:`"),
      },
      {
        name: "postgres con versión fija",
        test: (ctx) => {
          const img = String(service(ctx, "db")?.image ?? "");
          if (!/^(docker\.io\/)?(library\/)?postgres[:@]/.test(img)) return "`db` debe usar la imagen `postgres` con etiqueta, p.ej. `postgres:17`";
          return pinned(img, []) || "Fija la versión de Postgres (p.ej. `postgres:17`), nunca `latest`";
        },
      },
      {
        name: "datos en un volumen con nombre declarado",
        test: (ctx) => {
          const v = serviceVolumes(service(ctx, "db")).find((x) => x.target.replace(/\/$/, "") === "/var/lib/postgresql/data");
          if (!v) return "Monta un volumen en `/var/lib/postgresql/data` dentro de `db`";
          if (!v.source || /^[./~]/.test(v.source)) return "Usa un volumen con nombre (p.ej. `pgdata`), no un bind mount ni un volumen anónimo";
          const top = compose(ctx)?.volumes;
          return (top && typeof top === "object" && v.source in top) || `Declara el volumen \`${v.source}\` en la sección \`volumes:\` de nivel superior`;
        },
      },
    ],
    hiddenChecks: [
      {
        name: "db tiene healthcheck",
        test: (ctx) => {
          const hc = service(ctx, "db")?.healthcheck;
          return (hc && typeof hc === "object" && hc.test && hc.disable !== true) || "Agrega un `healthcheck` con `test` a `db`, p.ej. `pg_isready`";
        },
      },
      {
        name: "api espera a db sano",
        test: (ctx) => {
          const dep = service(ctx, "api")?.depends_on;
          return (dep && !Array.isArray(dep) && typeof dep === "object" && dep.db?.condition === "service_healthy") || "Usa `depends_on: { db: { condition: service_healthy } }` en `api`";
        },
      },
      {
        name: "db no publica puertos",
        test: (ctx) => {
          const db = service(ctx, "db");
          return servicePorts(db).length === 0 || "Quita `ports` de `db`: la API la alcanza por la red interna con el nombre `db`";
        },
      },
      {
        name: "api publica 8080 solo en localhost",
        test: (ctx) => {
          const ps = servicePorts(service(ctx, "api"));
          const p = ps.find((x) => x.target === "3000");
          if (!p || p.published !== "8080") return "Publica el puerto 3000 de `api` en el 8080 del host";
          return p.hostIp === "127.0.0.1" || "Liga el puerto a localhost: `\"127.0.0.1:8080:3000\"`";
        },
      },
      {
        name: "contraseña fuera del archivo",
        test: (ctx) => {
          const env = envOf(service(ctx, "db"));
          if ("POSTGRES_PASSWORD_FILE" in env) return true;
          const pw = env.POSTGRES_PASSWORD;
          if (pw === undefined) return "Define `POSTGRES_PASSWORD` (interpolada) o `POSTGRES_PASSWORD_FILE`";
          return /^\$\{?[A-Za-z_]/.test(pw) || "No escribas la contraseña en el compose: usa `\${POSTGRES_PASSWORD}` desde el entorno o un archivo .env";
        },
      },
    ],
  },

  {
    id: "docker-dockerfile-buildkit-seguro",
    skillId: "docker",
    kind: "config",
    language: "dockerfile",
    title: "Dockerfile con BuildKit: secretos, caché y etapa final endurecida",
    difficulty: 3,
    minutes: 25,
    prompt: [
      { type: "p", text: "Una API en Node/TypeScript instala paquetes de un registro npm privado. El Dockerfile actual pasa el token como `ARG` y copia `.npmrc`, dejando la credencial en las capas. Reescríbelo con BuildKit cumpliendo todo esto:" },
      {
        type: "list",
        ordered: true,
        items: [
          "La primera línea del archivo es `# syntax=docker/dockerfile:1`.",
          "Todas las imágenes base tienen versión fija (p.ej. `node:24-alpine`).",
          "`npm ci` recibe el `.npmrc` con un secret mount: `--mount=type=secret,id=npmrc,target=/root/.npmrc`.",
          "Ningún `ARG` ni `ENV` contiene credenciales (nombres con TOKEN, SECRET, PASSWORD o KEY) y `.npmrc` no se copia con COPY/ADD.",
          "`npm ci` usa además un cache mount para la caché de npm (`--mount=type=cache,target=/root/.npm`).",
          "Multi-stage: una etapa compila (`npm run build`) y la final copia lo necesario con `COPY --from=...`.",
          "La etapa final corre como usuario no root (la imagen node trae el usuario `node`) y define un `HEALTHCHECK`.",
        ],
      },
      { type: "code", lang: "bash", code: `docker buildx build --secret id=npmrc,src=$HOME/.npmrc -t api:1.0.0 .` },
      { type: "callout", tone: "warning", text: "Borrar `.npmrc` en un RUN posterior no sirve: el archivo seguiría en una capa anterior." },
    ],
    hints: [
      "Puedes poner varios `--mount` en un mismo RUN, separados por espacios o con `\\` al final de línea.",
      "Para el healthcheck sin curl en alpine: `HEALTHCHECK CMD [\"node\", \"dist/healthcheck.js\"]`.",
    ],
    starterCode: `FROM node:24-alpine
ARG NPM_TOKEN
WORKDIR /app
COPY package*.json .npmrc ./
RUN npm ci
COPY . .
RUN npm run build
CMD ["node", "dist/server.js"]
`,
    solution: `# syntax=docker/dockerfile:1
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc \\
    --mount=type=cache,target=/root/.npm \\
    npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:24-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=15s CMD ["node", "dist/healthcheck.js"]
CMD ["node", "dist/server.js"]
`,
    checks: [
      {
        name: "línea syntax de BuildKit",
        test: ({ raw }) => {
          const first = raw.replace(/\r\n?/g, "\n").split("\n").map((l) => l.trim()).find((l) => l !== "") ?? "";
          return /^#\s*syntax\s*=\s*docker\/dockerfile:1/i.test(first) || "La primera línea debe ser `# syntax=docker/dockerfile:1`";
        },
      },
      {
        name: "npm ci con secret mount",
        test: ({ raw }) =>
          instructions(raw).some((i) => is(i, "RUN") && /--mount=type=secret[^\s]*id=npmrc/i.test(i) && /npm\s+ci/.test(i)) ||
          "Monta el secreto en el RUN de npm ci: `RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci`",
      },
      {
        name: "sin credenciales en ARG, ENV ni COPY",
        test: ({ raw }) => {
          const ins = instructions(raw);
          const bad = ins.find((i) => (is(i, "ARG") || is(i, "ENV")) && /(TOKEN|SECRET|PASSWORD|PASSWD|_KEY|APIKEY)/i.test(i));
          if (bad) return `Quita la credencial de \`${bad}\`: ARG y ENV quedan en el historial de la imagen`;
          const cp = ins.find((i) => (is(i, "COPY") || is(i, "ADD")) && /\.npmrc/.test(i));
          return !cp || "No copies `.npmrc` a la imagen; móntalo como secreto";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "cache mount para npm",
        test: ({ raw }) =>
          instructions(raw).some((i) => is(i, "RUN") && /npm\s+ci/.test(i) && /--mount=type=cache[^\s]*target=[^\s,]*\.npm/i.test(i)) ||
          "Agrega `--mount=type=cache,target=/root/.npm` al RUN de npm ci",
      },
      {
        name: "imágenes base fijadas",
        test: ({ raw }) => {
          const st = stages(raw);
          const names: string[] = [];
          for (const s of st) {
            if (!pinned(s.image, names)) return `Fija la versión de \`${s.image || "la imagen base"}\` (sin latest)`;
            if (s.name) names.push(s.name);
          }
          return st.length > 0 || "Falta FROM";
        },
      },
      {
        name: "multi-stage con COPY --from",
        test: ({ raw }) => {
          const st = stages(raw);
          if (st.length < 2) return "Separa build y runtime en al menos dos etapas";
          const build = st.slice(0, -1).some((s) => s.body.some((i) => is(i, "RUN") && /npm\s+run\s+build/.test(i)));
          if (!build) return "Ejecuta `npm run build` en una etapa de compilación";
          return st[st.length - 1]!.body.some((i) => is(i, "COPY") && /--from=/i.test(i)) || "La etapa final debe copiar artefactos con `COPY --from=build`";
        },
      },
      {
        name: "etapa final no root",
        test: ({ raw }) => {
          const st = stages(raw);
          return lastUserNonRoot(st[st.length - 1]?.body ?? []) || "Declara `USER node` (o un UID distinto de 0) en la etapa final";
        },
      },
      {
        name: "HEALTHCHECK en la etapa final",
        test: ({ raw }) => {
          const st = stages(raw);
          const hc = st[st.length - 1]?.body.find((i) => is(i, "HEALTHCHECK"));
          return (hc && !/HEALTHCHECK\s+NONE/i.test(hc)) || "Agrega un `HEALTHCHECK ... CMD [...]` en la etapa final";
        },
      },
    ],
  },

  {
    id: "docker-compose-endurecido",
    skillId: "docker",
    kind: "config",
    language: "yaml",
    title: "Compose endurecido para producción",
    difficulty: 3,
    minutes: 25,
    prompt: [
      { type: "p", text: "Vas a desplegar con Compose en un único servidor. Endurece el servicio `api` y aísla la base de datos `db`:" },
      {
        type: "list",
        items: [
          "`api` corre con un `user` no root (p.ej. `\"10001:10001\"`).",
          "`api` tiene `read_only: true` y un `tmpfs` en `/tmp`.",
          "`api` elimina todas las capabilities con `cap_drop: [ALL]`.",
          "`api` incluye `no-new-privileges:true` en `security_opt`.",
          "`api` limita recursos con `deploy.resources.limits` (`memory` y `cpus`).",
          "La contraseña de la base de datos es un secreto de Compose `db_password` (sección `secrets:` de nivel superior con `file:`), que usan `api` y `db`.",
          "Existe una red `backend` con `internal: true`; `db` solo está en `backend`, y `api` está en `backend` y en otra red (p.ej. `frontend`).",
          "Ningún servicio es `privileged` ni monta `/var/run/docker.sock`.",
        ],
      },
      { type: "callout", tone: "info", text: "Los secretos de Compose se montan como archivos en `/run/secrets/<nombre>`. La imagen de Postgres acepta `POSTGRES_PASSWORD_FILE` para leerlos." },
    ],
    hints: [
      "`secrets:` en el servicio es una lista: `secrets: [db_password]`.",
      "`networks:` en el servicio también puede ser una lista de nombres.",
    ],
    starterCode: `services:
  api:
    image: ghcr.io/acme/api:1.4.2
    privileged: true
    ports:
      - "8080:3000"
    environment:
      DB_PASSWORD: supersecreto
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock

  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: supersecreto
`,
    solution: `services:
  api:
    image: ghcr.io/acme/api:1.4.2
    user: "10001:10001"
    read_only: true
    tmpfs:
      - /tmp:size=64m
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges:true
    ports:
      - "8080:3000"
    environment:
      DB_PASSWORD_FILE: /run/secrets/db_password
    secrets:
      - db_password
    networks:
      - frontend
      - backend
    deploy:
      resources:
        limits:
          memory: 512M
          cpus: "1.0"
          pids: 200
    restart: unless-stopped

  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
    secrets:
      - db_password
    volumes:
      - pgdata:/var/lib/postgresql/data
    networks:
      - backend

networks:
  frontend: {}
  backend:
    internal: true

secrets:
  db_password:
    file: ./secrets/db_password.txt

volumes:
  pgdata:
`,
    checks: [
      {
        name: "api corre como usuario no root",
        test: (ctx) => {
          const api = service(ctx, "api");
          if (!api) return "Define el servicio `api`";
          const u = api.user == null ? "" : String(api.user);
          const name = u.split(":")[0] ?? "";
          return (name !== "" && !/^(root|0)$/i.test(name)) || "Agrega `user: \"10001:10001\"` (u otro usuario distinto de root/0) a `api`";
        },
      },
      {
        name: "raíz de solo lectura con tmpfs en /tmp",
        test: (ctx) => {
          const api = service(ctx, "api");
          if (api?.read_only !== true) return "Agrega `read_only: true` a `api`";
          const t = asList(api.tmpfs).map(String);
          return t.some((x) => /^\/tmp(:|$)/.test(x)) || "Agrega `tmpfs: [/tmp]` para que la app pueda escribir temporales";
        },
      },
      {
        name: "cap_drop ALL",
        test: (ctx) => asList(service(ctx, "api")?.cap_drop).map(String).some((c) => c.toUpperCase() === "ALL") || "Agrega `cap_drop: [ALL]` a `api`",
      },
    ],
    hiddenChecks: [
      {
        name: "no-new-privileges",
        test: (ctx) =>
          asList(service(ctx, "api")?.security_opt).map(String).some((o) => /^no-new-privileges(:true|=true)?$/.test(o)) ||
          "Agrega `security_opt: [\"no-new-privileges:true\"]` a `api`",
      },
      {
        name: "límites de memoria y CPU",
        test: (ctx) => {
          const l = service(ctx, "api")?.deploy?.resources?.limits;
          return (l && typeof l === "object" && l.memory != null && l.cpus != null) || "Define `deploy.resources.limits.memory` y `cpus` en `api`";
        },
      },
      {
        name: "secreto db_password declarado y usado",
        test: (ctx) => {
          const top = compose(ctx)?.secrets?.db_password;
          if (!top || typeof top !== "object" || (!top.file && !top.environment && top.external !== true)) return "Declara `secrets: { db_password: { file: ./secrets/db_password.txt } }` a nivel superior";
          const uses = (n: string) => asList(service(ctx, n)?.secrets).some((s) => s === "db_password" || (s && typeof s === "object" && (s as Record<string, unknown>).source === "db_password"));
          if (!uses("api") || !uses("db")) return "Lista `db_password` en `secrets:` de `api` y de `db`";
          const leaked = ["api", "db"].some((n) => Object.entries(envOf(service(ctx, n))).some(([k, v]) => /PASSWORD$/i.test(k) && v !== "" && !/^\$\{?/.test(v)));
          return !leaked || "Quita las contraseñas literales de `environment`; usa variables `*_FILE` que apunten a /run/secrets";
        },
      },
      {
        name: "red interna para la base de datos",
        test: (ctx) => {
          const nets = compose(ctx)?.networks;
          if (!nets || typeof nets !== "object" || nets.backend?.internal !== true) return "Declara la red `backend` con `internal: true`";
          const netsOf = (n: string) => {
            const v = service(ctx, n)?.networks;
            return Array.isArray(v) ? v.map(String) : v && typeof v === "object" ? Object.keys(v) : [];
          };
          const db = netsOf("db");
          if (db.length !== 1 || db[0] !== "backend") return "`db` debe estar solo en la red `backend`";
          const api = netsOf("api");
          return (api.includes("backend") && api.length >= 2) || "`api` debe estar en `backend` y en otra red (p.ej. `frontend`)";
        },
      },
      {
        name: "sin privileged ni docker.sock",
        test: (ctx) => {
          const svcs = compose(ctx)?.services;
          if (!svcs || typeof svcs !== "object") return "Define `services:`";
          for (const [n, s] of Object.entries(svcs as Record<string, any>)) {
            if (s?.privileged === true) return `Quita \`privileged: true\` de \`${n}\``;
            if (serviceVolumes(s).some((v) => /docker\.sock/.test(v.source))) return `No montes el socket de Docker en \`${n}\``;
          }
          return true;
        },
      },
    ],
  },
];

export default exercises;
