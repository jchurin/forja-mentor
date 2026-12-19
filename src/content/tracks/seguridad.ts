import type { Lesson, Track } from "../types";
import parteA from "./seguridad/parte-a";
import parteB from "./seguridad/parte-b";
import parteC from "./seguridad/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./seguridad/. */
const order = [
  // Primeros pasos
  "seguridad-por-que-importa",
  "seguridad-nunca-confies-en-la-entrada",
  "seguridad-owasp-top-10",
  // Cuando los datos se vuelven órdenes
  "seguridad-inyeccion-sql",
  "seguridad-xss",
  "seguridad-comandos-y-rutas-de-archivos",
  // Quién eres: autenticación
  "seguridad-guardar-contrasenas",
  "seguridad-contrasenas-fuertes-y-limite-de-intentos",
  "seguridad-mfa-y-passkeys",
  "seguridad-sesiones-y-cookies",
  "seguridad-jwt-sin-sustos",
  // Qué puedes hacer: autorización y peticiones ajenas
  "seguridad-control-de-acceso",
  "seguridad-csrf",
  "seguridad-ssrf",
  // Proteger los datos en el camino
  "seguridad-https-y-cifrado",
  "seguridad-cabeceras-csp-y-cors",
  // En producción
  "seguridad-secretos",
  "seguridad-dependencias-y-cadena-de-suministro",
  "seguridad-configuracion-y-errores",
  "seguridad-logs-y-alertas",
  "seguridad-pruebas-de-seguridad",
  "seguridad-modelado-de-amenazas-y-defensa-en-profundidad",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "seguridad",
  title: "Seguridad de aplicaciones desde cero",
  description:
    "Aprende a construir apps seguras sin experiencia previa: los ataques más comunes, contraseñas y sesiones, permisos, secretos y cómo operar en producción.",
  kind: "practicas",
  format: "guiado",
  icon: "🔒",
  skillIds: ["seguridad"],
  fastTrack: {
    fromSlug: "seguridad-sesiones-y-cookies",
    note: "Si ya programas backends y conoces la inyección SQL y el hash de contraseñas, empieza por sesiones y cookies: desde ahí siguen los errores que más se repiten en equipos con experiencia.",
  },
  legacySlugs: {
    "owasp-top-10-explicado": "seguridad-owasp-top-10",
    "autenticacion-y-sesiones-seguras": "seguridad-sesiones-y-cookies",
    "secretos-dependencias-y-defensa-en-profundidad": "seguridad-secretos",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
