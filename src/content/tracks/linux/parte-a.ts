import type { Lesson } from "../../types";

/** Linux: Primeros pasos y Combinar comandos (lecciones 1–6). Plan: docs/curriculum/linux.md */
const lessons: Lesson[] = [
  {
    slug: "linux-que-es-linux",
    title: "Qué es Linux y por qué está en casi todos los servidores",
    summary: "Qué es el kernel, qué es una distribución y por qué los servidores, la nube y los contenedores funcionan casi siempre con Linux.",
    skillId: "linux",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar qué es Linux, distinguir el kernel de una distribución y averiguar qué distribución tiene un servidor.",
    blocks: [
      {
        type: "p",
        text: "Terminaste tu primera API y funciona en tu computadora. Tu equipo te dice: «la subimos al servidor, es un Ubuntu». Te conectas y no hay ventanas, ni íconos, ni mouse: solo una pantalla negra con un cursor que parpadea. ¿Qué es esa máquina y por qué casi todas las empresas usan algo así?",
      },
      {
        type: "term",
        term: "Sistema operativo",
        definition: "el programa base de una computadora: reparte el procesador y la memoria entre los programas, maneja los discos y la red, y decide quién puede hacer qué.",
      },
      { type: "h2", text: "El kernel y todo lo demás" },
      {
        type: "p",
        text: "En sentido estricto, **Linux** es solo el corazón del sistema operativo: el kernel. Es la parte que habla con el hardware. Encima del kernel van cientos de herramientas: la terminal, los comandos para copiar archivos, el instalador de programas. Alguien junta todo eso, lo prueba y lo publica como un paquete listo para instalar.",
      },
      {
        type: "term",
        term: "Kernel",
        definition: "el núcleo del sistema operativo. Es el único programa que toca el hardware directamente; los demás programas le piden las cosas a él.",
      },
      {
        type: "term",
        term: "Distribución (distro)",
        definition: "un Linux completo y listo para usar: el kernel más las herramientas, el instalador de programas y una forma de configurarlo. Ubuntu, Debian y Rocky Linux son distribuciones.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en autos. El kernel es el motor; la distribución es el auto completo de una marca, con su tablero y sus asientos. Varias marcas usan motores muy parecidos, y si sabes manejar uno, te adaptas rápido a otro. La analogía se rompe en un punto: cada distribución elige su propio «tablero», como la forma de instalar programas, y eso sí cambia los comandos.",
      },
      {
        type: "diagram",
        caption: "Tu app nunca toca el hardware: le pide todo al kernel, a través de las herramientas de la distribución.",
        layout: "nested",
        root: {
          label: "Distribución (por ejemplo, Ubuntu)",
          children: [
            { label: "Tus programas", sub: "tu API, una base de datos, nginx" },
            { label: "Herramientas del sistema", sub: "terminal, comandos, instalador" },
            { label: "Kernel Linux", sub: "procesador, memoria, discos, red", highlight: true },
          ],
        },
      },
      {
        type: "check",
        question: "Un compañero te dice «en el servidor tenemos Linux» y te pide instalar un programa. ¿Qué dato te falta antes de escribir el comando?",
        options: [
          "La versión exacta del kernel, porque cada versión instala programas distinto.",
          "Qué distribución es, porque Ubuntu y Rocky Linux usan instaladores distintos.",
          "Nada: todos los Linux instalan programas con el mismo comando.",
        ],
        answer: 1,
        explanation: "El kernel casi nunca importa para instalar algo. Lo que cambia es la distribución: Debian y Ubuntu usan `apt`; Fedora, RHEL y Rocky usan `dnf`. Por eso lo primero es saber qué distro tienes.",
      },
      { type: "h2", text: "Las familias que vas a encontrar" },
      {
        type: "compare",
        caption: "Las tres familias de distribuciones más comunes en servidores y contenedores",
        columns: ["Debian / Ubuntu", "RHEL / Rocky / Alma / Fedora", "Alpine"],
        rows: [
          { label: "Instalador de programas", values: ["`apt`", "`dnf`", "`apk`"] },
          { label: "Dónde la ves", values: ["Servidores en la nube, laptops", "Empresas grandes, bancos", "Imágenes de Docker pequeñas"] },
          { label: "Para empezar", values: ["La más documentada", "Muy usada en empresas", "Minimalista, pocas herramientas"] },
        ],
      },
      {
        type: "p",
        text: "En esta ruta los ejemplos usan Ubuntu o Debian, y cuando un comando cambia en la familia de RHEL te lo vamos a decir. Lo que aprendas sobre archivos, permisos, procesos y servicios sirve igual en todas.",
      },
      {
        type: "code",
        lang: "bash",
        code: `uname -r              # versión del kernel, por ejemplo 6.8.0-49-generic
cat /etc/os-release   # qué distribución y versión es
hostnamectl           # nombre de la máquina, distro y kernel en un resumen`,
        caption: "Tres formas de saber en qué Linux estás parado.",
      },
      {
        type: "p",
        text: "`uname -r` muestra la versión del kernel. `cat /etc/os-release` muestra un archivo de texto donde la distribución dice quién es: busca las líneas `NAME` y `VERSION`. `hostnamectl` junta las dos cosas y agrega el nombre de la máquina.",
      },
      { type: "h2", text: "Por qué los servidores usan Linux" },
      {
        type: "list",
        items: [
          "**No paga licencias:** puedes tener mil servidores sin pagar por el sistema operativo.",
          "**No necesita pantalla:** sin entorno gráfico, deja más memoria y procesador para tu app.",
          "**Todo se maneja con texto:** lo que haces con comandos se puede automatizar y repetir.",
          "**Los contenedores son Linux:** Docker y Kubernetes se apoyan en funciones de su kernel.",
        ],
      },
      {
        type: "try",
        prompt: "Ejecutas `cat /etc/os-release` en un servidor y ves `NAME=\"Rocky Linux\"` y `ID_LIKE=\"rhel centos fedora\"`. ¿Con qué herramienta instalarías programas?",
        answer: "Con `dnf`. Rocky Linux es de la familia de RHEL, y la línea `ID_LIKE` lo confirma. Si hubiera dicho `ID_LIKE=debian`, usarías `apt`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: practicar en la terminal de una Mac y pensar que es Linux. macOS se parece, pero no es igual: no tiene `apt` ni `systemd`, y varios comandos aceptan opciones distintas. Para practicar de verdad usa WSL en Windows (`wsl --install`), una máquina virtual o un contenedor con `docker run -it ubuntu`.",
      },
      {
        type: "check",
        question: "Tu equipo tiene que elegir el sistema para 40 servidores que van a correr una API, sin nadie sentado frente a ellos. ¿Cuál es la razón más fuerte para que sea Linux?",
        options: [
          "Que Linux tiene la interfaz gráfica más cómoda para administrar muchos servidores a la vez.",
          "Que se administra con comandos que se pueden automatizar, y no cobra licencia por servidor.",
          "Que Linux no necesita actualizaciones de seguridad, así que los servidores no hay que tocarlos.",
        ],
        answer: 1,
        explanation: "Con 40 servidores no vas a hacer clic en cada uno: necesitas comandos repetibles. Y sin licencia por máquina, crecer es más barato. Linux sí necesita actualizaciones, como cualquier sistema.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es esa pantalla negra: una distribución de Linux esperando órdenes. En la próxima lección vas a aprender a leer lo que muestra y a dar tus primeros pasos: moverte entre carpetas, listar archivos y pedir ayuda.",
      },
    ],
    keyTakeaways: [
      "Linux es el kernel: el núcleo que maneja el hardware y atiende los pedidos de los programas.",
      "Una distribución junta el kernel con herramientas e instalador; las familias principales son Debian/Ubuntu y RHEL.",
      "`cat /etc/os-release` te dice en qué distribución estás antes de instalar nada.",
      "Los servidores usan Linux porque no cobra licencias, no necesita pantalla y se automatiza con texto.",
    ],
  },
  {
    slug: "linux-terminal-primeros-comandos",
    title: "La terminal: leer el prompt y moverte entre carpetas",
    summary: "Lee el prompt, entiende cómo se arma un comando, muévete con pwd, ls y cd, usa rutas absolutas y relativas y pide ayuda con --help y man.",
    skillId: "linux",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "moverte entre carpetas con rutas absolutas y relativas, leer el prompt y encontrar la ayuda de cualquier comando.",
    blocks: [
      {
        type: "p",
        text: "Te conectas al servidor y ves esto: `ana@web-01:~$`. Hay que escribir algo, pero ¿qué? ¿Dónde estás? ¿Cómo ves qué archivos hay? En una computadora con ventanas lo sabrías mirando. Acá todo se pregunta y se responde con texto.",
      },
      {
        type: "term",
        term: "Shell",
        definition: "el programa que lee lo que escribes en la terminal, lo interpreta como una orden y le pide al sistema que la ejecute. En casi todos los servidores es `bash`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un chat con un asistente muy literal. Tú escribes una orden, él la cumple y te contesta. No adivina lo que quisiste decir: si escribes mal una palabra, no lo entiende. Pero si lo dices bien, hace en un segundo lo que con el mouse te llevaría diez clics.",
      },
      { type: "h2", text: "Leer el prompt" },
      {
        type: "term",
        term: "Prompt",
        definition: "el texto que muestra la shell cuando espera una orden. Te dice quién eres, en qué máquina estás y en qué carpeta.",
      },
      {
        type: "list",
        items: [
          "`ana` es tu usuario y `web-01` es el nombre de la máquina.",
          "`~` es la carpeta donde estás. El símbolo `~` significa «mi carpeta personal», que para Ana es `/home/ana`.",
          "`$` indica un usuario normal. Si ves `#`, eres **root**, el administrador: cuidado con lo que escribes.",
        ],
      },
      { type: "h2", text: "Moverte: pwd, ls y cd" },
      {
        type: "code",
        lang: "bash",
        code: `pwd                 # dónde estoy: /home/ana
ls                  # qué hay en esta carpeta
ls -la /etc         # todo lo de /etc, en lista larga, incluidos los ocultos
cd /var/log         # ir a /var/log (ruta absoluta)
cd ..               # subir una carpeta: ahora estoy en /var
cd                  # volver a mi carpeta personal
cd -                # volver a la carpeta anterior`,
      },
      {
        type: "p",
        text: "Un comando tiene tres partes: el **nombre** (`ls`), las **opciones**, que empiezan con guion y cambian cómo se comporta (`-l` es lista larga, `-a` incluye ocultos; juntas se escriben `-la`), y los **argumentos**, que dicen sobre qué actuar (`/etc`). Lo que va después de `#` es un comentario: la shell lo ignora.",
      },
      {
        type: "term",
        term: "Ruta",
        definition: "la dirección de un archivo o carpeta. Es **absoluta** si empieza con `/` y sirve desde cualquier lugar; es **relativa** si parte de la carpeta donde estás ahora.",
      },
      {
        type: "p",
        text: "`/var/log/nginx` es una ruta absoluta: funciona estés donde estés. `logs/hoy.txt` es relativa: significa «la carpeta `logs` que está aquí». Dos atajos aparecen todo el tiempo: `.` es la carpeta actual y `..` es la carpeta de arriba.",
      },
      {
        type: "check",
        question: "Estás en `/home/ana/proyectos` y escribes `cd ../fotos`. ¿Dónde quedas?",
        options: [
          "En `/home/ana/proyectos/fotos`.",
          "En `/home/ana/fotos`.",
          "En `/fotos`.",
          "En ningún lado: `..` no se puede combinar con otra carpeta.",
        ],
        answer: 1,
        explanation: "`..` sube un nivel, a `/home/ana`, y desde ahí entra en `fotos`. Las rutas relativas se arman paso a paso desde donde estás.",
      },
      { type: "h2", text: "Pedir ayuda sin salir de la terminal" },
      {
        type: "list",
        items: [
          "`comando --help` muestra un resumen de las opciones. Casi todos los comandos lo tienen.",
          "`man comando` abre el manual completo. Te mueves con las flechas, buscas con `/palabra` y sales con `q`.",
          "La tecla **Tab** completa nombres de comandos y rutas. Úsala siempre: evita errores de tipeo.",
          "La **flecha arriba** repite comandos anteriores; **Ctrl+C** cancela el que está corriendo.",
        ],
      },
      {
        type: "try",
        prompt: "Estás en `/var/log`. Escribe dos comandos distintos que te lleven a `/var/lib`: uno con ruta absoluta y otro con ruta relativa.",
        answer: "Absoluta: `cd /var/lib`. Relativa: `cd ../lib` (subes a `/var` y entras en `lib`). Las dos te dejan en el mismo lugar; la absoluta funciona desde cualquier carpeta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos errores típicos de principiante. Uno: en Linux las mayúsculas importan, así que `Informe.txt` e `informe.txt` son archivos distintos. Dos: un espacio separa argumentos. Para un archivo llamado `Mi Informe.txt` escribe `cat \"Mi Informe.txt\"`, con comillas.",
      },
      {
        type: "check",
        question: "Escribes `cat Mi Informe.txt` y la terminal responde: `cat: Mi: No such file or directory`. ¿Qué pasó?",
        options: [
          "El archivo no existe en ninguna carpeta del sistema, ni en la actual ni en tu carpeta personal.",
          "La shell separó el nombre en dos argumentos, `Mi` e `Informe.txt`, por el espacio.",
          "`cat` no puede leer archivos cuyo nombre empieza con mayúscula o lleva extensión.",
        ],
        answer: 1,
        explanation: "La shell usa los espacios para separar argumentos, así que `cat` buscó un archivo llamado `Mi`. Con comillas (`\"Mi Informe.txt\"`) el nombre llega entero. Tab lo hace por ti.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya te mueves por el sistema. Pero ¿a qué carpeta ir? En la próxima lección vas a conocer el mapa de Linux: dónde están la configuración, los logs y los programas, y por qué en todos los servidores están en el mismo lugar.",
      },
    ],
    keyTakeaways: [
      "El prompt te dice usuario, máquina y carpeta; `#` en vez de `$` significa que eres root.",
      "Un comando tiene nombre, opciones (con guion) y argumentos; `#` empieza un comentario.",
      "Las rutas absolutas empiezan con `/`; las relativas parten de donde estás, con `.` y `..`.",
      "Tab, `--help` y `man` te ahorran tipeo y búsquedas en internet.",
    ],
  },
  {
    slug: "linux-arbol-de-directorios",
    title: "El árbol de directorios: dónde vive cada cosa",
    summary: "El mapa de Linux: qué hay en /etc, /var, /home, /usr, /tmp y /proc, dónde poner tu app y por qué en Linux casi todo es un archivo.",
    skillId: "linux",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "ubicar la configuración, los logs y los datos de un programa en el árbol de directorios y decidir dónde instalar tu propia app.",
    blocks: [
      {
        type: "p",
        text: "Te piden revisar por qué nginx, el servidor web, devuelve errores. Necesitas su configuración y sus logs. En Windows buscarías en `C:\\Archivos de programa`. En Linux no hay letras de unidad. Entonces, ¿dónde están las cosas?",
      },
      {
        type: "term",
        term: "Directorio raíz (/)",
        definition: "la carpeta de la que cuelga todo lo demás. En Linux, «directorio» es la palabra técnica para carpeta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio de oficinas con un cartel en la entrada: piso 1, recepción; piso 2, archivo; piso 3, depósito. Todos los edificios de la cadena siguen el mismo plano, así que si conoces uno, encuentras la recepción en cualquiera. Linux hace lo mismo: cada tipo de cosa tiene su carpeta, y es igual en casi todas las distribuciones.",
      },
      { type: "h2", text: "Las carpetas que más vas a usar" },
      {
        type: "diagram",
        caption: "Todo cuelga de `/`. Lo resaltado es donde más vas a trabajar: configuración en /etc y logs en /var/log.",
        layout: "nested",
        root: {
          label: "/",
          sub: "la raíz",
          children: [
            { label: "/etc", sub: "configuración (texto)", highlight: true },
            { label: "/var", sub: "datos que cambian", children: [{ label: "/var/log", sub: "logs", highlight: true }, { label: "/var/lib", sub: "datos de programas" }] },
            { label: "/home", sub: "carpetas de cada usuario" },
            { label: "/usr", sub: "programas instalados" },
            { label: "/tmp", sub: "temporales" },
          ],
        },
      },
      {
        type: "list",
        items: [
          "**`/etc`**: la configuración del sistema y de cada programa, en archivos de texto. Por ejemplo, `/etc/nginx/nginx.conf`.",
          "**`/var`**: lo que cambia mientras el sistema funciona. Los logs en `/var/log` y los datos de bases de datos en `/var/lib`.",
          "**`/home`**: una carpeta por persona (`/home/ana`). El administrador, **root**, tiene la suya en `/root`.",
          "**`/usr`**: los programas que instala el sistema. Lo que instalas tú a mano va en `/usr/local` u `/opt`.",
        ],
      },
      {
        type: "check",
        question: "nginx devuelve errores y quieres ver qué pasó. ¿Dónde buscas primero?",
        options: [
          "En `/home/nginx`.",
          "En `/var/log/nginx`.",
          "En `/usr/bin/nginx`.",
        ],
        answer: 1,
        explanation: "Los logs cambian todo el tiempo, por eso viven en `/var`, dentro de `/var/log`. En `/usr/bin` está el programa en sí, y `/home` es para personas, no para servicios.",
      },
      { type: "h2", text: "Discos que se «enchufan» en una carpeta" },
      {
        type: "term",
        term: "Montar",
        definition: "conectar un disco a una carpeta del árbol. Desde ese momento, lo que guardas en esa carpeta queda en ese disco.",
      },
      {
        type: "p",
        text: "En Linux, un disco nuevo no aparece como `D:`. Se monta en una carpeta, por ejemplo `/var/lib/postgresql` o `/data`. Para ti es una carpeta más; por debajo, los datos van a otro disco. Muchos servidores ponen `/var` en un disco aparte: si los logs lo llenan, el resto del sistema sigue andando.",
      },
      {
        type: "check",
        question: "Agregas un disco de 500 GB para la base de datos y lo montas en `/var/lib/postgresql`. ¿Dónde quedan los datos que PostgreSQL guarda en esa carpeta?",
        options: [
          "En el disco principal, porque las carpetas siempre están en el disco principal.",
          "En el disco nuevo: la carpeta es solo el punto donde se conectó.",
          "En una unidad `D:` que Linux crea automáticamente.",
        ],
        answer: 1,
        explanation: "Montar un disco en una carpeta hace que todo lo que se guarda ahí vaya a ese disco. Para PostgreSQL es la misma carpeta de siempre; por debajo, los datos viven en el disco de 500 GB.",
      },
      { type: "h2", text: "En Linux, casi todo es un archivo" },
      {
        type: "p",
        text: "Hay carpetas que no guardan nada en disco: las inventa el kernel para mostrarte información. `/proc` muestra los programas en ejecución y datos del sistema. `/dev` tiene los dispositivos, como los discos. Leerlos es igual que leer cualquier archivo de texto.",
      },
      {
        type: "code",
        lang: "bash",
        code: `ls /                  # las carpetas de la raíz
ls /etc/nginx         # la configuración de nginx
cat /etc/hostname     # el nombre de la máquina, guardado como texto
cat /proc/uptime      # segundos desde que arrancó (lo calcula el kernel)
nproc                 # cuántos núcleos de procesador ves
df -h                 # discos montados y cuánto espacio les queda`,
      },
      {
        type: "p",
        text: "`cat` muestra el contenido de un archivo. Fíjate que `/etc/hostname` es un archivo real en disco, mientras que `/proc/uptime` lo genera el kernel cada vez que lo lees. `df -h` lista los discos montados con tamaños legibles (`-h` significa «para humanos»).",
      },
      {
        type: "try",
        prompt: "Vas a instalar en un servidor tu app «pedidos», que tiene un binario, un archivo de configuración y una carpeta de datos que crece. ¿En qué carpeta pondrías cada cosa?",
        answer: "Una buena respuesta: el binario en `/opt/pedidos` (o `/usr/local/bin`), la configuración en `/etc/pedidos`, los datos en `/var/lib/pedidos` y los logs en `/var/log/pedidos`. Si sigues el plano, cualquier persona del equipo sabe dónde buscar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No guardes nada importante en `/tmp`: muchas distribuciones lo vacían al reiniciar. Y no te asustes si `ls -l /proc` muestra archivos de tamaño 0: no están en disco, el kernel los arma en el momento.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes el mapa. En la próxima lección vas a trabajar con archivos de verdad: crearlos, leer logs enormes sin trabarte, copiar una configuración antes de tocarla y borrar sin llevarte sorpresas.",
      },
    ],
    keyTakeaways: [
      "Todo cuelga de `/`: no hay letras de unidad, los discos se montan en carpetas.",
      "Configuración en `/etc`, logs en `/var/log`, datos de programas en `/var/lib`, personas en `/home`.",
      "Lo que instalas tú va en `/opt` o `/usr/local`; nunca guardes algo importante en `/tmp`.",
      "`/proc` y `/dev` no están en disco: el kernel muestra información del sistema como si fueran archivos.",
    ],
  },
  {
    slug: "linux-archivos-crear-copiar-borrar",
    title: "Archivos: crear, leer, copiar y borrar sin miedo",
    summary: "Crea carpetas y archivos, lee logs enormes con less y tail, copia antes de editar, usa comodines y borra con cuidado: en Linux no hay papelera.",
    skillId: "linux",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear, leer, copiar, mover y borrar archivos con seguridad, incluido seguir un log en vivo y respaldar una configuración antes de editarla.",
    blocks: [
      {
        type: "p",
        text: "Tienes que cambiar una línea en la configuración de un servicio. Antes quieres guardar una copia, por si algo sale mal. Después tienes que mirar un log de 2 GB para ver si el cambio funcionó, y al final borrar unos archivos viejos. Todo sin mouse.",
      },
      { type: "h2", text: "Crear, copiar y mover" },
      {
        type: "code",
        lang: "bash",
        code: `mkdir -p ~/proyecto/logs        # crea la carpeta (y las de arriba si faltan)
touch ~/proyecto/notas.txt      # crea un archivo vacío
cp app.conf app.conf.bak        # copia: el respaldo antes de editar
cp -r plantillas/ nuevas/       # copia una carpeta completa
mv notas.txt docs/              # mueve a otra carpeta
mv viejo.txt nuevo.txt          # mover también sirve para renombrar
nano app.conf                   # editar (Ctrl+O guarda, Ctrl+X sale)`,
      },
      {
        type: "p",
        text: "`mkdir -p` no falla si la carpeta ya existe y crea las intermedias. `cp` necesita `-r` (recursivo) para copiar carpetas. `mv` hace dos cosas: mover y renombrar, porque cambiar el nombre es «moverlo» al mismo lugar con otro nombre. `nano` es el editor más fácil para empezar; en los servidores también vas a encontrar `vim`, del que se sale con `Esc` y `:q!`.",
      },
      {
        type: "check",
        question: "Vas a cambiar `/etc/nginx/nginx.conf` en producción. ¿Qué haces primero?",
        options: [
          "Lo abro con `nano` y edito directo: si falla, lo arreglo de memoria.",
          "`cp /etc/nginx/nginx.conf /etc/nginx/nginx.conf.bak`, y después edito.",
          "`mv /etc/nginx/nginx.conf /tmp/` para tenerlo a mano mientras editas una versión nueva.",
        ],
        answer: 1,
        explanation: "Con una copia, volver atrás es un comando. Moverlo con `mv` dejaría a nginx sin su configuración, y `/tmp` se puede borrar al reiniciar.",
      },
      { type: "h2", text: "Leer archivos, incluso enormes" },
      {
        type: "compare",
        caption: "Cuatro formas de mirar un archivo según lo que necesites",
        columns: ["Comando", "Cuándo usarlo"],
        rows: [
          { label: "Todo de una vez", values: ["`cat archivo`", "Archivos cortos, como una configuración"] },
          { label: "Página por página", values: ["`less archivo`", "Archivos largos: buscas con `/`, sales con `q`"] },
          { label: "El principio", values: ["`head -n 20 archivo`", "Ver las primeras 20 líneas"] },
          { label: "El final, en vivo", values: ["`tail -f archivo`", "Seguir un log mientras se escribe (Ctrl+C para salir)"] },
        ],
      },
      {
        type: "p",
        text: "Con un log de 2 GB, `cat` llenaría la pantalla durante minutos. `less` lo abre al instante porque lee solo lo que muestra. Y `tail -f` es lo que vas a usar una y otra vez: lo dejas abierto, pruebas tu app en el navegador y ves aparecer cada pedido en el log.",
      },
      { type: "h2", text: "Comodines: muchos archivos a la vez" },
      {
        type: "term",
        term: "Comodín (glob)",
        definition: "un símbolo que la shell reemplaza por todos los nombres que coinciden. `*` significa «cualquier cosa» y `?` significa «un solo carácter».",
      },
      {
        type: "p",
        text: "`*.log` se convierte en la lista de todos los archivos que terminan en `.log` en la carpeta actual. `informe-2026-*.pdf` toma todos los informes de 2026. Quien expande el comodín es la shell, antes de ejecutar el comando, así que `ls *.log` te muestra exactamente qué archivos recibiría cualquier otro comando.",
      },
      {
        type: "term",
        term: "Archivo oculto",
        definition: "un archivo cuyo nombre empieza con punto, como `.env` o `.bashrc`. `ls` no lo muestra salvo que uses `ls -a`, y `*` tampoco lo incluye.",
      },
      { type: "h2", text: "Borrar: no hay papelera" },
      {
        type: "callout",
        tone: "analogy",
        text: "`rm` no es tirar algo a la papelera: es pasarlo por una trituradora de papel. No hay «deshacer» ni carpeta de recuperación. Por eso, antes de borrar con comodines, primero miras con `ls` qué va a caer.",
      },
      {
        type: "code",
        lang: "bash",
        code: `ls /var/log/miapp/*.log.1     # 1) mira qué archivos coinciden
rm /var/log/miapp/*.log.1     # 2) recién entonces borra
rm -i importante.txt          # pide confirmación antes de borrar
rm -r carpeta-vieja/          # borra una carpeta y todo lo de adentro`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "El error más caro de principiante es un espacio de más: `rm -rf / tmp/viejo` borra `/`, el sistema completo, y además `tmp/viejo`. Antes de cualquier `rm -r` con privilegios de administrador, lee la línea dos veces y usa Tab para completar rutas.",
      },
      {
        type: "try",
        prompt: "Quieres borrar los archivos de log rotados de tu app, que se llaman `app.log.1`, `app.log.2`, etc., pero no `app.log`. ¿Qué dos comandos escribirías?",
        answer: "Primero `ls app.log.*` para confirmar que aparecen solo los rotados (el punto después de `log` deja afuera a `app.log`). Si la lista es la correcta, `rm app.log.*`.",
      },
      {
        type: "check",
        question: "Escribes `rm *` en tu carpeta personal para limpiar unos archivos. ¿Qué pasa con tu archivo `.env`?",
        options: [
          "Se borra junto con todo lo demás, porque `*` incluye todos los archivos.",
          "No se borra, porque `*` no incluye archivos que empiezan con punto.",
          "Va a la papelera de la terminal y se puede recuperar con `restore`.",
        ],
        answer: 1,
        explanation: "Por defecto, la shell no incluye los archivos ocultos al expandir `*`. Eso evita algunos desastres, pero no te confíes: todo lo demás sí se borró, y no hay papelera.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya manejas archivos de a uno. La verdadera potencia de Linux aparece cuando conectas comandos entre sí: en la próxima lección vas a guardar resultados en archivos y a pasar la salida de un comando a otro.",
      },
    ],
    keyTakeaways: [
      "`mkdir -p`, `touch`, `cp`, `mv` y `nano` cubren el día a día; `mv` también renombra.",
      "Copia una configuración con `cp archivo archivo.bak` antes de editarla.",
      "Usa `less` para archivos grandes y `tail -f` para seguir un log en vivo.",
      "`rm` no tiene papelera: mira primero con `ls` qué coincide con tu comodín.",
    ],
  },
  {
    slug: "linux-redirecciones-y-pipes",
    title: "Redirecciones y pipes: conectar comandos",
    summary: "Guarda la salida de un comando en un archivo, separa los errores, encadena comandos con | y decide qué hacer según si un comando funcionó.",
    skillId: "linux",
    level: "principiante",
    minutes: 8,
    module: "Combinar comandos",
    objective: "guardar la salida de un comando, separar los errores, encadenar comandos con pipes y usar el código de salida para decidir el paso siguiente.",
    blocks: [
      {
        type: "p",
        text: "Tu jefa pregunta: «¿cuántos errores 500 tuvo la API hoy?». El log tiene 300.000 líneas. Podrías abrirlo y contar… o pedirle a un comando que filtre las líneas y a otro que las cuente. En Linux, los comandos se enchufan entre sí como piezas.",
      },
      {
        type: "term",
        term: "Salida estándar (stdout)",
        definition: "el canal por donde un comando escribe su resultado normal. Si no dices otra cosa, va a la pantalla.",
      },
      {
        type: "term",
        term: "Error estándar (stderr)",
        definition: "un segundo canal, separado, por donde un comando escribe los errores y avisos. También va a la pantalla, pero se puede mandar a otro lado.",
      },
      { type: "h2", text: "Mandar la salida a un archivo" },
      {
        type: "code",
        lang: "bash",
        code: `ls /etc > lista.txt            # > crea o PISA el archivo
date >> registro.txt           # >> agrega al final, sin borrar
find / -name '*.conf' 2> errores.txt        # 2> manda solo los errores
find / -name '*.conf' 2> /dev/null          # descarta los errores
./backup.sh > backup.log 2>&1  # salida y errores al mismo archivo`,
      },
      {
        type: "p",
        text: "El `2` es el número del canal de errores. `/dev/null` es un archivo especial que traga todo lo que le mandas: sirve para descartar. `2>&1` significa «manda los errores al mismo lugar que la salida normal», y va al final, después de `> backup.log`.",
      },
      {
        type: "check",
        question: "Ejecutas `echo \"PUERTO=8080\" > config.env` sobre un archivo que tenía 20 líneas de configuración. ¿Qué queda en el archivo?",
        options: [
          "Las 20 líneas más `PUERTO=8080` al final.",
          "Solo la línea `PUERTO=8080`.",
          "Nada: `>` no funciona sobre archivos que ya existen.",
        ],
        answer: 1,
        explanation: "`>` vacía el archivo antes de escribir. Para agregar una línea sin perder las otras se usa `>>`. Confundirlos es una forma muy común de perder una configuración.",
      },
      { type: "h2", text: "Pipes: la salida de uno es la entrada del otro" },
      {
        type: "term",
        term: "Pipe ( | )",
        definition: "el símbolo que conecta dos comandos: lo que el primero escribe por su salida estándar entra como datos al segundo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una línea de montaje. Cada estación hace una sola cosa: una corta, otra pinta, otra empaqueta. La pieza pasa de una a la siguiente por una cinta. En Linux, cada comando es una estación y el `|` es la cinta.",
      },
      {
        type: "diagram",
        caption: "Contar errores 500: un comando lee, otro filtra y otro cuenta. Ninguno sabe nada de los demás.",
        layout: "flow",
        nodes: [
          { label: "cat access.log", sub: "300.000 líneas" },
          { label: "grep \" 500 \"", sub: "deja pasar las que tienen 500", highlight: true },
          { label: "wc -l", sub: "cuenta líneas" },
          { label: "37", sub: "la respuesta" },
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `cat access.log | grep " 500 " | wc -l   # cuántas líneas tienen un 500
grep " 500 " access.log | wc -l         # lo mismo: grep sabe leer archivos
ls -l /var/log | less                   # salida larga, página por página
history | tail -n 20                    # tus últimos 20 comandos`,
      },
      {
        type: "p",
        text: "`wc -l` cuenta líneas. `grep` filtra: en la próxima lección lo vas a ver a fondo. Fíjate que el pipe solo pasa la salida estándar; los errores siguen yendo a la pantalla, salvo que los redirijas.",
      },
      { type: "h2", text: "¿Funcionó? El código de salida" },
      {
        type: "term",
        term: "Código de salida",
        definition: "un número que todo comando devuelve al terminar: `0` significa que salió bien y cualquier otro número, que algo falló.",
      },
      {
        type: "code",
        lang: "bash",
        code: `ls /no-existe
echo $?                                  # 2: falló
mkdir -p build && cp app build/          # && : sigue SOLO si el anterior salió bien
ping -c1 db.interna || echo "sin red"    # || : sigue SOLO si el anterior falló`,
      },
      {
        type: "p",
        text: "`$?` guarda el código de salida del último comando. Con `&&` encadenas pasos que dependen uno del otro: si el primero falla, el segundo no se ejecuta. Es lo que usan los scripts de despliegue para no seguir adelante con algo roto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: `sudo echo \"x\" > /etc/archivo` responde «Permission denied». La redirección `>` la hace tu shell, que no tiene permisos de administrador; `sudo` solo afecta a `echo`. La forma correcta es `echo \"x\" | sudo tee /etc/archivo`, o `sudo tee -a` para agregar.",
      },
      {
        type: "try",
        prompt: "Quieres guardar en `grandes.txt` la lista de archivos de `/var/log` (con `ls -lS`, que ordena por tamaño), pero solo los 10 más grandes. Arma el comando.",
        answer: "`ls -lS /var/log | head -n 11 > grandes.txt`. `ls -lS` ordena de mayor a menor, `head` se queda con las primeras líneas (11, porque la primera es el total) y `>` guarda el resultado.",
      },
      {
        type: "check",
        question: "Un script de despliegue dice `npm test && ./desplegar.sh`. Los tests fallan. ¿Qué pasa?",
        options: [
          "Se despliega igual, porque `&&` ejecuta los dos comandos siempre, uno después del otro.",
          "No se despliega: `npm test` devolvió un código distinto de 0 y `&&` corta la cadena.",
          "Se despliega, pero solo la parte de la app cuyos tests pasaron.",
        ],
        answer: 1,
        explanation: "`&&` ejecuta el segundo comando solo si el primero salió con 0. Así un error en los tests frena el despliegue antes de que llegue a producción.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes conectar comandos. Ahora te faltan buenas estaciones para tu línea de montaje: en la próxima lección vas a filtrar, ordenar y contar texto con `grep`, `sort`, `uniq` y `cut`.",
      },
    ],
    keyTakeaways: [
      "`>` pisa el archivo y `>>` agrega; `2>` redirige los errores y `2>&1` los junta con la salida.",
      "El pipe `|` pasa la salida de un comando como entrada del siguiente.",
      "Todo comando devuelve un código: `0` es éxito; `&&` sigue si salió bien y `||` si falló.",
      "Para escribir en un archivo protegido usa `| sudo tee`, no `sudo echo >`.",
    ],
  },
  {
    slug: "linux-grep-sort-uniq-filtrar-texto",
    title: "Filtrar texto: grep, sort, uniq y cut",
    summary: "Busca líneas con grep, corta columnas con cut y arma rankings con sort y uniq -c: las piezas para responder preguntas sobre cualquier log.",
    skillId: "linux",
    level: "principiante",
    minutes: 8,
    module: "Combinar comandos",
    objective: "buscar líneas con grep, extraer columnas con cut y armar un ranking con sort y uniq para responder preguntas sobre un log.",
    blocks: [
      {
        type: "p",
        text: "El servidor está lento y sospechas que alguien lo está bombardeando con pedidos. El log de accesos tiene una línea por pedido, y cada línea empieza con la dirección IP de quien lo hizo. ¿Qué IP hizo más pedidos hoy? Con cuatro comandos chicos lo respondes en un segundo.",
      },
      { type: "h2", text: "grep: quedarte con las líneas que te importan" },
      {
        type: "callout",
        tone: "analogy",
        text: "`grep` es un colador. Le pasas todas las líneas y deja pasar solo las que contienen lo que buscas. Con `-v` das vuelta el colador: pasan las que **no** lo contienen.",
      },
      {
        type: "code",
        lang: "bash",
        code: `grep "ERROR" app.log            # líneas que contienen ERROR
grep -i "error" app.log         # sin importar mayúsculas
grep -c "ERROR" app.log         # solo cuántas son
grep -n "timeout" app.log       # con número de línea
grep -v "healthcheck" access.log   # todas MENOS las del healthcheck
grep -r "DB_HOST" /etc/miapp/   # busca en todos los archivos de una carpeta
grep -E "ERROR|FATAL" app.log   # una cosa u otra`,
      },
      {
        type: "term",
        term: "Expresión regular",
        definition: "un patrón para describir texto: `^` significa «al principio de la línea», `$` «al final» y `|` «esto o aquello». `grep -E` las entiende.",
      },
      {
        type: "p",
        text: "No necesitas dominar las expresiones regulares para empezar. Con tres símbolos resuelves mucho: `grep \"^#\"` encuentra líneas que empiezan con `#` (comentarios), `grep \"nologin$\"` las que terminan en `nologin`, y `grep -E \"ERROR|FATAL\"` cualquiera de las dos palabras.",
      },
      {
        type: "check",
        question: "Tu log tiene miles de líneas `GET /health 200` del balanceador que no te interesan. ¿Cómo ves todo lo demás?",
        options: [
          "`grep \"/health\" access.log`",
          "`grep -v \"/health\" access.log`",
          "`grep -c \"/health\" access.log`",
        ],
        answer: 1,
        explanation: "`-v` invierte el filtro: muestra las líneas que no coinciden. La primera opción mostraría justo las que no quieres y la tercera solo las contaría.",
      },
      { type: "h2", text: "cut: quedarte con una columna" },
      {
        type: "term",
        term: "Campo",
        definition: "cada una de las columnas de una línea, separadas por un carácter: un espacio, una coma o dos puntos. El primer campo es el 1.",
      },
      {
        type: "code",
        lang: "bash",
        code: `cut -d' ' -f1 access.log        # el campo 1 (la IP), separando por espacios
cut -d: -f1 /etc/passwd          # los nombres de usuario (separador ':')
cut -d, -f2,3 ventas.csv         # columnas 2 y 3 de un CSV simple`,
      },
      {
        type: "p",
        text: "`-d` dice cuál es el separador y `-f` qué campos quieres. `cut` es simple y rápido, pero tiene un límite: si las columnas están separadas por varios espacios seguidos, como en la salida de `ps`, cuenta cada espacio como un campo vacío. Para eso existe `awk`, que verás en la próxima lección.",
      },
      { type: "h2", text: "sort y uniq: ordenar y contar" },
      {
        type: "code",
        lang: "bash",
        code: `cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head -5
#   1842 203.0.113.7
#    311 198.51.100.23
#     95 192.0.2.44`,
        caption: "El ranking de IPs: cortar, ordenar, contar repetidos, ordenar por cantidad y quedarse con los primeros.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "`cut` saca la IP de cada línea.",
          "`sort` ordena las IPs para que las iguales queden juntas.",
          "`uniq -c` junta las repetidas seguidas y antepone cuántas veces apareció cada una.",
          "`sort -rn` ordena por ese número (`-n`), de mayor a menor (`-r`), y `head -5` deja las cinco primeras.",
        ],
      },
      {
        type: "check",
        question: "Escribes `cut -d' ' -f1 access.log | uniq -c` y la misma IP aparece muchas veces en el resultado, con cuentas chicas. ¿Qué falta?",
        options: [
          "Un `sort` antes de `uniq`: `uniq` solo junta repetidos que están uno al lado del otro.",
          "La opción `-i` en `uniq`, para que no distinga entre mayúsculas y minúsculas al comparar.",
          "Nada: `uniq -c` siempre muestra cada IP varias veces, una por cada bloque del archivo.",
        ],
        answer: 0,
        explanation: "`uniq` compara cada línea con la anterior. Si la misma IP aparece en líneas separadas, las cuenta por separado. Ordenar primero pone todas las iguales juntas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`sort` sin opciones ordena como texto, así que `10` queda antes que `9`. Para números usa `sort -n`. Y el orden de las letras depende del idioma configurado: si necesitas un resultado idéntico en cualquier máquina, escribe `LC_ALL=C sort`, que ordena byte por byte.",
      },
      {
        type: "try",
        prompt: "En `/etc/passwd`, el séptimo campo (separado por `:`) es la shell de cada usuario. Arma un comando que muestre cuántos usuarios usa cada shell, de la más usada a la menos usada.",
        answer: "`cut -d: -f7 /etc/passwd | sort | uniq -c | sort -rn`. Vas a ver muchas `/usr/sbin/nologin` (cuentas de servicios) y pocas `/bin/bash` (personas).",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con estas piezas respondes muchas preguntas. Pero hay salidas donde `cut` se queda corto, como la de `ps` con columnas alineadas, o preguntas como «¿cuánta memoria usa cada usuario?». Para eso está `awk`, el siguiente paso.",
      },
    ],
    keyTakeaways: [
      "`grep` filtra líneas: `-i` ignora mayúsculas, `-v` invierte, `-c` cuenta y `-r` busca en carpetas.",
      "`cut -d<separador> -f<campos>` extrae columnas de texto con un separador fijo.",
      "`sort | uniq -c | sort -rn | head` arma un ranking: siempre ordena antes de `uniq`.",
      "Usa `sort -n` para números y `LC_ALL=C` cuando el orden tenga que ser igual en cualquier máquina.",
    ],
  },
];

export default lessons;
