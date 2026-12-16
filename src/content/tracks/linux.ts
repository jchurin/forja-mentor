import type { Track } from "../types";

/**
 * Template literal "crudo" para comandos y archivos de configuración: conserva las barras
 * invertidas tal cual. Solo hay que escribir `\${` para obtener `${` y `` \` `` para un backtick.
 */
const sh = (s: TemplateStringsArray): string => s.raw.join("").replace(/\\(?=\$\{|`)/g, "");

const track: Track = {
  slug: "linux",
  title: "Linux para desarrolladores: del sistema de archivos a producción",
  description:
    "Administra servidores Linux con confianza: permisos, procesos, systemd, redes, discos, logs, SSH, diagnóstico de rendimiento y endurecimiento, con el criterio de un SRE.",
  kind: "tecnologia",
  icon: "🐧",
  skillIds: ["linux"],
  lessons: [
    // ───────────────────────────── Fundamentos ─────────────────────────────
    {
      slug: "linux-jerarquia-del-sistema-de-archivos",
      title: "La jerarquía del sistema de archivos de Linux",
      summary:
        "Recorre el árbol de directorios de Linux según el FHS, entiende inodos, enlaces y puntos de montaje, y encuentra cualquier archivo con find y stat.",
      skillId: "linux",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En Linux no hay letras de unidad: todo cuelga de un único árbol que empieza en `/`. Discos, particiones, memorias USB y sistemas de archivos de red se **montan** en algún directorio de ese árbol. Además, casi todo se representa como un archivo: dispositivos, información de procesos e incluso parámetros del kernel. Conocer el mapa es el primer paso para no perderte en un servidor.",
        },
        { type: "h2", text: "Los directorios que importan" },
        {
          type: "list",
          items: [
            "**`/etc`**: configuración del sistema y de los servicios (`/etc/ssh/sshd_config`, `/etc/nginx/`). Texto plano, versionable.",
            "**`/var`**: datos que cambian: logs (`/var/log`), cachés, colas de correo y bases de datos (`/var/lib/postgresql`, `/var/lib/docker`).",
            "**`/usr`**: programas y bibliotecas instalados por el sistema de paquetes. En distribuciones modernas `/bin`, `/sbin` y `/lib` son enlaces a sus equivalentes en `/usr` (*usr merge*).",
            "**`/usr/local`** y **`/opt`**: software instalado a mano o por terceros, fuera del gestor de paquetes.",
            "**`/home`** y **`/root`**: directorios personales de los usuarios y de root.",
            "**`/srv`**: datos servidos por el sistema (sitios web, repositorios), por convención.",
            "**`/tmp`** y **`/var/tmp`**: temporales; el primero suele limpiarse al reiniciar y puede ser `tmpfs` en RAM.",
            "**`/run`**: estado en tiempo de ejecución (PIDs, sockets), siempre en RAM.",
            "**`/proc`** y **`/sys`**: sistemas de archivos virtuales que exponen procesos y el kernel.",
            "**`/dev`**: dispositivos (`/dev/sda`, `/dev/nvme0n1`, `/dev/null`, `/dev/urandom`).",
            "**`/boot`**: kernel e initramfs para arrancar.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Una regla útil para saber dónde guardar algo: configuración en `/etc`, datos persistentes en `/var/lib/<app>`, logs en `/var/log/<app>`, binarios propios en `/usr/local/bin` u `/opt/<app>`. Cuando sigues el estándar, cualquier administrador sabe dónde buscar.",
        },
        { type: "h2", text: "Todo es un archivo" },
        {
          type: "code",
          lang: "bash",
          code: sh`cat /proc/cpuinfo | grep -c processor   # núcleos visibles
cat /proc/meminfo | head -n 3
cat /proc/$$/status | grep -E 'Name|PPid'  # información de tu propia shell
ls -l /proc/$$/fd                          # descriptores abiertos
cat /sys/class/net/eth0/address            # MAC de una interfaz
cat /proc/sys/net/ipv4/ip_forward          # parámetro del kernel (sysctl)
head -c 16 /dev/urandom | base64           # bytes aleatorios`,
        },
        { type: "h2", text: "Inodos, enlaces duros y simbólicos" },
        {
          type: "p",
          text: "Un archivo en disco es un **inodo**: una estructura con los metadatos (dueño, permisos, tamaño, fechas) y la ubicación de los datos. El nombre que ves es solo una entrada de directorio que apunta a un inodo. Un **enlace duro** es otro nombre para el mismo inodo; el archivo se libera cuando no quedan nombres ni procesos que lo tengan abierto. Un **enlace simbólico** es un archivo pequeño que contiene una ruta: puede cruzar sistemas de archivos y apuntar a directorios, pero se rompe si el destino desaparece.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`stat /etc/hosts              # inodo, permisos, fechas (atime, mtime, ctime)
ln informe.txt copia-dura   # enlace duro: mismo número de inodo
ln -s /opt/app/releases/2026-12-15 /opt/app/current   # simbólico
ln -sfn /opt/app/releases/2026-12-16 /opt/app/current # cambiar el destino atómicamente
ls -li                      # -i muestra el número de inodo
readlink -f /opt/app/current`,
          caption: "El patrón `releases/` + enlace `current` permite despliegues y rollbacks instantáneos.",
        },
        { type: "h2", text: "Montajes" },
        {
          type: "p",
          text: "`findmnt` y `mount` muestran qué está montado y dónde. Verás el disco raíz, quizá un `/home` o `/var` separados, sistemas virtuales como `proc`, `sysfs` y `tmpfs`, y en servidores con contenedores, decenas de montajes `overlay`. Separar `/var` en su propio volumen es una práctica común: si los logs llenan el disco, el sistema raíz sigue funcionando.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`findmnt -t ext4,xfs        # solo sistemas de archivos reales
df -hT                     # uso de espacio por montaje y tipo
lsblk                      # discos y particiones en árbol`,
        },
        { type: "h2", text: "Encontrar archivos" },
        {
          type: "code",
          lang: "bash",
          code: sh`find /var/log -name '*.log' -mtime -1           # modificados en las últimas 24 h
find / -xdev -type f -size +500M 2>/dev/null     # archivos grandes sin cruzar montajes
find /srv -type f -perm -o+w                     # escribibles por cualquiera (¡revisar!)
find /tmp -type f -user www-data -mmin +60 -delete
find . -name '*.tmp' -print0 | xargs -0 rm --    # seguro con nombres raros
command -v nginx; whereis nginx                  # dónde está un programa`,
        },
        {
          type: "p",
          text: "`find` es una de las herramientas más versátiles del sistema. Combina criterios por nombre, tipo, tamaño, fecha, dueño y permisos, y ejecuta acciones con `-exec` o `-delete`. Prueba siempre la búsqueda sin `-delete` antes de borrar, y usa `-xdev` para no recorrer `/proc` ni discos de red.",
        },
      ],
      keyTakeaways: [
        "Todo cuelga de `/`; configuración en `/etc`, datos variables en `/var`, software del sistema en `/usr`.",
        "`/proc` y `/sys` exponen procesos y kernel como archivos de texto.",
        "Un nombre de archivo apunta a un inodo; los enlaces duros comparten inodo y los simbólicos guardan una ruta.",
        "`findmnt`, `lsblk` y `df -hT` muestran el almacenamiento; `find` localiza archivos por cualquier criterio.",
      ],
    },
    {
      slug: "linux-usuarios-grupos-y-permisos",
      title: "Usuarios, grupos y permisos: chmod, chown, umask y sudo",
      summary:
        "Domina el modelo de permisos de Linux: usuarios y grupos, rwx en octal, chmod, chown, umask, bits especiales, ACLs y un uso responsable de sudo.",
      skillId: "linux",
      level: "principiante",
      minutes: 20,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Linux es multiusuario desde su diseño. Cada proceso corre como un usuario y un conjunto de grupos, y cada archivo tiene un dueño, un grupo y permisos. El kernel compara ambos en cada acceso. Entender este modelo te permite dar a cada servicio **el mínimo privilegio** que necesita, que es la base de cualquier sistema seguro.",
        },
        { type: "h2", text: "Usuarios y grupos" },
        {
          type: "p",
          text: "Los usuarios se definen en `/etc/passwd` (nombre, UID, GID principal, directorio y shell), sus contraseñas cifradas en `/etc/shadow` (solo legible por root) y los grupos en `/etc/group`. El UID 0 es root. Los UID bajos (por debajo de 1000 en la mayoría de distribuciones) son **cuentas de sistema** para servicios, normalmente sin shell de login.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`id                                  # uid=1000(ana) gid=1000(ana) groups=1000(ana),27(sudo),998(docker)
getent passwd ana                   # consulta también LDAP/SSSD, no solo el archivo
sudo useradd --system --no-create-home --shell /usr/sbin/nologin inventario
sudo useradd -m -s /bin/bash -G developers luis
sudo usermod -aG docker ana         # -a: AÑADIR, sin quitar otros grupos
sudo passwd -l exempleado           # bloquear una cuenta
newgrp docker                       # aplicar el grupo nuevo sin cerrar sesión`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`usermod -G grupo usuario` sin `-a` **reemplaza** todos sus grupos suplementarios. Más de un administrador se ha quitado a sí mismo del grupo `sudo` así. Y recuerda que pertenecer al grupo `docker` equivale en la práctica a ser root.",
        },
        { type: "h2", text: "Leer y cambiar permisos" },
        {
          type: "p",
          text: "`ls -l` muestra algo como `-rwxr-x--- 1 deploy www 4096 ...`. El primer carácter es el tipo (`-` archivo, `d` directorio, `l` enlace) y después vienen tres tríos: **dueño**, **grupo** y **otros**. Cada letra vale un bit: `r`=4, `w`=2, `x`=1, de modo que `rwxr-x---` es `750`. En directorios, `r` permite listar, `w` crear y borrar entradas y `x` atravesarlo (entrar o acceder a algo dentro).",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`chmod 640 /etc/myapp/config.env      # rw-r----- : secretos legibles por el grupo
chmod 755 /usr/local/bin/backup.sh   # rwxr-xr-x
chmod u+x,g-w,o= script.sh           # modo simbólico: añadir, quitar, fijar
chmod -R u=rwX,g=rX,o= /srv/app      # X: ejecución solo en directorios (y ya ejecutables)
chown deploy:www /srv/app/index.html
chown -R postgres:postgres /var/lib/postgresql
chgrp developers proyecto/`,
        },
        { type: "h2", text: "umask: los permisos por defecto" },
        {
          type: "p",
          text: "Los programas piden crear archivos con `666` y directorios con `777`; la **umask** quita bits de ese valor. Con la umask típica `022`, los archivos quedan en `644` y los directorios en `755`. Para servicios que manejan datos sensibles, `027` u `077` es más apropiado. En systemd se fija con `UMask=` en la unidad.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`umask          # 0022
umask 027
touch a; mkdir b; ls -ld a b
# -rw-r----- a
# drwxr-x--- b`,
        },
        { type: "h2", text: "Bits especiales y ACLs" },
        {
          type: "list",
          items: [
            "**setuid** (`4xxx`, `u+s`): el ejecutable corre con el UID de su dueño. Así funciona `passwd`. Un binario setuid de root con fallos es una escalada de privilegios: audítalos con `find / -perm -4000`.",
            "**setgid** (`2xxx`, `g+s`): en un directorio, lo creado dentro hereda su grupo. Ideal para carpetas compartidas por un equipo.",
            "**sticky** (`1xxx`, `+t`): en un directorio, solo el dueño de un archivo puede borrarlo. Por eso `/tmp` es `1777`.",
            "**ACLs** (`setfacl`/`getfacl`): permisos para usuarios o grupos adicionales sin cambiar el dueño: `setfacl -m u:auditor:r /var/log/app.log`.",
          ],
        },
        { type: "h2", text: "sudo con criterio" },
        {
          type: "p",
          text: "Trabajar como root de forma permanente es una mala práctica: un error tipográfico tiene consecuencias totales y no queda rastro de quién hizo qué. `sudo` ejecuta comandos concretos con privilegios y lo registra en el journal. Edita siempre con `visudo`, que valida la sintaxis, y coloca tus reglas en archivos separados dentro de `/etc/sudoers.d/`.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`sudo visudo -f /etc/sudoers.d/deploy

# Contenido: el usuario deploy puede reiniciar solo este servicio, sin contraseña
deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart inventario.service

sudo -l -U deploy      # qué puede hacer deploy
sudo -i                # shell de root con entorno limpio (úsalo poco)`,
          caption: "Reglas con ruta absoluta y argumentos fijos; los comodines en sudoers suelen abrir escaladas.",
        },
        {
          type: "p",
          text: "Cuando algo falle con «Permission denied», recorre la ruta completa: para leer `/srv/app/config/db.yml` hace falta permiso `x` en `/srv`, `/srv/app` y `/srv/app/config`, además de `r` en el archivo. `namei -l /srv/app/config/db.yml` muestra los permisos de cada componente de una vez y suele encontrar el directorio culpable en segundos.",
        },
      ],
      keyTakeaways: [
        "Cada proceso corre como un usuario y grupos; cada archivo tiene dueño, grupo y tres tríos `rwx`.",
        "En octal `r`=4, `w`=2, `x`=1; la umask quita bits a los permisos por defecto.",
        "setgid en directorios comparte grupo; sticky protege el borrado; setuid es un riesgo que hay que auditar.",
        "Usa `usermod -aG`, edita sudoers con `visudo` en `/etc/sudoers.d/` y concede comandos concretos.",
      ],
    },
    {
      slug: "linux-procesos-y-senales",
      title: "Procesos y señales: ps, kill, prioridades y /proc",
      summary:
        "Entiende cómo nacen y mueren los procesos en Linux, sus estados, cómo inspeccionarlos con ps y /proc, y cómo enviar señales y ajustar prioridades.",
      skillId: "linux",
      level: "principiante",
      minutes: 17,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Un **proceso** es un programa en ejecución con su propia memoria, descriptores de archivo, usuario y un identificador único: el **PID**. Todos forman un árbol: cada proceso tiene un padre (**PPID**) y el PID 1, normalmente `systemd`, es la raíz. Cuando un servicio se cuelga, consume demasiada memoria o no arranca, lo primero que harás es mirar sus procesos.",
        },
        { type: "h2", text: "fork, exec y el árbol de procesos" },
        {
          type: "p",
          text: "Linux crea procesos en dos pasos: `fork()` duplica el proceso actual y `exec()` reemplaza el programa del hijo por otro. Así es como tu shell lanza `ls`. El hijo hereda el entorno, el directorio actual y los descriptores abiertos. Cuando termina, queda como **zombi** hasta que el padre lee su código de salida con `wait()`; si el padre muere antes, el hijo queda **huérfano** y lo adopta el PID 1 (o un *subreaper*).",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`ps aux                          # todos los procesos, formato BSD
ps -ef --forest                 # árbol con PPID
ps -eo pid,ppid,user,stat,%cpu,%mem,rss,etime,cmd --sort=-%mem | head
pgrep -a nginx                  # PIDs y línea de comandos por nombre
pstree -p $(pgrep -o sshd)      # árbol a partir de un proceso`,
        },
        { type: "h2", text: "Estados de un proceso" },
        {
          type: "list",
          items: [
            "**R**: ejecutándose o listo para ejecutarse.",
            "**S**: durmiendo de forma interrumpible, esperando un evento (lo normal en un servidor ocioso).",
            "**D**: durmiendo de forma **no interrumpible**, casi siempre esperando E/S de disco o de red (NFS). No responde ni a SIGKILL hasta que la E/S termine.",
            "**Z**: zombi; ya terminó y espera a que su padre lo recoja.",
            "**T**: detenido (Ctrl+Z o SIGSTOP).",
            "Modificadores en `STAT`: `s` líder de sesión, `l` multihilo, `+` en primer plano, `<` alta prioridad, `N` baja prioridad.",
          ],
        },
        { type: "h2", text: "Señales" },
        {
          type: "p",
          text: "Las señales son notificaciones asíncronas que el kernel entrega a un proceso. El proceso puede capturarlas y reaccionar, ignorarlas o dejar la acción por defecto, salvo **SIGKILL** y **SIGSTOP**, que no se pueden capturar. La forma profesional de detener algo es pedirlo con SIGTERM, dar tiempo y solo entonces forzar con SIGKILL; es lo que hacen systemd, Docker y Kubernetes.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`kill 4321              # SIGTERM (15): termina ordenadamente
kill -HUP $(pgrep -o nginx)   # SIGHUP: nginx recarga su configuración
kill -USR1 4321        # señal de usuario; muchos programas reabren logs
kill -9 4321           # SIGKILL: último recurso, sin limpieza
pkill -u ana -f 'python worker.py'   # por usuario y línea de comandos
kill -l                # lista de señales`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`kill -9` como primera opción deja archivos de lock, transacciones a medias y conexiones sin cerrar. Además, no sirve con procesos en estado `D` (esperan al kernel) ni con zombis (ya están muertos): en esos casos hay que resolver la E/S bloqueada o reiniciar al padre.",
        },
        { type: "h2", text: "/proc/PID: la radiografía de un proceso" },
        {
          type: "code",
          lang: "bash",
          code: sh`pid=$(pgrep -o postgres)
cat /proc/$pid/status | grep -E 'State|VmRSS|Threads'
tr '\0' ' ' < /proc/$pid/cmdline; echo   # línea de comandos exacta
sudo tr '\0' '\n' < /proc/$pid/environ    # variables de entorno
sudo ls -l /proc/$pid/fd | wc -l          # descriptores abiertos
cat /proc/$pid/limits | grep 'open files' # límite de descriptores
sudo ls -l /proc/$pid/cwd                 # directorio de trabajo`,
          caption: "Muy útil cuando un servicio falla con \"Too many open files\".",
        },
        { type: "h2", text: "Prioridades y trabajos" },
        {
          type: "p",
          text: "El planificador reparte CPU según la prioridad **nice**, de -20 (más prioridad) a 19 (menos). Un usuario normal solo puede bajar la prioridad de sus procesos. Para tareas pesadas que no deben molestar a producción, como backups o compresiones, combina `nice` para CPU con `ionice` para disco. En la terminal, `Ctrl+Z` detiene un trabajo, `bg` lo continúa en segundo plano y `fg` lo trae de vuelta.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`nice -n 10 ionice -c3 tar -czf /backups/home.tgz /home   # baja prioridad de CPU y E/S
renice -n 5 -p 4321
nohup ./tarea-larga.sh > tarea.log 2>&1 &   # sobrevive al cierre de la sesión
systemd-run --user --scope -p MemoryMax=1G ./experimento.sh   # con límite de memoria`,
        },
        {
          type: "p",
          text: "Para tareas largas en servidores remotos, `tmux` es mejor que `nohup`: puedes desconectarte y volver a la sesión. Y para algo que deba ejecutarse siempre, la respuesta no es `nohup` sino una unidad de systemd, como verás en el módulo intermedio.",
        },
      ],
      keyTakeaways: [
        "Los procesos forman un árbol con PID y PPID; se crean con `fork` + `exec` y el padre recoge su salida con `wait`.",
        "Estados clave: R, S, D (E/S no interrumpible), Z (zombi) y T (detenido).",
        "Detén con SIGTERM y espera; SIGKILL es el último recurso y no funciona con zombis ni con procesos en D.",
        "`/proc/PID` revela línea de comandos, entorno, descriptores y límites de cualquier proceso.",
      ],
    },
    {
      slug: "linux-gestion-de-paquetes-apt-y-dnf",
      title: "Gestión de paquetes con APT y DNF",
      summary:
        "Instala, actualiza y audita software con APT y DNF, entiende repositorios y firmas, fija versiones y automatiza los parches de seguridad.",
      skillId: "linux",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Un gestor de paquetes instala software desde **repositorios firmados**, resuelve dependencias, registra qué archivo pertenece a qué paquete y permite actualizar todo el sistema con un comando. Instalar a mano compilando o copiando binarios rompe todas esas garantías. Las dos familias que encontrarás en servidores son **APT** (Debian, Ubuntu) y **DNF** (Fedora, RHEL, Rocky, AlmaLinux, Amazon Linux 2023).",
        },
        { type: "h2", text: "Operaciones del día a día" },
        {
          type: "code",
          lang: "bash",
          code: sh`# Debian / Ubuntu
sudo apt update                      # refresca los índices de los repositorios
sudo apt install -y nginx postgresql-client
sudo apt upgrade                     # actualiza lo instalado
sudo apt full-upgrade                # permite añadir/quitar dependencias
apt search ripgrep; apt show nginx
sudo apt remove nginx; sudo apt purge nginx   # purge borra también la configuración
sudo apt autoremove                  # dependencias huérfanas

# Fedora / RHEL
sudo dnf install -y nginx
sudo dnf upgrade --refresh
dnf info nginx; dnf search ripgrep
sudo dnf history; sudo dnf history undo 42   # deshacer una transacción`,
        },
        {
          type: "callout",
          tone: "info",
          text: "`apt update` no actualiza nada instalado: solo descarga la lista de versiones disponibles. Es `apt upgrade` quien instala las nuevas versiones. En Dockerfiles, haz `apt-get update && apt-get install` en la misma capa para no usar índices obsoletos de la caché.",
        },
        { type: "h2", text: "Preguntas forenses" },
        {
          type: "code",
          lang: "bash",
          code: sh`dpkg -S /usr/sbin/nginx         # ¿qué paquete instaló este archivo?
dpkg -L nginx-core               # ¿qué archivos instaló este paquete?
apt-cache policy openssl         # versión instalada y candidatas por repositorio
dpkg --verify openssh-server     # archivos modificados respecto al paquete

rpm -qf /usr/sbin/nginx          # equivalentes en RPM
rpm -ql nginx
rpm -Va                          # verificar todo el sistema
dnf repoquery --whatrequires openssl-libs`,
        },
        {
          type: "p",
          text: "`dpkg --verify` y `rpm -Va` comparan los archivos instalados con las sumas que trae el paquete. Son una herramienta rápida para detectar binarios alterados tras un incidente, aunque un atacante con root podría falsear también la base de datos; para garantías fuertes se usan herramientas como AIDE o imágenes inmutables. También responden a la pregunta inversa, muy útil en auditorías: qué hay instalado que nadie recuerda haber pedido (`apt list --installed`, `dnf list installed`).",
        },
        { type: "h2", text: "Repositorios y firmas" },
        {
          type: "p",
          text: "Cada repositorio firma sus metadatos con una clave GPG. Cuando añades un repositorio de terceros (Docker, PostgreSQL, Node), la práctica actual es guardar su clave en `/etc/apt/keyrings/` y referenciarla solo para ese repositorio con `signed-by`. El antiguo `apt-key add` daba a esa clave confianza para **todos** los repositorios y está obsoleto.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo tee /etc/apt/keyrings/docker.asc > /dev/null
cat <<EOF | sudo tee /etc/apt/sources.list.d/docker.sources
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "$VERSION_CODENAME")
Components: stable
Signed-By: /etc/apt/keyrings/docker.asc
EOF
sudo apt update`,
          caption: "Formato deb822 (`.sources`), el predeterminado desde Ubuntu 24.04 y Debian 13.",
        },
        {
          type: "p",
          text: "Antes de añadir un repositorio de terceros, pregúntate si lo necesitas: cada repositorio es un proveedor con permiso para instalar código como root en tu servidor en la próxima actualización. Prefiere los repositorios oficiales de la distribución o del propio fabricante, documenta por qué está cada uno y elimina los que ya no uses de `/etc/apt/sources.list.d/` o `/etc/yum.repos.d/`.",
        },
        { type: "h2", text: "Versiones fijas y parches automáticos" },
        {
          type: "list",
          items: [
            "Para que una actualización no cambie una versión crítica: `sudo apt-mark hold postgresql-16` o, en DNF, el plugin `versionlock`.",
            "Instala versiones concretas cuando necesites reproducibilidad: `apt install nginx=1.24.0-2ubuntu7`.",
            "Activa los parches de seguridad automáticos con `unattended-upgrades` (Debian/Ubuntu) o `dnf-automatic` (RHEL). Los parches de seguridad sin aplicar son una de las causas más comunes de intrusión.",
            "Reinicia cuando el kernel o bibliotecas como `glibc` u `openssl` se actualizan: `needrestart` (Debian) o `dnf needs-restarting -r` te dicen qué servicios o si el sistema completo lo necesitan.",
          ],
        },
        {
          type: "p",
          text: "Snap y Flatpak empaquetan aplicaciones con sus dependencias, algo útil en escritorio, pero en servidores lo habitual es combinar paquetes del sistema para la base y **contenedores** para las aplicaciones. Así el sistema operativo se actualiza con el ritmo de la distribución y cada aplicación lleva sus propias versiones sin conflictos.",
        },
      ],
      keyTakeaways: [
        "APT (Debian/Ubuntu) y DNF (RHEL/Fedora) instalan desde repositorios firmados y resuelven dependencias.",
        "`apt update` refresca índices; `apt upgrade` actualiza. En Docker, van en la misma capa.",
        "`dpkg -S`/`rpm -qf` dicen de qué paquete viene un archivo; `--verify`/`-Va` detectan cambios.",
        "Guarda claves de terceros con `signed-by`, fija versiones críticas y automatiza los parches de seguridad.",
      ],
    },

    // ───────────────────────────── Intermedio ─────────────────────────────
    {
      slug: "linux-systemd-y-journald",
      title: "systemd y journald: servicios que se gestionan solos",
      summary:
        "Gestiona servicios con systemctl, escribe y personaliza unidades, entiende dependencias y targets, y consulta logs con journalctl como un profesional.",
      skillId: "linux",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "**systemd** es el PID 1 en casi todas las distribuciones actuales. Arranca el sistema, supervisa servicios, los reinicia si fallan, gestiona sus límites de recursos mediante cgroups y recoge sus logs con **journald**. Si despliegas algo en una VM, tarde o temprano escribirás una unidad de systemd; hacerlo bien te ahorra scripts de arranque, `nohup` y crons de vigilancia.",
        },
        { type: "h2", text: "systemctl en el día a día" },
        {
          type: "code",
          lang: "bash",
          code: sh`systemctl status nginx              # estado, PID, cgroup y últimas líneas de log
