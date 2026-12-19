import type { Lesson, Track } from "../types";
import parteA from "./github-actions/parte-a";
import parteB from "./github-actions/parte-b";
import parteC from "./github-actions/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./github-actions/. Plan: docs/curriculum/github-actions.md */
const order = [
  // Primeros pasos
  "github-actions-que-es-integracion-continua",
  "github-actions-tu-primer-workflow",
  "github-actions-yaml-sin-sorpresas",
  "github-actions-usar-acciones",
  "github-actions-leer-una-ejecucion",
  // Cuándo y dónde se ejecuta
  "github-actions-eventos-y-filtros",
  "github-actions-ejecucion-manual-y-programada",
  "github-actions-varios-jobs-con-needs",
  "github-actions-expresiones-y-condiciones",
  "github-actions-runners-contenedores-y-servicios",
  // Más rápido y más amplio
  "github-actions-matrices",
  "github-actions-cache-de-dependencias",
  "github-actions-artefactos",
  // Secretos, permisos y despliegues
  "github-actions-secretos-y-variables",
  "github-actions-github-token-y-permisos",
  "github-actions-concurrency",
  "github-actions-entornos-y-aprobaciones",
  "github-actions-oidc-despliegues-sin-secretos",
  // Reutilizar sin copiar y pegar
  "github-actions-workflows-reutilizables",
  "github-actions-acciones-compuestas",
  // En producción
  "github-actions-cadena-de-suministro",
  "github-actions-inyeccion-y-pull-request-target",
  "github-actions-rendimiento-y-costo",
  "github-actions-depurar-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "github-actions",
  title: "GitHub Actions desde cero",
  description:
    "Automatiza tus tests y despliegues con GitHub Actions sin experiencia previa: workflows, matrices, caché, secretos, OIDC y seguridad, paso a paso.",
  kind: "tecnologia",
  format: "guiado",
  icon: "⚙️",
  skillIds: ["github-actions"],
  fastTrack: {
    fromSlug: "github-actions-matrices",
    note: "Si ya escribiste workflows con push, pull_request, needs y alguna acción setup-*, empieza por las matrices: desde ahí aparece lo que hace a un CI rápido, seguro y fácil de mantener.",
  },
  legacySlugs: {
    "github-actions-workflows-y-eventos": "github-actions-tu-primer-workflow",
    "github-actions-jobs-steps-y-runners": "github-actions-varios-jobs-con-needs",
    "github-actions-acciones-del-marketplace": "github-actions-usar-acciones",
    "github-actions-cache-y-artefactos": "github-actions-cache-de-dependencias",
    "github-actions-entornos-y-despliegues": "github-actions-entornos-y-aprobaciones",
    "github-actions-workflows-reutilizables-y-acciones-compuestas": "github-actions-workflows-reutilizables",
    "github-actions-seguridad-y-hardening": "github-actions-inyeccion-y-pull-request-target",
    "github-actions-coste-rendimiento-y-depuracion": "github-actions-rendimiento-y-costo",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
