import type { Lesson } from "../../types";

/** HTML y CSS desde cero: lecciones 9–16 (CSS, layouts y responsive). Ver docs/curriculum/html-css.md. */
const lessons: Lesson[] = [
  // ─────────────────────────────────────────── 9
  {
    slug: "html-css-tu-primera-hoja-de-estilos",
    title: "Tu primera hoja de estilos",
    summary: "Conecta un archivo CSS, escribe reglas con selectores de etiqueta, de clase y de descendiente, y deja que la herencia haga parte del trabajo.",
    skillId: "html-css",
    level: "principiante",
    minutes: 7,
    module: "CSS: cómo decide el navegador",
    objective: "conectar un archivo CSS, escribir reglas con selectores de etiqueta y de clase, y aprovechar la herencia.",
    blocks: [
      {
        type: "p",
        text: "Tu página de turnos ya tiene buen HTML, pero se ve como un documento de 1995: letra con serifa, todo pegado al borde, enlaces azules subrayados. Quieres que tenga la cara de tu marca, y que cambiar el color de todos los botones sea una sola línea, no veinte.",
      },
      {
        type: "term",
        term: "Hoja de estilos",
        definition: "un archivo `.css` con las reglas de apariencia de un sitio. Una sola hoja puede dar estilo a todas las páginas.",
      },
      { type: "h2", text: "Cómo se escribe una regla" },
      {
        type: "code",
        lang: "css",
        code: `/* estilos.css, conectado con <link rel="stylesheet" href="estilos.css"> */
body {
  font-family: system-ui, sans-serif;
  color: #1f2933;
  line-height: 1.5;
}

.boton {
  background-color: #0b7a5a;
  color: white;
  padding: 0.75rem 1rem;
}`,
      },
      {
        type: "p",
        text: "Una regla tiene un **selector** (a quién se aplica) y, entre llaves, **declaraciones**: pares de propiedad y valor separados por dos puntos y terminados en punto y coma. La primera regla dice «al `body`, ponle esta letra, este color y este interlineado».",
      },
      {
        type: "term",
        term: "Selector",
        definition: "la parte de la regla que elige a qué elementos se aplica. Puede ser una etiqueta (`body`), una clase (`.boton`) u otras formas que verás en la ruta.",
      },
      {
        type: "p",
        text: "La segunda regla usa una **clase**: un nombre que tú inventas y pones en el HTML con `class=\"boton\"`. En CSS se escribe con un punto delante. Un elemento puede tener varias clases separadas por espacios, por ejemplo `class=\"boton boton-grande\"`.",
      },
      {
        type: "check",
        question: "Escribiste la regla `.destacado { color: red; }` y el texto no cambia. En el HTML pusiste `<p class=\".destacado\">`. ¿Qué pasa?",
        options: [
          "Falta `!important` en la regla.",
          "En el HTML la clase va sin punto: `class=\"destacado\"`.",
          "Las clases solo funcionan en elementos `div`, y un `p` necesita un id.",
        ],
        answer: 1,
        explanation: "El punto es parte de la sintaxis del selector en CSS, no del nombre de la clase. En el HTML se escribe solo el nombre.",
      },
      { type: "h2", text: "Selectores que vas a usar todos los días" },
      {
        type: "compare",
        caption: "Los selectores básicos y a qué elementos eligen",
        columns: ["Selector", "Elige a…"],
        rows: [
          { label: "Etiqueta", values: ["`p`", "todos los párrafos"] },
          { label: "Clase", values: ["`.tarjeta`", "todo lo que tenga `class=\"tarjeta\"`"] },
          { label: "Descendiente", values: ["`.tarjeta a`", "los enlaces que estén dentro de una tarjeta"] },
          { label: "Estado", values: ["`a:hover`", "un enlace cuando el mouse está encima"] },
          { label: "Varios a la vez", values: ["`h1, h2`", "los `h1` y también los `h2`"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Usa clases para casi todo. Las etiquetas sirven para estilos base, como la letra del `body`. Evita los `id` como selectores: son tan fuertes que después cuesta ganarles, como verás en la próxima lección.",
      },
      { type: "h2", text: "La herencia: estilos que pasan de padres a hijos" },
      {
        type: "callout",
        tone: "analogy",
        text: "La herencia en CSS es como el acento al hablar: los hijos lo toman de la familia sin que nadie se lo enseñe. Pero no todo se hereda: el color de pelo sí, la ropa no. En CSS, las propiedades de texto se heredan y las de caja no.",
      },
      {
        type: "p",
        text: "Por eso definiste `font-family` y `color` en `body`: todo lo de adentro las hereda. En cambio `padding`, `border` o `background-color` no pasan a los hijos. Aprovecha la herencia: define la tipografía una vez arriba y no la repitas en cada elemento.",
      },
      {
        type: "try",
        prompt: "Agrega a la hoja de estilos de arriba una regla para que los enlaces dentro de `.menu` no estén subrayados y cambien de color al pasar el mouse.",
        answer: "Por ejemplo: `.menu a { text-decoration: none; }` y `.menu a:hover { color: #0b7a5a; }`. El selector descendiente limita el cambio a los enlaces del menú: los enlaces dentro de un texto siguen subrayados, que es lo que ayuda a reconocerlos.",
      },
      {
        type: "check",
        question: "Pones `color: navy` en `.tarjeta`. Dentro hay un título y un párrafo sin reglas propias. ¿De qué color se ven?",
        options: [
          "Negros: cada elemento necesita su propia regla.",
          "Azul marino, porque `color` se hereda.",
          "Solo el título se ve azul marino.",
        ],
        answer: 1,
        explanation: "`color` es una propiedad de texto y se hereda a todos los descendientes que no tengan su propio color. Una excepción conocida: los enlaces, porque el navegador ya les da su color.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tarde o temprano dos reglas van a querer darle distinto color al mismo elemento. ¿Cuál gana? Esa es la pregunta que más frustra al empezar con CSS, y tiene una respuesta precisa: la cascada.",
      },
    ],
    keyTakeaways: [
      "Una regla CSS tiene un selector y declaraciones de propiedad y valor.",
      "Las clases se ponen en el HTML sin punto y se seleccionan en CSS con punto.",
      "Usa clases para casi todo y evita los `id` como selectores.",
      "Las propiedades de texto se heredan; las de caja no.",
    ],
  },
  // ─────────────────────────────────────────── 10
  {
    slug: "html-css-cascada-y-especificidad",
    title: "La cascada y la especificidad",
    summary: "Predice qué regla gana cuando dos chocan: origen, capas, especificidad y orden. Ordena tu CSS con @layer y deja de depender de !important.",
    skillId: "html-css",
    level: "principiante",
    minutes: 8,
    module: "CSS: cómo decide el navegador",
    objective: "predecir qué regla gana cuando dos chocan y ordenar tu CSS con `@layer` sin recurrir a `!important`.",
    blocks: [
      {
        type: "p",
        text: "Cambias el color de un botón en tu CSS, guardas, recargas… y nada. Lo pones más abajo en el archivo: nada. Le agregas `!important` y por fin funciona. Una semana después, otra persona necesita cambiar ese botón y tiene que poner otro `!important`. Así empieza un CSS que nadie quiere tocar.",
      },
      {
        type: "term",
        term: "Cascada",
        definition: "el conjunto de reglas con que el navegador decide qué declaración gana cuando varias le dan un valor distinto a la misma propiedad del mismo elemento.",
      },
      { type: "h2", text: "El orden en que decide el navegador" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un torneo por eliminación. Las reglas compiten ronda por ronda y, en cuanto una gana una ronda, el torneo termina. Solo si empatan pasan a la siguiente. El orden en el archivo es la última ronda: el desempate final.",
      },
      {
        type: "diagram",
        caption: "Las rondas de la cascada, de la más fuerte a la de desempate. En cuanto una regla gana una ronda, las siguientes no importan.",
        layout: "flow",
        nodes: [
          { label: "Importancia", sub: "!important" },
          { label: "Capas", sub: "@layer" },
          { label: "Especificidad", sub: "qué tan preciso es el selector", highlight: true },
          { label: "Orden", sub: "la última gana" },
        ],
      },
      {
        type: "p",
        text: "En el día a día, la ronda que más pesa es la especificidad. Por eso mover la regla más abajo no funcionó: el orden solo desempata cuando la especificidad es igual.",
      },
      { type: "h2", text: "Especificidad: qué tan preciso es el selector" },
      {
        type: "term",
        term: "Especificidad",
        definition: "un puntaje que el navegador le da a cada selector. Se cuenta en tres columnas: ids, clases y elementos. Gana el que tenga más en la primera columna que difiera.",
      },
      {
        type: "code",
        lang: "css",
        code: `p             { color: black; }  /* (0, 0, 1) */
.aviso        { color: orange; } /* (0, 1, 0) gana a la anterior */
.tarjeta .aviso { color: brown; }  /* (0, 2, 0) */
#promo p      { color: red; }    /* (1, 0, 1) gana a todas */

/* :where() no suma especificidad: ideal para estilos base */
:where(.prosa) h2 { margin-top: 2rem; } /* (0, 0, 1) */`,
        caption: "Las tres columnas se comparan de izquierda a derecha, como un marcador.",
      },
      {
        type: "p",
        text: "Un id es un nombre único que pones en el HTML con `id=\"promo\"` y seleccionas en CSS con `#promo`. Las columnas no se suman entre sí: un solo id le gana a cien clases. Las pseudoclases como `:hover` cuentan como clases. Y los estilos escritos directo en el HTML con el atributo `style` le ganan a cualquier selector.",
      },
      {
        type: "check",
        question: "Tienes `#menu a { color: gray; }` y más abajo `.menu-activo { color: green; }`. El enlace activo tiene la clase `menu-activo`. ¿De qué color se ve?",
        options: [
          "Verde, porque la regla de `.menu-activo` está más abajo y la última gana.",
          "Gris, porque `#menu a` tiene un id y la otra solo una clase.",
          "Depende del navegador.",
        ],
        answer: 1,
        explanation: "`#menu a` vale (1, 0, 1) y `.menu-activo` vale (0, 1, 0). La primera columna decide: gana el id. El orden solo desempata con especificidad igual. Por eso conviene no usar ids en selectores.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`!important` no arregla el problema: lo traslada. Ahora la única forma de ganarle es con otro `!important`. Resérvalo para casos muy puntuales, como una clase de utilidad que oculta algo para todos.",
      },
      { type: "h2", text: "Capas: decidir el orden por bloques" },
      {
        type: "p",
        text: "Con `@layer` agrupas reglas en capas y declaras su prioridad al principio. Una capa declarada después gana a las anteriores, **sin importar la especificidad** de sus selectores. Es la forma moderna de que el CSS de una librería no te obligue a escribir selectores cada vez más largos.",
      },
      {
        type: "code",
        lang: "css",
        code: `@layer base, libreria, componentes;

@layer libreria {
  #widget .boton { background: gray; } /* muy específico */
}
@layer componentes {
  .boton { background: green; } /* gana: su capa va después */
}`,
      },
      {
        type: "try",
        prompt: "Abre las DevTools, elige un elemento con varios estilos y mira el panel de estilos. ¿Qué significan las declaraciones tachadas?",
        answer: "Son las declaraciones que perdieron en la cascada. Las DevTools muestran arriba la regla ganadora y tachan las perdedoras. Ante un estilo que «no se aplica», mira primero ahí: te dice qué regla le está ganando y por qué.",
      },
      {
        type: "check",
        question: "Instalas una librería de componentes cuyos botones usan selectores muy específicos. Quieres que tus estilos siempre ganen. ¿Qué es lo más sostenible?",
        options: [
          "Agregar `!important` a todas tus reglas de botones, así ganan sin importar el selector.",
          "Copiar sus selectores y agregarles un id delante.",
          "Poner la librería en una capa anterior a la de tus componentes con `@layer`.",
        ],
        answer: 2,
        explanation: "Con capas, la prioridad la decide el orden de las capas y no la especificidad. Las otras dos opciones inician una carrera de especificidad que no termina nunca.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes por qué gana una regla. El otro gran misterio de CSS es por qué una caja mide más de lo que le dijiste. La respuesta es el modelo de caja.",
      },
    ],
    keyTakeaways: [
      "La cascada decide por rondas: importancia, capas, especificidad y, al final, orden.",
      "La especificidad se cuenta en tres columnas (ids, clases, elementos) y se compara de izquierda a derecha.",
      "Mantén la especificidad baja: estiliza con clases y evita ids y `!important`.",
      "`@layer` ordena bloques enteros de CSS sin pelear con la especificidad.",
    ],
  },
  // ─────────────────────────────────────────── 11
  {
    slug: "html-css-modelo-de-caja",
    title: "El modelo de caja",
    summary: "Calcula cuánto mide una caja con su relleno, borde y margen, aplica box-sizing: border-box y depura espacios con las DevTools.",
    skillId: "html-css",
    level: "principiante",
    minutes: 7,
    module: "CSS: cómo decide el navegador",
    objective: "calcular cuánto mide una caja, aplicar `box-sizing: border-box` y depurar espacios con las DevTools.",
    blocks: [
      {
        type: "p",
        text: "Pones dos columnas con `width: 50%` cada una. Deberían entrar justas, una al lado de la otra. Pero les agregas un poco de relleno y la segunda baja a la línea siguiente. ¿Cómo puede ser que 50 % más 50 % no entre en 100 %?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cuadro colgado en la pared. Está la foto (el contenido), el paspartú blanco alrededor (el relleno), el marco (el borde) y el espacio libre hasta el cuadro de al lado (el margen). Todos ocupan lugar en la pared.",
      },
      {
        type: "diagram",
        caption: "Cada elemento es una caja con cuatro capas, de adentro hacia afuera.",
        layout: "nested",
        root: {
          label: "margin",
          sub: "espacio hacia afuera",
          children: [
            {
              label: "border",
              sub: "el marco",
              children: [{ label: "padding", sub: "relleno interior", children: [{ label: "contenido", sub: "texto o imagen", highlight: true }] }],
            },
          ],
        },
      },
      {
        type: "term",
        term: "Padding",
        definition: "el relleno: espacio entre el contenido y el borde. Toma el color de fondo de la caja.",
      },
      {
        type: "term",
        term: "Margin",
        definition: "el margen: espacio fuera del borde que separa la caja de sus vecinas. Siempre es transparente.",
      },
      { type: "h2", text: "El problema de box-sizing" },
      {
        type: "p",
        text: "Por defecto, `width` mide solo el contenido. El relleno y el borde se suman por fuera. Una caja con `width: 300px`, `padding: 20px` y un borde de 1px ocupa en realidad 300 + 40 + 2 = 342 píxeles. Eso es lo que hizo bajar tu segunda columna.",
      },
      {
        type: "code",
        lang: "css",
        code: `/* El reset que casi todos los proyectos ponen al principio */
*,
*::before,
*::after {
  box-sizing: border-box;
}

.columna {
  width: 50%;
  padding: 1rem; /* ahora queda adentro del 50 % */
}`,
      },
      {
        type: "p",
        text: "Con `box-sizing: border-box`, `width` incluye el relleno y el borde: la caja mide exactamente lo que dijiste y el contenido se achica para hacer lugar. El asterisco `*` es un selector que elige a todos los elementos, y `::before` y `::after` son contenidos extra que CSS puede crear.",
      },
      {
        type: "check",
        question: "Sin el reset, una tarjeta tiene `width: 200px`, `padding: 10px` y `border: 2px solid`. ¿Cuánto ancho ocupa?",
        options: ["200 px", "212 px", "224 px", "220 px"],
        answer: 2,
        explanation: "Con el valor por defecto, se suman el relleno y el borde de cada lado: 200 + 10 + 10 + 2 + 2 = 224. Con `border-box` mediría 200.",
      },
      { type: "h2", text: "Cajas en bloque y cajas en línea" },
      {
        type: "compare",
        caption: "Dos comportamientos que traen los elementos por defecto",
        columns: ["Bloque (`display: block`)", "En línea (`display: inline`)"],
        rows: [
          { label: "Ejemplos", values: ["`p`, `h1`, `div`, `section`", "`a`, `strong`, `span`"] },
          { label: "Ancho", values: ["Ocupa todo el ancho disponible", "Ocupa solo lo que mide su texto"] },
          { label: "Posición", values: ["Empieza en una línea nueva", "Sigue en la misma línea del texto"] },
          { label: "width y height", values: ["Se respetan", "Se ignoran"] },
        ],
      },
      {
        type: "p",
        text: "Si quieres que un enlace se comporte como botón, con ancho y relleno vertical respetados, usa `display: inline-block`: sigue en la línea del texto pero acepta medidas. En el próximo módulo verás `display: flex` y `display: grid`, que cambian cómo se acomodan los hijos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuando dos márgenes verticales se tocan, no se suman: queda el más grande. Un `h2` con `margin-bottom: 2rem` sobre un `p` con `margin-top: 1rem` deja 2rem, no 3rem. Se llama colapso de márgenes y sorprende a todos la primera vez.",
      },
      {
        type: "try",
        prompt: "En las DevTools, elige un botón de cualquier página y busca el dibujo de la caja en la pestaña «Computed» o «Calculado». ¿Qué números ves?",
        answer: "Un rectángulo dentro de otro, con el tamaño del contenido en el centro y los valores de padding, border y margin alrededor. Al pasar el mouse por cada capa, la página resalta esa zona. Es la forma más rápida de descubrir de dónde sale un espacio que no esperabas.",
      },
      {
        type: "check",
        question: "Un botón tiene fondo verde y quieres que el texto quede más lejos de los bordes, con más verde alrededor. ¿Qué cambias?",
        options: [
          "El `margin`, porque agrega espacio alrededor del texto y lo aleja de los bordes.",
          "El `padding`, porque es el espacio interior y toma el color de fondo.",
          "El `width`, porque hace al botón más ancho.",
        ],
        answer: 1,
        explanation: "El relleno está dentro del borde y se pinta con el fondo del botón. El margen es transparente y solo lo separaría de sus vecinos. Agrandar el `width` no despega el texto de arriba y abajo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya entiendes cada caja por separado. Ahora toca acomodar varias: ponerlas en fila, centrarlas, repartir el espacio. Para eso existe Flexbox.",
      },
    ],
    keyTakeaways: [
      "Cada caja tiene contenido, padding, border y margin.",
      "Con `box-sizing: border-box`, el ancho incluye relleno y borde; ponlo en todos los elementos.",
      "Los elementos en bloque ocupan toda la línea; los en línea solo lo que mide su texto.",
      "Los márgenes verticales que se tocan colapsan: queda el mayor.",
    ],
  },
  // ─────────────────────────────────────────── 12
  {
    slug: "html-css-flexbox-ejes-y-alineacion",
    title: "Flexbox: ejes y alineación",
    summary: "Alinea elementos en fila o en columna con display: flex, justify-content, align-items y gap, entendiendo el eje principal y el cruzado.",
    skillId: "html-css",
    level: "principiante",
    minutes: 7,
    module: "Layouts con Flexbox y Grid",
    objective: "alinear elementos en fila o columna con `justify-content`, `align-items` y `gap`.",
    blocks: [
      {
        type: "p",
        text: "La barra de arriba de tu sitio tiene el logo, tres enlaces y un botón «Ingresar». Quieres el logo a la izquierda, el botón a la derecha y todo centrado en altura. Durante años esto requería trucos raros. Hoy son tres líneas de CSS.",
      },
      {
        type: "term",
        term: "Flexbox",
        definition: "un sistema de CSS para acomodar elementos en una sola dirección, fila o columna, y repartir el espacio entre ellos.",
      },
      { type: "h2", text: "Contenedor, ítems y dos ejes" },
      {
        type: "p",
        text: "Con `display: flex` en un elemento, ese elemento pasa a ser el **contenedor** y sus hijos directos, los **ítems**. Los nietos no se enteran. Por defecto, los ítems se ponen en fila, de izquierda a derecha.",
      },
      {
        type: "term",
        term: "Eje principal",
        definition: "la dirección en la que se ponen los ítems: horizontal en una fila, vertical en una columna. El eje cruzado es el perpendicular.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una fila de personas en un banco. El eje principal es la fila: por dónde avanzan. El eje cruzado es la altura: si se paran todas al ras del piso o centradas. Si la fila se arma de arriba a abajo, como en una escalera, los ejes se intercambian.",
      },
      {
        type: "code",
        lang: "css",
        code: `.barra {
  display: flex;
  justify-content: space-between; /* eje principal: reparte a lo ancho */
  align-items: center;            /* eje cruzado: centra en altura */
  gap: 1rem;                      /* espacio entre ítems */
}

.menu {
  display: flex;
  gap: 1.5rem;
}`,
      },
      {
        type: "p",
        text: "`justify-content` reparte en el eje principal: `flex-start` (al inicio), `center`, `flex-end` o `space-between` (el primero en un extremo, el último en el otro). `align-items` alinea en el eje cruzado. `gap` deja espacio entre ítems sin tener que poner márgenes a cada uno.",
      },
      {
        type: "check",
        question: "Tu `.barra` tiene `display: flex` y tres hijos: logo, `.menu` y botón. Los enlaces dentro de `.menu` se ven uno debajo del otro. ¿Por qué?",
        options: [
          "Porque `display: flex` solo afecta a los hijos directos: `.menu` necesita su propio `display: flex`.",
          "Porque falta `justify-content` en la barra, y sin eso los ítems de adentro se apilan.",
          "Porque los enlaces son elementos en línea y no pueden ser ítems flex de ningún contenedor.",
        ],
        answer: 0,
        explanation: "Flexbox actúa sobre los hijos directos del contenedor. Los enlaces son nietos de `.barra`, así que `.menu` tiene que ser contenedor flex también.",
      },
      { type: "h2", text: "Cambiar la dirección" },
      {
        type: "p",
        text: "Con `flex-direction: column`, los ítems se apilan de arriba hacia abajo. El eje principal pasa a ser vertical. La consecuencia que confunde a todos: ahora `justify-content` actúa en vertical y `align-items` en horizontal.",
      },
      {
        type: "compare",
        caption: "Qué controla cada propiedad según la dirección",
        columns: ["`flex-direction: row`", "`flex-direction: column`"],
        rows: [
          { label: "`justify-content`", values: ["Horizontal", "Vertical"] },
          { label: "`align-items`", values: ["Vertical", "Horizontal"] },
        ],
      },
      {
        type: "try",
        prompt: "Escribe el CSS para centrar un mensaje «Carrito vacío» en el medio de una caja `.vacio` de 20rem de alto, tanto horizontal como verticalmente.",
        answer: "`.vacio { display: flex; justify-content: center; align-items: center; min-height: 20rem; }`. Con una fila, `justify-content` centra en horizontal y `align-items` en vertical. Es la forma más corta de centrar algo en las dos direcciones.",
      },
      {
        type: "p",
        text: "Si los ítems no entran en una fila, por defecto se aprietan. Con `flex-wrap: wrap` saltan a una línea nueva, como las palabras de un párrafo. Es útil para una lista de etiquetas o filtros que puede ser larga.",
      },
      {
        type: "check",
        question: "Una lista de filtros («Talla S», «Talla M», «Rojo»…) se sale por la derecha de la pantalla del teléfono. ¿Qué agregas al contenedor flex?",
        options: ["`flex-direction: column`", "`flex-wrap: wrap`", "`justify-content: center`"],
        answer: 1,
        explanation: "`flex-wrap: wrap` deja que los ítems pasen a la línea siguiente cuando no entran. Con `column` también entrarían, pero ocuparían mucho más alto, uno por línea.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya alineas ítems. Pero ¿qué pasa si quieres que el buscador de la barra ocupe todo el espacio que sobra? Eso es repartir el espacio, y es la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`display: flex` convierte a los hijos directos en ítems que se acomodan en una dirección.",
      "`justify-content` actúa en el eje principal y `align-items` en el cruzado.",
      "Con `flex-direction: column` los ejes se intercambian.",
      "`gap` separa ítems y `flex-wrap: wrap` los deja pasar a otra línea.",
    ],
  },
  // ─────────────────────────────────────────── 13
  {
    slug: "html-css-flexbox-repartir-el-espacio",
    title: "Flexbox: repartir el espacio",
    summary: "Decide cuánto crece o encoge cada ítem con la propiedad flex, separa grupos con margin auto y arregla el desborde típico con min-width: 0.",
    skillId: "html-css",
    level: "intermedio",
    minutes: 7,
    module: "Layouts con Flexbox y Grid",
    objective: "decidir cuánto crece o encoge cada elemento con `flex` y arreglar el desborde típico con `min-width: 0`.",
    blocks: [
      {
        type: "p",
        text: "En la barra de una tienda tienes el logo, un buscador y el carrito. El logo y el carrito deben medir lo justo, y el buscador tiene que estirarse para ocupar todo lo demás. Si el teléfono es angosto, el buscador debe achicarse antes que el logo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en amigos que comparten una pizza. Cada uno empieza con su porción base. Si sobran porciones, se reparten según cuánto hambre tiene cada uno. Si faltan, alguien cede. Flexbox hace lo mismo con el espacio de la fila.",
      },
      { type: "h2", text: "Las tres partes de flex" },
      {
        type: "list",
        items: [
          "`flex-basis`: el tamaño de partida del ítem.",
          "`flex-grow`: qué parte del espacio sobrante recibe (0 = no crece).",
          "`flex-shrink`: cuánto cede cuando falta espacio (0 = no encoge).",
        ],
      },
      {
        type: "term",
        term: "flex",
        definition: "la propiedad abreviada que fija las tres a la vez, en ese orden: crecer, encoger y tamaño de partida. Por ejemplo, `flex: 1 1 0`.",
      },
      {
        type: "code",
        lang: "css",
        code: `.barra { display: flex; align-items: center; gap: 1rem; }

.logo    { flex: none; }  /* no crece ni encoge: mide lo justo */
.carrito { flex: none; }
.buscar  { flex: 1; }     /* se queda con todo el espacio que sobra */

/* Dos columnas: la principal recibe el doble que la lateral */
.principal { flex: 2; }
.lateral   { flex: 1; }`,
      },
      {
        type: "p",
        text: "`flex: 1` es la forma corta de «crece, encoge y parte de cero». Si dos ítems tienen `flex: 2` y `flex: 1`, el primero recibe el doble del espacio. `flex: none` fija el ítem a su tamaño natural.",
      },
      {
        type: "check",
        question: "En una fila hay tres botones con `flex: 1` cada uno. ¿Qué pasa?",
        options: [
          "Los tres miden lo mismo y entre todos ocupan el ancho completo.",
          "Solo el primero crece.",
          "Miden lo justo para su texto y el espacio libre queda a la derecha de la fila.",
        ],
        answer: 0,
        explanation: "Los tres parten de cero y reciben partes iguales del espacio. Es la forma típica de hacer una barra de pestañas con botones del mismo ancho.",
      },
      { type: "h2", text: "Separar grupos con margin auto" },
      {
        type: "p",
        text: "En un ítem flex, un margen `auto` se come todo el espacio libre en esa dirección. Con `margin-left: auto` en el carrito, el carrito se va a la derecha y todo lo anterior queda a la izquierda. Es la forma más simple de separar un grupo de otro.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los ítems flex no encogen por debajo del ancho de su contenido. Un texto largo sin espacios, como un correo o una dirección web, empuja el layout y aparece un scroll horizontal. La solución es `min-width: 0` en el ítem que debe poder encoger.",
      },
      {
        type: "term",
        term: "Desborde",
        definition: "cuando un contenido no entra en su caja y se sale de ella, por ejemplo un texto que pasa por encima del borde o una página más ancha que la pantalla.",
      },
      {
        type: "code",
        lang: "css",
        code: `.fila-pedido { display: flex; gap: 0.5rem; }

.fila-pedido .detalle {
  flex: 1;
  min-width: 0;            /* ahora puede encoger */
  overflow-wrap: anywhere; /* y el texto largo se corta */
}`,
      },
      {
        type: "try",
        prompt: "En el teléfono, el título largo de una pregunta dentro de una tarjeta flex se sale de la caja y obliga a hacer zoom. Sin ver el código, ¿qué dos cosas revisarías primero?",
        answer: "Primero, si el ítem que contiene el título tiene `min-width: 0`, porque sin eso no puede encoger por debajo de su contenido. Segundo, si el texto puede cortarse con `overflow-wrap: anywhere`, sobre todo si tiene palabras o enlaces muy largos.",
      },
      {
        type: "p",
        text: "Existe también la propiedad `order`, que cambia el orden visual de los ítems. Úsala con cuidado: el teclado y el lector de pantalla siguen el orden del HTML. Si el orden visual y el de foco no coinciden, la persona que navega con Tab salta de un lado a otro.",
      },
      {
        type: "check",
        question: "En el teléfono quieres que la foto del producto aparezca antes que el texto, pero en el HTML el texto va primero. ¿Qué es lo más correcto?",
        options: [
          "Usar `order: -1` en la foto y listo, porque el orden visual es lo único que importa.",
          "Cambiar el orden en el HTML si ese es el orden lógico de lectura.",
          "Ocultar el texto en el teléfono.",
        ],
        answer: 1,
        explanation: "Si el orden lógico es foto y después texto, el HTML debe reflejarlo. `order` sirve para ajustes visuales que no cambian el sentido; si lo cambia, el orden del foco queda desordenado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Flexbox brilla en una dimensión: una fila o una columna. Cuando necesitas filas y columnas a la vez, como en una galería de productos, la herramienta es Grid.",
      },
    ],
    keyTakeaways: [
      "`flex` combina crecer, encoger y tamaño de partida.",
      "`flex: 1` reparte el espacio en partes iguales; `flex: none` fija el tamaño natural.",
      "`margin-left: auto` empuja un ítem y separa grupos.",
      "Si un ítem flex se desborda, agrega `min-width: 0`; y no cambies el sentido con `order`.",
    ],
  },
  // ─────────────────────────────────────────── 14
  {
    slug: "html-css-grid-filas-y-columnas",
    title: "Grid: filas y columnas",
    summary: "Crea cuadrículas con display: grid, la unidad fr, repeat() y minmax(), incluida una galería que se adapta sola sin media queries.",
    skillId: "html-css",
    level: "intermedio",
    minutes: 8,
    module: "Layouts con Flexbox y Grid",
    objective: "crear una cuadrícula con `fr`, `repeat()` y `minmax()`, incluida una galería que se adapta sin media queries.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda muestra productos en tarjetas: cuatro por fila en la computadora, dos en una tablet, una en el teléfono. Y todas las tarjetas de una fila deben quedar alineadas, también en vertical. Con Flexbox se puede, pero cuesta. Grid lo resuelve con una línea.",
      },
      {
        type: "term",
        term: "Grid",
        definition: "un sistema de CSS para acomodar elementos en filas y columnas a la vez, como en una hoja de cálculo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una hoja de cálculo o en un tablero de ajedrez. Primero dibujas las filas y las columnas; después cada elemento cae en una celda. Con Flexbox el contenido empuja; con Grid la estructura manda.",
      },
      { type: "h2", text: "Definir las columnas" },
      {
        type: "code",
        lang: "css",
        code: `.layout {
  display: grid;
  grid-template-columns: 16rem 1fr; /* lateral fija y principal flexible */
  gap: 2rem;
}

.tres-iguales {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* igual a 1fr 1fr 1fr */
  gap: 1rem;
}`,
      },
      {
        type: "term",
        term: "fr",
        definition: "una unidad de Grid que significa «una fracción del espacio que sobra». `1fr 2fr` reparte en tres partes: una para la primera columna y dos para la segunda.",
      },
      {
        type: "p",
        text: "`grid-template-columns` dibuja las columnas, una medida por columna. `repeat(3, 1fr)` evita escribir lo mismo tres veces. Las filas se crean solas a medida que agregas elementos. `gap` separa filas y columnas a la vez.",
      },
      {
        type: "check",
        question: "Una cuadrícula tiene `grid-template-columns: 1fr 1fr` y le pones 5 tarjetas. ¿Cómo quedan?",
        options: [
          "Las 5 en una sola fila muy apretadas.",
          "Tres filas: dos, dos y una tarjeta.",
          "Solo se muestran las dos primeras.",
        ],
        answer: 1,
        explanation: "Definiste dos columnas, así que cada fila tiene dos celdas. Grid crea las filas que hagan falta: la última queda con una sola tarjeta.",
      },
      { type: "h2", text: "La galería que se adapta sola" },
      {
        type: "code",
        lang: "css",
        code: `.galeria {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  gap: 1rem;
}`,
        caption: "Una de las líneas más útiles de CSS: tantas columnas como entren.",
      },
      {
        type: "p",
        text: "Léela de adentro hacia afuera. `minmax(15rem, 1fr)` dice: cada columna mide al menos 15rem y, si sobra lugar, crece. `auto-fit` dice: pon tantas columnas como entren. Si la pantalla es ancha entran cuatro; si es angosta, una. Sin media queries.",
      },
      {
        type: "p",
        text: "¿Y el `min(100%, 15rem)`? Elige el menor de los dos valores. En una pantalla más angosta que 15rem, la columna mide el 100 % y no se sale. Es un seguro contra el scroll horizontal en teléfonos chicos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`1fr` no encoge por debajo del contenido más ancho de la columna. Un bloque de código o una tabla ancha pueden romper toda la cuadrícula. Si pasa, usa `minmax(0, 1fr)` en lugar de `1fr`: es el equivalente en Grid del `min-width: 0` de Flexbox.",
      },
      {
        type: "try",
        prompt: "Escribe la cuadrícula para un panel de control con tarjetas de estadísticas: cada tarjeta debe medir al menos 12rem y el espacio entre ellas debe ser 1.5rem.",
        answer: "`.panel { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); gap: 1.5rem; }`. Es el mismo patrón de la galería con otro mínimo: ese número es lo único que ajustas según el contenido.",
      },
      {
        type: "check",
        question: "La lateral de tu `.layout` debe medir siempre 16rem y la principal todo lo demás. ¿Qué escribes?",
        options: [
          "`grid-template-columns: 16rem 1fr;`",
          "`grid-template-columns: 1fr 1fr;`",
          "`grid-template-columns: 16rem 100%;`",
        ],
        answer: 0,
        explanation: "La medida fija va primero y `1fr` toma lo que sobra. Con `100%` la principal sería tan ancha como todo el contenedor y se desbordaría, porque además hay que sumar la lateral y el `gap`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya creas cuadrículas. En la próxima lección vas a dibujar el esqueleto de una página entera con nombres, alinear tarjetas con subgrid y decidir cuándo conviene Grid y cuándo Flexbox.",
      },
    ],
    keyTakeaways: [
      "Grid acomoda en filas y columnas a la vez; primero defines la estructura.",
      "`fr` reparte el espacio que sobra y `repeat()` evita repetir medidas.",
      "`repeat(auto-fit, minmax(min(100%, 15rem), 1fr))` crea una galería que se adapta sola.",
      "Si una columna se desborda, usa `minmax(0, 1fr)` en lugar de `1fr`.",
    ],
  },
  // ─────────────────────────────────────────── 15
  {
    slug: "html-css-grid-areas-y-cuando-usarlo",
    title: "Grid: áreas con nombre y cuándo elegirlo",
    summary: "Dibuja el esqueleto de una página con grid-template-areas, alinea tarjetas con subgrid y elige con criterio entre Grid y Flexbox.",
    skillId: "html-css",
    level: "intermedio",
    minutes: 8,
    module: "Layouts con Flexbox y Grid",
    objective: "dibujar el esqueleto de una página con `grid-template-areas`, alinear tarjetas con subgrid y elegir entre Grid y Flexbox.",
    blocks: [
      {
        type: "p",
        text: "Te piden la estructura de un panel: cabecera arriba, menú a la izquierda, contenido en el centro y pie abajo. Mañana quizás pidan el menú a la derecha. Quieres que ese cambio sea mover una palabra, no reescribir el CSS.",
      },
      { type: "h2", text: "Dibujar el layout con texto" },
      {
        type: "code",
        lang: "css",
        code: `.pagina {
  display: grid;
  grid-template-columns: 14rem 1fr;
  grid-template-areas:
    "cabecera cabecera"
    "menu     contenido"
    "pie      pie";
  gap: 1rem;
}
.pagina > header { grid-area: cabecera; }
.pagina > nav    { grid-area: menu; }
.pagina > main   { grid-area: contenido; }
.pagina > footer { grid-area: pie; }`,
      },
      {
        type: "term",
        term: "Área de grid",
        definition: "una zona con nombre dentro de la cuadrícula, que puede abarcar varias celdas. Cada elemento se ubica en un área con `grid-area`.",
      },
      {
        type: "p",
        text: "Cada texto entre comillas es una fila y cada palabra, una celda. Si repites un nombre, el área se extiende: «cabecera cabecera» ocupa las dos columnas. Para pasar el menú a la derecha, cambias el dibujo a «contenido menu» y ajustas las columnas. Nada más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el plano de un departamento dibujado con palabras: «cocina cocina / baño living». Mueves los nombres en el plano y los muebles van solos a su nuevo lugar.",
      },
      {
        type: "check",
        question: "Con el layout de arriba, quieres que el pie ocupe solo la columna del contenido y deje vacía la del menú. ¿Cómo queda la última fila?",
        options: [
          "`\"pie pie\"`",
          "`\". pie\"`",
          "`\"menu pie\"`",
        ],
        answer: 1,
        explanation: "Un punto representa una celda vacía. Con `\"menu pie\"` el área del menú se extendería hacia abajo, que no es lo que pediste.",
      },
      { type: "h2", text: "Ubicar por líneas" },
      {
        type: "p",
        text: "Las columnas están separadas por líneas numeradas desde 1, y desde -1 contando desde el final. `grid-column: 1 / -1` hace que un elemento ocupe todo el ancho, por ejemplo un banner en medio de la galería. `grid-column: span 2` lo estira dos columnas desde donde caiga.",
      },
      { type: "h2", text: "Subgrid: tarjetas alineadas por dentro" },
      {
        type: "p",
        text: "Tres tarjetas en fila, cada una con título, texto y botón. Los títulos tienen largos distintos, así que los botones quedan a distintas alturas. Con subgrid, cada tarjeta usa las filas de la cuadrícula padre y todas comparten la misma altura de título, texto y botón.",
      },
      {
        type: "code",
        lang: "css",
        code: `.planes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}
.plan {
  display: grid;
  grid-row: span 3;               /* título, texto y botón */
  grid-template-rows: subgrid;    /* usa las filas del padre */
}`,
      },
      {
        type: "term",
        term: "Subgrid",
        definition: "un valor que hace que una cuadrícula interna use las filas o columnas de su cuadrícula padre, para alinear contenido entre elementos hermanos.",
      },
      { type: "h2", text: "¿Grid o Flexbox?" },
      {
        type: "compare",
        caption: "Una guía práctica para elegir",
        columns: ["Flexbox", "Grid"],
        rows: [
          { label: "Dimensiones", values: ["Una: fila o columna", "Dos: filas y columnas"] },
          { label: "Quién manda", values: ["El contenido: cada ítem mide lo que necesita", "La estructura: defines las pistas primero"] },
          { label: "Casos típicos", values: ["Barras, botones con icono, filtros", "Galerías, esqueleto de página, paneles"] },
        ],
      },
      {
        type: "p",
        text: "No compiten: se combinan. Lo habitual es Grid para el esqueleto y la galería, y Flexbox dentro de cada tarjeta o en la barra de navegación.",
      },
      {
        type: "try",
        prompt: "Piensa en una app de música: barra de reproducción abajo, lista de canciones, carátulas de álbumes y botones de reproducir y pausar. ¿Qué usarías para cada parte?",
        answer: "Grid para el esqueleto de la pantalla (con áreas) y para las carátulas (galería). Flexbox para la barra de reproducción, alineando botones en una fila, y para cada fila de la lista de canciones. No hay una única respuesta; lo importante es pensar si es una o dos dimensiones.",
      },
      {
        type: "check",
        question: "Tienes un botón con un icono a la izquierda y el texto a la derecha, centrados en altura. ¿Qué conviene?",
        options: [
          "Grid con áreas para el icono y el texto",
          "Flexbox con `align-items: center` y `gap`",
          "Subgrid, para alinear con la fila de botones",
        ],
        answer: 1,
        explanation: "Es una sola fila de dos elementos que miden lo que necesitan: el caso clásico de Flexbox. Grid funcionaría, pero es más de lo necesario.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus layouts ya funcionan en una pantalla. Ahora toca que funcionen en todas: del teléfono más angosto al monitor más ancho. Es el módulo de responsive.",
      },
    ],
    keyTakeaways: [
      "`grid-template-areas` dibuja el layout con nombres; cambiar el diseño es mover palabras.",
      "`grid-column: 1 / -1` ocupa todo el ancho; `span 2` estira dos columnas.",
      "Subgrid alinea el contenido interno de tarjetas hermanas.",
      "Grid para estructuras en dos dimensiones, Flexbox para una; se combinan.",
    ],
  },
  // ─────────────────────────────────────────── 16
  {
    slug: "html-css-responsive-mobile-first",
    title: "Responsive: mobile first y unidades relativas",
    summary: "Escribe estilos para el teléfono primero, agrega media queries en rem para pantallas grandes y usa clamp() para textos fluidos que respetan el zoom.",
    skillId: "html-css",
    level: "intermedio",
    minutes: 9,
    module: "Todas las pantallas",
    objective: "escribir estilos para móvil primero, agregar media queries en `rem` y usar `clamp()` para textos fluidos.",
    blocks: [
      {
        type: "p",
        text: "La mayoría de la gente entra a tu sitio desde el teléfono. Pero lo diseñaste en una computadora y en el teléfono todo se ve apretado: las columnas no entran, el texto es diminuto y aparece un scroll horizontal. Hay que pensar al revés.",
      },
      {
        type: "term",
        term: "Diseño responsive",
        definition: "un diseño que se adapta al tamaño de la pantalla, en lugar de hacer una versión distinta del sitio para cada dispositivo.",
      },
      { type: "h2", text: "Mobile first: empezar por lo angosto" },
      {
        type: "p",
        text: "**Mobile first** significa escribir primero los estilos para la pantalla más angosta, que suelen ser los más simples: una columna. Después agregas reglas para pantallas más anchas con media queries de `min-width`. Así el CSS base es corto y te obliga a decidir qué es lo importante.",
      },
      {
        type: "term",
        term: "Media query",
        definition: "un bloque de CSS que solo se aplica si se cumple una condición sobre la pantalla, por ejemplo «si mide al menos 48rem de ancho».",
      },
      {
        type: "code",
        lang: "css",
        code: `/* Base: teléfono, una columna */
.layout {
  display: grid;
  gap: 1rem;
}

/* Desde 48rem de ancho: dos columnas */
@media (min-width: 48rem) {
  .layout {
    grid-template-columns: 1fr 18rem;
  }
}`,
      },
      {
        type: "check",
        question: "Con mobile first, ¿qué tipo de media query escribes casi siempre?",
        options: [
          "`max-width`, para ir achicando el diseño de escritorio en pantallas chicas.",
          "`min-width`, para agregar complejidad cuando hay más espacio.",
          "Una para cada modelo de teléfono.",
        ],
        answer: 1,
        explanation: "Partes de lo simple y agregas cuando hay lugar: `min-width`. Escribir para cada modelo de teléfono es imposible de mantener: hay cientos de tamaños.",
      },
      {
        type: "p",
        text: "¿Dónde pones los cortes? Donde **tu contenido** se rompe, no donde dice la lista de un modelo de teléfono. Achica la ventana despacio y, cuando algo se ve mal, ahí va un punto de corte. Y recuerda que nada de esto funciona sin la etiqueta `meta` del viewport.",
      },
      { type: "h2", text: "Unidades relativas" },
      {
        type: "compare",
        caption: "Las unidades que más vas a usar",
        columns: ["Ejemplo", "Es relativa a…"],
        rows: [
          { label: "`rem`", values: ["1rem", "el tamaño de letra que eligió la persona (casi siempre 16px)"] },
          { label: "`em`", values: ["1em", "el tamaño de letra del propio elemento"] },
          { label: "`%`", values: ["50%", "el tamaño del contenedor"] },
          { label: "`vw` y `dvh`", values: ["100dvh", "el ancho o el alto visible de la pantalla"] },
        ],
      },
      {
        type: "p",
        text: "Usa `rem` para tamaños de letra, espacios y puntos de corte: si alguien agranda la letra del navegador porque ve poco, todo tu diseño acompaña. `dvh` mide el alto realmente visible en el teléfono, sin contar la barra del navegador que aparece y desaparece.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Medir en píxeles es como dar indicaciones en «pasos de un adulto»: a un niño no le sirven. Medir en `rem` es decir «tantos pasos tuyos»: cada persona llega igual, con su propio paso.",
      },
      { type: "h2", text: "Textos fluidos con clamp()" },
      {
        type: "code",
        lang: "css",
        code: `h1 {
  /* mínimo 1.75rem, ideal crece con la pantalla, máximo 3rem */
  font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3rem);
}`,
      },
      {
        type: "p",
        text: "`clamp(mínimo, ideal, máximo)` elige el valor ideal, pero nunca baja del mínimo ni pasa del máximo. Así el título crece suave con la pantalla, sin saltos. El valor ideal mezcla `rem` y `vw` a propósito, por la razón que explica el aviso de abajo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No uses solo `vw` para el tamaño de letra, como `font-size: 4vw`. El texto no crece cuando la persona hace zoom, y eso incumple WCAG. Combínalo siempre con `rem` dentro de `clamp()`.",
      },
      {
        type: "try",
        prompt: "Abre tu página en las DevTools con el modo dispositivo, ponla en 320 píxeles de ancho y luego haz zoom al 200 %. ¿Aparece scroll horizontal? ¿Se corta algo?",
        answer: "WCAG pide que el contenido funcione a 320 píxeles de ancho sin scroll horizontal. Si aparece, los sospechosos de siempre son anchos fijos en píxeles, ítems flex sin `min-width: 0`, columnas `1fr` con contenido ancho e imágenes sin `max-width: 100%`.",
      },
      {
        type: "check",
        question: "Un compañero escribió `@media (min-width: 768px)`. ¿Qué cambio propones?",
        options: [
          "Ninguno: los píxeles son más precisos y se ven igual en todas las pantallas.",
          "Expresarlo en `rem`, como `48rem`, para que respete el tamaño de letra que eligió la persona.",
          "Cambiarlo por `max-width: 768px`, que es como se escriben las consultas en mobile first.",
        ],
        answer: 1,
        explanation: "Con `rem`, si alguien agranda la letra, el diseño pasa antes a la versión de una columna, que es justo lo que necesita. Con píxeles, el texto grande quedaría apretado en dos columnas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto puedes hacer la práctica: un catálogo con barra, galería y layout responsive. Después vas a resolver otro problema del teléfono: imágenes enormes que gastan datos y hacen saltar la página.",
      },
    ],
    keyTakeaways: [
      "Mobile first: estilos base para lo angosto y media queries de `min-width` para agregar.",
      "Pon los puntos de corte donde tu contenido se rompe y exprésalos en `rem`.",
      "Usa `rem` para letras y espacios; `dvh` para el alto visible en el teléfono.",
      "`clamp()` crea textos fluidos; nunca uses solo `vw` para el tamaño de letra.",
    ],
    practice: ["html-css-layout-flexbox-y-grid"],
  },
];

export default lessons;
