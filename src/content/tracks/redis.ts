import type { Lesson, Track } from "../types";
import parteA from "./redis/parte-a";
import parteB from "./redis/parte-b";
import parteC from "./redis/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./redis/. Plan: docs/curriculum/redis.md */
const order = [
  // Primeros pasos
  "redis-que-es-y-por-que-es-rapido",
  "redis-primeros-comandos",
  // Los tipos de datos
  "redis-strings-y-contadores",
  "redis-hashes-objetos-con-campos",
  "redis-listas-colas-y-ultimos-n",
  "redis-sets-pertenencia-y-conjuntos",
  "redis-sorted-sets-rankings",
  "redis-bitmaps-e-hyperloglog",
  // Redis en tu aplicación
  "redis-clientes-desde-tu-app",
  "redis-expiracion-con-ttl",
  "redis-memoria-llena-y-eviction",
  "redis-cache-aside",
  "redis-estampida-de-cache",
  // Operaciones atómicas y mensajería
  "redis-transacciones-multi-y-watch",
  "redis-scripts-lua-y-functions",
  "redis-pub-sub",
  "redis-streams-y-consumer-groups",
  "redis-rate-limiting",
  "redis-locks-distribuidos",
  // En producción
  "redis-persistencia-snapshots-y-aof",
  "redis-alta-disponibilidad-y-cluster",
  "redis-seguridad-red-acl-y-tls",
  "redis-memoria-y-observabilidad",
  "redis-testing-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "redis",
  title: "Redis desde cero",
  description:
    "Aprende Redis sin experiencia previa: sus tipos de datos, cómo usarlo como caché, cola y contador desde tu app, y cómo operarlo seguro y estable en producción.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🟥",
  skillIds: ["redis"],
  fastTrack: {
    fromSlug: "redis-cache-aside",
    note: "Si ya usaste Redis como caché simple con GET, SET y expiración desde una app, empieza por los patrones de caché: desde ahí se cubre lo que suele fallar en producción.",
  },
  legacySlugs: {
    "redis-modelo-mental-e-instalacion": "redis-que-es-y-por-que-es-rapido",
    "redis-strings-hashes-y-listas": "redis-strings-y-contadores",
    "redis-sets-sorted-sets-y-probabilisticos": "redis-sets-pertenencia-y-conjuntos",
    "redis-expiracion-y-politicas-de-eviction": "redis-expiracion-con-ttl",
    "redis-patrones-de-cache": "redis-cache-aside",
    "redis-pub-sub-y-streams": "redis-streams-y-consumer-groups",
    "redis-transacciones-y-scripts-lua": "redis-transacciones-multi-y-watch",
    "redis-persistencia-rdb-y-aof": "redis-persistencia-snapshots-y-aof",
    "redis-replicacion-sentinel-y-cluster": "redis-alta-disponibilidad-y-cluster",
    "redis-rate-limiting-y-locks-distribuidos": "redis-rate-limiting",
    "redis-optimizacion-de-memoria-y-observabilidad": "redis-memoria-y-observabilidad",
    "redis-seguridad-acl-tls-y-modo-protegido": "redis-seguridad-red-acl-y-tls",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
