import type { Lesson, Track } from "../types";
import parteA from "./fundamentos-programacion/parte-a";
import parteB from "./fundamentos-programacion/parte-b";
import parteC from "./fundamentos-programacion/parte-c";
import parteD from "./fundamentos-programacion/parte-d";

/** Orden del temario (formato guiado). Plan: docs/curriculum/fundamentos-programacion.md */
const order = [
  // Primeros pasos
  "programacion-que-es-programar",
  "programacion-como-piensa-un-programador",
  "programacion-variables-y-tipos",
  "programacion-condicionales",
  "programacion-bucles",
  // Organizar el código
  "programacion-funciones",
  "programacion-funciones-puras-y-efectos",
  "programacion-descomponer-problemas",
  "programacion-errores-y-excepciones",
  "programacion-depurar-con-metodo",
  // Pensar en algoritmos
  "algoritmos-big-o-como-crece-el-trabajo",
  "algoritmos-big-o-a-ojo",
  "algoritmos-recursion",
  "algoritmos-busqueda-lineal-y-binaria",
  "algoritmos-ordenamiento",
  // Estructuras de datos
  "estructuras-datos-listas-y-arrays",
  "estructuras-datos-diccionarios-y-conjuntos",
  "estructuras-datos-pilas-y-colas",
  "estructuras-datos-arboles",
  "estructuras-datos-arboles-binarios-de-busqueda",
  "estructuras-datos-grafos",
  "estructuras-datos-heaps-y-colas-de-prioridad",
  // Algoritmos para problemas reales
  "algoritmos-recorridos-bfs-y-dfs",
  "algoritmos-memoizacion-y-programacion-dinamica",
  // En un equipo real
  "programacion-codigo-legible",
  "programacion-pruebas-automaticas",
  "algoritmos-rendimiento-medir-antes-de-optimizar",
  "programacion-seguridad-no-confies-en-la-entrada",
  "programacion-que-funcione-en-otra-computadora",
  "programacion-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC, ...parteD].map((l) => [l.slug, l]));

const track: Track = {
  slug: "fundamentos-programacion",
  title: "Fundamentos de programación",
  description:
    "Aprende a programar desde cero: cómo pensar un problema, variables, funciones, estructuras de datos y algoritmos, y las prácticas de un equipo real.",
  kind: "fundamentos",
  format: "guiado",
  icon: "🧱",
  skillIds: ["programacion", "estructuras-datos", "algoritmos"],
  fastTrack: {
    fromSlug: "algoritmos-big-o-como-crece-el-trabajo",
    note: "Si ya programas en algún lenguaje y manejas variables, bucles, funciones y excepciones, empieza por Big O: desde ahí la ruta cubre eficiencia, estructuras de datos, algoritmos y prácticas de equipo.",
  },
  legacySlugs: {
    "que-es-programar-y-como-piensa-un-programador": "programacion-como-piensa-un-programador",
    "variables-tipos-y-control-de-flujo": "programacion-variables-y-tipos",
    "funciones-y-descomposicion-de-problemas": "programacion-funciones",
    "estructuras-de-datos-esenciales-arrays-hash-maps-pilas-colas": "estructuras-datos-listas-y-arrays",
    "arboles-y-grafos-en-la-practica": "estructuras-datos-arboles",
    "complejidad-big-o-busqueda-y-ordenamiento": "algoritmos-big-o-como-crece-el-trabajo",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
