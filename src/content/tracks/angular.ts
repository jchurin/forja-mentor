import type { Lesson, Track } from "../types";
import parteA from "./angular/parte-a";
import parteB from "./angular/parte-b";
import parteC from "./angular/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/angular.md */
const order = [
  // Primeros pasos
  "angular-que-es-angular",
  "angular-tu-primer-proyecto",
  "angular-componentes-standalone",
  "angular-plantillas-y-bindings",
  "angular-control-flow-if-y-for",
  // Datos que cambian
  "angular-signals-estado-reactivo",
  "angular-computed-y-effect",
  "angular-pipes-formatear-datos",
  // Componentes que se hablan
  "angular-inputs-y-outputs",
  "angular-model-y-ng-content",
  "angular-servicios-e-inyeccion",
  // Navegación y datos del servidor
  "angular-router-rutas-y-enlaces",
  "angular-guards-y-rutas-anidadas",
  "angular-httpclient-y-httpresource",
  "angular-rxjs-esencial",
  "angular-interceptores-http",
  // Formularios
  "angular-formularios-reactivos",
  "angular-validadores-propios",
  "angular-signal-forms",
  // En producción
  "angular-deteccion-de-cambios",
  "angular-ssr-e-hidratacion",
  "angular-testing-con-testbed",
  "angular-seguridad-xss-y-xsrf",
  "angular-build-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "angular",
  title: "Angular desde cero",
  description:
    "Aprende Angular sin experiencia previa: componentes, signals, router, formularios y APIs explicados paso a paso, hasta testear, asegurar y desplegar una app real.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🅰️",
  skillIds: ["angular"],
  fastTrack: {
    fromSlug: "angular-inputs-y-outputs",
    note: "Si ya hiciste componentes con plantillas, @if/@for y signals básicos, empieza por inputs y outputs: desde ahí la ruta cubre servicios, router, HTTP con RxJS, formularios y producción.",
  },
  legacySlugs: {
    "angular-modelo-mental-cli-y-componentes-standalone": "angular-componentes-standalone",
    "angular-plantillas-bindings-y-control-flow": "angular-control-flow-if-y-for",
    "angular-signals-computed-effect-y-linkedsignal": "angular-computed-y-effect",
    "angular-inputs-outputs-model-y-comunicacion": "angular-inputs-y-outputs",
    "angular-inyeccion-de-dependencias-servicios-y-providers": "angular-servicios-e-inyeccion",
    "angular-routing-guards-resolvers-y-lazy-loading": "angular-router-rutas-y-enlaces",
    "angular-formularios-reactivos-y-validadores": "angular-formularios-reactivos",
    "angular-httpclient-interceptores-y-rxjs": "angular-httpclient-y-httpresource",
    "angular-deteccion-de-cambios-onpush-y-zoneless": "angular-deteccion-de-cambios",
    "angular-ssr-hidratacion-y-render-modes": "angular-ssr-e-hidratacion",
    "angular-testing-testbed-harnesses-y-http": "angular-testing-con-testbed",
    "angular-seguridad-xss-sanitizacion-y-csp": "angular-seguridad-xss-y-xsrf",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
