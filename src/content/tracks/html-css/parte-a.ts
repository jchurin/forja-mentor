import type { Lesson } from "../../types";

/** HTML y CSS desde cero: lecciones 1–8 (HTML, formularios y accesibilidad). Ver docs/curriculum/html-css.md. */
const lessons: Lesson[] = [
  // ─────────────────────────────────────────── 1
  {
    slug: "html-css-que-es-html",
    title: "Qué es HTML (y qué hace CSS)",
    summary: "Entiende qué hacen HTML, CSS y el navegador con un ejemplo concreto, y aprende a leer una etiqueta con sus atributos.",
    skillId: "html-css",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos con HTML",
    objective: "explicar qué hacen HTML, CSS y el navegador, y leer una etiqueta con sus atributos.",
    blocks: [
      {
        type: "p",
        text: "Abres la página de una tienda online y ves un título, fotos de zapatillas, precios y un botón «Agregar al carrito». Todo eso llegó a tu teléfono como un archivo de texto. ¿Cómo sabe el navegador que una parte es un título y otra un botón?",
      },
      {
        type: "p",
        text: "La respuesta es que alguien lo escribió en un idioma que el navegador entiende. Ese idioma se llama HTML. Y para que el título sea grande y el botón sea verde, se usa otro idioma: CSS.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una casa. HTML son las paredes, las puertas y las ventanas: dice qué es cada cosa. CSS es la pintura, los muebles y la decoración: dice cómo se ve. El navegador es quien construye la casa siguiendo los dos planos. Si quitas el CSS la casa sigue en pie, solo que sin pintar.",
      },
      {
        type: "term",
        term: "Navegador",
        definition: "el programa con el que abres páginas web, como Chrome, Firefox, Safari o Edge. Lee el HTML y el CSS y los convierte en lo que ves en pantalla.",
      },
      { type: "h2", text: "HTML: marcar qué es cada cosa" },
      {
        type: "p",
        text: "HTML funciona con **etiquetas**: palabras entre los signos `<` y `>` que envuelven un contenido. La etiqueta de apertura dice dónde empieza y la de cierre, con una barra, dónde termina. Lo que queda entre las dos es el contenido.",
      },
      {
        type: "term",
        term: "Elemento",
        definition: "la etiqueta de apertura, su contenido y la etiqueta de cierre, todo junto. Por ejemplo, un párrafo completo con su texto.",
      },
      {
        type: "code",
        lang: "html",
        code: `<h1>Zapatillas de trail</h1>
<p>Suela con tacos para barro y piedras.</p>
<a href="/carrito">Ver carrito</a>
<img src="zapatilla.jpg" alt="Zapatilla azul con suela de tacos">`,
        caption: "Cuatro elementos: un título, un párrafo, un enlace y una imagen.",
      },
      {
        type: "p",
        text: "`h1` marca el título principal. `p` marca un párrafo. `a` marca un enlace, y `img` una imagen. Fíjate que `img` no tiene etiqueta de cierre: no envuelve texto, así que se cierra sola.",
      },
      {
        type: "term",
        term: "Atributo",
        definition: "un dato extra que se escribe dentro de la etiqueta de apertura con la forma `nombre=\"valor\"`. Por ejemplo, `href` dice a dónde lleva un enlace.",
      },
      {
        type: "check",
        question: "En `<a href=\"/ofertas\">Ver ofertas</a>`, ¿qué verá la persona en pantalla y qué pasa al tocarlo?",
        options: [
          "Verá «/ofertas» y al tocarlo no pasa nada.",
          "Verá «Ver ofertas» y al tocarlo va a la página /ofertas.",
          "Verá «a href» como texto y al tocarlo se recarga la página.",
        ],
        answer: 1,
        explanation: "El contenido del elemento, «Ver ofertas», es lo que se muestra. El atributo `href` no se ve: es el destino al que lleva el enlace.",
      },
      { type: "h2", text: "CSS: decidir cómo se ve" },
      {
        type: "p",
        text: "Sin CSS, el navegador muestra todo con un estilo básico: letra negra, fondo blanco, títulos en negrita. Con CSS escribes reglas como «los títulos van en azul» o «los botones tienen bordes redondeados». Lo verás en detalle en el módulo de CSS.",
      },
      {
        type: "diagram",
        caption: "El servidor envía archivos de texto; el navegador los combina y dibuja la página.",
        layout: "flow",
        nodes: [
          { label: "Archivo HTML", sub: "qué es cada cosa" },
          { label: "Archivo CSS", sub: "cómo se ve" },
          { label: "Navegador", sub: "los combina", highlight: true },
          { label: "Página en pantalla" },
        ],
      },
      {
        type: "try",
        prompt: "Abre cualquier página web en una computadora, haz clic derecho sobre un título y elige «Inspeccionar». ¿Qué ves en el panel que se abre?",
        answer: "Ves las herramientas para desarrolladores (DevTools). A la izquierda aparece el HTML de la página, con el elemento del título resaltado. A la derecha, las reglas de CSS que le dan su aspecto. Vas a usar este panel durante toda la ruta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: elegir una etiqueta por cómo se ve, por ejemplo usar `h1` solo porque la letra es grande. La etiqueta dice qué es el contenido; el tamaño se decide con CSS.",
      },
      {
        type: "check",
        question: "Quieres que un texto importante se vea en rojo. ¿Qué parte le toca a cada idioma?",
        options: [
          "HTML marca el texto como importante y CSS lo pinta de rojo.",
          "HTML lo pinta de rojo y CSS lo marca como importante.",
          "Todo se hace con HTML: CSS solo sirve para animaciones.",
        ],
        answer: 0,
        explanation: "HTML describe el significado (es importante) y CSS describe la apariencia (rojo). Separarlos permite cambiar el diseño sin tocar el contenido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes leer elementos sueltos. Pero una página real necesita algunas líneas obligatorias para que el navegador la entienda bien, sobre todo en un teléfono. En la próxima lección vas a escribir ese esqueleto desde cero.",
      },
    ],
    keyTakeaways: [
      "HTML dice qué es cada parte del contenido; CSS dice cómo se ve.",
      "Un elemento es la etiqueta de apertura, su contenido y la etiqueta de cierre.",
      "Los atributos agregan datos a una etiqueta, como el destino de un enlace.",
      "Elige la etiqueta por su significado, nunca por su tamaño o color.",
    ],
  },
  // ─────────────────────────────────────────── 2
  {
    slug: "html-css-el-documento-html-minimo",
    title: "El documento HTML mínimo",
    summary: "Escribe el esqueleto de una página desde cero: doctype, idioma, codificación, viewport para móviles y un título que se vea bien en buscadores.",
    skillId: "html-css",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos con HTML",
    objective: "escribir desde cero el esqueleto de una página y explicar para qué sirve cada línea del `head`.",
    blocks: [
      {
        type: "p",
        text: "Haces tu primera página, la abres en el teléfono y todo se ve diminuto, como una página de computadora achicada. Además, las tildes aparecen como símbolos raros: «Canci�n». No es un error de tu texto: faltan unas pocas líneas que el navegador espera encontrar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un sobre de correo. Por fuera lleva datos para el cartero: destinatario, remitente, sellos. Por dentro va la carta. En HTML, el `head` es el exterior del sobre (datos para el navegador y los buscadores) y el `body` es la carta: lo que la persona ve.",
      },
      { type: "h2", text: "El esqueleto completo" },
      {
        type: "code",
        lang: "html",
        code: `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Turnos online · Peluquería Rulos</title>
    <link rel="stylesheet" href="estilos.css">
  </head>
  <body>
    <h1>Reserva tu turno</h1>
  </body>
</html>`,
        caption: "La plantilla que vas a copiar en cada página nueva.",
      },
      {
        type: "list",
        items: [
          "`<!doctype html>` le dice al navegador que use las reglas modernas de HTML.",
          "`lang=\"es\"` indica el idioma: los lectores de pantalla pronuncian según él y los buscadores lo usan para clasificar.",
          "`charset=\"utf-8\"` permite tildes, eñes y emojis sin símbolos raros.",
          "El `viewport` hace que en el teléfono la página use el ancho real de la pantalla.",
        ],
      },
      {
        type: "term",
        term: "Viewport",
        definition: "la parte de la pantalla donde se muestra la página. En un teléfono es angosta; en un monitor, ancha.",
      },
      {
        type: "p",
        text: "El `title` es el texto que aparece en la pestaña del navegador, en los favoritos y como título azul en los resultados de Google. Por eso debe ser único y describir esa página concreta. Y `link` conecta la hoja de estilos, que escribirás en el módulo de CSS.",
      },
      {
        type: "check",
        question: "Tu página se ve bien en la computadora, pero en el teléfono aparece minúscula y hay que hacer zoom para leer. ¿Qué falta casi seguro?",
        options: [
          "El `doctype` al principio del archivo.",
          "La etiqueta `meta` del viewport.",
          "El atributo `lang` en `html`.",
        ],
        answer: 1,
        explanation: "Sin el viewport, los teléfonos simulan una pantalla de computadora y achican todo. `doctype` y `lang` son importantes, pero no controlan el ancho.",
      },
      { type: "h2", text: "Elementos dentro de elementos" },
      {
        type: "p",
        text: "Fíjate que `head` y `body` están dentro de `html`, y `title` dentro de `head`. HTML es un árbol: cada elemento puede contener otros. El que contiene es el **padre** y los de adentro, sus **hijos**. Las sangrías del código ayudan a ver ese árbol.",
      },
      {
        type: "diagram",
        caption: "El documento es un árbol: html contiene head y body, y cada uno contiene sus propios elementos.",
        layout: "nested",
        root: {
          label: "html",
          sub: "lang=\"es\"",
          children: [
            { label: "head", sub: "datos para el navegador", children: [{ label: "meta" }, { label: "title" }, { label: "link" }] },
            { label: "body", sub: "lo que se ve", highlight: true, children: [{ label: "h1" }] },
          ],
        },
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las etiquetas se cierran en orden inverso al que se abrieron. `<p><strong>Hola</p></strong>` está mal: primero se cierra `strong`, que fue el último en abrirse. El navegador intenta adivinar y a veces arma un árbol distinto del que querías.",
      },
      {
        type: "try",
        prompt: "Escribe el `title` para la página de detalle de un producto, «Mochila urbana 20 L», de una tienda llamada Andes. Piensa qué vería alguien en una pestaña o en Google.",
        answer: "Por ejemplo: «Mochila urbana 20 L · Andes». Primero lo más específico (el producto) y después la marca. Un título como «Inicio» o «Producto» no ayuda: no distingue la página entre muchas pestañas ni en los resultados de búsqueda.",
      },
      {
        type: "check",
        question: "Un compañero puso `<title>Página</title>` en todas las páginas del sitio. ¿Cuál es el problema real?",
        options: [
          "Ninguno: el título solo lo ve el navegador por dentro y no aparece en ningún lado.",
          "Las pestañas y los resultados de búsqueda no permiten distinguir una página de otra.",
          "La página no carga porque el título es muy corto y el navegador lo rechaza.",
        ],
        answer: 1,
        explanation: "El título se muestra en pestañas, favoritos y buscadores. Si todas dicen «Página», la persona no sabe dónde está y Google no entiende de qué trata cada una.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tienes el sobre listo. Ahora toca organizar la carta: el `body`. En la próxima lección vas a dividirlo en regiones con significado, como la cabecera, la navegación y el contenido principal.",
      },
    ],
    keyTakeaways: [
      "Toda página empieza con `<!doctype html>` y un `html` con `lang`.",
      "En el `head` van `charset`, el viewport, el `title` y los enlaces a hojas de estilo.",
      "Lo que la persona ve va en el `body`.",
      "HTML es un árbol: los elementos se anidan y se cierran en orden inverso.",
    ],
  },
  // ─────────────────────────────────────────── 3
  {
    slug: "html-css-landmarks-y-encabezados",
    title: "Estructura con significado: regiones y encabezados",
    summary: "Divide una página en regiones semánticas (header, nav, main, footer) y ordena los encabezados para que se pueda recorrer sin verla.",
    skillId: "html-css",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos con HTML",
    objective: "dividir una página en regiones semánticas y ordenar sus encabezados sin saltar niveles.",
    blocks: [
      {
        type: "p",
        text: "Imagina que no puedes ver la pantalla y usas un programa que te lee la página en voz alta. Entras a un diario digital. Si todo es una sopa de cajas iguales, tienes que escuchar el menú completo cada vez antes de llegar a la noticia. Si la página está bien marcada, saltas directo al contenido.",
      },
      {
        type: "term",
        term: "Lector de pantalla",
        definition: "un programa que lee en voz alta lo que hay en la pantalla y permite moverse con el teclado. Lo usan, por ejemplo, personas ciegas. Ejemplos: NVDA en Windows y VoiceOver en Mac y iPhone.",
      },
      {
        type: "term",
        term: "HTML semántico",
        definition: "usar cada etiqueta según lo que significa el contenido (una navegación, un artículo, un título) y no solo como una caja para dar estilo.",
      },
      { type: "h2", text: "Las regiones de una página" },
      {
        type: "p",
        text: "Casi todas las páginas tienen las mismas partes: una cabecera con el logo, un menú, el contenido principal, a veces una columna lateral y un pie. HTML tiene una etiqueta para cada una. Los lectores de pantalla las reconocen como **regiones** y permiten saltar entre ellas.",
      },
      {
        type: "code",
        lang: "html",
        code: `<body>
  <header>
    <a href="/">Diario Sur</a>
    <nav aria-label="Secciones">…</nav>
  </header>
  <main>
    <article>
      <h1>Llega la temporada de lluvias</h1>
      <p>…</p>
    </article>
    <aside>Noticias relacionadas…</aside>
  </main>
  <footer>© 2026 Diario Sur</footer>
</body>`,
      },
      {
        type: "list",
        items: [
          "`header`: la cabecera del sitio. `nav`: un bloque de enlaces de navegación.",
          "`main`: el contenido principal. Va **uno solo** por página.",
          "`article`: algo que tendría sentido solo, como una noticia o una tarjeta de producto.",
          "`aside`: contenido complementario. `footer`: el pie.",
        ],
      },
      {
        type: "p",
        text: "¿Y `div`? Sigue siendo útil: es una caja sin significado, ideal cuando solo necesitas agrupar cosas para darles estilo. No todo tiene que ser semántico; lo que sí tiene un significado claro debe expresarlo. `section` agrupa un tema dentro de la página y casi siempre lleva su propio encabezado.",
      },
      {
        type: "check",
        question: "Una página de tienda tiene el logo arriba, un menú, la ficha de un producto y enlaces a «Productos similares» al costado. ¿Qué etiqueta va para «Productos similares»?",
        options: [
          "`main`, porque está dentro del contenido principal de la página.",
          "`aside`, porque complementa al contenido principal.",
          "`nav`, porque tiene enlaces.",
          "`footer`, porque es secundario.",
        ],
        answer: 1,
        explanation: "`aside` es para contenido relacionado pero no central. `nav` se reserva para la navegación principal del sitio; si cada grupo de enlaces fuera un `nav`, saltar entre regiones dejaría de servir.",
      },
      { type: "h2", text: "Los encabezados son el índice" },
      {
        type: "callout",
        tone: "analogy",
        text: "Los encabezados `h1` a `h6` funcionan como el índice de un libro: capítulos, secciones y subsecciones. Muchas personas con lector de pantalla recorren la página saltando de encabezado en encabezado, igual que tú hojeas un libro mirando los títulos.",
      },
      {
        type: "list",
        items: [
          "Un solo `h1` por página, que diga de qué trata.",
          "No saltes niveles: después de un `h2` viene un `h3`, nunca un `h4`.",
          "Puedes volver a subir: después de un `h3` puede venir otro `h2`.",
          "El tamaño se controla con CSS; elige el nivel por su lugar en el índice.",
        ],
      },
      {
        type: "try",
        prompt: "Ordena estos encabezados de la página de una receta: «Ingredientes», «Empanadas salteñas», «Preparación», «Para el relleno», «Para la masa». ¿Qué nivel lleva cada uno?",
        answer: "`h1` Empanadas salteñas. `h2` Ingredientes, con dos `h3`: Para la masa y Para el relleno. `h2` Preparación. El título de la página es el único `h1`, y cada subsección baja un nivel.",
      },
      {
        type: "check",
        question: "La diseñadora quiere que el subtítulo «Envíos» se vea chico. Tu compañero usa `h5` directo después del `h1`. ¿Qué haces?",
        options: [
          "Lo dejas: `h5` se ve más chico, que es lo que pidió.",
          "Usas `h2`, que es su nivel en el índice, y lo achicas con CSS.",
          "Usas un `p` en negrita para no tener problemas con los niveles de títulos.",
        ],
        answer: 1,
        explanation: "Saltar de `h1` a `h5` rompe el índice: el lector de pantalla anuncia un nivel que no existe. Un `p` en negrita no aparece como encabezado. Lo correcto es el nivel lógico y el tamaño con CSS.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Los buscadores también leen esta estructura. Una página con regiones y encabezados claros les ayuda a entender qué es lo importante. Lo bueno para la accesibilidad suele ser bueno para el SEO.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes el mapa de la página. Falta lo que la persona toca: enlaces y botones. Es el error más común de HTML y, a la vez, el más fácil de evitar.",
      },
    ],
    keyTakeaways: [
      "HTML semántico usa cada etiqueta según el significado del contenido.",
      "`header`, `nav`, `main`, `aside` y `footer` crean regiones por las que se puede saltar.",
      "Un solo `main` y un solo `h1` por página.",
      "Los encabezados forman un índice: no saltes niveles y controla el tamaño con CSS.",
    ],
  },
  // ─────────────────────────────────────────── 4
  {
    slug: "html-css-enlaces-botones-y-controles-nativos",
    title: "Enlaces, botones y controles nativos",
    summary: "Elige entre enlace y botón, y usa details, dialog y popover del propio HTML en lugar de reinventarlos con div y JavaScript.",
    skillId: "html-css",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos con HTML",
    objective: "elegir entre enlace y botón, y usar `details`, `dialog` y `popover` en lugar de reinventarlos con `div`.",
    blocks: [
      {
        type: "p",
        text: "En una app de delivery, el botón «Pedir» funciona con el mouse. Pero una persona que usa solo el teclado aprieta Tab y el foco nunca llega a él. Alguien lo hizo con un `div` y un poco de JavaScript. Se ve igual que un botón, pero no lo es.",
      },
      {
        type: "term",
        term: "Foco",
        definition: "el elemento que en este momento recibe lo que escribes o las teclas que aprietas. Con la tecla Tab el foco salta de un elemento interactivo al siguiente.",
      },
      { type: "h2", text: "Enlace o botón: la regla de oro" },
      {
        type: "compare",
        caption: "La pregunta clave: ¿te lleva a otro lugar o hace algo aquí?",
        columns: ["Enlace `a href`", "Botón `button`"],
        rows: [
          { label: "Para qué", values: ["Ir a otra página o a otra parte de esta", "Hacer una acción: enviar, abrir, agregar"] },
          { label: "Se activa con", values: ["Enter", "Enter y Espacio"] },
          { label: "Ejemplos", values: ["«Ver detalle», «Mis pedidos»", "«Agregar al carrito», «Cerrar»"] },
        ],
      },
      {
        type: "p",
        text: "Los dos ya vienen preparados: reciben foco con Tab, responden al teclado y el lector de pantalla los anuncia como «enlace» o «botón». Un `div` con un evento de clic no trae nada de eso. Tendrías que programarlo todo y casi siempre queda algo afuera.",
      },
      {
        type: "code",
        lang: "html",
        code: `<!-- Mal: no recibe foco ni responde al teclado -->
<div class="boton" onclick="agregar()">Agregar</div>

<!-- Bien: acción en la misma página -->
<button type="button">Agregar al carrito</button>

<!-- Bien: navegación a otra página -->
<a href="/pedidos">Mis pedidos</a>

<!-- Botón con solo un icono: necesita un nombre -->
<button type="button" aria-label="Cerrar">✕</button>`,
      },
      {
        type: "p",
        text: "El último caso es frecuente: un botón que solo muestra un icono. El lector de pantalla no sabe qué decir, así que `aria-label` le da un nombre. Y `type=\"button\"` evita una sorpresa: dentro de un formulario, un `button` sin tipo envía el formulario.",
      },
      {
        type: "check",
        question: "En una tienda, la tarjeta de producto tiene «Ver detalle», que abre la página del producto, y un corazón que lo guarda en favoritos sin salir. ¿Qué usas para cada uno?",
        options: [
          "Dos `button`, porque los dos se tocan y ninguno necesita una dirección propia.",
          "Un `a href` para «Ver detalle» y un `button` con `aria-label` para el corazón.",
          "Dos `a href`, porque los dos son clicables.",
          "Un `div` con un evento de clic para el corazón, porque es solo un icono.",
        ],
        answer: 1,
        explanation: "«Ver detalle» lleva a otra página: es un enlace. El corazón hace una acción aquí: es un botón, y como no tiene texto necesita `aria-label`, por ejemplo «Guardar en favoritos».",
      },
      { type: "h2", text: "Controles que HTML ya trae hechos" },
      {
        type: "callout",
        tone: "analogy",
        text: "Usar estos elementos es como comprar una puerta con bisagras y cerradura en lugar de fabricarla con tablas. Puedes pintarla como quieras con CSS, pero ya abre, cierra y traba bien.",
      },
      {
        type: "list",
        items: [
          "`details` y `summary`: un bloque desplegable, ideal para preguntas frecuentes.",
          "`dialog`: una ventana modal que bloquea el resto de la página y se cierra con Escape.",
          "El atributo `popover`: un menú o aviso flotante que se cierra al tocar afuera o con Escape.",
        ],
      },
      {
        type: "code",
        lang: "html",
        code: `<details>
  <summary>¿Cuánto tarda el envío?</summary>
  <p>Entre 24 y 48 horas en la ciudad.</p>
</details>

<button popovertarget="menu-cuenta">Mi cuenta</button>
<div id="menu-cuenta" popover>
  <a href="/perfil">Perfil</a>
  <a href="/salir">Cerrar sesión</a>
</div>`,
      },
      {
        type: "p",
        text: "El botón abre el `popover` sin una línea de JavaScript: `popovertarget` apunta al `id` del elemento que debe mostrar. `details`, `dialog` y `popover` funcionan en todos los navegadores modernos. Para abrir un `dialog` como modal, lo más compatible hoy es una línea de JavaScript, que verás en la ruta de JavaScript.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No pongas un enlace o un botón dentro de otro. Una tarjeta entera envuelta en `a` con un `button` adentro confunde al navegador y al lector de pantalla: no se sabe qué hace un clic.",
      },
      {
        type: "try",
        prompt: "Abre una página que uses seguido, deja el mouse quieto y recórrela solo con Tab y Shift+Tab. ¿Llegas a todos los botones? ¿Ves dónde está el foco?",
        answer: "En muchas páginas vas a encontrar elementos a los que no llegas, o un foco invisible. Ambos son síntomas de controles hechos con `div` o de CSS que borró el contorno del foco. Lo arreglarás en la lección de accesibilidad.",
      },
      {
        type: "check",
        question: "Tienes que hacer una sección de preguntas frecuentes donde cada respuesta se abre al tocar la pregunta. ¿Qué es lo más simple y accesible?",
        options: [
          "Un `div` por pregunta con JavaScript que muestra y oculta la respuesta.",
          "Un `details` por pregunta, con la pregunta en `summary`.",
          "Un `h2` por pregunta y la respuesta siempre oculta con CSS.",
        ],
        answer: 1,
        explanation: "`details` ya se abre y se cierra con el teclado y el lector de pantalla anuncia si está expandido. Con el `div` tendrías que programar todo eso a mano.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con regiones, encabezados, enlaces y botones ya puedes convertir una «sopa de divs» en una página semántica: es la práctica de esta lección. Después vienen las imágenes, donde un atributo pequeño marca una gran diferencia.",
      },
    ],
    keyTakeaways: [
      "Si lleva a otro lugar, es un enlace `a href`; si hace algo aquí, es un `button`.",
      "Un `div` clicable no recibe foco ni responde al teclado.",
      "Un botón con solo un icono necesita `aria-label`.",
      "`details`, `dialog` y `popover` dan comportamientos comunes ya resueltos y accesibles.",
    ],
    practice: ["html-css-estructura-semantica"],
  },
  // ─────────────────────────────────────────── 5
  {
    slug: "html-css-imagenes-y-texto-alternativo",
    title: "Imágenes y texto alternativo",
    summary: "Escribe el alt correcto para cada imagen: informativa, decorativa o enlace, y usa figure y figcaption cuando la imagen lleva leyenda.",
    skillId: "html-css",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos con HTML",
    objective: "escribir el `alt` correcto para una imagen informativa, una decorativa y una que es enlace.",
    blocks: [
      {
        type: "p",
        text: "Estás en el autobús con mala señal y la tienda online no termina de cargar las fotos. Donde debería estar la zapatilla aparece un recuadro vacío. Algunas tiendas muestran ahí un texto como «Zapatilla de trail azul»; otras, «IMG_2041.jpg». ¿Cuál te sirve más?",
      },
      {
        type: "term",
        term: "Texto alternativo (alt)",
        definition: "el texto del atributo `alt` de una imagen. Lo lee el lector de pantalla, aparece si la imagen no carga y lo usan los buscadores para entenderla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa que le describes la página por teléfono a una amiga. No le dirías «hay una foto». Le dirías lo que la foto aporta: «es una zapatilla azul con suela de tacos». Ese es el `alt`.",
      },
      { type: "h2", text: "Tres casos, tres respuestas" },
      {
        type: "code",
        lang: "html",
        code: `<!-- Informativa: lo que aporta en este contexto -->
<img src="trail-azul.jpg" alt="Zapatilla de trail azul con suela de tacos">

<!-- Decorativa: alt vacío para que se ignore -->
<img src="ondas.svg" alt="">

<!-- Imagen que es enlace: describe el destino -->
<a href="/"><img src="logo.svg" alt="Andes, ir al inicio"></a>`,
      },
      {
        type: "list",
        items: [
          "**Informativa**: describe lo que importa en ese contexto, no cada detalle.",
          "**Decorativa**: `alt=\"\"`, vacío. El lector de pantalla la salta.",
          "**Enlace**: di a dónde lleva, porque esa es la información útil.",
        ],
      },
      {
        type: "p",
        text: "Si la imagen es un gráfico, el `alt` lleva la conclusión, no la forma: «Las ventas crecieron un tercio en marzo» sirve; «gráfico de barras» no. Y no empieces con «imagen de» o «foto de»: el lector de pantalla ya avisa que es una imagen.",
      },
      {
        type: "check",
        question: "En la ficha de un producto, ¿qué `alt` es mejor para la foto principal de una chaqueta?",
        options: [
          "`alt=\"foto\"`",
          "`alt=\"chaqueta-roja-final-2.jpg\"`",
          "`alt=\"Chaqueta impermeable roja con capucha\"`",
          "Sin atributo `alt`, porque el nombre ya está en el título.",
        ],
        answer: 2,
        explanation: "Describe lo que la imagen aporta. Sin `alt`, muchos lectores de pantalla leen el nombre del archivo, que es justo lo que querías evitar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No es lo mismo `alt=\"\"` que no poner `alt`. Vacío significa «es decorativa, ignórala». Sin el atributo, el lector de pantalla no sabe qué hacer y suele leer el nombre del archivo en voz alta.",
      },
      { type: "h2", text: "Imágenes con leyenda" },
      {
        type: "p",
        text: "A veces una imagen lleva un texto visible debajo, como en un diario: «Vista del cerro desde la ruta 9». Para eso existen `figure`, que agrupa la imagen y su leyenda, y `figcaption`, que es la leyenda. Así queda claro que ese texto pertenece a la imagen.",
      },
      {
        type: "code",
        lang: "html",
        code: `<figure>
  <img src="cerro.jpg" alt="Cerro de siete colores al atardecer">
  <figcaption>Purmamarca, Jujuy. Foto: Ana Ruiz.</figcaption>
</figure>`,
      },
      {
        type: "p",
        text: "El `alt` y la leyenda no deben repetir lo mismo. El `alt` reemplaza a la imagen para quien no la ve; la leyenda agrega datos para todos, como el lugar o la autora.",
      },
      {
        type: "try",
        prompt: "Una página de recetas tiene: el logo del sitio como enlace al inicio, una foto de la torta terminada, una línea decorativa entre secciones y un icono de reloj junto al texto «45 minutos». Escribe el `alt` de cada uno.",
        answer: "Logo: «Recetas de la abuela, ir al inicio». Torta: algo como «Torta de chocolate con fresas encima». Línea decorativa: `alt=\"\"`. Reloj: `alt=\"\"`, porque el texto «45 minutos» ya dice lo mismo; repetirlo solo agrega ruido.",
      },
      {
        type: "check",
        question: "Junto al precio aparece un icono de camión y el texto «Envío gratis». ¿Qué `alt` lleva el icono?",
        options: ["`alt=\"camión\"`", "`alt=\"Envío gratis\"`", "`alt=\"\"`"],
        answer: 2,
        explanation: "El texto al lado ya transmite la información. Si el icono también dijera «Envío gratis», el lector de pantalla lo leería dos veces. Si dijera «camión», agregaría algo sin sentido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Más adelante, en el módulo de pantallas, verás cómo servir cada imagen en el tamaño justo para no gastar datos. Ahora pasamos a la parte de HTML donde un producto gana o pierde clientes: los formularios.",
      },
    ],
    keyTakeaways: [
      "Toda `img` lleva `alt`: descriptivo si informa, vacío si decora.",
      "Si la imagen es un enlace, el `alt` describe el destino.",
      "No empieces con «imagen de» ni repitas el texto que ya está al lado.",
      "`figure` y `figcaption` asocian una imagen con su leyenda visible.",
    ],
  },
  // ─────────────────────────────────────────── 6
  {
    slug: "html-css-formularios-etiquetas-y-tipos",
    title: "Formularios: etiquetas y tipos de campo",
    summary: "Crea campos con su label, el type correcto para que el teléfono muestre el teclado adecuado y autocomplete para que el navegador los complete.",
    skillId: "html-css",
    level: "principiante",
    minutes: 7,
    module: "Formularios y accesibilidad",
    objective: "crear campos con su etiqueta, el `type` correcto y `autocomplete` para que el navegador los complete.",
    blocks: [
      {
        type: "p",
        text: "Te registras en una app de turnos desde el teléfono. Para escribir el correo te aparece el teclado sin la arroba. Para el teléfono, uno con letras. Y nada se autocompleta. Terminas abandonando. Casi todo eso se arregla con atributos de HTML.",
      },
      {
        type: "term",
        term: "Formulario",
        definition: "un conjunto de campos que la persona completa y envía, como un registro, un pago o un contacto. En HTML va dentro de la etiqueta `form`.",
      },
      { type: "h2", text: "Cada campo necesita su etiqueta" },
      {
        type: "p",
        text: "Un campo `input` solo es un rectángulo vacío. La etiqueta `label` dice qué hay que escribir. Se conectan con dos atributos: el `for` del `label` apunta al `id` del campo. Desde ese momento el lector de pantalla anuncia «Correo electrónico, campo de edición».",
      },
      {
        type: "code",
        lang: "html",
        code: `<form action="/registro" method="post">
  <label for="nombre">Nombre completo</label>
  <input id="nombre" name="nombre" autocomplete="name">

  <label for="email">Correo electrónico</label>
  <input id="email" name="email" type="email" autocomplete="email">

  <label for="tel">Teléfono</label>
  <input id="tel" name="tel" type="tel" autocomplete="tel">

  <button type="submit">Crear cuenta</button>
</form>`,
      },
      {
        type: "p",
        text: "`name` es el nombre con el que el dato viaja al servidor al enviar. `action` dice a qué dirección se envía y `method=\"post\"` lo manda sin mostrarlo en la barra de direcciones, que es lo correcto para datos personales.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El `placeholder` (el texto gris dentro del campo) no reemplaza al `label`. Desaparece cuando empiezas a escribir, suele tener poco contraste y muchos lectores de pantalla no lo anuncian como nombre. Úsalo, si quieres, solo como ejemplo de formato.",
      },
      {
        type: "check",
        question: "Un diseño muestra campos sin texto arriba, solo con «Tu correo» en gris dentro. ¿Qué haces?",
        options: [
          "Lo dejas así: el `placeholder` ya explica qué escribir.",
          "Agregas un `label` visible conectado con `for` e `id`.",
          "Agregas un `h3` encima de cada campo.",
        ],
        answer: 1,
        explanation: "Solo el `label` conectado le da al campo un nombre accesible. Además, tocar el `label` enfoca el campo, lo que agranda la zona táctil en el teléfono.",
      },
      { type: "h2", text: "El tipo correcto cambia el teclado" },
      {
        type: "compare",
        caption: "Qué consigues con cada valor de `type` o `inputmode`",
        columns: ["Atributo", "Qué pasa en el teléfono"],
        rows: [
          { label: "Correo", values: ["`type=\"email\"`", "Teclado con arroba y validación de formato"] },
          { label: "Teléfono", values: ["`type=\"tel\"`", "Teclado numérico de teléfono"] },
          { label: "Código postal o PIN", values: ["`type=\"text\" inputmode=\"numeric\"`", "Teclado numérico sin tratarlo como cantidad"] },
          { label: "Contraseña", values: ["`type=\"password\"`", "Oculta los caracteres"] },
        ],
      },
      {
        type: "p",
        text: "¿Por qué no `type=\"number\"` para un código postal? Porque está pensado para cantidades: agrega flechitas para subir y bajar, acepta la letra «e» (de notación científica) y puede borrar los ceros a la izquierda. Un PIN «0042» no es el número 42.",
      },
      {
        type: "term",
        term: "autocomplete",
        definition: "un atributo que le dice al navegador qué dato va en un campo (nombre, correo, dirección) para que lo complete solo con lo que ya tiene guardado.",
      },
      {
        type: "p",
        text: "Los valores son estándar: `name`, `email`, `tel`, `street-address`, `postal-code`, `one-time-code` para códigos por SMS, `current-password` para iniciar sesión y `new-password` para registrarse. Con este último, los gestores de contraseñas ofrecen generar una segura.",
      },
      {
        type: "try",
        prompt: "Escribe el campo para el código de 6 dígitos que una app de banco envía por SMS. Piensa en el `type`, el `inputmode` y el `autocomplete`.",
        answer: "Algo como: `<label for=\"codigo\">Código de verificación</label>` y `<input id=\"codigo\" name=\"codigo\" type=\"text\" inputmode=\"numeric\" autocomplete=\"one-time-code\">`. Con `one-time-code`, muchos teléfonos ofrecen pegar el código del SMS con un toque.",
      },
      {
        type: "check",
        question: "En la pantalla de inicio de sesión, ¿qué `autocomplete` lleva el campo de contraseña?",
        options: ["`new-password`", "`current-password`", "`off`, por seguridad"],
        answer: 1,
        explanation: "Al iniciar sesión, la contraseña ya existe: `current-password` le permite al gestor completarla. `new-password` es para registrarse o cambiarla. Apagar el autocompletado empuja a usar contraseñas débiles y fáciles de recordar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los campos ya tienen nombre y teclado correcto. En la próxima lección vas a agrupar opciones relacionadas y a validar lo que la persona escribe, con mensajes de error que se entienden.",
      },
    ],
    keyTakeaways: [
      "Cada campo necesita un `label` conectado con `for` e `id`; el `placeholder` no alcanza.",
      "`type` cambia el teclado del teléfono y la validación.",
      "Para códigos numéricos usa `type=\"text\"` con `inputmode=\"numeric\"`, no `number`.",
      "`autocomplete` con valores estándar ahorra escritura y ayuda a los gestores de contraseñas.",
    ],
  },
  // ─────────────────────────────────────────── 7
  {
    slug: "html-css-formularios-grupos-y-validacion",
    title: "Formularios: grupos y validación",
    summary: "Agrupa opciones con fieldset y legend, valida con atributos nativos y :user-invalid, y muestra errores claros sin olvidar validar en el servidor.",
    skillId: "html-css",
    level: "principiante",
    minutes: 8,
    module: "Formularios y accesibilidad",
    objective: "agrupar opciones con `fieldset`, validar con atributos nativos y mostrar errores claros sin olvidar el servidor.",
    blocks: [
      {
        type: "p",
        text: "Completas un formulario de suscripción, tocas «Enviar» y la página se recarga con todo en rojo, sin decir qué está mal. O peor: con el lector de pantalla escuchas «Mensual, botón de opción» sin saber a qué pregunta corresponde. Ambas cosas tienen solución en HTML.",
      },
      { type: "h2", text: "Agrupar opciones relacionadas" },
      {
        type: "p",
        text: "Cuando varias opciones responden a una misma pregunta, van dentro de un `fieldset`, y la pregunta va en su `legend`. Los botones de opción (`type=\"radio\"`) del grupo comparten el mismo `name`: así solo se puede elegir uno y se recorren con las flechas.",
      },
      {
        type: "code",
        lang: "html",
        code: `<fieldset>
  <legend>¿Qué plan quieres?</legend>
  <label><input type="radio" name="plan" value="mensual" checked> Mensual</label>
  <label><input type="radio" name="plan" value="anual"> Anual</label>
</fieldset>

<label>
  <input type="checkbox" name="terminos" required> Acepto los términos
</label>`,
      },
      {
        type: "p",
        text: "Fíjate en otra forma de conectar un `label`: envolver el campo. No necesita `for` ni `id`. Ahora el lector de pantalla anuncia «¿Qué plan quieres?, Mensual, botón de opción, seleccionado».",
      },
      {
        type: "check",
        question: "Un formulario de envío pregunta «¿Cómo quieres recibirlo?» con tres radios: Retiro, Moto y Correo. Cada radio tiene un `name` distinto. ¿Qué pasa?",
        options: [
          "Nada: el `name` solo importa en el servidor, que recibe el valor marcado de todos modos.",
          "Se pueden marcar los tres a la vez, porque el navegador los trata como preguntas separadas.",
          "El formulario no se puede enviar hasta que todos tengan el mismo `name`.",
        ],
        answer: 1,
        explanation: "El `name` compartido es lo que convierte varios radios en un grupo donde solo se elige uno. Con nombres distintos, cada radio queda solo y se pueden marcar todos.",
      },
      { type: "h2", text: "Validación que ya trae el navegador" },
      {
        type: "term",
        term: "Validación",
        definition: "revisar que un dato cumpla las reglas antes de aceptarlo: que no esté vacío, que tenga formato de correo, que tenga cierto largo.",
      },
      {
        type: "list",
        items: [
          "`required`: el campo no puede quedar vacío.",
          "`minlength` y `maxlength`: largo mínimo y máximo del texto.",
          "`min` y `max`: valores permitidos para números y fechas.",
          "`type=\"email\"` o `type=\"url\"`: revisan el formato.",
        ],
      },
      {
        type: "p",
        text: "Con CSS puedes reaccionar a esos errores. La pseudoclase `:user-invalid` se activa solo cuando la persona ya tocó el campo y lo dejó mal. Así evitas el clásico formulario que aparece todo en rojo antes de que escribas nada.",
      },
      {
        type: "term",
        term: "Pseudoclase",
        definition: "una palabra que empieza con dos puntos y selecciona elementos según su estado, por ejemplo `:hover` (el mouse está encima) o `:user-invalid` (el dato es inválido).",
      },
      {
        type: "code",
        lang: "html",
        code: `<label for="clave">Contraseña (mínimo 12 caracteres)</label>
<input id="clave" name="clave" type="password" required minlength="12"
       autocomplete="new-password" aria-describedby="clave-ayuda">
<p id="clave-ayuda">Usa una frase que puedas recordar.</p>

<style>
  input:user-invalid { border: 2px solid #b3261e; }
</style>`,
      },
      {
        type: "p",
        text: "`aria-describedby` conecta el campo con el texto de ayuda: el lector de pantalla lo lee después del nombre. Es la misma técnica para asociar un mensaje de error a su campo. Y fíjate que la regla del largo está escrita en la etiqueta, a la vista, no solo en el código.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La validación del navegador es una ayuda para la persona, no una protección. Cualquiera puede saltarla con las DevTools o enviando los datos directamente al servidor. Valida **siempre** de nuevo en el servidor.",
      },
      {
        type: "try",
        prompt: "Un campo con error solo cambia el borde a rojo. Piensa en alguien que no distingue el rojo del verde. ¿Qué agregarías?",
        answer: "Un mensaje de texto cerca del campo que diga qué está mal y cómo corregirlo («Escribe un correo con el formato nombre@dominio.com»), conectado con `aria-describedby`. Un icono también ayuda. El color nunca debe ser la única señal.",
      },
      {
        type: "check",
        question: "Tu formulario de registro ya tiene `required` y `minlength=\"12\"` en la contraseña. ¿Hace falta revisar lo mismo en el servidor?",
        options: [
          "No: el navegador ya impide enviar datos inválidos, así que el servidor los recibe limpios.",
          "Sí: cualquiera puede saltarse la validación del navegador.",
          "Solo si el sitio maneja pagos.",
        ],
        answer: 1,
        explanation: "La validación del navegador mejora la experiencia, pero se esquiva en segundos. La regla real tiene que vivir en el servidor, que es lo único que tú controlas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes hacer la práctica: corregir un formulario de registro real. Después vas a mirar toda la página con los ojos de alguien que usa solo el teclado o ve poco contraste.",
      },
    ],
    keyTakeaways: [
      "Agrupa opciones de una misma pregunta en `fieldset` con `legend`, y los radios con el mismo `name`.",
      "`required`, `minlength`, `min`, `max` y `type` activan la validación del navegador.",
      "`:user-invalid` marca errores solo después de que la persona tocó el campo.",
      "Conecta ayudas y errores con `aria-describedby`, y valida siempre en el servidor.",
    ],
    practice: ["html-css-formulario-accesible"],
  },
  // ─────────────────────────────────────────── 8
  {
    slug: "html-css-accesibilidad-teclado-foco-y-contraste",
    title: "Accesibilidad: teclado, foco, contraste y ARIA",
    summary: "Revisa una página con el teclado, detecta problemas de foco y contraste según WCAG 2.2 y decide cuándo ARIA ayuda y cuándo estorba.",
    skillId: "html-css",
    level: "principiante",
    minutes: 8,
    module: "Formularios y accesibilidad",
    objective: "revisar una página con el teclado, detectar problemas de foco y contraste, y decidir cuándo ARIA ayuda y cuándo estorba.",
    blocks: [
      {
        type: "p",
        text: "Un banco lanza su web nueva: gris claro sobre blanco, muy elegante. Al día siguiente reciben quejas: personas mayores no leen los montos, alguien con el brazo enyesado no puede pagar con el teclado y otra persona no ve dónde está parada. Nada de eso aparece si solo pruebas con mouse y buena vista.",
      },
      {
        type: "term",
        term: "Accesibilidad",
        definition: "que todas las personas puedan usar tu sitio, incluidas las que tienen alguna discapacidad o están en una situación difícil, como el sol en la pantalla o una mano ocupada.",
      },
      {
        type: "term",
        term: "WCAG",
        definition: "las pautas internacionales de accesibilidad web. La versión 2.2 es la de referencia, y el nivel AA es el objetivo habitual en empresas y leyes.",
      },
      {
        type: "p",
        text: "No es solo buena voluntad. En la Unión Europea, por ejemplo, una ley exige accesibilidad a muchos servicios digitales desde 2025, y otros países tienen normas parecidas. Para un equipo real, un sitio inaccesible es un riesgo legal y clientes perdidos.",
      },
      { type: "h2", text: "El teclado y el foco" },
      {
        type: "callout",
        tone: "analogy",
        text: "El foco es como el cursor de un lector que va señalando con el dedo. Si el dedo desaparece, la persona que usa el teclado no sabe en qué línea está. Si el dedo salta en desorden, se pierde.",
      },
      {
        type: "list",
        items: [
          "Todo lo que se toca con el mouse debe alcanzarse con Tab y activarse con Enter o Espacio.",
          "El orden del foco sigue el orden visual de la página.",
          "El elemento con foco se ve claramente, y no queda tapado por una barra fija o un aviso de cookies.",
          "Los objetivos táctiles miden al menos 24 por 24 píxeles.",
        ],
      },
      {
        type: "code",
        lang: "css",
        code: `/* Nunca borres el foco sin reemplazarlo */
:focus-visible {
  outline: 3px solid #1a73e8;
  outline-offset: 2px;
}`,
      },
      {
        type: "p",
        text: "`:focus-visible` muestra el contorno cuando navegas con teclado, pero no cuando haces clic con el mouse. Así se resuelve la queja de diseño («ese borde azul queda feo») sin dejar a nadie a ciegas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`outline: none` sin una alternativa es uno de los errores de accesibilidad más comunes. Si ves esa línea en un proyecto, reemplázala por un estilo de `:focus-visible`.",
      },
      {
        type: "check",
        question: "Una página tiene una cabecera fija arriba. Al avanzar con Tab, el foco llega a un enlace que queda escondido detrás de la cabecera. ¿Cumple WCAG 2.2?",
        options: [
          "Sí: el enlace tiene foco, aunque no se vea.",
          "No: el elemento con foco no puede quedar tapado.",
          "Sí, si el enlace tiene un `aria-label` que el lector de pantalla anuncia.",
        ],
        answer: 1,
        explanation: "WCAG 2.2 agregó justamente esa regla: el foco no puede quedar oculto. Un arreglo simple en CSS es `scroll-padding-top` en `html`, que deja espacio arriba al desplazarse.",
      },
      { type: "h2", text: "Contraste y color" },
      {
        type: "term",
        term: "Contraste",
        definition: "la diferencia de luminosidad entre el texto y su fondo. Se mide como una relación: 1:1 es invisible y 21:1 es negro sobre blanco.",
      },
      {
        type: "p",
        text: "El nivel AA pide al menos **4,5:1** para texto normal y **3:1** para texto grande y para bordes de campos o iconos. Las DevTools muestran el contraste al inspeccionar un texto. Y el color nunca debe ser la única señal: un error en rojo también necesita un texto o un icono.",
      },
      { type: "h2", text: "ARIA: la primera regla es no usarlo" },
      {
        type: "p",
        text: "ARIA es un conjunto de atributos que le cuentan al lector de pantalla cosas que HTML no puede decir, como «este menú está abierto». Ya usaste dos: `aria-label` y `aria-describedby`. Pero ARIA **no agrega comportamiento**: `role=\"button\"` en un `div` no lo hace enfocable ni responde al teclado.",
      },
      {
        type: "compare",
        caption: "ARIA comunica; HTML nativo comunica y funciona",
        columns: ["Usa HTML nativo", "ARIA ayuda de verdad"],
        rows: [
          { label: "Ejemplo", values: ["`button` en vez de `div role=\"button\"`", "`aria-label` en un botón con solo un icono"] },
          { label: "Estados", values: ["`details` ya anuncia si está abierto", "`aria-expanded` en un menú hecho a medida"] },
          { label: "Avisos", values: ["Un mensaje de error junto al campo", "`aria-live` para anunciar «Producto agregado»"] },
        ],
      },
      {
        type: "try",
        prompt: "Elige una página tuya o de un proyecto. Recórrela solo con el teclado y luego inspecciona el contraste del texto más claro. Anota dos problemas.",
        answer: "Los hallazgos típicos: un menú desplegable al que no se llega con Tab, un foco invisible por `outline: none`, texto gris claro por debajo de 4,5:1 o un botón de cerrar sin nombre. Las herramientas automáticas como Lighthouse o axe encuentran algunos, pero la prueba con teclado es insustituible.",
      },
      {
        type: "check",
        question: "Un compañero propone arreglar un `div` clicable agregando `role=\"button\"`. ¿Qué le respondes?",
        options: [
          "Perfecto: con ese rol el navegador ya le da foco, y responde a Enter y Espacio como un botón.",
          "Mejor cambiarlo por un `button`: el rol solo cambia lo que se anuncia, no el comportamiento.",
          "Mejor agregar `aria-hidden=\"true\"` para que el lector de pantalla no se confunda.",
        ],
        answer: 1,
        explanation: "Con el rol, el lector dirá «botón», pero seguirá sin recibir foco ni responder a Enter. `aria-hidden` es peor: lo vuelve invisible para quien usa lector de pantalla. El elemento nativo resuelve todo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la parte de HTML. Ahora pasas a CSS: en la próxima lección vas a conectar tu primera hoja de estilos y entender cómo se escribe una regla.",
      },
    ],
    keyTakeaways: [
      "Todo debe funcionar con teclado, en orden lógico y con un foco visible que no quede tapado.",
      "Usa `:focus-visible` en lugar de borrar el foco con `outline: none`.",
      "Contraste mínimo de 4,5:1 en texto normal, y el color nunca como única señal.",
      "Prefiere HTML nativo: ARIA cambia lo que se anuncia, no cómo funciona.",
    ],
  },
];

export default lessons;
