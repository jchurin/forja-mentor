import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "html-css-01",
    skillId: "html-css",
    difficulty: 1,
    prompt: "¿Qué elemento debes usar para una acción como \"Guardar cambios\" que no navega a otra URL?",
    options: ["`<a href=\"#\">`", "`<div onclick>`", "`<button type=\"button\">`", "`<span role=\"link\">`"],
    answer: 2,
    explanation:
      "`button` es enfocable, se activa con Enter y Espacio y se anuncia como botón. Los enlaces son para navegar y un `div` no tiene semántica ni comportamiento de teclado.",
  },
  {
    id: "html-css-02",
    skillId: "html-css",
    difficulty: 1,
    prompt: "¿Qué valor de `alt` corresponde a una imagen puramente decorativa?",
    options: ["`alt=\"\"` (vacío)", "`alt=\"imagen decorativa\"`", "Omitir el atributo `alt`", "`alt=\"decoración\"` con `role=\"img\"`"],
    answer: 0,
    explanation:
      "Un `alt` vacío indica a los lectores de pantalla que ignoren la imagen. Omitirlo hace que muchos lectores anuncien el nombre del archivo.",
  },
  {
    id: "html-css-03",
    skillId: "html-css",
    difficulty: 1,
    prompt: "¿Cuántos elementos `main` visibles debería tener una página?",
    options: ["Uno por cada sección", "Ninguno; basta con `div`", "Tantos como artículos", "Uno"],
    answer: 3,
    explanation:
      "`main` marca el contenido principal de la página; debe haber uno solo visible para que la navegación por landmarks sea clara.",
  },
  {
    id: "html-css-04",
    skillId: "html-css",
    difficulty: 1,
    prompt: "Con `box-sizing: border-box`, una caja con `width: 300px`, `padding: 20px` y `border: 2px solid`, ¿cuánto mide de ancho total (sin margen)?",
    options: ["344px", "300px", "340px", "304px"],
    answer: 1,
    explanation:
      "Con `border-box`, el `width` incluye padding y borde: el contenido se reduce a 256px y la caja mide exactamente 300px.",
  },
  {
    id: "html-css-05",
    skillId: "html-css",
    difficulty: 1,
    prompt: "En un contenedor con `display: flex` y `flex-direction: row`, ¿qué propiedad centra los ítems verticalmente?",
    options: ["`justify-content: center`", "`text-align: center`", "`align-items: center`", "`vertical-align: middle`"],
    answer: 2,
    explanation:
      "Con dirección `row`, el eje cruzado es el vertical, y `align-items` alinea en el eje cruzado.",
  },
  {
    id: "html-css-06",
    skillId: "html-css",
    difficulty: 1,
    prompt: "¿Por qué no basta con un `placeholder` como etiqueta de un campo?",
    options: [
      "Porque desaparece al escribir, suele tener poco contraste y no siempre se anuncia como nombre",
      "Porque los navegadores modernos ya no muestran placeholders",
      "Porque `placeholder` solo funciona en `textarea`",
      "Porque impide la validación nativa",
    ],
    answer: 0,
    explanation:
      "Cada control necesita un `label` asociado; el placeholder es solo una pista opcional de formato.",
  },
  {
    id: "html-css-07",
    skillId: "html-css",
    difficulty: 1,
    prompt: "¿Qué hace la etiqueta `meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"`?",
    options: [
      "Mejora el posicionamiento en buscadores",
      "Desactiva el zoom en móviles",
      "Precarga las hojas de estilo",
      "Hace que el ancho de la página coincida con el del dispositivo, base del diseño responsive",
    ],
    answer: 3,
    explanation:
      "Sin ella, los móviles simulan un viewport de escritorio (unos 980px) y reducen la página, ignorando tus media queries.",
  },
  {
    id: "html-css-08",
    skillId: "html-css",
    difficulty: 2,
    prompt: "¿Qué selector gana? `#menu a` (A), `.nav .item a` (B), `nav ul li a` (C), si todos están en la misma capa y fijan `color`.",
    options: ["B, porque tiene más selectores", "A, porque un id supera a cualquier número de clases", "C, porque aparece al final", "Empatan y gana el orden de aparición"],
    answer: 1,
    explanation:
      "Especificidades: A = (1,0,1), B = (0,2,1), C = (0,0,4). Se comparan de izquierda a derecha y el id decide.",
  },
  {
    id: "html-css-09",
    skillId: "html-css",
    difficulty: 2,
    prompt: "¿Qué especificidad aporta `:where(.tarjeta, #destacada) h2`?",
    options: ["(1,0,1)", "(0,1,1)", "(0,0,1)", "(0,0,0)"],
    answer: 2,
    explanation:
      "`:where()` siempre aporta especificidad cero; solo cuenta el selector de elemento `h2`.",
  },
  {
    id: "html-css-10",
    skillId: "html-css",
    difficulty: 2,
    prompt: "En una galería con `grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr))` hay solo dos tarjetas en una pantalla muy ancha. ¿Qué pasa?",
    options: [
      "Las dos tarjetas se estiran para ocupar todo el ancho, porque auto-fit colapsa las pistas vacías",
      "Se dejan huecos vacíos a la derecha del tamaño de cada columna",
      "Las tarjetas se apilan en una columna",
      "La cuadrícula desborda horizontalmente",
    ],
    answer: 0,
    explanation:
      "`auto-fit` colapsa las columnas vacías y el `1fr` reparte el espacio entre las existentes; `auto-fill` mantendría los huecos.",
  },
  {
    id: "html-css-11",
    skillId: "html-css",
    difficulty: 2,
    prompt: "Un ítem flex con un texto largo sin espacios desborda su contenedor aunque tiene `flex: 1`. ¿Cuál es la solución habitual?",
    options: ["Añadir `flex-shrink: 10`", "Cambiar a `display: inline-flex`", "Añadir `flex-wrap: wrap` al ítem", "Añadir `min-width: 0` al ítem"],
    answer: 3,
    explanation:
      "Los ítems flex tienen `min-width: auto`, que impide encoger por debajo del contenido. `min-width: 0` lo permite (y `overflow-wrap` puede partir la palabra).",
  },
  {
    id: "html-css-12",
    skillId: "html-css",
    difficulty: 2,
    prompt: "¿Qué ventaja tiene `:user-invalid` frente a `:invalid` para mostrar errores?",
    options: [
      "Funciona sin atributos de validación",
      "Solo se activa después de que el usuario interactúe con el campo",
      "Envía el formulario aunque tenga errores",
      "Valida también en el servidor",
    ],
    answer: 1,
    explanation:
      "`:invalid` aplica desde la carga, marcando en rojo campos vacíos que el usuario aún no tocó; `:user-invalid` espera a la interacción.",
  },
  {
    id: "html-css-13",
    skillId: "html-css",
    difficulty: 2,
    prompt: "¿Qué relación de contraste mínima exige WCAG 2.2 nivel AA para texto de tamaño normal?",
    options: ["3:1", "7:1", "4,5:1", "2:1"],
    answer: 2,
    explanation:
      "AA exige 4,5:1 para texto normal y 3:1 para texto grande y componentes de interfaz; 7:1 es el nivel AAA.",
  },
  {
    id: "html-css-14",
    skillId: "html-css",
    difficulty: 2,
    prompt: "¿Para qué sirve el atributo `sizes` en una `img` con `srcset` basado en anchos (`800w`, `1600w`)?",
    options: [
      "Fija el tamaño visual de la imagen en CSS",
      "Indica el peso máximo del archivo",
      "Define la relación de aspecto",
      "Le dice al navegador qué ancho ocupará la imagen para elegir la mejor fuente",
    ],
    answer: 3,
    explanation:
      "El navegador elige el recurso antes de conocer el layout; `sizes` le informa del ancho previsto en cada condición de viewport.",
  },
  {
    id: "html-css-15",
    skillId: "html-css",
    difficulty: 2,
    prompt: "Declaras `@layer base, componentes;` y luego `.boton { color: red }` en `componentes` y `#app .boton { color: blue }` en `base`. ¿De qué color es el botón?",
    options: ["Rojo, porque la capa `componentes` se declaró después y gana", "Azul, porque tiene más especificidad", "Negro, porque las capas se anulan", "Depende del orden de los archivos"],
    answer: 0,
    explanation:
      "En la cascada, el orden de capas se evalúa antes que la especificidad: una capa posterior gana aunque su selector sea menos específico.",
  },
  {
    id: "html-css-16",
    skillId: "html-css",
    difficulty: 3,
    prompt: "¿Por qué `.tarjeta { container-type: inline-size }` combinado con `@container (inline-size > 30rem) { .tarjeta { ... } }` no cambia la propia `.tarjeta`?",
    options: [
      "Porque `@container` solo acepta unidades `px`",
      "Porque un elemento no puede consultar su propio tamaño: la query se resuelve contra un ancestro contenedor",
      "Porque hace falta `container-name` obligatoriamente",
      "Porque las container queries solo funcionan con Grid",
    ],
    answer: 1,
    explanation:
      "Las reglas dentro de `@container` aplican a descendientes de un contenedor. Hay que marcar como contenedor un envoltorio o la celda que contiene la tarjeta.",
  },
  {
    id: "html-css-17",
    skillId: "html-css",
    difficulty: 3,
    prompt: "¿Cuál de estas animaciones es más eficiente para mover un panel lateral 300px?",
    options: ["Animar `left` de -300px a 0", "Animar `margin-left`", "Animar `width` de 0 a 300px", "Animar `translate` de -300px a 0"],
    answer: 3,
    explanation:
      "`translate` (y `transform`) se resuelve en la fase de composición sin recalcular layout ni repintar; las otras propiedades provocan layout en cada fotograma.",
  },
  {
    id: "html-css-18",
    skillId: "html-css",
    difficulty: 3,
    prompt: "¿Qué enfoque respeta mejor `prefers-reduced-motion`?",
    options: [
      "Añadir el movimiento dentro de `@media (prefers-reduced-motion: no-preference)`",
      "Eliminar todas las transiciones del sitio para todos",
      "Mostrar un aviso pidiendo que desactiven la preferencia",
      "Detectarlo con JavaScript al cargar y recargar la página",
    ],
    answer: 0,
    explanation:
      "Así el movimiento es una mejora que solo reciben quienes no pidieron reducirlo; reducir no implica quitar fundidos útiles.",
  },
  {
    id: "html-css-19",
    skillId: "html-css",
    difficulty: 3,
    prompt: "La imagen principal (LCP) de tu página tiene `loading=\"lazy\"`. ¿Qué efecto tiene?",
    options: [
      "Mejora el LCP porque la página pesa menos",
      "Ninguno: el navegador ignora `lazy` en la primera pantalla",
      "Empeora el LCP, porque retrasa la descarga hasta conocer el layout",
      "Solo afecta al CLS",
    ],
    answer: 2,
    explanation:
      "Las imágenes lazy no se piden hasta que se calcula el layout y se sabe que están cerca del viewport. La imagen LCP debe cargar con prioridad (`fetchpriority=\"high\"`).",
  },
  {
    id: "html-css-20",
    skillId: "html-css",
    difficulty: 3,
    prompt: "¿Qué hace `html:has(dialog[open]) { overflow: hidden; }`?",
    options: [
      "Oculta todos los diálogos abiertos",
      "Bloquea el scroll de la página mientras haya algún diálogo abierto",
      "Abre el diálogo cuando la página no tiene scroll",
      "Nada: `:has()` no se puede usar en `html`",
    ],
    answer: 1,
    explanation:
      "`:has()` selecciona `html` si contiene un `dialog` con el atributo `open`, sin necesidad de JavaScript que añada clases.",
  },
  {
    id: "html-css-21",
    skillId: "html-css",
    difficulty: 3,
    prompt: "Quieres que una página no aparezca en los resultados de búsqueda. ¿Qué es lo correcto?",
    options: [
      "Bloquearla en `robots.txt`",
      "Quitarla del `sitemap.xml`",
      "Ponerle un `canonical` a la home",
      "Añadir `meta name=\"robots\" content=\"noindex\"` y permitir que se rastree",
    ],
    answer: 3,
    explanation:
      "`robots.txt` impide rastrear, no indexar: si la bloqueas, el buscador no verá el `noindex` y podría indexar la URL igualmente por enlaces externos.",
  },
  {
    id: "html-css-22",
    skillId: "html-css",
    difficulty: 3,
    prompt: "Una columna `1fr` de tu grid se ensancha y genera scroll horizontal por un bloque `pre` largo. ¿Por qué?",
    options: [
      "Porque `1fr` equivale a `minmax(auto, 1fr)` y no encoge por debajo del contenido mínimo",
      "Porque `pre` siempre ignora el grid",
      "Porque falta `display: block` en el `pre`",
      "Porque `fr` solo funciona con `gap`",
    ],
    answer: 0,
    explanation:
      "El mínimo automático de `1fr` es el tamaño mínimo del contenido; usa `minmax(0, 1fr)` y `overflow-x: auto` en el `pre`.",
  },
];

export default questions;
