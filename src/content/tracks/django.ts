import type { Lesson, Track } from "../types";
import parteA from "./django/parte-a";
import parteB from "./django/parte-b";
import parteC from "./django/parte-c";

/** Orden del temario (formato guiado). Ver docs/curriculum/django.md */
const order = [
  // Primeros pasos
  "django-que-es-django",
  "django-apps-y-primera-vista",
  "django-urls-con-parametros",
  "django-plantillas",
  // Tus datos con el ORM
  "django-modelos",
  "django-migraciones",
  "django-querysets",
  "django-relaciones",
  "django-q-f-y-agregaciones",
  "django-n-mas-uno",
  // Formularios, admin y usuarios
  "django-formularios-y-validacion",
  "django-modelform-y-csrf",
  "django-vistas-genericas",
  "django-admin",
  "django-usuarios-y-login",
  "django-permisos-y-grupos",
  // Más allá de las páginas
  "django-middleware",
  "django-senales-y-tareas",
  "django-drf-serializers-y-viewsets",
  "django-drf-permisos-y-paginacion",
  "django-cache",
  // En producción
  "django-tests",
  "django-seguridad-en-produccion",
  "django-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "django",
  title: "Django desde cero",
  description:
    "Aprende Django sin experiencia previa: vistas, plantillas, modelos y ORM, formularios, usuarios y APIs con DRF, hasta testing, seguridad y despliegue.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🎸",
  skillIds: ["django"],
  fastTrack: {
    fromSlug: "django-querysets",
    note: "Si ya hiciste un proyecto chico con Django y entiendes modelos, vistas y plantillas, empieza por los QuerySets: desde ahí la ruta cubre consultas sin N+1, formularios seguros, permisos, APIs con DRF, caché, tests, seguridad y despliegue.",
  },
  legacySlugs: {
    "django-proyecto-apps-y-ciclo-de-peticion": "django-apps-y-primera-vista",
    "django-urls-y-vistas-fbv-cbv": "django-urls-con-parametros",
    "django-modelos-y-migraciones": "django-modelos",
    "django-orm-consultas-y-relaciones": "django-querysets",
    "django-plantillas-y-formularios": "django-formularios-y-validacion",
    "django-admin-personalizado": "django-admin",
    "django-autenticacion-y-permisos": "django-usuarios-y-login",
    "django-middleware-y-senales": "django-middleware",
    "django-cache-y-rendimiento": "django-cache",
    "django-rest-framework-apis": "django-drf-serializers-y-viewsets",
    "django-testing": "django-tests",
    "django-seguridad-y-despliegue": "django-seguridad-en-produccion",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
