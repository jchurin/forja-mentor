import type { Lesson, Track } from "../types";
import parteA from "./apis-http/parte-a";
import parteB from "./apis-http/parte-b";
import parteC from "./apis-http/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/http-y-diseno-de-apis.md */
const order = [
  // Primeros pasos: cómo se habla la web
  "apis-que-es-una-api",
  "apis-peticion-y-respuesta",
  "apis-metodos-http",
  "apis-codigos-de-estado",
  "apis-cabeceras-y-json",
  // Bajo el capó
  "apis-del-dominio-a-la-conexion",
  "apis-cors-y-el-navegador",
  "apis-cache-http",
  // Diseñar una API REST
  "apis-recursos-y-rutas",
  "apis-errores-consistentes",
  "apis-paginacion-filtros-y-orden",
  "apis-idempotencia-y-reintentos",
  "apis-contrato-con-openapi",
  // Quién entra y cuánto puede pedir
  "apis-autenticacion-y-autorizacion",
  "apis-tokens-jwt",
  "apis-oauth-y-openid-connect",
  "apis-rate-limiting",
  // En producción
  "apis-versionado-y-evolucion",
  "apis-webhooks",
  "apis-testing-de-apis",
  "apis-seguridad-owasp-api",
  "apis-rendimiento-y-observabilidad",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "http-y-diseno-de-apis",
  title: "HTTP y diseño de APIs desde cero",
  description:
    "Aprende cómo se hablan las apps y los servidores: HTTP por dentro, diseño de APIs REST, autenticación, límites y versionado, hasta testing, seguridad y operación en producción.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🔌",
  skillIds: ["apis"],
  fastTrack: {
    fromSlug: "apis-recursos-y-rutas",
    note: "Si ya consumiste APIs con fetch o Postman y conoces métodos, códigos de estado y JSON, empieza por el diseño de recursos y rutas. Si CORS o la caché te hicieron perder una tarde, haz antes esas dos lecciones.",
  },
  legacySlugs: {
    "como-funciona-http": "apis-peticion-y-respuesta",
    "disenar-una-api-rest": "apis-recursos-y-rutas",
    "apis-autenticacion-rate-limiting-y-versionado": "apis-autenticacion-y-autorizacion",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
