import type { ConfigContext, Exercise } from "../exercise-types";

/** Subconjunto del árbol de node-html-parser que usan los chequeos. */
interface Nodo {
  tagName?: string;
  textContent?: string;
  parentNode?: Nodo | null;
  querySelector(sel: string): Nodo | null;
  querySelectorAll(sel: string): Nodo[];
  getAttribute(nombre: string): string | undefined;
  hasAttribute(nombre: string): boolean;
  closest?(sel: string): Nodo | null;
}

function raiz(ctx: ConfigContext): Nodo | null {
  const d = ctx.data as Nodo | null;
  return d && typeof d.querySelectorAll === "function" ? d : null;
}

function todos(ctx: ConfigContext, sel: string): Nodo[] {
  try {
    return raiz(ctx)?.querySelectorAll(sel) ?? [];
  } catch {
    return [];
  }
}

function uno(ctx: ConfigContext, sel: string): Nodo | null {
  try {
    return raiz(ctx)?.querySelector(sel) ?? null;
  } catch {
    return null;
  }
}

const texto = (n: Nodo | null | undefined) => (n?.textContent ?? "").replace(/\s+/g, " ").trim();
const attr = (n: Nodo | null | undefined, a: string) => (n ? n.getAttribute(a) : undefined);
const tag = (n: Nodo | null | undefined) => (n?.tagName ?? "").toLowerCase();

/** ¿El control tiene nombre accesible: label[for], label envolvente, aria-label o aria-labelledby? */
function tieneEtiqueta(ctx: ConfigContext, control: Nodo): boolean {
  const al = attr(control, "aria-label");
  if (al && al.trim()) return true;
  const lb = attr(control, "aria-labelledby");
  if (lb && lb.trim()) {
    const ok = lb.split(/\s+/).some((id) => texto(uno(ctx, `[id="${id.replace(/"/g, "")}"]`)).length > 0);
    if (ok) return true;
  }
  const id = attr(control, "id");
  if (id) {
    const l = todos(ctx, "label").find((x) => attr(x, "for") === id);
    if (l && texto(l).length > 0) return true;
  }
  let p = control.parentNode;
  while (p) {
    if (tag(p) === "label") return texto(p).length > 0;
    p = p.parentNode ?? null;
  }
  return false;
}

/** CSS sin comentarios. */
const css = (raw: string) => raw.replace(/\/\*[\s\S]*?\*\//g, "");

/** Devuelve el cuerpo (texto entre llaves) de las reglas cuyo selector coincide con `selector` (regex). */
function cuerpos(raw: string, selector: RegExp): string[] {
  const out: string[] = [];
  const limpio = css(raw);
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(limpio))) {
    const sel = m[1]!.trim();
    if (sel.split(",").some((s) => selector.test(s.trim()))) out.push(m[2]!);
  }
  return out;
}

/** Texto de los bloques @media/@container cuyo preludio coincide con `cond`, con su contenido anidado. */
function bloquesAt(raw: string, at: string, cond: RegExp): string[] {
  const limpio = css(raw);
  const out: string[] = [];
  const re = new RegExp(`@${at}\\b([^{]*)\\{`, "gi");
  let m: RegExpExecArray | null;
  while ((m = re.exec(limpio))) {
    if (!cond.test(m[1]!)) continue;
    let prof = 1;
    let i = re.lastIndex;
    const inicio = i;
    while (i < limpio.length && prof > 0) {
      if (limpio[i] === "{") prof++;
      else if (limpio[i] === "}") prof--;
      i++;
    }
    out.push(limpio.slice(inicio, i - 1));
  }
  return out;
}

