import type { Lesson } from "../../types";

/** Tailwind CSS desde cero: lecciones 1–8 (primeros pasos y layouts). Ver docs/curriculum/tailwind.md. */
const lessons: Lesson[] = [
  // ─────────────────────────────────────────── 1
  {
    slug: "tailwind-por-que-utilidades",
    title: "Por qué Tailwind: estilos con clases pequeñas",
    summary: "Entiende qué problema resuelve Tailwind: el CSS que crece sin control, los nombres inventados y los cambios que rompen otras páginas.",
    skillId: "tailwind",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar qué es el enfoque de utilidades de Tailwind y en qué se diferencia de escribir tu propio CSS con clases como `.tarjeta`.",
    blocks: [
      {
        type: "p",
        text: `Imagina que trabajas en una tienda online. El archivo de estilos tiene 4.000 líneas. Te piden achicar el título de las tarjetas de producto, cambias la regla \`.card h3\` y, sin que nadie lo note, también se achica el título del carrito, que usaba la misma clase. Nadie se anima a borrar CSS viejo por miedo a romper algo.`,
      },
      {
        type: "p",
        text: `Ese es el problema que Tailwind ataca. En lugar de inventar una clase por componente y escribir sus reglas en otro archivo, armas el diseño directamente en el HTML con clases pequeñas que hacen **una sola cosa**.`,
      },
      {
        type: "term",
        term: "Clase utilitaria (utilidad)",
        definition: `una clase de CSS que aplica un único estilo y cuyo nombre dice cuál: \`p-4\` agrega relleno, \`text-center\` centra el texto, \`rounded-lg\` redondea las esquinas.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piénsalo como un juego de bloques de construcción. Con CSS tradicional tallas una pieza a medida para cada mueble. Con Tailwind tienes una caja de bloques estándar y armas cada mueble combinándolos. Donde la comparación se rompe: puedes crear bloques nuevos cuando hace falta, como verás más adelante.`,
      },
      { type: "h2", text: "El mismo botón, de dos maneras" },
      {
        type: "p",
        text: `Con CSS tradicional escribes una clase con nombre y sus reglas en un archivo aparte. Con Tailwind escribes las utilidades en el propio elemento. Mira las dos versiones del mismo botón:`,
      },
      {
        type: "code",
        lang: "html",
        code: `<!-- CSS tradicional: la clase vive en otro archivo -->
<button class="boton-comprar">Comprar</button>
<!-- .boton-comprar { background: #0284c7; color: white;
     padding: 8px 16px; border-radius: 8px; } -->

<!-- Tailwind: los estilos están a la vista -->
<button class="rounded-lg bg-sky-600 px-4 py-2 text-white">
  Comprar
</button>`,
        caption: "Mismo resultado: en Tailwind lees el diseño sin abrir otro archivo.",
      },
      {
        type: "p",
        text: `Lee la versión de Tailwind de izquierda a derecha: esquinas redondeadas grandes, fondo celeste tono 600, relleno horizontal 4 y vertical 2, texto blanco. Cada clase es una o dos líneas de CSS con nombre corto.`,
      },
      {
        type: "check",
        question: "Tu equipo usa Tailwind. Cambias `px-4` por `px-6` en el botón «Comprar» de la página de producto. ¿Qué otros botones cambian?",
        options: [
          "Todos los botones del sitio que usen `px-4`, porque la clase se redefine.",
          "Ninguno: el cambio afecta solo al elemento que editaste.",
          "Todos los botones que se llamen «Comprar».",
        ],
        answer: 1,
        explanation: "Las utilidades no se redefinen: `px-4` siempre significa lo mismo. Tú cambiaste qué clase usa ese botón, no qué hace la clase. Por eso los cambios en Tailwind son locales y no rompen otras páginas.",
      },
      { type: "h2", text: "Qué ganas y qué pagas" },
      {
        type: "term",
        term: "Escala de diseño",
        definition: `una lista corta de valores permitidos para tamaños, espacios y colores. En Tailwind, \`p-4\` y \`gap-4\` usan el mismo paso de la escala, así todo queda parejo.`,
      },
      {
        type: "compare",
        caption: "Tres formas de dar estilo a una página",
        columns: ["CSS con clases propias", "Atributo style", "Tailwind"],
        rows: [
          { label: "Inventar nombres", values: ["Sí, para todo", "No", "No"] },
          { label: "Valores coherentes", values: ["Depende de la disciplina", "Cada uno pone lo que quiere", "Sí: salen de la escala"] },
          { label: "Hover y pantallas chicas", values: ["Sí, en el archivo CSS", "No se puede", "Sí, en la misma clase"] },
          { label: "Tamaño del CSS final", values: ["Crece con cada pantalla", "No hay archivo", "Solo las clases que usas"] },
        ],
      },
      {
        type: "p",
        text: `El precio es aprender el vocabulario y aceptar atributos \`class\` largos. Lo primero se paga en una o dos semanas. Lo segundo se resuelve con **componentes**: si el botón se repite en veinte lugares, lo escribes una vez en React, Vue o una plantilla, y lo reutilizas.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: aprender Tailwind sin saber CSS. Cada utilidad es CSS con otro nombre. Si no sabes qué hacen \`display\`, el relleno o flexbox, las clases parecen magia y no puedes depurar. Si te falta base, la ruta de HTML y CSS de Forja va primero.`,
      },
      {
        type: "try",
        prompt: "Sin buscar nada, intenta adivinar qué hace cada clase: `text-center`, `font-bold`, `mt-8`, `bg-red-100`.",
        answer: "`text-center` centra el texto; `font-bold` lo pone en negrita; `mt-8` agrega margen arriba (margin-top) de 8 pasos de la escala; `bg-red-100` pone un fondo rojo muy claro. Los nombres son abreviaturas de propiedades CSS, por eso se aprenden rápido.",
      },
      {
        type: "check",
        question: "Una compañera dice: «Tailwind es lo mismo que escribir `style=\"...\"` en cada etiqueta». ¿Qué le responderías?",
        options: [
          "Tiene razón: es la misma técnica que `style`, solo que con nombres más cortos y fáciles de recordar.",
          "No del todo: las utilidades salen de una escala común y admiten hover y tamaños de pantalla.",
          "No: Tailwind no genera ningún CSS, el navegador calcula los estilos a partir de los nombres.",
        ],
        answer: 1,
        explanation: "Con `style` cada persona escribe cualquier valor y no puedes expresar estados como hover ni cambios por ancho de pantalla. Las utilidades comparten una escala y aceptan prefijos como `hover:` o `md:`. Y Tailwind sí genera un archivo CSS.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya sabes por qué existe Tailwind. En la próxima lección lo instalas en un proyecto real y ves cómo convierte tus clases en un archivo CSS que pesa poco.`,
      },
    ],
    keyTakeaways: [
      "Tailwind arma el diseño con utilidades: clases pequeñas que aplican un solo estilo.",
      "Los cambios son locales: editar las clases de un elemento no afecta a otros.",
      "Las utilidades salen de una escala común, así el diseño queda coherente.",
      "Las clases largas se resuelven con componentes, y saber CSS sigue siendo necesario.",
    ],
  },
  // ─────────────────────────────────────────── 2
  {
    slug: "tailwind-instalacion-con-vite",
    title: "Instalar Tailwind v4 en tu proyecto",
    summary: "Instala Tailwind v4 con Vite en tres pasos, entiende cómo genera el CSS y conoce las opciones para PostCSS, la CLI y tu editor.",
    skillId: "tailwind",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "instalar Tailwind v4 en un proyecto con Vite y explicar cómo pasa de tus clases a un archivo CSS.",
    blocks: [
      {
        type: "p",
        text: `Escribiste \`class="bg-sky-600"\` en un botón, abres la página y el botón sigue gris. Falta una pieza: algo tiene que leer tus archivos, ver qué clases usas y escribir el CSS correspondiente. Ese algo es Tailwind, y hay que conectarlo a tu proyecto.`,
      },
      {
        type: "term",
        term: "Herramienta de compilación (bundler)",
        definition: `un programa que prepara tu código para el navegador: junta archivos, los optimiza y recarga la página mientras trabajas. Vite es una de las más usadas.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una imprenta que imprime solo lo que pediste. Tailwind revisa tu pedido (tus archivos), anota cada clase que encuentra y entrega un CSS con exactamente esas clases. Si no usas \`bg-pink-500\`, no la imprime.`,
      },
      { type: "h2", text: "Cómo funciona por dentro" },
      {
        type: "diagram",
        caption: "Tailwind busca nombres de clases en tus archivos y genera solo el CSS de las que encuentra.",
        layout: "flow",
        nodes: [
          { label: "Tus archivos", sub: "HTML, JSX, Vue, plantillas" },
          { label: "Tailwind los escanea", sub: "busca textos que parecen clases", highlight: true },
          { label: "Genera el CSS", sub: "solo con las clases usadas" },
          { label: "El navegador lo aplica" },
        ],
      },
      {
        type: "p",
        text: `Tailwind no ejecuta tu código: lee el texto y busca palabras que coincidan con sus clases. Este detalle va a importar mucho en la lección sobre clases dinámicas. Por ahora, quédate con que el CSS final es pequeño porque solo incluye lo que usas.`,
      },
      {
        type: "check",
        question: "Tu proyecto usa 300 clases distintas de Tailwind. ¿Qué contiene el archivo CSS que se envía al navegador?",
        options: [
          "Todas las clases posibles de Tailwind, por si acaso alguna página nueva las necesita.",
          "Las reglas de esas 300 clases, más una base pequeña de estilos iniciales.",
          "Nada: Tailwind aplica los estilos con JavaScript en el navegador.",
        ],
        answer: 1,
        explanation: "Tailwind genera el CSS antes de publicar, a partir de las clases que encontró. No envía todas las clases posibles ni usa JavaScript en el navegador.",
      },
      { type: "h2", text: "Instalación con Vite en tres pasos" },
      {
        type: "p",
        text: `Partimos de un proyecto de Vite ya creado. Primero instalas dos paquetes: \`tailwindcss\` y su plugin para Vite.`,
      },
      {
        type: "term",
        term: "Plugin",
        definition: "una pieza que se enchufa a otra herramienta para agregarle una función. El plugin de Tailwind le enseña a Vite a generar el CSS de tus clases.",
      },
      {
        type: "code",
        lang: "bash",
        code: `npm install tailwindcss @tailwindcss/vite`,
      },
      {
        type: "p",
        text: `Después registras el plugin en la configuración de Vite y, por último, importas Tailwind en tu archivo CSS principal. Esa única línea \`@import\` trae todo: los estilos base y las utilidades.`,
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
        caption: "Paso 2: registrar el plugin en la configuración de Vite.",
      },
      {
        type: "code",
        lang: "css",
        code: `/* src/style.css: el CSS que ya importa tu página */
@import "tailwindcss";`,
        caption: "Paso 3: esta línea activa Tailwind.",
      },
      {
        type: "p",
        text: `Con \`npm run dev\` abierto, agrega \`class="text-3xl font-bold"\` a un título y guarda. El cambio aparece al instante. No hace falta un archivo de configuración aparte: en la v4 toda la personalización se hace desde CSS, como verás más adelante.`,
      },
      {
        type: "compare",
        caption: "Otras formas de instalarlo según tu proyecto",
        columns: ["Cuándo usarla", "Paquete"],
        rows: [
          { label: "Vite", values: ["React, Vue, Svelte o Astro con Vite", "`@tailwindcss/vite`"] },
          { label: "PostCSS", values: ["Next.js, Angular y otros que ya usan PostCSS", "`@tailwindcss/postcss`"] },
          { label: "CLI", values: ["Un sitio sin herramienta de compilación", "`@tailwindcss/cli`"] },
          { label: "Webpack", values: ["Proyectos que siguen con webpack", "`@tailwindcss/webpack`"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Muchos tutoriales viejos (de la v3) te dicen que corras \`npx tailwindcss init\` y escribas tres líneas \`@tailwind base\`, \`@tailwind components\` y \`@tailwind utilities\`. En la v4 eso ya no se usa: basta con \`@import "tailwindcss";\`. Si ves esas líneas, estás leyendo material desactualizado.`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `Instala la extensión **Tailwind CSS IntelliSense** en tu editor: autocompleta clases y muestra el CSS que genera cada una al pasar el cursor. Suma \`prettier-plugin-tailwindcss\` para que las clases queden siempre en el mismo orden.`,
      },
      {
        type: "check",
        question: "Agregaste `class=\"bg-sky-600\"` a un botón, pero el color no aparece. El plugin está en `vite.config.ts`. ¿Qué revisas primero?",
        options: [
          "Que el CSS principal tenga `@import \"tailwindcss\";` y que la página lo cargue.",
          "Que exista un archivo `tailwind.config.js` con la lista de colores que vas a usar.",
          "Que el navegador tenga instalada la extensión de Tailwind para interpretar las clases.",
        ],
        answer: 0,
        explanation: "Sin la línea `@import \"tailwindcss\";` en un CSS que tu página carga, no se genera nada. En la v4 no hace falta `tailwind.config.js`, y el navegador no necesita extensiones: recibe CSS normal.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya tienes Tailwind funcionando. Empezamos por lo que más se usa en cualquier diseño: los espacios entre las cosas y el tamaño de cada caja.`,
      },
    ],
    keyTakeaways: [
      "Tailwind escanea tus archivos como texto y genera CSS solo con las clases que encuentra.",
      "Con Vite: instala `tailwindcss` y `@tailwindcss/vite`, registra el plugin e importa `tailwindcss` en tu CSS.",
      "En la v4 no hace falta `tailwind.config.js` ni las directivas `@tailwind` de la v3.",
      "IntelliSense y el plugin de Prettier hacen mucho más fácil leer y escribir clases.",
    ],
  },
  // ─────────────────────────────────────────── 3
  {
    slug: "tailwind-espaciado-y-tamanos",
    title: "Espaciado y tamaños: la escala de Tailwind",
    summary: "Usa relleno, márgenes, gap y tamaños con la escala de Tailwind, y entiende por qué `p-4` mide 16 píxeles.",
    skillId: "tailwind",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "aplicar relleno, márgenes, separación y tamaños con la escala de Tailwind y calcular cuánto mide cada valor.",
    blocks: [
      {
        type: "p",
        text: `Una diseñadora te pasa una tarjeta: «16 píxeles de aire adentro, 24 entre tarjetas, el botón a 8 del texto». Con CSS propio escribirías esos números a mano y, con el tiempo, aparecerían 15, 17 y 18 px en otras pantallas. Tailwind te da una escala para que todos usen los mismos pasos.`,
      },
      {
        type: "term",
        term: "rem",
        definition: "una unidad de CSS relativa al tamaño de letra base de la página, que casi siempre es 16 px. Así, 1rem son 16 px y 0.25rem son 4 px.",
      },
      { type: "h2", text: "Un paso de la escala son 4 píxeles" },
      {
        type: "p",
        text: `Todo el espaciado sale de una variable, \`--spacing\`, que vale \`0.25rem\` (4 px). El número de la clase multiplica esa unidad: \`p-1\` son 4 px, \`p-4\` son 16 px y \`p-6\` son 24 px. Como es una multiplicación, cualquier entero funciona: \`mt-13\` existe sin configurar nada.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una caja de envío. El **relleno** (padding) es el plástico de burbujas entre la caja y el producto: está adentro. El **margen** (margin) es la distancia entre una caja y otra en el depósito: está afuera. El **gap** es la regla del depósito: «entre caja y caja, siempre 30 cm».`,
      },
      {
        type: "compare",
        caption: "Las familias de clases de espaciado",
        columns: ["Qué hace", "Ejemplos"],
        rows: [
          { label: "Relleno (padding)", values: ["Espacio dentro del borde", "`p-4`, `px-6`, `py-2`, `pt-8`"] },
          { label: "Margen (margin)", values: ["Espacio fuera del borde", "`m-4`, `mt-2`, `mx-auto`, `-mt-1`"] },
          { label: "Separación (gap)", values: ["Espacio entre hijos de flex o grid", "`gap-4`, `gap-x-6`, `gap-y-2`"] },
          { label: "Tamaño", values: ["Ancho y alto", "`w-64`, `h-10`, `size-8`, `w-full`"] },
        ],
      },
      {
        type: "p",
        text: `Las letras indican el lado: \`x\` horizontal, \`y\` vertical, \`t\` arriba, \`b\` abajo, \`l\` izquierda y \`r\` derecha. También existen \`ps\` y \`pe\` (inicio y fin), que se adaptan solas a idiomas que se leen de derecha a izquierda, como el árabe.`,
      },
      {
        type: "check",
        question: "La diseñadora pide 24 px de relleno a los costados y 12 px arriba y abajo. ¿Qué clases usas?",
        options: ["`px-24 py-12`", "`px-6 py-3`", "`p-6 py-12`"],
        answer: 1,
        explanation: "Cada paso son 4 px: 24 / 4 = 6 y 12 / 4 = 3. `px-24` serían 96 px. El número de la clase no son píxeles, son pasos de la escala.",
      },
      { type: "h2", text: "Tamaños: ancho, alto y límites" },
      {
        type: "p",
        text: `\`w-*\` y \`h-*\` usan la misma escala: \`w-64\` son 256 px. Para un cuadrado, \`size-10\` fija ancho y alto a la vez. Hay valores especiales muy útiles: \`w-full\` (todo el ancho del padre), \`w-1/2\` (la mitad), \`max-w-prose\` (un ancho cómodo para leer) y \`min-h-dvh\` (al menos el alto visible de la pantalla).`,
      },
      {
        type: "code",
        lang: "html",
        code: `<article class="mx-auto max-w-sm rounded-xl border border-slate-200 p-4">
  <img src="/taza.jpg" alt="Taza azul de cerámica" class="size-16 rounded-lg" />
  <h3 class="mt-3 font-semibold">Taza de cerámica</h3>
  <p class="mt-1 text-sm text-slate-600">Hecha a mano en Oaxaca.</p>
  <div class="mt-4 flex gap-2">
    <button type="button" class="px-3 py-1.5">Ver</button>
    <button type="button" class="px-3 py-1.5">Comprar</button>
  </div>
</article>`,
        caption: "Una tarjeta con ancho máximo, centrada, con relleno y espacios de la escala.",
      },
      {
        type: "p",
        text: `Línea por línea: \`mx-auto\` centra la tarjeta con márgenes automáticos a los lados y \`max-w-sm\` evita que se estire. \`size-16\` hace la imagen de 64 × 64 px. Los \`mt-*\` separan cada bloque del anterior y \`gap-2\` deja 8 px entre los botones. \`py-1.5\` muestra que también hay medios pasos.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: separar una lista de botones con \`mr-2\` en cada uno. El último queda con un margen que sobra y, si ocultas uno, el espacio se descuadra. Dentro de flex o grid usa \`gap-*\` en el padre: el espacio aparece solo **entre** los hijos.`,
      },
      {
        type: "try",
        prompt: "Calcula cuántos píxeles miden `p-5`, `w-72`, `gap-0.5` y `mt-10`.",
        answer: "`p-5` = 5 × 4 = 20 px; `w-72` = 72 × 4 = 288 px; `gap-0.5` = 0,5 × 4 = 2 px; `mt-10` = 10 × 4 = 40 px. Con la regla «número × 4» calculas cualquier valor.",
      },
      {
        type: "check",
        question: "Tienes una fila de 5 etiquetas con `mr-3` cada una. Al ocultar la última con JavaScript, la fila queda corrida a la izquierda. ¿Cuál es el arreglo más limpio?",
        options: [
          "Quitar `mr-3` de la última etiqueta con una clase especial que se agregue al ocultarla.",
          "Poner `flex gap-3` en el contenedor y quitar los márgenes de las etiquetas.",
          "Cambiar `mr-3` por `ml-3` en todas, así el espacio sobrante queda del otro lado.",
        ],
        answer: 1,
        explanation: "Con `gap` el espacio lo define el contenedor y solo existe entre hijos visibles. Los márgenes sueltos siempre dejan un sobrante en un extremo, sea el primero o el último.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Con espacios y tamaños ya puedes ordenar una pantalla. Ahora toca el texto: tamaños de letra, pesos y una sorpresa de Tailwind que desconcierta a todos el primer día.`,
      },
    ],
    keyTakeaways: [
      "Cada paso de la escala son 4 px (0.25rem): `p-4` mide 16 px.",
      "`p` es relleno interno, `m` es margen externo y `gap` separa los hijos de flex o grid.",
      "`size-*` fija ancho y alto a la vez; `w-full`, `max-w-*` y `min-h-dvh` resuelven límites comunes.",
      "Para separar elementos de una fila o lista, prefiere `gap` a los márgenes sueltos.",
    ],
  },
  // ─────────────────────────────────────────── 4
  {
    slug: "tailwind-tipografia",
    title: "Tipografía: tamaños, pesos y textos que se leen bien",
    summary: "Da jerarquía al texto con tamaños, pesos y alturas de línea, y entiende por qué en Tailwind un h1 se ve igual que un párrafo.",
    skillId: "tailwind",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "dar jerarquía a los textos de una página con las utilidades de tamaño, peso, altura de línea y recorte de Tailwind.",
    blocks: [
      {
        type: "p",
        text: `Instalaste Tailwind, escribiste un \`h1\` con el nombre de tu tienda y… se ve del mismo tamaño que un párrafo, sin negrita. Las listas tampoco tienen viñetas. No es un error: Tailwind lo hace a propósito.`,
      },
      {
        type: "term",
        term: "Preflight",
        definition: "los estilos base que Tailwind aplica al empezar. Quitan las diferencias entre navegadores y dejan títulos, listas y botones «en blanco» para que tú decidas cómo se ven.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como mudarte a un departamento con las paredes recién pintadas de blanco. Al principio parece vacío, pero no tienes que despegar el papel tapiz del dueño anterior. Cada estilo que veas lo pusiste tú.`,
      },
      {
        type: "p",
        text: `Ojo: Preflight cambia el aspecto, no el significado. Un \`h1\` sigue siendo el título principal para los buscadores y los lectores de pantalla. Elige la etiqueta por lo que el texto **es** y el tamaño con clases.`,
      },
      { type: "h2", text: "Tamaño, peso y altura de línea" },
      {
        type: "p",
        text: `Los tamaños van de \`text-xs\` a \`text-9xl\`, pasando por \`text-sm\`, \`text-base\`, \`text-lg\` y \`text-xl\`. Cada uno trae una altura de línea razonable. Si quieres otra, agrégala con una barra: \`text-sm/6\` es letra chica con una altura de línea de 6 pasos (24 px).`,
      },
      {
        type: "code",
        lang: "html",
        code: `<header class="max-w-2xl">
  <p class="text-sm font-semibold uppercase tracking-wide text-indigo-600">
    Novedades
  </p>
  <h1 class="mt-2 text-4xl font-bold tracking-tight text-balance text-slate-950">
    Envíos gratis a todo el país desde este lunes
  </h1>
  <p class="mt-4 text-lg/8 text-pretty text-slate-600">
    Compra antes del viernes y recibe tu pedido en 48 horas.
  </p>
</header>`,
        caption: "Tres niveles de jerarquía con tamaño, peso y color.",
      },
      {
        type: "p",
        text: `El peso va de \`font-thin\` a \`font-black\`; los más usados son \`font-medium\`, \`font-semibold\` y \`font-bold\`. \`tracking-tight\` junta las letras, ideal en títulos grandes. \`text-balance\` reparte un título en líneas parejas y \`text-pretty\` evita que un párrafo termine con una palabra sola.`,
      },
      {
        type: "check",
        question: "Quieres un subtítulo de 14 px con interlineado de 24 px. ¿Qué clase es la más directa?",
        options: ["`text-sm leading-24`", "`text-sm/6`", "`text-14/24`"],
        answer: 1,
        explanation: "`text-sm` son 14 px y la barra fija la altura de línea en pasos de la escala: 6 × 4 = 24 px. `leading-24` serían 96 px, y `text-14` no es un tamaño de Tailwind.",
      },
      { type: "h2", text: "Textos largos que no rompen el diseño" },
      {
        type: "p",
        text: `En la vida real los textos vienen de usuarios: nombres de producto eternos, correos larguísimos. Dos utilidades evitan que rompan tu diseño:`,
      },
      {
        type: "compare",
        caption: "Cómo recortar textos largos",
        columns: ["Qué hace", "Cuándo usarla"],
        rows: [
          { label: "`truncate`", values: ["Una sola línea y puntos suspensivos al final", "Nombres en listas, correos en menús"] },
          { label: "`line-clamp-3`", values: ["Muestra hasta 3 líneas y corta el resto", "Descripciones en tarjetas de producto"] },
          { label: "`break-words`", values: ["Parte palabras larguísimas para que no desborden", "Enlaces o textos sin espacios"] },
        ],
      },
      {
        type: "try",
        prompt: "En tu app de delivery, el nombre del restaurante «Parrilla Don Ramón – Sucursal Avenida Libertador» rompe la tarjeta en el celular. ¿Qué clase le pondrías y qué ve el usuario?",
        answer: "`truncate` en el título: queda en una línea, por ejemplo «Parrilla Don Ramón – Sucu…». Si el nombre completo importa, `line-clamp-2` muestra dos líneas. Si está dentro de un elemento flex, recuerda también `min-w-0` (lo verás en la lección de flexbox).",
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: usar \`h-10\` en un contenedor de texto para «igualar alturas». Si alguien agranda la letra en su teléfono, el texto se corta o se encima. Para textos, usa \`min-h-*\` en lugar de alturas fijas.`,
      },
      {
        type: "check",
        question: "En tu blog, el `h2` de cada sección se ve igual que el texto normal. ¿Cuál es la mejor solución?",
        options: [
          "Cambiar los `h2` por `p` con negrita, ya que de todas formas se ven igual.",
          "Mantener `h2` y agregarle clases como `text-2xl font-semibold`.",
          "Desactivar Tailwind en esa página.",
        ],
        answer: 1,
        explanation: "La etiqueta dice qué es el texto (un título de sección) y las clases dicen cómo se ve. Cambiar a `p` haría que lectores de pantalla y buscadores pierdan la estructura.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya controlas el tamaño y la forma del texto. Falta darle vida: en la próxima lección aprendes la paleta de colores de Tailwind y cómo hacer un color más transparente con una barra.`,
      },
    ],
    keyTakeaways: [
      "Preflight deja títulos y listas sin estilo: la etiqueta da el significado y las clases, el aspecto.",
      "`text-*` fija el tamaño; con una barra (`text-sm/6`) eliges también la altura de línea.",
      "`font-*`, `tracking-*`, `text-balance` y `text-pretty` afinan pesos y reparto del texto.",
      "`truncate` y `line-clamp-*` evitan que textos largos rompan el diseño.",
    ],
  },
  // ─────────────────────────────────────────── 5
  {
    slug: "tailwind-color-y-opacidad",
    title: "Color: la paleta y la transparencia",
    summary: "Usa la paleta de Tailwind con fondos, textos y bordes, aplica transparencia con una barra y evita el borde negro sorpresa de la v4.",
    skillId: "tailwind",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "aplicar colores de la paleta a fondos, textos y bordes, usar transparencias y elegir combinaciones con buen contraste.",
    blocks: [
      {
        type: "p",
        text: `Tu app bancaria necesita un aviso amarillo: «Tu tarjeta vence en 3 días». Con CSS propio buscarías un amarillo, un amarillo más oscuro para el texto y otro para el borde. Tailwind ya trae una paleta pensada para que esos tonos combinen entre sí.`,
      },
      { type: "h2", text: "Cómo se nombra un color" },
      {
        type: "p",
        text: `Cada color tiene una familia y un tono: \`amber-500\`. Hay familias de grises (\`slate\`, \`gray\`, \`zinc\`, \`stone\`) y de colores (\`red\`, \`amber\`, \`emerald\`, \`sky\`, \`indigo\`, \`rose\` y más). El tono va de \`50\`, casi blanco, a \`950\`, casi negro.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en el muestrario de una pinturería: una tira por color, del más claro arriba al más oscuro abajo. Tailwind te da ese muestrario y tú eliges la tira y el casillero. Como todas las tiras siguen la misma lógica, un 100 de una familia combina con un 800 de la misma.`,
      },
      {
        type: "p",
        text: `El color se aplica con un prefijo que dice a qué parte va: \`bg-\` para el fondo, \`text-\` para la letra, \`border-\` para el borde. También hay \`ring-\`, \`outline-\`, \`fill-\` y \`stroke-\` (para íconos SVG) y \`decoration-\` (para el subrayado).`,
      },
      {
        type: "code",
        lang: "html",
        code: `<div class="rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-900">
  <p class="font-medium">Tu tarjeta vence en 3 días</p>
  <p class="mt-1 text-amber-900/75">Pide la renovación desde la app.</p>
</div>`,
        caption: "Fondo claro, borde medio y texto oscuro de la misma familia.",
      },
      {
        type: "check",
        question: "Quieres un mensaje de éxito que se lea bien. ¿Qué combinación eliges?",
        options: [
          "`bg-emerald-500 text-emerald-400`",
          "`bg-emerald-50 text-emerald-800`",
          "`bg-emerald-200 text-emerald-300`",
        ],
        answer: 1,
        explanation: "Para leer bien, el fondo y el texto deben estar lejos en la escala: un 50 con un 800 tiene mucho contraste. Tonos vecinos, como 500 y 400, casi no se distinguen.",
      },
      { type: "h2", text: "Transparencia con una barra" },
      {
        type: "term",
        term: "Opacidad",
        definition: "cuánto se ve un color: 100 % es sólido y 0 % es invisible. Con 50 % se mezcla a medias con lo que hay detrás.",
      },
      {
        type: "p",
        text: `Para hacer un color más transparente agrega una barra y el porcentaje: \`bg-sky-500/20\` es un celeste al 20 %, ideal para resaltar una fila. En el ejemplo de arriba, \`text-amber-900/75\` deja el segundo texto un poco más suave que el primero.`,
      },
      {
        type: "term",
        term: "oklch",
        definition: "una forma moderna de escribir colores en CSS. Tailwind v4 define su paleta así: los colores se ven más vivos en pantallas actuales y los tonos de una familia avanzan de forma pareja.",
      },
      {
        type: "callout",
        tone: "warning",
        text: `Sorpresa de la v4: el color de borde por defecto es el del texto (\`currentColor\`). Un \`border\` solo, en una tarjeta con texto oscuro, dibuja un borde oscuro. Escribe siempre el color junto al borde: \`border border-slate-200\`.`,
      },
      {
        type: "try",
        prompt: "Elige clases para un botón «Eliminar cuenta» rojo con texto blanco, y para la etiqueta «Pendiente» de un pedido: fondo amarillo claro, texto amarillo oscuro.",
        answer: "Botón: `bg-red-600 text-white` (y un `hover:` más oscuro, que verás después). Etiqueta: `bg-amber-100 text-amber-800`. En ambos casos el fondo y el texto quedan lejos en la escala, por eso se leen bien.",
      },
      {
        type: "list",
        items: [
          "Elige dos o tres grises y úsalos siempre igual: por ejemplo `slate-900` para texto principal y `slate-600` para secundario.",
          "Usa los colores con intención: rojo para errores, verde para éxito, amarillo para avisos.",
          "No comuniques solo con color: un error rojo también necesita un texto que diga qué pasó.",
        ],
      },
      {
        type: "check",
        question: "Tu tabla de pedidos tiene filas con `border-b` y las líneas se ven negras y pesadas. ¿Por qué pasa y cómo lo arreglas?",
        options: [
          "Es un error del navegador con las tablas; se arregla agregando `border-0` a cada fila.",
          "En la v4 el borde toma el color del texto; agrega un color suave como `border-slate-200`.",
          "Falta importar la paleta de colores de Tailwind en el CSS, así que el borde queda negro.",
        ],
        answer: 1,
        explanation: "En la v4 el borde sin color usa `currentColor`, es decir, el color del texto. Escribir el color del borde de forma explícita lo resuelve. `border-0` quitaría el borde.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `¿Y si la marca usa un azul que no está en la paleta, o el diseño pide exactamente 117 px? Para esos casos existen los valores arbitrarios: la salida de emergencia de Tailwind.`,
      },
    ],
    keyTakeaways: [
      "Un color es familia más tono (`sky-600`) y se aplica con un prefijo: `bg-`, `text-`, `border-`…",
      "Para leer bien, combina tonos lejanos de la misma familia, como 50 con 800.",
      "Una barra agrega transparencia: `bg-sky-500/20`.",
      "En la v4 escribe siempre el color del borde: `border border-slate-200`.",
    ],
  },
  // ─────────────────────────────────────────── 6
  {
    slug: "tailwind-valores-arbitrarios",
    title: "Valores arbitrarios: la salida de emergencia",
    summary: "Usa valores fuera de la escala con corchetes y variables CSS con paréntesis, y aprende cuándo conviene convertirlos en un token.",
    skillId: "tailwind",
    level: "principiante",
    minutes: 5,
    module: "Primeros pasos",
    objective: "escribir valores arbitrarios y variables CSS en clases de Tailwind y decidir cuándo usarlos y cuándo no.",
    blocks: [
      {
        type: "p",
        text: `Integras el botón de pago de una pasarela que exige su color exacto, \`#009ee3\`. Y el mapa de sucursales tiene que quedar a 117 px del borde superior, ni uno más. Ninguno de esos valores está en la escala de Tailwind. ¿Vuelves a escribir CSS aparte?`,
      },
      {
        type: "term",
        term: "Valor arbitrario",
        definition: `un valor que escribes tú entre corchetes dentro de una clase, cuando la escala no lo tiene: \`top-[117px]\` o \`bg-[#009ee3]\`.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como el menú de un restaurante con una línea al final: «platos fuera de carta, consulte». Existe y te salva la noche, pero si todos piden fuera de carta, la cocina se vuelve un caos. La carta (la escala) es lo normal; lo arbitrario, la excepción.`,
      },
      { type: "h2", text: "Corchetes y paréntesis" },
      {
        type: "code",
        lang: "html",
        code: `<!-- un valor exacto -->
<div class="absolute top-[117px] left-4">Mapa</div>
<button class="bg-[#009ee3] px-4 py-2 text-white">Pagar</button>

<!-- los guiones bajos se convierten en espacios -->
<div class="grid grid-cols-[200px_1fr]">…</div>

<!-- leer una variable CSS: atajo con paréntesis -->
<div class="bg-(--color-promo) text-white">Oferta</div>`,
        caption: "Corchetes para valores exactos y paréntesis para variables CSS.",
      },
      {
        type: "p",
        text: `Dentro de los corchetes no puede haber espacios, porque el espacio separa una clase de otra. Por eso \`grid-cols-[200px_1fr]\` usa un guion bajo, que Tailwind convierte en espacio: dos columnas, una de 200 px y otra con el resto.`,
      },
      {
        type: "p",
        text: `Los paréntesis leen una variable CSS: \`bg-(--color-promo)\` equivale a \`bg-[var(--color-promo)]\`. Es útil cuando el valor cambia mientras la app corre, por ejemplo un color que elige el usuario. Lo verás a fondo en la lección de clases dinámicas.`,
      },
      {
        type: "check",
        question: "Escribes `class=\"grid-cols-[1fr 2fr]\"` y la rejilla no funciona. ¿Por qué?",
        options: [
          "Porque `fr` no es una unidad válida dentro de los corchetes de Tailwind.",
          "Porque el espacio corta la clase en dos; debe ser `grid-cols-[1fr_2fr]`.",
          "Porque los valores arbitrarios solo aceptan píxeles, no unidades de grid.",
        ],
        answer: 1,
        explanation: "En el atributo `class` el espacio separa clases, así que el navegador ve `grid-cols-[1fr` y `2fr]`, que no existen. El guion bajo es la forma de escribir un espacio dentro de los corchetes.",
      },
      { type: "h2", text: "Cuándo sí y cuándo no" },
      {
        type: "p",
        text: `Un valor arbitrario es una regla nueva en el CSS y, peor, un número suelto que nadie más del equipo conoce. Si el mismo \`bg-[#009ee3]\` aparece en tres lugares, ya no es una excepción: es un color de tu sistema que merece un nombre propio, un **token** del tema. Aprenderás a crearlos en la lección de \`@theme\`.`,
      },
      {
        type: "compare",
        caption: "¿Valor arbitrario o token del tema?",
        columns: ["Valor arbitrario", "Token del tema"],
        rows: [
          { label: "Uso", values: ["Una vez, en un solo lugar", "Se repite en varias pantallas"] },
          { label: "Ejemplo", values: ["`top-[117px]` para alinear un mapa", "El color de tu marca"] },
          { label: "Si cambia", values: ["Lo editas en ese lugar", "Lo cambias una vez y se actualiza todo"] },
        ],
      },
      {
        type: "try",
        prompt: "Revisas un proyecto y encuentras `text-[15px]` en 40 archivos. ¿Qué problema ves y qué propondrías?",
        answer: "Es un tamaño de letra que el equipo usa todo el tiempo pero no está en la escala: cada uno lo escribe a mano y es fácil que alguien ponga 14 o 16 px. Lo mejor es acordar con diseño si se puede usar `text-sm` (14 px) o `text-base` (16 px). Si no, se define como token del tema, algo que aprenderás en la lección de `@theme`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: `Hay incluso propiedades arbitrarias: \`[mask-type:luminance]\` aplica cualquier propiedad CSS que Tailwind no tenga como clase. Úsalas con la misma regla: excepción, no costumbre.`,
      },
      {
        type: "check",
        question: "¿Cuál de estos casos justifica mejor un valor arbitrario?",
        options: [
          "El color principal de la marca, usado en botones, enlaces y encabezados.",
          "Un ancho de 37 px para encajar el logo de un banco aliado en un único lugar.",
          "Todos los márgenes de la app, para que coincidan exacto con el diseño en píxeles.",
        ],
        answer: 1,
        explanation: "Un caso único y aislado es justo para lo que existe la salida de emergencia. El color de marca debe ser un token. Y llevar todos los márgenes a valores arbitrarios rompe la escala, que es lo que mantiene coherente el diseño.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya conoces las piezas: espacio, texto y color. Ahora vas a ordenarlas en la pantalla. Empezamos por flexbox, la herramienta para alinear cosas en una fila o una columna.`,
      },
    ],
    keyTakeaways: [
      "Los corchetes permiten valores fuera de la escala: `top-[117px]`, `bg-[#009ee3]`.",
      "Dentro de los corchetes, el guion bajo reemplaza al espacio.",
      "Los paréntesis leen variables CSS: `bg-(--color-promo)`.",
      "Si un valor arbitrario se repite, conviértelo en un token del tema.",
    ],
  },
  // ─────────────────────────────────────────── 7
  {
    slug: "tailwind-flexbox",
    title: "Flexbox: alinear en una fila o una columna",
    summary: "Arma barras de navegación, filas de botones y pies de página pegados abajo con las utilidades de flexbox de Tailwind.",
    skillId: "tailwind",
    level: "principiante",
    minutes: 8,
    module: "Ordenar la pantalla",
    objective: "alinear y repartir elementos en una fila o columna con `flex`, `justify-*`, `items-*`, `gap-*` y `flex-1`.",
    blocks: [
      {
        type: "p",
        text: `Casi todas las apps tienen una barra arriba: el logo a la izquierda, los enlaces a la derecha, todo centrado en altura. Si pones los elementos uno tras otro, quedan apilados o pegados. Necesitas una forma de decir «ponlos en fila, separados y alineados».`,
      },
      {
        type: "term",
        term: "Flexbox",
        definition: `un modo de CSS que ordena a los hijos de un elemento en una fila o una columna y reparte el espacio entre ellos. En Tailwind se activa con la clase \`flex\`.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una repisa de libros. \`flex\` pone los libros en la repisa, uno al lado del otro. \`justify-*\` decide si se juntan a la izquierda, al centro o se reparten a lo largo. \`items-*\` decide si se apoyan abajo, arriba o al medio cuando hay libros de distintas alturas.`,
      },
      { type: "h2", text: "Dos ejes y dos clases" },
      {
        type: "term",
        term: "Eje principal y eje cruzado",
        definition: `el eje principal es la dirección en que se ordenan los hijos (horizontal en una fila). El cruzado es el perpendicular (vertical en una fila). Con \`flex-col\` se invierten.`,
      },
      {
        type: "compare",
        caption: "Las clases que más vas a usar en flexbox",
        columns: ["Qué controla", "Valores comunes"],
        rows: [
          { label: "`justify-*`", values: ["Reparto en el eje principal", "`justify-between`, `justify-center`, `justify-end`"] },
          { label: "`items-*`", values: ["Alineación en el eje cruzado", "`items-center`, `items-start`, `items-baseline`"] },
          { label: "`gap-*`", values: ["Espacio entre hijos", "`gap-2`, `gap-x-6`"] },
          { label: "`flex-col`", values: ["Cambia la fila por una columna", "`flex-col`, `flex-row`"] },
        ],
      },
      {
        type: "code",
        lang: "html",
        code: `<header class="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-3">
  <a href="/" class="flex items-center gap-2 font-semibold">
    <img src="/logo.svg" alt="" class="size-8 shrink-0" />
    <span>Mercadito</span>
  </a>
  <nav aria-label="Principal" class="flex gap-6 text-sm text-slate-600">
    <a href="/ofertas">Ofertas</a>
    <a href="/pedidos">Mis pedidos</a>
  </nav>
</header>`,
        caption: "Barra con logo a la izquierda y enlaces a la derecha.",
      },
      {
        type: "p",
        text: `El \`header\` es una fila (\`flex\`) con los hijos centrados en altura (\`items-center\`) y empujados a los extremos (\`justify-between\`). Dentro, el enlace del logo es otra fila pequeña que alinea imagen y texto. Flexbox se anida sin problema.`,
      },
      {
        type: "check",
        question: "Quieres tres botones centrados horizontalmente en una fila, con 12 px entre ellos. ¿Qué clases pones en el contenedor?",
        options: [
          "`flex items-center gap-3`",
          "`flex justify-center gap-3`",
          "`flex-col justify-center gap-12`",
        ],
        answer: 1,
        explanation: "En una fila, el eje principal es horizontal, así que centrar a lo ancho es `justify-center`. `items-center` centra en altura. Y 12 px son 3 pasos: `gap-3`.",
      },
      { type: "h2", text: "Quién crece y quién no" },
      {
        type: "p",
        text: `Por defecto, cada hijo ocupa lo que mide su contenido. \`flex-1\` hace que un hijo crezca para llenar el espacio libre: perfecto para un buscador que ocupa todo el ancho entre un ícono y un botón. \`shrink-0\` hace lo contrario: impide que un ícono o un avatar se aplaste cuando falta espacio.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `El error más famoso de flexbox: un texto largo dentro de un hijo \`flex-1\` no se recorta con \`truncate\` y desborda. La causa es que los hijos flex no se achican por debajo de su contenido. La solución es agregar \`min-w-0\` a ese hijo.`,
      },
      {
        type: "try",
        prompt: "Arma con clases un pie de página que quede pegado abajo aunque la página tenga poco contenido. Pista: el `body` tiene tres hijos, `header`, `main` y `footer`.",
        answer: "En el contenedor: `flex min-h-dvh flex-col` (columna que mide al menos el alto de la pantalla). En el `main`: `flex-1`, para que crezca y empuje el `footer` hasta abajo. El `header` y el `footer` miden lo que su contenido.",
      },
      {
        type: "p",
        text: `Una última clase: \`flex-wrap\` deja que los hijos pasen a la línea siguiente cuando no caben, como las etiquetas de filtros de una tienda. Sin ella, flexbox intenta meter todo en una sola línea.`,
      },
      {
        type: "check",
        question: "En la lista de chats de tu app, cada fila tiene avatar, nombre con el último mensaje y hora. Con mensajes largos, el avatar se achica y la hora sale de la pantalla. ¿Qué arreglo aplicas?",
        options: [
          "Poner `w-full` en el avatar y en la hora, para que ocupen siempre su lugar en la fila.",
          "`shrink-0` en avatar y hora; `flex-1 min-w-0` en el texto, con `truncate` en el mensaje.",
          "Quitar `flex` de la fila y usar márgenes fijos, así el texto largo baja a otra línea.",
        ],
        answer: 1,
        explanation: "Avatar y hora no deben encogerse (`shrink-0`). El texto debe ocupar el resto (`flex-1`) y poder achicarse (`min-w-0`) para que `truncate` corte el mensaje con puntos suspensivos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Flexbox piensa en una sola dirección. Cuando necesitas filas y columnas que cuadren a la vez, como un catálogo de productos, la herramienta es grid.`,
      },
    ],
    keyTakeaways: [
      "`flex` ordena a los hijos en fila; `flex-col`, en columna.",
      "`justify-*` reparte en el eje principal e `items-*` alinea en el cruzado.",
      "`flex-1` hace crecer a un hijo y `shrink-0` evita que se aplaste.",
      "Si un texto no se recorta dentro de un hijo flex, agrégale `min-w-0`.",
    ],
  },
  // ─────────────────────────────────────────── 8
  {
    slug: "tailwind-grid",
    title: "Grid: filas y columnas que cuadran",
    summary: "Arma catálogos, galerías y el esqueleto de una app con grid: columnas, tramos, plantillas propias y rejillas que se adaptan solas.",
    skillId: "tailwind",
    level: "principiante",
    minutes: 8,
    module: "Ordenar la pantalla",
    objective: "construir rejillas con `grid`, `grid-cols-*` y `col-span-*`, y elegir entre grid y flexbox según el caso.",
    blocks: [
      {
        type: "p",
        text: `El catálogo de tu tienda muestra productos en filas de tres. Con flexbox, si un producto tiene un nombre más largo, la fila se desacomoda y las columnas no quedan alineadas. Necesitas una cuadrícula de verdad, con columnas fijas que se respeten fila tras fila.`,
      },
      {
        type: "term",
        term: "Grid",
        definition: `un modo de CSS que divide un elemento en filas y columnas, como una tabla invisible, y ubica a cada hijo en una celda. En Tailwind se activa con \`grid\`.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una caja de huevos: los huecos ya están definidos y cada huevo cae en el suyo, alineado con los de las otras filas. Flexbox, en cambio, es una fila de personas en una cola: cada una ocupa lo que necesita.`,
      },
      { type: "h2", text: "Columnas, tramos y plantillas" },
      {
        type: "code",
        lang: "html",
        code: `<!-- tres columnas iguales -->
<ul class="grid grid-cols-3 gap-6">
  <li class="col-span-2 rounded-xl bg-sky-50 p-4">Producto destacado</li>
  <li class="rounded-xl border border-slate-200 p-4">Taza</li>
  <li class="rounded-xl border border-slate-200 p-4">Mate</li>
</ul>

<!-- plantilla propia: barra lateral fija + contenido -->
<div class="grid min-h-dvh grid-cols-[16rem_1fr]">
  <aside class="border-r border-slate-200 p-4">Menú</aside>
  <main class="p-6">Contenido</main>
</div>`,
        caption: "Columnas iguales con un destacado que ocupa dos, y una plantilla con valor arbitrario.",
      },
      {
        type: "p",
        text: `\`grid-cols-3\` crea tres columnas del mismo ancho. \`col-span-2\` hace que el destacado ocupe dos celdas de ancho. En el segundo ejemplo, \`grid-cols-[16rem_1fr]\` define una columna de 16rem y otra con todo lo que sobra: el esqueleto típico de un panel de administración.`,
      },
      {
        type: "term",
        term: "fr (fracción)",
        definition: `una unidad de grid que significa «una parte del espacio libre». Con \`1fr 2fr\`, la segunda columna mide el doble que la primera.`,
      },
      {
        type: "check",
        question: "En una rejilla `grid-cols-4`, una tarjeta tiene `col-span-2`. ¿Cuánto del ancho ocupa?",
        options: [
          "Dos columnas: la mitad del ancho.",
          "Dos filas de alto.",
          "El doble que toda la rejilla, así que se desborda.",
        ],
        answer: 0,
        explanation: "`col-span-2` abarca dos de las cuatro columnas, es decir, la mitad. Para ocupar varias filas se usa `row-span-*`.",
      },
      { type: "h2", text: "Rejillas que se adaptan solas" },
      {
        type: "p",
        text: `A veces no sabes cuántas columnas caben: depende de la pantalla. Con un valor arbitrario puedes pedirle al navegador «tantas columnas de al menos 14rem como entren»:`,
      },
      {
        type: "code",
        lang: "html",
        code: `<ul class="grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-6">
  <li class="flex flex-col rounded-xl border border-slate-200 p-4">
    <h3 class="font-semibold">Taza de cerámica</h3>
    <p class="mt-1 text-sm text-slate-600">Apta para lavavajillas.</p>
    <button type="button" class="mt-auto pt-4 text-left text-sky-700">Agregar</button>
  </li>
</ul>`,
        caption: "Columnas automáticas y el botón empujado al fondo de cada tarjeta.",
      },
      {
        type: "p",
        text: `Fíjate en el truco dentro de la tarjeta: es una columna flex y el botón tiene \`mt-auto\`, un margen superior automático que lo empuja al fondo. Así, todos los botones quedan a la misma altura aunque las descripciones midan distinto. Grid para la rejilla, flex dentro de cada tarjeta.`,
      },
      {
        type: "compare",
        caption: "¿Grid o flexbox?",
        columns: ["Flexbox", "Grid"],
        rows: [
          { label: "Piensa en", values: ["Una dirección: fila o columna", "Dos direcciones: filas y columnas"] },
          { label: "Ideal para", values: ["Barras, botones, ícono + texto", "Catálogos, galerías, esqueleto de página"] },
          { label: "El tamaño lo decide", values: ["Sobre todo el contenido", "Sobre todo la plantilla"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: `El atajo más corto para centrar algo en ambos ejes: \`grid place-items-center\`. Sirve para la pantalla de «Cargando…» o un mensaje de lista vacía.`,
      },
      {
        type: "try",
        prompt: "Para cada caso, ¿grid o flexbox? a) Un formulario con etiquetas a la izquierda y campos a la derecha, todos alineados. b) Un botón con un ícono y un texto. c) Una galería de fotos.",
        answer: "a) Grid: necesitas que las columnas de etiquetas y campos cuadren fila tras fila. b) Flexbox: es una sola fila con dos cosas alineadas. c) Grid: es una cuadrícula, ideal con columnas automáticas.",
      },
      {
        type: "check",
        question: "En tu catálogo, los botones «Agregar» quedan a distintas alturas porque las descripciones tienen largos distintos. Ya usas `grid` para la rejilla. ¿Qué agregas?",
        options: [
          "Una altura fija `h-40` a cada descripción para igualarlas.",
          "`flex flex-col` en cada tarjeta y `mt-auto` en el botón.",
          "`items-center` en la rejilla, que alinea los botones al medio.",
        ],
        answer: 1,
        explanation: "Las tarjetas de una fila ya miden lo mismo gracias a grid. Convertirlas en columnas flex y darle `mt-auto` al botón lo empuja al fondo. Una altura fija cortaría textos largos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Flexbox y grid ordenan los elementos siguiendo el flujo de la página. Pero a veces algo tiene que salirse de ese flujo: una insignia sobre un ícono, una barra que se queda fija arriba. Eso es posicionamiento.`,
      },
    ],
    keyTakeaways: [
      "`grid grid-cols-*` crea columnas; `col-span-*` hace que un hijo ocupe varias.",
      "Con valores arbitrarios defines plantillas reales: `grid-cols-[16rem_1fr]`.",
      "`repeat(auto-fill,minmax(...))` arma rejillas que se adaptan sin breakpoints.",
      "Grid para la rejilla, flex dentro de cada tarjeta y `mt-auto` para empujar al fondo.",
    ],
  },
];

export default lessons;
