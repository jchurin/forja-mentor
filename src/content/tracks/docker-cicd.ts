import type { Lesson, Track } from "../types";
import parteA from "./docker-cicd/parte-a";
import parteB from "./docker-cicd/parte-b";
import parteC from "./docker-cicd/parte-c";
import parteD from "./docker-cicd/parte-d";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./docker-cicd/. Plan: docs/curriculum/docker-ci-cd-y-observabilidad.md */
const order = [
  // Primeros pasos
  "devops-del-codigo-a-produccion",
  "devops-contenedores-en-cinco-minutos",
  "devops-dockerfile-multi-stage",
  "devops-compose-entorno-local",
  // Integración continua
  "devops-integracion-continua",
  "devops-tu-primer-pipeline",
  "devops-pipeline-rapido-y-confiable",
  "devops-construir-una-vez-desplegar-muchas",
  // Entrega y despliegue
  "devops-entornos-configuracion-y-secretos",
  "devops-health-checks-y-apagado-ordenado",
  "devops-estrategias-de-despliegue",
  "devops-feature-flags",
  "devops-rollback-y-migraciones",
  // Observabilidad
  "devops-que-es-observabilidad",
  "devops-logs-estructurados",
  "devops-metricas-red-y-percentiles",
  "devops-trazas-distribuidas-opentelemetry",
  "devops-slo-y-alertas",
  // En producción
  "devops-seguridad-del-pipeline",
  "devops-incidentes-y-postmortems",
  "devops-metricas-dora",
  "devops-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC, ...parteD].map((l) => [l.slug, l]));

const track: Track = {
  slug: "docker-ci-cd-y-observabilidad",
  title: "Docker, CI/CD y observabilidad",
  description:
    "Lleva tu app de tu computadora a producción sin miedo: empaquétala en contenedores, automatiza pruebas y despliegues, y aprende a ver qué pasa cuando ya está publicada.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🐳",
  skillIds: ["devops"],
  fastTrack: {
    fromSlug: "devops-construir-una-vez-desplegar-muchas",
    note: "Si ya usas Docker y tienes un pipeline que corre tests, empieza por construir una vez y promover el mismo artefacto: desde ahí aparecen el despliegue seguro, el rollback y la observabilidad.",
  },
  legacySlugs: {
    "docker-contenedores-desde-cero": "devops-contenedores-en-cinco-minutos",
    "pipelines-de-ci-cd": "devops-tu-primer-pipeline",
    "observabilidad-logs-metricas-y-trazas": "devops-que-es-observabilidad",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
