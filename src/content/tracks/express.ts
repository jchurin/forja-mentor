import type { Lesson, Track } from "../types";
import parteA from "./express/parte-a";
import parteB from "./express/parte-b";
import parteC from "./express/parte-c";

/** Orden del temario (formato guiado). Ver docs/curriculum/express.md */
const order = [
  // Primeros pasos
  "express-que-es-express",
  "express-peticion-y-respuesta",
  "express-rutas-y-metodos",
  "express-parametros-de-ruta",
  "express-query-strings",
  // Middleware: el corazón de Express
  "express-que-es-un-middleware",
  "express-orden-y-montaje-de-middleware",
  "express-leer-el-cuerpo",
  "express-validar-datos-con-esquemas",
  // Errores y organización
  "express-errores-async-y-manejador",
  "express-respuestas-de-error-consistentes",
  "express-routers",
  "express-capas-e-inyeccion-de-dependencias",
  "express-archivos-estaticos-y-descargas",
  // Usuarios y seguridad
  "express-contrasenas-y-sesiones",
  "express-tokens-jwt",
  "express-autorizacion-roles-y-recursos",
  "express-cabeceras-seguras-y-cors",
  "express-rate-limiting-y-trust-proxy",
  // En producción
  "express-testing-con-supertest",
  "express-logs-y-rendimiento",
  "express-despliegue-y-apagado-ordenado",
  "express-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "express",
  title: "Express desde cero",
  description:
    "Aprende a construir APIs con Express 5 sin experiencia previa: rutas, middleware, validación y errores, hasta autenticación, seguridad, testing y despliegue.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🚂",
  skillIds: ["express"],
  fastTrack: {
    fromSlug: "express-errores-async-y-manejador",
    note: "Si ya hiciste APIs chicas con Express y entiendes req, res y next(), empieza por los errores async: desde ahí la ruta cubre lo nuevo de Express 5, la organización de un proyecto, autenticación, seguridad, testing y despliegue.",
  },
  legacySlugs: {
    "express-primeros-pasos-app-y-rutas": "express-que-es-express",
    "express-parametros-de-ruta-y-query": "express-parametros-de-ruta",
    "express-middleware-y-orden": "express-que-es-un-middleware",
    "express-manejo-de-errores": "express-errores-async-y-manejador",
    "express-body-parsing-y-validacion": "express-validar-datos-con-esquemas",
    "express-routers-y-estructura-de-proyecto": "express-routers",
    "express-autenticacion-sesiones-y-jwt": "express-contrasenas-y-sesiones",
    "express-seguridad-helmet-cors-y-rate-limiting": "express-cabeceras-seguras-y-cors",
    "express-rendimiento-y-despliegue": "express-despliegue-y-apagado-ordenado",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
