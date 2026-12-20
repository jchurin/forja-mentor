import type { Lesson, Track } from "../types";
import parteA from "./python/parte-a";
import parteB from "./python/parte-b";
import parteC from "./python/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./python/. Plan: docs/curriculum/python.md */
const order = [
  // Primeros pasos
  "python-que-es-y-tu-primer-programa",
  "python-variables-y-tipos-basicos",
  "python-decisiones-y-bucles",
  "python-funciones",
  // Guardar y ordenar datos
  "python-listas-y-tuplas",
  "python-diccionarios-y-conjuntos",
  "python-variables-son-etiquetas",
  "python-comprehensions-y-funciones-integradas",
  // Programas de verdad
  "python-modulos-paquetes-y-pyproject",
  "python-entornos-virtuales-y-uv",
  "python-errores-y-excepciones",
  "python-archivos-pathlib-y-with",
  "python-collections-y-re",
  "python-fechas-y-logging",
  // Código profesional
  "python-clases-y-objetos",
  "python-dataclasses-y-composicion",
  "python-closures-y-decoradores",
  "python-generadores-e-iteradores",
  "python-type-hints-y-chequeo",
  // En producción
  "python-asyncio-y-concurrencia",
  "python-testing-con-pytest",
  "python-rendimiento-medir-y-optimizar",
  "python-seguridad-y-dependencias",
  "python-del-codigo-a-produccion",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "python",
  title: "Python desde cero",
  description:
    "Aprende Python sin experiencia previa: de tu primer programa a clases, archivos, tests, concurrencia y despliegue, paso a paso y con práctica.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🐍",
  skillIds: ["python"],
  fastTrack: {
    fromSlug: "python-variables-son-etiquetas",
    note: "Si ya programas en otro lenguaje y conoces variables, bucles, funciones y listas, empieza por el modelo de objetos de Python: desde ahí aparece lo propio del lenguaje.",
  },
  legacySlugs: {
    "python-sintaxis-y-colecciones": "python-listas-y-tuplas",
    "python-modelo-de-datos-objetos-y-mutabilidad": "python-variables-son-etiquetas",
    "python-funciones-modulos-y-entornos-virtuales": "python-modulos-paquetes-y-pyproject",
    "python-biblioteca-estandar-esencial": "python-collections-y-re",
    "python-poo-clases-y-dataclasses": "python-clases-y-objetos",
    "python-idiomatico-comprehensions-generadores-typing": "python-comprehensions-y-funciones-integradas",
    "python-excepciones-y-context-managers": "python-errores-y-excepciones",
    "python-typing-avanzado-genericos-y-protocolos": "python-type-hints-y-chequeo",
    "python-rendimiento-y-seguridad-en-produccion": "python-rendimiento-medir-y-optimizar",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
