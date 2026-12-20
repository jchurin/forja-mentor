import type { Lesson, Track } from "../types";
import parteA from "./fastapi/parte-a";
import parteB from "./fastapi/parte-b";
import parteC from "./fastapi/parte-c";

/** Orden del temario (formato guiado). Ver docs/curriculum/fastapi.md */
const order = [
  // Primeros pasos
  "fastapi-que-es-fastapi-y-primera-api",
  "fastapi-parametros-de-ruta",
  "fastapi-parametros-de-query",
  "fastapi-recibir-json-con-pydantic",
  // Datos que entran y salen
  "fastapi-reglas-con-field-y-validadores",
  "fastapi-modelos-de-salida",
  "fastapi-errores-y-codigos-de-estado",
  "fastapi-cabeceras-formularios-y-filtros",
  // Organizar el código
  "fastapi-dependencias-con-depends",
  "fastapi-dependencias-con-yield-y-cache",
  "fastapi-routers-y-estructura",
  "fastapi-configuracion-con-pydantic-settings",
  // Async por dentro
  "fastapi-async-def-o-def",
  "fastapi-lifespan-y-middleware",
  // Guardar datos: SQLAlchemy
  "fastapi-sqlalchemy-modelos-y-sesiones",
  "fastapi-consultas-y-relaciones",
  "fastapi-migraciones-con-alembic",
  // Usuarios y permisos
  "fastapi-contrasenas-y-login",
  "fastapi-tokens-jwt",
  "fastapi-autorizacion-con-scopes",
  // En producción
  "fastapi-testing-con-testclient",
  "fastapi-seguridad-en-produccion",
  "fastapi-despliegue-con-uvicorn-y-docker",
  "fastapi-rendimiento-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "fastapi",
  title: "FastAPI desde cero",
  description:
    "Aprende a construir APIs en Python con FastAPI sin experiencia previa: rutas, validación con Pydantic, dependencias y base de datos, hasta seguridad, testing y despliegue.",
  kind: "tecnologia",
  format: "guiado",
  icon: "⚡",
  skillIds: ["fastapi"],
  fastTrack: {
    fromSlug: "fastapi-dependencias-con-depends",
    note: "Si ya hiciste endpoints con FastAPI y entiendes parámetros, modelos de Pydantic y el error 422, empieza por las dependencias: desde ahí la ruta cubre organización del proyecto, base de datos, autenticación, async, testing y producción.",
  },
  legacySlugs: {
    "fastapi-modelo-mental-y-primera-api": "fastapi-que-es-fastapi-y-primera-api",
    "fastapi-parametros-de-ruta-query-y-body": "fastapi-parametros-de-ruta",
    "fastapi-modelos-pydantic-v2": "fastapi-recibir-json-con-pydantic",
    "fastapi-inyeccion-de-dependencias": "fastapi-dependencias-con-depends",
    "fastapi-bases-de-datos-con-sqlalchemy-2": "fastapi-sqlalchemy-modelos-y-sesiones",
    "fastapi-autenticacion-oauth2-y-jwt": "fastapi-contrasenas-y-login",
    "fastapi-errores-tareas-en-segundo-plano-y-openapi": "fastapi-errores-y-codigos-de-estado",
    "fastapi-async-y-concurrencia": "fastapi-async-def-o-def",
    "fastapi-arquitectura-routers-y-configuracion": "fastapi-routers-y-estructura",
    "fastapi-testing-con-testclient-y-pytest": "fastapi-testing-con-testclient",
    "fastapi-despliegue-y-seguridad": "fastapi-despliegue-con-uvicorn-y-docker",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
