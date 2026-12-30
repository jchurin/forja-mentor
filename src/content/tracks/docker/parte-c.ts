import type { Lesson } from "../../types";

/** Docker: fin de Construir tus imágenes, Aplicaciones con Compose y BuildKit (lecciones 13–18). Plan: docs/curriculum/docker.md */
const lessons: Lesson[] = [
  {
    slug: "docker-dockerfile-listo-para-el-equipo",
    title: "Un Dockerfile listo para el equipo",
    summary: "Agrega .dockerignore, un usuario sin privilegios, EXPOSE y variables de build a tu Dockerfile, y revísalo automáticamente con hadolint.",
    skillId: "docker",
    level: "intermedio",
    minutes: 7,
    module: "Construir tus imágenes",
    objective: "agregar `.dockerignore`, un usuario sin privilegios y variables de build a un Dockerfile, y revisarlo con hadolint.",
    blocks: [
      {
        type: "p",
        text: "Tu Dockerfile funciona, pero en la revisión de código aparecen tres comentarios: «el build sube 400 MB de `node_modules` y `.git`», «la imagen corre como root» y «tu `.env` con la contraseña de la base quedó dentro de la imagen». Los tres se arreglan con unas pocas líneas.",
      },
      { type: "h2", text: "Lo que no entra: .dockerignore" },
      {
        type: "term",
        term: ".dockerignore",
        definition: "un archivo junto al Dockerfile con la lista de archivos y carpetas que Docker debe ignorar al enviar el contexto de build.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la lista de cosas que no se llevan a una mudanza. Sin ella, la empresa de mudanzas carga todo, incluida la basura y la caja fuerte. Con ella, solo viaja lo que necesitas.",
      },
      {
        type: "code",
        lang: "text",
        code: `# .dockerignore
.git
node_modules
__pycache__
*.log
.env
.env.*
dist
coverage`,
        caption: "Lo que nunca debe viajar al build: historial, dependencias locales, secretos y artefactos.",
      },
      {
        type: "p",
        text: "Sin este archivo, `COPY . .` copia todo lo que hay en la carpeta: tus dependencias locales (que además pueden ser de otro sistema operativo), el historial de git y cualquier archivo con secretos. Y como esos archivos cambian seguido, rompen la caché del `COPY` aunque tu código no haya cambiado.",
      },
      {
        type: "check",
        question: "Tu `COPY . .` se reconstruye en cada build aunque no tocaste el código. ¿Cuál es una causa probable?",
        options: [
          "Que el Dockerfile tiene demasiadas instrucciones y Docker invalida la caché a partir de cierto número.",
          "Que el contexto incluye archivos que cambian siempre, como logs o `.git`, y no hay `.dockerignore`.",
          "Que la imagen base es muy grande y Docker la vuelve a descargar en cada build.",
        ],
        answer: 1,
        explanation: "La caché de `COPY` depende del contenido de los archivos copiados. Si copias logs o el historial de git, que cambian todo el tiempo, la caché se rompe en cada build.",
      },
      { type: "h2", text: "No corras como root" },
      {
        type: "p",
        text: "Por defecto, el proceso de un contenedor corre como **root**, el usuario con todos los permisos. Si alguien encuentra una falla en tu app y logra ejecutar comandos, los ejecuta como root dentro del contenedor, y eso lo deja mucho más cerca de controlar la máquina. La instrucción `USER` cambia el usuario con el que corre todo lo que sigue.",
      },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM python:3.13-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .

# Usuario sin privilegios, con un número fijo
RUN useradd --uid 10001 --no-create-home appuser
USER appuser

EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
        caption: "La instalación corre como root; la app, como `appuser`.",
      },
      {
        type: "p",
        text: "`EXPOSE 8000` **no publica** el puerto: solo documenta en qué puerto escucha la app, para quien lee la imagen y para algunas herramientas. Publicar sigue siendo cosa de `-p` al ejecutar. Muchas imágenes oficiales ya traen un usuario sin privilegios, como `node` en las de Node.",
      },
      { type: "h2", text: "ARG y ENV: variables de build y de ejecución" },
      {
        type: "compare",
        caption: "Dos tipos de variables en un Dockerfile",
        columns: ["ARG", "ENV"],
        rows: [
          { label: "Cuándo existe", values: ["Solo durante el build", "En el build y en cada contenedor"] },
          { label: "Cómo se cambia", values: ["`docker build --build-arg VERSION=3.13`", "`docker run -e VARIABLE=valor`"] },
          { label: "Uso típico", values: ["Elegir versiones al construir", "Configuración por defecto de la app"] },
          { label: "¿Sirve para secretos?", values: ["No: queda en el historial", "No: queda en la imagen"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Ni `ARG` ni `ENV` sirven para contraseñas o tokens: los dos quedan registrados en la imagen y se ven con `docker history` o `docker inspect`. Para secretos de build hay una herramienta específica que verás en la lección de BuildKit.",
      },
      {
        type: "try",
        prompt: "Revisa con hadolint el Dockerfile de un proyecto tuyo, o el de la lección anterior: `docker run --rm -i hadolint/hadolint < Dockerfile`. ¿Qué te señala?",
        answer: "Hadolint suele marcar imágenes sin versión fija, `apt-get install` sin versiones o sin `--no-install-recommends`, falta de `USER` y `CMD` en forma shell. Cada aviso trae un código (como DL3008) que puedes buscar. Integrarlo en el CI evita discutir lo mismo en cada revisión.",
      },
      {
        type: "check",
        question: "Agregaste `EXPOSE 8000` al Dockerfile y ejecutas `docker run api:1.0` sin `-p`. ¿Puedes abrir `localhost:8000` desde tu navegador?",
        options: [
          "Sí, `EXPOSE` publica el puerto automáticamente en el mismo número de tu máquina.",
          "No: `EXPOSE` solo documenta; para llegar desde tu máquina necesitas `-p`.",
          "Sí, pero solo en Linux, donde los contenedores comparten la red de la máquina.",
        ],
        answer: 1,
        explanation: "`EXPOSE` es documentación. El tráfico de afuera solo llega si publicas el puerto al ejecutar, por ejemplo con `-p 127.0.0.1:8000:8000`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes un Dockerfile que el equipo puede usar con confianza. Con él puedes resolver el primer ejercicio de práctica. Después vas a ver cómo dejar afuera de la imagen final los compiladores y las herramientas que solo hacen falta para construir.",
      },
    ],
    keyTakeaways: [
      "Un `.dockerignore` estricto acelera el build, protege la caché y evita filtrar secretos.",
      "Declara `USER` con un usuario sin privilegios: por defecto los contenedores corren como root.",
      "`EXPOSE` documenta el puerto; publicarlo es tarea de `-p`.",
      "`ARG` existe solo en el build y `ENV` también en ejecución; ninguno sirve para secretos.",
    ],
    practice: ["docker-dockerfile-api-python"],
  },
  {
    slug: "docker-builds-multi-stage",
    title: "Builds multi-stage e imágenes base",
    summary: "Separa la compilación de la imagen final con varias etapas y elige la base correcta: slim, alpine, distroless o scratch.",
    skillId: "docker",
    level: "intermedio",
    minutes: 8,
    module: "Construir tus imágenes",
    objective: "separar la compilación de la imagen final con varias etapas y elegir entre slim, alpine, distroless y scratch.",
    blocks: [
      {
        type: "p",
        text: "Tu servicio en Go es un único archivo ejecutable de 15 MB. Sin embargo, la imagen pesa casi 1 GB: lleva adentro el compilador, el código fuente y todas las herramientas de build. Cada despliegue descarga ese gigabyte, y cada herramienta extra es una posible vulnerabilidad.",
      },
      {
        type: "term",
        term: "Build multi-stage",
        definition: "un Dockerfile con varias etapas, cada una con su `FROM`. Las primeras construyen; la última copia solo el resultado y forma la imagen final.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una carpintería y una mueblería. En el taller (la etapa de build) hay sierras, aserrín y restos de madera. A la mueblería (la imagen final) solo llega la mesa terminada. El cliente no necesita la sierra.",
      },
      { type: "h2", text: "Dos etapas para un servicio en Go" },
      {
        type: "code",
        lang: "dockerfile",
        code: `# Etapa 1: compilar
FROM golang:1.26 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -o /out/api ./cmd/api

# Etapa 2: solo el ejecutable
FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /out/api /api
USER nonroot:nonroot
ENTRYPOINT ["/api"]`,
        caption: "El compilador se queda en la etapa `build`; la imagen final pesa unos pocos megabytes.",
      },
      {
        type: "p",
        text: "`AS build` le da nombre a la primera etapa. `COPY --from=build` toma un archivo de esa etapa y lo copia a la final. Todo lo demás de la etapa de build se descarta. Fíjate que se aplica la regla de la caché: `go.mod` y `go.sum` se copian antes que el código. `CGO_ENABLED=0` produce un ejecutable que no depende de librerías del sistema, por eso puede correr en una base casi vacía.",
      },
      {
        type: "check",
        question: "En el Dockerfile de arriba, ¿qué contiene la imagen final?",
        options: [
          "El compilador de Go, el código fuente y el ejecutable, porque todo se copia al final.",
          "Solo lo de la última etapa: la base distroless y el ejecutable `/api`.",
          "Las dos etapas completas, una encima de la otra, como capas de la misma imagen.",
        ],
        answer: 1,
        explanation: "Solo la última etapa forma la imagen. La primera se usa durante el build y se descarta; lo único que sobrevive es lo que copias con `COPY --from`.",
      },
      { type: "h2", text: "Elegir la imagen base" },
      {
        type: "compare",
        caption: "Imágenes base de más grande a más chica",
        columns: ["Qué trae", "Cuándo conviene"],
        rows: [
          { label: "Completa (`python:3.13`)", values: ["Debian con herramientas de compilación", "Etapas de build"] },
          { label: "slim (`python:3.13-slim`)", values: ["Debian mínimo", "Buena opción por defecto"] },
          { label: "alpine", values: ["Linux muy pequeño con otra librería de C (musl)", "Imágenes chicas, si tus dependencias funcionan con musl"] },
          { label: "distroless", values: ["Solo el runtime: sin shell ni gestor de paquetes", "Etapa final de producción"] },
          { label: "scratch", values: ["Nada: una imagen vacía", "Ejecutables estáticos de Go o Rust"] },
        ],
      },
      {
        type: "term",
        term: "Distroless",
        definition: "imágenes base que traen solo lo necesario para ejecutar tu app, sin shell ni herramientas. Menos cosas adentro significa menos cosas que puedan atacarse.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Alpine no siempre es la mejor opción: usa una librería de C distinta (musl), y algunas dependencias nativas de Python o Node fallan o compilan mucho más lento. Si una imagen alpine te da errores extraños, prueba la variante slim.",
      },
      { type: "h2", text: "Etapas como herramientas" },
      {
        type: "p",
        text: "Las etapas sirven para más que achicar. Puedes tener una etapa `test` que corre los tests con las mismas dependencias que producción, y construir solo esa con `docker build --target test .`. O una etapa `dev` con herramientas de recarga en caliente que Compose usa en desarrollo. Además, BuildKit construye en paralelo las etapas que no dependen entre sí.",
      },
      {
        type: "try",
        prompt: "Tienes una app de React: se compila con Node (`npm run build`) y el resultado son archivos estáticos en `dist/`. Esboza las dos etapas: ¿qué imagen usarías en cada una y qué copiarías a la final?",
        answer: "Etapa 1: `FROM node:24-alpine AS build`, copiar manifiestos, `npm ci`, copiar el código y `npm run build`. Etapa 2: `FROM nginx:1.28-alpine` y `COPY --from=build /app/dist /usr/share/nginx/html`. La imagen final no lleva Node ni `node_modules`, solo nginx y los archivos estáticos.",
      },
      {
        type: "check",
        question: "Tu imagen final es distroless y necesitas investigar un problema. `docker exec -it api sh` falla. ¿Por qué?",
        options: [
          "Porque `docker exec` necesita que el contenedor corra como root para abrir una terminal.",
          "Porque las imágenes distroless no traen shell: es parte de su diseño.",
          "Porque falta el `EXPOSE`, y sin puertos declarados no puedes conectarte al contenedor.",
        ],
        answer: 1,
        explanation: "Distroless deja afuera la shell a propósito, para que un atacante tampoco la tenga. Para depurar hay técnicas que no requieren shell en la imagen; las verás en la lección de depuración.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes construir imágenes buenas. En el próximo módulo vas a juntar varias, API, base de datos y caché, en un solo archivo que levanta todo con un comando.",
      },
    ],
    keyTakeaways: [
      "Un build multi-stage separa la compilación de la imagen final.",
      "`COPY --from=etapa` trae solo los archivos que necesitas; el resto se descarta.",
      "Elige la base más chica que funcione: slim por defecto, distroless o scratch para producción.",
      "Las etapas también sirven para tests (`--target test`) y para desarrollo.",
    ],
    practice: ["docker-multi-stage-go"],
  },
  {
    slug: "docker-compose-tu-primer-archivo",
    title: "Compose: tu aplicación en un archivo",
    summary: "Describe una API, una base de datos y una caché en compose.yaml y manéjalas con docker compose up, logs, exec y down.",
    skillId: "docker",
    level: "intermedio",
    minutes: 8,
    module: "Aplicaciones con Compose",
    objective: "describir una API, una base de datos y una caché en `compose.yaml` y manejarlas con `docker compose`.",
    blocks: [
      {
        type: "p",
        text: "Tu proyecto ya necesita tres contenedores: la API, Postgres y Redis. Para levantarlos escribes una red, un volumen y tres `docker run` larguísimos, y los guardas en un archivo de notas. Una persona nueva se equivoca en una opción y pierde la mañana.",
      },
      {
        type: "term",
        term: "Docker Compose",
        definition: "una herramienta que describe varios contenedores, sus redes y volúmenes en un archivo YAML, y los levanta o apaga juntos con un comando.",
      },
      {
        type: "term",
        term: "Servicio",
        definition: "en Compose, cada pieza de tu aplicación, como `api` o `db`. Compose crea uno o más contenedores por servicio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Si cada `docker run` es una instrucción suelta para un músico, el archivo de Compose es la partitura de toda la orquesta: quién toca, con qué instrumento y en qué orden. Cualquier director que la tenga obtiene el mismo concierto.",
      },
      { type: "h2", text: "Un compose.yaml para tres servicios" },
      {
        type: "code",
        lang: "yaml",
        code: `services:
  api:
    build: .
    ports: ["127.0.0.1:8080:3000"]
    environment:
      DATABASE_URL: postgres://app:dev@db:5432/app
      REDIS_URL: redis://cache:6379
  db:
    image: postgres:17
    environment: { POSTGRES_USER: app, POSTGRES_PASSWORD: dev, POSTGRES_DB: app }
    volumes: ["pgdata:/var/lib/postgresql/data"]
  cache:
    image: redis:8-alpine
volumes:
  pgdata:`,
        caption: "Todo lo que antes eran tres `docker run`, una red y un volumen.",
      },
      {
        type: "p",
        text: "`build: .` construye la API con el Dockerfile de la carpeta; `image:` usa una imagen ya hecha. Fíjate en las URLs: `db` y `cache` son los nombres de los servicios. Compose crea una red para el proyecto con DNS, así que cada servicio encuentra a los demás por su nombre, como viste en la lección de redes.",
      },
      {
        type: "check",
        question: "En este archivo, ¿por qué la API se conecta a `db:5432` y no a `localhost:5432`?",
        options: [
          "Porque Postgres no acepta conexiones a localhost cuando corre dentro de un contenedor con Compose.",
          "Porque cada servicio es otro contenedor; `db` es el nombre que la red del proyecto resuelve hacia la base.",
          "Porque el puerto de la base está publicado con el nombre `db` en lugar de un número de puerto.",
        ],
        answer: 1,
        explanation: "Para la API, `localhost` es su propio contenedor. Compose pone todos los servicios en una red con DNS, y el nombre del servicio funciona como dirección.",
      },
      { type: "h2", text: "Los comandos del día a día" },
      {
        type: "code",
        lang: "bash",
        code: `docker compose up -d --build   # construye y levanta todo
docker compose ps              # estado de cada servicio
docker compose logs -f api     # logs de un servicio
docker compose exec db psql -U app   # entra a la base
docker compose down            # borra contenedores y red; conserva volúmenes
docker compose down -v         # ...y también los volúmenes: borra los datos`,
        caption: "Con `docker compose` (con espacio) manejas todo el proyecto a la vez.",
      },
      {
        type: "p",
        text: "Si cambias el archivo y vuelves a ejecutar `docker compose up -d`, Compose recrea solo los servicios cuya configuración cambió. Y cuando algo no se comporta como esperas, `docker compose config` muestra el archivo final, con todas las variables ya resueltas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`docker compose down -v` borra los volúmenes del proyecto, es decir, los datos de tu base. Úsalo solo cuando quieras empezar de cero a propósito. Para apagar todo y conservar los datos, basta `docker compose down`.",
      },
      {
        type: "try",
        prompt: "Agrega a este archivo un servicio `adminer` con la imagen `adminer:5`, publicado en `127.0.0.1:8081:8080`. ¿Qué escribirías en el campo de servidor de Adminer para conectarte a la base?",
        answer: "Escribirías `db`, el nombre del servicio de Postgres. Adminer corre en la misma red del proyecto y lo encuentra por nombre. El puerto 8081 es solo para que tu navegador llegue a Adminer.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Quizá veas archivos viejos con `version: \"3.8\"` arriba y el comando `docker-compose`, con guion. Hoy Compose es parte de la CLI (`docker compose`) y el campo `version` ya no se usa: puedes borrarlo.",
      },
      {
        type: "check",
        question: "Ejecutas `docker compose up -d`, pero la API falla al arrancar porque la base todavía no acepta conexiones. Después de unos segundos, todo funciona. ¿Qué está pasando?",
        options: [
          "La red del proyecto tarda unos segundos en crearse y la API arranca antes de que exista.",
          "La base arranca, pero tarda unos segundos en estar lista, y la API intenta conectarse antes.",
          "Redis bloquea a la base durante el arranque hasta que termina de cargar sus propios datos.",
        ],
        answer: 1,
        explanation: "Que un contenedor esté corriendo no significa que el servicio de adentro esté listo. Postgres necesita unos segundos para inicializarse. La próxima lección muestra cómo hacer que la API espere.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Este archivo tiene dos problemas: la contraseña está escrita en texto plano y la API arranca antes de que la base esté lista. Los vas a resolver en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Compose describe servicios, redes y volúmenes en `compose.yaml` y los maneja juntos.",
      "Cada servicio se encuentra con los demás por su nombre en la red del proyecto.",
      "`docker compose up -d`, `logs`, `exec` y `down` cubren el día a día.",
      "`docker compose down -v` borra los volúmenes: úsalo con cuidado.",
    ],
  },
  {
    slug: "docker-compose-healthchecks-y-dependencias",
    title: "Healthchecks, dependencias y variables",
    summary: "Haz que la API espere a que la base esté sana con healthchecks y depends_on, y saca las contraseñas del archivo con .env y secretos.",
    skillId: "docker",
    level: "intermedio",
    minutes: 8,
    module: "Aplicaciones con Compose",
    objective: "hacer que la API espere a que la base esté lista y sacar las contraseñas del archivo con `.env` y secretos.",
    blocks: [
      {
        type: "p",
        text: "Cada mañana, el primer `docker compose up` falla: la API intenta conectarse a Postgres antes de que esté listo. Alguien agregó `depends_on: [db]`, pero sigue fallando. Además, la contraseña de la base está escrita en el archivo, que está en el repositorio de git.",
      },
      {
        type: "term",
        term: "Healthcheck",
        definition: "una prueba que Docker ejecuta cada tantos segundos dentro del contenedor para saber si el servicio funciona de verdad, no solo si el proceso existe.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Que un restaurante tenga las luces encendidas no significa que la cocina esté lista. El healthcheck es preguntarle al cocinero «¿ya puedes tomar pedidos?» antes de mandar clientes.",
      },
      { type: "h2", text: "Esperar a que la base esté sana" },
      {
        type: "code",
        lang: "yaml",
        code: `services:
  api:
    build: .
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:17
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d app"]
      interval: 5s
      timeout: 3s
      retries: 10`,
        caption: "La API no arranca hasta que el healthcheck de la base pase.",
      },
      {
        type: "p",
        text: "La forma corta, `depends_on: [db]`, solo garantiza el **orden**: la base se inicia antes, pero la API no espera a que acepte conexiones. La forma larga con `condition: service_healthy` sí espera a que el healthcheck pase. `pg_isready` es una herramienta de Postgres que responde si la base ya acepta conexiones.",
      },
      {
        type: "check",
        question: "Tienes `depends_on: [db]` en su forma corta. ¿Qué garantiza Compose?",
        options: [
          "Que la base ya acepta conexiones antes de que Compose arranque la API.",
          "Solo que el contenedor de la base se inicia antes que el de la API.",
          "Que si la base se cae, la API se detiene.",
        ],
        answer: 1,
        explanation: "La forma corta solo ordena el arranque. Para esperar a que el servicio esté listo hace falta un healthcheck y `condition: service_healthy`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Aun con healthchecks, tu app debe reintentar la conexión a la base si falla. En producción las dependencias también se reinician, y una app que se rinde al primer error se cae con ellas.",
      },
      {
        type: "p",
        text: "El healthcheck también se puede declarar en el Dockerfile con la instrucción `HEALTHCHECK`, así viaja con la imagen: por ejemplo, `HEALTHCHECK --interval=30s CMD [\"/app/healthcheck\"]`. Docker muestra el resultado como `healthy` o `unhealthy` en `docker ps`.",
      },
      { type: "h2", text: "Sacar las contraseñas del archivo" },
      {
        type: "code",
        lang: "yaml",
        code: `services:
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD:?falta POSTGRES_PASSWORD en .env}
  api:
    environment:
      DATABASE_URL: postgres://app:\${POSTGRES_PASSWORD}@db:5432/app
# .env (junto al compose.yaml, fuera de git):
# POSTGRES_PASSWORD=una-clave-larga`,
        caption: "Compose reemplaza `${...}` con valores de tu terminal o del archivo `.env`.",
      },
      {
        type: "term",
        term: "Interpolación",
        definition: "reemplazar `${NOMBRE}` en el archivo por el valor de esa variable, tomado de tu terminal o del archivo `.env`, antes de usarlo.",
      },
      {
        type: "p",
        text: "`${VAR:?mensaje}` hace que Compose se niegue a arrancar con un error claro si la variable falta, y `${VAR:-valor}` define un valor por defecto. Si la variable existe en tu terminal y en `.env`, gana la de la terminal. Agrega `.env` al `.gitignore` y deja en el repositorio un `.env.example` sin valores reales.",
      },
      {
        type: "p",
        text: "Para producción hay algo mejor: la sección `secrets:`. Declaras `db_password` con `file: ./secrets/db_password.txt`, y el servicio que lo lista lo recibe como archivo en `/run/secrets/db_password`. La imagen de Postgres acepta `POSTGRES_PASSWORD_FILE` para leerlo de ahí, y el valor no aparece en `docker inspect`.",
      },
      {
        type: "try",
        prompt: "Tu `compose.yaml` publica la base con `ports: [\"5432:5432\"]` y tiene la contraseña escrita. Enumera los cambios que harías para dejarlo seguro y que la API espere a la base.",
        answer: "Quitar el `ports` de la base (la API la alcanza por la red del proyecto), pasar la contraseña a `${POSTGRES_PASSWORD}` o a un secreto con `POSTGRES_PASSWORD_FILE`, agregar un healthcheck con `pg_isready` y usar `depends_on` con `condition: service_healthy`. Es exactamente el ejercicio de práctica de esta lección.",
      },
      {
        type: "check",
        question: "El archivo `.env` junto a `compose.yaml` tiene `LOG_LEVEL=debug`, pero dentro del contenedor la app no ve esa variable. ¿Por qué?",
        options: [
          "Porque `.env` solo interpola `${...}` en el compose; para pasarla al contenedor, lístala en `environment:` o usa `env_file:`.",
          "Porque las variables de `.env` solo se aplican cuando Compose corre en modo producción y no en desarrollo.",
          "Porque Compose borra las variables del sistema al arrancar y solo deja las que define la imagen base.",
        ],
        answer: 0,
        explanation: "El `.env` del proyecto alimenta la interpolación del archivo, no el entorno de los contenedores. Para que la app la vea: `environment: { LOG_LEVEL: \"${LOG_LEVEL}\" }` o `env_file: .env`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu stack arranca en orden y sin contraseñas a la vista. Lo siguiente es hacerlo cómodo para programar: ver los cambios al instante y levantar herramientas opcionales solo cuando las necesitas.",
      },
    ],
    keyTakeaways: [
      "Un healthcheck dice si el servicio funciona de verdad, no solo si el proceso existe.",
      "`depends_on` con `condition: service_healthy` hace esperar a la API; la forma corta solo ordena.",
      "Las contraseñas van en `.env` (fuera de git) o, mejor, en `secrets:` montados como archivos.",
      "Tu app debe reintentar conexiones aunque uses healthchecks.",
    ],
    practice: ["docker-compose-api-y-base-de-datos"],
  },
  {
    slug: "docker-compose-para-desarrollo",
    title: "Compose para desarrollar cómodo",
    summary: "Usa overrides, perfiles, watch y tareas puntuales con docker compose run para un entorno de desarrollo que todo el equipo levanta igual.",
    skillId: "docker",
    level: "intermedio",
    minutes: 7,
    module: "Aplicaciones con Compose",
    objective: "usar overrides, perfiles, `watch` y tareas puntuales para un entorno de desarrollo que todo el equipo levanta igual.",
    blocks: [
      {
        type: "p",
        text: "El mismo `compose.yaml` se usa en el CI y en tu portátil. En tu portátil quieres recarga en caliente y un panel para ver la base; en el CI, nada de eso. Copiar el archivo y mantener dos versiones casi iguales termina en que una queda desactualizada.",
      },
      {
        type: "term",
        term: "Override",
        definition: "un segundo archivo de Compose que se fusiona encima del principal y cambia o agrega solo lo que difiere en un entorno.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un override es como una hoja de papel transparente sobre un plano: el plano (el archivo principal) no cambia, y en la hoja dibujas solo los agregados de tu entorno. Si sacas la hoja, el plano original sigue intacto.",
      },
      { type: "h2", text: "Overrides: lo que cambia en desarrollo" },
      {
        type: "p",
        text: "Si existe un archivo `compose.override.yaml` junto al principal, Compose lo fusiona automáticamente. Es el lugar ideal para lo que solo usas en tu máquina. Para otros entornos combinas archivos a mano: `docker compose -f compose.yaml -f compose.prod.yaml up -d`.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `# compose.override.yaml: solo en tu máquina
services:
  api:
    build:
      target: dev          # etapa del Dockerfile con herramientas de desarrollo
    develop:
      watch:
        - action: sync     # copia los cambios de src al contenedor
          path: ./src
          target: /app/src
        - action: rebuild  # si cambian las dependencias, reconstruye
          path: package.json`,
        caption: "Con `docker compose watch`, guardas un archivo y el contenedor lo recibe al instante.",
      },
      {
        type: "p",
        text: "`target: dev` usa una etapa del Dockerfile multi-stage pensada para programar. La sección `develop.watch` le dice a Compose qué hacer cuando cambias archivos: `sync` los copia al contenedor y `rebuild` reconstruye la imagen. Lo lanzas con `docker compose watch`. Es una alternativa a los bind mounts que funciona mejor en macOS y Windows.",
      },
      {
        type: "check",
        question: "Agregas un puerto de depuración en `compose.override.yaml`. En el CI se ejecuta `docker compose -f compose.yaml up`. ¿Se abre ese puerto en el CI?",
        options: [
          "Sí, el override siempre se aplica, aunque uses `-f`, porque Compose lo busca automáticamente.",
          "No: al indicar `-f` solo se usan los archivos que nombras, y el override queda afuera.",
          "Sí, pero solo si existe un `.env` que active el override en ese entorno.",
        ],
        answer: 1,
        explanation: "Compose solo fusiona `compose.override.yaml` automáticamente cuando no pasas `-f`. Al nombrar archivos explícitamente, usa solo esos. Así el CI ignora tus ajustes locales.",
      },
      { type: "h2", text: "Perfiles y tareas puntuales" },
      {
        type: "p",
        text: "Los **perfiles** marcan servicios opcionales. Un servicio con `profiles: [\"tools\"]` no arranca con un `up` normal, solo con `docker compose --profile tools up -d`. Es perfecto para paneles de administración, herramientas de correo de prueba o generadores de datos.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Tarea de una vez: correr las migraciones y borrar el contenedor
docker compose run --rm api npm run migrate

# Levantar también las herramientas opcionales
docker compose --profile tools up -d

# Ver el resultado final de fusionar todos los archivos
docker compose config`,
        caption: "`run --rm` crea un contenedor del servicio solo para esa tarea.",
      },
      {
        type: "compare",
        caption: "Qué herramienta usar para cada necesidad",
        columns: ["Herramienta", "Ejemplo"],
        rows: [
          { label: "Algo distinto solo en tu máquina", values: ["`compose.override.yaml`", "Puertos de depuración, etapa `dev`"] },
          { label: "Un servicio que no siempre necesitas", values: ["`profiles`", "Panel de la base de datos"] },
          { label: "Ver cambios sin reconstruir", values: ["`develop.watch`", "Sincronizar `src/`"] },
          { label: "Una tarea de una sola vez", values: ["`docker compose run --rm`", "Migraciones, scripts"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu equipo quiere que `docker compose up` levante API, base y caché, y que un servicio `mailpit` (para ver correos de prueba) solo arranque si alguien lo pide. ¿Qué agregas a `mailpit`?",
        answer: "`profiles: [\"tools\"]` en el servicio `mailpit`. Un `docker compose up -d` normal lo ignora, y quien lo necesite usa `docker compose --profile tools up -d`.",
      },
      {
        type: "callout",
        tone: "info",
        text: "¿Y Compose en producción? Sirve para despliegues sencillos en un solo servidor. No reparte contenedores entre varias máquinas ni hace despliegues graduales: para eso existen orquestadores como Kubernetes. Muchos equipos usan Compose en desarrollo y Kubernetes en producción, con las mismas imágenes.",
      },
      {
        type: "check",
        question: "Necesitas cargar datos de prueba una sola vez, usando el mismo entorno que la API. ¿Qué haces?",
        options: [
          "Agregar el script al `CMD` de la API para que corra en cada arranque.",
          "`docker compose run --rm api python seed.py`.",
          "Instalar Python en tu máquina y correrlo afuera de Docker.",
        ],
        answer: 1,
        explanation: "`run --rm` crea un contenedor temporal con la imagen, la red y las variables del servicio, ejecuta la tarea y se borra. Ponerlo en el `CMD` lo repetiría en cada arranque.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu entorno de desarrollo ya es cómodo y reproducible. Empieza el último módulo: llevar todo esto a producción, comenzando por builds más rápidos y secretos que no quedan en la imagen.",
      },
    ],
    keyTakeaways: [
      "`compose.override.yaml` se fusiona solo y guarda los ajustes de tu máquina.",
      "Con `-f` eliges exactamente qué archivos usar, por ejemplo en el CI o en producción.",
      "Los perfiles dejan servicios opcionales apagados hasta que los pides.",
      "`develop.watch` sincroniza cambios y `docker compose run --rm` ejecuta tareas puntuales.",
    ],
  },
  {
    slug: "docker-buildkit-cache-y-secretos",
    title: "BuildKit: caché de paquetes y secretos de build",
    summary: "Acelera instalaciones con cache mounts y usa un token de un registro privado durante el build sin que quede en ninguna capa.",
    skillId: "docker",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "acelerar instalaciones con cache mounts y usar un token privado en el build sin dejarlo en la imagen.",
    blocks: [
      {
        type: "p",
        text: "Tu API instala paquetes de un registro npm privado, así que el build necesita un token. Alguien lo pasó con `ARG NPM_TOKEN`. Meses después, una auditoría encuentra el token en el historial de la imagen publicada. Hay que rotarlo y revisar quién pudo usarlo.",
      },
      {
        type: "term",
        term: "BuildKit",
        definition: "el motor que construye las imágenes en Docker. Es el que se usa por defecto y agrega funciones que el motor antiguo no tenía, como montajes especiales durante un `RUN`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un secret mount es como mostrarle tu credencial al guardia de la puerta: la ve, te deja pasar y te la devuelve. No queda una fotocopia en el edificio. Copiar el token en la imagen sería dejar la fotocopia pegada en la entrada.",
      },
      { type: "h2", text: "Secretos que no dejan rastro" },
      {
        type: "code",
        lang: "dockerfile",
        code: `# syntax=docker/dockerfile:1
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc \\
    --mount=type=cache,target=/root/.npm \\
    npm ci
COPY . .
RUN npm run build

# docker buildx build --secret id=npmrc,src=$HOME/.npmrc -t api:1.0.0 .`,
        caption: "El `.npmrc` existe solo mientras corre ese `RUN`; no queda en ninguna capa.",
      },
      {
        type: "p",
        text: "La primera línea, `# syntax=docker/dockerfile:1`, pide la versión estable más reciente de la sintaxis de Dockerfile, así funcionan estas opciones sin importar la versión de Docker. `--mount=type=secret` monta el archivo solo durante ese `RUN`. Al construir, le pasas el archivo real con `--secret id=npmrc,src=...`; el `id` conecta las dos partes.",
      },
      {
        type: "check",
        question: "Un compañero propone: «copio el `.npmrc`, instalo y en el mismo `RUN` lo borro». ¿Es seguro?",
        options: [
          "Sí: borrarlo en el mismo `RUN` lo elimina de la capa, así que el token no queda en ningún lado.",
          "Mejora frente a borrarlo en otro `RUN`, pero el `COPY` del `.npmrc` deja el token en su propia capa.",
          "Sí, siempre que la imagen se publique en un registro privado al que solo accede tu equipo.",
        ],
        answer: 1,
        explanation: "El `COPY` genera una capa con el archivo, y esa capa no cambia aunque después lo borres. El secret mount nunca escribe el archivo en una capa. Que la imagen sea privada no ayuda si se filtra o alguien interno la descarga.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los `ARG` no son secretos. `ARG NPM_TOKEN` deja el valor en los metadatos de la imagen y, muchas veces, en los logs del CI. BuildKit incluso muestra una advertencia cuando ve nombres como TOKEN o PASSWORD en un `ARG` o `ENV`. Para claves SSH existe `--mount=type=ssh`, que usa tu agente sin copiar la clave.",
      },
      { type: "h2", text: "Cache mounts: reinstalar sin volver a descargar" },
      {
        type: "term",
        term: "Cache mount",
        definition: "una carpeta que BuildKit guarda entre builds y monta durante un `RUN`, sin incluirla en la imagen. Sirve para la caché de los gestores de paquetes.",
      },
      {
        type: "p",
        text: "La caché de capas tiene un límite: si cambias una sola dependencia, `npm ci` se repite completo y descarga todo otra vez. Con `--mount=type=cache,target=/root/.npm`, la carpeta de caché de npm se conserva entre builds. La instalación se repite, pero encuentra casi todos los paquetes ya descargados y tarda mucho menos.",
      },
      {
        type: "compare",
        caption: "Carpetas de caché habituales para cache mounts",
        columns: ["Comando", "target del cache mount"],
        rows: [
          { label: "npm", values: ["npm ci", "/root/.npm"] },
          { label: "pip", values: ["pip install", "/root/.cache/pip"] },
          { label: "Go", values: ["go mod download / go build", "/go/pkg/mod y /root/.cache/go-build"] },
          { label: "apt", values: ["apt-get install", "/var/cache/apt"] },
        ],
      },
      {
        type: "try",
        prompt: "Si tu imagen corre como un usuario distinto de root durante el `RUN` de instalación, ¿qué tendrías que revisar en el `target` del cache mount?",
        answer: "Que apunte a la carpeta de caché de ese usuario, no a la de root. Por ejemplo, para el usuario `node`, la caché de npm está en `/home/node/.npm`. También puede hacer falta indicar `uid` en el montaje para que tenga permisos de escritura.",
      },
      {
        type: "check",
        question: "¿Qué pasa con el contenido de un cache mount cuando publicas la imagen?",
        options: [
          "Se publica dentro de la imagen y la hace más pesada, por eso conviene limpiarlo.",
          "No forma parte de la imagen: queda solo en la máquina que construye.",
          "Se publica como una capa aparte que el registro descarga solo si hace falta.",
        ],
        answer: 1,
        explanation: "El cache mount es un recurso del builder, no de la imagen. Por eso acelera sin engordarla. En el CI, como cada ejecución suele empezar limpia, conviene exportar la caché de capas a un registro, algo que verás en la lección de despliegue.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto puedes resolver el ejercicio de BuildKit: secretos, caché, varias etapas y una etapa final que corre sin root con su `HEALTHCHECK`. Después vas a ver un problema que aparece apenas alguien del equipo usa una Mac moderna: las arquitecturas de procesador.",
      },
    ],
    keyTakeaways: [
      "`# syntax=docker/dockerfile:1` habilita las funciones modernas de BuildKit.",
      "`RUN --mount=type=secret` usa un secreto durante el build sin escribirlo en ninguna capa.",
      "`ARG`, `ENV` y `COPY` de credenciales dejan rastro en la imagen.",
      "Los cache mounts conservan la caché de los gestores de paquetes sin engordar la imagen.",
    ],
    practice: ["docker-dockerfile-buildkit-seguro"],
  },
];

export default lessons;
