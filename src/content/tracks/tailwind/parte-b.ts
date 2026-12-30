import type { Lesson } from "../../types";

/** Tailwind CSS desde cero: lecciones 9–16 (posicionamiento, responsive, estados, tema y modo oscuro). Ver docs/curriculum/tailwind.md. */
const lessons: Lesson[] = [
  // ─────────────────────────────────────────── 9
  {
    slug: "tailwind-posicion-y-capas",
    title: "Posicionar: insignias, barras fijas y capas",
    summary: "Saca elementos del flujo con relative, absolute, sticky y fixed, y controla qué queda encima con z-index.",
    skillId: "tailwind",
    level: "principiante",
    minutes: 7,
    module: "Ordenar la pantalla",
    objective: "ubicar insignias, barras fijas y capas superpuestas con `relative`, `absolute`, `sticky`, `fixed` y `z-*`.",
    blocks: [
      {
        type: "p",
        text: `El ícono del carrito tiene que mostrar un circulito rojo con un «3» en la esquina. Y la barra de arriba debe quedarse visible mientras bajas por la lista de productos. Ni flexbox ni grid hacen eso: necesitas sacar elementos del orden normal de la página.`,
      },
      {
        type: "term",
        term: "Flujo normal",
        definition: "el orden en que el navegador acomoda los elementos si no le dices nada: uno debajo del otro, o uno al lado del otro si son de línea, sin superponerse.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un tablero de corcho con fotos. El flujo normal es pegar las fotos en filas. Posicionar es clavar un post-it encima de una foto: \`relative\` marca la foto como punto de referencia y \`absolute\` dice «este post-it va a 2 cm de la esquina de esa foto».`,
      },
      { type: "h2", text: "relative y absolute: la insignia" },
      {
        type: "code",
        lang: "html",
        code: `<a href="/carrito" class="relative inline-flex size-11 items-center justify-center">
  <svg aria-hidden="true" class="size-6" viewBox="0 0 24 24">…</svg>
  <span class="absolute -top-1 -right-1 grid size-5 place-items-center
               rounded-full bg-red-600 text-xs font-bold text-white">
    3
  </span>
  <span class="sr-only">Carrito, 3 productos</span>
</a>`,
        caption: "El enlace es la referencia (`relative`) y la insignia se ubica respecto de él (`absolute`).",
      },
      {
        type: "p",
        text: `\`absolute\` saca la insignia del flujo y la ubica con \`top\`, \`right\`, \`bottom\` y \`left\` (aquí con valores negativos, para que asome por fuera). ¿Respecto de qué? Del ancestro más cercano que tenga \`relative\`. Por eso el enlace lleva \`relative\`. La \`sr-only\` es un texto para lectores de pantalla, que verás en la lección de accesibilidad.`,
      },
      {
        type: "term",
        term: "Contexto de posicionamiento",
        definition: `el elemento que sirve de referencia para uno con \`absolute\`. Es el ancestro más cercano con \`relative\`, \`absolute\`, \`fixed\` o \`sticky\`.`,
      },
      {
        type: "check",
        question: "Pusiste `absolute top-0 right-0` en la insignia, pero aparece en la esquina de la página y no sobre el carrito. ¿Qué falta?",
        options: [
          "Agregar `relative` al enlace del carrito.",
          "Cambiar `absolute` por `fixed`.",
          "Subir el `z-index` de la insignia, como `z-50`.",
        ],
        answer: 0,
        explanation: "Sin un ancestro con `relative`, `absolute` se ubica respecto de la página entera. `fixed` la clavaría a la pantalla, y el `z-index` solo decide qué queda encima, no dónde.",
      },
      { type: "h2", text: "sticky y fixed: lo que no se va" },
      {
        type: "compare",
        caption: "Las cuatro formas de posicionar",
        columns: ["Se ubica respecto de", "Uso típico"],
        rows: [
          { label: "`relative`", values: ["Su propio lugar; sirve de referencia", "El padre de una insignia"] },
          { label: "`absolute`", values: ["El ancestro posicionado más cercano", "Insignias, botón de cerrar en una tarjeta"] },
          { label: "`sticky`", values: ["Su lugar hasta que llega al borde, y ahí se pega", "Encabezados que siguen visibles al bajar"] },
          { label: "`fixed`", values: ["La pantalla", "Botón flotante de WhatsApp, avisos de cookies"] },
        ],
      },
      {
        type: "p",
        text: `Para la barra que no se va: \`sticky top-0\`. Se comporta normal hasta tocar el borde superior y ahí se queda pegada. Agrégale un fondo (\`bg-white\`), porque si es transparente el contenido se ve por detrás al bajar.`,
      },
      { type: "h2", text: "Quién queda encima: z-index" },
      {
        type: "p",
        text: `Cuando dos elementos se superponen, gana el de mayor \`z-index\`. Tailwind trae \`z-0\`, \`z-10\`, \`z-20\`, \`z-30\`, \`z-40\` y \`z-50\`. Lo sano es acordar en el equipo qué nivel usa cada cosa: por ejemplo, barra pegajosa en \`z-10\`, menús desplegables en \`z-20\` y ventanas modales en \`z-50\`.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: subir el \`z-index\` a \`z-[9999]\` porque un menú queda «debajo». Casi siempre el problema es que el menú vive dentro de un padre con su propia capa (por ejemplo, con \`overflow-hidden\` o una transformación). Revisa la estructura antes de inflar números.`,
      },
      {
        type: "try",
        prompt: "Quieres oscurecer toda la pantalla detrás de una ventana modal. ¿Qué clases le pones a la capa oscura?",
        answer: "`fixed inset-0 z-40 bg-black/50`: `fixed` la clava a la pantalla, `inset-0` la estira a los cuatro bordes, `z-40` la pone encima del contenido y `bg-black/50` la oscurece a medias. La ventana modal iría encima, con `z-50`.",
      },
      {
        type: "check",
        question: "Tu barra superior con `sticky top-0` se pega bien, pero al bajar las imágenes de productos pasan por encima de ella. ¿Qué le agregas a la barra?",
        options: [
          "`absolute`, para sacarla del flujo y que quede arriba de todo.",
          "Un `z-index`, como `z-10`, y un fondo como `bg-white` para tapar lo de atrás.",
          "`overflow-hidden`, para que ningún elemento pueda taparla.",
        ],
        answer: 1,
        explanation: "La barra necesita estar en una capa superior (`z-10`) y tener fondo para tapar lo que pasa por detrás. Con `absolute` dejaría de pegarse, y `overflow-hidden` no cambia el orden de las capas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya sabes ordenar una pantalla. Pero tu tienda se va a abrir en celulares, tablets y monitores grandes. En la próxima lección aprendes a cambiar el diseño según el ancho de la pantalla.`,
      },
    ],
    keyTakeaways: [
      "`absolute` se ubica respecto del ancestro más cercano con `relative`.",
      "`sticky top-0` pega un elemento al borde al bajar; `fixed` lo clava a la pantalla.",
      "`inset-0` estira un elemento a los cuatro bordes, ideal para capas.",
      "Acuerda niveles de `z-*` en el equipo en lugar de inflar números.",
    ],
  },
  // ─────────────────────────────────────────── 10
  {
    slug: "tailwind-responsive-mobile-first",
    title: "Responsive: primero el celular",
    summary: "Adapta el diseño a cada pantalla con los prefijos sm, md y lg, entiende el enfoque mobile-first y define rangos con max-*.",
    skillId: "tailwind",
    level: "principiante",
    minutes: 8,
    module: "Todas las pantallas",
    objective: "adaptar un diseño a celular, tablet y escritorio con los prefijos responsive de Tailwind, empezando por la pantalla más chica.",
    blocks: [
      {
        type: "p",
        text: `Tu catálogo se ve perfecto en el monitor: cuatro productos por fila. En el celular, esas cuatro columnas quedan tan finitas que no se lee nada. Necesitas una columna en el teléfono, dos en la tablet y cuatro en la computadora.`,
      },
      {
        type: "term",
        term: "Breakpoint (punto de quiebre)",
        definition: "un ancho de pantalla a partir del cual cambia el diseño. Por ejemplo: «desde 768 px de ancho, mostrar dos columnas».",
      },
      { type: "h2", text: "Prefijos que significan «desde»" },
      {
        type: "p",
        text: `En Tailwind, cualquier clase puede llevar un prefijo de breakpoint: \`md:grid-cols-2\` significa «dos columnas **desde** el breakpoint md en adelante». Las clases sin prefijo valen para todas las pantallas, empezando por la más chica.`,
      },
      {
        type: "compare",
        caption: "Los breakpoints que trae Tailwind",
        columns: ["Desde", "Piensa en"],
        rows: [
          { label: "`sm:`", values: ["40rem (640 px)", "Celular grande acostado"] },
          { label: "`md:`", values: ["48rem (768 px)", "Tablet"] },
          { label: "`lg:`", values: ["64rem (1024 px)", "Notebook"] },
          { label: "`xl:`", values: ["80rem (1280 px)", "Monitor"] },
          { label: "`2xl:`", values: ["96rem (1536 px)", "Monitor grande"] },
        ],
      },
      {
        type: "code",
        lang: "html",
        code: `<ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
  <li class="rounded-xl border border-slate-200 p-4">Plan Básico</li>
  <li class="rounded-xl border border-slate-200 p-4">Plan Pro</li>
  <li class="rounded-xl border border-slate-200 p-4">Plan Equipo</li>
  <li class="rounded-xl border border-slate-200 p-4">Plan Empresa</li>
</ul>`,
        caption: "Una columna en el celular, dos desde sm y cuatro desde lg.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en armar una valija. Primero metes lo indispensable, que va en cualquier viaje (las clases sin prefijo). Después, si el viaje es más largo, agregas cosas (los prefijos). Nunca empiezas con todo para después sacar.`,
      },
      {
        type: "check",
        question: "¿Qué hace `class=\"text-center md:text-left\"` en un celular de 390 px de ancho?",
        options: [
          "El texto queda alineado a la izquierda, porque `md:text-left` gana.",
          "El texto queda centrado; desde 768 px pasa a la izquierda.",
          "No aplica ninguna alineación hasta llegar a md.",
        ],
        answer: 1,
        explanation: "`text-center` no tiene prefijo, así que vale para todas las pantallas. `md:text-left` lo reemplaza desde 768 px. En 390 px solo rige el centrado.",
      },
      {
        type: "callout",
        tone: "warning",
        text: `El error más común: creer que \`sm:\` significa «en celulares». Significa «desde 640 px en adelante». Los estilos para celular son los que van **sin** prefijo; los prefijos los cambian en pantallas más grandes.`,
      },
      { type: "h2", text: "Mostrar, ocultar y rangos" },
      {
        type: "p",
        text: `Un uso muy frecuente es mostrar cosas distintas según el ancho: \`hidden md:flex\` muestra los enlaces del menú solo desde md, y \`md:hidden\` muestra el botón de hamburguesa solo por debajo. Ojo: ambos siguen en el HTML, solo cambia si se ven.`,
      },
      {
        type: "p",
        text: `Para aplicar algo **por debajo** de un breakpoint usa \`max-*\`: \`max-md:hidden\` oculta solo en pantallas menores a md. Puedes combinar para un rango: \`md:max-lg:flex\` vale solo entre md y lg. Y si tu diseño se rompe en un ancho puntual, \`min-[900px]:\` crea un breakpoint ahí mismo.`,
      },
      {
        type: "try",
        prompt: "Escribe las clases de un título que mida `text-2xl` en el celular, `text-4xl` desde md y `text-5xl` desde xl.",
        answer: "`text-2xl md:text-4xl xl:text-5xl`. El tamaño sin prefijo es el del celular, y cada prefijo lo agranda desde ese ancho en adelante.",
      },
      {
        type: "p",
        text: `Un flujo de trabajo que funciona: diseña la versión de celular completa, sin prefijos. Después agranda la ventana del navegador de a poco y agrega un prefijo solo donde el diseño se rompe o desaprovecha espacio. Así terminas con menos clases.`,
      },
      {
        type: "check",
        question: "Un compañero escribió `grid grid-cols-4 sm:grid-cols-1` para que «en celular haya una columna». ¿Qué pasa en un teléfono de 360 px?",
        options: [
          "Se ve en una columna, como quería, porque `sm:` apunta a los celulares.",
          "Se ve en cuatro columnas apretadas, porque `sm:` recién aplica desde 640 px.",
          "Tailwind marca error y no genera la rejilla, porque las dos clases se contradicen.",
        ],
        answer: 1,
        explanation: "Sin prefijo, `grid-cols-4` vale desde 0 px. `sm:grid-cols-1` rige desde 640 px, así que el celular recibe cuatro columnas. Lo correcto es `grid-cols-1 lg:grid-cols-4` (o con los pasos intermedios que haga falta).",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Los breakpoints miran el ancho de la pantalla. Pero un mismo componente puede vivir en una columna angosta o en el centro ancho de la página. Para eso existen las container queries.`,
      },
    ],
    keyTakeaways: [
      "Tailwind es mobile-first: las clases sin prefijo son para celular y para todo lo demás.",
      "`md:` significa «desde md en adelante», no «solo en tablets».",
      "`hidden md:flex` y `md:hidden` alternan elementos según el ancho.",
      "`max-*` aplica por debajo de un breakpoint y se combina para definir rangos.",
    ],
    practice: ["tailwind-grid-responsive"],
  },
  // ─────────────────────────────────────────── 11
  {
    slug: "tailwind-container-queries",
    title: "Container queries: componentes que miran su espacio",
    summary: "Haz que un componente cambie según el ancho de su contenedor, no de la pantalla, con @container y las variantes @sm, @md y @lg.",
    skillId: "tailwind",
    level: "intermedio",
    minutes: 7,
    module: "Todas las pantallas",
    objective: "decidir cuándo usar container queries en lugar de breakpoints y aplicarlas con `@container` y variantes como `@md:`.",
    blocks: [
      {
        type: "p",
        text: `Diseñaste una tarjeta de curso: en pantallas grandes, imagen a la izquierda y texto a la derecha. La usas en la página principal y queda genial. Después la pones en la barra lateral, que es angosta, y se rompe: en un monitor grande, \`md:flex-row\` igual la pone en fila, aunque solo tenga 300 px para vivir.`,
      },
      {
        type: "term",
        term: "Container query",
        definition: "una regla de CSS que cambia el estilo de un elemento según el tamaño de su contenedor, en lugar del tamaño de la pantalla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Un breakpoint es como vestirte según el clima de la ciudad. Una container query es vestirte según la habitación en la que vas a estar: aunque afuera haga calor, si vas a una cámara frigorífica, te abrigas. El componente se fija en su habitación, no en la ciudad.`,
      },
      { type: "h2", text: "Cómo se escriben" },
      {
        type: "p",
        text: `Son dos pasos. Marcas el contenedor con la clase \`@container\`. Después, en los hijos, usas variantes que empiezan con arroba: \`@md:flex-row\` significa «en fila cuando **el contenedor** mide al menos md». En la v4 vienen incluidas, sin plugin.`,
      },
      {
        type: "code",
        lang: "html",
        code: `<div class="@container">
  <article class="flex flex-col gap-4 rounded-xl border border-slate-200 p-4
                  @md:flex-row @md:items-center">
    <img src="/curso.jpg" alt="Portada del curso"
         class="aspect-video w-full rounded-lg object-cover @md:w-48" />
    <div class="min-w-0">
      <h3 class="truncate font-semibold">Tailwind desde cero</h3>
      <p class="text-sm text-slate-600 @lg:text-base">24 lecciones</p>
    </div>
  </article>
</div>`,
        caption: "La tarjeta se pone en fila solo si su contenedor tiene espacio.",
      },
      {
        type: "p",
        text: `Las medidas de contenedor son más chicas que las de pantalla, porque los componentes son más chicos que una página: \`@sm\` es 24rem (384 px), \`@md\` es 28rem (448 px) y \`@lg\` es 32rem (512 px). También existe \`@max-md:\` para «por debajo de», igual que con los breakpoints.`,
      },
      {
        type: "diagram",
        caption: "La misma tarjeta en dos contenedores: solo el ancho del contenedor decide su forma.",
        layout: "nested",
        root: {
          label: "Página en un monitor de 1440 px",
          children: [
            { label: "Barra lateral (300 px)", sub: "@container", children: [{ label: "Tarjeta en columna", sub: "no llega a @md" }] },
            { label: "Contenido (900 px)", sub: "@container", children: [{ label: "Tarjeta en fila", sub: "@md:flex-row aplica", highlight: true }] },
          ],
        },
      },
      {
        type: "check",
        question: "En un monitor de 1440 px, la tarjeta del ejemplo está dentro de un contenedor de 320 px con `@container`. ¿Cómo se ve?",
        options: [
          "En fila, porque la pantalla es más ancha que md y eso decide el diseño.",
          "En columna, porque el contenedor (320 px) no llega a `@md` (448 px).",
          "Se rompe, porque no puede haber dos tarjetas iguales en la página.",
        ],
        answer: 1,
        explanation: "Las variantes con arroba miran al contenedor, no a la pantalla. 320 px es menos que los 448 px de `@md`, así que la tarjeta sigue en columna.",
      },
      { type: "h2", text: "¿Breakpoint o container query?" },
      {
        type: "p",
        text: `La regla práctica: usa breakpoints (\`md:\`) para el **esqueleto de la página**, como cuántas columnas hay o si se muestra la barra lateral. Usa container queries (\`@md:\`) para **componentes reutilizables** que pueden caer en lugares de distinto ancho.`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `Si hay contenedores anidados, ponles nombre: \`@container/tarjeta\` en el contenedor y \`@md/tarjeta:flex-row\` en el hijo. Así el hijo sabe a cuál de todos mirar.`,
      },
      {
        type: "try",
        prompt: "Clasifica: a) Mostrar u ocultar la barra lateral de la app. b) Un widget de clima que puede ir en un panel chico o grande. c) Pasar de 1 a 3 columnas el listado de la página de inicio.",
        answer: "a) Breakpoint: es el esqueleto de la página. b) Container query: el widget es reutilizable y no sabe dónde va a caer. c) Breakpoint: es el layout general de esa página.",
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: poner variantes \`@md:\` en los hijos y olvidar la clase \`@container\` en el padre. Sin contenedor marcado, las variantes con arroba no tienen a quién mirar y nunca se aplican.`,
      },
      {
        type: "check",
        question: "Escribiste `@lg:grid-cols-3` en una lista, pero nunca cambia de columnas, ni siquiera en pantallas enormes. ¿Qué revisas primero?",
        options: [
          "Que algún ancestro de la lista tenga la clase `@container`.",
          "Que estés usando Tailwind v3 con el plugin de contenedores.",
          "Que la pantalla mida más de 1024 px, el ancho de `lg`.",
        ],
        answer: 0,
        explanation: "Sin un `@container` arriba, las variantes con arroba no se activan. El ancho de la pantalla no importa aquí, y en la v4 no hace falta ningún plugin.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Tu diseño ya se adapta a cualquier espacio. Ahora toca que reaccione a lo que hace la persona: pasar el mouse, navegar con el teclado, tocar un botón deshabilitado.`,
      },
    ],
    keyTakeaways: [
      "Las container queries miran el ancho del contenedor, no el de la pantalla.",
      "Se marca el padre con `@container` y los hijos usan variantes como `@md:`.",
      "Breakpoints para el esqueleto de la página; container queries para componentes reutilizables.",
      "Con contenedores anidados, usa nombres: `@container/tarjeta` y `@md/tarjeta:`.",
    ],
  },
  // ─────────────────────────────────────────── 12
  {
    slug: "tailwind-hover-focus-y-estados",
    title: "Estados: hover, foco y deshabilitado",
    summary: "Haz que tus botones y enlaces reaccionen al mouse, al teclado y al toque con variantes como hover:, focus-visible: y disabled:.",
    skillId: "tailwind",
    level: "principiante",
    minutes: 8,
    module: "Interfaces que reaccionan",
    objective: "estilizar los estados de un botón (hover, foco con teclado, presionado y deshabilitado) con variantes de Tailwind.",
    blocks: [
      {
        type: "p",
        text: `Tu botón «Pagar» se ve bien, pero está muerto: no cambia al pasar el mouse, no se nota cuál está seleccionado al navegar con la tecla Tab y, cuando está deshabilitado, parece igual de clicable. La persona no sabe qué está pasando.`,
      },
      {
        type: "term",
        term: "Variante",
        definition: `un prefijo que aplica una clase solo bajo cierta condición. \`hover:bg-sky-700\` significa «fondo sky-700, pero solo cuando el mouse está encima».`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un ascensor. El botón del piso se ilumina cuando lo tocas, se queda encendido mientras el ascensor viene y se apaga cuando llega. Cada estado avisa algo. Las variantes son esas luces: le cuentan a la persona qué está pasando con cada elemento.`,
      },
      { type: "h2", text: "Las variantes de cada día" },
      {
        type: "code",
        lang: "html",
        code: `<button
  type="submit"
  class="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white
         hover:bg-indigo-500 active:bg-indigo-700
         focus-visible:outline-2 focus-visible:outline-offset-2
         focus-visible:outline-indigo-600
         disabled:cursor-not-allowed disabled:opacity-50"
>
  Pagar
</button>`,
        caption: "Un botón con estado de hover, presionado, foco con teclado y deshabilitado.",
      },
      {
        type: "compare",
        caption: "Qué significa cada variante del ejemplo",
        columns: ["Se activa cuando…", "Para qué"],
        rows: [
          { label: "`hover:`", values: ["El mouse está encima (solo en dispositivos con mouse)", "Avisar que se puede hacer clic"] },
          { label: "`active:`", values: ["Se está presionando", "Dar la sensación de «apretado»"] },
          { label: "`focus-visible:`", values: ["Tiene el foco y el navegador decide mostrarlo (sobre todo con teclado)", "Mostrar dónde está quien navega con Tab"] },
          { label: "`disabled:`", values: ["El botón tiene el atributo `disabled`", "Que no parezca clicable"] },
        ],
      },
      {
        type: "term",
        term: "Foco",
        definition: "la marca que indica qué elemento recibe lo que escribes o la tecla Enter. Con el teclado se mueve con Tab.",
      },
      {
        type: "p",
        text: `¿Por qué \`focus-visible:\` y no \`focus:\`? \`focus:\` se activa siempre, incluso al hacer clic con el mouse, y muchos equipos terminan quitándolo porque «queda feo». \`focus-visible:\` aparece cuando hace falta, sobre todo al navegar con teclado, así que no hay excusa para quitarlo.`,
      },
      {
        type: "check",
        question: "Una persona navega tu formulario solo con el teclado y no sabe en qué botón está. ¿Qué agregas?",
        options: [
          "`hover:bg-indigo-500`, para que el botón cambie de color.",
          "`focus-visible:outline-2 focus-visible:outline-indigo-600`.",
          "`outline-none`, para que se vea más limpio y sin bordes raros.",
        ],
        answer: 1,
        explanation: "Sin mouse no hay hover. Quien usa teclado necesita un indicador de foco visible, y `focus-visible:` lo muestra justo en ese caso. `outline-none` haría lo contrario: borrar el indicador.",
      },
      { type: "h2", text: "Combinar y suavizar" },
      {
        type: "p",
        text: `Las variantes se pueden apilar y se leen de izquierda a derecha: \`md:hover:bg-sky-700\` es «desde md, al pasar el mouse». En la v4, \`hover:\` solo se aplica en dispositivos que tienen mouse, así que en el celular no queda el color «pegado» después de tocar.`,
      },
      {
        type: "p",
        text: `Para que el cambio no sea brusco, agrega una transición corta: \`transition-colors duration-150\`. Entre 100 y 200 ms se siente ágil; más lento parece que la app está trabada. Si animas movimiento, como un ícono que se desplaza, suma \`motion-reduce:transition-none\` para quien pidió menos animaciones en su sistema.`,
      },
      {
        type: "try",
        prompt: "Escribe las clases de un enlace «Ver detalle» gris (`text-slate-600`) que se ponga azul y subrayado al pasar el mouse, con una transición de color suave.",
        answer: "`text-slate-600 transition-colors duration-150 hover:text-sky-700 hover:underline`. Si además quieres que se note al navegar con teclado: `focus-visible:outline-2 focus-visible:outline-sky-600`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: hacer un «botón» con un \`div\` y un clic de JavaScript. No recibe foco con Tab, no se activa con Enter ni Espacio y \`disabled:\` no funciona. Usa siempre \`button\`, y pon \`type="button"\` si no envía un formulario.`,
      },
      {
        type: "check",
        question: "En el celular, tu tarjeta de producto queda con el color de hover después de tocarla, hasta que tocas otra cosa. ¿Qué está pasando?",
        options: [
          "Es normal en todas las versiones de Tailwind y en cualquier pantalla táctil; no tiene arreglo.",
          "Seguramente usas Tailwind v3 o CSS propio con `:hover`, que en pantallas táctiles queda activo.",
          "Falta `active:` en la tarjeta, que es lo que quita el color cuando terminas de tocarla.",
        ],
        answer: 1,
        explanation: "En la v4, `hover:` solo se aplica en dispositivos con hover real, así que ese «pegado» no ocurre. Si lo ves, revisa la versión de Tailwind o si hay CSS propio con `:hover` sin esa condición.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya tienes los estados básicos. Los formularios tienen los suyos: campo obligatorio, dato inválido, casilla marcada. En la próxima lección los usas para mostrar errores sin escribir JavaScript.`,
      },
    ],
    keyTakeaways: [
      "Las variantes aplican una clase solo bajo una condición: `hover:`, `active:`, `disabled:`…",
      "Usa `focus-visible:` para el indicador de foco y nunca lo quites sin reemplazo.",
      "Las variantes se apilan y se leen de izquierda a derecha: `md:hover:`.",
      "Transiciones de 100 a 200 ms y `motion-reduce:` para respetar a quien pide menos movimiento.",
    ],
    practice: ["tailwind-boton-accesible"],
  },
  // ─────────────────────────────────────────── 13
  {
    slug: "tailwind-formularios-y-peer",
    title: "Formularios: errores visibles con user-invalid y peer",
    summary: "Marca campos inválidos solo después de que la persona escribió, y muestra mensajes de error con peer sin una línea de JavaScript.",
    skillId: "tailwind",
    level: "intermedio",
    minutes: 8,
    module: "Interfaces que reaccionan",
    objective: "mostrar el estado de validación de un campo y su mensaje de error con `user-invalid:` y `peer-*` sin JavaScript.",
    blocks: [
      {
        type: "p",
        text: `Abres el registro de una app y, antes de escribir nada, el campo de correo ya está en rojo con «correo inválido». Te sentiste regañado sin haber hecho nada. Es un error de diseño muy común, y con Tailwind se evita con una sola variante.`,
      },
      {
        type: "term",
        term: "Validación nativa",
        definition: `las reglas que el propio navegador revisa en un formulario gracias a atributos como \`required\` o \`type="email"\`, sin que escribas código.`,
      },
      { type: "h2", text: "invalid frente a user-invalid" },
      {
        type: "p",
        text: `Si el campo tiene \`required\` y \`type="email"\`, el navegador ya sabe si el valor es válido. Tailwind te deja reaccionar a eso con \`invalid:\`. El problema: un campo obligatorio vacío es «inválido» desde que carga la página.`,
      },
      {
        type: "compare",
        caption: "Dos variantes para el mismo campo",
        columns: ["`invalid:`", "`user-invalid:`"],
        rows: [
          { label: "Se activa", values: ["Siempre que el valor no cumple las reglas", "Solo si no cumple y la persona ya interactuó"] },
          { label: "Al abrir el formulario", values: ["Campos vacíos ya en rojo", "Todo neutro"] },
          { label: "Cuándo usarla", values: ["Casi nunca para mostrar errores", "Para marcar errores en campos"] },
        ],
      },
      {
        type: "check",
        question: "Quieres que el borde se ponga rojo solo después de que la persona escribió un correo mal y salió del campo. ¿Qué clase usas?",
        options: [
          "`invalid:border-red-500`, que espera a que salga del campo",
          "`user-invalid:border-red-500`, que espera a que la persona interactúe",
          "`focus:border-red-500`, que marca el error al salir del campo",
        ],
        answer: 1,
        explanation: "`user-invalid:` espera a que haya interacción. `invalid:` pintaría de rojo el campo vacío apenas carga la página, y `focus:` lo pondría rojo siempre que se esté escribiendo, aunque esté bien.",
      },
      { type: "h2", text: "peer: un hermano que avisa" },
      {
        type: "p",
        text: `El borde rojo no alcanza: también hay que decir qué está mal. Queremos que un párrafo de error, oculto, aparezca cuando el campo es inválido. Para eso marcas el campo con \`peer\` y el párrafo usa \`peer-user-invalid:block\`.`,
      },
      {
        type: "term",
        term: "peer",
        definition: `una clase que convierte a un elemento en «referencia» para sus hermanos que vienen **después** en el HTML. Ellos pueden reaccionar a su estado con variantes \`peer-*\`.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una fila de dominó: una ficha solo puede empujar a las que tiene adelante, nunca a las de atrás. \`peer\` funciona igual: el campo puede «empujar» al mensaje que está después, pero no a una etiqueta que esté antes.`,
      },
      {
        type: "code",
        lang: "html",
        code: `<label for="correo" class="block text-sm font-medium">Correo</label>
<input id="correo" type="email" required aria-describedby="correo-error"
  class="peer mt-1 w-full rounded-md border border-slate-300 px-3 py-2
         focus-visible:outline-2 focus-visible:outline-sky-600
         user-invalid:border-red-500" />
<p id="correo-error" class="mt-1 hidden text-sm text-red-600 peer-user-invalid:block">
  Escribe un correo válido, por ejemplo ana@correo.com.
</p>`,
        caption: "El mensaje está oculto y aparece cuando su hermano anterior es inválido.",
      },
      {
        type: "p",
        text: `Repasemos: el \`input\` lleva \`peer\` y un borde rojo con \`user-invalid:\`. El párrafo empieza con \`hidden\` y \`peer-user-invalid:block\` lo muestra. \`aria-describedby\` conecta el campo con su mensaje, para que un lector de pantalla lo lea al llegar al campo.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: poner el mensaje de error **antes** del campo y preguntarse por qué \`peer-*\` no funciona. La limitación viene de CSS: un elemento solo puede reaccionar a hermanos anteriores. El \`peer\` siempre va primero.`,
      },
      {
        type: "try",
        prompt: "Tienes una casilla «Acepto los términos» y un botón «Crear cuenta» justo después. ¿Cómo harías que el botón se vea apagado (`opacity-50`) mientras la casilla no está marcada, usando solo clases?",
        answer: "Marca la casilla con `peer` y dale al botón `opacity-50 peer-checked:opacity-100`. Como el botón viene después de la casilla, puede reaccionar a su estado. Ojo: esto solo cambia el aspecto; para impedir el envío de verdad, la casilla necesita `required` o una validación en el servidor.",
      },
      {
        type: "check",
        question: "Tu formulario muestra errores lindísimos con `peer-user-invalid:`. Un compañero propone no validar nada en el servidor «porque el navegador ya valida». ¿Qué le dices?",
        options: [
          "Tiene razón: la validación nativa es suficiente si los mensajes de error se ven bien.",
          "No: la validación del navegador ayuda a la persona, pero cualquiera puede saltarla.",
          "Solo hace falta validar en el servidor si no usamos Tailwind para mostrar los errores.",
        ],
        answer: 1,
        explanation: "Lo que pasa en el navegador se puede modificar o saltear, por ejemplo enviando datos directo a tu API. La validación visual mejora la experiencia, pero la seguridad vive en el servidor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `\`peer\` mira a un hermano anterior. ¿Y si una tarjeta entera tiene que cambiar cuando pasas el mouse, o cuando una opción de adentro está marcada? Para eso están \`group\` y \`has-*\`.`,
      },
    ],
    keyTakeaways: [
      "`user-invalid:` marca errores solo después de que la persona interactuó con el campo.",
      "`peer` en un elemento permite que sus hermanos posteriores reaccionen con `peer-*`.",
      "El `peer` debe ir antes en el HTML que quien reacciona a él.",
      "Conecta campo y mensaje con `aria-describedby`, y valida siempre también en el servidor.",
    ],
    practice: ["tailwind-campo-con-validacion"],
  },
  // ─────────────────────────────────────────── 14
  {
    slug: "tailwind-group-has-y-aria",
    title: "group, has y aria: el estado de otros elementos",
    summary: "Haz que un elemento reaccione a su padre con group, a sus hijos con has-* y al estado accesible con aria-* y data-*.",
    skillId: "tailwind",
    level: "intermedio",
    minutes: 8,
    module: "Interfaces que reaccionan",
    objective: "estilizar un elemento según el estado de su padre, de sus hijos o de sus atributos ARIA y data con `group`, `has-*`, `aria-*` y `data-*`.",
    blocks: [
      {
        type: "p",
        text: `En la página de planes, al pasar el mouse por una tarjeta, quieres que el título se ponga azul y la flechita se mueva. Pero el mouse está sobre la tarjeta, no sobre el título. ¿Cómo hace el título para enterarse?`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un grupo de baile. Cuando la persona que dirige levanta la mano, todo el grupo gira. Nadie mira su propia mano: todos miran a quien dirige. \`group\` marca a quien dirige y \`group-hover:\` dice «gira cuando el líder hace hover».`,
      },
      { type: "h2", text: "group: reaccionar al padre" },
      {
        type: "code",
        lang: "html",
        code: `<a href="/planes/pro"
   class="group block rounded-xl border border-slate-200 p-4 hover:border-sky-500">
  <h3 class="font-semibold group-hover:text-sky-700">Plan Pro</h3>
  <p class="text-sm text-slate-600">
    Ver detalle
    <span aria-hidden="true"
          class="inline-block transition-transform group-hover:translate-x-1">→</span>
  </p>
</a>`,
        caption: "El hover sobre la tarjeta cambia el título y mueve la flecha.",
      },
      {
        type: "p",
        text: `El padre lleva \`group\`; los hijos usan \`group-hover:\`, \`group-focus-visible:\` o cualquier otro estado. Si hay grupos dentro de grupos, ponles nombre: \`group/fila\` en el padre y \`group-hover/fila:\` en el hijo, para que no se confundan.`,
      },
      {
        type: "check",
        question: "En una lista de pedidos, quieres que el botón «Repetir pedido» aparezca solo al pasar el mouse por la fila. ¿Qué clases usas?",
        options: [
          "`hover:block` en el botón, que lo muestra cuando el mouse pasa por la fila.",
          "`group` en la fila; `invisible group-hover:visible` en el botón.",
          "`peer` en el botón; `peer-hover:visible` en la fila.",
        ],
        answer: 1,
        explanation: "El hover ocurre en la fila (el padre), así que la fila es el `group` y el botón reacciona con `group-hover:`. `hover:` en el botón exigiría tener el mouse encima de un botón que no se ve. Ojo: en pantallas táctiles no hay hover, así que el botón también debería verse al recibir foco o en otro lugar.",
      },
      { type: "h2", text: "has: el padre mira a sus hijos" },
      {
        type: "term",
        term: "has (tiene)",
        definition: `una variante que aplica estilos a un elemento según lo que tiene adentro. \`has-checked:\` significa «si alguno de mis hijos está marcado».`,
      },
      {
        type: "code",
        lang: "html",
        code: `<label class="flex items-center gap-3 rounded-lg border border-slate-200 p-4
              has-checked:border-sky-500 has-checked:bg-sky-50">
  <input type="radio" name="envio" value="express" class="accent-sky-600" />
  <span class="font-medium">Envío express (24 h)</span>
</label>`,
        caption: "La tarjeta entera se resalta cuando su opción está elegida.",
      },
      {
        type: "p",
        text: `Antes, esto requería JavaScript: escuchar el clic y agregar una clase a la tarjeta. Ahora el CSS lo resuelve solo. También existe \`has-[img]:p-0\` («si tengo una imagen adentro, sin relleno») y \`group-has-*\` para combinar las dos ideas.`,
      },
      { type: "h2", text: "aria y data: el estado real del componente" },
      {
        type: "term",
        term: "Atributos ARIA",
        definition: `atributos que cuentan a los lectores de pantalla el estado de un elemento. \`aria-expanded="true"\` dice «este menú está abierto».`,
      },
      {
        type: "p",
        text: `Si tu botón de menú ya tiene \`aria-expanded\`, no inventes una clase \`abierto\`: usa \`aria-expanded:rotate-180\` para girar la flecha. Para el enlace de la página actual, \`aria-[current=page]:font-semibold\`. Así lo que se ve y lo que anuncia el lector de pantalla nunca se contradicen.`,
      },
      {
        type: "p",
        text: `Muchas librerías de componentes marcan su estado con atributos \`data-*\`, como \`data-state="open"\`. Tailwind los lee con \`data-[state=open]:\`. Otras variantes útiles: \`not-last:border-b\` (todos menos el último) y \`first:\`, \`last:\`, \`odd:\` para estilos según la posición.`,
      },
      {
        type: "try",
        prompt: "Tu menú de navegación marca la página actual con `aria-current=\"page\"`. Escribe las clases de un enlace que sea gris normalmente y azul y en negrita cuando es la página actual.",
        answer: "`text-slate-600 aria-[current=page]:font-semibold aria-[current=page]:text-sky-700`. Cuando el atributo está presente, se aplican las dos clases; cuando el enlace deja de ser el actual y se quita el atributo, vuelve al gris.",
      },
      {
        type: "check",
        question: "Un compañero agrega con JavaScript la clase `menu-abierto` al botón y, aparte, cambia `aria-expanded`. A veces quedan desincronizados. ¿Qué propones?",
        options: [
          "Quitar `aria-expanded`, total no se ve en pantalla y la clase ya alcanza.",
          "Cambiar solo `aria-expanded` y estilizar con `aria-expanded:`: una sola fuente de verdad.",
          "Agregar una segunda clase que controle a la primera y la vuelva a sincronizar.",
        ],
        answer: 1,
        explanation: "Si el estilo depende del atributo ARIA, es imposible que lo visual y lo que anuncia el lector de pantalla se contradigan. Quitar `aria-expanded` rompería la accesibilidad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya sabes hacer interfaces que reaccionan. Ahora vas a hacerlas tuyas: en la próxima lección defines los colores, fuentes y medidas de tu marca con \`@theme\`.`,
      },
    ],
    keyTakeaways: [
      "`group` en el padre permite que los hijos reaccionen con `group-hover:` y similares.",
      "`has-*` estiliza a un padre según lo que tiene adentro, como `has-checked:`.",
      "`aria-*` y `data-*` estilizan según el estado real del componente.",
      "Una sola fuente de verdad: si existe un atributo de estado, estiliza a partir de él.",
    ],
  },
  // ─────────────────────────────────────────── 15
  {
    slug: "tailwind-tokens-con-theme",
    title: "Tu propio diseño con @theme",
    summary: "Define los colores, fuentes y medidas de tu marca con @theme en CSS, y entiende cómo cada variable se convierte en clases nuevas.",
    skillId: "tailwind",
    level: "intermedio",
    minutes: 8,
    module: "Tu propio diseño",
    objective: "agregar colores, fuentes, breakpoints y otros tokens de tu marca con `@theme`, y decidir si extender o reemplazar los de Tailwind.",
    blocks: [
      {
        type: "p",
        text: `Tu marca usa un violeta propio, una fuente especial para los títulos y esquinas bien redondeadas. Hoy el equipo escribe \`bg-[#6d28d9]\` en treinta lugares, y alguien ya se equivocó y puso \`#6d28d8\`. Es hora de darle un nombre a cada decisión de diseño.`,
      },
      {
        type: "term",
        term: "Token de diseño",
        definition: `una decisión de diseño con nombre propio, como «el color principal es este violeta» o «las tarjetas tienen esquinas de 20 px». El código usa el nombre, no el valor.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en la libreta de contactos del celular. No marcas el número de tu mamá cada vez: tocas «Mamá». Si ella cambia de número, lo actualizas en un solo lugar y todas tus llamadas siguen funcionando. Un token es ese contacto: \`bg-marca-600\` en lugar del número.`,
      },
      { type: "h2", text: "@theme: variables que se vuelven clases" },
      {
        type: "p",
        text: `En la v4 la configuración vive en tu CSS. Dentro de \`@theme\` declaras variables CSS, y el **prefijo** de cada una decide qué clases genera Tailwind:`,
      },
      {
        type: "code",
        lang: "css",
        code: `@import "tailwindcss";

@theme {
  --color-marca-50: oklch(0.97 0.02 295);
  --color-marca-600: oklch(0.49 0.24 293);
  --font-titulo: "Sora", ui-sans-serif, system-ui, sans-serif;
  --radius-tarjeta: 1.25rem;
  --breakpoint-3xl: 120rem;
}`,
        caption: "Genera `bg-marca-600`, `text-marca-50`, `font-titulo`, `rounded-tarjeta` y la variante `3xl:`.",
      },
      {
        type: "compare",
        caption: "El prefijo de la variable decide qué clases aparecen",
        columns: ["Genera", "Ejemplo de uso"],
        rows: [
          { label: "`--color-*`", values: ["Colores para `bg-`, `text-`, `border-`…", "`bg-marca-600`"] },
          { label: "`--font-*`", values: ["Familias tipográficas", "`font-titulo`"] },
          { label: "`--text-*`", values: ["Tamaños de letra", "`text-gigante`"] },
          { label: "`--radius-*`", values: ["Esquinas redondeadas", "`rounded-tarjeta`"] },
          { label: "`--breakpoint-*`", values: ["Variantes responsive", "`3xl:grid-cols-6`"] },
        ],
      },
      {
        type: "check",
        question: "Agregas `--color-exito: oklch(0.6 0.15 150);` dentro de `@theme`. ¿Qué puedes usar ahora?",
        options: [
          "Solo `var(--color-exito)` en tu CSS propio, porque `@theme` no crea clases nuevas.",
          "Clases como `bg-exito`, `text-exito` y `border-exito/30`, y también la variable.",
          "Nada hasta crear un `tailwind.config.js` que registre el color en la paleta.",
        ],
        answer: 1,
        explanation: "El prefijo `--color-` hace que Tailwind genere todas las clases de color con ese nombre, incluida la transparencia con barra. Además, la variable queda disponible en `:root` para usarla en CSS propio.",
      },
      { type: "h2", text: "Extender o reemplazar" },
      {
        type: "p",
        text: `Lo que declaras en \`@theme\` se **suma** a lo que trae Tailwind: sigues teniendo \`bg-sky-500\` y además \`bg-marca-600\`. Si quieres que en tu proyecto solo existan tus colores, vacía primero el grupo con \`initial\`:`,
      },
      {
        type: "code",
        lang: "css",
        code: `@theme {
  --color-*: initial; /* borra la paleta de Tailwind */
  --color-blanco: oklch(1 0 0);
  --color-tinta: oklch(0.21 0.03 265);
  --color-marca-600: oklch(0.49 0.24 293);
}`,
        caption: "Con `initial`, `bg-pink-500` deja de existir: solo quedan tus colores.",
      },
      {
        type: "try",
        prompt: "Tu equipo de diseño definió solo 6 colores oficiales y se queja de que aparecen tonos «inventados» en la app. ¿Qué harías con `@theme`?",
        answer: "Vaciar la paleta con `--color-*: initial;` y declarar solo los 6 colores oficiales. Así cualquier clase como `bg-pink-500` no genera nada y el problema se nota enseguida en la revisión. Es una forma de que el sistema de diseño se cumpla solo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: `\`@theme\` solo acepta variables y \`@keyframes\`, y va en el nivel superior del archivo, nunca dentro de un selector o un \`@media\`. Si un valor tiene que cambiar según el tema claro u oscuro, eso se resuelve de otra forma, que verás dos lecciones más adelante.`,
      },
      {
        type: "check",
        question: "Un compañero viene de la v3 y busca `tailwind.config.js` para agregar un color. ¿Qué le explicas?",
        options: [
          "Que lo cree: la v4 lo sigue necesitando para cualquier color que no venga incluido.",
          "Que en la v4 los colores se agregan como variables `--color-*` dentro de `@theme`.",
          "Que en la v4 no se pueden agregar colores propios, solo usar la paleta que trae.",
        ],
        answer: 1,
        explanation: "La v4 es «CSS-first»: la configuración vive en el CSS con `@theme`. Existe `@config` para cargar un archivo viejo durante una migración, pero no es lo recomendado para proyectos nuevos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Con tus tokens listos, toca uno de los pedidos más frecuentes de cualquier app: el modo oscuro.`,
      },
    ],
    keyTakeaways: [
      "En la v4, `@theme` dentro del CSS reemplaza al viejo `tailwind.config.js`.",
      "El prefijo de cada variable (`--color-`, `--font-`, `--breakpoint-`…) decide qué clases se generan.",
      "Lo que declaras se suma al tema; con `--color-*: initial;` reemplazas el grupo entero.",
      "Los tokens también quedan como variables CSS que puedes usar en tu propio CSS.",
    ],
  },
  // ─────────────────────────────────────────── 16
  {
    slug: "tailwind-modo-oscuro",
    title: "Modo oscuro con dark:",
    summary: "Respeta la preferencia de modo oscuro de cada persona con la variante dark:, eligiendo colores oscuros que se lean bien.",
    skillId: "tailwind",
    level: "intermedio",
    minutes: 7,
    module: "Tu propio diseño",
    objective: "agregar modo oscuro a un componente con la variante `dark:` y elegir pares de colores que se lean bien en ambos modos.",
    blocks: [
      {
        type: "p",
        text: `Son las once de la noche. Una persona abre tu app con el teléfono en modo oscuro: todas sus apps son negras… y la tuya es un rectángulo blanco que la encandila. Mucha gente activa el modo oscuro en su sistema y espera que los sitios lo respeten.`,
      },
      {
        type: "term",
        term: "prefers-color-scheme",
        definition: "una pregunta que el CSS le hace al sistema operativo: «¿esta persona eligió modo claro u oscuro?». El navegador responde según la configuración del teléfono o la computadora.",
      },
      { type: "h2", text: "La variante dark:" },
      {
        type: "p",
        text: `Por defecto, \`dark:\` se activa cuando el sistema está en modo oscuro. Funciona como cualquier otra variante: \`bg-white dark:bg-slate-900\` es «fondo blanco; en modo oscuro, gris muy oscuro».`,
      },
      {
        type: "code",
        lang: "html",
        code: `<article class="rounded-xl border border-slate-200 bg-white p-6 text-slate-900
                dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
  <h2 class="font-semibold text-slate-900 dark:text-white">Resumen del mes</h2>
  <p class="mt-1 text-slate-600 dark:text-slate-400">
    Gastaste un 12 % menos que en marzo.
  </p>
</article>`,
        caption: "Cada color tiene su pareja oscura: fondo, borde y textos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un teatro que hace función de día y de noche. Cada luz del escenario tiene su versión nocturna, más tenue. No apagas todo ni inviertes los colores: ajustas cada luz. En el modo oscuro, cada color de tu interfaz necesita su pareja pensada.`,
      },
      {
        type: "check",
        question: "Agregaste `dark:bg-slate-900` a una tarjeta, pero el texto queda casi invisible en modo oscuro. ¿Qué falta?",
        options: [
          "Nada: es un error de Tailwind con las variantes oscuras.",
          "La pareja oscura del texto, como `dark:text-slate-100`.",
          "Quitar el `bg-white` original.",
        ],
        answer: 1,
        explanation: "El texto seguía con su color de modo claro (oscuro) sobre un fondo ahora oscuro. Cada color que cambia de fondo necesita su pareja para el texto, el borde y los estados.",
      },
      { type: "h2", text: "Elegir colores oscuros que se lean" },
      {
        type: "p",
        text: `El modo oscuro no es invertir colores. Algunas reglas que funcionan:`,
      },
      {
        type: "list",
        items: [
          "Evita el negro puro con blanco puro: el contraste extremo cansa. Usa grises muy oscuros (`slate-900`, `zinc-950`) y textos de tono 100 a 300.",
          "Las sombras casi no se ven sobre fondo oscuro. Para separar capas, aclara un poco el fondo: página en `slate-950`, tarjetas en `slate-900`, menús en `slate-800`.",
          "Los colores de marca muy saturados suelen necesitar un tono más claro (por ejemplo, de 600 a 400) para leerse bien.",
          "Los estados también: un `hover:bg-slate-100` necesita su `dark:hover:bg-slate-800`.",
        ],
      },
      {
        type: "try",
        prompt: "Escribe las clases de un botón secundario: borde gris claro, fondo blanco y texto oscuro en modo claro; y en modo oscuro, borde `slate-600`, fondo `slate-800` y texto claro. Incluye un hover para cada modo.",
        answer: "`border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700`. Las variantes se apilan: `dark:hover:` es «en modo oscuro, al pasar el mouse».",
      },
      {
        type: "callout",
        tone: "tip",
        text: `Agrega \`dark:scheme-dark\` en el \`html\` para que la barra de desplazamiento y los controles nativos (fechas, casillas) también se oscurezcan. Para probar, las herramientas del navegador permiten simular el modo oscuro sin cambiar tu sistema.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: revisar el modo oscuro solo en la pantalla principal. Formularios, mensajes de error, tablas y ventanas modales son los que suelen quedar blancos. Recorre toda la app en los dos modos antes de publicar.`,
      },
      {
        type: "check",
        question: "Tu app usa sombras para separar las tarjetas del fondo. En modo oscuro las tarjetas parecen «flotar» en la nada sin borde. ¿Qué haces?",
        options: [
          "Poner sombras más grandes y más oscuras en modo oscuro, para que la separación se note igual.",
          "Dar a las tarjetas un fondo algo más claro que la página y un borde sutil, como `dark:border-slate-800`.",
          "Usar `bg-black` en la página para que las tarjetas resalten por el contraste con el negro puro.",
        ],
        answer: 1,
        explanation: "Sobre fondos oscuros las sombras se pierden. La elevación se expresa aclarando el fondo de las capas superiores y con bordes sutiles. El negro puro aumenta el cansancio visual.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Así, el modo depende del sistema. Pero muchas apps tienen un selector «claro, oscuro, automático», y escribir \`dark:\` en cada elemento escala mal. En la próxima lección resuelves las dos cosas.`,
      },
    ],
    keyTakeaways: [
      "`dark:` se activa, por defecto, según la preferencia del sistema (`prefers-color-scheme`).",
      "Cada color que cambia necesita su pareja oscura: fondo, texto, borde y estados.",
      "Evita negro y blanco puros; expresa elevación aclarando fondos, no con sombras.",
      "`scheme-dark` oscurece también los controles nativos del navegador.",
    ],
    practice: ["tailwind-tarjeta-modo-oscuro"],
  },
];

export default lessons;
