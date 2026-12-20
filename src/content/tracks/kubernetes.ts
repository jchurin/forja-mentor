import type { Lesson, Track } from "../types";
import parteA from "./kubernetes/parte-a";
import parteB from "./kubernetes/parte-b";
import parteC from "./kubernetes/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./kubernetes/. Plan: docs/curriculum/kubernetes.md */
const order = [
  // Primeros pasos
  "kubernetes-por-que-existe-kubernetes",
  "kubernetes-como-esta-hecho-un-cluster",
  "kubernetes-tu-primer-cluster-con-kubectl",
  "kubernetes-manifiestos-y-estado-deseado",
  // Tus aplicaciones en el clúster
  "kubernetes-pods-y-labels",
  "kubernetes-deployments-y-replicas",
  "kubernetes-rolling-updates-y-rollbacks",
  // Conectar y configurar
  "kubernetes-services-direccion-estable",
  "kubernetes-exponer-tu-app-ingress-y-gateway-api",
  "kubernetes-configmaps-configuracion-fuera-de-la-imagen",
  "kubernetes-secrets-datos-sensibles",
  // Apps sanas y estables
  "kubernetes-probes-de-salud",
  "kubernetes-requests-limits-y-qos",
  "kubernetes-init-containers-sidecars-y-apagado",
  // Datos, tareas y escalado
  "kubernetes-volumenes-persistentes",
  "kubernetes-statefulsets-identidad-y-datos",
  "kubernetes-daemonsets-jobs-y-cronjobs",
  "kubernetes-autoescalado-hpa-y-nodos",
  // En producción
  "kubernetes-helm-y-kustomize",
  "kubernetes-rbac-y-service-accounts",
  "kubernetes-networkpolicies-denegar-por-defecto",
  "kubernetes-pod-security-y-securitycontext",
  "kubernetes-diagnosticar-pods-que-fallan",
  "kubernetes-produccion-validar-desplegar-y-observar",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "kubernetes",
  title: "Kubernetes desde cero",
  description:
    "Aprende Kubernetes sin experiencia previa: qué problema resuelve, cómo correr, conectar y configurar tus apps, y cómo operarlas seguras y estables en producción.",
  kind: "tecnologia",
  format: "guiado",
  icon: "☸️",
  skillIds: ["kubernetes"],
  fastTrack: {
    fromSlug: "kubernetes-probes-de-salud",
    note: "Si ya despliegas apps con Deployments, Services y ConfigMaps, empieza por las probes: desde ahí aparece lo que separa un clúster que funciona de uno listo para producción.",
  },
  legacySlugs: {
    "kubernetes-arquitectura-y-control-plane": "kubernetes-como-esta-hecho-un-cluster",
    "kubernetes-pods-la-unidad-minima": "kubernetes-pods-y-labels",
    "kubernetes-deployments-y-replicasets": "kubernetes-deployments-y-replicas",
    "kubernetes-services-y-dns": "kubernetes-services-direccion-estable",
    "kubernetes-ingress-y-gateway-api": "kubernetes-exponer-tu-app-ingress-y-gateway-api",
    "kubernetes-configmaps-y-secrets": "kubernetes-configmaps-configuracion-fuera-de-la-imagen",
    "kubernetes-probes-recursos-y-qos": "kubernetes-probes-de-salud",
    "kubernetes-almacenamiento-y-statefulsets": "kubernetes-volumenes-persistentes",
    "kubernetes-daemonsets-jobs-y-autoescalado": "kubernetes-daemonsets-jobs-y-cronjobs",
    "kubernetes-seguridad-rbac-networkpolicies-y-pod-security": "kubernetes-rbac-y-service-accounts",
    "kubernetes-observabilidad-y-troubleshooting": "kubernetes-diagnosticar-pods-que-fallan",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
