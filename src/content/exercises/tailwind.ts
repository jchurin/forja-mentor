import type { ConfigContext, Exercise } from "../exercise-types";

// ── Helpers defensivos para leer el árbol de node-html-parser ──
type Nodo = {
  tagName?: string;
  rawTagName?: string;
  textContent?: string;
  parentNode?: Nodo | null;
  childNodes?: Nodo[];
  getAttribute?: (n: string) => string | undefined;
  querySelector?: (s: string) => Nodo | null;
  querySelectorAll?: (s: string) => Nodo[];
};

function raiz(ctx: ConfigContext): Nodo | null {
  const d = ctx.data as Nodo | null;
  return d && typeof d.querySelector === "function" ? d : null;
}
function uno(ctx: ConfigContext, sel: string): Nodo | null {
  try {
    return raiz(ctx)?.querySelector?.(sel) ?? null;
  } catch {
    return null;
  }
}
function todos(ctx: ConfigContext, sel: string): Nodo[] {
  try {
    return raiz(ctx)?.querySelectorAll?.(sel) ?? [];
  } catch {
    return [];
  }
}
function dentro(el: Nodo | null, sel: string): Nodo[] {
  try {
    return el?.querySelectorAll?.(sel) ?? [];
  } catch {
    return [];
  }
}
function attr(el: Nodo | null | undefined, n: string): string | undefined {
  const v = el?.getAttribute?.(n);
  return typeof v === "string" ? v : undefined;
}
function clases(el: Nodo | null | undefined): string[] {
  const c = attr(el, "class");
  return c ? c.split(/\s+/).filter(Boolean) : [];
}
function tiene(el: Nodo | null | undefined, re: RegExp): boolean {
  return clases(el).some((c) => re.test(c));
}
function texto(el: Nodo | null | undefined): string {
  return typeof el?.textContent === "string" ? el.textContent.trim() : "";
}
function porId(ctx: ConfigContext, id: string | undefined): Nodo | null {
  if (!id) return null;
  return todos(ctx, "*").find((n) => attr(n, "id") === id) ?? null;
}
function hermanosElemento(el: Nodo | null): Nodo[] {
  const hijos = el?.parentNode?.childNodes ?? [];
  return hijos.filter((n) => typeof n.tagName === "string");
}
function tono(c: string, prefijo: string): number | null {
  const m = new RegExp("^" + prefijo + "-(?:[a-z]+-(\\d{2,3})|(white|black))$").exec(c);
  if (!m) return null;
  if (m[2] === "white") return 0;
  if (m[2] === "black") return 1000;
  return Number(m[1]);
}

