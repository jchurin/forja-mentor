import type { Lesson } from "../../types";

/**
 * Template literal "crudo" para código de shell: conserva las barras invertidas tal cual
 * (`\n`, `\.`, `\t`). Solo hay que escribir `\${` para obtener `${` y `` \` `` para un backtick.
 */
const sh = (s: TemplateStringsArray): string => s.raw.join("").replace(/\\(?=\$\{|`)/g, "");

/** Bash: Primeros pasos y Cómo lee Bash cada línea (lecciones 1–8). Ver docs/curriculum/bash.md */
const lessons: Lesson[] = [
  // ───────────────────────────── 1 ─────────────────────────────
  {
    slug: "bash-que-es-la-terminal-y-la-shell",
    title: "Qué es la terminal y qué es la shell",
    summary: "La diferencia entre terminal y shell, cómo es el ciclo de leer y ejecutar un comando y los atajos que te hacen rápido desde el primer día.",
    skillId: "bash",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "abrir una terminal, moverte entre carpetas con `pwd`, `ls` y `cd`, y explicar qué parte hace la terminal y qué parte hace la shell.",
    blocks: [
      {
        type: "p",
        text: "Entras a trabajar en un equipo y tu compañera te dice: «conéctate al servidor y revisa el log del deploy». No hay ventanas, ni íconos, ni mouse. Solo un rectángulo negro con un cursor que parpadea. Esa pantalla da miedo la primera vez, pero en una semana vas a preferirla para muchas tareas.",
      },
      {
        type: "term",
        term: "Terminal",
        definition: "la ventana donde escribes texto y ves respuestas en texto. Solo muestra; no entiende lo que escribes.",
      },
      {
        type: "term",
        term: "Shell",
        definition: "el programa que corre dentro de la terminal, lee lo que escribes, lo interpreta y ejecuta los programas que pediste. Bash es una shell.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. La terminal es la mesa y el menú: ahí haces el pedido y te llega el plato. La shell es el mozo: entiende tu pedido, lo lleva a la cocina (los programas) y te trae el resultado. Puedes cambiar de mozo (Bash, Zsh) sin cambiar de mesa.",
      },
      { type: "h2", text: "El ciclo: leer, interpretar, ejecutar" },
      {
        type: "p",
        text: "Cada vez que presionas Enter, la shell hace siempre lo mismo: lee la línea, la divide en palabras, reemplaza algunas cosas (por ejemplo, `~` por tu carpeta personal), busca el programa que pediste y lo ejecuta. Cuando termina, vuelve a mostrarte el **prompt**, ese texto que termina en `$` y espera tu siguiente orden.",
      },
      {
        type: "diagram",
        caption: "Cada línea pasa por el mismo ciclo. Entenderlo es lo que te permite predecir qué hará un comando.",
        layout: "flow",
        nodes: [
          { label: "Escribes", sub: "ls ~/proyectos" },
          { label: "La shell lee", sub: "divide en palabras" },
          { label: "Reemplaza", sub: "~ → /home/ana", highlight: true },
          { label: "Ejecuta ls", sub: "un programa aparte" },
          { label: "Ves el resultado", sub: "y vuelve el prompt" },
        ],
      },
      {
        type: "check",
        question: "Un compañero dice: «Instalé otra terminal más linda, así que ahora uso otra shell». ¿Es correcto?",
        options: [
          "Sí: al cambiar de terminal cambias también de shell, porque cada terminal trae la suya fija.",
          "No necesariamente: la terminal es la ventana; la shell que corre adentro se elige aparte.",
          "Sí: terminal y shell son dos nombres para el mismo programa, así que cambiar una cambia la otra.",
        ],
        answer: 1,
        explanation: "Son dos piezas distintas. Puedes usar la misma shell en muchas terminales, o cambiar de shell sin cambiar de terminal.",
      },
      { type: "h2", text: "Tus primeros tres comandos" },
      {
        type: "p",
        text: "En la terminal siempre estás parado en alguna carpeta, como cuando abres el explorador de archivos. Estos tres comandos te orientan:",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`pwd              # ¿dónde estoy? → /home/ana
ls               # ¿qué hay acá? → documentos  proyectos
cd proyectos     # entrar a la carpeta proyectos
cd ..            # volver a la carpeta de arriba
cd ~             # ir a tu carpeta personal (también: cd a secas)
cd -             # volver a la carpeta en la que estabas antes`,
        caption: "Todo lo que va después de # es un comentario: la shell lo ignora.",
      },
      {
        type: "p",
        text: "`pwd` significa «print working directory» (muestra la carpeta actual). `ls` lista el contenido y `cd` («change directory») te cambia de carpeta. Los dos puntos `..` siempre significan «la carpeta que contiene a esta».",
      },
      {
        type: "try",
        prompt: "Abre una terminal (en Linux o macOS se llama Terminal; en Windows puedes usar WSL). Escribe `pwd`, después `ls`, entra a una carpeta con `cd` y vuelve con `cd -`. ¿Qué muestra `pwd` en cada paso?",
        answer: "Al abrir, `pwd` muestra tu carpeta personal, por ejemplo `/home/ana` o `/Users/ana`. Después de `cd documentos` muestra `/home/ana/documentos`, y `cd -` te devuelve a `/home/ana` (además imprime esa ruta).",
      },
      { type: "h2", text: "Atajos que te ahorran horas" },
      {
        type: "list",
        items: [
          "`Tab` completa nombres de comandos y carpetas: escribe `cd proy` y presiona Tab.",
          "Flecha arriba recupera los comandos anteriores; `Ctrl+R` busca en el historial escribiendo una parte.",
          "`Ctrl+A` y `Ctrl+E` saltan al inicio y al final de la línea.",
          "`Ctrl+C` cancela el comando que está corriendo. `Ctrl+L` limpia la pantalla.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: copiar a `Ctrl+C` como en otros programas. En la terminal, `Ctrl+C` interrumpe lo que se está ejecutando. Para copiar suele ser `Ctrl+Shift+C` en Linux o `Cmd+C` en macOS.",
      },
      {
        type: "check",
        question: "Lanzaste un comando que se quedó buscando archivos en todo el disco y no termina nunca. ¿Qué haces?",
        options: [
          "Cierras la terminal o apagas la computadora: un comando colgado no se puede detener de otra forma.",
          "Presionas `Ctrl+C` para interrumpirlo y recuperar el prompt.",
          "Escribes `cd ..` para salir de la carpeta donde está buscando y así cortar el comando.",
        ],
        answer: 1,
        explanation: "`Ctrl+C` le pide al programa que termine. Mientras un comando corre, lo que escribes no llega a la shell como nueva orden, así que `cd ..` no sirve.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes moverte. En la próxima lección vas a desarmar un comando en sus partes (nombre, opciones y argumentos) y a descubrir cómo hace la shell para encontrar el programa que le pides.",
      },
    ],
    keyTakeaways: [
      "La terminal es la ventana; la shell (como Bash) es el programa que interpreta lo que escribes.",
      "Cada línea pasa por el mismo ciclo: leer, dividir en palabras, reemplazar y ejecutar.",
      "`pwd`, `ls` y `cd` te orientan; `..` es la carpeta de arriba y `cd -` vuelve a la anterior.",
      "Tab, flecha arriba y `Ctrl+R` te ahorran escribir; `Ctrl+C` interrumpe un comando.",
    ],
  },

  // ───────────────────────────── 2 ─────────────────────────────
  {
    slug: "bash-anatomia-de-un-comando",
    title: "Anatomía de un comando: opciones, argumentos y PATH",
    summary: "Desarma cualquier comando en nombre, opciones y argumentos, descubre cómo la shell encuentra programas y aprende a pedir ayuda.",
    skillId: "bash",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "leer un comando desconocido separando nombre, opciones y argumentos, y averiguar con `type` qué va a ejecutar realmente la shell.",
    blocks: [
      {
        type: "p",
        text: "En un tutorial ves `ls -la /var/log` y lo copias. Funciona. Pero ¿qué es `-la`? ¿Y por qué `cd` no aparece como archivo en ninguna parte, pero `ls` sí? Si sabes leer las partes de un comando, puedes entender cualquiera sin memorizarlo.",
      },
      { type: "h2", text: "Las tres partes" },
      {
        type: "p",
        text: "Un comando es una lista de palabras separadas por espacios. La primera es el **nombre** del programa. Las que empiezan con guion son **opciones**: cambian cómo se comporta. El resto son **argumentos**: sobre qué cosas trabaja.",
      },
      {
        type: "diagram",
        caption: "En `ls -l -a /var/log`, el programa es ls, las opciones piden formato largo y archivos ocultos, y el argumento dice qué carpeta listar.",
        layout: "flow",
        nodes: [
          { label: "ls", sub: "nombre del programa", highlight: true },
          { label: "-l -a", sub: "opciones: cómo" },
          { label: "/var/log", sub: "argumento: sobre qué" },
        ],
      },
      {
        type: "list",
        items: [
          "Opciones cortas: un guion y una letra (`-l`). Se pueden juntar: `-la` es `-l -a`.",
          "Opciones largas: dos guiones y una palabra (`--all`). Son más fáciles de leer en scripts.",
          "`--` solo marca el fin de las opciones: lo que sigue es argumento aunque empiece con guion.",
        ],
      },
      {
        type: "check",
        question: "En el comando `cp -r fotos respaldo`, ¿qué es `fotos`?",
        options: [
          "Una opción, porque va después del nombre del programa y antes del destino.",
          "Un argumento: la carpeta que se va a copiar.",
          "El nombre del programa que se ejecuta.",
        ],
        answer: 1,
        explanation: "`cp` es el programa, `-r` es la opción (copiar carpetas completas) y `fotos` y `respaldo` son argumentos: origen y destino.",
      },
      { type: "h2", text: "Cómo encuentra la shell el programa" },
      {
        type: "term",
        term: "PATH",
        definition: "una lista de carpetas donde la shell busca programas cuando escribes un nombre. Las revisa en orden y usa el primero que encuentra.",
      },
      {
        type: "term",
        term: "Builtin",
        definition: "un comando que viene incluido dentro de la propia shell, como `cd` o `export`. No es un archivo aparte.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como buscar a alguien en una empresa. Primero preguntas si es alguien de tu propio equipo (los builtins). Si no, recorres los pisos en orden (las carpetas del PATH) hasta encontrarlo. Si dos personas se llaman igual, te quedas con la del primer piso donde la encontraste.",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`type cd          # cd is a shell builtin
type ls          # ls is /usr/bin/ls (o un alias)
command -v jq    # ruta del programa, o nada si no está instalado
echo "$PATH"     # /usr/local/bin:/usr/bin:/bin...
help cd          # ayuda de un builtin
man ls           # manual de un programa (q para salir)
ls --help        # muchos programas traen su propia ayuda`,
        caption: "`type` te dice qué es cada nombre: builtin, alias, función o programa del PATH.",
      },
      {
        type: "p",
        text: "La diferencia entre builtin y programa importa. `cd` tiene que ser builtin: un programa aparte corre en su propio proceso y no puede cambiar la carpeta de tu shell. Por la misma razón `export` y `source` también viven dentro de Bash.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si ves `command not found` (código 127), casi siempre es una de dos: el programa no está instalado, o está en una carpeta que no figura en tu PATH. Prueba `command -v nombre` antes de reinstalar nada.",
      },
      {
        type: "try",
        prompt: "Escribe `type echo`, `type ls` y `type type`. ¿Cuáles son builtins y cuáles son programas? Después prueba `man ls` y busca qué hace la opción `-h`.",
        answer: "`echo` y `type` son builtins de Bash. `ls` es un programa en `/usr/bin` (y en muchas distros también un alias que agrega colores). En el manual, `-h` («human-readable») muestra tamaños como 4K o 2M en lugar de bytes; se usa junto con `-l`.",
      },
      {
        type: "check",
        question: "Instalaste una herramienta en `/opt/herramienta/bin`, pero al escribir su nombre ves `command not found`. ¿Cuál es la causa más probable?",
        options: [
          "La herramienta está rota o se instaló a medias, y hay que reinstalarla desde cero.",
          "Esa carpeta no está en tu PATH, así que la shell no la busca ahí.",
          "Bash no puede ejecutar programas instalados en `/opt`, solo los de `/usr/bin`.",
        ],
        answer: 1,
        explanation: "La shell solo busca en las carpetas del PATH. Puedes ejecutarla con la ruta completa (`/opt/herramienta/bin/nombre`) o agregar la carpeta al PATH; lo verás en la lección de variables.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Escribir comandos uno por uno está bien, pero lo potente es guardarlos en un archivo y ejecutarlos todos juntos. En la próxima lección vas a escribir tu primer script.",
      },
    ],
    keyTakeaways: [
      "Un comando es: nombre, opciones (con guiones) y argumentos (sobre qué trabaja).",
      "La shell busca los programas en las carpetas del PATH, en orden.",
      "Los builtins como `cd` viven dentro de la shell; por eso pueden cambiar su estado.",
      "`type`, `command -v`, `help`, `man` y `--help` te dicen qué es algo y cómo se usa.",
    ],
  },

  // ───────────────────────────── 3 ─────────────────────────────
  {
    slug: "bash-tu-primer-script",
    title: "Tu primer script de Bash",
    summary: "Guarda comandos en un archivo, agrégale el shebang, dale permiso de ejecución y entiende por qué tus scripts se escriben para Bash y no para sh.",
    skillId: "bash",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "crear un script con shebang, darle permiso de ejecución, ejecutarlo con `./` y depurarlo con `bash -x`.",
    blocks: [
      {
        type: "p",
        text: "Todos los viernes repites lo mismo: entrar a una carpeta, comprimir los reportes de la semana y copiarlos a otra. Son cinco comandos que escribes de memoria y, a veces, te equivocas en uno. Si los guardas en un archivo, los ejecutas con una sola orden y siempre igual.",
      },
      {
        type: "term",
        term: "Script",
        definition: "un archivo de texto con comandos, uno debajo del otro, que la shell ejecuta en orden como si los escribieras tú.",
      },
      {
        type: "term",
        term: "Shebang",
        definition: "la primera línea de un script, que empieza con `#!` e indica qué programa debe leer el archivo, por ejemplo Bash.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un script es una receta escrita. En vez de dictarle cada paso al cocinero, le das la hoja. El shebang es el encabezado que dice en qué idioma está escrita, para que la lea la persona correcta.",
      },
      { type: "h2", text: "Escribir y ejecutar" },
      {
        type: "code",
        lang: "bash",
        code: sh`#!/usr/bin/env bash
# saludo.sh: saluda y muestra algo de contexto
nombre="$1"
printf 'Hola, %s\n' "$nombre"
printf 'Hoy es %s y estás en %s\n' "$(date +%F)" "$PWD"`,
        caption: "`$1` es el primer argumento que recibe el script. Lo verás en detalle más adelante.",
      },
      {
        type: "p",
        text: "La primera línea busca `bash` en tu PATH y le entrega el archivo. `printf` imprime con un formato: cada `%s` se reemplaza por el argumento siguiente y `\\n` es un salto de línea. Usamos `printf` en vez de `echo` porque se comporta igual con cualquier texto.",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`chmod +x saludo.sh   # darle permiso de ejecución (una sola vez)
./saludo.sh Ana      # ejecutarlo desde la carpeta actual
# Hola, Ana
# Hoy es 2026-12-15 y estás en /home/ana/proyectos`,
      },
      {
        type: "p",
        text: "¿Por qué `./` delante? Porque la carpeta actual no está en el PATH (por seguridad). `./saludo.sh` significa «el archivo saludo.sh de esta carpeta». También puedes correrlo con `bash saludo.sh`: así no hace falta el permiso, y el shebang se ignora.",
      },
      {
        type: "check",
        question: "Escribes `saludo.sh Ana` (sin `./`) y ves `command not found`, aunque el archivo está ahí. ¿Por qué?",
        options: [
          "Porque falta el shebang `#!/usr/bin/env bash` en la primera línea del script.",
          "Porque la shell busca los nombres en el PATH, y la carpeta actual no está en él.",
          "Porque los scripts solo se pueden ejecutar con `bash saludo.sh`, nunca por su nombre.",
        ],
        answer: 1,
        explanation: "Sin una barra en el nombre, la shell lo busca en el PATH. Con `./saludo.sh` le das la ruta exacta. Si faltara el permiso de ejecución, el error sería otro: `Permission denied`.",
      },
      { type: "h2", text: "Bash, sh y Zsh no son lo mismo" },
      {
        type: "compare",
        caption: "Las shells que vas a cruzarte",
        columns: ["Dónde aparece", "Para scripts"],
        rows: [
          { label: "Bash", values: ["Servidores Linux, CI, contenedores", "La opción estándar de esta ruta"] },
          { label: "sh", values: ["En Debian y Ubuntu es `dash`, una shell mínima", "No tiene arrays ni `[[ ]]`"] },
          { label: "Zsh", values: ["La shell interactiva por defecto de macOS", "Parecida, pero con diferencias sutiles"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "macOS trae un Bash muy antiguo (3.2) por temas de licencia. Si tus scripts usan funciones modernas, instala un Bash actual con Homebrew. El shebang `#!/usr/bin/env bash` hace que se use el Bash que esté primero en tu PATH.",
      },
      {
        type: "check",
        question: "Tu script usa arrays y empieza con `#!/usr/bin/env bash`. En un servidor Ubuntu alguien lo ejecuta con `sh deploy.sh` y falla con `Syntax error: \"(\" unexpected`. ¿Qué pasó?",
        options: [
          "El servidor tiene un Bash roto o desactualizado, que no reconoce la sintaxis de arrays.",
          "Al usar `sh`, se ignoró el shebang y lo leyó `dash`, que no entiende arrays.",
          "Los arrays de Bash no funcionan en Linux, solo en macOS, y por eso el servidor los rechaza.",
        ],
        answer: 1,
        explanation: "Si eliges el intérprete a mano (`sh deploy.sh`), el shebang no se usa. En Ubuntu `sh` es `dash`. Ejecútalo con `./deploy.sh` o con `bash deploy.sh`.",
      },
      { type: "h2", text: "Ver qué hace tu script, línea por línea" },
      {
        type: "p",
        text: "Cuando algo no funciona como esperas, ejecútalo con `bash -x saludo.sh Ana`. Bash mostrará cada línea, ya con las variables reemplazadas, con un `+` delante, antes de ejecutarla. Es la lupa más útil que tienes.",
      },
      {
        type: "try",
        prompt: "Crea `saludo.sh` con el código de arriba, dale permiso y ejecútalo sin ningún argumento: `./saludo.sh`. ¿Qué imprime? Después córrelo con `bash -x saludo.sh` y mira qué valor tiene `nombre`.",
        answer: "Imprime `Hola, ` sin nombre, porque `$1` está vacío. Con `-x` ves la línea `+ nombre=` (vacía). En la lección de expansión de parámetros vas a aprender a dar un valor por defecto o a frenar el script con un mensaje claro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu script usó `$1`, `$PWD` y `$(date +%F)`. Todo lo que empieza con `$` es algo que Bash reemplaza antes de ejecutar. Empezamos por lo más básico: las variables.",
      },
    ],
    keyTakeaways: [
      "Un script es un archivo con comandos; el shebang `#!/usr/bin/env bash` dice quién lo lee.",
      "`chmod +x` le da permiso de ejecución y `./script.sh` lo ejecuta desde la carpeta actual.",
      "Escribe tus scripts para Bash: `sh` en Debian es `dash` y Zsh tiene diferencias.",
      "`bash -x script.sh` muestra cada línea ya expandida: úsalo para depurar.",
    ],
  },

  // ───────────────────────────── 4 ─────────────────────────────
  {
    slug: "bash-variables-y-entorno",
    title: "Variables y variables de entorno",
    summary: "Guarda valores en variables, entiende cuáles heredan los programas que lanzas y configura un comando solo por una vez.",
    skillId: "bash",
    level: "principiante",
    minutes: 7,
    module: "Cómo lee Bash cada línea",
    objective: "crear variables sin errores de sintaxis, decidir cuándo exportarlas al entorno y agregar una carpeta al PATH.",
    blocks: [
      {
        type: "p",
        text: "Tu script de respaldo usa la carpeta `/srv/reportes` en cinco lugares. Un día la carpeta cambia y tienes que editar cinco líneas, con el riesgo de olvidarte una. Si guardas la ruta en un solo lugar con nombre, cambiarla es tocar una línea.",
      },
      {
        type: "term",
        term: "Variable",
        definition: "un nombre que guarda un valor de texto para usarlo después. En Bash se crea al asignarla y se lee poniendo `$` delante del nombre.",
      },
      { type: "h2", text: "Crear y leer variables" },
      {
        type: "code",
        lang: "bash",
        code: sh`carpeta="/srv/reportes"     # sin espacios alrededor del =
echo "$carpeta"             # /srv/reportes
echo "\${carpeta}_viejo"     # las llaves marcan dónde termina el nombre
carpeta = "/tmp"            # ERROR: Bash busca un comando llamado carpeta
readonly VERSION="1.4.0"    # constante: reasignarla da error`,
      },
      {
        type: "p",
        text: "La regla que más muerde: **nada de espacios** alrededor del `=`. Con espacios, Bash entiende que `carpeta` es un comando y `=` su primer argumento. Para leerla, escribe `\"$carpeta\"` entre comillas dobles; en la próxima lección verás por qué las comillas importan tanto.",
      },
      {
        type: "check",
        question: "Tu script tiene la línea `total = 10` y falla con `total: command not found`. ¿Qué pasó?",
        options: [
          "Las variables en Bash deben declararse con `var` o `let` antes de poder asignarles un valor.",
          "Por los espacios, Bash trató `total` como un comando con dos argumentos: `=` y `10`.",
          "Bash no permite guardar números en variables sin usar `declare -i` antes.",
        ],
        answer: 1,
        explanation: "En Bash una asignación es una sola palabra: `total=10`. Con espacios se convierte en la ejecución de un comando. No hace falta declarar nada: la variable nace al asignarla.",
      },
      { type: "h2", text: "Qué heredan los programas que lanzas" },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "una variable que la shell entrega a cada programa que lanza. Así se pasa configuración como `PATH`, `HOME` o `APP_ENV`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una variable común es una nota que dejas en tu escritorio: solo la ves tú. Una variable exportada es una nota que fotocopias y le das a cada persona que mandas a hacer un trámite. Ojo: es una copia. Si ellos la cambian, tu nota original sigue igual.",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`ciudad="Bogotá"                   # solo existe en esta shell
export APP_ENV=staging            # pasa al entorno de los hijos
bash -c 'echo "[$ciudad] [$APP_ENV]"'   # [] [staging]

TZ=UTC date +%H:%M                # TZ solo para este comando
export PATH="$HOME/.local/bin:$PATH"   # agrega una carpeta al PATH`,
        caption: "`bash -c` lanza una shell hija: ve lo exportado, pero no `ciudad`.",
      },
      {
        type: "p",
        text: "La última línea es la respuesta al problema de la lección anterior: pones tu carpeta delante y conservas lo que ya había en `$PATH`. Para que dure en cada terminal nueva, esa línea va en tu archivo `~/.bashrc`.",
      },
      {
        type: "compare",
        caption: "Tres formas de definir una variable",
        columns: ["Quién la ve", "Uso típico"],
        rows: [
          { label: "`x=1`", values: ["Solo la shell o el script actual", "Datos internos del script"] },
          { label: "`export X=1`", values: ["La shell y todos los programas que lance", "Configuración: `PATH`, `APP_ENV`"] },
          { label: "`X=1 comando`", values: ["Solo ese comando, una vez", "Cambiar algo puntual: `TZ=UTC date`"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Convención útil: MAYÚSCULAS para variables de entorno y minúsculas para las internas de tu script. Así nunca pisas por accidente `PATH`, `HOME` o `USER`, que si se rompen dejan la shell sin encontrar programas.",
      },
      {
        type: "check",
        question: "Un script hace `cd /tmp` y `export MODO=debug`. Cuando termina, en tu terminal `pwd` y `echo $MODO` muestran lo de antes. ¿Por qué?",
        options: [
          "Porque el script falló sin avisar antes de llegar al `cd` y al `export`, así que nunca cambió nada.",
          "Porque el script corrió en un proceso hijo: sus cambios no vuelven a la shell que lo lanzó.",
          "Porque `export` solo tiene efecto dentro de `~/.bashrc`, y en un script se ignora.",
        ],
        answer: 1,
        explanation: "La herencia va de padre a hijo, nunca al revés. Si quieres que un archivo cambie tu shell actual, se ejecuta con `source archivo.sh`, que lo corre dentro de ella.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Leíste las variables siempre entre comillas dobles. No es una manía: sin comillas, Bash corta y transforma el valor antes de usarlo. La próxima lección es, probablemente, la más importante de toda la ruta.",
      },
    ],
    keyTakeaways: [
      "Asigna sin espacios (`x=1`) y lee con `\"$x\"`; las llaves `${x}` marcan dónde termina el nombre.",
      "`export` pasa una variable a los programas que lanzas; es una copia, no vuelve hacia atrás.",
      "`VAR=valor comando` cambia una variable solo para ese comando.",
      "MAYÚSCULAS para el entorno, minúsculas para lo interno: no pises `PATH`.",
    ],
  },

  // ───────────────────────────── 5 ─────────────────────────────
  {
    slug: "bash-comillas-simples-y-dobles",
    title: "Comillas: por qué un espacio puede romper tu script",
    summary: "Descubre la división en palabras, el bug más común de Bash, y aprende cuándo usar comillas dobles, simples o ninguna.",
    skillId: "bash",
    level: "principiante",
    minutes: 8,
    module: "Cómo lee Bash cada línea",
    objective: "predecir cuántos argumentos recibe un comando según las comillas y elegir entre comillas dobles, simples o `$'...'`.",
    blocks: [
      {
        type: "p",
        text: "Tu script borra un archivo temporal con `rm $archivo`. Funciona meses. Un día alguien sube `informe final.pdf` y el script intenta borrar dos archivos: `informe` y `final.pdf`. Si por mala suerte existe uno llamado `informe`, desaparece. El culpable no es `rm`: son las comillas que faltaron.",
      },
      {
        type: "term",
        term: "División en palabras",
        definition: "lo que hace Bash con una variable sin comillas: corta su valor en cada espacio, tabulador o salto de línea y entrega cada pedazo como un argumento separado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina que mandas por correo una caja con la etiqueta «informe final». Si no la cierras con cinta (las comillas), el cartero la abre, separa el contenido en cada espacio y entrega dos paquetes distintos. Las comillas dobles cierran la caja: llega una sola cosa, tal cual la mandaste.",
      },
      { type: "h2", text: "Lo que llega de verdad al comando" },
      {
        type: "code",
        lang: "bash",
        code: sh`archivo="informe final.pdf"
contar() { echo "$# argumentos"; }   # cuenta lo que recibe

contar $archivo      # 2 argumentos  → "informe" y "final.pdf"
contar "$archivo"    # 1 argumentos  → "informe final.pdf"

rm "$archivo"        # correcto: borra exactamente ese archivo`,
        caption: "`$#` es la cantidad de argumentos recibidos. Prueba esta función para ver la diferencia.",
      },
      {
        type: "p",
        text: "Sin comillas pasa algo más: si el valor tiene `*` o `?`, Bash lo trata como comodín y lo reemplaza por nombres de archivos. Un valor `*.log` sin comillas puede convertirse en todos los logs de la carpeta. Con comillas dobles no ocurre ninguna de las dos cosas.",
      },
      {
        type: "check",
        question: "La variable `destino` vale `Mis Documentos`. ¿Qué hace `cd $destino`?",
        options: [
          "Entra a la carpeta «Mis Documentos», porque el valor de la variable se pasa entero.",
          "Recibe dos argumentos, `Mis` y `Documentos`, y falla o entra a la carpeta equivocada.",
          "Bash agrega las comillas automáticamente al expandir la variable, así que entra bien.",
        ],
        answer: 1,
        explanation: "Sin comillas, el espacio parte el valor en dos argumentos. Bash nunca agrega comillas por ti. Lo correcto es `cd \"$destino\"`.",
      },
      { type: "h2", text: "Tres tipos de comillas" },
      {
        type: "compare",
        caption: "Qué hace cada tipo de comilla con `$usuario` (que vale ana)",
        columns: ["Ejemplo", "Resultado"],
        rows: [
          { label: "Dobles \"...\"", values: ["`\"Hola $usuario\"`", "Hola ana: reemplaza `$`, protege los espacios"] },
          { label: "Simples '...'", values: ["`'Hola $usuario'`", "Hola $usuario: todo literal, sin excepciones"] },
          { label: "ANSI-C $'...'", values: ["`$'a\\tb'`", "a, un tabulador y b: interpreta `\\t` y `\\n`"] },
          { label: "Sin comillas", values: ["`Hola $usuario`", "Reemplaza, corta en espacios y expande comodines"] },
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: sh`echo "Hoy es $(date +%A)"        # dobles: ejecuta date dentro
echo 'Cuesta $100'               # simples: el $ queda literal
echo "Dijo \"hola\""             # \ escapa la comilla doble
echo 'It'\''s'                   # una comilla simple dentro de simples
echo "$HOME"/'carpeta con $'.txt # se pueden concatenar en una palabra`,
      },
      {
        type: "p",
        text: "Dentro de comillas simples no existe ningún escape, ni siquiera `\\'`. Para meter una comilla simple cierras, escribes `\\'` afuera y vuelves a abrir. Parece raro, pero es la forma estándar y la vas a ver en scripts reales.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La regla de oro de Bash: pon comillas dobles alrededor de toda variable y de todo `$(...)`, salvo que sepas exactamente por qué no. Herramientas como ShellCheck, que verás al final, marcan cada caso que se te escape.",
      },
      {
        type: "try",
        prompt: "Crea un archivo con espacios con `touch 'a b.txt'`. Guarda el nombre en una variable `f` y prueba `ls $f` y `ls \"$f\"`. ¿Qué error ves en el primero?",
        answer: "`ls $f` recibe `a` y `b.txt` y responde que ninguno de los dos existe: `ls: cannot access 'a': No such file or directory`. `ls \"$f\"` recibe un solo argumento y muestra `a b.txt`.",
      },
      {
        type: "check",
        question: "Quieres imprimir literalmente el texto `El precio es $PRECIO` sin que Bash lo reemplace. ¿Qué usas?",
        options: [
          "`echo \"El precio es $PRECIO\"`",
          "`echo 'El precio es $PRECIO'`",
          "`echo El precio es $PRECIO`",
        ],
        answer: 1,
        explanation: "Las comillas simples dejan todo literal. Las dobles y la versión sin comillas reemplazarían `$PRECIO` por su valor (o por nada, si no existe).",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La división en palabras es solo una de las transformaciones que hace Bash. En la próxima lección vas a ver el resto: llaves, comodines, aritmética y la sustitución de comandos con `$(...)`.",
      },
    ],
    keyTakeaways: [
      "Sin comillas, Bash corta el valor en espacios y expande comodines: así se rompen los scripts.",
      "Comillas dobles: reemplazan `$` pero entregan una sola palabra. Úsalas siempre en variables.",
      "Comillas simples: todo literal. `$'...'` interpreta escapes como `\\t` y `\\n`.",
      "Para saber cuántos argumentos llegan de verdad, cuéntalos con `$#`.",
    ],
  },

  // ───────────────────────────── 6 ─────────────────────────────
  {
    slug: "bash-expansiones-y-comodines",
    title: "Expansiones: llaves, comodines y $(comando)",
    summary: "Genera listas con llaves, selecciona archivos con comodines, usa la salida de un comando como valor y conoce el orden en que Bash expande.",
    skillId: "bash",
    level: "principiante",
    minutes: 8,
    module: "Cómo lee Bash cada línea",
    objective: "usar llaves, comodines, `$(...)` y `$((...))` para escribir menos, y recorrer archivos sin parsear la salida de `ls`.",
    blocks: [
      {
        type: "p",
        text: "Tienes que crear carpetas para doce meses, comprimir todos los `.log` de una carpeta y nombrar un respaldo con la fecha de hoy. Podrías escribir todo a mano, pero Bash puede generar esos textos por ti antes de ejecutar el comando.",
      },
      {
        type: "term",
        term: "Expansión",
        definition: "cada reemplazo que Bash hace en la línea antes de ejecutarla: cambia `~` por tu carpeta, `*.log` por nombres de archivos, `$(date)` por la fecha.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una combinación de correspondencia en un procesador de texto: escribes «Estimado {nombre}» y el programa rellena antes de imprimir. Bash rellena tu línea antes de ejecutarla, y el programa recibe la carta ya terminada, sin saber que había plantillas.",
      },
      { type: "h2", text: "Llaves, tilde y aritmética" },
      {
        type: "code",
        lang: "bash",
        code: sh`mkdir -p informes/{enero,febrero,marzo}   # tres carpetas
cp config.yaml{,.bak}          # cp config.yaml config.yaml.bak
echo {1..5}                    # 1 2 3 4 5
echo {01..12}                  # 01 02 ... 12
cd ~/proyectos                 # ~ es tu carpeta personal
echo "Total: $(( 3 * 7 + 1 ))" # Total: 22 (solo enteros)`,
      },
      {
        type: "p",
        text: "Las llaves generan texto aunque no existan archivos; por eso sirven para crear cosas. `$(( ))` hace cuentas con números enteros: `$(( 7 / 2 ))` da 3, no 3,5. Para decimales se usa otra herramienta, como `awk`, que verás más adelante.",
      },
      { type: "h2", text: "La salida de un comando como valor" },
      {
        type: "term",
        term: "Sustitución de comandos",
        definition: "`$(comando)`: Bash ejecuta el comando y pone en su lugar lo que imprimió, sin los saltos de línea del final.",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`hoy="$(date +%F)"                        # 2026-12-15
tar -czf "respaldo-$hoy.tar.gz" reportes/
rama="$(git branch --show-current)"
echo "Estás en la rama $rama"
cantidad="$(wc -l < hosts.txt)"         # cuántas líneas tiene un archivo`,
        caption: "Puede que veas la forma vieja con backticks; `$(...)` se lee mejor y se puede anidar.",
      },
      {
        type: "check",
        question: "Quieres que tu respaldo se llame, por ejemplo, `db-2026-12-15.sql`. ¿Qué línea lo logra?",
        options: [
          "`pg_dump app > db-date +%F.sql`",
          "`pg_dump app > \"db-$(date +%F).sql\"`",
          "`pg_dump app > 'db-$(date +%F).sql'`",
        ],
        answer: 1,
        explanation: "`$(date +%F)` se reemplaza por la fecha. Entre comillas dobles se expande; entre simples quedaría literal y el archivo se llamaría `db-$(date +%F).sql`.",
      },
      { type: "h2", text: "Comodines para elegir archivos" },
      {
        type: "term",
        term: "Glob (comodín)",
        definition: "un patrón con `*` (cualquier texto), `?` (un carácter) o `[abc]` (uno de esos) que Bash reemplaza por los nombres de archivo que coinciden.",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`ls *.log                  # todos los .log de esta carpeta
ls foto-?.jpg             # foto-1.jpg, foto-a.jpg...
shopt -s nullglob         # si no hay coincidencias, el patrón desaparece
shopt -s globstar         # habilita ** para buscar en subcarpetas
for f in src/**/*.sh; do
  echo "revisando $f"
done`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos errores clásicos. Primero: si `*.bak` no coincide con nada, Bash deja el texto `*.bak` literal y `rm *.bak` busca un archivo con ese nombre (activa `nullglob` en scripts). Segundo: nunca recorras `$(ls)`; los nombres con espacios se rompen. Usa el comodín directo: `for f in *`.",
      },
      {
        type: "diagram",
        caption: "El orden importa: la división en palabras y los comodines llegan al final, y solo afectan a lo que no tiene comillas.",
        layout: "flow",
        nodes: [
          { label: "Llaves", sub: "{a,b}" },
          { label: "Tilde", sub: "~" },
          { label: "$var, $(cmd), $((…))", sub: "de izquierda a derecha" },
          { label: "División en palabras", sub: "solo sin comillas", highlight: true },
          { label: "Comodines", sub: "solo sin comillas", highlight: true },
          { label: "Quitar comillas", sub: "y ejecutar" },
        ],
      },
      {
        type: "try",
        prompt: "En una carpeta de prueba, ejecuta `touch nota{1..3}.txt` y después `echo nota*.txt` y `echo \"nota*.txt\"`. ¿Por qué cambian los resultados?",
        answer: "Las llaves crean `nota1.txt`, `nota2.txt` y `nota3.txt`. `echo nota*.txt` imprime los tres nombres porque el comodín se expande. Con comillas, el comodín queda protegido y se imprime literalmente `nota*.txt`.",
      },
      {
        type: "check",
        question: "Un script hace `for f in $(ls fotos); do convert \"$f\" ...; done` y falla con `Vacaciones 2026.jpg`. ¿Cuál es la mejor corrección?",
        options: [
          "Usar `for f in \"$(ls fotos)\"` para proteger los espacios.",
          "Usar `for f in fotos/*` y entrecomillar `\"$f\"` adentro.",
          "Pedirle a la gente que no use espacios en los nombres.",
        ],
        answer: 1,
        explanation: "El comodín entrega cada nombre como un elemento, con espacios incluidos. `\"$(ls fotos)\"` convierte todo en un solo elemento gigante, y renombrar archivos no escala.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Bash también puede transformar el valor de una variable al leerla: dar un valor por defecto, frenar si falta o recortar una extensión. Eso es la expansión de parámetros, y te ahorra muchísimos comandos.",
      },
    ],
    keyTakeaways: [
      "Las llaves generan texto (`{1..5}`, `archivo{,.bak}`); `$(( ))` hace cuentas con enteros.",
      "`$(comando)` pone la salida de un comando en la línea; entrecomíllala.",
      "Los comodines `*`, `?` y `[abc]` eligen archivos; recorre archivos con ellos, nunca con `$(ls)`.",
      "En scripts, `shopt -s nullglob` evita que un patrón sin coincidencias quede literal.",
    ],
  },

  // ───────────────────────────── 7 ─────────────────────────────
  {
    slug: "bash-expansion-de-parametros",
    title: "Expansión de parámetros: valores por defecto y recortes",
    summary: "Da valores por defecto, frena el script si falta un dato y recorta rutas y extensiones sin llamar a otros programas.",
    skillId: "bash",
    level: "principiante",
    minutes: 8,
    module: "Cómo lee Bash cada línea",
    objective: "usar `${x:-def}` y `${x:?msg}` para manejar datos faltantes, y recortar rutas y extensiones con `#`, `%` y `/`.",
    blocks: [
      {
        type: "p",
        text: "Tu script de deploy recibe el entorno como primer argumento. Si alguien lo ejecuta sin argumento, `$1` está vacío y el script despliega… a ningún lado, o peor, a uno por defecto que nadie eligió. Necesitas decir «si falta, usa esto» o «si falta, frena y explica».",
      },
      {
        type: "term",
        term: "Expansión de parámetros",
        definition: "la forma `${...}` de leer una variable aplicándole una regla: dar un valor si está vacía, cortar un pedazo o reemplazar texto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el formulario de una tienda online. Si no eliges envío, se usa el estándar (valor por defecto). Si no pones la dirección, no te deja seguir y te marca el campo (error con mensaje). La tienda no adivina; tú defines la regla para cada campo.",
      },
      { type: "h2", text: "Cuando falta un dato" },
      {
        type: "code",
        lang: "bash",
        code: sh`puerto="\${PORT:-8080}"                     # si PORT está vacía, 8080
entorno="\${1:?uso: deploy.sh <entorno>}"    # si falta, error y sale
nivel="\${LOG_LEVEL:=info}"                 # usa info y además lo asigna
extra="\${DEBUG:+--verbose}"                # --verbose solo si DEBUG tiene valor`,
      },
      {
        type: "list",
        items: [
          "`${x:-def}`: si `x` está vacía o no existe, usa `def`. No cambia `x`.",
          "`${x:?mensaje}`: si falta, imprime el mensaje como error y termina el script.",
          "`${x:=def}`: como `:-`, pero además guarda `def` en `x`.",
          "`${x:+alt}`: devuelve `alt` solo si `x` tiene valor. Útil para opciones opcionales.",
        ],
      },
      {
        type: "check",
        question: "Un script de backup debe fallar con un mensaje claro si no le pasan la carpeta de destino. ¿Qué línea usas?",
        options: [
          "`destino=\"${1:-falta la carpeta de destino}\"`",
          "`destino=\"${1:?falta la carpeta de destino}\"`",
          "`[ -n \"$1\" ] || echo \"falta destino\"; destino=\"$1\"`",
        ],
        answer: 1,
        explanation: "`:?` frena el script y explica qué falta. `:-/tmp` guardaría los respaldos en una carpeta temporal sin avisar, y `$1` a secas seguiría con un valor vacío.",
      },
      { type: "h2", text: "Recortar texto sin otros programas" },
      {
        type: "p",
        text: "Con rutas de archivos todo el tiempo necesitas «solo el nombre», «solo la carpeta» o «sin la extensión». Bash lo hace con cuatro símbolos: `#` recorta por delante y `%` por detrás. Doble (`##`, `%%`) recorta lo más largo posible.",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`ruta="/var/log/nginx/access.log.gz"
echo "\${#ruta}"            # 28: largo del texto
echo "\${ruta##*/}"         # access.log.gz  (solo el nombre)
echo "\${ruta%/*}"          # /var/log/nginx (solo la carpeta)
echo "\${ruta%.gz}"         # /var/log/nginx/access.log
echo "\${ruta%%.*}"         # /var/log/nginx/access
echo "\${ruta/nginx/caddy}" # reemplaza la primera aparición (// todas)
nombre="ana"; echo "\${nombre^}"   # Ana (^^ todo mayúsculas, ,, minúsculas)`,
        caption: "Truco para recordarlo: en el teclado, # está a la izquierda de % (por delante / por detrás).",
      },
      {
        type: "p",
        text: "`##*/` se lee como «borra desde el inicio todo lo que puedas hasta la última barra». `%/*` es «borra desde el final lo mínimo que termine en barra». Al principio cuesta leerlo; con dos o tres usos se vuelve natural.",
      },
      {
        type: "try",
        prompt: "Tienes `archivo=\"foto.vacaciones.jpg\"`. Escribe la expansión que da `jpg` (la extensión) y la que da `foto.vacaciones` (el nombre sin la extensión).",
        answer: "La extensión es `${archivo##*.}`: borra por delante lo más largo que termine en punto. El nombre sin extensión es `${archivo%.*}`: borra por detrás lo más corto que empiece con punto. Si usaras `${archivo%%.*}` quedaría solo `foto`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Estas expansiones no lanzan procesos, así que son muchísimo más rápidas que llamar a `basename` o `sed` dentro de un bucle de miles de vueltas. Para transformar archivos enteros, en cambio, `sed` y `awk` siguen siendo la herramienta correcta.",
      },
      {
        type: "check",
        question: "Convertirás muchos `.png` a `.webp`. Dentro del bucle tienes `f=\"img/logo.png\"`. ¿Qué nombre de destino es correcto?",
        options: [
          "`\"${f%.png}.webp\"` → img/logo.webp",
          "`\"${f#.png}.webp\"` → img/logo.webp",
          "`\"${f##*/}.webp\"` → img/logo.webp",
        ],
        answer: 0,
        explanation: "`%` recorta por detrás, justo donde está la extensión. `#` recorta por delante y `.png` no está al inicio, así que no cambia nada. `##*/` deja `logo.png` y le suma `.webp`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora cada variable guarda un solo valor. Pero muchas veces necesitas una lista: servidores, opciones para un comando, archivos para procesar. Para eso Bash tiene arrays.",
      },
    ],
    keyTakeaways: [
      "`${x:-def}` da un valor por defecto; `${x:?msg}` frena el script con un mensaje si falta.",
      "`#`/`##` recortan por delante y `%`/`%%` por detrás; `${#x}` es el largo.",
      "`${x/a/b}` reemplaza texto y `${x^}` o `${x,,}` cambian mayúsculas y minúsculas.",
      "Son más rápidas que lanzar `basename` o `sed` en un bucle porque no crean procesos.",
    ],
  },

  // ───────────────────────────── 8 ─────────────────────────────
  {
    slug: "bash-arrays-indexados-y-asociativos",
    title: "Arrays: listas y diccionarios en Bash",
    summary: "Guarda listas de servidores u opciones en arrays, expándelos sin romper nada con \"${arr[@]}\" y usa arrays asociativos como diccionarios.",
    skillId: "bash",
    level: "principiante",
    minutes: 8,
    module: "Cómo lee Bash cada línea",
    objective: "guardar una lista de argumentos en un array, expandirla con `\"${arr[@]}\"` y usar un array asociativo para buscar por nombre.",
    blocks: [
      {
        type: "p",
        text: "Quieres llamar a `rsync` con varias opciones, entre ellas `--exclude \"mis datos\"`. Las guardas en una variable de texto y la expandes sin comillas para que se separen. Pero el espacio de «mis datos» también se separa y `rsync` recibe basura. Una variable de texto no sirve para guardar una lista.",
      },
      {
        type: "term",
        term: "Array",
        definition: "una variable que guarda varios valores en orden, cada uno en su casillero numerado (0, 1, 2…), sin mezclarlos aunque tengan espacios.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una variable de texto es una hoja donde escribes todo seguido; después tienes que adivinar dónde termina cada cosa. Un array es un pastillero con compartimentos: cada valor queda en su casilla y lo sacas entero, con espacios y todo.",
      },
      { type: "h2", text: "Crear, agregar y recorrer" },
      {
        type: "code",
        lang: "bash",
        code: sh`opciones=( -a -v --exclude "node_modules" --exclude "mis datos" )
opciones+=( --delete )               # agregar al final
echo "\${#opciones[@]}"               # 7 elementos
echo "\${opciones[0]}"                # -a  (se cuenta desde 0)
rsync "\${opciones[@]}" src/ backup/  # cada elemento, un argumento

servidores=( web1 web2 "db principal" )
for s in "\${servidores[@]}"; do echo "→ $s"; done`,
      },
      {
        type: "p",
        text: "La expansión clave es `\"${arr[@]}\"`, siempre con comillas dobles: entrega cada elemento como un argumento separado, exactamente como lo guardaste. `${#arr[@]}` es la cantidad de elementos y `${arr[0]}` el primero.",
      },
      {
        type: "compare",
        caption: "Tres formas de expandir el array `servidores=( web1 \"db principal\" )`",
        columns: ["Qué recibe el comando", "¿Cuándo usarla?"],
        rows: [
          { label: "`\"${servidores[@]}\"`", values: ["2 argumentos: web1 y db principal", "Casi siempre"] },
          { label: "`\"${servidores[*]}\"`", values: ["1 argumento: web1 db principal", "Para mostrar la lista como un texto"] },
          { label: "`${servidores[@]}` sin comillas", values: ["3 argumentos: web1, db y principal", "Nunca: vuelve el problema de los espacios"] },
        ],
      },
      {
        type: "check",
        question: "Tienes `archivos=( \"a b.txt\" c.txt )`. ¿Qué comando le pasa a `wc -l` exactamente esos dos archivos?",
        options: [
          "`wc -l ${archivos[@]}`",
          "`wc -l \"${archivos[*]}\"`",
          "`wc -l \"${archivos[@]}\"`",
        ],
        answer: 2,
        explanation: "Con `@` y comillas, cada elemento llega como un argumento intacto. Sin comillas, `a b.txt` se parte en dos; con `*` todo se junta en un solo argumento.",
      },
      { type: "h2", text: "Leer un archivo a un array" },
      {
        type: "code",
        lang: "bash",
        code: sh`mapfile -t hosts < hosts.txt        # una línea por elemento, sin el \n
echo "Voy a revisar \${#hosts[@]} hosts"
for h in "\${hosts[@]}"; do
  ping -c1 -W1 "$h" > /dev/null && echo "$h responde"
done`,
        caption: "`-t` quita el salto de línea del final de cada elemento.",
      },
      {
        type: "check",
        question: "Quieres guardar en un array las líneas de `hosts.txt`, una por elemento, aunque alguna tenga espacios. ¿Qué usas?",
        options: [
          "`hosts=( \"$(cat hosts.txt)\" )`",
          "`mapfile -t hosts < hosts.txt`",
          "`hosts=\"$(cat hosts.txt)\"`",
        ],
        answer: 1,
        explanation: "`mapfile -t` guarda cada línea entera en un elemento. `( $(cat ...) )` parte también en los espacios, y la tercera opción guarda todo en un solo texto, no en un array.",
      },
      { type: "h2", text: "Arrays asociativos: buscar por nombre" },
      {
        type: "term",
        term: "Array asociativo",
        definition: "un array donde cada casillero tiene un nombre (clave) en vez de un número, como un diccionario: buscas «api» y obtienes su puerto.",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`declare -A puertos=( [web]=80 [api]=8080 )
puertos[db]=5432
echo "La API escucha en \${puertos[api]}"
for svc in "\${!puertos[@]}"; do      # ! da las claves
  echo "$svc → \${puertos[$svc]}"
done`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Tres límites a tener en cuenta. Los asociativos necesitan `declare -A` y Bash 4 o más (el Bash de macOS no los tiene). El orden de las claves no está garantizado. Y los arrays no se pueden exportar a otros programas: pásalos como argumentos con `\"${arr[@]}\"`.",
      },
      {
        type: "try",
        prompt: "Crea un array asociativo `capitales` con Argentina, Chile y Perú. Después imprime una línea por país con el formato `Chile: Santiago`.",
        answer: "`declare -A capitales=( [Argentina]=\"Buenos Aires\" [Chile]=Santiago [Perú]=Lima )` y luego `for p in \"${!capitales[@]}\"; do echo \"$p: ${capitales[$p]}\"; done`. Fíjate en las comillas de «Buenos Aires»: sin ellas, el espacio rompería la asignación.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cómo lee Bash cada línea. Ahora toca lo que hace famosa a la terminal: conectar comandos entre sí y mandar su salida a archivos. Empezamos por las redirecciones.",
      },
    ],
    keyTakeaways: [
      "Guarda listas, sobre todo listas de argumentos, en arrays y no en texto separado por espacios.",
      "Expande con `\"${arr[@]}\"`: cada elemento llega intacto como un argumento.",
      "`mapfile -t arr < archivo` carga un archivo línea por línea.",
      "`declare -A` crea un diccionario; necesita Bash 4+ y el orden de las claves no está garantizado.",
    ],
  },
];

export default lessons;
