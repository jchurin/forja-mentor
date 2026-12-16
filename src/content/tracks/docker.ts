import type { Track } from "../types";

const track: Track = {
  slug: "docker",
  title: "Docker de cero a producción",
  description:
    "Entiende qué es realmente un contenedor y aprende a construir imágenes pequeñas, rápidas y seguras, orquestarlas con Compose y llevarlas a producción con confianza.",
  kind: "tecnologia",
  icon: "🐳",
  skillIds: ["docker"],
  lessons: [
    // ───────────────────────────── FUNDAMENTOS ─────────────────────────────
    {
      slug: "docker-contenedores-vs-maquinas-virtuales",
      title: "Contenedores frente a máquinas virtuales: namespaces y cgroups",
      summary:
        "Qué es de verdad un contenedor: un proceso Linux aislado con namespaces y limitado con cgroups. Cómo se compara con una máquina virtual.",
      skillId: "docker",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Mucha gente aprende Docker como si un contenedor fuera una «máquina virtual ligera». Es una aproximación útil el primer día, pero te va a confundir en cuanto algo falle. Un contenedor **no es una máquina**: es un proceso normal de Linux al que el kernel le ofrece una vista restringida del sistema y un presupuesto limitado de recursos. Entender esto explica por qué arranca en milisegundos, por qué comparte el kernel con el host y por qué su seguridad depende tanto de cómo lo configures.",
        },
        { type: "h2", text: "Máquinas virtuales: hardware emulado" },
        {
          type: "p",
          text: "Una máquina virtual (VM) se ejecuta sobre un **hipervisor** (KVM, Hyper-V, VMware, Firecracker) que emula CPU, memoria, disco y red. Dentro arranca un sistema operativo invitado completo, con su propio kernel. Eso da un aislamiento fuerte —un fallo del kernel invitado no afecta al host— a cambio de arranques de segundos o minutos, cientos de megabytes de sobrecarga por instancia y discos virtuales pesados.",
        },
        { type: "h2", text: "Contenedores: aislamiento a nivel de kernel" },
        {
          type: "p",
          text: "Un contenedor reutiliza el kernel del host. El aislamiento lo aportan dos mecanismos del propio Linux. Los **namespaces** controlan **qué ve** el proceso y los **cgroups** controlan **cuánto puede usar**. Docker, containerd o Podman no inventan nada mágico: orquestan estas primitivas por ti.",
        },
        {
          type: "list",
          items: [
            "**pid**: el proceso ve su propio árbol de procesos y cree ser el PID 1.",
            "**net**: tiene sus propias interfaces, tabla de rutas y puertos.",
            "**mnt**: ve su propio sistema de ficheros raíz (la imagen), no el del host.",
            "**uts**: tiene su propio hostname.",
            "**ipc**: colas de mensajes y memoria compartida separadas.",
            "**user**: permite mapear el UID 0 del contenedor a un UID sin privilegios del host (base del modo rootless).",
            "**cgroup**: oculta la jerarquía de cgroups del host.",
          ],
        },
        {
          type: "p",
          text: "Los **cgroups** (hoy casi siempre cgroups v2) agrupan procesos y les imponen límites de memoria, CPU, número de procesos e I/O. Si un contenedor supera su límite de memoria, el kernel invoca al OOM killer dentro de ese grupo y no tumba al resto de la máquina. Lo puedes comprobar tú mismo:",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Arranca un contenedor con límite de memoria y mira sus procesos
docker run -d --name demo --memory 256m nginx:1.27-alpine
docker exec demo ps aux          # dentro: nginx aparece como PID 1
ps aux | grep "nginx: master"    # en el host: el MISMO proceso, con otro PID

# El límite vive en el cgroup del contenedor
docker exec demo cat /sys/fs/cgroup/memory.max   # 268435456

# El kernel es el del host
uname -r
docker exec demo uname -r        # mismo resultado`,
          caption: "El proceso de nginx es visible desde el host: un contenedor es un proceso, no una máquina.",
        },
        { type: "h2", text: "Quién hace qué: la pila de Docker" },
        {
          type: "p",
          text: "Cuando escribes `docker run`, el cliente `docker` habla por API con el demonio `dockerd`. Este delega en **containerd**, que gestiona imágenes y ciclo de vida, y containerd usa un runtime de bajo nivel compatible con la especificación **OCI** —normalmente `runc`— para crear los namespaces, configurar los cgroups y ejecutar el proceso. Gracias al estándar OCI, una imagen construida con Docker corre igual en Podman, en containerd puro o en Kubernetes.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Compartir kernel implica que el aislamiento es más débil que el de una VM. Un contenedor con `--privileged`, montando `/var/run/docker.sock` o corriendo como root sin restricciones puede llegar a controlar el host. Cuando necesites aislar código no confiable, combina contenedores con sandboxes como gVisor o microVMs como Firecracker o Kata Containers.",
        },
        { type: "h2", text: "¿Cuándo usar cada uno?" },
        {
          type: "list",
          items: [
            "**Contenedores**: empaquetar aplicaciones y sus dependencias, entornos reproducibles de desarrollo y CI, microservicios, despliegues densos en Kubernetes.",
            "**Máquinas virtuales**: otro sistema operativo o kernel distinto, aislamiento fuerte entre clientes (multi-tenant), cargas heredadas que esperan una máquina completa.",
            "**Ambos**: lo habitual en la nube es correr contenedores dentro de VMs; cada capa resuelve un problema distinto.",
          ],
        },
        {
          type: "p",
          text: "En macOS y Windows, Docker Desktop arranca una pequeña VM Linux y ejecuta allí tus contenedores, porque necesitan un kernel Linux. Por eso los bind mounts de ficheros son más lentos en esos sistemas y por eso `localhost` dentro de un contenedor nunca es tu portátil: es el propio contenedor.",
        },
      ],
      keyTakeaways: [
        "Un contenedor es un proceso Linux aislado, no una máquina virtual.",
        "Los namespaces limitan lo que el proceso ve; los cgroups, lo que puede consumir.",
        "Docker delega en containerd y en un runtime OCI como runc.",
        "Compartir kernel hace los contenedores ligeros, pero con un aislamiento más débil que una VM.",
      ],
    },
    {
      slug: "docker-imagenes-y-capas",
      title: "Imágenes, capas y el sistema de ficheros copy-on-write",
      summary:
        "Cómo se construye una imagen a partir de capas inmutables, qué son los digests y por qué borrar un archivo en otra capa no reduce el tamaño.",
      skillId: "docker",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Una **imagen** es una plantilla inmutable: un conjunto ordenado de capas de sistema de ficheros más un archivo de configuración (variables de entorno, comando por defecto, usuario, puertos). Un **contenedor** es una instancia en ejecución de esa imagen con una capa escribible encima. Si entiendes cómo se apilan las capas, sabrás por qué algunas imágenes pesan 1 GB y otras 15 MB.",
        },
        { type: "h2", text: "Capas apiladas con overlayfs" },
        {
          type: "p",
          text: "Cada capa es un diff respecto a la anterior: archivos añadidos, modificados o borrados. El driver de almacenamiento (normalmente **overlay2**, basado en overlayfs) une todas las capas de solo lectura en una vista única y coloca encima la capa escribible del contenedor. Cuando el proceso modifica un archivo que viene de la imagen, el kernel lo copia primero a la capa escribible: es el mecanismo **copy-on-write**.",
        },
        {
          type: "code",
          lang: "text",
          code: `+------------------------------------+
| Capa escribible del contenedor     |  <- se pierde al borrar el contenedor
+------------------------------------+
| COPY . .           (12 MB)         |
| RUN npm ci         (85 MB)         |  capas de la imagen:
| COPY package*.json (40 KB)         |  solo lectura, compartidas
| node:24-alpine     (~55 MB)        |  entre contenedores e imágenes
+------------------------------------+`,
          caption: "Diez contenedores de la misma imagen comparten sus capas de solo lectura en disco.",
        },
        {
          type: "p",
          text: "Las capas se identifican por el hash SHA-256 de su contenido, así que dos imágenes que parten de `node:24-alpine` comparten esas capas en disco y en el registro. Esto ahorra espacio y acelera los `pull`: solo se descarga lo que falta.",
        },
        { type: "h2", text: "El error clásico: borrar en otra capa" },
        {
          type: "p",
          text: "Como las capas son inmutables, borrar un archivo en una capa posterior solo añade un marcador de borrado (whiteout). El archivo sigue existiendo en la capa anterior y sigue ocupando espacio y viajando por la red. Peor aún: si era un secreto, cualquiera con la imagen puede extraerlo.",
        },
        {
          type: "code",
          lang: "dockerfile",
          code: `# MAL: la capa del RUN de apt sigue conteniendo la caché
RUN apt-get update && apt-get install -y curl
RUN rm -rf /var/lib/apt/lists/*

# BIEN: instalar y limpiar en la MISMA capa
RUN apt-get update \\
 && apt-get install -y --no-install-recommends curl \\
 && rm -rf /var/lib/apt/lists/*`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca copies un `.env`, una clave SSH o un token en una imagen «para borrarlo después». Queda guardado en una capa y basta un `docker save` para recuperarlo. Para secretos de build usa los secret mounts de BuildKit, que verás más adelante.",
        },
        { type: "h2", text: "Nombres, etiquetas y digests" },
        {
          type: "p",
          text: "Una referencia completa tiene la forma `registro/repositorio:etiqueta@digest`, por ejemplo `ghcr.io/acme/api:1.4.2`. Si omites el registro, Docker asume Docker Hub (`docker.io/library/` para imágenes oficiales) y si omites la etiqueta asume `latest`. La **etiqueta** es un puntero móvil: hoy apunta a una imagen y mañana a otra. El **digest** (`sha256:...`) identifica el contenido exacto y nunca cambia.",
        },
        {
          type: "code",
          lang: "bash",
          code: `docker pull python:3.13-slim
docker image ls python
docker image inspect python:3.13-slim --format '{{.RepoDigests}}'
docker history python:3.13-slim   # capas y la instrucción que generó cada una

# Fijar por digest garantiza la misma imagen siempre
docker pull python:3.13-slim@sha256:<digest>`,
        },
        {
          type: "p",
          text: "Muchas imágenes son en realidad un **índice multiplataforma**: una misma etiqueta apunta a variantes para `linux/amd64`, `linux/arm64` y otras, y el cliente descarga la que corresponde a tu máquina. Lo verás en detalle en la lección de BuildKit.",
        },
        { type: "h2", text: "Elegir la imagen base" },
        {
          type: "list",
          items: [
            "**Variantes completas** (`python:3.13`, `node:24`): basadas en Debian con herramientas de compilación. Cómodas, pero pesadas y con más CVEs.",
            "**slim** (`python:3.13-slim`): Debian mínimo. Buen equilibrio por defecto.",
            "**alpine**: muy pequeñas, pero usan musl en lugar de glibc; algunas dependencias nativas fallan o se compilan más lento.",
            "**distroless / chiseled / Chainguard**: solo el runtime, sin shell ni gestor de paquetes. Ideales como etapa final de producción.",
            "**scratch**: imagen vacía, perfecta para binarios estáticos de Go o Rust.",
          ],
        },
        {
          type: "p",
          text: "Una imagen más pequeña no es solo una cuestión estética: descarga más rápido al escalar, arranca antes y reduce la superficie de ataque, porque cada paquete que no instalas es un CVE que no tendrás que parchear.",
        },
      ],
      keyTakeaways: [
        "Una imagen es una pila de capas inmutables más configuración; el contenedor añade una capa escribible.",
        "Borrar un archivo en una capa posterior no reduce el tamaño ni elimina secretos.",
        "Las etiquetas son punteros móviles; los digests identifican contenido exacto.",
        "Elige la base más pequeña que funcione: slim, distroless o scratch según el caso.",
      ],
    },
    {
      slug: "docker-cli-ciclo-de-vida-de-contenedores",
      title: "La CLI de Docker y el ciclo de vida de un contenedor",
      summary:
        "Los comandos que usarás a diario: run, ps, logs, exec, stop y rm. Puertos, variables de entorno, políticas de reinicio y limpieza del sistema.",
      skillId: "docker",
      level: "principiante",
      minutes: 13,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Antes de escribir Dockerfiles conviene dominar la CLI. Casi todo tu trabajo diario con contenedores se reduce a una decena de comandos, y conocer bien sus opciones te ahorra horas de depuración. Docker organiza la CLI por objetos: `docker container`, `docker image`, `docker volume`, `docker network`, aunque los atajos clásicos como `docker run` o `docker ps` siguen funcionando.",
        },
        { type: "h2", text: "Estados de un contenedor" },
        {
          type: "p",
          text: "Un contenedor pasa por los estados **created**, **running**, **paused**, **exited** y finalmente se elimina. Un punto clave: el contenedor vive mientras viva su proceso principal (PID 1). Si ese proceso termina, el contenedor pasa a `exited`, aunque hubiera otros procesos en segundo plano. Por eso un contenedor que ejecuta un script que lanza un demonio y termina «se apaga solo».",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Ejecutar en segundo plano, con nombre, puerto y variables de entorno
docker run -d --name api \\
  -p 127.0.0.1:8080:3000 \\
  -e NODE_ENV=production \\
  --restart unless-stopped \\
  ghcr.io/acme/api:1.4.2

docker ps                      # contenedores en ejecución (-a incluye los detenidos)
docker logs -f --tail 100 api  # seguir los logs (stdout/stderr del PID 1)
docker exec -it api sh         # abrir una shell dentro del contenedor
docker stop api                # SIGTERM, y SIGKILL tras 10 s de gracia
docker start api
docker rm -f api               # detener y eliminar

# Contenedor efímero para una tarea puntual
docker run --rm -it -v "$PWD":/work -w /work python:3.13-slim python script.py`,
        },
        { type: "h2", text: "Opciones que debes conocer" },
        {
          type: "list",
          items: [
            "`-d`: modo detached; `-it`: terminal interactiva.",
            "`--rm`: elimina el contenedor al terminar; ideal para tareas puntuales.",
            "`-p HOST:CONTENEDOR`: publica un puerto. Sin IP explícita escucha en todas las interfaces (`0.0.0.0`).",
            "`-e` y `--env-file`: variables de entorno.",
            "`--restart`: `no`, `on-failure`, `always` o `unless-stopped`.",
            "`--name`: nombre legible; sin él Docker genera uno aleatorio.",
            "`--entrypoint` y argumentos finales: sobrescriben el ENTRYPOINT y el CMD de la imagen.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Publicar con `-p 5432:5432` expone tu base de datos en todas las interfaces de red del host. En Linux, Docker inserta reglas de iptables que pueden saltarse firewalls como ufw. Si solo la necesitas en local, usa `-p 127.0.0.1:5432:5432`.",
        },
        { type: "h2", text: "Señales y apagado ordenado" },
        {
          type: "p",
          text: "`docker stop` envía **SIGTERM** al PID 1 y, si no termina en el periodo de gracia (10 s por defecto, configurable con `-t`), envía **SIGKILL**. Si tu aplicación no maneja SIGTERM, perderás peticiones en vuelo en cada despliegue. Además, el PID 1 tiene un comportamiento especial en Linux: no recibe las acciones por defecto de las señales y debe recoger procesos zombis. Si tu aplicación no está preparada, añade `--init` para que Docker inserte un init mínimo (tini) como PID 1.",
        },
        {
          type: "p",
          text: "Las políticas de reinicio merecen un comentario. `always` reinicia el contenedor incluso después de que lo detengas manualmente, en cuanto se reinicie el demonio; `unless-stopped` respeta tu `docker stop`; `on-failure:5` solo reinicia si el código de salida es distinto de cero, hasta cinco veces. Para servicios en un servidor único, `unless-stopped` suele ser la opción más sensata.",
        },
        {
          type: "p",
          text: "El código de salida también cuenta una historia. `docker ps -a` lo muestra: 0 significa éxito, 1 suele ser un error de la aplicación, **137** (128 + 9) indica que el proceso recibió SIGKILL —a menudo por falta de memoria— y **143** (128 + 15) que terminó por SIGTERM.",
        },
        { type: "h2", text: "Inspección y limpieza" },
        {
          type: "code",
          lang: "bash",
          code: `docker inspect api --format '{{.State.Status}} {{.State.ExitCode}}'
docker stats --no-stream   # CPU, memoria y red por contenedor
docker system df           # cuánto espacio usan imágenes, contenedores, volúmenes y caché
docker image prune         # imágenes colgantes (sin etiqueta)
docker system prune        # contenedores detenidos, redes sin uso, imágenes colgantes y caché
# docker system prune -a --volumes borra TODO lo no usado, volúmenes incluidos: cuidado`,
        },
        {
          type: "p",
          text: "Un buen hábito es tratar los contenedores como **ganado y no como mascotas**: no los «arreglas» con `docker exec` y los dejas así, sino que corriges la imagen o la configuración y los recreas. Lo que hagas a mano dentro de un contenedor desaparece al recrearlo, y eso es una ventaja, no un problema.",
        },
      ],
      keyTakeaways: [
        "El contenedor vive mientras vive su PID 1.",
        "`docker stop` envía SIGTERM y luego SIGKILL: tu app debe manejar SIGTERM.",
        "Publica puertos en 127.0.0.1 si no necesitas exponerlos a la red.",
        "El código de salida 137 suele indicar un SIGKILL, frecuentemente por OOM.",
        "Recrea contenedores en lugar de modificarlos a mano.",
      ],
    },
    {
      slug: "docker-dockerfile-instrucciones-esenciales",
      title: "Dockerfile: instrucciones esenciales y buenas prácticas",
      summary:
        "FROM, RUN, COPY, WORKDIR, ENV, ARG, USER, EXPOSE, CMD y ENTRYPOINT explicados con ejemplos, forma exec frente a shell y el archivo .dockerignore.",
      skillId: "docker",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Un Dockerfile es una receta declarativa: cada instrucción transforma el estado de la imagen y muchas generan una capa nueva. Escribirlo bien determina el tamaño de la imagen, la velocidad de tus builds y su seguridad. Empecemos por un ejemplo realista para una API en Python y después analizamos cada instrucción.",
        },
        {
          type: "code",
          lang: "dockerfile",
          code: `FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1 \\
    PYTHONUNBUFFERED=1

WORKDIR /app

# Primero las dependencias: cambian poco y se cachean
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Después el código, que cambia en cada commit
COPY . .

RUN useradd --create-home --uid 10001 appuser
USER appuser

EXPOSE 8000
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "app:create_app()"]`,
          caption: "Un Dockerfile sencillo pero correcto para producción.",
        },
        { type: "h2", text: "Las instrucciones una a una" },
        {
          type: "list",
          items: [
            "`FROM`: imagen base. Fija siempre la versión (`python:3.13-slim`), nunca `latest`.",
            "`WORKDIR`: directorio de trabajo; lo crea si no existe. Evita `RUN cd ...`, que no persiste entre instrucciones.",
            "`COPY origen destino`: copia archivos del contexto de build. Admite `--chown` y `--chmod`.",
            "`ADD`: como COPY, pero además descomprime tar locales y descarga URLs. Úsalo solo cuando necesites eso; COPY es más predecible.",
            "`RUN`: ejecuta un comando en build y guarda el resultado como capa.",
            "`ENV`: variable disponible en build y en ejecución. `ARG`: variable solo de build, se pasa con `--build-arg`.",
            "`USER`: usuario con el que corren las instrucciones siguientes y el contenedor.",
            "`EXPOSE`: documenta el puerto; **no lo publica**. Publicar es cosa de `-p`.",
            "`CMD` y `ENTRYPOINT`: definen qué se ejecuta al arrancar el contenedor.",
            "`HEALTHCHECK`, `LABEL`, `STOPSIGNAL`, `VOLUME`: metadatos y comportamiento adicional.",
          ],
        },
        { type: "h2", text: "Forma exec frente a forma shell" },
        {
          type: "p",
          text: "`CMD [\"node\", \"server.js\"]` es la **forma exec**: Docker ejecuta el binario directamente y tu proceso es el PID 1, así recibe SIGTERM al detener el contenedor. `CMD node server.js` es la **forma shell**: Docker ejecuta `/bin/sh -c \"node server.js\"`, el PID 1 es la shell y, en muchas imágenes, la shell no reenvía señales. Resultado: el contenedor tarda 10 segundos en pararse y termina con SIGKILL. Usa la forma exec salvo que necesites expansión de variables de shell.",
        },
        {
          type: "p",
          text: "Sobre `ARG` y `ENV` hay un matiz de alcance que sorprende a muchos: un `ARG` declarado antes del primer `FROM` solo sirve para parametrizar ese `FROM` (por ejemplo, `ARG PYTHON_VERSION=3.13` y `FROM python:\${PYTHON_VERSION}-slim`). Si lo necesitas dentro de la etapa, vuelve a declararlo después del `FROM`. Y recuerda que ninguno de los dos sirve para secretos: ambos quedan registrados en el historial de la imagen.",
        },
        { type: "h2", text: "CMD y ENTRYPOINT juntos" },
        {
          type: "p",
          text: "`ENTRYPOINT` define el ejecutable fijo y `CMD` los argumentos por defecto, que el usuario puede sobrescribir al final de `docker run`. Es un patrón muy útil para herramientas de línea de comandos:",
        },
        {
          type: "code",
          lang: "dockerfile",
          code: `ENTRYPOINT ["python", "-m", "migrador"]
CMD ["--help"]
# docker run migrador:1.0              -> python -m migrador --help
# docker run migrador:1.0 up --dry-run -> python -m migrador up --dry-run`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Si usas un script de entrada (`docker-entrypoint.sh`) para preparar algo antes de arrancar, termina con `exec \"$@\"`. Así el proceso final reemplaza a la shell, se convierte en PID 1 y recibe las señales correctamente.",
        },
        { type: "h2", text: "El contexto de build y .dockerignore" },
        {
          type: "p",
          text: "Al ejecutar `docker build .`, el punto es el **contexto**: todo lo que COPY puede ver. Sin un `.dockerignore`, enviarás `node_modules`, `.git`, artefactos locales e incluso archivos `.env` con secretos. Además, cualquier cambio en esos archivos invalida la caché de `COPY . .`.",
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
coverage
Dockerfile
compose*.yaml`,
        },
        { type: "h2", text: "Buenas prácticas resumidas" },
        {
          type: "list",
          ordered: true,
          items: [
            "Fija la versión de la imagen base y, en entornos estrictos, su digest.",
            "Ordena las instrucciones de lo que menos cambia a lo que más cambia.",
            "Agrupa en un mismo RUN la instalación y la limpieza de cachés de paquetes.",
            "Usa `--no-install-recommends` en apt y `--no-cache-dir` en pip.",
            "Corre como un usuario sin privilegios con `USER`.",
            "Usa la forma exec en CMD y ENTRYPOINT.",
            "Mantén un `.dockerignore` estricto.",
          ],
        },
        {
          type: "p",
          text: "Herramientas como `hadolint` analizan tu Dockerfile y señalan muchos de estos problemas automáticamente; integrarlo en CI cuesta minutos y evita discusiones en cada revisión de código.",
        },
      ],
      keyTakeaways: [
        "Cada instrucción transforma la imagen; ordénalas de menos a más volátil.",
        "Usa la forma exec en CMD/ENTRYPOINT para que tu proceso sea PID 1 y reciba señales.",
        "EXPOSE solo documenta; publicar puertos se hace en tiempo de ejecución.",
        "Un `.dockerignore` estricto acelera el build y evita filtrar secretos.",
      ],
    },

    // ───────────────────────────── INTERMEDIO ─────────────────────────────
    {
      slug: "docker-cache-de-build-y-multi-stage",
      title: "Caché de build y builds multi-stage",
      summary:
        "Cómo funciona la caché de capas, por qué el orden importa y cómo los builds multi-stage producen imágenes de producción pequeñas y limpias.",
      skillId: "docker",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un build que tarda seis minutos en cada commit se convierte en un impuesto diario para todo el equipo. La caché de capas, bien aprovechada, lo reduce a segundos. Y los builds multi-stage resuelven el otro gran problema: no llevar compiladores, cabeceras y dependencias de desarrollo a producción.",
        },
        { type: "h2", text: "Cómo decide Docker si reutiliza una capa" },
        {
          type: "p",
          text: "BuildKit recorre las instrucciones en orden. Para cada una calcula una clave de caché: para `RUN`, el texto del comando y la capa padre; para `COPY` y `ADD`, además, el contenido (checksum) de los archivos copiados. Si la clave coincide con una capa existente, la reutiliza. En cuanto una instrucción cambia, **esa y todas las siguientes** se reconstruyen. De ahí la regla de oro: lo estable arriba, lo volátil abajo.",
        },
        {
          type: "code",
          lang: "dockerfile",
          code: `# MAL: cualquier cambio en el código reinstala TODAS las dependencias
COPY . .
RUN npm ci

# BIEN: npm ci solo se repite cuando cambian package.json o el lockfile
COPY package.json package-lock.json ./
RUN npm ci
COPY . .`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "La caché de `RUN` se basa en el texto del comando, no en lo que descarga. `RUN apt-get update` cacheado puede dejarte con índices de paquetes de hace meses. Por eso `update` e `install` van siempre en el mismo RUN, y en CI conviene reconstruir periódicamente sin caché (`--no-cache` o `--pull`) para recoger parches de seguridad.",
        },
        { type: "h2", text: "Builds multi-stage" },
        {
          type: "p",
          text: "Un Dockerfile puede tener varios `FROM`. Cada uno inicia una **etapa** nueva, que puedes nombrar con `AS`. Las etapas posteriores copian artefactos de las anteriores con `COPY --from=nombre`. Solo la última etapa (o la que indiques con `--target`) forma la imagen final; todo lo demás se descarta.",
        },
        {
          type: "code",
          lang: "dockerfile",
          code: `# Etapa 1: dependencias y compilación
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

# Etapa 2: imagen final mínima
FROM node:24-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]`,
          caption: "TypeScript, devDependencies y el código fuente se quedan en la etapa de build.",
        },
        {
          type: "p",
          text: "Para lenguajes compilados el ahorro es aún mayor. Un servicio en Go puede compilarse en `golang:1.25` (cerca de 800 MB) y copiarse a `gcr.io/distroless/static-debian12` o incluso a `scratch`, quedando en 10–20 MB.",
        },
        {
          type: "code",
          lang: "dockerfile",
          code: `FROM golang:1.25 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/api ./cmd/api

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /out/api /api
USER nonroot:nonroot
ENTRYPOINT ["/api"]`,
        },
        { type: "h2", text: "Etapas como herramientas" },
        {
          type: "list",
          items: [
            "**Etapa de tests**: `docker build --target test .` ejecuta los tests en CI con las mismas dependencias que producción.",
            "**Etapa de desarrollo**: una etapa `dev` con herramientas de recarga en caliente que Compose usa con `target: dev`.",
            "**Etapas paralelas**: BuildKit construye en paralelo las etapas que no dependen entre sí, por ejemplo frontend y backend.",
            "**Copiar desde imágenes externas**: `COPY --from=ghcr.io/astral-sh/uv:0.8 /uv /bin/uv` trae un binario sin instalarlo.",
          ],
        },
        { type: "h2", text: "Caché en CI" },
        {
          type: "p",
          text: "En CI cada ejecución suele empezar con una máquina limpia, sin caché local. BuildKit puede exportar e importar la caché a un registro o al almacenamiento del proveedor de CI con `--cache-to` y `--cache-from`. El modo `mode=max` guarda también las capas de etapas intermedias, que es justo lo que te interesa con multi-stage.",
        },
        {
          type: "code",
          lang: "bash",
          code: `docker buildx build \\
  --cache-from type=registry,ref=ghcr.io/acme/api:buildcache \\
  --cache-to type=registry,ref=ghcr.io/acme/api:buildcache,mode=max \\
  -t ghcr.io/acme/api:1.4.2 --push .`,
        },
        {
          type: "p",
          text: "Mide antes de optimizar: `docker build --progress=plain` muestra qué pasos se reutilizan (`CACHED`) y cuánto tarda cada uno. Normalmente el primer cuello de botella es la instalación de dependencias, y basta con reordenar dos líneas para eliminarlo.",
        },
        {
          type: "p",
          text: "Por último, ten presente que la caché es local al builder. Si trabajas con varios builders de buildx o con builders remotos, cada uno tiene su propia caché, y `docker builder prune` la vacía cuando el disco se llena. Tratar la caché como algo que puede desaparecer en cualquier momento te obliga a que el build sea correcto sin ella, que es exactamente lo que quieres.",
        },
      ],
      keyTakeaways: [
        "Un cambio invalida la caché de esa instrucción y de todas las posteriores.",
        "Copia los manifiestos de dependencias e instálalas antes de copiar el código.",
        "Multi-stage separa build y runtime: la imagen final solo lleva lo necesario.",
        "En CI exporta la caché a un registro con `--cache-to` y `mode=max`.",
      ],
    },
    {
      slug: "docker-volumenes-y-bind-mounts",
      title: "Persistencia: volúmenes, bind mounts y tmpfs",
      summary:
        "Por qué los datos de un contenedor son efímeros y cómo persistirlos con volúmenes, montar código con bind mounts y usar tmpfs para datos temporales.",
      skillId: "docker",
      level: "intermedio",
      minutes: 14,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La capa escribible de un contenedor desaparece cuando lo eliminas. Es exactamente lo que quieres para el código y la configuración, pero no para los datos de tu base de datos. Docker ofrece tres formas de montar almacenamiento: **volúmenes**, **bind mounts** y **tmpfs**. Elegir bien evita pérdidas de datos y problemas de permisos y rendimiento.",
        },
        { type: "h2", text: "Volúmenes con nombre" },
        {
          type: "p",
          text: "Un volumen es almacenamiento gestionado por Docker (en Linux, bajo `/var/lib/docker/volumes`). Sobrevive a la eliminación del contenedor, se puede compartir entre contenedores y funciona igual en cualquier sistema operativo. Es la opción recomendada para datos de aplicaciones: bases de datos, colas, archivos subidos por usuarios.",
        },
        {
          type: "code",
          lang: "bash",
          code: `docker volume create pgdata
