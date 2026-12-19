import type { Lesson, Track } from "../types";
import parteA from "./bash/parte-a";
import parteB from "./bash/parte-b";
import parteC from "./bash/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./bash/. Plan: docs/curriculum/bash.md */
const order = [
  // Primeros pasos
  "bash-que-es-la-terminal-y-la-shell",
  "bash-anatomia-de-un-comando",
  "bash-tu-primer-script",
  // Cómo lee Bash cada línea
  "bash-variables-y-entorno",
  "bash-comillas-simples-y-dobles",
  "bash-expansiones-y-comodines",
  "bash-expansion-de-parametros",
  "bash-arrays-indexados-y-asociativos",
  // Conectar comandos
  "bash-redirecciones-y-stderr",
  "bash-pipes-y-subshells",
  "bash-here-docs-y-descriptores",
  // Decidir y repetir
  "bash-codigos-de-salida",
  "bash-condiciones-con-corchetes-y-case",
  "bash-bucles-y-leer-archivos",
  "bash-funciones",
  // Scripts de verdad
  "bash-modo-estricto",
  "bash-opciones-con-getopts",
  "bash-grep-y-sed",
  "bash-awk-y-pipelines-de-texto",
  // Procesos y señales
  "bash-procesos-en-segundo-plano",
  "bash-senales-trap-y-limpieza",
  // En producción
  "bash-shellcheck-shfmt-y-bats",
  "bash-seguridad-en-scripts",
  "bash-rendimiento-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "bash",
  title: "Bash y la terminal desde cero",
  description:
    "Aprende a usar la terminal y a escribir scripts de Bash sin experiencia previa: de tus primeros comandos a scripts robustos, seguros y testeados como los de un equipo real.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🐚",
  skillIds: ["bash"],
  fastTrack: {
    fromSlug: "bash-comillas-simples-y-dobles",
    note: "Si ya usas la terminal a diario y escribiste algún script, empieza por las comillas: ahí nacen la mayoría de los bugs de Bash, y desde ahí la ruta va a lo que se suele aprender mal (expansiones, pipes, modo estricto, señales y seguridad).",
  },
  legacySlugs: {
    "bash-shell-terminal-y-primeros-comandos": "bash-que-es-la-terminal-y-la-shell",
    "bash-comillas-y-expansiones": "bash-comillas-simples-y-dobles",
    "bash-variables-arrays-y-parametros": "bash-expansion-de-parametros",
    "bash-redirecciones-pipes-y-descriptores": "bash-redirecciones-y-stderr",
    "bash-codigos-de-salida-y-modo-estricto": "bash-modo-estricto",
    "bash-condicionales-y-bucles": "bash-condiciones-con-corchetes-y-case",
    "bash-funciones-argumentos-y-opciones": "bash-funciones",
    "bash-procesamiento-de-texto-grep-sed-awk": "bash-awk-y-pipelines-de-texto",
    "bash-procesos-senales-y-trap": "bash-senales-trap-y-limpieza",
    "bash-buenas-practicas-shellcheck-y-tests": "bash-shellcheck-shfmt-y-bats",
    "bash-seguridad-en-scripts-de-shell": "bash-seguridad-en-scripts",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
