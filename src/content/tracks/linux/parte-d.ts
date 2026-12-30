import type { Lesson } from "../../types";

/** Linux: Redes y discos y En producción (lecciones 19–24). Plan: docs/curriculum/linux.md */
const lessons: Lesson[] = [
  {
    slug: "linux-redes-ip-ss-dig-curl",
    title: "Redes: diagnosticar «no conecta» con ip, ss, dig y curl",
    summary: "Diagnostica un servicio que no responde paso a paso: direcciones con ip, puertos con ss, nombres con dig y pedidos HTTP con curl.",
    skillId: "linux",
    level: "intermedio",
    minutes: 9,
    module: "Redes y discos",
    objective: "seguir un método para averiguar por qué un servicio no responde, revisando dirección, puerto, nombre y respuesta HTTP.",
    blocks: [
      {
        type: "p",
        text: "Llega el mensaje: «la API no anda». Puede ser que el proceso esté caído, que escuche en el puerto equivocado, que el nombre del dominio apunte a otra máquina o que un firewall bloquee el paso. Probar cosas al azar puede llevar horas. Con un orden y cuatro herramientas, suele llevar minutos.",
      },
      {
        type: "term",
        term: "Dirección IP",
        definition: "el número que identifica a una máquina en una red, como `203.0.113.10`. `127.0.0.1` es especial: siempre significa «esta misma máquina» y se llama localhost.",
      },
      {
        type: "term",
        term: "Puerto",
        definition: "un número del 1 al 65535 que identifica a qué programa va dirigida una conexión dentro de una máquina. Por convención, HTTPS usa el 443, SSH el 22 y PostgreSQL el 5432.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio de departamentos. La IP es la dirección de la calle; el puerto es el número de departamento. Para que una carta llegue, la dirección tiene que existir, alguien tiene que vivir en ese departamento y el portero tiene que dejar pasar al cartero. El portero es el firewall.",
      },
      { type: "h2", text: "¿Quién escucha y dónde?" },
      {
        type: "code",
        lang: "bash",
        code: `ip -br addr               # interfaces de red y sus IPs, en resumen
ip route                  # rutas; «default via» es la salida a internet
sudo ss -tlnp             # puertos TCP en escucha y qué programa los usa
# LISTEN 0 4096   127.0.0.1:8080  0.0.0.0:*  users:(("pedidos",pid=812))
# LISTEN 0 511      0.0.0.0:443   0.0.0.0:*  users:(("nginx",pid=640))`,
      },
      {
        type: "p",
        text: "`ss -tlnp` es la herramienta estrella: `t` es TCP, `l` solo lo que escucha, `n` muestra números en vez de nombres y `p` el programa. La columna clave es la dirección local. `0.0.0.0:443` acepta conexiones desde cualquier red; `127.0.0.1:8080` solo desde la misma máquina.",
      },
      {
        type: "check",
        question: "Desde el servidor, `curl localhost:8080` responde bien, pero desde tu computadora no conecta. `ss -tlnp` muestra `127.0.0.1:8080`. ¿Qué pasa?",
        options: [
          "El servidor no tiene internet y por eso no acepta conexiones de afuera.",
          "La app solo escucha en localhost: hay que hacerla escuchar en `0.0.0.0` (o poner nginx delante).",
          "El puerto 8080 está reservado en Linux y solo se puede usar desde la propia máquina.",
        ],
        answer: 1,
        explanation: "`127.0.0.1` solo acepta conexiones de la propia máquina. Muchas apps escuchan así por defecto, por seguridad. Lo habitual es dejar la app en localhost y que nginx, escuchando en `0.0.0.0:443`, le pase los pedidos.",
      },
      { type: "h2", text: "Nombres y respuestas: dig y curl" },
      {
        type: "term",
        term: "DNS",
        definition: "el sistema que traduce un nombre, como `api.mitienda.com`, a la dirección IP de la máquina. Es la guía telefónica de internet.",
      },
      {
        type: "code",
        lang: "bash",
        code: `dig +short api.mitienda.com          # ¿a qué IP apunta el nombre?
dig @1.1.1.1 +short api.mitienda.com # lo mismo, preguntando a otro servidor DNS
getent hosts api.mitienda.com        # cómo lo resuelve el sistema (incluye /etc/hosts)
curl -I https://api.mitienda.com     # solo las cabeceras de la respuesta
curl -v https://api.mitienda.com/health   # detalle: conexión, certificado, respuesta
nc -zv db.interna 5432               # ¿acepta conexiones ese puerto?`,
      },
      {
        type: "p",
        text: "Cada herramienta responde una pregunta distinta. `dig` te dice si el nombre lleva a la IP correcta. `nc -zv` prueba si un puerto acepta conexiones, sin enviar nada. `curl -v` muestra paso a paso la conexión, el certificado y la respuesta: si llegas hasta un código `502` o `500`, la red funciona y el problema está en la aplicación.",
      },
      {
        type: "diagram",
        caption: "Un orden para diagnosticar: de lo más básico a lo más específico. El primer paso que falla te dice dónde está el problema.",
        layout: "flow",
        nodes: [
          { label: "¿Proceso vivo?", sub: "systemctl status" },
          { label: "¿Escucha?", sub: "ss -tlnp: puerto y dirección", highlight: true },
          { label: "¿Nombre correcto?", sub: "dig +short" },
          { label: "¿Llega?", sub: "nc -zv, firewall" },
          { label: "¿Responde bien?", sub: "curl -v y logs" },
        ],
      },
      {
        type: "try",
        prompt: "`dig +short api.mitienda.com` devuelve `198.51.100.7`, pero el servidor nuevo tiene la IP `203.0.113.10`. Ayer cambiaron el registro DNS. ¿Qué está pasando y cómo pruebas el servidor nuevo mientras tanto?",
        answer: "El cambio de DNS todavía no se propagó: tu resolvedor guarda la respuesta vieja hasta que vence su tiempo de vida (TTL). Puedes probar el servidor nuevo sin esperar con `curl --resolve api.mitienda.com:443:203.0.113.10 https://api.mitienda.com/health`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Que `ping` no responda no significa que el servidor esté caído: muchas nubes y firewalls bloquean ping a propósito. Para saber si un servicio está vivo, prueba su puerto real con `nc -zv` o `curl`. Y si el puerto no responde desde afuera, revisa también el firewall de la nube, no solo el del servidor.",
      },
      {
        type: "check",
        question: "`curl -v https://api.mitienda.com` muestra «Connection refused» enseguida. ¿Qué es lo más probable?",
        options: [
          "Que el certificado HTTPS venció y el servidor rechaza cualquier conexión segura nueva.",
          "Que la máquina respondió, pero nada escucha en ese puerto: el servicio está caído o en otro puerto.",
          "Que el nombre no existe en DNS y curl no encuentra la dirección de la máquina a la que conectarse.",
        ],
        answer: 1,
        explanation: "«Connection refused» lo envía la máquina destino: llegaste, pero nadie atiende en ese puerto. Si el nombre no existiera, curl diría «Could not resolve host»; si un firewall descartara el paquete, verías que se queda esperando hasta un timeout.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes seguir una conexión desde el nombre hasta la app. El otro gran clásico de los incidentes es más silencioso: el disco que se llena. Es el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`ss -tlnp` muestra qué escucha y dónde: `127.0.0.1` solo local, `0.0.0.0` desde cualquier red.",
      "`dig +short` revisa el nombre, `nc -zv` el puerto y `curl -v` toda la respuesta.",
      "Diagnostica en orden: proceso, puerto, nombre, firewall y aplicación.",
      "«Connection refused» es que nadie escucha; un timeout suele ser un firewall.",
    ],
  },
  {
    slug: "linux-discos-montajes-y-espacio",
    title: "Discos: espacio, montajes y «No space left on device»",
    summary: "Encuentra qué llena el disco con df y du, entiende por qué borrar no siempre libera espacio y monta un disco nuevo con fstab sin arriesgar el arranque.",
    skillId: "linux",
    level: "intermedio",
    minutes: 9,
    module: "Redes y discos",
    objective: "encontrar qué ocupa el espacio de un disco, liberarlo de forma segura y montar un disco nuevo de forma permanente.",
    blocks: [
      {
        type: "p",
        text: "La base de datos deja de guardar pedidos y la app muestra `No space left on device`. El disco está lleno. Hay que encontrar rápido qué lo ocupa, liberar espacio sin borrar algo importante y, después, evitar que vuelva a pasar, quizá agregando un disco.",
      },
      { type: "h2", text: "¿Qué disco está lleno y qué lo ocupa?" },
      {
        type: "code",
        lang: "bash",
        code: `df -h                       # espacio por disco montado
df -i                       # inodos: también se pueden agotar
sudo du -xh --max-depth=1 /var | sort -h      # qué carpeta de /var pesa más
sudo du -xk --max-depth=1 /var/log | sort -rn | head   # en KiB, de mayor a menor
sudo find / -xdev -type f -size +1G 2>/dev/null        # archivos de más de 1 GB`,
      },
      {
        type: "p",
        text: "`df` mira desde arriba: cuánto queda en cada disco. `du` mira desde adentro: cuánto ocupa cada carpeta. Lo normal es usar `df -h` para ver qué disco está lleno y después `du` para bajar carpeta por carpeta hasta el culpable. `-x` no cruza a otros discos y `sort -h` entiende tamaños como `2G` y `500M`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un placard lleno. `df` te dice «este placard está al 98 %». `du` es abrir cada cajón y ver cuánto ocupa. Y los inodos son las perchas: puedes quedarte sin perchas con el placard medio vacío si colgaste millones de cosas chiquitas.",
      },
      {
        type: "check",
        question: "`df -h` muestra el disco al 40 %, pero la app sigue diciendo `No space left on device`. ¿Qué revisas?",
        options: [
          "Nada: es un error de la app, porque `df` dice que sobra espacio.",
          "`df -i`: quizás se agotaron los inodos por millones de archivos pequeños.",
          "La memoria RAM con `free -h`, porque sin memoria libre no se puede escribir.",
        ],
        answer: 1,
        explanation: "Cada archivo usa un inodo, y su cantidad es fija. Una carpeta de caché o de sesiones con millones de archivos chicos puede agotarlos con el disco medio vacío. `df -i` lo muestra.",
      },
      { type: "h2", text: "Borré el archivo y el espacio no volvió" },
      {
        type: "p",
        text: "Recuerda los inodos: un archivo se libera cuando no le quedan nombres **y** nadie lo tiene abierto. Si borras con `rm` un log de 30 GB que nginx sigue escribiendo, el nombre desaparece, pero el espacio sigue ocupado hasta que nginx lo cierre. `df` dice «lleno» y `du` no encuentra nada.",
      },
      {
        type: "code",
        lang: "bash",
        code: `sudo lsof +L1                    # archivos borrados que alguien tiene abiertos
sudo systemctl restart nginx     # al reiniciar, cierra el archivo y se libera
: > /var/log/miapp/enorme.log    # mejor: vaciar en vez de borrar
sudo journalctl --vacuum-size=500M   # achicar el journal a 500 MB`,
      },
      {
        type: "p",
        text: "`lsof +L1` lista los archivos abiertos que ya no tienen nombre. Reiniciar el servicio los libera. Para la próxima, en vez de borrar un log en uso, vacíalo: `: > archivo` lo deja en cero bytes y el programa sigue escribiendo en el mismo archivo. Y para que no vuelva a pasar, la solución de fondo es logrotate.",
      },
      { type: "h2", text: "Agregar un disco nuevo" },
      {
        type: "term",
        term: "Sistema de archivos",
        definition: "la forma en que se organizan los datos dentro de un disco o partición. En servidores Linux los más comunes son `ext4` y `xfs`. Hay que crearlo antes de poder usar un disco nuevo.",
      },
      {
        type: "term",
        term: "fstab",
        definition: "el archivo `/etc/fstab`, que lista qué discos se montan al encender, en qué carpeta y con qué opciones.",
      },
      {
        type: "code",
        lang: "bash",
        code: `lsblk -f                          # discos, particiones y sistemas de archivos
sudo mkfs.ext4 /dev/nvme1n1       # ¡borra todo lo que tenga ese disco!
sudo mkdir -p /data
sudo blkid /dev/nvme1n1           # su UUID: un identificador que no cambia
# Línea para /etc/fstab:
# UUID=3f2a...  /data  ext4  defaults,nofail  0  2
sudo findmnt --verify             # revisa fstab antes de reiniciar
sudo mount -a && df -h /data      # monta todo lo de fstab y comprueba`,
      },
      {
        type: "p",
        text: "`lsblk` muestra los discos para que elijas el correcto: el nuevo no tiene sistema de archivos ni carpeta de montaje. En fstab conviene usar el **UUID** y no `/dev/nvme1n1`, porque los nombres de dispositivo pueden cambiar entre reinicios. `nofail` hace que, si el disco falta, el servidor arranque igual.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un error en `/etc/fstab` puede dejar al servidor sin arrancar, y en la nube eso significa no poder entrar por SSH. Siempre ejecuta `findmnt --verify` y `mount -a` después de editarlo, antes de reiniciar. Y revisa dos veces el nombre del disco antes de `mkfs`: formatea sin preguntar.",
      },
      {
        type: "try",
        prompt: "En la nube agrandaste el disco de 50 a 100 GB, pero `df -h` sigue mostrando 50. ¿Qué falta? Pista: el disco creció, pero lo que está adentro no.",
        answer: "Falta agrandar la partición y el sistema de archivos. Por ejemplo: `sudo growpart /dev/nvme0n1 1` y luego `sudo resize2fs /dev/nvme0n1p1` (ext4) o `sudo xfs_growfs /` (xfs). Si el servidor usa LVM, `sudo lvextend -r -l +100%FREE` agranda el volumen y el sistema de archivos juntos.",
      },
      {
        type: "check",
        question: "¿Por qué conviene que `/var/lib/postgresql` o `/var/log` estén en un disco aparte del sistema?",
        options: [
          "Porque Linux no permite guardar bases de datos ni logs grandes en el mismo disco donde está el sistema.",
          "Porque si los datos o los logs llenan su disco, el sistema sigue teniendo espacio para funcionar y para que entres.",
          "Porque así los archivos ocupan menos espacio y se leen más rápido.",
        ],
        answer: 1,
        explanation: "Con todo en un solo disco, un log descontrolado puede impedir hasta iniciar sesión. Separados, el problema queda contenido en un disco y puedes crecerlo sin tocar el resto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya resuelves los dos incidentes más comunes: red y disco. En el último módulo vas a preparar el servidor para producción, empezando por la puerta de entrada: SSH y las claves.",
      },
    ],
    keyTakeaways: [
      "`df -h` dice qué disco está lleno; `du` encuentra qué carpeta lo ocupa; `df -i` revisa los inodos.",
      "Borrar un archivo abierto no libera espacio: búscalo con `lsof +L1` y vacía logs con `: > archivo`.",
      "Para un disco nuevo: `mkfs`, una línea en fstab con UUID y `nofail`, y `findmnt --verify`.",
      "Separar datos y logs del sistema evita que un disco lleno tumbe todo el servidor.",
    ],
    practice: ["linux-reporte-uso-disco"],
  },
  {
    slug: "linux-ssh-y-gestion-de-claves",
    title: "SSH y claves: entrar a servidores de forma segura",
    summary: "Crea un par de claves, entra sin contraseña, organiza tus servidores en ~/.ssh/config y desactiva el acceso por contraseña sin quedarte afuera.",
    skillId: "linux",
    level: "intermedio",
    minutes: 9,
    module: "En producción",
    objective: "entrar a un servidor con una clave SSH, configurar accesos cómodos y desactivar el acceso por contraseña de forma segura.",
    blocks: [
      {
        type: "p",
        text: "Tu servidor tiene una IP pública y acepta entrar con usuario y contraseña. En los logs ves miles de intentos de bots que prueban contraseñas comunes, todos los días. Además, cada vez que entras escribes la tuya. Hay una forma más segura y, de paso, más cómoda.",
      },
      {
        type: "term",
        term: "SSH",
        definition: "el protocolo para conectarte a una terminal de otra máquina por internet. Todo viaja cifrado: nadie en el camino puede leer lo que escribes.",
      },
      {
        type: "term",
        term: "Par de claves",
        definition: "dos archivos que van juntos: la clave **privada**, que nunca sale de tu computadora, y la **pública**, que copias en los servidores. Solo quien tiene la privada puede entrar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un candado y su llave. La clave pública es el candado: puedes regalar copias y colgarlas en todas las puertas que quieras. La privada es la única llave que lo abre, y no se la das a nadie. Robar un candado no sirve para abrir nada.",
      },
      { type: "h2", text: "Crear tu clave y usarla" },
      {
        type: "code",
        lang: "bash",
        code: `ssh-keygen -t ed25519 -C "ana@laptop"      # crea ~/.ssh/id_ed25519 y .pub
ssh-copy-id ana@203.0.113.10               # copia la pública al servidor
ssh ana@203.0.113.10                       # entrar: ya no pide contraseña
ssh-add ~/.ssh/id_ed25519                  # el agente recuerda la frase un rato`,
      },
      {
        type: "p",
        text: "`ssh-keygen` crea el par. `ed25519` es el tipo de clave recomendado hoy: corta, rápida y segura. Te pide una **frase de contraseña** para proteger la privada: ponla, así un robo de tu laptop no da acceso a tus servidores. `ssh-copy-id` agrega tu clave pública al archivo `~/.ssh/authorized_keys` del servidor.",
      },
      {
        type: "check",
        question: "Un compañero nuevo te pide «tu clave SSH» para darte acceso a un servidor. ¿Qué le mandas?",
        options: [
          "`~/.ssh/id_ed25519`, el archivo de la clave.",
          "`~/.ssh/id_ed25519.pub`, la clave pública.",
          "Tu contraseña de la laptop.",
        ],
        answer: 1,
        explanation: "La pública (`.pub`) es la que va en los servidores, y compartirla no tiene riesgo. La privada nunca se envía: quien la tenga puede entrar como tú en todos lados.",
      },
      { type: "h2", text: "Ordenar tus servidores en ~/.ssh/config" },
      {
        type: "code",
        lang: "text",
        code: `# ~/.ssh/config en tu computadora
Host tienda-prod
    HostName 203.0.113.10
    User ana
    IdentityFile ~/.ssh/id_ed25519

Host tienda-db
    HostName 10.0.2.15
    User ana
    ProxyJump tienda-prod      # pasa primero por tienda-prod`,
        caption: "Con esto, `ssh tienda-prod` y `ssh tienda-db` alcanzan.",
      },
      {
        type: "p",
        text: "Cada bloque `Host` le da un apodo a un servidor. `ProxyJump` sirve para máquinas que no tienen IP pública, como una base de datos en una red privada: SSH entra primero al servidor público y desde ahí salta al privado, sin que tengas que copiar tu clave privada a ningún lado.",
      },
      { type: "h2", text: "Cerrar la puerta a las contraseñas" },
      {
        type: "term",
        term: "known_hosts",
        definition: "el archivo donde tu computadora recuerda la «huella» de cada servidor al que entraste. Si un día la huella cambia, SSH te avisa: podría ser otra máquina haciéndose pasar por la tuya.",
      },
      {
        type: "code",
        lang: "text",
        code: `# /etc/ssh/sshd_config.d/10-seguro.conf en el servidor
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin no
AllowGroups ssh-users`,
      },
      {
        type: "p",
        text: "Estas líneas apagan el acceso por contraseña, prohíben entrar directo como root y solo dejan pasar a quienes estén en el grupo `ssh-users`. Van en un archivo propio dentro de `sshd_config.d/`. Antes de aplicar, `sudo sshd -t` revisa la sintaxis; después, `sudo systemctl reload ssh` (en la familia de RHEL, el servicio se llama `sshd`).",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Antes de desactivar las contraseñas, comprueba que tu clave funciona desde **otra** terminal, y no cierres la sesión actual hasta probar que puedes volver a entrar. Si te equivocas y cierras, en la nube te queda solo la consola de emergencia del proveedor, si la hay.",
      },
      {
        type: "try",
        prompt: "Al conectarte ves `WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!`. ¿Qué haces antes de borrar la línea vieja de known_hosts?",
        answer: "Averiguar por qué cambió. Si el equipo reinstaló o reemplazó el servidor, es esperable: confírmalo, compara la huella nueva (con `ssh-keyscan` o la consola del proveedor) y recién entonces ejecuta `ssh-keygen -R <host>`. Si nadie cambió nada, no te conectes: alguien podría estar interceptando la conexión.",
      },
      {
        type: "check",
        question: "Una persona se va de la empresa. ¿Qué tienes que hacer en los servidores para que ya no pueda entrar?",
        options: [
          "Nada, porque las claves SSH vencen solas cada mes y la suya va a dejar de funcionar pronto.",
          "Quitar su clave pública de `authorized_keys` (o bloquear su cuenta) en cada servidor.",
          "Cambiar la clave privada de todos los demás, para que la suya deje de coincidir con los servidores.",
        ],
        answer: 1,
        explanation: "Las claves SSH no vencen por defecto: mientras su pública esté en `authorized_keys`, puede entrar. Por eso en equipos grandes se gestionan de forma centralizada, con herramientas de automatización o certificados SSH de corta duración.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La puerta principal ya está cerrada con llave. En la próxima lección vas a revisar el resto del edificio: el firewall, los servicios que no deberían estar expuestos y las capas de defensa de un servidor en producción.",
      },
    ],
    keyTakeaways: [
      "Entra con claves `ed25519` protegidas con frase; la pública va al servidor y la privada nunca sale de tu computadora.",
      "`~/.ssh/config` da apodos a tus servidores; `ProxyJump` llega a máquinas privadas sin copiar claves.",
      "Desactiva contraseñas y root en `sshd_config.d/`, valida con `sshd -t` y prueba desde otra sesión.",
      "Un cambio de huella del servidor se investiga antes de aceptarlo.",
    ],
  },
  {
    slug: "linux-endurecimiento-de-servidores",
    title: "Firewall y endurecimiento: proteger un servidor expuesto",
    summary: "Cierra lo que no usas con un firewall, reduce lo expuesto, aísla tus servicios con systemd y arma una lista de controles para cualquier servidor nuevo.",
    skillId: "linux",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "configurar un firewall que solo deje pasar lo necesario y aplicar una lista de controles básicos a un servidor nuevo.",
    blocks: [
      {
        type: "p",
        text: "Creas un servidor en la nube con IP pública. En poco tiempo empiezan a llegar escaneos automáticos que buscan puertos abiertos: una base de datos sin contraseña, un panel de administración olvidado, un servicio viejo con una falla conocida. No hace falta que te elijan: los bots prueban todas las direcciones de internet.",
      },
      {
        type: "term",
        term: "Superficie de ataque",
        definition: "todo lo que un atacante puede intentar usar para entrar: cada puerto abierto, cada servicio, cada cuenta y cada programa instalado. Cuanto menos haya, menos puntos que defender.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la seguridad de un banco. No depende solo de la puerta: hay guardia en la entrada, una bóveda adentro, cámaras y cada empleado tiene llave solo de su oficina. Si una capa falla, la siguiente frena el robo. Un servidor se protege igual, por capas.",
      },
      { type: "h2", text: "El firewall: denegar todo y abrir lo justo" },
      {
        type: "term",
        term: "Firewall",
        definition: "un filtro que decide qué conexiones pueden entrar o salir de la máquina según el puerto, el protocolo y el origen.",
      },
      {
        type: "code",
        lang: "bash",
        code: `sudo ufw default deny incoming    # todo lo que entra: bloqueado
sudo ufw default allow outgoing   # lo que sale: permitido
sudo ufw allow OpenSSH            # SSH: ¡ANTES de activar!
sudo ufw allow 443/tcp            # HTTPS
sudo ufw allow from 10.0.0.0/16 to any port 5432   # PostgreSQL solo red interna
sudo ufw enable
sudo ufw status verbose`,
      },
      {
        type: "p",
        text: "`ufw` es la herramienta simple de Ubuntu; en la familia de RHEL se usa `firewalld` con `firewall-cmd`. Por debajo, las dos escriben reglas en el firewall del kernel, nftables. La idea es la misma: se bloquea todo lo que entra y se abre puerto por puerto lo que necesitas. Las bases de datos, solo desde la red interna.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos trampas clásicas. Una: activar el firewall antes de permitir SSH te deja afuera del servidor. Dos: Docker escribe sus propias reglas, y un puerto publicado con `-p 5432:5432` queda abierto a internet aunque `ufw` diga lo contrario. Publícalo con `-p 127.0.0.1:5432:5432` o usa el firewall de la nube.",
      },
      {
        type: "check",
        question: "Tu servidor corre nginx (443), una API en localhost:8080 y PostgreSQL. Los clientes solo usan la web. ¿Qué puertos deberían aceptar conexiones desde internet?",
        options: [
          "443, 8080 y 5432, para que la web, la API y la base funcionen bien y se puedan revisar desde afuera.",
          "443 y el 22 de SSH (mejor si limitado a tu VPN); la API y la base, solo desde la máquina o la red interna.",
          "Ninguno: el firewall debe bloquear todo y nginx igual recibe el tráfico web por dentro.",
        ],
        answer: 1,
        explanation: "Los clientes solo hablan con nginx. La API y la base de datos no tienen por qué estar expuestas: si un atacante no puede llegar a ellas, no puede aprovechar sus fallas. SSH sigue siendo necesario para administrar.",
      },
      { type: "h2", text: "Capas dentro del servidor" },
      {
        type: "diagram",
        caption: "Defensa por capas: cada una frena lo que la anterior dejó pasar. La de los servicios es la que más se olvida.",
        layout: "nested",
        root: {
          label: "Servidor",
          children: [
            { label: "Red", sub: "firewall y firewall de la nube" },
            { label: "Acceso", sub: "SSH con claves, sudo acotado" },
            { label: "Servicios", sub: "usuario propio y aislamiento", highlight: true },
            { label: "Datos", sub: "permisos 640/600, backups" },
          ],
        },
      },
      {
        type: "code",
        lang: "ini",
        code: `# Aislamiento extra en [Service] de tu unidad
ProtectSystem=strict       # el sistema de archivos, solo lectura
ReadWritePaths=/var/lib/pedidos
ProtectHome=yes            # no ve /home
PrivateTmp=yes
NoNewPrivileges=yes
CapabilityBoundingSet=     # ningún poder especial de root`,
      },
      {
        type: "p",
        text: "Con estas directivas, aunque alguien encuentre una falla en tu API, el proceso solo puede escribir en su carpeta de datos y no puede ganar permisos. `systemd-analyze security pedidos.service` puntúa qué tan aislado está un servicio y sugiere qué agregar. Prueba cada directiva: si la app necesita escribir en otra carpeta, hay que permitirla.",
      },
      { type: "h2", text: "La lista para cada servidor nuevo" },
      {
        type: "list",
        ordered: true,
        items: [
          "Parches de seguridad automáticos activados (`unattended-upgrades` o `dnf-automatic`).",
          "SSH solo con claves, sin root, y el puerto 22 limitado si se puede.",
          "Firewall con todo bloqueado salvo lo necesario; revisar con `ss -tlnp` qué escucha.",
          "Desinstalar o deshabilitar los servicios que no usas.",
          "Cada app con su usuario, sus permisos y su unidad aislada; logs que salgan del servidor.",
        ],
      },
      {
        type: "term",
        term: "fail2ban",
        definition: "un programa que lee los logs, detecta muchos intentos fallidos desde una misma IP y la bloquea en el firewall por un tiempo.",
      },
      {
        type: "try",
        prompt: "Ejecutas `sudo ss -tlnp` en un servidor que heredaste y ves algo escuchando en `0.0.0.0:6379`. ¿Qué es probablemente y qué haces?",
        answer: "El 6379 es el puerto de Redis. Escuchando en `0.0.0.0` y sin firewall, cualquiera en internet podría leer o borrar sus datos. Primero, bloquéalo en el firewall; luego configura Redis para escuchar solo en `127.0.0.1` o en la red interna, con contraseña. Si nadie lo usa, desinstálalo.",
      },
      {
        type: "check",
        question: "Ya tienes SSH solo con claves. ¿Para qué sumar fail2ban?",
        options: [
          "Para reemplazar las claves SSH, que dejan de hacer falta porque fail2ban bloquea a cualquier intruso.",
          "Como capa extra: corta el ruido de los bots y frena ataques a servicios que sí usan contraseña.",
          "Para acelerar el servidor, porque fail2ban reduce la cantidad de conexiones abiertas.",
        ],
        answer: 1,
        explanation: "Con claves, adivinar contraseñas de SSH ya no funciona, pero los intentos llenan los logs y otros servicios pueden ser vulnerables. fail2ban es una capa más, no un reemplazo de las otras.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El servidor ya está protegido. Queda la pregunta que más vas a escuchar en producción: «¿por qué está lento?». En la próxima lección vas a separar un problema de procesador, de memoria o de disco en pocos minutos.",
      },
    ],
    keyTakeaways: [
      "Firewall con todo bloqueado de entrada y solo lo necesario abierto; SSH se permite antes de activarlo.",
      "Docker puede saltarse ufw: publica puertos internos solo en `127.0.0.1`.",
      "Aísla cada servicio con su usuario y directivas como `ProtectSystem=strict` y `NoNewPrivileges`.",
      "Revisa con `ss -tlnp` qué escucha, quita lo que no usas y automatiza los parches.",
    ],
  },
  {
    slug: "linux-diagnostico-de-rendimiento",
    title: "Diagnóstico de rendimiento: ¿procesador, memoria o disco?",
    summary: "Separa en minutos un problema de CPU, memoria o disco con uptime, top, free, vmstat e iostat, y detecta cuándo el kernel mata un proceso por memoria.",
    skillId: "linux",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "usar uptime, top, free, vmstat e iostat para decidir si un servidor lento tiene un problema de procesador, de memoria o de disco.",
    blocks: [
      {
        type: "p",
        text: "«El servidor está lento». Puede ser que el procesador no dé abasto, que falte memoria y el sistema esté desesperado buscando espacio, o que el disco no alcance a responder. Cada causa tiene una solución distinta, así que reiniciar o «agrandar la máquina» sin medir es tirar dinero.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la caja de un supermercado con fila. La fila puede ser larga porque hay pocas cajeras (procesador), porque no hay lugar en la cinta para apoyar las compras (memoria) o porque el depósito tarda en traer los productos (disco). Mirar la fila no alcanza: hay que ver dónde se traba.",
      },
      { type: "h2", text: "El primer minuto" },
      {
        type: "code",
        lang: "bash",
        code: `uptime            # load average: 1, 5 y 15 minutos
nproc             # cuántos núcleos hay, para comparar con el load
top               # P ordena por CPU, M por memoria, q sale
free -h           # memoria: mira la columna "available"
vmstat 1 5        # 5 muestras, una por segundo
iostat -xz 1 3    # uso de cada disco (paquete sysstat)`,
      },
      {
        type: "term",
        term: "Load average",
        definition: "un promedio de cuántos procesos querían usar el procesador o esperaban al disco en el último minuto, en los últimos 5 y en los últimos 15. Se compara con la cantidad de núcleos.",
      },
      {
        type: "p",
        text: "Un load de 4 en una máquina con 4 núcleos significa que está ocupada pero al día. Un load de 16 en esa misma máquina indica que hay cola. Los tres números cuentan una historia: si el de 1 minuto es mucho mayor que el de 15, el problema empezó hace poco.",
      },
      {
        type: "check",
        question: "`uptime` muestra `load average: 7.9, 8.1, 8.0` y `nproc` dice 8. ¿Qué concluyes?",
        options: [
          "El servidor está colapsado: un load de 8 es altísimo y hay que reiniciarlo ya.",
          "Está ocupado pero no saturado: hay tanta demanda como núcleos, y así lleva al menos 15 minutos.",
          "El load average no sirve para nada sin saber cuánta memoria hay libre en el servidor.",
        ],
        answer: 1,
        explanation: "El load se interpreta según los núcleos: 8 con 8 núcleos es uso pleno sin cola. Si tiene picos de latencia, conviene seguir mirando, pero no es una emergencia en sí.",
      },
      { type: "h2", text: "Memoria: «free» no es lo que parece" },
      {
        type: "term",
        term: "Swap",
        definition: "un espacio en el disco que Linux usa como memoria extra cuando la RAM se acaba. Es muchísimo más lento que la RAM: usarlo mucho hace que todo vaya lento.",
      },
      {
        type: "p",
        text: "Linux usa la memoria libre como caché del disco, para leer más rápido. Por eso en `free -h` la columna `free` suele ser chica y no es un problema. La que importa es `available`: lo que las apps pueden usar si lo necesitan. Si `available` es bajo y en `vmstat` las columnas `si` y `so` (entrada y salida de swap) no son cero, falta memoria.",
      },
      {
        type: "term",
        term: "OOM killer",
        definition: "el mecanismo del kernel que, cuando la memoria se agota por completo, elige un proceso y lo mata para que el sistema sobreviva. OOM significa «out of memory».",
      },
      {
        type: "code",
        lang: "bash",
        code: `journalctl -k | grep -i 'out of memory'   # ¿el kernel mató algo?
# Out of memory: Killed process 2311 (java) total-vm:8123456kB ...
systemctl status pedidos                   # suele decir: "oom-kill"`,
      },
      {
        type: "p",
        text: "Si tu app «se reinicia sola» sin errores en su propio log, revisa esto primero. El OOM killer no avisa a la app: la mata con SIGKILL. La solución puede ser darle más memoria al servidor, ponerle un límite a la app con `MemoryMax=` en su unidad para que no arrastre a las demás, o arreglar una fuga de memoria.",
      },
      { type: "h2", text: "Disco y procesador: leer vmstat e iostat" },
      {
        type: "compare",
        caption: "Qué mirar para cada sospecha",
        columns: ["Señal", "Dónde verla"],
        rows: [
          { label: "Procesador saturado", values: ["Load mayor que los núcleos, columna `us` alta", "`top`, `vmstat` (us, sy)"] },
          { label: "Falta memoria", values: ["`available` bajo, swap en uso, OOM", "`free -h`, `vmstat` (si, so)"] },
          { label: "Disco lento", values: ["Procesos esperando al disco, `wa` alto", "`vmstat` (wa), `iostat` (%util, await)"] },
        ],
      },
      {
        type: "p",
        text: "`wa` en `vmstat` es el porcentaje de tiempo que el procesador pasó esperando al disco. En `iostat -xz`, `%util` cerca de 100 y un `await` alto (milisegundos por operación) confirman un disco saturado. Para saber qué proceso lo usa, `sudo iotop` o `pidstat -d 1`. Y si un proceso está trabado sin consumir nada, `sudo strace -p <PID>` muestra qué llamada al sistema está esperando.",
      },
      {
        type: "try",
        prompt: "Una API está lenta. `uptime` da load 12 en 4 núcleos, pero `top` muestra el procesador casi ocioso, y `vmstat` muestra `wa` en 60. ¿Dónde está el problema?",
        answer: "En el disco. El load es alto porque hay procesos esperando entrada y salida (cuentan en el load aunque no usen procesador), y `wa` en 60 confirma que el procesador está esperando al disco. Sigue con `iostat -xz 1` para ver qué disco y `iotop` para ver qué proceso.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: ver «0 MB free» en `free`, asustarse y reiniciar. Esa memoria es caché y se devuelve sola cuando una app la necesita. Reiniciar borra la caché y además las pistas: mide primero, anota lo que ves y recién después actúa.",
      },
      {
        type: "check",
        question: "Tu app se reinició tres veces esta noche. Su log no muestra ningún error, solo que vuelve a arrancar. ¿Qué revisas primero?",
        options: [
          "La red con `dig`, por si el servidor perdió la resolución de nombres.",
          "`journalctl -k | grep -i 'out of memory'`: el OOM killer mata sin dejar rastro en el log de la app.",
          "Los permisos de la carpeta de la app, por si alguien los cambió durante la noche.",
        ],
        answer: 1,
        explanation: "Un proceso que muere por SIGKILL no puede escribir nada antes de morir. El kernel sí deja registro de qué mató y por qué. `systemctl status` también suele mostrar el resultado `oom-kill`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes medir antes de actuar. En la última lección vas a juntar todo: cómo cambiar algo en un servidor sin romperlo y una lista de los errores más comunes, con el primer comando para cada uno.",
      },
    ],
    keyTakeaways: [
      "Compara el load average con `nproc`: por encima de los núcleos hay cola.",
      "En `free -h` mira `available`, no `free`; swap activo y OOM indican falta de memoria.",
      "`wa` alto en `vmstat` y `%util` alto en `iostat` señalan un disco saturado.",
      "Si una app se reinicia sin errores, busca el OOM killer en `journalctl -k`.",
    ],
  },
  {
    slug: "linux-probar-cambios-y-errores-comunes",
    title: "Cambiar sin romper: validar, aplicar y errores comunes",
    summary: "Cambia la configuración de un servidor sin cortes (copia, valida, recarga, verifica, vuelve atrás) y reconoce los errores más comunes.",
    skillId: "linux",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "aplicar un cambio de configuración en producción con validación previa y plan de vuelta atrás, y reconocer los errores más comunes de un servidor.",
    blocks: [
      {
        type: "p",
        text: "Es viernes a la tarde y hay que cambiar una línea en la configuración de nginx. Parece trivial. Pero un punto y coma de menos y, al reiniciar, nginx no arranca: la tienda queda caída hasta que alguien encuentra el error. Casi todos los cortes de producción empiezan con un cambio «trivial».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un piloto antes de despegar. No confía en su memoria: sigue una lista de control, paso por paso, cada vez. No porque no sepa volar, sino porque la lista atrapa el error que se escapa en un día cansado.",
      },
      { type: "h2", text: "Validar antes de aplicar" },
      {
        type: "term",
        term: "Validar la configuración",
        definition: "pedirle al programa que lea su archivo de configuración y diga si tiene errores, sin aplicarlo. Casi todos los servicios importantes tienen un comando para eso.",
      },
      {
        type: "code",
        lang: "bash",
        code: `sudo nginx -t                          # nginx
sudo sshd -t                           # SSH
sudo visudo -c                         # sudoers
sudo systemd-analyze verify mi.service # unidades de systemd
sudo findmnt --verify                  # /etc/fstab
shellcheck backup.sh                   # scripts de bash: errores típicos
sudo logrotate -d /etc/logrotate.d/app # muestra qué haría, sin hacerlo`,
        caption: "Un comando de validación para cada cosa que puedes romper.",
      },
      {
        type: "p",
        text: "Estos comandos son tu red de seguridad. Si `nginx -t` dice que hay un error, el nginx que está corriendo sigue funcionando con la configuración vieja: no pasó nada. El problema aparece solo si aplicas sin validar. `shellcheck` es un analizador de scripts que encuentra comillas faltantes y otros errores antes de que el script corra.",
      },
      {
        type: "check",
        question: "Editaste la configuración de nginx. ¿Cuál es el orden más seguro?",
        options: [
          "`systemctl restart nginx` y, si falla, revisar el error.",
          "`nginx -t` y, solo si dice que está bien, `systemctl reload nginx`.",
          "Reiniciar el servidor completo para que tome todo y revisar los logs después.",
        ],
        answer: 1,
        explanation: "Validar primero evita aplicar algo roto. Y `reload` es más suave que `restart`: si la configuración nueva tuviera un problema, nginx sigue con la vieja en vez de quedar apagado.",
      },
      { type: "h2", text: "El ciclo de un cambio seguro" },
      {
        type: "diagram",
        caption: "Cada cambio sigue los mismos pasos. Si la verificación falla, vuelves atrás con la copia: un comando, sin improvisar.",
        layout: "flow",
        nodes: [
          { label: "Copia", sub: "cp archivo archivo.bak" },
          { label: "Edita", sub: "un cambio a la vez" },
          { label: "Valida", sub: "nginx -t, sshd -t…", highlight: true },
          { label: "Aplica", sub: "reload mejor que restart" },
          { label: "Verifica", sub: "status, curl, logs" },
        ],
      },
      {
        type: "term",
        term: "Rollback",
        definition: "volver al estado anterior cuando un cambio sale mal: restaurar la copia de la configuración, apuntar el enlace `current` a la versión previa o deshacer una actualización.",
      },
      {
        type: "p",
        text: "Haz un cambio a la vez: si cambias cinco cosas y algo falla, no sabrás cuál fue. Prueba primero en un servidor de pruebas que se parezca a producción. Y en equipos, la configuración no se edita a mano en cada servidor: vive en un repositorio con git y la aplica una herramienta de automatización, como Ansible, igual en todas las máquinas.",
      },
      { type: "h2", text: "Los errores que más vas a ver" },
      {
        type: "compare",
        caption: "El mensaje, su causa más común y el primer comando para investigar",
        columns: ["Causa típica", "Primer comando"],
        rows: [
          { label: "Permission denied", values: ["Falta `x` en una carpeta o el dueño no es el usuario del servicio", "`namei -l <ruta>`"] },
          { label: "No space left on device", values: ["Disco lleno, inodos agotados o archivo borrado abierto", "`df -h`, `df -i`, `lsof +L1`"] },
          { label: "Address already in use", values: ["Otro proceso ya usa ese puerto", "`sudo ss -tlnp`"] },
          { label: "Connection refused", values: ["Nada escucha en ese puerto", "`systemctl status`, `ss -tlnp`"] },
          { label: "command not found (en cron)", values: ["PATH reducido", "Usar rutas absolutas"] },
          { label: "Too many open files", values: ["Límite de archivos abiertos bajo o una fuga", "`/proc/<PID>/limits`, `LimitNOFILE=`"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu nueva versión de la API no arranca y `journalctl -u pedidos` dice `bind: address already in use` en el puerto 8080. ¿Qué haces?",
        answer: "`sudo ss -tlnp | grep 8080` para ver qué proceso tiene el puerto. Suele ser la versión vieja que quedó corriendo fuera de systemd (por ejemplo, lanzada a mano con `nohup`). Detenla con SIGTERM y arranca el servicio con `systemctl start pedidos`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No cambies cosas en producción con prisa y sin testigos. Evita los viernes a la tarde, avisa al equipo, ten el comando de rollback escrito antes de empezar y deja una sesión abierta extra si tocas SSH, sudo o el firewall. La mayoría de los desastres vienen de saltear un paso de la lista, no de no saber.",
      },
      {
        type: "check",
        question: "Cambiaste tres archivos de configuración a la vez, recargaste y la app empezó a fallar. ¿Qué haces?",
        options: [
          "Investigar los tres cambios en producción hasta encontrar el culpable, con la app caída.",
          "Volver atrás los tres con las copias para recuperar el servicio y probarlos de a uno en pruebas.",
          "Esperar a ver si se arregla solo, porque a veces los servicios tardan en tomar la configuración.",
        ],
        answer: 1,
        explanation: "Primero se recupera el servicio; después se investiga. Con las copias, volver atrás toma segundos. Probar de a un cambio en pruebas te dice cuál fue el culpable sin que los clientes lo sufran.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes moverte por un servidor, darle a cada servicio sus permisos, dejarlo corriendo con systemd, diagnosticar red, disco y rendimiento, y cambiar cosas sin romperlas. El siguiente paso natural en Forja es Docker, que se apoya en todo lo que viste acá.",
      },
    ],
    keyTakeaways: [
      "Valida antes de aplicar: `nginx -t`, `sshd -t`, `visudo -c`, `systemd-analyze verify`, `findmnt --verify`.",
      "Un cambio seguro es: copia, edita de a un cambio, valida, recarga y verifica.",
      "Ten el rollback listo antes de empezar y recupera el servicio antes de investigar.",
      "Cada error común tiene un primer comando: `namei -l`, `df`, `ss -tlnp`, `systemctl status`.",
    ],
  },
];

export default lessons;
