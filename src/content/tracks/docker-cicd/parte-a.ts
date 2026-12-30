import type { Lesson } from "../../types";

/** Docker, CI/CD y observabilidad — Primeros pasos e integración continua. Plan: docs/curriculum/docker-ci-cd-y-observabilidad.md */
const lessons: Lesson[] = [
  {
    slug: "devops-del-codigo-a-produccion",
    title: "Del código a producción",
    summary: "Qué problema resuelve DevOps: el largo camino de un cambio desde tu computadora hasta los usuarios, y cómo automatizarlo paso a paso.",
    skillId: "devops",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve DevOps y nombrar las etapas por las que pasa un cambio hasta llegar a los usuarios.",
    blocks: [
      {
        type: "p",
        text: "Imagina una app de delivery. Un programador arregla un error en el cálculo del costo de envío. El arreglo tarda una hora. Pero llega a los usuarios tres semanas después, porque alguien tiene que copiar archivos al servidor a mano, un viernes a la noche, rezando para que nada se rompa.",
      },
      {
        type: "p",
        text: "Y a veces se rompe: «en mi máquina funcionaba». En el servidor había otra versión de una librería, o faltaba una variable de configuración. Nadie sabe bien qué cambió ni cómo volver atrás.",
      },
      {
        type: "term",
        term: "Producción",
        definition: "el lugar donde corre la versión de tu app que usan los clientes reales. Si algo falla ahí, lo sufre la gente.",
      },
      {
        type: "term",
        term: "DevOps",
        definition: "una forma de trabajar en la que quienes desarrollan y quienes operan el sistema comparten la responsabilidad de llevar cambios a producción de forma frecuente, automática y segura.",
      },
      { type: "h2", text: "El camino de un cambio" },
      {
        type: "p",
        text: "Todo cambio recorre el mismo camino: lo escribes, se revisa, se prueba, se empaqueta, se publica y después se vigila que funcione. DevOps no inventa ese camino. Lo que hace es convertir cada paso manual en uno automático y repetible.",
      },
      {
        type: "diagram",
        caption: "Las etapas que vas a automatizar en esta ruta. Cada una tiene su módulo.",
        layout: "flow",
        nodes: [
          { label: "Código", sub: "un cambio en Git" },
          { label: "Integración", sub: "tests automáticos" },
          { label: "Empaquetado", sub: "imagen de contenedor" },
          { label: "Despliegue", sub: "llega a producción", highlight: true },
          { label: "Observación", sub: "¿funciona de verdad?" },
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una panadería que pasa de amasar a mano a tener una línea de producción. La receta es la misma, pero cada pan sale igual, se nota enseguida si una tanda salió mal y se puede producir todos los días sin depender de que el maestro panadero esté inspirado. Esa línea es lo que vas a construir.",
      },
      {
        type: "check",
        question: "Una empresa sube cambios una vez al mes, todos juntos, y cada subida termina con horas de errores. ¿Qué recomendaría alguien con mentalidad DevOps?",
        options: [
          "Subir cambios con menos frecuencia, para tener más tiempo de probar cada paquete a mano.",
          "Subir cambios más pequeños y más seguido, con pasos automáticos que los prueben siempre igual.",
          "Contratar a una persona dedicada solo a copiar archivos al servidor, siempre con la misma lista de pasos.",
        ],
        answer: 1,
        explanation: "Juntar muchos cambios hace que cada subida sea más riesgosa y más difícil de depurar. Cambios chicos, frecuentes y probados de forma automática son más fáciles de revisar y de deshacer.",
      },
      { type: "h2", text: "Las tres piezas de esta ruta" },
      {
        type: "list",
        items: [
          "**Contenedores (Docker):** empaquetar la app con todo lo que necesita, para que corra igual en cualquier lado.",
          "**CI/CD:** una cadena automática que prueba, empaqueta y publica cada cambio.",
          "**Observabilidad:** saber qué está pasando con la app en producción, antes de que te lo cuente un cliente enojado.",
        ],
      },
      {
        type: "p",
        text: "Las tres se necesitan entre sí. Sin contenedores, el pipeline no sabe en qué entorno corre la app. Sin pipeline, publicar sigue siendo manual. Sin observabilidad, publicas rápido pero a ciegas.",
      },
      {
        type: "try",
        prompt: "Piensa en el último proyecto que publicaste (o en uno imaginario). Escribe los pasos que hiciste desde que terminaste el código hasta que alguien lo pudo usar. ¿Cuáles fueron manuales?",
        answer: "Suele aparecer algo así: correr los tests a mano (o no correrlos), compilar en tu computadora, copiar archivos por FTP o SSH, reiniciar el servidor y entrar a la app para ver si anda. Cada paso manual es un lugar donde alguien puede olvidarse de algo. Esta ruta reemplaza cada uno por un paso automático.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "DevOps no es un puesto ni una herramienta que se compra. Si un equipo «tiene a la persona de DevOps» que hace todos los despliegues mientras el resto programa sin mirar producción, el problema sigue igual, solo que con otro nombre.",
      },
      {
        type: "check",
        question: "¿Cuál de estas situaciones muestra mejor la idea de DevOps?",
        options: [
          "El equipo de desarrollo entrega el código y el equipo de operaciones se ocupa de que funcione.",
          "Cada cambio pasa por los mismos pasos automáticos y quien lo escribió mira cómo se comporta en producción.",
          "Se compra una herramienta cara de despliegue y se la deja configurada por un proveedor externo que la opera.",
        ],
        answer: 1,
        explanation: "DevOps es responsabilidad compartida más automatización. Separar «los que programan» de «los que operan» es justo el problema que viene a resolver.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El primer paso para que tu app corra igual en todos lados es empaquetarla. En la próxima lección vas a ver qué es un contenedor y por qué terminó con el «en mi máquina funciona».",
      },
    ],
    keyTakeaways: [
      "Producción es donde corre la app que usan los clientes reales.",
      "DevOps es responsabilidad compartida y automatización del camino del código a producción.",
      "Cambios pequeños y frecuentes son menos riesgosos que grandes entregas mensuales.",
      "Contenedores, CI/CD y observabilidad son las tres piezas que se necesitan entre sí.",
    ],
  },
  {
    slug: "devops-contenedores-en-cinco-minutos",
    title: "Contenedores: tu app en una caja",
    summary: "Qué es un contenedor, en qué se diferencia de una máquina virtual y qué son una imagen y un registro, con ejemplos simples.",
    skillId: "devops",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué es un contenedor, en qué se diferencia de una máquina virtual y distinguir imagen, contenedor y registro.",
    blocks: [
      {
        type: "p",
        text: "Tu API funciona con Node 24 en tu computadora. El servidor tiene Node 18. Tu compañera usa Windows y tú Linux. Cada diferencia es una oportunidad para que algo falle. ¿Y si pudieras mandar la app junto con su propio Node, sus librerías y su configuración, todo en un solo paquete?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los contenedores de los barcos. Antes, cada carga (bolsas, cajas, barriles) se subía distinto. Con el contenedor estándar, al barco, al tren y al camión no les importa qué hay adentro: todos saben moverlo igual. Un contenedor de software hace lo mismo con tu app.",
      },
      {
        type: "term",
        term: "Contenedor",
        definition: "un programa que corre aislado del resto de la computadora, con sus propios archivos y librerías, como si estuviera solo en la máquina.",
      },
      { type: "h2", text: "Contenedor frente a máquina virtual" },
      {
        type: "p",
        text: "Una máquina virtual simula una computadora completa, con su propio sistema operativo adentro. Es pesada: ocupa gigas y tarda en arrancar. Un contenedor no simula nada: es un proceso normal al que el sistema operativo le pone paredes para que no vea a los demás. Por eso arranca en uno o dos segundos y ocupa mucho menos.",
      },
      {
        type: "compare",
        caption: "Máquina virtual y contenedor resuelven problemas parecidos con costos distintos",
        columns: ["Máquina virtual", "Contenedor"],
        rows: [
          { label: "Qué lleva adentro", values: ["Un sistema operativo entero", "Solo tu app y sus librerías"] },
          { label: "Tiempo de arranque", values: ["Minutos", "Uno o dos segundos"] },
          { label: "Tamaño típico", values: ["Varios gigas", "Decenas o cientos de megas"] },
          { label: "Aislamiento", values: ["Muy fuerte", "Bueno, pero comparte el núcleo del sistema"] },
        ],
      },
      {
        type: "p",
        text: "Linux construye esas paredes con dos herramientas: los **namespaces**, que le dan al proceso su propia vista de archivos, red y procesos, y los **cgroups**, que limitan cuánta CPU y memoria puede usar. No necesitas manejarlos a mano: Docker lo hace por ti.",
      },
      {
        type: "check",
        question: "Un equipo necesita correr un programa que solo funciona en Windows, en un servidor Linux. ¿Qué le sirve?",
        options: [
          "Un contenedor, porque empaqueta todo lo que el programa necesita y funciona en cualquier sistema.",
          "Una máquina virtual con Windows, porque un contenedor comparte el núcleo del sistema que lo aloja.",
          "Ninguna de las dos: un servidor Linux no puede ejecutar nada de Windows de ninguna forma.",
        ],
        answer: 1,
        explanation: "Los contenedores comparten el núcleo del sistema anfitrión: un contenedor en Linux corre programas de Linux. Para otro sistema operativo completo necesitas una máquina virtual.",
      },
      { type: "h2", text: "Imagen, contenedor y registro" },
      {
        type: "term",
        term: "Imagen",
        definition: "el paquete congelado con tu app y todo lo que necesita. No cambia. A partir de ella se crean contenedores.",
      },
      {
        type: "term",
        term: "Registro",
        definition: "un servicio donde se guardan y se comparten imágenes, como Docker Hub o GitHub Container Registry. Subes con `push` y bajas con `pull`.",
      },
      {
        type: "p",
        text: "La relación es como la de una receta y los platos: la imagen es la receta, cada contenedor es un plato servido a partir de ella. Puedes servir diez platos de la misma receta. Si un plato se cae, la receta sigue intacta.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Bajar una imagen del registro y crear un contenedor con ella
docker run --rm -p 8080:80 nginx:1.27

# En otra terminal: ver los contenedores que están corriendo
docker ps`,
        caption: "Un servidor web funcionando en segundos, sin instalar nada más.",
      },
      {
        type: "p",
        text: "`docker run` busca la imagen `nginx:1.27`; si no la tienes, la baja del registro. `-p 8080:80` conecta el puerto 8080 de tu computadora con el 80 del contenedor, así que puedes abrir `localhost:8080`. `--rm` borra el contenedor al apagarlo. La parte después de los dos puntos, `1.27`, es la **etiqueta**: la versión de la imagen.",
      },
      {
        type: "try",
        prompt: "Si borras un contenedor de una base de datos, ¿qué pasa con los datos que guardó adentro? ¿Y con la imagen?",
        answer: "Los datos escritos dentro del contenedor se pierden con él, porque cada contenedor tiene una capa propia para escribir que desaparece al borrarlo. La imagen no cambia. Por eso los datos que deben sobrevivir se guardan en volúmenes, como vas a ver en la lección de Compose.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar la etiqueta `latest` pensando que significa «la última versión estable». Es solo un nombre por defecto y puede apuntar a cosas distintas cada día. En producción usa siempre una versión explícita.",
      },
      {
        type: "check",
        question: "Tu servidor corre `mi-api:latest`. Un compañero sube una imagen nueva con la misma etiqueta y el servidor se reinicia. ¿Qué versión corre ahora?",
        options: [
          "La misma de antes, porque `latest` siempre apunta a la versión estable que se marcó como lista.",
          "Probablemente la nueva, si el servidor volvió a bajar la imagen: `latest` apunta a lo último subido con ese nombre.",
          "Ninguna: Docker no permite dos imágenes con la misma etiqueta, así que la subida del compañero falló.",
        ],
        answer: 1,
        explanation: "Una etiqueta es solo un nombre que se puede reasignar. Con `latest`, lo que corre depende de cuándo se bajó la imagen. Con una versión explícita, como `mi-api:1.4.0`, sabes exactamente qué corre.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes usar imágenes de otros. En la próxima lección vas a construir la tuya con un Dockerfile, y a hacerla pequeña y segura desde el principio.",
      },
    ],
    keyTakeaways: [
      "Un contenedor es un proceso aislado que lleva su app y sus librerías, y comparte el núcleo del sistema.",
      "Es mucho más liviano que una máquina virtual, pero no puede correr otro sistema operativo.",
      "La imagen es la receta inmutable; el contenedor, una copia en marcha; el registro, donde se guardan.",
      "Usa etiquetas de versión explícitas en lugar de `latest`.",
    ],
  },
  {
    slug: "devops-dockerfile-multi-stage",
    title: "Un Dockerfile pequeño y seguro",
    summary: "Cómo leer y escribir un Dockerfile multi-stage para una API en Node: caché de capas, imagen final mínima, .dockerignore y usuario sin root.",
    skillId: "devops",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "leer un Dockerfile multi-stage, ordenar sus pasos para aprovechar la caché y ejecutar la app sin root.",
    blocks: [
      {
        type: "p",
        text: "Tu primera imagen funciona, pero pesa 1,2 GB, tarda cinco minutos en construirse cada vez que cambias una coma y adentro tiene compiladores, tests y hasta tu archivo `.env` con contraseñas. Con unos pocos cambios puede pesar una fracción, construirse en segundos y no llevar nada que no use.",
      },
      {
        type: "term",
        term: "Dockerfile",
        definition: "un archivo de texto con las instrucciones, paso por paso, para construir una imagen.",
      },
      {
        type: "term",
        term: "Capa",
        definition: "el resultado guardado de cada instrucción del Dockerfile. Docker reutiliza las capas que no cambiaron, y eso se llama caché.",
      },
      { type: "h2", text: "El orden importa: la caché" },
      {
        type: "p",
        text: "Docker revisa las instrucciones de arriba hacia abajo. Mientras nada cambió, reutiliza la capa guardada. Apenas una cambia, rehace esa y todas las que siguen. Por eso conviene poner primero lo que cambia poco, como la lista de dependencias, y al final lo que cambia siempre: tu código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como armar una torre de bloques: si cambias el bloque de arriba, solo rehaces ese. Si cambias uno de abajo, se cae todo lo que estaba encima. Las dependencias van abajo porque cambian poco; tu código, arriba.",
      },
      {
        type: "check",
        question: "Un Dockerfile hace `COPY . .` y después `RUN npm ci`. Cambias una línea de tu código. ¿Qué pasa en el próximo build?",
        options: [
          "Solo se copia el archivo que cambió, y `npm ci` y el resto de las capas se reutilizan desde la caché.",
          "Se reinstalan todas las dependencias: la capa de `COPY . .` cambió y todo lo de abajo se rehace.",
          "Docker detecta que las dependencias no cambiaron y se salta `npm ci`, porque `package.json` es igual.",
        ],
        answer: 1,
        explanation: "Al copiar todo junto, cualquier cambio invalida esa capa y las siguientes, incluida la instalación. Copiando primero `package.json` y `package-lock.json`, `npm ci` solo se repite cuando cambian las dependencias.",
      },
      { type: "h2", text: "Dos etapas: construir y servir" },
      {
        type: "p",
        text: "Para compilar necesitas herramientas que después no usas: TypeScript, dependencias de desarrollo, a veces un compilador de C. Un **build multi-stage** usa una etapa para construir y otra, limpia, para la imagen final. De la primera solo se copia el resultado.",
      },
      {
        type: "code",
        lang: "dockerfile",
        code: `# Etapa 1: instalar y compilar
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev
# Etapa 2: solo lo necesario para correr
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER node
CMD ["node", "dist/server.js"]`,
        caption: "La imagen final no tiene TypeScript, tests ni dependencias de desarrollo.",
      },
      {
        type: "p",
        text: "`FROM ... AS build` empieza la primera etapa y le pone nombre. Copia primero las listas de dependencias y corre `npm ci`, que instala exactamente lo que dice el lockfile. Después copia el código, compila y `npm prune --omit=dev` borra lo que solo servía para desarrollar.",
      },
      {
        type: "p",
        text: "El segundo `FROM` arranca de cero. `COPY --from=build` trae solo `node_modules` y `dist`. `USER node` hace que la app corra con un usuario sin privilegios, que ya viene en la imagen oficial de Node. `CMD` dice qué comando ejecutar al arrancar.",
      },
      {
        type: "term",
        term: "Root",
        definition: "el usuario administrador de Linux, que puede hacer cualquier cosa. Si alguien toma control de una app que corre como root, tiene mucho más poder para hacer daño.",
      },
      { type: "h2", text: "Lo que nunca debe entrar a la imagen" },
      {
        type: "p",
        text: "`COPY . .` copia todo lo que está en la carpeta, incluido lo que no quieres. El archivo `.dockerignore` funciona como `.gitignore`: lista lo que Docker debe ignorar.",
      },
      {
        type: "code",
        lang: "text",
        code: `node_modules
dist
.git
.env
*.log`,
        caption: "Un .dockerignore mínimo para un proyecto de Node.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cualquier persona que pueda bajar tu imagen puede abrirla y leer cada archivo de cada capa. Si un `.env` con contraseñas entró en algún paso, borrarlo en un paso posterior no alcanza: sigue guardado en la capa anterior. Hay que evitar que entre.",
      },
      {
        type: "try",
        prompt: "Revisa el Dockerfile de arriba: ¿qué tres cosas hacen que la imagen final sea más chica y más segura que una de una sola etapa con `COPY . .` al principio?",
        answer: "1) La etapa final no tiene herramientas de compilación ni dependencias de desarrollo. 2) Solo se copian `node_modules` de producción y `dist`, no el código fuente ni los tests. 3) Corre como `USER node` y no como root. Además, con el `.dockerignore`, los secretos locales nunca entran.",
      },
      {
        type: "check",
        question: "Tu Dockerfile copia el `.env` en un paso y lo borra con `RUN rm .env` en el siguiente. ¿Está a salvo la contraseña?",
        options: [
          "Sí, porque el archivo ya no existe en la imagen final y `docker run` no lo puede ver.",
          "No, porque sigue guardado en la capa donde se copió, y cualquiera con la imagen puede leerlo.",
          "Sí, siempre que la imagen esté en un registro privado al que solo accede tu propio equipo.",
        ],
        answer: 1,
        explanation: "Cada capa guarda sus archivos; borrar en otra capa solo lo oculta. Un registro privado reduce quién lo ve, pero no lo elimina. La solución es `.dockerignore` y pasar secretos en tiempo de ejecución.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Una app real casi nunca vive sola: necesita una base de datos, a veces una caché. En la próxima lección vas a levantar todo junto con un solo comando usando Docker Compose.",
      },
    ],
    keyTakeaways: [
      "Ordena el Dockerfile de lo que cambia poco a lo que cambia mucho para aprovechar la caché.",
      "Un build multi-stage separa la etapa de compilación de una imagen final mínima.",
      "Corre la app con un usuario sin privilegios (`USER`), no como root.",
      "Usa `.dockerignore`: lo que entra en una capa queda en la imagen aunque lo borres después.",
    ],
  },
  {
    slug: "devops-compose-entorno-local",
    title: "Tu entorno local con Compose",
    summary: "Levanta una API y su base de datos con Docker Compose, conecta los servicios por nombre y guarda los datos en un volumen.",
    skillId: "devops",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "levantar una API y su base de datos con Docker Compose y guardar los datos en un volumen.",
    blocks: [
      {
        type: "p",
        text: "Entra una persona nueva al equipo. Para correr el proyecto tiene que instalar PostgreSQL, la versión justa de Node, crear la base, configurar contraseñas… y pierde el primer día entero. Con Compose, el equipo describe todo en un archivo y la persona nueva escribe un solo comando.",
      },
      {
        type: "term",
        term: "Docker Compose",
        definition: "una herramienta de Docker que lee un archivo `compose.yaml` con varios contenedores y los levanta, conecta y apaga juntos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Compose es como la partitura de una orquesta: dice qué instrumentos tocan, en qué orden entran y cómo se coordinan. Cada músico (contenedor) sabe su parte, pero la partitura hace que suenen juntos.",
      },
      { type: "h2", text: "Un archivo, dos servicios" },
      {
        type: "code",
        lang: "yaml",
        code: `services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://app:secreto@db:5432/app
    depends_on: [db]
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secreto
    volumes: ["datos-db:/var/lib/postgresql/data"]
volumes:
  datos-db:`,
        caption: "La API se construye con tu Dockerfile; la base usa la imagen oficial de PostgreSQL.",
      },
      {
        type: "p",
        text: "Cada entrada de `services` es un contenedor. `api` se construye con el Dockerfile de la carpeta (`build: .`) y publica el puerto 3000. `db` usa una imagen ya hecha. `depends_on` hace que la base arranque antes que la API.",
      },
      {
        type: "p",
        text: "Fíjate en la dirección de la base: `@db:5432`. Compose crea una red privada donde cada servicio se encuentra por su nombre. Desde la API, la base se llama `db`, no `localhost`.",
      },
      {
        type: "check",
        question: "Dentro del contenedor `api`, la app intenta conectarse a `localhost:5432` y falla. ¿Por qué?",
        options: [
          "Porque PostgreSQL todavía no está instalado en tu computadora, y el contenedor usa el de la máquina.",
          "Porque dentro de un contenedor `localhost` es el propio contenedor de la API; la base está en `db`.",
          "Porque falta publicar el puerto 5432 con `ports`; sin eso ningún otro contenedor puede llegar a la base.",
        ],
        answer: 1,
        explanation: "Cada contenedor tiene su propio `localhost`. Para hablar con otro servicio de Compose se usa su nombre. Publicar el puerto solo sirve para entrar desde tu computadora, no entre contenedores.",
      },
      { type: "h2", text: "Datos que sobreviven: volúmenes" },
      {
        type: "term",
        term: "Volumen",
        definition: "un espacio de almacenamiento que Docker guarda fuera del contenedor. Si borras el contenedor, los datos del volumen siguen ahí.",
      },
      {
        type: "p",
        text: "La línea `datos-db:/var/lib/postgresql/data` dice: «guarda la carpeta donde PostgreSQL escribe sus datos en el volumen `datos-db`». Así puedes apagar, borrar y recrear el contenedor de la base sin perder los pedidos de prueba que cargaste.",
      },
      {
        type: "code",
        lang: "bash",
        code: `docker compose up -d      # levanta todo en segundo plano
docker compose logs -f api   # sigue los logs de la API
docker compose down       # apaga y borra contenedores (el volumen queda)
docker compose down -v    # también borra los volúmenes: ¡datos incluidos!`,
        caption: "Los cuatro comandos que más vas a usar.",
      },
      {
        type: "try",
        prompt: "Agrega mentalmente un tercer servicio, una caché Redis, al archivo de arriba. ¿Qué escribirías y cómo la encontraría la API?",
        answer: "Algo como `cache:` con `image: redis:8` dentro de `services`. La API la encontraría por su nombre, por ejemplo con `REDIS_URL: redis://cache:6379`. Si la API la necesita al arrancar, sumas `cache` a su `depends_on`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La contraseña escrita en `compose.yaml` está bien solo para tu entorno local con datos de prueba. Nunca uses ese archivo con contraseñas reales ni lo uses como forma de desplegar a producción: ahí la configuración y los secretos se manejan aparte, como vas a ver más adelante.",
      },
      {
        type: "check",
        question: "Corres `docker compose down -v` para «empezar de cero». ¿Qué pierdes?",
        options: [
          "Nada, porque los volúmenes siempre se conservan y `-v` solo muestra más detalle en la salida.",
          "Los contenedores y también los datos guardados en los volúmenes, como la base de datos local.",
          "Solo las imágenes que construiste, que se vuelven a generar en el próximo `docker compose up`.",
        ],
        answer: 1,
        explanation: "`-v` borra los volúmenes declarados en el archivo. Sin `-v`, `down` borra los contenedores pero los datos quedan.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya corre igual en cualquier computadora. Ahora falta que cada cambio se pruebe solo, sin depender de que alguien se acuerde. Ese es el trabajo de la integración continua.",
      },
    ],
    keyTakeaways: [
      "Compose describe varios contenedores en `compose.yaml` y los maneja con un comando.",
      "Dentro de la red de Compose, los servicios se encuentran por su nombre, no por `localhost`.",
      "Los volúmenes guardan datos fuera del contenedor; `down -v` los borra.",
      "Compose es para desarrollo local; las contraseñas reales no van en ese archivo.",
    ],
  },
  {
    slug: "devops-integracion-continua",
    title: "Integración continua: integrar seguido",
    summary: "Qué es la integración continua, por qué conviene integrar cambios pequeños varias veces al día y en qué se diferencia de la entrega continua.",
    skillId: "devops",
    level: "principiante",
    minutes: 7,
    module: "Integración continua",
    objective: "explicar qué es CI, por qué los cambios pequeños e integrados seguido reducen problemas y diferenciar CI, entrega y despliegue continuos.",
    blocks: [
      {
        type: "p",
        text: "Dos programadores trabajan tres semanas cada uno en su rama. El día que juntan su trabajo aparecen cuarenta conflictos, los tests no pasan y nadie sabe qué cambio rompió qué. Pierden dos días en «integrar». Ese día existe en muchos equipos, y tiene solución.",
      },
      {
        type: "term",
        term: "Integración continua (CI)",
        definition: "la práctica de unir los cambios de todos a la rama principal varias veces por día, y que cada cambio se compruebe automáticamente con build y tests.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como lavar los platos después de cada comida en lugar de una vez por semana. Lavar un plato es rápido. Lavar la pila de siete días, con la comida pegada, es un fin de semana arruinado. Integrar seguido es lavar a medida.",
      },
      { type: "h2", text: "Las reglas de la CI" },
      {
        type: "list",
        items: [
          "Los cambios son pequeños y se unen a la rama principal al menos una vez por día.",
          "Cada push o pull request dispara automáticamente build, revisión de estilo y tests.",
          "Si la rama principal se rompe, arreglarla es la prioridad del equipo.",
          "Nadie une un cambio con los tests en rojo.",
        ],
      },
      {
        type: "term",
        term: "Pipeline",
        definition: "la secuencia de pasos automáticos que recorre cada cambio: instalar, revisar, probar, construir y, al final, publicar.",
      },
      {
        type: "p",
        text: "El pipeline corre en un servidor, no en tu computadora. Así no depende de que tengas algo instalado distinto ni de que te acuerdes de correr los tests. Todos los cambios pasan por el mismo filtro.",
      },
      {
        type: "check",
        question: "Un equipo dice que «hace CI» porque tiene un servidor que corre los tests, pero cada persona trabaja dos semanas en su rama antes de unirla. ¿Qué le falta?",
        options: [
          "Nada: tener tests automáticos que corren en un servidor ya es integración continua, sin importar las ramas.",
          "Integrar seguido: el valor de CI está en unir cambios pequeños a menudo, no en tener un servidor de tests.",
          "Usar más servidores para que los tests corran más rápido y las ramas largas se puedan unir sin esperar.",
        ],
        answer: 1,
        explanation: "La herramienta sin la práctica no resuelve el problema. Ramas largas siguen produciendo integraciones dolorosas, aunque haya tests automáticos.",
      },
      { type: "h2", text: "CI, entrega continua y despliegue continuo" },
      {
        type: "p",
        text: "Las siglas CI/CD juntan tres ideas que avanzan paso a paso. La CI comprueba cada cambio. La entrega continua deja cada cambio aprobado listo para publicar. El despliegue continuo, además, lo publica sin que nadie apriete un botón.",
      },
      {
        type: "compare",
        caption: "Tres niveles de automatización, de menor a mayor",
        columns: ["Qué se automatiza", "Qué sigue siendo manual"],
        rows: [
          { label: "Integración continua", values: ["Build y tests de cada cambio", "Empaquetar y publicar"] },
          { label: "Entrega continua", values: ["Además, un paquete listo para producción", "La decisión de publicar (un clic)"] },
          { label: "Despliegue continuo", values: ["Además, la publicación en producción", "Nada: cada cambio aprobado llega solo"] },
        ],
      },
      {
        type: "try",
        prompt: "Un banco y una app de recetas quieren automatizar su camino a producción. ¿A cuál le recomendarías empezar con entrega continua (con un clic humano) y por qué?",
        answer: "Probablemente al banco: puede tener requisitos legales de aprobación, horarios de publicación o necesitar que alguien confirme cada salida. La app de recetas puede ir a despliegue continuo antes, si tiene buenos tests y monitoreo. No es cuestión de «mejor o peor»: depende del riesgo y de las reglas de cada negocio.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para integrar seguido sin mostrar funciones a medio hacer, los equipos usan ramas cortas (de horas o pocos días) y feature flags, que ocultan el código nuevo hasta que esté listo. Los flags tienen su propia lección más adelante.",
      },
      {
        type: "check",
        question: "En tu equipo, cada cambio que pasa los tests genera un paquete listo, y una persona decide cuándo publicarlo con un botón. ¿Qué practican?",
        options: ["Solo integración continua.", "Entrega continua.", "Despliegue continuo."],
        answer: 1,
        explanation: "Si cada cambio aprobado queda listo para producción y publicar es una decisión humana de un clic, eso es entrega continua. Sería despliegue continuo si se publicara sin el clic.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es la CI. En la próxima lección vas a escribir tu primer pipeline real con GitHub Actions: un archivo corto que corre tus tests en cada pull request.",
      },
    ],
    keyTakeaways: [
      "CI es integrar cambios pequeños a menudo y comprobar cada uno automáticamente.",
      "Un pipeline es la secuencia de pasos automáticos que recorre cada cambio.",
      "Entrega continua deja todo listo para publicar con un clic; despliegue continuo publica solo.",
      "Si la rama principal se rompe, arreglarla es la prioridad.",
    ],
  },
  {
    slug: "devops-tu-primer-pipeline",
    title: "Tu primer pipeline",
    summary: "Escribe un workflow de GitHub Actions que instala dependencias y corre lint, tipos y tests en cada pull request, y aprende a leerlo línea por línea.",
    skillId: "devops",
    level: "principiante",
    minutes: 8,
    module: "Integración continua",
    objective: "leer y escribir un workflow de GitHub Actions que ejecuta lint, tipos y tests en cada pull request.",
    blocks: [
      {
        type: "p",
        text: "Alguien abre un pull request con un cambio que rompe un test. Nadie lo nota en la revisión, se une, y la rama principal queda rota durante dos días. Vamos a evitarlo con un archivo de veinte líneas que corre los tests solo, en cada pull request, y marca el cambio en rojo si algo falla.",
      },
      {
        type: "term",
        term: "GitHub Actions",
        definition: "el servicio de GitHub que ejecuta tareas automáticas cuando pasa algo en tu repositorio, como un push o un pull request.",
      },
      {
        type: "term",
        term: "Workflow",
        definition: "un archivo en formato YAML (texto con sangrías, pensado para configuración) guardado en `.github/workflows/` que dice cuándo correr (eventos) y qué hacer (jobs y pasos).",
      },
      { type: "h2", text: "El archivo completo" },
      {
        type: "code",
        lang: "yaml",
        code: `name: ci
on:
  pull_request:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm test`,
        caption: ".github/workflows/ci.yml: tests en cada pull request y en cada push a main.",
      },
      {
        type: "p",
        text: "`on` dice cuándo corre: en cada pull request y en cada push a `main`. `jobs` agrupa el trabajo; aquí hay uno solo, `test`. `runs-on: ubuntu-latest` pide una máquina Linux nueva y limpia para cada ejecución, que GitHub presta y después descarta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un examinador que, cada vez que entregas una tarea, toma una hoja en blanco, copia tu trabajo y lo corrige siempre con la misma grilla. No le importa si en tu casa «andaba»: lo prueba desde cero.",
      },
      {
        type: "p",
        text: "Los `steps` corren en orden. `uses` toma una acción ya hecha: `checkout` baja tu código y `setup-node` instala Node 24 y guarda en caché las dependencias. `run` ejecuta un comando, como en tu terminal: `lint` revisa el estilo y errores comunes del código, y `test` corre los tests. Si cualquier paso falla, el job se detiene y queda en rojo.",
      },
      {
        type: "check",
        question: "El paso `npm run lint` falla. ¿Qué pasa con `npm test`?",
        options: [
          "Corre igual, porque cada paso de un job es independiente y todos muestran su resultado al final.",
          "No corre: el job se detiene en el primer paso que falla y el pull request queda marcado en rojo.",
          "Corre, pero sus resultados se ignoran y el pull request queda en amarillo hasta que lo revises.",
        ],
        answer: 1,
        explanation: "Por defecto, un paso que falla corta el job. Por eso conviene poner primero los pasos rápidos, como el lint: si fallan, te enteras en segundos.",
      },
      { type: "h2", text: "Que el rojo signifique algo" },
      {
        type: "p",
        text: "Un pipeline en rojo que igual deja unir el cambio sirve de poco. En la configuración del repositorio puedes proteger la rama `main` y exigir que el job `test` pase antes de aceptar un pull request. Así nadie se salta el control por apuro.",
      },
      {
        type: "term",
        term: "Rama protegida",
        definition: "una rama con reglas: por ejemplo, que solo se pueda unir un cambio con revisión aprobada y con el pipeline en verde.",
      },
      {
        type: "try",
        prompt: "Tu proyecto usa TypeScript y tiene el script `npm run typecheck`. ¿Dónde lo agregarías en el workflow y por qué en ese lugar?",
        answer: "Como un paso `- run: npm run typecheck`, después de `npm ci` y antes de `npm test`. Revisar tipos suele ser más rápido que correr todos los tests y detecta muchos errores: si falla, te enteras antes y no gastas minutos en tests.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Usa `npm ci` y no `npm install` en el pipeline. `npm ci` instala exactamente lo que dice `package-lock.json` y falla si no coincide con `package.json`. `npm install` puede actualizar versiones y hacer que el pipeline pruebe algo distinto de lo que tienes en tu computadora.",
      },
      {
        type: "check",
        question: "Un compañero propone agregar `continue-on-error: true` al paso de tests «porque a veces fallan y bloquean el trabajo». ¿Qué le respondes?",
        options: [
          "Buena idea: así el equipo avanza más rápido, y los fallos igual quedan registrados en el log del job.",
          "No conviene: el pipeline dejaría pasar cambios rotos. Hay que arreglar o aislar los tests que fallan sin razón.",
          "Es mejor borrar los tests que fallan a veces, porque un test inestable no protege nada y solo estorba.",
        ],
        answer: 1,
        explanation: "Ignorar los fallos convierte al pipeline en decoración. Los tests que fallan «a veces» son un problema real que vas a ver en la próxima lección.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu pipeline funciona. Cuando el proyecto crezca, va a tardar cada vez más y aparecerán tests que fallan sin motivo. En la próxima lección vas a hacerlo rápido y confiable.",
      },
    ],
    keyTakeaways: [
      "Un workflow de GitHub Actions vive en `.github/workflows/` y define eventos, jobs y pasos.",
      "Cada ejecución arranca en una máquina limpia: prueba desde cero, sin depender de tu computadora.",
      "Un paso que falla detiene el job; protege `main` para que el rojo bloquee el pull request.",
      "En CI usa `npm ci` para instalar exactamente lo del lockfile.",
    ],
  },
  {
    slug: "devops-pipeline-rapido-y-confiable",
    title: "Un pipeline rápido y confiable",
    summary: "Ordena el pipeline para fallar rápido, corre jobs en paralelo, cachea dependencias y trata los tests inestables antes de que destruyan la confianza.",
    skillId: "devops",
    level: "intermedio",
    minutes: 7,
    module: "Integración continua",
    objective: "ordenar un pipeline para fallar rápido, paralelizar jobs, cachear dependencias y tratar los tests inestables.",
    blocks: [
      {
        type: "p",
        text: "Al principio tu pipeline tardaba dos minutos. Seis meses después tarda veinticinco, y una de cada cinco veces falla un test que «a veces falla». El equipo empieza a relanzarlo hasta que sale verde y deja de leer los errores. Un pipeline lento o poco confiable termina ignorado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control de un aeropuerto. Primero revisan el pasaporte, que tarda segundos; solo después pasas por el escáner, que tarda más. Si el pasaporte está vencido, nadie pierde tiempo escaneando tu equipaje. Un buen pipeline hace lo barato primero.",
      },
      { type: "h2", text: "Fallar rápido y en paralelo" },
      {
        type: "p",
        text: "Ordena los pasos del más rápido al más lento: estilo y tipos, después tests unitarios, después tests de integración, que necesitan base de datos y tardan más. Un error de tipos debería avisarte en treinta segundos, no después de diez minutos de tests.",
      },
      {
        type: "diagram",
        caption: "Lint y tests unitarios corren a la vez; lo lento solo arranca si lo rápido pasó.",
        layout: "flow",
        nodes: [
          { label: "Lint y tipos", sub: "segundos" },
          { label: "Tests unitarios", sub: "en paralelo" },
          { label: "Tests de integración", sub: "minutos", highlight: true },
          { label: "Construir imagen", sub: "solo si todo pasó" },
        ],
      },
      {
        type: "p",
        text: "En GitHub Actions, los jobs distintos corren en paralelo por defecto, cada uno en su máquina. Con `needs` dices que un job espere a otro. Así puedes correr lint y tests unitarios a la vez y dejar los de integración para cuando ambos pasen.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `jobs:
  lint:
    runs-on: ubuntu-latest
    steps: [ ... ]        # lint y typecheck
  unit:
    runs-on: ubuntu-latest
    steps: [ ... ]        # tests unitarios
  integracion:
    needs: [lint, unit]   # espera a los dos
    runs-on: ubuntu-latest
    steps: [ ... ]`,
        caption: "Los pasos se omiten para mostrar solo la estructura.",
      },
      {
        type: "check",
        question: "Tu pipeline corre todo en un solo job: lint (1 min), tests unitarios (4 min) e integración (8 min). Divides lint y unitarios en dos jobs paralelos, e integración espera a ambos. ¿Cuánto tarda ahora si todo pasa?",
        options: ["13 minutos, igual que antes, porque los pasos siguen siendo los mismos.", "Unos 12 minutos: 4 del más lento de los paralelos más 8 de integración.", "8 minutos, porque todo corre en paralelo con la integración."],
        answer: 1,
        explanation: "Los jobs paralelos tardan lo que el más lento (4 min), y después corre integración (8 min). Además, si el lint falla, te enteras en un minuto. Ojo: cada job arranca en una máquina nueva, así que se suma algo de tiempo de preparación.",
      },
      { type: "h2", text: "Caché: no repetir trabajo" },
      {
        type: "term",
        term: "Caché de dependencias",
        definition: "guardar las dependencias descargadas en una ejecución para reutilizarlas en la siguiente, mientras el lockfile no cambie.",
      },
      {
        type: "p",
        text: "Bajar las mismas dependencias en cada ejecución gasta minutos. En la lección anterior, `cache: npm` en `setup-node` ya lo resolvía: la caché se identifica con el contenido de `package-lock.json`, así que se renueva sola cuando cambias una dependencia.",
      },
      { type: "h2", text: "Tests inestables" },
      {
        type: "term",
        term: "Test inestable (flaky)",
        definition: "un test que a veces pasa y a veces falla sin que el código haya cambiado, por ejemplo porque depende de la hora, del orden o de una red lenta.",
      },
      {
        type: "list",
        items: [
          "Causas típicas: esperas fijas (`sleep`), tests que dependen del orden, datos compartidos entre tests, la hora actual o servicios externos reales.",
          "Cuando aparece uno, regístralo y ponle dueño: es un bug, no mala suerte.",
          "Si no se puede arreglar ya, sácalo del pipeline principal a una lista en cuarentena con fecha, en lugar de relanzar hasta que salga verde.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Relanzar el pipeline hasta que pase es el error más caro: enseña al equipo que el rojo «no significa nada». El día que falle de verdad, nadie lo va a creer.",
      },
      {
        type: "try",
        prompt: "Un test verifica que un cupón «vence hoy» usando la fecha real del sistema. Pasa en tu computadora y falla en el pipeline alrededor de la medianoche. ¿Cómo lo arreglarías?",
        answer: "El test depende de la hora real y de la zona horaria de la máquina. La solución es fijar el tiempo en el test: pasar la fecha como parámetro o usar el reloj falso de tu framework de testing (por ejemplo, `vi.useFakeTimers()` en Vitest). Así el resultado es el mismo a cualquier hora y en cualquier máquina.",
      },
      {
        type: "check",
        question: "¿Qué es lo primero que conviene hacer con un test que falla una de cada diez veces sin motivo aparente?",
        options: [
          "Configurar el pipeline para reintentar todo tres veces, así el fallo ocasional deja de bloquear al equipo.",
          "Registrarlo como bug con un responsable y, si bloquea, aislarlo temporalmente mientras se arregla.",
          "Borrarlo, porque un test que falla sin motivo claramente no sirve y solo genera ruido.",
        ],
        answer: 1,
        explanation: "Reintentar esconde el problema, y borrarlo pierde lo que el test protegía. Tratarlo como bug y aislarlo con fecha mantiene la confianza en el pipeline sin perder cobertura.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu pipeline ya prueba rápido y en serio. Falta el último paso de la CI: producir un paquete, la imagen de contenedor, que sea exactamente lo que llegará a producción.",
      },
    ],
    keyTakeaways: [
      "Ordena el pipeline de lo barato a lo caro para fallar rápido.",
      "Los jobs corren en paralelo; `needs` marca qué espera a qué.",
      "Cachea dependencias según el lockfile para no descargarlas cada vez.",
      "Un test inestable es un bug: regístralo, aíslalo y arréglalo, no lo relances.",
    ],
  },
  {
    slug: "devops-construir-una-vez-desplegar-muchas",
    title: "Construye una vez, despliega muchas",
    summary: "Publica en el pipeline una imagen etiquetada con el commit y promueve exactamente esa misma imagen de staging a producción.",
    skillId: "devops",
    level: "intermedio",
    minutes: 8,
    module: "Integración continua",
    objective: "publicar una imagen etiquetada con el commit en un registro y promover el mismo artefacto de staging a producción.",
    blocks: [
      {
        type: "p",
        text: "Probaste una versión en staging durante una semana: todo perfecto. Para producción, el pipeline vuelve a construir la imagen desde el código. Pero en esa semana salió una versión nueva de una librería y la imagen de producción no es la que probaste. Falla algo que en staging nunca falló.",
      },
      {
        type: "term",
        term: "Staging",
        definition: "un entorno lo más parecido posible a producción, pero sin usuarios reales, donde se prueba una versión antes de publicarla.",
      },
      {
        type: "term",
        term: "Artefacto",
        definition: "el resultado empaquetado de un build, listo para desplegar. En esta ruta, una imagen de contenedor.",
      },
      { type: "h2", text: "La regla: una imagen, muchos entornos" },
      {
        type: "p",
        text: "La solución es construir la imagen una sola vez, guardarla en un registro y desplegar esa misma imagen en cada entorno. Lo que cambia entre staging y producción es la configuración, no el código. Así, lo que probaste es exactamente lo que publicas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un medicamento: el laboratorio fabrica un lote, lo prueba y distribuye ese mismo lote. No fabrica uno para probar y otro, «igual», para vender. Si algo sale mal, sabe exactamente qué lote revisar.",
      },
      {
        type: "diagram",
        caption: "La imagen se construye una vez; staging y producción reciben la misma, con configuración distinta.",
        layout: "flow",
        nodes: [
          { label: "Commit a3f9c1e", sub: "en main" },
          { label: "Build", sub: "una sola vez" },
          { label: "Registro", sub: "tienda:a3f9c1e", highlight: true },
          { label: "Staging", sub: "misma imagen" },
          { label: "Producción", sub: "misma imagen" },
        ],
      },
      {
        type: "check",
        question: "¿Por qué es riesgoso reconstruir la imagen desde el código para cada entorno?",
        options: [
          "Porque construir imágenes cuesta mucho dinero y tiempo de CI, y repetirlo en cada entorno multiplica la factura.",
          "Porque dos builds del mismo código pueden dar imágenes distintas (dependencias o base actualizadas), y publicarías algo no probado.",
          "Porque el registro no permite subir dos imágenes del mismo proyecto con etiquetas distintas para cada entorno.",
        ],
        answer: 1,
        explanation: "Un build depende de cosas externas que cambian con el tiempo. Promover el mismo artefacto garantiza que lo publicado es lo probado.",
      },
      { type: "h2", text: "Etiquetar con el commit" },
      {
        type: "p",
        text: "Cada commit de Git tiene un identificador único, el **SHA**, como `a3f9c1e…`. Si la imagen lleva el SHA como etiqueta, sabes exactamente qué código corre en cada entorno. Y volver atrás es desplegar la etiqueta anterior.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `  imagen:
    needs: [integracion]
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    permissions: { contents: read, packages: write }
    steps:
      - uses: actions/checkout@v7
      - run: echo "\${{ secrets.GITHUB_TOKEN }}" | docker login ghcr.io -u \${{ github.actor }} --password-stdin
      - run: |
          IMG=ghcr.io/\${{ github.repository }}:\${{ github.sha }}
          docker build -t "$IMG" .
          docker push "$IMG"`,
        caption: "Un job que, solo en main, construye y publica la imagen con el SHA del commit.",
      },
      {
        type: "p",
        text: "`if` hace que el job corra solo en `main`, no en cada pull request. `permissions` le da permiso para escribir en el registro de GitHub (`ghcr.io`) y nada más. El token que usa `docker login` lo crea GitHub para esta ejecución y vence al terminar. Después se construye y sube la imagen con el SHA como etiqueta.",
      },
      {
        type: "term",
        term: "Digest",
        definition: "una huella única calculada a partir del contenido de la imagen, como `sha256:4e1b…`. Una etiqueta se puede mover a otra imagen; un digest no.",
      },
      {
        type: "p",
        text: "Las etiquetas son nombres que se pueden reasignar. Para estar completamente seguro de qué corre, muchos equipos despliegan por digest: `tienda@sha256:4e1b…`. Así, aunque alguien vuelva a subir algo con la misma etiqueta, producción sigue con la imagen exacta.",
      },
      {
        type: "try",
        prompt: "Un cliente reporta un error a las 15:00. ¿Qué te permite averiguar rápido etiquetar cada imagen con el SHA del commit?",
        answer: "Mirando qué imagen corre en producción, ves el SHA y vas directo a ese commit en Git: qué cambió, quién lo revisó y qué pull request lo trajo. Si el error empezó con ese cambio, vuelves a desplegar la imagen del SHA anterior, que sigue en el registro.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No promuevas `latest` ni etiquetas como `staging` o `prod` que se mueven. Si producción corre «latest», nadie puede decir con certeza qué versión es ni a cuál volver.",
      },
      {
        type: "check",
        question: "En staging corre `tienda:a3f9c1e` y funciona bien. ¿Cuál es la forma correcta de llevarla a producción?",
        options: [
          "Volver a correr el build en la rama main y desplegar la imagen nueva, que tiene exactamente el mismo código.",
          "Desplegar en producción la misma imagen `tienda:a3f9c1e` (o su digest), con la configuración de producción.",
          "Copiar los archivos de staging al servidor de producción, junto con la configuración que ya funcionó allí.",
        ],
        answer: 1,
        explanation: "Promover el mismo artefacto es la regla: cambia la configuración, no la imagen.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Si la imagen es la misma en todos lados, ¿cómo sabe la app a qué base conectarse en cada entorno? En el próximo módulo vas a separar la configuración y los secretos del código.",
      },
    ],
    keyTakeaways: [
      "Construye la imagen una vez y promueve ese mismo artefacto entre entornos.",
      "Entre staging y producción cambia la configuración, nunca el código.",
      "Etiqueta cada imagen con el SHA del commit para saber qué corre y poder volver atrás.",
      "Un digest identifica una imagen de forma inmutable; las etiquetas se pueden mover.",
    ],
  },
];

export default lessons;
