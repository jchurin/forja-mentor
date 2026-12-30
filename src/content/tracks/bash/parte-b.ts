import type { Lesson } from "../../types";

/**
 * Template literal "crudo" para código de shell: conserva las barras invertidas tal cual
 * (`\n`, `\.`, `\t`). Solo hay que escribir `\${` para obtener `${` y `` \` `` para un backtick.
 */
const sh = (s: TemplateStringsArray): string => s.raw.join("").replace(/\\(?=\$\{|`)/g, "");

/** Bash: Conectar comandos y Decidir y repetir (lecciones 9–16). Ver docs/curriculum/bash.md */
const lessons: Lesson[] = [
  // ───────────────────────────── 9 ─────────────────────────────
  {
    slug: "bash-redirecciones-y-stderr",
    title: "Redirecciones: mandar la salida a archivos",
    summary: "Conoce stdin, stdout y stderr, guarda resultados en archivos, separa los errores de los datos y entiende por qué importa el orden de 2>&1.",
    skillId: "bash",
    level: "principiante",
    minutes: 8,
    module: "Conectar comandos",
    objective: "redirigir la salida y los errores de un comando a archivos, descartarlos con `/dev/null` y escribir los mensajes de tu script en stderr.",
    blocks: [
      {
        type: "p",
        text: "Tu script de respaldo corre de noche con `cron`. A la mañana algo falló, pero no hay rastro: todo lo que imprimió se perdió porque nadie estaba mirando la terminal. Necesitas que la salida quede guardada en un archivo, y que los errores no se mezclen con los datos.",
      },
      {
        type: "term",
        term: "stdout y stderr",
        definition: "las dos salidas de todo programa: stdout (salida estándar) es para los resultados y stderr (error estándar) para avisos y errores. Las dos aparecen en la terminal, pero son canales distintos.",
      },
      {
        type: "term",
        term: "stdin",
        definition: "la entrada estándar: por donde un programa recibe datos. Normalmente es tu teclado, pero puede ser un archivo u otro programa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina un programa como una oficina con tres tubos: uno de entrada (stdin, número 0), uno para la correspondencia normal (stdout, 1) y uno para los reclamos (stderr, 2). Redirigir es conectar cada tubo a otro lugar: un archivo, la papelera o el mismo destino que otro tubo.",
      },
      { type: "h2", text: "Los operadores básicos" },
      {
        type: "code",
        lang: "bash",
        code: sh`ls /etc > lista.txt        # stdout a un archivo (lo pisa)
date >> registro.txt       # agrega al final, sin borrar
find / -name x 2> err.txt  # solo los errores al archivo
backup.sh > todo.log 2>&1  # resultados y errores al mismo archivo
backup.sh &> todo.log      # atajo de Bash para lo mismo
sort < nombres.txt         # stdin desde un archivo
grep -q x f 2> /dev/null   # descartar errores`,
        caption: "`/dev/null` es un archivo especial que descarta todo lo que recibe.",
      },
      {
        type: "check",
        question: "Cada noche corres `./reporte.sh > reporte.txt` y quieres conservar los reportes de todos los días en el mismo archivo. ¿Qué cambias?",
        options: [
          "Nada: `>` ya agrega al final.",
          "Usar `>>` en vez de `>`.",
          "Usar `2>` en vez de `>`.",
        ],
        answer: 1,
        explanation: "`>` vacía el archivo cada vez; `>>` agrega al final. `2>` redirigiría solo los errores, no el reporte.",
      },
      { type: "h2", text: "El orden de 2>&1 importa" },
      {
        type: "p",
        text: "`2>&1` significa «conecta el tubo 2 a donde apunte ahora el tubo 1». Bash procesa las redirecciones de izquierda a derecha, así que el resultado depende de dónde estaba el tubo 1 en ese momento.",
      },
      {
        type: "compare",
        caption: "Misma pieza, distinto orden",
        columns: ["stdout termina en", "stderr termina en"],
        rows: [
          { label: "`cmd > f 2>&1`", values: ["el archivo f", "el archivo f (copió el destino ya cambiado)"] },
          { label: "`cmd 2>&1 > f`", values: ["el archivo f", "la terminal (copió el destino viejo)"] },
        ],
      },
      { type: "h2", text: "Tus mensajes van a stderr" },
      {
        type: "p",
        text: "Si tu script imprime datos (una lista, un JSON) y también avisos como «procesando…», quien use tu script querrá guardar solo los datos. Manda los avisos y errores a stderr con `>&2`. Así `./script > datos.txt` guarda los datos y los avisos siguen apareciendo en pantalla.",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`#!/usr/bin/env bash
echo "buscando usuarios activos..." >&2    # aviso: a stderr
echo "ana"                                 # dato: a stdout
echo "luis"
[[ -f config.env ]] || echo "error: falta config.env" >&2   # [[ -f ]]: ¿existe?

set -o noclobber      # opcional: > ya no pisa archivos existentes
echo x >| forzar.txt  # >| pisa a propósito aunque noclobber esté activo`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: `sudo echo \"x\" > /etc/archivo` da `Permission denied`. El `sudo` solo afecta a `echo`; la redirección la hace tu shell, sin privilegios. En la próxima lección verás la solución con `tee`.",
      },
      {
        type: "try",
        prompt: "Ejecuta `ls /etc /no-existe` y mira la salida. Después prueba `ls /etc /no-existe > ok.txt` y `ls /etc /no-existe 2> err.txt`. ¿Qué ves en pantalla en cada caso?",
        answer: "Sin redirección ves la lista de `/etc` y el error de `/no-existe`. Con `> ok.txt` la lista va al archivo y en pantalla queda solo el error. Con `2> err.txt` pasa al revés: ves la lista y el error queda en el archivo. Eso demuestra que son dos canales distintos.",
      },
      {
        type: "check",
        question: "Un cron ejecuta `./backup.sh > /var/log/backup.log` y cuando falla el log está vacío. ¿Qué cambio lo arregla?",
        options: [
          "`./backup.sh 2>&1 > /var/log/backup.log`",
          "`./backup.sh > /var/log/backup.log 2>&1`",
          "`./backup.sh >> /var/log/backup.log`",
        ],
        answer: 1,
        explanation: "Los errores salen por stderr, que no estaba redirigido. Con `> log 2>&1`, primero stdout va al log y después stderr se copia a ese mismo destino. En el orden inverso, stderr sigue yendo a la terminal (que en cron no existe).",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Mandar la salida a un archivo está bien, pero lo mejor es mandarla directo a otro programa. Eso es un pipe, la idea que hace a la terminal tan poderosa.",
      },
    ],
    keyTakeaways: [
      "Todo programa tiene stdin (0), stdout (1) y stderr (2); redirigir es cambiar a dónde apuntan.",
      "`>` pisa, `>>` agrega, `2>` redirige errores y `/dev/null` descarta.",
      "`> f 2>&1` manda las dos salidas al archivo; el orden inverso no.",
      "En tus scripts, los avisos y errores van a stderr con `>&2`.",
    ],
  },

  // ───────────────────────────── 10 ─────────────────────────────
  {
    slug: "bash-pipes-y-subshells",
    title: "Pipes: conectar comandos como piezas",
    summary: "Encadena comandos con |, guarda y muestra a la vez con tee y evita la trampa del subshell que hace desaparecer tus variables.",
    skillId: "bash",
    level: "principiante",
    minutes: 8,
    module: "Conectar comandos",
    objective: "armar un pipeline de varios comandos, usar `tee` para guardar y ver a la vez, y conservar variables leyendo con `done < <(cmd)`.",
    blocks: [
      {
        type: "p",
        text: "Te preguntan: «¿qué IPs hicieron más pedidos a la tienda ayer?». La respuesta está en un log de un millón de líneas. No hace falta escribir un programa: con cuatro comandos pequeños conectados entre sí la tienes en segundos.",
      },
      {
        type: "term",
        term: "Pipe (tubería)",
        definition: "el símbolo `|`, que conecta la salida estándar de un comando con la entrada estándar del siguiente, sin pasar por archivos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es una línea de producción. Cada estación hace una sola tarea y le pasa la pieza a la siguiente: una separa, otra ordena, otra cuenta. Todas trabajan a la vez: la primera no espera a terminar todo para pasar la primera pieza.",
      },
      { type: "h2", text: "Tu primer pipeline" },
      {
        type: "code",
        lang: "bash",
        code: sh`# Las 5 IPs con más pedidos en un log de nginx
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -n 5
#   1832 181.47.12.9
#    977 200.89.3.41
#    ...

ps aux | grep nginx         # procesos que mencionan nginx
history | tail -n 20        # tus últimos 20 comandos`,
      },
      {
        type: "diagram",
        caption: "Cada comando hace una sola cosa; el pipe pasa el texto de uno al siguiente.",
        layout: "flow",
        nodes: [
          { label: "awk", sub: "saca la IP de cada línea" },
          { label: "sort", sub: "pone las iguales juntas" },
          { label: "uniq -c", sub: "cuenta las repetidas", highlight: true },
          { label: "sort -rn", sub: "de mayor a menor" },
          { label: "head -n 5", sub: "solo las 5 primeras" },
        ],
      },
      {
        type: "check",
        question: "¿Por qué va `sort` antes de `uniq -c` en el pipeline?",
        options: [
          "Porque `uniq` solo cuenta líneas iguales que están una al lado de la otra.",
          "Porque `uniq` no funciona si el texto no está en orden alfabético estricto por razones de seguridad.",
          "No importa el orden: `uniq -c sort` da lo mismo.",
        ],
        answer: 0,
        explanation: "`uniq` compara cada línea con la anterior. Si la misma IP aparece dispersa, la contaría varias veces por separado. `sort` las agrupa primero.",
      },
      { type: "h2", text: "Ver y guardar a la vez" },
      {
        type: "code",
        lang: "bash",
        code: sh`./build.sh 2>&1 | tee build.log      # ves la salida y queda en el log
./build.sh |& tee build.log          # atajo de Bash para lo mismo

# Escribir un archivo de root (la solución de la lección anterior)
echo "vm.swappiness=10" | sudo tee /etc/sysctl.d/99-swap.conf > /dev/null`,
        caption: "`tee` copia su entrada a la pantalla y a un archivo. Con sudo, quien escribe es `tee`, que sí tiene permisos.",
      },
      {
        type: "p",
        text: "Ten en cuenta que el pipe solo transporta stdout. Si quieres que los errores también pasen al siguiente comando, agrega `2>&1` antes del `|`, o usa `|&`.",
      },
      { type: "h2", text: "La trampa del subshell" },
      {
        type: "term",
        term: "Subshell",
        definition: "una copia de tu shell que corre en un proceso aparte. Lo que cambie adentro (variables, carpeta actual) se pierde cuando termina.",
      },
      {
        type: "p",
        text: "Cada parte de un pipeline corre en su propio subshell. Por eso este código, que parece correcto, siempre imprime 0. `while read -r h` lee una línea por vuelta (lo verás a fondo en la lección de bucles): el bucle cuenta dentro de una copia, y la copia desaparece al terminar.",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`total=0
grep -v '^#' hosts.txt | while read -r h; do total=$((total + 1)); done
echo "$total"   # 0: el while corrió en un subshell

total=0
while read -r h; do total=$((total + 1)); done < <(grep -v '^#' hosts.txt)
echo "$total"   # el número correcto

diff <(sort a.txt) <(sort b.txt)   # comparar sin archivos temporales`,
        caption: "`<(cmd)` es sustitución de procesos: presenta la salida de un comando como si fuera un archivo.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Regla práctica: si un bucle `while` tiene que dejar algo en una variable, aliméntalo con `done < archivo` o `done < <(comando)`, nunca con `comando | while`.",
      },
      {
        type: "try",
        prompt: "Arma un pipeline que muestre las 3 shells más usadas en tu sistema. Pista: el séptimo campo de `/etc/passwd`, separado por `:`, es la shell de cada usuario. `cut -d: -f7` saca ese campo.",
        answer: "`cut -d: -f7 /etc/passwd | sort | uniq -c | sort -rn | head -n 3`. Es el mismo patrón del log: extraer, ordenar, contar, ordenar por cantidad y quedarte con las primeras.",
      },
      {
        type: "check",
        question: "Tu script hace `find . -name '*.log' | while read -r f; do n=$((n+1)); done` y después imprime `$n`, que siempre está vacío. ¿Qué cambio lo arregla?",
        options: [
          "Declarar `n` con `export` antes del bucle para que el subshell la comparta.",
          "Escribir el bucle como `while ...; done < <(find . -name '*.log')`.",
          "Agregar `2>&1` antes del pipe para que `while` reciba todos los nombres.",
        ],
        answer: 1,
        explanation: "Con el pipe, el `while` corre en un subshell y sus cambios se pierden. Con `< <(...)` el bucle corre en tu shell. `export` no ayuda: las copias nunca devuelven valores al padre.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "A veces lo que quieres pasarle a un comando no es la salida de otro, sino un bloque de texto que escribes tú: un archivo de configuración, un correo, un SQL. Para eso están los here-docs.",
      },
    ],
    keyTakeaways: [
      "`a | b` conecta stdout de `a` con stdin de `b`; los dos corren a la vez.",
      "Patrón clásico de análisis: extraer, `sort`, `uniq -c`, `sort -rn`, `head`.",
      "`tee` guarda y muestra a la vez; `sudo tee` escribe archivos protegidos.",
      "Cada parte de un pipe es un subshell: usa `done < <(cmd)` para conservar variables.",
    ],
  },

  // ───────────────────────────── 11 ─────────────────────────────
  {
    slug: "bash-here-docs-y-descriptores",
    title: "Here-docs, here-strings y descriptores propios",
    summary: "Escribe bloques de texto como entrada de un comando, genera archivos de configuración y registra todo lo que hace tu script en un log.",
    skillId: "bash",
    level: "intermedio",
    minutes: 7,
    module: "Conectar comandos",
    objective: "generar un archivo de configuración con un here-doc, pasar un texto corto con `<<<` y mandar toda la salida de un script a un log con `exec`.",
    blocks: [
      {
        type: "p",
        text: "Tu script de instalación tiene que crear un `config.env` con cinco líneas que dependen del entorno. Encadenar cinco `echo ... >>` es feo y fácil de romper. Lo que quieres es escribir el archivo tal como se va a ver, con huecos para las variables.",
      },
      {
        type: "term",
        term: "Here-doc",
        definition: "un bloque de texto escrito dentro del script que se entrega como entrada (stdin) a un comando. Empieza con `<<FIN` y termina en una línea que dice solo `FIN`; por costumbre se usa la palabra `EOF` («fin del archivo»).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como dictarle una carta a alguien: en vez de darle un archivo, le dices «escribe esto hasta que diga FIN». Si la palabra final va entre comillas, es un dictado literal: no rellena ningún dato, copia letra por letra.",
      },
      { type: "h2", text: "Generar archivos con here-docs" },
      {
        type: "code",
        lang: "bash",
        code: sh`entorno="staging"
cat > config.env <<EOF
APP_ENV=$entorno
GENERADO=$(date -u +%FT%TZ)
EOF

cat > instalar.sh <<'EOF'
echo "Esto no se expande: $HOME"
EOF`,
        caption: "Sin comillas en `EOF` se reemplazan variables y `$(...)`; con `'EOF'` todo queda literal.",
      },
      {
        type: "p",
        text: "El primer bloque crea un `config.env` con el entorno y la fecha ya reemplazados. El segundo escribe otro script tal cual, con `$HOME` sin tocar, porque ese valor tiene que resolverse cuando se ejecute el script nuevo, no ahora.",
      },
      {
        type: "check",
        question: "Estás generando un script para otro servidor y necesitas que `$USER` quede escrito tal cual, para que se resuelva allá. ¿Qué delimitador usas?",
        options: [
          "`<<EOF`",
          "`<<'EOF'`",
          "`<<-EOF`",
        ],
        answer: 1,
        explanation: "Con el delimitador entre comillas, el here-doc es literal. `<<EOF` reemplazaría `$USER` por tu usuario actual. `<<-` solo cambia cómo se tratan los tabuladores iniciales.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Con `<<-EOF` Bash quita los tabuladores (no espacios) al inicio de cada línea. Sirve para indentar el here-doc dentro de una función sin que esa sangría termine en el archivo.",
      },
      { type: "h2", text: "Here-strings: un texto corto como entrada" },
      {
        type: "code",
        lang: "bash",
        code: sh`correo="ana@tienda.com"
IFS=@ read -r usuario dominio <<< "$correo"
echo "$usuario en $dominio"         # ana en tienda.com

grep -c ERROR <<< "$salida_del_test"   # contar sin crear archivos`,
        caption: "`<<<` entrega una sola cadena como stdin. `read` guarda lo que recibe en variables, y `IFS=@` le indica que corte en la arroba.",
      },
      { type: "h2", text: "Descriptores propios y logs" },
      {
        type: "term",
        term: "Descriptor de archivo",
        definition: "el número con que un programa identifica cada canal abierto: 0, 1 y 2 vienen de fábrica, y puedes abrir otros (3, 4…) apuntando a archivos.",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`exec 3>> deploy.log            # abre el canal 3 hacia el log
echo "inicio $(date -u +%T)" >&3
echo "fin" >&3
exec 3>&-                      # cierra el canal 3

# Al inicio de un script: todo lo que siga va a pantalla Y al log
exec > >(tee -a /var/log/backup.log) 2>&1`,
      },
      {
        type: "p",
        text: "`exec` con solo redirecciones no ejecuta nada: cambia los canales de la shell actual a partir de esa línea. La última línea es muy usada en producción: con una sola instrucción, cada mensaje posterior queda registrado sin tocar el resto del script.",
      },
      {
        type: "try",
        prompt: "Escribe un here-doc que genere un archivo `saludo.txt` con dos líneas: «Hola, <tu usuario>» y «Carpeta: <carpeta actual>». Usa las variables `$USER` y `$PWD`.",
        answer: "`cat > saludo.txt <<EOF` seguido de las líneas `Hola, $USER` y `Carpeta: $PWD` y una última línea con `EOF`. Como el delimitador no lleva comillas, las variables se reemplazan. Revisa el resultado con `cat saludo.txt`.",
      },
      {
        type: "check",
        question: "Quieres que un script largo deje registro de todo lo que imprime, errores incluidos, sin agregar `>> log` en cada línea. ¿Qué haces?",
        options: [
          "Agregas `exec > >(tee -a script.log) 2>&1` al principio.",
          "Agregas `echo > script.log` al principio para crear el archivo de registro.",
          "Lo ejecutas siempre con `bash -x`, que guarda cada línea en un log.",
        ],
        answer: 0,
        explanation: "`exec` redirige los canales de todo el resto del script, y `tee -a` agrega al log mientras sigue mostrando en pantalla. `echo > log` solo vacía el archivo y `bash -x` muestra comandos, no los guarda.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya mueves datos entre comandos. Ahora tu script tiene que tomar decisiones: ¿el comando anterior funcionó o falló? Todo empieza por un número que cada comando deja al terminar.",
      },
    ],
    keyTakeaways: [
      "Un here-doc (`<<EOF`) entrega un bloque de texto como stdin; con `<<'EOF'` es literal.",
      "`<<<` entrega una sola cadena como entrada, sin archivos temporales.",
      "`exec 3>> log` abre un canal propio; `exec 3>&-` lo cierra.",
      "`exec > >(tee -a log) 2>&1` registra todo lo que imprime el script desde esa línea.",
    ],
  },

  // ───────────────────────────── 12 ─────────────────────────────
  {
    slug: "bash-codigos-de-salida",
    title: "Códigos de salida: cómo sabe Bash si algo falló",
    summary: "Lee el código de salida de cada comando, encadena pasos con && y ||, e interpreta números como 1, 2, 127, 130 y 137.",
    skillId: "bash",
    level: "intermedio",
    minutes: 7,
    module: "Decidir y repetir",
    objective: "leer el código de salida de un comando, encadenar pasos que dependen del anterior con `&&` y `||`, e interpretar los códigos más comunes.",
    blocks: [
      {
        type: "p",
        text: "Un script hace `cd /srv/app` y después `rm -rf *`. Un día la carpeta no existe, el `cd` falla… y Bash sigue tranquilo con la línea siguiente, borrando todo en la carpeta donde estaba. Por defecto, Bash no se detiene ante un error. Tienes que preguntarle a cada comando cómo le fue.",
      },
      {
        type: "term",
        term: "Código de salida",
        definition: "el número entre 0 y 255 que deja cada comando al terminar. 0 significa éxito; cualquier otro número, algún tipo de fallo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el semáforo de un examen médico: verde (0) es «todo bien», y cualquier otro color es «algo pasó», con un número que dice qué. Ojo con la intuición: en Bash el 0 es el bueno, al revés que en muchos lenguajes donde 0 es falso.",
      },
      { type: "h2", text: "Leer y encadenar" },
      {
        type: "code",
        lang: "bash",
        code: sh`grep -q "^ana:" /etc/passwd
echo $?        # 0 si encontró, 1 si no, 2 si hubo un error

mkdir -p build && cd build && cmake ..   # cada paso solo si el anterior salió bien
cd /srv/app || exit 1                   # si cd falla, salir
ping -c1 -W1 db.interna || echo "db inaccesible" >&2
! grep -q TODO main.go                  # ! invierte el resultado`,
        caption: "`$?` guarda el código del último comando. Léelo enseguida: el siguiente comando lo pisa.",
      },
      {
        type: "list",
        items: [
          "`a && b`: ejecuta `b` solo si `a` salió bien (código 0).",
          "`a || b`: ejecuta `b` solo si `a` falló.",
          "`if comando; then ... fi`: decide según el código, sin mirar `$?` a mano.",
        ],
      },
      {
        type: "check",
        question: "¿Cómo reescribes `cd /srv/app; rm -rf ./*` para que nunca borre en la carpeta equivocada?",
        options: [
          "`cd /srv/app || rm -rf ./*`",
          "`cd /srv/app && rm -rf ./*`",
          "`rm -rf ./* && cd /srv/app`",
        ],
        answer: 1,
        explanation: "Con `&&`, `rm` solo corre si el `cd` salió bien. Con `||` correría justo cuando el `cd` falló, que es el caso peligroso.",
      },
      { type: "h2", text: "Qué significa cada número" },
      {
        type: "compare",
        caption: "Códigos que vas a ver seguido en logs y en CI",
        columns: ["Significado", "Ejemplo"],
        rows: [
          { label: "0", values: ["Éxito", "Todo salió bien"] },
          { label: "1", values: ["Error general", "`grep` sin coincidencias, un test que falló"] },
          { label: "2", values: ["Uso incorrecto", "Opción inválida o faltan argumentos"] },
          { label: "126 / 127", values: ["No ejecutable / no encontrado", "Falta `chmod +x` / falta instalar algo"] },
          { label: "128 + N", values: ["Terminado por la señal N", "130 = Ctrl+C; 137 = SIGKILL (a menudo falta de memoria)"] },
        ],
      },
      {
        type: "p",
        text: "El código 137 es famoso en contenedores: suele significar que el sistema mató tu proceso por usar demasiada memoria, o que Docker lo forzó al detenerlo. Las señales las verás en detalle más adelante.",
      },
      { type: "h2", text: "Que tu script hable con el mismo idioma" },
      {
        type: "code",
        lang: "bash",
        code: sh`if curl -fsS "$URL" -o respuesta.json; then
  echo "descargado"
else
  rc=$?                                  # guarda el código antes de que se pierda
  echo "curl falló con código $rc" >&2
  exit "$rc"                             # quien te llamó también se entera
fi`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "No todo código distinto de 0 es un desastre. `grep` devuelve 1 cuando no encuentra nada, y `diff` devuelve 1 cuando los archivos son distintos. Lee qué significa cada código en el manual del comando antes de tratarlo como error.",
      },
      {
        type: "try",
        prompt: "Ejecuta `ls /no-existe; echo $?` y después `comando-inventado; echo $?`. ¿Qué códigos obtienes y qué te dicen?",
        answer: "`ls` sobre algo que no existe devuelve 2 en GNU/Linux (1 o 2 según el sistema): un error del propio programa. `comando-inventado` devuelve 127: la shell no encontró ningún programa con ese nombre.",
      },
      {
        type: "check",
        question: "Un job de CI muere con `exit code 137` mientras compila un proyecto grande. ¿Qué es lo primero que revisas?",
        options: [
          "Si hay un error de sintaxis en el script que corta la compilación.",
          "Si el proceso se quedó sin memoria y el sistema lo mató.",
          "Si falta darle permiso de ejecución al script.",
        ],
        answer: 1,
        explanation: "137 es 128 + 9: el proceso recibió SIGKILL, muy a menudo del sistema por falta de memoria. Un error de sintaxis daría 2 y un permiso faltante, 126.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes que `if` mira el código de salida de un comando. En la próxima lección vas a escribir condiciones de verdad: comparar textos y números, revisar si un archivo existe y elegir entre varios casos.",
      },
    ],
    keyTakeaways: [
      "Cada comando deja un código: 0 es éxito y cualquier otro número es un fallo.",
      "`$?` es el código del último comando; `&&` sigue si salió bien y `||` si falló.",
      "Códigos útiles: 1 error, 2 mal uso, 127 no encontrado, 128+N señal (130 Ctrl+C, 137 SIGKILL).",
      "Algunos comandos devuelven 1 sin que sea un error, como `grep` sin coincidencias.",
    ],
  },

  // ───────────────────────────── 13 ─────────────────────────────
  {
    slug: "bash-condiciones-con-corchetes-y-case",
    title: "Condiciones: [[ ]], expresiones regulares y case",
    summary: "Compara textos, revisa archivos, valida formatos con =~ y elige entre varias opciones con case, entendiendo qué es realmente un if en Bash.",
    skillId: "bash",
    level: "intermedio",
    minutes: 9,
    module: "Decidir y repetir",
    objective: "escribir condiciones con `[[ ]]` para textos y archivos, validar un formato con `=~` y elegir entre varios casos con `case`.",
    blocks: [
      {
        type: "p",
        text: "Tu script recibe un archivo. Antes de procesarlo tiene que revisar: ¿me pasaron algo?, ¿existe?, ¿está comprimido? Y si le pasan un número de versión, ¿tiene el formato correcto? Cada pregunta es una condición.",
      },
      { type: "h2", text: "if ejecuta un comando" },
      {
        type: "p",
        text: "En Bash, `if` no evalúa una expresión: **ejecuta un comando** y mira su código de salida. Si es 0, entra al `then`. Por eso `if grep -q error log.txt` funciona sin corchetes. Y `[[ ... ]]` es simplemente un comando especial que compara cosas y devuelve 0 o 1.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en `if` como un portero que no razona: le pregunta a alguien (el comando) «¿salió bien?» y abre la puerta si la respuesta es sí. `[[ ]]` es el empleado especializado en responder preguntas sobre textos, números y archivos.",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`archivo="\${1:-}"
if [[ -z $archivo ]]; then
  echo "uso: $0 <archivo>" >&2; exit 2
elif [[ ! -f $archivo ]]; then
  echo "no existe: $archivo" >&2; exit 1
elif [[ $archivo == *.gz ]]; then
  zcat -- "$archivo" | wc -l
else
  wc -l < "$archivo"
fi`,
        caption: "Los espacios dentro de los corchetes son obligatorios: `[[-z $x]]` es un error.",
      },
      {
        type: "list",
        items: [
          "Texto: `-z` vacío, `-n` no vacío, `==` y `!=`. A la derecha de `==` puedes usar comodines: `== *.gz`.",
          "Archivos: `-e` existe, `-f` es archivo, `-d` es carpeta, `-r`/`-w`/`-x` permisos, `-s` no está vacío.",
          "Combinar: `&&`, `||` y `!` dentro de `[[ ]]`.",
        ],
      },
      {
        type: "check",
        question: "Quieres saber si la carpeta `logs` existe antes de entrar. ¿Qué condición usas?",
        options: [
          "`[[ -f logs ]]`",
          "`[[ -d logs ]]`",
          "`[[ -z logs ]]`",
        ],
        answer: 1,
        explanation: "`-d` es verdadero si existe y es una carpeta. `-f` es para archivos comunes, y `-z` pregunta si un texto está vacío (el texto «logs» nunca lo está).",
      },
      {
        type: "compare",
        caption: "Dos formas de escribir condiciones",
        columns: ["`[[ ]]`", "`[ ]`"],
        rows: [
          { label: "Qué es", values: ["Palabra especial de Bash", "Un comando clásico (también existe como `/usr/bin/[`)"] },
          { label: "Variables sin comillas", values: ["No se parten en espacios", "Se parten: hay que entrecomillar siempre"] },
          { label: "Comodines y regex", values: ["Sí: `==` con `*` y `=~`", "No"] },
          { label: "Cuándo usarla", values: ["En scripts de Bash", "Solo en scripts para `sh`"] },
        ],
      },
      { type: "h2", text: "Validar formatos con =~" },
      {
        type: "term",
        term: "Expresión regular (regex)",
        definition: "un patrón que describe la forma de un texto: `^[0-9]+$` significa «de principio a fin, uno o más dígitos».",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`version="v2.14.3"
re='^v([0-9]+)\.([0-9]+)\.([0-9]+)$'
if [[ $version =~ $re ]]; then
  echo "mayor=\${BASH_REMATCH[1]} menor=\${BASH_REMATCH[2]}"
else
  echo "formato inválido: $version" >&2
fi`,
        caption: "Cada paréntesis captura una parte; Bash las deja en el array `BASH_REMATCH`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No pongas la regex entre comillas a la derecha de `=~`: `[[ $x =~ \"^v[0-9]\" ]]` la convierte en texto literal y nunca coincide. Guárdala en una variable con comillas simples y úsala sin comillas: `[[ $x =~ $re ]]`.",
      },
      { type: "h2", text: "case: elegir entre varias opciones" },
      {
        type: "code",
        lang: "bash",
        code: sh`case "\${1:-}" in
  start|up)   echo "iniciando" ;;
  stop)       echo "deteniendo" ;;
  *.tar.gz)   tar -xzf "$1" ;;
  -h|--help)  echo "uso: $0 start|stop"; exit 0 ;;
  "")         echo "falta el comando" >&2; exit 2 ;;
  *)          echo "comando desconocido: $1" >&2; exit 2 ;;
esac`,
        caption: "Cada opción termina con `;;`. El `*)` del final atrapa todo lo demás.",
      },
      {
        type: "try",
        prompt: "Escribe la regex para validar un código postal argentino nuevo, como `C1425ABC`: una letra, cuatro dígitos y tres letras, todas mayúsculas.",
        answer: "`re='^[A-Z][0-9]{4}[A-Z]{3}$'` y luego `[[ $cp =~ $re ]]`. `^` y `$` obligan a que el texto entero cumpla el patrón; sin ellos, `xxC1425ABCxx` también pasaría.",
      },
      {
        type: "check",
        question: "Tu script recibe un puerto y debe aceptar solo números. Alguien escribió `[[ $puerto =~ [0-9]+ ]]`. ¿Qué problema tiene?",
        options: [
          "Ninguno: `[0-9]+` obliga a que el texto completo sean dígitos, así que solo acepta números.",
          "Acepta textos como `80abc`: basta con que haya un dígito en alguna parte. Faltan `^` y `$`.",
          "No funciona porque `=~` solo existe dentro de `[ ]`, no en `[[ ]]`, y siempre da falso.",
        ],
        answer: 1,
        explanation: "Sin anclas, la regex busca el patrón en cualquier parte del texto. `^[0-9]+$` exige que todo, de principio a fin, sean dígitos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Decidir una vez no alcanza: casi siempre tienes que repetir lo mismo para cada archivo, cada servidor o cada línea de un archivo. En la próxima lección: bucles y aritmética.",
      },
    ],
    keyTakeaways: [
      "`if` ejecuta un comando y entra si su código es 0; `[[ ]]` es un comando que compara.",
      "Usa `[[ ]]` en Bash: `-z`, `-n`, `==` con comodines, `-f`, `-d` y compañía.",
      "Valida formatos con `[[ $x =~ $re ]]`, la regex en una variable y con `^` y `$`.",
      "`case` elige entre varios patrones; el `*)` final atrapa lo inesperado.",
    ],
  },

  // ───────────────────────────── 14 ─────────────────────────────
  {
    slug: "bash-bucles-y-leer-archivos",
    title: "Bucles, aritmética y leer archivos línea por línea",
    summary: "Repite tareas con for y while, cuenta con (( )), reintenta con espera creciente y lee archivos línea por línea sin perder espacios.",
    skillId: "bash",
    level: "intermedio",
    minutes: 9,
    module: "Decidir y repetir",
    objective: "recorrer archivos y rangos con `for`, reintentar con `while` y `(( ))`, y leer un archivo línea por línea con `while IFS= read -r`.",
    blocks: [
      {
        type: "p",
        text: "Tienes una lista de 40 servidores en un archivo y necesitas revisar cuáles responden. También tienes que esperar a que una API arranque antes de correr los tests, reintentando unas cuantas veces. Las dos tareas son repeticiones: bucles.",
      },
      {
        type: "term",
        term: "Bucle",
        definition: "un bloque de código que se repite: una vez por cada elemento de una lista (`for`) o mientras una condición se cumpla (`while`).",
      },
      { type: "h2", text: "for: una vez por elemento" },
      {
        type: "code",
        lang: "bash",
        code: sh`for f in logs/*.log; do         # cada archivo, con espacios incluidos
  [[ -e $f ]] || continue        # por si no hubo coincidencias
  gzip -- "$f"
done

for env in dev staging prod; do echo "desplegando en $env"; done
for i in {1..5}; do echo "intento $i"; done
for (( i = 0; i < 3; i++ )); do echo "$i"; done   # estilo C`,
        caption: "`continue` salta a la siguiente vuelta; `break` sale del bucle.",
      },
      { type: "h2", text: "Aritmética con (( ))" },
      {
        type: "p",
        text: "Dentro de `(( ))` puedes hacer cuentas y comparaciones con enteros sin poner `$` a las variables: `(( intentos < 5 ))`. Funciona como condición: devuelve 0 si el resultado es verdadero. Con `$(( ))` obtienes el número como valor.",
      },
      {
        type: "code",
        lang: "bash",
        code: sh`intentos=0
until curl -fsS http://localhost:8080/health > /dev/null; do
  (( intentos += 1 ))
  if (( intentos >= 5 )); then
    echo "el servicio no arrancó" >&2; exit 1
  fi
  sleep $(( 2 ** intentos ))   # espera 2, 4, 8, 16 segundos
done
echo "listo tras $intentos reintentos"`,
        caption: "`until` repite mientras el comando falle: lo contrario de `while`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como llamar a alguien que no atiende: la primera vez esperas un poco, la segunda un poco más, y a la quinta dejas de insistir. Esperar cada vez más (espera exponencial) evita saturar un servicio que justo está arrancando.",
      },
      {
        type: "check",
        question: "Un script hace `for s in $(cat servidores.txt)` y uno de los renglones es `db principal`. ¿Qué pasa?",
        options: [
          "El bucle recibe `db principal` como un solo elemento, porque cada renglón es una vuelta.",
          "El bucle recibe `db` y `principal` por separado, porque la salida se parte en espacios.",
          "Bash da un error de sintaxis porque el renglón tiene un espacio sin comillas.",
        ],
        answer: 1,
        explanation: "`$(cat ...)` sin comillas se parte en cada espacio y salto de línea. Para recorrer líneas de un archivo hay un patrón específico, que ves a continuación.",
      },
      { type: "h2", text: "Leer un archivo línea por línea" },
      {
        type: "code",
        lang: "bash",
        code: sh`while IFS= read -r linea || [[ -n $linea ]]; do
  [[ -z $linea || $linea == \#* ]] && continue   # vacías y comentarios
  printf 'revisando: %s\n' "$linea"
done < servidores.txt

while IFS=: read -r usuario _ uid _ _ home _; do  # campos separados por :
  (( uid >= 1000 )) && echo "$usuario vive en $home"
done < /etc/passwd`,
      },
      {
        type: "list",
        items: [
          "`IFS=` evita que `read` borre los espacios del principio y del final.",
          "`-r` evita que las barras invertidas `\\` se interpreten como escapes.",
          "`|| [[ -n $linea ]]` procesa la última línea aunque el archivo no termine con salto de línea.",
          "Con `IFS=:` y varias variables, `read` corta cada línea en campos; `_` descarta los que no usas.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si dentro del bucle usas un comando que lee de stdin, como `ssh`, se «come» el resto del archivo y el bucle termina tras la primera vuelta. Usa `ssh -n` o redirige ese comando con `< /dev/null`.",
      },
      {
        type: "try",
        prompt: "Escribe un bucle que lea `nombres.txt` y, por cada línea no vacía, imprima `Hola, <nombre>!`, respetando espacios dobles y barras invertidas.",
        answer: "`while IFS= read -r n || [[ -n $n ]]; do [[ -z $n ]] && continue; printf 'Hola, %s!\\n' \"$n\"; done < nombres.txt`. Usa `printf '%s'` en vez de `echo`: así ningún contenido del nombre se interpreta.",
      },
      {
        type: "check",
        question: "Tu bucle `while read linea` cambia `C:\\temp` por `C:temp` y recorta la sangría de un YAML. ¿Qué le falta?",
        options: [
          "Poner `linea` entre comillas en el `read`.",
          "`IFS=` delante de `read` y la opción `-r`.",
          "Cambiarlo por `for linea in $(cat archivo)`.",
        ],
        answer: 1,
        explanation: "`-r` conserva las barras invertidas e `IFS=` conserva los espacios del principio y del final. El `for` con `$(cat)` lo empeoraría: partiría cada línea en palabras.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu script ya decide y repite. Cuando crece, todo junto se vuelve difícil de leer. En la próxima lección vas a ordenarlo en funciones, que en Bash funcionan como pequeños comandos.",
      },
    ],
    keyTakeaways: [
      "`for x in lista` recorre elementos; para archivos usa comodines, nunca `$(ls)` ni `$(cat)`.",
      "`(( ))` compara y hace cuentas con enteros; `until` repite mientras un comando falle.",
      "Lee archivos con `while IFS= read -r linea || [[ -n $linea ]]; do ...; done < archivo`.",
      "Cuidado con comandos que leen stdin dentro del bucle, como `ssh`.",
    ],
    practice: ["bash-saludar-cada-linea", "bash-validar-ipv4"],
  },

  // ───────────────────────────── 15 ─────────────────────────────
  {
    slug: "bash-funciones",
    title: "Funciones: pequeños comandos dentro de tu script",
    summary: "Organiza tu script en funciones con variables locales, reenvía argumentos con \"$@\", devuelve datos por stdout y comparte utilidades con source.",
    skillId: "bash",
    level: "intermedio",
    minutes: 9,
    module: "Decidir y repetir",
    objective: "escribir funciones con variables `local`, reenviar argumentos con `\"$@\"` y devolver datos por stdout en lugar de con `return`.",
    blocks: [
      {
        type: "p",
        text: "Tu script de deploy ya tiene 200 líneas. El mismo bloque de «imprimir la hora y un mensaje» aparece en doce lugares, y cuando quieres cambiar el formato, te olvidas de uno. Las funciones te dejan escribir eso una vez, ponerle nombre y llamarlo donde quieras.",
      },
      {
        type: "term",
        term: "Función",
        definition: "un bloque de comandos con nombre que puedes llamar como si fuera un comando más, pasándole argumentos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En Bash, una función no es como en otros lenguajes, donde «devuelve un valor». Se parece más a un mini programa: recibe argumentos, imprime cosas y termina con un código de éxito o fallo. Si la piensas así, casi todo lo raro de las funciones de Bash deja de serlo.",
      },
      { type: "h2", text: "Definir y llamar" },
      {
        type: "code",
        lang: "bash",
        code: sh`log() {
  printf '%s [%s] %s\n' "$(date +%T)" "$1" "\${*:2}" >&2
}

respaldar() {
  local origen="$1" destino="$2"     # local: solo existe dentro
  log INFO "respaldando $origen"
  tar -czf "$destino/backup-$(date +%F).tar.gz" -C "$origen" .
}

respaldar /var/www /backups`,
        caption: "Se llama sin paréntesis, como cualquier comando: `respaldar a b`.",
      },
      {
        type: "list",
        items: [
          "Dentro de la función, `$1`, `$2`… son sus argumentos y `$#` cuántos recibió.",
          "`${*:2}` son todos los argumentos desde el segundo, unidos en un texto.",
          "Declara las variables con `local`. Sin eso son globales y pueden pisar las de quien llama.",
        ],
      },
      {
        type: "check",
        question: "Una función usa `i` en un bucle sin `local`, y el bucle principal del script, que también usa `i`, empieza a saltarse vueltas. ¿Qué pasó?",
        options: [
          "Bash tiene un error conocido con los bucles anidados cuando están en funciones distintas.",
          "Sin `local`, la `i` de la función es la misma variable global y pisa la del bucle.",
          "Las funciones no pueden contener bucles, y Bash ejecuta solo parte del bucle de la función.",
        ],
        answer: 1,
        explanation: "En Bash las variables son globales por defecto, también dentro de funciones. `local i` crea una copia que solo existe mientras corre la función.",
      },
      { type: "h2", text: "Reenviar argumentos: \"$@\"" },
      {
        type: "code",
        lang: "bash",
        code: sh`mostrar() { printf '<%s>\n' "$@"; }
envoltorio() {
  mostrar "$@"   # <uno> <dos tres>   ← correcto: tal cual llegaron
  mostrar $@     # <uno> <dos> <tres> ← se parten en espacios
  mostrar "$*"   # <uno dos tres>     ← todo en un solo argumento
}
envoltorio uno "dos tres"`,
        caption: "`\"$@\"` es a los argumentos lo que `\"${arr[@]}\"` es a los arrays.",
      },
      { type: "h2", text: "Devolver datos" },
      {
        type: "compare",
        caption: "Cómo sale información de una función",
        columns: ["Para qué sirve", "Ejemplo"],
        rows: [
          { label: "`return N`", values: ["Solo éxito o fallo (0–255)", "`return 1` si falta un archivo"] },
          { label: "Imprimir en stdout", values: ["Devolver datos", "`v=$(version_actual)`"] },
          { label: "Imprimir en stderr", values: ["Logs y avisos que no deben capturarse", "`log INFO \"...\"`"] },
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: sh`es_entero() { [[ $1 =~ ^-?[0-9]+$ ]]; }   # el código del [[ ]] es el resultado
version_actual() { git describe --tags --abbrev=0; }

if es_entero "$puerto"; then echo "ok"; fi
v="$(version_actual)"

# Para usar utilidades compartidas entre scripts:
source "$(dirname "\${BASH_SOURCE[0]}")/lib/log.sh"`,
      },
      {
        type: "p",
        text: "`source` ejecuta otro archivo dentro de tu shell, así sus funciones quedan disponibles. La ruta se arma desde la carpeta del propio script (`BASH_SOURCE`), no desde donde estés parado, para que funcione lo ejecutes desde donde lo ejecutes.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `return` para devolver un texto o un número grande. `return 300` no funciona (el máximo es 255) y `return \"hola\"` da error. Los datos se imprimen; `return` es solo para decir si salió bien.",
      },
      {
        type: "check",
        question: "La función `contar_errores` imprime un número y además un aviso «leyendo log...». Al hacer `n=$(contar_errores)`, `n` queda con el aviso pegado al número. ¿Cómo lo arreglas?",
        options: [
          "Mandando el aviso a stderr con `>&2`, para que `$(...)` capture solo el número.",
          "Devolviendo el número con `return` en vez de imprimirlo, y dejando el aviso con `echo`.",
          "Quitando las comillas de `$(contar_errores)` para que Bash separe el aviso del número.",
        ],
        answer: 0,
        explanation: "`$(...)` captura solo stdout. Los avisos van a stderr y siguen viéndose en pantalla. `return` no sirve para datos y las comillas no cambian qué se captura.",
      },
      {
        type: "try",
        prompt: "Escribe una función `extension` que reciba un nombre de archivo y devuelva su extensión, de modo que `e=$(extension foto.jpg)` deje `jpg` en `e`. Pista: la lección de expansión de parámetros.",
        answer: "`extension() { local f=\"$1\"; printf '%s\\n' \"${f##*.}\"; }`. La función imprime el resultado en stdout y quien la llama lo captura con `$(...)`. `local` evita pisar una variable `f` del resto del script.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu script ya tiene buena forma. Falta lo más importante para usarlo en serio: que se detenga solo ante el primer error, sin que tengas que poner `|| exit` en cada línea. Eso es el modo estricto.",
      },
    ],
    keyTakeaways: [
      "Las funciones son mini comandos: argumentos posicionales, salida por stdout y un código de salida.",
      "Declara las variables con `local` y reenvía argumentos con `\"$@\"`.",
      "`return` es solo para éxito o fallo; los datos se imprimen y se capturan con `$(...)`.",
      "`source` carga funciones de otro archivo; arma la ruta con `BASH_SOURCE`.",
    ],
  },

  // ───────────────────────────── 16 ─────────────────────────────
  {
    slug: "bash-modo-estricto",
    title: "Modo estricto: set -euo pipefail y sus trampas",
    summary: "Haz que tu script se detenga ante el primer error, una variable inexistente o un pipe roto, y conoce los casos donde set -e no te protege.",
    skillId: "bash",
    level: "intermedio",
    minutes: 9,
    module: "Scripts de verdad",
    objective: "activar `set -euo pipefail`, explicar qué hace cada opción y reconocer los casos en que `set -e` no detiene el script.",
    blocks: [
      {
        type: "p",
        text: "En la lección de códigos de salida viste que Bash sigue de largo después de un error. Poner `|| exit 1` en cada línea funciona, pero en un script de 100 líneas te vas a olvidar de alguna. Lo que quieres es que el script se detenga solo ante el primer problema.",
      },
      {
        type: "term",
        term: "Modo estricto",
        definition: "la línea `set -euo pipefail` al inicio de un script, que activa tres opciones para que Bash falle pronto en lugar de seguir con datos rotos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el disyuntor de tu casa: cuando algo anda mal, corta la luz antes de que se queme un equipo. No arregla el problema, pero evita que empeore. Y como el disyuntor, tiene casos en los que no salta: conviene conocerlos.",
      },
      { type: "h2", text: "Las tres opciones" },
      {
        type: "list",
        items: [
          "**`-e`**: si un comando falla, el script termina ahí.",
          "**`-u`**: usar una variable que no existe es un error. Atrapa erratas como `$NOMBER`.",
          "**`-o pipefail`**: un pipeline falla si falla cualquiera de sus partes, no solo la última.",
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: sh`#!/usr/bin/env bash
set -euo pipefail

dir="\${1:?uso: limpiar.sh <directorio>}"
cd -- "$dir"              # si falla, el script termina aquí y no borra nada
rm -rf -- ./tmp/*

nivel="\${2:-info}"        # con -u, los opcionales necesitan un valor por defecto
curl -fsS "$URL" | jq .   # con pipefail, si curl falla, el pipeline falla`,
      },
      {
        type: "check",
        question: "Sin `pipefail`, ¿qué código de salida tiene `curl -fsS https://caido.example | jq .` si `curl` falla?",
        options: [
          "El de `curl`: si un comando del pipeline falla, todo el pipeline devuelve ese error.",
          "El de `jq`, que con entrada vacía suele terminar bien: el fallo de `curl` no se ve.",
          "Siempre 1, porque Bash marca como fallido cualquier pipeline que tenga un error.",
        ],
        answer: 1,
        explanation: "Sin `pipefail`, el código de un pipeline es el del último comando. Con `pipefail`, el pipeline falla si falló cualquiera de sus partes.",
      },
      { type: "h2", text: "Donde set -e no te protege" },
      {
        type: "p",
        text: "`set -e` tiene excepciones a propósito: si las condiciones de un `if` detuvieran el script, no podrías preguntar nada. El problema es que esas excepciones a veces esconden fallos reales.",
      },
      {
        type: "compare",
        caption: "Casos donde un fallo NO detiene el script con `set -e`",
        columns: ["Por qué", "Qué hacer"],
        rows: [
          { label: "Condición de `if`, `while`, `until`", values: ["Es una pregunta, no un error", "Esperado: así se decide"] },
          { label: "`a && b`, `a || b` (salvo el último)", values: ["Tú ya manejaste el resultado", "Úsalo a conciencia"] },
          { label: "Función llamada dentro de un `if`", values: ["`-e` se apaga en todo su cuerpo", "Revisa los errores adentro a mano"] },
          { label: "`local x=$(cmd)`", values: ["Cuenta el código de `local`, que siempre sale bien", "Declara y asigna en dos líneas"] },
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: sh`obtener_token() {
  local token                                   # 1) declarar
  token="$(vault read -field=token secret/app)" # 2) asignar: si falla, -e actúa
  printf '%s' "$token"
}

if grep -q "^$usuario:" /etc/passwd; then echo "existe"; fi   # no aborta
cantidad="$(grep -c ERROR app.log || true)"     # 0 coincidencias no es un error`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "`grep` devuelve 1 cuando no encuentra nada. Con `set -e` y `pipefail`, un `grep` sin resultados aborta el script aunque no sea un error. Decide explícitamente: ponlo en un `if` o agrega `|| true` cuando cero resultados sea normal.",
      },
      { type: "h2", text: "Mensajes claros cuando algo falla" },
      {
        type: "code",
        lang: "bash",
        code: sh`set -Eeuo pipefail
trap 'echo "error en línea $LINENO: $BASH_COMMAND" >&2' ERR

die() { printf 'error: %s\n' "$*" >&2; exit 1; }
[[ -f config.yaml ]] || die "no existe config.yaml en $PWD"`,
        caption: "`trap ... ERR` avisa qué línea falló; `-E` hace que también aplique dentro de funciones.",
      },
      {
        type: "try",
        prompt: "Crea un script con `set -euo pipefail` que haga `echo \"Hola $nombre\"` sin haber definido `nombre`. Ejecútalo. ¿Qué error ves? ¿Cómo lo arreglas si el nombre debe ser opcional?",
        answer: "Bash dice algo como `nombre: unbound variable` y termina con código 1. Si es opcional, usa un valor por defecto: `echo \"Hola ${nombre:-mundo}\"`. Si es obligatorio, mejor `${nombre:?falta el nombre}` para explicar qué falta.",
      },
      {
        type: "check",
        question: "Tu script tiene `set -e` y la función `preparar` falla en la mitad, pero la llamas así: `if preparar; then deploy; fi`. ¿Qué ocurre?",
        options: [
          "El script se detiene en la línea que falló dentro de `preparar`, como en cualquier otra parte.",
          "`set -e` queda apagado dentro de `preparar`: sigue con el resto de la función como si nada.",
          "Bash da un error de sintaxis, porque `set -e` no se puede combinar con `if`.",
        ],
        answer: 1,
        explanation: "Dentro de una condición, `set -e` se ignora en todo el cuerpo de la función. Si la función debe abortar ante un error, revísalo explícitamente dentro (`cmd || return 1`) o llámala fuera del `if`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu script ya falla con claridad. El siguiente paso para que lo usen otras personas es que acepte opciones como cualquier herramienta seria (`-e staging`, `-n`, `-h`) y tenga una ayuda clara.",
      },
    ],
    keyTakeaways: [
      "`set -euo pipefail` detiene el script ante fallos, variables inexistentes y pipes rotos.",
      "`set -e` no actúa en condiciones de `if`, en listas `&&`/`||` ni dentro de funciones llamadas desde un `if`.",
      "Declara y asigna en líneas separadas: `local x=$(cmd)` esconde el fallo de `cmd`.",
      "Trata a propósito los fallos esperados (`grep` sin resultados) y usa `die` y `trap ERR` para mensajes claros.",
    ],
  },
];

export default lessons;
