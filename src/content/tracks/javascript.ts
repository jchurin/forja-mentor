import type { Lesson, Track } from "../types";
import parteA from "./javascript/parte-a";
import parteB from "./javascript/parte-b";
import parteC from "./javascript/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/javascript.md */
const order = [
  // Primeros pasos
  "javascript-que-es-y-donde-corre",
  "javascript-variables-let-y-const",
  "javascript-tipos-primitivos",
  "javascript-coercion-e-igualdad",
  // Funciones, objetos y colecciones
  "javascript-funciones-y-flechas",
  "javascript-scope-y-closures",
  "javascript-objetos-y-referencias",
  "javascript-arrays-y-sus-metodos",
  "javascript-map-set-y-colecciones",
  // Objetos, clases y errores
  "javascript-prototipos-y-this",
  "javascript-clases-y-campos-privados",
  "javascript-manejo-de-errores",
  // Asincronía
  "javascript-event-loop",
  "javascript-promesas",
  "javascript-async-await-y-paralelismo",
  "javascript-errores-asincronos-y-cancelacion",
  // Código que escala
  "javascript-modulos-import-export",
  "javascript-iteradores-y-generadores",
  "javascript-proxy-reflect-y-metaprogramacion",
  // En producción
  "javascript-testing-vitest-y-node-test",
  "javascript-seguridad-xss",
  "javascript-seguridad-prototype-pollution",
  "javascript-memoria-rendimiento-y-motor-v8",
  "javascript-dependencias-build-y-despliegue",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "javascript",
  title: "JavaScript desde cero",
  description:
    "Aprende el lenguaje de la web sin experiencia previa: variables, funciones, objetos, asincronía y módulos, hasta testing, seguridad y despliegue, paso a paso y con práctica.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🟨",
  skillIds: ["javascript"],
  fastTrack: {
    fromSlug: "javascript-prototipos-y-this",
    note: "Si ya escribes JavaScript y manejas funciones, objetos y arrays, empieza por prototipos y this: desde ahí la ruta cubre clases, errores, asincronía, módulos y producción.",
  },
  legacySlugs: {
    "javascript-tipos-valores-y-coercion": "javascript-tipos-primitivos",
    "javascript-funciones-scope-y-closures": "javascript-scope-y-closures",
    "javascript-objetos-prototipos-y-clases": "javascript-prototipos-y-this",
    "javascript-arrays-iteracion-y-colecciones": "javascript-arrays-y-sus-metodos",
    "javascript-asincronia-promesas-async-await-event-loop": "javascript-promesas",
    "javascript-modulos-y-javascript-moderno": "javascript-modulos-import-export",
    "javascript-manejo-de-errores-y-excepciones": "javascript-manejo-de-errores",
    "javascript-seguridad-xss-prototype-pollution": "javascript-seguridad-xss",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
