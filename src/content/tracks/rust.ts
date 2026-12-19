import type { Lesson, Track } from "../types";
import parteA from "./rust/parte-a";
import parteB from "./rust/parte-b";
import parteC from "./rust/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./rust/. Plan: docs/curriculum/rust.md */
const order = [
  // Primeros pasos
  "rust-que-es-y-tu-primer-programa",
  "rust-variables-tipos-y-mutabilidad",
  "rust-funciones-y-control-de-flujo",
  // El corazón de Rust: ownership
  "rust-ownership-y-movimientos",
  "rust-prestamos-y-referencias",
  "rust-strings-y-slices",
  // Modelar datos
  "rust-structs-y-metodos",
  "rust-enums-y-match",
  "rust-option-en-lugar-de-null",
  // Errores y proyectos
  "rust-errores-con-result",
  "rust-modulos-crates-y-cargo",
  "rust-errores-propios-thiserror-y-anyhow",
  // Colecciones y abstracciones
  "rust-colecciones-vec-hashmap-y-btreemap",
  "rust-iteradores-sin-bucles",
  "rust-traits-comportamiento-compartido",
  "rust-genericos-impl-y-dyn",
  "rust-closures-y-captura",
  "rust-lifetimes-cuanto-vive-un-prestamo",
  // Concurrencia sin miedo
  "rust-smart-pointers-box-rc-y-refcell",
  "rust-hilos-canales-y-mutex",
  "rust-async-con-tokio",
  // En producción
  "rust-testing-unitarios-integracion-y-doc",
  "rust-rendimiento-y-despliegue",
  "rust-unsafe-ffi-y-seguridad-de-dependencias",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "rust",
  title: "Rust desde cero",
  description:
    "Aprende Rust sin experiencia previa: ownership, structs, errores, traits, concurrencia y async, hasta testear, optimizar y desplegar, paso a paso y con práctica.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🦀",
  skillIds: ["rust"],
  fastTrack: {
    fromSlug: "rust-ownership-y-movimientos",
    note: "Si ya programas en otro lenguaje y conoces variables, funciones y bucles, empieza por ownership: es la idea que hace distinto a Rust y todo lo demás se apoya en ella.",
  },
  legacySlugs: {
    "rust-cargo-y-herramientas": "rust-modulos-crates-y-cargo",
    "rust-ownership-y-borrowing": "rust-ownership-y-movimientos",
    "rust-structs-enums-y-pattern-matching": "rust-enums-y-match",
    "rust-manejo-de-errores": "rust-errores-con-result",
    "rust-traits-y-genericos": "rust-traits-comportamiento-compartido",
    "rust-lifetimes": "rust-lifetimes-cuanto-vive-un-prestamo",
    "rust-colecciones-iteradores-y-closures": "rust-colecciones-vec-hashmap-y-btreemap",
    "rust-smart-pointers": "rust-smart-pointers-box-rc-y-refcell",
    "rust-concurrencia-hilos-y-canales": "rust-hilos-canales-y-mutex",
    "rust-async-y-tokio": "rust-async-con-tokio",
    "rust-testing-y-rendimiento": "rust-testing-unitarios-integracion-y-doc",
    "rust-unsafe-ffi-y-seguridad": "rust-unsafe-ffi-y-seguridad-de-dependencias",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
