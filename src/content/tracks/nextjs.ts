import type { Lesson, Track } from "../types";
import parteA from "./nextjs/parte-a";
import parteB from "./nextjs/parte-b";
import parteC from "./nextjs/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/nextjs.md */
const order = [
  // Primeros pasos
  "nextjs-que-es-nextjs",
  "nextjs-tu-primer-proyecto",
  "nextjs-carpetas-son-rutas",
  "nextjs-layouts-y-grupos-de-rutas",
  "nextjs-rutas-dinamicas",
  // Servidor y cliente
  "nextjs-server-components",
  "nextjs-client-components",
  "nextjs-pasar-datos-entre-servidor-y-cliente",
  // Datos y caché
  "nextjs-cargar-datos-en-el-servidor",
  "nextjs-streaming-y-suspense",
  "nextjs-use-cache-y-cachelife",
  "nextjs-prerenderizado-parcial",
  "nextjs-revalidar-con-etiquetas",
  // Formularios y APIs
  "nextjs-server-actions",
  "nextjs-estados-de-formulario",
  "nextjs-route-handlers",
  "nextjs-proxy",
  // Una app pulida
  "nextjs-errores-y-not-found",
  "nextjs-metadata-y-seo",
  "nextjs-imagenes-y-fuentes",
  // En producción
  "nextjs-autenticacion-y-sesiones",
  "nextjs-seguridad-secretos-y-csp",
  "nextjs-testing",
  "nextjs-despliegue-y-produccion",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "nextjs",
  title: "Next.js desde cero",
  description:
    "Aprende Next.js paso a paso: rutas con carpetas, Server Components, caché, formularios con Server Actions, SEO, seguridad, tests y despliegue.",
  kind: "tecnologia",
  format: "guiado",
  icon: "▲",
  skillIds: ["nextjs"],
  fastTrack: {
    fromSlug: "nextjs-cargar-datos-en-el-servidor",
    note: "Si ya hiciste páginas con el App Router y entiendes Server y Client Components, empieza por cargar datos: desde ahí la ruta cubre el modelo de caché de Next.js 16, mutaciones, seguridad y producción.",
  },
  legacySlugs: {
    "nextjs-app-router-estructura-y-convenciones": "nextjs-carpetas-son-rutas",
    "nextjs-layouts-paginas-y-rutas-dinamicas": "nextjs-layouts-y-grupos-de-rutas",
    "nextjs-server-components-y-client-components": "nextjs-server-components",
    "nextjs-data-fetching-cache-y-revalidacion": "nextjs-use-cache-y-cachelife",
    "nextjs-server-actions-y-formularios": "nextjs-server-actions",
    "nextjs-route-handlers-y-proxy": "nextjs-route-handlers",
    "nextjs-metadata-seo-imagenes-y-fuentes": "nextjs-metadata-y-seo",
    "nextjs-streaming-suspense-y-prerenderizado-parcial": "nextjs-streaming-y-suspense",
    "nextjs-patrones-de-autenticacion": "nextjs-autenticacion-y-sesiones",
    "nextjs-seguridad-en-produccion": "nextjs-seguridad-secretos-y-csp",
    "nextjs-despliegue-y-self-hosting": "nextjs-despliegue-y-produccion",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