docker run -d --name db \\
  -e POSTGRES_PASSWORD_FILE=/run/secrets/pg \\
  --mount type=volume,src=pgdata,dst=/var/lib/postgresql/data \\
  postgres:17

docker rm -f db                   # el contenedor desaparece...
docker volume ls                  # ...pero pgdata sigue ahí
docker run --rm -v pgdata:/data:ro -v "$PWD":/backup alpine \\
  tar czf /backup/pgdata.tgz -C /data .   # copia de seguridad del volumen`,
        },
        {
          type: "p",
          text: "Un detalle útil: si montas un volumen **vacío** sobre un directorio de la imagen que ya tiene archivos, Docker copia ese contenido inicial al volumen. Con bind mounts no ocurre: el directorio del host oculta lo que hubiera en la imagen.",
        },
        {
          type: "p",
          text: "Los volúmenes admiten además **drivers**: el driver `local` puede montar recursos NFS o CIFS, y existen plugins para almacenamiento en red de distintos proveedores. Así puedes mover un contenedor de host sin perder sus datos, aunque a costa de latencia y de nuevos modos de fallo que conviene probar.",
        },
        { type: "h2", text: "Bind mounts" },
        {
          type: "p",
          text: "Un bind mount expone una ruta concreta del host dentro del contenedor. Es perfecto para desarrollo —editas el código en tu editor y el contenedor lo ve al instante— y para inyectar archivos de configuración. Su inconveniente es que acopla el contenedor a la estructura de directorios del host y hereda sus UIDs y permisos.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Código en caliente para desarrollo
docker run --rm -it -p 5173:5173 \\
  --mount type=bind,src="$PWD",dst=/app \\
  -w /app node:24-alpine npm run dev

# Configuración en solo lectura
docker run -d --mount type=bind,src="$PWD/nginx.conf",dst=/etc/nginx/nginx.conf,readonly nginx:1.27-alpine`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Montar `/var/run/docker.sock` dentro de un contenedor le da control total del demonio Docker y, en la práctica, root en el host. Evítalo salvo en herramientas de confianza, y nunca en contenedores expuestos a Internet.",
        },
        { type: "h2", text: "tmpfs" },
        {
          type: "p",
          text: "Un montaje `tmpfs` vive en memoria y desaparece al detener el contenedor. Es ideal para archivos temporales, sockets o cachés que no deben tocar el disco, y es el complemento natural de un sistema de ficheros raíz de solo lectura: `docker run --read-only --tmpfs /tmp:size=64m ...`.",
        },
        { type: "h2", text: "-v frente a --mount" },
        {
          type: "p",
          text: "La sintaxis corta `-v origen:destino:opciones` es cómoda, pero ambigua: si el origen es una ruta crea un bind mount y si es un nombre crea un volumen. Además, con `-v`, si la ruta del host no existe Docker la crea como directorio (propiedad de root), lo que produce errores confusos cuando esperabas un archivo. `--mount` es más explícito y falla si la ruta no existe. En scripts y documentación, prefiere `--mount`.",
        },
        { type: "h2", text: "Permisos y UIDs" },
        {
          type: "list",
          items: [
            "Dentro y fuera del contenedor los permisos se evalúan por UID numérico, no por nombre de usuario.",
            "Si el contenedor corre como UID 10001 y el directorio del host pertenece a tu UID 1000, no podrá escribir.",
            "Soluciones: ejecutar con `--user \"$(id -u):$(id -g)\"` en desarrollo, preparar el directorio con el UID correcto o usar volúmenes con nombre, que se inicializan con los permisos de la imagen.",
            "En SELinux (Fedora, RHEL) puede hacer falta el sufijo `:z` o `:Z` en bind mounts para reetiquetar el contenido.",
          ],
        },
        {
          type: "p",
          text: "Regla práctica: volúmenes para datos que importan, bind mounts para desarrollo y configuración, tmpfs para lo efímero. Y recuerda que un volumen no es una estrategia de backup: si el disco del host muere, el volumen muere con él.",
        },
      ],
      keyTakeaways: [
        "La capa escribible del contenedor es efímera: los datos importantes van en volúmenes.",
        "Los bind mounts son ideales para desarrollo y configuración, pero acoplan al host.",
        "tmpfs ofrece almacenamiento temporal en memoria, ideal con `--read-only`.",
        "Prefiere `--mount` a `-v`: es explícito y falla si la ruta no existe.",
      ],
    },
    {
      slug: "docker-redes-entre-contenedores",
      title: "Redes en Docker: bridge, DNS interno y publicación de puertos",
      summary:
        "Cómo se comunican los contenedores: redes bridge definidas por el usuario, DNS por nombre de servicio, host, none y publicación segura de puertos.",
      skillId: "docker",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Cada contenedor tiene su propio namespace de red: sus interfaces, su `localhost` y sus puertos. Para que hablen entre sí o con el exterior, Docker los conecta mediante **drivers de red**. La mayoría de los problemas de «no conecta» se explican entendiendo tres ideas: qué red usa cada contenedor, cómo se resuelven los nombres y qué significa realmente publicar un puerto.",
        },
        { type: "h2", text: "Drivers de red" },
        {
          type: "list",
          items: [
            "**bridge**: el driver por defecto. Crea un switch virtual en el host; los contenedores reciben una IP privada y salen a Internet con NAT.",
            "**host**: el contenedor comparte la red del host, sin aislamiento ni NAT. Útil para máximo rendimiento de red, pero los puertos chocan con los del host.",
            "**none**: sin red, solo loopback. Para tareas que no deben tener conectividad.",
            "**overlay**: red que abarca varios hosts (Swarm).",
            "**macvlan / ipvlan**: el contenedor aparece como un equipo más de la red física.",
          ],
        },
        { type: "h2", text: "La red bridge por defecto frente a las definidas por el usuario" },
        {
          type: "p",
          text: "Los contenedores que arrancas sin `--network` van a la red `bridge` por defecto, donde **no hay resolución DNS por nombre**: solo se ven por IP, que cambia en cada reinicio. En una red bridge **definida por el usuario**, Docker ejecuta un servidor DNS embebido (en `127.0.0.11`) que resuelve el nombre de cada contenedor y sus alias. Además, solo los contenedores conectados a esa red pueden hablar entre sí, lo que te da aislamiento por diseño.",
        },
        {
          type: "code",
          lang: "bash",
          code: `docker network create backend

docker run -d --name db --network backend \\
  -e POSTGRES_PASSWORD=dev postgres:17
docker run -d --name api --network backend \\
  -e DATABASE_URL=postgres://postgres:dev@db:5432/postgres \\
  -p 127.0.0.1:8080:3000 ghcr.io/acme/api:1.4.2

# Resolver nombres desde dentro de la red
docker run --rm --network backend busybox nslookup db

# Un contenedor puede estar en varias redes
docker network connect frontend api
docker network inspect backend`,
          caption: "La API encuentra a la base de datos por su nombre, `db`, gracias al DNS embebido.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Dentro de un contenedor, `localhost` es el propio contenedor, no tu máquina. Para alcanzar un servicio del host usa `host.docker.internal` (disponible en Docker Desktop; en Linux añade `--add-host=host.docker.internal:host-gateway`).",
        },
        { type: "h2", text: "Publicar puertos" },
        {
          type: "p",
          text: "Los contenedores de una misma red se comunican por el **puerto interno** del contenedor sin publicar nada. Publicar (`-p 8080:3000`) solo sirve para que llegue tráfico **desde fuera** de Docker: el host crea reglas de NAT que redirigen su puerto 8080 al 3000 del contenedor. Por eso tu base de datos casi nunca necesita `-p` en producción: solo la API debe alcanzarla, y lo hace por la red interna.",
        },
        {
          type: "list",
          items: [
            "`-p 8080:3000`: escucha en todas las interfaces del host. Expuesto a la red.",
            "`-p 127.0.0.1:8080:3000`: solo accesible desde el propio host.",
            "`-p 3000`: Docker elige un puerto libre del host; consúltalo con `docker port`.",
            "`-P`: publica todos los puertos declarados con EXPOSE en puertos aleatorios.",
          ],
        },
        { type: "h2", text: "Redes internas y aislamiento" },
        {
          type: "p",
          text: "`docker network create --internal datos` crea una red sin salida a Internet: los contenedores conectados solo hablan entre sí. Es un patrón excelente para bases de datos y servicios internos. Combínalo con una red pública para el proxy o la API, conectando a ambas solo los contenedores que hacen de puente.",
        },
        { type: "h2", text: "Depurar problemas de red" },
        {
          type: "code",
          lang: "bash",
          code: `# Entra en el namespace de red de un contenedor con herramientas completas
docker run --rm -it --network container:api nicolaka/netshoot

# Dentro de netshoot:
dig db                 # ¿resuelve el nombre?
nc -zv db 5432         # ¿el puerto acepta conexiones?
ss -ltnp               # ¿en qué puertos escucha la API?
curl -v localhost:3000/health`,
        },
        {
          type: "p",
          text: "Un error muy frecuente: la aplicación escucha en `127.0.0.1` dentro del contenedor. Así solo acepta conexiones desde su propio namespace y el puerto publicado nunca responde. Las aplicaciones en contenedores deben escuchar en `0.0.0.0` (o `::`), y el aislamiento lo das con las redes y la publicación de puertos, no con la dirección de escucha.",
        },
      ],
      keyTakeaways: [
        "Usa redes bridge definidas por el usuario: traen DNS por nombre y aislamiento.",
        "Los contenedores de una red se hablan por el puerto interno; publicar es para tráfico externo.",
        "Publica en 127.0.0.1 o no publiques servicios internos como bases de datos.",
        "Dentro del contenedor, la app debe escuchar en 0.0.0.0, no en 127.0.0.1.",
      ],
    },
    {
      slug: "docker-compose-aplicaciones-multicontenedor",
      title: "Docker Compose: aplicaciones multicontenedor",
      summary:
        "Define servicios, redes, volúmenes, healthchecks y dependencias en un archivo compose.yaml. Perfiles, overrides, variables y watch para desarrollo.",
      skillId: "docker",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Arrancar una API, una base de datos, una caché y un worker con comandos `docker run` sueltos es frágil y difícil de compartir. **Docker Compose** describe toda la aplicación en un archivo YAML declarativo y la levanta con un solo comando. Hoy se usa como plugin de la CLI (`docker compose`, con espacio) y sigue la Compose Specification: el antiguo campo `version:` ya es obsoleto y se ignora.",
        },
        { type: "h2", text: "Un compose.yaml realista" },
        {
          type: "code",
          lang: "yaml",
          code: `services:
  api:
    build:
      context: .
      target: runtime
    image: ghcr.io/acme/api:dev
    ports:
      - "127.0.0.1:8080:3000"
    environment:
      DATABASE_URL: postgres://app:\${POSTGRES_PASSWORD}@db:5432/app
      REDIS_URL: redis://cache:6379
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_started
    restart: unless-stopped

  db:
    image: postgres:17
    environment:
      POSTGRES_USER: app
      POSTGRES_DB: app
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD:?define POSTGRES_PASSWORD en .env}
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d app"]
      interval: 5s
      timeout: 3s
      retries: 10

  cache:
    image: redis:7.4-alpine

volumes:
  pgdata:`,
          caption: "La base de datos no publica puertos: la API la alcanza por la red interna del proyecto.",
        },
        { type: "h2", text: "Lo que Compose hace por ti" },
        {
          type: "list",
          items: [
            "Crea una red por proyecto (`<proyecto>_default`) y cada servicio es resoluble por su nombre: `db`, `cache`.",
            "Crea los volúmenes con nombre declarados en `volumes:` y los conserva entre `up` y `down`.",
            "Construye imágenes con `build:` y las etiqueta con `image:` si lo indicas.",
            "Interpola variables desde el entorno y desde un archivo `.env` junto al compose.",
            "Recrea solo los servicios cuya configuración cambió al repetir `docker compose up -d`.",
          ],
        },
        { type: "h2", text: "depends_on no espera a que el servicio esté listo" },
        {
          type: "p",
          text: "Con la forma corta (`depends_on: [db]`), Compose solo garantiza el **orden de arranque**: la base de datos se inicia antes, pero puede tardar varios segundos en aceptar conexiones y tu API fallará al arrancar. La forma larga con `condition: service_healthy` espera a que el `healthcheck` del servicio pase. Aun así, tu aplicación debe reintentar conexiones: en producción las dependencias también se reinician.",
        },
        {
          type: "p",
          text: "Las variables tienen un orden de precedencia: lo que exportas en tu shell gana sobre el archivo `.env`, que solo sirve para **interpolar** el compose (las expresiones `\${VAR}`), no para inyectar variables en los contenedores. Para eso usa `environment:` o `env_file:`. La sintaxis `\${VAR:?mensaje}` hace que Compose falle con un error claro si la variable falta, y `\${VAR:-valor}` define un valor por defecto.",
        },
        {
          type: "p",
          text: "Para credenciales, Compose ofrece la sección `secrets:` de nivel superior: declaras `db_password: { file: ./secrets/db_password.txt }` y el servicio que la lista la recibe montada como archivo en `/run/secrets/db_password`. Muchas imágenes oficiales, como la de Postgres, aceptan variables `*_FILE` para leer el valor desde ese archivo y así no aparece en `docker inspect`.",
        },
        { type: "h2", text: "Comandos del día a día" },
        {
          type: "code",
          lang: "bash",
          code: `docker compose up -d --build     # construir y levantar en segundo plano
docker compose ps
docker compose logs -f api
docker compose exec db psql -U app
docker compose run --rm api npm run migrate   # tarea puntual
docker compose down              # elimina contenedores y redes (conserva volúmenes)
docker compose down -v           # ...y también los volúmenes: borra los datos
docker compose config            # muestra el archivo final con variables resueltas`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "`docker compose config` es tu mejor herramienta de depuración: muestra el resultado después de interpolar variables y fusionar overrides. Si algo no se comporta como esperas, mira primero ahí.",
        },
        { type: "h2", text: "Overrides, perfiles y watch" },
        {
          type: "p",
          text: "Compose fusiona automáticamente `compose.yaml` con `compose.override.yaml` si existe; es el lugar ideal para ajustes de desarrollo como bind mounts o puertos de depuración. Para otros entornos, combina archivos con `-f compose.yaml -f compose.prod.yaml`. Los **perfiles** (`profiles: [\"tools\"]`) marcan servicios opcionales, como un panel de administración, que solo arrancan con `--profile tools`.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `services:
  api:
    build:
      context: .
      target: dev
    develop:
      watch:
        - action: sync
          path: ./src
          target: /app/src
        - action: rebuild
          path: package.json`,
          caption: "Con `docker compose watch`, los cambios en src se sincronizan y los de package.json reconstruyen la imagen.",
        },
        { type: "h2", text: "¿Compose en producción?" },
        {
          type: "p",
          text: "Compose es excelente para desarrollo, CI y despliegues sencillos en un único servidor. No ofrece alta disponibilidad entre máquinas, despliegues graduales ni autoescalado; para eso existen orquestadores como Kubernetes. Muchos equipos usan Compose en local y Kubernetes en producción, y mantienen ambos alineados usando las mismas imágenes y variables de entorno.",
        },
      ],
      keyTakeaways: [
        "Compose describe servicios, redes y volúmenes de forma declarativa en compose.yaml.",
        "Cada servicio es resoluble por su nombre en la red del proyecto.",
        "Usa `depends_on` con `condition: service_healthy` y un healthcheck real.",
        "`docker compose down -v` borra volúmenes: úsalo con cuidado.",
        "`docker compose config` muestra la configuración final resuelta.",
      ],
    },

    // ───────────────────────────── AVANZADO ─────────────────────────────
    {
      slug: "docker-buildkit-y-multi-arquitectura",
      title: "BuildKit a fondo: cache mounts, secretos de build y multi-arquitectura",
      summary:
        "Exprime BuildKit: cache mounts, secret mounts, heredocs, buildx y construcción de imágenes para amd64 y arm64 con un solo comando.",
      skillId: "docker",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "**BuildKit** es el motor de construcción de Docker por defecto desde Docker Engine 23. No es solo más rápido: construye etapas en paralelo, omite las que no se necesitan para el target pedido y añade capacidades que el builder clásico no tenía, como montajes de caché y de secretos en `RUN`. `docker buildx` es la interfaz que expone todo su potencial, incluidos builds multiplataforma.",
        },
        { type: "h2", text: "La línea syntax" },
        {
          type: "p",
          text: "La primera línea `# syntax=docker/dockerfile:1` indica a BuildKit qué versión del frontend de Dockerfile usar. Con ella obtienes siempre la última versión estable 1.x de la sintaxis, independientemente de la versión de Docker instalada, y aseguras que funcionen características como heredocs o `COPY --link`.",
        },
        { type: "h2", text: "Cache mounts" },
        {
          type: "p",
          text: "Un cache mount monta un directorio persistente entre builds que **no forma parte de la imagen**. Cuando cambia el lockfile, la caché de capas se invalida, pero el gestor de paquetes encuentra la mayoría de los paquetes ya descargados en su caché y la reinstalación tarda una fracción del tiempo.",
        },
        {
          type: "code",
          lang: "dockerfile",
          code: `# syntax=docker/dockerfile:1
FROM python:3.13-slim AS deps
WORKDIR /app
COPY requirements.txt .
RUN --mount=type=cache,target=/root/.cache/pip \\
    pip install -r requirements.txt

FROM golang:1.25 AS gobuild
WORKDIR /src
COPY go.mod go.sum ./
RUN --mount=type=cache,target=/go/pkg/mod go mod download
COPY . .
RUN --mount=type=cache,target=/go/pkg/mod \\
    --mount=type=cache,target=/root/.cache/go-build \\
    CGO_ENABLED=0 go build -o /out/app ./cmd/app`,
        },
        { type: "h2", text: "Secretos de build sin dejar rastro" },
        {
          type: "p",
          text: "Para instalar dependencias de un registro privado necesitas un token durante el build. Pasarlo con `ARG` o `ENV` lo deja visible en `docker history` y en los metadatos de la imagen. Un **secret mount** lo monta como archivo temporal en `/run/secrets/<id>` solo durante ese `RUN`, sin escribirlo en ninguna capa.",
        },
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