sudo systemctl start|stop|restart nginx
sudo systemctl reload nginx         # recarga la configuración sin cortar conexiones
sudo systemctl enable --now nginx   # arrancar ahora y en cada arranque
systemctl is-active nginx; systemctl is-enabled nginx
systemctl list-units --type=service --state=failed
systemctl cat nginx                 # la unidad efectiva, con overrides
systemctl list-dependencies multi-user.target`,
        },
        { type: "h2", text: "Anatomía de una unidad de servicio" },
        {
          type: "p",
          text: "Las unidades del sistema de paquetes viven en `/usr/lib/systemd/system/`; las tuyas y las personalizaciones van en `/etc/systemd/system/`, que tiene prioridad. Un archivo `.service` tiene tres secciones: `[Unit]` describe la unidad y su orden, `[Service]` cómo ejecutarla y `[Install]` en qué *target* se activa con `enable`.",
        },
        {
          type: "code",
          lang: "ini",
          code: sh`# /etc/systemd/system/api.service
[Unit]
Description=API de pedidos
Wants=network-online.target
After=network-online.target postgresql.service

[Service]
Type=simple
User=api
Group=api
WorkingDirectory=/opt/api
EnvironmentFile=/etc/api/api.env
ExecStart=/opt/api/bin/api --port 8080
Restart=on-failure
RestartSec=3
TimeoutStopSec=20
LimitNOFILE=65536
# Endurecimiento
NoNewPrivileges=yes
PrivateTmp=yes
ProtectSystem=strict
ReadWritePaths=/var/lib/api
ProtectHome=yes

