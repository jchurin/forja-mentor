import type { Lesson, Track } from "../types";
import parteA from "./testing/parte-a";
import parteB from "./testing/parte-b";
import parteC from "./testing/parte-c";
import parteD from "./testing/parte-d";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./testing/. Plan: docs/curriculum/testing.md */
const order = [
  // Primeros pasos
  "testing-por-que-testear",
  "testing-tu-primer-test-con-vitest",
  "testing-arrange-act-assert",
  "testing-que-casos-probar",
  // Tests unitarios de verdad
  "testing-aserciones-utiles",
  "testing-tdd-rojo-verde-refactor",
  "testing-codigo-testeable",
  "testing-dobles-de-prueba",
  "testing-cuando-no-mockear",
  "testing-tiempo-y-azar",
  // Probar el sistema completo
  "testing-piramide-y-estrategia",
  "testing-integracion-con-base-de-datos",
  "testing-probar-una-api-http",
  "testing-simular-servicios-externos",
  "testing-end-to-end-con-playwright",
  "testing-tests-flaky",
  // En el equipo y en producción
  "testing-cobertura-y-mutacion",
  "testing-tests-en-ci",
  "testing-tests-de-seguridad",
  "testing-pruebas-de-carga",
  "testing-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC, ...parteD].map((l) => [l.slug, l]));

const track: Track = {
  slug: "testing",
  title: "Testing de software desde cero",
  description:
    "Aprende a escribir tests que te den confianza real, desde tu primer test hasta integración, end-to-end y CI, paso a paso y con ejemplos.",
  kind: "practicas",
  format: "guiado",
  icon: "🧪",
  skillIds: ["testing"],
  fastTrack: {
    fromSlug: "testing-codigo-testeable",
    note: "Si ya escribes tests unitarios con algún framework y conoces el patrón preparar, actuar, comprobar, empieza por código testeable: desde ahí se ven dependencias, mocks, integración, e2e y CI.",
  },
  legacySlugs: {
    "por-que-testear-y-piramide-de-testing": "testing-por-que-testear",
    "tests-unitarios-y-tdd": "testing-tdd-rojo-verde-refactor",
    "tests-de-integracion-y-end-to-end": "testing-integracion-con-base-de-datos",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
