import type { Lesson, Track } from "../types";
import parteA from "./nodejs/parte-a";
import parteB from "./nodejs/parte-b";
import parteC from "./nodejs/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/nodejs.md */
const order = [
  // Primeros pasos
  "nodejs-que-es-node",
  "nodejs-un-hilo-que-no-se-bloquea",
  "nodejs-orden-del-event-loop",
  // Módulos y paquetes
  "nodejs-modulos-es",
  "nodejs-commonjs-e-interoperabilidad",
  "nodejs-package-json-y-scripts",
  "nodejs-versiones-lockfile-y-npm-ci",
  "nodejs-herramientas-de-linea-de-comandos",
  // Asincronía de verdad
  "nodejs-callbacks-y-promesas",
  "nodejs-promesas-en-paralelo",
  "nodejs-eventemitter",
  "nodejs-cancelar-con-abortcontroller",
  // Archivos, streams y servidores
  "nodejs-archivos-y-rutas",
  "nodejs-streams-y-backpressure",
  "nodejs-servidor-http-nativo",
  "nodejs-de-servidor-a-api",
  // Servicios robustos
  "nodejs-configuracion-y-variables-de-entorno",
  "nodejs-errores-operacionales-y-bugs",
  "nodejs-worker-threads-y-escalar",
  // En producción
  "nodejs-testing-con-node-test",
  "nodejs-rendimiento-y-fugas-de-memoria",
  "nodejs-seguridad-dependencias-y-permisos",
  "nodejs-seguridad-validar-entradas",
  "nodejs-despliegue-y-apagado-ordenado",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "nodejs",
  title: "Node.js de cero a producción",
  description:
    "Aprende Node.js sin experiencia previa: cómo funciona su event loop, módulos, npm, asincronía, archivos, streams y servidores HTTP, hasta testing, seguridad y despliegue.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🟩",
  skillIds: ["nodejs"],
  fastTrack: {
    fromSlug: "nodejs-streams-y-backpressure",
    note: "Si ya usaste Node para scripts o APIs chicas y manejas npm, módulos y async/await, empieza por streams: desde ahí la ruta cubre HTTP sin framework, configuración, errores, workers, testing, rendimiento, seguridad y despliegue.",
  },
  legacySlugs: {
    "nodejs-runtime-y-event-loop": "nodejs-un-hilo-que-no-se-bloquea",
    "nodejs-modulos-esm-y-commonjs": "nodejs-modulos-es",
    "nodejs-npm-y-gestion-de-paquetes": "nodejs-package-json-y-scripts",
    "nodejs-asincronia-promesas-y-eventos": "nodejs-callbacks-y-promesas",
    "nodejs-streams-errores-y-produccion": "nodejs-streams-y-backpressure",
    "nodejs-servidor-http-y-api": "nodejs-servidor-http-nativo",
    "nodejs-errores-y-ciclo-de-vida-del-proceso": "nodejs-errores-operacionales-y-bugs",
    "nodejs-worker-threads-y-procesos-hijos": "nodejs-worker-threads-y-escalar",
    "nodejs-rendimiento-y-profiling": "nodejs-rendimiento-y-fugas-de-memoria",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