[Install]
WantedBy=multi-user.target`,
        },
        {
          type: "list",
          items: [
            "**`After=`** solo ordena el arranque; **`Wants=`** o **`Requires=`** hacen que la otra unidad se active. Normalmente necesitas ambos.",
            "**`Type=simple`** (por defecto) asume que el proceso no se va a segundo plano. Para demonios que notifican cuando están listos se usa `Type=notify`; `forking` es para programas antiguos que se demonizan solos.",
            "**`Restart=on-failure`** reinicia si el proceso sale con error o muere por una señal; `always` también si sale con 0.",
            "**`ExecStart=`** requiere ruta absoluta y no pasa por una shell: no hay pipes, redirecciones ni `$(...)`.",
            "Con `ProtectSystem=strict` todo el sistema de archivos es de solo lectura salvo lo que declares en `ReadWritePaths=`.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para personalizar una unidad de un paquete, no la edites en `/usr/lib`: usa `sudo systemctl edit nginx`, que crea un *drop-in* en `/etc/systemd/system/nginx.service.d/override.conf` y sobrevive a las actualizaciones. Tras crear o cambiar archivos a mano, ejecuta `sudo systemctl daemon-reload`.",
        },
        {
          type: "p",
          text: "Cuando un servicio no arranca, el flujo de diagnóstico es casi siempre el mismo: `systemctl status` para ver el código de salida y las últimas líneas, `journalctl -u servicio -b --no-pager` para el log completo de este arranque y `systemd-analyze verify /etc/systemd/system/servicio.service` para detectar directivas mal escritas. Si systemd lo reinicia en bucle hasta marcarlo como fallido, ajusta `StartLimitBurst=` y `StartLimitIntervalSec=` en `[Unit]` y limpia el estado con `systemctl reset-failed`. Un detalle frecuente: `EnvironmentFile=` no admite comillas ni `export` como un script de shell, solo líneas `CLAVE=valor`.",
        },
        { type: "h2", text: "Targets y arranque" },
        {
          type: "p",
          text: "Los **targets** agrupan unidades y sustituyen a los antiguos *runlevels*: `multi-user.target` es un servidor sin entorno gráfico y `graphical.target` uno con escritorio. `systemd-analyze blame` muestra qué tarda en arrancar y `systemd-analyze security api.service` puntúa el aislamiento de tu servicio y sugiere directivas de endurecimiento.",
        },
        { type: "h2", text: "journalctl: los logs de todo" },
        {
          type: "code",
          lang: "bash",
          code: sh`journalctl -u api -f                    # seguir los logs de una unidad
