import type { Lesson, Track } from "../types";
import parteA from "./terraform/parte-a";
import parteB from "./terraform/parte-b";
import parteC from "./terraform/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./terraform/. */
const order = [
  // Primeros pasos
  "terraform-que-es-infraestructura-como-codigo",
  "terraform-tu-primer-proyecto",
  "terraform-leer-un-plan",
  "terraform-sintaxis-hcl",
  "terraform-providers-y-versiones",
  // Describir infraestructura
  "terraform-recursos-y-atributos",
  "terraform-grafo-de-dependencias",
  "terraform-data-sources",
  "terraform-variables-y-tfvars",
  "terraform-validaciones-locals-y-outputs",
  // El estado
  "terraform-que-es-el-estado",
  "terraform-estado-remoto-y-bloqueo",
  "terraform-entornos-y-workspaces",
  // Repetir y reutilizar
  "terraform-count-y-for-each",
  "terraform-expresiones-y-funciones",
  "terraform-modulos-usar",
  "terraform-modulos-disenar",
  // Cambiar sin romper
  "terraform-lifecycle",
  "terraform-importar-recursos",
  "terraform-refactorizar-con-moved",
  // En producción
  "terraform-testing",
  "terraform-pipeline-ci-cd",
  "terraform-seguridad-y-politicas",
  "terraform-errores-comunes-y-rendimiento",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "terraform",
  title: "Terraform desde cero",
  description:
    "Aprende a describir tu infraestructura en archivos con Terraform: crea, cambia y comparte servidores, redes y permisos de forma segura y repetible, paso a paso.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🏗️",
  skillIds: ["terraform"],
  fastTrack: {
    fromSlug: "terraform-que-es-el-estado",
    note: "Si ya creaste recursos con Terraform y entiendes init, plan, apply, variables y outputs, empieza por el estado: desde ahí la ruta cubre el trabajo en equipo y en producción.",
  },
  legacySlugs: {
    "terraform-infraestructura-como-codigo": "terraform-que-es-infraestructura-como-codigo",
    "terraform-sintaxis-hcl-y-providers": "terraform-sintaxis-hcl",
    "terraform-recursos-y-data-sources": "terraform-recursos-y-atributos",
    "terraform-variables-outputs-y-locals": "terraform-variables-y-tfvars",
    "terraform-estado-remoto-bloqueo-y-workspaces": "terraform-estado-remoto-y-bloqueo",
    "terraform-modulos-reutilizables": "terraform-modulos-usar",
    "terraform-ciclo-plan-apply": "terraform-leer-un-plan",
    "terraform-meta-argumentos-count-for-each-lifecycle": "terraform-count-y-for-each",
    "terraform-import-y-refactorizacion-moved": "terraform-refactorizar-con-moved",
    "terraform-testing-y-ci-cd": "terraform-testing",
    "terraform-seguridad-y-policy-as-code": "terraform-seguridad-y-politicas",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
