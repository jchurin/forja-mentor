import type { Lesson, Track } from "../types";
import parteA from "./laravel/parte-a";
import parteB from "./laravel/parte-b";
import parteC from "./laravel/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./laravel/. Plan: docs/curriculum/laravel.md */
const order = [
  // Primeros pasos
  "laravel-que-es-y-primer-proyecto",
  "laravel-estructura-y-configuracion",
  "laravel-rutas-y-parametros",
  "laravel-controladores",
  "laravel-blade-plantillas",
  // Datos con Eloquent
  "laravel-migraciones",
  "laravel-modelos-eloquent",
  "laravel-consultas-y-paginacion",
  "laravel-colecciones",
  "laravel-relaciones-eloquent",
  "laravel-n-mas-1-y-eager-loading",
  // Formularios, usuarios y permisos
  "laravel-validacion",
  "laravel-form-requests",
  "laravel-middleware",
  "laravel-autenticacion",
  "laravel-api-con-sanctum",
  "laravel-autorizacion-policies",
  // Cuando la app crece
  "laravel-contenedor-y-providers",
  "laravel-colas-y-jobs",
  "laravel-eventos-y-tareas-programadas",
  // En producción
  "laravel-testing-con-pest",
  "laravel-cache-y-rendimiento",
  "laravel-seguridad",
  "laravel-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "laravel",
  title: "Laravel desde cero",
  description:
    "Aprende Laravel paso a paso: rutas, vistas, Eloquent sin N+1, formularios, login y permisos, colas, tests, caché, seguridad y despliegue, con práctica.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🔺",
  skillIds: ["laravel"],
  fastTrack: {
    fromSlug: "laravel-n-mas-1-y-eager-loading",
    note: "Si ya hiciste un CRUD con Laravel (rutas, controladores, Blade y modelos), empieza por el problema N+1: desde ahí la ruta cubre validación, autenticación, permisos, colas, tests y producción.",
  },
  legacySlugs: {
    "laravel-arquitectura-y-ciclo-de-peticion": "laravel-estructura-y-configuracion",
    "laravel-rutas-controladores-y-middleware": "laravel-rutas-y-parametros",
    "laravel-blade-y-vistas": "laravel-blade-plantillas",
    "laravel-eloquent-y-migraciones": "laravel-modelos-eloquent",
    "laravel-relaciones-eloquent-y-n-mas-1": "laravel-relaciones-eloquent",
    "laravel-validacion-y-form-requests": "laravel-validacion",
    "laravel-autenticacion-sanctum-y-autorizacion": "laravel-autenticacion",
    "laravel-contenedor-de-servicios-y-providers": "laravel-contenedor-y-providers",
    "laravel-colas-jobs-y-eventos": "laravel-colas-y-jobs",
    "laravel-testing-con-pest-y-phpunit": "laravel-testing-con-pest",
    "laravel-despliegue-y-seguridad": "laravel-despliegue-y-errores-comunes",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
