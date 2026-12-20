import type { Lesson, Track } from "../types";
import parteA from "./mysql/parte-a";
import parteB from "./mysql/parte-b";
import parteC from "./mysql/parte-c";

/**
 * Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./mysql/.
 * Plan: docs/curriculum/mysql.md
 */
const order = [
  // Primeros pasos
  "mysql-que-es-mysql",
  "mysql-instalar-y-conectarte",
  "mysql-tu-primera-base-y-tabla",
  // Diseñar tablas
  "mysql-numeros-dinero-y-fechas",
  "mysql-texto-utf8mb4-y-collations",
  "mysql-claves-y-restricciones",
  "mysql-json-y-columnas-generadas",
  // Consultar y modificar
  "mysql-joins-y-anti-joins",
  "mysql-ctes-y-lateral",
  "mysql-funciones-de-ventana",
  "mysql-modificar-datos-y-upsert",
  // Índices y consultas rápidas
  "mysql-indice-clustered-y-clave-primaria",
  "mysql-indices-compuestos-y-cubrientes",
  "mysql-explain-y-consultas-lentas",
  // Concurrencia
  "mysql-transacciones-y-autocommit",
  "mysql-mvcc-y-aislamiento",
  "mysql-bloqueos-y-deadlocks",
  // En producción
  "mysql-usuarios-roles-y-privilegios",
  "mysql-conexion-segura-desde-tu-app",
  "mysql-rendimiento-del-servidor",
  "mysql-migraciones-sin-cortes-y-testing",
  "mysql-backups-y-recuperacion",
  "mysql-replicacion-y-gtid",
  "mysql-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "mysql",
  title: "MySQL desde cero",
  description:
    "Aprende MySQL sin experiencia previa: diseña tablas, escribe consultas rápidas y seguras con muchos usuarios a la vez y llévalo a producción con backups y réplicas.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🐬",
  skillIds: ["mysql"],
  fastTrack: {
    fromSlug: "mysql-texto-utf8mb4-y-collations",
    note: "Si ya trabajas con SQL en otro motor, empieza por utf8mb4 y collations: desde ahí aparecen las particularidades de MySQL e InnoDB. Si ya usas MySQL a diario, salta a la lección del índice clustered.",
  },
  legacySlugs: {
    "mysql-arquitectura-e-innodb": "mysql-que-es-mysql",
    "mysql-tipos-de-datos-y-utf8mb4": "mysql-texto-utf8mb4-y-collations",
    "mysql-indices-clustered-y-secundarios": "mysql-indice-clustered-y-clave-primaria",
    "mysql-explain-y-optimizacion-de-consultas": "mysql-explain-y-consultas-lentas",
    "mysql-joins-ctes-y-funciones-de-ventana": "mysql-joins-y-anti-joins",
    "mysql-transacciones-y-aislamiento": "mysql-mvcc-y-aislamiento",
    "mysql-ajuste-de-rendimiento": "mysql-rendimiento-del-servidor",
    "mysql-usuarios-privilegios-y-seguridad": "mysql-usuarios-roles-y-privilegios",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
