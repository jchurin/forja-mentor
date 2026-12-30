import type { Lesson } from "../../types";

/** Tailwind CSS desde cero: lecciones 17–24 (temas, extensiones, trabajo en equipo y producción). Ver docs/curriculum/tailwind.md. */
const lessons: Lesson[] = [
  // ─────────────────────────────────────────── 17
  {
    slug: "tailwind-temas-y-tokens-semanticos",
    title: "Selector de tema y colores con significado",
    summary: "Agrega un selector claro/oscuro con @custom-variant, evita el destello al cargar y usa tokens semánticos para no repetir dark:.",
    skillId: "tailwind",
    level: "intermedio",
    minutes: 9,
    module: "Tu propio diseño",
    objective: "crear un selector de tema manual con `@custom-variant` y definir colores semánticos con `@theme inline` que cambian solos entre claro y oscuro.",
    blocks: [
      {
        type: "p",
        text: `Tu app ya respeta el modo oscuro del sistema. Ahora llegan dos pedidos: «quiero elegir el modo yo, desde un botón» y, del equipo, «estamos cansados de escribir \`bg-white dark:bg-slate-900\` en cada componente». Esta lección resuelve los dos.`,
      },
      { type: "h2", text: "Un selector de tema manual" },
      {
        type: "p",
        text: `Para que la persona elija, \`dark:\` tiene que depender de algo que tú controlas, como una clase \`dark\` en la etiqueta \`html\`. En la v4 eso se hace redefiniendo la variante con \`@custom-variant\`:`,
      },
      {
        type: "code",
        lang: "css",
        code: `@import "tailwindcss";

/* dark: se activa si el html (o un ancestro) tiene la clase .dark */
@custom-variant dark (&:where(.dark, .dark *));`,
        caption: "Ahora `dark:` ya no mira al sistema, sino a la clase `dark`.",
      },
      {
        type: "term",
        term: "Destello de tema (flash)",
        definition: "cuando la página aparece un instante en modo claro y luego salta a oscuro, porque el tema se aplicó tarde.",
      },
      {
        type: "p",
        text: `Para evitarlo, el tema se aplica con un script pequeño en el \`head\`, que corre **antes** de que el navegador pinte la página. Lee la elección guardada y, si no hay ninguna, usa la del sistema:`,
      },
      {
        type: "code",
        lang: "html",
        code: `<script>
  // en el <head>, antes de cualquier hoja de estilos o contenido
  const elegido = localStorage.getItem("tema"); // "oscuro", "claro" o null
  const oscuro = elegido === "oscuro" ||
    (!elegido && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", oscuro);
</script>`,
        caption: "Aplica el tema antes del primer pintado.",
      },
      {
        type: "check",
        question: "En tu app de React, el tema se aplica dentro de un `useEffect`. Al recargar en modo oscuro, se ve un destello blanco. ¿Por qué?",
        options: [
          "Porque `useEffect` corre después de que la página ya se pintó en modo claro.",
          "Porque `localStorage` no funciona en React y el tema se lee recién en la segunda carga.",
          "Porque falta la variante `dark:` en el `body`, así que el fondo arranca blanco.",
        ],
        answer: 0,
        explanation: "El efecto se ejecuta después del primer pintado, así que la página alcanza a mostrarse clara. El script en el `head` corre antes. En apps con renderizado en servidor, guardar la elección en una cookie permite enviar la clase `dark` ya puesta.",
      },
      { type: "h2", text: "Colores con significado" },
      {
        type: "term",
        term: "Token semántico",
        definition: `un color nombrado por su función y no por cómo se ve: \`superficie\`, \`texto\`, \`borde\`, \`primario\`. Su valor cambia según el tema.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un cartel de «Salida» en un edificio. Siempre dice «Salida», pero de día está apagado y de noche se ilumina. Quien lo lee no necesita saber la hora. Con tokens semánticos, el componente dice \`bg-superficie\` y el tema decide de qué color es.`,
      },
      {
        type: "code",
        lang: "css",
        code: `:root {
  --superficie: oklch(1 0 0);
  --texto: oklch(0.21 0.03 265);
}
.dark {
  --superficie: oklch(0.2 0.02 265);
  --texto: oklch(0.96 0.01 265);
}

@theme inline {
  --color-superficie: var(--superficie);
  --color-texto: var(--texto);
}`,
        caption: "Las variables cambian con la clase `.dark`; `@theme inline` las convierte en clases.",
      },
      {
        type: "p",
        text: `Ahora \`bg-superficie text-texto\` funciona en los dos temas sin escribir \`dark:\`. La palabra \`inline\` hace que la clase apunte a la variable tal cual, así toma el valor que corresponda según la clase \`.dark\`. Y la transparencia con barra, como \`bg-texto/5\`, sigue funcionando.`,
      },
      {
        type: "try",
        prompt: "Agrega al ejemplo un token `borde`: gris claro en modo claro y gris oscuro en modo oscuro. ¿Qué tres líneas escribes y cómo lo usas?",
        answer: "En `:root`: `--borde: oklch(0.92 0.01 265);`. En `.dark`: `--borde: oklch(0.35 0.02 265);`. En `@theme inline`: `--color-borde: var(--borde);`. Se usa como `border border-borde`. Los valores exactos los define diseño; lo importante es que el nombre es el mismo en ambos temas.",
      },
      {
        type: "check",
        question: "Tu app tiene 300 componentes y te piden un tercer tema, «alto contraste». ¿Qué enfoque lo hace más fácil?",
        options: [
          "Agregar una tercera variante, como `contrast:`, a cada clase de color de cada componente.",
          "Usar tokens semánticos: agregas los valores del nuevo tema y los componentes no cambian.",
          "Duplicar la hoja de estilos completa y cargar una u otra según el tema elegido.",
        ],
        answer: 1,
        explanation: "Con tokens semánticos los componentes nunca nombran colores concretos. Un tema nuevo es solo otro juego de valores para las mismas variables. Reserva `dark:` para excepciones puntuales, como cambiar una ilustración.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya creaste una variante propia sin darte cuenta: \`@custom-variant\`. En la próxima lección ves cómo crear tus propias utilidades y variantes para lo que Tailwind no trae.`,
      },
    ],
    keyTakeaways: [
      "`@custom-variant dark (&:where(.dark, .dark *));` permite elegir el tema con una clase.",
      "Aplica el tema con un script en el `head` (o desde el servidor) para evitar el destello.",
      "Los tokens semánticos nombran la función del color y cambian de valor según el tema.",
      "`@theme inline` convierte esas variables en clases como `bg-superficie`.",
    ],
  },
  // ─────────────────────────────────────────── 18
  {
    slug: "tailwind-utilidades-y-variantes-propias",
    title: "Crea tus propias utilidades y variantes",
    summary: "Agrega a Tailwind lo que no trae con @utility y @custom-variant, de forma que funcione con hover:, md: y el resto de las variantes.",
    skillId: "tailwind",
    level: "avanzado",
    minutes: 7,
    module: "Tu propio diseño",
    objective: "crear utilidades con `@utility` y variantes con `@custom-variant`, y decidir cuándo conviene cada una frente a un valor arbitrario o un componente.",
    blocks: [
      {
        type: "p",
        text: `Tu feed de noticias tiene cientos de tarjetas y el navegador sufre al dibujarlas. Hay una propiedad CSS que ayuda, \`content-visibility\`, pero Tailwind no trae una clase para ella. Podrías usar un valor arbitrario en cada tarjeta, o enseñarle a Tailwind una utilidad nueva.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como agregar una palabra a un diccionario compartido. Una vez que está, todo el equipo la usa igual, y funciona con las mismas reglas de las demás: se puede conjugar. En Tailwind «conjugar» es usarla con \`hover:\`, \`md:\` o \`dark:\`.`,
      },
      { type: "h2", text: "@utility: una clase que se comporta como las nativas" },
      {
        type: "code",
        lang: "css",
        code: `/* utilidad simple: content-auto */
@utility content-auto {
  content-visibility: auto;
  contain-intrinsic-size: auto 500px;
}

/* utilidad funcional: franja-red-500, franja-marca-600… */
@utility franja-* {
  border-inline-start: 4px solid --value(--color-*);
}`,
        caption: "Dos utilidades nuevas, listas para usar con cualquier variante.",
      },
      {
        type: "p",
        text: `La primera crea \`content-auto\`. La segunda es **funcional**: el asterisco acepta un valor y \`--value(--color-*)\` lo busca entre los colores del tema. Así, \`franja-amber-500\` dibuja una franja amarilla a la izquierda, ideal para avisos. Y como son utilidades reales, \`md:content-auto\` o \`hover:franja-red-500\` funcionan.`,
      },
      {
        type: "term",
        term: "Utilidad funcional",
        definition: `una utilidad que recibe un valor después del guion, como \`p-4\` o \`bg-sky-500\`. Con \`@utility nombre-*\` y \`--value()\` puedes crear las tuyas.`,
      },
      {
        type: "check",
        question: "Creaste `@utility content-auto { … }`. ¿Cuál de estas clases funciona?",
        options: [
          "Solo `content-auto`, sin variantes, porque las utilidades propias no las admiten.",
          "`content-auto`, y también con variantes como `lg:content-auto` o `hover:content-auto`.",
          "Ninguna hasta registrarla en `tailwind.config.js` junto a las demás utilidades.",
        ],
        answer: 1,
        explanation: "Lo que defines con `@utility` entra en la capa de utilidades de Tailwind y acepta todas las variantes, igual que una clase nativa. No hace falta ningún archivo de configuración.",
      },
      { type: "h2", text: "@custom-variant: tus propias condiciones" },
      {
        type: "p",
        text: `Ya usaste \`@custom-variant\` para el modo oscuro. Sirve para cualquier estado de tu app que se exprese con un atributo. Por ejemplo, un editor de tiendas donde el modo edición marca \`data-modo="editar"\` en un contenedor:`,
      },
      {
        type: "code",
        lang: "css",
        code: `@custom-variant editando (&:where([data-modo=editar] *));

/* en el HTML: */
/* <div class="editando:outline-dashed editando:outline-2"> */

/* y dentro de CSS propio, @variant aplica una variante: */
.contenido-cms a {
  color: var(--color-marca-600);
  @variant hover { text-decoration: underline; }
}`,
        caption: "Una variante propia y cómo usar variantes dentro de CSS propio.",
      },
      {
        type: "compare",
        caption: "¿Qué herramienta uso?",
        columns: ["Cuándo", "Ejemplo"],
        rows: [
          { label: "Valor arbitrario", values: ["Un ajuste en un solo lugar", "`top-[117px]`"] },
          { label: "`@utility`", values: ["Una propiedad CSS que se repite y Tailwind no trae", "`content-auto`"] },
          { label: "`@custom-variant`", values: ["Un estado propio de tu app", "`editando:`"] },
          { label: "Componente", values: ["Un patrón con estructura: varias etiquetas y clases", "Un botón, una tarjeta"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu app tiene un modo «vista de impresión» que se activa poniendo `data-vista=\"impresion\"` en el `body`. Escribe una variante `impresion:` y úsala para ocultar la barra lateral.",
        answer: "`@custom-variant impresion (&:where([data-vista=impresion] *));` en el CSS. En la barra lateral: `class=\"impresion:hidden\"`. Para imprimir de verdad desde el navegador, Tailwind ya trae la variante `print:`; la propia sirve para el modo de vista de tu app.",
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: crear una utilidad propia para cada cosa. Antes de hacerlo, pregúntate si se repite y si representa una decisión estable. Documenta cada utilidad y variante con un comentario en el CSS: sin contexto, nadie sabrá si \`editando:\` es una convención del equipo o un experimento abandonado.`,
      },
      {
        type: "check",
        question: "Necesitas un botón con ícono, texto, estados de foco y variante de peligro, y se usa en 30 pantallas. ¿Qué conviene?",
        options: [
          "Una `@utility boton` con todas las propiedades, estados y variantes juntas.",
          "Un componente de tu framework (React, Vue…) que combine utilidades.",
          "Un valor arbitrario en cada pantalla.",
        ],
        answer: 1,
        explanation: "Un botón tiene estructura (ícono y texto), comportamiento y variantes: eso es un componente. `@utility` es para propiedades sueltas, no para patrones completos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Falta una herramienta muy conocida y muy mal usada: \`@apply\`. En la próxima lección ves cuándo ayuda, cuándo te devuelve a los problemas de antes y cómo convive Tailwind con CSS propio.`,
      },
    ],
    keyTakeaways: [
      "`@utility` crea clases que aceptan todas las variantes, como las nativas.",
      "Con `nombre-*` y `--value()` creas utilidades funcionales que leen del tema.",
      "`@custom-variant` crea prefijos para estados propios; `@variant` los aplica dentro de CSS.",
      "Valor arbitrario para lo puntual, utilidad para propiedades repetidas, componente para patrones.",
    ],
  },
  // ─────────────────────────────────────────── 19
  {
    slug: "tailwind-apply-capas-y-plugins",
    title: "@apply, capas y plugins: Tailwind junto a CSS propio",
    summary: "Estiliza HTML que no controlas con @apply o el plugin typography, usa @reference en estilos aislados y evita que tu CSS le gane a las utilidades.",
    skillId: "tailwind",
    level: "avanzado",
    minutes: 8,
    module: "Tu propio diseño",
    objective: "decidir cuándo usar `@apply`, estilizar contenido de un CMS y ordenar tu CSS propio en capas para que no pise a las utilidades.",
    blocks: [
      {
        type: "p",
        text: `Tu blog recibe los artículos desde un CMS: llegan como HTML con \`h2\`, \`p\` y \`a\` sin una sola clase. No puedes escribir \`class="text-2xl"\` en algo que no escribes tú. Y, por Preflight, esos títulos se ven igual que el texto.`,
      },
      {
        type: "term",
        term: "CMS (gestor de contenidos)",
        definition: "un sistema para que personas que no programan escriban y publiquen contenido, como WordPress. Entrega cada artículo como HTML ya armado.",
      },
      { type: "h2", text: "Contenido que no controlas" },
      {
        type: "p",
        text: `Para textos largos existe un plugin oficial, \`@tailwindcss/typography\`. Lo instalas con npm, lo cargas en tu CSS con \`@plugin "@tailwindcss/typography";\` y envuelves el artículo en \`class="prose"\`: títulos, listas, citas y enlaces quedan con una tipografía cuidada. \`dark:prose-invert\` lo adapta al modo oscuro.`,
      },
      {
        type: "term",
        term: "@apply",
        definition: `una directiva que copia las reglas de utilidades de Tailwind dentro de una regla de CSS propia: \`.contenido a { @apply text-sky-700 underline; }\`.`,
      },
      {
        type: "code",
        lang: "css",
        code: `@import "tailwindcss";
@plugin "@tailwindcss/typography";

/* ajustes finos al HTML del CMS */
.contenido-cms a {
  @apply font-medium text-marca-600 underline underline-offset-2;
}
.contenido-cms table {
  @apply w-full border-collapse text-sm;
}`,
        caption: "`@apply` para HTML que llega sin clases.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: `\`@apply\` es como una fotocopiadora: copia reglas de un lado al otro. Es útil cuando no puedes escribir sobre el original (el HTML del CMS). Pero si fotocopias todo «por las dudas», terminas con pilas de copias que nadie sabe cuál es la vigente: vuelves al CSS que crece sin control.`,
      },
      {
        type: "compare",
        caption: "¿Usar @apply?",
        columns: ["Sí", "No"],
        rows: [
          { label: "Caso", values: ["HTML de un CMS, Markdown o un widget externo", "Crear `.btn`, `.card` e `.input` para todo"] },
          { label: "Por qué", values: ["No puedes poner clases en ese HTML", "Para eso están los componentes de tu framework"] },
          { label: "Señal", values: ["Pocas reglas, bien acotadas", "El HTML «limpio» y un CSS que crece cada semana"] },
        ],
      },
      {
        type: "check",
        question: "Un compañero propone pasar todas las clases de los botones a `.boton { @apply … }` «para que el HTML se vea más limpio». ¿Qué le respondes?",
        options: [
          "Buena idea: `@apply` es la forma recomendada de usar Tailwind cuando las clases se repiten.",
          "Mejor un componente `Boton`: evita inventar clases y que el CSS crezca con cada variante.",
          "No se puede: `@apply` no existe en la v4 y hay que escribir el CSS de los botones a mano.",
        ],
        answer: 1,
        explanation: "`@apply` sí existe en la v4, pero usarlo para todo te devuelve a los problemas que Tailwind resolvía. Si controlas el HTML, la repetición se resuelve con componentes.",
      },
      { type: "h2", text: "@reference en estilos aislados" },
      {
        type: "p",
        text: `En Vue, Svelte o CSS Modules, cada bloque \`<style>\` se procesa por separado y no conoce tu tema. Si escribes \`@apply text-marca-600\` ahí, falla porque no sabe qué es \`marca-600\`. La solución es importar tu CSS principal como **referencia**, al principio del bloque:`,
      },
      {
        type: "code",
        lang: "html",
        code: `<style scoped>
@reference "../app.css";

.titulo {
  @apply font-titulo text-2xl text-marca-600;
}
</style>`,
        caption: "`@reference` trae los tokens sin duplicar el CSS generado.",
      },
      { type: "h2", text: "Que tu CSS no pise a las utilidades" },
      {
        type: "term",
        term: "Capa de cascada (@layer)",
        definition: `un grupo con nombre dentro del CSS. Las capas tienen un orden de prioridad, y el CSS que no está en ninguna capa le gana a todas.`,
      },
      {
        type: "p",
        text: `Tailwind v4 usa capas nativas: \`theme\`, \`base\`, \`components\` y \`utilities\`, de menor a mayor prioridad. El problema típico: escribes \`a { color: blue; }\` suelto en tu CSS, y ese estilo sin capa le gana a \`text-slate-700\` en todos los enlaces. Pon tus estilos generales dentro de \`@layer base\`.`,
      },
      {
        type: "try",
        prompt: "En tu proyecto hay un `h1 { font-size: 3rem; }` suelto en el CSS, y la clase `text-2xl` no achica ningún título. ¿Cómo lo arreglas sin `!important`?",
        answer: "Mover la regla a una capa: `@layer base { h1 { font-size: 3rem; } }`. Como `base` tiene menos prioridad que `utilities`, `text-2xl` vuelve a ganar donde lo pongas, y el resto de los `h1` sigue con 3rem.",
      },
      {
        type: "check",
        question: "Integraste una librería de terceros con su propio CSS sin capas, y tus clases `p-4` no se aplican en sus componentes. ¿Qué explica el problema?",
        options: [
          "El CSS sin capa tiene más prioridad que cualquier capa, incluida `utilities`.",
          "Tailwind no funciona con librerías de terceros que traen su propio CSS ya compilado.",
          "Las clases de espaciado no se pueden combinar con otras librerías.",
        ],
        answer: 0,
        explanation: "En la cascada con capas, el CSS fuera de toda capa gana. Puedes importar ese CSS dentro de una capa, por ejemplo `@import \"libreria.css\" layer(components);`, para que tus utilidades vuelvan a mandar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya sabes extender Tailwind y convivir con CSS propio. En la próxima lección pasas a la herramienta principal para no repetirte: los componentes, con variantes y sin conflictos de clases.`,
      },
    ],
    keyTakeaways: [
      "Para HTML que no controlas, usa el plugin `typography` (`prose`) o `@apply` acotado.",
      "Si controlas el HTML, la repetición se resuelve con componentes, no con `@apply`.",
      "En bloques de estilo aislados, `@reference` trae el tema sin duplicar CSS.",
      "El CSS sin capa le gana a las utilidades: pon tus estilos generales en `@layer base`.",
    ],
  },
  // ─────────────────────────────────────────── 20
  {
    slug: "tailwind-componentes-con-variantes",
    title: "Componentes con variantes y sin conflictos de clases",
    summary: "Extrae componentes cuando conviene, combina clases sin conflictos con cn() y tailwind-merge, y modela variantes con cva.",
    skillId: "tailwind",
    level: "avanzado",
    minutes: 9,
    module: "Trabajo en equipo",
    objective: "crear un componente de botón con variantes tipadas y que acepte clases externas sin conflictos, usando `cn()` y `cva`.",
    blocks: [
      {
        type: "p",
        text: `Tu app tiene el mismo botón copiado en cuarenta archivos, con pequeñas diferencias: uno con \`px-4\`, otro con \`px-5\`, uno sin foco visible. Diseño pide cambiar el radio de las esquinas y hay que editar cuarenta lugares. Es momento de un componente.`,
      },
      {
        type: "list",
        items: [
          "Extrae un componente cuando el patrón aparece en tres o más lugares, o tiene comportamiento y accesibilidad que no quieres repetir.",
          "Si la repetición es local, como los elementos de una lista, alcanza con un bucle o un `map`.",
          "Diez clases en un componente que se escribe una sola vez no son un problema: son su definición.",
        ],
      },
      { type: "h2", text: "El orden en class no decide" },
      {
        type: "p",
        text: `Tu componente \`Boton\` tiene \`px-4\` y alguien le pasa \`px-8\` desde afuera. El resultado: \`class="px-4 px-8"\`. ¿Gana la última? **No**. Gana la regla que aparece más tarde en el CSS generado, y ese orden lo decide Tailwind, no el atributo \`class\`.`,
      },
      {
        type: "term",
        term: "tailwind-merge",
        definition: `una librería que recibe una lista de clases y elimina las que chocan entre sí, dejando la última: de \`px-4 px-8\` deja solo \`px-8\`.`,
      },
      {
        type: "code",
        lang: "ts",
        code: `// lib/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...entradas: ClassValue[]) {
  return twMerge(clsx(entradas));
}

cn("px-4 py-2 bg-sky-600", estaCargando && "opacity-50", "bg-rose-600");
// → "px-4 py-2 bg-rose-600" (o con "opacity-50" si estaCargando es true)`,
        caption: "`clsx` arma la lista con condiciones; `twMerge` resuelve los conflictos.",
      },
      {
        type: "check",
        question: "Tu componente tiene `className=\"p-4 \" + props.className` y le pasas `p-2`. La tarjeta sigue con `p-4`. ¿Por qué y cómo lo arreglas?",
        options: [
          "Porque `p-2` es más chico y siempre gana el valor mayor; hay que usar `p-2!` para forzarlo.",
          "Porque en el CSS generado `p-4` va después; con `cn(\"p-4\", props.className)` queda solo `p-2`.",
          "Porque las clases que llegan por props nunca se aplican cuando el componente ya tiene padding.",
        ],
        answer: 1,
        explanation: "Cuando dos clases chocan, gana la que va más tarde en el CSS, sin importar el orden en `class`. `tailwind-merge` quita la que sobra. El `!` final (importante) es un último recurso, no la solución habitual.",
      },
      { type: "h2", text: "Variantes con cva" },
      {
        type: "term",
        term: "cva (class-variance-authority)",
        definition: "una librería que define las variantes de un componente (primario, peligro; chico, grande) como un mapa de clases, con tipos de TypeScript.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `const boton = cva("inline-flex items-center gap-2 rounded-lg font-medium focus-visible:outline-2 disabled:opacity-50", {
  variants: {
    variante: {
      primario: "bg-primario text-white hover:bg-primario/90",
      peligro: "bg-red-600 text-white hover:bg-red-500",
    },
    tamano: { sm: "h-8 px-3 text-sm", md: "h-10 px-4" },
  },
  defaultVariants: { variante: "primario", tamano: "md" },
});

export function Boton({ className, variante, tamano, type = "button", ...props }: Props) {
  return <button type={type} className={cn(boton({ variante, tamano }), className)} {...props} />;
}`,
        caption: "Un botón con variantes; `Props` combina los atributos de `button` con `VariantProps<typeof boton>`.",
      },
      {
        type: "p",
        text: `Línea por línea: el primer texto son las clases que todo botón tiene. \`variants\` lista cada opción con sus clases y \`defaultVariants\` dice cuál usar si no eliges. En el componente, \`cn()\` junta las clases de la variante con el \`className\` externo, y \`type = "button"\` evita envíos accidentales: un \`button\` sin tipo dentro de un formulario lo envía.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en el menú de una cafetería: eliges tamaño (chico, mediano) y tipo (con leche, solo), y la combinación siempre sale igual, la prepare quien la prepare. \`cva\` es ese menú: las combinaciones posibles están escritas y nadie inventa un café nuevo en el mostrador.`,
      },
      {
        type: "try",
        prompt: "Agrega al botón una variante `secundario` con borde y fondo de superficie, y un tamaño `lg`. ¿Qué líneas sumas?",
        answer: "En `variante`: `secundario: \"border border-borde bg-superficie text-texto hover:bg-texto/5\"`. En `tamano`: `lg: \"h-12 px-6 text-lg\"`. Ahora `<Boton variante=\"secundario\" tamano=\"lg\">` funciona, y TypeScript avisa si alguien escribe una variante que no existe.",
      },
      {
        type: "callout",
        tone: "warning",
        text: `Que el componente acepte \`className\` es útil para ajustes de ubicación (márgenes, ancho). Si el equipo lo usa todo el tiempo para cambiar colores o tamaños, falta una variante: agrégala en lugar de dejar que cada pantalla «parche» el botón.`,
      },
      {
        type: "check",
        question: "Una pantalla necesita un botón verde «Confirmar pago» y el componente no tiene esa variante. ¿Qué es lo más sano a largo plazo?",
        options: [
          "Pasar `className=\"bg-emerald-600 hover:bg-emerald-500\"` en esa pantalla puntual.",
          "Hablar con diseño y, si corresponde, agregar una variante `exito` al componente.",
          "Copiar el componente con otro nombre, como `BotonVerde`, y cambiarle los colores.",
        ],
        answer: 1,
        explanation: "Si el caso es legítimo, la variante queda disponible para todos y con sus estados bien resueltos. Parchear con `className` o copiar el componente es como volvieron a aparecer los cuarenta botones distintos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Con componentes y tokens tienes las piezas de un sistema de diseño. En la próxima lección ves cómo organizarlo para que un equipo entero lo use y lo cuide.`,
      },
    ],
    keyTakeaways: [
      "Extrae componentes para patrones repetidos o con comportamiento; para repeticiones locales, un bucle.",
      "El orden en `class` no decide los conflictos: usa `cn()` con `tailwind-merge`.",
      "`cva` define variantes y tamaños como un mapa tipado de clases.",
      "Pon `type=\"button\"` por defecto y usa `className` externo solo para ajustes de ubicación.",
    ],
  },
  // ─────────────────────────────────────────── 21
  {
    slug: "tailwind-sistema-de-diseno",
    title: "Un sistema de diseño que el equipo pueda cuidar",
    summary: "Organiza tokens primitivos y semánticos, comparte el tema en un monorepo con @source y define reglas para que el diseño no se degrade.",
    skillId: "tailwind",
    level: "avanzado",
    minutes: 8,
    module: "Trabajo en equipo",
    objective: "organizar los tokens y componentes de un proyecto en capas y definir reglas de equipo para que el diseño se mantenga coherente.",
    blocks: [
      {
        type: "p",
        text: `Tu empresa tiene tres apps: la tienda, el panel de vendedores y la app de repartidores. Cada una tiene su propio azul «de marca», ligeramente distinto. El día que cambia el logo, hay que tocar tres proyectos y nadie sabe cuál es el azul correcto.`,
      },
      {
        type: "term",
        term: "Sistema de diseño",
        definition: "el conjunto compartido de tokens, componentes y reglas que usa una organización para que todas sus pantallas se vean y se comporten igual.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una cadena de cafeterías. Hay una lista de ingredientes aprobados (tokens primitivos), recetas con nombre (tokens semánticos: «el café de la casa») y productos terminados (componentes). Cada sucursal (cada app) vende lo mismo porque usa el mismo recetario.`,
      },
      { type: "h2", text: "Tres capas: primitivos, semánticos y componentes" },
      {
        type: "diagram",
        caption: "Cada capa usa solo la de abajo: las pantallas nunca tocan los colores crudos.",
        layout: "flow",
        nodes: [
          { label: "Primitivos", sub: "--color-azul-600" },
          { label: "Semánticos", sub: "--color-primario", highlight: true },
          { label: "Componentes", sub: "Boton, Tarjeta, Campo" },
          { label: "Pantallas", sub: "checkout, perfil, panel" },
        ],
      },
      {
        type: "p",
        text: `Los **primitivos** son la paleta cruda: \`azul-600\`, \`gris-100\`. Los **semánticos** dicen la intención y apuntan a un primitivo: \`primario\` es \`azul-600\`. Los componentes usan solo semánticos. Si mañana la marca pasa a violeta, cambias una línea: \`primario\` apunta a \`violeta-600\`.`,
      },
      {
        type: "check",
        question: "La pantalla de pago usa `bg-blue-600` directamente en su botón principal. La marca cambia de color. ¿Qué pasa?",
        options: [
          "Se actualiza sola, porque `blue-600` queda atado al color de marca configurado.",
          "Ese botón queda azul: nombra un color crudo en lugar del token `primario`.",
          "Tailwind avisa del cambio en la consola y propone el color nuevo para ese botón.",
        ],
        answer: 1,
        explanation: "Al nombrar un primitivo, la pantalla quedó atada a ese azul. Si hubiera usado `bg-primario` (o el componente `Boton`), el cambio de marca la habría alcanzado.",
      },
      { type: "h2", text: "Compartir el sistema entre apps" },
      {
        type: "p",
        text: `En un monorepo, el sistema vive en un paquete, por ejemplo \`@acme/ui\`, con los componentes y un \`theme.css\` con los tokens. Cada app importa ese CSS y le avisa a Tailwind que escanee el paquete con \`@source\`, porque por defecto no mira dentro de otras carpetas del monorepo ni de \`node_modules\`.`,
      },
      {
        type: "term",
        term: "Monorepo",
        definition: "un único repositorio que contiene varios proyectos relacionados, por ejemplo tres apps y una librería de componentes compartida.",
      },
      {
        type: "code",
        lang: "css",
        code: `/* apps/tienda/src/app.css */
@import "tailwindcss";
@import "@acme/ui/theme.css";

/* las clases usadas dentro de los componentes compartidos */
@source "../../../packages/ui/src";`,
        caption: "Cada app importa los tokens y registra la carpeta de componentes.",
      },
      {
        type: "callout",
        tone: "warning",
        text: `Síntoma clásico de olvidar \`@source\`: los componentes compartidos aparecen sin estilos en una app, aunque en otra se ven bien. Tailwind no encontró sus clases porque nunca escaneó esa carpeta.`,
      },
      { type: "h2", text: "Reglas que mantienen el sistema sano" },
      {
        type: "list",
        items: [
          "`prettier-plugin-tailwindcss` ordena las clases solo: menos ruido en las revisiones de código.",
          "Una página interna o Storybook muestra cada componente con todas sus variantes y estados.",
          "En la revisión de código, cada valor arbitrario es una pregunta: ¿falta un token?",
          "Para menús, diálogos o autocompletado, parte de librerías sin estilos (Radix, React Aria, Headless UI) y estilízalas con Tailwind: la accesibilidad difícil ya viene resuelta.",
        ],
      },
      {
        type: "try",
        prompt: "Diseña una prueba automática simple, que corra en CI, para detectar pantallas que usan colores primitivos en vez de tokens semánticos.",
        answer: "Un script que busque con una expresión regular clases como `bg-blue-600` o `text-gray-500` en la carpeta de pantallas (no en la de primitivos) y falle si encuentra alguna nueva. Por ejemplo, un `grep -rE \"(bg|text|border)-(blue|gray|red)-[0-9]+\" src/pantallas`. Es tosco, pero abre la conversación antes de que la deuda crezca.",
      },
      {
        type: "check",
        question: "Los equipos piden cada semana ajustar colores del componente `Tarjeta` con `className`. ¿Qué indica eso?",
        options: [
          "Que el sistema está funcionando bien: es flexible y cada equipo lo adapta a su gusto.",
          "Que al sistema le faltan variantes o tokens para casos reales, y hay que evolucionarlo.",
          "Que hay que prohibir el uso de `className` en `Tarjeta` para que nadie la modifique.",
        ],
        answer: 1,
        explanation: "Los parches repetidos son señales de una necesidad real. Lo sano es escucharlas y agregar variantes con versiones y notas de cambio, como cualquier librería interna. Prohibir sin ofrecer alternativa solo crea copias del componente.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Tu sistema está organizado. Antes de publicar, toca revisar lo que más se rompe al estilizar todo a mano: la accesibilidad.`,
      },
    ],
    keyTakeaways: [
      "Separa tokens primitivos (paleta cruda) de semánticos (intención) y usa solo semánticos en componentes.",
      "En un monorepo, comparte un `theme.css` y registra el paquete con `@source`.",
      "Revisa los valores arbitrarios y los colores crudos: suelen indicar un token que falta.",
      "Los parches repetidos con `className` piden una variante nueva, no una prohibición.",
    ],
  },
  // ─────────────────────────────────────────── 22
  {
    slug: "tailwind-accesibilidad-foco-y-contraste",
    title: "Accesibilidad: foco, lectores de pantalla y contraste",
    summary: "Asegura foco visible, textos para lectores de pantalla, contraste suficiente, objetivos táctiles cómodos y movimiento reducido con Tailwind.",
    skillId: "tailwind",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "revisar y corregir con utilidades de Tailwind los problemas de accesibilidad más comunes: foco, nombres de botones, contraste, tamaño táctil y movimiento.",
    blocks: [
      {
        type: "p",
        text: `Un usuario te escribe: «uso la app solo con teclado y no sé dónde estoy». Otra persona, con lector de pantalla, escucha «botón, botón, botón» en la barra superior. Tailwind no hace tu app accesible ni inaccesible, pero como estilizas todo a mano, es fácil romper lo que el navegador hacía bien.`,
      },
      {
        type: "term",
        term: "Lector de pantalla",
        definition: "un programa que lee en voz alta lo que hay en pantalla para personas ciegas o con baja visión. VoiceOver (Apple) y NVDA (Windows) son los más usados.",
      },
      { type: "h2", text: "Foco: nunca quitarlo sin reemplazo" },
      {
        type: "p",
        text: `Quitar el contorno de foco deja a quien usa teclado a ciegas. Si lo reemplazas por tu propio estilo, prefiere \`outline-hidden\` a \`outline-none\`: \`outline-hidden\` deja un contorno transparente que reaparece en el modo de colores forzados de Windows, que usan personas con baja visión.`,
      },
      {
        type: "code",
        lang: "html",
        code: `<a href="#contenido"
   class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4
          focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2">
  Saltar al contenido
</a>

<button type="button" aria-expanded="false" aria-controls="menu-movil"
        class="inline-flex size-11 items-center justify-center rounded-md md:hidden
               focus-visible:outline-2 focus-visible:outline-sky-600">
  <svg aria-hidden="true" class="size-6" viewBox="0 0 24 24">…</svg>
  <span class="sr-only">Abrir menú</span>
</button>`,
        caption: "Un enlace para saltar al contenido y un botón de ícono con nombre.",
      },
      {
        type: "term",
        term: "sr-only",
        definition: "una utilidad que oculta un texto a la vista pero lo deja para los lectores de pantalla. Da nombre a botones que solo tienen un ícono.",
      },
      {
        type: "p",
        text: `En el ejemplo, el enlace «Saltar al contenido» está oculto con \`sr-only\` hasta que recibe foco: ahí \`focus:not-sr-only\` lo muestra arriba a la izquierda. Es lo primero que encuentra quien navega con Tab. El botón tiene su nombre en un \`span\` \`sr-only\`, y el ícono lleva \`aria-hidden\` para no leerse.`,
      },
      {
        type: "check",
        question: "Tu botón de búsqueda solo tiene un ícono de lupa. El lector de pantalla dice «botón». ¿Qué agregas?",
        options: [
          "Un `title=\"buscar\"` al ícono, que el lector de pantalla anuncia como nombre del botón.",
          "Un `span` `sr-only` con «Buscar» dentro del botón, y `aria-hidden=\"true\"` en el ícono.",
          "Un ícono más grande y con más contraste, para que el lector lo reconozca como lupa.",
        ],
        answer: 1,
        explanation: "El texto `sr-only` le da nombre al botón para el lector de pantalla sin cambiar el diseño, y `aria-hidden` evita que lea el dibujo. `title` no es confiable en lectores de pantalla ni en pantallas táctiles.",
      },
      { type: "h2", text: "Contraste, tamaño y movimiento" },
      {
        type: "compare",
        caption: "Lo mínimo que hay que revisar",
        columns: ["Regla", "Con Tailwind"],
        rows: [
          { label: "Contraste de texto", values: ["Al menos 4.5:1; texto grande y controles, 3:1 (WCAG)", "`text-gray-600` sobre blanco cumple; `text-gray-400`, no"] },
          { label: "Tamaño táctil", values: ["WCAG 2.2 pide al menos 24 px; 44 px es más cómodo", "`size-11` o `min-h-11 min-w-11`"] },
          { label: "Movimiento", values: ["Respetar a quien pidió menos animación", "`motion-safe:animate-bounce`, `motion-reduce:transition-none`"] },
          { label: "Más contraste", values: ["Reforzar si el sistema lo pide", "`contrast-more:border-slate-900`"] },
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una rampa en la entrada de un edificio. La pusieron para sillas de ruedas, pero la usan también quien lleva un cochecito o una valija. El foco visible, el buen contraste y los botones grandes ayudan a todos: a quien usa el celular al sol o con una mano.`,
      },
      {
        type: "p",
        text: `Tampoco comuniques solo con color: un campo con error necesita, además del borde rojo, un mensaje que diga qué pasó. Y estiliza a partir de atributos reales, como \`aria-invalid:border-red-600\` o \`aria-[current=page]:font-semibold\`, para que lo que se ve coincida con lo que se anuncia.`,
      },
      {
        type: "try",
        prompt: "Revisa esta clase de un enlace de pie de página: `text-xs text-gray-400 outline-none`. Encuentra tres problemas y propone un arreglo.",
        answer: "1) `text-gray-400` sobre blanco no llega a 4.5:1: usa `text-gray-600`. 2) `outline-none` borra el foco: quítalo o agrega `focus-visible:outline-2 focus-visible:outline-sky-600`. 3) `text-xs` en un enlace suelto deja un objetivo táctil chico: agrega relleno, por ejemplo `inline-block py-2`, o agrúpalo con más espacio.",
      },
      {
        type: "callout",
        tone: "warning",
        text: `Ninguna clase reemplaza probar de verdad. Recorre cada flujo crítico solo con el teclado, prueba con VoiceOver o NVDA al menos una vez y agrega auditorías automáticas con axe en tus pruebas. Las auditorías encuentran una parte de los problemas; el resto lo encuentras usando la app.`,
      },
      {
        type: "check",
        question: "Agregaste una animación de rebote al ícono del carrito cuando se suma un producto. ¿Cómo la escribes respetando a quien pidió reducir el movimiento?",
        options: [
          "`animate-bounce`",
          "`motion-safe:animate-bounce`",
          "`motion-reduce:animate-bounce`",
        ],
        answer: 1,
        explanation: "`motion-safe:` aplica la animación solo si la persona no pidió reducir el movimiento en su sistema. `motion-reduce:animate-bounce` haría lo contrario: animar justo a quien lo pidió evitar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Tu interfaz ya es accesible. Ahora, el error que más aparece en producción con Tailwind: clases que en tu código están, pero en el CSS no.`,
      },
    ],
    keyTakeaways: [
      "Nunca quites el foco sin reemplazo; para reemplazarlo, prefiere `outline-hidden` y `focus-visible:`.",
      "`sr-only` da nombre a botones de ícono y `focus:not-sr-only` muestra el enlace para saltar al contenido.",
      "Contraste de 4.5:1 para texto y objetivos táctiles de 44 px (`size-11`).",
      "Usa `motion-safe:` para animaciones y prueba con teclado, lector de pantalla y axe.",
    ],
    practice: ["tailwind-navegacion-responsive-accesible"],
  },
  // ─────────────────────────────────────────── 23
  {
    slug: "tailwind-clases-dinamicas-y-source",
    title: "Clases dinámicas: por qué a veces «no existen»",
    summary: "Evita el error número uno en producción: clases armadas con texto que Tailwind no detecta. Usa mapas, variables CSS y @source.",
    skillId: "tailwind",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "escribir clases que dependen de datos sin que Tailwind deje de generarlas, y controlar qué archivos escanea con `@source`.",
    blocks: [
      {
        type: "p",
        text: `Programaste una insignia de estado de pedido: verde si llegó, amarilla si está en camino, roja si hubo un problema. Armaste la clase así: \`"bg-" + color + "-600"\`. En tu compu algunas insignias tienen color y otras no. En producción, ninguna. ¿Qué pasó?`,
      },
      {
        type: "term",
        term: "Concatenar",
        definition: `unir pedazos de texto para formar uno más largo mientras el programa corre, por ejemplo \`"bg-" + color\`.`,
      },
      { type: "h2", text: "Tailwind lee texto, no ejecuta tu código" },
      {
        type: "p",
        text: `Recuerda la segunda lección: Tailwind escanea tus archivos buscando palabras que parezcan clases. No ejecuta JavaScript. En \`"bg-" + color + "-600"\` solo ve los pedazos \`bg-\` y \`-600\`, nunca \`bg-emerald-600\` completo. Si no lo ve, no lo genera.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como un corrector que busca palabras en un documento impreso. Si escribiste «bici» y «cleta» en dos renglones distintos, no va a encontrar «bicicleta». Tailwind necesita la clase escrita entera, en algún archivo, tal como se va a usar.`,
      },
      {
        type: "code",
        lang: "tsx",
        code: `// ❌ Tailwind nunca ve "bg-emerald-600"
<span className={"bg-" + color + "-600"}>…</span>

// ✅ Cada clase aparece completa en el código
const estilosEstado = {
  entregado: "bg-emerald-100 text-emerald-800",
  enCamino: "bg-amber-100 text-amber-800",
  problema: "bg-red-100 text-red-800",
} as const;

function Insignia({ estado }: { estado: keyof typeof estilosEstado }) {
  return <span className={cn("rounded-full px-2 py-0.5 text-xs", estilosEstado[estado])}>…</span>;
}`,
        caption: "Un mapa con las clases completas: Tailwind las encuentra todas.",
      },
      {
        type: "check",
        question: "¿Cuál de estas formas genera las clases correctamente?",
        options: [
          "`\"text-\" + tamano`, con `tamano` igual a `\"3xl\"` o `\"xl\"`",
          "`tamano === \"grande\" ? \"text-3xl\" : \"text-xl\"`",
          "`[\"text\", tamano].join(\"-\")`",
        ],
        answer: 1,
        explanation: "En la opción correcta, `text-3xl` y `text-xl` aparecen enteras en el código, así que Tailwind las genera. Las otras dos arman la clase con pedazos que solo existen cuando el código corre.",
      },
      { type: "h2", text: "Valores que vienen de los datos" },
      {
        type: "p",
        text: `¿Y si el color lo elige el usuario, como el color de una etiqueta en una app de tareas? No puedes listar todos los colores posibles. En ese caso no armes clases: pasa el valor por una variable CSS en el atributo \`style\` y léela con una clase fija.`,
      },
      {
        type: "code",
        lang: "tsx",
        code: `// la clase "bg-(--etiqueta)" está escrita entera: Tailwind la genera
const colorSeguro = /^#[0-9a-f]{6}$/i.test(etiqueta.color) ? etiqueta.color : "#64748b";

<span style={{ "--etiqueta": colorSeguro } as React.CSSProperties}
      className="rounded px-2 text-white bg-(--etiqueta)">
  {etiqueta.nombre}
</span>`,
        caption: "El valor viaja en una variable CSS; la clase no cambia.",
      },
      {
        type: "callout",
        tone: "warning",
        text: `Seguridad: nunca pongas texto del usuario directo en \`className\` ni en \`style\`. Alguien podría escribir \`fixed inset-0 z-50\` y tapar tu pantalla de pago con un falso aviso. Valida el valor (como el patrón de color hexadecimal del ejemplo) o elige entre opciones fijas.`,
      },
      { type: "h2", text: "@source: qué archivos se escanean" },
      {
        type: "p",
        text: `Tailwind detecta solo tus archivos e ignora lo que está en \`.gitignore\`, como \`node_modules\`. Si una librería de componentes trae clases, o tienes código en otra carpeta del monorepo, la registras con \`@source\`:`,
      },
      {
        type: "code",
        lang: "css",
        code: `@import "tailwindcss";

@source "../node_modules/@acme/componentes"; /* escanear esta librería */
@source not "./src/legado";                  /* ignorar esta carpeta */

/* generar clases que no aparecen escritas en ningún archivo */
@source inline("{bg,text}-{red,amber,emerald}-{100,800}");`,
        caption: "Sumar, excluir y forzar clases.",
      },
      {
        type: "try",
        prompt: "Tu CMS guarda en la base de datos la clase de color de cada banner (`bg-rose-600`, `bg-sky-600`…), elegida de una lista de 8 colores. Las clases no aparecen en tu código. ¿Cómo te aseguras de que existan en el CSS?",
        answer: "Con `@source inline()` listando esas 8 clases (por ejemplo `@source inline(\"bg-{rose,sky,emerald,amber,violet,slate,teal,orange}-600\")`), o con un mapa en el código que las tenga escritas. Además, valida en el servidor que el valor guardado sea uno de esos 8, para que nadie pueda guardar una clase arbitraria.",
      },
      {
        type: "check",
        question: "Una librería de componentes instalada con npm se ve sin estilos en tu app, aunque su documentación dice que usa Tailwind. ¿Qué haces?",
        options: [
          "Copiar sus componentes a tu carpeta `src`, que es la única que Tailwind puede leer.",
          "Agregar `@source` con la ruta de la librería dentro de `node_modules`.",
          "Quitar `node_modules` del `.gitignore`.",
        ],
        answer: 1,
        explanation: "Tailwind no escanea `node_modules` por defecto. `@source` le indica esa carpeta puntual. Quitarla del `.gitignore` subiría miles de archivos al repositorio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya evitas el error número uno. En la última lección repasas lo que queda para publicar con tranquilidad: rendimiento, pruebas y las trampas de los tutoriales viejos.`,
      },
    ],
    keyTakeaways: [
      "Tailwind busca clases completas en el texto: nunca armes nombres de clase concatenando.",
      "Para variantes conocidas, usa un mapa con las clases escritas enteras.",
      "Para valores de los datos, usa una variable CSS con una clase fija como `bg-(--etiqueta)`, y valida el valor.",
      "`@source`, `@source not` y `@source inline()` controlan qué se escanea y qué se genera.",
    ],
  },
  // ─────────────────────────────────────────── 24
  {
    slug: "tailwind-en-produccion",
    title: "En producción: rendimiento, pruebas y tutoriales viejos",
    summary: "Mantén el CSS liviano, anima sin trabar la página, prueba tu interfaz automáticamente y detecta clases de la v3 que ya cambiaron.",
    skillId: "tailwind",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "preparar un proyecto con Tailwind para producción: revisar rendimiento, depurar estilos que no se aplican, agregar pruebas visuales y evitar clases de la v3.",
    blocks: [
      {
        type: "p",
        text: `Tu tienda está lista para salir. Un compañero copió un componente de un tutorial de 2023 y tiene sombras raras. En un celular barato, el menú con desenfoque se traba. Y nadie sabe si el último cambio rompió el diseño del checkout. Repasemos lo que se revisa antes de publicar.`,
      },
      { type: "h2", text: "Rendimiento: el CSS casi nunca es el problema" },
      {
        type: "p",
        text: `Como Tailwind genera solo lo que usas, el CSS suele ser chico y crece poco. Para mantenerlo así: evita llenar el código de valores arbitrarios (cada uno es una regla nueva) y no uses \`@source inline()\` con patrones enormes. Antes de optimizar, mide con Lighthouse: casi siempre lo que pesa son imágenes, fuentes o JavaScript.`,
      },
      {
        type: "list",
        items: [
          "Anima solo `transform` y `opacity` (`translate-*`, `scale-*`, `opacity-*`): animar ancho o posición obliga a recalcular toda la página.",
          "Usa con moderación `backdrop-blur-*` y sombras enormes: son caros en celulares de gama baja.",
          "Para listas larguísimas, la utilidad propia `content-auto` (de la lección de `@utility`) ahorra trabajo al navegador.",
        ],
      },
      {
        type: "check",
        question: "Un panel lateral se abre animando `w-0` a `w-64` y se traba en celulares. ¿Qué cambio ayuda más?",
        options: [
          "Hacer la animación más lenta, para que el celular tenga tiempo de dibujar cada cuadro.",
          "Dejar el ancho fijo y animar `-translate-x-full` a `translate-x-0` con `transition-transform`.",
          "Agregar `will-change-transform` a todos los elementos de la página.",
        ],
        answer: 1,
        explanation: "Mover con `transform` no obliga al navegador a recalcular el layout en cada cuadro, por eso es fluido. `will-change` en todo gasta memoria y no resuelve que se esté animando el ancho.",
      },
      { type: "h2", text: "Cuando una clase no se aplica" },
      {
        type: "list",
        ordered: true,
        items: [
          "Abre las herramientas del navegador y busca la clase en el elemento y en el CSS.",
          "Si no está en el CSS: revisa que esté escrita entera y que su archivo se escanee (`@source`).",
          "Si está pero no gana: mira qué regla la pisa; suele ser CSS sin capa o una clase en conflicto.",
          "Si el problema es de alineación, activa la superposición de flex y grid del navegador.",
        ],
      },
      { type: "h2", text: "Pruebas que cuidan el diseño" },
      {
        type: "term",
        term: "Prueba de regresión visual",
        definition: "una prueba automática que saca una captura de una pantalla y la compara con una captura aprobada. Si cambió algo sin querer, falla.",
      },
      {
        type: "code",
        lang: "ts",
        code: `import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("el checkout se ve bien y es accesible", async ({ page }) => {
  await page.goto("/checkout");
  await expect(page).toHaveScreenshot("checkout.png"); // compara con la captura aprobada
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]); // sin problemas de accesibilidad detectables
});`,
        caption: "Una prueba con Playwright: captura visual y auditoría con axe.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como la foto que sacas al dejar un auto alquilado: si al devolverlo aparece una abolladura, comparas y sabes que es nueva. Ojo donde se rompe: la foto no te dice si la abolladura importa; alguien tiene que mirarla y aprobar o rechazar el cambio.`,
      },
      { type: "h2", text: "Tutoriales viejos: lo que cambió de la v3" },
      {
        type: "compare",
        caption: "Clases que cambiaron en la v4 (las de la izquierda vienen de tutoriales viejos)",
        columns: ["En la v3", "En la v4"],
        rows: [
          { label: "Sombra chica", values: ["`shadow-sm`", "`shadow-xs` (y `shadow` pasó a `shadow-sm`)"] },
          { label: "Esquinas", values: ["`rounded`", "`rounded-sm`"] },
          { label: "Quitar contorno", values: ["`outline-none`", "`outline-hidden`"] },
          { label: "Degradé", values: ["`bg-gradient-to-r`", "`bg-linear-to-r`"] },
          { label: "Transparencia", values: ["`bg-black bg-opacity-50`", "`bg-black/50`"] },
          { label: "Importante", values: ["`!p-2`", "`p-2!`"] },
        ],
      },
      {
        type: "p",
        text: `Otros cambios sutiles: \`ring\` pasó de 3 px a 1 px, y el borde toma el color del texto. Para migrar un proyecto, \`npx @tailwindcss/upgrade\` hace la mayor parte en una rama aparte; después revisa el diff y las pantallas clave. La v4 requiere navegadores modernos (Safari 16.4+, Chrome 111+, Firefox 128+): si debes soportar navegadores más viejos, la v3.4 sigue siendo la opción.`,
      },
      {
        type: "try",
        prompt: "Un componente copiado de internet tiene `shadow rounded bg-gradient-to-r from-sky-500 to-indigo-500 outline-none`. Tradúcelo a la v4 sin cambiar cómo se ve.",
        answer: "`shadow-sm rounded-sm bg-linear-to-r from-sky-500 to-indigo-500 outline-hidden`. Y si `outline-none` estaba quitando el foco de un elemento interactivo, agrega un reemplazo con `focus-visible:`.",
      },
      {
        type: "check",
        question: "Después de migrar a la v4, los avisos que tenían `ring` se ven con un anillo mucho más fino. ¿Qué pasó?",
        options: [
          "La migración rompió el color del anillo, que ahora es casi transparente.",
          "En la v4 `ring` mide 1 px por defecto; para el aspecto anterior usa `ring-3`.",
          "Los anillos ya no existen en la v4 y lo que ves es un borde común.",
        ],
        answer: 1,
        explanation: "Es un cambio de valores por defecto: `ring` pasó de 3 px a 1 px. Por eso conviene revisar visualmente las pantallas clave después de migrar, idealmente con pruebas de regresión visual.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Terminaste la ruta. Ya puedes construir, mantener y publicar interfaces con Tailwind en un equipo. Practica con los ejercicios, y si trabajas con React o Next.js, sus rutas en Forja te muestran cómo encaja todo en una app completa.`,
      },
    ],
    keyTakeaways: [
      "Mide antes de optimizar: el CSS de Tailwind rara vez es el cuello de botella.",
      "Anima `transform` y `opacity`, y modera desenfoques y sombras grandes en móviles.",
      "Depura en orden: ¿la clase existe en el CSS?, ¿se escanea el archivo?, ¿qué regla la pisa?",
      "Las pruebas visuales y axe cuidan el diseño; desconfía de clases de tutoriales de la v3.",
    ],
  },
];

export default lessons;
