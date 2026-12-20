import type { Lesson, Track } from "../types";
import parteA from "./flutter/parte-a";
import parteB from "./flutter/parte-b";
import parteC from "./flutter/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./flutter/. Plan: docs/curriculum/flutter.md */
const order = [
  // Primeros pasos
  "flutter-que-es-y-tu-primera-app",
  "flutter-widgets-y-el-arbol",
  "flutter-stateful-y-setstate",
  "flutter-ciclo-de-vida-del-state",
  // Construir pantallas
  "flutter-layout-restricciones",
  "flutter-row-column-y-expanded",
  "flutter-listas-scroll-y-stack",
  "flutter-keys-identidad-en-listas",
  "flutter-temas-y-material-3",
  "flutter-pantallas-adaptativas-y-accesibles",
  // Navegar, formularios y datos
  "flutter-navegacion-pila-y-go-router",
  "flutter-go-router-redirecciones-y-pestanas",
  "flutter-formularios-y-validacion",
  "flutter-red-y-json",
  "flutter-futurebuilder-streams-y-debounce",
  // Estado y arquitectura
  "flutter-estado-compartido-provider",
  "flutter-riverpod",
  "flutter-bloc-y-cubit",
  "flutter-arquitectura-por-capas",
  // En producción
  "flutter-animaciones",
  "flutter-rendimiento-e-isolates",
  "flutter-codigo-nativo",
  "flutter-testing",
  "flutter-release-y-seguridad",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "flutter",
  title: "Flutter desde cero",
  description:
    "Aprende Flutter sin experiencia previa: de tu primera app a pantallas adaptativas, navegación, red, estado con Provider, Riverpod o BLoC, testing y publicación segura.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🦋",
  skillIds: ["flutter"],
  fastTrack: {
    fromSlug: "flutter-navegacion-pila-y-go-router",
    note: "Si ya hiciste pantallas con Flutter (widgets, setState, Row, Column, ListView y temas), empieza por la navegación: desde ahí aparece lo que define una app de equipo (go_router, formularios, red, estado compartido, arquitectura y producción).",
  },
  legacySlugs: {
    "flutter-widgets-stateless-y-stateful": "flutter-widgets-y-el-arbol",
    "flutter-layout-y-restricciones": "flutter-layout-restricciones",
    "flutter-navegacion-go-router": "flutter-navegacion-pila-y-go-router",
    "flutter-estado-setstate-provider-riverpod": "flutter-estado-compartido-provider",
    "flutter-async-y-red": "flutter-red-y-json",
    "flutter-bloc-y-arquitectura": "flutter-bloc-y-cubit",
    "flutter-animaciones-y-rendimiento": "flutter-animaciones",
    "flutter-platform-channels-e-isolates": "flutter-codigo-nativo",
    "flutter-testing-unit-widget-integracion": "flutter-testing",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
