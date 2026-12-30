import type { Lesson } from "../../types";

/** HTML y CSS desde cero: lecciones 17–24 (pantallas, diseño a escala y producción). Ver docs/curriculum/html-css.md. */
const lessons: Lesson[] = [
  // ─────────────────────────────────────────── 17
  {
    slug: "html-css-imagenes-responsive",
    title: "Imágenes que se adaptan y no hacen saltar la página",
    summary: "Sirve la imagen del tamaño justo con srcset y sizes, reserva su espacio con width y height y decide cuáles cargar en diferido con loading=lazy.",
    skillId: "html-css",
    level: "intermedio",
    minutes: 8,
    module: "Todas las pantallas",
    objective: "servir la imagen del tamaño justo con `srcset` y `sizes`, reservar su espacio y decidir cuáles cargar en diferido.",
    blocks: [
      {
        type: "p",
        text: "Entras a una tienda desde el teléfono con datos móviles. La foto principal tarda en aparecer y, cuando por fin carga, empuja todo hacia abajo justo cuando ibas a tocar «Comprar». Terminas tocando otra cosa. Dos problemas: una imagen demasiado pesada y un espacio que nadie reservó.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Mandar una foto de 2400 píxeles a un teléfono es como enviar un póster gigante por correo para que alguien lo mire en una estampilla. Llega, pero cuesta más y tarda más. Lo ideal es mandar varias copias de distinto tamaño y dejar que el navegador elija.",
      },
      { type: "h2", text: "Varias versiones: srcset y sizes" },
      {
        type: "code",
        lang: "html",
        code: `<img
  src="mochila-800.jpg"
  srcset="mochila-400.jpg 400w, mochila-800.jpg 800w, mochila-1600.jpg 1600w"
  sizes="(min-width: 48rem) 50vw, 100vw"
  width="800" height="600"
  alt="Mochila urbana gris con bolsillo frontal">`,
      },
      {
        type: "p",
        text: "`srcset` lista las versiones disponibles con su ancho real (`400w` = 400 píxeles). `sizes` le cuenta al navegador qué ancho va a ocupar la imagen: la mitad de la pantalla desde 48rem y la pantalla entera en teléfonos. Con eso, y sabiendo la densidad de la pantalla, el navegador descarga la versión justa.",
      },
      {
        type: "term",
        term: "Densidad de píxeles",
        definition: "cuántos píxeles reales tiene la pantalla por cada píxel de CSS. Muchos teléfonos tienen 2 o 3, así que una imagen de 400px de CSS se ve mejor con un archivo de 800 o 1200.",
      },
      {
        type: "check",
        question: "Una foto ocupa todo el ancho en el teléfono y un tercio en la computadora. ¿Qué atributo le dice eso al navegador?",
        options: ["`srcset`", "`sizes`", "`alt`", "`loading`"],
        answer: 1,
        explanation: "`srcset` dice qué archivos existen; `sizes` dice cuánto va a medir la imagen en pantalla. El navegador necesita los dos para elegir bien.",
      },
      {
        type: "p",
        text: "Para ofrecer formatos de imagen más livianos que JPG, como AVIF o WebP, se usa `picture` con varias `source`. El navegador toma la primera que entiende y, si no entiende ninguna, usa el `img` del final, que siempre es obligatorio.",
      },
      { type: "h2", text: "Reservar el espacio" },
      {
        type: "term",
        term: "CLS",
        definition: "por sus siglas en inglés, el «cambio de diseño acumulado»: una medida de cuánto salta el contenido de la página mientras carga. Menos es mejor.",
      },
      {
        type: "p",
        text: "Los atributos `width` y `height` no fijan el tamaño final: le dan al navegador la **proporción** de la imagen antes de descargarla. Así reserva el hueco y nada salta. Con CSS haces que se adapte al contenedor sin deformarse.",
      },
      {
        type: "code",
        lang: "css",
        code: `img {
  max-width: 100%; /* nunca más ancha que su contenedor */
  height: auto;    /* mantiene la proporción */
}

.miniatura {
  aspect-ratio: 1;  /* cuadrada */
  object-fit: cover; /* recorta sin deformar */
}`,
      },
      { type: "h2", text: "Cargar después lo que no se ve" },
      {
        type: "p",
        text: "Con `loading=\"lazy\"`, el navegador no descarga la imagen hasta que la persona se acerca a ella al desplazarse. Es ideal para galerías largas. Pero la imagen principal, la que se ve apenas abre la página, debe cargar cuanto antes; a esa puedes darle `fetchpriority=\"high\"`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error frecuente: poner `loading=\"lazy\"` en todas las imágenes, incluida la principal. La foto más importante queda esperando y la página se siente lenta. Diferir solo lo que está fuera de la primera pantalla.",
      },
      {
        type: "try",
        prompt: "Una galería tiene un título `h2` «Novedades» y debe anunciarse como región con ese nombre. Escribe la `section` y piensa qué atributos lleva la primera imagen y cuáles las demás.",
        answer: "`<section aria-labelledby=\"titulo-novedades\">` con `<h2 id=\"titulo-novedades\">Novedades</h2>`: `aria-labelledby` toma el nombre de la región del texto del encabezado. La primera imagen lleva `alt`, `width` y `height`, sin `lazy`; las demás, lo mismo más `loading=\"lazy\"`.",
      },
      {
        type: "check",
        question: "En la portada de una tienda, ¿qué imagen NO debería llevar `loading=\"lazy\"`?",
        options: [
          "Los productos del final de la página, que se ven al bajar.",
          "El banner grande que se ve apenas abre la página.",
          "Los logos de marcas en el pie.",
        ],
        answer: 1,
        explanation: "El banner es lo primero que se ve y suele ser lo que mide la métrica de carga principal. Diferirlo lo retrasa. Lo que está abajo sí conviene diferirlo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes hacer la práctica de la galería accesible y rápida. Después verás cómo hacer que un componente se adapte al espacio que le toca, y no solo al tamaño de la pantalla.",
      },
    ],
    keyTakeaways: [
      "`srcset` lista versiones de la imagen y `sizes` dice cuánto va a medir en pantalla.",
      "`width` y `height` reservan el espacio y evitan saltos (CLS).",
      "`max-width: 100%` y `height: auto` adaptan la imagen sin deformarla.",
      "Usa `loading=\"lazy\"` fuera de la primera pantalla, nunca en la imagen principal.",
    ],
    practice: ["html-css-galeria-accesible-y-rapida"],
  },
  // ─────────────────────────────────────────── 18
  {
    slug: "html-css-container-queries-y-has",
    title: "Container queries y :has()",
    summary: "Haz que un componente cambie según el espacio de su contenedor con @container y estiliza un elemento según lo que contiene con :has().",
    skillId: "html-css",
    level: "intermedio",
    minutes: 8,
    module: "Todas las pantallas",
    objective: "hacer que un componente cambie según el espacio de su contenedor y estilizar un elemento según lo que contiene.",
    blocks: [
      {
        type: "p",
        text: "Tienes una tarjeta de producto que se ve bien en la galería. El mismo componente aparece en una columna lateral angosta y ahí se rompe. Una media query no ayuda: la pantalla es ancha, pero el espacio de la tarjeta es chico.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una media query pregunta «¿qué tan grande es la casa?». Una container query pregunta «¿qué tan grande es la habitación donde está este mueble?». Un sofá decide cómo armarse según la habitación, no según el tamaño de la casa.",
      },
      {
        type: "term",
        term: "Container query",
        definition: "una regla que aplica estilos según el tamaño de un contenedor ancestro, en lugar del tamaño de la pantalla.",
      },
      { type: "h2", text: "Componentes que miran a su contenedor" },
      {
        type: "code",
        lang: "css",
        code: `.tarjeta-envoltura {
  container-type: inline-size; /* este elemento es un contenedor */
}

.tarjeta { display: grid; gap: 0.75rem; } /* angosta: foto arriba */

@container (min-width: 28rem) {
  .tarjeta {
    grid-template-columns: 10rem 1fr; /* ancha: foto al costado */
  }
}`,
      },
      {
        type: "p",
        text: "Primero marcas un ancestro como contenedor con `container-type: inline-size`, que significa «se puede consultar su ancho». Después escribes `@container` con la condición. La tarjeta se acomoda sola en la galería, en la lateral o en cualquier lugar nuevo donde la pongas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un elemento no puede consultar su propio tamaño, solo el de un ancestro. Por eso se suele envolver el componente o marcar como contenedor la celda donde vive. Si tu `@container` no hace nada, revisa primero que algún ancestro tenga `container-type`.",
      },
      {
        type: "check",
        question: "La misma tarjeta aparece en una galería de 4 columnas y en una lateral de 18rem. ¿Qué herramienta la adapta a cada lugar?",
        options: [
          "Una media query de `min-width`.",
          "Una container query sobre su envoltura.",
          "Dos componentes distintos con clases distintas.",
        ],
        answer: 1,
        explanation: "En las dos ubicaciones la pantalla mide lo mismo, así que una media query no las distingue. La container query mira el espacio real de la tarjeta.",
      },
      { type: "h2", text: ":has(): elegir según lo que hay adentro" },
      {
        type: "term",
        term: ":has()",
        definition: "una pseudoclase que selecciona un elemento si contiene algo que cumple un selector. Por ejemplo, `.tarjeta:has(img)` elige las tarjetas que tienen imagen.",
      },
      {
        type: "p",
        text: "Durante años CSS no podía elegir un elemento según lo que tiene adentro: había que agregar clases con JavaScript. Con `:has()` lo dices directamente, y también puedes reaccionar al estado de un hijo, como un campo inválido o una casilla marcada.",
      },
      {
        type: "code",
        lang: "css",
        code: `/* Tarjetas con imagen llevan menos relleno */
.tarjeta:has(img) { padding: 0; }

/* Marca todo el bloque del campo cuando su input es inválido */
.campo:has(input:user-invalid) { border-left: 4px solid #b3261e; }

/* Resalta la fila de una tabla cuya casilla está marcada */
tr:has(input[type="checkbox"]:checked) { background: #eef6f2; }`,
      },
      {
        type: "try",
        prompt: "En un formulario, quieres mostrar el mensaje de error `.error` solo cuando el campo del mismo `.campo` es inválido, sin JavaScript. ¿Qué selector usarías?",
        answer: "`.campo:has(input:user-invalid) .error { display: block; }`, con `.error` oculto por defecto. Se lee: «el `.error` que está dentro de un `.campo` que tiene un `input` inválido». Recuerda conectar el mensaje con `aria-describedby` para el lector de pantalla.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "`:has()` es potente pero puede costar rendimiento si lo aplicas sobre algo enorme, como `body:has(...)` con un selector muy amplio. Úsalo dentro de componentes concretos y con selectores cortos.",
      },
      {
        type: "check",
        question: "Quieres que un `article` de producto sin foto muestre un fondo gris. ¿Qué selector lo hace?",
        options: [
          "`article img { background: gray; }`",
          "`article:not(:has(img)) { background: gray; }`",
          "`article:has(gray) { background: gray; }`",
        ],
        answer: 1,
        explanation: "`:has(img)` elige los que tienen imagen y `:not()` lo invierte. La primera opción pintaría las imágenes, no los artículos sin imagen.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus componentes ya se adaptan a todas las pantallas y a cualquier lugar. El siguiente desafío es de escala: que un sitio con cientos de componentes mantenga colores y espacios coherentes, y que el modo oscuro no requiera reescribir todo.",
      },
    ],
    keyTakeaways: [
      "Las media queries miran la pantalla; las container queries miran el espacio del componente.",
      "Marca un ancestro con `container-type: inline-size` y consulta con `@container`.",
      "`:has()` selecciona un elemento según lo que contiene o el estado de sus hijos.",
      "Usa `:has()` dentro de componentes concretos, no sobre toda la página.",
    ],
  },
  // ─────────────────────────────────────────── 19
  {
    slug: "html-css-custom-properties-y-temas",
    title: "Variables CSS, tokens y modo oscuro",
    summary: "Define tokens de diseño con custom properties, separa la paleta de su uso y arma un modo oscuro cambiando solo unas pocas variables.",
    skillId: "html-css",
    level: "intermedio",
    minutes: 8,
    module: "Diseño a escala",
    objective: "definir tokens de diseño con custom properties y armar un modo oscuro cambiando solo unas pocas variables.",
    blocks: [
      {
        type: "p",
        text: "Marketing decide que el verde de la marca cambia por un tono más oscuro. Buscas `#0b7a5a` en el proyecto y aparece en 47 lugares, a veces escrito `#0B7A5A` y a veces como otro verde parecido que alguien inventó. Además te piden modo oscuro para la semana que viene.",
      },
      {
        type: "term",
        term: "Custom property",
        definition: "una variable de CSS: un nombre que empieza con dos guiones, como `--color-accion`, que guarda un valor para usarlo en muchas reglas.",
      },
      { type: "h2", text: "Declarar y usar variables" },
      {
        type: "code",
        lang: "css",
        code: `:root {
  --color-fondo: #ffffff;
  --color-texto: #1f2933;
  --color-accion: #0b7a5a;
  --espacio: 1rem;
}

.boton {
  background: var(--color-accion);
  color: var(--color-fondo);
  padding: calc(var(--espacio) * 0.75) var(--espacio);
}`,
      },
      {
        type: "p",
        text: "`:root` es el elemento `html`, la raíz del árbol. Lo que defines ahí está disponible en toda la página, porque las variables se heredan. Con `var()` lees el valor. Si mañana cambia el verde, cambias una línea.",
      },
      {
        type: "term",
        term: "Token de diseño",
        definition: "una decisión de diseño con nombre: un color, un espacio o un tamaño de letra que todo el equipo usa en lugar de escribir el valor a mano.",
      },
      {
        type: "check",
        question: "Definiste `--color-accion` en `:root` y en `.promo` lo redefines con otro valor. ¿Qué color usa un botón dentro de `.promo`?",
        options: [
          "El de `:root`, porque las variables globales siempre ganan sobre las locales.",
          "El de `.promo`, porque el botón hereda el valor de su ancestro más cercano.",
          "Ninguno: no se puede redefinir una variable.",
        ],
        answer: 1,
        explanation: "Las variables se heredan como el color del texto: gana el ancestro más cercano que la defina. Así puedes cambiar el tema de una sección entera sin tocar sus componentes.",
      },
      { type: "h2", text: "Paleta y uso: dos niveles" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una caja de pinturas y un plano. La caja tiene los colores con su nombre real: «verde 600», «gris 900». El plano dice para qué se usa cada uno: «fondo», «texto», «botón principal». Para el modo oscuro no compras otras pinturas: cambias el plano.",
      },
      {
        type: "p",
        text: "Los tokens **primitivos** son la paleta (`--verde-600`). Los **semánticos** dicen el uso (`--color-accion: var(--verde-600)`). Los componentes solo usan los semánticos. Para cambiar de tema, cambias a qué primitivo apunta cada semántico.",
      },
      {
        type: "code",
        lang: "css",
        code: `:root { color-scheme: light dark; }

@media (prefers-color-scheme: dark) {
  :root {
    --color-fondo: #111418;
    --color-texto: #e6e8eb;
  }
}

/* O un interruptor manual: <html data-tema="oscuro"> */
[data-tema="oscuro"] {
  --color-fondo: #111418;
  --color-texto: #e6e8eb;
}`,
      },
      {
        type: "p",
        text: "`prefers-color-scheme: dark` se activa cuando la persona eligió el modo oscuro en su sistema. `color-scheme` avisa al navegador que tu sitio soporta ambos, para que barras de desplazamiento y campos de formulario también cambien. Existe además la función `light-dark()`, que elige entre dos valores según el modo activo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El modo oscuro no es invertir colores. Revisa el contraste de cada par de texto y fondo en los dos temas: un gris que en claro llega a 4,5:1 puede quedar ilegible en oscuro. Y no uses negro puro con blanco puro: cansa la vista.",
      },
      {
        type: "try",
        prompt: "Un proyecto tiene los colores `#0b7a5a`, `#1f2933` y `#ffffff` repetidos por todo el CSS. Propón tres tokens semánticos y escribe cómo se vería `.boton` usándolos.",
        answer: "Por ejemplo `--color-accion: #0b7a5a`, `--color-texto: #1f2933` y `--color-fondo: #ffffff` en `:root`. El botón queda `.boton { background: var(--color-accion); color: var(--color-fondo); }`. Sin colores escritos a mano, el modo oscuro solo redefine las variables.",
      },
      {
        type: "check",
        question: "¿Qué nombre de variable aguanta mejor un rebranding en el que el verde pasa a ser azul?",
        options: ["`--verde`", "`--color-accion`", "`--color-0b7a5a`"],
        answer: 1,
        explanation: "`--color-accion` describe el uso, no el color. Si la marca pasa a azul, cambias su valor y el nombre sigue siendo cierto. `--verde` con un valor azul confundiría a todos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las variables ordenan los valores. Falta ordenar las reglas: dónde va cada cosa en un proyecto grande para que nadie tenga miedo de borrar CSS.",
      },
    ],
    keyTakeaways: [
      "Las custom properties guardan valores reutilizables y se heredan como el color del texto.",
      "Separa tokens primitivos (la paleta) de semánticos (el uso).",
      "El modo oscuro redefine los tokens semánticos con `prefers-color-scheme` o un atributo.",
      "Revisa el contraste en los dos temas; oscuro no es invertir colores.",
    ],
  },
  // ─────────────────────────────────────────── 20
  {
    slug: "html-css-organizar-el-css",
    title: "Organizar el CSS de un proyecto",
    summary: "Ordena el CSS de un proyecto en capas, nombra componentes de forma consistente, anida con moderación y adopta novedades con @supports.",
    skillId: "html-css",
    level: "intermedio",
    minutes: 7,
    module: "Diseño a escala",
    objective: "ordenar el CSS de un proyecto en capas, anidar con moderación y adoptar funciones nuevas con `@supports`.",
    blocks: [
      {
        type: "p",
        text: "Entras a un equipo y el archivo de estilos tiene 6.000 líneas. Nadie sabe si una regla todavía se usa, así que nadie borra nada. Cada arreglo nuevo se agrega al final, con un selector un poco más largo que el anterior. Un buen orden evita llegar a eso.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un armario ordenado por estantes: abajo lo básico, en el medio la ropa de cada día, arriba lo que usas puntualmente. Sabes dónde buscar y dónde guardar cada cosa nueva. Las capas de CSS son esos estantes.",
      },
      { type: "h2", text: "Capas con un orden claro" },
      {
        type: "code",
        lang: "css",
        code: `@layer reset, base, componentes, utilidades;

@layer reset {
  *, *::before, *::after { box-sizing: border-box; }
}
@layer base {
  body { font-family: system-ui, sans-serif; color: var(--color-texto); }
}
@layer componentes {
  .tarjeta { padding: var(--espacio); }
}
@layer utilidades {
  .oculto { display: none; }
}`,
      },
      {
        type: "list",
        items: [
          "**reset**: corrige diferencias entre navegadores.",
          "**base**: estilos de etiquetas, como la letra del `body` y los enlaces.",
          "**componentes**: cada pieza reutilizable con su clase: tarjeta, botón, menú.",
          "**utilidades**: clases chicas de un solo propósito que deben ganar siempre.",
        ],
      },
      {
        type: "check",
        question: "Con el orden de capas de arriba, la utilidad `.oculto` y una regla de `.tarjeta` le dan distinto `display` a una tarjeta. ¿Cuál gana?",
        options: [
          "`.tarjeta`, porque aparece antes en el archivo.",
          "`.oculto`, porque su capa está declarada después.",
          "Depende de cuál de los dos selectores es más específico.",
        ],
        answer: 1,
        explanation: "Entre capas manda el orden de declaración, no la especificidad. Por eso las utilidades van al final: siempre ganan sin necesitar `!important`.",
      },
      { type: "h2", text: "Nombres y anidamiento" },
      {
        type: "p",
        text: "Elige una convención de nombres y respétala. Una muy usada: el bloque (`.tarjeta`), sus partes con dos guiones bajos (`.tarjeta__titulo`) y sus variantes con dos guiones (`.tarjeta--destacada`). Al leer una clase sabes a qué componente pertenece.",
      },
      {
        type: "term",
        term: "Anidamiento",
        definition: "escribir una regla dentro de otra para que se aplique a los hijos o estados del selector de afuera. El símbolo `&` representa al selector padre.",
      },
      {
        type: "code",
        lang: "css",
        code: `.boton {
  background: var(--color-accion);

  &:hover { filter: brightness(1.1); }
  &:disabled { opacity: 0.5; }

  & .icono { margin-right: 0.5rem; }
}`,
        caption: "Anidamiento nativo de CSS: sin preprocesadores.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No anides más de dos o tres niveles. Cada nivel alarga el selector, sube la especificidad y ata tu CSS a la estructura exacta del HTML: si alguien mueve un `div`, el estilo se rompe.",
      },
      { type: "h2", text: "Adoptar novedades sin romper nada" },
      {
        type: "term",
        term: "Baseline",
        definition: "una etiqueta que usan MDN y otros sitios para indicar que una función de la web ya funciona en todos los navegadores principales.",
      },
      {
        type: "p",
        text: "Antes de usar algo nuevo, mira si es Baseline. Si todavía no lo es, escribe primero una versión que funcione en todos lados y agrega la mejora dentro de `@supports`, que solo se aplica si el navegador entiende la propiedad. Se llama mejora progresiva.",
      },
      {
        type: "try",
        prompt: "Quieres usar una propiedad nueva que solo algunos navegadores entienden, por ejemplo `text-wrap: pretty`, que evita palabras sueltas al final de un párrafo. ¿Cómo la agregas sin riesgo?",
        answer: "Puedes escribirla directamente: un navegador que no la entiende ignora la declaración y el texto se ve como siempre. Si la mejora depende de varias reglas juntas, envuélvelas en `@supports (text-wrap: pretty) { … }`. En ambos casos, nadie se queda con una página rota.",
      },
      {
        type: "p",
        text: "Si trabajas con frameworks de componentes, herramientas como CSS Modules o los estilos con alcance de Vue y Svelte aíslan cada componente automáticamente. Las capas y los tokens siguen siendo útiles como puente común entre todos.",
      },
      {
        type: "check",
        question: "Un compañero propone anidar `.pagina .contenido .lista .item .enlace` para «tenerlo ordenado». ¿Qué le sugieres?",
        options: [
          "Perfecto: cuanto más anidado, más ordenado, y además así la regla no choca con otras.",
          "Una clase propia como `.lista__enlace`, con especificidad baja y sin depender de la estructura.",
          "Usar un id en lugar de tantas clases, así el selector es corto y siempre gana.",
        ],
        answer: 1,
        explanation: "Cinco niveles suman especificidad alta y se rompen si cambia el HTML. Una clase con buen nombre es corta, fácil de pisar cuando hace falta y no depende de dónde esté.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu CSS ya tiene orden. Queda darle vida: transiciones y animaciones que ayudan a entender la interfaz sin marear a nadie.",
      },
    ],
    keyTakeaways: [
      "Ordena el CSS en capas: reset, base, componentes y utilidades.",
      "Una convención de nombres hace evidente a qué componente pertenece cada clase.",
      "Anida con `&` como máximo dos o tres niveles.",
      "Antes de usar algo nuevo, revisa Baseline y agrégalo como mejora con `@supports`.",
    ],
  },
  // ─────────────────────────────────────────── 21
  {
    slug: "html-css-transiciones-y-animaciones",
    title: "Transiciones y animaciones",
    summary: "Anima con transition y @keyframes usando transform y opacity para no trabar la página, y respeta a quien pide menos movimiento.",
    skillId: "html-css",
    level: "intermedio",
    minutes: 8,
    module: "Diseño a escala",
    objective: "animar con `transition` y `@keyframes` sin trabar la página y respetando a quien pide menos movimiento.",
    blocks: [
      {
        type: "p",
        text: "Tocas «Agregar al carrito» y el contador cambia de golpe: no estás seguro de que pasó algo. En otra app, en cambio, todo se mueve, rebota y gira, y te mareas. Una buena animación confirma una acción o muestra de dónde viene algo. Una mala distrae o, peor, hace sentir mal.",
      },
      {
        type: "term",
        term: "Transición",
        definition: "un cambio suave entre dos estados de un elemento, por ejemplo del color normal de un botón al color que tiene cuando el mouse está encima.",
      },
      { type: "h2", text: "Transiciones: de un estado a otro" },
      {
        type: "code",
        lang: "css",
        code: `.boton {
  background-color: var(--color-accion);
  transition: background-color 200ms ease, transform 150ms ease;
}

.boton:hover { background-color: var(--color-accion-oscuro); }
.boton:active { transform: scale(0.97); } /* se «hunde» al tocarlo */`,
      },
      {
        type: "p",
        text: "`transition` dice qué propiedades animar, cuánto dura y con qué curva. Nombra propiedades concretas en lugar de `all`, que anima cambios que no esperabas y cuesta más. Para microinteracciones, entre 150 y 300 milisegundos se siente natural; más largo se siente lento.",
      },
      {
        type: "term",
        term: "@keyframes",
        definition: "una regla que define los pasos de una animación con nombre, por ejemplo «de transparente a visible», que luego aplicas con la propiedad `animation`.",
      },
      {
        type: "code",
        lang: "css",
        code: `@keyframes aparecer {
  from { opacity: 0; translate: 0 0.5rem; }
  to   { opacity: 1; translate: 0 0; }
}

.aviso { animation: aparecer 250ms ease-out; }`,
      },
      {
        type: "check",
        question: "Quieres que un botón cambie de color suavemente al pasar el mouse. ¿Qué necesitas?",
        options: [
          "Una `transition` de `background-color` en el botón.",
          "Unos `@keyframes` que se repitan para siempre mientras el mouse esté encima.",
          "`transition: all 2s` para que se note bien.",
        ],
        answer: 0,
        explanation: "Ir de un estado a otro es justo para lo que sirve `transition`. Los `@keyframes` son para animaciones con varios pasos o que arrancan solas. Dos segundos y `all` harían la interfaz lenta e impredecible.",
      },
      { type: "h2", text: "Qué animar para que no se trabe" },
      {
        type: "callout",
        tone: "analogy",
        text: "Animar el ancho de una caja es como mover una pared en una casa: hay que recalcular todas las habitaciones. Animar `transform` u `opacity` es como mover un cuadro colgado: nada más se entera.",
      },
      {
        type: "compare",
        caption: "No todas las propiedades cuestan lo mismo al animarlas",
        columns: ["Baratas", "Caras"],
        rows: [
          { label: "Propiedades", values: ["`transform`, `translate`, `scale`, `rotate`, `opacity`", "`width`, `height`, `top`, `margin`"] },
          { label: "Qué recalcula el navegador", values: ["Casi nada: mueve una capa ya pintada", "La posición de toda la página en cada cuadro"] },
          { label: "Resultado en un teléfono", values: ["Fluido", "Saltos y trabas"] },
        ],
      },
      { type: "h2", text: "Respetar a quien pide menos movimiento" },
      {
        type: "p",
        text: "Muchas personas activan «reducir movimiento» en su teléfono o computadora porque los desplazamientos grandes les dan mareos o migrañas. La media query `prefers-reduced-motion` te deja respetarlo. La forma más segura es agregar el movimiento solo si la persona no pidió reducirlo.",
      },
      {
        type: "code",
        lang: "css",
        code: `.aviso { opacity: 1; } /* sin animación por defecto */

@media (prefers-reduced-motion: no-preference) {
  .aviso { animation: aparecer 250ms ease-out; }
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Reducir no es eliminar todo: un fundido suave suele estar bien y ayuda a entender qué cambió. Lo que hay que evitar son desplazamientos grandes, zooms y efectos de profundidad. Y nada debe destellar más de tres veces por segundo.",
      },
      {
        type: "try",
        prompt: "Un carrusel de ofertas pasa solo cada 3 segundos y desliza las imágenes de costado. Piensa dos cambios para que sea accesible.",
        answer: "Primero, un botón para pausarlo: WCAG pide poder detener cualquier movimiento automático que dure más de cinco segundos. Segundo, con `prefers-reduced-motion: reduce`, cambiar el deslizamiento por un fundido o directamente no avanzar solo.",
      },
      {
        type: "p",
        text: "Para animar el paso entre dos pantallas existe la función **View Transitions**, que funde el estado anterior con el nuevo. Ya funciona en los navegadores principales para cambios dentro de una misma página; para la navegación entre páginas, revisa su soporte en Baseline.",
      },
      {
        type: "check",
        question: "Un panel lateral se abre animando `width` de 0 a 20rem y en teléfonos se traba. ¿Qué cambio propones?",
        options: [
          "Hacer la animación más larga, para que el teléfono tenga más tiempo de dibujar cada cuadro.",
          "Dejar el ancho fijo y animar `translate` para deslizarlo desde fuera de la pantalla.",
          "Animar `margin-left` en lugar de `width`.",
        ],
        answer: 1,
        explanation: "`translate` mueve una capa ya pintada sin recalcular la página. `margin-left` tiene el mismo problema que `width`. Alargarla solo hace que la traba dure más.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes hacer la práctica del sistema de diseño: tokens, modo oscuro, foco visible, container queries y movimiento reducido. Después entras al último módulo: lo que hace falta para que un sitio esté listo para producción.",
      },
    ],
    keyTakeaways: [
      "`transition` anima entre dos estados; `@keyframes` define animaciones con varios pasos.",
      "Nombra propiedades concretas, nunca `all`, y usa duraciones cortas.",
      "Anima `transform` y `opacity`; evita animar `width`, `height` o `margin`.",
      "Agrega movimiento dentro de `prefers-reduced-motion: no-preference`.",
    ],
    practice: ["html-css-tokens-tema-y-movimiento"],
  },
  // ─────────────────────────────────────────── 22
  {
    slug: "html-css-rendimiento-core-web-vitals",
    title: "Rendimiento: las Core Web Vitals",
    summary: "Entiende LCP, INP y CLS, cómo se miden con usuarios reales y qué decisiones de HTML y CSS las mejoran: carga del CSS, fuentes e imágenes.",
    skillId: "html-css",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "explicar LCP, INP y CLS y corregir las causas de HTML y CSS que más las empeoran.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda funciona, pero en un teléfono de gama media con datos móviles la página tarda en mostrar algo, el texto aparece tarde y los botones responden con retraso. Las personas no esperan: cierran y se van a la competencia. Y Google tiene en cuenta esta experiencia al ordenar resultados.",
      },
      {
        type: "term",
        term: "Core Web Vitals",
        definition: "tres métricas que definió Google para medir la experiencia real de una página: qué tan rápido carga lo principal, qué tan rápido responde y cuánto salta.",
      },
      { type: "h2", text: "Las tres métricas" },
      {
        type: "compare",
        caption: "Valores que Google considera «buenos»",
        columns: ["Qué mide", "Bueno si…"],
        rows: [
          { label: "LCP (carga)", values: ["Cuándo aparece el elemento más grande visible, como la foto principal", "ocurre en 2,5 segundos o menos"] },
          { label: "INP (respuesta)", values: ["Cuánto tarda la página en reaccionar a un toque o una tecla", "tarda 200 milisegundos o menos"] },
          { label: "CLS (estabilidad)", values: ["Cuánto salta el contenido mientras la usas", "no pasa de 0,1"] },
        ],
      },
      {
        type: "p",
        text: "Se miden con usuarios reales y se toma el percentil 75: tres de cada cuatro visitas tienen que estar en «bueno». Lighthouse, en las DevTools, sirve para diagnosticar en tu máquina; la verdad está en los datos de campo, que ves en Search Console (la herramienta gratuita de Google para dueños de sitios) o midiendo con la librería `web-vitals`.",
      },
      {
        type: "check",
        question: "En tu computadora, Lighthouse da todo verde. En Search Console, el LCP de los teléfonos es malo. ¿A cuál le crees?",
        options: [
          "A Lighthouse: es una prueba controlada y precisa, sin el ruido de los datos de campo.",
          "A Search Console: refleja los teléfonos y las redes reales de tus usuarios.",
          "A ninguno: las métricas no se pueden medir bien.",
        ],
        answer: 1,
        explanation: "Tu computadora con buena conexión no es el teléfono de tus usuarios. Lighthouse ayuda a encontrar causas; los datos de campo dicen si el problema existe.",
      },
      { type: "h2", text: "El camino hasta la primera pantalla" },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como abrir un restaurante: no puedes servir el primer plato hasta que llegó lo imprescindible a la cocina. Cada hoja de estilos y cada script en el `head` es otro proveedor al que hay que esperar antes de abrir.",
      },
      {
        type: "list",
        items: [
          "El navegador no pinta nada hasta tener el CSS del `head`: mantenlo chico y en pocos archivos.",
          "Los `script` sin `defer` frenan la lectura del HTML: agrega `defer` o ponlos al final.",
          "La imagen principal no lleva `lazy` y puede llevar `fetchpriority=\"high\"`.",
          "Las imágenes llevan `width` y `height` para no hacer saltar la página.",
        ],
      },
      { type: "h2", text: "Fuentes que no tapan el texto" },
      {
        type: "code",
        lang: "html",
        code: `<link rel="preload" href="/fuentes/inter.woff2" as="font"
      type="font/woff2" crossorigin>
<style>
  @font-face {
    font-family: "Inter";
    src: url("/fuentes/inter.woff2") format("woff2");
    font-display: swap; /* muestra el texto ya, con otra fuente */
  }
</style>`,
      },
      {
        type: "p",
        text: "Las fuentes personalizadas pueden dejar el texto invisible mientras cargan. `font-display: swap` muestra el texto enseguida con una fuente del sistema y la cambia cuando llega la tuya. `preload` adelanta la descarga. Usa formato WOFF2 y pocos pesos: una fuente variable suele reemplazar a varios archivos.",
      },
      {
        type: "term",
        term: "Preload",
        definition: "un aviso en el `head` que le pide al navegador descargar cuanto antes un archivo que va a necesitar pronto, como una fuente o la imagen principal.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Con `swap`, el cambio de fuente puede mover el texto y sumar CLS si las dos fuentes miden muy distinto. Elige una fuente de respaldo parecida. Y no hagas `preload` de todo: si todo es urgente, nada lo es.",
      },
      {
        type: "try",
        prompt: "Abre las DevTools en una página tuya, ve a Lighthouse, elige «Móvil» y analiza. Busca qué elemento marca como LCP y qué sugerencias da para mejorar.",
        answer: "Lighthouse muestra el elemento LCP (muchas veces una imagen o un título grande) y sugiere causas: imagen pesada o diferida, CSS que bloquea, fuentes lentas. INP depende sobre todo de JavaScript, pero una página con miles de elementos y selectores muy complejos también hacen más lento cada cambio de estilo.",
      },
      {
        type: "check",
        question: "Tu LCP es una foto grande en la parte de arriba con `loading=\"lazy\"` y sin `width` ni `height`. ¿Qué corriges primero?",
        options: [
          "Quitar `lazy`, agregar `width` y `height`, y servirla con `srcset` en tamaños adecuados.",
          "Agregar una animación de carga encima de la foto para que la espera se note menos.",
          "Pasar la foto a la parte de abajo de la página, donde `lazy` sí tiene sentido.",
        ],
        answer: 0,
        explanation: "La foto principal tiene que cargar cuanto antes y con el tamaño justo, y su espacio debe estar reservado. La animación no acelera nada y moverla cambia el diseño sin resolver el problema.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Una página rápida también necesita que la encuentren. En la próxima lección vas a escribir los metadatos que usan los buscadores y las redes sociales.",
      },
    ],
    keyTakeaways: [
      "LCP mide la carga, INP la respuesta y CLS la estabilidad; se evalúan en el percentil 75.",
      "Los datos de usuarios reales mandan; Lighthouse sirve para diagnosticar.",
      "CSS chico en el `head`, scripts con `defer` e imagen principal sin `lazy`.",
      "Fuentes WOFF2, pocas y con `font-display: swap`.",
    ],
  },
  // ─────────────────────────────────────────── 23
  {
    slug: "html-css-seo-y-metadatos",
    title: "SEO técnico y metadatos",
    summary: "Escribe title, descripción, URL canónica y Open Graph, agrega datos estructurados y controla qué indexan los buscadores con noindex y robots.txt.",
    skillId: "html-css",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "escribir los metadatos de una página, agregar datos estructurados y controlar qué indexan los buscadores.",
    blocks: [
      {
        type: "p",
        text: "Lanzas la tienda. Compartes un producto por WhatsApp y aparece solo el enlace, sin foto ni título. Buscas el producto en Google y aparece la página del carrito en lugar de la del producto. Nada de eso depende del diseño: depende de unas pocas etiquetas en el `head`.",
      },
      {
        type: "term",
        term: "SEO",
        definition: "por sus siglas en inglés, optimización para buscadores: lo que haces para que tus páginas aparezcan bien en Google y otros buscadores.",
      },
      { type: "h2", text: "Los metadatos esenciales" },
      {
        type: "code",
        lang: "html",
        code: `<title>Mochila urbana 20 L · Andes</title>
<meta name="description" content="Mochila impermeable con bolsillo para laptop de 15 pulgadas. Envío en 48 h.">
<link rel="canonical" href="https://andes.example/mochila-urbana-20l">

<meta property="og:title" content="Mochila urbana 20 L">
<meta property="og:description" content="Impermeable, con bolsillo para laptop.">
<meta property="og:image" content="https://andes.example/img/mochila-og.jpg">
<meta property="og:type" content="product">`,
      },
      {
        type: "list",
        items: [
          "`title`: el título azul del resultado. Único por página, con lo más importante primero.",
          "`description`: el texto debajo del título. No mejora la posición, pero sí decide si te eligen.",
          "`canonical`: cuál es la dirección oficial si la misma página tiene varias URL.",
          "Las etiquetas `og:` (Open Graph) definen la tarjeta que aparece al compartir en redes y mensajería.",
        ],
      },
      {
        type: "term",
        term: "URL canónica",
        definition: "la dirección que declaras como la versión oficial de una página, para que el buscador no trate como duplicadas las variantes con filtros o parámetros de campaña.",
      },
      {
        type: "check",
        question: "La misma ficha de producto se abre como `/mochila`, `/mochila?color=gris` y `/mochila?utm_source=mail`. ¿Qué evitas con `canonical`?",
        options: [
          "Que la página cargue lento por tener tres direcciones distintas para lo mismo.",
          "Que el buscador reparta la relevancia entre tres páginas «duplicadas».",
          "Que la gente comparta el enlace.",
        ],
        answer: 1,
        explanation: "Sin canónica, el buscador puede ver tres páginas casi iguales y no saber cuál mostrar. Con ella, todas suman a una sola dirección oficial.",
      },
      { type: "h2", text: "Datos estructurados" },
      {
        type: "p",
        text: "Los buscadores entienden mejor una página si les describes su contenido en un formato estándar: es un producto, cuesta tanto, hay stock. Se escribe en un bloque JSON dentro de un `script` y usa el vocabulario de schema.org. A cambio, Google puede mostrar resultados enriquecidos, con precio o estrellas.",
      },
      {
        type: "code",
        lang: "html",
        code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Mochila urbana 20 L",
  "image": "https://andes.example/img/mochila.jpg",
  "offers": { "@type": "Offer", "price": "45990", "priceCurrency": "ARS",
              "availability": "https://schema.org/InStock" }
}
</script>`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los datos estructurados tienen que coincidir con lo que se ve en la página. Poner un precio o estrellas que no aparecen para la persona va contra las reglas de Google y puede hacer que ignore tus datos.",
      },
      { type: "h2", text: "Qué se indexa y qué no" },
      {
        type: "callout",
        tone: "analogy",
        text: "`robots.txt` es un cartel en la puerta que dice «no pasar» al robot del buscador. `noindex` es una nota dentro de la habitación que dice «no me pongas en el catálogo». Si el cartel no deja entrar al robot, nunca lee la nota.",
      },
      {
        type: "p",
        text: "Para que el carrito, el panel de cuenta o los resultados de búsqueda interna no aparezcan en Google, usa `<meta name=\"robots\" content=\"noindex\">` en esas páginas. `robots.txt` sirve para que el robot no gaste tiempo en ciertas rutas, pero no garantiza que no aparezcan. Un archivo `sitemap.xml` le lista las páginas que sí quieres.",
      },
      {
        type: "try",
        prompt: "Revisa la página de un producto de cualquier tienda: haz clic derecho, «Ver código fuente», y busca `og:image`, `canonical` y `application/ld+json`. ¿Cuáles tiene?",
        answer: "La mayoría de las tiendas grandes tiene los tres. Si falta `og:image`, al compartirla aparece sin foto. Puedes probar cómo se ve un resultado enriquecido con la Prueba de resultados enriquecidos de Google pegando la dirección.",
      },
      {
        type: "check",
        question: "El carrito aparece en Google. Lo bloqueaste en `robots.txt` y sigue apareciendo. ¿Qué haces?",
        options: [
          "Bloquearlo también con una regla más específica en `robots.txt`.",
          "Quitar el bloqueo de `robots.txt` y agregar `noindex` en la página.",
          "Cambiar el `title` del carrito para que Google deje de mostrarlo en los resultados.",
        ],
        answer: 1,
        explanation: "Si el robot no puede entrar, nunca ve el `noindex`, y la página puede seguir listada por enlaces externos. Primero hay que dejarlo entrar para que lea la instrucción.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Todo lo que aprendiste suma también para el SEO: HTML semántico, buen `alt`, encabezados ordenados y una página rápida. En la última lección armas la lista de control antes de cada despliegue.",
      },
    ],
    keyTakeaways: [
      "`title` y `description` deciden cómo te ven en los resultados; únicos por página.",
      "`canonical` declara la dirección oficial y evita duplicados.",
      "Open Graph define la tarjeta al compartir; los datos estructurados describen el contenido.",
      "Para sacar una página de Google usa `noindex`, no solo `robots.txt`.",
    ],
  },
  // ─────────────────────────────────────────── 24
  {
    slug: "html-css-antes-de-publicar-calidad-y-seguridad",
    title: "Antes de publicar: pruebas, seguridad y errores comunes",
    summary: "Arma una lista de control antes de cada despliegue: validación, accesibilidad automática y manual, seguridad del HTML, caché de archivos y errores típicos.",
    skillId: "html-css",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "pasar una lista de control de calidad, accesibilidad y seguridad antes de cada despliegue de un sitio.",
    blocks: [
      {
        type: "p",
        text: "Viernes a la tarde. Subes el sitio nuevo y en una hora llegan los reportes: el menú no abre en Safari, el formulario de contacto no tiene etiquetas, la gente sigue viendo los estilos viejos y una librería cargada desde otro sitio dejó de funcionar. Todo se podía detectar antes.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la lista de control de un piloto antes de despegar. No es porque no sepa volar: es porque, con apuro, cualquiera se olvida de algo. Una lista corta y repetible vale más que la memoria del mejor del equipo.",
      },
      { type: "h2", text: "Pruebas: automáticas y manuales" },
      {
        type: "list",
        items: [
          "**Validador de HTML** del W3C: encuentra etiquetas mal cerradas e ids repetidos.",
          "**axe o Lighthouse**: detectan contraste bajo, `alt` faltantes o campos sin etiqueta.",
          "**Stylelint**: revisa el CSS con reglas del equipo, como prohibir `outline: none`.",
          "**Lighthouse CI**: corre las revisiones automáticamente en cada cambio del código y avisa si empeoran las métricas.",
        ],
      },
      {
        type: "p",
        text: "Las herramientas automáticas detectan solo una parte de los problemas de accesibilidad. Completa siempre con una revisión manual corta: recorrer con el teclado, hacer zoom al 200 %, probar a 320 píxeles de ancho y escuchar las pantallas clave con un lector de pantalla.",
      },
      {
        type: "check",
        question: "Lighthouse da 100 en accesibilidad. ¿Puedes asegurar que el sitio es accesible?",
        options: [
          "Sí: 100 es el máximo puntaje, y Lighthouse revisa una por una todas las pautas de WCAG que importan.",
          "No: las pruebas automáticas no detectan cosas como un orden de foco ilógico o un `alt` que no describe nada.",
          "Sí, si además pasa el validador de HTML, porque juntos cubren todo lo que puede fallar.",
        ],
        answer: 1,
        explanation: "Una herramienta puede ver que existe un `alt`, pero no si dice algo útil. Tampoco sabe si el orden del foco tiene sentido. El 100 es un buen piso, no una garantía.",
      },
      { type: "h2", text: "Seguridad en HTML y CSS" },
      {
        type: "term",
        term: "CSP",
        definition: "Content Security Policy: una cabecera que envía el servidor con la lista de orígenes desde donde la página puede cargar scripts, estilos e imágenes. Lo demás se bloquea.",
      },
      {
        type: "list",
        items: [
          "Una **CSP** limita el daño si alguien logra inyectar un script en tu página.",
          "Si cargas un archivo desde otro sitio, agrega `integrity` para que el navegador rechace un archivo modificado.",
          "Un `iframe` de terceros va con `sandbox`, que le quita permisos salvo los que habilites.",
          "Nunca pongas claves ni datos privados en el HTML o el CSS: cualquiera puede ver el código fuente.",
        ],
      },
      {
        type: "code",
        lang: "html",
        code: `<!-- El navegador comprueba la huella antes de ejecutarlo -->
<script src="https://cdn.example/libreria.min.js"
        integrity="sha384-…huella-del-archivo…"
        crossorigin="anonymous" defer></script>

<!-- Mapa de otro sitio, con permisos mínimos -->
<iframe src="https://mapas.example/sucursal" title="Mapa de la sucursal"
        sandbox="allow-scripts" loading="lazy"></iframe>`,
      },
      {
        type: "term",
        term: "Subresource Integrity",
        definition: "el atributo `integrity`: una huella del archivo esperado. Si el archivo que llega no coincide, por ejemplo porque alguien lo alteró en el servidor ajeno, el navegador no lo usa.",
      },
      { type: "h2", text: "Desplegar sin estilos viejos" },
      {
        type: "p",
        text: "Para que el sitio cargue rápido, los navegadores guardan una copia de tus archivos (la caché). El truco de los equipos profesionales: poner una huella en el nombre del archivo, como `estilos.3f9a2c.css`, y guardarlo en caché por mucho tiempo. Cada cambio genera un nombre nuevo, así nadie ve estilos viejos.",
      },
      {
        type: "p",
        text: "Las herramientas de construcción, como Vite o las de los frameworks, ya hacen esto, además de minificar (quitar espacios y comentarios). El servidor debe enviar los archivos comprimidos. Tú solo revisa que el HTML no quede en caché por mucho tiempo, porque es el que apunta a los nombres nuevos.",
      },
      {
        type: "compare",
        caption: "Errores comunes antes de publicar y cómo detectarlos",
        columns: ["Error", "Cómo lo detectas"],
        rows: [
          { label: "Accesibilidad", values: ["Foco invisible o `div` clicables", "Recorrer con Tab"] },
          { label: "Responsive", values: ["Scroll horizontal en teléfonos", "Probar a 320 píxeles de ancho"] },
          { label: "Rendimiento", values: ["Imagen principal con `lazy`", "Lighthouse en modo móvil"] },
          { label: "SEO", values: ["El mismo `title` en todas las páginas", "Revisar el `head` de cada plantilla"] },
          { label: "Despliegue", values: ["La gente ve estilos viejos", "Nombres con huella y caché del HTML corta"] },
        ],
      },
      {
        type: "try",
        prompt: "Arma tu propia lista de control de cinco puntos para antes de cada despliegue, usando lo que aprendiste en la ruta.",
        answer: "Una buena lista: 1) el validador y axe sin errores; 2) todo funciona con teclado y el foco se ve; 3) sin scroll horizontal a 320 píxeles; 4) Lighthouse móvil sin empeorar LCP ni CLS; 5) `title`, `description` y `canonical` correctos en las páginas nuevas. Lo ideal es automatizar lo que se pueda para que corra en cada cambio del código.",
      },
      {
        type: "check",
        question: "Cargas una librería desde un CDN, un servicio ajeno que distribuye archivos desde servidores en todo el mundo. ¿Qué te protege si alguien modifica ese archivo allí?",
        options: [
          "El atributo `defer`, que espera a que el archivo termine de bajar.",
          "El atributo `integrity` con la huella del archivo.",
          "Ponerla al final del `body`.",
        ],
        answer: 1,
        explanation: "`integrity` hace que el navegador compare el archivo con la huella que esperabas y lo rechace si cambió. `defer` y la posición solo cambian cuándo se ejecuta, no si es confiable.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes construir, revisar y publicar un sitio con HTML y CSS como en un equipo real. El paso natural es JavaScript, para agregar comportamiento, o Tailwind, si tu equipo usa ese framework de estilos.",
      },
    ],
    keyTakeaways: [
      "Combina pruebas automáticas (validador, axe, Lighthouse) con una revisión manual de teclado y zoom.",
      "Usa CSP, `integrity` en archivos ajenos y `sandbox` en iframes; nunca pongas secretos en el HTML.",
      "Nombres de archivo con huella y caché larga evitan que la gente vea estilos viejos.",
      "Una lista de control corta y repetible evita los errores de cada despliegue.",
    ],
  },
];

export default lessons;
