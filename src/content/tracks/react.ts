import type { Lesson, Track } from "../types";
import parteA from "./react/parte-a";
import parteB from "./react/parte-b";
import parteC from "./react/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/react.md */
const order = [
  // Primeros pasos
  "react-que-es-react",
  "react-tu-primer-proyecto",
  "react-jsx",
  "react-componentes-y-props",
  "react-condicionales-y-listas",
  // Interactividad
  "react-usestate-y-eventos",
  "react-estado-inmutable",
  "react-elevar-y-derivar-estado",
  "react-formularios-controlados",
  "react-formularios-con-actions",
  // Cómo piensa React
  "react-como-renderiza",
  "react-useeffect-sincronizar",
  "react-cuando-no-usar-un-efecto",
  "react-hooks-personalizados",
  "react-refs-y-el-dom",
  // Apps que crecen
  "react-usereducer-estado-complejo",
  "react-context-datos-compartidos",
  "react-cargar-datos-con-suspense",
  "react-server-components-y-server-functions",
  // En producción
  "react-rendimiento-medir-y-optimizar",
  "react-testing-de-componentes",
  "react-accesibilidad",
  "react-seguridad-xss-y-secretos",
  "react-build-y-despliegue",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "react",
  title: "React desde cero",
  description:
    "Aprende React sin experiencia previa: componentes, estado, formularios y efectos explicados paso a paso, hasta testear, asegurar y desplegar una app real.",
  kind: "tecnologia",
  format: "guiado",
  icon: "⚛️",
  skillIds: ["react"],
  fastTrack: {
    fromSlug: "react-como-renderiza",
    note: "Si ya hiciste componentes con props, useState y formularios simples, empieza por cómo renderiza React: desde ahí la ruta cubre efectos, hooks propios, arquitectura de estado, Server Components y producción.",
  },
  legacySlugs: {
    "react-componentes-props-y-jsx": "react-componentes-y-props",
    "react-estado-y-eventos": "react-usestate-y-eventos",
    "react-formularios-eventos-y-actions": "react-formularios-controlados",
    "react-efectos-cuando-no-usar-useeffect": "react-cuando-no-usar-un-efecto",
    "react-reglas-de-hooks-y-hooks-personalizados": "react-hooks-personalizados",
    "react-usereducer-y-arquitectura-de-estado": "react-usereducer-estado-complejo",
    "react-context-compartir-estado-sin-prop-drilling": "react-context-datos-compartidos",
    "react-refs-dom-y-valores-mutables": "react-refs-y-el-dom",
    "react-composicion-rendimiento-server-components": "react-server-components-y-server-functions",
    "react-suspense-use-y-server-actions": "react-cargar-datos-con-suspense",
    "react-testing-library-y-vitest": "react-testing-de-componentes",
    "react-accesibilidad-y-seguridad-xss": "react-seguridad-xss-y-secretos",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
