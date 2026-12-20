import type { Lesson, Track } from "../types";
import parteA from "./php/parte-a";
import parteB from "./php/parte-b";
import parteC from "./php/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./php/. Plan: docs/curriculum/php.md */
const order = [
  // Primeros pasos
  "php-que-es-y-como-se-ejecuta",
  "php-variables-strings-y-terminal",
  "php-arrays-listas-y-mapas",
  "php-decisiones-y-bucles",
  // Funciones y datos
  "php-funciones-parametros-y-retorno",
  "php-tipos-y-strict-types",
  "php-closures-y-arrow-functions",
  "php-funciones-de-arrays",
  "php-strings-unicode-y-regex",
  "php-generadores-y-archivos-grandes",
  // Objetos y proyectos
  "php-clases-y-objetos",
  "php-interfaces-traits-y-composicion",
  "php-enums-estados-con-tipos",
  "php-errores-y-excepciones",
  "php-composer-namespaces-y-autoloading",
  // La web y los datos
  "php-peticiones-y-respuestas-http",
  "php-pdo-conectar-y-consultar",
  "php-transacciones-con-pdo",
  "php-sesiones-y-cookies",
  // En producción
  "php-seguridad-xss-y-csrf",
  "php-contrasenas-y-configuracion-segura",
  "php-testing-con-phpunit",
  "php-rendimiento-opcache-y-perfilado",
  "php-despliegue-y-errores-comunes",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "php",
  title: "PHP desde cero",
  description:
    "Aprende PHP moderno sin experiencia previa: de tu primer script a objetos, bases de datos seguras, sesiones, tests y despliegue, paso a paso y con práctica.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🐘",
  skillIds: ["php"],
  fastTrack: {
    fromSlug: "php-tipos-y-strict-types",
    note: "Si ya programas en otro lenguaje o escribiste PHP antiguo, empieza por los tipos estrictos: desde ahí aparece el PHP moderno (closures, objetos inmutables, enums, Composer) y las prácticas de seguridad y producción de hoy.",
  },
  legacySlugs: {
    "php-ciclo-de-vida-de-una-peticion": "php-que-es-y-como-se-ejecuta",
    "php-arrays-y-funciones-de-arrays": "php-arrays-listas-y-mapas",
    "php-funciones-closures-y-callables": "php-funciones-parametros-y-retorno",
    "php-poo-moderna-interfaces-traits-enums": "php-clases-y-objetos",
    "php-composer-autoloading-y-psr": "php-composer-namespaces-y-autoloading",
    "php-pdo-y-consultas-preparadas": "php-pdo-conectar-y-consultar",
    "php-rendimiento-opcache-y-jit": "php-rendimiento-opcache-y-perfilado",
    "php-seguridad-web-xss-sqli-csrf": "php-seguridad-xss-y-csrf",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
