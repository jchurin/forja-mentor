import type { Track } from "../types";

const track: Track = {
  slug: "tailwind",
  title: "Tailwind CSS v4 de cero a producción",
  description:
    "Construye interfaces consistentes y accesibles con Tailwind CSS v4: utilidades, configuración CSS-first con @theme, variantes, modo oscuro y sistemas de diseño.",
  kind: "tecnologia",
  icon: "🌊",
  skillIds: ["tailwind"],
  lessons: [
    // ───────────────────────── FUNDAMENTOS ─────────────────────────
    {
      slug: "tailwind-filosofia-utility-first-e-instalacion",
      title: "Filosofía utility-first e instalación de Tailwind v4",
      summary:
        "Entiende por qué Tailwind usa clases utilitarias, qué cambió en la v4 y cómo instalarlo con Vite, PostCSS o la CLI en minutos.",
      skillId: "tailwind",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Tailwind CSS es un framework de **utilidades**: en lugar de escribir una clase `.tarjeta` y luego sus reglas en una hoja de estilos, compones el diseño directamente en el marcado con clases pequeñas de un solo propósito, como `p-6`, `rounded-xl` o `text-slate-700`. Al principio parece \"CSS en línea con pasos extra\", pero la diferencia es profunda: las utilidades salen de una **escala de diseño** compartida, admiten estados y breakpoints, y el CSS final solo contiene lo que usas.",
        },
        { type: "h2", text: "Por qué funciona" },
        {
          type: "list",
          items: [
            "**No inventas nombres**: no hay que decidir si algo es `.card-wrapper` o `.card-container`.",
            "**Cambios locales**: modificar una clase afecta solo a ese elemento; no hay efectos lejanos en otras páginas.",
            "**El CSS deja de crecer**: las mismas utilidades se reutilizan en toda la app, así que el archivo final se estabiliza en pocas decenas de kilobytes.",
            "**Consistencia**: `gap-4` siempre es el mismo espacio y `text-lg` el mismo tamaño en todo el producto.",
            "**Responsive y estados en el mismo sitio**: `md:flex hover:bg-sky-600` sin saltar entre archivos.",
          ],
        },
        {
          type: "code",
          lang: "html",
          code: `<article class="max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
  <p class="text-sm font-medium text-sky-600">Nuevo curso</p>
  <h3 class="mt-2 text-lg font-semibold text-slate-900">Next.js en producción</h3>
  <p class="mt-1 text-slate-600">Despliegue, caché y observabilidad paso a paso.</p>
  <a href="/cursos/nextjs" class="mt-4 inline-block rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700">
    Ver temario
  </a>
</article>`,
          caption: "Una tarjeta completa sin una sola línea de CSS propio.",
        },
        {
          type: "callout",
          tone: "info",
          text: "La crítica habitual es que el HTML queda \"sucio\". En la práctica, la duplicación se resuelve con **componentes** (React, Vue, Svelte, partials de plantillas), no con clases CSS. Lo veremos en el módulo avanzado.",
        },
        { type: "h2", text: "Qué cambió en Tailwind v4" },
        {
          type: "p",
          text: "La versión 4 reescribió el motor (llamado Oxide) para ser mucho más rápido: compilaciones completas varias veces más veloces y recompilaciones incrementales casi instantáneas. Pero el cambio más visible es la **configuración CSS-first**: ya no necesitas `tailwind.config.js`. Todo se define en tu archivo CSS con directivas como `@theme`, `@utility` y `@custom-variant`. Además, detecta automáticamente qué archivos escanear (respetando `.gitignore`), usa colores en `oklch`, capas en cascada nativas (`@layer`) y variables CSS para todos los tokens. Está pensada para navegadores modernos: Safari 16.4+, Chrome 111+ y Firefox 128+.",
        },
        { type: "h2", text: "Instalación con Vite" },
        {
          type: "code",
          lang: "bash",
          code: `npm install tailwindcss @tailwindcss/vite`,
        },
        {
          type: "code",
          lang: "ts",
          code: `// vite.config.ts
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
});`,
        },
        {
          type: "code",
          lang: "css",
          code: `/* src/styles.css */
@import "tailwindcss";`,
          caption: "Esta única línea reemplaza a las tres directivas @tailwind de la v3.",
        },
        { type: "h2", text: "Otras integraciones" },
        {
          type: "list",
          items: [
            "**PostCSS** (Next.js, Angular y otros): instala `@tailwindcss/postcss` y regístralo en `postcss.config.mjs` con `plugins: { \"@tailwindcss/postcss\": {} }`.",
            "**CLI** sin bundler: `npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch`.",
            "**Migración desde v3**: `npx @tailwindcss/upgrade` convierte la configuración a CSS y renombra clases que cambiaron.",
          ],
        },
        {
          type: "p",
          text: "Instala también la extensión oficial **Tailwind CSS IntelliSense** para tu editor: autocompleta clases, muestra el CSS generado al pasar el cursor y avisa de clases en conflicto. Junto con `prettier-plugin-tailwindcss`, que ordena las clases de forma canónica, hace que leer marcado con muchas utilidades sea mucho más fácil.",
        },
        {
          type: "p",
          text: "Una última idea para empezar con buen pie: Tailwind no reemplaza saber CSS. Cada utilidad es una o dos declaraciones CSS con nombre corto. Si entiendes `display`, el modelo de caja, flexbox, grid y la cascada, aprenderás Tailwind en días; si no, las clases parecerán magia y te costará depurar.",
        },
        { type: "h2", text: "Utilidades frente a otras estrategias" },
        {
          type: "p",
          text: "Conviene conocer las alternativas para elegir con criterio. Con **CSS semántico** tradicional (BEM, por ejemplo) escribes clases con nombre por componente; es legible, pero la hoja de estilos crece con cada pantalla nueva y nadie se atreve a borrar reglas. Con **CSS-in-JS** en tiempo de ejecución, los estilos viven junto al componente, pero pagas un coste en el navegador y su encaje con Server Components es complicado. Con **CSS Modules** obtienes aislamiento sin coste en ejecución, pero sigues inventando nombres y duplicando valores. Tailwind ocupa un punto intermedio: estilos junto al marcado, sin coste en ejecución, con una escala compartida y compatibles con cualquier framework, incluidos los Server Components de React.",
        },
        {
          type: "p",
          text: "El precio es aprender el vocabulario y aceptar atributos `class` largos. Ambos se pagan rápido: tras una o dos semanas, leer `flex items-center gap-2` es más inmediato que buscar qué hacía `.media-object__inner` en otro archivo.",
        },
      ],
      keyTakeaways: [
        "Tailwind compone estilos con utilidades de un solo propósito basadas en una escala de diseño.",
        "La duplicación se resuelve con componentes, no con clases CSS personalizadas.",
        "La v4 usa configuración CSS-first: `@import \"tailwindcss\";` y directivas como `@theme`.",
        "Se integra con Vite (`@tailwindcss/vite`), PostCSS (`@tailwindcss/postcss`) o la CLI.",
      ],
    },
    {
      slug: "tailwind-espaciado-tipografia-y-color",
      title: "Espaciado, tipografía y color",
      summary:
        "Domina la escala de espaciado basada en --spacing, las utilidades tipográficas, la paleta oklch y los modificadores de opacidad.",
      skillId: "tailwind",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La mayor parte de un diseño son tres cosas: cuánto espacio hay entre elementos, cómo se ve el texto y qué colores se usan. Tailwind define una escala para cada una, y aprender esas escalas es aprender el 80 % del framework.",
        },
        { type: "h2", text: "La escala de espaciado" },
        {
          type: "p",
          text: "En la v4 todo el espaciado deriva de una sola variable: `--spacing`, que por defecto vale `0.25rem` (4 px). `p-4` genera `padding: calc(var(--spacing) * 4)`, es decir 1 rem. Como el cálculo es dinámico, **cualquier entero funciona**: `mt-13` o `w-104` existen sin configurar nada. Las mismas unidades sirven para `m-*`, `p-*`, `gap-*`, `w-*`, `h-*`, `size-*` (ancho y alto a la vez), `inset-*` y `space-*`.",
        },
        {
          type: "list",
          items: [
            "Ejes y lados: `px-4` (horizontal), `py-2` (vertical), `pt-6`, `mr-2`, y las versiones lógicas `ps-4`/`pe-4` (inicio/fin) que respetan idiomas de derecha a izquierda.",
            "Valores negativos: `-mt-2`.",
            "Fracciones y especiales: `w-1/2`, `w-full`, `h-dvh`, `min-h-screen`, `max-w-prose`.",
            "Separación entre hijos: prefiere `gap-*` en flex y grid antes que `space-y-*`; `gap` no depende del orden ni de elementos ocultos.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si cambias `--spacing` en tu `@theme` a `0.3rem`, toda la interfaz se vuelve más espaciosa de forma proporcional. Es una palanca de diseño muy potente: úsala al principio del proyecto, no a mitad.",
        },
        { type: "h2", text: "Tipografía" },
        {
          type: "p",
          text: "Las clases `text-xs` a `text-9xl` definen tamaño y una altura de línea adecuada. Puedes fijar la altura de línea en la misma clase con una barra: `text-sm/6` es tamaño `sm` con `line-height` de `calc(var(--spacing) * 6)`. A eso se suman el peso (`font-medium`, `font-semibold`), la familia (`font-sans`, `font-mono`), el espaciado entre letras (`tracking-tight`) y utilidades modernas como `text-balance` para títulos y `text-pretty` para párrafos, que evitan líneas huérfanas.",
        },
        {
          type: "code",
          lang: "html",
          code: `<header class="max-w-2xl">
  <p class="text-sm/6 font-semibold uppercase tracking-wide text-indigo-600">Guía</p>
  <h1 class="mt-2 text-4xl font-bold tracking-tight text-balance text-gray-950 sm:text-5xl">
    Diseña con una escala, no con valores sueltos
  </h1>
  <p class="mt-6 text-lg/8 text-pretty text-gray-600">
    Elegir entre pocos valores bien pensados produce interfaces más coherentes.
  </p>
  <p class="mt-4 truncate text-sm text-gray-500">Un texto demasiado largo se corta con puntos suspensivos…</p>
</header>`,
        },
        { type: "h2", text: "Color" },
        {
          type: "p",
          text: "La paleta por defecto incluye familias (`slate`, `gray`, `zinc`, `red`, `amber`, `emerald`, `sky`, `indigo`, `rose` y más) con tonos de `50` a `950`, definidos en **oklch**, un espacio de color perceptualmente uniforme que produce gamas más vivas en pantallas modernas. Se aplican con prefijos por propiedad: `bg-`, `text-`, `border-`, `ring-`, `outline-`, `fill-`, `stroke-`, `decoration-`, `shadow-`, `accent-` y `caret-`.",
        },
        {
          type: "p",
          text: "El **modificador de opacidad** se escribe con una barra: `bg-sky-500/20` o `text-black/60`. En la v4 se implementa con `color-mix()`, así que funciona también con tus colores personalizados definidos como variables. Las antiguas clases `bg-opacity-*` ya no existen.",
        },
        {
          type: "code",
          lang: "html",
          code: `<div class="rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-900">
  <p class="font-medium">Tu plan vence en 3 días</p>
  <p class="mt-1 text-amber-900/80">Renueva para no perder el historial.</p>
</div>`,
        },
        { type: "h2", text: "Valores arbitrarios" },
        {
          type: "p",
          text: "Cuando necesitas un valor fuera de la escala, usa corchetes: `top-[117px]`, `bg-[#1da1f2]`, `grid-cols-[200px_1fr]` (los guiones bajos se convierten en espacios). Para leer una variable CSS existe la sintaxis corta con paréntesis: `bg-(--color-marca)` equivale a `bg-[var(--color-marca)]`. Úsalos como excepción: si repites el mismo valor arbitrario tres veces, conviértelo en un token del tema.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "En la v4 el color de borde por defecto es `currentColor` (en la v3 era `gray-200`). Escribe siempre el color junto a `border`, por ejemplo `border border-slate-200`, para no obtener bordes oscuros inesperados.",
        },
        { type: "h2", text: "Un ejemplo con todo junto" },
        {
          type: "p",
          text: "Fíjate en cómo se combinan las tres escalas en un componente real. El ritmo vertical se consigue con valores de una misma familia (`mt-1`, `mt-4`, `gap-3`), la jerarquía tipográfica con dos o tres tamaños y pesos, y el color con un tono fuerte para lo importante y otro más suave para lo secundario. Evita mezclar cinco grises distintos: elige dos o tres y úsalos de forma consistente en todo el producto.",
        },
        {
          type: "list",
          items: [
            "Texto principal: `text-slate-900`; secundario: `text-slate-600`; deshabilitado o meta: `text-slate-500`.",
            "Bordes sutiles: `border-slate-200`; separadores aún más suaves: `divide-slate-100`.",
            "Colores de estado con fondos claros y texto oscuro de la misma familia (`bg-emerald-50 text-emerald-800`) para conservar el contraste.",
          ],
        },
      ],
      keyTakeaways: [
        "Todo el espaciado deriva de `--spacing` (0.25rem); cualquier entero es válido.",
        "`text-sm/6` combina tamaño y altura de línea; `text-balance` y `text-pretty` mejoran el reparto del texto.",
        "Los colores usan oklch y el modificador `/50` aplica opacidad con `color-mix()`.",
        "Los valores arbitrarios `[...]` y `(--variable)` son la excepción, no la regla.",
      ],
    },
    {
      slug: "tailwind-flexbox-y-grid",
      title: "Layouts con flexbox y grid",
      summary:
        "Construye barras de navegación, tarjetas y páginas completas con las utilidades de flexbox y CSS grid de Tailwind.",
      skillId: "tailwind",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Casi cualquier layout se resuelve combinando flexbox (una dimensión: fila o columna) y grid (dos dimensiones: filas y columnas a la vez). Tailwind expone ambos casi uno a uno con el CSS, así que lo que aprendas aquí también te hace mejor en CSS puro.",
        },
        { type: "h2", text: "Flexbox" },
        {
          type: "list",
          items: [
            "`flex` o `inline-flex` activan el contexto; `flex-col` cambia la dirección.",
            "`justify-*` alinea en el eje principal: `justify-between`, `justify-center`, `justify-end`.",
            "`items-*` alinea en el eje cruzado: `items-center`, `items-start`, `items-baseline`.",
            "`gap-4`, `gap-x-6`, `gap-y-2` separan los hijos sin márgenes.",
            "`flex-1` hace crecer un hijo para ocupar el espacio libre; `shrink-0` impide que se encoja (ideal para iconos y avatares).",
            "`flex-wrap` permite saltar de línea cuando no caben.",
          ],
        },
        {
          type: "code",
          lang: "html",
          code: `<header class="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-3">
  <a href="/" class="flex items-center gap-2 font-semibold">
    <img src="/logo.svg" alt="" class="size-8 shrink-0" />
    <span>Forja</span>
  </a>
  <nav aria-label="Principal" class="flex gap-6 text-sm text-slate-600">
    <a href="/rutas" class="hover:text-slate-900">Rutas</a>
    <a href="/practica" class="hover:text-slate-900">Práctica</a>
  </nav>
</header>`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si un texto largo dentro de un hijo `flex-1` no se trunca y desborda, añade `min-w-0` a ese hijo. Por defecto los elementos flex tienen `min-width: auto` y no se encogen por debajo de su contenido.",
        },
        { type: "h2", text: "Grid" },
        {
          type: "p",
          text: "`grid grid-cols-3 gap-6` crea tres columnas iguales. Los hijos pueden ocupar varias con `col-span-2` o colocarse con `col-start-2`. Para filas, `grid-rows-*` y `row-span-*`. Con valores arbitrarios defines plantillas reales: `grid-cols-[16rem_1fr]` es una barra lateral fija más contenido fluido. Y la utilidad `grid-cols-subgrid` permite que tarjetas hijas alineen sus filas internas con las del padre.",
        },
        {
          type: "code",
          lang: "html",
          code: `<div class="grid min-h-dvh grid-cols-[16rem_1fr] grid-rows-[auto_1fr_auto]">
  <header class="col-span-2 border-b border-slate-200 p-4">Cabecera</header>
  <aside class="border-r border-slate-200 p-4">Menú</aside>
  <main class="p-6">Contenido</main>
  <footer class="col-span-2 border-t border-slate-200 p-4 text-sm text-slate-500">Pie</footer>
</div>`,
          caption: "Layout clásico de aplicación con una sola rejilla.",
        },
        { type: "h2", text: "Rejillas que se adaptan solas" },
        {
          type: "p",
          text: "Para catálogos donde no quieres definir breakpoints, usa `repeat(auto-fill, minmax(...))`: el navegador calcula cuántas columnas caben. En Tailwind se escribe con un valor arbitrario.",
        },
        {
          type: "code",
          lang: "html",
          code: `<ul class="grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-6">
  <li class="rounded-xl border border-slate-200 p-4">Producto 1</li>
  <li class="rounded-xl border border-slate-200 p-4">Producto 2</li>
  <li class="rounded-xl border border-slate-200 p-4">Producto 3</li>
</ul>`,
        },
        { type: "h2", text: "Cuándo usar cada uno" },
        {
          type: "list",
          items: [
            "Flex: barras de herramientas, filas de botones, alinear icono y texto, listas que fluyen.",
            "Grid: páginas completas, galerías, formularios con etiquetas alineadas, cualquier cosa con columnas que deban cuadrar.",
            "Centrar algo en ambos ejes: `grid place-items-center` es lo más corto.",
            "Pegar el pie de página abajo: contenedor `flex min-h-dvh flex-col` y `flex-1` en el `main`.",
          ],
        },
        {
          type: "p",
          text: "Un error frecuente es usar márgenes para separar elementos de una lista y luego pelear con el último elemento. Con `gap` el espacio solo existe **entre** hijos. Otro es usar `absolute` para alinear cosas que flex o grid alinean de forma natural; reserva el posicionamiento absoluto para insignias, superposiciones y menús flotantes, combinándolo con `relative` en el padre.",
        },
        {
          type: "p",
          text: "Por último, recuerda el orden visual frente al orden del DOM: `order-*`, `flex-row-reverse` o colocar elementos en celdas de grid fuera de orden cambian lo que se ve, pero no el orden de lectura del lector de pantalla ni el de la tecla Tab. Mantén el DOM en el orden lógico y usa estas utilidades con moderación.",
        },
        { type: "h2", text: "Un patrón de tarjeta de producto" },
        {
          type: "p",
          text: "Este patrón combina ambos sistemas: grid para la rejilla de tarjetas y flex dentro de cada tarjeta para empujar el botón al fondo, aunque las descripciones tengan longitudes distintas. Es uno de los problemas más comunes en catálogos y se resuelve con `flex flex-col` en la tarjeta y `mt-auto` en el último elemento.",
        },
        {
          type: "code",
          lang: "html",
          code: `<ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
  <li class="flex flex-col rounded-xl border border-slate-200 p-4">
    <h3 class="font-semibold">Taza de cerámica</h3>
    <p class="mt-1 text-sm text-slate-600">Hecha a mano, apta para lavavajillas.</p>
    <button type="button" class="mt-auto pt-4 text-left font-medium text-sky-700">Agregar al carrito</button>
  </li>
</ul>`,
        },
        {
          type: "p",
          text: "Para depurar layouts, activa en las herramientas del navegador la superposición de flex y grid: muestra las líneas de la rejilla, los huecos de `gap` y el tamaño de cada pista. Es mucho más rápido que añadir bordes temporales a cada elemento y te ayuda a entender por qué un hijo no ocupa el espacio que esperabas.",
        },
      ],
      keyTakeaways: [
        "Flexbox para una dimensión, grid para dos; ambos se separan mejor con `gap`.",
        "`flex-1`, `shrink-0` y `min-w-0` resuelven la mayoría de problemas de tamaño en flex.",
        "Valores arbitrarios como `grid-cols-[16rem_1fr]` crean plantillas reales.",
        "`repeat(auto-fill, minmax(...))` crea rejillas responsivas sin breakpoints.",
        "Cambiar el orden visual no cambia el orden de lectura: mantén el DOM lógico.",
      ],
    },

    // ───────────────────────── INTERMEDIO ─────────────────────────
    {
      slug: "tailwind-diseno-responsive-y-container-queries",
      title: "Diseño responsive y container queries",
      summary:
        "Aplica el enfoque mobile-first con sm, md y lg, define rangos con max-*, crea breakpoints propios y usa container queries nativas.",
      skillId: "tailwind",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "En Tailwind, cualquier utilidad puede aplicarse a partir de cierto ancho de pantalla con un prefijo: `md:grid-cols-2` significa \"dos columnas desde el breakpoint md en adelante\". Este enfoque es **mobile-first**: las clases sin prefijo son para todas las pantallas, empezando por la más pequeña, y los prefijos añaden cambios conforme crece el viewport.",
        },
        { type: "h2", text: "Breakpoints por defecto" },
        {
          type: "list",
          items: [
            "`sm`: 40rem (640 px)",
            "`md`: 48rem (768 px)",
            "`lg`: 64rem (1024 px)",
            "`xl`: 80rem (1280 px)",
            "`2xl`: 96rem (1536 px)",
          ],
        },
        {
          type: "code",
          lang: "html",
          code: `<section class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
  <article class="rounded-xl bg-white p-4 shadow-sm">Plan Básico</article>
  <article class="rounded-xl bg-white p-4 shadow-sm">Plan Pro</article>
  <article class="rounded-xl bg-white p-4 shadow-sm">Plan Equipo</article>
  <article class="rounded-xl bg-white p-4 shadow-sm">Plan Empresa</article>
</section>`,
          caption: "Una columna en móvil, dos en tablet y cuatro en escritorio.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`sm:` no significa \"en móviles\". Significa \"desde 640 px en adelante\". Para estilos de móvil, usa la clase sin prefijo y sobrescríbela en breakpoints mayores.",
        },
        { type: "h2", text: "Rangos y breakpoints propios" },
        {
          type: "p",
          text: "Las variantes `max-*` aplican por debajo de un breakpoint: `max-md:hidden` oculta solo en pantallas menores a md. Puedes combinarlas para un rango: `md:max-xl:flex` aplica solo entre md y xl. Para valores puntuales existen `min-[900px]:` y `max-[600px]:`. Si necesitas un breakpoint permanente, defínelo como token en el tema:",
        },
        {
          type: "code",
          lang: "css",
          code: `@import "tailwindcss";

@theme {
  --breakpoint-xs: 30rem;
  --breakpoint-3xl: 120rem;
}`,
          caption: "Ahora existen las variantes xs: y 3xl:.",
        },
        { type: "h2", text: "Container queries" },
        {
          type: "p",
          text: "Los media queries miran el viewport, pero un componente reutilizable no sabe si vivirá en una barra lateral estrecha o en el contenido principal ancho. Las **container queries** resuelven esto: el componente reacciona al ancho de su contenedor. En la v4 vienen integradas, sin plugin. Marcas el padre con `@container` y usas variantes como `@sm:`, `@md:` o `@lg:` en los hijos. También existen `@max-md:` y contenedores con nombre (`@container/tarjeta` y `@md/tarjeta:`).",
        },
        {
          type: "code",
          lang: "html",
          code: `<div class="@container">
  <article class="flex flex-col gap-4 rounded-xl border border-slate-200 p-4 @md:flex-row @md:items-center">
    <img src="/curso.jpg" alt="Portada del curso" class="aspect-video w-full rounded-lg object-cover @md:w-48" />
    <div class="min-w-0">
      <h3 class="truncate font-semibold">Tailwind CSS v4</h3>
      <p class="text-sm text-slate-600 @lg:text-base">12 lecciones · 4 horas</p>
    </div>
  </article>
</div>`,
        },
        {
          type: "p",
          text: "La regla práctica: usa breakpoints de viewport (`md:`) para el **layout de página** (cuántas columnas, si se muestra la barra lateral) y container queries (`@md:`) para **componentes** que se reutilizan en contextos de distinto ancho.",
        },
        { type: "h2", text: "Más allá del ancho" },
        {
          type: "list",
          items: [
            "`portrait:` y `landscape:` según la orientación.",
            "`pointer-coarse:` para pantallas táctiles: agranda objetivos de toque.",
            "`print:` para estilos de impresión, como `print:hidden` en la navegación.",
            "`motion-reduce:` y `motion-safe:` para respetar la preferencia de movimiento reducido.",
          ],
        },
        {
          type: "p",
          text: "Un consejo de flujo de trabajo: diseña primero la versión de móvil completa, sin prefijos. Luego abre la ventana poco a poco y añade un prefijo solo donde el diseño se rompa o desaproveche espacio. Así terminas con menos clases y sin estilos de escritorio que haya que deshacer en móvil.",
        },
        { type: "h2", text: "Mostrar, ocultar y reordenar" },
        {
          type: "p",
          text: "Un uso muy frecuente de los breakpoints es cambiar la visibilidad de elementos: `hidden md:block` muestra algo solo desde md, y `md:hidden` lo oculta a partir de ahí. Es la base de los menús que cambian entre un botón en móvil y una lista de enlaces en escritorio. Ten en cuenta que ambos elementos siguen en el HTML: no dupliques contenido pesado (como un vídeo o un formulario completo) solo para mostrar una versión distinta, porque se descarga igual.",
        },
        {
          type: "p",
          text: "También puedes cambiar la dirección de un layout con `flex-col md:flex-row`, el tamaño de un título con `text-2xl md:text-4xl` o el padding de la página con `px-4 md:px-8 lg:px-12`. Si te descubres repitiendo los mismos tres breakpoints en cada elemento, extrae un componente de contenedor de página que los encapsule, por ejemplo `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`.",
        },
        {
          type: "p",
          text: "Por último, recuerda que el contenido manda: los breakpoints por defecto son razonables, pero si tu diseño se rompe a 900 px, añade el breakpoint ahí con `min-[900px]:` o un token propio, en lugar de forzar el diseño a los valores estándar.",
        },
      ],
      keyTakeaways: [
        "Tailwind es mobile-first: sin prefijo aplica a todo; `md:` aplica desde md en adelante.",
        "`max-*` y combinaciones como `md:max-xl:` definen rangos.",
        "Los breakpoints propios se declaran como `--breakpoint-*` en `@theme`.",
        "`@container` y `@md:` hacen componentes que responden a su contenedor.",
      ],
    },
    {
      slug: "tailwind-variantes-de-estado",
      title: "Variantes de estado: hover, focus-visible, group, peer y has",
      summary:
        "Estiliza estados interactivos con hover, focus-visible, disabled, aria-*, data-*, group, peer y has sin escribir JavaScript.",
      skillId: "tailwind",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Una interfaz no es estática: los botones se iluminan al pasar el cursor, los campos cambian al recibir foco o al ser inválidos, las tarjetas reaccionan cuando se interactúa con algo dentro. Tailwind expresa todo eso con **variantes**, prefijos que aplican una utilidad solo en cierta condición. Se pueden apilar: `dark:md:hover:bg-sky-700`.",
        },
        { type: "h2", text: "Pseudo-clases básicas" },
        {
          type: "list",
          items: [
            "`hover:`: en la v4 solo se aplica en dispositivos que soportan hover real (`@media (hover: hover)`), así que en móviles no quedan estados pegados tras tocar.",
            "`focus:` aplica con cualquier foco; `focus-visible:` solo cuando el navegador considera que el foco debe mostrarse (normalmente teclado). Úsalo para los anillos de foco.",
            "`active:`, `disabled:`, `checked:`, `required:`, `invalid:`, `placeholder-shown:`.",
            "`user-invalid:`: como `invalid:`, pero solo después de que el usuario interactuó con el campo, para no mostrar errores en un formulario recién abierto.",
            "`first:`, `last:`, `odd:`, `even:` y `nth-3:` para estilos según posición.",
          ],
        },
        {
          type: "code",
          lang: "html",
          code: `<button
  type="submit"
  class="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white
         hover:bg-indigo-500 active:bg-indigo-700
         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
         disabled:cursor-not-allowed disabled:opacity-50"
>
  Guardar cambios
</button>`,
        },
        { type: "h2", text: "Atributos ARIA y data" },
        {
          type: "p",
          text: "Estilizar a partir del estado accesible evita duplicar información: si el botón ya tiene `aria-expanded=\"true\"`, usa `aria-expanded:rotate-180` en lugar de añadir una clase extra desde JavaScript. Lo mismo con `aria-selected:`, `aria-current:` (con valor arbitrario `aria-[current=page]:`) y `aria-disabled:`. Para estados de librerías headless que usan atributos `data-*` existen `data-open:`, `data-active:` o `data-[state=open]:`.",
        },
        { type: "h2", text: "group: reaccionar al padre" },
        {
          type: "p",
          text: "Marca un elemento con `group` y sus descendientes pueden reaccionar a su estado con `group-hover:`, `group-focus-visible:` o `group-aria-expanded:`. Si hay grupos anidados, nómbralos: `group/fila` y `group-hover/fila:`.",
        },
        {
          type: "code",
          lang: "html",
          code: `<a href="/cursos/tailwind" class="group block rounded-xl border border-slate-200 p-4 hover:border-sky-500">
  <h3 class="font-semibold group-hover:text-sky-700">Tailwind CSS v4</h3>
  <p class="text-sm text-slate-600">
    Ver curso <span aria-hidden="true" class="inline-block transition-transform group-hover:translate-x-1">→</span>
  </p>
</a>`,
        },
        { type: "h2", text: "peer: reaccionar a un hermano anterior" },
        {
          type: "p",
          text: "Con `peer` en un elemento, sus **hermanos posteriores** pueden reaccionar a su estado: `peer-checked:`, `peer-focus-visible:`, `peer-user-invalid:`. La restricción viene del CSS: el selector de hermanos `~` solo mira hacia adelante, así que el `peer` debe aparecer antes en el DOM.",
        },
        {
          type: "code",
          lang: "html",
          code: `<label for="correo" class="block text-sm font-medium">Correo</label>
<input id="correo" type="email" required aria-describedby="correo-error"
       class="peer mt-1 w-full rounded-md border border-slate-300 px-3 py-2 user-invalid:border-red-500" />
<p id="correo-error" class="mt-1 hidden text-sm text-red-600 peer-user-invalid:block">
  Escribe un correo válido.
</p>`,
        },
        { type: "h2", text: "has: el padre reacciona a sus hijos" },
        {
          type: "p",
          text: "La variante `has-*` usa el selector `:has()`, que por fin permite estilizar un padre según lo que contiene. `has-checked:bg-sky-50` resalta una tarjeta de opción cuando su radio interno está marcado; `has-[img]:p-0` quita el padding si hay una imagen. Combinado con `group-has-*` y `peer-has-*`, sustituye mucho JavaScript de interfaz.",
        },
        {
          type: "code",
          lang: "html",
          code: `<label class="flex items-center gap-3 rounded-lg border border-slate-200 p-4 has-checked:border-sky-500 has-checked:bg-sky-50">
  <input type="radio" name="plan" value="pro" class="accent-sky-600" />
  <span class="font-medium">Plan Pro</span>
</label>`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Otras variantes útiles de la v4: `not-*` niega cualquier variante (`not-last:border-b`), `in-*` reacciona a un ancestro sin necesitar la clase `group`, `open:` estiliza `details` abiertos y `starting:` define el estado inicial de una transición de entrada.",
        },
        { type: "h2", text: "Transiciones entre estados" },
        {
          type: "p",
          text: "Los cambios de estado se sienten más pulidos con una transición corta. `transition-colors duration-150` suaviza cambios de color en hover, y `transition-transform` anima desplazamientos y escalas. Mantén las duraciones entre 100 y 200 ms para interacciones directas: más lento se percibe como lag. Y combina siempre con `motion-reduce:transition-none` en animaciones de movimiento para respetar la preferencia del usuario.",
        },
        {
          type: "p",
          text: "Un último consejo: piensa en el orden de lectura de las variantes. Con muchas condiciones, el atributo `class` se vuelve difícil de leer; agrupa por estado (base, hover, focus, disabled) o deja que `prettier-plugin-tailwindcss` las ordene por ti.",
        },
        {
          type: "p",
          text: "Ten presente también la especificidad práctica: las variantes no aumentan la especificidad de forma caótica, sino que Tailwind las ordena para que `hover:` gane al estado base y `disabled:` se aplique de forma predecible. Si un estado no se ve, casi siempre es porque falta la variante en el elemento correcto (por ejemplo, `group` en el padre equivocado) o porque el `peer` está después del elemento que debería reaccionar.",
        },
      ],
      keyTakeaways: [
        "Las variantes aplican utilidades bajo condiciones y se pueden apilar.",
        "Usa `focus-visible:` para anillos de foco y `user-invalid:` para errores tras interactuar.",
        "`aria-*` y `data-*` estilizan a partir del estado real del componente.",
        "`group` reacciona al ancestro, `peer` al hermano anterior y `has-*` a los descendientes.",
      ],
    },
    {
      slug: "tailwind-modo-oscuro-y-temas",
      title: "Modo oscuro y temas con variables CSS",
      summary:
        "Implementa modo oscuro con dark:, cambia a una estrategia por clase con @custom-variant y crea temas con variables semánticas.",
      skillId: "tailwind",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El modo oscuro ya no es un extra: muchos usuarios lo tienen activado en su sistema y esperan que tu sitio lo respete. Tailwind lo resuelve con la variante `dark:`, que por defecto se basa en la preferencia del sistema operativo mediante `prefers-color-scheme: dark`.",
        },
        { type: "h2", text: "La variante dark:" },
        {
          type: "code",
          lang: "html",
          code: `<div class="rounded-xl border border-slate-200 bg-white p-6 text-slate-900
            dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
  <h3 class="font-semibold">Resumen semanal</h3>
  <p class="mt-1 text-slate-600 dark:text-slate-400">Completaste 5 lecciones esta semana.</p>
</div>`,
        },
        {
          type: "p",
          text: "Cada color de la interfaz necesita su pareja oscura: fondo, texto, bordes, anillos, sombras. No basta con invertir: en modo oscuro las sombras apenas se ven, así que conviene sustituirlas por bordes sutiles, y los colores de marca saturados suelen necesitar un tono más claro para mantener el contraste.",
        },
        { type: "h2", text: "Control manual con una clase o atributo" },
        {
          type: "p",
          text: "Si quieres un selector de tema (claro, oscuro, sistema), necesitas que `dark:` dependa de una clase en el documento y no solo del sistema. En la v4 se redefine la variante en CSS con `@custom-variant`:",
        },
        {
          type: "code",
          lang: "css",
          code: `@import "tailwindcss";

/* dark: se activa cuando un ancestro tiene la clase .dark */
@custom-variant dark (&:where(.dark, .dark *));

/* alternativa con atributo: data-theme="dark" en html */
/* @custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *)); */`,
        },
        {
          type: "code",
          lang: "html",
          code: `<script>
  // en el head, antes de pintar, para evitar el destello de tema incorrecto
  const t = localStorage.getItem("tema");
  const oscuro = t === "oscuro" || (!t && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", oscuro);
</script>`,
          caption: "Script en línea que aplica el tema antes del primer pintado.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si aplicas la clase `dark` desde un efecto de React después de hidratar, el usuario verá un destello blanco al cargar. Ejecuta la lógica en un script bloqueante en el `head`, o usa una librería como `next-themes` que lo hace por ti.",
        },
        { type: "h2", text: "Temas con variables semánticas" },
        {
          type: "p",
          text: "Escribir `bg-white dark:bg-slate-900` en cada componente funciona, pero escala mal si hay varios temas o marcas. La alternativa profesional son los **tokens semánticos**: defines colores con nombres de función (`superficie`, `texto`, `borde`, `primario`) cuyo valor cambia según el tema. En Tailwind v4 usas `@theme inline` para que la utilidad apunte a la variable sin resolverla en tiempo de compilación.",
        },
        {
          type: "code",
          lang: "css",
          code: `@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --superficie: oklch(1 0 0);
  --texto: oklch(0.21 0.03 265);
  --primario: oklch(0.55 0.2 260);
}
.dark {
  --superficie: oklch(0.2 0.02 265);
  --texto: oklch(0.96 0.01 265);
  --primario: oklch(0.72 0.15 260);
}

@theme inline {
  --color-superficie: var(--superficie);
  --color-texto: var(--texto);
  --color-primario: var(--primario);
}`,
        },
        {
          type: "p",
          text: "Ahora `bg-superficie text-texto` funciona en ambos temas sin variantes `dark:`, y los modificadores de opacidad como `bg-primario/10` siguen funcionando gracias a `color-mix()`. Es el enfoque que usan librerías como shadcn/ui. Reserva `dark:` para excepciones puntuales, como cambiar una ilustración.",
        },
        { type: "h2", text: "Detalles que marcan la diferencia" },
        {
          type: "list",
          items: [
            "Añade `color-scheme: dark` (utilidad `scheme-dark`) para que barras de desplazamiento y controles nativos también se oscurezcan.",
            "Verifica el contraste en ambos temas: al menos 4.5:1 para texto normal.",
            "Las imágenes con fondo blanco pueden necesitar `dark:brightness-90` o versiones alternativas.",
            "Prueba con la emulación de `prefers-color-scheme` de las herramientas del navegador.",
          ],
        },
        { type: "h2", text: "Elegir los colores oscuros" },
        {
          type: "p",
          text: "Un error común es usar negro puro (`bg-black`) como fondo y blanco puro para el texto: el contraste extremo cansa la vista y hace que los textos parezcan vibrar. Prefiere grises muy oscuros con un ligero tinte (`slate-900`, `zinc-950`) y textos de tono 100 a 300. Para expresar elevación, en lugar de sombras, aclara ligeramente el fondo de las superficies superiores: el fondo de página en `slate-950`, las tarjetas en `slate-900` y los menús flotantes en `slate-800`.",
        },
        {
          type: "p",
          text: "Revisa también los estados: un `hover:bg-slate-100` en modo claro necesita su pareja `dark:hover:bg-slate-800`. Las variantes se apilan, así que puedes combinarlas sin problema.",
        },
        {
          type: "p",
          text: "Si tu aplicación usa Server Components o renderizado en servidor, guarda la preferencia del usuario en una cookie además de `localStorage`. Así el servidor puede renderizar directamente la clase `dark` en la etiqueta `html` y evitas cualquier destello, incluso antes de que se ejecute el script en línea. Es el enfoque más robusto para sitios con mucho tráfico.",
        },
      ],
      keyTakeaways: [
        "`dark:` usa `prefers-color-scheme` por defecto.",
        "`@custom-variant dark (&:where(.dark, .dark *));` permite un selector de tema manual.",
        "Aplica el tema en un script del `head` para evitar destellos.",
        "Los tokens semánticos con `@theme inline` escalan mejor que repetir `dark:` en todos lados.",
      ],
    },
    {
      slug: "tailwind-configuracion-css-first-con-theme",
      title: "Configuración CSS-first: @theme, @source y plugins",
      summary:
        "Personaliza Tailwind v4 desde CSS: tokens con @theme, namespaces, @source para escanear archivos, plugins y migración desde v3.",
      skillId: "tailwind",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "En Tailwind v3 la personalización vivía en `tailwind.config.js`. En la v4, tu archivo CSS **es** la configuración. La directiva central es `@theme`: cada variable que declares ahí se convierte en un token de diseño que genera utilidades y, además, queda disponible como variable CSS normal en `:root`.",
        },
        { type: "h2", text: "Namespaces de @theme" },
        {
          type: "p",
          text: "El prefijo de cada variable determina qué utilidades crea. Algunos de los más usados:",
        },
        {
          type: "list",
          items: [
            "`--color-*`: `bg-*`, `text-*`, `border-*`, `fill-*`, etc.",
            "`--font-*`: familias, `font-*`.",
            "`--text-*`: tamaños de letra, `text-*`.",
            "`--spacing`: la unidad base del espaciado.",
            "`--breakpoint-*`: variantes responsive; `--container-*`: tamaños de container queries y `max-w-*`.",
            "`--radius-*`, `--shadow-*`, `--ease-*`, `--animate-*`.",
          ],
        },
        {
          type: "code",
          lang: "css",
          code: `@import "tailwindcss";

@theme {
  --font-display: "Satoshi", ui-sans-serif, system-ui, sans-serif;
  --color-marca-50: oklch(0.97 0.02 250);
  --color-marca-500: oklch(0.6 0.19 250);
  --color-marca-700: oklch(0.45 0.17 250);
  --radius-card: 1.25rem;
  --ease-rebote: cubic-bezier(0.34, 1.56, 0.64, 1);
  --animate-aparecer: aparecer 200ms var(--ease-rebote);

  @keyframes aparecer {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: none; }
  }
}`,
          caption: "Genera font-display, bg-marca-500, rounded-card, ease-rebote y animate-aparecer.",
        },
        { type: "h2", text: "Extender o reemplazar" },
        {
          type: "p",
          text: "Declarar variables en `@theme` **extiende** el tema por defecto. Para reemplazar un namespace completo, primero lo vacías con `initial`: `--color-*: initial;` elimina toda la paleta por defecto y deja solo tus colores. Es útil en sistemas de diseño estrictos donde no quieres que alguien use `bg-pink-500` por accidente. Con `--*: initial;` partes de cero absoluto.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Como los tokens son variables CSS, puedes usarlos en tu propio CSS o en estilos en línea: `var(--color-marca-500)` o `var(--spacing)`. Es una gran ventaja frente a la v3 para integrar librerías de gráficos o animaciones.",
        },
        { type: "h2", text: "@source: qué archivos se escanean" },
        {
          type: "p",
          text: "Tailwind v4 detecta automáticamente las plantillas de tu proyecto, ignorando lo que esté en `.gitignore`, binarios y CSS. Si usas una librería de componentes dentro de `node_modules` que trae clases de Tailwind, o código en otra carpeta del monorepo, regístrala con `@source`. Con `@source not` excluyes rutas y con `@source inline()` fuerzas la generación de clases que no aparecen literalmente en el código (el antiguo safelist).",
        },
        {
          type: "code",
          lang: "css",
          code: `@import "tailwindcss";

@source "../../packages/ui/src";
@source "../node_modules/@acme/componentes";
@source not "./legado";
@source inline("{bg,text}-{red,amber,emerald}-{500,700}");`,
        },
        { type: "h2", text: "Plugins y configuración heredada" },
        {
          type: "p",
          text: "Los plugins se cargan desde CSS con `@plugin`, por ejemplo `@plugin \"@tailwindcss/typography\";` para la clase `prose` en artículos de un CMS. Si migras un proyecto grande y aún necesitas el archivo JavaScript, `@config \"./tailwind.config.js\";` lo carga, aunque algunas opciones antiguas (como `corePlugins` o `safelist`) ya no están soportadas.",
        },
        { type: "h2", text: "Migrar de v3 a v4" },
        {
          type: "list",
          items: [
            "Ejecuta `npx @tailwindcss/upgrade` en una rama limpia y revisa el diff.",
            "Varias clases cambiaron de nombre: `shadow-sm` es ahora `shadow-xs`, `shadow` es `shadow-sm`, `rounded` es `rounded-sm`, `outline-none` es `outline-hidden` y `bg-gradient-to-r` es `bg-linear-to-r`.",
            "`ring` pasó de 3 px a 1 px por defecto; usa `ring-3` para el comportamiento anterior.",
            "El modificador importante va al final: `bg-red-500!`.",
            "Las variantes apiladas se aplican de izquierda a derecha, como se leen.",
            "Prueba visualmente las páginas clave: los cambios de valores por defecto (bordes, placeholders, cursor en botones) son sutiles.",
          ],
        },
        {
          type: "p",
          text: "Un último matiz sobre `@theme`: solo admite variables y `@keyframes`, y debe estar en el nivel superior del archivo, no dentro de selectores ni media queries. Si necesitas que un token cambie según el tema o el viewport, define una variable normal en `:root` o `.dark` y referénciala desde `@theme inline`, como viste en la lección de modo oscuro. Así mantienes una sola fuente de verdad para tus tokens y evitas valores duplicados entre CSS y JavaScript.",
        },
        {
          type: "p",
          text: "En equipos grandes, coloca el bloque `@theme` en un archivo propio (por ejemplo `theme.css`) importado desde tu hoja principal. Revisa sus cambios con el mismo cuidado que una migración de base de datos: renombrar o eliminar un token puede afectar a cientos de componentes. Añadir tokens es barato; quitarlos requiere buscar usos y coordinar con diseño.",
        },
      ],
      keyTakeaways: [
        "En v4 el CSS es la configuración: `@theme` define tokens que generan utilidades y variables CSS.",
        "El prefijo (`--color-`, `--font-`, `--breakpoint-`…) decide qué utilidades se crean.",
        "`--color-*: initial;` reemplaza un namespace completo en lugar de extenderlo.",
        "`@source`, `@source not` y `@source inline()` controlan qué clases se generan.",
        "`npx @tailwindcss/upgrade` automatiza la migración desde v3.",
      ],
    },

    // ───────────────────────── AVANZADO ─────────────────────────
    {
      slug: "tailwind-utilidades-personalizadas-y-apply",
      title: "Utilidades personalizadas, variantes propias y los trade-offs de @apply",
      summary:
        "Crea utilidades con @utility, variantes con @custom-variant, usa @variant y @reference y decide cuándo @apply ayuda o perjudica.",
      skillId: "tailwind",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Tarde o temprano necesitarás algo que Tailwind no trae: una propiedad CSS nueva, un patrón visual de tu marca o un estado específico de tu aplicación. La v4 ofrece directivas para extender el framework de forma que tus utilidades se comporten exactamente como las nativas: funcionan con variantes, se ordenan correctamente en la cascada y solo se generan si se usan.",
        },
        { type: "h2", text: "@utility" },
        {
          type: "code",
          lang: "css",
          code: `@import "tailwindcss";

/* utilidad simple */
@utility content-auto {
  content-visibility: auto;
  contain-intrinsic-size: auto 500px;
}

/* utilidad funcional: tab-2, tab-4, tab-8 y tab-[12] */
@utility tab-* {
  tab-size: --value(integer, [integer]);
}

/* utilidad que lee del tema: scrollbar-marca-500 */
@utility scrollbar-* {
  scrollbar-color: --value(--color-*) transparent;
}`,
          caption: "Ahora hover:content-auto o md:tab-4 funcionan como cualquier utilidad.",
        },
        {
          type: "p",
          text: "La función `--value()` resuelve el valor después del guion: un tipo (`integer`, `number`, `percentage`), un valor arbitrario entre corchetes o un namespace del tema. A diferencia de escribir una clase en `@layer components`, las definidas con `@utility` se insertan en la capa de utilidades, se ordenan según su número de propiedades y aceptan todas las variantes.",
        },
        { type: "h2", text: "Variantes propias" },
        {
          type: "p",
          text: "Con `@custom-variant` creas prefijos nuevos. Es ideal para estados de tu aplicación expresados en atributos, como un tema de alto contraste o una sección en modo edición.",
        },
        {
          type: "code",
          lang: "css",
          code: `@custom-variant editando (&:where([data-modo=editar] *));
@custom-variant tema-contraste (&:where([data-tema=contraste], [data-tema=contraste] *));

/* uso: editando:outline-dashed tema-contraste:border-black */

/* aplicar una variante dentro de CSS propio */
.markdown a {
  color: var(--color-marca-700);
  @variant hover {
    text-decoration: underline;
  }
}`,
        },
        { type: "h2", text: "@apply: cuándo sí y cuándo no" },
        {
          type: "p",
          text: "`@apply` copia las declaraciones de utilidades dentro de una regla CSS propia: `.btn { @apply rounded-lg px-4 py-2; }`. Parece la solución natural a las clases largas, pero si lo usas para todo, vuelves a los problemas que Tailwind resolvía: nombres que inventar, CSS que crece con cada componente y estilos que se pisan en lugares lejanos.",
        },
        {
          type: "list",
          items: [
            "**Sí**: estilar HTML que no controlas (contenido de un CMS, Markdown renderizado, widgets de terceros).",
            "**Sí**: bloques `style` de componentes en Vue, Svelte o Angular cuando el equipo lo prefiere, con moderación.",
            "**No**: crear `.btn`, `.card`, `.input` para todo en vez de componentes de tu framework.",
            "**No**: \"limpiar\" el HTML de clases. La legibilidad se resuelve con componentes y orden de clases.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "En la v4, los bloques de estilo de Vue, Svelte o CSS Modules se compilan por separado y no conocen tu tema. Si usas `@apply` o variables del tema ahí, añade `@reference \"../app.css\";` al principio del bloque. Importa los tokens sin duplicar el CSS generado.",
        },
        { type: "h2", text: "La prioridad entre clases" },
        {
          type: "p",
          text: "Un detalle que confunde: en `class=\"p-4 p-2\"` el orden en el atributo **no importa**; gana la regla que aparece más tarde en el CSS generado, que Tailwind decide internamente. Por eso no puedes \"sobrescribir\" pasando otra clase al final. Para componentes que aceptan clases externas, usa `tailwind-merge`, que elimina las clases en conflicto. Como último recurso existe el modificador importante: `p-2!`.",
        },
        {
          type: "code",
          lang: "ts",
          code: `import { twMerge } from "tailwind-merge";
import { clsx, type ClassValue } from "clsx";

export function cn(...entradas: ClassValue[]) {
  return twMerge(clsx(entradas));
}

cn("px-4 py-2 bg-sky-600", false && "hidden", "bg-rose-600");
// → "px-4 py-2 bg-rose-600"`,
        },
        {
          type: "p",
          text: "Como regla general, antes de crear una utilidad propia pregúntate si la necesitas en varios lugares y si expresa un concepto de diseño estable. Si es un ajuste de un solo sitio, un valor arbitrario basta. Si es un patrón reutilizable con estructura (un botón, una tarjeta), lo que necesitas es un componente. Las utilidades propias encajan mejor para propiedades CSS que Tailwind aún no cubre o para tokens de marca muy específicos.",
        },
        {
          type: "p",
          text: "Documenta cada utilidad y variante propia en el mismo archivo CSS con un comentario breve que explique cuándo usarla. La extensión IntelliSense las autocompleta igual que las nativas, pero sin contexto, otro desarrollador no sabrá si `editando:` es una convención del equipo o un experimento abandonado. Revisa periódicamente las que ya nadie usa y elimínalas.",
        },
      ],
      keyTakeaways: [
        "`@utility` crea utilidades reales que aceptan variantes; `--value()` las hace funcionales.",
        "`@custom-variant` crea prefijos propios y `@variant` los aplica dentro de CSS.",
        "`@apply` es útil para HTML que no controlas, no para reemplazar componentes.",
        "En bloques de estilo aislados usa `@reference` para acceder al tema.",
        "El orden en el atributo `class` no decide el conflicto: usa `tailwind-merge`.",
      ],
    },
    {
      slug: "tailwind-componentes-y-sistemas-de-diseno",
      title: "Componentes y sistemas de diseño con Tailwind",
      summary:
        "Extrae componentes con variantes tipadas, combina clases con cn(), organiza tokens y escala Tailwind a un sistema de diseño de equipo.",
      skillId: "tailwind",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Tailwind brilla en proyectos grandes cuando se combina con una capa de **componentes**. Las utilidades son los átomos; los componentes (Button, Card, Input) encapsulan las combinaciones aprobadas; y los tokens del tema garantizan que todos hablan el mismo idioma visual. Sin esa estructura, cada desarrollador inventa su propio botón y la consistencia se pierde en semanas.",
        },
        { type: "h2", text: "Cuándo extraer un componente" },
        {
          type: "list",
          items: [
            "Cuando el mismo patrón aparece en tres o más lugares.",
            "Cuando el patrón tiene comportamiento o accesibilidad que no quieres repetir (estados de foco, `aria-*`, manejo de `disabled`).",
            "Para repeticiones locales, como los elementos de una lista, basta con un bucle o un `map`: no necesitas un componente nuevo.",
            "Las herramientas de edición múltiple del editor también son válidas para duplicaciones pequeñas dentro de un archivo.",
          ],
        },
        { type: "h2", text: "Variantes tipadas" },
        {
          type: "p",
          text: "Los componentes de un sistema tienen variantes (primario, secundario, peligro) y tamaños. Librerías como `class-variance-authority` (cva) o `tailwind-variants` modelan eso de forma declarativa y tipada. El resultado es un mapa explícito de las combinaciones permitidas, fácil de revisar en un pull request.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const boton = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors " +
    "focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variante: {
        primario: "bg-primario text-white hover:bg-primario/90 focus-visible:outline-primario",
        secundario: "border border-borde bg-superficie text-texto hover:bg-texto/5",
        peligro: "bg-red-600 text-white hover:bg-red-500 focus-visible:outline-red-600",
      },
      tamano: { sm: "h-8 px-3 text-sm", md: "h-10 px-4", lg: "h-12 px-6 text-lg" },
    },
    defaultVariants: { variante: "primario", tamano: "md" },
  },
);

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof boton>;

