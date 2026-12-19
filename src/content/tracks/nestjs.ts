import type { Lesson, Track } from "../types";
import parteA from "./nestjs/parte-a";
import parteB from "./nestjs/parte-b";
import parteC from "./nestjs/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/nestjs.md */
const order = [
  // Primeros pasos
  "nestjs-que-es-nestjs",
  "nestjs-controladores-y-rutas",
  "nestjs-parametros-query-y-body",
  // Las piezas que se conectan
  "nestjs-servicios-e-inyeccion-de-dependencias",
  "nestjs-modulos-imports-y-exports",
  "nestjs-providers-personalizados",
  "nestjs-scopes-y-dependencias-circulares",
  // Lo que entra y lo que sale
  "nestjs-pipes-transformar-y-validar",
  "nestjs-dtos-y-validacion",
  "nestjs-excepciones-y-filtros",
  // El camino de una petición
  "nestjs-ciclo-de-vida-de-una-peticion",
  "nestjs-guards-y-roles",
  "nestjs-interceptores",
  // Datos y usuarios
  "nestjs-configuracion-y-base-de-datos",
  "nestjs-consultas-seguras-y-eficientes",
  "nestjs-contrasenas-y-tokens-jwt",
  "nestjs-proteger-rutas-guard-global",
  // Más allá de HTTP
  "nestjs-colas-con-bullmq",
  "nestjs-microservicios-y-eventos",
  // En producción
  "nestjs-testing-unitario",
  "nestjs-testing-e2e",
  "nestjs-seguridad-de-la-api",
  "nestjs-rendimiento-y-observabilidad",
  "nestjs-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "nestjs",
  title: "NestJS desde cero",
  description:
    "Aprende NestJS sin experiencia previa: módulos, controladores, servicios e inyección de dependencias, validación, autenticación, bases de datos, colas, testing y despliegue.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🐈",
  skillIds: ["nestjs"],
  fastTrack: {
    fromSlug: "nestjs-providers-personalizados",
    note: "Si ya creaste una API con Nest (controladores, servicios y módulos), empieza por los providers personalizados: desde ahí la ruta cubre scopes, validación estricta, errores, el ciclo de una petición, autenticación, colas, testing, seguridad y despliegue.",
  },
  legacySlugs: {
    "nestjs-modelo-mental-y-primer-proyecto": "nestjs-que-es-nestjs",
    "nestjs-modulos-y-controladores": "nestjs-controladores-y-rutas",
    "nestjs-providers-e-inyeccion-de-dependencias": "nestjs-servicios-e-inyeccion-de-dependencias",
    "nestjs-pipes-y-validacion-con-class-validator": "nestjs-dtos-y-validacion",
    "nestjs-guards-interceptores-y-filtros": "nestjs-ciclo-de-vida-de-una-peticion",
    "nestjs-configuracion-y-bases-de-datos": "nestjs-configuracion-y-base-de-datos",
    "nestjs-autenticacion-passport-y-jwt": "nestjs-contrasenas-y-tokens-jwt",
    "nestjs-ciclo-de-vida-y-modulos-dinamicos": "nestjs-despliegue-y-errores-comunes",
    "nestjs-microservicios-y-colas": "nestjs-colas-con-bullmq",
    "nestjs-testing-unitario-y-e2e": "nestjs-testing-unitario",
    "nestjs-seguridad-rendimiento-y-observabilidad": "nestjs-seguridad-de-la-api",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
