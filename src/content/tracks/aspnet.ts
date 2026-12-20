import type { Lesson, Track } from "../types";
import parteA from "./aspnet/parte-a";
import parteB from "./aspnet/parte-b";
import parteC from "./aspnet/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./aspnet/. Plan: docs/curriculum/aspnet.md */
const order = [
  // Primeros pasos
  "aspnet-que-es-y-tu-primera-api",
  "aspnet-middleware-el-pipeline",
  "aspnet-orden-del-pipeline",
  // Construir una API
  "aspnet-endpoints-con-minimal-apis",
  "aspnet-rutas-y-restricciones",
  "aspnet-model-binding",
  "aspnet-validacion-de-entrada",
  "aspnet-errores-con-problem-details",
  "aspnet-controladores-y-openapi",
  // Piezas que se conectan
  "aspnet-inyeccion-de-dependencias",
  "aspnet-lifetimes-de-servicios",
  "aspnet-configuracion-y-entornos",
  "aspnet-patron-options",
  // Datos con EF Core
  "aspnet-ef-core-dbcontext-y-entidades",
  "aspnet-ef-core-migraciones-y-concurrencia",
  "aspnet-ef-core-consultas-eficientes",
  // Usuarios y permisos
  "aspnet-autenticacion-jwt",
  "aspnet-autorizacion-politicas-y-recursos",
  // En producción
  "aspnet-async-y-httpclient",
  "aspnet-cache-y-rate-limiting",
  "aspnet-observabilidad-y-health-checks",
  "aspnet-tests-de-integracion",
  "aspnet-seguridad-web",
  "aspnet-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "aspnet",
  title: "ASP.NET Core desde cero",
  description:
    "Aprende a construir APIs web con ASP.NET Core sin experiencia previa en backend: endpoints, validación, datos con EF Core, seguridad, tests y despliegue, paso a paso.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🌐",
  skillIds: ["aspnet"],
  fastTrack: {
    fromSlug: "aspnet-inyeccion-de-dependencias",
    note: "Si ya construiste APIs con otro framework web y escribiste algún endpoint con Minimal APIs, empieza por inyección de dependencias: desde ahí aparece lo propio de los proyectos ASP.NET Core reales.",
  },
  legacySlugs: {
    "aspnet-hosting-y-pipeline-de-middleware": "aspnet-middleware-el-pipeline",
    "aspnet-minimal-apis-y-controladores": "aspnet-endpoints-con-minimal-apis",
    "aspnet-inyeccion-de-dependencias-y-lifetimes": "aspnet-lifetimes-de-servicios",
    "aspnet-configuracion-y-patron-options": "aspnet-patron-options",
    "aspnet-model-binding-y-validacion": "aspnet-model-binding",
    "aspnet-ef-core-esencial": "aspnet-ef-core-dbcontext-y-entidades",
    "aspnet-autenticacion-y-autorizacion-jwt": "aspnet-autenticacion-jwt",
    "aspnet-rendimiento-cache-y-rate-limiting": "aspnet-cache-y-rate-limiting",
    "aspnet-logging-observabilidad-y-health-checks": "aspnet-observabilidad-y-health-checks",
    "aspnet-testing-con-webapplicationfactory": "aspnet-tests-de-integracion",
    "aspnet-seguridad-y-despliegue": "aspnet-seguridad-web",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
