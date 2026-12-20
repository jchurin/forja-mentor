import type { Lesson, Track } from "../types";
import parteA from "./docker/parte-a";
import parteB from "./docker/parte-b";
import parteC from "./docker/parte-c";
import parteD from "./docker/parte-d";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./docker/. Plan: docs/curriculum/docker.md */
const order = [
  // Primeros pasos
  "docker-por-que-existen-los-contenedores",
  "docker-contenedor-vs-maquina-virtual",
  "docker-instalar-y-primer-contenedor",
  "docker-imagenes-etiquetas-y-registros",
  // El día a día con contenedores
  "docker-ciclo-de-vida-de-un-contenedor",
  "docker-puertos-y-variables-de-entorno",
  "docker-volumenes-datos-que-sobreviven",
  "docker-bind-mounts-y-tmpfs",
  "docker-redes-entre-contenedores",
  // Construir tus imágenes
  "docker-tu-primer-dockerfile",
  "docker-capas-y-cache-de-build",
  "docker-cmd-entrypoint-y-senales",
  "docker-dockerfile-listo-para-el-equipo",
  "docker-builds-multi-stage",
  // Aplicaciones con Compose
  "docker-compose-tu-primer-archivo",
  "docker-compose-healthchecks-y-dependencias",
  "docker-compose-para-desarrollo",
  // En producción
  "docker-buildkit-cache-y-secretos",
  "docker-imagenes-multi-arquitectura",
  "docker-limites-de-recursos",
  "docker-seguridad-en-ejecucion",
  "docker-escaneo-y-cadena-de-suministro",
  "docker-registros-etiquetas-y-despliegue",
  "docker-depurar-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC, ...parteD].map((l) => [l.slug, l]));

const track: Track = {
  slug: "docker",
  title: "Docker desde cero",
  description:
    "Aprende Docker sin experiencia previa: qué es un contenedor, cómo construir imágenes pequeñas y seguras, levantar apps con Compose y llevarlas a producción.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🐳",
  skillIds: ["docker"],
  fastTrack: {
    fromSlug: "docker-tu-primer-dockerfile",
    note: "Si ya ejecutas contenedores con docker run y entiendes imágenes, puertos, volúmenes y redes, empieza por escribir Dockerfiles: desde ahí aparece lo que hace a una imagen rápida, pequeña y segura.",
  },
  legacySlugs: {
    "docker-contenedores-vs-maquinas-virtuales": "docker-contenedor-vs-maquina-virtual",
    "docker-imagenes-y-capas": "docker-capas-y-cache-de-build",
    "docker-cli-ciclo-de-vida-de-contenedores": "docker-ciclo-de-vida-de-un-contenedor",
    "docker-dockerfile-instrucciones-esenciales": "docker-tu-primer-dockerfile",
    "docker-cache-de-build-y-multi-stage": "docker-builds-multi-stage",
    "docker-volumenes-y-bind-mounts": "docker-volumenes-datos-que-sobreviven",
    "docker-compose-aplicaciones-multicontenedor": "docker-compose-tu-primer-archivo",
    "docker-buildkit-y-multi-arquitectura": "docker-buildkit-cache-y-secretos",
    "docker-limites-de-recursos-y-depuracion": "docker-limites-de-recursos",
    "docker-seguridad-de-contenedores": "docker-seguridad-en-ejecucion",
    "docker-registros-etiquetado-y-despliegue": "docker-registros-etiquetas-y-despliegue",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
