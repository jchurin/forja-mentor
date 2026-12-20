import type { Lesson, Track } from "../types";
import parteA from "./flask/parte-a";
import parteB from "./flask/parte-b";
import parteC from "./flask/parte-c";

/** Orden del temario (formato guiado). Ver docs/curriculum/flask.md */
const order = [
  // Primeros pasos
  "flask-que-es-flask",
  "flask-rutas-y-metodos",
  "flask-parametros-y-conversores",
  "flask-leer-la-peticion",
  "flask-respuestas-y-redirecciones",
  // Páginas HTML con Jinja2
  "flask-plantillas-jinja2",
  "flask-filtros-y-autoescape",
  "flask-formularios-y-mensajes-flash",
  // Organizar una app que crece
  "flask-app-factory",
  "flask-blueprints",
  "flask-configuracion-y-secretos",
  "flask-contextos-y-hooks",
  // Datos y usuarios
  "flask-sqlalchemy-modelos",
  "flask-consultas-y-transacciones",
  "flask-migraciones",
  "flask-sesion-y-contrasenas",
  "flask-login",
  // APIs JSON
  "flask-api-validacion-y-errores",
  "flask-api-paginacion",
  "flask-api-tokens-y-cors",
  // En producción
  "flask-testing-con-pytest",
  "flask-seguridad-csrf-y-cabeceras",
  "flask-despliegue-con-gunicorn",
  "flask-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "flask",
  title: "Flask desde cero",
  description:
    "Aprende a construir apps web y APIs con Flask sin experiencia previa: rutas, plantillas y formularios, hasta base de datos, login, testing, seguridad y despliegue.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🧪",
  skillIds: ["flask"],
  fastTrack: {
    fromSlug: "flask-app-factory",
    note: "Si ya hiciste apps chicas con Flask en un solo archivo y entiendes rutas, request y render_template, empieza por la application factory: desde ahí la ruta cubre cómo se organiza un proyecto de equipo, la base de datos, el login, las APIs, el testing, la seguridad y el despliegue.",
  },
  legacySlugs: {
    "flask-primeros-pasos-y-app-factory": "flask-que-es-flask",
    "flask-rutas-request-y-response": "flask-rutas-y-metodos",
    "flask-plantillas-jinja2-y-autoescape": "flask-plantillas-jinja2",
    "flask-blueprints-y-estructura-de-proyecto": "flask-blueprints",
    "flask-configuracion-y-entornos": "flask-configuracion-y-secretos",
    "flask-sqlalchemy-y-migraciones": "flask-sqlalchemy-modelos",
    "flask-sesiones-y-autenticacion-con-flask-login": "flask-login",
    "flask-apis-rest-json": "flask-api-validacion-y-errores",
    "flask-contextos-hooks-y-manejo-de-errores": "flask-contextos-y-hooks",
    "flask-testing-con-pytest-y-test-client": "flask-testing-con-pytest",
    "flask-seguridad-y-despliegue-con-gunicorn": "flask-seguridad-csrf-y-cabeceras",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