export function Boton({ className, variante, tamano, type = "button", ...props }: Props) {
  return <button type={type} className={cn(boton({ variante, tamano }), className)} {...props} />;
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Pon `type=\"button\"` por defecto en tus componentes de botón. Un `button` sin tipo dentro de un formulario es `submit`, y es una fuente clásica de envíos accidentales.",
        },
        { type: "h2", text: "Capas de tokens" },
        {
          type: "p",
          text: "Un sistema de diseño maduro separa tokens en dos niveles. Los **primitivos** son la paleta cruda (`--color-azul-600`). Los **semánticos** expresan intención (`--color-primario`, `--color-peligro`, `--color-borde`) y apuntan a primitivos. Los componentes solo usan tokens semánticos; así, cambiar la marca o añadir un tema oscuro se hace en un solo archivo. Con `--color-*: initial;` puedes incluso impedir que se usen colores fuera del sistema.",
        },
        { type: "h2", text: "Compartir el sistema en un monorepo" },
        {
          type: "p",
          text: "Publica un paquete `@acme/ui` con los componentes y un archivo `theme.css` con los tokens. Cada aplicación importa ese CSS y registra el paquete con `@source` para que Tailwind detecte las clases usadas dentro de los componentes.",
        },
        {
          type: "code",
          lang: "css",
          code: `/* apps/web/src/app.css */
@import "tailwindcss";
@import "@acme/ui/theme.css";
@source "../../../packages/ui/src";`,
        },
        { type: "h2", text: "Gobernanza y calidad" },
        {
          type: "list",
          items: [
            "Usa `prettier-plugin-tailwindcss` para ordenar clases de forma automática y reducir ruido en los diffs.",
            "Documenta los componentes en Storybook o en una página interna con cada variante y estado.",
            "Añade pruebas de regresión visual (Playwright con capturas, Chromatic) para los componentes base.",
            "Revisa en code review los valores arbitrarios: suelen indicar un token que falta o una desviación del diseño.",
            "Para componentes accesibles complejos (menús, diálogos, combobox), parte de librerías headless como Radix, React Aria o Headless UI y estilízalas con Tailwind.",
          ],
        },
        {
          type: "p",
          text: "Finalmente, no conviertas el sistema de diseño en una jaula. Los componentes deben aceptar un `className` para ajustes de layout (márgenes, ancho, posición) pero no para cambiar su identidad visual: si el equipo necesita constantemente sobrescribir colores o tamaños, es una señal de que falta una variante. Escucha esas señales y evoluciona el sistema con versiones y notas de cambio, igual que cualquier otra librería interna.",
        },
        {
          type: "p",
          text: "Un indicador útil de salud del sistema es medir cuántas veces aparecen colores primitivos (`bg-blue-600`) directamente en las pantallas de producto frente a tokens semánticos. Un script sencillo con `grep` en CI basta para detectar regresiones y abrir una conversación con el equipo antes de que la deuda visual crezca.",
        },
      ],
      keyTakeaways: [
        "Utilidades como átomos, componentes como combinaciones aprobadas y tokens como lenguaje común.",
        "cva o tailwind-variants modelan variantes y tamaños de forma declarativa y tipada.",
        "Separa tokens primitivos de semánticos y usa solo semánticos en componentes.",
        "En monorepos, comparte un `theme.css` y registra el paquete con `@source`.",
      ],
    },

    // ───────────────────────── EN PRODUCCIÓN ─────────────────────────
    {
      slug: "tailwind-accesibilidad",
      title: "Accesibilidad con Tailwind",
      summary:
        "Crea interfaces accesibles: foco visible, sr-only, contraste, movimiento reducido, forced-colors y objetivos táctiles adecuados.",
      skillId: "tailwind",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Tailwind no hace tu interfaz accesible ni inaccesible: te da herramientas. Pero como estilizas todo a mano, también es fácil romper cosas que el navegador hacía bien por defecto, sobre todo el **indicador de foco**. Esta lección reúne las prácticas que todo equipo debería aplicar, alineadas con WCAG 2.2.",
        },
        { type: "h2", text: "Foco visible siempre" },
        {
          type: "p",
          text: "Quitar el contorno con `outline-none` sin dar una alternativa deja a los usuarios de teclado sin saber dónde están. La regla: si quitas el estilo por defecto, añade uno propio con `focus-visible:`, que aparece al navegar con teclado pero no al hacer clic con el ratón. Asegura un contraste de al menos 3:1 entre el indicador y el fondo, y usa `outline-offset` para separarlo del elemento.",
        },
        {
          type: "code",
          lang: "html",
          code: `<a href="/precios"
   class="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600">
  Precios
</a>

<input class="rounded-md border border-slate-300 px-3 py-2
              focus:border-sky-600 focus:outline-hidden focus:ring-2 focus:ring-sky-600/40" />`,
        },
        {
          type: "callout",
          tone: "info",
          text: "En la v4, `outline-hidden` oculta el contorno pero mantiene uno transparente que aparece en el modo de **colores forzados** de Windows. `outline-none` pone `outline-style: none` de verdad. Prefiere `outline-hidden` cuando lo sustituyas por un anillo.",
        },
        { type: "h2", text: "Texto solo para lectores de pantalla" },
        {
          type: "p",
          text: "`sr-only` oculta un elemento visualmente pero lo mantiene en el árbol de accesibilidad. Úsalo para dar nombre a botones de solo icono o añadir contexto (\"Leer más sobre Tailwind\"). `not-sr-only` lo revierte, por ejemplo en un enlace \"Saltar al contenido\" que aparece al recibir foco.",
        },
        {
          type: "code",
          lang: "html",
          code: `<a href="#contenido"
   class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2">
  Saltar al contenido
</a>

<button type="button" aria-expanded="false" aria-controls="menu"
        class="inline-flex size-11 items-center justify-center rounded-md">
  <svg aria-hidden="true" class="size-6" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" /></svg>
  <span class="sr-only">Abrir menú</span>
</button>`,
        },
        { type: "h2", text: "Contraste, color y tamaño" },
        {
          type: "list",
          items: [
            "Texto normal: contraste mínimo 4.5:1; texto grande y componentes de interfaz: 3:1. `text-gray-400` sobre blanco **no** lo cumple; `text-gray-600` sí.",
            "No comuniques solo con color: acompaña un borde rojo de error con un mensaje y un icono.",
            "Objetivos táctiles cómodos de al menos 44 px (`size-11` o `min-h-11`); WCAG 2.2 exige un mínimo de 24 px.",
            "Usa `contrast-more:` para reforzar bordes y textos cuando el usuario pide más contraste.",
            "Usa `forced-colors:` para corregir detalles en el modo de alto contraste de Windows.",
          ],
        },
        { type: "h2", text: "Movimiento" },
        {
          type: "p",
          text: "Las animaciones pueden causar mareos a personas con trastornos vestibulares. Envuelve las animaciones decorativas con `motion-safe:` (solo se aplican si el usuario no pidió reducir el movimiento) o desactívalas con `motion-reduce:`. Por ejemplo, `motion-safe:animate-bounce` o `transition motion-reduce:transition-none`.",
        },
        { type: "h2", text: "Estado accesible como fuente de verdad" },
        {
          type: "p",
          text: "Estiliza a partir de atributos ARIA y nativos en lugar de clases ad hoc: `aria-[current=page]:font-semibold` para el enlace activo, `aria-invalid:border-red-600` para campos con error, `disabled:opacity-50` para botones deshabilitados. Así, si el estilo es correcto, el atributo también lo es, y el lector de pantalla anuncia lo mismo que se ve.",
        },
        {
          type: "p",
          text: "Por último, prueba de verdad: navega toda la página solo con el teclado, usa un lector de pantalla (VoiceOver, NVDA) al menos en los flujos críticos y automatiza auditorías con axe en tus tests end-to-end. Ningún framework de CSS sustituye esa verificación.",
        },
        {
          type: "p",
          text: "Recuerda también el modo de zoom: los usuarios con baja visión amplían el texto al 200 %. Usa unidades relativas (las de Tailwind ya están en rem), evita alturas fijas en contenedores de texto (`h-10` en un párrafo cortará el contenido) y prefiere `min-h-*` cuando necesites un mínimo. Comprueba que nada se superpone ni desaparece al ampliar.",
        },
        {
          type: "p",
          text: "Finalmente, integra la accesibilidad en tus componentes base. Si el botón, el enlace y el campo de texto del sistema de diseño ya traen el anillo de foco, el contraste correcto y el tamaño táctil adecuado, cada pantalla nueva hereda esas garantías sin esfuerzo adicional. Es mucho más eficaz que auditar y corregir pantalla por pantalla al final del proyecto.",
        },
      ],
      keyTakeaways: [
        "Nunca quites el foco sin sustituirlo: usa `focus-visible:outline-*` o anillos con buen contraste.",
        "`sr-only` da nombre a botones de icono; `not-sr-only` revela enlaces de salto al recibir foco.",
        "Cumple contraste 4.5:1 y objetivos táctiles amplios.",
        "Respeta `motion-reduce:` y estiliza a partir de atributos ARIA.",
      ],
    },
    {
      slug: "tailwind-rendimiento-y-buenas-practicas",
      title: "Rendimiento y buenas prácticas en producción",
      summary:
        "Evita clases dinámicas que Tailwind no detecta, mantén el CSS pequeño, usa capas y cascada correctamente y evita errores comunes.",
      skillId: "tailwind",
      level: "avanzado",
      minutes: 16,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Tailwind genera CSS escaneando tus archivos en busca de **cadenas que parezcan clases**. No ejecuta tu código ni entiende JavaScript: simplemente busca tokens. Entender esta mecánica explica la mayoría de los errores en producción, como \"en desarrollo funcionaba pero en producción la clase no existe\".",
        },
        { type: "h2", text: "Clases dinámicas: el error número uno" },
        {
          type: "p",
          text: "Si construyes un nombre de clase concatenando cadenas, Tailwind nunca ve la clase completa y no la genera. La solución es que cada clase posible aparezca **completa** en el código, normalmente en un objeto de mapeo.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `// ❌ Mal: Tailwind ve "bg-" y "-600", nunca "bg-emerald-600"
function Insignia({ color }: { color: "emerald" | "amber" | "red" }) {
  return <span className={"bg-" + color + "-600 text-white"}>…</span>;
}

// ✅ Bien: todas las clases aparecen completas
const coloresInsignia = {
  exito: "bg-emerald-600 text-white",
  aviso: "bg-amber-500 text-amber-950",
  error: "bg-red-600 text-white",
} as const;

function InsigniaEstado({ tono }: { tono: keyof typeof coloresInsignia }) {
  return <span className={"rounded-full px-2 py-0.5 text-xs " + coloresInsignia[tono]}>…</span>;
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si los valores vienen de una base de datos (por ejemplo, el color de una etiqueta elegido por el usuario), no intentes generar clases. Usa una variable CSS en línea: `style={{ \"--etiqueta\": color }}` con la clase `bg-(--etiqueta)`.",
        },
        { type: "h2", text: "Qué tan grande es el CSS" },
        {
          type: "p",
          text: "Como solo se generan las clases usadas, un proyecto típico termina con un CSS de 10 a 30 KB comprimido, que apenas crece con el tiempo. Para mantenerlo así: limita los valores arbitrarios (cada uno es una regla nueva), no uses `@source inline()` con patrones enormes, y no registres con `@source` carpetas que no contengan plantillas (como `node_modules` completo).",
        },
        { type: "h2", text: "Cascada y capas" },
        {
          type: "p",
          text: "Tailwind v4 usa capas CSS nativas: `theme`, `base`, `components` y `utilities`, en ese orden de prioridad creciente. Tu CSS sin capa tiene más prioridad que cualquier capa, así que un estilo global como `a { color: blue }` escrito fuera de `@layer` le gana a `text-slate-700`. Coloca tus estilos base dentro de `@layer base` para que las utilidades sigan mandando.",
        },
        {
          type: "code",
          lang: "css",
          code: `@import "tailwindcss";

@layer base {
  h1, h2, h3 { text-wrap: balance; }
  a { color: var(--color-marca-700); text-underline-offset: 2px; }
}

@layer components {
  .prose-legal { max-width: 65ch; line-height: 1.7; }
}`,
        },
        { type: "h2", text: "Rendimiento en el navegador" },
        {
          type: "list",
          items: [
            "Anima solo `transform` y `opacity` (`transition-transform`, `translate-*`, `scale-*`); animar `width` o `top` provoca recálculos de layout.",
            "Usa `will-change-transform` solo en elementos que realmente se animan y retíralo después.",
            "`content-visibility: auto` (con una utilidad propia) acelera listas largas fuera de pantalla.",
            "Las sombras y desenfoques grandes (`blur-3xl`, `backdrop-blur`) son caros en móviles de gama baja: úsalos con moderación.",
          ],
        },
        { type: "h2", text: "Buenas prácticas de equipo" },
        {
          type: "list",
          items: [
            "Ordena clases automáticamente con `prettier-plugin-tailwindcss`.",
            "Agrupa la lógica condicional de clases con `clsx` o `cn()`, no con plantillas de texto ilegibles.",
            "Evita mezclar Tailwind con otra librería de utilidades o con estilos globales agresivos.",
            "Mantén los tokens en un solo archivo de tema y revisa cada valor arbitrario en code review.",
            "Actualiza Tailwind con regularidad: las versiones menores de la v4 agregan variantes y utilidades útiles sin romper compatibilidad.",
          ],
        },
        {
          type: "p",
          text: "Con estas prácticas, Tailwind escala a equipos grandes con un CSS que no se degrada: cada componente es autocontenido, los tokens garantizan consistencia y el archivo final se mantiene pequeño sin esfuerzo manual.",
        },
        {
          type: "p",
          text: "Si algo no se aplica en producción, depura en este orden: busca la clase en el CSS generado; si no está, revisa que el archivo que la usa se escanee (o añádelo con `@source`) y que la clase aparezca completa; si está pero no gana, inspecciona la cascada en las herramientas del navegador para ver qué regla la sobrescribe, normalmente un estilo sin capa o una clase en conflicto.",
        },
        {
          type: "p",
          text: "Mide antes de optimizar: Lighthouse y la pestaña Performance te dirán si el CSS es realmente un cuello de botella. En la mayoría de proyectos con Tailwind no lo es; los problemas reales suelen ser imágenes sin optimizar, fuentes bloqueantes o demasiado JavaScript.",
        },
      ],
      keyTakeaways: [
        "Tailwind detecta cadenas completas: nunca construyas nombres de clase concatenando.",
        "Para valores en tiempo de ejecución usa variables CSS con `bg-(--variable)`.",
        "Los estilos base van en `@layer base` para no ganarle a las utilidades.",
        "Anima `transform` y `opacity` y limita los efectos caros en móviles.",
      ],
    },
  ],
};

export default track;
