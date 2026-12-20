import type { Lesson, Track } from "../types";
import parteA from "./linux/parte-a";
import parteB from "./linux/parte-b";
import parteC from "./linux/parte-c";
import parteD from "./linux/parte-d";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./linux/. Plan: docs/curriculum/linux.md */
const order = [
  // Primeros pasos
  "linux-que-es-linux",
  "linux-terminal-primeros-comandos",
  "linux-arbol-de-directorios",
  "linux-archivos-crear-copiar-borrar",
  // Combinar comandos
  "linux-redirecciones-y-pipes",
  "linux-grep-sort-uniq-filtrar-texto",
  "linux-awk-columnas-y-reportes",
  "linux-find-enlaces-e-inodos",
  // Usuarios y permisos
  "linux-usuarios-y-grupos",
  "linux-permisos-rwx-chmod-chown",
  "linux-umask-setgid-y-carpetas-compartidas",
  "linux-sudo-y-root",
  // Programas y procesos
  "linux-paquetes-apt-y-dnf",
  "linux-procesos-ps-y-proc",
  "linux-senales-y-prioridades",
  // Servicios que se cuidan solos
  "linux-systemd-servicios-y-unidades",
  "linux-journald-y-logs",
  "linux-cron-y-timers",
  // Redes y discos
  "linux-redes-ip-ss-dig-curl",
  "linux-discos-montajes-y-espacio",
  // En producción
  "linux-ssh-y-gestion-de-claves",
  "linux-endurecimiento-de-servidores",
  "linux-diagnostico-de-rendimiento",
  "linux-probar-cambios-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC, ...parteD].map((l) => [l.slug, l]));

const track: Track = {
  slug: "linux",
  title: "Linux desde cero",
  description:
    "Aprende Linux sin experiencia previa: la terminal, archivos, permisos, procesos y servicios, hasta administrar y diagnosticar un servidor real en producción.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🐧",
  skillIds: ["linux"],
  fastTrack: {
    fromSlug: "linux-systemd-servicios-y-unidades",
    note: "Si ya te mueves con soltura en la terminal, combinas comandos con pipes, entiendes permisos rwx y usas sudo y apt, empieza por systemd: desde ahí aparece lo que necesitas para operar un servidor.",
  },
  legacySlugs: {
    "linux-jerarquia-del-sistema-de-archivos": "linux-arbol-de-directorios",
    "linux-usuarios-grupos-y-permisos": "linux-permisos-rwx-chmod-chown",
    "linux-procesos-y-senales": "linux-procesos-ps-y-proc",
    "linux-gestion-de-paquetes-apt-y-dnf": "linux-paquetes-apt-y-dnf",
    "linux-systemd-y-journald": "linux-systemd-servicios-y-unidades",
    "linux-redes-ip-ss-dig-y-curl": "linux-redes-ip-ss-dig-curl",
    "linux-almacenamiento-discos-y-montajes": "linux-discos-montajes-y-espacio",
    "linux-logs-rsyslog-y-logrotate": "linux-journald-y-logs",
    "linux-tareas-programadas-cron-y-timers": "linux-cron-y-timers",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
