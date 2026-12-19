import type { Lesson, Track } from "../types";
import parteA from "./sqlserver/parte-a";
import parteB from "./sqlserver/parte-b";
import parteC from "./sqlserver/parte-c";

/**
 * Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./sqlserver/.
 * Plan: docs/curriculum/sqlserver.md
 */
const order = [
  // Primeros pasos
  "sqlserver-que-es-y-tu-primer-entorno",
  "sqlserver-bases-esquemas-y-tablas",
  "sqlserver-tipos-de-datos",
  "sqlserver-claves-identity-y-restricciones",
  // Consultar con T-SQL
  "sqlserver-select-top-y-paginacion",
  "sqlserver-joins-y-agregaciones",
  "sqlserver-ctes-ventanas-y-apply",
  "sqlserver-fechas-texto-y-json",
  // Programar en el servidor
  "sqlserver-variables-y-lotes",
  "sqlserver-transacciones-y-errores",
  "sqlserver-procedimientos-y-funciones",
  "sqlserver-output-y-merge",
  // Rendimiento
  "sqlserver-indices-clustered-y-nonclustered",
  "sqlserver-indices-de-cobertura",
  "sqlserver-planes-de-ejecucion",
  "sqlserver-parameter-sniffing-y-query-store",
  // Muchos usuarios a la vez
  "sqlserver-aislamiento-y-rcsi",
  "sqlserver-bloqueos-y-deadlocks",
  // En producción
  "sqlserver-logins-usuarios-y-roles",
  "sqlserver-sql-dinamico-sin-inyeccion",
  "sqlserver-rls-y-cifrado",
  "sqlserver-respaldos-y-alta-disponibilidad",
  "sqlserver-esperas-y-configuracion",
  "sqlserver-tests-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "sqlserver",
  title: "SQL Server desde cero",
  description:
    "Aprende SQL Server sin experiencia previa: T-SQL, índices, planes de ejecución, transacciones, seguridad y respaldos, paso a paso y con práctica.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🧮",
  skillIds: ["sqlserver"],
  fastTrack: {
    fromSlug: "sqlserver-variables-y-lotes",
    note: "Si ya escribes consultas con JOIN, GROUP BY y funciones de ventana en SQL Server, empieza por la programación en el servidor: transacciones, procedimientos y MERGE, y desde ahí rendimiento y producción.",
  },
  legacySlugs: {
    "sqlserver-arquitectura-y-herramientas": "sqlserver-que-es-y-tu-primer-entorno",
    "sqlserver-t-sql-esencial": "sqlserver-variables-y-lotes",
    "sqlserver-merge-output-y-dml-avanzado": "sqlserver-output-y-merge",
    "sqlserver-indices-clustered-nonclustered-columnstore": "sqlserver-indices-clustered-y-nonclustered",
    "sqlserver-procedimientos-almacenados-y-funciones": "sqlserver-procedimientos-y-funciones",
    "sqlserver-planes-de-ejecucion-y-query-store": "sqlserver-parameter-sniffing-y-query-store",
    "sqlserver-transacciones-aislamiento-y-snapshot": "sqlserver-aislamiento-y-rcsi",
    "sqlserver-bloqueos-bloqueos-en-cadena-y-deadlocks": "sqlserver-bloqueos-y-deadlocks",
    "sqlserver-seguridad-logins-rls-always-encrypted": "sqlserver-logins-usuarios-y-roles",
    "sqlserver-respaldos-alta-disponibilidad-y-rendimiento": "sqlserver-respaldos-y-alta-disponibilidad",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