const exercises: Exercise[] = [
  // ── 1) Botón accesible ──
  {
    id: "tailwind-boton-accesible",
    skillId: "tailwind",
    kind: "config",
    language: "html",
    title: "Un botón accesible con estados",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "El equipo heredó un \"botón\" hecho con un `div` clicable que además elimina el contorno de foco. Reescríbelo como un botón real y accesible usando solo utilidades de Tailwind.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "Usa un elemento `button` con `type=\"button\"` y un texto visible no vacío.",
          "Dale color de fondo (`bg-*`), color de texto (`text-*`) y padding horizontal y vertical (`px-*` y `py-*`).",
          "Añade un cambio de fondo al pasar el cursor (`hover:bg-*`).",
          "Muestra un indicador de foco solo con teclado: `focus-visible:outline-*` o `focus-visible:ring-*`.",
          "Indica el estado deshabilitado con `disabled:opacity-*` o `disabled:cursor-not-allowed`.",
          "No uses `outline-none` ni `outline-hidden` sin prefijo a menos que también tengas un estilo `focus-visible:`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un `div` con `onclick` no recibe foco con Tab, no se activa con Enter ni Espacio y no se anuncia como botón. Usa siempre el elemento nativo.",
      },
    ],
    hints: [
      "Un buen anillo de foco: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600`.",
    ],
    starterCode: `<div class="bg-blue-500 text-white outline-none" onclick="guardar()">
  Guardar
</div>
`,
    solution: `<button
  type="button"
  class="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
>
  Guardar cambios
</button>
`,
    checks: [
      {
        name: "es un button con type=\"button\"",
        test: (ctx) => {
          const b = uno(ctx, "button");
          if (!b) return "Usa un elemento `button` en lugar de un `div`.";
          return attr(b, "type") === "button" ? true : "Añade `type=\"button\"` al botón para evitar envíos accidentales de formularios.";
        },
      },
      {
        name: "tiene fondo, color de texto y padding",
        test: (ctx) => {
          const b = uno(ctx, "button");
          if (!tiene(b, /^bg-[a-z]+-\d{2,3}$|^bg-(black|white)$/)) return "Añade un color de fondo, por ejemplo `bg-indigo-600`.";
          if (!tiene(b, /^text-[a-z]+-\d{2,3}$|^text-(black|white)$/)) return "Añade un color de texto, por ejemplo `text-white`.";
          if (!tiene(b, /^px-/) || !tiene(b, /^py-/)) return "Añade padding horizontal y vertical con `px-*` y `py-*`.";
          return true;
        },
      },
    ],
    hiddenChecks: [
      {
        name: "cambia de fondo en hover",
        test: (ctx) => tiene(uno(ctx, "button"), /^hover:bg-/) || "Añade un fondo distinto al pasar el cursor con `hover:bg-*`.",
      },
      {
        name: "indicador de foco con focus-visible",
        test: (ctx) =>
          tiene(uno(ctx, "button"), /^focus-visible:(outline|ring)(-|$)/) ||
          "Añade un indicador de foco con `focus-visible:outline-*` o `focus-visible:ring-*`.",
      },
      {
        name: "estado deshabilitado visible",
        test: (ctx) =>
          tiene(uno(ctx, "button"), /^disabled:(opacity-|cursor-not-allowed$)/) ||
          "Indica el estado deshabilitado con `disabled:opacity-50` o `disabled:cursor-not-allowed`.",
      },
      {
        name: "no elimina el foco sin reemplazo",
        test: (ctx) => {
          const b = uno(ctx, "button");
          const quita = tiene(b, /^outline-(none|hidden)$/);
          const reemplazo = tiene(b, /^focus-visible:/);
          return !quita || reemplazo ? true : "Si quitas el contorno con `outline-none`, añade un estilo `focus-visible:` que lo sustituya.";
        },
      },
      {
        name: "texto visible no vacío y sin div clicable",
        test: (ctx) => {
          if (!texto(uno(ctx, "button"))) return "El botón necesita un texto visible que describa la acción.";
          if (todos(ctx, "[onclick]").some((n) => (n.tagName ?? "").toLowerCase() !== "button"))
            return "Elimina los `onclick` en elementos que no son botones.";
          return true;
        },
      },
    ],
  },

  // ── 2) Grid responsive ──
  {
    id: "tailwind-grid-responsive",
    skillId: "tailwind",
    kind: "config",
    language: "html",
    title: "Rejilla de tarjetas mobile-first",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "Maqueta una lista de planes de precios como una rejilla responsive siguiendo el enfoque mobile-first de Tailwind.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "Un `ul` con la clase `grid` y una separación `gap-*`.",
          "Una columna en móvil (`grid-cols-1` o sin columnas sin prefijo), **2 columnas desde `sm:`** y **4 columnas desde `lg:`**.",
          "No pongas un número de columnas mayor que 1 sin prefijo: eso rompería el diseño en móviles.",
          "Al menos 4 elementos `li`, cada uno con padding (`p-*`) y bordes redondeados (`rounded-*`).",
        ],
      },
      {
        type: "code",
        lang: "html",
        code: `<ul class="grid ...">
  <li class="...">Básico</li>
  ...
</ul>`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Recuerda: `sm:` significa \"desde 40rem en adelante\", no \"solo en pantallas pequeñas\".",
      },
    ],
    hints: ["La clase final del `ul` se parece a `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4`."],
    starterCode: `<ul class="grid grid-cols-4">
  <li>Básico</li>
  <li>Pro</li>
  <li>Equipo</li>
  <li>Empresa</li>
</ul>
`,
    solution: `<ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
  <li class="rounded-xl border border-slate-200 bg-white p-6">Básico</li>
  <li class="rounded-xl border border-slate-200 bg-white p-6">Pro</li>
  <li class="rounded-xl border border-slate-200 bg-white p-6">Equipo</li>
  <li class="rounded-xl border border-slate-200 bg-white p-6">Empresa</li>
</ul>
`,
    checks: [
      {
        name: "ul con grid y gap",
        test: (ctx) => {
          const ul = uno(ctx, "ul");
          if (!ul) return "Usa un elemento `ul` como contenedor.";
          if (!clases(ul).includes("grid")) return "Añade la clase `grid` al `ul`.";
          return tiene(ul, /^gap-(x-|y-)?\d/) || "Separa las tarjetas con `gap-*`, por ejemplo `gap-4`.";
        },
      },
      {
        name: "2 columnas desde sm y 4 desde lg",
        test: (ctx) => {
          const c = clases(uno(ctx, "ul"));
          if (!c.includes("sm:grid-cols-2")) return "Añade `sm:grid-cols-2` para dos columnas desde el breakpoint sm.";
          return c.includes("lg:grid-cols-4") || "Añade `lg:grid-cols-4` para cuatro columnas desde el breakpoint lg.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "una sola columna en móvil (mobile-first)",
        test: (ctx) => {
          const base = clases(uno(ctx, "ul")).filter((c) => /^grid-cols-/.test(c));
          return base.every((c) => c === "grid-cols-1")
            ? true
            : "Sin prefijo debe haber una sola columna (`grid-cols-1`); los demás valores van con `sm:` y `lg:`.";
        },
      },
      {
        name: "al menos 4 tarjetas",
        test: (ctx) => dentro(uno(ctx, "ul"), "li").length >= 4 || "Incluye al menos 4 elementos `li`.",
      },
      {
        name: "tarjetas con padding y bordes redondeados",
        test: (ctx) => {
          const lis = dentro(uno(ctx, "ul"), "li");
          if (lis.length === 0) return "Añade elementos `li`.";
          return lis.every((li) => tiene(li, /^p-\d/) && tiene(li, /^rounded(-|$)/))
            ? true
            : "Cada `li` necesita padding (`p-*`) y bordes redondeados (`rounded-*`).";
        },
      },
      {
        name: "sin breakpoints contradictorios",
        test: (ctx) => {
          const c = clases(uno(ctx, "ul"));
          const cols = (bp: string) => c.filter((x) => x.startsWith(bp + ":grid-cols-"));
          if (cols("sm").length !== 1 || cols("lg").length !== 1)
            return "Usa una sola clase de columnas por breakpoint (`sm:grid-cols-2` y `lg:grid-cols-4`).";
          const md = cols("md").map((x) => Number(x.slice("md:grid-cols-".length)));
          if (md.length > 1 || md.some((n) => !(n >= 2 && n <= 4)))
            return "Si usas `md:`, que el número de columnas esté entre el de sm (2) y el de lg (4).";
          return true;
        },
      },
    ],
  },

  // ── 3) Tarjeta con modo oscuro ──
  {
    id: "tailwind-tarjeta-modo-oscuro",
    skillId: "tailwind",
    kind: "config",
    language: "html",
    title: "Tarjeta con soporte de modo oscuro",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "Tienes una tarjeta de resumen que se ve bien en modo claro, pero en modo oscuro aparece como un rectángulo blanco cegador. Añade las variantes `dark:` necesarias.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "El `article` tiene fondo (`bg-*`), color de texto (`text-*`) y borde con color (`border` y `border-*`), y **cada uno** tiene su pareja `dark:` (`dark:bg-*`, `dark:text-*`, `dark:border-*`).",
          "En modo oscuro el fondo debe ser oscuro (tono 700 o más, o `black`) y el texto claro (tono 300 o menos, o `white`).",
          "El `h2` y el `p` interiores tienen color de texto propio con su pareja `dark:`.",
          "Conserva el padding (`p-*`) y los bordes redondeados (`rounded-*`) del `article`.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "En proyectos grandes preferirías tokens semánticos (`bg-superficie`), pero aquí practicas la variante `dark:` directamente.",
      },
    ],
    hints: [
      "Una combinación habitual: `bg-white dark:bg-slate-900`, `text-slate-900 dark:text-slate-100`, `border-slate-200 dark:border-slate-700`.",
    ],
    starterCode: `<article class="rounded-xl border border-slate-200 bg-white p-6 text-slate-900">
  <h2 class="text-lg font-semibold text-slate-900">Resumen semanal</h2>
  <p class="mt-1 text-slate-600">Completaste 5 lecciones esta semana.</p>
</article>
`,
    solution: `<article class="rounded-xl border border-slate-200 bg-white p-6 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
  <h2 class="text-lg font-semibold text-slate-900 dark:text-white">Resumen semanal</h2>
  <p class="mt-1 text-slate-600 dark:text-slate-300">Completaste 5 lecciones esta semana.</p>
</article>
`,
    checks: [
      {
        name: "el article tiene dark:bg-*",
        test: (ctx) => {
          const a = uno(ctx, "article");
          if (!a) return "Mantén el elemento `article`.";
          return tiene(a, /^dark:bg-/) || "Añade un fondo para modo oscuro con `dark:bg-*`.";
        },
      },
      {
        name: "el article tiene dark:text-* y dark:border-*",
        test: (ctx) => {
          const a = uno(ctx, "article");
          if (!tiene(a, /^dark:text-/)) return "Añade un color de texto para modo oscuro con `dark:text-*`.";
          return tiene(a, /^dark:border-/) || "Añade un color de borde para modo oscuro con `dark:border-*`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "fondo oscuro y texto claro en dark",
        test: (ctx) => {
          const c = clases(uno(ctx, "article"));
          const bg = c.filter((x) => x.startsWith("dark:bg-")).map((x) => tono(x.slice(5), "bg"));
          const tx = c.filter((x) => x.startsWith("dark:text-")).map((x) => tono(x.slice(5), "text"));
          if (!bg.some((t) => t !== null && t >= 700)) return "En modo oscuro el fondo debe ser oscuro: usa un tono 700 o más (p.ej. `dark:bg-slate-900`).";
          if (!tx.some((t) => t !== null && t <= 300)) return "En modo oscuro el texto debe ser claro: usa un tono 300 o menos (p.ej. `dark:text-slate-100`).";
          return true;
        },
      },
      {
        name: "el título y el párrafo tienen color en ambos modos",
        test: (ctx) => {
          const a = uno(ctx, "article");
          const h = dentro(a, "h2")[0] ?? null;
          const p = dentro(a, "p")[0] ?? null;
          if (!h || !p) return "Mantén el `h2` y el `p` dentro del `article`.";
          for (const [el, nombre] of [[h, "h2"], [p, "p"]] as const) {
            if (!tiene(el, /^text-[a-z]+-\d{2,3}$|^text-(white|black)$/)) return "El `" + nombre + "` necesita un color de texto en modo claro.";
            if (!tiene(el, /^dark:text-[a-z]+-\d{2,3}$|^dark:text-(white|black)$/)) return "El `" + nombre + "` necesita su color `dark:text-*`.";
          }
          return true;
        },
      },
      {
        name: "el borde tiene color explícito en modo claro",
        test: (ctx) => {
          const a = uno(ctx, "article");
          if (!tiene(a, /^border(-\d)?$/)) return "Mantén la clase `border` para dibujar el borde.";
          return tiene(a, /^border-[a-z]+-\d{2,3}$/) || "En la v4 el borde por defecto es `currentColor`: añade un color explícito como `border-slate-200`.";
        },
      },
      {
        name: "conserva padding y bordes redondeados",
        test: (ctx) => {
          const a = uno(ctx, "article");
          return tiene(a, /^p-\d/) && tiene(a, /^rounded(-|$)/) ? true : "Conserva `p-*` y `rounded-*` en el `article`.";
        },
      },
    ],
  },

  // ── 4) Campo de formulario con peer ──
  {
    id: "tailwind-campo-con-validacion",
    skillId: "tailwind",
    kind: "config",
    language: "html",
    title: "Campo de correo con validación visual usando peer",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "Construye un campo de correo electrónico que muestre su mensaje de error solo después de que el usuario haya interactuado con él, sin JavaScript, usando la variante `peer` y los estados de validación nativos del navegador.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "Un `label` con `for` que apunte al `id` del `input`.",
          "Un `input` con `type=\"email\"`, `required` y la clase `peer`.",
          "El `input` tiene un indicador de foco (`focus:ring-*`, `focus:outline-*`, `focus-visible:ring-*` o `focus-visible:outline-*`) y un borde rojo cuando es inválido tras interactuar (`user-invalid:border-red-*`).",
          "Un `p` de error, **hermano posterior** del `input`, que empieza oculto (`hidden` o `invisible`) y se muestra con `peer-user-invalid:block` (o `peer-user-invalid:visible`). Su texto debe ser rojo (`text-red-*`).",
          "El `input` referencia al mensaje con `aria-describedby` igual al `id` del `p`.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "`user-invalid` es mejor que `invalid` para errores: un campo `required` vacío ya es inválido al cargar la página, y no quieres mostrar errores antes de que el usuario escriba.",
      },
    ],
    hints: [
      "`peer` solo funciona con hermanos que vienen **después** en el mismo padre.",
      "El `p` puede llevar `mt-1 hidden text-sm text-red-600 peer-user-invalid:block`.",
    ],
    starterCode: `<div>
  <p class="text-red-600">Escribe un correo válido.</p>
  <label>Correo</label>
  <input class="border" />
</div>
`,
    solution: `<div>
  <label for="correo" class="block text-sm font-medium text-slate-700">Correo</label>
  <input
    id="correo"
    name="correo"
    type="email"
    required
    aria-describedby="correo-error"
    class="peer mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sky-600 focus:outline-hidden focus:ring-2 focus:ring-sky-600/40 user-invalid:border-red-500"
  />
  <p id="correo-error" class="mt-1 hidden text-sm text-red-600 peer-user-invalid:block">Escribe un correo válido.</p>
</div>
`,
    checks: [
      {
        name: "label asociado al input",
        test: (ctx) => {
          const input = uno(ctx, "input");
          const label = uno(ctx, "label");
          if (!input || !label) return "Incluye un `label` y un `input`.";
          const id = attr(input, "id");
          if (!id) return "Dale un `id` al `input`.";
          return attr(label, "for") === id || "El atributo `for` del `label` debe coincidir con el `id` del `input`.";
        },
      },
      {
        name: "input email requerido con clase peer",
        test: (ctx) => {
          const input = uno(ctx, "input");
          if (attr(input, "type") !== "email") return "Usa `type=\"email\"` en el `input`.";
          if (attr(input, "required") === undefined) return "Marca el `input` como `required`.";
          return clases(input).includes("peer") || "Añade la clase `peer` al `input`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "mensaje de error oculto que aparece con peer-user-invalid",
        test: (ctx) => {
          const input = uno(ctx, "input");
          const err = porId(ctx, attr(input, "aria-describedby"));
          if (!err) return "Añade `aria-describedby` al `input` apuntando al `id` del mensaje de error.";
          const c = clases(err);
          if (!c.includes("hidden") && !c.includes("invisible")) return "El mensaje debe empezar oculto con `hidden` o `invisible`.";
          if (!c.includes("peer-user-invalid:block") && !c.includes("peer-user-invalid:visible"))
            return "Muestra el mensaje con `peer-user-invalid:block` (o `peer-user-invalid:visible`).";
          return tiene(err, /^text-red-\d{2,3}$/) || "El mensaje de error debe ser rojo, por ejemplo `text-red-600`.";
        },
      },
      {
        name: "el mensaje es un hermano posterior del input",
        test: (ctx) => {
          const input = uno(ctx, "input");
          const err = porId(ctx, attr(input, "aria-describedby"));
          if (!input || !err) return "Necesitas el `input` y su mensaje de error.";
          const hs = hermanosElemento(input);
          const i = hs.indexOf(input);
          const j = hs.indexOf(err);
          return i >= 0 && j > i ? true : "Coloca el mensaje de error después del `input` y en el mismo contenedor: `peer` solo afecta a hermanos posteriores.";
        },
      },
      {
        name: "indicador de foco en el input",
        test: (ctx) =>
          tiene(uno(ctx, "input"), /^(focus|focus-visible):(ring|outline)-(\d|[a-z]+-\d|offset)/) ||
          "Añade un indicador de foco visible, por ejemplo `focus:ring-2 focus:ring-sky-600/40`.",
      },
      {
        name: "borde rojo cuando es inválido tras interactuar",
        test: (ctx) =>
          tiene(uno(ctx, "input"), /^user-invalid:border-red-\d{2,3}$/) ||
          "Añade `user-invalid:border-red-500` para marcar el campo inválido tras la interacción.",
      },
    ],
  },

  // ── 5) Navegación responsive accesible ──
  {
    id: "tailwind-navegacion-responsive-accesible",
    skillId: "tailwind",
    kind: "config",
    language: "html",
    title: "Barra de navegación responsive y accesible",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Construye la cabecera de un sitio con navegación de escritorio y un botón de menú para móviles. Debe ser responsive, navegable con teclado y comprensible para lectores de pantalla. Evaluaremos estructura, atributos ARIA y clases.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "Un `header` con `flex`, `items-center` y `justify-between`.",
          "Un `nav` con `aria-label` no vacío que contenga una lista `ul` de enlaces con las clases `hidden` y `md:flex` (oculta en móvil, visible desde md).",
          "Al menos 3 enlaces `a` con `href`; cada uno con `focus-visible:outline-*` o `focus-visible:ring-*`.",
          "Exactamente un enlace con `aria-current=\"page\"`, y los enlaces se estilizan con una variante `aria-[current=page]:*` (por ejemplo `aria-[current=page]:font-semibold`).",
          "Un `button` con `type=\"button\"`, clase `md:hidden`, `aria-expanded=\"false\"` y `aria-controls` que apunte al `id` de un elemento existente que también tenga `md:hidden` (el menú móvil).",
          "El botón tiene un objetivo táctil de al menos 44 px: `size-11` (o mayor), o bien `min-h-11` y `min-w-11`.",
          "Dentro del botón, un `svg` con `aria-hidden=\"true\"` y un `span` con `sr-only` con texto (p.ej. \"Abrir menú\").",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "El JavaScript que alterna `aria-expanded` y muestra el menú no forma parte del ejercicio; lo importante es que el marcado y las clases ya estén listos para ello.",
      },
    ],
    hints: [
      "Estiliza el enlace activo a partir del atributo, no con una clase extra: `aria-[current=page]:text-sky-700`.",
      "El menú móvil puede ser un segundo `ul` con `id=\"menu-movil\"` y las clases `hidden md:hidden`.",
    ],
    starterCode: `<header>
  <a href="/">Forja</a>
  <ul>
    <li><a class="font-bold">Inicio</a></li>
    <li><a>Rutas</a></li>
    <li><a>Práctica</a></li>
  </ul>
  <div onclick="abrir()">☰</div>
</header>
`,
    solution: `<header class="flex items-center justify-between border-b border-slate-200 px-4 py-3">
  <a href="/" class="font-semibold focus-visible:outline-2 focus-visible:outline-offset-2">Forja</a>
  <nav aria-label="Principal">
    <ul class="hidden gap-6 md:flex">
      <li><a href="/" aria-current="page" class="rounded-md px-2 py-1 text-slate-600 hover:text-slate-900 aria-[current=page]:font-semibold aria-[current=page]:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600">Inicio</a></li>
      <li><a href="/rutas" class="rounded-md px-2 py-1 text-slate-600 hover:text-slate-900 aria-[current=page]:font-semibold aria-[current=page]:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600">Rutas</a></li>
      <li><a href="/practica" class="rounded-md px-2 py-1 text-slate-600 hover:text-slate-900 aria-[current=page]:font-semibold aria-[current=page]:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600">Práctica</a></li>
    </ul>
  </nav>
  <button type="button" aria-expanded="false" aria-controls="menu-movil" class="inline-flex size-11 items-center justify-center rounded-md md:hidden focus-visible:outline-2 focus-visible:outline-sky-600">
    <svg aria-hidden="true" class="size-6" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" /></svg>
    <span class="sr-only">Abrir menú</span>
  </button>
  <ul id="menu-movil" class="hidden md:hidden">
    <li><a href="/" class="block px-4 py-2">Inicio</a></li>
    <li><a href="/rutas" class="block px-4 py-2">Rutas</a></li>
  </ul>
</header>
`,
    checks: [
      {
        name: "header con flex, items-center y justify-between",
        test: (ctx) => {
          const h = uno(ctx, "header");
          if (!h) return "Envuelve todo en un `header`.";
          const c = clases(h);
          return ["flex", "items-center", "justify-between"].every((x) => c.includes(x)) || "El `header` necesita `flex items-center justify-between`.";
        },
      },
      {
        name: "nav con aria-label y lista hidden md:flex",
        test: (ctx) => {
          const nav = uno(ctx, "nav");
          if (!nav) return "Agrupa los enlaces principales dentro de un `nav`.";
          if (!(attr(nav, "aria-label") ?? "").trim()) return "Dale al `nav` un `aria-label`, por ejemplo \"Principal\".";
          const ul = dentro(nav, "ul")[0] ?? null;
          if (!ul) return "Pon los enlaces en un `ul` dentro del `nav`.";
          const c = clases(ul);
          return c.includes("hidden") && c.includes("md:flex") ? true : "La lista del `nav` debe tener `hidden md:flex`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "enlaces reales con foco visible",
        test: (ctx) => {
          const enlaces = dentro(uno(ctx, "nav"), "a");
          if (enlaces.length < 3) return "Incluye al menos 3 enlaces en el `nav`.";
          if (!enlaces.every((a) => (attr(a, "href") ?? "").length > 0)) return "Todos los enlaces necesitan `href`.";
          return enlaces.every((a) => tiene(a, /^focus-visible:(outline|ring)(-|$)/))
            ? true
            : "Cada enlace del `nav` necesita `focus-visible:outline-*` o `focus-visible:ring-*`.";
        },
      },
      {
        name: "un enlace con aria-current y variante aria-[current=page]",
        test: (ctx) => {
          const enlaces = dentro(uno(ctx, "nav"), "a");
          const actuales = enlaces.filter((a) => attr(a, "aria-current") === "page");
          if (actuales.length !== 1) return "Marca exactamente un enlace con `aria-current=\"page\"`.";
          return tiene(actuales[0], /^aria-\[current=page\]:/) ||
            "Estiliza el enlace activo con una variante como `aria-[current=page]:font-semibold`.";
        },
      },
      {
        name: "botón de menú controlando un menú móvil",
        test: (ctx) => {
          const b = uno(ctx, "button");
          if (!b) return "Añade un `button` para abrir el menú en móvil.";
          if (attr(b, "type") !== "button") return "El botón necesita `type=\"button\"`.";
          if (!clases(b).includes("md:hidden")) return "Oculta el botón desde md con `md:hidden`.";
          if (attr(b, "aria-expanded") !== "false") return "Añade `aria-expanded=\"false\"` al botón.";
          const menu = porId(ctx, attr(b, "aria-controls"));
          if (!menu) return "`aria-controls` debe apuntar al `id` de un elemento existente (el menú móvil).";
          return clases(menu).includes("md:hidden") || "El menú móvil también debe ocultarse desde md con `md:hidden`.";
        },
      },
      {
        name: "objetivo táctil de al menos 44 px",
        test: (ctx) => {
          const c = clases(uno(ctx, "button"));
          const n = (re: RegExp) => c.map((x) => re.exec(x)).filter(Boolean).map((m) => Number(m![1]));
          const size = n(/^size-(\d+)$/);
          const minH = n(/^min-h-(\d+)$/);
          const minW = n(/^min-w-(\d+)$/);
          const okSize = size.some((v) => v >= 11);
          const okMin = minH.some((v) => v >= 11) && minW.some((v) => v >= 11);
          return okSize || okMin ? true : "Haz el botón de al menos 44 px con `size-11`, o con `min-h-11` y `min-w-11`.";
        },
      },
      {
        name: "icono oculto y texto para lectores de pantalla",
        test: (ctx) => {
          const b = uno(ctx, "button");
          const svg = dentro(b, "svg")[0] ?? null;
          if (!svg || attr(svg, "aria-hidden") !== "true") return "Incluye un `svg` con `aria-hidden=\"true\"` dentro del botón.";
          const sr = dentro(b, "span").find((s) => clases(s).includes("sr-only"));
          return sr && texto(sr) ? true : "Añade un `span` con `sr-only` y un texto como \"Abrir menú\".";
        },
      },
    ],
  },
];

export default exercises;
