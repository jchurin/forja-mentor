import type { Lesson } from "../../types";

/** Docker: Primeros pasos y comienzo de El día a día (lecciones 1–6). Plan: docs/curriculum/docker.md */
const lessons: Lesson[] = [
  {
    slug: "docker-por-que-existen-los-contenedores",
    title: "Por qué existen los contenedores",
    summary: "El problema de «en mi máquina funciona» y cómo lo resuelve Docker: qué es una imagen, qué es un contenedor y en qué se diferencian.",
    skillId: "docker",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve Docker y distinguir una imagen de un contenedor.",
    blocks: [
      {
        type: "p",
        text: "Programaste una API en tu computadora y funciona perfecto. Se la pasas a una compañera y no arranca: ella tiene otra versión de Python, le falta una librería del sistema y su base de datos es de otra versión. Pasan dos horas instalando cosas. Después, en el servidor, el problema se repite.",
      },
      {
        type: "p",
        text: "Esta frase la escuchó todo el mundo que programa: «en mi máquina funciona». El código casi nunca es el problema. El problema es todo lo que lo rodea: el lenguaje, las librerías, la configuración y el sistema operativo donde corre.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los contenedores de los barcos de carga. Antes, cada mercadería se cargaba distinto: sacos, cajas, barriles. Con el contenedor estándar, al barco, a la grúa y al camión no les importa qué hay adentro: todos saben moverlo igual. Docker hace lo mismo con el software: empaqueta tu app con todo lo que necesita en un formato que cualquier máquina sabe ejecutar.",
      },
      {
        type: "term",
        term: "Imagen",
        definition: "un paquete de solo lectura con tu app y todo lo que necesita para correr: el lenguaje, las librerías y los archivos. Es como el molde o la receta.",
      },
      {
        type: "term",
        term: "Contenedor",
        definition: "una imagen en ejecución: tu app funcionando, aislada del resto de la computadora. De una misma imagen puedes arrancar muchos contenedores.",
      },
      { type: "h2", text: "Imagen y contenedor: el molde y el pastel" },
      {
        type: "p",
        text: "La imagen no cambia: es la plantilla. El contenedor es lo que se crea a partir de ella cuando le dices a Docker «ejecútala». Si borras un contenedor, la imagen sigue intacta y puedes crear otro idéntico en segundos.",
      },
      {
        type: "diagram",
        caption: "De un solo archivo de instrucciones sale una imagen, y de esa imagen puedes arrancar tantos contenedores como necesites.",
        layout: "flow",
        nodes: [
          { label: "Dockerfile", sub: "la receta escrita" },
          { label: "Imagen", sub: "el paquete listo", highlight: true },
          { label: "Contenedor 1", sub: "app corriendo" },
          { label: "Contenedor 2", sub: "otra copia igual" },
        ],
      },
      {
        type: "check",
        question: "Arrancaste tres contenedores de la imagen `tienda-api` y borras uno por error. ¿Qué pasa con los otros dos y con la imagen?",
        options: [
          "Se borran los tres, porque todos comparten la misma imagen y Docker los trata como una sola unidad.",
          "Los otros dos siguen funcionando y la imagen sigue ahí: puedes crear otro contenedor igual.",
          "La imagen se borra junto con ese contenedor, pero los otros dos siguen funcionando con su copia.",
        ],
        answer: 1,
        explanation: "Cada contenedor es independiente y la imagen es una plantilla que no se modifica al usar o borrar contenedores. Por eso recrear un contenedor es rápido y seguro.",
      },
      { type: "h2", text: "Qué ganas en la vida real" },
      {
        type: "list",
        items: [
          "**Un equipo, un entorno:** toda la gente del equipo corre la misma imagen, con las mismas versiones.",
          "**Del portátil al servidor sin sorpresas:** la imagen que probaste es la que se despliega.",
          "**Servicios en un comando:** levantas una base de datos para probar sin instalarla en tu sistema.",
          "**Limpieza:** borras el contenedor y no quedan restos en tu computadora.",
        ],
      },
      {
        type: "try",
        prompt: "Piensa en el último proyecto que te costó instalar: una base de datos, una versión vieja de un lenguaje, una herramienta con muchas dependencias. ¿Qué parte de ese dolor desaparecería si alguien te diera una imagen lista?",
        answer: "Normalmente desaparece todo lo que era instalar y configurar: versiones del lenguaje, librerías del sistema y variables de configuración. Lo que no desaparece es entender tu propia app y sus datos: Docker empaqueta el entorno, no arregla los bugs.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Docker no es magia: si tu app tiene un bug, el contenedor también lo tiene. Y si guardas datos dentro de un contenedor y lo borras, esos datos se pierden. Vas a aprender a evitarlo con volúmenes.",
      },
      {
        type: "check",
        question: "Un equipo de cinco personas pierde un día cada vez que alguien nuevo instala el proyecto. ¿Qué cambio propone Docker?",
        options: [
          "Escribir un documento más largo y detallado con cada paso de instalación del proyecto.",
          "Empaquetar el entorno de la app en una imagen que todos ejecutan igual.",
          "Que todos usen la misma marca y modelo de computadora, con el mismo sistema.",
        ],
        answer: 1,
        explanation: "La idea de Docker es que el entorno viaje con la app. Un documento se desactualiza y depende de que cada persona lo siga bien; una imagen se ejecuta igual en cualquier máquina con Docker.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Muchos describen un contenedor como «una máquina virtual liviana». Es una idea cómoda, pero te va a confundir cuando algo falle. En la próxima lección vas a ver qué es realmente un contenedor y por qué arranca en un instante.",
      },
    ],
    keyTakeaways: [
      "Docker resuelve el «en mi máquina funciona» empaquetando la app con todo su entorno.",
      "Una imagen es la plantilla de solo lectura; un contenedor es esa imagen en ejecución.",
      "De una imagen puedes crear muchos contenedores, y borrar uno no afecta a la imagen.",
      "Los datos guardados dentro de un contenedor se pierden al borrarlo.",
    ],
  },
  {
    slug: "docker-contenedor-vs-maquina-virtual",
    title: "Contenedor frente a máquina virtual",
    summary: "Un contenedor es un proceso aislado que comparte el kernel de la máquina, no una computadora entera. Qué implica y cuándo conviene una máquina virtual.",
    skillId: "docker",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar por qué un contenedor es un proceso aislado y no una computadora, y cuándo conviene una máquina virtual.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo quiere correr diez copias de una API en un servidor. Una opción es crear diez máquinas virtuales, cada una con su propio sistema operativo. Otra es correr diez contenedores. Las dos aíslan las copias entre sí, pero una tarda minutos en arrancar y la otra, menos de un segundo. ¿Por qué tanta diferencia?",
      },
      {
        type: "term",
        term: "Máquina virtual (VM)",
        definition: "una computadora simulada por software dentro de otra, con su propio sistema operativo completo, como si fuera un equipo aparte.",
      },
      {
        type: "term",
        term: "Kernel",
        definition: "el corazón del sistema operativo: el programa que reparte la memoria, el procesador y el disco entre todos los programas que corren.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una máquina virtual es como una casa: tiene sus propios cimientos, cañerías y electricidad. Un contenedor es como un departamento en un edificio: está separado de los vecinos, con su puerta y su llave, pero comparte los cimientos y las cañerías del edificio. Los cimientos compartidos son el kernel.",
      },
      { type: "h2", text: "Un contenedor es un proceso con anteojeras" },
      {
        type: "p",
        text: "Cuando arrancas un contenedor no se enciende ninguna computadora nueva. El kernel de tu máquina ejecuta un programa común, pero le pone dos tipos de límites. Unos controlan **qué ve**: solo sus propios archivos, procesos y red. Otros controlan **cuánto usa**: cuánta memoria y procesador puede consumir.",
      },
      {
        type: "term",
        term: "Namespaces y cgroups",
        definition: "dos funciones del kernel de Linux. Los namespaces le dan al proceso una vista propia del sistema; los cgroups le ponen un presupuesto de recursos.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Arranca un servidor web en un contenedor
docker run -d --name demo nginx:1.28-alpine

# Dentro del contenedor, nginx cree ser el proceso número 1
docker exec demo ps

# En tu máquina (Linux) el mismo proceso aparece con otro número
ps aux | grep "nginx: master"`,
        caption: "El contenedor es un proceso más de tu máquina; solo ve una parte del sistema.",
      },
      {
        type: "p",
        text: "Ese ejemplo muestra la idea clave: desde adentro, nginx cree estar solo en el mundo. Desde afuera, es un proceso más. Por eso un contenedor arranca tan rápido: no hay sistema operativo que encender, solo un programa que lanzar.",
      },
      {
        type: "check",
        question: "Un contenedor arranca en menos de un segundo y una VM tarda un minuto. ¿Cuál es la razón principal?",
        options: [
          "Los contenedores reservan un procesador más rápido y dedicado, mientras que la VM comparte el suyo.",
          "El contenedor no enciende un sistema operativo propio: es un proceso que usa el kernel de la máquina.",
          "Las imágenes de Docker vienen comprimidas, así que hay mucho menos que leer del disco al arrancar.",
        ],
        answer: 1,
        explanation: "La VM tiene que arrancar un sistema operativo completo. El contenedor reutiliza el kernel que ya está corriendo y solo lanza tu programa con sus límites.",
      },
      { type: "h2", text: "La otra cara: compartir el kernel" },
      {
        type: "compare",
        caption: "Contenedor y máquina virtual, lado a lado",
        columns: ["Contenedor", "Máquina virtual"],
        rows: [
          { label: "Arranque", values: ["Menos de un segundo", "Segundos o minutos"] },
          { label: "Tamaño típico", values: ["Megabytes", "Gigabytes"] },
          { label: "Kernel", values: ["Comparte el de la máquina", "Tiene el suyo propio"] },
          { label: "Aislamiento", values: ["Bueno, pero más débil", "Más fuerte"] },
          { label: "Otro sistema operativo", values: ["No: necesita kernel Linux", "Sí: Windows, Linux, otros"] },
        ],
      },
      {
        type: "p",
        text: "Compartir el kernel hace a los contenedores livianos, pero el aislamiento es más débil. Si un contenedor se configura mal, por ejemplo con permisos de más, puede llegar a controlar la máquina entera. Por eso en la nube es común correr contenedores **dentro** de máquinas virtuales: cada capa resuelve un problema distinto.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Los contenedores de Linux necesitan un kernel Linux. En macOS y Windows, Docker Desktop arranca en silencio una pequeña máquina virtual Linux y corre ahí tus contenedores. Por eso en esos sistemas algunas cosas, como leer muchos archivos de tu disco, son más lentas.",
      },
      {
        type: "check",
        question: "Una empresa va a ejecutar código que suben sus clientes, sin revisarlo. ¿Qué conviene?",
        options: [
          "Contenedores comunes, porque arrancan más rápido y ya aíslan el código lo suficiente para este caso.",
          "Una capa de aislamiento fuerte, como máquinas virtuales livianas, porque el código no es de confianza.",
          "Correr el código directamente en el servidor, sin aislamiento, para no perder rendimiento con capas extra.",
        ],
        answer: 1,
        explanation: "Con código no confiable importa más el aislamiento que la velocidad. Un contenedor comparte el kernel; una VM liviana (como las que usan los servicios serverless) agrega una barrera mucho más fuerte.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es un contenedor por dentro. Ahora toca instalar Docker y ejecutar el primero: un servidor web que vas a abrir en tu navegador.",
      },
    ],
    keyTakeaways: [
      "Un contenedor es un proceso aislado que comparte el kernel de la máquina, no una computadora nueva.",
      "Los namespaces limitan lo que el proceso ve; los cgroups, cuánto puede consumir.",
      "Por eso arranca en un instante y pesa poco, pero aísla menos que una máquina virtual.",
      "En macOS y Windows, Docker Desktop corre los contenedores dentro de una VM Linux.",
    ],
  },
  {
    slug: "docker-instalar-y-primer-contenedor",
    title: "Instalar Docker y tu primer contenedor",
    summary: "Instala Docker, ejecuta un servidor web en un contenedor, ábrelo en el navegador y aprende a listarlo, detenerlo y borrarlo.",
    skillId: "docker",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "instalar Docker, ejecutar un servidor web en un contenedor, verlo en el navegador y apagarlo.",
    blocks: [
      {
        type: "p",
        text: "Quieres probar un servidor web, pero no quieres instalarlo en tu computadora ni dejar archivos sueltos por todos lados. Con Docker lo levantas con un comando, lo pruebas y lo borras sin dejar rastro. Primero hay que instalarlo.",
      },
      { type: "h2", text: "Instalar Docker" },
      {
        type: "list",
        items: [
          "**macOS y Windows:** instala Docker Desktop desde el sitio de Docker. Trae todo lo necesario, incluida la VM Linux.",
          "**Linux:** instala Docker Engine con los paquetes oficiales de Docker para tu distribución, o Docker Desktop si prefieres una interfaz.",
          "**Comprueba:** abre una terminal y escribe `docker version`. Deben aparecer dos partes: Client y Server.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Docker Desktop es gratis para uso personal, educación, proyectos de código abierto y empresas chicas. Las empresas grandes necesitan una suscripción paga. Docker Engine en Linux es gratuito para todos.",
      },
      {
        type: "term",
        term: "Demonio de Docker",
        definition: "el programa de fondo que realmente crea y administra los contenedores. El comando `docker` que escribes es solo el cliente que le da órdenes.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. Tú (el comando `docker`) le haces el pedido al mozo; la cocina (el demonio) es la que cocina. Si `docker version` muestra Client pero da error en Server, es que la cocina está cerrada: Docker Desktop no está abierto o el servicio no arrancó.",
      },
      { type: "h2", text: "Tu primer contenedor" },
      {
        type: "code",
        lang: "bash",
        code: `# Descarga la imagen de nginx (si no la tienes) y arranca un contenedor
docker run -d --name web -p 8080:80 nginx:1.28-alpine

docker ps            # lista los contenedores en ejecución
# Abre http://localhost:8080 en el navegador

docker stop web      # lo detiene
docker ps -a         # -a muestra también los detenidos
docker rm web        # lo borra`,
        caption: "Levantar, ver, detener y borrar: el ciclo básico.",
      },
      {
        type: "p",
        text: "Desarmemos `docker run`. La opción `-d` lo deja corriendo en segundo plano, así recuperas la terminal. `--name web` le pone un nombre fácil; sin él, Docker inventa uno al azar. `-p 8080:80` conecta el puerto 8080 de tu máquina con el 80 del contenedor, que es donde escucha nginx.",
      },
      {
        type: "p",
        text: "Al final va la imagen: `nginx:1.28-alpine`. Si no la tienes, Docker la descarga sola la primera vez. La segunda vez arranca al instante, porque ya está en tu disco.",
      },
      {
        type: "check",
        question: "Ejecutas `docker run -d -p 8080:80 nginx:1.28-alpine` y abres `http://localhost:80`. No carga nada. ¿Por qué?",
        options: [
          "Porque nginx tarda unos minutos en arrancar la primera vez y todavía no acepta conexiones en ese puerto.",
          "Porque publicaste el puerto 80 del contenedor en el 8080 de tu máquina: debes abrir `localhost:8080`.",
          "Porque falta la opción `--name`, y sin un nombre Docker no publica ningún puerto del contenedor.",
        ],
        answer: 1,
        explanation: "En `-p 8080:80`, el primer número es el puerto de tu máquina y el segundo, el del contenedor. Desde el navegador entras por el puerto de tu máquina: 8080.",
      },
      { type: "h2", text: "Contenedores para usar y tirar" },
      {
        type: "p",
        text: "Muchas veces quieres ejecutar algo una sola vez. La opción `--rm` borra el contenedor apenas termina, y `-it` te da una terminal interactiva. Así puedes probar una versión de un lenguaje sin instalarla.",
      },
      {
        type: "try",
        prompt: "Ejecuta `docker run --rm -it python:3.13-slim python` y escribe `print(2 + 2)`. Después sal con `exit()` y corre `docker ps -a`. ¿Quedó algún contenedor de Python?",
        answer: "No queda ninguno: `--rm` lo borró al salir. La imagen sí sigue en tu disco (la ves con `docker image ls`), así que la próxima vez arranca sin descargar nada.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: correr `docker run` muchas veces sin `--rm` ni `docker rm`. Cada vez se crea un contenedor nuevo y quedan decenas detenidos ocupando espacio. Revisa de vez en cuando con `docker ps -a`.",
      },
      {
        type: "check",
        question: "Ejecutas `docker run --name web -p 8080:80 nginx:1.28-alpine` por segunda vez, después de detener el primero, y Docker da un error de nombre en uso. ¿Qué pasó?",
        options: [
          "El contenedor detenido sigue existiendo con el nombre `web`: bórralo con `docker rm web` o usa otro nombre.",
          "La imagen de nginx se borró al detener el contenedor y Docker quedó con un registro roto a ese nombre.",
          "El puerto 8080 quedó reservado para siempre por el primer contenedor y hay que reiniciar la máquina.",
        ],
        answer: 0,
        explanation: "Detener no es borrar. El contenedor sigue ahí, en estado detenido, y su nombre está ocupado. `docker rm web` lo elimina; `docker start web` lo vuelve a arrancar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Usaste `nginx:1.28-alpine` sin preguntarte qué significa cada parte del nombre. En la próxima lección vas a ver de dónde salen las imágenes y por qué el número de versión importa tanto.",
      },
    ],
    keyTakeaways: [
      "El comando `docker` es el cliente; el demonio es el que crea y corre los contenedores.",
      "`docker run -d --name web -p 8080:80 imagen` arranca un contenedor en segundo plano con un puerto publicado.",
      "`docker ps -a`, `docker stop` y `docker rm` listan, detienen y borran contenedores.",
      "`--rm` borra el contenedor al terminar: ideal para tareas puntuales.",
    ],
  },
  {
    slug: "docker-imagenes-etiquetas-y-registros",
    title: "Imágenes, etiquetas y registros",
    summary: "De dónde salen las imágenes: registros como Docker Hub, qué significan el nombre y la etiqueta, por qué evitar latest y qué es un digest.",
    skillId: "docker",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "leer el nombre completo de una imagen, elegir una etiqueta con versión fija y explicar qué es un digest.",
    blocks: [
      {
        type: "p",
        text: "Un viernes tu app funciona. El lunes nadie tocó el código, pero el servidor reinicia y la app ya no arranca. Al investigar descubres que la imagen base cambió de versión durante el fin de semana. Nadie lo pidió: el Dockerfile decía `python:latest`.",
      },
      {
        type: "term",
        term: "Registro",
        definition: "un servidor donde se guardan y comparten imágenes, como una tienda de aplicaciones para contenedores. El más conocido es Docker Hub.",
      },
      {
        type: "term",
        term: "Etiqueta (tag)",
        definition: "la parte del nombre después de los dos puntos, como `3.13-slim`. Indica qué versión o variante de la imagen quieres.",
      },
      { type: "h2", text: "Cómo se lee el nombre de una imagen" },
      {
        type: "diagram",
        caption: "Un nombre completo dice en qué registro está la imagen, cómo se llama y qué versión quieres.",
        layout: "flow",
        nodes: [
          { label: "ghcr.io", sub: "registro" },
          { label: "acme/api", sub: "repositorio" },
          { label: ":1.4.2", sub: "etiqueta", highlight: true },
        ],
      },
      {
        type: "p",
        text: "Si no escribes el registro, Docker asume Docker Hub. Si no escribes la etiqueta, asume `latest`. Así, `nginx` es en realidad `docker.io/library/nginx:latest`. Las imágenes «oficiales», mantenidas junto con Docker, viven en `library` y no llevan nombre de organización.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una etiqueta es como un cartel en una góndola del supermercado que dice «oferta de la semana». Hoy señala un producto y la semana que viene puede señalar otro. `latest` es ese cartel: no dice qué hay, solo que es lo más reciente.",
      },
      {
        type: "check",
        question: "Tu Dockerfile dice `FROM node`. ¿Qué imagen usa Docker?",
        options: [
          "La versión de Node que tengas instalada en tu computadora, porque Docker la detecta al construir.",
          "`docker.io/library/node:latest`: la que esté marcada como más reciente en ese momento.",
          "Una versión fija que Docker elige la primera vez y que conserva para siempre en ese proyecto.",
        ],
        answer: 1,
        explanation: "Sin etiqueta, Docker asume `latest`, y sin registro, Docker Hub. Como `latest` se mueve, dos builds en días distintos pueden usar versiones distintas de Node.",
      },
      { type: "h2", text: "Fija versiones: etiquetas y digests" },
      {
        type: "p",
        text: "La regla práctica es escribir siempre una versión concreta, como `python:3.13-slim` o `postgres:17`. Así sabes qué usas y cambias de versión cuando tú decides, probándolo antes. Muchas etiquetas además indican una variante: `slim` es una versión reducida y `alpine`, una basada en una distribución de Linux muy pequeña.",
      },
      {
        type: "term",
        term: "Digest",
        definition: "una huella única calculada a partir del contenido de la imagen, como `sha256:3f9c...`. Si cambia un solo byte, cambia el digest.",
      },
      {
        type: "code",
        lang: "bash",
        code: `docker pull python:3.13-slim           # descarga la imagen
docker image ls python                 # lista las que tienes
docker image inspect python:3.13-slim \\
  --format '{{.RepoDigests}}'          # muestra su digest

# Fijar por digest: siempre exactamente la misma imagen
docker pull python:3.13-slim@sha256:<digest>`,
        caption: "La etiqueta es cómoda de leer; el digest garantiza el contenido exacto.",
      },
      {
        type: "p",
        text: "Incluso una etiqueta como `3.13-slim` se actualiza cuando salen parches de seguridad. Eso suele ser bueno, pero si necesitas que nada cambie, por ejemplo en producción, usas el digest. Más adelante verás cómo combinar las dos cosas sin perder los parches.",
      },
      {
        type: "compare",
        caption: "Tres formas de referirse a una imagen",
        columns: ["Qué pasa con el tiempo", "Cuándo usarla"],
        rows: [
          { label: "`python:latest`", values: ["Cambia de versión mayor sin aviso", "Nunca en un proyecto real"] },
          { label: "`python:3.13-slim`", values: ["Recibe parches dentro de la 3.13", "Desarrollo y la mayoría de los Dockerfiles"] },
          { label: "`python@sha256:...`", values: ["Nunca cambia", "Despliegues donde todo debe ser reproducible"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cualquiera puede publicar en Docker Hub. Prefiere imágenes oficiales o de organizaciones verificadas, y desconfía de imágenes con pocas descargas y sin código fuente: pueden traer malware.",
      },
      {
        type: "check",
        question: "Un incidente en producción: necesitas saber con certeza qué imagen está corriendo. ¿Qué dato te lo garantiza?",
        options: [
          "La etiqueta `latest`.",
          "La etiqueta `1.4`, porque es una versión.",
          "El digest `sha256:...` de la imagen.",
        ],
        answer: 2,
        explanation: "Las etiquetas son carteles que se pueden mover; incluso `1.4` puede apuntar a otra imagen si alguien la vuelve a publicar. Solo el digest identifica el contenido exacto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes elegir una imagen. Ahora vas a seguir a un contenedor durante toda su vida: cómo leer lo que dice, cómo entrar en él y qué significa cuando se apaga solo.",
      },
    ],
    keyTakeaways: [
      "Las imágenes se guardan en registros; si no indicas uno, Docker usa Docker Hub.",
      "Sin etiqueta, Docker asume `latest`, que cambia sin aviso: fija siempre una versión.",
      "El digest es la huella del contenido exacto y nunca cambia.",
      "Prefiere imágenes oficiales o de publicadores verificados.",
    ],
  },
  {
    slug: "docker-ciclo-de-vida-de-un-contenedor",
    title: "El ciclo de vida de un contenedor",
    summary: "Logs, exec, estados y códigos de salida: cómo seguir a un contenedor, entender por qué se apagó y elegir una política de reinicio.",
    skillId: "docker",
    level: "principiante",
    minutes: 8,
    module: "El día a día con contenedores",
    objective: "seguir los logs de un contenedor, entrar a él, interpretar su código de salida y elegir una política de reinicio.",
    blocks: [
      {
        type: "p",
        text: "Arrancas el contenedor de tu API, haces `docker ps` y no aparece. Con `docker ps -a` sí está, pero dice «Exited (1)». ¿Se rompió Docker? ¿Se rompió tu app? Para responder necesitas entender cómo vive y muere un contenedor.",
      },
      {
        type: "term",
        term: "Proceso principal (PID 1)",
        definition: "el programa que el contenedor ejecuta al arrancar. El contenedor vive mientras ese programa siga corriendo y se apaga cuando termina.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un contenedor es como una función de teatro con un solo actor protagonista. Mientras el protagonista está en escena, la función sigue. Si se va, se bajan las luces, aunque queden extras en el escenario. Ese protagonista es el proceso principal.",
      },
      { type: "h2", text: "Los estados de un contenedor" },
      {
        type: "diagram",
        caption: "Un contenedor se crea, corre, se detiene y se puede volver a arrancar o borrar.",
        layout: "flow",
        nodes: [
          { label: "created", sub: "creado, sin arrancar" },
          { label: "running", sub: "su PID 1 está vivo", highlight: true },
          { label: "exited", sub: "el PID 1 terminó" },
          { label: "borrado", sub: "docker rm" },
        ],
      },
      {
        type: "p",
        text: "Cuando el proceso principal termina, el contenedor pasa a `exited` y guarda un **código de salida**: un número que el programa devuelve al terminar. Ese número es la primera pista de qué pasó.",
      },
      {
        type: "compare",
        caption: "Códigos de salida que vas a ver seguido",
        columns: ["Qué suele significar"],
        rows: [
          { label: "0", values: ["Terminó bien: la tarea se completó."] },
          { label: "1", values: ["Error de la app: mira los logs."] },
          { label: "137", values: ["Lo mataron a la fuerza (SIGKILL), muchas veces por quedarse sin memoria."] },
          { label: "143", values: ["Terminó al recibir la orden de apagarse (SIGTERM)."] },
        ],
      },
      { type: "h2", text: "Mirar adentro: logs y exec" },
      {
        type: "code",
        lang: "bash",
        code: `docker logs api               # todo lo que la app escribió en pantalla
docker logs -f --tail 50 api  # las últimas 50 líneas y sigue mostrando
docker exec -it api sh        # abre una terminal dentro del contenedor
docker inspect api --format '{{.State.Status}} {{.State.ExitCode}}'
docker stats --no-stream      # memoria y CPU de cada contenedor`,
        caption: "Las cinco herramientas para saber qué le pasa a un contenedor.",
      },
      {
        type: "p",
        text: "`docker logs` muestra lo que tu app escribe en la salida estándar, es decir, lo que imprimiría en la terminal. Por eso en contenedores las apps deben escribir sus logs en pantalla y no en archivos. `docker exec` ejecuta un comando dentro de un contenedor que ya está corriendo; con `sh` abres una terminal para mirar.",
      },
      {
        type: "check",
        question: "Tu API aparece como `Exited (1)` segundos después de arrancar. ¿Qué haces primero?",
        options: [
          "Reinstalar Docker, porque un contenedor que se cierra solo suele indicar una instalación dañada.",
          "Mirar `docker logs api`: el código 1 indica un error de la app y el mensaje suele estar en los logs.",
          "Aumentar la memoria del contenedor, porque el código 1 indica que el sistema lo mató por falta de memoria.",
        ],
        answer: 1,
        explanation: "El 1 es un error de la propia app, como una variable de configuración que falta. Los logs del intento fallido muestran el mensaje. La falta de memoria suele verse como 137.",
      },
      { type: "h2", text: "Que vuelva a arrancar solo" },
      {
        type: "p",
        text: "En un servidor quieres que, si la app se cae o la máquina se reinicia, el contenedor vuelva solo. Para eso existe la opción `--restart`.",
      },
      {
        type: "list",
        items: [
          "`no` (por defecto): nunca reinicia.",
          "`on-failure:5`: reinicia solo si terminó con error, hasta cinco veces.",
          "`unless-stopped`: reinicia siempre, salvo que tú lo hayas detenido. La opción más sensata en un servidor.",
          "`always`: reinicia siempre, incluso si lo detuviste, cuando Docker vuelve a arrancar.",
        ],
      },
      {
        type: "try",
        prompt: "Ejecuta `docker run --name prueba alpine:3.22 sh -c \"echo hola; exit 3\"`. Después mira `docker ps -a` y `docker logs prueba`. ¿Qué estado y qué código ves? Bórralo al final con `docker rm prueba`.",
        answer: "Verás `Exited (3)`: el proceso principal imprimió «hola» y terminó con el código 3. `docker logs prueba` muestra «hola» aunque el contenedor ya no esté corriendo: los logs se guardan hasta que borras el contenedor.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No «arregles» un contenedor entrando con `docker exec` y cambiando archivos a mano. Lo que cambies se pierde al recrearlo. La forma correcta es corregir la imagen o la configuración y volver a crear el contenedor: trátalos como piezas reemplazables.",
      },
      {
        type: "check",
        question: "Un worker termina con código 137 cada vez que procesa un archivo grande. ¿Qué es lo más probable?",
        options: [
          "El archivo tiene un error de formato y la app lo rechaza al leerlo.",
          "El proceso se quedó sin memoria y el sistema lo mató a la fuerza.",
          "Alguien ejecutó `docker stop` sobre el contenedor mientras procesaba.",
        ],
        answer: 1,
        explanation: "137 es 128 + 9, la señal SIGKILL: el proceso no pudo terminar por sí mismo. Con archivos grandes, la causa típica es la falta de memoria. Un `docker stop` normal suele dejar 143 si la app se apaga a tiempo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes seguir y diagnosticar un contenedor. En la próxima lección vas a configurarlo: cómo llega el tráfico desde afuera y cómo le pasas datos como la dirección de la base de datos sin tocar la imagen.",
      },
    ],
    keyTakeaways: [
      "El contenedor vive mientras vive su proceso principal (PID 1).",
      "El código de salida es la primera pista: 1 es error de la app y 137, muerte forzada, a menudo por memoria.",
      "`docker logs` y `docker exec` son tus herramientas para mirar adentro.",
      "En servidores, `--restart unless-stopped` hace que el contenedor vuelva solo.",
    ],
  },
  {
    slug: "docker-puertos-y-variables-de-entorno",
    title: "Puertos y variables de entorno",
    summary: "Publica puertos sin exponer tu base de datos a toda la red, haz que tu app escuche en 0.0.0.0 y configúrala con variables de entorno.",
    skillId: "docker",
    level: "principiante",
    minutes: 7,
    module: "El día a día con contenedores",
    objective: "publicar un puerto sin exponerlo a toda la red y configurar un contenedor con variables de entorno.",
    blocks: [
      {
        type: "p",
        text: "Levantas Postgres para desarrollar con `-p 5432:5432` y te olvidas. Estás en el wifi de un café. Cualquiera en esa red puede intentar conectarse a tu base, porque el puerto quedó abierto hacia afuera. Publicar un puerto parece simple, pero tiene detalles que conviene conocer.",
      },
      {
        type: "term",
        term: "Puerto",
        definition: "un número que identifica a un programa dentro de una computadora en la red. La máquina es el edificio; el puerto, el número de departamento.",
      },
      {
        type: "term",
        term: "Interfaz de red",
        definition: "cada conexión de red de la máquina, como el wifi o la red interna `127.0.0.1` (localhost), que solo es accesible desde la propia máquina.",
      },
      { type: "h2", text: "Publicar un puerto con cuidado" },
      {
        type: "callout",
        tone: "analogy",
        text: "Publicar un puerto es como poner un portero que recibe a las visitas en la entrada del edificio (tu máquina) y las lleva a un departamento (el contenedor). `-p 8080:80` le dice: «quien toque el timbre 8080, llévalo al departamento 80». Si no aclaras qué puerta del edificio usar, atiende en todas.",
      },
      {
        type: "list",
        items: [
          "`-p 8080:80`: escucha en todas las interfaces de tu máquina. Cualquiera en tu red puede entrar.",
          "`-p 127.0.0.1:8080:80`: solo desde tu propia máquina. Lo ideal para desarrollar.",
          "Sin `-p`: nada de afuera llega al contenedor. Lo correcto para una base de datos en producción.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "En Linux, Docker crea sus propias reglas de red para los puertos publicados, y esas reglas pueden saltarse firewalls como ufw. Que tu firewall bloquee el 5432 no significa que el contenedor esté protegido. Publica en `127.0.0.1` o no publiques.",
      },
      {
        type: "check",
        question: "Necesitas conectarte con un cliente gráfico a un Postgres en contenedor, solo desde tu portátil. ¿Qué opción usas?",
        options: [
          "`-p 5432:5432`, porque es la más simple y solo acepta conexiones locales.",
          "`-p 127.0.0.1:5432:5432`, para que solo tu máquina pueda conectarse.",
          "No publicar el puerto y desactivar el firewall de la portátil.",
        ],
        answer: 1,
        explanation: "Ligar el puerto a `127.0.0.1` lo deja disponible para tu máquina y cerrado para el resto de la red. `-p 5432:5432` lo abre en todas las interfaces, incluido el wifi del café.",
      },
      { type: "h2", text: "Tu app debe escuchar en 0.0.0.0" },
      {
        type: "p",
        text: "Este error confunde a casi todo el mundo una vez. Publicas el puerto bien, pero el navegador no conecta. La causa: tu app escucha en `127.0.0.1` **dentro** del contenedor. Ese localhost es el del contenedor, así que solo acepta conexiones que nacen adentro. El tráfico que trae Docker viene de afuera y es rechazado.",
      },
      {
        type: "p",
        text: "La solución es que la app escuche en `0.0.0.0`, que significa «en todas las interfaces del contenedor». No es inseguro: quién llega de afuera lo decides con `-p`, no con la dirección de escucha. Por eso verás comandos como `uvicorn main:app --host 0.0.0.0`.",
      },
      { type: "h2", text: "Configurar sin tocar la imagen" },
      {
        type: "p",
        text: "La misma imagen debe servir en tu portátil, en pruebas y en producción. Lo que cambia entre esos lugares, como la dirección de la base de datos o el nivel de logs, se pasa al arrancar con **variables de entorno**.",
      },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un par nombre=valor que el sistema le entrega a un programa al arrancar, como `LOG_LEVEL=debug`. La app lo lee y se configura.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Una por una
docker run -d --name api -p 127.0.0.1:8000:8000 \\
  -e LOG_LEVEL=debug \\
  -e DATABASE_URL=postgres://app:secreto@db:5432/app \\
  ghcr.io/acme/api:1.4.2

# Todas desde un archivo (una variable por línea)
docker run -d --env-file .env.local ghcr.io/acme/api:1.4.2`,
        caption: "La imagen es la misma; la configuración llega desde afuera.",
      },
      {
        type: "try",
        prompt: "Corre `docker run --rm -e SALUDO=hola alpine:3.22 sh -c 'echo $SALUDO desde el contenedor'`. Después cambia el valor de `SALUDO` y vuelve a correrlo. ¿Cambiaste la imagen?",
        answer: "No: la imagen `alpine:3.22` es la misma las dos veces. Solo cambió la variable que le pasaste al arrancar. Así se configura una misma imagen para distintos entornos.",
      },
      {
        type: "check",
        question: "Tu compañero quiere crear una imagen distinta para desarrollo y otra para producción solo porque cambia la URL de la base de datos. ¿Qué le sugieres?",
        options: [
          "Que lo haga: cada entorno necesita su propia imagen.",
          "Una sola imagen y la URL como variable de entorno al arrancar el contenedor.",
          "Escribir la URL de producción en el código y cambiarla a mano en desarrollo.",
        ],
        answer: 1,
        explanation: "Si la imagen es la misma en todos lados, lo que probaste es lo que despliegas. La configuración que cambia va en variables de entorno. Escribirla en el código obliga a reconstruir y es fácil equivocarse.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Las variables de entorno son cómodas, pero cualquiera con acceso a `docker inspect` puede verlas. Para contraseñas en producción hay opciones mejores, como secretos montados como archivos; las vas a ver en Compose y en seguridad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya recibe tráfico y configuración. Pero si la base de datos corre en un contenedor y lo borras, se van todos los datos. La próxima lección resuelve eso con volúmenes.",
      },
    ],
    keyTakeaways: [
      "`-p HOST:CONTENEDOR` publica un puerto; sin IP, queda abierto en todas las interfaces.",
      "Para desarrollar, publica en `127.0.0.1`; las bases de datos en producción no se publican.",
      "Dentro del contenedor, la app debe escuchar en `0.0.0.0`.",
      "Una sola imagen para todos los entornos: lo que cambia se pasa con variables de entorno.",
    ],
  },
];

export default lessons;
