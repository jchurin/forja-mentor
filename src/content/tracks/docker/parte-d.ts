import type { Lesson } from "../../types";

/** Docker: En producción (lecciones 19–24). Plan: docs/curriculum/docker.md */
const lessons: Lesson[] = [
  {
    slug: "docker-imagenes-multi-arquitectura",
    title: "Imágenes para amd64 y arm64",
    summary: "Por qué una imagen construida en una Mac con Apple Silicon falla en un servidor amd64, y cómo construir para las dos arquitecturas con buildx.",
    skillId: "docker",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "construir una imagen que funcione en una Mac con Apple Silicon y en un servidor amd64 con un solo comando.",
    blocks: [
      {
        type: "p",
        text: "Construyes la imagen en tu Mac nueva, la publicas y el servidor la descarga. Al arrancar, el contenedor muere con un mensaje raro: `exec format error`. La imagen está bien hecha, pero fue compilada para otro tipo de procesador.",
      },
      {
        type: "term",
        term: "Arquitectura",
        definition: "la familia de procesador para la que se compila un programa. Las más comunes hoy son amd64 (la mayoría de los PCs y servidores) y arm64 (Macs con Apple Silicon y muchos servidores en la nube).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un enchufe de otro país: el aparato funciona perfecto, pero no entra en la pared. Una imagen multi-arquitectura es como venderlo con varios enchufes en la misma caja: cada casa usa el que le corresponde.",
      },
      { type: "h2", text: "Una etiqueta, varias imágenes" },
      {
        type: "p",
        text: "Las imágenes oficiales como `python:3.13-slim` ya funcionan en las dos arquitecturas. El truco es que la etiqueta no apunta a una sola imagen, sino a un **índice**: una lista con una variante por arquitectura. Cuando haces `docker pull`, Docker elige sola la variante de tu máquina.",
      },
      {
        type: "diagram",
        caption: "Una misma etiqueta apunta a un índice, y el índice a una imagen por arquitectura.",
        layout: "nested",
        root: {
          label: "ghcr.io/acme/api:2.0.0",
          sub: "índice multiplataforma",
          children: [
            { label: "linux/amd64", sub: "para servidores x86", highlight: true },
            { label: "linux/arm64", sub: "para Apple Silicon y Graviton", highlight: true },
          ],
        },
      },
      {
        type: "check",
        question: "Tu imagen funciona en tu Mac con Apple Silicon y falla con `exec format error` en un servidor amd64. ¿Qué pasó?",
        options: [
          "El servidor tiene una versión vieja de Docker que no entiende el formato de las imágenes nuevas.",
          "La imagen se construyó solo para arm64, la arquitectura de tu Mac, y el servidor necesita amd64.",
          "Falta publicar un puerto, y sin él el servidor no puede ejecutar el proceso principal.",
        ],
        answer: 1,
        explanation: "Por defecto, Docker construye para la arquitectura de la máquina donde corre el build. Un ejecutable arm64 no puede correr en un procesador amd64: de ahí el `exec format error`.",
      },
      { type: "h2", text: "Construir para las dos con buildx" },
      {
        type: "code",
        lang: "bash",
        code: `# Un builder capaz de construir para varias plataformas
docker buildx create --name multi --use

docker buildx build \\
  --platform linux/amd64,linux/arm64 \\
  -t ghcr.io/acme/api:2.0.0 --push .

# Ver qué arquitecturas tiene la imagen publicada
docker buildx imagetools inspect ghcr.io/acme/api:2.0.0`,
        caption: "Un solo comando construye las dos variantes y publica el índice.",
      },
      {
        type: "p",
        text: "`docker buildx` es la interfaz completa de BuildKit. Con `--platform` le pides las arquitecturas, y `--push` publica directamente el índice en el registro. Para la arquitectura que no es la tuya, BuildKit puede **emular** el procesador: funciona sin cambiar el Dockerfile, pero puede ser muchas veces más lento.",
      },
      { type: "h2", text: "Más rápido: compilar en cruzado" },
      {
        type: "code",
        lang: "dockerfile",
        code: `# syntax=docker/dockerfile:1
# El compilador corre en la arquitectura de la máquina que construye...
FROM --platform=$BUILDPLATFORM golang:1.26 AS build
ARG TARGETOS TARGETARCH
WORKDIR /src
COPY . .
# ...y genera el ejecutable para la arquitectura destino
RUN CGO_ENABLED=0 GOOS=$TARGETOS GOARCH=$TARGETARCH go build -o /out/app ./cmd/app

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /out/app /app
ENTRYPOINT ["/app"]`,
        caption: "Solo la etapa final depende de la arquitectura destino.",
      },
      {
        type: "p",
        text: "`$BUILDPLATFORM` es la arquitectura de la máquina que construye, y `TARGETOS` y `TARGETARCH` las del destino; BuildKit las completa solo. Así el compilador corre a velocidad nativa y produce un ejecutable para otra arquitectura. Go, Rust, .NET y Java lo permiten. Con Python o Node interpretados, normalmente basta la emulación, salvo que compilen librerías nativas.",
      },
      {
        type: "try",
        prompt: "Necesitas probar rápido en tu Mac arm64 una imagen que solo existe para amd64. ¿Qué opción de `docker run` usarías, y qué esperarías del rendimiento?",
        answer: "`docker run --platform linux/amd64 imagen`. Docker la ejecuta con emulación: sirve para probar, pero va más lento que una imagen nativa. Para uso diario conviene publicar también la variante arm64.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si tu Dockerfile descarga ejecutables con `curl`, revisa que la URL dependa de la arquitectura (usando `TARGETARCH`). Un error común es bajar siempre la versión amd64 y que la variante arm64 de tu imagen no funcione.",
      },
      {
        type: "check",
        question: "Tu build multi-arquitectura de un servicio en Go tarda 25 minutos, y casi todo es la compilación de arm64 emulada. ¿Qué cambio ayuda más?",
        options: [
          "Usar una imagen base más pequeña en la etapa final, para que haya menos capas que emular en arm64.",
          "Compilar en cruzado: `FROM --platform=$BUILDPLATFORM` y `GOARCH=$TARGETARCH` en la etapa de build.",
          "Construir sin caché con `--no-cache`, para que QEMU no tenga que revisar capas viejas.",
        ],
        answer: 1,
        explanation: "La lentitud viene de emular el procesador durante la compilación. Con compilación cruzada, el compilador corre de forma nativa y solo genera código para la otra arquitectura. Achicar la base no toca el paso lento.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu imagen ya corre en cualquier procesador. En producción falta controlar cuánto consume: un contenedor sin límites puede llevarse por delante a todos los demás de la máquina.",
      },
    ],
    keyTakeaways: [
      "Una imagen compilada para arm64 no corre en amd64 y viceversa: `exec format error`.",
      "Una etiqueta puede apuntar a un índice con una variante por arquitectura.",
      "`docker buildx build --platform linux/amd64,linux/arm64 --push` construye y publica las dos.",
      "Compilar en cruzado con `$BUILDPLATFORM` es mucho más rápido que emular.",
    ],
  },
  {
    slug: "docker-limites-de-recursos",
    title: "Límites de memoria, CPU y procesos",
    summary: "Limita memoria, CPU y procesos de un contenedor, reconoce un OOMKilled y un throttling, y ajusta el runtime de tu lenguaje al límite.",
    skillId: "docker",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "limitar los recursos de un contenedor y diagnosticar un OOMKilled o un contenedor lento por throttling.",
    blocks: [
      {
        type: "p",
        text: "En un servidor corren tu API, un worker y Postgres. Un día, el worker tiene una fuga de memoria: consume y consume hasta que el sistema, desesperado, mata procesos para recuperar memoria. Uno de los elegidos es Postgres. Un problema de un servicio tiró abajo a todos.",
      },
      {
        type: "p",
        text: "Por defecto, un contenedor puede usar toda la memoria y todo el procesador de la máquina. Los límites convierten un problema global en uno local y predecible: si el worker se pasa, cae el worker, y nadie más.",
      },
      {
        type: "term",
        term: "OOM killer",
        definition: "la parte del kernel que, cuando falta memoria, elige un proceso y lo mata para salvar al resto. OOM viene de «out of memory», sin memoria.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Los límites son como el presupuesto de cada área de una empresa. Si marketing gasta de más, se queda sin fondos marketing, no toda la empresa. Sin presupuestos, un área descontrolada vacía la caja de todos.",
      },
      { type: "h2", text: "Poner límites" },
      {
        type: "code",
        lang: "bash",
        code: `docker run -d --name worker \\
  --memory 512m --memory-swap 512m \\
  --cpus 1.5 \\
  --pids-limit 200 \\
  ghcr.io/acme/worker:3.1.0

docker stats worker    # consumo en vivo
docker inspect worker --format '{{.State.OOMKilled}} {{.State.ExitCode}}'`,
        caption: "Memoria, CPU y cantidad de procesos, con un límite cada uno.",
      },
      {
        type: "list",
        items: [
          "`--memory 512m`: límite duro. Si se supera, el kernel mata un proceso del contenedor.",
          "`--memory-swap` igual a `--memory`: sin swap, para un comportamiento predecible.",
          "`--cpus 1.5`: como máximo, el equivalente a un procesador y medio.",
          "`--pids-limit 200`: frena programas que crean procesos o hilos sin control.",
        ],
      },
      {
        type: "check",
        question: "`docker inspect` muestra `OOMKilled: true` y código de salida 137. ¿Qué pasó?",
        options: [
          "El contenedor superó su límite de memoria y el kernel lo mató.",
          "El contenedor superó su límite de CPU y Docker lo apagó para proteger al resto.",
          "Alguien ejecutó `docker stop` y la app no se cerró a tiempo.",
        ],
        answer: 0,
        explanation: "OOMKilled indica que el proceso murió por pasarse del límite de memoria; 137 es la muerte forzada (SIGKILL). Superar la CPU no mata: hace que el contenedor vaya más lento.",
      },
      { type: "h2", text: "CPU: no muere, se frena" },
      {
        type: "term",
        term: "Throttling",
        definition: "lo que pasa cuando un contenedor quiere usar más CPU de la permitida: el kernel lo hace esperar. No se cae, pero responde más lento.",
      },
      {
        type: "p",
        text: "Pasarse de memoria mata; pasarse de CPU frena. Un contenedor estrangulado tiene picos de lentitud que confunden, porque los logs no muestran errores. Si tu API se pone lenta bajo carga y `docker stats` muestra la CPU pegada al límite, sospecha de throttling.",
      },
      {
        type: "compare",
        caption: "Qué pasa al llegar a cada límite",
        columns: ["Memoria", "CPU"],
        rows: [
          { label: "Al superarlo", values: ["El kernel mata un proceso", "El contenedor espera su turno"] },
          { label: "Síntoma", values: ["OOMKilled, código 137, reinicios", "Lentitud y picos de latencia"] },
          { label: "En Compose", values: ["`deploy.resources.limits.memory`", "`deploy.resources.limits.cpus`"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Tu lenguaje tiene que conocer el límite. La JVM moderna lo detecta (ajústala con `-XX:MaxRAMPercentage`), y en Go puedes fijar `GOMEMLIMIT`. En Node, revisa el tamaño máximo de memoria con `--max-old-space-size` si tu versión no lo ajusta sola. Si el runtime cree tener más memoria que el límite, morirá por OOM en lugar de liberar memoria a tiempo.",
      },
      {
        type: "try",
        prompt: "Un servicio usa normalmente 300 MB y en picos llega a 450 MB. ¿Qué límite de memoria le pondrías y cómo comprobarías que está bien elegido?",
        answer: "Algo con margen sobre el pico, como 600 o 640 MB. Después lo mides bajo carga real con `docker stats` y revisas que no aparezcan OOMKilled. Un límite apenas por encima del uso normal provoca reinicios en cada pico.",
      },
      {
        type: "check",
        question: "Una API en Java con `--memory 1g` reinicia por OOM aunque el código no tiene fugas. Alguien configuró la JVM con `-Xmx2g`. ¿Cuál es el problema?",
        options: [
          "Que 1 GB es poco para Java en cualquier caso y ninguna configuración de la JVM lo arregla.",
          "Que la JVM cree que puede usar 2 GB, más que el límite del contenedor, y el kernel la mata.",
          "Que Java no funciona bien en contenedores y siempre termina chocando con los límites.",
        ],
        answer: 1,
        explanation: "La JVM solo libera memoria cuando se acerca a su propio máximo. Si ese máximo está por encima del límite del contenedor, el kernel la mata primero. El máximo del heap tiene que quedar por debajo del límite, con margen.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los límites protegen a la máquina de un contenedor descontrolado. La siguiente lección la protege de un contenedor atacado: con qué usuario, permisos y red debe correr para que una falla no se convierta en un desastre.",
      },
    ],
    keyTakeaways: [
      "Sin límites, un contenedor puede consumir toda la memoria y la CPU de la máquina.",
      "Superar `--memory` provoca OOMKilled y código 137; superar `--cpus`, lentitud por throttling.",
      "`--pids-limit` frena la creación descontrolada de procesos.",
      "Configura el runtime de tu lenguaje para que respete el límite del contenedor.",
    ],
  },
  {
    slug: "docker-seguridad-en-ejecucion",
    title: "Seguridad al ejecutar contenedores",
    summary: "Ejecuta contenedores sin root, con raíz de solo lectura, sin capabilities y sin privilegios extra, y aísla la base de datos en una red interna.",
    skillId: "docker",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "ejecutar un contenedor sin root, con raíz de solo lectura y sin capabilities, y aislar la base de datos en una red interna.",
    blocks: [
      {
        type: "p",
        text: "Una librería de tu API tiene una falla y un atacante logra ejecutar comandos dentro del contenedor. Lo que pase después depende de cómo lo configuraste: si puede escribir archivos, si es root, si puede alcanzar la base de datos. Con unas pocas opciones, ese incidente queda en un susto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la seguridad de un banco: no depende solo de la puerta. Hay cámaras, bóveda, cajas con llave y empleados que no tienen todas las llaves. Si una barrera falla, la siguiente frena al ladrón. Con contenedores se trabaja igual: varias capas, cada una simple.",
      },
      {
        type: "term",
        term: "Capabilities",
        definition: "los permisos especiales de root en Linux divididos en piezas, como «abrir puertos bajos» o «cambiar dueños de archivos». Un proceso puede tener algunas sin ser root completo.",
      },
      { type: "h2", text: "Quitar privilegios al ejecutar" },
      {
        type: "code",
        lang: "bash",
        code: `docker run -d --name api \\
  --user 10001:10001 \\
  --read-only --tmpfs /tmp:size=64m \\
  --cap-drop ALL \\
  --security-opt no-new-privileges:true \\
  --memory 512m --pids-limit 200 \\
  ghcr.io/acme/api@sha256:<digest>`,
        caption: "Un contenedor que no es root, no puede escribir en su raíz y no puede ganar privilegios.",
      },
      {
        type: "list",
        items: [
          "`--user`: corre sin root aunque la imagen no declare `USER`.",
          "`--read-only` con `--tmpfs`: el atacante no puede dejar programas ni cambiar tu código; la app escribe solo en `/tmp`.",
          "`--cap-drop ALL`: quita todas las capabilities. Si algo falla, agrega solo la necesaria con `--cap-add`.",
          "`no-new-privileges`: impide ganar privilegios con programas especiales del sistema.",
        ],
      },
      {
        type: "check",
        question: "Activas `--read-only` y la app falla al arrancar con «Read-only file system» al escribir en `/tmp/cache`. ¿Qué haces?",
        options: [
          "Quitar `--read-only`, porque no es compatible con apps que escriben archivos temporales.",
          "Agregar un `--tmpfs /tmp` (o un volumen) solo donde la app necesita escribir.",
          "Ejecutar el contenedor como root, para que tenga permiso de escribir en `/tmp/cache`.",
        ],
        answer: 1,
        explanation: "La idea es que la raíz sea de solo lectura y que la app escriba únicamente en lugares concretos. Un tmpfs en `/tmp` resuelve la mayoría de los casos sin renunciar a la protección.",
      },
      { type: "h2", text: "Lo que nunca debes hacer" },
      {
        type: "callout",
        tone: "warning",
        text: "`--privileged` desactiva casi todas las protecciones: da todas las capabilities y acceso a los dispositivos de la máquina. Un proceso en un contenedor privilegiado puede montar el disco del servidor. Lo mismo vale para montar `/var/run/docker.sock`. Si una herramienta te lo pide, averigua qué permiso concreto necesita.",
      },
      {
        type: "p",
        text: "Docker aplica además por defecto un filtro, llamado perfil **seccomp**, que bloquea llamadas al kernel peligrosas. No lo desactives con `seccomp=unconfined` para «hacer que algo funcione». Y para servidores compartidos existe el modo **rootless**, donde el propio Docker corre sin root: aunque alguien escape del contenedor, solo obtiene los permisos de un usuario común.",
      },
      { type: "h2", text: "Lo mismo en Compose, con red interna y secretos" },
      {
        type: "code",
        lang: "yaml",
        code: `services:
  api:
    user: "10001:10001"
    read_only: true
    tmpfs: [/tmp]
    cap_drop: [ALL]
    security_opt: ["no-new-privileges:true"]
    networks: [frontend, backend]
    secrets: [db_password]
  db:   # image: postgres:17 (omitida por brevedad)
    environment: { POSTGRES_PASSWORD_FILE: /run/secrets/db_password }
    networks: [backend]
    secrets: [db_password]
networks: { frontend: {}, backend: { internal: true } }
secrets: { db_password: { file: ./secrets/db_password.txt } }`,
        caption: "La base solo vive en una red sin salida a internet; la API hace de puente.",
      },
      {
        type: "p",
        text: "`internal: true` crea una red sin salida a internet: la base solo puede hablar con quien comparta esa red. La contraseña llega como archivo en `/run/secrets/db_password`, en lugar de variable de entorno, así no aparece en `docker inspect` ni en un volcado de errores.",
      },
      {
        type: "try",
        prompt: "Mira el archivo de arriba. Si un atacante toma control de la API, ¿qué puede y qué no puede hacer? Piensa en la red, los archivos y los permisos.",
        answer: "Puede hablar con la base, porque comparten `backend`, y leer el secreto que la API usa. No puede escribir programas en el sistema de archivos (solo en `/tmp`), no es root, no tiene capabilities y no puede ganar privilegios. La base, por su parte, no puede sacar datos hacia internet. Ninguna barrera es perfecta, pero el daño queda muy acotado.",
      },
      {
        type: "check",
        question: "¿Por qué conviene que la base de datos esté solo en una red `internal: true`?",
        options: [
          "Porque así la base es más rápida, ya que el tráfico de la red interna no pasa por el firewall.",
          "Porque nadie de afuera puede alcanzarla y ella no puede conectarse a internet, por ejemplo para filtrar datos.",
          "Porque Compose lo exige para Postgres y otras bases de datos que guardan información sensible.",
        ],
        answer: 1,
        explanation: "Una red interna corta el tráfico hacia y desde internet. Solo los servicios conectados a esa red, como la API, pueden hablar con la base.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes lo necesario para el ejercicio de Compose endurecido. Pero un contenedor bien configurado con una imagen llena de vulnerabilidades sigue siendo un riesgo. La próxima lección se ocupa de lo que va dentro de la imagen.",
      },
    ],
    keyTakeaways: [
      "Ejecuta sin root, con `--read-only` y un tmpfs donde la app necesita escribir.",
      "`--cap-drop ALL` y `no-new-privileges` quitan los permisos especiales.",
      "Nunca `--privileged` ni el socket de Docker montado en servicios de aplicación.",
      "Aísla la base en una red `internal` y pasa las contraseñas como secretos en archivos.",
    ],
    practice: ["docker-compose-endurecido"],
  },
  {
    slug: "docker-escaneo-y-cadena-de-suministro",
    title: "Escaneo de vulnerabilidades y cadena de suministro",
    summary: "Escanea imágenes en CI con Trivy o Docker Scout, decide qué vulnerabilidades bloquean un despliegue y entiende para qué sirven el SBOM y las firmas.",
    skillId: "docker",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "escanear una imagen en CI, decidir qué vulnerabilidades bloquean un despliegue y explicar para qué sirven el SBOM y las firmas.",
    blocks: [
      {
        type: "p",
        text: "Se publica una vulnerabilidad grave en una librería de sistema muy usada. Tu jefa pregunta: «¿cuáles de nuestras imágenes la tienen?». Si no puedes responder en minutos, el problema no es la vulnerabilidad: es que no sabes qué hay dentro de tus imágenes.",
      },
      {
        type: "term",
        term: "CVE",
        definition: "el identificador público de una vulnerabilidad conocida, como CVE-2024-3094. Los escáneres comparan los paquetes de tu imagen con las listas de CVE.",
      },
      {
        type: "term",
        term: "SBOM",
        definition: "la lista de ingredientes de una imagen: todos los paquetes y librerías que contiene, con sus versiones. Permite saber en segundos si algo te afecta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un SBOM es como la etiqueta de ingredientes de un alimento. Cuando avisan que un lote de cierto ingrediente está contaminado, revisas las etiquetas y sabes qué productos retirar, sin abrir cada paquete.",
      },
      { type: "h2", text: "Escanear en cada build" },
      {
        type: "code",
        lang: "bash",
        code: `# Falla (código 1) si hay vulnerabilidades altas o críticas con parche
trivy image --severity HIGH,CRITICAL --ignore-unfixed \\
  --exit-code 1 ghcr.io/acme/api:1.4.2

# Alternativa integrada en Docker
docker scout cves ghcr.io/acme/api:1.4.2`,
        caption: "Un escáner en el CI frena la imagen antes de que llegue a producción.",
      },
      {
        type: "p",
        text: "`--severity` filtra por gravedad y `--ignore-unfixed` ignora las que todavía no tienen parche, porque no puedes hacer nada con ellas hoy. `--exit-code 1` hace que el paso falle, y con él el pipeline. Trivy y Grype son herramientas libres; Docker Scout viene con Docker.",
      },
      {
        type: "check",
        question: "El escáner reporta 140 vulnerabilidades en tu imagen. ¿Cómo priorizas?",
        options: [
          "Arreglar las 140 antes de desplegar cualquier cosa, empezando por la que aparezca primero en el reporte.",
          "Bloquear por las críticas y altas que tienen parche, y priorizar las que afectan paquetes que tu app usa en ejecución.",
          "Ignorarlas: todas las imágenes tienen vulnerabilidades y el escáner exagera la gravedad casi siempre.",
        ],
        answer: 1,
        explanation: "Perseguir cada CVE paraliza al equipo, e ignorarlas es peligroso. Lo razonable es bloquear lo grave que se puede arreglar y priorizar según si el paquete se usa de verdad.",
      },
      { type: "h2", text: "Menos cosas, menos vulnerabilidades" },
      {
        type: "p",
        text: "La forma más barata de bajar el número es no instalar lo que no usas. Pasar de una base completa a slim o distroless suele eliminar la mayoría de los reportes de un golpe, porque cada paquete que no está es un CVE que no tienes que vigilar.",
      },
      {
        type: "list",
        items: [
          "**Reconstruye seguido**, aunque tu código no cambie, para recibir los parches de la imagen base.",
          "**Automatiza las actualizaciones** de versiones y digests con Renovate o Dependabot.",
          "**Revisa el Dockerfile** con hadolint en cada pull request.",
        ],
      },
      {
        type: "compare",
        caption: "Tres herramientas de la cadena de suministro",
        columns: ["Responde a la pregunta", "Ejemplo"],
        rows: [
          { label: "Escaneo", values: ["¿Tiene vulnerabilidades conocidas?", "Trivy, Grype, Docker Scout"] },
          { label: "SBOM", values: ["¿Qué contiene exactamente?", "`docker buildx build --sbom=true`"] },
          { label: "Firma", values: ["¿La construyó de verdad nuestro pipeline?", "`cosign sign` sobre el digest"] },
        ],
      },
      {
        type: "p",
        text: "La firma resuelve otro riesgo: que alguien publique una imagen falsa con tu nombre. Tu pipeline firma el digest con cosign, y el entorno de despliegue verifica la firma antes de ejecutar. Si alguien sube una imagen por fuera del pipeline, no tiene firma válida y no se despliega.",
      },
      {
        type: "try",
        prompt: "Tu imagen no cambió en tres meses porque el código está estable. ¿Está igual de segura que el día que la publicaste? ¿Qué harías?",
        answer: "No: en tres meses se publicaron vulnerabilidades nuevas en paquetes de la base. La imagen es igual, pero ahora se sabe que tiene fallas. Conviene un build programado (por ejemplo, semanal) que reconstruya con la base actualizada, escanee y publique si pasa los controles.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un escaneo limpio no significa «imagen segura». Los escáneres solo encuentran vulnerabilidades ya conocidas en paquetes que saben identificar. Siguen siendo necesarias las otras capas: sin root, solo lectura, red interna y secretos fuera de la imagen.",
      },
      {
        type: "check",
        question: "¿Qué protege la firma de una imagen con cosign?",
        options: [
          "Que la imagen no tenga vulnerabilidades conocidas en el momento en que se firmó.",
          "Que la imagen que se despliega es la que construyó tu pipeline y no fue reemplazada por otra.",
          "Que la imagen pese menos, porque la firma comprime las capas antes de publicarlas.",
        ],
        answer: 1,
        explanation: "La firma garantiza origen e integridad: quién la construyó y que no cambió. No dice nada sobre vulnerabilidades; eso lo hace el escaneo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes construir, endurecer y revisar imágenes. Falta la última pieza del recorrido: cómo llegan del CI al servidor y cómo vuelves atrás si algo sale mal.",
      },
    ],
    keyTakeaways: [
      "Escanea cada imagen en el CI y bloquea las vulnerabilidades graves que tienen parche.",
      "Menos paquetes en la imagen significa menos vulnerabilidades que vigilar.",
      "Reconstruye periódicamente para recibir parches aunque tu código no cambie.",
      "El SBOM dice qué contiene la imagen; la firma, que la construyó tu pipeline.",
    ],
  },
  {
    slug: "docker-registros-etiquetas-y-despliegue",
    title: "Registros, etiquetas y despliegue",
    summary: "Publica en un registro, combina etiquetas por commit y por versión, despliega por digest y arma un pipeline con tests, caché y rollback simple.",
    skillId: "docker",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "diseñar un pipeline que pruebe, construya, publique y despliegue una imagen por digest, con rollback simple.",
    blocks: [
      {
        type: "p",
        text: "Hay un incidente en producción y la primera pregunta es: «¿qué versión está corriendo?». Alguien responde «`latest`». Nadie sabe a qué commit corresponde, y para volver a la versión anterior hay que reconstruirla de memoria, bajo presión. Así no se trabaja en un equipo real.",
      },
      {
        type: "term",
        term: "Pipeline de CI/CD",
        definition: "una serie de pasos automáticos que corren con cada cambio de código: probar, construir, publicar y desplegar, sin que nadie lo haga a mano.",
      },
      { type: "h2", text: "Elegir registro y publicar" },
      {
        type: "list",
        items: [
          "**Docker Hub:** el público por defecto; tiene límites de descargas para usuarios anónimos y gratuitos.",
          "**GitHub o GitLab Container Registry:** integrados con tu repositorio y sus permisos.",
          "**Registros de la nube:** Amazon ECR, Google Artifact Registry, Azure Container Registry, cerca de tus servidores.",
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `# El token llega por la entrada estándar: no queda en el historial
echo "$GHCR_TOKEN" | docker login ghcr.io -u mi-usuario --password-stdin

docker build -t ghcr.io/acme/api:sha-3f9c2e1 .
docker tag ghcr.io/acme/api:sha-3f9c2e1 ghcr.io/acme/api:1.4.2
docker push ghcr.io/acme/api:sha-3f9c2e1
docker push ghcr.io/acme/api:1.4.2`,
        caption: "Una misma imagen puede tener varias etiquetas.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "En el CI evita tokens personales que duran años. GitHub Actions puede publicar en `ghcr.io` con el token temporal del propio workflow, y los registros de la nube aceptan identidades federadas (OIDC), que dan credenciales de corta duración sin guardar ninguna clave.",
      },
      { type: "h2", text: "Una estrategia de etiquetas" },
      {
        type: "compare",
        caption: "Etiquetas que se mueven y etiquetas que no",
        columns: ["¿Se mueve?", "Para qué"],
        rows: [
          { label: "`sha-3f9c2e1`", values: ["No: un commit exacto", "Despliegues automáticos y trazabilidad"] },
          { label: "`1.4.2`", values: ["No, por convención", "Releases"] },
          { label: "`1.4` y `1`", values: ["Sí: a la última de esa línea", "Comodidad para quien consume la imagen"] },
          { label: "`main` o `latest`", values: ["Sí: al último build", "Pruebas; nunca producción"] },
        ],
      },
      {
        type: "p",
        text: "Aun con etiquetas «fijas», alguien puede volver a publicar una por error. Por eso en producción se despliega por **digest**: el pipeline obtiene el digest del push y lo escribe en la configuración del despliegue, como `ghcr.io/acme/api@sha256:...`. Así lo que corre es exactamente lo que se probó.",
      },
      {
        type: "code",
        lang: "bash",
        code: `docker buildx build -t ghcr.io/acme/api:sha-3f9c2e1 --push \\
  --cache-from type=registry,ref=ghcr.io/acme/api:buildcache \\
  --cache-to type=registry,ref=ghcr.io/acme/api:buildcache,mode=max \\
  --metadata-file meta.json .
DIGEST=$(jq -r '."containerimage.digest"' meta.json)
echo "Desplegando ghcr.io/acme/api@$DIGEST"`,
        caption: "Construir con caché remota, publicar y obtener el digest para desplegar.",
      },
      {
        type: "p",
        text: "En el CI cada ejecución suele empezar con una máquina limpia, sin caché. `--cache-to` y `--cache-from` guardan y recuperan la caché de capas en el registro; `mode=max` incluye las etapas intermedias, clave en builds multi-stage.",
      },
      {
        type: "check",
        question: "Producción debe correr exactamente la imagen que pasó los tests. ¿Qué referencia usas en el despliegue?",
        options: [
          "`ghcr.io/acme/api:latest`, que siempre apunta al último build que pasó los tests.",
          "`ghcr.io/acme/api:1.4`, la etiqueta de versión que pusiste al publicar.",
          "`ghcr.io/acme/api@sha256:...`, el digest obtenido al publicar.",
        ],
        answer: 2,
        explanation: "`latest` y `1.4` se mueven por diseño. El digest identifica el contenido exacto: si el pipeline lo pasa al despliegue, lo que corre es lo que se probó.",
      },
      { type: "h2", text: "El pipeline completo y el rollback" },
      {
        type: "diagram",
        caption: "Cada cambio recorre los mismos pasos; si uno falla, la imagen no avanza.",
        layout: "flow",
        nodes: [
          { label: "Lint y tests", sub: "hadolint, --target test" },
          { label: "Build", sub: "caché remota, sha-commit" },
          { label: "Escaneo y SBOM", sub: "bloquea lo grave" },
          { label: "Push y firma", sub: "obtiene el digest" },
          { label: "Despliegue", sub: "por digest", highlight: true },
        ],
      },
      {
        type: "p",
        text: "Los tests corren dentro de una etapa `test` del Dockerfile con `docker build --target test .`, así usan las mismas dependencias que producción. Y el rollback queda trivial: si cada release tiene un digest registrado, volver atrás es desplegar el digest anterior, sin reconstruir nada.",
      },
      {
        type: "try",
        prompt: "La versión nueva rompe el checkout de tu tienda online. Con el pipeline de arriba, describe en dos pasos cómo vuelves a la versión anterior.",
        answer: "1) Buscas el digest de la release anterior (en el historial de despliegues o por su etiqueta `sha-` o semver). 2) Despliegas ese digest. No hace falta reconstruir: la imagen anterior sigue en el registro, idéntica a la que funcionaba. Por eso conviene una política de retención que no borre las últimas releases.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Configura una política de retención en el registro: sin ella, guardas miles de imágenes viejas y pagas por el almacenamiento. Pero no borres las releases recientes: son tu camino de vuelta.",
      },
      {
        type: "check",
        question: "Tu pipeline etiqueta cada build solo como `latest`. ¿Qué problema aparece primero en un incidente?",
        options: [
          "Las imágenes pesan cada vez más, porque cada build nuevo se apila sobre las capas del `latest` anterior.",
          "No sabes qué commit está corriendo ni tienes una versión anterior identificable para volver atrás.",
          "El registro rechaza las imágenes.",
        ],
        answer: 1,
        explanation: "`latest` se pisa en cada build: pierdes la trazabilidad y la versión anterior. Con etiquetas por commit y despliegue por digest, sabes qué corre y vuelves atrás en minutos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu imagen ya llega a producción de forma confiable. La última lección es para cuando algo falla igual: un método para depurar contenedores y los errores que vas a ver una y otra vez.",
      },
    ],
    keyTakeaways: [
      "Combina etiquetas inmutables (commit, versión) con etiquetas móviles solo para comodidad.",
      "Despliega por digest: lo que corre es exactamente lo que se probó.",
      "En el CI, guarda la caché de build en el registro con `--cache-to` y `mode=max`.",
      "Con un digest por release, el rollback es desplegar el anterior.",
    ],
  },
  {
    slug: "docker-depurar-y-errores-comunes",
    title: "Depurar contenedores y errores comunes",
    summary: "Un método paso a paso para depurar un contenedor que falla, incluso sin shell, y los errores de Docker que vas a ver una y otra vez.",
    skillId: "docker",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "seguir un método para depurar un contenedor que falla, incluso sin shell, y reconocer los errores más frecuentes.",
    blocks: [
      {
        type: "p",
        text: "Son las once de la noche y un contenedor de producción reinicia en bucle. La imagen es distroless, así que `docker exec -it api sh` no funciona. Probar cosas al azar es la peor estrategia. Lo que necesitas es un método.",
      },
      {
        type: "term",
        term: "Contenedor de herramientas",
        definition: "un contenedor temporal con utilidades de diagnóstico (red, procesos, DNS) que conectas a otro contenedor para mirar adentro sin modificar su imagen.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Depurar es como el trabajo de un médico: primero los signos vitales (estado y código de salida), después la historia (logs y eventos), después los análisis (configuración real) y recién al final los estudios invasivos (entrar al contenedor).",
      },
      { type: "h2", text: "Un método en cinco pasos" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Estado y código de salida:** `docker ps -a` y `docker inspect` (`State.ExitCode`, `State.OOMKilled`).",
          "**Logs:** `docker logs --since 10m --timestamps api`. Si están vacíos, quizá la app escribe en archivos.",
          "**Eventos:** `docker events --since 30m` muestra reinicios, OOM y healthchecks fallidos.",
          "**Configuración real:** `docker inspect` muestra variables, montajes, redes, usuario y comando usados de verdad.",
          "**Entrar:** con `docker exec`, o con un contenedor de herramientas si no hay shell.",
        ],
      },
      {
        type: "check",
        question: "Un contenedor reinicia en bucle. `docker inspect` muestra `OOMKilled: false` y código 1. ¿Qué miras a continuación?",
        options: [
          "Subir el límite de memoria, porque un reinicio en bucle casi siempre es falta de memoria.",
          "Los logs del último intento: el código 1 es un error de la app y el mensaje suele estar ahí.",
          "Reinstalar Docker en el servidor, porque el código 1 indica un fallo del propio motor.",
        ],
        answer: 1,
        explanation: "No fue memoria (OOMKilled es false) y el 1 apunta a la app. Los logs del intento anterior suelen decir qué falta: una variable, un archivo, una conexión.",
      },
      { type: "h2", text: "Depurar sin shell en la imagen" },
      {
        type: "p",
        text: "Las imágenes distroless no tienen `sh` ni `curl`, y eso es bueno para la seguridad. Para mirar adentro, lanzas un contenedor de herramientas que **comparte** los procesos y la red del contenedor problemático. Ves lo mismo que él, sin modificar su imagen.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Herramientas de red y procesos, viendo lo mismo que "api"
docker run --rm -it --pid container:api --network container:api \\
  nicolaka/netshoot
#   ps aux                 -> procesos de la app
#   ss -ltnp               -> ¿en qué puerto escucha?
#   dig db ; nc -zv db 5432  -> ¿resuelve y conecta con la base?

docker cp api:/app/config.json ./config.json   # copiar archivos sin shell
docker run --rm -it --entrypoint sh ghcr.io/acme/api:1.4.2   # si la imagen tiene shell`,
        caption: "Compartir namespaces te da herramientas sin meterlas en la imagen.",
      },
      {
        type: "p",
        text: "`--network container:api` mete el contenedor de herramientas en la misma red que la API: su `localhost` es el de la API. `--pid container:api` le deja ver sus procesos. Docker Desktop trae además `docker debug`, que abre una shell con herramientas en cualquier contenedor, incluso slim o distroless.",
      },
      { type: "h2", text: "Los errores que vas a ver una y otra vez" },
      {
        type: "compare",
        caption: "Síntoma, causa típica y arreglo",
        columns: ["Causa típica", "Arreglo"],
        rows: [
          { label: "Puerto publicado que no responde", values: ["La app escucha en 127.0.0.1 dentro del contenedor", "Escuchar en 0.0.0.0"] },
          { label: "No encuentra a otro contenedor", values: ["Red bridge por defecto o `localhost`", "Red propia o Compose, y el nombre del servicio"] },
          { label: "Datos perdidos al recrear", values: ["Sin volumen, o `down -v`", "Volumen con nombre y backups"] },
          { label: "Tarda 10 s en detenerse", values: ["CMD en forma shell", "Forma exec y manejar SIGTERM"] },
          { label: "`exec format error`", values: ["Imagen de otra arquitectura", "Build multiplataforma"] },
          { label: "Disco del servidor lleno", values: ["Imágenes viejas, caché y logs sin rotar", "`docker system df`, prune y rotación de logs"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los logs de los contenedores también ocupan disco. Con el driver por defecto, `json-file`, crecen sin límite si no configuras `--log-opt max-size=10m --log-opt max-file=3`, o usas el driver `local`, que rota solo. En producción, envía los logs a un sistema central y no dependas de `docker logs`.",
      },
      {
        type: "try",
        prompt: "El disco del servidor está al 95 %. ¿Qué dos comandos usarías para saber qué ocupa el espacio y liberar lo que sobra sin borrar datos importantes?",
        answer: "`docker system df` muestra cuánto usan imágenes, contenedores, volúmenes y caché de build. Después, `docker image prune -a` y `docker builder prune` liberan imágenes y caché sin uso. Evita `docker system prune --volumes` si no estás seguro: borra volúmenes sin uso, que pueden tener datos.",
      },
      {
        type: "check",
        question: "La API y la base corren con Compose. La API dice «connection refused» al conectarse a `localhost:5432`. ¿Cuál es el arreglo?",
        options: [
          "Publicar el puerto de la base con `5432:5432` para que la API la vea en localhost.",
          "Cambiar la dirección a `db:5432`, el nombre del servicio de la base.",
          "Ejecutar la API con `--privileged`, para que pueda abrir conexiones a otros contenedores.",
        ],
        answer: 1,
        explanation: "Dentro del contenedor de la API, `localhost` es la propia API. La base es otro contenedor y se encuentra por su nombre en la red del proyecto. Publicar el puerto o dar privilegios no arregla nada y abre riesgos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: sabes construir imágenes pequeñas y seguras, armar aplicaciones con Compose, endurecerlas, publicarlas y depurarlas. El siguiente paso natural es orquestar contenedores en varias máquinas con Kubernetes, o automatizar todo este recorrido con GitHub Actions.",
      },
    ],
    keyTakeaways: [
      "Depura con método: estado y código, logs, eventos, configuración real y, al final, entrar.",
      "Sin shell en la imagen, usa un contenedor de herramientas que comparta su red y procesos.",
      "La mayoría de los problemas son conocidos: dirección de escucha, red, volúmenes, señales y arquitectura.",
      "Rota los logs y vigila el disco con `docker system df`.",
    ],
  },
];

export default lessons;
