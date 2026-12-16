import type { Track } from "../types";

const track: Track = {
  slug: "html-css",
  title: "HTML y CSS modernos: de la semántica al diseño en producción",
  description:
    "Construye interfaces semánticas, accesibles y rápidas: HTML con significado, cascada, Flexbox, Grid, diseño responsive, CSS moderno, animaciones, rendimiento y SEO.",
  kind: "tecnologia",
  icon: "🎨",
  skillIds: ["html-css"],
  lessons: [
    {
      slug: "html-css-html-semantico-y-estructura",
      title: "HTML semántico: estructura, landmarks y encabezados",
      summary:
        "Estructura páginas con HTML semántico: landmarks, jerarquía de encabezados y elementos con significado para personas, buscadores y lectores de pantalla.",
      skillId: "html-css",
      level: "principiante",
      module: "Fundamentos",
      minutes: 14,
      blocks: [
        {
          type: "p",
          text: "HTML no es una herramienta para \"dibujar cajas\": es un lenguaje para describir **qué es** cada parte del contenido. Un navegador puede mostrar igual un `div` con estilos que un `button`, pero el segundo es enfocable con el teclado, se activa con Enter y Espacio, y un lector de pantalla lo anuncia como botón. La semántica es funcionalidad gratuita que pierdes cada vez que la sustituyes por `div`s.",
        },
        { type: "h2", text: "El documento mínimo correcto" },
        {
          type: "p",
          text: "Toda página empieza con `<!doctype html>`, que activa el modo estándar del navegador. El elemento raíz `html` debe declarar el idioma con `lang`, porque los lectores de pantalla eligen la pronunciación según ese atributo y los buscadores lo usan para clasificar la página. En el `head` van la codificación, el viewport para móviles y un `title` único y descriptivo.",
        },
        {
          type: "code",
          lang: "html",
          code: `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Curso de Flexbox · Forja</title>
  <meta name="description" content="Aprende Flexbox con ejemplos prácticos.">
  <link rel="stylesheet" href="/estilos.css">
</head>
<body>
  <a class="saltar" href="#contenido">Saltar al contenido</a>
  <header>
    <a href="/"><img src="/logo.svg" alt="Forja, inicio"></a>
    <nav aria-label="Principal">
      <ul>
        <li><a href="/rutas" aria-current="page">Rutas</a></li>
        <li><a href="/ejercicios">Ejercicios</a></li>
      </ul>
    </nav>
  </header>
  <main id="contenido">
    <article>
      <h1>Flexbox desde cero</h1>
      <p>Publicado el <time datetime="2026-03-10">10 de marzo de 2026</time>.</p>
      <section aria-labelledby="ejes">
        <h2 id="ejes">Eje principal y eje cruzado</h2>
        <p>...</p>
      </section>
    </article>
    <aside aria-label="Lecciones relacionadas">...</aside>
  </main>
  <footer>© 2026 Forja</footer>
</body>
</html>`,
          caption: "Esqueleto semántico con landmarks y un enlace para saltar la navegación.",
        },
        { type: "h2", text: "Landmarks: el mapa de la página" },
        {
          type: "p",
          text: "Los lectores de pantalla permiten saltar directamente entre regiones de la página, llamadas **landmarks**. Se crean con elementos semánticos y no necesitas ARIA para ellos:",
        },
        {
          type: "list",
          items: [
            "`header` (de nivel superior): cabecera del sitio, rol `banner`.",
            "`nav`: bloques de navegación importantes. Si hay varios, distínguelos con `aria-label`.",
            "`main`: el contenido principal. Debe haber **uno solo** visible por página.",
            "`aside`: contenido complementario, como enlaces relacionados.",
            "`footer` (de nivel superior): pie del sitio, rol `contentinfo`.",
            "`section` con un nombre accesible (`aria-labelledby`) y `form` con nombre se convierten también en regiones.",
          ],
        },
        {
          type: "p",
          text: "`article` representa contenido autónomo que tendría sentido fuera de la página: una entrada de blog, un comentario, una tarjeta de producto. `section` agrupa contenido temático que normalmente lleva su propio encabezado. Si solo necesitas un contenedor para dar estilo, `div` es la elección correcta: no todo tiene que ser semántico, pero lo que tiene significado debe expresarlo.",
        },
        { type: "h2", text: "La jerarquía de encabezados" },
        {
          type: "p",
          text: "Los encabezados `h1` a `h6` forman el índice de la página. Muchos usuarios de lectores de pantalla navegan saltando de encabezado en encabezado para hacerse una idea del contenido, igual que tú escaneas visualmente. Usa un único `h1` que describa la página y no te saltes niveles: después de un `h2` viene un `h3`, no un `h4`. El tamaño visual se controla con CSS, nunca eligiendo el nivel por cómo se ve.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un `div` con `onclick` no es un botón: no recibe foco, no responde al teclado y no se anuncia. Usa `button` para acciones y `a` con `href` para navegación. Es la regla más importante de HTML accesible.",
        },
        { type: "h2", text: "Elementos con significado que conviene conocer" },
        {
          type: "list",
          items: [
            "`time` con `datetime` para fechas legibles por máquinas.",
            "`figure` y `figcaption` para imágenes, gráficos o fragmentos de código con leyenda.",
            "`dl`, `dt` y `dd` para pares término-definición, como fichas técnicas.",
            "`details` y `summary` para contenido desplegable accesible sin JavaScript.",
            "`dialog` para ventanas modales nativas con gestión del foco y la tecla Escape.",
            "`strong` y `em` para importancia y énfasis; `b` e `i` solo para estilo sin significado adicional.",
          ],
        },
        {
          type: "p",
          text: "Valida tu marcado con el validador del W3C y revisa el árbol de accesibilidad en las DevTools de tu navegador: verás exactamente qué roles y nombres reciben las tecnologías de asistencia. Un HTML bien estructurado facilita el CSS, mejora el SEO y es la base de todo lo que verás en esta ruta.",
        },
      ],
      keyTakeaways: [
        "Declara `lang`, `charset`, `viewport` y un `title` descriptivo en cada página.",
        "Usa landmarks (`header`, `nav`, `main`, `aside`, `footer`) con un solo `main`.",
        "Un único `h1` y encabezados sin saltar niveles forman el índice de la página.",
        "`button` para acciones, `a` para navegación; nunca un `div` clicable.",
        "Elige elementos por su significado y controla el aspecto con CSS.",
      ],
    },
    {
      slug: "html-css-accesibilidad-web-wcag",
      title: "Accesibilidad web práctica: WCAG 2.2, ARIA y teclado",
      summary:
        "Haz interfaces accesibles según WCAG 2.2: textos alternativos, contraste, foco visible, navegación por teclado y el uso correcto de ARIA.",
      skillId: "html-css",
      level: "principiante",
      module: "Fundamentos",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "Alrededor de una de cada seis personas vive con alguna discapacidad, y todas usamos la web en condiciones limitantes: con el sol en la pantalla, con un brazo ocupado o con una conexión lenta. La accesibilidad no es un extra: en la Unión Europea, la **European Accessibility Act** la exige desde junio de 2025 a muchos servicios digitales, y en otros países existen normas similares. El estándar de referencia es **WCAG 2.2**, con el nivel AA como objetivo habitual.",
        },
        { type: "h2", text: "Los cuatro principios: POUR" },
        {
          type: "list",
          items: [
            "**Perceptible**: la información debe poder percibirse por más de un sentido (texto alternativo, subtítulos, contraste).",
            "**Operable**: todo debe poder usarse con teclado, con tiempo suficiente y sin provocar convulsiones.",
            "**Comprensible**: textos claros, comportamiento predecible y ayuda para evitar y corregir errores.",
            "**Robusto**: marcado válido que funcione con navegadores y tecnologías de asistencia actuales y futuras.",
          ],
        },
        { type: "h2", text: "Imágenes y texto alternativo" },
        {
          type: "p",
          text: "Toda `img` necesita un atributo `alt`. Si la imagen transmite información, describe esa información en contexto, no la imagen en sí: para un gráfico de ventas, el `alt` debe contener la conclusión, no \"gráfico de barras\". Si es puramente decorativa, usa `alt=\"\"` (vacío) para que los lectores de pantalla la ignoren. Si la imagen es un enlace, el `alt` debe describir el destino. Y nunca empieces con \"imagen de\": el lector ya lo anuncia.",
        },
        {
          type: "code",
          lang: "html",
          code: `<!-- Informativa: describe lo que aporta -->
<img src="ventas-q1.png" alt="Las ventas crecieron un 32 % en el primer trimestre, con marzo como mejor mes.">

<!-- Decorativa: alt vacío -->
<img src="ondas.svg" alt="">

<!-- Botón solo con icono: nombre accesible explícito -->
<button type="button" aria-label="Cerrar diálogo">
  <svg aria-hidden="true" focusable="false"><use href="#icono-x"></use></svg>
</button>

<!-- Región que anuncia cambios dinámicos -->
<p role="status" aria-live="polite" id="estado-carrito"></p>`,
        },
        { type: "h2", text: "Teclado y foco" },
        {
          type: "p",
          text: "Desconecta el ratón y recorre tu página con Tab, Shift+Tab, Enter, Espacio y las flechas. Todo lo interactivo debe ser alcanzable, en un orden lógico que siga el visual, y el elemento enfocado debe verse claramente. WCAG 2.2 añadió criterios específicos: el foco no puede quedar **oculto** bajo cabeceras fijas o banners de cookies, y los objetivos táctiles deben medir al menos 24 por 24 píxeles CSS.",
        },
        {
          type: "code",
          lang: "css",
          code: `/* Nunca quites el foco sin reemplazarlo */
:focus-visible {
  outline: 3px solid var(--color-foco, #1a73e8);
  outline-offset: 2px;
}

/* Evita que la cabecera fija tape el elemento enfocado o el destino de un ancla */
html { scroll-padding-top: 5rem; }

/* Enlace para saltar la navegación: visible al recibir foco */
.saltar { position: absolute; left: -9999px; }
.saltar:focus { left: 1rem; top: 1rem; }`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`outline: none` sin una alternativa es uno de los fallos de accesibilidad más frecuentes. Usa `:focus-visible`, que muestra el anillo de foco al navegar con teclado pero no al hacer clic con el ratón.",
        },
        { type: "h2", text: "Contraste y color" },
        {
          type: "p",
          text: "El nivel AA exige un contraste mínimo de **4,5:1** para texto normal y **3:1** para texto grande (unos 24 px, o 18,5 px en negrita) y para componentes de interfaz como bordes de campos o iconos. Además, el color nunca debe ser el único medio para transmitir información: un campo con error necesita también un icono o un texto, no solo un borde rojo. Las DevTools de Chrome y Firefox muestran la relación de contraste al inspeccionar un texto.",
        },
        { type: "h2", text: "ARIA: la primera regla es no usarlo" },
        {
          type: "p",
          text: "ARIA (Accessible Rich Internet Applications) añade roles, estados y propiedades para comunicar a las tecnologías de asistencia lo que HTML no puede expresar por sí solo. Pero **no añade comportamiento**: `role=\"button\"` en un `div` no lo hace enfocable ni reacciona al teclado. Por eso la primera regla de ARIA dice que, si existe un elemento nativo con la semántica y el comportamiento que necesitas, lo uses.",
        },
        {
          type: "list",
          items: [
            "`aria-label` y `aria-labelledby` dan nombre a elementos sin texto visible.",
            "`aria-describedby` asocia instrucciones o mensajes de error a un control.",
            "`aria-expanded`, `aria-pressed` y `aria-current` comunican estados.",
            "`aria-live` anuncia cambios dinámicos, como \"Producto añadido al carrito\".",
            "`aria-hidden=\"true\"` oculta contenido decorativo; nunca lo pongas en algo enfocable.",
          ],
        },
        {
          type: "p",
          text: "Las herramientas automáticas como axe o Lighthouse detectan solo una parte de los problemas. Combínalas con pruebas manuales de teclado, zoom al 200 % y al menos una pasada con un lector de pantalla: NVDA en Windows o VoiceOver en macOS e iOS.",
        },
      ],
      keyTakeaways: [
        "WCAG 2.2 AA es el objetivo habitual y, en muchos casos, una obligación legal.",
        "Todo `img` lleva `alt`: descriptivo si informa, vacío si decora.",
        "Todo debe funcionar con teclado y el foco debe ser visible y no quedar oculto.",
        "Contraste mínimo 4,5:1 en texto normal; nunca uses solo el color para informar.",
        "Prefiere HTML nativo; ARIA comunica semántica, pero no añade comportamiento.",
      ],
    },
    {
      slug: "html-css-formularios-accesibles-y-validacion",
      title: "Formularios accesibles: etiquetas, tipos de input y validación",
      summary:
        "Construye formularios usables y accesibles: label, tipos de input, autocomplete, agrupación con fieldset, validación nativa y mensajes de error claros.",
      skillId: "html-css",
      level: "principiante",
      module: "Fundamentos",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "Los formularios son el punto donde tu producto gana o pierde dinero: registro, pago, contacto. También son donde se concentran los peores problemas de accesibilidad. Un buen formulario se apoya en el HTML nativo, que aporta teclados móviles adecuados, autocompletado, validación y semántica sin una línea de JavaScript.",
        },
        { type: "h2", text: "Toda entrada necesita una etiqueta" },
        {
          type: "p",
          text: "Cada control necesita un `label` asociado mediante `for` e `id` (o envolviendo el control). La etiqueta da el **nombre accesible** que anuncia el lector de pantalla y, además, amplía el área clicable: tocar la etiqueta enfoca el campo o marca la casilla. El atributo `placeholder` **no** sustituye a la etiqueta: desaparece al escribir, suele tener poco contraste y muchos lectores no lo anuncian como nombre.",
        },
        {
          type: "code",
          lang: "html",
          code: `<form action="/registro" method="post" novalidate>
  <div class="campo">
    <label for="email">Correo electrónico</label>
    <input id="email" name="email" type="email" autocomplete="email" required
           aria-describedby="email-ayuda email-error">
    <p id="email-ayuda" class="ayuda">Te enviaremos un enlace de confirmación.</p>
    <p id="email-error" class="error" hidden>Escribe un correo con el formato nombre@dominio.com</p>
  </div>

  <div class="campo">
    <label for="clave">Contraseña</label>
    <input id="clave" name="clave" type="password" autocomplete="new-password"
           minlength="12" required>
  </div>

  <fieldset>
    <legend>¿Cómo prefieres que te contactemos?</legend>
    <label><input type="radio" name="contacto" value="email" checked> Correo</label>
    <label><input type="radio" name="contacto" value="sms"> SMS</label>
  </fieldset>

  <label><input type="checkbox" name="terminos" required> Acepto los términos</label>

  <button type="submit">Crear cuenta</button>
</form>`,
          caption: "Etiquetas asociadas, ayuda vinculada con aria-describedby y grupos con fieldset.",
        },
        { type: "h2", text: "El tipo correcto y autocomplete" },
        {
          type: "p",
          text: "El atributo `type` cambia el teclado en móviles y la validación nativa: `email`, `tel`, `url`, `number`, `date`, `search`. Para códigos numéricos que no son cantidades (códigos postales, PIN, tarjetas) usa `type=\"text\"` con `inputmode=\"numeric\"`, porque `type=\"number\"` añade flechas, acepta `e` y elimina ceros a la izquierda. El atributo `autocomplete` con valores estándar (`name`, `email`, `street-address`, `postal-code`, `cc-number`, `one-time-code`, `current-password`, `new-password`) permite al navegador y a los gestores de contraseñas rellenar los datos; además es un criterio de WCAG.",
        },
        { type: "h2", text: "Agrupar con fieldset y legend" },
        {
          type: "p",
          text: "Los grupos de radios o casillas que responden a una misma pregunta deben ir dentro de un `fieldset` con un `legend` que formule la pregunta. Así, el lector anuncia \"¿Cómo prefieres que te contactemos?, Correo, botón de opción, seleccionado\" en lugar de un \"Correo\" sin contexto. Todos los radios de un grupo comparten `name`, lo que también permite moverse entre ellos con las flechas.",
        },
        { type: "h2", text: "Validación: nativa, visible y en el servidor" },
        {
          type: "p",
          text: "Los atributos `required`, `minlength`, `maxlength`, `min`, `max`, `pattern` y `type` activan la validación del navegador, y CSS puede reaccionar con las pseudoclases `:invalid`, `:valid` y, mejor aún, `:user-invalid`, que solo se activa después de que el usuario haya interactuado con el campo, evitando marcar en rojo un formulario recién cargado.",
        },
        {
          type: "code",
          lang: "css",
          code: `input:user-invalid {
  border-color: #b3261e;
  background-image: url("/iconos/error.svg"); /* no depender solo del color */
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
}

.campo:has(input:user-invalid) .error {
  display: block;
}`,
        },
        {
          type: "p",
          text: "Muchos equipos usan `novalidate` en el formulario y muestran sus propios mensajes con la Constraint Validation API (`input.validity`, `setCustomValidity`), lo que permite textos más claros y consistentes. En ese caso, marca los campos con `aria-invalid=\"true\"` y asocia el mensaje con `aria-describedby`. Al enviar con errores, mueve el foco al primer campo inválido o a un resumen de errores al principio del formulario.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "La validación del cliente es una ayuda para el usuario, no una medida de seguridad: cualquiera puede saltársela con las DevTools o enviando la petición directamente. Valida **siempre** de nuevo en el servidor.",
        },
        { type: "h2", text: "Detalles que marcan la diferencia" },
        {
          type: "list",
          items: [
            "Indica qué campos son opcionales u obligatorios en el texto de la etiqueta, no solo con un asterisco de color.",
            "Usa `button type=\"submit\"` y `type=\"button\"` explícitos; un `button` dentro de un form envía por defecto.",
            "No bloquees pegar en campos de contraseña ni de confirmación: perjudica a los gestores de contraseñas.",
            "Pide solo los datos necesarios; cada campo extra reduce la conversión.",
            "Mantén los mensajes de error cerca del campo y explica cómo corregirlo.",
          ],
        },
      ],
      keyTakeaways: [
        "Cada control necesita un `label` asociado; `placeholder` no es una etiqueta.",
        "Elige `type`, `inputmode` y `autocomplete` correctos para cada dato.",
        "Agrupa opciones relacionadas con `fieldset` y `legend`.",
        "Usa validación nativa y `:user-invalid`, con mensajes asociados por `aria-describedby`.",
        "Valida siempre en el servidor: el cliente solo ayuda.",
      ],
    },
    {
      slug: "html-css-cascada-especificidad-y-modelo-de-caja",
      title: "La cascada, la especificidad y el modelo de caja en CSS",
      summary:
        "Entiende cómo decide CSS qué regla gana (cascada, especificidad, @layer) y cómo se calcula el tamaño de cada caja con box-sizing.",
      skillId: "html-css",
      level: "principiante",
      module: "Fundamentos",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "La mayoría de frustraciones con CSS (\"¿por qué no se aplica mi estilo?\", \"¿por qué esta caja mide más de lo que dije?\") se resuelven entendiendo dos mecanismos: la **cascada**, que decide qué declaración gana cuando varias compiten, y el **modelo de caja**, que define cómo se calcula el tamaño de cada elemento.",
        },
        { type: "h2", text: "Cómo decide la cascada" },
        {
          type: "p",
          text: "Cuando varias declaraciones asignan la misma propiedad al mismo elemento, el navegador las compara en este orden y se queda con la primera diferencia:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Origen e importancia**: estilos del navegador, del usuario y del autor; `!important` invierte el orden.",
            "**Contexto**: estilos dentro de un shadow DOM frente a los de fuera.",
            "**Capas** (`@layer`): las capas declaradas después ganan; los estilos fuera de capas ganan a todas.",
            "**Especificidad** del selector.",
            "**Orden de aparición**: a igualdad de todo lo anterior, gana la última.",
          ],
        },
        { type: "h2", text: "Especificidad" },
        {
          type: "p",
          text: "La especificidad se expresa como tres números (A, B, C): A cuenta los selectores de id, B las clases, atributos y pseudoclases, y C los elementos y pseudoelementos. Se comparan de izquierda a derecha: un solo id gana a cualquier cantidad de clases. Los estilos en línea (`style=\"...\"`) están por encima de todos los selectores.",
        },
        {
          type: "code",
          lang: "css",
          code: `p              { color: black; }  /* (0,0,1) */
.aviso         { color: orange; } /* (0,1,0) */
p.aviso        { color: brown; }  /* (0,1,1) */
#principal p   { color: red; }    /* (1,0,1) gana a todas las anteriores */

/* :is() toma la especificidad de su argumento más específico */
:is(#principal, .tarjeta) a { }   /* (1,0,1) */

/* :where() siempre aporta especificidad 0: ideal para estilos base */
:where(.prosa) h2 { margin-block: 1.5em 0.5em; }  /* (0,0,1) */`,
          caption: "Calcular la especificidad evita peleas con !important.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Mantén la especificidad baja y plana: estiliza con clases, evita ids en selectores y no anides selectores sin necesidad. Si te encuentras añadiendo `!important` para ganar, el problema suele estar en la arquitectura, no en esa regla.",
        },
        { type: "h2", text: "Capas de cascada con @layer" },
        {
          type: "p",
          text: "`@layer` permite ordenar bloques enteros de CSS por prioridad, independientemente de su especificidad. Es la forma moderna de integrar un reset, una librería de terceros y tus componentes sin que los selectores de la librería te obliguen a escalar especificidad.",
        },
        {
          type: "code",
          lang: "css",
          code: `@layer reset, terceros, base, componentes, utilidades;

@import url("libreria.css") layer(terceros);

@layer reset {
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; }
}

@layer componentes {
  .boton { padding: 0.5rem 1rem; border-radius: 0.5rem; }
}

@layer utilidades {
  .oculto { display: none; } /* gana a .boton aunque tenga la misma especificidad */
}`,
        },
        { type: "h2", text: "Herencia y valores" },
        {
          type: "p",
          text: "Algunas propiedades se **heredan** de padres a hijos (las de texto: `color`, `font-family`, `line-height`) y otras no (las de caja: `margin`, `border`, `background`). Las palabras clave `inherit`, `initial`, `unset` y `revert` permiten controlar esto. Aprovecha la herencia: define tipografía y color en `body` y deja que fluyan.",
        },
        { type: "h2", text: "El modelo de caja" },
        {
          type: "p",
          text: "Cada elemento genera una caja con cuatro áreas, de dentro hacia fuera: **contenido**, **padding** (relleno), **border** (borde) y **margin** (margen). Por defecto, `box-sizing: content-box` hace que `width` mida solo el contenido, así que una caja con `width: 300px`, `padding: 20px` y `border: 1px` ocupa 342 px. Con `box-sizing: border-box`, `width` incluye padding y borde, y la caja mide exactamente 300 px. Por eso casi todos los resets lo aplican globalmente.",
        },
        {
          type: "list",
          items: [
            "Los márgenes verticales entre bloques adyacentes **colapsan**: entre un margen inferior de 24 px y uno superior de 16 px queda 24 px, no 40. No ocurre dentro de contenedores flex o grid.",
            "`display` determina el tipo de caja: `block`, `inline`, `inline-block`, `flex`, `grid`, `none`.",
            "Usa propiedades lógicas (`margin-inline`, `padding-block`, `inline-size`) para que el diseño funcione también en idiomas que se escriben de derecha a izquierda.",
            "`overflow` decide qué pasa con el contenido que no cabe; `overflow: clip` recorta sin crear un contenedor de scroll.",
          ],
        },
        {
          type: "p",
          text: "En las DevTools, la pestaña Computed muestra el diagrama de la caja de cada elemento y qué regla aportó cada valor, con las declaraciones perdedoras tachadas. Es la herramienta número uno para depurar CSS: úsala antes de añadir más reglas.",
        },
      ],
      keyTakeaways: [
        "La cascada compara origen, capas, especificidad y orden, en ese orden.",
        "La especificidad (id, clase, elemento) se compara de izquierda a derecha; mantenla baja.",
        "`@layer` ordena bloques de CSS y `:where()` crea estilos base con especificidad cero.",
        "`box-sizing: border-box` hace que el ancho incluya padding y borde.",
        "Usa la pestaña Computed de DevTools para entender qué regla gana.",
      ],
    },
    {
      slug: "html-css-flexbox-layouts-en-una-dimension",
      title: "Flexbox: layouts en una dimensión sin dolores de cabeza",
      summary:
        "Domina Flexbox: ejes, justify-content, align-items, gap, flex-grow, flex-shrink, flex-basis y los patrones de layout más habituales.",
      skillId: "html-css",
      level: "intermedio",
      module: "Intermedio",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "Flexbox es el sistema de layout ideal para distribuir elementos en **una dimensión**: una fila o una columna. Barras de navegación, botones con icono, tarjetas que se reparten el espacio o un pie de página pegado al fondo son problemas de Flexbox. Para cuadrículas con filas y columnas a la vez, verás Grid en la siguiente lección.",
        },
        { type: "h2", text: "Contenedor, ítems y ejes" },
        {
          type: "p",
          text: "Al declarar `display: flex`, los hijos directos se convierten en **ítems flex**. El **eje principal** lo define `flex-direction` (`row` por defecto, o `column`), y el **eje cruzado** es el perpendicular. Casi toda la confusión con Flexbox viene de olvidar esto: `justify-content` alinea en el eje principal y `align-items` en el cruzado. Si cambias a `column`, sus efectos visuales se intercambian.",
        },
        {
          type: "code",
          lang: "css",
          code: `.barra {
  display: flex;
  align-items: center;          /* centra verticalmente (eje cruzado) */
  justify-content: space-between; /* reparte en horizontal (eje principal) */
  gap: 1rem;                    /* espacio entre ítems, sin márgenes */
  flex-wrap: wrap;              /* permite varias líneas si no cabe */
}

.barra .logo { margin-inline-end: auto; } /* empuja el resto a la derecha */

.centrado-total {
  display: flex;
  place-content: center;        /* justify-content + align-content */
  align-items: center;
  min-block-size: 100dvh;
}`,
        },
        { type: "h2", text: "flex-grow, flex-shrink y flex-basis" },
        {
          type: "p",
          text: "La propiedad abreviada `flex` controla cómo cada ítem reparte el espacio. `flex-basis` es el tamaño de partida; `flex-grow` indica qué proporción del espacio sobrante recibe; `flex-shrink`, cuánto cede cuando falta espacio. Algunos valores que conviene memorizar:",
        },
        {
          type: "list",
          items: [
            "`flex: 1` equivale a `1 1 0%`: todos los ítems parten de cero y se reparten el espacio a partes iguales.",
            "`flex: auto` equivale a `1 1 auto`: parten de su tamaño de contenido y reparten lo sobrante.",
            "`flex: none` equivale a `0 0 auto`: rígido, ni crece ni encoge (ideal para iconos y avatares).",
            "`flex: 0 0 15rem`: columna fija de 15rem, por ejemplo una barra lateral.",
          ],
        },
        {
          type: "code",
          lang: "css",
          code: `.layout {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
}
.layout > aside { flex: 1 1 15rem; }  /* lateral: base 15rem */
.layout > main  { flex: 999 1 30rem; min-inline-size: 0; }
/* Cuando no caben en una línea, el aside baja debajo: responsive sin media queries */`,
          caption: "El patrón \"sidebar\" intrínseco: se adapta solo al espacio disponible.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los ítems flex tienen `min-width: auto` por defecto: no encogen por debajo del ancho de su contenido. Un texto largo sin espacios o un `pre` desbordan el layout. Añade `min-width: 0` (o `min-inline-size: 0`) al ítem que deba poder encoger.",
        },
        { type: "h2", text: "Alineación individual y orden" },
        {
          type: "p",
          text: "`align-self` sobrescribe la alineación cruzada de un ítem concreto, y los márgenes `auto` absorben el espacio libre en esa dirección, lo que es la manera más sencilla de separar un grupo de elementos de otro. La propiedad `order` cambia el orden visual, pero **no** el orden del DOM, que es el que siguen el teclado y los lectores de pantalla. Úsala con mucha prudencia: si el orden visual y el de foco no coinciden, incumples WCAG.",
        },
        { type: "h2", text: "Patrones habituales" },
        {
          type: "list",
          items: [
            "**Pie de página pegado al fondo**: `body` con `display: flex; flex-direction: column; min-height: 100dvh` y `main { flex: 1 }`.",
            "**Media object**: imagen con `flex: none` y texto con `flex: 1`, alineados con `align-items: flex-start`.",
            "**Botones del mismo ancho en fila**: `flex: 1` en cada botón.",
            "**Etiquetas o chips**: `flex-wrap: wrap` y `gap` para que fluyan en varias líneas.",
            "**Tarjetas con el botón abajo**: tarjeta en `flex-direction: column` y el botón con `margin-block-start: auto`.",
          ],
        },
        {
          type: "p",
          text: "`gap` funciona en Flexbox en todos los navegadores modernos y sustituye los viejos trucos con márgenes negativos. Recuerda también que `align-content` solo tiene efecto cuando hay varias líneas (`flex-wrap: wrap`); con una sola línea, quien manda es `align-items`.",
        },
        {
          type: "p",
          text: "Para depurar, el inspector de Flexbox de las DevTools dibuja los ejes, el espacio libre y cuánto creció o encogió cada ítem. Si algo no encaja, revisa en este orden: la dirección del eje, el `flex-basis` real de cada ítem, el `min-width` automático y si hay `flex-wrap`. Con esa lista resolverás el 90 % de los casos.",
        },
      ],
      keyTakeaways: [
        "Flexbox distribuye en una dimensión; `flex-direction` define el eje principal.",
        "`justify-content` actúa en el eje principal y `align-items` en el cruzado.",
        "`flex: 1`, `flex: auto` y `flex: none` cubren la mayoría de necesidades.",
        "Añade `min-width: 0` a ítems que deban encoger por debajo de su contenido.",
        "`order` no cambia el orden de foco: evita desincronizar lo visual y el DOM.",
      ],
    },
    {
      slug: "html-css-css-grid-layouts-bidimensionales",
      title: "CSS Grid: layouts bidimensionales, áreas y subgrid",
      summary:
        "Crea layouts en filas y columnas con CSS Grid: fr, minmax, repeat, auto-fit, áreas con nombre, posicionamiento y subgrid.",
      skillId: "html-css",
      level: "intermedio",
      module: "Intermedio",
      minutes: 17,
      blocks: [
        {
          type: "p",
          text: "CSS Grid controla filas y columnas **a la vez**. Mientras que en Flexbox el contenido empuja al layout, en Grid defines primero la estructura y luego colocas los elementos en ella. Es la herramienta adecuada para el esqueleto de una página, galerías, dashboards y cualquier diseño donde los elementos deban alinearse en ambas direcciones.",
        },
        { type: "h2", text: "Definir la cuadrícula" },
        {
          type: "p",
          text: "Con `display: grid` y `grid-template-columns` defines las pistas (columnas). La unidad `fr` reparte el espacio sobrante en fracciones; `minmax(min, max)` fija límites; y `repeat()` evita repetir. Las filas que no defines se crean automáticamente (cuadrícula implícita) con el tamaño de `grid-auto-rows`.",
        },
        {
          type: "code",
          lang: "css",
          code: `/* Galería responsive sin media queries */
.galeria {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1.5rem;
}

/* Columnas fijas y fluidas mezcladas */
.app {
  display: grid;
  grid-template-columns: 16rem 1fr minmax(0, 20rem);
  grid-template-rows: auto 1fr auto;
  min-block-size: 100dvh;
}`,
          caption: "`repeat(auto-fit, minmax(...))` es probablemente la línea de Grid más útil.",
        },
        {
          type: "p",
          text: "La diferencia entre `auto-fit` y `auto-fill` aparece cuando hay pocos elementos: `auto-fill` mantiene las columnas vacías como huecos, mientras que `auto-fit` las colapsa y deja que los elementos existentes se estiren. El `min(100%, 16rem)` evita desbordamientos en pantallas más estrechas que 16rem.",
        },
        { type: "h2", text: "Áreas con nombre" },
        {
          type: "p",
          text: "`grid-template-areas` permite dibujar el layout con texto. Cada string es una fila y cada palabra una celda; los elementos se asignan con `grid-area`. Es muy legible y facilita reorganizar el diseño en distintos tamaños de pantalla cambiando solo el dibujo.",
        },
        {
          type: "code",
          lang: "css",
          code: `.pagina {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
  grid-template-areas:
    "cabecera"
    "principal"
    "lateral"
    "pie";
}

@media (min-width: 60rem) {
  .pagina {
    grid-template-columns: 1fr 18rem;
    grid-template-areas:
      "cabecera cabecera"
      "principal lateral"
      "pie       pie";
  }
}

.pagina > header { grid-area: cabecera; }
.pagina > main   { grid-area: principal; }
.pagina > aside  { grid-area: lateral; }
.pagina > footer { grid-area: pie; }`,
        },
        { type: "h2", text: "Colocar elementos por líneas" },
        {
          type: "p",
          text: "Las pistas están delimitadas por líneas numeradas desde 1 (y desde -1 por el final). `grid-column: 1 / -1` hace que un elemento ocupe todo el ancho; `grid-column: span 2` lo extiende dos columnas desde donde caiga. Con `grid-auto-flow: dense`, el algoritmo rellena huecos con elementos posteriores, útil en galerías tipo mosaico, pero cambia el orden visual respecto al DOM.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Para alinear dentro de las celdas tienes `justify-items` y `align-items` (en el contenedor) y `justify-self` y `align-self` (en cada elemento). `place-items: center` centra todo en ambos ejes con una sola línea.",
        },
        { type: "h2", text: "Subgrid: alinear entre componentes" },
        {
          type: "p",
          text: "Un problema clásico: varias tarjetas en fila, cada una con título, texto y botón, y los títulos tienen longitudes distintas, así que los botones quedan desalineados. Con `grid-template-rows: subgrid`, cada tarjeta hereda las filas de la cuadrícula padre, y todas las tarjetas comparten la altura de cada fila. Subgrid está disponible en todos los navegadores principales desde 2023.",
        },
        {
          type: "code",
          lang: "css",
          code: `.tarjetas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 1.5rem;
}
.tarjeta {
  display: grid;
  grid-row: span 3;                 /* título, texto, acción */
  grid-template-rows: subgrid;      /* comparte las filas con sus hermanas */
  gap: 0.75rem;
}`,
        },
        { type: "h2", text: "¿Grid o Flexbox?" },
        {
          type: "list",
          items: [
            "Usa **Grid** cuando el diseño manda: columnas y filas definidas, alineación en dos ejes, áreas.",
            "Usa **Flexbox** cuando el contenido manda: elementos de tamaño variable en una línea que deben repartirse el espacio.",
            "Combínalos sin problema: Grid para el esqueleto de la página y Flexbox dentro de cada componente.",
            "Recuerda que reordenar visualmente con áreas o `order` no cambia el orden de lectura ni de foco.",
          ],
        },
        {
          type: "p",
          text: "Un último consejo sobre tamaños: `1fr` equivale en realidad a `minmax(auto, 1fr)`, así que una columna no encoge por debajo del ancho mínimo de su contenido. Si una tabla o un bloque de código desborda tu cuadrícula, cambia `1fr` por `minmax(0, 1fr)`. Es el equivalente en Grid del `min-width: 0` de Flexbox y la causa de muchos scrolls horizontales misteriosos.",
        },
        {
          type: "p",
          text: "Las DevTools muestran una superposición de la cuadrícula con los números de línea y los nombres de áreas. Actívala siempre que trabajes con Grid: entender dónde están las líneas resuelve casi todos los problemas de colocación.",
        },
      ],
      keyTakeaways: [
        "Grid controla filas y columnas a la vez; defines la estructura y colocas el contenido.",
        "`repeat(auto-fit, minmax(min(100%, X), 1fr))` crea galerías responsive sin media queries.",
        "`grid-template-areas` describe el layout de forma legible y fácil de reorganizar.",
        "`grid-column: 1 / -1` ocupa todo el ancho; `span` extiende celdas.",
        "Subgrid alinea los elementos internos de componentes hermanos.",
      ],
    },
    {
      slug: "html-css-diseno-responsive-y-mobile-first",
      title: "Diseño responsive: mobile first, unidades fluidas e imágenes adaptables",
      summary:
        "Diseña interfaces que se adaptan a cualquier pantalla: mobile first, media queries modernas, clamp(), unidades de viewport, srcset y picture.",
      skillId: "html-css",
      level: "intermedio",
      module: "Intermedio",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "Más de la mitad del tráfico web llega desde móviles, y entre un teléfono plegable y un monitor ultrapanorámico hay infinidad de tamaños. Diseñar para \"móvil, tablet y escritorio\" ya no basta: el objetivo es que el diseño fluya entre todos ellos, con pocos puntos de ruptura y apoyándose en el comportamiento intrínseco de Flexbox y Grid.",
        },
        { type: "h2", text: "Mobile first" },
        {
          type: "p",
          text: "Escribe primero los estilos para la pantalla más estrecha, que suelen ser los más simples (una columna), y añade complejidad con media queries de `min-width`. Así el CSS base es pequeño, los móviles no descargan reglas que luego sobrescriben, y te obliga a priorizar el contenido. Recuerda que nada funciona sin la etiqueta `meta name=\"viewport\"` con `width=device-width, initial-scale=1`.",
        },
        {
          type: "code",
          lang: "css",
          code: `.productos { display: grid; gap: 1rem; }

@media (width >= 40rem) {
  .productos { grid-template-columns: repeat(2, 1fr); }
}

@media (width >= 64rem) {
  .productos { grid-template-columns: repeat(4, 1fr); }
}

/* Capacidades del dispositivo, no solo tamaño */
@media (hover: hover) and (pointer: fine) {
  .tarjeta:hover { transform: translateY(-2px); }
}

@media (prefers-color-scheme: dark) {
  :root { --fondo: #121212; --texto: #e8e8e8; }
}`,
          caption: "Sintaxis de rango (`width >= 40rem`) y media features de capacidad.",
        },
        {
          type: "p",
          text: "Expresa los puntos de ruptura en `rem` o `em`, no en píxeles: así respetan el tamaño de letra que el usuario haya configurado en su navegador. Y elígelos donde **tu contenido** se rompe, no según modelos de dispositivos concretos.",
        },
        { type: "h2", text: "Unidades y tipografía fluida" },
        {
          type: "list",
          items: [
            "`rem`: relativo al tamaño de letra raíz; úsalo para tipografía y espaciados.",
            "`em`: relativo al tamaño de letra del propio elemento; útil en componentes que escalan con su texto.",
            "`%` y `fr`: relativos al contenedor.",
            "`dvh`, `svh`, `lvh`: alturas de viewport dinámica, pequeña y grande. `100vh` en móviles no tiene en cuenta la barra del navegador; `100dvh` sí.",
            "`ch`: ancho del carácter 0; `max-inline-size: 65ch` da una longitud de línea cómoda para leer.",
          ],
        },
        {
          type: "code",
          lang: "css",
          code: `:root {
  /* crece de 1rem a 1.25rem entre viewports pequeños y grandes */
  font-size: clamp(1rem, 0.9rem + 0.4vw, 1.25rem);
}

h1 { font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3.5rem); line-height: 1.1; }

.contenedor {
  inline-size: min(100% - 2rem, 72rem); /* margen lateral en móvil, máximo en escritorio */
  margin-inline: auto;
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca uses solo `vw` para el tamaño de letra (`font-size: 4vw`): el texto no crece con el zoom del navegador e incumple WCAG 1.4.4. Combínalo siempre con `rem` dentro de `clamp()` para que el zoom siga funcionando.",
        },
        { type: "h2", text: "Imágenes responsive" },
        {
          type: "p",
          text: "Servir una imagen de 2400 px a un móvil desperdicia datos y empeora el LCP. Con `srcset` ofreces varias resoluciones y con `sizes` le dices al navegador qué ancho ocupará la imagen; él elige la mejor según la pantalla y la densidad de píxeles. `picture` con varias `source` sirve para cambiar de formato (AVIF, WebP) o de encuadre (dirección de arte).",
        },
        {
          type: "code",
          lang: "html",
          code: `<picture>
  <source type="image/avif" srcset="/img/sala-800.avif 800w, /img/sala-1600.avif 1600w"
          sizes="(width >= 64rem) 50vw, 100vw">
  <img src="/img/sala-800.jpg"
       srcset="/img/sala-800.jpg 800w, /img/sala-1600.jpg 1600w"
       sizes="(width >= 64rem) 50vw, 100vw"
       width="1600" height="900"
       alt="Sala de estar luminosa con sofá gris y plantas"
       loading="lazy" decoding="async">
</picture>`,
        },
        {
          type: "p",
          text: "Los atributos `width` y `height` permiten al navegador reservar el espacio con la relación de aspecto correcta antes de descargar la imagen, evitando saltos de layout (CLS). En CSS, `img { max-inline-size: 100%; block-size: auto; }` hace que se adapte al contenedor. Usa `loading=\"lazy\"` en imágenes fuera de la primera pantalla, pero **nunca** en la imagen principal visible al cargar.",
        },
        { type: "h2", text: "Probar de verdad" },
        {
          type: "p",
          text: "El modo dispositivo de las DevTools es un buen comienzo, pero prueba también en teléfonos reales, con zoom al 200 % y con texto grande en los ajustes del sistema. WCAG 1.4.10 (Reflow) exige que el contenido funcione a 320 px de ancho sin scroll horizontal: arrastra la ventana hasta ese tamaño y comprueba que nada se corta.",
        },
      ],
      keyTakeaways: [
        "Escribe mobile first y añade complejidad con `min-width` en `rem`.",
        "Usa media features de capacidad (`hover`, `pointer`, `prefers-color-scheme`).",
        "`clamp()` con `rem` + `vw` crea tipografía fluida que respeta el zoom.",
        "`srcset`, `sizes` y `picture` sirven la imagen adecuada; `width` y `height` evitan CLS.",
        "Prueba a 320 px de ancho y con zoom al 200 %.",
      ],
    },
    {
      slug: "html-css-custom-properties-y-arquitectura-css",
      title: "Custom properties y arquitectura CSS: tokens, temas y nesting",
      summary:
        "Usa variables CSS para crear sistemas de diseño con tokens y temas, organiza tu CSS con nesting, @layer y convenciones que escalan.",
      skillId: "html-css",
      level: "intermedio",
      module: "Intermedio",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "A medida que un proyecto crece, el CSS tiende a convertirse en una colección de valores mágicos repetidos y reglas que nadie se atreve a borrar. Las **custom properties** (variables CSS) y una arquitectura clara son las herramientas para evitarlo. A diferencia de las variables de Sass, las custom properties existen en tiempo de ejecución: se heredan, se pueden cambiar con media queries, con JavaScript o por componente.",
        },
        { type: "h2", text: "Declarar y usar custom properties" },
        {
          type: "p",
          text: "Se declaran con dos guiones (`--color-primario`) dentro de cualquier selector y se leen con `var()`, que admite un valor de respaldo. Como se heredan, lo habitual es definir los tokens globales en `:root` y sobrescribirlos en contextos concretos.",
        },
        {
          type: "code",
          lang: "css",
          code: `:root {
  /* Tokens primitivos */
  --azul-600: oklch(52% 0.18 255);
  --gris-50: oklch(98% 0 0);
  --gris-900: oklch(20% 0 0);
  --espacio-1: 0.25rem;
  --espacio-4: 1rem;
  --radio: 0.5rem;

  /* Tokens semánticos: lo que usan los componentes */
  --color-fondo: var(--gris-50);
  --color-texto: var(--gris-900);
  --color-accion: var(--azul-600);
  color-scheme: light dark;
}

[data-tema="oscuro"] {
  --color-fondo: var(--gris-900);
  --color-texto: var(--gris-50);
}

.boton {
  --boton-relleno: var(--espacio-4);
  padding: calc(var(--boton-relleno) / 2) var(--boton-relleno);
  border-radius: var(--radio);
  background: var(--color-accion);
  color: white;
}
.boton--compacto { --boton-relleno: var(--espacio-1); }`,
          caption: "Tokens primitivos, semánticos y variables de componente.",
        },
        {
          type: "p",
          text: "Separar tokens **primitivos** (la paleta) de tokens **semánticos** (para qué se usa cada color) es lo que hace posible el modo oscuro o un rebranding: cambias el mapeo semántico y todos los componentes se actualizan. El espacio de color `oklch()` facilita crear paletas con luminosidad perceptiblemente uniforme, y la función `light-dark()` permite elegir un valor según el esquema de color activo.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Con `@property` puedes registrar una custom property con tipo, valor inicial y si se hereda: `@property --angulo { syntax: \"<angle>\"; inherits: false; initial-value: 0deg; }`. Así el navegador puede animarla, algo imposible con variables sin tipo.",
        },
        { type: "h2", text: "Nesting nativo" },
        {
          type: "p",
          text: "Desde 2023, todos los navegadores modernos soportan el anidamiento de CSS sin preprocesador. El carácter `&` representa el selector padre. Úsalo para agrupar estados y variantes de un componente, pero evita anidar más de dos o tres niveles: cada nivel aumenta la especificidad y acopla tu CSS a la estructura del HTML.",
        },
        {
          type: "code",
          lang: "css",
          code: `.tarjeta {
  padding: var(--espacio-4);
  border: 1px solid color-mix(in oklch, var(--color-texto) 15%, transparent);

  & h3 { margin-block-start: 0; }

  &:hover { border-color: var(--color-accion); }

  &.destacada { background: color-mix(in oklch, var(--color-accion) 8%, var(--color-fondo)); }

  @media (width >= 48rem) {
    padding: calc(var(--espacio-4) * 2);
  }
}`,
        },
        { type: "h2", text: "Organizar el CSS de un proyecto" },
        {
          type: "p",
          text: "No hay una arquitectura única, pero las que funcionan comparten principios: especificidad baja y predecible, componentes aislados y un orden claro de prioridad. Una estructura moderna y sencilla combina `@layer` con componentes nombrados de forma consistente:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "`reset`: normalización mínima (`box-sizing`, márgenes, medios responsive).",
            "`tokens`: custom properties globales y temas.",
            "`base`: estilos de elementos HTML (tipografía, enlaces, formularios) con `:where()` para especificidad baja.",
            "`layout`: primitivas reutilizables como `.pila`, `.cluster` o `.contenedor`.",
            "`componentes`: un bloque por componente, con una convención de nombres como BEM (`.tarjeta__titulo`, `.tarjeta--destacada`).",
            "`utilidades`: clases de una sola responsabilidad que deben ganar siempre (`.visualmente-oculto`).",
          ],
        },
        {
          type: "p",
          text: "Si trabajas con frameworks de componentes, CSS Modules o los estilos con scope de Vue y Svelte resuelven el aislamiento automáticamente; en ese caso, los tokens globales en custom properties son el puente que mantiene la coherencia visual. Las librerías de utilidades como Tailwind también se construyen sobre custom properties y `@layer` en sus versiones actuales.",
        },
        { type: "h2", text: "Buenas prácticas" },
        {
          type: "list",
          items: [
            "Nombra los tokens por su propósito (`--color-peligro`), no por su valor (`--rojo-claro`), en la capa semántica.",
            "Incluye valores de respaldo en `var()` en componentes que puedan usarse fuera de tu sistema.",
            "Cambiar una custom property en un elemento con muchos descendientes recalcula estilos de todo el subárbol: en animaciones, cámbiala en el elemento más bajo posible.",
            "Usa Stylelint para detectar valores repetidos, selectores demasiado específicos y propiedades desconocidas.",
          ],
        },
      ],
      keyTakeaways: [
        "Las custom properties se heredan y cambian en tiempo de ejecución, a diferencia de las variables de Sass.",
        "Separa tokens primitivos de semánticos para soportar temas y rebranding.",
        "`@property` registra variables con tipo y permite animarlas.",
        "El nesting nativo agrupa variantes, pero no anides más de dos o tres niveles.",
        "Organiza el CSS en capas: reset, tokens, base, layout, componentes y utilidades.",
      ],
    },
    {
      slug: "html-css-container-queries-has-y-css-moderno",
      title: "CSS moderno: container queries, :has(), selectores y nuevas funciones",
      summary:
        "Aprovecha el CSS de 2026: container queries, el selector :has(), :is() y :where(), color-mix, anchor positioning y el elemento popover.",
      skillId: "html-css",
      level: "avanzado",
      module: "Avanzado",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "En los últimos años CSS ha incorporado capacidades que antes requerían JavaScript o eran directamente imposibles. Container queries, el selector `:has()` y el posicionamiento por anclas cambian la forma de diseñar componentes. Todas las que verás aquí, salvo que se indique lo contrario, funcionan en las versiones actuales de Chrome, Edge, Firefox y Safari.",
        },
        { type: "h2", text: "Container queries: componentes que se adaptan a su contenedor" },
        {
          type: "p",
          text: "Las media queries preguntan por el tamaño del **viewport**, pero un componente no sabe dónde lo van a colocar: la misma tarjeta puede estar en una columna estrecha o en una zona ancha. Las **container queries** permiten que el componente reaccione al tamaño de su contenedor. Primero marcas un ancestro como contenedor con `container-type`, y luego consultas con `@container`.",
        },
        {
          type: "code",
          lang: "css",
          code: `.zona-tarjeta {
  container-type: inline-size;   /* consulta su ancho */
  container-name: tarjeta;
}

.tarjeta { display: grid; gap: 1rem; }

@container tarjeta (inline-size >= 30rem) {
  .tarjeta {
    grid-template-columns: 10rem 1fr;  /* imagen a la izquierda */
  }
}

/* Unidades relativas al contenedor: cqi = 1% del ancho del contenedor */
.tarjeta h3 { font-size: clamp(1rem, 4cqi, 1.5rem); }`,
          caption: "La tarjeta cambia de layout según el espacio que le da su contenedor.",
        },
        {
          type: "p",
          text: "Una regla importante: un elemento no puede consultar su propio tamaño, solo el de un ancestro contenedor. Por eso se suele envolver el componente o marcar como contenedor la celda del grid donde vive. `container-type: inline-size` aplica contención de tamaño en el eje inline, así que el contenedor no puede depender del ancho de sus hijos.",
        },
        { type: "h2", text: ":has(), el selector padre" },
        {
          type: "p",
          text: "Durante años no hubo forma de seleccionar un elemento según lo que contiene. `:has()` lo resuelve, y va mucho más allá de un \"selector padre\": permite estilizar según el estado de hermanos o descendientes, sin JavaScript.",
        },
        {
          type: "code",
          lang: "css",
          code: `/* Tarjeta con imagen: layout distinto */
.tarjeta:has(> img) { grid-template-rows: 12rem auto; }

/* Campo con error: resalta toda la fila del formulario */
.campo:has(:user-invalid) label { color: var(--color-peligro); }

/* Bloquea el scroll de la página mientras haya un diálogo modal abierto */
html:has(dialog[open]) { overflow: hidden; }

/* Encabezado seguido de un párrafo (hermano siguiente) */
h2:has(+ p) { margin-block-end: 0.25rem; }

/* Formulario con algún campo vacío obligatorio: atenúa el botón */
form:has(:required:placeholder-shown) button[type="submit"] { opacity: 0.6; }`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`:has()` es potente pero puede ser costoso si lo usas con selectores muy amplios, como `body:has(*:hover)`, porque obliga a reevaluar mucho árbol con cada cambio. Ánclalo a componentes concretos y usa combinadores directos (`>`, `+`) cuando puedas.",
        },
        { type: "h2", text: ":is(), :where() y :not() con listas" },
        {
          type: "p",
          text: "`:is()` agrupa selectores y reduce repetición: `:is(h1, h2, h3):hover`. Toma la especificidad del argumento más específico. `:where()` hace lo mismo pero con especificidad cero, perfecto para estilos por defecto que cualquier clase pueda sobrescribir. `:not()` acepta listas: `a:not(.boton, [aria-current])`. Ambos ignoran los selectores inválidos de la lista en lugar de invalidar toda la regla.",
        },
        { type: "h2", text: "Color moderno" },
        {
          type: "list",
          items: [
            "`oklch(L C H)`: color perceptualmente uniforme; cambiar la luminosidad no altera el tono percibido.",
            "`color-mix(in oklch, var(--accion) 20%, white)`: mezcla colores para crear variantes sin definirlas a mano.",
            "Sintaxis relativa: `oklch(from var(--accion) calc(l - 0.1) c h)` oscurece un color a partir de otro.",
            "`light-dark(#111, #eee)`: elige valor según el `color-scheme` activo.",
            "`accent-color` tiñe casillas, radios y barras de progreso nativas con tu color de marca.",
          ],
        },
        { type: "h2", text: "Popover y anchor positioning" },
        {
          type: "p",
          text: "El atributo `popover` convierte cualquier elemento en una capa superior (top layer) que se abre con un botón con `popovertarget`, se cierra con Escape o al hacer clic fuera, y gestiona el foco sin JavaScript. Combinado con **anchor positioning**, puedes posicionar el popover relativo a su botón y dejar que el navegador lo voltee si no cabe. Anchor positioning llegó a Chrome y Edge en 2024 y se está extendiendo al resto de navegadores, así que comprueba el soporte y ofrece una posición de respaldo.",
        },
        {
          type: "code",
          lang: "html",
          code: `<button popovertarget="menu-usuario" class="disparador">Mi cuenta</button>
<div id="menu-usuario" popover>
  <a href="/perfil">Perfil</a>
  <a href="/salir">Cerrar sesión</a>
</div>

<style>
  .disparador { anchor-name: --cuenta; }
  #menu-usuario {
    position-anchor: --cuenta;
    position-area: bottom span-left;
    position-try-fallbacks: flip-block;
    margin: 0.25rem 0 0;
  }
</style>`,
        },
        { type: "h2", text: "Adoptar novedades con seguridad" },
        {
          type: "p",
          text: "Usa `@supports` para aplicar mejoras progresivas: `@supports (anchor-name: --x) { ... }` o `@supports selector(:has(a)) { ... }`. Diseña primero una versión base funcional y añade las capacidades nuevas como mejora. Consulta la iniciativa **Baseline** en MDN y en caniuse: indica qué funciones están disponibles en todos los navegadores principales (\"Baseline newly available\") y cuáles llevan al menos 30 meses así (\"widely available\").",
        },
      ],
      keyTakeaways: [
        "Las container queries adaptan componentes al tamaño de su contenedor, no del viewport.",
        "`:has()` selecciona según descendientes o hermanos; ánclalo a componentes concretos.",
        "`:where()` aporta especificidad cero; `:is()` la del argumento más específico.",
        "`oklch()`, `color-mix()` y `light-dark()` simplifican paletas y temas.",
        "Usa `@supports` y Baseline para adoptar novedades como mejora progresiva.",
      ],
    },
    {
      slug: "html-css-animaciones-transiciones-y-movimiento-reducido",
      title: "Animaciones y transiciones en CSS con rendimiento y accesibilidad",
      summary:
        "Crea transiciones y animaciones fluidas a 60 fps, entiende qué propiedades animar, view transitions, scroll-driven animations y prefers-reduced-motion.",
      skillId: "html-css",
      level: "avanzado",
      module: "Avanzado",
      minutes: 17,
      blocks: [
        {
          type: "p",
          text: "Una buena animación comunica: indica de dónde viene un elemento, confirma una acción o guía la atención. Una mala animación distrae, ralentiza la interfaz o, en el peor caso, provoca mareos a personas con trastornos vestibulares. En esta lección aprenderás a animar con CSS de forma fluida, con intención y respetando las preferencias del usuario.",
        },
        { type: "h2", text: "Transiciones" },
        {
          type: "p",
          text: "Una `transition` interpola una propiedad entre dos estados, por ejemplo entre el estado normal y `:hover`. Especifica siempre las propiedades concretas en lugar de `all`, que anima cambios inesperados y es más costoso. La duración adecuada para microinteracciones está entre 150 y 300 ms; más largo resulta lento, más corto no se percibe.",
        },
        {
          type: "code",
          lang: "css",
          code: `.boton {
  transition:
    background-color 200ms ease-out,
    transform 150ms ease-out;
}
.boton:hover { background-color: var(--color-accion-hover); }
.boton:active { transform: scale(0.97); }

/* Animar la aparición de un elemento que pasa de display:none */
.aviso {
  transition: opacity 250ms, display 250ms allow-discrete;
  opacity: 1;
  @starting-style { opacity: 0; }
}
.aviso[hidden] { display: none; opacity: 0; }`,
          caption: "`@starting-style` y `allow-discrete` permiten animar entradas y salidas.",
        },
        { type: "h2", text: "Animaciones con @keyframes" },
        {
          type: "p",
          text: "Para animaciones con varios pasos, que se repiten o que arrancan solas, define `@keyframes` y aplícalos con `animation`. Las propiedades clave son la duración, la función de tiempo (`ease`, `linear`, `cubic-bezier()` o la nueva `linear()` para curvas tipo rebote), el número de iteraciones y `animation-fill-mode`, que decide si el elemento conserva el estado final.",
        },
        {
          type: "code",
          lang: "css",
          code: `@keyframes girar { to { rotate: 1turn; } }

.cargando {
  inline-size: 2rem;
  aspect-ratio: 1;
  border: 3px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: girar 800ms linear infinite;
}`,
        },
        { type: "h2", text: "Qué propiedades animar" },
        {
          type: "p",
          text: "Para entender el rendimiento hay que conocer el pipeline del navegador: **estilo → layout → paint → composite**. Animar `width`, `height`, `top` o `margin` obliga a recalcular el layout en cada fotograma; animar `background-color` o `box-shadow` requiere repintar. En cambio, `transform` (incluidas las propiedades individuales `translate`, `scale` y `rotate`) y `opacity` se resuelven en la fase de composición, a menudo en la GPU, sin tocar el layout.",
        },
        {
          type: "list",
          items: [
            "Para mover, usa `translate` en vez de `left` o `top`.",
            "Para cambiar tamaño visualmente, usa `scale`; para expandir alturas, considera `grid-template-rows: 0fr` a `1fr` o `interpolate-size: allow-keywords`.",
            "Usa `will-change: transform` solo en elementos que vayan a animarse pronto y quítalo después: cada capa extra consume memoria.",
            "Mide con el panel Performance: busca fotogramas de más de 16 ms y eventos de layout durante la animación.",
          ],
        },
        { type: "h2", text: "Respetar prefers-reduced-motion" },
        {
          type: "p",
          text: "Muchas personas activan \"reducir movimiento\" en su sistema operativo porque los desplazamientos grandes, el parallax o los zooms les provocan mareos, náuseas o migrañas. La media query `prefers-reduced-motion: reduce` te permite respetarlo. Reducir no significa eliminar todo: sustituye movimientos grandes por fundidos suaves y conserva las transiciones que aportan información.",
        },
        {
          type: "code",
          lang: "css",
          code: `/* Enfoque recomendado: el movimiento solo se añade si el usuario no pidió reducirlo */
@media (prefers-reduced-motion: no-preference) {
  .tarjeta { transition: translate 300ms ease-out; }
  .tarjeta:hover { translate: 0 -4px; }
  html { scroll-behavior: smooth; }
}

/* Red de seguridad global */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "WCAG 2.3.3 recomienda poder desactivar animaciones activadas por interacción, y WCAG 2.2.2 exige poder pausar cualquier movimiento automático que dure más de 5 segundos, como carruseles. Además, nada debe destellar más de tres veces por segundo.",
        },
        { type: "h2", text: "View transitions y animaciones ligadas al scroll" },
        {
          type: "p",
          text: "La **View Transitions API** anima el cambio entre dos estados del DOM, o entre dos páginas de un sitio multipágina con `@view-transition { navigation: auto; }`. El navegador captura el estado anterior y el nuevo y los funde; con `view-transition-name` puedes hacer que un elemento \"viaje\" de una posición a otra. Las **scroll-driven animations** (`animation-timeline: scroll()` o `view()`) vinculan el progreso de una animación al desplazamiento, por ejemplo una barra de progreso de lectura, sin JavaScript y fuera del hilo principal.",
        },
        {
          type: "code",
          lang: "css",
          code: `.progreso-lectura {
  position: fixed;
  inset: 0 0 auto;
  block-size: 4px;
  background: var(--color-accion);
  transform-origin: left;
  animation: crecer linear both;
  animation-timeline: scroll(root);
}
@keyframes crecer { from { scale: 0 1; } to { scale: 1 1; } }`,
        },
      ],
      keyTakeaways: [
        "Transiciona propiedades concretas, no `all`, con duraciones de 150–300 ms.",
        "Anima `transform` y `opacity`; evita animar propiedades que provocan layout.",
        "Respeta `prefers-reduced-motion` añadiendo el movimiento solo con `no-preference`.",
        "Permite pausar movimientos automáticos de más de 5 segundos.",
        "View transitions y scroll-driven animations ofrecen efectos ricos sin JavaScript.",
      ],
    },
    {
      slug: "html-css-rendimiento-web-y-core-web-vitals",
      title: "Rendimiento web con HTML y CSS: Core Web Vitals en producción",
      summary:
        "Optimiza LCP, CLS e INP desde el HTML y el CSS: recursos críticos, fuentes, imágenes, preload, content-visibility y medición real.",
      skillId: "html-css",
      level: "avanzado",
      module: "En producción",
      minutes: 17,
      blocks: [
        {
          type: "p",
          text: "El rendimiento es una característica de producto: cada segundo extra de carga reduce conversiones, y Google usa las **Core Web Vitals** como señal de posicionamiento. Mucho del rendimiento se decide antes de escribir JavaScript: en el orden del HTML, en cómo cargas el CSS, las fuentes y las imágenes.",
        },
        { type: "h2", text: "Las tres métricas" },
        {
          type: "list",
          items: [
            "**LCP** (Largest Contentful Paint): cuándo se pinta el elemento más grande de la primera pantalla, normalmente una imagen o un titular. Objetivo: 2,5 s o menos.",
            "**CLS** (Cumulative Layout Shift): cuánto se mueve el contenido inesperadamente mientras carga. Objetivo: 0,1 o menos.",
            "**INP** (Interaction to Next Paint): cuánto tarda la página en responder visualmente a clics y teclas. Objetivo: 200 ms o menos.",
          ],
        },
        {
          type: "p",
          text: "Se evalúan en el percentil 75 de usuarios reales. Por eso Lighthouse (datos de laboratorio) sirve para diagnosticar, pero la verdad está en los datos de campo: el informe CrUX, Search Console o tu propio RUM con la librería `web-vitals`.",
        },
        { type: "h2", text: "El camino crítico de renderizado" },
        {
          type: "p",
          text: "El navegador no puede pintar nada hasta tener el HTML y el CSS que bloquea el renderizado. Cada hoja de estilos en el `head` es una petición que retrasa la primera pintura, y los scripts clásicos sin `defer` bloquean el análisis del HTML. Reglas básicas:",
        },
        {
          type: "code",
          lang: "html",
          code: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Zapatillas de trail · Tienda</title>

  <!-- Conexión temprana a orígenes críticos -->
  <link rel="preconnect" href="https://cdn.tienda.com" crossorigin>

  <!-- La imagen LCP: que el navegador la pida cuanto antes -->
  <link rel="preload" as="image" href="/img/hero-1200.avif"
        imagesrcset="/img/hero-800.avif 800w, /img/hero-1200.avif 1200w" imagesizes="100vw">

  <!-- Fuente principal en WOFF2 -->
  <link rel="preload" as="font" type="font/woff2" href="/fuentes/inter-var.woff2" crossorigin>

  <link rel="stylesheet" href="/css/app.4f2a9c.css">
  <script type="module" src="/js/app.8b1d3e.js"></script> <!-- los módulos son diferidos -->
</head>`,
          caption: "Un head ordenado para el camino crítico.",
        },
        {
          type: "list",
          items: [
            "Sirve un CSS pequeño y minificado; si la página es grande, inlinea el CSS crítico de la primera pantalla y carga el resto después.",
            "Usa `defer` o `type=\"module\"` en los scripts; `async` solo para scripts independientes como analíticas.",
            "En la imagen LCP usa `fetchpriority=\"high\"` y nunca `loading=\"lazy\"`.",
            "Pon hashes en los nombres de archivo y sírvelos con `Cache-Control: max-age=31536000, immutable`.",
          ],
        },
        { type: "h2", text: "Fuentes web sin saltos" },
        {
          type: "p",
          text: "Las fuentes personalizadas provocan dos problemas: texto invisible mientras cargan (FOIT) o un salto de layout cuando sustituyen a la fuente de respaldo. Usa WOFF2, limita el número de pesos (una fuente variable suele ser mejor), haz subsetting a los caracteres que necesitas y ajusta la fuente de respaldo para que ocupe lo mismo.",
        },
        {
          type: "code",
          lang: "css",
          code: `@font-face {
  font-family: "Inter";
  src: url("/fuentes/inter-var.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;            /* muestra el texto de inmediato con el respaldo */
}

/* Respaldo con métricas ajustadas para minimizar el CLS al cambiar de fuente */
@font-face {
  font-family: "Inter Respaldo";
  src: local("Arial");
  size-adjust: 107%;
  ascent-override: 90%;
}

body { font-family: "Inter", "Inter Respaldo", system-ui, sans-serif; }`,
        },
        { type: "h2", text: "Evitar el CLS" },
        {
          type: "p",
          text: "Los saltos de layout casi siempre tienen la misma causa: algo aparece sin que se le haya reservado espacio. Declara `width` y `height` en imágenes y vídeos (o usa `aspect-ratio`), reserva un alto mínimo para anuncios, banners y contenido incrustado, y no insertes contenido por encima de lo que el usuario ya está viendo, salvo como respuesta a su interacción. Anima con `transform`, que no provoca desplazamientos de layout.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "`content-visibility: auto` junto con `contain-intrinsic-size: auto 600px` hace que el navegador omita el renderizado de secciones fuera de pantalla hasta que se acercan. En páginas largas (listados, artículos extensos) puede reducir drásticamente el tiempo de renderizado inicial.",
        },
        { type: "h2", text: "CSS que no estorba a INP" },
        {
          type: "p",
          text: "Aunque INP depende sobre todo de JavaScript, el CSS influye: un DOM enorme con selectores complejos hace que cada cambio de clase dispare recálculos de estilo largos. Mantén el DOM razonable (Lighthouse avisa a partir de unos 1400 nodos), usa `contain: layout paint` en widgets aislados y evita animaciones que provoquen layout. Elimina el CSS que no se usa: la pestaña Coverage de las DevTools muestra qué porcentaje de cada hoja se aplica realmente.",
        },
        {
          type: "p",
          text: "Integra el rendimiento en el proceso: define un presupuesto (por ejemplo, menos de 50 KB de CSS comprimido y LCP por debajo de 2,5 s en 4G), mídelo en CI con Lighthouse CI y vigila los datos de campo después de cada despliegue.",
        },
      ],
      keyTakeaways: [
        "Objetivos: LCP ≤ 2,5 s, CLS ≤ 0,1 e INP ≤ 200 ms en el percentil 75 real.",
        "Ordena el `head`: preconnect, preload del LCP, CSS pequeño y scripts diferidos.",
        "Fuentes en WOFF2 con `font-display: swap` y respaldo con métricas ajustadas.",
        "Reserva espacio con `width`, `height` o `aspect-ratio` para evitar CLS.",
        "Usa `content-visibility: auto` en secciones largas y elimina CSS sin usar.",
      ],
    },
    {
      slug: "html-css-seo-tecnico-metadatos-y-calidad",
      title: "SEO técnico, metadatos y control de calidad del frontend",
      summary:
        "Prepara tus páginas para buscadores y redes sociales: title, meta description, canonical, Open Graph, datos estructurados, y auditorías automáticas en CI.",
      skillId: "html-css",
      level: "avanzado",
      module: "En producción",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "Puedes tener el mejor contenido del mundo, pero si los buscadores no lo entienden o las redes sociales lo muestran como un enlace desnudo, perderás gran parte de tu audiencia. El **SEO técnico** se ocupa de que el HTML comunique con precisión qué es cada página. Y casi todo lo que ayuda al SEO, como la semántica, la velocidad o la accesibilidad, también mejora la experiencia de las personas.",
        },
        { type: "h2", text: "Los metadatos esenciales" },
        {
          type: "code",
          lang: "html",
          code: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Guía de CSS Grid con ejemplos · Forja</title>
  <meta name="description" content="Aprende CSS Grid paso a paso: fr, minmax, áreas con nombre y subgrid, con ejemplos que puedes copiar.">
  <link rel="canonical" href="https://forja.dev/aprende/css-grid">

  <!-- Idiomas alternativos -->
  <link rel="alternate" hreflang="es" href="https://forja.dev/aprende/css-grid">
  <link rel="alternate" hreflang="en" href="https://forja.dev/en/learn/css-grid">

  <!-- Open Graph: cómo se ve al compartir -->
  <meta property="og:type" content="article">
  <meta property="og:title" content="Guía de CSS Grid con ejemplos">
  <meta property="og:description" content="fr, minmax, áreas con nombre y subgrid.">
  <meta property="og:image" content="https://forja.dev/og/css-grid.png">
  <meta property="og:url" content="https://forja.dev/aprende/css-grid">
  <meta name="twitter:card" content="summary_large_image">

  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
</head>`,
          caption: "Metadatos para buscadores y para previsualizaciones al compartir.",
        },
        {
          type: "list",
          items: [
            "`title`: único por página, con lo más importante al principio, de unos 50–60 caracteres.",
            "`meta description`: no influye directamente en el ranking, pero sí en el clic. Unos 150–160 caracteres que resuman la página.",
            "`link rel=\"canonical\"`: indica la URL oficial cuando el mismo contenido es accesible desde varias (parámetros, mayúsculas, barra final).",
            "`hreflang`: relaciona versiones de la misma página en distintos idiomas.",
            "Open Graph y Twitter Cards: imagen, título y descripción para las previsualizaciones en redes y mensajería.",
          ],
        },
        { type: "h2", text: "Contenido que los buscadores entienden" },
        {
          type: "p",
          text: "Los buscadores modernos renderizan JavaScript, pero con retraso y con recursos limitados. El contenido importante y los enlaces deben estar en el HTML inicial siempre que sea posible, lo que favorece el renderizado en servidor o la generación estática. Usa enlaces reales con `href` (no `div` con `onclick`), un `h1` claro, encabezados jerárquicos, `alt` descriptivos y URLs legibles. El texto de los enlaces debe describir el destino: \"ver la guía de Grid\" en lugar de \"haz clic aquí\".",
        },
        { type: "h2", text: "Datos estructurados" },
        {
          type: "p",
          text: "Los datos estructurados con el vocabulario de schema.org en formato **JSON-LD** describen explícitamente entidades como artículos, productos, cursos, recetas o preguntas frecuentes. No garantizan nada, pero hacen a tu página elegible para resultados enriquecidos (estrellas, precios, migas de pan). Valídalos con la Prueba de resultados enriquecidos de Google.",
        },
        {
          type: "code",
          lang: "html",
          code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "CSS Grid de cero a producción",
  "description": "Aprende a crear layouts bidimensionales con CSS Grid.",
  "inLanguage": "es",
  "provider": { "@type": "Organization", "name": "Forja", "url": "https://forja.dev" }
}
</script>`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los datos estructurados deben reflejar contenido visible en la página. Marcar reseñas, precios o preguntas que el usuario no ve se considera spam y puede acarrear una acción manual de Google.",
        },
        { type: "h2", text: "Rastreo e indexación" },
        {
          type: "list",
          items: [
            "`robots.txt` controla qué se rastrea, no qué se indexa: para excluir una página del índice usa `meta name=\"robots\" content=\"noindex\"`.",
            "Publica un `sitemap.xml` con las URLs canónicas y su fecha de modificación, y regístralo en Search Console.",
            "Devuelve códigos HTTP correctos: 404 o 410 para páginas inexistentes y 301 para redirecciones permanentes.",
            "Evita los \"soft 404\": páginas vacías que responden 200.",
          ],
        },
        { type: "h2", text: "Control de calidad automatizado" },
        {
          type: "p",
          text: "Lo que no se mide se degrada. Integra en tu pipeline de CI comprobaciones automáticas: validación de HTML (html-validate), linting de CSS (Stylelint), auditorías de accesibilidad con axe-core en tus tests end-to-end de Playwright, y Lighthouse CI con umbrales mínimos de rendimiento, accesibilidad, buenas prácticas y SEO. Configúralos para que fallen el pull request si alguna puntuación baja del umbral.",
        },
        {
          type: "p",
          text: "Complementa la automatización con revisiones manuales periódicas: navegación con teclado, prueba con lector de pantalla, revisión en móviles reales y comprobación de las previsualizaciones al compartir enlaces. Y en producción, vigila Search Console y los datos de Core Web Vitals de campo: es ahí donde verás el impacto real de tus cambios.",
        },
      ],
      keyTakeaways: [
        "Cada página necesita un `title` único, `meta description` y `canonical`.",
        "Open Graph controla cómo se ve un enlace al compartirlo.",
        "El contenido y los enlaces importantes deben estar en el HTML inicial.",
        "JSON-LD con schema.org habilita resultados enriquecidos si refleja contenido visible.",
        "Automatiza validación, axe y Lighthouse CI con umbrales en cada pull request.",
      ],
    },
  ],
};

export default track;
