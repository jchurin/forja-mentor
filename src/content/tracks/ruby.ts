import type { Lesson, Track } from "../types";
import parteA from "./ruby/parte-a";
import parteB from "./ruby/parte-b";
import parteC from "./ruby/parte-c";
import parteD from "./ruby/parte-d";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./ruby/. Plan: docs/curriculum/ruby.md */
const order = [
  // Primeros pasos
  "ruby-que-es-y-primer-programa",
  "ruby-objetos-y-mensajes",
  "ruby-texto-numeros-y-entrada",
  "ruby-decisiones-nil-y-verdad",
  "ruby-metodos-y-argumentos",
  // Colecciones y bloques
  "ruby-arrays-y-referencias",
  "ruby-hashes-y-simbolos",
  "ruby-bloques-y-yield",
  "ruby-enumerable-transformar-colecciones",
  "ruby-agrupar-contar-y-acumular",
  "ruby-rangos-set-y-lazy",
  "ruby-procs-y-lambdas",
  // Objetos y datos
  "ruby-clases-y-objetos",
  "ruby-modulos-mixins-y-herencia",
  "ruby-excepciones-y-errores",
  "ruby-pattern-matching-case-in",
  // El ecosistema y Ruby avanzado
  "ruby-gems-y-bundler",
  "ruby-metaprogramacion-con-criterio",
  "ruby-threads-y-el-gvl",
  "ruby-fibers-procesos-y-ractors",
  // En producción
  "ruby-testing-minitest-y-rspec",
  "ruby-seguridad-especifica",
  "ruby-rendimiento-medir-y-yjit",
  "ruby-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC, ...parteD].map((l) => [l.slug, l]));

const track: Track = {
  slug: "ruby",
  title: "Ruby desde cero",
  description:
    "Aprende Ruby sin experiencia previa: objetos, bloques, colecciones, clases y pattern matching, hasta tests, seguridad y despliegue, paso a paso y con práctica.",
  kind: "tecnologia",
  format: "guiado",
  icon: "💎",
  skillIds: ["ruby"],
  fastTrack: {
    fromSlug: "ruby-bloques-y-yield",
    note: "Si ya programas en otro lenguaje, empieza por los bloques: junto con Enumerable son lo que más distingue a Ruby, y el resto de la ruta se apoya en ellos. Repasa antes la regla de verdad (solo false y nil son falsos) y los símbolos.",
  },
  legacySlugs: {
    "ruby-todo-es-un-objeto": "ruby-objetos-y-mensajes",
    "ruby-bloques-procs-y-lambdas": "ruby-bloques-y-yield",
    "ruby-hashes-simbolos-y-colecciones": "ruby-hashes-y-simbolos",
    "ruby-enumerable-a-fondo": "ruby-enumerable-transformar-colecciones",
    "ruby-clases-modulos-y-mixins": "ruby-clases-y-objetos",
    "ruby-excepciones-y-manejo-de-errores": "ruby-excepciones-y-errores",
    "ruby-metaprogramacion": "ruby-metaprogramacion-con-criterio",
    "ruby-pattern-matching": "ruby-pattern-matching-case-in",
    "ruby-concurrencia-fibers-y-ractors": "ruby-threads-y-el-gvl",
    "ruby-testing-con-rspec-y-minitest": "ruby-testing-minitest-y-rspec",
    "ruby-rails-rendimiento-y-seguridad": "ruby-rendimiento-medir-y-yjit",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
