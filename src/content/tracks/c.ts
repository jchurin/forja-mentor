import type { Lesson, Track } from "../types";
import parteA from "./c/parte-a";
import parteB from "./c/parte-b";
import parteC from "./c/parte-c";
import parteD from "./c/parte-d";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./c/. Plan: docs/curriculum/c.md */
const order = [
  // Primeros pasos
  "c-que-es-c-y-tu-primer-programa",
  "c-variables-tipos-y-tamanos",
  "c-conversiones-y-desbordamientos",
  "c-compilar-enlazar-y-headers",
  // Punteros y texto
  "c-punteros-direcciones-y-valor",
  "c-arreglos-y-aritmetica-de-punteros",
  "c-cadenas-terminadas-en-nulo",
  "c-leer-entrada-con-fgets-y-strtol",
  // Memoria dinámica
  "c-pila-heap-y-malloc",
  "c-realloc-y-buffers-que-crecen",
  "c-errores-de-memoria-valgrind-y-asan",
  // Tus propios tipos
  "c-structs-y-padding",
  "c-enums-y-unions-etiquetadas",
  "c-punteros-a-funcion-y-callbacks",
  "c-modulos-tipos-opacos-y-static",
  // Preprocesador y bits
  "c-preprocesador-y-macros",
  "c-manipulacion-de-bits",
  // Hablar con el sistema
  "c-archivos-con-stdio-y-errno",
  "c-posix-descriptores-y-procesos",
  // En producción
  "c-comportamiento-indefinido",
  "c-make-y-depuracion-con-gdb",
  "c-testing-y-fuzzing",
  "c-codificacion-segura",
  "c-rendimiento-y-despliegue",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC, ...parteD].map((l) => [l.slug, l]));

const track: Track = {
  slug: "c",
  title: "C desde cero: programación de sistemas",
  description:
    "Aprende C sin experiencia previa en el lenguaje: punteros, memoria, cadenas, structs, archivos y POSIX, hasta código seguro, probado y listo para producción.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🔧",
  skillIds: ["c"],
  fastTrack: {
    fromSlug: "c-pila-heap-y-malloc",
    note: "Si ya programaste en C o C++ y te manejas con punteros, arreglos y cadenas, empieza por memoria dinámica: desde ahí aparece lo que exige el C de un equipo real (propiedad de la memoria, sanitizers, módulos, POSIX y producción).",
  },
  legacySlugs: {
    "c-compilacion-y-enlazado": "c-compilar-enlazar-y-headers",
    "c-tipos-y-promocion-entera": "c-conversiones-y-desbordamientos",
    "c-punteros-y-arreglos": "c-punteros-direcciones-y-valor",
    "c-cadenas-de-caracteres": "c-cadenas-terminadas-en-nulo",
    "c-memoria-dinamica-malloc-free-valgrind": "c-pila-heap-y-malloc",
    "c-structs-unions-y-enums": "c-structs-y-padding",
    "c-archivos-y-entrada-salida-posix": "c-archivos-con-stdio-y-errno",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