const exercises: Exercise[] = [
  // ─────────────────────────── 1. Estructura semántica ───────────────────────────
  {
    id: "html-css-estructura-semantica",
    skillId: "html-css",
    kind: "config",
    language: "html",
    title: "De sopa de divs a HTML semántico",
    difficulty: 1,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "El código inicial es una página de blog hecha solo con `div`. Reescríbela con HTML semántico para que lectores de pantalla y buscadores entiendan su estructura.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "El elemento `html` declara el idioma con `lang` (por ejemplo `es`) y el documento tiene un `title` no vacío.",
          "Usa `header`, `nav`, un único `main` y `footer` como landmarks.",
          "Hay exactamente un `h1` y los encabezados no saltan niveles (después de un `h2` puede venir un `h3`, pero no un `h4`).",
          "La entrada del blog va en un `article` que contiene el `h1`.",
          "Los enlaces de navegación son elementos `a` con `href` dentro de `nav`; no quedan elementos con atributo `onclick`.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "El texto y el contenido pueden quedarse igual: el ejercicio es elegir los elementos correctos, no rediseñar.",
      },
    ],
    hints: [
      "El orden típico dentro de `body` es `header` (con `nav`), `main` (con `article`) y `footer`.",
      "Si un `div` se usaba como título grande, probablemente sea el `h1`; los subtítulos, `h2`.",
    ],
    starterCode: `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title></title>
</head>
<body>
  <div class="cabecera">
    <div class="logo">Forja</div>
    <div class="menu">
      <div onclick="location.href='/'">Inicio</div>
      <div onclick="location.href='/blog'">Blog</div>
    </div>
  </div>
  <div class="contenido">
    <div class="titulo">Cómo pensar en Flexbox</div>
    <div class="subtitulo">El eje principal</div>
    <p>Todo empieza por flex-direction...</p>
    <div class="subsubtitulo">Un ejemplo</div>
    <p>Una barra de navegación...</p>
  </div>
  <div class="pie">© 2026 Forja</div>
</body>
</html>
`,
    solution: `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Cómo pensar en Flexbox · Blog de Forja</title>
</head>
<body>
  <header>
    <a href="/" class="logo">Forja</a>
    <nav aria-label="Principal">
      <ul>
        <li><a href="/">Inicio</a></li>
        <li><a href="/blog" aria-current="page">Blog</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <article>
      <h1>Cómo pensar en Flexbox</h1>
      <section>
        <h2>El eje principal</h2>
        <p>Todo empieza por flex-direction...</p>
        <h3>Un ejemplo</h3>
        <p>Una barra de navegación...</p>
      </section>
    </article>
  </main>
  <footer>© 2026 Forja</footer>
</body>
</html>
`,
    checks: [
      {
        name: "idioma y título del documento",
        test: (ctx) => {
          const lang = attr(uno(ctx, "html"), "lang");
          if (!lang || !lang.trim()) return "Añade el atributo lang al elemento html, por ejemplo lang=\"es\".";
          return texto(uno(ctx, "title")).length > 0 || "El elemento title no puede estar vacío: describe la página.";
        },
      },
      {
        name: "landmarks principales",
        test: (ctx) => {
          for (const t of ["header", "nav", "main", "footer"]) {
            if (!uno(ctx, t)) return `Falta el elemento ${t}.`;
          }
          return todos(ctx, "main").length === 1 || "Debe haber un único elemento main.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "un único h1",
        test: (ctx) => {
          const n = todos(ctx, "h1").length;
          return n === 1 || `Debe haber exactamente un h1 (encontré ${n}).`;
        },
      },
      {
        name: "encabezados sin saltar niveles",
        test: (ctx) => {
          const niveles = todos(ctx, "h1, h2, h3, h4, h5, h6").map((h) => Number(tag(h).slice(1)));
          if (niveles.length < 3) return "Usa encabezados (h1, h2, h3) para los títulos y subtítulos del artículo.";
          if (niveles[0] !== 1) return "El primer encabezado de la página debe ser el h1.";
          for (let i = 1; i < niveles.length; i++) {
            if (niveles[i]! > niveles[i - 1]! + 1) return `Hay un salto de h${niveles[i - 1]} a h${niveles[i]}; no te saltes niveles.`;
          }
          return true;
        },
      },
      {
        name: "el h1 está dentro de un article en main",
        test: (ctx) => (uno(ctx, "main article h1") ? true : "Envuelve la entrada en un article dentro de main y coloca el h1 en él."),
      },
      {
        name: "navegación con enlaces reales",
        test: (ctx) => {
          const enlaces = todos(ctx, "nav a").filter((a) => (attr(a, "href") ?? "").trim().length > 0);
          if (enlaces.length < 2) return "Dentro de nav usa elementos a con href para cada destino (Inicio y Blog).";
          return todos(ctx, "[onclick]").length === 0 || "Elimina los atributos onclick: usa enlaces para navegar.";
        },
      },
    ],
  },

  // ─────────────────────────── 2. Formulario accesible ───────────────────────────
  {
    id: "html-css-formulario-accesible",
    skillId: "html-css",
    kind: "config",
    language: "html",
    title: "Un formulario de registro accesible",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Corrige el formulario de registro para que cumpla buenas prácticas de accesibilidad y usabilidad. Escribe solo el `form` (no hace falta el documento completo).",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "Todos los controles visibles (`input` que no sean `hidden`, `submit` o `button`, además de `select` y `textarea`) tienen una etiqueta: `label` con `for` que apunte a su `id`, un `label` que los envuelva o `aria-label`.",
          "El campo de correo usa `type=\"email\"` y `autocomplete=\"email\"`; el de nombre, `autocomplete=\"name\"`; la contraseña, `type=\"password\"` y `autocomplete=\"new-password\"`.",
          "Los campos de correo y contraseña son obligatorios (`required`) y la contraseña exige `minlength` de al menos 12.",
          "Los radios del plan se agrupan en un `fieldset` con un `legend` no vacío, y todos comparten el mismo `name`.",
          "El formulario tiene un `button` con `type=\"submit\"` y texto visible. Los `id` no se repiten.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un `placeholder` no cuenta como etiqueta. Puedes mantenerlo como pista de formato, pero cada control necesita su `label`.",
      },
    ],
    hints: [
      "Relaciona `label for=\"email\"` con `input id=\"email\"`; para radios suele ser más cómodo envolver: `label` + `input` + texto.",
      "El `legend` debe ser el primer hijo del `fieldset` y formular la pregunta: \"Elige tu plan\".",
    ],
    starterCode: `<form action="/registro" method="post">
  <input type="text" name="nombre" placeholder="Nombre">
  <input type="text" name="correo" placeholder="Correo">
  <input type="text" name="clave" placeholder="Contraseña">
  <div>Plan</div>
  <input type="radio" name="plan" value="gratis"> Gratis
  <input type="radio" name="plan" value="pro"> Pro
  <div class="boton" onclick="enviar()">Crear cuenta</div>
</form>
`,
    solution: `<form action="/registro" method="post">
  <div class="campo">
    <label for="nombre">Nombre completo</label>
    <input id="nombre" name="nombre" type="text" autocomplete="name">
  </div>
  <div class="campo">
    <label for="correo">Correo electrónico</label>
    <input id="correo" name="correo" type="email" autocomplete="email" required aria-describedby="correo-ayuda">
    <p id="correo-ayuda">Te enviaremos un enlace de confirmación.</p>
  </div>
  <div class="campo">
    <label for="clave">Contraseña (mínimo 12 caracteres)</label>
    <input id="clave" name="clave" type="password" autocomplete="new-password" minlength="12" required>
  </div>
  <fieldset>
    <legend>Elige tu plan</legend>
    <label><input type="radio" name="plan" value="gratis" checked> Gratis</label>
    <label><input type="radio" name="plan" value="pro"> Pro</label>
  </fieldset>
  <button type="submit">Crear cuenta</button>
</form>
`,
    checks: [
      {
        name: "todos los controles tienen etiqueta",
        test: (ctx) => {
          const controles = todos(ctx, "input, select, textarea").filter((c) => {
            const t = (attr(c, "type") ?? "text").toLowerCase();
            return !["hidden", "submit", "button", "reset", "image"].includes(t);
          });
          if (controles.length === 0) return "No encontré controles en el formulario.";
          const sin = controles.find((c) => !tieneEtiqueta(ctx, c));
          return sin ? `El control con name="${attr(sin, "name") ?? "?"}" no tiene etiqueta: asócialo a un label con for/id o envuélvelo en un label.` : true;
        },
      },
      {
        name: "botón de envío real",
        test: (ctx) => {
          const b = todos(ctx, "button").find((x) => (attr(x, "type") ?? "").toLowerCase() === "submit");
          if (!b) return "Añade un button con type=\"submit\".";
          return texto(b).length > 0 || "El botón de envío necesita texto visible.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "correo con type y autocomplete",
        test: (ctx) => {
          const e = uno(ctx, "input[type=email]");
          if (!e) return "Usa type=\"email\" en el campo de correo.";
          if ((attr(e, "autocomplete") ?? "").trim() !== "email") return "Añade autocomplete=\"email\" al campo de correo.";
          return e.hasAttribute("required") || "El correo debe ser obligatorio (required).";
        },
      },
      {
        name: "contraseña segura",
        test: (ctx) => {
          const p = uno(ctx, "input[type=password]");
          if (!p) return "Usa type=\"password\" en el campo de contraseña.";
          if ((attr(p, "autocomplete") ?? "").trim() !== "new-password") return "En un registro, la contraseña lleva autocomplete=\"new-password\".";
          if (!p.hasAttribute("required")) return "La contraseña debe ser obligatoria (required).";
          const min = Number(attr(p, "minlength"));
          return (Number.isFinite(min) && min >= 12) || "Exige minlength de al menos 12 en la contraseña.";
        },
      },
      {
        name: "nombre con autocomplete",
        test: (ctx) => {
          const n = todos(ctx, "input").find((i) => attr(i, "name") === "nombre");
          if (!n) return "Mantén el campo con name=\"nombre\".";
          return (attr(n, "autocomplete") ?? "").trim() === "name" || "Añade autocomplete=\"name\" al campo de nombre.";
        },
      },
      {
        name: "radios agrupados con fieldset y legend",
        test: (ctx) => {
          const radios = todos(ctx, "input[type=radio]");
          if (radios.length < 2) return "Mantén las opciones del plan como input type=\"radio\".";
          const nombres = new Set(radios.map((r) => attr(r, "name") ?? ""));
          if (nombres.size !== 1 || nombres.has("")) return "Todos los radios del plan deben compartir el mismo name.";
          const dentro = radios.every((r) => {
            let p = r.parentNode;
            while (p) {
              if (tag(p) === "fieldset") return true;
              p = p.parentNode ?? null;
            }
            return false;
          });
          if (!dentro) return "Envuelve los radios en un fieldset.";
          return texto(uno(ctx, "fieldset legend")).length > 0 || "El fieldset necesita un legend con la pregunta, por ejemplo \"Elige tu plan\".";
        },
      },
      {
        name: "ids únicos y sin onclick",
        test: (ctx) => {
          const ids = todos(ctx, "[id]").map((n) => attr(n, "id") ?? "");
          const dup = ids.find((id, i) => ids.indexOf(id) !== i);
          if (dup) return `El id "${dup}" está repetido; los id deben ser únicos.`;
          return todos(ctx, "[onclick]").length === 0 || "Elimina los onclick: el formulario se envía con el botón submit.";
        },
      },
    ],
  },

  // ─────────────────────────── 3. Imágenes y controles con nombre ───────────────────────────
  {
    id: "html-css-galeria-accesible-y-rapida",
    skillId: "html-css",
    kind: "config",
    language: "html",
    title: "Galería de productos accesible y rápida",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "Una tienda tiene una galería de productos con problemas de accesibilidad y de rendimiento (CLS y LCP). Corrígela. Escribe solo la `section` de la galería.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "La galería es una `section` con nombre accesible mediante `aria-labelledby` que apunta a su encabezado `h2`.",
          "Cada producto es un `article` con un encabezado `h3`.",
          "Todas las `img` tienen `alt`. Las del producto lo tienen descriptivo (no vacío, sin empezar por \"imagen\" o \"foto\" ni ser un nombre de archivo); el icono decorativo de estrella lleva `alt=\"\"`.",
          "Todas las `img` declaran `width` y `height` numéricos para reservar espacio.",
          "La primera imagen de producto **no** usa `loading=\"lazy\"` (es la candidata a LCP); el resto sí.",
          "Los botones \"favorito\", que solo contienen un icono, tienen `type=\"button\"` y un `aria-label` no vacío.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Un `alt` debe describir lo que la imagen aporta en contexto, por ejemplo \"Zapatilla de trail azul con suela de tacos\".",
      },
    ],
    hints: [
      "`h2 id=\"titulo-galeria\"` + `section aria-labelledby=\"titulo-galeria\"`.",
      "Para la estrella decorativa: `img src=\"estrella.svg\" alt=\"\" width=\"16\" height=\"16\"`.",
    ],
    starterCode: `<section>
  <div class="titulo">Novedades</div>
  <div class="producto">
    <img src="/img/zapatilla-azul.jpg">
    <b>Trail Pro</b>
    <img src="/img/estrella.svg" alt="estrella.svg"> 4,8
    <div class="fav" onclick="fav(1)"><img src="/img/corazon.svg"></div>
  </div>
  <div class="producto">
    <img src="/img/mochila.jpg" alt="imagen de mochila" loading="lazy">
    <b>Mochila 20 L</b>
    <img src="/img/estrella.svg"> 4,5
    <button class="fav"><img src="/img/corazon.svg"></button>
  </div>
</section>
`,
    solution: `<section aria-labelledby="titulo-galeria">
  <h2 id="titulo-galeria">Novedades</h2>
  <article class="producto">
    <img src="/img/zapatilla-azul.jpg" alt="Zapatilla de trail azul con suela de tacos" width="600" height="600" fetchpriority="high">
    <h3>Trail Pro</h3>
    <p><img src="/img/estrella.svg" alt="" width="16" height="16"> 4,8 de 5</p>
    <button type="button" class="fav" aria-label="Añadir Trail Pro a favoritos">
      <img src="/img/corazon.svg" alt="" width="20" height="20">
    </button>
  </article>
  <article class="producto">
    <img src="/img/mochila.jpg" alt="Mochila gris de 20 litros con bolsillos laterales" width="600" height="600" loading="lazy">
    <h3>Mochila 20 L</h3>
    <p><img src="/img/estrella.svg" alt="" width="16" height="16"> 4,5 de 5</p>
    <button type="button" class="fav" aria-label="Añadir Mochila 20 L a favoritos">
      <img src="/img/corazon.svg" alt="" width="20" height="20">
    </button>
  </article>
</section>
`,
    checks: [
      {
        name: "todas las imágenes tienen alt",
        test: (ctx) => {
          const imgs = todos(ctx, "img");
          if (imgs.length === 0) return "No encontré imágenes en la galería.";
          const sin = imgs.find((i) => !i.hasAttribute("alt"));
          return sin ? `La imagen ${attr(sin, "src") ?? ""} no tiene atributo alt.` : true;
        },
      },
      {
        name: "sección con nombre accesible",
        test: (ctx) => {
          const s = uno(ctx, "section");
          const id = (attr(s, "aria-labelledby") ?? "").trim();
          if (!id) return "Añade aria-labelledby a la section apuntando al id de su h2.";
          const h = uno(ctx, `[id="${id.replace(/"/g, "")}"]`);
          if (!h) return `No existe ningún elemento con id="${id}".`;
          return (tag(h) === "h2" && texto(h).length > 0) || "aria-labelledby debe apuntar a un h2 con texto.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "productos como article con h3",
        test: (ctx) => {
          const arts = todos(ctx, "article");
          if (arts.length < 2) return "Cada producto debe ser un article.";
          return arts.every((a) => texto(a.querySelector("h3")).length > 0) || "Cada article necesita un h3 con el nombre del producto.";
        },
      },
      {
        name: "alt descriptivo en productos y vacío en decorativas",
        test: (ctx) => {
          for (const i of todos(ctx, "img")) {
            const src = attr(i, "src") ?? "";
            const alt = (attr(i, "alt") ?? "").trim();
            const decorativa = /estrella|corazon/i.test(src);
            if (decorativa) {
              if (alt !== "") return `La imagen decorativa ${src} debe tener alt="" (el botón ya tiene nombre propio).`;
            } else {
              if (alt.length < 8) return `El alt de ${src} debe describir el producto.`;
              if (/^(imagen|foto|image|picture)\b/i.test(alt) || /\.(jpe?g|png|svg|webp|avif)$/i.test(alt)) return `El alt de ${src} no debe empezar por "imagen"/"foto" ni ser un nombre de archivo.`;
            }
          }
          return true;
        },
      },
      {
        name: "dimensiones reservadas",
        test: (ctx) => {
          const sin = todos(ctx, "img").find((i) => !/^\d+$/.test(attr(i, "width") ?? "") || !/^\d+$/.test(attr(i, "height") ?? ""));
          return sin ? `Añade width y height numéricos a ${attr(sin, "src") ?? "la imagen"} para evitar saltos de layout.` : true;
        },
      },
      {
        name: "lazy loading correcto",
        test: (ctx) => {
          const prods = todos(ctx, "img").filter((i) => !/estrella|corazon/i.test(attr(i, "src") ?? ""));
          if (prods.length < 2) return "Mantén las imágenes de los dos productos.";
          if ((attr(prods[0], "loading") ?? "").toLowerCase() === "lazy") return "La primera imagen de producto es la candidata a LCP: quítale loading=\"lazy\".";
          return prods.slice(1).every((i) => (attr(i, "loading") ?? "").toLowerCase() === "lazy") || "Las imágenes de producto después de la primera deben usar loading=\"lazy\".";
        },
      },
      {
        name: "botones de icono con nombre",
        test: (ctx) => {
          if (todos(ctx, "[onclick]").length > 0) return "Sustituye los div con onclick por button.";
          const favs = todos(ctx, "button");
          if (favs.length < 2) return "Cada producto necesita un button de favorito.";
          for (const b of favs) {
            if ((attr(b, "type") ?? "").toLowerCase() !== "button") return "Los botones de favorito necesitan type=\"button\".";
            if (!(attr(b, "aria-label") ?? "").trim() && !texto(b)) return "Los botones que solo tienen un icono necesitan aria-label.";
          }
          return true;
        },
      },
    ],
  },

  // ─────────────────────────── 4. Layout con Flexbox y Grid ───────────────────────────
  {
    id: "html-css-layout-flexbox-y-grid",
    skillId: "html-css",
    kind: "config",
    language: "css",
    title: "Layout responsive con Flexbox y Grid",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Escribe la hoja de estilos de una página de catálogo. El HTML ya existe: una `.barra` de navegación, una `.galeria` de tarjetas y un `.layout` con contenido principal y barra lateral.",
      },
      { type: "h2", text: "Requisitos" },
      {
        type: "list",
        items: [
          "Un reset que aplique `box-sizing: border-box` a todos los elementos (selector `*` o `*, *::before, *::after`).",
          "`.barra` usa Flexbox con `align-items` y `gap`, y su contenido se reparte con `justify-content`.",
          "`.galeria` usa Grid con `repeat(auto-fit, minmax(...))` o `repeat(auto-fill, minmax(...))` y `gap`, sin media queries.",
          "`.layout` es de una columna en móvil y pasa a dos columnas con Grid dentro de una media query de **ancho mínimo** expresada en `rem` o `em` (mobile first).",
          "No uses `float` ni anchos fijos en píxeles (`width: NNNpx`) en esas tres clases.",
        ],
      },
      {
        type: "code",
        lang: "css",
        code: `/* Ejemplo de media query mobile first */
@media (min-width: 48rem) { ... }
/* o con sintaxis de rango */
@media (width >= 48rem) { ... }`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "`minmax(min(100%, 16rem), 1fr)` evita que la tarjeta desborde en pantallas más estrechas que 16rem.",
      },
    ],
    hints: [
      "Para `.layout`: fuera de la media query basta `display: grid; gap: ...`; dentro, añade `grid-template-columns: 1fr 18rem`.",
      "Recuerda que los chequeos buscan las propiedades dentro de la regla de cada clase.",
    ],
    starterCode: `.barra {
  float: left;
}

.galeria .tarjeta {
  float: left;
  width: 300px;
}

.layout {
  width: 960px;
}
`,
    solution: `*,
*::before,
*::after {
  box-sizing: border-box;
}

.barra {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1rem;
}

.galeria {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1.5rem;
}

.layout {
  display: grid;
  gap: 2rem;
  inline-size: min(100% - 2rem, 72rem);
  margin-inline: auto;
}

@media (min-width: 48rem) {
  .layout {
    grid-template-columns: minmax(0, 1fr) 18rem;
  }
}
`,
    checks: [
      {
        name: "box-sizing global",
        test: ({ raw }) =>
          cuerpos(raw, /^\*(\s*,|$)|^\*$/).some((b) => /box-sizing\s*:\s*border-box/i.test(b)) ||
          cuerpos(raw, /^\*/).some((b) => /box-sizing\s*:\s*border-box/i.test(b)) ||
          "Aplica box-sizing: border-box a todos los elementos con el selector *.",
      },
      {
        name: "barra con Flexbox",
        test: ({ raw }) => {
          const b = cuerpos(raw, /^\.barra$/).join(";");
          if (!/display\s*:\s*(inline-)?flex\b/i.test(b)) return "Usa display: flex en .barra.";
          if (!/align-items\s*:/i.test(b)) return "Alinea los ítems de .barra con align-items.";
          if (!/justify-content\s*:/i.test(b)) return "Reparte el contenido de .barra con justify-content.";
          return /(^|[;\s])gap\s*:/i.test(b) || "Separa los ítems de .barra con gap en lugar de márgenes.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "galería con Grid intrínseco",
        test: ({ raw }) => {
          const g = cuerpos(raw, /^\.galeria$/).join(";");
          if (!/display\s*:\s*grid\b/i.test(g)) return "Usa display: grid en .galeria.";
          if (!/grid-template-columns\s*:\s*repeat\(\s*auto-(fit|fill)\s*,\s*minmax\(/i.test(g)) return "Define las columnas de .galeria con repeat(auto-fit, minmax(...)).";
          return /(^|[;\s])gap\s*:/i.test(g) || "Añade gap a .galeria.";
        },
      },
      {
        name: "layout mobile first con media query en rem/em",
        test: ({ raw }) => {
          const base = cuerpos(raw, /^\.layout$/);
          if (!base.some((b) => /display\s*:\s*grid\b/i.test(b))) return "Usa display: grid en .layout.";
          const medias = bloquesAt(raw, "media", /(min-width\s*:\s*[\d.]+(rem|em)\b|width\s*>=?\s*[\d.]+(rem|em)\b)/i);
          if (medias.length === 0) return "Añade una media query de ancho mínimo en rem o em, por ejemplo @media (min-width: 48rem).";
          const ok = medias.some((m) => cuerpos(m, /^\.layout$/).some((b) => /grid-template-columns\s*:/i.test(b)));
          return ok || "Dentro de la media query, define grid-template-columns de .layout con dos columnas.";
        },
      },
      {
        name: "sin media queries de ancho máximo para el layout",
        test: ({ raw }) => {
          const max = bloquesAt(raw, "media", /max-width|width\s*<=?/i);
          return max.every((m) => cuerpos(m, /^\.layout$/).length === 0) || "Escribe el layout mobile first: usa min-width, no max-width.";
        },
      },
      {
        name: "sin floats ni anchos fijos en px",
        test: ({ raw }) => {
          const reglas = [...cuerpos(raw, /\.barra\b/), ...cuerpos(raw, /\.galeria\b/), ...cuerpos(raw, /\.layout\b/)];
          if (reglas.some((b) => /(^|[;\s])float\s*:/i.test(b))) return "Elimina los float: Flexbox y Grid los sustituyen.";
          return reglas.every((b) => !/(^|[;\s])width\s*:\s*\d+px/i.test(b)) || "Evita anchos fijos en px; deja que Grid y Flexbox repartan el espacio.";
        },
      },
    ],
  },

  // ─────────────────────────── 5. Tokens, temas, foco y movimiento ───────────────────────────
  {
    id: "html-css-tokens-tema-y-movimiento",
    skillId: "html-css",
    kind: "config",
    language: "css",
    title: "Sistema de diseño: tokens, modo oscuro, foco y movimiento reducido",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Vas a crear la base de estilos de un sistema de diseño. El código inicial repite colores \"mágicos\", elimina el foco y anima sin control. Reescríbelo cumpliendo estos requisitos:",
      },
      {
        type: "list",
        items: [
          "En `:root` define al menos **tres** custom properties de color: `--color-fondo`, `--color-texto` y `--color-accion`.",
          "Un tema oscuro que redefina `--color-fondo` y `--color-texto`, ya sea en `@media (prefers-color-scheme: dark)` o en un selector `[data-tema=\"oscuro\"]`.",
          "`body` y `.boton` usan esos colores mediante `var(...)`, sin colores literales (hex, `rgb()`, `hsl()`, `oklch()` ni nombres como `red`) en sus reglas.",
          "El foco es visible: existe una regla `:focus-visible` con `outline` de grosor mayor que cero, y ninguna regla deja `outline: none` u `outline: 0` sin más.",
          "La transición de `.boton` anima propiedades concretas (`transform`, `translate`, `scale`, `opacity` o `background-color`), nunca `all`.",
          "Respeta el movimiento reducido: añade el movimiento con `@media (prefers-reduced-motion: no-preference)` o desactívalo dentro de `@media (prefers-reduced-motion: reduce)`.",
          "`.tarjeta` es contenedor (`container-type: inline-size`) y hay una regla `@container` que cambie el layout de sus descendientes.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "`outline: none` sin alternativa deja a quien navega con teclado sin saber dónde está. Si no te gusta el anillo al hacer clic, usa `:focus-visible` en lugar de eliminarlo.",
      },
    ],
    hints: [
      "Patrón para colores: `:root { --color-accion: oklch(52% 0.18 255); }` y luego `background: var(--color-accion);`.",
      "Para la container query: `.tarjeta { container-type: inline-size; }` y `@container (min-width: 30rem) { .tarjeta__cuerpo { display: grid; ... } }`.",
    ],
    starterCode: `body {
  background: #ffffff;
  color: #222222;
}

.boton {
  background: #1a73e8;
  color: white;
  transition: all 0.4s;
}

.boton:hover {
  transform: translateY(-2px);
}

*:focus {
  outline: none;
}

.tarjeta {
  padding: 1rem;
}
`,
    solution: `:root {
  --color-fondo: oklch(98% 0 0);
  --color-texto: oklch(22% 0 0);
  --color-accion: oklch(52% 0.18 255);
  --color-sobre-accion: oklch(100% 0 0);
  --color-foco: oklch(60% 0.2 255);
  --radio: 0.5rem;
  color-scheme: light dark;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-fondo: oklch(18% 0 0);
    --color-texto: oklch(94% 0 0);
  }
}

body {
  background: var(--color-fondo);
  color: var(--color-texto);
}

.boton {
  background: var(--color-accion);
  color: var(--color-sobre-accion);
  border-radius: var(--radio);
}

:focus-visible {
  outline: 3px solid var(--color-foco);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: no-preference) {
  .boton {
    transition: transform 150ms ease-out, background-color 200ms ease-out;
  }
  .boton:hover {
    transform: translateY(-2px);
  }
}

.tarjeta {
  container-type: inline-size;
  padding: 1rem;
}

@container (min-width: 30rem) {
  .tarjeta__cuerpo {
    display: grid;
    grid-template-columns: 8rem 1fr;
    gap: 1rem;
  }
}
`,
    checks: [
      {
        name: "tokens de color en :root",
        test: ({ raw }) => {
          const r = cuerpos(raw, /^:root$/).join(";");
          for (const v of ["--color-fondo", "--color-texto", "--color-accion"]) {
            if (!new RegExp(`${v}\\s*:`, "i").test(r)) return `Define ${v} en :root.`;
          }
          return true;
        },
      },
      {
        name: "foco visible",
        test: ({ raw }) => {
          const fv = cuerpos(raw, /:focus-visible/);
          if (!fv.some((b) => /outline\s*:\s*(?!none|0\b)[^;]*\d*\.?\d+(px|rem|em)/i.test(b) || /outline-width\s*:\s*[\d.]+(px|rem|em)/i.test(b)))
            return "Añade una regla :focus-visible con un outline visible, por ejemplo outline: 3px solid var(--color-foco).";
          const quitan = cuerpos(raw, /:focus/).some((b) => /outline\s*:\s*(none|0)\s*(;|$|!)/i.test(b));
          return !quitan || "No elimines el outline del foco con outline: none u outline: 0.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "tema oscuro redefine los tokens",
        test: ({ raw }) => {
          const oscuroMedia = bloquesAt(raw, "media", /prefers-color-scheme\s*:\s*dark/i).join(" ");
          const oscuroAttr = cuerpos(raw, /\[data-tema=["']?oscuro["']?\]/).join(";");
          const t = oscuroMedia + " " + oscuroAttr;
          return (/--color-fondo\s*:/i.test(t) && /--color-texto\s*:/i.test(t)) || "Redefine --color-fondo y --color-texto en prefers-color-scheme: dark o en [data-tema=\"oscuro\"].";
        },
      },
      {
        name: "componentes usan tokens, no colores literales",
        test: ({ raw }) => {
          const literal = /#[0-9a-f]{3,8}\b|\b(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch)\(|:\s*(white|black|red|blue|green|gray|grey)\b/i;
          for (const [nombre, re] of [["body", /^body$/], [".boton", /^\.boton$/]] as const) {
            const reglas = cuerpos(raw, re);
            if (reglas.length === 0) return `Falta una regla para ${nombre}.`;
            const decl = reglas.join(";").split(";").filter((d) => /(^|\s)(color|background(-color)?)\s*:/i.test(d));
            if (!decl.some((d) => /var\(\s*--/i.test(d))) return `${nombre} debe usar los tokens con var(--...).`;
            if (decl.some((d) => literal.test(d.replace(/var\([^)]*\)/g, "")))) return `${nombre} contiene colores literales: sustitúyelos por var(--...).`;
          }
          return true;
        },
      },
      {
        name: "transiciones con propiedades concretas",
        test: ({ raw }) => {
          const todas = css(raw).match(/transition(-property)?\s*:[^;}]*/gi) ?? [];
          if (todas.length === 0) return "Añade una transición a .boton.";
          if (todas.some((t) => /:\s*all\b|,\s*all\b/i.test(t))) return "No uses transition: all; indica las propiedades concretas.";
          return todas.some((t) => /\b(transform|translate|scale|opacity|background-color)\b/i.test(t)) || "Anima transform, opacity o background-color.";
        },
      },
      {
        name: "respeta prefers-reduced-motion",
        test: ({ raw }) => {
          const conMovimiento = bloquesAt(raw, "media", /prefers-reduced-motion\s*:\s*no-preference/i).some((b) => /transition|animation/i.test(b));
          const reduce = bloquesAt(raw, "media", /prefers-reduced-motion\s*:\s*reduce/i).some((b) => /transition|animation/i.test(b));
          return conMovimiento || reduce || "Usa @media (prefers-reduced-motion: no-preference) para añadir el movimiento (o reduce para quitarlo).";
        },
      },
      {
        name: "container query en la tarjeta",
        test: ({ raw }) => {
          const t = cuerpos(raw, /^\.tarjeta$/).join(";");
          if (!/container-type\s*:\s*(inline-size|size)\b/i.test(t) && !/container\s*:[^;]*\/\s*(inline-size|size)/i.test(t))
            return "Declara .tarjeta como contenedor con container-type: inline-size.";
          const bloques = bloquesAt(raw, "container", /\(/);
          return bloques.some((b) => /\{[^}]*(display|grid-template|flex-direction)/i.test(b)) || "Añade una regla @container que cambie el layout (display, grid-template-columns o flex-direction) de un descendiente.";
        },
      },
    ],
  },
];

export default exercises;