# docker buildx build --secret id=npmrc,src=$HOME/.npmrc -t api .
# También desde una variable: --secret id=npmrc,env=NPMRC`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los build args no son secretos. `ARG NPM_TOKEN` seguido de `RUN echo $NPM_TOKEN > .npmrc` deja el token en la caché, en los metadatos de la capa y, a menudo, en los logs de CI. BuildKit incluso emite una advertencia (SecretsUsedInArgOrEnv) cuando detecta nombres sospechosos.",
        },
        {
          type: "p",
          text: "Para claves SSH (por ejemplo, clonar un repositorio privado) existe `RUN --mount=type=ssh`, que reenvía tu agente SSH al build sin copiar la clave.",
        },
        { type: "h2", text: "Imágenes multi-arquitectura" },
        {
          type: "p",
          text: "Los portátiles con Apple Silicon y los servidores Graviton o Ampere son arm64, mientras que muchos clústeres siguen en amd64. Una imagen multiplataforma es un **índice** (manifest list) que apunta a una imagen por arquitectura bajo la misma etiqueta. buildx puede construirlas con emulación QEMU o, mucho más rápido, con compilación cruzada.",
        },
        {
          type: "code",
          lang: "dockerfile",
          code: `# syntax=docker/dockerfile:1
# El compilador corre en la arquitectura de la máquina de build...
FROM --platform=$BUILDPLATFORM golang:1.25 AS build
ARG TARGETOS TARGETARCH
WORKDIR /src
COPY . .
# ...y genera un binario para la arquitectura destino
RUN CGO_ENABLED=0 GOOS=$TARGETOS GOARCH=$TARGETARCH go build -o /out/app ./cmd/app

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /out/app /app
ENTRYPOINT ["/app"]`,
        },
        {
          type: "code",
          lang: "bash",
          code: `docker buildx create --name multi --use
docker buildx build --platform linux/amd64,linux/arm64 \\
  -t ghcr.io/acme/app:2.0.0 --push .
docker buildx imagetools inspect ghcr.io/acme/app:2.0.0`,
        },
        { type: "h2", text: "Otras capacidades útiles" },
        {
          type: "list",
          items: [
            "**Heredocs**: `RUN <<EOF` permite scripts de varias líneas legibles sin cadenas de `&&`.",
            "**COPY --link**: crea capas independientes de las anteriores, que se pueden reutilizar aunque cambie la base.",
            "**Attestations**: `--sbom=true` y `--provenance=mode=max` adjuntan un SBOM y la procedencia del build a la imagen.",
            "**Bake**: `docker buildx bake` define varios targets de build en un archivo HCL, YAML o JSON, útil en monorepos.",
            "**Checks**: `docker build --check` ejecuta las reglas de lint del frontend sin construir.",
          ],
        },
        {
          type: "p",
          text: "La compilación cruzada es la clave del rendimiento: emular arm64 con QEMU puede multiplicar por diez el tiempo de un build pesado. Si tu lenguaje lo permite (Go, Rust, .NET, Java con bytecode), compila en `$BUILDPLATFORM` y deja que solo la etapa final dependa de la plataforma destino.",
        },
      ],
      keyTakeaways: [
        "BuildKit es el builder por defecto y construye etapas en paralelo.",
        "Los cache mounts aceleran instalaciones sin engordar la imagen.",
        "Los secret mounts evitan que tokens queden en capas o metadatos; ARG y ENV no son secretos.",
        "buildx construye índices multiplataforma; la compilación cruzada evita la lentitud de QEMU.",
      ],
    },
    {
      slug: "docker-limites-de-recursos-y-depuracion",
      title: "Límites de recursos y depuración de contenedores",
      summary:
        "Limita memoria, CPU y procesos con cgroups, interpreta OOMKilled y el código 137, y depura contenedores incluso sin shell dentro de la imagen.",
      skillId: "docker",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Por defecto, un contenedor puede consumir toda la CPU y toda la memoria del host. En un servidor con varios servicios, una fuga de memoria en uno de ellos acaba disparando el OOM killer contra cualquier proceso, quizá tu base de datos. Los límites de recursos convierten un fallo global en un fallo local y predecible. Y cuando algo va mal, necesitas saber depurar contenedores que, a propósito, no traen herramientas.",
        },
        { type: "h2", text: "Memoria" },
        {
          type: "code",
          lang: "bash",
          code: `docker run -d --name worker \\
  --memory 512m \\
  --memory-swap 512m \\
  --cpus 1.5 \\
  --pids-limit 200 \\
  ghcr.io/acme/worker:3.1.0

docker stats worker
docker inspect worker --format '{{.State.OOMKilled}} {{.State.ExitCode}}'`,
        },
        {
          type: "p",
          text: "`--memory` es un límite duro: si el contenedor lo supera, el kernel mata un proceso del cgroup. Verás `OOMKilled: true` y código de salida **137**. Igualar `--memory-swap` a `--memory` desactiva el swap para el contenedor, lo que hace el comportamiento más predecible. `--memory-reservation` es un límite blando que el kernel aplica solo cuando hay presión de memoria en el host.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los runtimes con heap gestionado deben conocer el límite. La JVM moderna lo detecta por cgroups (ajusta con `-XX:MaxRAMPercentage=75`), Node.js 20+ adapta el heap al límite del contenedor, y Go 1.19+ respeta `GOMEMLIMIT`. Si el heap se configura por encima del límite del cgroup, el proceso morirá por OOM en lugar de recolectar basura.",
        },
        { type: "h2", text: "CPU" },
        {
          type: "p",
          text: "`--cpus 1.5` usa el planificador CFS para limitar el contenedor a 1,5 CPUs de tiempo por periodo. Si lo supera, se **estrangula** (throttling): no muere, pero se vuelve lento, con picos de latencia difíciles de diagnosticar. `--cpu-shares` (peso relativo) solo actúa cuando hay contención, y `--cpuset-cpus` fija el contenedor a núcleos concretos. Además, ten en cuenta que muchas aplicaciones dimensionan sus hilos según los núcleos que ven; el runtime puede ver todos los del host aunque el límite sea de 1,5.",
        },
        { type: "h2", text: "Procesos y otros límites" },
        {
          type: "list",
          items: [
            "`--pids-limit`: frena fork bombs y fugas de hilos.",
            "`--ulimit nofile=65536:65536`: descriptores de archivo para servidores con muchas conexiones.",
            "`--device-read-bps` y `--device-write-bps`: limitan el I/O de disco.",
            "En Compose: `deploy.resources.limits` con `memory`, `cpus` y `pids`.",
          ],
        },
        { type: "h2", text: "Un método de depuración" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Estado y código de salida**: `docker ps -a` y `docker inspect` (`State.ExitCode`, `State.OOMKilled`, `State.Error`).",
            "**Logs**: `docker logs --since 10m --timestamps`. Si están vacíos, quizá la app escribe en archivos en lugar de stdout.",
            "**Configuración efectiva**: `docker inspect` muestra variables, montajes, redes, usuario y comando realmente usados.",
            "**Eventos**: `docker events --since 30m` revela reinicios, OOMs y healthchecks fallidos.",
            "**Entrar al contenedor** con `docker exec`, o con un contenedor auxiliar si la imagen no tiene shell.",
          ],
        },
        { type: "h2", text: "Depurar imágenes sin shell" },
        {
          type: "p",
          text: "Las imágenes distroless no tienen `sh`, `ps` ni `curl`: es una ventaja de seguridad, pero `docker exec -it app sh` falla. La solución es lanzar un contenedor de herramientas que **comparta los namespaces** del contenedor objetivo. Así ves sus procesos y su red sin modificar la imagen.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Compartir PID y red del contenedor "api"
docker run --rm -it \\
  --pid container:api \\
  --network container:api \\
  nicolaka/netshoot

ps aux                       # procesos de la app
ls /proc/1/root/app          # su sistema de ficheros, vía /proc
ss -tnp                      # conexiones abiertas

# Copiar archivos sin shell
docker cp api:/app/config.json ./config.json

# Si un contenedor no arranca, sobrescribe el entrypoint (si la imagen tiene shell)
docker run --rm -it --entrypoint sh ghcr.io/acme/api:1.4.2`,
        },
        {
          type: "p",
          text: "Docker Desktop incluye además `docker debug`, que adjunta una shell con herramientas a cualquier contenedor o imagen, incluso slim. Y si el problema está en el build, `docker build --progress=plain --no-cache` muestra la salida completa de cada paso.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si un contenedor entra en un bucle de reinicios, `docker logs` del intento anterior suele contener la causa. Combínalo con `docker inspect --format '{{.RestartCount}}'` y desactiva temporalmente la política de reinicio para investigar con calma.",
        },
      ],
      keyTakeaways: [
        "Sin límites, un contenedor puede consumir todos los recursos del host.",
        "Superar `--memory` provoca OOMKilled y código 137; superar `--cpus` causa throttling.",
        "Configura el runtime (JVM, Node, Go) para que respete el límite del cgroup.",
        "Depura imágenes sin shell compartiendo namespaces con un contenedor de herramientas.",
      ],
    },

    // ───────────────────────────── EN PRODUCCIÓN ─────────────────────────────
    {
      slug: "docker-seguridad-de-contenedores",
      title: "Seguridad de contenedores: non-root, imágenes mínimas y escaneo",
      summary:
        "Endurece tus contenedores: usuario sin privilegios, imágenes mínimas, secretos, escaneo de CVEs, capabilities, filesystem de solo lectura y rootless.",
      skillId: "docker",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "La seguridad de contenedores se construye en capas: lo que metes en la imagen, cómo construyes, con qué privilegios ejecutas y qué vigilas después. Ninguna medida aislada basta, pero la combinación de unas pocas prácticas elimina la gran mayoría de los riesgos reales que se ven en incidentes.",
        },
        { type: "h2", text: "1. No ejecutes como root" },
        {
          type: "p",
          text: "Por defecto, el proceso de un contenedor corre como UID 0. Si un atacante explota tu aplicación y luego una vulnerabilidad del kernel o del runtime, ser root dentro del contenedor le acerca mucho a ser root en el host. Crea un usuario con UID fijo y alto, o usa el que trae la imagen (`node`, `nonroot` en distroless), y declara `USER` en la etapa final.",
        },
        {
          type: "code",
          lang: "dockerfile",
          code: `FROM python:3.13-slim
RUN groupadd --gid 10001 app && useradd --uid 10001 --gid app --no-create-home app
WORKDIR /app
COPY --chown=app:app . .
USER 10001:10001
CMD ["python", "-m", "servicio"]`,
        },
        { type: "h2", text: "2. Imágenes mínimas y actualizadas" },
        {
          type: "p",
          text: "Cada paquete es superficie de ataque y ruido en los informes de vulnerabilidades. Las imágenes distroless, chiseled o de Chainguard traen solo el runtime: sin shell, sin gestor de paquetes, sin `curl` para que un atacante descargue su siguiente etapa. Reconstruye con regularidad para recoger parches de la base, y automatiza las actualizaciones de etiquetas y digests con Renovate o Dependabot.",
        },
        { type: "h2", text: "3. Secretos fuera de la imagen" },
        {
          type: "list",
          items: [
            "Nunca `COPY .env` ni `ENV DB_PASSWORD=...`: quedan en capas y metadatos legibles con `docker history` o `docker inspect`.",
            "En build: `RUN --mount=type=secret`.",
            "En ejecución: secretos montados como archivos (Compose `secrets:`, Kubernetes Secrets, gestores como Vault o los de tu nube).",
            "Las variables de entorno son visibles con `docker inspect` y pueden filtrarse en logs de errores; los archivos con permisos restringidos son preferibles.",
          ],
        },
        { type: "h2", text: "4. Reducir privilegios en tiempo de ejecución" },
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
          caption: "Un contenedor que no puede escribir en su raíz, sin capabilities y sin escalar privilegios.",
        },
        {
          type: "list",
          items: [
            "`--read-only`: el sistema de ficheros raíz no admite escritura; un atacante no puede dejar binarios ni modificar código. Usa tmpfs o volúmenes donde la app necesite escribir.",
            "`--cap-drop ALL`: elimina las capabilities de Linux. Añade solo las imprescindibles con `--cap-add` (por ejemplo, `NET_BIND_SERVICE` para puertos bajos, aunque es mejor escuchar en un puerto alto).",
            "`no-new-privileges`: impide ganar privilegios mediante binarios setuid.",
            "Docker aplica por defecto un perfil seccomp que bloquea decenas de syscalls peligrosas; no lo desactives con `seccomp=unconfined`.",
            "Jamás `--privileged` ni el socket de Docker montado en servicios de aplicación.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "`--privileged` desactiva casi todas las protecciones: da todas las capabilities, acceso a los dispositivos del host y quita seccomp y AppArmor. Un proceso en un contenedor privilegiado puede montar el disco del host. Si una herramienta te lo pide, investiga qué capability concreta necesita realmente.",
        },
        { type: "h2", text: "5. Escaneo y cadena de suministro" },
        {
          type: "p",
          text: "Escanea las imágenes en CI y en el registro con herramientas como Trivy, Grype o Docker Scout. Falla el pipeline ante vulnerabilidades críticas con parche disponible, pero no persigas cada CVE sin explotabilidad real: prioriza por severidad y por si el paquete afectado se usa en ejecución. Genera un SBOM y firma tus imágenes (por ejemplo, con cosign) para que el entorno de despliegue pueda verificar que provienen de tu pipeline.",
        },
        {
          type: "code",
          lang: "bash",
          code: `trivy image --severity HIGH,CRITICAL --ignore-unfixed --exit-code 1 ghcr.io/acme/api:1.4.2
docker scout cves ghcr.io/acme/api:1.4.2
cosign sign ghcr.io/acme/api@sha256:<digest>`,
        },
        { type: "h2", text: "6. Docker rootless" },
        {
          type: "p",
          text: "En el modo **rootless**, el propio demonio Docker y los contenedores corren como un usuario sin privilegios, usando user namespaces. Aunque un atacante escape del contenedor, solo obtiene los permisos de ese usuario en el host. Tiene limitaciones (puertos bajos, algunos drivers de red y almacenamiento), pero es una defensa muy potente en servidores compartidos y máquinas de CI. Podman ofrece un modelo similar sin demonio.",
        },
        {
          type: "p",
          text: "Integra todo en el proceso: hadolint para el Dockerfile, escaneo en cada build, políticas que impidan desplegar imágenes sin firmar o que corran como root, y reconstrucciones periódicas. La seguridad que depende de que alguien se acuerde no escala.",
        },
      ],
      keyTakeaways: [
        "Declara USER con un UID sin privilegios en la imagen final.",
        "Usa imágenes mínimas y reconstruye a menudo para recoger parches.",
        "Los secretos nunca van en capas, ENV ni ARG.",
        "Ejecuta con `--read-only`, `--cap-drop ALL` y `no-new-privileges`; nunca `--privileged`.",
        "Escanea, genera SBOM y firma imágenes en CI; considera el modo rootless.",
      ],
    },
    {
      slug: "docker-registros-etiquetado-y-despliegue",
      title: "Registros, etiquetado y despliegue de imágenes",
      summary:
        "Publica imágenes en registros, diseña una estrategia de etiquetas con semver y commit SHA, despliega por digest y añade healthchecks y logging.",
      skillId: "docker",
      level: "avanzado",
      minutes: 16,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Una imagen solo es útil si llega de forma fiable al lugar donde se ejecuta. El **registro** es el punto de encuentro entre tu pipeline de CI y tus servidores o clústeres, y la estrategia de etiquetado decide si puedes responder con certeza a la pregunta más importante de un incidente: ¿qué versión exacta está corriendo ahora mismo?",
        },
        { type: "h2", text: "Registros" },
        {
          type: "list",
          items: [
            "**Docker Hub**: registro público por defecto, con límites de descargas para usuarios anónimos y gratuitos.",
            "**GitHub Container Registry** (`ghcr.io`) y **GitLab Container Registry**: integrados con tu repositorio y sus permisos.",
            "**Registros de nube**: Amazon ECR, Google Artifact Registry, Azure Container Registry. Cercanos a tu infraestructura y con autenticación vía IAM.",
            "**Autoalojados**: Harbor (con escaneo, replicación y firmas) o `registry:2` para casos simples.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `echo "$GHCR_TOKEN" | docker login ghcr.io -u mi-usuario --password-stdin
docker build -t ghcr.io/acme/api:1.4.2 .
docker tag ghcr.io/acme/api:1.4.2 ghcr.io/acme/api:1.4
docker push ghcr.io/acme/api:1.4.2
docker push ghcr.io/acme/api:1.4`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Configura un mirror o pull-through cache del registro público en tu infraestructura. Evitas los límites de descargas, aceleras los despliegues y sigues funcionando si Docker Hub tiene una incidencia.",
        },
        { type: "h2", text: "Estrategia de etiquetas" },
        {
          type: "p",
          text: "Las etiquetas son punteros mutables, así que la estrategia debe dejar claro qué etiquetas se mueven y cuáles no. Un esquema habitual combina etiquetas **inmutables** para trazabilidad con etiquetas **móviles** para conveniencia:",
        },
        {
          type: "list",
          items: [
            "`api:sha-3f9c2e1`: el commit exacto. Inmutable; ideal para despliegues automáticos.",
            "`api:1.4.2`: versión semántica de una release. Inmutable por convención (actívalo en el registro si lo permite).",
            "`api:1.4` y `api:1`: se mueven a la última versión de esa línea. Útiles para consumidores, no para producción.",
            "`api:main` o `api:latest`: el último build de una rama. Nunca para producción.",
          ],
        },
        { type: "h2", text: "Despliega por digest" },
        {
          type: "p",
          text: "Aun con etiquetas inmutables por convención, alguien puede sobrescribir una. El **digest** es la única referencia que garantiza el contenido exacto: `ghcr.io/acme/api@sha256:...`. Muchos pipelines construyen, obtienen el digest del resultado del push y lo escriben en el manifiesto de despliegue. Así, el entorno de producción no depende de que una etiqueta no se haya movido.",
        },
        {
          type: "p",
          text: "La autenticación también merece cuidado. En CI evita tokens personales de larga duración: GitHub Actions puede publicar en `ghcr.io` con el `GITHUB_TOKEN` del propio workflow, y los registros de nube aceptan identidades federadas mediante OIDC, de modo que el pipeline obtiene credenciales temporales sin guardar ninguna clave. En los servidores, usa credenciales de solo lectura limitadas a los repositorios que necesitan.",
        },
        {
          type: "code",
          lang: "bash",
          code: `docker buildx build -t ghcr.io/acme/api:sha-3f9c2e1 --push \\
  --metadata-file meta.json .
DIGEST=$(jq -r '."containerimage.digest"' meta.json)
echo "Desplegando ghcr.io/acme/api@$DIGEST"`,
        },
        { type: "h2", text: "Healthchecks, logs y configuración" },
        {
          type: "p",
          text: "Una imagen lista para producción sigue los principios de la aplicación de doce factores: configuración por entorno, logs a stdout/stderr y procesos desechables. La instrucción `HEALTHCHECK` permite a Docker y a Compose saber si el servicio está sano, no solo si el proceso existe. En Kubernetes se ignora y se usan las probes del Pod, pero en Docker y Compose es muy útil.",
        },
        {
          type: "code",
          lang: "dockerfile",
          code: `HEALTHCHECK --interval=30s --timeout=3s --start-period=20s --retries=3 \\
  CMD ["/app/healthcheck"]
LABEL org.opencontainers.image.source="https://github.com/acme/api" \\
      org.opencontainers.image.revision="3f9c2e1"`,
          caption: "Las etiquetas OCI estándar enlazan la imagen con su código fuente.",
        },
        {
          type: "p",
          text: "Configura también el driver de logs: el driver `json-file` por defecto puede llenar el disco si no limitas su tamaño (`--log-opt max-size=10m --log-opt max-file=3`) o usas el driver `local`, que rota automáticamente. En producción, envía los logs a tu sistema centralizado y no dependas de `docker logs`.",
        },
        {
          type: "p",
          text: "Planifica también el rollback. Si cada release tiene una etiqueta inmutable y conoces su digest, volver atrás es tan simple como desplegar el digest anterior; si solo usas `latest`, tendrás que reconstruir una versión antigua bajo presión y sin garantías de que sea idéntica a la que funcionaba.",
        },
        { type: "h2", text: "Un pipeline típico" },
        {
          type: "list",
          ordered: true,
          items: [
            "Lint del Dockerfile y tests dentro de una etapa de build.",
            "Build con caché remota y etiqueta `sha-<commit>`.",
            "Escaneo de vulnerabilidades y generación de SBOM.",
            "Push al registro y firma del digest.",
            "Despliegue por digest y, en releases, etiquetas semver adicionales.",
            "Política de retención en el registro para borrar imágenes antiguas sin uso.",
          ],
        },
      ],
      keyTakeaways: [
        "El registro conecta CI con producción; usa mirrors para evitar límites y caídas.",
        "Combina etiquetas inmutables (commit SHA, semver) con etiquetas móviles solo para conveniencia.",
        "Despliega por digest para garantizar el contenido exacto.",
        "Añade HEALTHCHECK, etiquetas OCI y rotación de logs a tus imágenes y servidores.",
      ],
    },
  ],
};

export default track;
