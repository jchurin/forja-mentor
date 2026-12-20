import type { Lesson, Track } from "../types";
import parteA from "./spring/parte-a";
import parteB from "./spring/parte-b";
import parteC from "./spring/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./spring/. Plan: docs/curriculum/spring.md */
const order = [
  // Primeros pasos
  "spring-que-es-y-tu-primera-app",
  "spring-inyeccion-de-dependencias",
  "spring-beans-y-estereotipos",
  "spring-scopes-y-ciclo-de-vida",
  "spring-starters-y-autoconfiguracion",
  // Tu primera API REST
  "spring-controladores-y-rutas",
  "spring-crear-recursos-dtos-y-codigos",
  "spring-validacion-de-entradas",
  "spring-errores-con-problemdetail",
  "spring-consumir-apis-con-restclient",
  // Configuración
  "spring-configuracion-y-propiedades",
  "spring-perfiles-y-secretos",
  // Datos con JPA
  "spring-jpa-entidades",
  "spring-repositorios-y-consultas",
  "spring-migraciones-con-flyway",
  "spring-transacciones",
  "spring-proxies-y-propagacion",
  // Seguridad
  "spring-security-filtros-y-reglas",
  "spring-security-jwt-y-csrf",
  // En producción
  "spring-testing-unitarios-y-slices",
  "spring-testing-integracion-testcontainers",
  "spring-rendimiento-n-mas-1-y-conexiones",
  "spring-actuator-y-observabilidad",
  "spring-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "spring",
  title: "Spring Boot desde cero",
  description:
    "Aprende Spring Boot sin experiencia previa en el framework: de tu primera app a una API REST con datos, seguridad, tests y despliegue, paso a paso y con práctica.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🌱",
  skillIds: ["spring"],
  fastTrack: {
    fromSlug: "spring-transacciones",
    note: "Si ya hiciste APIs con Spring Boot y conoces beans, controladores y JPA, empieza por transacciones: desde ahí vienen proxies, seguridad, testing y producción. Repasa antes la lección de starters para ver los cambios de Spring Boot 4.",
  },
  legacySlugs: {
    "spring-ioc-e-inyeccion-de-dependencias": "spring-inyeccion-de-dependencias",
    "spring-beans-scopes-y-ciclo-de-vida": "spring-scopes-y-ciclo-de-vida",
    "spring-boot-autoconfiguracion-y-starters": "spring-starters-y-autoconfiguracion",
    "spring-configuracion-y-perfiles": "spring-configuracion-y-propiedades",
    "spring-controladores-rest": "spring-controladores-y-rutas",
    "spring-validacion-y-manejo-de-errores": "spring-validacion-de-entradas",
    "spring-data-jpa-y-transacciones": "spring-jpa-entidades",
    "spring-security-jwt-oauth2-y-csrf": "spring-security-jwt-y-csrf",
    "spring-rendimiento-jpa-proxies-y-propagacion": "spring-rendimiento-n-mas-1-y-conexiones",
    "spring-testing-slices-y-testcontainers": "spring-testing-unitarios-y-slices",
    "spring-actuator-observabilidad-y-despliegue": "spring-actuator-y-observabilidad",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
