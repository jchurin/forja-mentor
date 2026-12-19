import type { Lesson, Track } from "../types";
import parteA from "./gcp/parte-a";
import parteB from "./gcp/parte-b";
import parteC from "./gcp/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./gcp/. Plan: docs/curriculum/gcp.md */
const order = [
  // Primeros pasos
  "gcp-que-es-google-cloud-y-como-se-paga",
  "gcp-organizacion-carpetas-y-proyectos",
  "gcp-regiones-zonas-y-recursos-globales",
  "gcp-gcloud-cloud-shell-y-apis",
  // Quién puede hacer qué: IAM
  "gcp-iam-principales-roles-y-politicas",
  "gcp-cuentas-de-servicio-sin-claves",
  "gcp-iam-minimo-privilegio",
  // Guardar archivos: Cloud Storage
  "gcp-cloud-storage-buckets-clases-y-ciclo-de-vida",
  "gcp-cloud-storage-acceso-seguro-y-urls-firmadas",
  // Redes
  "gcp-vpc-global-y-subredes",
  "gcp-reglas-de-firewall",
  "gcp-balanceador-de-carga-y-cloud-armor",
  // Dónde corre tu app
  "gcp-cloud-run-tu-contenedor-en-una-url",
  "gcp-cloud-run-escalado-e-identidad",
  "gcp-cloud-run-functions-y-eventarc",
  "gcp-compute-engine-y-gke",
  // Datos y mensajes
  "gcp-cloud-sql-base-relacional-gestionada",
  "gcp-firestore-spanner-y-como-elegir",
  "gcp-pub-sub-mensajeria-y-eventos",
  "gcp-bigquery-analitica-a-escala",
  // En producción
  "gcp-observabilidad-cloud-logging-y-monitoring",
  "gcp-secret-manager-y-cloud-kms",
  "gcp-del-commit-a-produccion",
  "gcp-costos-guardarrailes-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "gcp",
  title: "Google Cloud desde cero",
  description:
    "Aprende Google Cloud sin experiencia previa: proyectos, permisos, Cloud Run, datos y mensajería, y cómo operar una app segura en producción, paso a paso.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🌐",
  skillIds: ["gcp"],
  fastTrack: {
    fromSlug: "gcp-iam-principales-roles-y-politicas",
    note: "Si ya usaste otra nube y entiendes regiones, servidores y buckets, empieza por IAM: el modelo de permisos y las cuentas de servicio son lo que más cambia en Google Cloud, y el resto de la ruta se apoya en ellos.",
  },
  legacySlugs: {
    "gcp-jerarquia-de-recursos-proyectos-y-regiones": "gcp-organizacion-carpetas-y-proyectos",
    "gcp-iam-cuentas-de-servicio-y-workload-identity": "gcp-cuentas-de-servicio-sin-claves",
    "gcp-vpc-firewall-y-balanceo-de-carga": "gcp-vpc-global-y-subredes",
    "gcp-cloud-run-y-cloud-run-functions": "gcp-cloud-run-tu-contenedor-en-una-url",
    "gcp-cloud-storage-buckets-y-seguridad": "gcp-cloud-storage-buckets-clases-y-ciclo-de-vida",
    "gcp-bases-de-datos-cloud-sql-spanner-y-firestore": "gcp-cloud-sql-base-relacional-gestionada",
    "gcp-seguridad-secret-manager-kms-y-security-command-center": "gcp-secret-manager-y-cloud-kms",
    "gcp-costos-iac-y-despliegue-en-produccion": "gcp-del-commit-a-produccion",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