journalctl -u api --since "10 min ago"  # ventana temporal
journalctl -u api -b -p warning         # este arranque, prioridad warning o peor
journalctl -b -1 -p err                 # errores del arranque anterior
journalctl -k                           # mensajes del kernel (como dmesg)
journalctl _PID=4321                    # por campo estructurado
journalctl -u api -o json-pretty -n 5   # salida JSON con todos los campos
journalctl --disk-usage
sudo journalctl --vacuum-time=14d       # borrar entradas antiguas`,
        },
        {
          type: "p",
          text: "Todo lo que tu servicio escriba en stdout y stderr termina en el journal, etiquetado con la unidad, el PID y la hora. Por eso, en un servicio gestionado por systemd, lo más sencillo es **escribir logs a stdout** y dejar que journald los recoja, rote y reenvíe. Si `/var/log/journal` no existe, el journal es volátil y se pierde al reiniciar: créalo o configura `Storage=persistent` en `/etc/systemd/journald.conf`.",
        },
      ],
      keyTakeaways: [
        "systemd arranca, supervisa y limita servicios; `systemctl enable --now` los activa ahora y en el arranque.",
        "Tus unidades van en `/etc/systemd/system/`; personaliza las de paquetes con `systemctl edit` y recarga con `daemon-reload`.",
        "`After=` ordena y `Wants=` activa; `Restart=on-failure` y las directivas `Protect*` dan resiliencia y aislamiento.",
        "`journalctl -u`, `-f`, `--since`, `-p` y `-b` filtran los logs; activa el almacenamiento persistente.",
      ],
    },
    {
      slug: "linux-redes-ip-ss-dig-y-curl",
      title: "Redes en Linux: ip, ss, dig y curl para diagnosticar",
      summary:
        "Diagnostica problemas de red capa por capa: interfaces y rutas con ip, puertos con ss, DNS con dig, HTTP con curl y reglas de firewall con nftables.",
      skillId: "linux",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "«No conecta» es el reporte de incidente más ambiguo que existe. Puede ser la interfaz, la ruta, el DNS, un firewall, un servicio que escucha en la dirección equivocada o un certificado vencido. La forma eficiente de diagnosticar es **ir capa por capa**, de abajo arriba, con una herramienta para cada una. Las herramientas modernas son `ip` y `ss`, que reemplazan a `ifconfig`, `route` y `netstat`.",
        },
        { type: "h2", text: "Interfaces y rutas con ip" },
        {
          type: "code",
          lang: "bash",
          code: sh`ip -br addr                     # resumen: interfaz, estado y direcciones
ip addr show dev eth0
ip -br link                     # estado físico/lógico (UP/DOWN)
ip route                        # tabla de rutas; "default via" es la puerta de enlace
ip route get 10.20.0.15         # qué ruta e interfaz usaría el kernel
ip neigh                        # tabla ARP/NDP (vecinos en la red local)
sudo ip addr add 10.0.0.50/24 dev eth1   # temporal: se pierde al reiniciar`,
        },
        {
          type: "p",
          text: "Los cambios con `ip` no persisten. La configuración permanente depende de la distribución: **netplan** en Ubuntu (YAML en `/etc/netplan/`), **NetworkManager** (`nmcli`) en RHEL y Fedora, o **systemd-networkd**. En la nube, la red suele venir configurada por DHCP y cloud-init, y lo que cambias son los grupos de seguridad del proveedor.",
        },
        { type: "h2", text: "Puertos y conexiones con ss" },
        {
          type: "code",
          lang: "bash",
          code: sh`sudo ss -tlnp                   # TCP en escucha, numérico, con proceso
sudo ss -ulnp                   # UDP en escucha
ss -tn state established '( dport = :5432 )'   # conexiones a PostgreSQL
ss -s                           # resumen de sockets por estado
ss -tan | awk 'NR>1 {print $1}' | sort | uniq -c   # conteo por estado (TIME-WAIT...)`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un clásico: el servicio funciona con `curl localhost:8080` pero no desde fuera. Mira la columna de dirección local en `ss -tlnp`: si dice `127.0.0.1:8080`, solo escucha en loopback. Debe escuchar en `0.0.0.0` (o `[::]`) o en la IP de la interfaz, y además el firewall debe permitir el puerto.",
        },
        { type: "h2", text: "DNS con dig" },
        {
          type: "code",
          lang: "bash",
          code: sh`dig api.ejemplo.com +short           # respuesta corta
dig api.ejemplo.com A AAAA            # tipos de registro concretos
dig @1.1.1.1 api.ejemplo.com          # preguntar a un resolvedor específico
dig +trace ejemplo.com                # seguir la delegación desde la raíz
dig -x 203.0.113.10 +short            # DNS inverso
resolvectl status                     # resolvedores en uso con systemd-resolved
getent hosts api.ejemplo.com          # cómo resuelve el sistema (incluye /etc/hosts)`,
        },
        {
          type: "p",
          text: "`dig` consulta DNS directamente, pero las aplicaciones usan la biblioteca del sistema, que también mira `/etc/hosts` según `/etc/nsswitch.conf`. Si `dig` y tu app no coinciden, compara con `getent hosts`. Con systemd-resolved, `/etc/resolv.conf` apunta a `127.0.0.53` y los resolvedores reales se ven con `resolvectl`.",
        },
        { type: "h2", text: "HTTP y TLS con curl" },
        {
          type: "code",
          lang: "bash",
          code: sh`curl -v https://api.ejemplo.com/health          # cabeceras, TLS y conexión
curl -fsS -o /dev/null -w '%{http_code} %{time_connect} %{time_starttransfer} %{time_total}\n' https://api.ejemplo.com/
curl --resolve api.ejemplo.com:443:10.0.0.12 https://api.ejemplo.com/  # saltarse el DNS
curl -I https://ejemplo.com                      # solo cabeceras
openssl s_client -connect api.ejemplo.com:443 -servername api.ejemplo.com </dev/null 2>/dev/null | openssl x509 -noout -dates -subject
nc -zv db.interna 5432                           # ¿el puerto TCP acepta conexiones?`,
          caption: "`-w` con tiempos separa la latencia de conexión de la del servidor.",
        },
        { type: "h2", text: "Firewall" },
        {
          type: "p",
          text: "El firewall del kernel es **nftables** (sucesor de iptables). En la práctica lo gestionarás con una capa más amigable: `ufw` en Ubuntu o `firewalld` en RHEL. La política sensata es denegar todo el tráfico entrante por defecto y abrir solo los puertos necesarios.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`sudo ufw default deny incoming && sudo ufw default allow outgoing
sudo ufw allow OpenSSH && sudo ufw allow 443/tcp && sudo ufw enable
sudo firewall-cmd --add-service=https --permanent && sudo firewall-cmd --reload
sudo nft list ruleset           # las reglas reales, sea cual sea la herramienta`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            "¿La interfaz está `UP` y tiene IP? (`ip -br addr`)",
            "¿Hay ruta al destino? (`ip route get`, `ping`, `tracepath`)",
            "¿El nombre resuelve a la IP esperada? (`dig`, `getent hosts`)",
            "¿El puerto acepta conexiones? (`nc -zv`, `ss -tlnp` en el servidor, firewall)",
            "¿La aplicación responde bien? (`curl -v`, certificados, logs del servicio)",
          ],
        },
      ],
      keyTakeaways: [
        "Diagnostica de abajo arriba: interfaz, ruta, DNS, puerto y aplicación.",
        "`ip -br addr`, `ip route get` y `ss -tlnp` reemplazan a `ifconfig`, `route` y `netstat`.",
        "Un servicio que escucha en `127.0.0.1` no es accesible desde fuera aunque el firewall lo permita.",
        "`dig` y `getent hosts` pueden diferir; `curl -v` y `-w` muestran TLS y tiempos.",
      ],
    },
    {
      slug: "linux-almacenamiento-discos-y-montajes",
      title: "Almacenamiento: discos, sistemas de archivos, fstab y LVM",
      summary:
        "Prepara y monta discos con lsblk, mkfs y fstab usando UUID, analiza el espacio con df y du, entiende los inodos y amplía volúmenes con LVM.",
      skillId: "linux",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un disco lleno es una de las causas más frecuentes de caídas: las bases de datos dejan de escribir, los logs se pierden y los servicios fallan de formas extrañas. Saber añadir un volumen, montarlo de forma persistente, encontrar qué ocupa el espacio y ampliar un sistema de archivos en caliente son habilidades básicas de cualquier persona que opere servidores.",
        },
        { type: "h2", text: "Ver qué hay" },
        {
          type: "code",
          lang: "bash",
          code: sh`lsblk -f                 # discos, particiones, sistema de archivos, UUID y montaje
sudo blkid /dev/nvme1n1  # UUID y tipo de un dispositivo
df -hT                   # espacio usado por sistema de archivos
df -i                    # inodos usados
findmnt /var             # de qué dispositivo viene /var`,
        },
        {
          type: "p",
          text: "Los nombres como `/dev/sdb` o `/dev/nvme1n1` dependen del orden en que el kernel detecta los dispositivos y **pueden cambiar** entre reinicios, sobre todo en la nube. Por eso, para montar de forma persistente se usa el **UUID** del sistema de archivos o una etiqueta, nunca el nombre del dispositivo.",
        },
        { type: "h2", text: "Preparar y montar un disco nuevo" },
        {
          type: "code",
          lang: "bash",
          code: sh`# 1. Particionar (una partición GPT que ocupa todo el disco)
sudo parted -s /dev/nvme1n1 mklabel gpt mkpart datos ext4 0% 100%
# 2. Crear el sistema de archivos
sudo mkfs.ext4 -L datos /dev/nvme1n1p1      # o mkfs.xfs para volúmenes grandes
# 3. Montar y probar
sudo mkdir -p /srv/datos
sudo mount /dev/nvme1n1p1 /srv/datos
# 4. Hacerlo persistente con UUID
uuid=$(sudo blkid -s UUID -o value /dev/nvme1n1p1)
echo "UUID=$uuid /srv/datos ext4 defaults,noatime,nofail 0 2" | sudo tee -a /etc/fstab
sudo systemctl daemon-reload
sudo umount /srv/datos && sudo mount -a && findmnt /srv/datos   # validar fstab`,
          caption: "Valida siempre `/etc/fstab` con `mount -a` antes de reiniciar.",
        },
        {
          type: "p",
          text: "Si el disco viene de la nube, recuerda que el volumen y la instancia tienen ciclos de vida separados: un volumen adicional puede sobrevivir al reemplazo de la máquina, pero solo si está configurado así y si el sistema lo monta por UUID al arrancar en la nueva instancia.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un error en `/etc/fstab` puede dejar el servidor sin arrancar y, en la nube, sin acceso SSH. Usa `nofail` en discos que no sean imprescindibles para el arranque, verifica con `sudo findmnt --verify` y `mount -a`, y ten a mano la consola serie del proveedor.",
        },
        {
          type: "list",
          items: [
            "**ext4**: el valor seguro y versátil; se puede ampliar y reducir (desmontado).",
            "**XFS**: excelente con archivos y volúmenes grandes, predeterminado en RHEL; se puede ampliar pero **no reducir**.",
            "**Btrfs** y **ZFS**: snapshots, compresión y checksums de datos, a cambio de más complejidad operativa.",
            "Opciones de montaje útiles: `noatime` (menos escrituras), `nodev,nosuid,noexec` para `/tmp` o datos subidos por usuarios.",
          ],
        },
        { type: "h2", text: "¿Qué ocupa el espacio?" },
        {
          type: "code",
          lang: "bash",
          code: sh`sudo du -xh --max-depth=1 / 2>/dev/null | sort -h | tail -n 10
sudo du -sh /var/log/* | sort -h | tail
sudo find /var -xdev -type f -size +1G -exec ls -lh {} +
sudo journalctl --disk-usage
docker system df                 # imágenes y volúmenes de Docker
sudo lsof +L1                    # archivos borrados que siguen abiertos`,
        },
        {
          type: "p",
          text: "Si `df` dice que el disco está lleno y `du` no encuentra dónde, casi siempre es un **archivo borrado que un proceso mantiene abierto**: el espacio no se libera hasta que se cierre. `lsof +L1` los muestra; la solución es reiniciar o señalizar el proceso para que reabra sus logs. Para vaciar un log activo sin borrarlo, trúncalo: `sudo truncate -s 0 /var/log/app/app.log`.",
        },
        {
          type: "p",
          text: "El otro caso misterioso es quedarse sin **inodos**: `df -h` muestra espacio libre, pero `df -i` está al 100 %. Suele deberse a millones de archivos diminutos (sesiones, cachés, colas de correo). Encuentra el directorio culpable con `sudo find / -xdev -type d -size +1M` o contando archivos por carpeta.",
        },
        { type: "h2", text: "LVM: volúmenes flexibles" },
        {
          type: "p",
          text: "**LVM** añade una capa entre discos y sistemas de archivos: los discos físicos (PV) se agrupan en un grupo de volúmenes (VG) del que se crean volúmenes lógicos (LV). Así puedes ampliar un volumen añadiendo otro disco, o tomar snapshots, sin reparticionar. Muchas instalaciones de Ubuntu Server y RHEL usan LVM por defecto.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`sudo pvs; sudo vgs; sudo lvs             # estado de cada capa
sudo pvcreate /dev/nvme2n1
sudo vgextend vg0 /dev/nvme2n1           # añadir el disco al grupo
sudo lvextend -r -L +50G /dev/vg0/var    # ampliar el LV y (-r) su sistema de archivos

# En la nube, tras ampliar el disco desde la consola del proveedor:
sudo growpart /dev/nvme0n1 1             # ampliar la partición
sudo resize2fs /dev/nvme0n1p1            # ext4 (para XFS: sudo xfs_growfs /)`,
        },
        {
          type: "p",
          text: "Monitoriza el uso de disco con alertas antes del 80–85 % y del uso de inodos. Ampliar con tiempo es una tarea de cinco minutos; hacerlo con la base de datos caída es un incidente.",
        },
      ],
      keyTakeaways: [
        "`lsblk -f`, `blkid` y `df -hT` muestran discos, sistemas de archivos y uso.",
        "Monta en `/etc/fstab` por UUID, con `nofail` si no es crítico, y valida con `mount -a`.",
        "Espacio «fantasma»: archivos borrados aún abiertos (`lsof +L1`) o inodos agotados (`df -i`).",
        "LVM y `growpart` + `resize2fs`/`xfs_growfs` permiten ampliar volúmenes en caliente.",
      ],
    },

    // ───────────────────────────── Avanzado ─────────────────────────────
    {
      slug: "linux-logs-rsyslog-y-logrotate",
      title: "Logs en Linux: journald, rsyslog y logrotate",
      summary:
        "Sabe dónde buscar cada log, configura journald persistente, rota archivos con logrotate sin perder líneas y centraliza los logs fuera del servidor.",
      skillId: "linux",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Cuando algo falla a las tres de la mañana, los logs son la única evidencia. En un sistema Linux conviven dos mundos: el **journal** binario de systemd y los **archivos de texto** en `/var/log` escritos por rsyslog o por las propias aplicaciones. Entender cómo se relacionan, cómo se rotan y cómo sacarlos del servidor evita tanto los discos llenos como los incidentes sin rastro.",
        },
        { type: "h2", text: "Dónde está cada cosa" },
        {
          type: "list",
          items: [
            "**`journalctl`**: todo lo que pasa por systemd (servicios, kernel, arranque). La fuente principal en sistemas modernos.",
            "**`/var/log/syslog`** (Debian/Ubuntu) o **`/var/log/messages`** (RHEL): copia en texto que genera rsyslog, si está instalado.",
            "**`/var/log/auth.log`** o **`/var/log/secure`**: autenticación, `sudo` y `sshd`.",
            "**`/var/log/kern.log`** y `dmesg`: mensajes del kernel, errores de disco, OOM killer.",
            "**`/var/log/nginx/`**, **`/var/log/postgresql/`**: logs propios de aplicaciones que escriben archivos.",
            "**`/var/log/apt/history.log`** o `dnf history`: qué se instaló y cuándo.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: sh`sudo dmesg -T --level=err,warn | tail -n 20            # errores del kernel con fecha legible
journalctl -k --since today | grep -i -E 'oom|killed process'
sudo grep 'Accepted' /var/log/auth.log | awk '{print $9, $11}' | sort | uniq -c
journalctl _COMM=sudo --since "-24h"                  # uso de sudo en el último día
journalctl -u nginx -o cat --since "-1h" | grep -c ' 502 '`,
        },
        { type: "h2", text: "journald bien configurado" },
        {
          type: "code",
          lang: "ini",
          code: sh`# /etc/systemd/journald.conf.d/50-forja.conf
[Journal]
Storage=persistent
SystemMaxUse=2G
SystemKeepFree=10%
MaxRetentionSec=30day
RateLimitIntervalSec=30s
RateLimitBurst=10000`,
          caption: "Tras cambiarlo: `sudo systemctl restart systemd-journald`.",
        },
        {
          type: "p",
          text: "`SystemMaxUse` y `SystemKeepFree` evitan que el journal llene el disco, y el límite de frecuencia protege al sistema de un servicio que entra en bucle escribiendo errores. Si ves mensajes como «Suppressed N messages», el límite está descartando líneas: súbelo para ese caso o, mejor, arregla la causa del ruido.",
        },
        { type: "h2", text: "logrotate para archivos de texto" },
        {
          type: "p",
          text: "Las aplicaciones que escriben archivos necesitan **rotación**: renombrar el log actual, comprimir los antiguos y borrar los que superan la retención. `logrotate` se ejecuta a diario (por un timer de systemd o por cron) y lee su configuración de `/etc/logrotate.d/`. El punto delicado es cómo se entera la aplicación de que debe escribir en un archivo nuevo.",
        },
        {
          type: "code",
          lang: "text",
          code: sh`# /etc/logrotate.d/api
/var/log/api/*.log {
    daily
    rotate 14
    maxsize 500M
    compress
    delaycompress
    missingok
    notifempty
    create 0640 api adm
    sharedscripts
    postrotate
        systemctl kill -s USR1 --kill-whom=main api.service 2>/dev/null || true
    endscript
}`,
        },
        {
          type: "list",
          items: [
            "Con `postrotate` + una señal (USR1, HUP), la aplicación **reabre** su archivo de log. Es la opción correcta si la app lo soporta (nginx lo hace con USR1).",
            "`copytruncate` copia el archivo y lo trunca en el sitio, para apps que no saben reabrir logs; a cambio, puede perder las líneas escritas entre la copia y el truncado.",
            "`delaycompress` deja sin comprimir la rotación más reciente, por si el proceso aún escribe en ella.",
            "Prueba sin aplicar cambios con `sudo logrotate -d /etc/logrotate.d/api` y fuerza una rotación con `-f`.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si controlas la aplicación, la opción más simple en un servidor con systemd es escribir a stdout en **JSON estructurado** y dejar que journald gestione rotación y retención. Así puedes filtrar por campos y reenviar los logs sin parsear texto libre.",
        },
        { type: "h2", text: "Sacar los logs del servidor" },
        {
          type: "p",
          text: "Un log que solo existe en el servidor desaparece cuando la máquina se reemplaza y es lo primero que un atacante borra. En producción, reenvía los logs a un sistema central: agentes como **Vector**, **Fluent Bit** o **OpenTelemetry Collector** leen del journal y de archivos y envían a Loki, Elasticsearch o el servicio de logs de tu nube. Con rsyslog también puedes reenviar por TCP con TLS.",
        },
        {
          type: "code",
          lang: "text",
          code: sh`# /etc/rsyslog.d/90-remoto.conf — reenvío fiable con cola en disco
*.* action(type="omfwd" target="logs.interna" port="6514" protocol="tcp"
           StreamDriver="gtls" StreamDriverMode="1" StreamDriverAuthMode="x509/name"
           queue.type="LinkedList" queue.filename="fwd" queue.saveOnShutdown="on"
           action.resumeRetryCount="-1")`,
        },
        {
          type: "p",
          text: "Define también qué **no** debe aparecer en los logs: contraseñas, tokens, números de tarjeta y datos personales innecesarios. Un log centralizado con secretos es una fuga de datos esperando a ocurrir; filtra en origen y restringe quién puede consultar los logs de autenticación.",
        },
      ],
      keyTakeaways: [
        "journald es la fuente principal; `/var/log` guarda texto de rsyslog y de las aplicaciones.",
        "Configura journald persistente con límites de tamaño y retención.",
        "logrotate con `postrotate` + señal es lo ideal; `copytruncate` es el plan B con riesgo de perder líneas.",
        "Centraliza los logs fuera del servidor y nunca registres secretos.",
      ],
    },
    {
      slug: "linux-tareas-programadas-cron-y-timers",
      title: "Tareas programadas con cron y timers de systemd",
      summary:
        "Programa tareas fiables con cron y timers de systemd: sintaxis, entorno, solapamientos, registro de errores y cuándo elegir cada opción.",
      skillId: "linux",
      level: "avanzado",
      minutes: 17,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Backups, limpieza de temporales, renovación de certificados, informes nocturnos: todo servidor ejecuta tareas periódicas. **cron** es el clásico universal y los **timers de systemd** son la alternativa moderna, con logs, dependencias y límites de recursos integrados. Ambos fallan de la misma forma cuando se configuran a la ligera: en silencio.",
        },
        { type: "h2", text: "La sintaxis de cron" },
        {
          type: "code",
          lang: "text",
          code: sh`# ┌ minuto (0-59)
# │ ┌ hora (0-23)
# │ │ ┌ día del mes (1-31)
# │ │ │ ┌ mes (1-12)
# │ │ │ │ ┌ día de la semana (0-7, 0 y 7 = domingo)
# │ │ │ │ │
  30 2 * * *     /usr/local/bin/backup.sh          # todos los días a las 02:30
  */15 * * * *   /usr/local/bin/healthcheck.sh     # cada 15 minutos
  0 9 * * 1-5    /usr/local/bin/informe.sh         # laborables a las 09:00
  0 0 1 * *      /usr/local/bin/facturacion.sh     # el día 1 de cada mes
  @reboot        /usr/local/bin/al-arrancar.sh`,
        },
        {
          type: "list",
          items: [
            "`crontab -e` edita las tareas de tu usuario; `crontab -l` las lista. Las de root, con `sudo crontab -e`.",
            "Los archivos en `/etc/cron.d/` tienen un **campo extra de usuario** después de los cinco de tiempo.",
            "Si especificas día del mes y día de la semana a la vez, cron ejecuta cuando se cumple **cualquiera** de los dos, no ambos.",
            "Herramientas como crontab.guru ayudan a leer expresiones, pero pruébalas siempre en el servidor.",
          ],
        },
        { type: "h2", text: "Por qué tu cron funciona a mano pero no en cron" },
        {
          type: "p",
          text: "Cron ejecuta con un entorno mínimo: un `PATH` reducido (a menudo solo `/usr/bin:/bin`), sin tus variables de `.bashrc`, con `sh` en lugar de Bash, en el directorio personal y sin terminal. Además, `%` tiene un significado especial en la línea de crontab (salto de línea) y debe escaparse. La solución robusta: que la línea de cron llame a un script con ruta absoluta que establezca todo lo que necesita.",
        },
        {
          type: "code",
          lang: "text",
          code: sh`SHELL=/bin/bash
PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
MAILTO=""

# Sin solapamientos (flock), con log y prioridad baja
30 2 * * * flock -n /run/lock/backup.lock nice -n 10 /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1

# % debe escaparse dentro de crontab
0 3 * * * /usr/local/bin/archivar.sh "$(date +\%F)"`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Una tarea que tarda más que su intervalo se acumula: cada ejecución nueva compite con la anterior hasta tumbar el servidor. Protege toda tarea con `flock -n` y monitoriza que termina: un servicio de *heartbeat* (por ejemplo, un ping a una URL al finalizar) te avisa cuando una tarea deja de ejecutarse, que es el fallo más difícil de notar.",
        },
        { type: "h2", text: "Timers de systemd" },
        {
          type: "p",
          text: "Un timer es un par de unidades: un `.service` con la tarea (normalmente `Type=oneshot`) y un `.timer` con la programación. A cambio de escribir dos archivos obtienes logs en el journal con su código de salida, aislamiento y límites de recursos, dependencias, ejecuciones perdidas recuperables y aleatorización para no lanzar todas las máquinas a la vez.",
        },
        {
          type: "code",
          lang: "ini",
          code: sh`# /etc/systemd/system/backup.service
[Unit]
Description=Backup nocturno de la base de datos

[Service]
Type=oneshot
User=backup
ExecStart=/usr/local/bin/backup.sh
Nice=10
IOSchedulingClass=idle
TimeoutStartSec=2h

# /etc/systemd/system/backup.timer
[Unit]
Description=Programa el backup nocturno

[Timer]
OnCalendar=*-*-* 02:30:00
RandomizedDelaySec=15m
Persistent=true

[Install]
WantedBy=timers.target`,
        },
        {
          type: "code",
          lang: "bash",
          code: sh`sudo systemctl daemon-reload
sudo systemctl enable --now backup.timer
systemctl list-timers                      # próxima y última ejecución
systemd-analyze calendar 'Mon..Fri 09:00'  # validar una expresión OnCalendar
sudo systemctl start backup.service        # ejecutar ahora, para probar
journalctl -u backup.service -n 50         # salida y código de la última ejecución`,
        },
        {
          type: "p",
          text: "`Persistent=true` ejecuta la tarea al arrancar si la máquina estaba apagada en el momento programado, algo que cron no hace (salvo `anacron`). Un servicio `oneshot` además no se lanza dos veces en paralelo: si sigue activo cuando el timer vuelve a dispararse, no se inicia otra instancia.",
        },
        { type: "h2", text: "¿Cuál elegir?" },
        {
          type: "p",
          text: "Usa **cron** para tareas sencillas, en sistemas sin systemd o cuando el equipo ya lo domina. Usa **timers** cuando necesites logs fiables, recuperar ejecuciones perdidas, dependencias (por ejemplo, después de montar un disco) o límites de recursos. En Kubernetes, el equivalente es un `CronJob`, con su propio `concurrencyPolicy` para el mismo problema de solapamientos.",
        },
      ],
      keyTakeaways: [
        "cron usa cinco campos (minuto, hora, día, mes, día de la semana); `/etc/cron.d` añade el usuario.",
        "El entorno de cron es mínimo: fija `PATH` y `SHELL`, usa rutas absolutas y escapa `%`.",
        "Evita solapamientos con `flock -n` y vigila que las tareas realmente terminen.",
        "Los timers de systemd dan logs, `Persistent=true`, aleatorización y límites de recursos.",
      ],
    },
    {
      slug: "linux-diagnostico-de-rendimiento",
      title: "Diagnóstico de rendimiento: top, vmstat, iostat y strace",
      summary:
        "Investiga servidores lentos con el método USE: CPU, memoria, disco y red con top, vmstat, iostat y pidstat, y llamadas al sistema con strace.",
      skillId: "linux",
      level: "avanzado",
      minutes: 24,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "«El servidor va lento» rara vez se resuelve mirando un solo gráfico. Lo que funciona es un método: el **método USE** de Brendan Gregg propone revisar, para cada recurso (CPU, memoria, disco, red), su **U**tilización, su **S**aturación (trabajo en cola) y sus **E**rrores. Con un puñado de herramientas presentes en cualquier servidor, en pocos minutos sabes dónde está el cuello de botella.",
        },
        { type: "h2", text: "Los primeros 60 segundos" },
        {
          type: "code",
          lang: "bash",
          code: sh`uptime                    # load average de 1, 5 y 15 minutos
dmesg -T | tail           # errores recientes del kernel: OOM, disco, red
vmstat 1 5                # CPU, memoria, swap y cola de ejecución por segundo
mpstat -P ALL 1 3         # uso por núcleo (¿un solo núcleo al 100 %?)
pidstat 1 3               # CPU por proceso
iostat -xz 1 3            # latencia y utilización por disco
free -h                   # memoria; mira la columna "available"
sar -n DEV 1 3            # tráfico por interfaz
top                       # visión general interactiva`,
          caption: "`mpstat`, `pidstat`, `iostat` y `sar` vienen en el paquete `sysstat`.",
        },
        { type: "h2", text: "CPU y load average" },
        {
          type: "p",
          text: "El **load average** cuenta procesos ejecutándose o esperando CPU **y**, en Linux, también los que esperan E/S no interrumpible (estado D). Compáralo con el número de núcleos (`nproc`): un load de 8 en 8 núcleos es uso completo; en 2 núcleos es saturación. En `top`, la línea de CPU desglosa `us` (código de usuario), `sy` (kernel), `wa` (esperando E/S), `st` (tiempo robado por el hipervisor, típico de VMs con créditos de CPU agotados) y `id` (ocioso).",
        },
        {
          type: "list",
          items: [
            "`us` alto: tu aplicación está calculando. Perfila el proceso (`perf top`, perfiladores del lenguaje).",
            "`sy` alto: demasiadas llamadas al sistema o cambios de contexto; `strace -c` o `perf` ayudan.",
            "`wa` alto con CPU ociosa: el cuello de botella es el disco o el almacenamiento de red.",
            "`st` alto: la VM no recibe la CPU que necesita; el problema está fuera de tu sistema.",
          ],
        },
        { type: "h2", text: "Memoria" },
        {
          type: "code",
          lang: "bash",
          code: sh`free -h
#                total   used   free  shared  buff/cache  available
# Mem:            15Gi   9.1Gi  410Mi   120Mi       6.0Gi      5.8Gi
# Swap:          2.0Gi   1.2Gi  800Mi

vmstat 1        # columnas si/so: páginas que entran/salen del swap por segundo
ps -eo pid,user,rss,cmd --sort=-rss | head
journalctl -k | grep -i 'out of memory'`,
        },
        {
          type: "p",
          text: "Que `free` muestre poca memoria libre es **normal**: Linux usa la RAM sobrante como caché de disco y la devuelve cuando hace falta. La cifra que importa es `available`. Las señales de problema son `si`/`so` sostenidos en `vmstat` (el sistema está intercambiando con el swap y la latencia se dispara) y los mensajes del **OOM killer**, que mata al proceso que considera más prescindible cuando la memoria se agota.",
        },
        { type: "h2", text: "Disco" },
        {
          type: "code",
          lang: "bash",
          code: sh`iostat -xz 1
# Device   r/s    w/s   rkB/s   wkB/s  r_await w_await aqu-sz  %util
# nvme0n1  12.0  850.0   96.0  54000.0    0.40   18.50   15.7   98.0

sudo iotop -oPa           # qué procesos hacen más E/S
pidstat -d 1              # E/S por proceso sin iotop`,
        },
        {
          type: "p",
          text: "En `iostat`, `r_await` y `w_await` son la latencia media en milisegundos, `aqu-sz` el tamaño de la cola y `%util` el tiempo que el dispositivo estuvo ocupado. En SSD y NVMe, `%util` cercano al 100 % no siempre significa saturación porque atienden peticiones en paralelo: fíjate sobre todo en la latencia y la cola. En la nube, revisa además los límites de IOPS y throughput del volumen contratado.",
        },
        { type: "h2", text: "strace: qué hace un proceso" },
        {
          type: "p",
          text: "Cuando un proceso está «colgado» o lento sin razón aparente, `strace` muestra sus **llamadas al sistema**: qué archivos abre, a qué hosts conecta, dónde se bloquea. Tiene un coste alto de rendimiento, así que úsalo durante poco tiempo en producción.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`sudo strace -f -tt -T -p 4321 -e trace=network,openat   # en vivo, con tiempos
sudo strace -c -f -p 4321          # resumen: qué llamadas consumen más tiempo (Ctrl+C)
strace -f -e trace=openat -o /tmp/traza.txt ./app   # ¿qué config busca y no encuentra?
grep ENOENT /tmp/traza.txt | head
sudo cat /proc/4321/stack          # dónde está bloqueado en el kernel (estado D)`,
          caption: "`-T` muestra cuánto tarda cada llamada: un `connect` o `read` de varios segundos señala al culpable.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Para análisis de bajo coste en producción, las herramientas basadas en **eBPF** (`bpftrace`, `bcc-tools` como `execsnoop`, `opensnoop`, `biolatency`, `tcpretrans`) observan el kernel con un impacto mínimo. `perf` perfila CPU y genera flame graphs. Son el siguiente nivel cuando las herramientas clásicas no bastan.",
        },
        {
          type: "p",
          text: "Anota lo que miras y lo que descartas: un diagnóstico documentado («CPU 30 %, sin swap, `w_await` 80 ms en el volumen de datos») se puede compartir, revisar y convertir en una alerta para la próxima vez.",
        },
      ],
      keyTakeaways: [
        "Método USE: utilización, saturación y errores de CPU, memoria, disco y red.",
        "Compara el load average con `nproc` y desglosa la CPU en `us`, `sy`, `wa` y `st`.",
        "La memoria que importa es `available`; `si`/`so` sostenidos y el OOM killer indican falta de RAM.",
        "`iostat -xz` revela latencia de disco; `strace` muestra en qué llamada se bloquea un proceso.",
      ],
    },

    // ───────────────────────────── En producción ─────────────────────────────
    {
      slug: "linux-ssh-y-gestion-de-claves",
      title: "SSH y gestión de claves en producción",
      summary:
        "Usa SSH con claves Ed25519, ssh-agent y ~/.ssh/config, salta por bastiones con ProxyJump, restringe claves y endurece sshd sin quedarte fuera.",
      skillId: "linux",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "SSH es la puerta de entrada a tus servidores y, por tanto, el objetivo más atacado de internet: cualquier IP pública con el puerto 22 abierto recibe intentos de fuerza bruta en minutos. Usarlo bien implica claves en lugar de contraseñas, una configuración cliente cómoda, saber cómo verificar la identidad del servidor y un `sshd` endurecido. También implica gestionar el ciclo de vida de las claves cuando alguien se va del equipo.",
        },
        { type: "h2", text: "Claves: generar y distribuir" },
        {
          type: "code",
          lang: "bash",
          code: sh`ssh-keygen -t ed25519 -C "ana@portatil-2026" -f ~/.ssh/id_ed25519
# Pide una passphrase: úsala. Protege la clave si roban el portátil.

ssh-copy-id -i ~/.ssh/id_ed25519.pub ana@web1.ejemplo.com
# Equivale a añadir la clave pública a ~/.ssh/authorized_keys del servidor

eval "$(ssh-agent -s)"; ssh-add ~/.ssh/id_ed25519   # la passphrase se pide una vez
ssh-add -l                                           # claves cargadas`,
        },
        {
          type: "p",
          text: "Ed25519 es hoy la opción recomendada: claves cortas, rápidas y seguras. RSA sigue siendo aceptable con 3072 bits o más; DSA está deshabilitado en OpenSSH moderno. Para la mayor protección, guarda la clave en hardware con `ssh-keygen -t ed25519-sk` y una llave FIDO2: la clave privada nunca sale del dispositivo.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "SSH rechaza claves si los permisos son demasiado abiertos: `~/.ssh` debe ser `700`, `authorized_keys` y las claves privadas `600`, y el directorio personal no debe ser escribible por el grupo ni por otros. Si una clave «no funciona», revisa primero los permisos y luego `ssh -v`.",
        },
        { type: "h2", text: "~/.ssh/config: comodidad y seguridad" },
        {
          type: "code",
          lang: "text",
          code: sh`# ~/.ssh/config
Host bastion
    HostName bastion.ejemplo.com
    User ana
    IdentityFile ~/.ssh/id_ed25519
    IdentitiesOnly yes

Host 10.20.* *.interna
    User ana
    ProxyJump bastion
    IdentityFile ~/.ssh/id_ed25519

Host *
    ServerAliveInterval 30
    HashKnownHosts yes
    ForwardAgent no`,
        },
        {
          type: "p",
          text: "Con esta configuración, `ssh db1.interna` salta automáticamente por el bastión. **ProxyJump** es preferible a `ForwardAgent`: con el reenvío de agente, cualquier root del servidor intermedio puede usar tu agente para autenticarse como tú en otras máquinas mientras estés conectado. `IdentitiesOnly yes` evita que el cliente pruebe todas las claves del agente y agote los intentos permitidos.",
        },
        { type: "h2", text: "Verificar al servidor" },
        {
          type: "p",
          text: "La primera vez que te conectas, SSH muestra la huella de la clave del servidor y la guarda en `~/.ssh/known_hosts`. Si después cambia, recibirás el aviso «REMOTE HOST IDENTIFICATION HAS CHANGED». Puede ser una reinstalación legítima o un ataque de intermediario: verifica la huella por otro canal (la consola del proveedor, `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` en el servidor) antes de borrar la entrada con `ssh-keygen -R host`.",
        },
        { type: "h2", text: "Restringir lo que puede hacer una clave" },
        {
          type: "code",
          lang: "text",
          code: sh`# ~deploy/.ssh/authorized_keys en el servidor
# Una clave de CI que solo puede ejecutar el script de despliegue y desde la red de CI
restrict,command="/usr/local/bin/deploy.sh",from="10.50.0.0/16" ssh-ed25519 AAAAC3Nza... ci-deploy
# Una clave solo para túneles hacia la base de datos
restrict,port-forwarding,permitopen="db.interna:5432" ssh-ed25519 AAAAC3Nza... tunel-analitica`,
        },
        { type: "h2", text: "Endurecer sshd" },
        {
          type: "code",
          lang: "text",
          code: sh`# /etc/ssh/sshd_config.d/10-endurecimiento.conf
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
AuthenticationMethods publickey
MaxAuthTries 3
LoginGraceTime 30
AllowGroups ssh-users
X11Forwarding no
AllowAgentForwarding no`,
        },
        {
          type: "code",
          lang: "bash",
          code: sh`sudo sshd -t                     # validar la sintaxis ANTES de recargar
sudo systemctl reload ssh        # "sshd" en RHEL; las sesiones abiertas siguen vivas
# Prueba en OTRA terminal que puedes entrar antes de cerrar la sesión actual`,
          caption: "Nunca cierres tu sesión hasta comprobar que una conexión nueva funciona.",
        },
        {
          type: "p",
          text: "SSH también sirve para mucho más que abrir una shell. Con `ssh -L 5433:db.interna:5432 bastion` llevas un puerto remoto a tu máquina, con `-R` expones uno local en el servidor, y `scp`, `sftp` o `rsync -e ssh` copian archivos sobre el mismo canal cifrado. Para no reautenticar en cada conexión, `ControlMaster auto` y `ControlPersist 10m` en `~/.ssh/config` reutilizan una conexión ya abierta. Todo ello puede restringirse en el servidor por clave o por grupo, así que concede solo lo que cada caso de uso necesita.",
        },
        { type: "h2", text: "Ciclo de vida de las claves" },
        {
          type: "p",
          text: "Las claves en `authorized_keys` no caducan ni dicen quién las añadió. En equipos medianos, conviene gestionarlas de forma centralizada (con Ansible desde un repositorio o un directorio LDAP) para poder revocarlas el día que alguien se va. A mayor escala, los **certificados SSH** firmados por una CA interna, con validez de horas, o el acceso a través de herramientas como AWS SSM Session Manager o Teleport eliminan las claves de larga duración y dejan auditoría de cada sesión.",
        },
      ],
      keyTakeaways: [
        "Usa claves Ed25519 con passphrase (o FIDO2) y `ssh-agent`; nunca contraseñas en servidores expuestos.",
        "Configura `~/.ssh/config` con `ProxyJump` e `IdentitiesOnly`; evita `ForwardAgent`.",
        "Restringe claves de automatización con `restrict`, `command=` y `from=`.",
        "Endurece sshd (sin root ni contraseñas), valida con `sshd -t` y prueba en otra sesión antes de salir.",
      ],
    },
    {
      slug: "linux-endurecimiento-de-servidores",
      title: "Endurecimiento de servidores Linux",
      summary:
        "Reduce la superficie de ataque de un servidor: parches, servicios mínimos, firewall, sudo, fail2ban, auditoría, SELinux/AppArmor, sysctl y sandboxing.",
      skillId: "linux",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Endurecer (*hardening*) un servidor es reducir lo que un atacante puede hacer en cada paso: que no encuentre servicios expuestos, que no pueda entrar con credenciales débiles, que si compromete una aplicación no pueda escalar a root y que, si lo logra, deje rastro. Ninguna medida es suficiente sola; la seguridad viene de **capas** que se refuerzan entre sí. Esta lección es una lista de verificación razonada para servidores de producción.",
        },
        { type: "h2", text: "1. Parches y superficie mínima" },
        {
          type: "code",
          lang: "bash",
          code: sh`sudo apt install unattended-upgrades && sudo dpkg-reconfigure -plow unattended-upgrades
sudo ss -tulpn                                   # ¿qué escucha y por qué?
systemctl list-unit-files --state=enabled --type=service
sudo systemctl disable --now cups avahi-daemon   # lo que no uses, fuera
sudo apt purge telnetd rsh-server                # y desinstálalo`,
        },
        {
          type: "p",
          text: "Cada servicio que escucha es código que un atacante puede probar. Parte de imágenes mínimas, no instales compiladores ni herramientas de depuración en producción si no las necesitas, y aplica los parches de seguridad automáticamente. Las bases de datos y paneles de administración nunca deben escuchar en una IP pública: enlázalos a `127.0.0.1` o a la red privada.",
        },
        { type: "h2", text: "2. Acceso: SSH, sudo y cuentas" },
        {
          type: "list",
          items: [
            "SSH solo con claves, sin login de root y limitado a un grupo (`AllowGroups`), como viste en la lección anterior.",
            "Una cuenta por persona; nada de cuentas compartidas. Así `sudo` y el journal registran quién hizo qué.",
            "Reglas de `sudoers` con comandos concretos y rutas absolutas; revisa periódicamente `/etc/sudoers.d/`.",
            "Bloquea o elimina las cuentas de quienes dejan el equipo el mismo día, incluidas sus claves en `authorized_keys`.",
            "**fail2ban** (o `sshguard`) bloquea temporalmente IPs con muchos fallos de autenticación, lo que reduce el ruido en los logs.",
          ],
        },
        {
          type: "code",
          lang: "text",
          code: sh`# /etc/fail2ban/jail.d/sshd.local
[sshd]
enabled  = true
backend  = systemd
maxretry = 5
findtime = 10m
bantime  = 1h`,
        },
        { type: "h2", text: "3. Red" },
        {
          type: "p",
          text: "Política de firewall **deny by default** en el host (ufw, firewalld o nftables) y, en la nube, también en los grupos de seguridad: dos capas independientes. Abre solo lo necesario y, para administración, restringe el origen a la VPN o al bastión. Ajusta parámetros del kernel con sysctl para rechazar redirecciones ICMP y activar el filtrado de rutas de origen.",
        },
        {
          type: "code",
          lang: "text",
          code: sh`# /etc/sysctl.d/90-endurecimiento.conf
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.all.send_redirects = 0
net.ipv6.conf.all.accept_redirects = 0
net.ipv4.tcp_syncookies = 1
kernel.kptr_restrict = 2
kernel.dmesg_restrict = 1
kernel.yama.ptrace_scope = 1
fs.protected_symlinks = 1
fs.protected_hardlinks = 1`,
          caption: "Aplícalo con `sudo sysctl --system`. `ip_forward` debe quedar en 0 salvo en routers y hosts de contenedores.",
        },
        { type: "h2", text: "4. Contener las aplicaciones" },
        {
          type: "p",
          text: "Asume que alguna aplicación será comprometida y limita el daño. Cada servicio con su propio usuario sin shell y permisos solo sobre sus directorios. Los sistemas de **control de acceso obligatorio** (MAC) añaden una capa que ni root salta fácilmente: **SELinux** en RHEL y Fedora, **AppArmor** en Ubuntu y Debian. Mantenlos en modo *enforcing* y resuelve las denegaciones con políticas, no desactivándolos.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`getenforce                               # Enforcing (SELinux)
sudo ausearch -m AVC -ts recent          # denegaciones recientes
sudo aa-status                           # perfiles de AppArmor cargados
systemd-analyze security api.service     # puntuación de aislamiento de una unidad`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Las directivas de sandboxing de systemd son la forma más barata de contener un servicio: `NoNewPrivileges=yes`, `ProtectSystem=strict`, `ProtectHome=yes`, `PrivateTmp=yes`, `PrivateDevices=yes`, `CapabilityBoundingSet=` vacío y `RestrictAddressFamilies=AF_INET AF_INET6`. Añádelas una a una y prueba el servicio tras cada cambio.",
        },
        { type: "h2", text: "5. Sistema de archivos y auditoría" },
        {
          type: "list",
          items: [
            "Monta `/tmp` y los directorios de subidas con `nodev,nosuid,noexec`.",
            "Audita binarios setuid (`find / -xdev -perm -4000`) y archivos escribibles por todos (`find / -xdev -type f -perm -0002`).",
            "**auditd** registra accesos a archivos sensibles y ejecuciones de comandos privilegiados: `auditctl -w /etc/sudoers -p wa -k sudoers`.",
            "Envía logs y eventos de auditoría a un sistema central donde un atacante con root en el servidor no pueda borrarlos.",
          ],
        },
        { type: "h2", text: "6. Medir y automatizar" },
        {
          type: "p",
          text: "El endurecimiento manual no escala ni se mantiene. Codifica la configuración con Ansible, imágenes construidas con Packer o la configuración declarativa de tu plataforma, y mídela con herramientas como **Lynis** o los perfiles **CIS Benchmark** de OpenSCAP. Lo ideal es tratar los servidores como reemplazables: si uno se desvía o se sospecha comprometido, se destruye y se recrea desde la imagen endurecida, en lugar de intentar limpiarlo.",
        },
        {
          type: "code",
          lang: "bash",
          code: sh`sudo lynis audit system --quick          # informe con sugerencias priorizadas
sudo oscap xccdf eval --profile cis_server_l1 \
  --report informe.html /usr/share/xml/scap/ssg/content/ssg-ubuntu2404-ds.xml`,
        },
      ],
      keyTakeaways: [
        "Seguridad en capas: parches automáticos, servicios mínimos y firewall deny by default.",
        "Acceso con claves, cuentas personales, sudo concreto y bajas el mismo día.",
        "Contén servicios con usuarios dedicados, SELinux/AppArmor y sandboxing de systemd.",
        "Audita setuid y permisos, centraliza logs y automatiza y mide el endurecimiento (Ansible, Lynis, CIS).",
      ],
    },
  ],
};

export default track;
