import type { Lesson, Track } from "../types";
import parteA from "./cobol/parte-a";
import parteB from "./cobol/parte-b";
import parteC from "./cobol/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./cobol/. Plan: docs/curriculum/cobol.md */
const order = [
  // Primeros pasos
  "cobol-por-que-sigue-vivo",
  "cobol-tu-primer-programa",
  "cobol-formato-fijo-y-columnas",
  // Datos con forma
  "cobol-niveles-y-pic",
  "cobol-signo-decimales-y-campos-editados",
  "cobol-usage-comp-3-y-redefines",
  "cobol-tablas-con-occurs",
  "cobol-move-truncado-y-alineacion",
  // La lógica del programa
  "cobol-aritmetica-compute-y-rounded",
  "cobol-if-evaluate-y-niveles-88",
  "cobol-perform-y-bucles",
  // Trabajar con texto
  "cobol-string-unstring-y-numval",
  "cobol-inspect-y-funciones-de-texto",
  // Archivos y batch
  "cobol-archivos-secuenciales-y-file-status",
  "cobol-archivos-indexados-vsam",
  "cobol-sort-y-merge",
  "cobol-reportes-con-corte-de-control",
  // Programas que cooperan
  "cobol-subprogramas-y-copybooks",
  // El ecosistema mainframe
  "cobol-jcl-y-datasets",
  "cobol-db2-sql-embebido",
  "cobol-cics-transacciones-online",
  // En producción
  "cobol-testing-y-control-de-versiones",
  "cobol-abends-depuracion-y-rendimiento",
  "cobol-modernizacion-sin-romper-nada",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "cobol",
  title: "COBOL desde cero",
  description:
    "Aprende COBOL sin haber visto nunca un mainframe: datos con PIC, decimales exactos, archivos y procesos batch, JCL, DB2 y CICS, hasta probar, depurar y modernizar sistemas reales.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🏦",
  skillIds: ["cobol"],
  fastTrack: {
    fromSlug: "cobol-archivos-secuenciales-y-file-status",
    note: "Si ya leíste COBOL y te manejas con niveles, PIC, MOVE y PERFORM, empieza por los archivos: desde ahí está lo que exige un batch real (FILE STATUS, SORT, cortes de control, subprogramas, JCL, DB2, CICS y producción).",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
