import type { Lesson, Track } from "../types";
import parteA from "./html-css/parte-a";
import parteB from "./html-css/parte-b";
import parteC from "./html-css/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/html-css.md. */
const order = [
  // Primeros pasos con HTML
  "html-css-que-es-html",
  "html-css-el-documento-html-minimo",
  "html-css-landmarks-y-encabezados",
  "html-css-enlaces-botones-y-controles-nativos",
  "html-css-imagenes-y-texto-alternativo",
  // Formularios y accesibilidad
  "html-css-formularios-etiquetas-y-tipos",
  "html-css-formularios-grupos-y-validacion",
  "html-css-accesibilidad-teclado-foco-y-contraste",
  // CSS: cómo decide el navegador
  "html-css-tu-primera-hoja-de-estilos",
  "html-css-cascada-y-especificidad",
  "html-css-modelo-de-caja",
  // Layouts con Flexbox y Grid
  "html-css-flexbox-ejes-y-alineacion",
  "html-css-flexbox-repartir-el-espacio",
  "html-css-grid-filas-y-columnas",
  "html-css-grid-areas-y-cuando-usarlo",
  // Todas las pantallas
  "html-css-responsive-mobile-first",
  "html-css-imagenes-responsive",
  "html-css-container-queries-y-has",
  // Diseño a escala
  "html-css-custom-properties-y-temas",
  "html-css-organizar-el-css",
  "html-css-transiciones-y-animaciones",
  // En producción
  "html-css-rendimiento-core-web-vitals",
  "html-css-seo-y-metadatos",
  "html-css-antes-de-publicar-calidad-y-seguridad",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "html-css",
  title: "HTML y CSS desde cero",
  description:
    "Aprende a construir páginas web sin experiencia previa: HTML con significado, formularios accesibles, layouts con Flexbox y Grid, diseño responsive y un sitio listo para producción.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🎨",
  skillIds: ["html-css"],
  fastTrack: {
    fromSlug: "html-css-cascada-y-especificidad",
    note: "Si ya escribes HTML y CSS básicos pero a veces no sabes por qué un estilo no se aplica, empieza por la cascada. Repasa también la lección de accesibilidad: suele ser el punto débil de quien aprendió por su cuenta.",
  },
  legacySlugs: {
    "html-css-html-semantico-y-estructura": "html-css-landmarks-y-encabezados",
    "html-css-accesibilidad-web-wcag": "html-css-accesibilidad-teclado-foco-y-contraste",
    "html-css-formularios-accesibles-y-validacion": "html-css-formularios-grupos-y-validacion",
    "html-css-cascada-especificidad-y-modelo-de-caja": "html-css-cascada-y-especificidad",
    "html-css-flexbox-layouts-en-una-dimension": "html-css-flexbox-ejes-y-alineacion",
    "html-css-css-grid-layouts-bidimensionales": "html-css-grid-filas-y-columnas",
    "html-css-diseno-responsive-y-mobile-first": "html-css-responsive-mobile-first",
    "html-css-custom-properties-y-arquitectura-css": "html-css-custom-properties-y-temas",
    "html-css-container-queries-has-y-css-moderno": "html-css-container-queries-y-has",
    "html-css-animaciones-transiciones-y-movimiento-reducido": "html-css-transiciones-y-animaciones",
    "html-css-rendimiento-web-y-core-web-vitals": "html-css-rendimiento-core-web-vitals",
    "html-css-seo-tecnico-metadatos-y-calidad": "html-css-seo-y-metadatos",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
