import type { Lesson } from "../../types";

/** Docker: El día a día (almacenamiento y redes) y comienzo de Construir tus imágenes (lecciones 7–12). Plan: docs/curriculum/docker.md */
const lessons: Lesson[] = [
  {
    slug: "docker-volumenes-datos-que-sobreviven",
    title: "Volúmenes: datos que sobreviven",
    summary: "Por qué los datos de un contenedor se pierden al borrarlo y cómo guardarlos en un volumen con nombre, compartirlo y hacerle una copia de seguridad.",
    skillId: "docker",
    level: "principiante",
    minutes: 7,
    module: "El día a día con contenedores",
    objective: "guardar los datos de una base de datos en un volumen y hacer una copia de seguridad de él.",
    blocks: [
      {
        type: "p",
        text: "Levantas Postgres en un contenedor, cargas datos de prueba durante una tarde y, para actualizar la versión, borras el contenedor y creas uno nuevo. La base aparece vacía. Todo el trabajo de la tarde se fue con el contenedor.",
      },
      {
        type: "p",
        text: "No es un error de Docker: es su diseño. Todo lo que un contenedor escribe va a una capa propia, temporal, que desaparece cuando lo borras. Para el código eso es una ventaja. Para los datos, un desastre.",
      },
      {
        type: "term",
        term: "Volumen",
        definition: "un espacio de almacenamiento que administra Docker, separado de cualquier contenedor. Sobrevive cuando borras el contenedor y se puede conectar a otro.",
      },
      {
        type: "term",
        term: "Montar",
        definition: "hacer que un almacenamiento aparezca como una carpeta dentro del contenedor. Lo que la app escribe en esa carpeta va a parar al almacenamiento montado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un auto de alquiler y tu equipaje. Devuelves el auto (borras el contenedor) y te dan otro, pero tus valijas (el volumen) las sacas del baúl y las pasas al auto nuevo. Lo que dejaste tirado en la guantera, en cambio, se pierde con el auto.",
      },
      { type: "h2", text: "Crear y usar un volumen" },
      {
        type: "code",
        lang: "bash",
        code: `docker volume create pgdata

docker run -d --name db \\
  -e POSTGRES_PASSWORD=dev \\
  --mount type=volume,src=pgdata,dst=/var/lib/postgresql/data \\
  postgres:17

docker rm -f db        # el contenedor desaparece...
docker volume ls       # ...pero pgdata sigue ahí`,
        caption: "Los datos de Postgres viven en el volumen, no en el contenedor.",
      },
      {
        type: "p",
        text: "`--mount` conecta el volumen `pgdata` (el origen, `src`) con la carpeta donde Postgres guarda sus datos (el destino, `dst`). Si creas otro contenedor con el mismo `--mount`, encuentra los datos tal como quedaron. Docker guarda los volúmenes en su propia zona del disco; no necesitas saber dónde.",
      },
      {
        type: "check",
        question: "Quieres actualizar Postgres de un parche a otro, por ejemplo de 17.5 a 17.6, sin perder los datos. ¿Qué haces?",
        options: [
          "Entras con `docker exec` y actualizas Postgres dentro del contenedor con el gestor de paquetes.",
          "Borras el contenedor y creas uno nuevo con la imagen nueva, montando el mismo volumen.",
          "Copias los datos al código de la app antes de borrar el contenedor.",
        ],
        answer: 1,
        explanation: "Los datos están en el volumen, no en el contenedor. Recrear con la imagen nueva y el mismo volumen es la forma normal de actualizar. Ojo: entre versiones mayores (17 a 18) Postgres pide un proceso de migración, no basta con cambiar la imagen.",
      },
      { type: "h2", text: "Un volumen no es una copia de seguridad" },
      {
        type: "p",
        text: "El volumen sobrevive al contenedor, pero vive en el mismo disco de la máquina. Si el disco falla o borras el volumen por error, los datos se van. Necesitas copias en otro lugar.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Un contenedor temporal monta el volumen (solo lectura) y tu carpeta,
# y empaqueta los datos en un archivo
docker run --rm \\
  -v pgdata:/datos:ro \\
  -v "$PWD":/backup \\
  alpine:3.22 tar czf /backup/pgdata.tgz -C /datos .`,
        caption: "Copia de seguridad de un volumen con un contenedor de usar y tirar.",
      },
      {
        type: "p",
        text: "Para bases de datos en uso, lo más seguro es usar la herramienta de la propia base, como `pg_dump` para Postgres, porque copia los datos en un estado consistente. Copiar los archivos con la base escribiendo puede dejar una copia dañada.",
      },
      {
        type: "try",
        prompt: "Crea un volumen `notas`, escribe un archivo con `docker run --rm -v notas:/d alpine:3.22 sh -c 'echo hola > /d/a.txt'` y luego léelo desde otro contenedor nuevo. ¿Qué comando usarías para leerlo?",
        answer: "`docker run --rm -v notas:/d alpine:3.22 cat /d/a.txt` muestra «hola». Dos contenedores distintos, que ya no existen, compartieron datos a través del volumen.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con los comandos de limpieza. `docker volume prune` y `docker system prune --volumes` borran los volúmenes que ningún contenedor usa en ese momento. Si tu base estaba detenida y borrada, su volumen cuenta como «sin uso».",
      },
      {
        type: "check",
        question: "¿Cuál de estas situaciones hace perder los datos de un volumen?",
        options: [
          "Borrar el contenedor que lo usaba, porque el volumen se elimina con él.",
          "Reiniciar la máquina, porque los volúmenes viven en memoria hasta que se apaga.",
          "Ejecutar `docker volume rm pgdata` o que falle el disco de la máquina.",
        ],
        answer: 2,
        explanation: "El volumen existe aparte de los contenedores y sobrevive a reinicios. Se pierde si lo borras explícitamente o si muere el disco donde vive: por eso hacen falta copias en otro lugar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los volúmenes son para datos que importan. Hay otras dos formas de montar almacenamiento: una para ver tu código en vivo mientras programas y otra para archivos temporales en memoria.",
      },
    ],
    keyTakeaways: [
      "Lo que un contenedor escribe en su propia capa se pierde al borrarlo.",
      "Un volumen con nombre guarda datos aparte y se puede montar en contenedores nuevos.",
      "Actualizar es recrear el contenedor con la imagen nueva y el mismo volumen.",
      "Un volumen no es un backup: haz copias en otro lugar, idealmente con la herramienta de la base.",
    ],
  },
  {
    slug: "docker-bind-mounts-y-tmpfs",
    title: "Bind mounts y tmpfs",
    summary: "Monta tu código para desarrollar en vivo, resuelve los problemas de permisos con UIDs y usa tmpfs para archivos temporales en memoria.",
    skillId: "docker",
    level: "principiante",
    minutes: 7,
    module: "El día a día con contenedores",
    objective: "montar tu código para desarrollar en vivo, resolver un problema de permisos y elegir entre volumen, bind mount y tmpfs.",
    blocks: [
      {
        type: "p",
        text: "Estás desarrollando un frontend dentro de un contenedor. Cada vez que cambias una línea tienes que reconstruir la imagen y reiniciar el contenedor: dos minutos por cambio. Lo que quieres es editar en tu editor y ver el cambio al instante, como si no hubiera contenedor.",
      },
      {
        type: "term",
        term: "Bind mount",
        definition: "conectar una carpeta concreta de tu computadora dentro del contenedor. Los dos ven los mismos archivos: si cambias uno afuera, cambia adentro.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un bind mount es como una ventana entre dos habitaciones: lo que pones en la mesa de tu lado se ve desde el otro, porque es la misma mesa. Un volumen, en cambio, es un depósito que Docker administra y al que no entras directamente.",
      },
      { type: "h2", text: "Desarrollar con tu código montado" },
      {
        type: "code",
        lang: "bash",
        code: `# Tu carpeta actual aparece como /app dentro del contenedor
docker run --rm -it -p 127.0.0.1:5173:5173 \\
  --mount type=bind,src="$PWD",dst=/app \\
  -w /app node:24-alpine npm run dev

# Un archivo de configuración, solo lectura
docker run -d -p 127.0.0.1:8080:80 \\
  --mount type=bind,src="$PWD/nginx.conf",dst=/etc/nginx/nginx.conf,readonly \\
  nginx:1.28-alpine`,
        caption: "Editas en tu editor; el servidor de desarrollo dentro del contenedor ve el cambio al instante.",
      },
      {
        type: "p",
        text: "`-w /app` hace que el comando corra dentro de esa carpeta. `readonly` impide que el contenedor modifique el archivo montado: buena idea para configuración. Existe una forma corta, `-v \"$PWD\":/app`, pero tiene una trampa: si la ruta de tu máquina no existe, Docker la crea como carpeta vacía en vez de avisarte. `--mount` falla con un error claro, por eso conviene preferirlo.",
      },
      {
        type: "check",
        question: "Montas con `-v ./config.yml:/app/config.yml`, pero escribiste mal el nombre del archivo. ¿Qué pasa?",
        options: [
          "Docker da un error de archivo no encontrado y no arranca el contenedor.",
          "Docker crea una carpeta vacía con ese nombre y tu app falla con un error confuso.",
          "Docker busca un archivo con un nombre parecido y lo monta automáticamente.",
        ],
        answer: 1,
        explanation: "Con `-v`, si el origen no existe, Docker lo crea como directorio. La app espera un archivo y encuentra una carpeta. Con `--mount`, Docker se niega a arrancar y te dice que la ruta no existe.",
      },
      { type: "h2", text: "El problema de los permisos" },
      {
        type: "term",
        term: "UID",
        definition: "el número que identifica a un usuario en Linux. Los permisos de los archivos se comprueban por ese número, no por el nombre del usuario.",
      },
      {
        type: "p",
        text: "Con bind mounts aparece un clásico: la app del contenedor corre con un usuario, por ejemplo UID 10001, y tu carpeta pertenece a tu usuario, UID 1000. Para Linux son personas distintas, así que el contenedor no puede escribir. O al revés: el contenedor corre como root y deja archivos que tú no puedes borrar.",
      },
      {
        type: "list",
        items: [
          "En desarrollo, corre el contenedor con tu usuario: `--user \"$(id -u):$(id -g)\"`.",
          "Para datos de la app, usa volúmenes con nombre: se preparan con los permisos de la imagen.",
          "En Fedora o RHEL, con SELinux activo, puede hacer falta agregar `:z` al montaje.",
        ],
      },
      { type: "h2", text: "tmpfs: archivos temporales en memoria" },
      {
        type: "p",
        text: "Algunas apps necesitan escribir archivos temporales que no deben guardarse nunca, como cachés o archivos de sesión. Un montaje **tmpfs** vive en la memoria y desaparece al detener el contenedor. Lo vas a usar mucho en seguridad, junto con un sistema de archivos de solo lectura: `--tmpfs /tmp:size=64m`.",
      },
      {
        type: "compare",
        caption: "Tres formas de montar almacenamiento",
        columns: ["Volumen", "Bind mount", "tmpfs"],
        rows: [
          { label: "Dónde vive", values: ["Zona de Docker en el disco", "Una carpeta tuya", "La memoria"] },
          { label: "Sobrevive al contenedor", values: ["Sí", "Sí: es tu carpeta", "No"] },
          { label: "Uso típico", values: ["Datos de bases y archivos subidos", "Código en desarrollo y configuración", "Temporales y cachés"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca montes `/var/run/docker.sock` en un contenedor de tu app. Ese archivo es el control remoto de Docker: quien lo tenga puede crear contenedores con acceso total a la máquina. En la práctica, equivale a darle el usuario administrador.",
      },
      {
        type: "check",
        question: "Un servicio guarda las fotos que suben los usuarios. ¿Qué montaje eliges en producción?",
        options: [
          "Un tmpfs, porque es más rápido y las fotos se leen muchas veces después de subirlas.",
          "Un volumen con nombre, porque los datos deben sobrevivir y no dependen de las carpetas del servidor.",
          "Ningún montaje: se guardan en la capa del contenedor, que ya persiste entre reinicios.",
        ],
        answer: 1,
        explanation: "Las fotos son datos importantes: el tmpfs se borra al detener el contenedor y la capa del contenedor, al borrarlo. Un volumen persiste y no ata el contenedor a carpetas concretas del servidor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes dónde guardar cada cosa. Falta que tus contenedores se hablen entre sí: que la API encuentre a la base de datos sin que tengas que saber direcciones IP.",
      },
    ],
    keyTakeaways: [
      "Un bind mount comparte una carpeta tuya con el contenedor: ideal para desarrollar y para configuración.",
      "Prefiere `--mount` a `-v`: falla si la ruta no existe en lugar de crear una carpeta vacía.",
      "Los permisos se comprueban por UID: si no coinciden, el contenedor no puede escribir.",
      "Volúmenes para datos, bind mounts para desarrollo, tmpfs para lo temporal.",
    ],
  },
  {
    slug: "docker-redes-entre-contenedores",
    title: "Redes: cómo se hablan los contenedores",
    summary: "Crea una red propia para que tus contenedores se encuentren por nombre, entiende qué es localhost dentro de un contenedor y aísla servicios internos.",
    skillId: "docker",
    level: "principiante",
    minutes: 8,
    module: "El día a día con contenedores",
    objective: "conectar dos contenedores por nombre en una red propia y explicar qué significa `localhost` dentro de un contenedor.",
    blocks: [
      {
        type: "p",
        text: "Tu API corre en un contenedor y Postgres en otro. En la configuración de la API pones `localhost:5432`, como siempre. La API no conecta. Pruebas con la IP del contenedor de la base y funciona, hasta que reinicias y la IP cambia. Hay una forma mucho mejor.",
      },
      {
        type: "p",
        text: "Primero, por qué falla `localhost`: cada contenedor tiene su propia red, con su propio localhost. Para la API, `localhost` es la propia API, no tu máquina ni la base de datos. Por eso no encuentra nada en el puerto 5432.",
      },
      {
        type: "term",
        term: "Red de Docker",
        definition: "una red virtual dentro de tu máquina a la que conectas contenedores. Los que están en la misma red pueden hablarse; los demás, no.",
      },
      {
        type: "term",
        term: "DNS",
        definition: "el servicio que traduce nombres en direcciones, como la agenda del teléfono: buscas «db» y te da su número actual.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una red propia de Docker es como el grupo de chat de un equipo: los que están en el grupo se encuentran por su nombre, sin saberse el número de teléfono. Y el que no está en el grupo no lee los mensajes.",
      },
      { type: "h2", text: "Una red propia con nombres" },
      {
        type: "code",
        lang: "bash",
        code: `docker network create backend

docker run -d --name db --network backend \\
  -e POSTGRES_PASSWORD=dev postgres:17

docker run -d --name api --network backend \\
  -e DATABASE_URL=postgres://postgres:dev@db:5432/postgres \\
  -p 127.0.0.1:8080:3000 ghcr.io/acme/api:1.4.2

# Comprueba que el nombre se resuelve
docker run --rm --network backend busybox:1.37 nslookup db`,
        caption: "La API encuentra a la base por su nombre, `db`, gracias al DNS de la red.",
      },
      {
        type: "p",
        text: "En una red creada por ti, Docker incluye un DNS que resuelve el nombre de cada contenedor. Por eso la URL usa `db:5432`: aunque la IP cambie al reiniciar, el nombre sigue funcionando. Fíjate también que la base **no** tiene `-p`: la API la alcanza por la red interna, y nadie de afuera puede llegar a ella.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si no indicas `--network`, el contenedor va a la red `bridge` por defecto, donde **no** hay DNS por nombre. Es la causa más común de «no encuentra al otro contenedor». Crea siempre tu propia red, o usa Compose, que la crea por ti.",
      },
      {
        type: "check",
        question: "La API y la base están en la red `backend`. La API escucha en el puerto 3000 y está publicada con `-p 8080:3000`. Otro contenedor de la misma red quiere llamar a la API. ¿Qué dirección usa?",
        options: [
          "`localhost:8080`",
          "`api:3000`",
          "`api:8080`",
        ],
        answer: 1,
        explanation: "Dentro de la red, los contenedores se hablan por nombre y por el puerto **interno** (3000). El 8080 es el puerto de tu máquina, para el tráfico que llega desde afuera de Docker. `localhost` sería el propio contenedor que llama.",
      },
      { type: "h2", text: "Hacia afuera y hacia tu máquina" },
      {
        type: "diagram",
        caption: "Solo la API tiene una puerta hacia afuera; la base vive en la red interna.",
        layout: "nested",
        root: {
          label: "Tu máquina",
          sub: "puerto 8080 publicado",
          children: [
            {
              label: "Red backend",
              sub: "DNS por nombre",
              children: [
                { label: "api", sub: "escucha en 3000", highlight: true },
                { label: "db", sub: "escucha en 5432, sin -p" },
              ],
            },
          ],
        },
      },
      {
        type: "list",
        items: [
          "Para llegar desde un contenedor a un servicio de tu máquina, usa `host.docker.internal` (en Linux, agrega `--add-host=host.docker.internal:host-gateway`).",
          "`docker network create --internal datos` crea una red sin salida a internet: ideal para bases de datos.",
          "Un contenedor puede estar en varias redes: `docker network connect frontend api`.",
        ],
      },
      {
        type: "try",
        prompt: "Diseña las redes para tres contenedores: `proxy` (recibe tráfico de internet), `api` y `db`. ¿Quién va en qué red para que la base no pueda ser alcanzada desde el proxy?",
        answer: "Dos redes: `frontend` con `proxy` y `api`, y `backend` (mejor `--internal`) con `api` y `db`. La API está en ambas y hace de puente; el proxy no ve a la base porque no comparten red.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Existen otros tipos de red: `host` (el contenedor usa directamente la red de tu máquina, sin aislamiento), `none` (sin red) y otras para varias máquinas. Para el día a día, las redes propias tipo bridge son las que vas a usar.",
      },
      {
        type: "check",
        question: "Tu API en un contenedor necesita conectarse a una base de datos instalada directamente en tu portátil, no en Docker. ¿Qué dirección usa?",
        options: [
          "`localhost:5432`, porque la base está en la misma máquina.",
          "`host.docker.internal:5432`.",
          "`db:5432`.",
        ],
        answer: 1,
        explanation: "Dentro del contenedor, `localhost` es el contenedor. `host.docker.internal` es el nombre especial que apunta a tu máquina. `db` solo existiría si hubiera un contenedor con ese nombre en la misma red.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora usaste imágenes hechas por otros. En el próximo módulo vas a construir las tuyas, empezando por un Dockerfile para una API en Python.",
      },
    ],
    keyTakeaways: [
      "Dentro de un contenedor, `localhost` es el propio contenedor.",
      "En una red creada por ti, los contenedores se encuentran por nombre gracias al DNS de Docker.",
      "Entre contenedores se usa el puerto interno; publicar con `-p` es solo para tráfico de afuera.",
      "Las bases de datos no se publican: van en una red interna con la API como puente.",
    ],
  },
  {
    slug: "docker-tu-primer-dockerfile",
    title: "Tu primer Dockerfile",
    summary: "Escribe un Dockerfile para una API en Python con FROM, WORKDIR, COPY, RUN y CMD, construye la imagen con docker build y ejecútala.",
    skillId: "docker",
    level: "principiante",
    minutes: 8,
    module: "Construir tus imágenes",
    objective: "escribir un Dockerfile para una API en Python, construir la imagen y ejecutarla.",
    blocks: [
      {
        type: "p",
        text: "Tienes una API en Python con FastAPI: un archivo `main.py` y un `requirements.txt` con sus librerías. Quieres que cualquier persona del equipo, y el servidor, la ejecuten igual. Para eso necesitas tu propia imagen, y las imágenes se describen en un archivo de texto.",
      },
      {
        type: "term",
        term: "Dockerfile",
        definition: "un archivo de texto con instrucciones, una por línea, que le dicen a Docker cómo armar una imagen paso a paso.",
      },
      {
        type: "term",
        term: "Build",
        definition: "el proceso de leer el Dockerfile y ejecutar sus instrucciones para producir una imagen. Se lanza con `docker build`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un Dockerfile es una receta de cocina. Empieza por los ingredientes base («partir de una imagen de Python»), sigue con los pasos («copiar estos archivos», «instalar las librerías») y termina con cómo servirlo («al arrancar, ejecutar este comando»). Quien tenga la receta obtiene el mismo plato.",
      },
      { type: "h2", text: "Un Dockerfile mínimo" },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM python:3.13-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
        caption: "Cinco instrucciones bastan para empaquetar una API.",
      },
      {
        type: "list",
        items: [
          "`FROM`: la imagen de partida, con versión fija. Aquí, Python 3.13 en su variante reducida.",
          "`WORKDIR /app`: la carpeta de trabajo dentro de la imagen. Si no existe, la crea.",
          "`COPY origen destino`: copia archivos de tu proyecto a la imagen. El `.` final es la carpeta de trabajo.",
          "`RUN`: ejecuta un comando durante el build, aquí instalar las librerías.",
        ],
      },
      {
        type: "p",
        text: "`CMD` es distinto de `RUN`: no se ejecuta al construir, sino cada vez que arranca un contenedor de esta imagen. Dice qué programa lanzar. Fíjate en `--host 0.0.0.0`: como viste en la lección de puertos, sin eso la API no aceptaría conexiones de afuera del contenedor.",
      },
      {
        type: "check",
        question: "¿Cuándo se ejecuta `RUN pip install ...` y cuándo `CMD [\"uvicorn\", ...]`?",
        options: [
          "Los dos se ejecutan cada vez que arranca un contenedor, en el orden en que aparecen.",
          "`RUN` una vez, al construir la imagen; `CMD`, cada vez que arranca un contenedor.",
          "`CMD` una vez, al construir la imagen; `RUN`, cada vez que arranca un contenedor.",
        ],
        answer: 1,
        explanation: "`RUN` prepara la imagen: su resultado queda guardado dentro. `CMD` es la instrucción de arranque: se ejecuta en cada contenedor nuevo. Por eso las librerías no se reinstalan cada vez que inicias la API.",
      },
      { type: "h2", text: "Construir y ejecutar" },
      {
        type: "code",
        lang: "bash",
        code: `# -t le pone nombre y etiqueta; el punto es la carpeta del proyecto
docker build -t tienda-api:0.1.0 .

docker run --rm -p 127.0.0.1:8000:8000 tienda-api:0.1.0
# Abre http://localhost:8000/docs`,
        caption: "`docker build` crea la imagen; `docker run` arranca un contenedor de ella.",
      },
      {
        type: "term",
        term: "Contexto de build",
        definition: "la carpeta que le pasas a `docker build` (el punto final). Es lo único que las instrucciones `COPY` pueden ver.",
      },
      {
        type: "p",
        text: "El punto del final no es un adorno: le dice a Docker qué carpeta usar como contexto. Docker lee el Dockerfile de ahí y `COPY` solo puede tomar archivos de esa carpeta. Si intentas copiar algo de afuera, como `../secretos.txt`, el build falla.",
      },
      {
        type: "try",
        prompt: "Mira el Dockerfile de arriba. Si cambias una línea de `main.py` y vuelves a construir, ¿qué pasos crees que Docker repite? Piensa por qué `requirements.txt` se copia aparte, antes que el resto.",
        answer: "Docker reutiliza todo lo que no cambió: `FROM`, `WORKDIR`, copiar `requirements.txt` e instalar las librerías. Solo repite `COPY . .` en adelante. Copiar las dependencias primero hace que el paso lento (instalar) no se repita con cada cambio de código. La próxima lección explica este mecanismo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir `FROM python` sin versión. Funciona hoy, pero el día que salga una versión nueva tu imagen puede cambiar sin aviso y romperse. Escribe siempre la versión, como `python:3.13-slim`.",
      },
      {
        type: "check",
        question: "Tu proyecto tiene esta estructura: `api/Dockerfile`, `api/main.py` y `compartido/utils.py`. Ejecutas `docker build -t api .` desde la carpeta `api`, y `COPY ../compartido ./compartido` falla. ¿Por qué?",
        options: [
          "Porque `COPY` no acepta carpetas, solo archivos, y habría que copiar cada archivo por separado.",
          "Porque el contexto de build es la carpeta `api` y `COPY` no puede ver nada fuera de ella.",
          "Porque falta un `RUN mkdir compartido` antes de `COPY` para crear la carpeta de destino.",
        ],
        answer: 1,
        explanation: "`COPY` solo ve el contexto que pasaste a `docker build`. Para incluir `compartido`, construye desde la carpeta de arriba (`docker build -f api/Dockerfile .`) y ajusta las rutas de `COPY`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu imagen funciona. Ahora vas a entender por qué el orden de las instrucciones decide si un build tarda cinco minutos o cinco segundos.",
      },
    ],
    keyTakeaways: [
      "Un Dockerfile es la receta de una imagen: `FROM`, `WORKDIR`, `COPY`, `RUN` y `CMD` cubren lo básico.",
      "`RUN` se ejecuta al construir; `CMD` cada vez que arranca un contenedor.",
      "`docker build -t nombre:versión .` construye usando la carpeta actual como contexto.",
      "`COPY` solo puede tomar archivos del contexto de build.",
    ],
  },
  {
    slug: "docker-capas-y-cache-de-build",
    title: "Capas y caché de build",
    summary: "Cómo se arma una imagen con capas, por qué el orden del Dockerfile decide la velocidad del build y por qué borrar en otra capa no achica la imagen.",
    skillId: "docker",
    level: "intermedio",
    minutes: 8,
    module: "Construir tus imágenes",
    objective: "ordenar un Dockerfile para que los builds tarden segundos y explicar por qué borrar un archivo en otra capa no achica la imagen.",
    blocks: [
      {
        type: "p",
        text: "En tu equipo, cada build tarda seis minutos, aunque solo hayas cambiado un texto. Todo el mundo espera, el CI se atasca y la gente deja de probar sus cambios. Casi siempre la culpa la tienen dos líneas del Dockerfile en el orden equivocado.",
      },
      {
        type: "term",
        term: "Capa",
        definition: "el resultado guardado de una instrucción del Dockerfile: los archivos que agregó o cambió. Una imagen es una pila de capas, una sobre otra.",
      },
      {
        type: "term",
        term: "Caché de build",
        definition: "las capas que Docker ya construyó antes y guarda para reutilizarlas si la instrucción y sus archivos no cambiaron.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una torre de bloques. Si quieres cambiar el bloque del medio, tienes que sacar todos los de arriba y volver a apilarlos. Los de abajo se quedan. Con la caché pasa igual: cuando una instrucción cambia, Docker reconstruye esa capa y todas las que van encima.",
      },
      { type: "h2", text: "La regla de oro: lo estable abajo" },
      {
        type: "code",
        lang: "dockerfile",
        code: `# MAL: cualquier cambio en el código reinstala todas las dependencias
COPY . .
RUN npm ci

# BIEN: npm ci solo se repite si cambian package.json o el lockfile
COPY package.json package-lock.json ./
RUN npm ci
COPY . .`,
        caption: "El mismo resultado, pero el segundo orden aprovecha la caché.",
      },
      {
        type: "p",
        text: "Para un `COPY`, Docker revisa el contenido de los archivos copiados: si alguno cambió, la caché se rompe. En la versión mala, tocar cualquier archivo invalida `COPY . .`, y con ella el `npm ci` de abajo. En la buena, el código se copia al final y las dependencias solo se reinstalan cuando cambian de verdad.",
      },
      {
        type: "check",
        question: "Cambias una línea de un archivo de tu código en el Dockerfile «BIEN». ¿Qué pasos se repiten?",
        options: [
          "Todos, desde el `FROM`, porque cambió el código.",
          "Solo `COPY . .` y lo que haya después.",
          "Solo `npm ci`, porque reinstala las dependencias.",
        ],
        answer: 1,
        explanation: "El `COPY` de los manifiestos no cambió, así que esa capa y la de `npm ci` salen de la caché. La primera instrucción afectada es `COPY . .`, y desde ahí se reconstruye.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para ver qué pasos se reutilizan, construye con `docker build --progress=plain .`. Los pasos que salen de la caché dicen `CACHED`. Mide antes de optimizar.",
      },
      { type: "h2", text: "Borrar en otra capa no achica nada" },
      {
        type: "p",
        text: "Las capas no se pueden modificar. Si una instrucción crea un archivo y otra posterior lo borra, la segunda solo agrega una marca de «borrado». El archivo sigue dentro de la capa anterior, ocupando espacio y viajando por la red en cada descarga.",
      },
      {
        type: "code",
        lang: "dockerfile",
        code: `# MAL: la caché de apt queda guardada en la primera capa
RUN apt-get update && apt-get install -y curl
RUN rm -rf /var/lib/apt/lists/*

# BIEN: instalar y limpiar en la MISMA capa
RUN apt-get update \\
 && apt-get install -y --no-install-recommends curl \\
 && rm -rf /var/lib/apt/lists/*`,
        caption: "Lo que se limpia tiene que limpiarse en el mismo RUN que lo creó.",
      },
      {
        type: "p",
        text: "Con secretos esto es grave. Si copias un `.env` o una clave «para borrarla después», queda guardada en una capa, y cualquiera con la imagen puede extraerla con `docker save`. Más adelante verás cómo usar secretos durante el build sin dejar rastro.",
      },
      {
        type: "diagram",
        caption: "El contenedor agrega una capa escribible encima de las capas de solo lectura de la imagen.",
        layout: "nested",
        root: {
          label: "Contenedor en marcha",
          children: [
            { label: "Capa escribible", sub: "se pierde al borrar el contenedor", highlight: true },
            {
              label: "Imagen (solo lectura)",
              sub: "compartida entre contenedores",
              children: [
                { label: "COPY . .", sub: "tu código" },
                { label: "RUN npm ci", sub: "dependencias" },
                { label: "FROM node:24-alpine", sub: "imagen base" },
              ],
            },
          ],
        },
      },
      {
        type: "try",
        prompt: "Ejecuta `docker history python:3.13-slim`. ¿Qué ves en cada fila? ¿Qué capas pesan más?",
        answer: "Cada fila es una capa, con la instrucción que la creó y su tamaño. Las más pesadas suelen ser las del sistema base y las instalaciones de paquetes. Muchas instrucciones, como `ENV` o `CMD`, pesan 0 B: solo cambian la configuración.",
      },
      {
        type: "check",
        question: "Tu imagen pesa 900 MB. Un compañero agrega al final `RUN rm -rf /usr/share/doc` para achicarla. ¿Qué pasa con el tamaño?",
        options: [
          "Baja, porque se borraron archivos y Docker recalcula el tamaño total de la imagen.",
          "No baja: los archivos siguen en la capa anterior; solo se agrega una marca de borrado.",
          "Sube mucho, porque `rm` copia los archivos a una capa nueva antes de borrarlos.",
        ],
        answer: 1,
        explanation: "Las capas anteriores no cambian. Para que el borrado ahorre espacio, tiene que ocurrir en el mismo `RUN` que creó los archivos, o hay que usar un build de varias etapas, que verás pronto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu build ya es rápido. Ahora toca el final del Dockerfile: cómo arranca tu app y, sobre todo, cómo se apaga sin perder pedidos a mitad de camino.",
      },
    ],
    keyTakeaways: [
      "Una imagen es una pila de capas; cambiar una instrucción reconstruye esa capa y todas las de encima.",
      "Copia los manifiestos de dependencias e instálalas antes de copiar el código.",
      "Borrar en una capa posterior no achica la imagen ni elimina secretos.",
      "Instala y limpia cachés de paquetes en el mismo `RUN`.",
    ],
  },
  {
    slug: "docker-cmd-entrypoint-y-senales",
    title: "CMD, ENTRYPOINT y apagado ordenado",
    summary: "La forma exec frente a la forma shell, cómo combinar ENTRYPOINT y CMD, y cómo lograr que tu app reciba SIGTERM y se apague sin perder peticiones.",
    skillId: "docker",
    level: "intermedio",
    minutes: 8,
    module: "Construir tus imágenes",
    objective: "elegir entre CMD y ENTRYPOINT, usar la forma exec y lograr que tu app se apague sin perder peticiones.",
    blocks: [
      {
        type: "p",
        text: "Cada vez que despliegas, `docker stop` tarda exactamente diez segundos y algunos clientes reciben errores. Nadie entiende por qué. La causa suele estar en una sola línea del Dockerfile: cómo está escrito el `CMD`.",
      },
      {
        type: "term",
        term: "Señal",
        definition: "un aviso que el sistema le manda a un programa. SIGTERM significa «por favor, termina»; SIGKILL significa «te apago ya», sin dejarle hacer nada.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "SIGTERM es el aviso de «cerramos en diez minutos» en un restaurante: los que están comiendo terminan y no entran nuevos clientes. SIGKILL es cortar la luz: todos se quedan a medio plato. `docker stop` primero avisa y, si después del tiempo de gracia nadie se fue, corta la luz.",
      },
      { type: "h2", text: "Forma exec frente a forma shell" },
      {
        type: "code",
        lang: "dockerfile",
        code: `# Forma exec (recomendada): tu app es el proceso principal
CMD ["node", "server.js"]

# Forma shell: el proceso principal es /bin/sh, no tu app
CMD node server.js`,
        caption: "Parecen iguales, pero se comportan distinto al apagar.",
      },
      {
        type: "p",
        text: "Con la forma exec, la lista entre corchetes, Docker ejecuta tu programa directamente y este es el proceso principal. Recibe SIGTERM y puede cerrar ordenadamente. Con la forma shell, Docker ejecuta `/bin/sh -c \"node server.js\"`. El proceso principal es la shell, que en muchas imágenes no reenvía la señal. Tu app nunca se entera, pasan diez segundos y llega SIGKILL.",
      },
      {
        type: "check",
        question: "Un contenedor tarda siempre diez segundos en detenerse y termina con código 137. Su Dockerfile dice `CMD python app.py`. ¿Qué cambias?",
        options: [
          "Subir el tiempo de gracia a 60 segundos con `--stop-timeout`, para que la app alcance a cerrar sola.",
          "Escribirlo en forma exec: `CMD [\"python\", \"app.py\"]`, para que la app reciba SIGTERM.",
          "Agregar `--restart always`, para que Docker la vuelva a levantar si se cierra mal.",
        ],
        answer: 1,
        explanation: "Con la forma shell, la señal llega a `sh` y no a Python, así que Docker termina matando el proceso. Con la forma exec, Python es el proceso principal, recibe SIGTERM y puede terminar a tiempo.",
      },
      { type: "h2", text: "ENTRYPOINT y CMD juntos" },
      {
        type: "p",
        text: "`ENTRYPOINT` fija el programa que siempre se ejecuta y `CMD` aporta los argumentos por defecto. Quien corre el contenedor puede reemplazar el `CMD` escribiendo argumentos al final de `docker run`. Es ideal para herramientas de línea de comandos.",
      },
      {
        type: "code",
        lang: "dockerfile",
        code: `ENTRYPOINT ["python", "-m", "migrador"]
CMD ["--help"]

# docker run migrador:1.0               -> python -m migrador --help
# docker run migrador:1.0 up --dry-run  -> python -m migrador up --dry-run`,
        caption: "El ENTRYPOINT queda fijo; el CMD se reemplaza con lo que escribas al final.",
      },
      {
        type: "try",
        prompt: "Con el Dockerfile de arriba, ¿qué ejecuta `docker run migrador:1.0 status`? ¿Y cómo harías para abrir una shell en esa imagen en lugar de correr el migrador?",
        answer: "Ejecuta `python -m migrador status`: `status` reemplaza al `--help` del CMD. Para abrir una shell tienes que reemplazar el ENTRYPOINT: `docker run --rm -it --entrypoint sh migrador:1.0`.",
      },
      { type: "h2", text: "Scripts de arranque y apagado ordenado" },
      {
        type: "p",
        text: "A veces necesitas un script que prepare algo antes de arrancar, como esperar una variable o generar un archivo. El truco es terminar el script con `exec \"$@\"`: así el programa final reemplaza a la shell y se convierte en el proceso principal, y las señales le llegan a él.",
      },
      {
        type: "code",
        lang: "bash",
        code: `#!/bin/sh
# docker-entrypoint.sh
set -e
echo "Preparando configuración para $APP_ENV"
# ...pasos previos...
exec "$@"   # reemplaza la shell por el CMD: recibe las señales`,
        caption: "Sin `exec`, la shell queda como proceso principal y se traga SIGTERM.",
      },
      {
        type: "p",
        text: "Del lado de tu app, recibir SIGTERM tiene que significar: dejar de aceptar pedidos nuevos, terminar los que están en curso y cerrar conexiones. Muchos frameworks lo hacen solos; revisa el tuyo. Si tu proceso lanza otros procesos hijos y no los administra, agrega `--init` al `docker run`: Docker pone un mini proceso principal que reenvía señales y limpia procesos terminados.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Subir el tiempo de gracia con `docker stop -t 60` no arregla una app que ignora SIGTERM: solo hace que esperes más antes del SIGKILL. Arregla primero la forma del CMD y el manejo de la señal.",
      },
      {
        type: "check",
        question: "Tu script de entrada termina con la línea `node server.js` (sin `exec`). ¿Qué problema tiene?",
        options: [
          "Ninguno: el resultado es idéntico, porque la shell le pasa todo a Node.",
          "La shell sigue siendo el proceso principal y SIGTERM puede no llegar a Node.",
          "Node no puede leer las variables de entorno que definió la shell del script.",
        ],
        answer: 1,
        explanation: "Sin `exec`, la shell lanza Node como proceso hijo y queda ella como proceso principal. `exec` reemplaza la shell por Node, que entonces recibe las señales directamente.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu imagen arranca y se apaga bien. Falta pulirla para que el equipo la use sin riesgos: qué no debe entrar en el build, con qué usuario corre y cómo revisarla automáticamente.",
      },
    ],
    keyTakeaways: [
      "`docker stop` envía SIGTERM y, si la app no termina a tiempo, SIGKILL.",
      "Usa la forma exec (`CMD [\"programa\", \"arg\"]`) para que tu app reciba las señales.",
      "`ENTRYPOINT` fija el programa; `CMD` da argumentos por defecto que se pueden reemplazar.",
      "Un script de entrada debe terminar con `exec \"$@\"`.",
    ],
  },
];

export default lessons;
