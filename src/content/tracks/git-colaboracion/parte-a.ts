import type { Lesson } from "../../types";

/** Git: Primeros pasos y Cómo piensa Git (lecciones 1–8). Plan: docs/curriculum/git-colaboracion.md */
const lessons: Lesson[] = [
  // ───────────── 1 ─────────────
  {
    slug: "git-que-es-y-por-que-existe",
    title: "Qué es Git y por qué existe",
    summary: "Entiende qué problema resuelve el control de versiones, en qué se diferencia Git de GitHub y deja Git instalado y configurado.",
    skillId: "git",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve el control de versiones, instalar Git y configurar tu nombre y correo.",
    blocks: [
      {
        type: "p",
        text: "Seguro viste una carpeta así: `informe.docx`, `informe_final.docx`, `informe_final_v2.docx`, `informe_final_AHORA_SI.docx`. Nadie recuerda qué cambió entre una y otra, ni cuál es la buena. Ahora imagina lo mismo con el código de una app donde trabajan cinco personas a la vez.",
      },
      {
        type: "p",
        text: "Sin una herramienta, el equipo se manda archivos por chat, alguien pisa el trabajo de otro sin darse cuenta y, cuando algo se rompe, nadie sabe qué cambio lo rompió ni cómo volver a la versión que funcionaba.",
      },
      {
        type: "term",
        term: "Control de versiones",
        definition: "un sistema que guarda la historia de los cambios de un proyecto: qué cambió, quién lo cambió, cuándo y por qué, para poder revisarla o volver atrás.",
      },
      { type: "h2", text: "Git: puntos de guardado para tu proyecto" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los puntos de guardado de un videojuego. Antes de enfrentar al jefe final, guardas la partida. Si sale mal, vuelves a ese punto. Git hace lo mismo con tu proyecto, pero además recuerda todos los puntos anteriores y cada uno lleva una nota que explica qué hiciste. Donde se rompe la analogía: en Git puedes tener varias «partidas» en paralelo y luego unirlas.",
      },
      {
        type: "p",
        text: "Git es el sistema de control de versiones más usado del mundo. Es gratis, funciona en tu computadora y no necesita internet para guardar historia. Casi cualquier empresa de software lo usa, desde startups hasta bancos.",
      },
      {
        type: "compare",
        caption: "Carpeta con copias frente a Git",
        columns: ["Copias a mano", "Git"],
        rows: [
          { label: "Saber qué cambió", values: ["Abrir dos archivos y comparar a ojo", "Git te muestra las líneas exactas"] },
          { label: "Volver a una versión", values: ["Si guardaste la copia correcta", "Cualquier punto guardado, en segundos"] },
          { label: "Trabajar varias personas", values: ["Mandar archivos y rezar", "Cada una trabaja aparte y Git ayuda a unir"] },
          { label: "Saber por qué", values: ["Nadie se acuerda", "Cada cambio lleva un mensaje"] },
        ],
      },
      {
        type: "check",
        question: "Tu equipo descubre que el cálculo de envíos de la tienda online falla desde ayer. ¿Qué te da un control de versiones que no te da una carpeta compartida?",
        options: [
          "Que el error se corrige solo, porque Git vuelve a la última versión que compilaba.",
          "Ver qué cambió desde ayer, quién lo cambió y volver a la versión anterior si hace falta.",
          "Que nadie pueda modificar el código del cálculo de envíos sin que Git bloquee el archivo primero.",
        ],
        answer: 1,
        explanation: "El control de versiones no arregla nada por sí mismo ni bloquea archivos: te da la historia completa para encontrar el cambio culpable y deshacerlo.",
      },
      { type: "h2", text: "Git no es GitHub" },
      {
        type: "p",
        text: "Es la confusión más común al empezar. **Git** es el programa que guarda la historia en tu computadora. **GitHub**, GitLab o Bitbucket son sitios web donde subes una copia de esa historia para compartirla con tu equipo y revisar cambios juntos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Git es como la cámara de fotos; GitHub es como un álbum compartido en internet. Puedes sacar fotos sin subirlas a ningún lado, pero si quieres que tu familia las vea, las subes al álbum.",
      },
      { type: "h2", text: "Instalar y presentarte" },
      {
        type: "p",
        text: "En macOS y Linux suele venir instalado o se instala con el gestor de paquetes; en Windows se descarga desde el sitio oficial de Git. Después abres una terminal y le dices a Git quién eres: ese nombre y correo quedan anotados en cada cambio que guardes.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git --version                                 # comprueba que está instalado
git config --global user.name "Lucía Pérez"
git config --global user.email "lucia@ejemplo.com"
git config --global init.defaultBranch main   # nombre de la rama inicial
git config --list --show-origin               # qué configuración tienes y de dónde sale`,
        caption: "Esto se hace una sola vez por computadora.",
      },
      {
        type: "p",
        text: "`--global` guarda la configuración para tu usuario, en un archivo llamado `~/.gitconfig`, y vale para todos tus proyectos. Si en un proyecto puntual necesitas otro correo, por ejemplo el del trabajo, ejecuta el mismo comando dentro de ese proyecto sin `--global`: lo más específico gana.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Usa el mismo correo que vas a registrar en GitHub o GitLab. Si no coinciden, tus cambios aparecen como de una persona desconocida y no se asocian a tu perfil.",
      },
      {
        type: "check",
        question: "Configuraste tu correo personal con `--global`, pero en el repositorio de tu empresa quieres usar `lucia@empresa.com`. ¿Qué haces?",
        options: [
          "Cambiar la configuración global con `--global` cada vez que pasas de un proyecto a otro.",
          "En el repositorio de la empresa, ejecutar `git config user.email \"lucia@empresa.com\"` sin `--global`.",
          "Crear otra cuenta de usuario en tu computadora y usarla solo para los proyectos de la empresa.",
        ],
        answer: 1,
        explanation: "La configuración del repositorio (sin `--global`) gana sobre la de tu usuario, solo en ese proyecto. Así no tienes que acordarte de cambiar nada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes Git instalado y te presentaste. En la próxima lección vas a crear tu primer repositorio y guardar tu primer punto de la historia: tu primer commit.",
      },
    ],
    keyTakeaways: [
      "El control de versiones guarda qué cambió, quién, cuándo y por qué.",
      "Git es el programa que guarda la historia; GitHub y GitLab son sitios para compartirla.",
      "Configura `user.name` y `user.email` una vez; la configuración del repositorio gana sobre la global.",
      "Usa el mismo correo que en tu plataforma para que tus cambios se asocien a tu perfil.",
    ],
  },
  // ───────────── 2 ─────────────
  {
    slug: "git-tu-primer-repositorio",
    title: "Tu primer repositorio y tu primer commit",
    summary: "Crea un repositorio, guarda cambios en commits con mensajes claros y aprende a leer git status y git log sin miedo.",
    skillId: "git",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear un repositorio, guardar cambios en commits con buenos mensajes y ver la historia del proyecto.",
    blocks: [
      {
        type: "p",
        text: "Tienes una carpeta con una página web sencilla: un `index.html` y un `estilos.css`. Quieres empezar a guardar su historia con Git para poder experimentar sin miedo. ¿Por dónde empiezas?",
      },
      {
        type: "term",
        term: "Repositorio",
        definition: "una carpeta de proyecto cuya historia guarda Git. Toda esa historia vive en una carpeta oculta llamada `.git` dentro del proyecto.",
      },
      {
        type: "term",
        term: "Commit",
        definition: "un punto guardado de la historia: una foto de cómo estaban los archivos en ese momento, con autor, fecha y un mensaje que explica el cambio.",
      },
      { type: "h2", text: "Del archivo al commit en tres pasos" },
      {
        type: "p",
        text: "Guardar en Git no es automático: tú decides cuándo. Primero eliges qué cambios entran en el próximo commit con `git add`. Después lo creas con `git commit`. Entre medio, `git status` te cuenta en qué estado está cada archivo.",
      },
      {
        type: "code",
        lang: "bash",
        code: `cd mi-web
git init                     # convierte la carpeta en repositorio (crea .git)
git status                   # index.html y estilos.css aparecen como «untracked»
git add index.html estilos.css
git commit -m "Crea la página de inicio"
git log --oneline            # a3f9c21 Crea la página de inicio`,
        caption: "El número del final (a3f9c21) identifica el commit; el tuyo será distinto.",
      },
      {
        type: "p",
        text: "`git init` se hace una sola vez por proyecto. «Untracked» significa que Git ve el archivo pero todavía no lo sigue. Después de `add` y `commit`, ese archivo queda en la historia y Git avisa cada vez que lo modificas.",
      },
      {
        type: "diagram",
        caption: "Un cambio pasa por tres lugares: lo editas, lo preparas con add y lo guardas con commit.",
        layout: "flow",
        nodes: [
          { label: "Carpeta de trabajo", sub: "los archivos que editas" },
          { label: "git add", sub: "eliges qué entra" },
          { label: "Staging area", sub: "el próximo commit", highlight: true },
          { label: "git commit", sub: "guardas el punto" },
          { label: "Historia", sub: "dentro de .git" },
        ],
      },
      {
        type: "check",
        question: "Editaste `estilos.css` y ejecutaste `git commit -m \"Cambia colores\"` sin hacer `git add`. Git responde «no changes added to commit». ¿Por qué?",
        options: [
          "Porque el mensaje del commit es demasiado corto y Git pide al menos una descripción de qué cambió.",
          "Porque el cambio está en tu carpeta, pero no lo preparaste: el commit guarda lo que pasó por `git add`.",
          "Porque Git solo guarda archivos `.html` y `.js` si no configuras otras extensiones.",
        ],
        answer: 1,
        explanation: "El commit toma lo que está en la staging area, no lo que hay en tu carpeta. Primero `git add estilos.css`, después `git commit`.",
      },
      { type: "h2", text: "Un mensaje que tu yo del futuro agradezca" },
      {
        type: "p",
        text: "En seis meses vas a buscar en la historia por qué el botón de pago se comporta de cierta forma. Un mensaje como «cambios» no te dice nada. Uno como «Deshabilita Pagar mientras se procesa el pedido» te lo dice todo.",
      },
      {
        type: "list",
        items: [
          "Primera línea corta (unos 50 caracteres) que resume el cambio, en modo imperativo: «Agrega», «Corrige», «Elimina».",
          "Si hace falta, una línea en blanco y luego un párrafo que explique **por qué**. El qué ya se ve en el código.",
          "Muchos equipos empiezan con un tipo: `feat:` para algo nuevo, `fix:` para un arreglo. Se llama **Conventional Commits** y lo verás más adelante.",
        ],
      },
      {
        type: "code",
        lang: "text",
        code: `fix: evita pedidos duplicados al pulsar dos veces «Pagar»

El botón no se deshabilitaba mientras la petición estaba en curso,
así que un doble clic creaba dos pedidos.`,
        caption: "Si escribes `git commit` sin -m, Git abre tu editor para que escribas un mensaje así.",
      },
      {
        type: "try",
        prompt: "Escribe el mensaje de commit para este cambio: en la app de turnos, ahora el formulario no deja reservar en fechas pasadas, porque varios clientes reservaban ayer por error.",
        answer: "Por ejemplo: «fix: impide reservar turnos en fechas pasadas», con un cuerpo como «Varios clientes reservaban por error en el día anterior; ahora el calendario deshabilita las fechas vencidas». Asunto corto en imperativo y el porqué en el cuerpo.",
      },
      { type: "h2", text: "Leer la historia" },
      {
        type: "p",
        text: "`git log` muestra los commits del más nuevo al más viejo, con autor, fecha y mensaje. `git log --oneline` los resume en una línea. `git diff` te muestra qué líneas cambiaste y todavía no preparaste. Ejecuta `git status` a menudo: es la brújula de Git.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: ejecutar `git init` en la carpeta de tu usuario o en el escritorio en lugar de en la carpeta del proyecto. Git empezaría a vigilar todos tus archivos. Si te pasó, borra la carpeta `.git` que se creó ahí (solo esa) y vuelve a empezar en la carpeta correcta.",
      },
      {
        type: "check",
        question: "¿Cuál de estos mensajes de commit es más útil para tu equipo?",
        options: [
          "«arreglos varios»",
          "«fix: corrige el redondeo del total cuando hay descuento»",
          "«modifiqué carrito.js, total.js y descuentos.js para el total»",
        ],
        answer: 1,
        explanation: "Dice qué problema resuelve y es fácil de encontrar después. La lista de archivos ya la muestra Git; «arreglos varios» no dice nada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora usaste `git add` con archivos enteros. Pero ¿qué pasa si en un mismo archivo arreglaste un bug y además cambiaste otra cosa? La staging area te deja separar esos cambios en commits distintos.",
      },
    ],
    keyTakeaways: [
      "`git init` crea un repositorio; toda la historia vive en la carpeta `.git`.",
      "Un commit guarda solo lo que preparaste con `git add`.",
      "`git status` es tu brújula: ejecútalo antes y después de cada paso.",
      "Un buen mensaje tiene un asunto corto en imperativo y explica el porqué.",
    ],
  },
  // ───────────── 3 ─────────────
  {
    slug: "git-staging-y-commits-atomicos",
    title: "La staging area y los commits atómicos",
    summary: "Usa la staging area como borrador del próximo commit: prepara fragmentos con git add -p, revisa con diff --staged y arma commits de una sola idea.",
    skillId: "git",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "elegir con `git add -p` qué entra en cada commit y revisar lo preparado antes de confirmarlo.",
    blocks: [
      {
        type: "p",
        text: "Estuviste toda la tarde con el carrito de compras. Arreglaste un bug en el cálculo del total y, de paso, renombraste variables y cambiaste un texto. Todo está en el mismo archivo. Si lo guardas en un único commit, quien lo revise no sabrá qué es el arreglo y qué es limpieza.",
      },
      {
        type: "term",
        term: "Staging area (o índice)",
        definition: "el borrador del próximo commit: la lista de cambios que preparaste con `git add` y que se guardarán cuando hagas `git commit`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en armar una caja para enviar por correo. Tu carpeta de trabajo es la mesa llena de cosas. La staging area es la caja abierta: metes solo lo que va en este envío. El commit es cerrar la caja y ponerle etiqueta. Lo que quedó en la mesa puede ir en otra caja.",
      },
      { type: "h2", text: "Commits atómicos: una idea por commit" },
      {
        type: "term",
        term: "Commit atómico",
        definition: "un commit que contiene un único cambio lógico completo: se entiende solo, se puede revisar solo y se puede deshacer solo sin arrastrar otras cosas.",
      },
      {
        type: "p",
        text: "Que el commit sea atómico tiene premios concretos: se revisa en minutos, si el arreglo rompe algo puedes deshacerlo sin perder la limpieza, y más adelante podrás buscar automáticamente qué commit introdujo un error. Para eso, además, cada commit debería dejar el proyecto funcionando.",
      },
      {
        type: "check",
        question: "En una tarde corregiste el cálculo del IVA y actualizaste la versión de una librería que no tiene nada que ver. ¿Cómo lo guardas?",
        options: [
          "En un commit llamado «IVA y librería», para no llenar la historia de commits.",
          "En dos commits: uno con el arreglo del IVA y otro con la actualización de la librería.",
          "Esperas a terminar la semana y haces un commit grande con todo, así la historia queda más limpia.",
        ],
        answer: 1,
        explanation: "Son dos ideas distintas. Separadas, cada una se revisa y se deshace por su cuenta. Los commits no cuestan nada: no hay que ahorrarlos.",
      },
      { type: "h2", text: "Preparar por fragmentos" },
      {
        type: "p",
        text: "`git add -p` (de «patch») te muestra cada bloque de cambios de un archivo y te pregunta si lo quieres en la caja. Respondes `y` (sí), `n` (no) o `s` para dividir un bloque grande en partes más chicas. Así separas el arreglo de la limpieza aunque estén en el mismo archivo.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git add -p src/carrito.js     # eliges los bloques del arreglo (y / n / s)
git diff --staged             # lo que está en la caja: lo que vas a guardar
git diff                      # lo que quedó en la mesa: no preparado
git commit -m "fix: corrige el total cuando hay descuento"
git add src/carrito.js        # ahora sí, el resto
git commit -m "refactor: renombra variables del carrito"`,
        caption: "Dos commits limpios a partir de un archivo con cambios mezclados.",
      },
      {
        type: "p",
        text: "Fíjate en los dos `diff`: sin nada, `git diff` compara tu carpeta con lo preparado; con `--staged`, compara lo preparado con el último commit. Revisar `git diff --staged` antes de cada commit es el hábito más rentable de Git: ahí aparecen el `console.log` olvidado y el archivo que no tocaba.",
      },
      {
        type: "try",
        prompt: "Preparaste `carrito.js` con `git add`, y después lo volviste a editar. ¿Qué crees que muestra `git status`? Pista: la caja guarda una copia del archivo del momento en que lo metiste.",
        answer: "Muestra `carrito.js` dos veces: como «Changes to be committed» (la versión que preparaste) y como «Changes not staged» (lo que editaste después). Si haces commit ya, solo entra la primera versión. Para incluir lo nuevo, vuelve a hacer `git add carrito.js`.",
      },
      { type: "h2", text: "Sacar de la caja y corregir el último commit" },
      {
        type: "code",
        lang: "bash",
        code: `git restore --staged config.js   # lo saca de la caja; tus cambios siguen en el archivo
git commit --amend --no-edit     # agrega lo preparado al último commit (si aún no lo subiste)
git commit --amend -m "fix: corrige el total con descuento"   # cambia el mensaje`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "`git add .` agrega todo lo que cambió en la carpeta, incluido lo que no querías. Es cómodo, pero es la forma más común de colar archivos de configuración local o pruebas a medias. Prefiere nombrar archivos o usar `git add -p`, y mira siempre `git diff --staged`.",
      },
      {
        type: "check",
        question: "Preparaste `config.js` por error junto con el arreglo. Quieres que no entre en el commit, pero sin perder los cambios que hiciste en él. ¿Qué ejecutas?",
        options: [
          "`git restore config.js`",
          "`git restore --staged config.js`",
          "Borrar `config.js` y volver a escribirlo.",
        ],
        answer: 1,
        explanation: "Con `--staged` solo lo sacas de la caja y los cambios siguen en tu archivo. Sin `--staged`, `git restore` descarta tus cambios en el archivo, y eso no se puede recuperar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya decides qué entra en cada commit. Falta lo contrario: decidir qué **nunca** debe entrar, como contraseñas, dependencias descargadas o archivos que genera tu editor.",
      },
    ],
    keyTakeaways: [
      "La staging area es el borrador del próximo commit.",
      "Un commit atómico contiene una sola idea completa y deja el proyecto funcionando.",
      "`git add -p` prepara fragmentos; `git diff --staged` muestra lo que vas a guardar.",
      "`git restore --staged` saca de la caja sin perder cambios; `--amend` corrige el último commit no publicado.",
    ],
  },
  // ───────────── 4 ─────────────
  {
    slug: "git-gitignore-que-no-versionar",
    title: "Qué no va en el repositorio: .gitignore",
    summary: "Evita subir dependencias, archivos generados y secretos con .gitignore, deja de versionar lo subido por error y entiende por qué rotar una clave filtrada.",
    skillId: "git",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "escribir un `.gitignore`, dejar de versionar un archivo subido por error y explicar por qué un secreto subido hay que rotarlo.",
    blocks: [
      {
        type: "p",
        text: "Ejecutas `git status` en tu proyecto de Node.js y aparecen miles de archivos dentro de `node_modules`, un `.env` con la contraseña de la base de datos y la carpeta `dist` que genera el build. Nada de eso debería estar en la historia. ¿Cómo le dices a Git que lo ignore?",
      },
      {
        type: "term",
        term: ".gitignore",
        definition: "un archivo de texto en el proyecto con patrones de nombres que Git debe ignorar: no los muestra en `status` ni los agrega con `git add`.",
      },
      { type: "h2", text: "Qué se ignora y qué no" },
      {
        type: "list",
        items: [
          "**Dependencias descargadas** (`node_modules/`, `.venv/`): se reinstalan con un comando.",
          "**Archivos generados** (`dist/`, `build/`, `coverage/`, logs): salen de tu código.",
          "**Secretos y configuración local** (`.env`): contraseñas y claves que nunca deben compartirse por Git.",
          "**Cosas de tu editor o sistema** (`.DS_Store`, `.idea/`): mejor en un ignore personal, como verás abajo.",
        ],
      },
      {
        type: "code",
        lang: "text",
        code: `# Dependencias y archivos generados
node_modules/
dist/
*.log

# Secretos: se ignoran todos los .env…
.env
.env.*
# …menos el ejemplo, que sí se comparte
!.env.example`,
        caption: "Un `/` final indica carpeta, `*` es «cualquier cosa» y `!` vuelve a incluir.",
      },
      {
        type: "p",
        text: "El `.env.example` se versiona con las claves vacías (`DB_PASSWORD=`). Así quien clone el proyecto sabe qué variables necesita, sin ver los valores reales. Los archivos de bloqueo de dependencias, como `package-lock.json`, **no** se ignoran: garantizan que todo el equipo instale exactamente las mismas versiones.",
      },
      {
        type: "check",
        question: "¿Cuál de estos archivos **sí** debería entrar en el repositorio de una app de Node.js?",
        options: ["`node_modules/express/index.js`", "`.env` con la clave de la API de pagos", "`package-lock.json`", "`dist/app.min.js`"],
        answer: 2,
        explanation: "El lockfile asegura instalaciones idénticas en todas las máquinas. Las dependencias y el build se regeneran, y el `.env` tiene secretos.",
      },
      { type: "h2", text: "El ignore llega tarde para lo ya versionado" },
      {
        type: "p",
        text: "`.gitignore` solo afecta a archivos que Git todavía **no** sigue. Si ya hiciste commit de `.env`, agregarlo al ignore no hace nada: Git lo sigue vigilando. Primero tienes que dejar de versionarlo, sin borrarlo de tu disco.",
      },
      {
        type: "code",
        lang: "bash",
        code: `echo ".env" >> .gitignore
git rm --cached .env           # deja de seguirlo, pero no lo borra del disco
git commit -m "chore: deja de versionar .env"
git check-ignore -v .env       # .gitignore:1:.env  .env  → qué regla lo ignora`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si el `.env` llegó a un commit, la contraseña sigue en la historia aunque lo dejes de versionar: cualquiera con una copia del repositorio puede ver los commits viejos. Lo primero es **cambiar esa contraseña o clave** en el servicio (rotarla). Limpiar la historia es un paso aparte, que verás en la lección de seguridad.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como haber mandado por correo una foto de tu tarjeta de crédito. Borrar el mensaje de tu bandeja no lo borra de la bandeja de quien lo recibió. Lo único seguro es pedirle al banco una tarjeta nueva.",
      },
      {
        type: "try",
        prompt: "Tu compañero dice: «subí la clave de la API de mapas en un commit, pero ya hice otro commit borrándola, así que está resuelto». ¿Está resuelto? ¿Qué le recomiendas?",
        answer: "No está resuelto: la clave sigue en el commit anterior y cualquiera con acceso al repositorio puede verla. Hay que generar una clave nueva en el servicio de mapas, desactivar la vieja y cargar la nueva desde una variable de entorno o un `.env` ignorado.",
      },
      { type: "h2", text: "Ignorar solo para ti" },
      {
        type: "p",
        text: "El `.gitignore` se comparte con el equipo, así que no conviene llenarlo con archivos de tu editor favorito. Para eso existe un ignore global: creas un archivo, por ejemplo `~/.gitignore_global`, y lo activas con `git config --global core.excludesFile ~/.gitignore_global`.",
      },
      {
        type: "check",
        question: "Agregaste `dist/` al `.gitignore`, pero `git status` sigue mostrando cambios en `dist/app.js`. ¿Qué pasa?",
        options: [
          "El patrón está mal: debería ser `dist` sin la barra, o Git no lo reconoce como carpeta.",
          "`dist/app.js` ya estaba versionado; hay que dejar de seguirlo con `git rm --cached`.",
          "Hay que reiniciar Git o abrir otra terminal para que vuelva a leer el `.gitignore`.",
        ],
        answer: 1,
        explanation: "El ignore no afecta a lo que Git ya sigue. `git rm -r --cached dist` lo saca de la historia futura y desde ahí el ignore funciona.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes guardar bien y qué no guardar. Antes de trabajar con ramas, vale la pena mirar cómo guarda Git las cosas por dentro: entenderlo hace que los comandos difíciles dejen de dar miedo.",
      },
    ],
    keyTakeaways: [
      "Ignora dependencias, archivos generados y secretos; versiona los lockfiles y un `.env.example`.",
      "`.gitignore` no afecta a lo ya versionado: usa `git rm --cached` para dejar de seguirlo.",
      "Un secreto que llegó a un commit sigue en la historia: lo primero es rotarlo.",
      "`git check-ignore -v` te dice qué regla ignora un archivo.",
    ],
  },
  // ───────────── 5 ─────────────
  {
    slug: "git-por-dentro-instantaneas-y-hashes",
    title: "Por dentro: instantáneas y hashes",
    summary: "Mira qué guarda un commit por dentro: una instantánea completa, un padre y un hash que lo identifica, y por qué eso hace la historia confiable.",
    skillId: "git",
    level: "principiante",
    minutes: 8,
    module: "Cómo piensa Git",
    objective: "explicar qué guarda un commit, qué es su hash y por qué la historia no se puede cambiar sin que se note.",
    blocks: [
      {
        type: "p",
        text: "Mucha gente usa Git memorizando comandos y cruzando los dedos. Cuando algo sale mal, no sabe qué pasó. El modelo de Git es más simple de lo que parece, y entenderlo ahora te va a ahorrar sustos en todas las lecciones que siguen.",
      },
      { type: "h2", text: "Un commit es una foto completa, no una lista de cambios" },
      {
        type: "p",
        text: "Cuando haces un commit, Git no guarda «qué líneas cambiaron». Guarda una **instantánea** de cómo estaban todos los archivos del proyecto. Para no ocupar espacio de más, si un archivo no cambió, reutiliza la copia que ya tenía. Los cambios que ves en `git diff` se calculan comparando dos fotos.",
      },
      {
        type: "list",
        items: [
          "**La instantánea**: el contenido de cada archivo y la estructura de carpetas.",
          "**El padre**: el commit anterior. Así se encadena la historia.",
          "**Autor, fecha y mensaje**.",
        ],
      },
      {
        type: "term",
        term: "Hash",
        definition: "una huella digital calculada a partir del contenido: un texto largo como `a3f9c21e…` que cambia por completo si cambia aunque sea una letra del contenido.",
      },
      {
        type: "p",
        text: "Cada commit se identifica por el hash de todo lo que contiene, **incluido el hash de su padre**. Ese número que viste en `git log --oneline` (por ejemplo `a3f9c21`) es el comienzo de ese hash. Con los primeros siete caracteres suele alcanzar para nombrar un commit.",
      },
      {
        type: "diagram",
        caption: "Cada commit apunta a su padre. Como el hash incluye el del padre, cambiar uno viejo cambia los hashes de todos los que vienen después.",
        layout: "flow",
        nodes: [
          { label: "a3f9c21", sub: "Crea la página de inicio" },
          { label: "7b20d11", sub: "padre: a3f9c21" },
          { label: "e72d813", sub: "padre: 7b20d11", highlight: true },
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cadena de recibos donde cada recibo lleva impreso el número del anterior. Si alguien altera un recibo viejo, su número cambia, y el siguiente ya no coincide. No se puede retocar el pasado en silencio: se nota en toda la cadena.",
      },
      {
        type: "check",
        question: "Cambias el mensaje de un commit de hace tres commits. ¿Qué pasa con los tres commits posteriores?",
        options: [
          "Nada: solo cambia el commit que editaste, porque los posteriores guardan sus propios archivos.",
          "Pasan a ser commits nuevos con hashes distintos: cada uno incluye el hash de su padre.",
          "Git los borra y tienes que volver a hacerlos a mano.",
        ],
        answer: 1,
        explanation: "El hash del commit editado cambia, entonces el hijo apunta a un padre distinto y su hash también cambia, y así hasta el final. Por eso «reescribir historia» crea commits nuevos.",
      },
      { type: "h2", text: "Mirar adentro" },
      {
        type: "p",
        text: "Git trae comandos para espiar lo que guarda. No los vas a usar todos los días, pero ver un commit por dentro una vez hace que todo cobre sentido.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git rev-parse HEAD      # el hash completo del commit actual
git cat-file -p HEAD    # tree 4b82…, parent 7b20…, author …, mensaje
git show --stat HEAD    # qué archivos cambiaron respecto de su padre`,
        caption: "HEAD significa «el commit donde estás ahora»; lo verás en detalle en la próxima lección.",
      },
      {
        type: "p",
        text: "En la salida de `cat-file` aparecen las piezas que viste: `tree` es la instantánea de las carpetas, `parent` es el padre, y después el autor y el mensaje. El primer commit del proyecto es el único sin padre.",
      },
      { type: "h2", text: "Casi nada se pierde" },
      {
        type: "p",
        text: "Los commits no se modifican: cuando «cambias» uno, Git crea otro nuevo y el viejo sigue guardado un tiempo. Esto es una gran noticia: si te equivocas con un comando, casi siempre se puede volver atrás. Lo que **no** se puede recuperar es lo que nunca guardaste en un commit.",
      },
      {
        type: "try",
        prompt: "Dos archivos idénticos, `logo.svg` en `img/` y en `public/`, ¿ocupan el doble en la historia de Git? Piensa en cómo se calcula el hash.",
        answer: "No. El hash depende solo del contenido, así que los dos archivos tienen la misma huella y Git guarda ese contenido una sola vez. Lo que cambia es que la estructura de carpetas apunta dos veces a la misma copia.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Hoy Git usa por defecto un hash llamado SHA-1, y ya permite crear repositorios con SHA-256, uno más moderno. Para tu día a día no cambia nada: sigues usando los primeros caracteres para nombrar commits.",
      },
      {
        type: "check",
        question: "Hiciste cambios durante dos horas, nunca hiciste commit, y ejecutaste un comando que descartó los cambios de tu carpeta. ¿Puede Git recuperarlos?",
        options: [
          "Sí: Git guarda en segundo plano todo lo que pasa en la carpeta, aunque no hagas commit.",
          "No: Git solo puede recuperar lo que alguna vez guardaste en un commit (o preparaste).",
          "Sí, pero solo si tienes internet y el repositorio tiene un remoto en GitHub.",
        ],
        answer: 1,
        explanation: "Git protege los commits, no lo que solo estuvo en tu carpeta. Por eso conviene hacer commits pequeños y frecuentes: cada uno es un punto del que puedes volver.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Si los commits no cambian, ¿qué es entonces una rama? Spoiler: es algo muchísimo más simple de lo que imaginas, y es lo que vas a ver ahora.",
      },
    ],
    keyTakeaways: [
      "Un commit guarda una instantánea completa, su padre, el autor y el mensaje.",
      "El hash es una huella del contenido; incluye el del padre, así que la historia no se altera sin que se note.",
      "«Cambiar» un commit crea commits nuevos con hashes distintos.",
      "Git puede recuperar casi todo lo que guardaste en un commit, pero no lo que nunca guardaste.",
    ],
  },
  // ───────────── 6 ─────────────
  {
    slug: "git-ramas-y-head",
    title: "Ramas y HEAD: etiquetas que se mueven",
    summary: "Descubre que una rama es solo una etiqueta que apunta a un commit, crea ramas con git switch y sal de un detached HEAD sin perder trabajo.",
    skillId: "git",
    level: "principiante",
    minutes: 7,
    module: "Cómo piensa Git",
    objective: "crear ramas, moverte entre ellas y salir de un «detached HEAD» sin perder commits.",
    blocks: [
      {
        type: "p",
        text: "Quieres probar un rediseño del carrito, pero sin romper la versión que funciona. Copiar la carpeta entera sería volver a `informe_final_v2`. Git tiene algo mejor: abrir una línea de trabajo aparte, probar todo lo que quieras y, si sale bien, unirla. Si sale mal, la descartas.",
      },
      {
        type: "term",
        term: "Rama",
        definition: "una etiqueta con nombre que apunta a un commit. Cuando haces un commit nuevo estando en esa rama, la etiqueta avanza sola al commit nuevo.",
      },
      {
        type: "term",
        term: "HEAD",
        definition: "el marcador de «estás aquí». Normalmente apunta a una rama, y esa rama apunta a un commit.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un libro con varios señaladores de colores. El libro (los commits) no cambia; los señaladores (las ramas) marcan páginas distintas. HEAD es tu dedo: indica qué señalador estás usando ahora. Crear una rama es poner un señalador nuevo: no copias el libro.",
      },
      { type: "h2", text: "Crear una rama y trabajar en ella" },
      {
        type: "code",
        lang: "bash",
        code: `git switch main                    # vas a main
git switch -c feat/carrito-nuevo   # creas la rama y te mueves a ella
# … editas y haces commits: solo avanza feat/carrito-nuevo …
git branch                         # lista las ramas; * marca dónde estás
git switch main                    # vuelves: tus archivos cambian a como estaban en main
git branch -d feat/carrito-nuevo   # borra la etiqueta si ya la integraste`,
        caption: "`git switch` existe desde hace años; en tutoriales viejos verás `git checkout`, que hace lo mismo y más cosas.",
      },
      {
        type: "p",
        text: "Crear una rama es instantáneo porque Git solo escribe una etiqueta nueva con un hash adentro. Al cambiar de rama, Git actualiza los archivos de tu carpeta para que coincidan con el commit al que apunta esa rama.",
      },
      {
        type: "diagram",
        caption: "Después de dos commits en la rama nueva, main sigue donde estaba. HEAD apunta a la rama en la que trabajas.",
        layout: "nested",
        root: {
          label: "Historia del repositorio",
          children: [
            { label: "main", sub: "apunta a 7b20d11" },
            { label: "feat/carrito-nuevo", sub: "apunta a c41a0f2 (2 commits más)", highlight: true, children: [{ label: "HEAD", sub: "estás aquí" }] },
          ],
        },
      },
      {
        type: "check",
        question: "Estás en `feat/carrito-nuevo` y haces un commit. ¿Qué se mueve?",
        options: [
          "`main` y `feat/carrito-nuevo` avanzan juntas, porque la rama salió de `main`.",
          "Solo `feat/carrito-nuevo` avanza al commit nuevo; `main` queda donde estaba.",
          "Ninguna: las ramas solo se mueven al hacer push, y hasta entonces avanza HEAD.",
        ],
        answer: 1,
        explanation: "Solo avanza la rama a la que apunta HEAD. Por eso puedes experimentar en una rama sin tocar `main`.",
      },
      { type: "h2", text: "Nombres que cuentan qué hay adentro" },
      {
        type: "p",
        text: "Usa nombres cortos y descriptivos con un prefijo: `feat/filtro-precio`, `fix/doble-pedido`, `chore/actualiza-deps`. Y mantén las ramas **cortas**: cuantos más días vive una rama aparte, más se aleja de `main` y más difícil es unirla.",
      },
      { type: "h2", text: "Detached HEAD: cuando tu dedo no está en un señalador" },
      {
        type: "p",
        text: "Si te mueves a un commit concreto, por ejemplo `git switch --detach a3f9c21` para ver cómo era la app antes, HEAD apunta directo a ese commit y no a una rama. Git lo llama **detached HEAD**. Mirar está bien; el riesgo aparece si haces commits ahí.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los commits hechos en detached HEAD no tienen ninguna rama que los señale. Si te cambias a otra rama, quedan «sueltos» y es fácil perderles el rastro. Si hiciste algo que vale la pena, antes de irte crea una rama ahí: `git switch -c experimento`.",
      },
      {
        type: "try",
        prompt: "Fuiste a un commit viejo con `git switch --detach`, arreglaste algo e hiciste un commit. Git te avisa «You are in detached HEAD state». ¿Qué comando ejecutas para no perder ese commit?",
        answer: "`git switch -c fix/arreglo-viejo` (o cualquier nombre): crea una rama que apunta a tu commit y te deja en ella. Desde ahí puedes integrarla como cualquier otra rama.",
      },
      {
        type: "check",
        question: "Tu compañera dice: «no crees ramas, que ocupan mucho espacio en el disco». ¿Es cierto?",
        options: [
          "Sí: cada rama copia todos los archivos del proyecto en una carpeta oculta.",
          "No: una rama es solo una etiqueta con un hash; casi no ocupa espacio.",
          "Solo es cierto en proyectos grandes, con miles de archivos o imágenes.",
        ],
        answer: 1,
        explanation: "Una rama es un archivo diminuto con el hash del commit al que apunta. Los commits son compartidos. Crear ramas es gratis.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tienes tu rama con el carrito nuevo y funciona. Ahora hay que traer esos commits de vuelta a `main`. Eso se llama integrar, y Git tiene varias formas de hacerlo.",
      },
    ],
    keyTakeaways: [
      "Una rama es una etiqueta que apunta a un commit y avanza con cada commit nuevo.",
      "HEAD indica dónde estás: normalmente apunta a una rama.",
      "`git switch -c` crea una rama y te mueve a ella; crear ramas es gratis.",
      "En detached HEAD, crea una rama antes de irte si hiciste commits.",
    ],
  },
  // ───────────── 7 ─────────────
  {
    slug: "git-merge-integrar-ramas",
    title: "Integrar ramas con merge",
    summary: "Integra tu rama en main con git merge: cuándo es fast-forward, cuándo crea un commit de merge y para qué sirven --no-ff y --squash.",
    skillId: "git",
    level: "principiante",
    minutes: 8,
    module: "Cómo piensa Git",
    objective: "predecir si un merge será fast-forward o de tres vías y elegir entre merge normal, `--no-ff` y `--squash`.",
    blocks: [
      {
        type: "p",
        text: "Terminaste el filtro por precio en tu rama `feat/filtro-precio` y funciona. Mientras tanto, tu compañero quizá agregó cosas a `main`, o quizá no. Ahora quieres que tus commits formen parte de `main`. ¿Qué hace Git exactamente cuando unes dos ramas?",
      },
      {
        type: "term",
        term: "Merge",
        definition: "integrar en tu rama actual los commits de otra rama. Siempre se hace parado en la rama que **recibe** los cambios.",
      },
      { type: "h2", text: "Caso 1: main no avanzó (fast-forward)" },
      {
        type: "p",
        text: "Si desde que creaste tu rama nadie agregó commits a `main`, tu rama es simplemente «main más algunos commits». Git no tiene nada que combinar: solo mueve la etiqueta `main` hacia adelante hasta tu último commit. Eso se llama **fast-forward** y no crea ningún commit nuevo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un señalador que se queda en la página 50 mientras sigues leyendo hasta la 60. Integrar es solo mover el señalador a la 60: las páginas ya están en el libro.",
      },
      { type: "h2", text: "Caso 2: las dos avanzaron (tres vías)" },
      {
        type: "term",
        term: "Merge base",
        definition: "el último commit que las dos ramas tienen en común: el punto donde se separaron.",
      },
      {
        type: "p",
        text: "Si `main` también recibió commits, las historias se separaron. Git mira tres fotos: la merge base, la punta de `main` y la punta de tu rama. Combina lo que cambió cada lado desde la base y crea un **commit de merge**, que es especial porque tiene dos padres.",
      },
      {
        type: "diagram",
        caption: "Merge de tres vías: Git compara cada punta con la merge base y crea un commit con dos padres.",
        layout: "flow",
        nodes: [
          { label: "Merge base", sub: "donde se separaron" },
          { label: "Cambios de main", sub: "lo que hizo tu compañero" },
          { label: "Cambios de tu rama", sub: "el filtro por precio" },
          { label: "Commit de merge", sub: "dos padres", highlight: true },
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `git switch main
git pull                          # trae lo último (lo verás en detalle más adelante)
git merge feat/filtro-precio      # fast-forward o commit de merge, según el caso
git log --oneline --graph         # la historia dibujada con sus ramas
git branch -d feat/filtro-precio  # la rama ya está integrada: borra la etiqueta`,
      },
      {
        type: "check",
        question: "Creaste `feat/cupones` desde `main` e hiciste 3 commits. Nadie tocó `main`. Ejecutas `git merge feat/cupones` estando en `main`. ¿Qué pasa?",
        options: [
          "Git crea un commit de merge con dos padres, uno de cada rama, como siempre.",
          "Git hace fast-forward: mueve `main` al último commit de `feat/cupones`, sin commits nuevos.",
          "Git copia los 3 commits a `main` con hashes nuevos, uno detrás del otro.",
        ],
        answer: 1,
        explanation: "Como `main` no avanzó, no hay nada que combinar. Git solo mueve la etiqueta. El commit de merge aparece cuando las dos ramas tienen commits propios.",
      },
      { type: "h2", text: "Tres estilos de integración" },
      {
        type: "compare",
        caption: "Cómo queda la historia de main según la opción",
        columns: ["Qué hace", "Cuándo conviene"],
        rows: [
          { label: "`git merge`", values: ["Fast-forward si se puede; si no, commit de merge", "Por defecto, en tu máquina"] },
          { label: "`git merge --no-ff`", values: ["Siempre crea commit de merge", "Dejar constancia de que esos commits llegaron juntos"] },
          { label: "`git merge --squash`", values: ["Junta todo en un solo cambio que tú confirmas", "Main con un commit por funcionalidad"] },
        ],
      },
      {
        type: "p",
        text: "Con `--squash`, Git prepara todos los cambios de la rama juntos y tú haces un commit normal: `git merge --squash feat/cupones` y luego `git commit -m \"feat: cupones de descuento\"`. La historia de `main` queda muy limpia, pero se pierde el detalle de los commits individuales de la rama.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "En la práctica, en los equipos casi siempre se integra desde la plataforma (GitHub, GitLab) con un botón que ofrece estas mismas tres opciones. Lo importante es que el equipo acuerde una y la use siempre.",
      },
      {
        type: "try",
        prompt: "Tu equipo quiere que en `main` cada funcionalidad aparezca como un único commit, fácil de leer y de revertir. ¿Qué estilo de integración propones y qué se pierde?",
        answer: "Squash merge: cada rama entra como un único commit con un buen mensaje. Se pierde el detalle de los commits intermedios de la rama, que de todos modos sigue visible en el pull request mientras exista.",
      },
      {
        type: "check",
        question: "¿Desde qué rama tienes que estar para integrar `feat/login` en `main` con `git merge`?",
        options: ["Desde `feat/login`.", "Desde `main`.", "Da igual."],
        answer: 1,
        explanation: "`git merge X` trae X a la rama donde estás. Para que `main` reciba los cambios, primero `git switch main`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "A veces Git no puede combinar solo: tu compañero y tú cambiaron la misma línea de forma distinta. Eso es un conflicto, y no es un error sino una pregunta. En la próxima lección aprendes a responderla.",
      },
    ],
    keyTakeaways: [
      "Se hace merge parado en la rama que recibe los cambios.",
      "Si la rama destino no avanzó, el merge es fast-forward: solo mueve la etiqueta.",
      "Si las dos avanzaron, Git combina desde la merge base y crea un commit con dos padres.",
      "`--no-ff` fuerza un commit de merge; `--squash` junta todo en un único commit.",
    ],
  },
  // ───────────── 8 ─────────────
  {
    slug: "git-resolver-conflictos",
    title: "Resolver conflictos con método",
    summary: "Lee los marcadores de conflicto, entiende qué quiso cada lado, resuélvelo con intención y termina o aborta el merge sin perder nada.",
    skillId: "git",
    level: "principiante",
    minutes: 8,
    module: "Cómo piensa Git",
    objective: "leer los marcadores de un conflicto, resolverlo con intención y terminar o abortar la operación.",
    blocks: [
      {
        type: "p",
        text: "Haces `git merge feat/iva-por-pais` y Git responde: «CONFLICT (content): Merge conflict in src/precios.js». Respira: no rompiste nada. Git encontró que las dos ramas cambiaron las mismas líneas de forma distinta y necesita que una persona decida.",
      },
      {
        type: "term",
        term: "Conflicto",
        definition: "lo que ocurre cuando dos ramas cambian la misma parte de un archivo de formas distintas y Git no puede saber cuál es la correcta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en dos personas editando la misma receta impresa. Una tachó «200 g de azúcar» y escribió «150 g»; la otra escribió «miel». Un ayudante puede juntar los cambios en renglones distintos, pero en ese renglón tiene que preguntar: ¿azúcar, miel o una mezcla?",
      },
      { type: "h2", text: "Leer los marcadores" },
      {
        type: "p",
        text: "Git deja el archivo con las dos versiones marcadas. Te recomendamos activar una vez `git config --global merge.conflictStyle zdiff3`: así también muestra cómo era la línea **antes** de que ambos la tocaran, y entiendes qué quiso hacer cada lado.",
      },
      {
        type: "code",
        lang: "text",
        code: `<<<<<<< HEAD
const IVA = 0.21;
||||||| base
const IVA = 0.16;
=======
const IVA = obtenerIvaPorPais(pais);
>>>>>>> feat/iva-por-pais`,
        caption: "Arriba tu rama (HEAD), al medio la versión original (base) y abajo la rama que estás integrando.",
      },
      {
        type: "p",
        text: "Aquí la base tenía 16 %. En `main` alguien lo actualizó a 21 %; en la otra rama lo cambiaron por una función que calcula el IVA según el país. Ninguna versión sola es la respuesta: la intención combinada es usar la función y que esta devuelva 21 % para el país que corresponda.",
      },
      {
        type: "check",
        question: "En el conflicto de arriba, ¿qué significa el bloque entre `|||||||` y `=======`?",
        options: [
          "La versión de la rama que estás integrando, con sus cambios.",
          "La versión original, antes de que las dos ramas la cambiaran.",
          "Un comentario que dejó Git con el motivo exacto del conflicto.",
        ],
        answer: 1,
        explanation: "Con `zdiff3`, ese bloque es la base común. Comparar cada lado con la base te dice qué quiso cambiar cada persona.",
      },
      { type: "h2", text: "El método en cinco pasos" },
      {
        type: "list",
        ordered: true,
        items: [
          "`git status` te lista los archivos en conflicto («both modified»).",
          "Abre cada uno, entiende la intención de cada lado y escribe el resultado final.",
          "Borra los marcadores `<<<<<<<`, `|||||||`, `=======` y `>>>>>>>`.",
          "Ejecuta los tests: un conflicto bien resuelto como texto puede romper la lógica.",
          "Marca cada archivo con `git add` y termina con `git merge --continue`.",
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `git status                  # both modified: src/precios.js
# … editas y dejas el resultado correcto …
npm test
git add src/precios.js
git merge --continue        # crea el commit de merge
git merge --abort           # o, si te perdiste: vuelve a como estaba antes del merge`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: resolver a las apuradas quedándote con «mi versión» sin leer la otra. Así se borra en silencio el trabajo de tu compañero. Si no entiendes qué quiso hacer el otro lado, pregúntale antes de decidir.",
      },
      {
        type: "try",
        prompt: "Estás a mitad de un merge con cinco archivos en conflicto, se hizo tarde y no entiendes dos de ellos. ¿Qué haces para dejar todo como estaba y retomarlo mañana con tu compañera?",
        answer: "`git merge --abort`: deshace el merge en curso y deja tu rama exactamente como estaba antes de empezar. Mañana repites `git merge` con tu compañera al lado.",
      },
      { type: "h2", text: "Atajos para casos especiales" },
      {
        type: "p",
        text: "En archivos generados, como un lockfile, a veces quieres quedarte con un lado entero: `git checkout --ours archivo` (tu rama) o `--theirs` (la que integras), y luego regenerarlo con tu herramienta. Si resuelves el mismo conflicto una y otra vez, `git config --global rerere.enabled true` hace que Git recuerde tus resoluciones.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Los conflictos crecen con el tiempo que una rama vive aparte. La mejor prevención es integrar seguido: ramas cortas, de horas o pocos días, y traer `main` a tu rama con frecuencia.",
      },
      {
        type: "check",
        question: "Resolviste el conflicto, borraste los marcadores y la app compila. ¿Qué te falta para terminar el merge?",
        options: [
          "Nada: Git detecta solo que borraste los marcadores y cierra el merge.",
          "Ejecutar los tests, marcar el archivo con `git add` y ejecutar `git merge --continue`.",
          "Hacer `git merge --abort` para guardar la resolución y cerrar el merge.",
        ],
        answer: 1,
        explanation: "Git espera que le digas que el archivo está resuelto (`git add`) y que confirmes el merge. Los tests, antes, te confirman que la lógica sigue bien.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta acá todo pasó en tu computadora. En el próximo módulo vas a conectar tu repositorio con el de tu equipo: clonar, traer cambios de otros y publicar los tuyos.",
      },
    ],
    keyTakeaways: [
      "Un conflicto es una pregunta de Git, no un error: dos ramas cambiaron lo mismo.",
      "Con `merge.conflictStyle zdiff3` ves la versión original y entiendes cada intención.",
      "Resuelve, borra marcadores, ejecuta tests, `git add` y `git merge --continue`.",
      "`git merge --abort` te devuelve al estado anterior si te pierdes.",
    ],
  },
];

export default lessons;
