import type { Lesson } from "../../types";

/** Linux: fin de Combinar comandos y Usuarios y permisos (lecciones 7–12). Plan: docs/curriculum/linux.md */
const lessons: Lesson[] = [
  {
    slug: "linux-awk-columnas-y-reportes",
    title: "awk: columnas, filtros y totales",
    summary: "Usa awk para tomar columnas separadas por espacios, filtrar por condiciones y sumar valores por grupo: reportes de una línea sobre logs y comandos.",
    skillId: "linux",
    level: "principiante",
    minutes: 9,
    module: "Combinar comandos",
    objective: "usar awk para elegir columnas, filtrar líneas por una condición y calcular totales por grupo a partir de la salida de un comando.",
    blocks: [
      {
        type: "p",
        text: "El servidor se quedó sin memoria y quieres saber qué usuario la está consumiendo. `ps aux` lista todos los programas en ejecución, con una columna de usuario y otra de memoria, pero son cientos de líneas con columnas alineadas por espacios. `cut` se confunde con esos espacios, y además necesitas sumar. Es el trabajo ideal para `awk`.",
      },
      {
        type: "term",
        term: "awk",
        definition: "un pequeño lenguaje para procesar texto por columnas. Lee una línea a la vez, la parte en campos y ejecuta lo que le indiques con cada una.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una hoja de cálculo. Cada línea es una fila y cada palabra es una celda. Con `awk` escribes una fórmula, por ejemplo «si la columna 3 es mayor que 1000, muestra la columna 1», y se aplica a todas las filas. Igual que en la planilla, al final puedes pedir un total.",
      },
      { type: "h2", text: "Elegir columnas" },
      {
        type: "code",
        lang: "bash",
        code: `ps aux | awk '{print $1, $2}'         # usuario y número de proceso
awk '{print $1}' access.log           # la IP de cada pedido
awk -F: '{print $1, $7}' /etc/passwd  # usuario y shell (separador ':')
df -h | awk 'NR > 1 {print $5, $6}'   # % usado y carpeta, sin la cabecera`,
      },
      {
        type: "term",
        term: "Campo ($1, $2…)",
        definition: "en awk, `$1` es la primera columna de la línea actual, `$2` la segunda, y así. `$0` es la línea entera y `NF` es cuántos campos tiene.",
      },
      {
        type: "p",
        text: "Por defecto, `awk` separa por espacios y tabuladores, y trata varios seguidos como uno solo: por eso funciona bien con `ps` o `df`. Con `-F:` cambias el separador a dos puntos. `NR` es el número de línea; `NR > 1` salta la primera, que suele ser una cabecera. El programa va entre comillas simples para que la shell no toque los `$`.",
      },
      {
        type: "check",
        question: "Ejecutas `awk -F, '{print $2}' ventas.csv` sobre un archivo con líneas como `2026-12-01,Lima,1500`. ¿Qué muestra?",
        options: [
          "`2026-12-01` en cada línea.",
          "`Lima` en cada línea.",
          "La línea completa, porque `-F,` no es válido.",
        ],
        answer: 1,
        explanation: "Con `-F,` el separador es la coma, así que el campo 1 es la fecha, el 2 la ciudad y el 3 el monto. `$2` muestra la ciudad.",
      },
      { type: "h2", text: "Filtrar con condiciones" },
      {
        type: "p",
        text: "Un programa de `awk` tiene la forma `condición {acción}`. La acción se ejecuta solo en las líneas que cumplen la condición. Si omites la acción, imprime la línea entera; si omites la condición, la acción se aplica a todas.",
      },
      {
        type: "code",
        lang: "bash",
        code: `awk -F: '$3 >= 1000 {print $1}' /etc/passwd   # usuarios con UID de 1000 o más
awk '$9 == 500' access.log                     # pedidos con estado 500 (campo 9)
awk -F: '$7 ~ /nologin$/ {print $1}' /etc/passwd   # shell que termina en nologin
awk 'NF > 0 && !/^#/' app.conf                 # sin líneas vacías ni comentarios`,
      },
      {
        type: "p",
        text: "`==`, `>=` y `!=` comparan; `~` significa «coincide con esta expresión regular» y `!~` «no coincide». `&&` es «y» y `||` es «o». Un patrón suelto entre barras, como `/^#/`, se compara con la línea entera, y `!` lo niega.",
      },
      { type: "h2", text: "Totales por grupo" },
      {
        type: "term",
        term: "Arreglo asociativo",
        definition: "una tabla de pares nombre → valor. En awk, `total[$1] += $6` suma el campo 6 en una casilla que se llama como el campo 1, y la crea si no existe.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Memoria (columna RSS, en KiB) por usuario, en MiB con un decimal
ps aux | awk 'NR > 1 { mem[$1] += $6 }
  END { for (u in mem) printf "%s %.1f\\n", u, mem[u] / 1024 }' | sort -k2 -rn`,
        caption: "Sumar por grupo: un bloque se ejecuta en cada línea y `END` al terminar.",
      },
      {
        type: "diagram",
        caption: "awk recorre el texto una vez: aplica tu regla a cada línea y, al final, ejecuta el bloque END con los totales.",
        layout: "flow",
        nodes: [
          { label: "BEGIN", sub: "opcional: antes de leer" },
          { label: "Cada línea", sub: "condición {acción}", highlight: true },
          { label: "END", sub: "al terminar: totales" },
        ],
      },
      {
        type: "p",
        text: "En cada línea, `mem[$1] += $6` suma la memoria del proceso a la casilla de su usuario. Cuando no quedan líneas, `END` recorre la tabla con `for (u in mem)` e imprime cada usuario. `printf` da formato: `%s` es texto, `%.1f` un número con un decimal. Como awk no garantiza el orden del `for`, el `sort` final ordena por la columna 2.",
      },
      {
        type: "check",
        question: "Quieres contar cuántos pedidos hizo cada IP con awk. ¿Por qué el resultado va en un bloque `END` y no en la acción de cada línea?",
        options: [
          "Porque `print` solo funciona dentro de `END`, y en las acciones de línea hay que usar `printf`.",
          "Porque el total de cada IP recién se conoce después de leer todas las líneas.",
          "Porque `END` hace que awk lea el archivo en paralelo y termine más rápido.",
        ],
        answer: 1,
        explanation: "Si imprimieras en cada línea, verías conteos parciales que van creciendo. `END` corre una sola vez, cuando ya se leyó todo y los totales están completos.",
      },
      {
        type: "try",
        prompt: "En `ps aux`, el campo 8 es el estado del proceso, y los procesos «zombis» tienen un estado que empieza con `Z`. Escribe un comando que cuente cuántos zombis hay.",
        answer: "`ps aux | awk '$8 ~ /^Z/ {n++} END {print n + 0}'`. La condición elige las líneas con estado que empieza con Z, `n++` las cuenta y `n + 0` imprime 0 en vez de vacío si no hay ninguna.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Usa siempre comillas simples alrededor del programa de awk. Con comillas dobles, la shell reemplaza `$1` por su propio primer argumento (casi siempre vacío) antes de que awk lo vea, y obtienes resultados absurdos sin ningún mensaje de error.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con `grep`, `sort`, `uniq` y `awk` ya respondes casi cualquier pregunta sobre un texto. En la próxima lección vas a encontrar archivos en todo el disco por nombre, tamaño o fecha, y a entender qué es realmente un archivo para Linux.",
      },
    ],
    keyTakeaways: [
      "awk procesa texto por columnas: `$1`, `$2`… son los campos, `NR` el número de línea y `NF` la cantidad de campos.",
      "Un programa es `condición {acción}`; `-F` cambia el separador.",
      "Con arreglos (`total[$1] += $2`) y un bloque `END` calculas totales por grupo.",
      "El programa va entre comillas simples para que la shell no reemplace los `$`.",
    ],
  },
  {
    slug: "linux-find-enlaces-e-inodos",
    title: "Encontrar archivos y crear enlaces: find, ln e inodos",
    summary: "Busca archivos por nombre, tamaño o fecha con find, entiende qué es un inodo y usa enlaces simbólicos para desplegar y volver atrás en un segundo.",
    skillId: "linux",
    level: "principiante",
    minutes: 8,
    module: "Combinar comandos",
    objective: "encontrar archivos por nombre, tamaño o antigüedad con find y usar un enlace simbólico para cambiar de versión una app.",
    blocks: [
      {
        type: "p",
        text: "El disco del servidor está al 95 % y nadie sabe por qué. Hay que encontrar los archivos enormes. Además, tu equipo quiere poder volver a la versión anterior de la app en segundos si un despliegue sale mal. Las dos cosas se resuelven con herramientas que se apoyan en cómo Linux guarda los archivos.",
      },
      { type: "h2", text: "find: buscar por cualquier criterio" },
      {
        type: "code",
        lang: "bash",
        code: `find /var/log -name '*.log'                 # por nombre (comodín entre comillas)
find / -xdev -type f -size +500M 2>/dev/null   # archivos de más de 500 MB
find /var/log/miapp -mtime +7               # modificados hace más de 7 días
find /srv -type d -name node_modules        # solo carpetas (-type d)
find /tmp -user ana -mmin -30               # de ana, tocados en los últimos 30 min`,
      },
      {
        type: "p",
        text: "`find` recibe una carpeta donde empezar y criterios que se combinan. `-type f` son archivos y `-type d` carpetas. `-size +500M` significa «más de 500 MB». `-mtime +7` es «modificado hace más de 7 días» y `-mtime -1`, «en el último día». `-xdev` evita meterse en otros discos y en `/proc`, y `2>/dev/null` esconde los avisos de carpetas sin permiso.",
      },
      {
        type: "check",
        question: "Quieres borrar los logs de tu app que tengan más de 14 días. ¿Qué haces primero?",
        options: [
          "`find /var/log/miapp -name '*.log' -mtime +14 -delete` directamente, porque `find` ya filtra bien.",
          "`find /var/log/miapp -name '*.log' -mtime +14` para ver la lista y, si está bien, sumar `-delete`.",
          "`rm /var/log/miapp/*` y dejar que la app vuelva a generar los logs nuevos desde cero.",
        ],
        answer: 1,
        explanation: "`-delete` borra sin preguntar y no hay papelera. Mirar la lista primero te muestra si el criterio es el que creías. Recién entonces agregas `-delete` al mismo comando.",
      },
      { type: "h2", text: "Qué es un archivo para Linux: el inodo" },
      {
        type: "term",
        term: "Inodo",
        definition: "la ficha interna de un archivo: guarda su dueño, permisos, tamaño, fechas y dónde están sus datos en el disco. El nombre del archivo no está en el inodo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una biblioteca. El libro y su ficha de catálogo son el inodo. El nombre que ves en la carpeta es una etiqueta en un estante que dice «la ficha 4821 está acá». Puede haber dos etiquetas para la misma ficha, y el libro no se tira mientras quede alguna etiqueta o alguien lo esté leyendo.",
      },
      {
        type: "term",
        term: "Enlace simbólico",
        definition: "un archivo pequeño que solo contiene una ruta hacia otro archivo o carpeta, como un acceso directo. Si borras el destino, el enlace queda roto.",
      },
      {
        type: "p",
        text: "También existe el **enlace duro**: otra etiqueta para el mismo inodo, creada con `ln` sin `-s`. Se usa poco, pero explica algo que vas a ver: si borras un log que un programa todavía tiene abierto, el espacio no se libera hasta que el programa lo cierre. El nombre desapareció, pero el inodo sigue en uso.",
      },
      {
        type: "compare",
        caption: "Enlace simbólico frente a enlace duro",
        columns: ["Simbólico (`ln -s`)", "Duro (`ln`)"],
        rows: [
          { label: "Qué guarda", values: ["Una ruta al destino", "Otro nombre para el mismo inodo"] },
          { label: "Si borras el original", values: ["Queda roto", "Sigue funcionando"] },
          { label: "Sirve para carpetas", values: ["Sí", "No"] },
          { label: "Uso típico", values: ["Versiones, accesos directos", "Casos especiales, copias de seguridad"] },
        ],
      },
      { type: "h2", text: "El truco de los despliegues: un enlace «current»" },
      {
        type: "code",
        lang: "bash",
        code: `ls /opt/tienda/releases/        # 2026-12-15  2026-12-16
ln -sfn /opt/tienda/releases/2026-12-16 /opt/tienda/current   # apuntar a la nueva
readlink -f /opt/tienda/current # a dónde apunta: .../2026-12-16
ls -l /opt/tienda/              # current -> /opt/tienda/releases/2026-12-16
ls -li                          # -i muestra el número de inodo de cada archivo`,
        caption: "Cada versión en su carpeta; el servicio siempre arranca desde `current`.",
      },
      {
        type: "p",
        text: "El servicio se configura para arrancar desde `/opt/tienda/current`. Desplegar es copiar la versión nueva a `releases/` y mover el enlace. `-s` crea un enlace simbólico, `-f` reemplaza el que había y `-n` evita que se cree un enlace dentro de la carpeta vieja. Volver atrás es mover el enlace otra vez.",
      },
      {
        type: "try",
        prompt: "El despliegue de hoy (`2026-12-16`) tiene un error grave. ¿Qué comando escribes para volver a la versión de ayer?",
        answer: "`ln -sfn /opt/tienda/releases/2026-12-15 /opt/tienda/current` y luego reiniciar el servicio. La versión vieja nunca se borró, así que volver atrás tarda un segundo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si limpias versiones viejas de `releases/`, nunca borres la carpeta a la que apunta `current`: el enlace quedaría roto y el servicio no arrancaría. Antes de borrar, revisa a dónde apunta con `readlink -f`.",
      },
      {
        type: "check",
        question: "Creaste `ln -s /opt/app/config.yml ~/config.yml` y después alguien borra `/opt/app/config.yml`. ¿Qué pasa al abrir `~/config.yml`?",
        options: [
          "Se abre normalmente, porque el enlace simbólico guardó una copia del contenido.",
          "Falla: el enlace sigue existiendo, pero apunta a una ruta que ya no existe.",
          "El enlace se borra solo al mismo tiempo que el original, así que ya no existe.",
        ],
        answer: 1,
        explanation: "Un enlace simbólico solo guarda la ruta. Si el destino desaparece, el enlace queda roto: `ls -l` lo muestra, pero abrirlo da «No such file or directory».",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Viste que cada inodo guarda un dueño y unos permisos. Con eso empieza el próximo módulo: quién es quién en un servidor Linux, cómo se crean usuarios y grupos, y por qué cada servicio debería tener su propia cuenta.",
      },
    ],
    keyTakeaways: [
      "`find` busca por nombre, tipo, tamaño y fecha; mira el resultado antes de agregar `-delete`.",
      "Un inodo guarda los datos y metadatos de un archivo; el nombre es solo una etiqueta que apunta a él.",
      "Un enlace simbólico guarda una ruta y se rompe si el destino desaparece.",
      "El patrón `releases/` + enlace `current` permite desplegar y volver atrás en un segundo.",
    ],
  },
  {
    slug: "linux-usuarios-y-grupos",
    title: "Usuarios y grupos: quién es quién en el servidor",
    summary: "Cómo Linux identifica a personas y servicios: /etc/passwd, UID, grupos, cuentas de sistema y cómo crear y modificar usuarios sin romper nada.",
    skillId: "linux",
    level: "principiante",
    minutes: 8,
    module: "Usuarios y permisos",
    objective: "leer /etc/passwd, crear una cuenta para una persona y otra para un servicio, y agregar a alguien a un grupo sin quitarle los demás.",
    blocks: [
      {
        type: "p",
        text: "En tu equipo hay tres desarrolladores, y en el servidor corren una API y una base de datos. Hasta ahora todos entran con la misma cuenta y la misma contraseña. Un día alguien borra una carpeta importante y no hay forma de saber quién fue. Además, si alguien se va del equipo, hay que cambiar la contraseña de todos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio de oficinas con credenciales. Cada persona tiene la suya, con su nombre, y cada credencial abre ciertas puertas. Los grupos son como un pase de piso: «todos los del equipo de pagos pueden entrar al piso 3». Si alguien se va, desactivas su credencial y nadie más se entera.",
      },
      { type: "h2", text: "Cómo te ve Linux" },
      {
        type: "term",
        term: "UID",
        definition: "el número que identifica a un usuario. Linux trabaja con números; el nombre es para las personas. El UID 0 es siempre root, el administrador.",
      },
      {
        type: "term",
        term: "Grupo",
        definition: "un conjunto de usuarios con un nombre y un número (GID). Sirve para dar el mismo permiso a varias personas o servicios de una vez.",
      },
      {
        type: "code",
        lang: "bash",
        code: `id            # uid=1000(ana) gid=1000(ana) groups=1000(ana),27(sudo)
whoami        # ana
grep ana /etc/passwd
# ana:x:1000:1000:Ana Pérez:/home/ana:/bin/bash`,
      },
      {
        type: "p",
        text: "Cada línea de `/etc/passwd` describe un usuario con siete campos separados por `:`: nombre, una `x` (la contraseña cifrada está en otro archivo, `/etc/shadow`, que solo root puede leer), UID, GID del grupo principal, descripción, carpeta personal y shell. Los grupos se listan en `/etc/group`.",
      },
      {
        type: "check",
        question: "Ves la línea `backup:x:34:34:backup:/var/backups:/usr/sbin/nologin`. ¿Qué puedes deducir?",
        options: [
          "Es una persona del equipo que se llama Backup y guarda sus archivos en `/var/backups`.",
          "Es una cuenta para un servicio: UID bajo y una shell que no permite iniciar sesión.",
          "Es root con otro nombre, porque su carpeta está en `/var` y su UID es bajo.",
        ],
        answer: 1,
        explanation: "Los UID bajos, normalmente menores a 1000, son cuentas del sistema. La shell `nologin` impide entrar con ella: existe para que un programa corra con esa identidad, no para que alguien la use.",
      },
      { type: "h2", text: "Personas y servicios" },
      {
        type: "term",
        term: "Cuenta de sistema",
        definition: "un usuario creado para que un programa corra con él, sin carpeta personal ni posibilidad de iniciar sesión. Así, si el programa tiene una falla, el daño queda limitado a lo que esa cuenta puede tocar.",
      },
      {
        type: "code",
        lang: "bash",
        code: `sudo useradd -m -s /bin/bash luis              # persona: con carpeta y shell
sudo passwd luis                               # le pone una contraseña
sudo useradd --system --no-create-home \\
  --shell /usr/sbin/nologin inventario         # servicio: sin login
sudo usermod -aG docker ana                    # agrega ana al grupo docker
sudo passwd -l exempleado                      # bloquea una cuenta`,
      },
      {
        type: "p",
        text: "`-m` crea la carpeta personal y `-s` elige la shell. Para un servicio, `--system` le da un UID bajo y `nologin` impide usarla para entrar. La barra invertida al final de una línea permite seguir el comando en la siguiente. En Debian y Ubuntu también existe `adduser`, que hace preguntas paso a paso.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En `usermod -aG`, la `a` significa «agregar». Si escribes `usermod -G docker ana` sin la `a`, reemplazas **todos** los grupos extra de Ana por `docker`, y puede perder el grupo `sudo`. Otro detalle: pertenecer al grupo `docker` equivale en la práctica a ser root, así que dalo con cuidado.",
      },
      {
        type: "try",
        prompt: "Agregaste a Luis al grupo `deploy` con `sudo usermod -aG deploy luis`, pero él ejecuta `id` y el grupo no aparece. ¿Qué pasó y qué tiene que hacer?",
        answer: "Los grupos se cargan al iniciar sesión. La sesión que Luis tenía abierta sigue con los grupos de antes. Tiene que cerrar sesión y volver a entrar (o abrir una nueva conexión SSH), y ahí `id` va a mostrar `deploy`.",
      },
      {
        type: "check",
        question: "Vas a instalar tu API «pedidos» en el servidor. ¿Con qué usuario debería correr?",
        options: [
          "Con root, para que nunca tenga problemas de permisos al leer o escribir sus archivos.",
          "Con tu usuario personal, porque ya tiene todo configurado y conoces sus permisos.",
          "Con una cuenta de sistema `pedidos`, sin login y con acceso solo a sus carpetas.",
        ],
        answer: 2,
        explanation: "Si alguien encuentra una falla en la API, solo puede hacer lo que su cuenta puede hacer. Con root controlaría el servidor entero; con tu usuario, tus archivos y claves.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes quién es quién. Ahora falta decidir qué puede hacer cada uno con cada archivo: leerlo, modificarlo o ejecutarlo. Eso son los permisos, y es el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Cada usuario tiene un UID; root es el 0. `/etc/passwd` tiene siete campos separados por `:`.",
      "Las personas tienen carpeta y shell; los servicios, una cuenta de sistema sin login.",
      "`usermod -aG grupo usuario` agrega sin quitar otros grupos; sin `-a`, los reemplaza.",
      "Los grupos nuevos se aplican al volver a iniciar sesión.",
    ],
    practice: ["linux-usuarios-humanos-passwd"],
  },
  {
    slug: "linux-permisos-rwx-chmod-chown",
    title: "Permisos: leer rwx y cambiarlos con chmod y chown",
    summary: "Lee los permisos de ls -l, tradúcelos a números como 640 o 755, cámbialos con chmod y chown y resuelve un «Permission denied» paso a paso.",
    skillId: "linux",
    level: "principiante",
    minutes: 9,
    module: "Usuarios y permisos",
    objective: "leer los permisos de un archivo, traducirlos a octal, cambiarlos con chmod y chown y encontrar la causa de un «Permission denied».",
    blocks: [
      {
        type: "p",
        text: "Tu API arranca y muere con `Permission denied` al leer su configuración. Al mismo tiempo, descubres que ese archivo, que tiene la contraseña de la base de datos, lo puede leer cualquier usuario del servidor. Los dos problemas tienen el mismo origen: los permisos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una caja con tres llaveros. Uno es del dueño, otro de su equipo y otro de cualquier visitante. Cada llavero puede tener hasta tres llaves: para mirar adentro, para cambiar lo que hay y para usarlo. El dueño decide qué llaves pone en cada llavero.",
      },
      { type: "h2", text: "Leer los permisos" },
      {
        type: "code",
        lang: "bash",
        code: `ls -l /etc/pedidos/
# -rw-r----- 1 root pedidos  220 dic 16 10:02 config.env
# drwxr-xr-x 2 root root    4096 dic 16 10:00 plantillas

# Cómo se lee la primera línea:
#   -            tipo: archivo común
#   rw- r-- ---  permisos del dueño, del grupo y de los demás
#   root pedidos el dueño y el grupo del archivo`,
      },
      {
        type: "term",
        term: "Permisos rwx",
        definition: "tres letras por cada tipo de persona: `r` (read) es leer, `w` (write) es modificar y `x` (execute) es ejecutar. Un guion significa que ese permiso no está.",
      },
      {
        type: "p",
        text: "El primer carácter es el tipo: `-` archivo, `d` carpeta, `l` enlace. Después vienen tres tríos: para el **dueño**, para el **grupo** del archivo y para **los demás**. En el ejemplo, root puede leer y escribir `config.env`, el grupo `pedidos` solo leerlo y nadie más puede tocarlo.",
      },
      {
        type: "compare",
        caption: "La misma letra significa cosas distintas en un archivo y en una carpeta",
        columns: ["En un archivo", "En una carpeta"],
        rows: [
          { label: "r", values: ["Leer su contenido", "Listar qué hay adentro"] },
          { label: "w", values: ["Modificarlo", "Crear, borrar o renombrar lo de adentro"] },
          { label: "x", values: ["Ejecutarlo como programa", "Entrar y llegar a lo de adentro"] },
        ],
      },
      {
        type: "check",
        question: "Un archivo tiene permisos `-rw-r--r--`, pero la carpeta que lo contiene es `drwx------` y su dueño es otro usuario. ¿Puedes leer el archivo?",
        options: [
          "Sí: el archivo tiene `r` para todos, y eso es lo único que se revisa al leer.",
          "No: sin `x` en la carpeta no puedes llegar al archivo, aunque el archivo lo permita.",
          "Sí, pero solo con `cat`, porque los editores necesitan permiso en la carpeta.",
        ],
        answer: 1,
        explanation: "Para llegar a un archivo necesitas `x` en cada carpeta del camino. Aquí la carpeta solo deja pasar a su dueño, así que el permiso del archivo nunca se llega a evaluar.",
      },
      { type: "h2", text: "Los números: 640, 755…" },
      {
        type: "term",
        term: "Modo octal",
        definition: "la forma de escribir los permisos con tres dígitos, uno por trío. Cada permiso vale un número: `r` = 4, `w` = 2, `x` = 1, y se suman.",
      },
      {
        type: "p",
        text: "`rw-` es 4 + 2 = 6, `r--` es 4, `r-x` es 4 + 1 = 5 y `rwx` es 7. Así, `rw-r-----` es **640** y `rwxr-xr-x` es **755**. Hay pocos valores que vas a usar a diario: 644 para archivos normales, 640 o 600 para secretos, 755 para programas y carpetas públicas, 750 o 700 para carpetas privadas.",
      },
      {
        type: "code",
        lang: "bash",
        code: `chmod 640 /etc/pedidos/config.env      # dueño lee y escribe, grupo lee
chmod 755 /usr/local/bin/backup.sh     # todos ejecutan, solo el dueño modifica
chmod u+x script.sh                    # agrega ejecución al dueño (u=user)
chmod o-r informe.txt                  # quita lectura a los demás (o=others)
sudo chown root:pedidos /etc/pedidos/config.env   # dueño:grupo
sudo chown -R pedidos:pedidos /var/lib/pedidos    # -R: toda la carpeta`,
      },
      {
        type: "p",
        text: "`chmod` cambia permisos, con números o con letras: `u`, `g` y `o` son dueño, grupo y otros; `+` agrega, `-` quita. `chown` cambia el dueño y el grupo, y solo root puede usarlo para regalar archivos. `-R` aplica el cambio a todo lo que hay dentro de una carpeta.",
      },
      {
        type: "try",
        prompt: "Un archivo `.env` con secretos debe poder leerlo y modificarlo su dueño, leerlo el grupo del servicio, y nadie más. ¿Qué número le pones?",
        answer: "640: el dueño tiene `rw-` (6), el grupo `r--` (4) y los demás `---` (0). Si el servicio corre como el mismo dueño del archivo, puedes ir más estricto con 600.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`chmod 777` «arregla» casi cualquier `Permission denied`, y por eso es tan peligroso: cualquier usuario o programa del servidor puede modificar ese archivo, incluso reemplazar tu código. Busca qué permiso falta de verdad y da solo ese.",
      },
      { type: "h2", text: "Resolver un «Permission denied»" },
      {
        type: "p",
        text: "Primero, pregúntate con qué usuario corre el programa (lo verás en el servicio o con `ps`). Después revisa el camino completo, carpeta por carpeta. `namei -l /etc/pedidos/config.env` muestra los permisos de cada parte de la ruta de una vez, y suele encontrar al culpable en segundos.",
      },
      {
        type: "check",
        question: "La API corre como el usuario `pedidos` y no puede leer `config.env`, que es `-rw-r----- root root`. ¿Cuál es el arreglo correcto?",
        options: [
          "`chmod 777 config.env`, para que el usuario `pedidos` pueda leerlo sin cambiar el dueño.",
          "`chown root:pedidos config.env`, para que el grupo `pedidos` tenga la lectura que ya da el 640.",
          "Hacer que la API corra como root, que es el dueño del archivo y ya tiene lectura.",
        ],
        answer: 1,
        explanation: "El archivo ya da lectura al grupo, pero el grupo es `root`. Cambiar el grupo a `pedidos` da exactamente el acceso necesario: el servicio lee, no escribe, y el resto del servidor no ve nada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya controlas los permisos de un archivo. Pero cuando dos personas trabajan en la misma carpeta, los archivos nuevos que crea una pueden quedar fuera del alcance de la otra. En la próxima lección vas a resolverlo con umask y setgid.",
      },
    ],
    keyTakeaways: [
      "`ls -l` muestra tres tríos `rwx`: dueño, grupo y otros.",
      "En octal `r`=4, `w`=2, `x`=1: 640 para secretos, 644 para archivos, 755 para programas y carpetas.",
      "En una carpeta, `x` permite entrar: para llegar a un archivo necesitas `x` en todo el camino.",
      "`chmod` cambia permisos y `chown` dueño y grupo; `chmod 777` nunca es la solución.",
    ],
  },
  {
    slug: "linux-umask-setgid-y-carpetas-compartidas",
    title: "Carpetas compartidas: umask, setgid y sticky bit",
    summary: "Haz que un equipo trabaje en la misma carpeta sin pisarse: permisos por defecto con umask, herencia de grupo con setgid y el sticky bit de /tmp.",
    skillId: "linux",
    level: "intermedio",
    minutes: 8,
    module: "Usuarios y permisos",
    objective: "preparar una carpeta para que varias personas trabajen en ella y explicar qué permisos reciben los archivos nuevos.",
    blocks: [
      {
        type: "p",
        text: "Ana y Luis despliegan la misma app en `/srv/web`. Ana sube una versión nueva y, al día siguiente, Luis no puede modificar esos archivos: quedaron con el grupo personal de Ana y sin permiso de escritura para el grupo. Nadie hizo nada mal a propósito; así funcionan los permisos por defecto.",
      },
      { type: "h2", text: "Los permisos con los que nace un archivo" },
      {
        type: "term",
        term: "umask",
        definition: "una máscara que dice qué permisos se le **quitan** a todo archivo o carpeta nuevo. Con la umask típica `022`, nadie más que el dueño puede escribir.",
      },
      {
        type: "p",
        text: "Los programas piden crear archivos con 666 (lectura y escritura para todos) y carpetas con 777. La umask resta: con `022`, los archivos nacen en 644 y las carpetas en 755. Con `002`, el grupo conserva la escritura: 664 y 775. Con `027`, los demás no ven nada: 640 y 750.",
      },
      {
        type: "code",
        lang: "bash",
        code: `umask              # 0022: la actual
touch a.txt; mkdir carpeta
ls -ld a.txt carpeta
# -rw-r--r-- a.txt      (666 - 022 = 644)
# drwxr-xr-x carpeta    (777 - 022 = 755)
umask 002          # solo para esta sesión: el grupo también escribe`,
      },
      {
        type: "check",
        question: "Con `umask 027`, ¿con qué permisos nace un archivo nuevo?",
        options: [
          "`rw-r-----` (640).",
          "`rwxr-x---` (750).",
          "`rw-rw-rw-` (666).",
        ],
        answer: 0,
        explanation: "Un archivo parte de 666 y la umask quita 0 al dueño, 2 (escritura) al grupo y 7 (todo) a los demás: queda 640. El 750 sería una carpeta, que parte de 777.",
      },
      { type: "h2", text: "setgid: que todo herede el grupo de la carpeta" },
      {
        type: "term",
        term: "setgid (en una carpeta)",
        definition: "un permiso especial que hace que todo lo que se crea dentro de la carpeta pertenezca al grupo de la carpeta, y no al grupo personal de quien lo creó.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una carpeta de oficina con un sello del equipo en la tapa. Cualquier hoja que alguien guarda ahí queda sellada automáticamente como «del equipo», sin importar quién la escribió. El setgid es ese sello.",
      },
      {
        type: "code",
        lang: "bash",
        code: `sudo groupadd web
sudo usermod -aG web ana && sudo usermod -aG web luis
sudo chown -R root:web /srv/web
sudo chmod 2775 /srv/web        # el 2 delante es setgid
ls -ld /srv/web
# drwxrwsr-x root web /srv/web   (la 's' en el grupo indica setgid)`,
        caption: "Un grupo para el equipo, la carpeta del grupo y setgid para que lo nuevo lo herede.",
      },
      {
        type: "p",
        text: "Los permisos especiales van en un cuarto dígito, adelante: 2 es setgid, así que `2775` significa setgid más `rwxrwxr-x`. Si los demás no deben ver nada, sería `2770`. Ojo: setgid arregla el **grupo** de los archivos nuevos, pero no su permiso de escritura. Eso depende de la umask de quien los crea.",
      },
      {
        type: "diagram",
        caption: "Para que el equipo comparta de verdad hacen falta las tres piezas: grupo, setgid y una umask que deje escribir al grupo.",
        layout: "flow",
        nodes: [
          { label: "Grupo del equipo", sub: "groupadd + usermod -aG" },
          { label: "Carpeta del grupo", sub: "chown root:web" },
          { label: "setgid", sub: "chmod 2775", highlight: true },
          { label: "umask 002", sub: "el grupo puede escribir" },
        ],
      },
      {
        type: "check",
        question: "La carpeta ya tiene setgid y grupo `web`. Ana crea un archivo y queda `-rw-r--r-- ana web`. Luis no puede editarlo. ¿Qué falta?",
        options: [
          "Volver a aplicar setgid, porque se desactiva cada vez que alguien crea un archivo.",
          "Que Ana use una umask que no quite la escritura al grupo, como `002`.",
          "Cambiar el dueño de la carpeta a Luis, para que pueda editar todo lo que tenga adentro.",
        ],
        answer: 1,
        explanation: "El grupo ya es el correcto: setgid funcionó. El problema es que la umask `022` de Ana le quitó la `w` al grupo. Con `002` el archivo nacería `rw-rw-r--`.",
      },
      { type: "h2", text: "El sticky bit y los permisos a medida" },
      {
        type: "term",
        term: "Sticky bit",
        definition: "un permiso especial para carpetas donde todos escriben: cada uno puede crear archivos, pero solo el dueño de un archivo puede borrarlo o renombrarlo.",
      },
      {
        type: "p",
        text: "`/tmp` es el ejemplo clásico: `ls -ld /tmp` muestra `drwxrwxrwt`, y la `t` final es el sticky bit (modo `1777`). Todos escriben ahí, pero nadie borra lo ajeno. Cuando necesitas dar acceso a una persona puntual sin cambiar el grupo, existen las ACL (listas de control de acceso, permisos extra para usuarios concretos): `setfacl -m u:auditor:r archivo.log` da lectura solo al usuario `auditor`.",
      },
      {
        type: "try",
        prompt: "Preparas `/srv/reportes` para el grupo `analistas`: todos deben poder crear y editar archivos ahí, los de afuera no deben ver nada, y nadie debe poder borrar el archivo de otro. ¿Qué modo octal le das a la carpeta?",
        answer: "`3770`: el 3 es setgid (2) más sticky (1); `770` da todo al dueño y al grupo y nada a los demás. Además, los analistas necesitan una umask como `007` o `002` para que sus archivos queden editables por el grupo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No confundas setgid en carpetas con **setuid** en programas (el 4 delante). Un programa con setuid corre con los permisos de su dueño, y si ese dueño es root y el programa tiene una falla, cualquiera puede volverse root. Revisa cuáles hay con `find / -xdev -perm -4000`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya repartes permisos entre personas. Queda la pregunta más delicada: cómo hacer tareas de administrador sin vivir como root. En la próxima lección vas a usar `sudo` con criterio.",
      },
    ],
    keyTakeaways: [
      "La umask quita permisos a lo nuevo: con `022` archivos 644 y carpetas 755; con `002` el grupo también escribe.",
      "setgid en una carpeta (`2xxx`) hace que lo creado dentro herede su grupo.",
      "Una carpeta de equipo necesita grupo, setgid y una umask que deje escribir al grupo.",
      "El sticky bit (`1xxx`) impide borrar lo ajeno; setuid en programas es un riesgo que hay que auditar.",
    ],
    practice: ["linux-directorio-compartido-permisos"],
  },
  {
    slug: "linux-sudo-y-root",
    title: "root y sudo: poder de administrador con cuidado",
    summary: "Por qué no trabajar como root, cómo funciona sudo, cómo dar permisos acotados en /etc/sudoers.d con visudo y cómo no quedarte afuera.",
    skillId: "linux",
    level: "intermedio",
    minutes: 7,
    module: "Usuarios y permisos",
    objective: "usar sudo para tareas puntuales de administrador y escribir una regla que deje a un usuario ejecutar un solo comando como root.",
    blocks: [
      {
        type: "p",
        text: "Para instalar un programa o reiniciar un servicio necesitas permisos de administrador. Lo más cómodo parece entrar como root y quedarse ahí. Hasta el día en que un comando con un error de tipeo borra media carpeta del sistema, y nadie sabe quién lo ejecutó porque todos usaban la misma cuenta.",
      },
      {
        type: "term",
        term: "root",
        definition: "el usuario administrador, con UID 0. El kernel no le aplica restricciones de permisos: puede leer, cambiar o borrar cualquier cosa.",
      },
      {
        type: "term",
        term: "sudo",
        definition: "un comando que ejecuta **otro** comando como root (u otro usuario), si las reglas lo permiten, y deja registrado quién lo hizo y cuándo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la llave maestra de un edificio. No la llevas en el bolsillo todo el día: la pides en recepción para una tarea, la usas y la devuelves. Recepción anota quién la pidió y para qué. `sudo` es esa recepción.",
      },
      { type: "h2", text: "Usar sudo en el día a día" },
      {
        type: "code",
        lang: "bash",
        code: `sudo apt update                  # un comando como root (pide TU contraseña)
sudo systemctl restart nginx
sudo -u postgres psql            # un comando como OTRO usuario
sudo -l                          # qué tienes permitido hacer con sudo
sudo -i                          # una sesión completa de root: úsala poco
sudo journalctl _COMM=sudo -n 20 # quién usó sudo últimamente`,
      },
      {
        type: "p",
        text: "`sudo` pide tu propia contraseña, no la de root, y la recuerda unos minutos. En Ubuntu, los usuarios del grupo `sudo` pueden usarlo; en la familia de RHEL, el grupo se llama `wheel`. Cada uso queda en el registro del sistema, y ese rastro es parte de la gracia.",
      },
      {
        type: "check",
        question: "Necesitas entrar a la base de datos PostgreSQL con su usuario administrador, que se llama `postgres`. ¿Qué comando usas?",
        options: [
          "`sudo psql`, que entra como root y root es administrador en cualquier base de datos.",
          "`sudo -u postgres psql`, que ejecuta `psql` como el usuario `postgres`.",
          "Pedirle a alguien la contraseña de root, usar `su` y después ejecutar `psql`.",
        ],
        answer: 1,
        explanation: "`-u` elige con qué usuario correr el comando. PostgreSQL reconoce al usuario del sistema `postgres` como su administrador; como root, `psql` no te dejaría entrar.",
      },
      { type: "h2", text: "Permisos acotados con sudoers" },
      {
        type: "term",
        term: "sudoers",
        definition: "la configuración de quién puede usar `sudo` y para qué. Vive en `/etc/sudoers` y en archivos sueltos dentro de `/etc/sudoers.d/`.",
      },
      {
        type: "p",
        text: "No todos necesitan ser administradores completos. Un sistema de despliegue, por ejemplo, solo tiene que poder reiniciar la app. Para eso escribes una regla en un archivo propio dentro de `/etc/sudoers.d/`, siempre con `visudo`, que revisa la sintaxis antes de guardar.",
      },
      {
        type: "code",
        lang: "bash",
        code: `sudo visudo -f /etc/sudoers.d/deploy

# Contenido del archivo: quién, en qué máquinas, como quién, qué comando
deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart tienda.service

sudo -l -U deploy    # comprobar qué puede hacer deploy`,
      },
      {
        type: "p",
        text: "La regla dice: el usuario `deploy`, en cualquier máquina (`ALL`), puede ejecutar como root, sin contraseña, exactamente `systemctl restart tienda.service`. Ruta absoluta y argumentos fijos: si pones comodines o un editor de texto, le estás dando una puerta para hacer cualquier cosa.",
      },
      {
        type: "compare",
        caption: "Tres formas de ser administrador, de más a menos recomendable",
        columns: ["Qué hace", "Rastro"],
        rows: [
          { label: "`sudo comando`", values: ["Un comando como root", "Queda registrado quién y qué"] },
          { label: "`sudo -i`", values: ["Una sesión entera de root", "Solo se registra que abriste la sesión"] },
          { label: "`su -` con la clave de root", values: ["Entrar como root", "No se sabe quién fue: todos comparten la clave"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca edites `/etc/sudoers` con un editor común: un error de sintaxis deja a todo el mundo sin `sudo`, y en un servidor remoto puedes quedarte sin forma de arreglarlo. Usa `visudo` y deja abierta una segunda sesión con root mientras pruebas el cambio.",
      },
      {
        type: "try",
        prompt: "El usuario `monitor` necesita ver los logs de cualquier servicio con `journalctl`, pero nada más. Escribe la regla de sudoers.",
        answer: "`monitor ALL=(root) /usr/bin/journalctl`. Sin `NOPASSWD`, le pedirá su contraseña. Es una regla razonable porque `journalctl` solo lee; aun así, conviene revisar que el programa no permita ejecutar otros comandos desde adentro.",
      },
      {
        type: "check",
        question: "Un compañero propone `deploy ALL=(root) NOPASSWD: ALL` «para que el despliegue no falle por permisos». ¿Cuál es el problema?",
        options: [
          "Ninguno: el usuario deploy es de confianza y solo lo usa el sistema de despliegue.",
          "Que quien robe las credenciales de deploy obtiene root completo, sin contraseña.",
          "Que la regla no es válida y `visudo` la rechaza, porque `NOPASSWD` no se combina con `ALL`.",
        ],
        answer: 1,
        explanation: "La regla es válida, y ese es el riesgo: convierte a deploy en root. Las credenciales de un sistema de despliegue están en más lugares que las de una persona, así que conviene darle solo los comandos que necesita.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con `sudo` ya puedes instalar programas. En el próximo módulo vas a ver cómo se instala software en Linux de forma segura y qué pasa con un programa una vez que está corriendo.",
      },
    ],
    keyTakeaways: [
      "root no tiene límites de permisos; no trabajes logueado como root.",
      "`sudo` ejecuta un comando como root, con tu contraseña, y deja registro.",
      "Reglas acotadas en `/etc/sudoers.d/`, siempre con `visudo`, con rutas absolutas y argumentos fijos.",
      "Deja una sesión de root abierta mientras cambias sudoers en un servidor remoto.",
    ],
  },
];

export default lessons;
