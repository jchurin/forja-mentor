import type { Lesson, Track } from "../types";
import parteA from "./svelte/parte-a";
import parteB from "./svelte/parte-b";
import parteC from "./svelte/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/svelte.md */
const order = [
  // Primeros pasos
  "svelte-que-es-svelte",
  "svelte-tu-primer-proyecto",
  "svelte-anatomia-de-un-componente",
  "svelte-state-y-eventos",
  "svelte-if-y-each",
  // Datos que reaccionan
  "svelte-derived",
  "svelte-effect",
  "svelte-transiciones-y-animaciones",
  // Componentes que se hablan
  "svelte-props",
  "svelte-eventos-de-componentes",
  "svelte-bind-y-formularios",
  "svelte-snippets-y-children",
  "svelte-estado-compartido-y-contexto",
  "svelte-stores",
  // Apps con SvelteKit
  "svelte-sveltekit-rutas-y-layouts",
  "svelte-sveltekit-load",
  "svelte-sveltekit-esperas-y-errores",
  "svelte-sveltekit-form-actions",
  "svelte-sveltekit-use-enhance",
  // En producción
  "svelte-sveltekit-hooks-y-sesiones",
  "svelte-seguridad-en-sveltekit",
  "svelte-rendimiento-y-modos-de-renderizado",
  "svelte-testing",
  "svelte-despliegue-y-codigo-svelte-4",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "svelte",
  title: "Svelte y SvelteKit desde cero",
  description:
    "Aprende Svelte 5 sin experiencia previa: componentes y reactividad con runes paso a paso, hasta armar una app con SvelteKit, protegerla, testearla y desplegarla.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🔥",
  skillIds: ["svelte"],
  fastTrack: {
    fromSlug: "svelte-props",
    note: "Si ya escribiste componentes Svelte con $state, $derived, {#if} y {#each}, empieza por props: desde ahí la ruta cubre la comunicación entre componentes, estado compartido, stores, SvelteKit completo y todo lo de producción.",
  },
  legacySlugs: {
    "svelte-modelo-mental-y-primer-componente": "svelte-que-es-svelte",
    "svelte-runes-state-y-derived": "svelte-state-y-eventos",
    "svelte-props-eventos-y-bindings": "svelte-props",
    "svelte-bloques-de-control-y-snippets": "svelte-if-y-each",
    "svelte-efectos-y-ciclo-de-vida": "svelte-effect",
    "svelte-stores-contexto-y-estado-compartido": "svelte-estado-compartido-y-contexto",
    "svelte-sveltekit-rutas-y-carga-de-datos": "svelte-sveltekit-rutas-y-layouts",
    "svelte-sveltekit-form-actions-y-mejora-progresiva": "svelte-sveltekit-form-actions",
    "svelte-transiciones-animaciones-y-rendimiento": "svelte-transiciones-y-animaciones",
    "svelte-sveltekit-ssr-seguridad-y-despliegue": "svelte-seguridad-en-sveltekit",
    "svelte-testing-y-buenas-practicas": "svelte-testing",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
