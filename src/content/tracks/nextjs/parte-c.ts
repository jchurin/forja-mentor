import type { Lesson } from "../../types";

/** Next.js (formato guiado): lecciones 17–24. Plan: docs/curriculum/nextjs.md */
const lessons: Lesson[] = [
  {
    slug: "nextjs-proxy",
    title: "Proxy: la puerta de entrada de cada pedido",
    summary: "Usa proxy.ts (antes middleware) para redirigir, reescribir y agregar cabeceras antes de cada petición, y entiende por qué no es tu capa de seguridad.",
    skillId: "nextjs",
    level: "intermedio",
    minutes: 7,
    module: "Formularios y APIs",
    objective: "usar `proxy.ts` para redirigir y agregar cabeceras con un `matcher` acotado, sin confiarle la autorización.",
    blocks: [
      {
        type: "p",
        text: "Quieres que quien entre a `/panel` sin haber iniciado sesión vaya directo a `/login`, antes de que se arme ninguna página. También quieres agregar una cabecera de seguridad a todas las respuestas. Necesitas código que corra **antes** de llegar a tus rutas.",
      },
      {
        type: "term",
        term: "Proxy",
        definition: "el archivo `proxy.ts` en la raíz del proyecto (o en `src/`). Su función corre antes de cada petición y puede redirigir, reescribir la dirección o cambiar cabeceras. Hasta Next.js 15 se llamaba middleware.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El proxy es el portero del edificio: mira rápido a cada persona que entra y la manda al piso correcto o le pide que se registre. Pero el portero no revisa qué hay en cada carpeta de cada oficina. Esa revisión la hace cada oficina, adentro.",
      },
      { type: "h2", text: "Un proxy que redirige" },
      {
        type: "code",
        lang: "ts",
        code: `// proxy.ts
import { NextResponse, type NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  if (!req.cookies.has("session")) {
    const login = new URL("/login", req.url);
    login.searchParams.set("next", req.nextUrl.pathname);
    return NextResponse.redirect(login);
  }
  return NextResponse.next(); // sigue su camino
}

export const config = { matcher: ["/panel/:path*"] }; // solo estas rutas`,
      },
      {
        type: "p",
        text: "La función se llama `proxy` y recibe la petición. Si no hay cookie de sesión, redirige a `/login` y guarda en `next` a dónde quería ir. Si la hay, `NextResponse.next()` deja pasar la petición.",
      },
      {
        type: "term",
        term: "Matcher",
        definition: "la lista de direcciones donde corre el proxy. Lo que no coincide, ni pasa por él.",
      },
      {
        type: "p",
        text: "Sin `matcher`, el proxy corre en **todas** las peticiones, incluidas imágenes, estilos y las precargas de `Link`. Por eso debe ser rápido: nada de consultas a la base ni llamadas lentas a otras APIs.",
      },
      {
        type: "check",
        question: "Un compañero agrega al proxy una consulta a la base de datos para revisar el plan del usuario en cada pedido. ¿Qué problema trae?",
        options: [
          "Ninguno: el proxy es el lugar indicado para consultar la base, porque corre antes de cada página.",
          "Cada petición, incluso de imágenes y estilos, suma una consulta lenta; eso va en las páginas o la capa de datos.",
          "Que el proxy no puede leer cookies, así que nunca sabría qué usuario hizo el pedido.",
        ],
        answer: 1,
        explanation: "El proxy corre antes de muchísimas peticiones. Una consulta allí multiplica la carga y frena todo el sitio. Las decisiones que necesitan datos se toman junto a los datos, donde además se pueden cachear.",
      },
      { type: "h2", text: "Por qué no es tu seguridad" },
      {
        type: "callout",
        tone: "warning",
        text: "En 2025, una falla en Next.js (CVE-2025-29927) permitió saltarse el middleware enviando una cabecera interna. Las apps que solo verificaban permisos ahí quedaron expuestas. Usa el proxy para redirigir rápido, pero verifica sesión y permisos otra vez junto a los datos: en las páginas, las Server Actions y los route handlers.",
      },
      {
        type: "term",
        term: "Comprobación optimista",
        definition: "una revisión rápida y superficial, como «¿existe la cookie?», que sirve para dar una buena experiencia, pero no prueba que la sesión sea válida.",
      },
      {
        type: "p",
        text: "El proxy de arriba solo mira si la cookie **existe**, no si es válida ni qué permisos tiene. Esa es una comprobación optimista: ahorra mostrar una página que igual iba a rechazar al usuario. La verificación real viene después.",
      },
      {
        type: "compare",
        caption: "Qué conviene hacer en el proxy y qué no",
        columns: ["Sí, en el proxy", "No, en otro lugar"],
        rows: [
          { label: "Redirecciones", values: ["Según idioma, país o si hay cookie", "Redirecciones fijas: `redirects()` en `next.config.ts`"] },
          { label: "Cabeceras", values: ["Seguridad, CSP con nonce", "—"] },
          { label: "Sesión", values: ["¿Existe la cookie?", "¿Es válida y qué puede hacer? Junto a los datos"] },
          { label: "Datos", values: ["—", "Consultas a la base: páginas o capa de datos"] },
        ],
      },
      {
        type: "try",
        prompt: "La tienda va a estar en `/es` y `/pt` según el idioma del navegador. Además, la vieja dirección `/ofertas` ahora es `/promociones`. ¿Qué resuelves en el proxy y qué en `next.config.ts`?",
        answer: "El idioma depende de cada petición (la cabecera del navegador), así que va en el proxy: lee `accept-language` y redirige a `/es` o `/pt`. El cambio `/ofertas` → `/promociones` es fijo y conocido de antemano: va en `redirects()` de `next.config.ts`, sin código que corra en cada petición.",
      },
      {
        type: "check",
        question: "El proxy redirige a `/login` a quien no tiene cookie de sesión en `/panel`. ¿Hace falta verificar la sesión también en la página del panel?",
        options: [
          "No: si llegó a la página, ya pasó por el proxy, y verificar dos veces solo la hace más lenta.",
          "Sí: el proxy solo vio que la cookie existe, no que sea válida, y una falla podría saltearlo.",
          "Solo si la página usa `\"use client\"`, porque ahí el proxy no llega a correr.",
        ],
        answer: 1,
        explanation: "La cookie podría estar vencida o ser falsa, y el proxy no lo revisa. Además, una falla como la de 2025 muestra que no conviene depender de una sola capa. La verificación real va junto a los datos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya lee datos, los guarda y recibe peticiones. En el próximo módulo vas a pulirla: qué ve el usuario cuando algo falla, cómo aparece en buscadores y redes, y cómo carga rápido en cualquier celular.",
      },
    ],
    keyTakeaways: [
      "`proxy.ts` (antes `middleware.ts`) corre antes de cada petición que coincide con su `matcher`.",
      "Sirve para redirigir, reescribir y agregar cabeceras, y debe ser muy rápido.",
      "Solo hace comprobaciones optimistas: la autorización real va junto a los datos.",
      "Las redirecciones fijas van en `redirects()` de `next.config.ts`.",
    ],
  },

  // ───────────── Una app pulida ─────────────
  {
    slug: "nextjs-errores-y-not-found",
    title: "Errores y páginas 404",
    summary: "Aísla fallos por sección con error.tsx y retry, responde 404 con notFound() y not-found.tsx, y conoce global-error para el layout raíz.",
    skillId: "nextjs",
    level: "intermedio",
    minutes: 6,
    module: "Una app pulida",
    objective: "aislar fallos con `error.tsx` para que el resto de la página siga funcionando y responder 404 con `notFound()`.",
    blocks: [
      {
        type: "p",
        text: "El servicio que calcula el costo de envío se cae un sábado a la mañana. Sin preparación, toda la página del carrito muestra un error genérico y nadie puede comprar, aunque el resto funciona. Sería mejor que solo el bloque de envío dijera «no pudimos calcularlo, reintenta».",
      },
      {
        type: "term",
        term: "Límite de error (error boundary)",
        definition: "un componente que atrapa los errores de lo que está adentro y muestra un mensaje en su lugar, sin tumbar el resto de la página.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como los disyuntores del tablero eléctrico de una casa: si hay un cortocircuito en la cocina, salta solo el de la cocina. El resto de la casa sigue con luz.",
      },
      { type: "h2", text: "error.tsx: un disyuntor por sección" },
      {
        type: "code",
        lang: "tsx",
        code: `// app/carrito/envio/error.tsx
"use client"; // los límites de error son Client Components

export default function ErrorEnvio({ error, retry }: { error: unknown; retry: () => void }) {
  console.error(error); // en producción, envíalo a tu sistema de errores
  return (
    <div role="alert">
      <p>No pudimos calcular el envío.</p>
      <button onClick={() => retry()}>Reintentar</button>
    </div>
  );
}`,
      },
      {
        type: "p",
        text: "Un archivo `error.tsx` envuelve a la página de su carpeta y a todo lo de abajo. Si algo falla allí, se muestra este componente. `retry()` vuelve a pedir los datos y a dibujar la sección: si el servicio volvió, el error desaparece.",
      },
      {
        type: "p",
        text: "En producción, el mensaje de un error del servidor no llega al navegador: podría contener datos sensibles. Llega un texto genérico y un código, `error.digest`, que te permite encontrar el error completo en los logs del servidor.",
      },
      {
        type: "check",
        question: "La página `/carrito` tiene un `error.tsx` en `app/carrito/`. Falla un componente de esa página. ¿Qué ve el usuario?",
        options: [
          "Una pantalla en blanco, porque el error rompe también el layout que envuelve la página.",
          "El menú y el pie del layout siguen ahí; en el lugar de la página aparece el mensaje de `error.tsx`.",
          "La página 404 del sitio, porque Next.js trata la falla como una página que no existe.",
        ],
        answer: 1,
        explanation: "`error.tsx` queda dentro del layout de su carpeta, así que el menú y el pie siguen. Solo la parte que falló se reemplaza por el mensaje con su botón de reintentar.",
      },
      { type: "h2", text: "Dónde no llega" },
      {
        type: "diagram",
        caption: "error.tsx atrapa los fallos de la página y de lo que está debajo, pero no los del layout de su misma carpeta.",
        layout: "nested",
        root: {
          label: "layout.tsx",
          sub: "sus errores los atrapa el padre",
          children: [
            {
              label: "error.tsx",
              sub: "límite de error",
              highlight: true,
              children: [{ label: "page.tsx", sub: "sus errores se atrapan aquí" }],
            },
          ],
        },
      },
      {
        type: "p",
        text: "Si falla el layout raíz, no hay padre que lo atrape. Para ese caso existe `app/global-error.tsx`: reemplaza toda la app y por eso debe escribir sus propias etiquetas `html` y `body`.",
      },
      { type: "h2", text: "Lo que no existe: 404" },
      {
        type: "p",
        text: "Un producto inexistente no es un error del programa: es una dirección que no corresponde a nada. Llama a `notFound()` de `next/navigation` y Next.js responde 404 y muestra el `not-found.tsx` más cercano. Sin ese archivo, usa uno genérico.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: responder «Producto no encontrado» con un texto en la página, pero con código 200. Para los buscadores, esa dirección existe y la indexan como una página vacía. Usa `notFound()` para que el código sea 404.",
      },
      {
        type: "try",
        prompt: "Para un blog, decide qué usarías en cada caso: el artículo no existe; el servicio de comentarios no responde; falla el layout raíz por un error de configuración.",
        answer: "Artículo inexistente: `notFound()` con un `not-found.tsx` amable. Comentarios caídos: un `error.tsx` (o un límite de error propio) alrededor de esa sección, con reintentar. Layout raíz roto: `global-error.tsx`, con su propio `html` y `body`.",
      },
      {
        type: "check",
        question: "Visitan `/productos/pan-volador`, que no existe en la base. ¿Qué es lo correcto en la página?",
        options: [
          "Lanzar `new Error(\"no existe\")` para que lo muestre `error.tsx`.",
          "Llamar a `notFound()`, que responde 404 y muestra `not-found.tsx`.",
          "Redirigir a la portada sin avisar, así el usuario no ve ningún error.",
        ],
        answer: 1,
        explanation: "No es una falla del programa sino algo que no existe: corresponde un 404. `error.tsx` es para fallas inesperadas, y redirigir sin avisar confunde al usuario y a los buscadores.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las páginas ya responden bien incluso cuando algo falla. Ahora toca que se vean bien desde afuera: en Google y al compartirlas por WhatsApp. Eso es metadata.",
      },
    ],
    keyTakeaways: [
      "`error.tsx` aísla los fallos de su sección; `retry()` reintenta.",
      "En producción el navegador recibe un mensaje genérico y un `digest` para buscar en los logs.",
      "`global-error.tsx` cubre fallas del layout raíz y lleva su propio `html` y `body`.",
      "Para algo que no existe, `notFound()` responde 404.",
    ],
  },
  {
    slug: "nextjs-metadata-y-seo",
    title: "Metadata y SEO: cómo te ven Google y las redes",
    summary: "Define título, descripción y Open Graph con metadata y generateMetadata, usa plantillas de título y genera sitemap y robots por convención.",
    skillId: "nextjs",
    level: "intermedio",
    minutes: 8,
    module: "Una app pulida",
    objective: "generar título, descripción, URL canónica y vista previa social para cada página, y publicar un sitemap.",
    blocks: [
      {
        type: "p",
        text: "Compartes por WhatsApp el enlace de las medialunas y aparece solo la dirección, sin foto ni descripción. En Google, todas tus páginas se llaman «Create Next App». Nadie hace clic. El contenido está bien; lo que falta es la información **sobre** la página.",
      },
      {
        type: "term",
        term: "Metadata",
        definition: "datos sobre la página que no se ven en ella pero leen los buscadores y las redes: título de la pestaña, descripción, imagen para compartir.",
      },
      {
        type: "term",
        term: "Open Graph",
        definition: "un estándar de etiquetas que usan WhatsApp, Facebook, LinkedIn y otras apps para armar la vista previa con imagen y título cuando compartes un enlace.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La metadata es la etiqueta de un frasco de mermelada: no cambia el sabor, pero es lo que ve la gente en el estante antes de elegir. Sin etiqueta, nadie sabe qué hay adentro.",
      },
      { type: "h2", text: "Metadata fija en el layout" },
      {
        type: "code",
        lang: "tsx",
        code: `// app/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://panaderia.com"),
  title: { default: "Panadería Doña Rosa", template: "%s | Panadería Doña Rosa" },
  description: "Pan casero, facturas y tortas con envío en el día.",
};`,
      },
      {
        type: "p",
        text: "Exportas un objeto `metadata` desde un layout o página. `metadataBase` es la dirección del sitio: con ella puedes escribir rutas cortas como `/productos/budin` en lugar de la URL completa. La **plantilla** de título hace que cada página solo diga su nombre y Next.js agregue el resto.",
      },
      { type: "h2", text: "Metadata que depende de los datos" },
      {
        type: "code",
        lang: "tsx",
        code: `// app/productos/[slug]/page.tsx
export async function generateMetadata(props: PageProps<"/productos/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = await getProducto(slug); // con cache(): no repite la consulta de la página
  if (!p) return { title: "Producto no encontrado" };
  return {
    title: p.nombre, // → "Medialunas | Panadería Doña Rosa"
    description: p.descripcion.slice(0, 155),
    alternates: { canonical: "/productos/" + p.slug },
    openGraph: { title: p.nombre, images: [{ url: p.foto, width: 1200, height: 630 }] },
  };
}`,
      },
      {
        type: "term",
        term: "URL canónica",
        definition: "la dirección «oficial» de una página. Si se puede llegar a ella de varias formas (con o sin parámetros), le dice a Google cuál indexar.",
      },
      {
        type: "p",
        text: "Cuando la metadata depende del producto, exportas la función `generateMetadata`. Recibe los mismos `params` que la página. Next.js combina los valores desde el layout raíz hacia la página: lo que la página no define, lo hereda.",
      },
      {
        type: "check",
        question: "Con la plantilla `\"%s | Panadería Doña Rosa\"`, la página de contacto define `title: \"Contacto\"`. ¿Qué aparece en la pestaña?",
        options: [
          "`Contacto`, porque el título de la página reemplaza a la plantilla.",
          "`Contacto | Panadería Doña Rosa`, con `%s` reemplazado por el título.",
          "`Panadería Doña Rosa`, porque la plantilla tiene prioridad sobre la página.",
        ],
        answer: 1,
        explanation: "La plantilla reemplaza `%s` por el título de cada página. `default` solo se usa cuando la página no define título.",
      },
      { type: "h2", text: "Archivos que Next.js reconoce por su nombre" },
      {
        type: "list",
        items: [
          "`app/sitemap.ts`: devuelve la lista de URLs del sitio y Next.js publica `/sitemap.xml` para los buscadores.",
          "`app/robots.ts`: genera `/robots.txt`, que dice qué pueden recorrer los buscadores.",
          "`opengraph-image.tsx`: genera la imagen para compartir con `ImageResponse` de `next/og`, a partir de JSX.",
          "`icon.png` y `favicon.ico`: el ícono del sitio; basta con poner el archivo en `app/`.",
        ],
      },
      {
        type: "code",
        lang: "ts",
        code: `// app/sitemap.ts
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const productos = await getProductos();
  return [
    { url: "https://panaderia.com", lastModified: new Date() },
    ...productos.map((p) => ({ url: "https://panaderia.com/productos/" + p.slug, lastModified: p.actualizado })),
  ];
}`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para que Google muestre precio y estrellas en los resultados, agrega datos estructurados JSON-LD con un `script` de tipo `application/ld+json`. Si incluyes texto escrito por usuarios, escapa el carácter `<` del JSON para evitar inyecciones.",
      },
      {
        type: "try",
        prompt: "Escribe (en papel o en tu editor) el objeto que devolvería `generateMetadata` para un artículo de blog llamado «Cómo hacer masa madre», con su descripción y su foto de portada.",
        answer: "Algo como: `{ title: \"Cómo hacer masa madre\", description: \"Guía paso a paso...\", alternates: { canonical: \"/blog/masa-madre\" }, openGraph: { type: \"article\", title: \"Cómo hacer masa madre\", images: [{ url: \"/fotos/masa-madre.jpg\", width: 1200, height: 630 }] } }`. La plantilla del layout completa el nombre del sitio.",
      },
      {
        type: "check",
        question: "Tu producto se puede ver en `/productos/budin` y en `/productos/budin?ref=instagram`. ¿Qué evita que Google lo tome como dos páginas duplicadas?",
        options: [
          "Poner exactamente el mismo título y la misma descripción en las dos.",
          "Declarar `alternates.canonical` con `/productos/budin`.",
          "Agregar el producto dos veces al sitemap, una por cada dirección.",
        ],
        answer: 1,
        explanation: "La URL canónica le dice al buscador cuál es la dirección oficial, sin importar los parámetros con los que llegaron. El título igual no basta, y repetirlo en el sitemap empeora el problema.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Google también mide qué tan rápido carga tu página y si el contenido salta mientras aparece. Las imágenes y las fuentes son las principales culpables, y Next.js trae herramientas para cada una.",
      },
    ],
    keyTakeaways: [
      "`metadata` (fija) o `generateMetadata` (según los datos) definen título, descripción y Open Graph.",
      "En el layout raíz: `metadataBase` y una plantilla de título.",
      "`alternates.canonical` evita páginas duplicadas en los buscadores.",
      "`sitemap.ts`, `robots.ts` y `opengraph-image.tsx` se publican por convención de nombre.",
    ],
    practice: ["nextjs-construir-metadata"],
  },
  {
    slug: "nextjs-imagenes-y-fuentes",
    title: "Imágenes y fuentes que cargan rápido",
    summary: "Usa next/image con sizes y preload para la imagen principal, y next/font para fuentes sin saltos de diseño ni peticiones a terceros.",
    skillId: "nextjs",
    level: "intermedio",
    minutes: 7,
    module: "Una app pulida",
    objective: "mostrar imágenes y fuentes con `next/image` y `next/font` sin descargar de más ni provocar saltos de diseño.",
    blocks: [
      {
        type: "p",
        text: "La foto de portada de la panadería pesa 4 MB y se descarga entera aunque el celular la muestre del tamaño de una estampilla. Mientras carga, el texto de abajo baja de golpe. Y la fuente elegida aparece medio segundo tarde, con un parpadeo.",
      },
      {
        type: "term",
        term: "Core Web Vitals",
        definition: "las métricas con que Google mide la experiencia: qué tan rápido aparece lo principal (LCP), cuánto salta el diseño (CLS) y qué tan rápido responde al tocar (INP).",
      },
      {
        type: "term",
        term: "Salto de diseño (CLS)",
        definition: "cuando algo aparece tarde y empuja el contenido, y lo que ibas a tocar se mueve. Pasa con imágenes sin tamaño o fuentes que cambian.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como reservar mesa en un restaurante: si el lugar está reservado de antemano, cuando llega el grupo nadie tiene que correrse. Una imagen con su tamaño declarado reserva su espacio antes de llegar.",
      },
      { type: "h2", text: "next/image" },
      {
        type: "code",
        lang: "tsx",
        code: `import Image from "next/image";
import portada from "./portada.jpg"; // importada: ancho y alto automáticos

export function Portada() {
  return (
    <Image
      src={portada}
      alt="Mostrador con pan recién horneado"
      sizes="(min-width: 1024px) 50vw, 100vw"
      placeholder="blur"
      preload // es la imagen principal: que empiece a bajar ya
    />
  );
}`,
      },
      {
        type: "list",
        items: [
          "Convierte a formatos modernos (AVIF, WebP) y genera varios tamaños: cada pantalla baja el suyo.",
          "Reserva el espacio con el ancho y alto, así el diseño no salta.",
          "Carga las imágenes de abajo recién cuando el usuario se acerca (carga diferida).",
        ],
      },
      {
        type: "p",
        text: "`sizes` le cuenta al navegador qué ancho ocupará la imagen: aquí, media pantalla en computadoras y la pantalla completa en celulares. Sin `sizes`, puede descargar una versión mucho más grande de lo necesario.",
      },
      {
        type: "check",
        question: "En una lista de 40 productos, ¿a qué imágenes les pondrías `preload`?",
        options: [
          "A todas, para que las 40 empiecen a descargarse apenas se abre la página.",
          "Solo a la imagen principal que se ve al entrar, la que define el LCP.",
          "A ninguna: `preload` está prohibido en listas.",
        ],
        answer: 1,
        explanation: "Precargar compite por la conexión. Si precargas 40, ninguna llega primero y el resto de la página espera. Se precarga solo la imagen principal; las demás se cargan al acercarse.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En Next.js 16 la prop `priority` quedó obsoleta: usa `preload`, o `loading=\"eager\"` si solo quieres quitar la carga diferida. Las imágenes de otros dominios deben permitirse en `images.remotePatterns` de `next.config.ts`; si no, no se muestran.",
      },
      { type: "h2", text: "next/font" },
      {
        type: "code",
        lang: "tsx",
        code: `// app/layout.tsx
import { Nunito } from "next/font/google";

const nunito = Nunito({ subsets: ["latin"], display: "swap", variable: "--font-nunito" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={nunito.variable}>
      <body>{children}</body>
    </html>
  );
}`,
      },
      {
        type: "p",
        text: "`next/font` descarga la fuente al compilar y la sirve desde tu propio sitio: el navegador no le pide nada a Google, lo que es más rápido y más privado. También calcula una fuente de respaldo con medidas parecidas, para que el texto no salte al cambiar.",
      },
      {
        type: "p",
        text: "`variable` crea una variable CSS para usar la fuente desde Tailwind o tus estilos. `subsets: [\"latin\"]` descarga solo los caracteres que necesitas, incluidas las tildes y la ñ.",
      },
      {
        type: "try",
        prompt: "Abre un sitio que uses seguido en el celular y fíjate: ¿hay algo que salte al cargar? ¿Qué imagen es la más grande al entrar? Con lo que viste, ¿qué le pondrías `preload` y qué le agregarías a las demás?",
        answer: "Lo típico: la imagen grande de arriba es la del LCP y lleva `preload`. Si algo salta, suele ser una imagen sin tamaño o un banner que aparece tarde: con `next/image` y dimensiones declaradas, el espacio queda reservado. Las imágenes de abajo conservan la carga diferida.",
      },
      {
        type: "check",
        question: "Tu Lighthouse dice que el CLS es alto y ves que el texto se mueve cuando aparece la foto de portada, que es un `img` común sin tamaño. ¿Qué cambias?",
        options: [
          "Comprimo la imagen para que pese menos y llegue antes de que el texto se acomode.",
          "Uso `next/image` con dimensiones (o una importación estática), así el espacio queda reservado.",
          "Pongo la imagen al final de la página, así el texto de arriba ya no se mueve.",
        ],
        answer: 1,
        explanation: "El salto viene de que el navegador no sabe cuánto ocupará la imagen hasta descargarla. Declarar el tamaño reserva el espacio. Comprimirla ayuda a la velocidad, pero no evita el salto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La app está pulida. En el último módulo la preparas para el mundo real: sesiones seguras, secretos, tests y despliegue. Empiezas por saber quién es cada usuario y qué puede hacer.",
      },
    ],
    keyTakeaways: [
      "`next/image` optimiza formato y tamaño, reserva el espacio y difiere las imágenes de abajo.",
      "Declara `sizes` realista y usa `preload` solo en la imagen principal.",
      "Las imágenes remotas se permiten en `images.remotePatterns`.",
      "`next/font` sirve la fuente desde tu sitio y evita saltos de diseño.",
    ],
  },

  // ───────────── En producción ─────────────
  {
    slug: "nextjs-autenticacion-y-sesiones",
    title: "Sesiones seguras y una capa de acceso a datos",
    summary: "Guarda la sesión en una cookie segura, centraliza la verificación en una capa de datos server-only y valida a dónde rediriges tras el login.",
    skillId: "nextjs",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "guardar una sesión en una cookie segura y verificar sesión y permisos junto a los datos, en una capa `server-only`.",
    blocks: [
      {
        type: "p",
        text: "El panel del dueño protege sus páginas, pero un cliente curioso descubre que cambiando el número en `/pedidos/1042` por `/pedidos/1043` ve el pedido de otra persona, con su dirección. La página verificaba que hubiera sesión, pero no **de quién** era el pedido.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Autenticación:** el usuario demuestra quién es (contraseña, passkey, Google).",
          "**Sesión:** después del login, el servidor recuerda quién es en las peticiones siguientes.",
          "**Autorización:** en cada lectura o cambio, se revisa si ese usuario puede tocar ese recurso.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En un hotel: mostrar tu documento en la recepción es la autenticación. La tarjeta de la habitación es la sesión. Que tu tarjeta abra tu habitación y no la de al lado es la autorización.",
      },
      { type: "h2", text: "La sesión en una cookie segura" },
      {
        type: "code",
        lang: "ts",
        code: `// lib/sesion.ts
import "server-only";
import { cookies } from "next/headers";

export async function crearSesion(userId: string) {
  const expira = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 días
  const token = await firmar({ userId, expira }); // firmado con una clave del servidor
  (await cookies()).set("session", token, {
    httpOnly: true, // el JavaScript del navegador no puede leerla
    secure: true,   // solo viaja por HTTPS
    sameSite: "lax", // no se envía en la mayoría de las peticiones desde otros sitios
    path: "/",
    expires: expira,
  });
}`,
      },
      {
        type: "p",
        text: "La cookie guarda un **token firmado** (por ejemplo, con la librería `jose`): si alguien cambia el `userId` a mano, la firma deja de coincidir y se rechaza. Otra opción es guardar solo un id aleatorio que apunta a una fila de sesiones en la base: permite cerrar sesiones al instante, a cambio de una consulta por petición.",
      },
      {
        type: "check",
        question: "¿Para qué sirve `httpOnly: true` en la cookie de sesión?",
        options: [
          "Para que la cookie solo viaje por HTTP y nunca por HTTPS, que la bloquearía.",
          "Para que un script inyectado en la página no pueda leer la cookie y robar la sesión.",
          "Para que la cookie dure más tiempo y la sesión no venza al cerrar el navegador ni al reiniciar.",
        ],
        answer: 1,
        explanation: "Con `httpOnly`, la cookie viaja en cada petición pero `document.cookie` no la ve. Si un atacante logra ejecutar JavaScript en tu página, no puede llevársela. Que viaje solo por HTTPS lo controla `secure`.",
      },
      { type: "h2", text: "Una capa de acceso a datos (DAL)" },
      {
        type: "term",
        term: "DAL (Data Access Layer)",
        definition: "un módulo del servidor que es el único que habla con la base de datos. Cada función verifica la sesión y los permisos antes de devolver algo.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// lib/dal.ts
import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
export const verificarSesion = cache(async () => {
  const sesion = await leerSesion(); // null si falta, es falsa o venció
  if (!sesion) redirect("/login");
  return sesion;
});
export async function getPedido(id: string) {
  const { userId } = await verificarSesion();
  const pedido = await db.pedido.findUnique({ where: { id } });
  if (!pedido || pedido.clienteId !== userId) return null; // no es suyo
  return { id: pedido.id, total: pedido.total, estado: pedido.estado };
}`,
      },
      {
        type: "p",
        text: "`verificarSesion` usa `cache` de React: aunque diez componentes la llamen, se ejecuta una vez por petición. `getPedido` revisa que el pedido sea del usuario, lo que corrige el problema del inicio, y devuelve solo los campos seguros, nunca la fila completa.",
      },
      {
        type: "term",
        term: "IDOR",
        definition: "una falla en la que cambiar un id en la URL o en una petición te deja ver o modificar datos ajenos, porque el servidor no revisa a quién pertenecen.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No verifiques solo en `layout.tsx`. Al navegar entre páginas hijas, el layout no siempre se vuelve a ejecutar, y una Server Action o un route handler ni siquiera pasan por él. Verifica en la DAL, que todos usan.",
      },
      { type: "h2", text: "Login, logout y la redirección final" },
      {
        type: "p",
        text: "El login suele ser una Server Action: compara la contraseña con un hash lento (Argon2id o bcrypt), limita los intentos, crea la sesión y redirige. Ante un error, responde siempre «Email o contraseña incorrectos», para no revelar qué cuentas existen. El logout borra la cookie.",
      },
      {
        type: "p",
        text: "Después del login, sueles volver a donde el usuario quería ir: `/login?next=/panel`. Si pasas `next` directo a `redirect()`, un atacante puede enviar `?next=https://sitio-falso.com` y usar tu dominio para engañar. Acepta solo rutas internas: que empiecen con `/` y no con `//`.",
      },
      {
        type: "try",
        prompt: "¿Cuáles de estos destinos aceptarías en `?next=`? `/panel/pedidos`, `https://evil.com`, `//evil.com`, `/\\evil.com`, `panel`.",
        answer: "Solo `/panel/pedidos`. `https://evil.com` es otro sitio; `//evil.com` el navegador lo interpreta como otro dominio; `/\\evil.com` algunos navegadores lo tratan igual que `//`; `panel` no empieza con `/`. Ante la duda, usa un destino por defecto como `/`.",
      },
      {
        type: "check",
        question: "Una Server Action `cancelarPedido(id)` llama a `verificarSesion()` y después cancela el pedido con ese `id`. ¿Qué le falta?",
        options: [
          "Nada: si ya verifica que haya sesión, el usuario puede cancelar ese pedido.",
          "Comprobar que el pedido pertenezca al usuario de la sesión antes de cancelarlo.",
          "Mover la verificación al proxy, que es donde debe revisarse quién tiene acceso.",
        ],
        answer: 1,
        explanation: "Tener sesión no significa poder tocar cualquier pedido: es el mismo IDOR del inicio. La acción (o la función de la DAL que usa) debe revisar que el pedido sea suyo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En la práctica, muchas apps usan una librería como Auth.js o Better Auth, o un servicio como Clerk, para el login. Todas siguen este mismo patrón. En la próxima lección vas a cuidar el resto de los secretos de la app.",
      },
    ],
    keyTakeaways: [
      "Distingue autenticación, sesión y autorización.",
      "La cookie de sesión va firmada, con `httpOnly`, `secure`, `sameSite` y vencimiento.",
      "Una DAL `server-only` verifica sesión y permisos en cada función y devuelve solo campos seguros.",
      "No confíes la protección al layout: verifica junto a los datos.",
      "Valida el destino de `?next=`: solo rutas internas.",
    ],
    practice: ["nextjs-redireccion-segura"],
  },
  {
    slug: "nextjs-seguridad-secretos-y-csp",
    title: "Secretos, cabeceras de seguridad y CSP",
    summary: "Evita filtrar secretos con NEXT_PUBLIC_, valida el entorno al arrancar, configura cabeceras y una CSP con nonce y aplica parches rápido.",
    skillId: "nextjs",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "evitar que un secreto llegue al navegador, configurar cabeceras de seguridad y explicar qué protege una CSP.",
    blocks: [
      {
        type: "p",
        text: "Un desarrollador necesitaba la clave de la pasarela de pagos en un componente y la renombró `NEXT_PUBLIC_PAGOS_KEY` para que «funcionara». Funcionó. Y desde ese día, cualquiera que abra las herramientas del navegador puede copiar la clave secreta de cobros.",
      },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un valor de configuración (claves, direcciones de servicios) que se define fuera del código, en el servidor o en un archivo `.env`, para no escribirlo en el repositorio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "`NEXT_PUBLIC_` es como escribir algo en la vidriera de la panadería: todo el que pasa lo lee. Sirve para el horario de atención, no para la combinación de la caja fuerte.",
      },
      { type: "h2", text: "Qué llega al navegador" },
      {
        type: "p",
        text: "Las variables que empiezan con `NEXT_PUBLIC_` se **copian dentro del JavaScript** al compilar. Son públicas y, además, quedan fijas: si las cambias en el servidor después, el navegador sigue con el valor viejo hasta que vuelvas a compilar. Las demás solo existen en el servidor.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// lib/env.ts
import "server-only";
import { z } from "zod";

export const env = z
  .object({
    DATABASE_URL: z.url(),
    SESSION_SECRET: z.string().min(32),
    PAGOS_SECRET_KEY: z.string().min(1), // sin NEXT_PUBLIC_: solo servidor
  })
  .parse(process.env); // si falta algo, falla al arrancar`,
      },
      {
        type: "p",
        text: "Validar las variables al arrancar hace que un error de configuración aparezca en el primer minuto, no cuando el primer cliente intenta pagar. Y `server-only` impide que este archivo termine importado en el cliente.",
      },
      {
        type: "check",
        question: "¿Cuál de estas variables puede llevar el prefijo `NEXT_PUBLIC_` sin riesgo?",
        options: [
          "La URL de la base de datos con usuario y contraseña, si es de solo lectura.",
          "La clave pública de un mapa pensada para usarse en el navegador.",
          "La clave secreta para firmar las sesiones.",
        ],
        answer: 1,
        explanation: "Algunas claves están diseñadas para ser públicas (y se limitan por dominio en el panel del proveedor). La base de datos y la clave de sesiones, en cambio, dan control total a quien las tenga.",
      },
      { type: "h2", text: "Cabeceras y CSP" },
      {
        type: "term",
        term: "XSS",
        definition: "un ataque en el que alguien logra que tu página ejecute un script suyo, por ejemplo escondido en un comentario, para robar datos de quien la visita.",
      },
      {
        type: "term",
        term: "CSP (Content Security Policy)",
        definition: "una cabecera que le dice al navegador de dónde puede cargar y ejecutar scripts. Si llega un script que no está permitido, el navegador lo bloquea.",
      },
      {
        type: "p",
        text: "Como Next.js agrega scripts propios en la página, la forma robusta es generar en `proxy.ts` un **nonce**: un valor aleatorio distinto en cada petición. La CSP solo permite scripts con ese nonce, y Next.js se lo pone a los suyos automáticamente. Un script inyectado no lo conoce.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// proxy.ts (resumen)
export function proxy(req: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = "default-src 'self'; script-src 'self' 'nonce-" + nonce +
    "' 'strict-dynamic'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'";
  const headers = new Headers(req.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", csp);
  const res = NextResponse.next({ request: { headers } });
  res.headers.set("Content-Security-Policy", csp);
  return res;
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un nonce exige que la página se arme en cada petición: si quedara prerenderizada, todos recibirían el mismo nonce y la protección se anula. Si necesitas páginas estáticas, usa una CSP basada en hashes o acepta la diferencia de forma consciente.",
      },
      {
        type: "list",
        items: [
          "En `headers()` de `next.config.ts`: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff` y `Referrer-Policy`.",
          "`poweredByHeader: false` para no anunciar qué framework usas.",
          "Evita `dangerouslySetInnerHTML` con texto de usuarios, salvo que lo limpies con una librería como DOMPurify.",
        ],
      },
      { type: "h2", text: "Actualizar rápido también es seguridad" },
      {
        type: "p",
        text: "Next.js y React tuvieron fallas graves: la de 2025 que permitía saltarse el middleware y, a fines de ese año, una de ejecución remota de código en el protocolo de Server Components. En ambos casos, la única defensa real fue actualizar. Activa Dependabot o Renovate y ten un proceso para aplicar parches el mismo día.",
      },
      {
        type: "try",
        prompt: "Abre tu proyecto (o imagina uno) y haz una auditoría de cinco minutos: busca variables con `NEXT_PUBLIC_`, archivos con `\"use server\"` y usos de `dangerouslySetInnerHTML`. ¿Qué revisarías en cada uno?",
        answer: "En `NEXT_PUBLIC_`: que ninguna sea un secreto. En cada `\"use server\"`: que toda acción exportada verifique sesión, permisos y valide datos. En `dangerouslySetInnerHTML`: que el contenido no venga de usuarios o esté sanitizado. Cada hallazgo es una superficie de ataque con dueño.",
      },
      {
        type: "check",
        question: "Cambiaste `NEXT_PUBLIC_API_URL` en el panel de tu hosting y reiniciaste el servidor, pero el navegador sigue llamando a la URL vieja. ¿Por qué?",
        options: [
          "Porque el navegador guardó la URL en caché y cada usuario tiene que borrar su historial.",
          "Porque las variables `NEXT_PUBLIC_` se copian en el JavaScript al compilar: hay que volver a compilar.",
          "Porque las variables del panel solo se leen una vez por día, en el próximo despliegue.",
        ],
        answer: 1,
        explanation: "El valor quedó escrito dentro del JavaScript generado por `next build`. Reiniciar no lo cambia; recompilar sí. Por eso esas variables no sirven para cambiar de entorno sin compilar otra vez.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con la app protegida, falta poder cambiarla sin miedo. En la próxima lección vas a ver qué probar con tests rápidos y qué con un navegador real.",
      },
    ],
    keyTakeaways: [
      "`NEXT_PUBLIC_` copia el valor en el JavaScript al compilar: es público y queda fijo.",
      "Valida las variables de entorno al arrancar, en un módulo `server-only`.",
      "Una CSP con nonce generado en el proxy bloquea scripts inyectados.",
      "Configura cabeceras de seguridad y aplica parches de Next.js y React apenas salen.",
    ],
  },
  {
    slug: "nextjs-testing",
    title: "Testing en Next.js: qué probar y con qué",
    summary: "Prueba la lógica y los componentes simples con Vitest, y las páginas async, formularios y redirecciones con Playwright sobre un build de producción.",
    skillId: "nextjs",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "decidir qué probar con Vitest y qué con Playwright en una app de Next.js, y escribir un test de cada tipo.",
    blocks: [
      {
        type: "p",
        text: "Cambias la función que calcula el envío y, sin darte cuenta, rompes el formulario de reseñas, que usaba la misma utilidad. Te enteras por un cliente enojado. Con tests, te habrías enterado antes de publicar.",
      },
      {
        type: "term",
        term: "Test unitario",
        definition: "una prueba automática y rápida de una pieza aislada, como una función: le das una entrada y verificas la salida.",
      },
      {
        type: "term",
        term: "Test end-to-end (E2E)",
        definition: "una prueba que abre la app en un navegador real y hace lo que haría un usuario: entrar, escribir, tocar botones, ver el resultado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En una panadería, el test unitario es probar que la masa leve bien en un bol. El E2E es que alguien entre al local, pida medialunas, pague y se las lleve calientes. Necesitas los dos: muchos de los primeros, que son baratos, y unos pocos de los segundos, que prueban el recorrido completo.",
      },
      { type: "h2", text: "Vitest para la lógica" },
      {
        type: "code",
        lang: "ts",
        code: `// lib/redireccion.test.ts
import { describe, it, expect } from "vitest";
import { destinoSeguro } from "./redireccion";

describe("destinoSeguro", () => {
  it("acepta rutas internas", () => {
    expect(destinoSeguro("/panel")).toBe("/panel");
  });
  it("rechaza otros dominios", () => {
    expect(destinoSeguro("//evil.com")).toBe("/");
  });
});`,
      },
      {
        type: "p",
        text: "La lógica pura (validaciones, cálculos, las reglas de tu DAL) se prueba con **Vitest** sin levantar Next.js. Por eso conviene que las Server Actions sean delgadas: que deleguen el trabajo en funciones que puedas probar solas.",
      },
      {
        type: "p",
        text: "Con Testing Library puedes probar Client Components y Server Components **síncronos**. Los Server Components `async` todavía no tienen buen soporte en estas herramientas: la documentación de Next.js recomienda cubrirlos con tests E2E.",
      },
      {
        type: "check",
        question: "Quieres probar una página que es un Server Component `async` y consulta la base de datos. ¿Qué herramienta eliges?",
        options: [
          "Vitest con Testing Library, renderizando la página y esperando sus datos.",
          "Un test E2E con Playwright que abre la página en un navegador.",
          "Ninguna: los Server Components no se pueden probar.",
        ],
        answer: 1,
        explanation: "Las herramientas de test unitario aún no renderizan bien componentes `async` de servidor. Un E2E los prueba como los ve el usuario, con datos, streaming y todo.",
      },
      { type: "h2", text: "Playwright para el recorrido completo" },
      {
        type: "code",
        lang: "ts",
        code: `// e2e/resena.spec.ts
import { test, expect } from "@playwright/test";

test("un cliente publica una reseña", async ({ page }) => {
  await page.goto("/productos/medialunas");
  await page.getByLabel("Tu reseña").fill("Riquísimas, como las de mi abuela");
  await page.getByRole("button", { name: "Publicar" }).click();
  await expect(page.getByText("Riquísimas, como las de mi abuela")).toBeVisible();
});`,
      },
      {
        type: "p",
        text: "Este test recorre la página real: el Server Component que carga el producto, el formulario, la Server Action y la revalidación. Busca los elementos como los encuentra una persona (por su etiqueta o su rol), así el test no se rompe si cambias una clase CSS.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Corre los E2E contra `next build && next start`, no contra `next dev`. La caché, el prerenderizado y el streaming se comportan distinto en desarrollo, y justo esos son los errores que quieres atrapar.",
      },
      {
        type: "compare",
        caption: "Repartir los tests en una app de Next.js",
        columns: ["Vitest (unitario)", "Playwright (E2E)"],
        rows: [
          { label: "Qué prueba", values: ["Funciones, validaciones, Client Components", "Páginas async, formularios, login, redirecciones"] },
          { label: "Velocidad", values: ["Milisegundos", "Segundos por test"] },
          { label: "Cuántos", values: ["Muchos", "Pocos, los recorridos clave"] },
        ],
      },
      {
        type: "try",
        prompt: "Para la tienda, elige tres recorridos que merezcan un test E2E y tres funciones que merezcan un test unitario.",
        answer: "E2E: comprar un producto de punta a punta, iniciar sesión y ver los pedidos propios, y que un usuario no pueda ver el pedido de otro. Unitarios: el cálculo del envío, la validación del destino de `?next=` y el parseo de `searchParams` del listado.",
      },
      {
        type: "check",
        question: "Tus E2E pasan en desarrollo, pero en producción una página muestra datos viejos. ¿Qué cambiarías primero en tu forma de probar?",
        options: [
          "Agregar más tests unitarios a la función de la caché para cubrir cada caso.",
          "Correr los E2E contra el build de producción (`next build && next start`).",
          "Desactivar la caché en producción para que se comporte igual que en desarrollo.",
        ],
        answer: 1,
        explanation: "La caché se comporta distinto en desarrollo, así que el problema no aparece en `next dev`. Probar contra el build reproduce lo que ven tus usuarios. Desactivar la caché esconde el problema y empeora la velocidad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con tests en verde, llega el paso final: publicar la app y mantenerla viva. En la última lección vas a ver las formas de desplegar Next.js y qué cuidar cuando corre en varias máquinas.",
      },
    ],
    keyTakeaways: [
      "La lógica pura y los componentes simples se prueban con Vitest, sin levantar Next.js.",
      "Los Server Components `async` y los recorridos completos se prueban con Playwright.",
      "Corre los E2E contra `next build && next start`, no contra `next dev`.",
      "Mantén las Server Actions delgadas para poder probar su lógica por separado.",
    ],
  },
  {
    slug: "nextjs-despliegue-y-produccion",
    title: "Desplegar y operar una app de Next.js",
    summary: "Despliega en una plataforma o en tu servidor con output standalone y Docker, cuida la caché con varias réplicas y observa errores en producción.",
    skillId: "nextjs",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "elegir una forma de despliegue, generar una imagen Docker con `standalone` y preparar la app para varias réplicas y observabilidad.",
    blocks: [
      {
        type: "p",
        text: "La tienda está lista. Ahora tiene que vivir en algún lugar donde esté prendida siempre, aguante los sábados de mucha venta y te avise si algo se rompe a las tres de la mañana. Hay varias formas de lograrlo, con más o menos trabajo de tu parte.",
      },
      {
        type: "compare",
        caption: "Tres formas de publicar una app de Next.js",
        columns: ["Plataforma gestionada", "Servidor Node.js propio", "Exportación estática"],
        rows: [
          { label: "Ejemplos", values: ["Vercel, Netlify, Railway y otras", "Docker en tu nube o un VPS", "`output: \"export\"` en un hosting de archivos"] },
          { label: "Qué funciona", values: ["Todo", "Todo", "Solo lo que no necesita servidor"] },
          { label: "Tu trabajo", values: ["Poco: conectas el repositorio", "Más: imagen, escalado, caché", "Poco, pero sin Server Actions"] },
        ],
      },
      {
        type: "p",
        text: "Todas las funciones del App Router funcionan en tu propio servidor. La diferencia es cuánta infraestructura asumes. Si eliges hacerlo tú, la pieza clave es `output: \"standalone\"`.",
      },
      {
        type: "term",
        term: "output standalone",
        definition: "una opción de `next.config.ts` que hace que `next build` genere en `.next/standalone` un servidor mínimo con solo las dependencias que realmente usa tu app.",
      },
      { type: "h2", text: "Una imagen Docker pequeña" },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
CMD ["node", "server.js"]`,
      },
      {
        type: "p",
        text: "La primera etapa instala todo y compila. La segunda copia solo el resultado: el servidor de `standalone`, los archivos estáticos y `public/`, que no vienen incluidos porque lo ideal es servirlos desde una CDN. La imagen final corre como usuario `node`, no como administrador.",
      },
      {
        type: "check",
        question: "Tu contenedor arranca, pero la página sale sin estilos y sin JavaScript. ¿Qué es lo más probable?",
        options: [
          "Que falta instalar React en la imagen final, así el navegador no puede hidratar.",
          "Que no copiaste `.next/static` (y `public/`) junto al servidor de `standalone`.",
          "Que el puerto 3000 está ocupado y los estilos se sirven por otro.",
        ],
        answer: 1,
        explanation: "`standalone` incluye el servidor y sus dependencias, pero no los archivos estáticos. Sin `.next/static`, el HTML llega pero sus estilos y scripts dan 404.",
      },
      { type: "h2", text: "Varias réplicas: que todas digan lo mismo" },
      {
        type: "term",
        term: "Réplica",
        definition: "una copia más de tu app corriendo al mismo tiempo, detrás de un balanceador que reparte las peticiones entre todas.",
      },
      {
        type: "p",
        text: "Con una sola copia, la caché vive en su memoria y todo cuadra. Con tres, una revalida el precio y las otras dos siguen mostrando el viejo. Para eso existe `\"use cache: remote\"` con un **cache handler** compartido (por ejemplo, sobre Redis) configurado en `cacheHandlers`.",
      },
      {
        type: "list",
        items: [
          "Define la misma `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` en todas las réplicas, para que todas entiendan las Server Actions.",
          "Configura `deploymentId` para que un navegador con la versión anterior detecte el cambio en lugar de pedir archivos que ya no existen.",
          "Sirve `/_next/static` desde una CDN con caché larga: sus nombres cambian en cada versión.",
          "Si hay un Nginx delante, desactiva el buffering, o el streaming llega todo junto al final.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "La optimización de imágenes consume CPU en tu servidor. Con mucho tráfico, pon una CDN delante de `/_next/image` o usa un servicio externo de imágenes.",
      },
      { type: "h2", text: "Saber qué pasa: observabilidad" },
      {
        type: "code",
        lang: "ts",
        code: `// instrumentation.ts (en la raíz)
import type { Instrumentation } from "next";

export async function register() {
  // se ejecuta una vez al arrancar: aquí inicializas OpenTelemetry
}

export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  console.error(JSON.stringify({ msg: "request_error", path: request.path, route: context.routePath }));
};`,
      },
      {
        type: "p",
        text: "`instrumentation.ts` tiene dos ganchos: `register()`, que corre al arrancar el servidor (ideal para OpenTelemetry, que registra cuánto tarda cada petición), y `onRequestError`, que Next.js llama con cada error del servidor. Desde ahí lo envías a Sentry o a tus logs.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Errores frecuentes al publicar: no probar el build antes; esperar que una `NEXT_PUBLIC_` cambie sin recompilar; no decirle a Node cuánta memoria tiene el contenedor (`--max-old-space-size`); y no exponer un endpoint barato como `/api/salud` para que la plataforma sepa si la app está viva.",
      },
      {
        type: "check",
        question: "Tienes tres réplicas. El dueño cambia un precio, se llama a `updateTag` y solo una réplica muestra el precio nuevo. ¿Qué falta?",
        options: [
          "Llamar a `updateTag` tres veces seguidas, una por cada réplica que esté corriendo.",
          "Una caché compartida entre réplicas, como `\"use cache: remote\"` con un cache handler sobre Redis.",
          "Bajar el `cacheLife` a `seconds` en toda la app, así las réplicas se actualizan solas.",
        ],
        answer: 1,
        explanation: "Cada réplica tiene su propia memoria: la invalidación solo llegó a la que atendió la petición. Con una caché compartida, todas leen y borran en el mismo lugar. Bajar los tiempos solo disimula el problema.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: puedes construir, proteger, probar y publicar una app de Next.js. El siguiente paso es practicar: resuelve los ejercicios de la ruta y arma un proyecto propio, como la tienda de este recorrido, de punta a punta.",
      },
    ],
    keyTakeaways: [
      "Puedes publicar en una plataforma gestionada, en tu servidor con Node.js o como sitio estático.",
      "`output: \"standalone\"` genera un servidor mínimo; copia aparte `.next/static` y `public/`.",
      "Con varias réplicas: caché compartida, misma clave de Server Actions y `deploymentId`.",
      "`instrumentation.ts` inicializa la telemetría y recibe cada error con `onRequestError`.",
    ],
  },
];

export default lessons;
