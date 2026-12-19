import type { Lesson, Track } from "../types";
import parteA from "./azure/parte-a";
import parteB from "./azure/parte-b";
import parteC from "./azure/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./azure/. Plan: docs/curriculum/azure.md */
const order = [
  // Primeros pasos
  "azure-que-es-azure-y-como-se-paga",
  "azure-tenants-suscripciones-y-grupos-de-recursos",
  "azure-regiones-y-zonas-de-disponibilidad",
  "azure-cli-y-resource-manager",
  // Quién puede hacer qué
  "azure-entra-id-y-rbac",
  "azure-identidades-administradas",
  "azure-roles-personalizados-y-minimo-privilegio",
  // Guardar archivos: Azure Storage
  "azure-storage-cuentas-y-blobs",
  "azure-storage-acceso-seguro",
  "azure-storage-niveles-y-ciclo-de-vida",
  // Redes privadas
  "azure-vnet-y-subredes",
  "azure-nsg-reglas-de-red",
  "azure-private-endpoints-y-dns-privado",
  // Dónde corre tu app
  "azure-maquinas-virtuales-y-opciones-de-computo",
  "azure-app-service-tu-web-app",
  "azure-functions-codigo-por-eventos",
  "azure-contenedores-acr-container-apps-y-aks",
  // Datos y mensajes
  "azure-sql-y-postgresql-gestionados",
  "azure-cosmos-db-y-clave-de-particion",
  "azure-mensajeria-service-bus-event-grid-y-event-hubs",
  // En producción
  "azure-monitor-logs-kql-y-alertas",
  "azure-key-vault-y-defender-for-cloud",
  "azure-bicep-infraestructura-como-codigo",
  "azure-policy-y-costos",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "azure",
  title: "Microsoft Azure desde cero",
  description:
    "Aprende Azure sin experiencia previa: cómo se organiza, quién puede hacer qué y cómo construir y operar una app segura, paso a paso y con práctica.",
  kind: "tecnologia",
  format: "guiado",
  icon: "☁️",
  skillIds: ["azure"],
  fastTrack: {
    fromSlug: "azure-entra-id-y-rbac",
    note: "Si ya usaste otra nube o el portal de Azure y entiendes suscripciones, grupos de recursos y regiones, empieza por el modelo de permisos de Azure: es lo que más cambia y todo lo demás se apoya en él.",
  },
  legacySlugs: {
    "azure-suscripciones-grupos-de-recursos-y-regiones": "azure-tenants-suscripciones-y-grupos-de-recursos",
    "azure-entra-id-rbac-e-identidades-administradas": "azure-entra-id-y-rbac",
    "azure-redes-vnet-nsg-y-private-link": "azure-vnet-y-subredes",
    "azure-computo-vms-app-service-y-functions": "azure-maquinas-virtuales-y-opciones-de-computo",
    "azure-contenedores-container-apps-y-aks": "azure-contenedores-acr-container-apps-y-aks",
    "azure-storage-blobs-colas-y-seguridad": "azure-storage-cuentas-y-blobs",
    "azure-bases-de-datos-azure-sql-y-cosmos-db": "azure-sql-y-postgresql-gestionados",
    "azure-mensajeria-service-bus-y-event-grid": "azure-mensajeria-service-bus-event-grid-y-event-hubs",
    "azure-infraestructura-como-codigo-bicep-y-arm": "azure-bicep-infraestructura-como-codigo",
    "azure-monitor-application-insights-y-kql": "azure-monitor-logs-kql-y-alertas",
    "azure-seguridad-key-vault-y-defender-for-cloud": "azure-key-vault-y-defender-for-cloud",
    "azure-gobierno-azure-policy-y-costos": "azure-policy-y-costos",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
