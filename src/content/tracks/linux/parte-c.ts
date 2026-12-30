import type { Lesson } from "../../types";

/** Linux: Programas y procesos y Servicios que se cuidan solos (lecciones 13–18). Plan: docs/curriculum/linux.md */
const lessons: Lesson[] = [
  {
    slug: "linux-paquetes-apt-y-dnf",
    title: "Instalar programas: paquetes con APT y DNF",
    summary: "Instala, actualiza y quita software con APT y DNF, entiende repositorios y firmas, fija versiones críticas y activa los parches de seguridad automáticos.",
    skillId: "linux",
    level: "principiante",
    minutes: 8,
    module: "Programas y procesos",
    objective: "instalar, actualizar y quitar programas con apt o dnf, y decidir cuándo fijar una versión o agregar un repositorio de terceros.",
    blocks: [
      {
        type: "p",
        text: "Necesitas nginx en el servidor. Podrías buscarlo en internet, descargar un archivo y copiarlo a mano. Funciona… hasta que sale una actualización de seguridad y nadie se acuerda de cómo se instaló, ni de qué otras librerías necesitaba, ni de dónde quedaron sus archivos.",
      },
      {
        type: "term",
        term: "Paquete",
        definition: "un programa empaquetado con sus archivos, la lista de lo que necesita para funcionar y los pasos para instalarlo. En Debian/Ubuntu son `.deb`; en RHEL/Fedora, `.rpm`.",
      },
      {
        type: "term",
        term: "Repositorio",
        definition: "un servidor de internet con miles de paquetes, mantenido por la distribución o por un fabricante, y firmado digitalmente para que sepas que nadie lo alteró.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la tienda de apps de tu teléfono. Buscas, instalas con un toque, se actualiza sola y sabes que la app viene de la tienda oficial. El gestor de paquetes es esa tienda para Linux, pero se usa con comandos y también sabe quitar todo lo que instaló.",
      },
      { type: "h2", text: "Los comandos de todos los días" },
      {
        type: "code",
        lang: "bash",
        code: `sudo apt update                 # descarga la lista de versiones disponibles
sudo apt install -y nginx       # instala (con -y no pregunta)
sudo apt upgrade                # actualiza todo lo instalado
apt search ripgrep              # busca un paquete
apt show nginx                  # descripción y versión
sudo apt remove nginx           # quita el programa
sudo apt purge nginx            # lo quita junto con su configuración
sudo apt autoremove             # borra dependencias que ya nadie usa`,
      },
      {
        type: "term",
        term: "Dependencia",
        definition: "otro paquete que un programa necesita para funcionar. El gestor de paquetes las instala solo, en la versión correcta.",
      },
      {
        type: "check",
        question: "Ejecutas `sudo apt update`, ves «45 packages can be upgraded» y crees que ya está todo actualizado. ¿Es así?",
        options: [
          "Sí: `update` actualiza los programas instalados y el mensaje solo informa cuántos fueron.",
          "No: `update` solo bajó la lista de versiones nuevas; falta `sudo apt upgrade` para instalarlas.",
          "No: hay que reinstalar los 45 paquetes uno por uno con `apt install --reinstall`.",
        ],
        answer: 1,
        explanation: "Es la confusión más común con APT. `update` refresca el catálogo; `upgrade` instala las versiones nuevas. Casi siempre se usan juntos, uno después del otro.",
      },
      {
        type: "compare",
        caption: "Lo mismo en las dos familias principales",
        columns: ["Debian / Ubuntu (APT)", "RHEL / Rocky / Fedora (DNF)"],
        rows: [
          { label: "Instalar", values: ["`apt install nginx`", "`dnf install nginx`"] },
          { label: "Actualizar todo", values: ["`apt update && apt upgrade`", "`dnf upgrade --refresh`"] },
          { label: "¿De qué paquete es este archivo?", values: ["`dpkg -S /usr/sbin/nginx`", "`rpm -qf /usr/sbin/nginx`"] },
          { label: "¿Qué archivos instaló?", values: ["`dpkg -L nginx`", "`rpm -ql nginx`"] },
        ],
      },
      { type: "h2", text: "Actualizar sin sustos" },
      {
        type: "p",
        text: "Los parches de seguridad sin aplicar son una de las formas más comunes en que atacan un servidor. Por eso conviene instalarlos solos: en Debian y Ubuntu con el paquete `unattended-upgrades`, en RHEL con `dnf-automatic`. Al revés, hay programas cuya versión no quieres que cambie sin planearlo, como la base de datos.",
      },
      {
        type: "code",
        lang: "bash",
        code: `sudo apt install unattended-upgrades       # parches de seguridad automáticos
sudo apt-mark hold postgresql-16           # esta versión no se toca
apt-mark showhold                          # qué está fijado
apt-cache policy openssl                   # versión instalada y disponibles
sudo needrestart                           # qué servicios usan librerías viejas`,
      },
      {
        type: "p",
        text: "`apt-mark hold` congela un paquete hasta que tú lo liberes con `unhold`. `needrestart` revisa qué servicios siguen usando una versión vieja de una librería después de actualizar: hasta que los reinicias, el arreglo de seguridad no les llega. En la familia de RHEL, `dnf needs-restarting -r` te dice si hace falta reiniciar el servidor.",
      },
      {
        type: "try",
        prompt: "Tu app usa PostgreSQL 16 y probaste todo con esa versión. ¿Cómo combinas parches automáticos con que la base de datos no cambie de versión mayor por sorpresa?",
        answer: "Activas `unattended-upgrades` para los parches de seguridad y fijas el paquete con `sudo apt-mark hold postgresql-16` (o el plugin `versionlock` en DNF). El cambio de versión mayor lo haces tú, planeado y probado. Ojo: mientras esté fijado, tampoco recibe sus parches; revisa sus avisos de seguridad.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Agregar un repositorio de terceros es darle a ese proveedor permiso para instalar código como root en tu servidor en la próxima actualización. Úsalos solo si son del fabricante oficial (Docker, PostgreSQL), con su clave guardada en `/etc/apt/keyrings/` y referenciada solo para ese repositorio con `Signed-By`. El viejo `apt-key add` está obsoleto.",
      },
      {
        type: "check",
        question: "Encuentras en un servidor un binario raro, `/usr/local/bin/sync-tool`, y nadie recuerda instalarlo. `dpkg -S /usr/local/bin/sync-tool` dice que no pertenece a ningún paquete. ¿Qué significa?",
        options: [
          "Que el paquete se corrompió, perdió su registro y hay que reinstalarlo con `apt`.",
          "Que alguien lo copió a mano: no se actualiza solo y hay que averiguar de dónde salió.",
          "Que es parte del kernel, y por eso no aparece en la base de datos de paquetes.",
        ],
        answer: 1,
        explanation: "Lo que instala el gestor de paquetes queda registrado. Un archivo sin dueño en `/usr/local` lo puso alguien a mano: no recibe parches, y en un incidente de seguridad es lo primero que revisarías.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya instalaste nginx. Cuando lo ejecutas, deja de ser un archivo en el disco y se convierte en algo vivo que usa memoria y procesador: un proceso. En la próxima lección vas a aprender a verlos y entenderlos.",
      },
    ],
    keyTakeaways: [
      "Instala desde repositorios firmados con `apt` (Debian/Ubuntu) o `dnf` (RHEL/Fedora), nunca copiando binarios a mano.",
      "`apt update` refresca la lista; `apt upgrade` instala las versiones nuevas.",
      "Automatiza los parches de seguridad y fija con `apt-mark hold` solo lo que debe cambiar de forma planeada.",
      "Cada repositorio de terceros es código que corre como root: agrégalo solo si es oficial y con `Signed-By`.",
    ],
  },
  {
    slug: "linux-procesos-ps-y-proc",
    title: "Procesos: qué está corriendo y cómo inspeccionarlo",
    summary: "Qué es un proceso, cómo verlos con ps y top, qué significan sus estados (incluidos los zombis) y cómo leer /proc para entender a uno en detalle.",
    skillId: "linux",
    level: "intermedio",
    minutes: 8,
    module: "Programas y procesos",
    objective: "listar los procesos de un servidor, encontrar los que más memoria o procesador usan e interpretar su estado.",
    blocks: [
      {
        type: "p",
        text: "El servidor está lento. Algo está usando todo el procesador o toda la memoria, pero ¿qué? Antes de reiniciar a ciegas, necesitas ver qué está corriendo, quién lo lanzó y en qué estado está cada cosa.",
      },
      {
        type: "term",
        term: "Proceso",
        definition: "un programa en ejecución. Tiene su propia memoria, corre como un usuario y tiene un número único que lo identifica.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una receta y una cocina. La receta escrita en el libro es el programa en el disco. Cada vez que alguien la está cocinando, eso es un proceso: tres cocineros pueden estar haciendo la misma receta a la vez, cada uno con sus propios ingredientes y en su propio paso.",
      },
      {
        type: "term",
        term: "PID",
        definition: "el número de identificación de un proceso. Cada proceso tiene uno distinto y también conoce el PID de su padre (PPID), el proceso que lo creó.",
      },
      { type: "h2", text: "Ver qué está corriendo" },
      {
        type: "code",
        lang: "bash",
        code: `ps aux                          # todos los procesos de todos los usuarios
ps aux --sort=-%mem | head -5   # los que más memoria usan
ps -ef --forest                 # en forma de árbol: quién creó a quién
pgrep -a nginx                  # PID y comando de los procesos «nginx»
top                             # en vivo; q para salir (htop es más amigable)`,
      },
      {
        type: "list",
        items: [
          "**USER** y **PID**: quién lo corre y su número.",
          "**%CPU** y **%MEM**: cuánto procesador y memoria está usando.",
          "**RSS**: la memoria real que ocupa, en KiB.",
          "**STAT**: el estado del proceso (lo ves abajo) y **COMMAND**: el comando con sus argumentos.",
        ],
      },
      {
        type: "p",
        text: "Los procesos forman un árbol. El primero, con PID 1, lo arranca el kernel al encender, y en casi todas las distribuciones es `systemd`. Todos los demás descienden de él. Por eso `ps -ef --forest` muestra, por ejemplo, a nginx como hijo de systemd y a sus «workers» como hijos de nginx.",
      },
      {
        type: "check",
        question: "`ps aux --sort=-%mem | head -5` muestra a `java` primero, con 62 % de memoria. ¿Qué te dice eso?",
        options: [
          "Que Java está roto y hay que matarlo o borrarlo antes de que tire el servidor.",
          "Que ese proceso es el que más memoria usa ahora: es el primer sospechoso para investigar.",
          "Que el servidor tiene 62 procesos de Java corriendo y hay que cerrar los que sobran.",
        ],
        answer: 1,
        explanation: "`--sort=-%mem` ordena de mayor a menor uso de memoria. No dice que algo esté roto, sino dónde mirar primero: quizá es normal para esa app, o quizá tiene una fuga de memoria.",
      },
      { type: "h2", text: "Los estados de un proceso" },
      {
        type: "compare",
        caption: "La primera letra de la columna STAT",
        columns: ["Significa", "¿Es preocupante?"],
        rows: [
          { label: "R", values: ["Corriendo o listo para correr", "No, salvo que haya muchos más que núcleos"] },
          { label: "S", values: ["Durmiendo: espera algo, como un pedido", "No: es lo normal"] },
          { label: "D", values: ["Esperando al disco o a la red, sin poder interrumpirse", "Si dura mucho: disco lento o red caída"] },
          { label: "Z", values: ["Zombi: terminó, pero su padre no lo recogió", "Unos pocos no; muchos indican un error en el padre"] },
          { label: "T", values: ["Detenido (por ejemplo, con Ctrl+Z)", "Solo si no lo detuviste tú"] },
        ],
      },
      {
        type: "term",
        term: "Proceso zombi",
        definition: "un proceso que ya terminó pero sigue en la lista porque su padre todavía no leyó cómo terminó. No usa memoria ni procesador; solo ocupa un lugar en la tabla.",
      },
      {
        type: "check",
        question: "Ves 300 procesos en estado `Z`, todos hijos del mismo proceso `worker`. Intentas `kill -9` sobre ellos y no desaparecen. ¿Por qué?",
        options: [
          "Porque `kill -9` necesita `sudo` cuando el proceso es hijo de otro usuario.",
          "Porque ya están muertos: desaparecen cuando su padre los recoge o cuando el padre termina.",
          "Porque los zombis usan tanta memoria que el kernel no puede liberarlos de una vez.",
        ],
        answer: 1,
        explanation: "No se puede matar algo que ya terminó. El problema es el padre, que no recoge a sus hijos. Reiniciar `worker` (y arreglar su código) hace que los zombis desaparezcan.",
      },
      { type: "h2", text: "/proc: la radiografía de un proceso" },
      {
        type: "code",
        lang: "bash",
        code: `pid=$(pgrep -o nginx)                       # el PID del nginx más antiguo
grep -E 'State|VmRSS|Threads' /proc/$pid/status
sudo ls /proc/$pid/fd | wc -l               # cuántos archivos tiene abiertos
grep 'open files' /proc/$pid/limits         # su límite de archivos abiertos
sudo readlink /proc/$pid/cwd                # en qué carpeta está trabajando`,
      },
      {
        type: "p",
        text: "Cada proceso tiene una carpeta `/proc/<PID>` con información en texto. `status` resume estado y memoria, `fd` lista los archivos y conexiones abiertos y `limits` muestra sus límites. Cuando una app falla con «Too many open files», comparas la cantidad de `fd` con el límite y sabes al instante si hay que subirlo o si la app no cierra lo que abre.",
      },
      {
        type: "try",
        prompt: "Quieres saber cuántos procesos tiene cada usuario. Con lo que viste de `awk`, arma un comando a partir de `ps aux`.",
        answer: "`ps aux | awk 'NR > 1 {n[$1]++} END {for (u in n) print u, n[u]}' | sort -k2 -rn`. `NR > 1` salta la cabecera, `n[$1]++` cuenta por usuario y el `sort` ordena de más a menos procesos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En `ps aux`, la columna `%CPU` es un promedio de toda la vida del proceso, no el uso de este momento. Un proceso que estuvo tranquilo una semana y ahora está al 100 % puede mostrar un número bajo. Para ver el presente usa `top` o `htop`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya encuentras al proceso culpable. Ahora, ¿cómo lo detienes sin romper nada? En la próxima lección vas a ver las señales, la forma correcta de pedirle a un proceso que termine, y cómo bajar la prioridad de una tarea pesada.",
      },
    ],
    keyTakeaways: [
      "Un proceso es un programa en ejecución con un PID; todos descienden del PID 1, normalmente systemd.",
      "`ps aux --sort=-%mem`, `pgrep -a` y `top` muestran qué corre y cuánto consume.",
      "Estados clave: S (normal), R (usando CPU), D (esperando disco o red), Z (zombi: el problema es el padre).",
      "`/proc/<PID>` muestra memoria, archivos abiertos y límites de cualquier proceso.",
    ],
    practice: ["linux-procesos-por-usuario"],
  },
  {
    slug: "linux-senales-y-prioridades",
    title: "Señales y prioridades: detener procesos sin romper nada",
    summary: "Detén procesos con SIGTERM antes que con SIGKILL, recarga configuraciones con SIGHUP, maneja tareas en segundo plano y baja la prioridad de un backup.",
    skillId: "linux",
    level: "intermedio",
    minutes: 7,
    module: "Programas y procesos",
    objective: "detener un proceso de forma ordenada, elegir la señal correcta para cada caso y ejecutar una tarea pesada sin afectar a producción.",
    blocks: [
      {
        type: "p",
        text: "Un proceso de tu app quedó colgado. Lo primero que aparece en internet es `kill -9`. Lo ejecutas, el proceso muere… y al reiniciar la app descubres un archivo de bloqueo que no se borró y pedidos que quedaron a medio guardar. Había una forma mejor de pedirle que termine.",
      },
      {
        type: "term",
        term: "Señal",
        definition: "un aviso corto que el sistema le envía a un proceso, como «termina», «recarga tu configuración» o «detente». El proceso puede decidir cómo reaccionar a la mayoría.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en cerrar un restaurante. Una forma es avisar «cerramos en diez minutos»: se terminan los platos, se cobra a los clientes y se apagan las hornallas. La otra es cortar la luz de golpe. La primera es SIGTERM; la segunda, SIGKILL.",
      },
      { type: "h2", text: "Las señales que vas a usar" },
      {
        type: "term",
        term: "SIGTERM y SIGKILL",
        definition: "SIGTERM (15) le pide al proceso que termine y le deja limpiar antes. SIGKILL (9) lo elimina al instante: el proceso no puede evitarla ni ordenar nada.",
      },
      {
        type: "code",
        lang: "bash",
        code: `kill 4321                  # SIGTERM: «termina, por favor»
kill -HUP $(pgrep -o nginx) # SIGHUP: muchos servicios recargan su configuración
pkill -f 'python worker.py' # por coincidencia con la línea de comandos
kill -9 4321               # SIGKILL: último recurso, sin limpieza
kill -l                    # la lista de todas las señales`,
      },
      {
        type: "p",
        text: "`kill` no solo «mata»: envía la señal que le pidas, y por defecto es SIGTERM. Una app bien escrita, al recibirla, deja de aceptar pedidos, termina los que tiene en curso, cierra conexiones y sale. Solo si después de unos segundos sigue viva corresponde SIGKILL.",
      },
      {
        type: "diagram",
        caption: "Lo que hace systemd (y también Docker y Kubernetes) al detener un servicio: pide, espera y recién después fuerza.",
        layout: "flow",
        nodes: [
          { label: "systemctl stop", sub: "pides detener" },
          { label: "SIGTERM", sub: "«termina ordenadamente»", highlight: true },
          { label: "Espera", sub: "unos segundos de gracia" },
          { label: "SIGKILL", sub: "solo si sigue vivo" },
        ],
      },
      {
        type: "check",
        question: "Cambiaste la configuración de nginx y quieres que la tome sin cortar las descargas que están en curso. ¿Qué haces?",
        options: [
          "`kill -9` al proceso principal de nginx y lo vuelves a arrancar.",
          "Le envías SIGHUP (o `systemctl reload nginx`, que hace eso por ti).",
          "Reinicias el servidor completo para que nginx arranque con la configuración nueva.",
        ],
        answer: 1,
        explanation: "nginx interpreta SIGHUP como «recarga la configuración»: arranca procesos nuevos con la configuración nueva y deja que los viejos terminen lo que están haciendo. Nadie nota el cambio.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`kill -9` no sirve con los zombis (ya están muertos) ni con procesos en estado `D`, que esperan al disco o a la red: la señal queda pendiente hasta que esa espera termine. Si un proceso en `D` no muere, el problema está en el disco o en la red, no en el proceso.",
      },
      { type: "h2", text: "Primer plano, segundo plano y prioridades" },
      {
        type: "p",
        text: "Si lanzas un comando largo, la terminal queda ocupada. **Ctrl+Z** lo detiene, `bg` lo continúa en segundo plano y `fg` lo trae de vuelta. Pero si cierras la conexión, los procesos de esa sesión pueden morir. Para tareas largas en un servidor remoto, usa `tmux`: abres una sesión, te desconectas y al volver sigue ahí.",
      },
      {
        type: "term",
        term: "nice",
        definition: "la prioridad de un proceso para usar el procesador, de -20 (más prioridad) a 19 (menos). Un usuario común solo puede bajarle la prioridad a sus procesos.",
      },
      {
        type: "code",
        lang: "bash",
        code: `nice -n 10 ionice -c3 tar -czf /backups/datos.tgz /srv/datos   # backup «educado»
renice -n 15 -p 4321                # baja la prioridad de un proceso que ya corre
tmux new -s migracion               # sesión que sobrevive a la desconexión
# (Ctrl+B y luego D para salir; tmux attach -t migracion para volver)`,
      },
      {
        type: "p",
        text: "`nice -n 10` le da menos prioridad de procesador al backup, e `ionice -c3` hace que use el disco solo cuando nadie más lo necesita. La app de producción sigue rápida y el backup tarda un poco más. Para algo que deba correr siempre, ni `tmux` ni `nohup`: un servicio de systemd, como verás en la próxima lección.",
      },
      {
        type: "try",
        prompt: "Un proceso de importación (PID 8812) lleva una hora y no responde. Escribe, en orden, lo que harías para detenerlo de la forma más segura.",
        answer: "1) `kill 8812` (SIGTERM) y esperar unos segundos. 2) Comprobar con `ps -p 8812` si sigue vivo. 3) Solo si sigue, `kill -9 8812`. Si aun así no muere, mira su estado: si es `D`, está esperando al disco o a la red.",
      },
      {
        type: "check",
        question: "Tienes que comprimir 200 GB de logs en el mismo servidor donde corre la tienda online, en horario laboral. ¿Qué es lo más razonable?",
        options: [
          "Correrlo normal: el sistema reparte los recursos solo y la tienda no lo va a notar.",
          "Correrlo con `nice -n 10 ionice -c3` dentro de `tmux`: no frena a la tienda ni muere si te desconectas.",
          "Correrlo con prioridad máxima (`nice -n -20`) para que termine rápido y moleste menos tiempo.",
        ],
        answer: 1,
        explanation: "La prioridad baja deja el procesador y el disco libres para la tienda, y `tmux` protege la tarea de un corte de conexión. La prioridad máxima haría justo lo contrario: la tienda se pondría lenta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes detener y priorizar procesos a mano. Pero tu API no puede depender de que alguien la arranque después de cada reinicio. En el próximo módulo, systemd va a arrancarla, vigilarla y reiniciarla sola.",
      },
    ],
    keyTakeaways: [
      "`kill` envía señales: SIGTERM pide terminar ordenadamente y es la que va primero.",
      "SIGKILL (`kill -9`) es el último recurso: no permite limpiar y no funciona con zombis ni procesos en D.",
      "SIGHUP (o `systemctl reload`) suele recargar la configuración sin cortar el servicio.",
      "`nice` e `ionice` bajan la prioridad de tareas pesadas; `tmux` las protege de la desconexión.",
    ],
  },
  {
    slug: "linux-systemd-servicios-y-unidades",
    title: "systemd: servicios que arrancan y se reinician solos",
    summary: "Maneja servicios con systemctl y escribe tu propia unidad de systemd: arranque en el boot, reinicio si falla, usuario propio y aislamiento básico.",
    skillId: "linux",
    level: "intermedio",
    minutes: 9,
    module: "Servicios que se cuidan solos",
    objective: "manejar servicios con systemctl y escribir una unidad de systemd para tu app que arranque con el servidor y se reinicie si falla.",
    blocks: [
      {
        type: "p",
        text: "Lanzaste tu API con `nohup ./api &` y funcionó. Una madrugada, el servidor se reinicia por una actualización y la API no vuelve. Otro día se cae por un error y nadie se entera hasta que llaman los clientes. Hace falta alguien que la arranque al encender, la vigile y la levante si se cae.",
      },
      {
        type: "term",
        term: "systemd",
        definition: "el programa que arranca primero en casi todas las distribuciones (PID 1). Enciende los servicios en orden, los vigila, los reinicia si fallan y guarda sus logs.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el encargado de un centro comercial. A la mañana abre cada local en el orden correcto (primero la luz, después las escaleras, después las tiendas), recorre los pasillos y, si un local cierra por un problema, lo vuelve a abrir. Cada local tiene una ficha con sus instrucciones: esa ficha es la unidad.",
      },
      { type: "h2", text: "systemctl en el día a día" },
      {
        type: "code",
        lang: "bash",
        code: `systemctl status nginx            # ¿está vivo? PID, memoria y últimos logs
sudo systemctl restart nginx      # detener y volver a arrancar
sudo systemctl reload nginx       # recargar configuración sin cortar
sudo systemctl enable --now nginx # arrancarlo ahora y en cada encendido
sudo systemctl disable nginx      # que no arranque al encender
systemctl --failed                # qué servicios fallaron`,
      },
      {
        type: "p",
        text: "`start` y `stop` actúan ahora; `enable` y `disable` deciden qué pasa en el próximo encendido. Por eso `enable --now` es tan común: hace las dos cosas. `status` es tu primer comando cuando algo no anda, porque muestra el estado, el código de salida y las últimas líneas del log.",
      },
      {
        type: "check",
        question: "Instalaste un servicio, lo arrancaste con `systemctl start` y funciona. Reinicias el servidor y no está corriendo. ¿Qué faltó?",
        options: [
          "Ejecutar `systemctl reload` después de arrancarlo, para que guarde la configuración.",
          "Ejecutar `systemctl enable`, que es lo que lo arranca en cada encendido.",
          "Nada: systemd nunca arranca servicios después de reiniciar.",
        ],
        answer: 1,
        explanation: "`start` lo arranca solo esta vez. `enable` lo registra para que arranque al encender. Con `enable --now` haces las dos cosas en un solo comando.",
      },
      { type: "h2", text: "Tu propia unidad" },
      {
        type: "term",
        term: "Unidad",
        definition: "un archivo de texto que le explica a systemd cómo manejar algo. Las de servicios terminan en `.service`; las tuyas van en `/etc/systemd/system/`.",
      },
      {
        type: "code",
        lang: "ini",
        code: `[Unit]
Description=API de pedidos
Wants=network-online.target
After=network-online.target

[Service]
User=pedidos
EnvironmentFile=/etc/pedidos/config.env
ExecStart=/opt/pedidos/bin/pedidos --port 8080
Restart=on-failure
NoNewPrivileges=yes
PrivateTmp=yes

[Install]
WantedBy=multi-user.target`,
        caption: "El archivo `/etc/systemd/system/pedidos.service`, completo.",
      },
      {
        type: "list",
        items: [
          "`[Unit]`: qué es. `Wants=` pide que la red esté activa y `After=` espera a que esté lista antes de arrancar.",
          "`[Service]`: cómo correrlo. Con qué usuario, de dónde leer variables, el comando con **ruta absoluta** y `Restart=on-failure` para levantarlo si falla.",
          "`NoNewPrivileges` impide que gane más permisos y `PrivateTmp` le da un `/tmp` propio, separado del resto.",
          "`[Install]`: en qué momento del arranque se activa con `enable`.",
        ],
      },
      {
        type: "term",
        term: "Target",
        definition: "un grupo de unidades que representa una etapa del arranque. `multi-user.target` es «el servidor arrancó y acepta usuarios», el momento normal para tus servicios.",
      },
      {
        type: "code",
        lang: "bash",
        code: `sudo systemd-analyze verify /etc/systemd/system/pedidos.service  # revisa errores
sudo systemctl daemon-reload            # systemd relee los archivos de unidades
sudo systemctl enable --now pedidos
sudo systemctl edit nginx               # personaliza una unidad ajena sin tocarla`,
      },
      {
        type: "p",
        text: "Cada vez que creas o cambias un archivo de unidad, ejecuta `daemon-reload`: systemd no lo relee solo. Para modificar una unidad que trajo un paquete, no edites el original, que se pisaría en la próxima actualización: `systemctl edit` crea un archivo aparte que se aplica encima.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos errores de principiante. `After=` solo ordena: sin `Wants=` (o `Requires=`), la red no se pide. Y en `EnvironmentFile=` van líneas `CLAVE=valor` simples: sin `export` y sin comandos, porque no es un script de shell.",
      },
      {
        type: "try",
        prompt: "Cambiaste `ExecStart=` en tu unidad para agregar `--workers 4`, ejecutaste `systemctl restart pedidos` y el servicio sigue arrancando sin esa opción. ¿Qué te faltó?",
        answer: "`sudo systemctl daemon-reload` antes del `restart`. systemd siguió usando la versión de la unidad que tenía en memoria. De hecho, `systemctl status` suele avisarte que el archivo cambió en disco.",
      },
      {
        type: "check",
        question: "Tu API se cae por un error cada tanto y no quieres que quede caída. ¿Qué línea agregas a `[Service]`?",
        options: [
          "`After=network-online.target`.",
          "`Restart=on-failure`.",
          "`WantedBy=multi-user.target`.",
        ],
        answer: 1,
        explanation: "`Restart=on-failure` le dice a systemd que la vuelva a arrancar si sale con error o muere. `After=` ordena el arranque y `WantedBy=` va en `[Install]`. Igual, revisa los logs: el reinicio tapa el síntoma, no arregla el error.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "systemd ya arranca y vigila tu API. Cuando algo falla, lo siguiente es preguntar qué pasó. En la próxima lección vas a leer los logs de cualquier servicio con `journalctl` y a evitar que llenen el disco.",
      },
    ],
    keyTakeaways: [
      "systemd arranca, vigila y reinicia servicios; `systemctl status` es el primer comando ante un problema.",
      "`start`/`stop` actúan ahora; `enable --now` además lo arranca en cada encendido.",
      "Una unidad tiene `[Unit]` (qué y cuándo), `[Service]` (cómo y con qué usuario) e `[Install]` (en qué target).",
      "Después de editar una unidad: `daemon-reload`; para cambiar una ajena: `systemctl edit`.",
    ],
    practice: ["linux-unidad-systemd-endurecida"],
  },
  {
    slug: "linux-journald-y-logs",
    title: "Logs: journalctl, /var/log y logrotate",
    summary: "Encuentra qué pasó con journalctl filtrando por servicio, tiempo y gravedad, busca ataques en los logs de SSH y evita que los logs llenen el disco.",
    skillId: "linux",
    level: "intermedio",
    minutes: 8,
    module: "Servicios que se cuidan solos",
    objective: "encontrar los logs de un servicio en una ventana de tiempo, filtrarlos por gravedad y configurar la rotación para que no llenen el disco.",
    blocks: [
      {
        type: "p",
        text: "A las 3:14 de la madrugada, la API dejó de responder durante diez minutos. A la mañana, la pregunta es «¿qué pasó?». La respuesta está en los logs, pero en un servidor hay decenas de programas escribiendo a la vez. Necesitas filtrar por servicio, por hora y por gravedad.",
      },
      {
        type: "term",
        term: "Journal",
        definition: "el registro central de systemd. Guarda lo que cada servicio escribe en pantalla, con la hora, el servicio y el proceso que lo escribió. Se consulta con `journalctl`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la caja negra de un avión: graba todo lo que pasa, con hora exacta, para poder reconstruir un problema después. El journal es la caja negra del servidor. Y como en el avión, de nada sirve si se borra al apagar: por eso conviene que sea persistente.",
      },
      { type: "h2", text: "journalctl: filtrar lo que importa" },
      {
        type: "code",
        lang: "bash",
        code: `journalctl -u pedidos -f                   # seguir en vivo un servicio
journalctl -u pedidos --since "03:00" --until "03:30"
journalctl -u pedidos --since "1 hour ago" -p warning
journalctl -b -1 -p err                    # errores del arranque anterior
journalctl -k                              # mensajes del kernel
journalctl --disk-usage                    # cuánto ocupa el journal`,
      },
      {
        type: "term",
        term: "Prioridad",
        definition: "la gravedad de cada mensaje, de `emerg` (el sistema no funciona) a `debug`. Las más usadas: `err`, `warning` e `info`. `-p warning` muestra `warning` y todo lo más grave.",
      },
      {
        type: "p",
        text: "`-u` elige el servicio, `--since` y `--until` la ventana de tiempo, `-p` la gravedad mínima y `-b` el arranque (`-b -1` es el anterior, útil si el servidor se reinició). Todo lo que tu app escribe por la salida estándar llega al journal. Por eso, en un servicio con systemd, lo más simple es loguear a la pantalla y dejar que journald guarde.",
      },
      {
        type: "check",
        question: "El servidor se reinició solo durante la noche y quieres ver los errores de justo antes del reinicio. ¿Qué comando usas?",
        options: [
          "`journalctl -f`.",
          "`journalctl -b -1 -p err`.",
          "`journalctl -k --since now`.",
        ],
        answer: 1,
        explanation: "`-b -1` muestra el arranque anterior, que es donde ocurrió el problema, y `-p err` deja solo los errores. `-f` sigue lo que pasa ahora, y lo de antes del reinicio quedó en el arranque anterior.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En algunas instalaciones el journal se guarda solo en memoria y se pierde al reiniciar, justo cuando más lo necesitas. Comprueba que exista `/var/log/journal` o configura `Storage=persistent` en `/etc/systemd/journald.conf`, y limita su tamaño con `SystemMaxUse=`.",
      },
      { type: "h2", text: "Los logs de texto y logrotate" },
      {
        type: "p",
        text: "Algunos programas escriben sus propios archivos en `/var/log`: nginx en `/var/log/nginx/`, y en Debian y Ubuntu los accesos por SSH y sudo también en `/var/log/auth.log`. Esos archivos crecen sin parar. Sin control, un día llenan el disco y el servidor deja de funcionar.",
      },
      {
        type: "term",
        term: "Rotar logs",
        definition: "renombrar el log actual (por ejemplo, a `app.log.1`), empezar uno nuevo vacío, comprimir los viejos y borrar los que pasan de cierta antigüedad. Lo hace `logrotate`.",
      },
      {
        type: "code",
        lang: "text",
        code: `# /etc/logrotate.d/pedidos
/var/log/pedidos/*.log {
    daily          # rota una vez por día
    rotate 14      # guarda 14 archivos viejos
    compress       # los comprime con gzip
    missingok      # no falla si no hay log
    notifempty     # no rota si está vacío
    copytruncate   # copia y vacía, sin que la app reabra el archivo
}`,
        caption: "Una regla de logrotate: 14 días de historia, comprimida.",
      },
      {
        type: "p",
        text: "`copytruncate` es la opción más simple para apps que no saben reabrir su log, aunque puede perder alguna línea justo en el momento de rotar. La alternativa es `postrotate`, que avisa a la app con una señal para que reabra el archivo. Prueba una regla sin esperar un día con `sudo logrotate -d /etc/logrotate.d/pedidos`, que muestra qué haría sin hacerlo.",
      },
      {
        type: "try",
        prompt: "Sospechas que alguien intenta adivinar contraseñas por SSH. Los intentos fallidos aparecen como líneas con `Failed password … from <IP>`. Arma un comando que muestre las IPs con más intentos.",
        answer: "`journalctl -u ssh --since today | grep 'Failed password' | awk '{print $(NF-3)}' | sort | uniq -c | sort -rn | head`. Las líneas terminan en `from <IP> port 22 ssh2`, así que la IP es el cuarto campo contando desde el final: `$(NF-3)`. En la familia de RHEL el servicio se llama `sshd`.",
      },
      {
        type: "check",
        question: "Tu app escribe en `/var/log/pedidos/app.log`, que ya ocupa 40 GB. ¿Cuál es la solución duradera?",
        options: [
          "Borrar el archivo con `rm` cada vez que el disco se llena, con una alerta que avise.",
          "Una regla de logrotate que rote, comprima y borre los viejos automáticamente.",
          "Mover el archivo a `/tmp`, que se vacía solo en cada reinicio.",
        ],
        answer: 1,
        explanation: "La rotación resuelve el problema para siempre. Además, borrar con `rm` un log que la app tiene abierto no libera el espacio: el archivo sigue existiendo para la app hasta que lo cierre.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué pasó y cuándo. En un servidor real, además, hay tareas que tienen que ocurrir solas a cierta hora, como un backup cada noche. Eso es lo que vas a programar en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`journalctl -u servicio` con `--since`, `-p` y `-b` encuentra qué pasó, cuándo y con qué gravedad.",
      "En servicios de systemd, escribe los logs por la salida estándar y deja que journald los guarde.",
      "Haz el journal persistente y limita su tamaño para no perderlo ni llenar el disco.",
      "Los logs en archivos necesitan una regla de logrotate; prueba con `logrotate -d`.",
    ],
    practice: ["linux-intentos-ssh-fallidos"],
  },
  {
    slug: "linux-cron-y-timers",
    title: "Tareas programadas: cron y timers de systemd",
    summary: "Programa backups y limpiezas con cron y con timers de systemd, lee la sintaxis de horarios y evita el clásico «a mano funciona pero en cron no».",
    skillId: "linux",
    level: "intermedio",
    minutes: 8,
    module: "Servicios que se cuidan solos",
    objective: "programar una tarea repetitiva con cron o con un timer de systemd y diagnosticar por qué no se ejecuta.",
    blocks: [
      {
        type: "p",
        text: "Todas las noches hay que respaldar la base de datos, y todos los domingos limpiar archivos temporales. Hacerlo a mano es seguro que algún día se olvide. Linux tiene un reloj despertador para comandos: le dices cuándo y qué, y lo hace solo.",
      },
      {
        type: "term",
        term: "cron",
        definition: "el programador de tareas clásico de Linux. Revisa cada minuto si hay algo que ejecutar según una lista de horarios.",
      },
      {
        type: "term",
        term: "crontab",
        definition: "la lista de tareas de cron de un usuario: una línea por tarea, con cinco campos de horario y el comando. Se edita con `crontab -e`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las alarmas del teléfono: «de lunes a viernes a las 7:00», «el primer día de cada mes». cron es ese conjunto de alarmas, pero en vez de sonar, ejecuta un comando.",
      },
      { type: "h2", text: "Leer un horario de cron" },
      {
        type: "compare",
        caption: "Los cinco campos de horario, en orden, leyendo la línea `30 2 * * 1-5`",
        columns: ["Qué indica", "En el ejemplo"],
        rows: [
          { label: "Campo 1", values: ["Minuto (0–59)", "30"] },
          { label: "Campo 2", values: ["Hora (0–23)", "2"] },
          { label: "Campo 3", values: ["Día del mes (1–31)", "`*`: cualquiera"] },
          { label: "Campo 4", values: ["Mes (1–12)", "`*`: cualquiera"] },
          { label: "Campo 5", values: ["Día de la semana (0 y 7 son domingo)", "`1-5`: de lunes a viernes"] },
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `crontab -e        # editar tus tareas
crontab -l        # ver tus tareas

# Contenido: backup de lunes a viernes a las 2:30, con su propio log
30 2 * * 1-5  /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1
# Cada 15 minutos
*/15 * * * *  /usr/local/bin/revisar-cola.sh
# El día 1 de cada mes a medianoche
0 0 1 * *     /usr/local/bin/informe-mensual.sh`,
      },
      {
        type: "check",
        question: "¿Cuándo se ejecuta una tarea con el horario `0 */6 * * *`?",
        options: [
          "Cada 6 minutos, a toda hora y todos los días.",
          "A las 0:00, 6:00, 12:00 y 18:00, todos los días.",
          "El día 6 de cada mes, a la medianoche (0:00).",
        ],
        answer: 1,
        explanation: "El primer campo es el minuto (0) y el segundo la hora: `*/6` significa «cada 6 horas» (0, 6, 12, 18). Los otros tres asteriscos dicen «cualquier día, cualquier mes».",
      },
      { type: "h2", text: "«A mano funciona, en cron no»" },
      {
        type: "list",
        items: [
          "**PATH reducido:** cron busca programas en pocas carpetas. Usa rutas absolutas, como `/usr/bin/pg_dump`.",
          "**Otra carpeta de trabajo:** las rutas relativas parten de tu carpeta personal. Usa rutas completas.",
          "**Sin tus variables:** no carga tu `.bashrc`. Define lo que el script necesite dentro del script.",
          "**Salida perdida:** si no rediriges a un archivo con `>> log 2>&1`, nunca ves el error.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "En una línea de crontab, el símbolo `%` significa «salto de línea». Un comando como `date +%F` se corta y falla en silencio. Escríbelo como `date +\\%F` o, mejor, mete el comando en un script y llama al script desde cron.",
      },
      { type: "h2", text: "La alternativa moderna: timers de systemd" },
      {
        type: "term",
        term: "Timer",
        definition: "una unidad de systemd que activa un servicio según un calendario. Sus ejecuciones quedan en el journal y puede recuperar las que se perdieron con el servidor apagado.",
      },
      {
        type: "code",
        lang: "ini",
        code: `# /etc/systemd/system/backup.timer
[Unit]
Description=Backup nocturno

[Timer]
OnCalendar=*-*-* 02:30:00
Persistent=true
RandomizedDelaySec=10m

[Install]
WantedBy=timers.target`,
        caption: "El timer dice cuándo; un `backup.service` con `Type=oneshot` y `ExecStart=` dice qué.",
      },
      {
        type: "p",
        text: "El timer activa el servicio del mismo nombre, `backup.service`. `OnCalendar` es el horario; `Persistent=true` ejecuta la tarea al encender si el servidor estaba apagado a esa hora; `RandomizedDelaySec` agrega una espera al azar para que cien servidores no hagan backup en el mismo segundo. Lo activas con `systemctl enable --now backup.timer` y lo ves con `systemctl list-timers`.",
      },
      {
        type: "try",
        prompt: "El backup programado anoche no corrió. Tienes un timer de systemd. ¿Qué dos comandos usas para averiguar qué pasó?",
        answer: "`systemctl list-timers backup.timer` muestra cuándo corrió por última vez y cuándo toca la próxima. `journalctl -u backup.service --since yesterday` muestra lo que escribió el backup y su error, si falló. Para probar un horario nuevo existe `systemd-analyze calendar \"*-*-* 02:30\"`.",
      },
      {
        type: "check",
        question: "El servidor estuvo apagado por mantenimiento de 1:00 a 4:00 y el backup estaba programado a las 2:30. ¿Qué pasa con cada opción?",
        options: [
          "Con cron y con un timer, el backup se pierde igual hasta la noche siguiente.",
          "Con un timer con `Persistent=true` corre al encender; con cron se pierde hasta la noche siguiente.",
          "Con cron se ejecuta al encender, porque recuerda lo pendiente; con un timer se pierde.",
        ],
        answer: 1,
        explanation: "cron solo mira la hora actual: si a las 2:30 el servidor estaba apagado, esa ejecución no ocurre. Un timer con `Persistent=true` recuerda la última ejecución y recupera la perdida.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu servidor ya funciona solo: servicios, logs y tareas programadas. Ahora toca mirar hacia afuera. En el próximo módulo vas a diagnosticar problemas de red y a entender qué hacer cuando un disco se llena.",
      },
    ],
    keyTakeaways: [
      "Una línea de cron tiene cinco campos (minuto, hora, día, mes, día de la semana) y un comando.",
      "En cron usa rutas absolutas, redirige la salida a un log y cuidado con `%`.",
      "Un timer de systemd activa un servicio según `OnCalendar`; `Persistent=true` recupera las ejecuciones perdidas.",
      "`systemctl list-timers` y `journalctl -u` muestran cuándo corrió una tarea y qué pasó.",
    ],
  },
];

export default lessons;
