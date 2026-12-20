import type { Lesson, Track } from "../types";
import parteA from "./vue/parte-a";
import parteB from "./vue/parte-b";
import parteC from "./vue/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/vue.md */
const order = [
  // Primeros pasos
  "vue-que-es-vue",
  "vue-tu-primer-proyecto",
  "vue-componentes-sfc",
  "vue-plantillas-datos-atributos-y-eventos",
  "vue-v-if-v-show-y-v-for",
  // Datos que reaccionan
  "vue-ref-y-reactive",
  "vue-computed",
  "vue-watch-y-watcheffect",
  "vue-formularios-con-v-model",
  // Componentes que se hablan
  "vue-props",
  "vue-emits-y-define-model",
  "vue-slots-y-atributos",
  "vue-ciclo-de-vida-y-refs-de-plantilla",
  "vue-composables",
  "vue-provide-inject",
  // Apps con varias pantallas
  "vue-router-rutas",
  "vue-router-guards-y-navegacion",
  "vue-pinia-estado-global",
  "vue-transiciones",
  // En producción
  "vue-rendimiento",
  "vue-nuxt-ssr-y-hidratacion",
  "vue-testing-con-vitest-y-vue-test-utils",
  "vue-seguridad-xss-y-secretos",
  "vue-build-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "vue",
  title: "Vue desde cero",
  description:
    "Aprende Vue sin experiencia previa: componentes, plantillas y estado reactivo paso a paso, hasta armar una app con router y Pinia, testearla, protegerla y desplegarla.",
  kind: "tecnologia",
  format: "guiado",
  icon: "💚",
  skillIds: ["vue"],
  fastTrack: {
    fromSlug: "vue-props",
    note: "Si ya escribiste componentes .vue con plantillas, ref, computed y v-model, empieza por props: desde ahí la ruta cubre la comunicación entre componentes, composables, Vue Router, Pinia y todo lo de producción.",
  },
  legacySlugs: {
    "vue-modelo-mental-vite-y-componentes-sfc": "vue-componentes-sfc",
    "vue-plantillas-directivas-y-eventos": "vue-plantillas-datos-atributos-y-eventos",
    "vue-reactividad-ref-reactive-computed-y-watch": "vue-ref-y-reactive",
    "vue-props-emits-slots-y-define-model": "vue-props",
    "vue-composables-provide-inject-y-ciclo-de-vida": "vue-composables",
    "vue-router-rutas-guards-y-carga-diferida": "vue-router-rutas",
    "vue-pinia-stores-getters-y-acciones": "vue-pinia-estado-global",
    "vue-formularios-v-model-y-transiciones": "vue-formularios-con-v-model",
    "vue-rendimiento-y-reactividad-por-dentro": "vue-rendimiento",
    "vue-seguridad-xss-v-html-y-despliegue": "vue-seguridad-xss-y-secretos",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
