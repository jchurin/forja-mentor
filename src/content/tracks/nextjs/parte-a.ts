import type { Lesson } from "../../types";

/** Next.js (formato guiado): lecciones 1–8. Plan: docs/curriculum/nextjs.md */
const lessons: Lesson[] = [
  // ───────────── Primeros pasos ─────────────
  {
    slug: "nextjs-que-es-nextjs",
    title: "Qué es Next.js y qué problema resuelve",
    summary: "Entiende qué le falta a una app hecha solo con React, qué agrega Next.js y por qué tantas empresas lo eligen para sus sitios y apps.",
    skillId: "nextjs",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar qué le agrega Next.js a React y reconocer cuándo conviene usarlo en un proyecto.",
    blocks: [
      {
        type: "p",
        text: "Imagina que armaste con React la tienda online de una panadería. En tu computadora se ve bien. Pero cuando la publicas, Google casi no muestra tus productos, la primera carga en un celular lento tarda varios segundos y todavía no tienes dónde guardar los pedidos ni las contraseñas de la base de datos.",
      },
      {
        type: "p",
        text: "React es una librería para construir interfaces: botones, listas, formularios. A propósito no decide cómo se organizan las páginas, cómo se cargan los datos ni dónde corre el código. Esas decisiones las tienes que tomar tú, juntando varias herramientas.",
      },
      {
        type: "term",
        term: "Framework",
        definition: "un conjunto de herramientas y reglas que ya resuelve las decisiones comunes de un tipo de proyecto, para que te concentres en lo propio de tu app.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "React es como un buen juego de herramientas de carpintería. Next.js es el taller completo: las herramientas, el banco de trabajo, la instalación eléctrica y un plano de dónde va cada cosa. Puedes construir sin taller, pero tardas más en preparar todo antes de empezar.",
      },
      { type: "h2", text: "Lo que agrega Next.js" },
      {
        type: "p",
        text: "Next.js es un framework construido sobre React. Lo más importante que suma es que tu código puede correr **en el servidor**, no solo en el navegador del usuario. Eso cambia varias cosas a la vez:",
      },
      {
        type: "term",
        term: "Renderizar en el servidor",
        definition: "armar el HTML de la página en una computadora del proyecto antes de mandarlo al navegador, en lugar de que el navegador lo arme con JavaScript.",
      },
      {
        type: "list",
        items: [
          "**Páginas que llegan listas:** el navegador recibe HTML con el contenido, así que se ve rápido y los buscadores lo leen.",
          "**Rutas con carpetas:** cada carpeta de tu proyecto se convierte en una dirección como `/productos`.",
          "**Datos y secretos en el servidor:** puedes consultar la base de datos sin exponer la contraseña.",
          "**Optimización incluida:** imágenes, fuentes y código se ajustan solos para cargar menos.",
        ],
      },
      {
        type: "compare",
        caption: "La misma tienda hecha solo con React o con Next.js",
        columns: ["Solo React", "Next.js"],
        rows: [
          { label: "Primera carga", values: ["Llega una página vacía y el navegador la arma", "Llega el HTML con los productos"] },
          { label: "Buscadores", values: ["Pueden ver poco contenido", "Ven el contenido completo"] },
          { label: "Base de datos", values: ["Necesitas un backend aparte", "Puedes consultarla desde el mismo proyecto"] },
          { label: "Rutas", values: ["Instalas y configuras una librería", "Vienen incluidas: carpetas = rutas"] },
        ],
      },
      {
        type: "check",
        question: "La panadería quiere que sus productos aparezcan bien en Google. ¿Qué característica de Next.js ayuda más?",
        options: [
          "Que usa TypeScript por defecto, y así Google entiende mejor el código.",
          "Que el servidor envía el HTML con el contenido ya armado.",
          "Que tiene un sistema de rutas basado en carpetas.",
        ],
        answer: 1,
        explanation: "Los buscadores leen el HTML que reciben. Si el contenido ya viene armado desde el servidor, lo ven completo. TypeScript y las rutas son útiles, pero no cambian lo que el buscador ve.",
      },
      { type: "h2", text: "Cuándo conviene (y cuándo no)" },
      {
        type: "p",
        text: "Next.js brilla en sitios donde importa la primera carga y el contenido público: tiendas, blogs, portales de noticias, paneles de clientes, plataformas como la que estás usando. También sirve para apps con login, porque puede tener su propia lógica de servidor.",
      },
      {
        type: "p",
        text: "No siempre es la mejor opción. Si haces una herramienta interna detrás de un login, sin necesidad de buscadores y con un backend que ya existe, React con un empaquetador simple puede bastar. Next.js agrega conceptos nuevos que vas a tener que entender.",
      },
      {
        type: "try",
        prompt: "Piensa en tres apps que uses: por ejemplo, una app de delivery, el home banking y un blog de recetas. ¿En cuál ganaría más usar Next.js y por qué?",
        answer: "El blog de recetas es el caso más claro: contenido público que debe cargar rápido y aparecer en buscadores. La app de delivery también gana por la primera carga y el SEO de los restaurantes. El home banking vive detrás de un login: Next.js sirve, pero su ventaja de SEO no aplica.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Next.js lo mantiene la empresa Vercel, pero es de código abierto y puedes publicarlo donde quieras: en Vercel, en otra plataforma o en tu propio servidor. Lo vas a ver en la última lección.",
      },
      {
        type: "check",
        question: "Un compañero dice: «Con Next.js ya no necesito saber React». ¿Qué le respondes?",
        options: [
          "Tiene razón: Next.js reemplaza a React con su propio sistema de componentes y plantillas.",
          "No: Next.js se construye sobre React y tus páginas siguen siendo componentes de React.",
          "Depende: solo hace falta saber React si el proyecto también usa TypeScript.",
        ],
        answer: 1,
        explanation: "Next.js no reemplaza a React: lo organiza y le suma el servidor. Cada página que escribas será un componente de React, con JSX, props y estado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué problema resuelve. En la próxima lección vas a crear tu primer proyecto, mirar qué archivos trae y levantarlo en tu computadora.",
      },
    ],
    keyTakeaways: [
      "React construye interfaces; Next.js es un framework que le suma rutas, servidor y optimizaciones.",
      "Su gran cambio: parte de tu código corre en el servidor y el HTML llega armado.",
      "Conviene sobre todo en sitios públicos donde importan la primera carga y los buscadores.",
      "Tus páginas siguen siendo componentes de React.",
    ],
  },
  {
    slug: "nextjs-tu-primer-proyecto",
    title: "Tu primer proyecto con Next.js",
    summary: "Crea un proyecto con create-next-app, reconoce los archivos que trae y aprende la diferencia entre next dev, next build y next start.",
    skillId: "nextjs",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "crear un proyecto de Next.js, reconocer sus archivos principales y usar los comandos de desarrollo y producción.",
    blocks: [
      {
        type: "p",
        text: "Vas a empezar el sitio de la panadería. Podrías configurar a mano React, TypeScript, los estilos y el servidor, pero llevaría horas. Next.js trae un asistente que arma todo en un minuto con una configuración recomendada.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Necesitas Node.js 20.9 o superior
npx create-next-app@latest panaderia --yes
cd panaderia
npm run dev     # abre http://localhost:3000`,
        caption: "Con --yes acepta la configuración recomendada sin hacer preguntas.",
      },
      {
        type: "p",
        text: "La opción `--yes` elige los valores recomendados: TypeScript, Tailwind CSS para estilos, ESLint para revisar el código, el **App Router** y **Turbopack**. Si quitas `--yes`, el asistente te pregunta cada opción.",
      },
      {
        type: "term",
        term: "App Router",
        definition: "la forma actual de organizar una app de Next.js: las páginas viven en la carpeta `app/`. Reemplaza al Pages Router (`pages/`), que ves en proyectos viejos.",
      },
      {
        type: "term",
        term: "Turbopack",
        definition: "la herramienta que junta y optimiza tu código para el navegador (un empaquetador). Viene incluida y no tienes que configurarla.",
      },
      { type: "h2", text: "Qué archivos trae" },
      {
        type: "code",
        lang: "text",
        code: `panaderia/
├─ app/
│  ├─ layout.tsx     ← el marco de todas las páginas (html y body)
│  ├─ page.tsx       ← la página de inicio: "/"
│  └─ globals.css    ← estilos globales
├─ public/           ← imágenes y archivos que se sirven tal cual
├─ next.config.ts    ← configuración de Next.js
├─ AGENTS.md         ← notas para asistentes de IA que editen el código
└─ package.json      ← dependencias y comandos`,
      },
      {
        type: "p",
        text: "Para cambiar la página de inicio, editas `app/page.tsx`. Es un componente de React común: devuelve JSX. Guarda el archivo y el navegador se actualiza solo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El proyecto es como una casa recién entregada: `layout.tsx` son las paredes y el techo, `page.tsx` es el living que ves al entrar y `next.config.ts` es el tablero eléctrico. Casi todo el trabajo lo harás amueblando habitaciones nuevas dentro de `app/`.",
      },
      {
        type: "check",
        question: "Quieres que la portada diga «Pan casero todos los días». ¿Qué archivo editas?",
        options: ["`next.config.ts`", "`app/page.tsx`", "`public/index.html`"],
        answer: 1,
        explanation: "La página de inicio es `app/page.tsx`. `next.config.ts` configura el framework, no el contenido, y en el App Router no existe un `index.html` que edites a mano.",
      },
      { type: "h2", text: "Desarrollo y producción no son lo mismo" },
      {
        type: "p",
        text: "Hay tres comandos que vas a usar siempre. Cada uno hace un trabajo distinto:",
      },
      {
        type: "diagram",
        caption: "En desarrollo usas next dev. Para publicar, primero compilas con next build y después sirves esa compilación con next start.",
        layout: "flow",
        nodes: [
          { label: "npm run dev", sub: "mientras programas" },
          { label: "npm run build", sub: "compila y optimiza", highlight: true },
          { label: "npm run start", sub: "sirve lo compilado" },
        ],
      },
      {
        type: "p",
        text: "`next dev` prioriza la comodidad: recompila al guardar y muestra errores detallados. `next build` prepara la versión final: optimiza el código y decide qué páginas pueden quedar listas de antemano. `next start` sirve esa versión, como en producción.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: probar todo solo con `npm run dev` y sorprenderse en producción. La caché y el prerenderizado se comportan distinto en desarrollo. Antes de publicar, corre `npm run build && npm run start` y prueba la app así.",
      },
      { type: "h2", text: "La configuración: next.config.ts" },
      {
        type: "code",
        lang: "ts",
        code: `// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // permite mostrar imágenes de este dominio con next/image
  images: { remotePatterns: [new URL("https://cdn.panaderia.com/**")] },
};

export default nextConfig;`,
      },
      {
        type: "p",
        text: "Aquí se activan opciones del framework: dominios de imágenes, redirecciones, cabeceras. Mantenlo corto: cada opción es algo que tu equipo debe entender al actualizar de versión. El proyecto también configura el atajo `@/` para importar sin escribir `../../..`.",
      },
      {
        type: "check",
        question: "Tu app funciona perfecto con `npm run dev`, pero mañana la publicas. ¿Qué haces antes?",
        options: [
          "Nada: si anda bien con `npm run dev`, va a andar igual en producción.",
          "Corro `npm run build` y luego `npm run start` para probar la versión compilada.",
          "Subo la carpeta `app/` tal cual al servidor y abro `page.tsx` desde el navegador.",
        ],
        answer: 1,
        explanation: "La versión de producción se genera con `next build` y puede comportarse distinto (caché, páginas prerenderizadas). Probarla con `next start` te muestra los problemas antes que a tus usuarios.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tienes la portada. Ahora la panadería necesita más páginas: productos, contacto, quiénes somos. En la próxima lección vas a ver cómo una carpeta se convierte en una página.",
      },
    ],
    keyTakeaways: [
      "`npx create-next-app@latest` crea un proyecto con TypeScript, Tailwind, ESLint, App Router y Turbopack.",
      "Las páginas viven en `app/`; la portada es `app/page.tsx`.",
      "`next dev` es para programar; `next build` + `next start` es la versión de producción.",
      "Prueba siempre la versión compilada antes de publicar.",
    ],
  },
  {
    slug: "nextjs-carpetas-son-rutas",
    title: "Carpetas que se vuelven páginas",
    summary: "Crea páginas con carpetas y page.tsx, guarda archivos privados junto a cada ruta y navega entre páginas con el componente Link.",
    skillId: "nextjs",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "crear páginas nuevas con carpetas y `page.tsx`, y enlazarlas con `Link` para navegar sin recargar.",
    blocks: [
      {
        type: "p",
        text: "La panadería quiere una página de productos en `/productos` y una de contacto en `/contacto`. En muchas herramientas tendrías que escribir una tabla que diga «esta dirección muestra este componente». En Next.js alcanza con crear carpetas.",
      },
      {
        type: "term",
        term: "Ruta",
        definition: "una dirección de tu sitio, como `/productos` o `/contacto`, y lo que se muestra al visitarla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio: cada carpeta es un pasillo y `page.tsx` es la puerta de una oficina abierta al público. Un pasillo sin puerta existe, pero nadie puede entrar desde la calle.",
      },
      { type: "h2", text: "Una carpeta, un segmento de la URL" },
      {
        type: "code",
        lang: "text",
        code: `app/
├─ page.tsx                 → "/"
├─ productos/
│  ├─ page.tsx              → "/productos"
│  ├─ tarjeta-producto.tsx  → no es una ruta: solo un componente
│  └─ integrales/
│     └─ page.tsx           → "/productos/integrales"
├─ contacto/
│  └─ page.tsx              → "/contacto"
└─ _componentes/            → carpeta privada: nunca es ruta`,
      },
      {
        type: "p",
        text: "Cada carpeta dentro de `app/` agrega un tramo a la dirección. Pero la carpeta solo se vuelve visitable cuando tiene un archivo `page.tsx`. Por eso puedes guardar componentes, utilidades y tests junto a la página que los usa sin publicarlos por accidente.",
      },
      {
        type: "term",
        term: "Segmento",
        definition: "cada tramo de una URL entre barras. En `/productos/integrales` hay dos segmentos: `productos` e `integrales`.",
      },
      {
        type: "p",
        text: "Si una carpeta empieza con guion bajo, como `_componentes`, Next.js la ignora por completo para las rutas. Es útil para código compartido que no quieres que nadie confunda con una página.",
      },
      {
        type: "check",
        question: "Creas `app/nosotros/equipo.tsx`, sin ningún `page.tsx` en esa carpeta. ¿Qué pasa al visitar `/nosotros`?",
        options: [
          "Se muestra el componente de `equipo.tsx`.",
          "Responde 404: la carpeta no tiene `page.tsx`.",
          "Next.js crea la página `/nosotros/equipo` automáticamente.",
        ],
        answer: 1,
        explanation: "Solo `page.tsx` hace pública una carpeta. Los demás archivos son código interno, aunque estén dentro de `app/`. Para mostrar el equipo, crea `app/nosotros/page.tsx` y usa allí el componente.",
      },
      { type: "h2", text: "Una página es un componente" },
      {
        type: "code",
        lang: "tsx",
        code: `// app/contacto/page.tsx
export default function Contacto() {
  return (
    <main>
      <h1>Contacto</h1>
      <p>Escríbenos por WhatsApp o pásate por el local.</p>
    </main>
  );
}`,
      },
      {
        type: "p",
        text: "El archivo exporta **por defecto** (`export default`) un componente. Next.js lo busca con ese nombre de archivo y lo muestra en la dirección que le corresponde. No hace falta registrar nada más.",
      },
      { type: "h2", text: "Navegar con Link" },
      {
        type: "p",
        text: "Para enlazar páginas propias no uses una etiqueta `a` común: recargaría todo el sitio. Usa el componente `Link`, que cambia solo la parte de la pantalla que cambia, como en una app.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `import Link from "next/link";

export function Menu() {
  return (
    <nav>
      <Link href="/">Inicio</Link>
      <Link href="/productos">Productos</Link>
      <Link href="/contacto">Contacto</Link>
    </nav>
  );
}`,
      },
      {
        type: "term",
        term: "Precarga (prefetch)",
        definition: "descargar por adelantado lo necesario para una página antes de que el usuario haga clic, para que al hacerlo aparezca al instante.",
      },
      {
        type: "p",
        text: "En producción, `Link` precarga las páginas de los enlaces que están a la vista. Cuando el usuario toca «Productos», gran parte del trabajo ya está hecho. Para enlaces a otros sitios, una etiqueta `a` normal está bien.",
      },
      {
        type: "check",
        question: "En el menú de la panadería, ¿qué conviene usar para el enlace a `/productos` y para el enlace al Instagram del local?",
        options: [
          "`Link` para los dos, así ambos enlaces navegan sin recargar la página.",
          "`Link` para `/productos` y una etiqueta `a` común para Instagram.",
          "Una etiqueta `a` común para los dos, para que siempre recargue.",
        ],
        answer: 1,
        explanation: "`Link` sirve para páginas de tu propio sitio: navega sin recargar y precarga. Instagram es otro sitio, así que un `a` común es lo correcto.",
      },
      {
        type: "try",
        prompt: "Dibuja en papel las carpetas para estas direcciones: `/`, `/productos`, `/productos/tortas` y `/blog`. ¿Dónde pondrías un componente `Precio` que usan solo las páginas de productos?",
        answer: "`app/page.tsx`, `app/productos/page.tsx`, `app/productos/tortas/page.tsx` y `app/blog/page.tsx`. El componente `Precio` puede ir en `app/productos/precio.tsx`: está junto a quien lo usa y, como no se llama `page.tsx`, no se vuelve una ruta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Todas tus páginas necesitan el mismo menú y el mismo pie. Copiarlos en cada una sería un error. En la próxima lección vas a usar layouts para escribirlos una sola vez.",
      },
    ],
    keyTakeaways: [
      "Cada carpeta de `app/` es un segmento de la URL; solo `page.tsx` la hace visitable.",
      "Puedes guardar componentes junto a su página sin publicarlos; `_carpeta` nunca es ruta.",
      "Una página es un componente exportado por defecto.",
      "`Link` navega sin recargar y precarga las páginas visibles.",
    ],
  },
  {
    slug: "nextjs-layouts-y-grupos-de-rutas",
    title: "Layouts y grupos de rutas",
    summary: "Comparte menú y pie entre páginas con layouts anidados, separa el sitio público del panel con grupos de rutas y conoce template.tsx.",
    skillId: "nextjs",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "compartir partes de la pantalla con layouts anidados y separar secciones del sitio con grupos de rutas.",
    blocks: [
      {
        type: "p",
        text: "El sitio de la panadería tiene un menú arriba y un pie con la dirección del local en todas las páginas. Además, el dueño quiere un panel privado para ver pedidos, con una barra lateral distinta. Necesitas «marcos» que envuelvan a varias páginas.",
      },
      {
        type: "term",
        term: "Layout",
        definition: "un componente que envuelve a todas las páginas de una carpeta y sus subcarpetas. Recibe la página actual como `children` y se mantiene al navegar entre ellas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un layout es como el marco de un cuadro: cambias la foto de adentro y el marco sigue colgado en la pared. Al pasar de `/panel/pedidos` a `/panel/clientes`, la barra lateral no se vuelve a armar: solo cambia el contenido.",
      },
      { type: "h2", text: "El layout raíz y los anidados" },
      {
        type: "code",
        lang: "tsx",
        code: `// app/layout.tsx: envuelve TODA la app
import { Menu } from "./_componentes/menu";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Menu />
        {children}
        <footer>Av. Siempre Viva 742</footer>
      </body>
    </html>
  );
}`,
      },
      {
        type: "p",
        text: "El layout de la raíz es obligatorio y es el único que escribe las etiquetas `html` y `body`. Si creas otro `layout.tsx` dentro de `app/panel/`, se mete **dentro** del raíz: las páginas del panel tienen el menú general y, además, la barra lateral.",
      },
      {
        type: "diagram",
        caption: "Los layouts se anidan como cajas: la página del panel queda dentro del layout del panel, que queda dentro del layout raíz.",
        layout: "nested",
        root: {
          label: "app/layout.tsx",
          sub: "html, body, menú y pie",
          children: [
            {
              label: "app/panel/layout.tsx",
              sub: "barra lateral del panel",
              children: [{ label: "app/panel/pedidos/page.tsx", highlight: true }],
            },
          ],
        },
      },
      {
        type: "check",
        question: "El usuario abre un menú desplegable de la barra lateral del panel y navega de `/panel/pedidos` a `/panel/clientes`. ¿Qué pasa con el menú?",
        options: [
          "Se cierra, porque al navegar toda la página, layout incluido, se vuelve a montar.",
          "Sigue abierto, porque el layout del panel se conserva al navegar entre sus páginas.",
          "Desaparece, porque cada página de `/panel` dibuja su propia barra lateral desde cero.",
        ],
        answer: 1,
        explanation: "El layout no se vuelve a montar al navegar entre páginas de su carpeta, así que conserva su estado. Solo cambia la parte que viene en `children`.",
      },
      { type: "h2", text: "Grupos de rutas: organizar sin cambiar la URL" },
      {
        type: "p",
        text: "El sitio público y el panel necesitan marcos distintos, pero no quieres que las direcciones digan `/publico/contacto`. Para eso existen los grupos: una carpeta con el nombre entre paréntesis organiza el código y **no aparece en la URL**.",
      },
      {
        type: "code",
        lang: "text",
        code: `app/
├─ (sitio)/
│  ├─ layout.tsx          ← menú y pie públicos
│  ├─ page.tsx            → "/"
│  └─ contacto/page.tsx   → "/contacto"
└─ (panel)/
   ├─ layout.tsx          ← barra lateral del dueño
   └─ pedidos/page.tsx    → "/pedidos"`,
      },
      {
        type: "term",
        term: "Grupo de rutas",
        definition: "una carpeta con el nombre entre paréntesis, como `(sitio)`, que agrupa páginas y les da un layout propio sin agregar nada a la dirección.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos grupos no pueden tener la misma dirección: `(sitio)/ayuda/page.tsx` y `(panel)/ayuda/page.tsx` darían `/ayuda` dos veces y la compilación falla. Elige nombres de carpeta distintos.",
      },
      { type: "h2", text: "Dos piezas más que vas a cruzarte" },
      {
        type: "list",
        items: [
          "`template.tsx`: como un layout, pero **se vuelve a montar** en cada navegación. Sirve para animaciones de entrada o para reiniciar un estado.",
          "Rutas paralelas (`@modal`) e interceptadas (`(.)foto`): muestran varias páginas a la vez o una página dentro de un modal. Son avanzadas; úsalas solo si la interfaz lo pide.",
        ],
      },
      {
        type: "check",
        question: "Quieres que `/` y `/precios` tengan una cabecera de marketing, y `/cuenta` una barra lateral, sin cambiar esas direcciones. ¿Qué estructura usas?",
        options: [
          "Una carpeta `marketing/` con `page.tsx` y `precios/`, y otra `cuenta/`.",
          "Grupos `(marketing)` y `(app)`, cada uno con su `layout.tsx`.",
          "Un solo layout raíz que pregunte la dirección y elija qué cabecera mostrar.",
        ],
        answer: 1,
        explanation: "Una carpeta `marketing/` cambiaría la URL a `/marketing/precios`. Los grupos entre paréntesis dan layouts distintos sin tocar la dirección, sin lógica extra en el layout raíz.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora cada página es fija. Pero la panadería tiene cien productos y no vas a crear cien carpetas. En la próxima lección vas a hacer una sola página que sirva para cualquier producto.",
      },
    ],
    keyTakeaways: [
      "Un `layout.tsx` envuelve a todas las páginas de su carpeta y se conserva al navegar.",
      "El layout raíz es obligatorio y es el único con `html` y `body`.",
      "Las carpetas `(grupo)` dan layouts distintos sin aparecer en la URL.",
      "`template.tsx` es como un layout que se vuelve a montar en cada navegación.",
    ],
  },
  {
    slug: "nextjs-rutas-dinamicas",
    title: "Rutas dinámicas y parámetros de la URL",
    summary: "Crea una página para cualquier producto con [slug], conoce las rutas catch-all y lee params y searchParams sin confiar en lo que traen.",
    skillId: "nextjs",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear una ruta dinámica, leer sus `params` y `searchParams` y validarlos antes de usarlos.",
    blocks: [
      {
        type: "p",
        text: "La panadería tiene cien productos: `/productos/medialunas`, `/productos/pan-de-campo`, `/productos/budin`. Todas las páginas se ven igual; solo cambia qué producto muestran. Necesitas una página que reciba el nombre desde la dirección.",
      },
      {
        type: "term",
        term: "Segmento dinámico",
        definition: "una carpeta con el nombre entre corchetes, como `[slug]`, que acepta cualquier valor en ese tramo de la URL y te lo pasa a la página.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un formulario con un espacio en blanco: «Producto: ____». La página es la misma para todos; Next.js completa el espacio con lo que venga en la dirección.",
      },
      { type: "h2", text: "Una página para todos los productos" },
      {
        type: "code",
        lang: "tsx",
        code: `// app/productos/[slug]/page.tsx
import { notFound } from "next/navigation";
import { getProducto } from "@/lib/productos";

export default async function Producto(props: PageProps<"/productos/[slug]">) {
  const { slug } = await props.params; // "medialunas"
  const producto = await getProducto(slug);
  if (!producto) notFound(); // responde 404

  return <h1>{producto.nombre}</h1>;
}`,
      },
      {
        type: "p",
        text: "La carpeta `[slug]` hace que `/productos/lo-que-sea` llegue a esta página. `props.params` es una **promesa**: por eso la página es `async` y usa `await`. Así Next.js puede empezar a preparar lo que no depende de la dirección mientras tanto.",
      },
      {
        type: "term",
        term: "Promesa",
        definition: "un valor de JavaScript que todavía no está listo pero va a estarlo. Con `await` esperas a que llegue.",
      },
      {
        type: "p",
        text: "`PageProps<\"/productos/[slug]\">` es un tipo que Next.js genera solo a partir de tus carpetas: TypeScript ya sabe que existe `slug`. Si el producto no existe, `notFound()` corta la página y muestra el 404.",
      },
      {
        type: "check",
        question: "Un usuario visita `/productos/torta-de-chocolate`. ¿Qué valor tiene `slug` en la página de arriba?",
        options: ['`"productos"`', '`"torta-de-chocolate"`', '`["productos", "torta-de-chocolate"]`'],
        answer: 1,
        explanation: "`[slug]` captura exactamente un segmento: el que está en su posición. `productos` es la carpeta fija de arriba, así que no forma parte del parámetro.",
      },
      { type: "h2", text: "Uno, varios o ninguno" },
      {
        type: "compare",
        caption: "Tres formas de segmento dinámico en la carpeta app/docs/",
        columns: ["Carpeta", "Qué direcciones acepta", "Valor del parámetro"],
        rows: [
          { label: "Un segmento", values: ["`[slug]`", "`/docs/a`", '`"a"`'] },
          { label: "Uno o más", values: ["`[...partes]`", "`/docs/a/b`, no `/docs`", '`["a", "b"]`'] },
          { label: "Cero o más", values: ["`[[...partes]]`", "`/docs` y `/docs/a/b`", "`undefined` o un array"] },
        ],
      },
      {
        type: "p",
        text: "Las variantes con tres puntos se llaman catch-all («atrapa todo»). Sirven para documentación o categorías anidadas, donde no sabes cuántos niveles habrá.",
      },
      { type: "h2", text: "La parte después del signo de pregunta" },
      {
        type: "p",
        text: "En `/productos?orden=precio&pagina=2`, lo que va después de `?` no es parte de la ruta: son los **parámetros de búsqueda**. La página los recibe en `props.searchParams`, también como promesa. Cada valor puede ser un texto, una lista si la clave se repite (`?tag=a&tag=b`) o no estar.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// app/productos/page.tsx
export default async function Productos(props: PageProps<"/productos">) {
  const sp = await props.searchParams;
  const crudo = Array.isArray(sp.pagina) ? sp.pagina[0] : sp.pagina;
  const n = Number(crudo);
  const pagina = Number.isInteger(n) && n >= 1 ? n : 1; // valor seguro por defecto
  return <ListaProductos pagina={pagina} />;
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Todo lo que viene en la URL lo escribe el usuario, o un atacante. `?pagina=-5`, `?pagina=abc` o `?orden=DROP TABLE` son posibles. Valida tipo y rango, y usa un valor por defecto. Nunca pegues esos textos directo en una consulta a la base de datos.",
      },
      {
        type: "check",
        question: "Alguien entra a `/productos?pagina=hola`. ¿Qué hace el código de arriba?",
        options: [
          "Lanza un error al convertir el texto y muestra la página de `error.tsx`.",
          "Usa la página 1, porque `Number(\"hola\")` no es un entero válido.",
          "Pasa `\"hola\"` a `ListaProductos`, que decide qué hacer.",
        ],
        answer: 1,
        explanation: "`Number(\"hola\")` da `NaN`, que no es entero, así que se usa el valor por defecto. Así una URL rara nunca rompe la página ni llega sin validar al resto del código.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya armas páginas fijas y dinámicas. Pero ¿dónde corre el código de esas páginas: en el servidor o en el navegador? Esa es la idea más importante de Next.js, y es el tema del próximo módulo.",
      },
    ],
    keyTakeaways: [
      "`[slug]` captura un segmento; `[...x]`, uno o más; `[[...x]]`, cero o más.",
      "`params` y `searchParams` son promesas: la página es `async` y usa `await`.",
      "`notFound()` corta la página y responde 404.",
      "Los valores de la URL son entrada no confiable: valida tipo y rango, con un valor por defecto.",
    ],
    practice: ["nextjs-coincidencia-de-rutas", "nextjs-parsear-search-params"],
  },

  // ───────────── Servidor y cliente ─────────────
  {
    slug: "nextjs-server-components",
    title: "Server Components: componentes que corren en el servidor",
    summary: "Descubre que en Next.js los componentes corren en el servidor por defecto: pueden leer la base de datos y no envían su código al navegador.",
    skillId: "nextjs",
    level: "principiante",
    minutes: 7,
    module: "Servidor y cliente",
    objective: "escribir un componente que lee datos en el servidor y explicar qué parte llega al navegador y qué parte no.",
    blocks: [
      {
        type: "p",
        text: "En una app hecha solo con React, para mostrar los productos el navegador descarga la página vacía, después pide los datos a una API y recién entonces los muestra. El usuario ve un «Cargando…» y tú necesitas escribir esa API aparte. En Next.js el camino es más corto.",
      },
      {
        type: "term",
        term: "Server Component",
        definition: "un componente de React que se ejecuta solo en el servidor. Puede leer la base de datos y usar secretos, y al navegador llega el resultado, no su código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un Server Component es como la cocina de un restaurante: ahí están los ingredientes, las recetas y el cuchillo filoso. Al cliente le llega el plato servido. Nunca ve la receta ni puede tocar el cuchillo.",
      },
      { type: "h2", text: "Por defecto, todo corre en el servidor" },
      {
        type: "p",
        text: "En el App Router, cada componente que escribes es un Server Component salvo que digas lo contrario. Por eso puede ser `async` y consultar datos directamente, sin `useEffect` ni una API intermedia.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// app/productos/page.tsx (Server Component)
import { db } from "@/lib/db";

export default async function Productos() {
  const productos = await db.producto.findMany(); // consulta directa
  return (
    <ul>
      {productos.map((p) => (
        <li key={p.id}>{p.nombre}: \${p.precio}</li>
      ))}
    </ul>
  );
}`,
      },
      {
        type: "p",
        text: "Este código se ejecuta en el servidor: consulta la base de datos, arma la lista y envía el resultado. El navegador recibe el HTML de la lista. La conexión a la base y el código del componente nunca viajan.",
      },
      {
        type: "term",
        term: "Petición (request)",
        definition: "cada vez que el navegador le pide algo al servidor: una página, una imagen o datos. Cada visita a una página empieza con una petición.",
      },
      {
        type: "diagram",
        caption: "El componente corre en el servidor y consulta la base. Al navegador solo llega el resultado.",
        layout: "flow",
        nodes: [
          { label: "Navegador pide /productos" },
          { label: "Server Component", sub: "consulta la base de datos", highlight: true },
          { label: "Resultado armado", sub: "HTML + datos para React" },
          { label: "El usuario ve la lista" },
        ],
      },
      {
        type: "check",
        question: "El componente de arriba usa una librería de 500 KB para formatear precios. ¿Cuánto de esa librería descarga el usuario?",
        options: [
          "Los 500 KB completos, como con cualquier dependencia que importes en un componente.",
          "Nada: la librería corre en el servidor y al navegador llega solo el texto formateado.",
          "Solo la mitad, porque Next.js comprime las librerías antes de enviarlas.",
        ],
        answer: 1,
        explanation: "Lo que se usa dentro de un Server Component se queda en el servidor. El usuario recibe el resultado, por eso los Server Components ayudan a que la página pese menos.",
      },
      { type: "h2", text: "Lo que un Server Component no puede hacer" },
      {
        type: "p",
        text: "Como no corre en el navegador, no puede reaccionar a lo que hace el usuario. No hay clics, ni teclas, ni memoria entre interacciones. Concretamente:",
      },
      {
        type: "list",
        items: [
          "No puede usar `useState` ni `useEffect`.",
          "No puede tener manejadores como `onClick` u `onChange`.",
          "No puede usar `window`, `localStorage` ni otras herramientas del navegador.",
        ],
      },
      {
        type: "term",
        term: "Hidratación",
        definition: "el paso en que React, ya en el navegador, toma el HTML recibido y le conecta los eventos y el estado para que se vuelva interactivo.",
      },
      {
        type: "p",
        text: "Para lo interactivo existen los Client Components, que se hidratan en el navegador. Los vas a ver en la próxima lección. La buena noticia: en una página típica, la mayor parte es contenido que solo se muestra, y eso puede quedarse en el servidor.",
      },
      {
        type: "try",
        prompt: "Mira la página de un producto de una tienda online. Separa en dos listas: lo que solo se muestra y lo que reacciona a lo que haces.",
        answer: "Solo se muestra: nombre, fotos, descripción, precio, opiniones. Reacciona: el botón «Agregar al carrito», el selector de talle o cantidad, el carrusel de fotos. La primera lista puede ser Server Components; la segunda necesita Client Components.",
      },
      {
        type: "check",
        question: "Escribes un Server Component con un botón `onClick={() => alert(\"Hola\")}`. ¿Qué pasa?",
        options: [
          "Funciona igual: Next.js detecta el `onClick` y pasa solo ese botón al navegador por su cuenta.",
          "Next.js muestra un error: un Server Component no puede tener manejadores de eventos.",
          "El botón aparece, pero cada clic viaja al servidor y el `alert` se ejecuta allí.",
        ],
        answer: 1,
        explanation: "Los eventos solo existen en el navegador y una función no se puede enviar desde el servidor. Para un botón interactivo necesitas un Client Component, que verás en la próxima lección.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El botón «Agregar al carrito» tiene que reaccionar al clic. En la próxima lección vas a marcar ese componente para que corra en el navegador, y vas a ver dónde conviene poner esa marca.",
      },
    ],
    keyTakeaways: [
      "En el App Router, los componentes son Server Components por defecto.",
      "Un Server Component puede ser `async` y leer la base de datos directamente.",
      "Su código y sus dependencias no llegan al navegador: solo el resultado.",
      "No puede usar estado, efectos, eventos ni APIs del navegador.",
    ],
  },
  {
    slug: "nextjs-client-components",
    title: "Client Components y la frontera \"use client\"",
    summary: "Marca con \"use client\" los componentes interactivos, entiende qué código viaja al navegador y empuja la interactividad a las hojas del árbol.",
    skillId: "nextjs",
    level: "principiante",
    minutes: 7,
    module: "Servidor y cliente",
    objective: "marcar un componente interactivo con `\"use client\"` y ubicar esa frontera lo más abajo posible en el árbol.",
    blocks: [
      {
        type: "p",
        text: "La página de producto ya muestra nombre, foto y precio desde el servidor. Ahora necesitas un botón de favorito que cambie al tocarlo. Eso requiere `useState` y `onClick`, que un Server Component no puede usar.",
      },
      {
        type: "term",
        term: "Client Component",
        definition: "un componente que, además de prerenderizarse en el servidor, se hidrata en el navegador y puede usar estado, efectos y eventos. Su código se descarga.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// app/productos/[slug]/boton-favorito.tsx
"use client";
import { useState } from "react";

export function BotonFavorito({ inicial }: { inicial: boolean }) {
  const [fav, setFav] = useState(inicial);
  return (
    <button aria-pressed={fav} onClick={() => setFav(!fav)}>
      {fav ? "♥ En favoritos" : "♡ Agregar a favoritos"}
    </button>
  );
}`,
      },
      {
        type: "p",
        text: "La primera línea, `\"use client\"`, le dice a Next.js: este archivo, y todo lo que importe, también va al navegador. Después la página (que sigue siendo Server Component) usa `BotonFavorito` como cualquier otro componente.",
      },
      { type: "h2", text: "Una frontera, no una etiqueta por componente" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una frontera entre países. No hace falta sellar el pasaporte de cada persona dentro del país: alcanza con el control en la entrada. `\"use client\"` es ese control: lo pones en el archivo de entrada y todo lo que ese archivo importa ya está «del otro lado».",
      },
      {
        type: "term",
        term: "Bundle",
        definition: "el paquete de JavaScript que el navegador descarga para que la página funcione. Cuanto más grande, más tarda en cargar y responder.",
      },
      {
        type: "diagram",
        caption: "La página y su contenido se quedan en el servidor. Solo el botón (y lo que importe) cruza la frontera y viaja en el bundle.",
        layout: "nested",
        root: {
          label: "page.tsx",
          sub: "Server Component",
          children: [
            { label: "Foto y descripción", sub: "servidor" },
            { label: "Opiniones", sub: "servidor" },
            { label: "BotonFavorito", sub: "\"use client\": va al navegador", highlight: true },
          ],
        },
      },
      {
        type: "check",
        question: "Un compañero pone `\"use client\"` en `app/layout.tsx` porque «así todo funciona». ¿Cuál es el problema?",
        options: [
          "Ninguno: es la forma recomendada de empezar, y después quitas la marca donde no haga falta.",
          "Casi toda la app pasa al cliente: más JavaScript que descargar y pierdes leer datos en el servidor.",
          "El layout deja de mostrarse, porque los layouts nunca pueden ser Client Components.",
        ],
        answer: 1,
        explanation: "Como la frontera arrastra todo lo que importa, marcar el layout raíz convierte casi toda la app en cliente. Crece el bundle y pierdes las ventajas del servidor. La marca va solo donde hay interactividad.",
      },
      { type: "h2", text: "Empuja la interactividad hacia las hojas" },
      {
        type: "p",
        text: "La estrategia que funciona es dejar páginas y layouts en el servidor y convertir en Client Components solo las piezas pequeñas que reaccionan: un botón, un buscador, un carrusel. En un árbol de componentes, esas piezas son las «hojas».",
      },
      {
        type: "p",
        text: "En un Client Component también puedes navegar desde código con `useRouter()` de `next/navigation`: `router.push(\"/carrito\")` lleva al usuario a otra página después de una acción, sin un enlace.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un Client Component también se ejecuta una vez en el servidor para generar el HTML inicial. Si lees `window` o `localStorage` directamente al renderizar, falla allí. Hazlo dentro de un `useEffect` o de un manejador de eventos.",
      },
      {
        type: "try",
        prompt: "Una página de búsqueda tiene: un título, un campo de búsqueda que filtra mientras escribes, la lista de resultados y un pie. ¿Qué marcarías con `\"use client\"`?",
        answer: "Solo el campo de búsqueda (o un componente pequeño que lo contenga), porque reacciona a cada tecla. El título y el pie se quedan en el servidor. La lista puede quedarse en el servidor si se recalcula al cambiar la URL, o ir al cliente si filtras en el navegador.",
      },
      {
        type: "check",
        question: "¿Cuál de estos componentes necesita `\"use client\"`?",
        options: [
          "Una tarjeta que muestra el nombre, la foto y el precio de un producto del catálogo.",
          "Un selector de cantidad con botones «+» y «−» que cambia un número en pantalla.",
          "Un pie de página con la dirección, el horario y un enlace al mapa del local.",
        ],
        answer: 1,
        explanation: "El selector guarda un número que cambia con cada clic: necesita estado y eventos. La tarjeta y el pie solo muestran datos, así que pueden quedarse en el servidor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El botón recibió `inicial` desde la página del servidor. Pero ¿qué se puede pasar a través de esa frontera y qué no? En la próxima lección vas a ver las reglas, y un error de seguridad muy común.",
      },
    ],
    keyTakeaways: [
      "`\"use client\"` marca una frontera: ese archivo y lo que importa van al navegador.",
      "Los Client Components pueden usar estado, efectos, eventos y `useRouter`.",
      "Deja páginas y layouts en el servidor y lleva la interactividad a las hojas del árbol.",
      "Un Client Component también se prerenderiza en el servidor: no leas `window` al renderizar.",
    ],
  },
  {
    slug: "nextjs-pasar-datos-entre-servidor-y-cliente",
    title: "Pasar datos del servidor al cliente",
    summary: "Qué props pueden cruzar del servidor al cliente, cómo componer con children y cómo evitar que un secreto termine en el navegador con server-only.",
    skillId: "nextjs",
    level: "intermedio",
    minutes: 7,
    module: "Servidor y cliente",
    objective: "pasar props serializables a un Client Component, componer con `children` y blindar módulos privados con `server-only`.",
    blocks: [
      {
        type: "p",
        text: "En la página de perfil, un Server Component lee al usuario de la base de datos y se lo pasa a un Client Component para editar el nombre. Funciona. Semanas después, alguien abre las herramientas del navegador y encuentra el hash de la contraseña de cada usuario en la respuesta de la página.",
      },
      {
        type: "p",
        text: "Lo que pasa como prop de un Server Component a un Client Component tiene que viajar por la red hasta el navegador. Esa simple idea explica las dos reglas de esta lección: qué puede viajar y qué no debería.",
      },
      {
        type: "term",
        term: "Serializable",
        definition: "un dato que se puede convertir en texto para enviarlo y volver a armarlo del otro lado: textos, números, objetos simples, listas, fechas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como mandar una encomienda: puedes enviar ropa, libros o comida envasada. No puedes enviar una llamada telefónica en curso ni la llave de tu casa pegada a la puerta. Las funciones y las conexiones son como esa llamada: existen solo donde se crearon.",
      },
      { type: "h2", text: "Qué puede cruzar la frontera" },
      {
        type: "compare",
        caption: "Props de un Server Component a un Client Component",
        columns: ["Sí puede cruzar", "No puede cruzar"],
        rows: [
          { label: "Datos", values: ["Textos, números, booleanos, `null`", "Instancias de clases (una conexión, un cliente de la base)"] },
          { label: "Estructuras", values: ["Objetos simples, arrays, `Date`, `Map`, `Set`", "Objetos con métodos propios"] },
          { label: "Comportamiento", values: ["Server Actions (las verás más adelante)", "Funciones comunes como `() => {}`"] },
          { label: "Interfaz", values: ["JSX y promesas", "—"] },
        ],
      },
      {
        type: "check",
        question: "Un Server Component pasa `onGuardar={() => console.log(\"ok\")}` a un Client Component. ¿Qué pasa?",
        options: [
          "Funciona, y el `console.log` aparece en la consola del navegador al guardar.",
          "Next.js da un error: una función común no se puede enviar del servidor al cliente.",
          "La función se ejecuta en el servidor cada vez que el usuario hace clic en el botón.",
        ],
        answer: 1,
        explanation: "Una función común no es serializable. Si el comportamiento es del navegador, defínelo dentro del Client Component. Si tiene que correr en el servidor, usa una Server Action.",
      },
      { type: "h2", text: "Pasa solo lo que la interfaz necesita" },
      {
        type: "code",
        lang: "tsx",
        code: `// app/perfil/page.tsx (servidor)
const usuario = await db.usuario.findUnique({ where: { id } });

// ❌ viaja TODO: email, hash de la contraseña, datos internos
<EditarNombre usuario={usuario} />

// ✅ viaja solo lo necesario
<EditarNombre nombre={usuario.nombre} />`,
        caption: "Dos formas de usar el mismo dato dentro de la página: solo la segunda es segura.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Todo lo que pasas a un Client Component queda visible en el navegador, aunque la interfaz no lo muestre. Elige campo por campo qué enviar. Nunca pases el objeto completo de la base de datos.",
      },
      {
        type: "h2",
        text: "Componer: servidor dentro de cliente",
      },
      {
        type: "p",
        text: "Un Client Component no puede **importar** un Server Component: todo lo que importa pasa al navegador. Pero sí puede **recibirlo** ya armado como `children`. Así un panel desplegable interactivo puede envolver contenido que se sigue preparando en el servidor.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// app/page.tsx (servidor)
import { Desplegable } from "./desplegable"; // "use client"
import { Opiniones } from "./opiniones";     // Server Component async

export default function Pagina() {
  return (
    <Desplegable titulo="Ver opiniones">
      <Opiniones /> {/* se arma en el servidor */}
    </Desplegable>
  );
}`,
      },
      { type: "h2", text: "Un candado para módulos privados" },
      {
        type: "term",
        term: "server-only",
        definition: "un paquete que, importado al inicio de un archivo, hace fallar la compilación si ese archivo termina importado desde código de cliente.",
      },
      {
        type: "p",
        text: "Pon `import \"server-only\"` en la primera línea de los módulos que hablan con la base de datos o usan claves secretas. Si alguien, sin darse cuenta, lo importa desde un Client Component, la compilación falla con un mensaje claro en lugar de filtrar código al navegador.",
      },
      {
        type: "check",
        question: "Tu archivo `lib/pagos.ts` usa la clave secreta de la pasarela de pagos. ¿Qué lo protege mejor de terminar en el navegador?",
        options: [
          "Comentar en la primera línea «no importar desde el cliente».",
          "Agregar `import \"server-only\"` al inicio del archivo.",
          "Ponerlo dentro de una carpeta `_privado`.",
        ],
        answer: 1,
        explanation: "Un comentario no detiene a nadie y `_privado` solo evita que sea una ruta. `server-only` hace fallar la compilación si el archivo llega al cliente: el error aparece antes de publicar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes dónde corre cada componente. En el próximo módulo vas a cargar datos de verdad en el servidor: cómo hacerlo rápido, cómo mostrar partes de la página antes que otras y cómo guardar resultados para no repetir trabajo.",
      },
    ],
    keyTakeaways: [
      "Las props hacia un Client Component viajan por la red: deben ser serializables.",
      "Funciones comunes e instancias de clases no cruzan; las Server Actions sí.",
      "Pasa campo por campo lo que la interfaz necesita: todo lo enviado es visible.",
      "Un Client Component puede recibir Server Components como `children`.",
      "`import \"server-only\"` hace fallar la compilación si un módulo privado llega al cliente.",
    ],
  },
];

export default lessons;
