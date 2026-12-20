# Linux desde cero

**Para quién:** personas que programan (o están empezando) y nunca usaron una terminal de Linux, o que la usan copiando comandos sin entender qué hacen, y que van a tener que trabajar con servidores, contenedores o la nube.  
**Al terminar vas a poder:** moverte por un servidor y combinar comandos (`grep`, `sort`, `awk`) para responder preguntas sobre logs y procesos; crear usuarios y repartir permisos con el mínimo privilegio, incluida una carpeta compartida por un equipo y reglas de `sudo` acotadas; instalar software con APT o DNF y dejar tu app corriendo como servicio de systemd, con logs, rotación y tareas programadas; diagnosticar un servicio que no responde, un disco lleno o un servidor lento con un método; endurecer un servidor (SSH con claves, firewall, servicios aislados) y aplicar cambios en producción validando antes y con plan de vuelta atrás.  
**Antes conviene:** nada. Fundamentos de programación ayuda; la ruta explica cada término nuevo.  
**Duración estimada:** 3 horas y cuarto (194 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `linux-que-es-linux` Qué es Linux y por qué está en casi todos los servidores | Al terminar vas a poder explicar qué es Linux, distinguir el kernel de una distribución y averiguar qué distribución tiene un servidor. | 6 | — |
| 2 | `linux-terminal-primeros-comandos` La terminal: leer el prompt y moverte entre carpetas | Al terminar vas a poder moverte entre carpetas con rutas absolutas y relativas, leer el prompt y encontrar la ayuda de cualquier comando. | 7 | — |
| 3 | `linux-arbol-de-directorios` El árbol de directorios: dónde vive cada cosa | Al terminar vas a poder ubicar la configuración, los logs y los datos de un programa en el árbol de directorios y decidir dónde instalar tu propia app. | 7 | — |
| 4 | `linux-archivos-crear-copiar-borrar` Archivos: crear, leer, copiar y borrar sin miedo | Al terminar vas a poder crear, leer, copiar, mover y borrar archivos con seguridad, incluido seguir un log en vivo y respaldar una configuración antes de editarla. | 8 | — |

### Combinar comandos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `linux-redirecciones-y-pipes` Redirecciones y pipes: conectar comandos | Al terminar vas a poder guardar la salida de un comando, separar los errores, encadenar comandos con pipes y usar el código de salida para decidir el paso siguiente. | 8 | — |
| 6 | `linux-grep-sort-uniq-filtrar-texto` Filtrar texto: grep, sort, uniq y cut | Al terminar vas a poder buscar líneas con grep, extraer columnas con cut y armar un ranking con sort y uniq para responder preguntas sobre un log. | 8 | — |
| 7 | `linux-awk-columnas-y-reportes` awk: columnas, filtros y totales | Al terminar vas a poder usar awk para elegir columnas, filtrar líneas por una condición y calcular totales por grupo a partir de la salida de un comando. | 9 | — |
| 8 | `linux-find-enlaces-e-inodos` Encontrar archivos y crear enlaces: find, ln e inodos | Al terminar vas a poder encontrar archivos por nombre, tamaño o antigüedad con find y usar un enlace simbólico para cambiar de versión una app. | 8 | — |

### Usuarios y permisos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `linux-usuarios-y-grupos` Usuarios y grupos: quién es quién en el servidor | Al terminar vas a poder leer /etc/passwd, crear una cuenta para una persona y otra para un servicio, y agregar a alguien a un grupo sin quitarle los demás. | 8 | `linux-usuarios-humanos-passwd` |
| 10 | `linux-permisos-rwx-chmod-chown` Permisos: leer rwx y cambiarlos con chmod y chown | Al terminar vas a poder leer los permisos de un archivo, traducirlos a octal, cambiarlos con chmod y chown y encontrar la causa de un «Permission denied». | 9 | — |
| 11 | `linux-umask-setgid-y-carpetas-compartidas` Carpetas compartidas: umask, setgid y sticky bit | Al terminar vas a poder preparar una carpeta para que varias personas trabajen en ella y explicar qué permisos reciben los archivos nuevos. | 8 | `linux-directorio-compartido-permisos` |
| 12 | `linux-sudo-y-root` root y sudo: poder de administrador con cuidado | Al terminar vas a poder usar sudo para tareas puntuales de administrador y escribir una regla que deje a un usuario ejecutar un solo comando como root. | 7 | — |

### Programas y procesos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 13 | `linux-paquetes-apt-y-dnf` Instalar programas: paquetes con APT y DNF | Al terminar vas a poder instalar, actualizar y quitar programas con apt o dnf, y decidir cuándo fijar una versión o agregar un repositorio de terceros. | 8 | — |
| 14 | `linux-procesos-ps-y-proc` Procesos: qué está corriendo y cómo inspeccionarlo | Al terminar vas a poder listar los procesos de un servidor, encontrar los que más memoria o procesador usan e interpretar su estado. | 8 | `linux-procesos-por-usuario` |
| 15 | `linux-senales-y-prioridades` Señales y prioridades: detener procesos sin romper nada | Al terminar vas a poder detener un proceso de forma ordenada, elegir la señal correcta para cada caso y ejecutar una tarea pesada sin afectar a producción. | 7 | — |

### Servicios que se cuidan solos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `linux-systemd-servicios-y-unidades` systemd: servicios que arrancan y se reinician solos | Al terminar vas a poder manejar servicios con systemctl y escribir una unidad de systemd para tu app que arranque con el servidor y se reinicie si falla. | 9 | `linux-unidad-systemd-endurecida` |
| 17 | `linux-journald-y-logs` Logs: journalctl, /var/log y logrotate | Al terminar vas a poder encontrar los logs de un servicio en una ventana de tiempo, filtrarlos por gravedad y configurar la rotación para que no llenen el disco. | 8 | `linux-intentos-ssh-fallidos` |
| 18 | `linux-cron-y-timers` Tareas programadas: cron y timers de systemd | Al terminar vas a poder programar una tarea repetitiva con cron o con un timer de systemd y diagnosticar por qué no se ejecuta. | 8 | — |

### Redes y discos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `linux-redes-ip-ss-dig-curl` Redes: diagnosticar «no conecta» con ip, ss, dig y curl | Al terminar vas a poder seguir un método para averiguar por qué un servicio no responde, revisando dirección, puerto, nombre y respuesta HTTP. | 9 | — |
| 20 | `linux-discos-montajes-y-espacio` Discos: espacio, montajes y «No space left on device» | Al terminar vas a poder encontrar qué ocupa el espacio de un disco, liberarlo de forma segura y montar un disco nuevo de forma permanente. | 9 | `linux-reporte-uso-disco` |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `linux-ssh-y-gestion-de-claves` SSH y claves: entrar a servidores de forma segura | Al terminar vas a poder entrar a un servidor con una clave SSH, configurar accesos cómodos y desactivar el acceso por contraseña de forma segura. | 9 | — |
| 22 | `linux-endurecimiento-de-servidores` Firewall y endurecimiento: proteger un servidor expuesto | Al terminar vas a poder configurar un firewall que solo deje pasar lo necesario y aplicar una lista de controles básicos a un servidor nuevo. | 9 | — |
| 23 | `linux-diagnostico-de-rendimiento` Diagnóstico de rendimiento: ¿procesador, memoria o disco? | Al terminar vas a poder usar uptime, top, free, vmstat e iostat para decidir si un servidor lento tiene un problema de procesador, de memoria o de disco. | 9 | — |
| 24 | `linux-probar-cambios-y-errores-comunes` Cambiar sin romper: validar, aplicar y errores comunes | Al terminar vas a poder aplicar un cambio de configuración en producción con validación previa y plan de vuelta atrás, y reconocer los errores más comunes de un servidor. | 8 | — |

## Ruta rápida
Si ya te mueves con soltura en la terminal, combinas comandos con pipes, entiendes permisos `rwx` y usas `sudo` y `apt`, empieza en `linux-systemd-servicios-y-unidades` (lección 16): desde ahí aparece lo que hace falta para operar un servidor (servicios, logs, tareas programadas, red, discos, seguridad y rendimiento). Si `awk` no te resulta familiar, haz antes la lección 7: varios ejercicios lo usan.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `linux-jerarquia-del-sistema-de-archivos` | Lecciones 3 (directorios, montajes, `/proc`) y 8 (inodos, enlaces, `find`) → redirige a `linux-arbol-de-directorios` |
| `linux-usuarios-grupos-y-permisos` | Lecciones 9 (usuarios), 10 (rwx, chmod, chown), 11 (umask, setgid, sticky, ACL, setuid) y 12 (sudo) → redirige a `linux-permisos-rwx-chmod-chown` |
| `linux-procesos-y-senales` | Lecciones 14 (ps, estados, `/proc/PID`) y 15 (señales, nice, ionice, tmux) → redirige a `linux-procesos-ps-y-proc` |
| `linux-gestion-de-paquetes-apt-y-dnf` | Lección 13 → redirige a `linux-paquetes-apt-y-dnf` |
| `linux-systemd-y-journald` | Lecciones 16 (systemctl, unidades, targets) y 17 (journalctl) → redirige a `linux-systemd-servicios-y-unidades` |
| `linux-redes-ip-ss-dig-y-curl` | Lección 19 (el firewall pasó a la 22) → redirige a `linux-redes-ip-ss-dig-curl` |
| `linux-almacenamiento-discos-y-montajes` | Lección 20 → redirige a `linux-discos-montajes-y-espacio` |
| `linux-logs-rsyslog-y-logrotate` | Lección 17 → redirige a `linux-journald-y-logs` |
| `linux-tareas-programadas-cron-y-timers` | Lección 18 → redirige a `linux-cron-y-timers` |
| `linux-diagnostico-de-rendimiento` | Se mantiene el slug (mismo tema, reescrita; lección 23) |
| `linux-ssh-y-gestion-de-claves` | Se mantiene el slug (mismo tema, reescrita; lección 21) |
| `linux-endurecimiento-de-servidores` | Se mantiene el slug (ahora incluye el firewall; lección 22) |

## Fuera de alcance
- Scripting de bash en profundidad (variables, condicionales, bucles, funciones, `set -euo pipefail`): aquí solo se combinan comandos; Forja tiene la ruta de Bash.
- LVM en detalle (crear grupos y volúmenes), RAID y sistemas de archivos en red (NFS): la lección 20 muestra cómo agrandar un volumen con `lvextend -r` y nombra el resto.
- Configuración permanente de la red (netplan, NetworkManager, systemd-networkd) y rutas avanzadas: en la nube suele venir resuelta por el proveedor.
- Reenvío de logs (rsyslog remoto, Loki, Elastic): se nombra como paso de producción; se ve en la ruta de Docker, CI/CD y observabilidad.
- SELinux y AppArmor, auditd y AIDE: se nombran como siguientes pasos del endurecimiento.
- Automatización de configuración (Ansible) y compilación del kernel: fuera del objetivo de quien empieza a operar servidores.
