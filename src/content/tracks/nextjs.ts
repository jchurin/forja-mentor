import type { Track } from "../types";

const track: Track = {
  slug: "nextjs",
  title: "Next.js App Router de cero a producción",
  description:
    "Domina Next.js 15/16 con el App Router: rutas, Server Components, caché, Server Actions, SEO, seguridad y despliegue propio o en la nube.",
  kind: "tecnologia",
  icon: "▲",
  skillIds: ["nextjs"],
  lessons: [
    // ───────────────────────── FUNDAMENTOS ─────────────────────────
    {
      slug: "nextjs-app-router-estructura-y-convenciones",
      title: "El App Router: estructura del proyecto y convenciones de archivos",
      summary:
        "Crea un proyecto Next.js 16, entiende la carpeta app y las convenciones de archivos que convierten carpetas en rutas, layouts y estados.",
      skillId: "nextjs",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Next.js es un framework de React que resuelve lo que React deja abierto a propósito: el enrutamiento, el renderizado en servidor, la obtención de datos, la caché, la optimización de recursos y el empaquetado. Desde la versión 13 su modelo principal es el **App Router**, basado en React Server Components, y en las versiones 15 y 16 se consolidó como la forma recomendada de construir aplicaciones nuevas. El antiguo **Pages Router** (`pages/`) sigue funcionando, pero no recibe las novedades importantes.",
        },
        { type: "h2", text: "Crear un proyecto" },
        {
          type: "p",
          text: "La forma más rápida de empezar es `create-next-app`. En Next.js 16 el asistente propone TypeScript, ESLint o Biome, Tailwind CSS, la carpeta `src/` y el App Router por defecto. **Turbopack** es ahora el empaquetador por defecto tanto en desarrollo como en `next build`, y necesitas Node.js 20.9 o superior.",
        },
        {
          type: "code",
          lang: "bash",
          code: `npx create-next-app@latest mi-tienda --ts --app --src-dir --tailwind
cd mi-tienda
npm run dev      # servidor de desarrollo en http://localhost:3000
npm run build    # compilación de producción (Turbopack)
npm run start    # sirve la compilación de producción`,
          caption: "Comandos básicos del ciclo de vida de un proyecto.",
        },
        { type: "h2", text: "La carpeta app: carpetas son rutas" },
        {
          type: "p",
          text: "En el App Router, **cada carpeta dentro de `app/` es un segmento de la URL**, pero una carpeta solo se vuelve pública cuando contiene un archivo `page.tsx` (o `route.ts` para una API). Eso te permite colocar componentes, utilidades y tests junto a la ruta que los usa sin exponerlos por accidente: la colocación (colocation) es segura.",
        },
        {
          type: "code",
          lang: "text",
          code: `src/
├─ app/
│  ├─ layout.tsx          ← layout raíz (obligatorio: define <html> y <body>)
│  ├─ page.tsx            ← "/"
│  ├─ globals.css
│  ├─ not-found.tsx       ← 404 de toda la app
│  ├─ blog/
│  │  ├─ page.tsx         ← "/blog"
│  │  ├─ loading.tsx      ← fallback de Suspense mientras carga
│  │  ├─ error.tsx        ← límite de error del segmento
│  │  └─ [slug]/
│  │     └─ page.tsx      ← "/blog/:slug"
│  ├─ api/
│  │  └─ salud/route.ts   ← "/api/salud" (route handler)
│  └─ _componentes/       ← carpeta privada: nunca se vuelve ruta
├─ lib/                   ← lógica compartida (acceso a datos, utilidades)
└─ proxy.ts               ← se ejecuta antes de cada petición (antes middleware.ts)
public/                   ← archivos estáticos servidos tal cual
next.config.ts`,
        },
        { type: "h2", text: "Los archivos especiales" },
        {
          type: "list",
          items: [
            "`layout.tsx`: envuelve a sus hijos y **se conserva entre navegaciones**; no se vuelve a montar al cambiar de página dentro del segmento.",
            "`page.tsx`: la interfaz única de una ruta; sin él la carpeta no es navegable.",
            "`loading.tsx`: crea automáticamente un `Suspense` alrededor de la página con este fallback.",
            "`error.tsx`: un límite de error de React para el segmento; debe ser Client Component.",
            "`not-found.tsx`: lo que se muestra al llamar a `notFound()` o cuando ninguna ruta coincide.",
            "`template.tsx`: como un layout, pero se vuelve a montar en cada navegación (útil para animaciones de entrada).",
            "`route.ts`: un endpoint HTTP que exporta funciones `GET`, `POST`, etc.",
            "`default.tsx`, `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, `icon.png`: convenciones para rutas paralelas y metadatos.",
          ],
        },
        {
          type: "p",
          text: "Next.js anida estos archivos en un orden fijo: `layout` envuelve a `template`, que envuelve al límite de `error`, que envuelve al `Suspense` de `loading`, que envuelve a `not-found` y finalmente a `page`. Conocer esa jerarquía explica por qué un `error.tsx` no captura errores de su propio `layout.tsx`: el límite está **dentro** del layout, así que para eso necesitas el `error.tsx` del segmento padre o `global-error.tsx`.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Mi Tienda", template: "%s | Mi Tienda" },
  description: "Productos artesanales con envío a todo el país.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}`,
          caption: "El layout raíz es el único lugar donde se declaran las etiquetas html y body.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Usa carpetas con guion bajo (`_componentes`) para código interno y el alias `@/` (configurado en `tsconfig.json`) para importar desde `src/`. Evitarás rutas relativas del tipo `../../../lib`.",
        },
        { type: "h2", text: "next.config.ts" },
        {
          type: "p",
          text: "La configuración vive en `next.config.ts`, tipada con `NextConfig`. Ahí activas funciones como `cacheComponents`, defines dominios de imágenes remotas, redirecciones, cabeceras o el modo de salida `standalone` para Docker. Mantén ese archivo pequeño: cada opción experimental es una decisión que tu equipo debe entender al actualizar de versión.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: { remotePatterns: [new URL("https://cdn.mitienda.com/**")] },
};

export default nextConfig;`,
        },
      ],
      keyTakeaways: [
        "El App Router convierte carpetas de `app/` en segmentos de URL; solo `page.tsx` o `route.ts` las hace públicas.",
        "`layout.tsx` persiste entre navegaciones; `template.tsx` se vuelve a montar.",
        "`loading.tsx` y `error.tsx` crean límites de Suspense y de error por segmento.",
        "Next.js 16 usa Turbopack por defecto y requiere Node.js 20.9+.",
      ],
    },
    {
      slug: "nextjs-layouts-paginas-y-rutas-dinamicas",
      title: "Layouts, páginas, grupos de rutas y rutas dinámicas",
      summary:
        "Diseña la jerarquía de tu app con layouts anidados, grupos de rutas, segmentos dinámicos, catch-all y generateStaticParams.",
      skillId: "nextjs",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La estructura de carpetas del App Router no es solo una tabla de rutas: es también la **jerarquía de interfaz** de tu aplicación. Cada layout envuelve a todo lo que está debajo, así que decidir dónde colocar un layout es decidir qué partes de la pantalla sobreviven a una navegación y qué datos se cargan una sola vez.",
        },
        { type: "h2", text: "Layouts anidados" },
        {
          type: "p",
          text: "Un `layout.tsx` en `app/panel/` envuelve a `/panel`, `/panel/pedidos` y `/panel/ajustes`. Cuando el usuario navega entre ellas, Next.js solo vuelve a renderizar la página que cambia; la barra lateral del layout conserva su estado (por ejemplo, un menú abierto) y no repite sus peticiones. Por eso los layouts son ideales para navegación, shells y datos compartidos, pero **no reciben `searchParams`**: si un dato depende de la query string, pertenece a la página.",
        },
        { type: "h2", text: "Grupos de rutas" },
        {
          type: "p",
          text: "Una carpeta entre paréntesis, como `(marketing)`, es un **grupo de rutas**: organiza el código y permite layouts distintos sin aparecer en la URL. Es el patrón típico para separar el sitio público del panel autenticado.",
        },
        {
          type: "code",
          lang: "text",
          code: `app/
├─ (marketing)/
│  ├─ layout.tsx        ← cabecera pública y pie de página
│  ├─ page.tsx          ← "/"
│  └─ precios/page.tsx  ← "/precios"
└─ (app)/
   ├─ layout.tsx        ← barra lateral del panel
   └─ panel/page.tsx    ← "/panel"`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Dos grupos no pueden resolver la misma URL: `(marketing)/acerca/page.tsx` y `(app)/acerca/page.tsx` producen un error de compilación. Y si cada grupo tiene su propio layout raíz con html y body, navegar entre ellos provoca una recarga completa.",
        },
        { type: "h2", text: "Segmentos dinámicos" },
        {
          type: "p",
          text: "Los corchetes definen parámetros. Hay tres variantes y conviene distinguirlas bien porque cambian qué URLs coinciden y qué forma tiene el parámetro:",
        },
        {
          type: "list",
          items: [
            "`[slug]`: exactamente un segmento. `/blog/hola` da `{ slug: \"hola\" }`.",
            "`[...partes]` (catch-all): uno o más segmentos. `/docs/a/b` da `{ partes: [\"a\", \"b\"] }`, pero `/docs` no coincide.",
            "`[[...partes]]` (catch-all opcional): cero o más. También coincide `/docs`, con `partes` indefinido.",
          ],
        },
        {
          type: "p",
          text: "Desde Next.js 15, `params` y `searchParams` son **Promesas**. Esto permite que Next.js empiece a renderizar las partes que no dependen de ellos antes de conocer la petición. En páginas asíncronas basta con `await`; en Client Components usas `use()` de React o los hooks `useParams` y `useSearchParams`. Next.js genera además el tipo global `PageProps<\"/ruta\">` para no escribir los tipos a mano.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `// app/blog/[slug]/page.tsx
import { notFound } from "next/navigation";
import { getPost, getAllSlugs } from "@/lib/posts";

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.body}</div>
    </article>
  );
}`,
          caption: "Página dinámica con prerenderizado de los slugs conocidos en tiempo de compilación.",
        },
        { type: "h2", text: "generateStaticParams y rutas desconocidas" },
        {
          type: "p",
          text: "`generateStaticParams` devuelve la lista de parámetros que Next.js debe prerenderizar al compilar. Los slugs que no estén en la lista se generan bajo demanda en la primera visita y luego se cachean. Si quieres que cualquier slug no listado responda 404, exporta `export const dynamicParams = false`. Para catálogos enormes, devuelve solo los elementos más visitados y deja el resto bajo demanda: tus compilaciones seguirán siendo rápidas.",
        },
        { type: "h2", text: "Navegación" },
        {
          type: "p",
          text: "Para enlaces internos usa `Link` de `next/link`: hace navegación en el cliente y **precarga** las rutas visibles en el viewport en producción. Para navegar desde código en el cliente, `useRouter()` de `next/navigation` expone `push`, `replace`, `back` y `refresh`. En el servidor, `redirect()` y `notFound()` interrumpen el renderizado lanzando una excepción especial, así que no los envuelvas en un `try/catch` que se trague el error.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import Link from "next/link";

export function MenuDocs({ secciones }: { secciones: { slug: string; titulo: string }[] }) {
  return (
    <nav aria-label="Documentación">
      {secciones.map((s) => (
        <Link key={s.slug} href={"/docs/" + s.slug}>{s.titulo}</Link>
      ))}
    </nav>
  );
}`,
        },
        {
          type: "p",
          text: "Existen además las **rutas paralelas** (`@modal`, `@analitica`), que renderizan varias páginas en el mismo layout como slots, y las **rutas interceptadas** (`(.)foto/[id]`), que muestran una ruta dentro de un modal sin perder el contexto. Son potentes para galerías y paneles, pero añaden complejidad: úsalas cuando el requisito de UX lo justifique.",
        },
      ],
      keyTakeaways: [
        "Los layouts persisten entre navegaciones y no reciben `searchParams`.",
        "Los grupos `(nombre)` organizan y cambian layouts sin afectar la URL.",
        "`[x]` es un segmento, `[...x]` uno o más y `[[...x]]` cero o más.",
        "`params` y `searchParams` son Promesas desde Next.js 15: usa `await` o `use()`.",
        "`generateStaticParams` prerenderiza rutas dinámicas; `dynamicParams = false` devuelve 404 al resto.",
      ],
    },
    {
      slug: "nextjs-server-components-y-client-components",
      title: "Server Components y Client Components",
      summary:
        "Entiende dónde se ejecuta cada componente, cuándo usar 'use client', cómo pasar props serializables y cómo evitar fugas al navegador.",
      skillId: "nextjs",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En el App Router **todos los componentes son Server Components por defecto**. Se ejecutan en el servidor (en la compilación o en cada petición), pueden ser `async`, acceden directamente a la base de datos o a secretos y envían al navegador solo el resultado serializado, no su código. Los Client Components son los de siempre: se prerenderizan en el servidor a HTML y luego se **hidratan** en el navegador para responder a eventos y mantener estado.",
        },
        { type: "h2", text: "Qué puede hacer cada uno" },
        {
          type: "list",
          items: [
            "**Server Components**: `async/await`, acceso a base de datos, sistema de archivos, variables de entorno privadas, librerías pesadas que no quieres enviar al cliente. No pueden usar `useState`, `useEffect`, manejadores como `onClick` ni APIs del navegador.",
            "**Client Components**: estado, efectos, eventos, `localStorage`, `window`, hooks de terceros y Context. Su código JavaScript forma parte del bundle que descarga el usuario.",
          ],
        },
        { type: "h2", text: "La frontera 'use client'" },
        {
          type: "p",
          text: "La directiva `\"use client\"` al inicio de un archivo marca una **frontera**: ese módulo y todo lo que importe pasan al bundle del cliente. No hace falta ponerla en cada componente interactivo, solo en el punto de entrada. La estrategia ganadora es mantener las páginas y layouts como Server Components y empujar la interactividad hacia las hojas del árbol: un botón, un formulario, un carrusel.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `// app/productos/[id]/page.tsx  (Server Component)
import { db } from "@/lib/db";
import { BotonFavorito } from "./boton-favorito";

export default async function Producto(props: PageProps<"/productos/[id]">) {
  const { id } = await props.params;
  const producto = await db.producto.findUnique({ where: { id } });
  if (!producto) return <p>No existe.</p>;
  return (
    <main>
      <h1>{producto.nombre}</h1>
      <p>{producto.descripcion}</p>
      <BotonFavorito productoId={producto.id} inicial={producto.esFavorito} />
    </main>
  );
}

// app/productos/[id]/boton-favorito.tsx  (Client Component)
"use client";
import { useState } from "react";

export function BotonFavorito({ productoId, inicial }: { productoId: string; inicial: boolean }) {
  const [fav, setFav] = useState(inicial);
  return (
    <button aria-pressed={fav} onClick={() => setFav((f) => !f)}>
      {fav ? "Quitar de favoritos" : "Agregar a favoritos"}
    </button>
  );
}`,
          caption: "La consulta y el ORM se quedan en el servidor; solo el botón viaja al navegador.",
        },
        { type: "h2", text: "Props serializables y composición" },
        {
          type: "p",
          text: "Lo que un Server Component pasa a un Client Component cruza la red, así que debe ser **serializable**: strings, números, objetos planos, arrays, `Date`, `Map`, `Set`, Promesas y JSX. No puedes pasar funciones normales ni instancias de clases (salvo Server Actions, que se serializan como referencias). Además, un Client Component no puede importar un Server Component, pero sí puede **recibirlo como `children`** o como prop: así un proveedor de tema o un modal interactivo envuelve contenido que se sigue renderizando en el servidor.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `// app/layout.tsx (servidor)
import { ProveedorTema } from "./proveedor-tema"; // "use client" dentro
import { Carrito } from "./carrito";              // Server Component async

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <ProveedorTema>
          <Carrito />
          {children}
        </ProveedorTema>
      </body>
    </html>
  );
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cualquier dato que pases como prop a un Client Component termina en el HTML y en el payload RSC, visible para el usuario. Nunca pases el objeto completo del usuario de la base de datos con su hash de contraseña: selecciona solo los campos que la interfaz necesita.",
        },
        { type: "h2", text: "server-only y client-only" },
        {
          type: "p",
          text: "Para garantizar que un módulo con secretos nunca se importe desde el cliente, agrega `import \"server-only\"` en su primera línea. Si alguien lo importa en un Client Component, la compilación falla con un mensaje claro en lugar de filtrar código al navegador. El paquete simétrico `client-only` protege módulos que dependen de `window`.",
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "Poner `\"use client\"` en el layout raíz \"para que funcione\": convierte toda la app en cliente y pierdes las ventajas del servidor.",
            "Usar `useEffect` + `fetch` para datos que podrías leer directamente en un Server Component.",
            "Leer `window` durante el render de un Client Component: también se ejecuta en el servidor al prerenderizar, así que hazlo en un efecto.",
            "Importar una librería de iconos completa en un Client Component; en el servidor su peso no afecta al bundle.",
          ],
        },
      ],
      keyTakeaways: [
        "Los componentes son de servidor por defecto; `\"use client\"` marca una frontera hacia el bundle del cliente.",
        "Empuja la interactividad a las hojas del árbol y mantén páginas y layouts en el servidor.",
        "Las props hacia Client Components deben ser serializables y nunca contener secretos.",
        "Los Client Components pueden recibir Server Components como `children`.",
        "`import \"server-only\"` hace fallar la compilación si un módulo privado llega al cliente.",
      ],
    },

    // ───────────────────────── INTERMEDIO ─────────────────────────
    {
      slug: "nextjs-data-fetching-cache-y-revalidacion",
      title: "Data fetching, caché y revalidación",
      summary:
        "Obtén datos en Server Components, usa Cache Components con 'use cache', cacheLife y cacheTag, y revalida con revalidateTag y updateTag.",
      skillId: "nextjs",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La caché ha sido históricamente lo más confuso de Next.js. La buena noticia es que desde la versión 15 el comportamiento por defecto es predecible: **nada se cachea si no lo pides**. `fetch` ya no se cachea automáticamente y los route handlers `GET` son dinámicos. Next.js 16 introduce **Cache Components**, un modelo explícito basado en la directiva `\"use cache\"`.",
        },
        { type: "h2", text: "Obtener datos en el servidor" },
        {
          type: "p",
          text: "En un Server Component simplemente esperas la promesa: `fetch`, un ORM, el SDK de tu CMS. Para evitar cascadas, lanza las peticiones independientes en paralelo con `Promise.all` y no las encadenes con `await` sucesivos. Si varios componentes del mismo render piden el mismo dato, envuelve la función con `cache` de React para deduplicarla durante esa petición.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { cache } from "react";
import { db } from "@/lib/db";

export const getUsuario = cache(async (id: string) => {
  return db.usuario.findUnique({ where: { id } });
});

export default async function Panel() {
  // en paralelo, no en cascada
  const [ventas, pedidos] = await Promise.all([getVentas(), getPedidosRecientes()]);
  return <Resumen ventas={ventas} pedidos={pedidos} />;
}`,
        },
        { type: "h2", text: "Cache Components y 'use cache'" },
        {
          type: "p",
          text: "Con `cacheComponents: true` en `next.config.ts`, marcas como cacheable una función, un componente o un archivo entero con `\"use cache\"`. Los argumentos y las variables capturadas forman parte de la **clave de caché**, de modo que `getProducto(\"a\")` y `getProducto(\"b\")` se guardan por separado. Con `cacheLife` defines cuánto vive la entrada y con `cacheTag` le asignas etiquetas para invalidarla después.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// lib/catalogo.ts
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";

export async function getProducto(id: string) {
  "use cache";
  cacheLife("hours");          // perfiles: default, seconds, minutes, hours, days, weeks, max
  cacheTag("productos", "producto-" + id);
  return db.producto.findUnique({ where: { id } });
}`,
        },
        {
          type: "p",
          text: "Un perfil de `cacheLife` combina tres tiempos: `stale` (cuánto puede el cliente usar el valor sin preguntar), `revalidate` (a partir de cuándo el servidor regenera en segundo plano mientras sigue sirviendo el valor viejo, el clásico **stale-while-revalidate**) y `expire` (cuándo el valor ya no se puede servir y hay que esperar uno nuevo). También puedes pasar un objeto con esos campos o definir perfiles propios en la configuración.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Dentro de `\"use cache\"` no puedes leer `cookies()`, `headers()` ni `searchParams`: el resultado se compartiría entre usuarios. Lee esos valores fuera y pásalos como argumentos, o usa `\"use cache: private\"` para datos por usuario, que nunca se guardan en la caché compartida del servidor.",
        },
        { type: "h2", text: "Revalidar después de una mutación" },
        {
          type: "list",
          items: [
            "`revalidateTag(\"productos\", \"max\")`: marca como obsoletas las entradas con esa etiqueta; la próxima visita recibe el valor viejo mientras se regenera. En Next.js 16 debes pasar un segundo argumento (un perfil de `cacheLife`); la forma de un solo argumento está obsoleta.",
            "`updateTag(\"producto-42\")`: solo en Server Actions; expira la entrada al instante para que el usuario vea su propio cambio (semántica de **leer lo que escribiste**).",
            "`revalidatePath(\"/productos\")`: invalida todo lo asociado a una ruta; cómodo pero menos preciso que las etiquetas.",
            "`refresh()`: vuelve a pedir los datos no cacheados de la página actual desde una Server Action.",
          ],
        },
        { type: "h2", text: "El modelo anterior sigue existiendo" },
        {
          type: "p",
          text: "Sin `cacheComponents`, sigues usando las opciones clásicas: `fetch(url, { cache: \"force-cache\" })`, `fetch(url, { next: { revalidate: 60, tags: [\"productos\"] } })` y `export const revalidate = 60` a nivel de segmento (lo que antes se llamaba ISR). Muchas bases de código en producción usan este modelo; entenderlo te permitirá migrar con calma. La idea central es la misma: decide **explícitamente** qué es estático, qué se regenera cada cierto tiempo y qué es dinámico por petición.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// Modelo clásico (sin cacheComponents)
export const revalidate = 300; // regenera la página como máximo cada 5 minutos

export default async function Precios() {
  const res = await fetch("https://api.mitienda.com/precios", {
    next: { revalidate: 60, tags: ["precios"] },
  });
  if (!res.ok) throw new Error("No se pudieron cargar los precios");
  const precios: { plan: string; usd: number }[] = await res.json();
  return <TablaPrecios precios={precios} />;
}`,
        },
        {
          type: "p",
          text: "Una regla práctica: cachea con etiquetas granulares todo lo que sea igual para todos los usuarios (catálogo, artículos, configuración), y deja dinámico lo personal (carrito, sesión). Cuando un cambio en el CMS deba verse pronto, usa un webhook que llame a un route handler protegido con un secreto y ejecute `revalidateTag`.",
        },
      ],
      keyTakeaways: [
        "Desde Next.js 15 nada se cachea por defecto: la caché es explícita.",
        "`\"use cache\"` cachea funciones o componentes; los argumentos forman la clave.",
        "`cacheLife` define stale, revalidate y expire; `cacheTag` permite invalidar con precisión.",
        "`revalidateTag` aplica stale-while-revalidate; `updateTag` expira al instante desde una Server Action.",
        "Nunca leas cookies o headers dentro de un ámbito cacheado compartido.",
      ],
    },
    {
      slug: "nextjs-server-actions-y-formularios",
      title: "Server Actions y formularios",
      summary:
        "Muta datos con Server Actions, valida con Zod, muestra estados con useActionState y useFormStatus y aplica mejora progresiva.",
      skillId: "nextjs",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Las **Server Actions** (en React se llaman Server Functions) son funciones asíncronas marcadas con `\"use server\"` que se ejecutan en el servidor pero puedes invocar desde el cliente como si fueran locales. Next.js crea para cada una un endpoint `POST` con un identificador interno y se encarga de la serialización. Son la forma idiomática de crear, editar y borrar datos en el App Router.",
        },
        { type: "h2", text: "Una acción con un formulario" },
        {
          type: "p",
          text: "Cuando pasas una acción a la prop `action` de un `form`, el formulario funciona **incluso sin JavaScript**: el navegador envía un POST normal. Cuando el JS ya cargó, React intercepta el envío, llama a la acción y actualiza la interfaz sin recargar. Eso es mejora progresiva gratis.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// app/tareas/acciones.ts
"use server";
import { z } from "zod";
import { updateTag } from "next/cache";
import { verificarSesion } from "@/lib/dal";
import { db } from "@/lib/db";

const EsquemaTarea = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio").max(120),
});

export type EstadoTarea = { ok: boolean; errores?: Record<string, string[]> };

export async function crearTarea(_prev: EstadoTarea, formData: FormData): Promise<EstadoTarea> {
  const sesion = await verificarSesion();            // 1) autenticación
  const datos = EsquemaTarea.safeParse({ titulo: formData.get("titulo") });
  if (!datos.success) {                              // 2) validación
    return { ok: false, errores: z.flattenError(datos.error).fieldErrors };
  }
  await db.tarea.create({ data: { ...datos.data, usuarioId: sesion.userId } });
  updateTag("tareas-" + sesion.userId);              // 3) revalidación
  return { ok: true };
}`,
          caption: "Autenticar, validar, mutar y revalidar: el esqueleto de toda acción.",
        },
        { type: "h2", text: "Estado del formulario en el cliente" },
        {
          type: "p",
          text: "`useActionState` de React envuelve una acción y te devuelve el último estado que retornó, una versión de la acción para el formulario y un booleano `pending`. `useFormStatus` de `react-dom`, usado dentro de un componente hijo del `form`, informa si ese formulario se está enviando: ideal para deshabilitar el botón.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { crearTarea, type EstadoTarea } from "./acciones";

function BotonEnviar() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "Guardando…" : "Agregar"}</button>;
}

export function FormTarea() {
  const [estado, accion] = useActionState<EstadoTarea, FormData>(crearTarea, { ok: false });
  return (
    <form action={accion}>
      <label htmlFor="titulo">Título</label>
      <input id="titulo" name="titulo" aria-describedby="titulo-error" />
      <p id="titulo-error" aria-live="polite">{estado.errores?.titulo?.[0]}</p>
      <BotonEnviar />
    </form>
  );
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Una Server Action es un **endpoint público**. Cualquiera puede invocarla con un POST armado a mano aunque el botón esté oculto en tu interfaz. Verifica sesión y permisos y valida la entrada dentro de cada acción, no en el componente que la usa.",
        },
        { type: "h2", text: "Redirecciones, errores y actualizaciones optimistas" },
        {
          type: "list",
          items: [
            "Llama a `redirect(\"/tareas\")` **fuera** de cualquier `try/catch`: funciona lanzando una excepción especial.",
            "Devuelve errores esperados (validación, duplicados) como datos; lanza solo los inesperados para que los capture `error.tsx`.",
            "Usa `useOptimistic` para mostrar el resultado antes de que responda el servidor y revertir si falla.",
            "Las acciones también se pueden invocar desde un `onClick` o un efecto, envueltas en `startTransition`.",
          ],
        },
        { type: "h2", text: "Límites y configuración" },
        {
          type: "p",
          text: "Por defecto el cuerpo de una acción se limita a 1 MB (`serverActions.bodySizeLimit`). Next.js compara las cabeceras `Origin` y `Host` para mitigar CSRF; si tu app está detrás de un proxy con otro dominio, declara los orígenes en `serverActions.allowedOrigins`. Las acciones se ejecutan de una en una por cliente, así que no las uses para leer datos: para eso están los Server Components y, si necesitas una API, los route handlers.",
        },
        {
          type: "p",
          text: "Un último detalle: si defines una acción en línea dentro de un Server Component y captura variables, Next.js cifra esos valores al enviarlos al cliente. Aun así, trata cualquier argumento como no confiable: el cifrado protege la confidencialidad, no reemplaza tu validación.",
        },
        {
          type: "p",
          text: "En cuanto a organización, agrupa las acciones de cada dominio en un archivo `acciones.ts` con `\"use server\"` en la primera línea, junto a la ruta que las usa o en `lib/`. Mantén cada acción delgada: que delegue la lógica de negocio en funciones de la capa de datos que puedas probar de forma aislada con Vitest, sin levantar Next.js.",
        },
      ],
      keyTakeaways: [
        "Las Server Actions son funciones `\"use server\"` expuestas como endpoints POST.",
        "Un `form` con `action` funciona sin JavaScript gracias a la mejora progresiva.",
        "Toda acción debe autenticar, autorizar, validar, mutar y revalidar.",
        "`useActionState` y `useFormStatus` gestionan el estado y el envío del formulario.",
        "`redirect()` va fuera de `try/catch`; los errores esperados se devuelven como datos.",
      ],
    },
    {
      slug: "nextjs-route-handlers-y-proxy",
      title: "Route handlers y proxy (antes middleware)",
      summary:
        "Crea APIs con route handlers, maneja webhooks y usa proxy.ts para redirecciones, reescrituras y cabeceras antes de renderizar.",
      skillId: "nextjs",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "No todo en una app web es una página. Necesitas endpoints para webhooks de pagos, para una app móvil, para feeds RSS o para que un CMS dispare una revalidación. En el App Router eso son los **route handlers**: archivos `route.ts` que exportan una función por método HTTP usando las APIs estándar `Request` y `Response`.",
        },
        { type: "h2", text: "Un route handler" },
        {
          type: "code",
          lang: "ts",
          code: `// app/api/productos/[id]/route.ts
import { NextResponse, type NextRequest } from "next/server";
import { getProducto } from "@/lib/catalogo";

export async function GET(_req: NextRequest, ctx: RouteContext<"/api/productos/[id]">) {
  const { id } = await ctx.params;
  const producto = await getProducto(id);
  if (!producto) {
    return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  }
  return NextResponse.json(producto, {
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
  });
}`,
          caption: "Igual que en las páginas, params es una Promesa.",
        },
        {
          type: "p",
          text: "Un `route.ts` no puede convivir con un `page.tsx` en la misma carpeta, porque ambos responderían a la misma URL. Puedes exportar `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD` y `OPTIONS`; si llega un método no exportado, Next.js responde 405. Desde la versión 15 los `GET` no se cachean por defecto.",
        },
        { type: "h2", text: "Webhooks: verifica la firma" },
        {
          type: "p",
          text: "Un webhook es una puerta abierta a internet. Lee el cuerpo **crudo** con `req.text()` (la firma se calcula sobre los bytes exactos), verifica la firma con el secreto del proveedor usando una comparación de tiempo constante y responde rápido; si el trabajo es pesado, encólalo. Para revalidaciones disparadas desde un CMS, exige un secreto en una cabecera y llama a `revalidateTag`.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// app/api/revalidar/route.ts
import { revalidateTag } from "next/cache";
import { timingSafeEqual } from "node:crypto";

export async function POST(req: Request) {
  const recibido = Buffer.from(req.headers.get("x-revalidate-secret") ?? "");
  const esperado = Buffer.from(process.env.REVALIDATE_SECRET ?? "");
  if (esperado.length === 0 || recibido.length !== esperado.length || !timingSafeEqual(recibido, esperado)) {
    return new Response("No autorizado", { status: 401 });
  }
  const { tag } = (await req.json()) as { tag?: string };
  if (!tag || !/^[a-z0-9-]{1,64}$/.test(tag)) return new Response("Tag inválida", { status: 400 });
  revalidateTag(tag, "max");
  return Response.json({ revalidado: tag });
}`,
        },
        { type: "h2", text: "proxy.ts: la capa antes del render" },
        {
          type: "p",
          text: "En Next.js 16, `middleware.ts` pasó a llamarse **`proxy.ts`** y su función exportada, `proxy`. El cambio de nombre aclara su propósito: es una capa de red que se ejecuta antes de que la petición llegue a tus rutas, ahora en el runtime de Node.js. Sirve para redirecciones según idioma o país, reescrituras para A/B testing, cabeceras de seguridad y **comprobaciones optimistas** de sesión (¿existe la cookie?). Existe un codemod oficial para migrar.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// src/proxy.ts
import { NextResponse, type NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  const tieneSesion = req.cookies.has("session");
  if (req.nextUrl.pathname.startsWith("/panel") && !tieneSesion) {
    const login = new URL("/login", req.url);
    login.searchParams.set("next", req.nextUrl.pathname);
    return NextResponse.redirect(login);
  }
  return NextResponse.next();
}

export const config = {
  // excluye estáticos e imágenes para no ejecutar proxy en cada asset
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\\\.(?:png|jpg|svg)$).*)"],
};`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "proxy **no** es tu capa de autorización. En 2025 la vulnerabilidad CVE-2025-29927 permitió saltarse el middleware con una cabecera interna. Úsalo para redirigir rápido, pero verifica la sesión y los permisos de nuevo junto a los datos: en la capa de acceso a datos, las Server Actions y los route handlers.",
        },
        { type: "h2", text: "Cuándo usar cada pieza" },
        {
          type: "list",
          items: [
            "Leer datos para tu propia interfaz: Server Components, no un route handler intermedio.",
            "Mutaciones desde tu interfaz: Server Actions.",
            "Clientes externos, webhooks, feeds, archivos generados: route handlers.",
            "Decisiones baratas sobre cada petición (redirigir, reescribir, cabeceras): proxy, con un `matcher` estrecho.",
            "Redirecciones fijas conocidas de antemano: `redirects()` en `next.config.ts`, sin código en cada petición.",
          ],
        },
        {
          type: "p",
          text: "Recuerda que proxy se ejecuta en **cada** petición que coincida con el `matcher`, incluidas las precargas de `Link`. Mantenlo rápido: nada de consultas a la base de datos ni llamadas lentas a APIs externas. Si una decisión necesita datos, tómala en el Server Component o en el route handler, donde además puedes cachear el resultado.",
        },
      ],
      keyTakeaways: [
        "Los route handlers (`route.ts`) usan `Request`/`Response` estándar y un export por método.",
        "Verifica firmas de webhooks sobre el cuerpo crudo y con comparación en tiempo constante.",
        "En Next.js 16, `middleware.ts` es `proxy.ts` y se ejecuta en Node.js.",
        "proxy sirve para comprobaciones optimistas; la autorización real va junto a los datos.",
      ],
    },
    {
      slug: "nextjs-metadata-seo-imagenes-y-fuentes",
      title: "Metadata, SEO, imágenes y fuentes",
      summary:
        "Configura metadata y generateMetadata, sitemap, robots e imágenes Open Graph, y optimiza next/image y next/font para Core Web Vitals.",
      skillId: "nextjs",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Uno de los grandes motivos para usar Next.js es que el HTML llega completo desde el servidor, con su título, descripción y etiquetas sociales. El App Router ofrece una **API de metadata** tipada que reemplaza al antiguo `next/head`, y componentes para imágenes y fuentes que atacan directamente las métricas de Core Web Vitals: LCP, CLS e INP.",
        },
        { type: "h2", text: "Metadata estática y dinámica" },
        {
          type: "p",
          text: "Exporta un objeto `metadata` desde un layout o página, o una función `generateMetadata` cuando depende de los datos. Los valores se combinan de la raíz hacia las hojas: el layout raíz define `metadataBase` y una plantilla de título, y cada página completa el resto. `metadataBase` permite usar rutas relativas en canonical y Open Graph.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `// app/blog/[slug]/page.tsx
import type { Metadata } from "next";
import { getPost } from "@/lib/posts";

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPost(slug); // deduplicado con el render gracias a cache()
  if (!post) return { title: "Artículo no encontrado", robots: { index: false } };
  return {
    title: post.title,                       // "Mi título | Mi Blog" gracias a la plantilla
    description: post.excerpt.slice(0, 155),
    alternates: { canonical: "/blog/" + post.slug },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      images: [{ url: post.cover, width: 1200, height: 630 }],
    },
  };
}`,
        },
        { type: "h2", text: "Archivos de metadatos" },
        {
          type: "list",
          items: [
            "`app/sitemap.ts`: devuelve un array de URLs con `lastModified`; Next.js sirve `/sitemap.xml`.",
            "`app/robots.ts`: genera `/robots.txt` y puede apuntar al sitemap.",
            "`opengraph-image.tsx`: genera la imagen social con `ImageResponse` de `next/og` a partir de JSX.",
            "`icon.png`, `apple-icon.png`, `favicon.ico`: se detectan por nombre y generan sus etiquetas.",
          ],
        },
        {
          type: "code",
          lang: "ts",
          code: `// app/sitemap.ts
import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  return [
    { url: "https://miblog.com", lastModified: new Date() },
    ...posts.map((p) => ({ url: "https://miblog.com/blog/" + p.slug, lastModified: p.updatedAt })),
  ];
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para contenido indexable, añade datos estructurados JSON-LD con un `script` de tipo `application/ld+json` dentro de la página. Escapa el carácter `<` del JSON serializado para evitar inyecciones si incluyes texto de usuarios.",
        },
        { type: "h2", text: "next/image" },
        {
          type: "p",
          text: "El componente `Image` sirve formatos modernos (AVIF, WebP), genera `srcset` para cada tamaño de pantalla, hace lazy loading por defecto y reserva el espacio para evitar saltos de diseño (CLS). Necesita `width` y `height` (o `fill` con un contenedor posicionado) y, para imágenes responsivas, una prop `sizes` realista: sin ella el navegador puede descargar una imagen mucho más grande de lo necesario. Las imágenes remotas deben permitirse en `images.remotePatterns`. Para la imagen principal que define el LCP, desactiva el lazy loading: en Next.js 16 la prop `priority` quedó obsoleta en favor de `preload`.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import Image from "next/image";
import portada from "./portada.jpg"; // importación estática: width, height y blur automáticos

export function Hero() {
  return (
    <Image
      src={portada}
      alt="Taller de cerámica con piezas recién horneadas"
      sizes="(min-width: 1024px) 50vw, 100vw"
      placeholder="blur"
      preload
    />
  );
}`,
        },
        { type: "h2", text: "next/font" },
        {
          type: "p",
          text: "`next/font` descarga las fuentes de Google en tiempo de compilación y las sirve desde tu propio dominio: no hay petición a terceros (mejor privacidad y rendimiento) y calcula una fuente de respaldo con métricas ajustadas para que el texto no salte al cargar. Expónla como variable CSS para usarla desde Tailwind u hojas de estilo.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `// app/layout.tsx
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}`,
        },
        {
          type: "p",
          text: "Completa el trabajo de rendimiento con `next/script` y su estrategia `lazyOnload` para scripts de terceros, mide con los reportes de Web Vitals (`useReportWebVitals`) y revisa el tamaño de tus bundles: cada `\"use client\"` innecesario suma kilobytes que afectan al INP.",
        },
      ],
      keyTakeaways: [
        "Usa `metadata` o `generateMetadata` con `metadataBase` y una plantilla de título en la raíz.",
        "`sitemap.ts`, `robots.ts` y `opengraph-image.tsx` generan archivos SEO por convención.",
        "`next/image` necesita dimensiones y `sizes` realistas; precarga solo la imagen del LCP.",
        "`next/font` autoaloja las fuentes y evita saltos de diseño.",
      ],
    },

    // ───────────────────────── AVANZADO ─────────────────────────
    {
      slug: "nextjs-streaming-suspense-y-prerenderizado-parcial",
      title: "Streaming, Suspense y prerenderizado parcial",
      summary:
        "Envía HTML por partes con loading.tsx y Suspense, combina contenido estático y dinámico con Cache Components y maneja errores por segmento.",
      skillId: "nextjs",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Si una página espera a la consulta más lenta antes de enviar un solo byte, el usuario mira una pantalla en blanco. El **streaming** resuelve esto: el servidor envía primero el HTML que ya tiene (el layout, la cabecera, un esqueleto) y luego va inyectando cada parte a medida que sus datos se resuelven, en la misma respuesta HTTP. El mecanismo es `Suspense` de React.",
        },
        { type: "h2", text: "loading.tsx y Suspense manual" },
        {
          type: "p",
          text: "`loading.tsx` envuelve la página completa en un `Suspense`: es lo más simple y mejora la navegación porque el fallback se muestra al instante. Para un control fino, coloca tus propios límites alrededor de los componentes lentos. Cada límite se resuelve de forma independiente, así que un widget lento no bloquea al resto.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `// app/panel/page.tsx
import { Suspense } from "react";
import { ResumenVentas, PedidosRecientes, EsqueletoTarjeta } from "./widgets";

export default function Panel() {
  return (
    <main className="grid gap-6 md:grid-cols-2">
      <h1 className="md:col-span-2">Panel</h1>
      <Suspense fallback={<EsqueletoTarjeta />}>
        <ResumenVentas />      {/* async: consulta agregada lenta */}
      </Suspense>
      <Suspense fallback={<EsqueletoTarjeta />}>
        <PedidosRecientes />   {/* async: otra fuente de datos */}
      </Suspense>
    </main>
  );
}`,
        },
        { type: "h2", text: "Prerenderizado parcial con Cache Components" },
        {
          type: "p",
          text: "Con `cacheComponents` activado, Next.js aplica **Partial Prerendering** por defecto: en la compilación genera un **shell estático** con todo lo que no depende de la petición (o que está marcado con `\"use cache\"`) y deja \"huecos\" en cada `Suspense` que contiene datos dinámicos. En cada visita, el shell se sirve al instante desde la CDN y los huecos se transmiten después. Obtienes la velocidad de una página estática y la frescura de una dinámica en la misma ruta.",
        },
        {
          type: "p",
          text: "La regla que impone el compilador es clara: si un componente accede a datos dinámicos (`cookies()`, `headers()`, `searchParams`, `connection()` o una consulta no cacheada), debe estar dentro de un `Suspense` o cachearse con `\"use cache\"`. Si no, la compilación falla con un error que te dice exactamente dónde. Esto convierte una decisión de rendimiento implícita en una explícita.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { Suspense } from "react";
import { cookies } from "next/headers";
import { getProductosDestacados } from "@/lib/catalogo"; // "use cache" dentro

async function SaludoUsuario() {
  const nombre = (await cookies()).get("nombre")?.value;
  return <p>Hola, {nombre ?? "visitante"}</p>;
}

export default async function Inicio() {
  const destacados = await getProductosDestacados(); // forma parte del shell estático
  return (
    <>
      <Suspense fallback={<p>Hola…</p>}>
        <SaludoUsuario />                            {/* hueco dinámico */}
      </Suspense>
      <ListaProductos productos={destacados} />
    </>
  );
}`,
        },
        { type: "h2", text: "Pasar promesas al cliente con use()" },
        {
          type: "p",
          text: "Un patrón muy útil es iniciar la petición en el Server Component **sin esperarla** y pasar la promesa a un Client Component, que la lee con `use()` dentro de un `Suspense`. Así la petición empieza lo antes posible en el servidor y el componente interactivo se muestra en cuanto llegan los datos.",
        },
        {
          type: "callout",
          tone: "info",
          text: "El streaming funciona con HTTP/1.1 chunked o HTTP/2. Si te sirve un proxy inverso como Nginx, desactiva el buffering de la respuesta (cabecera `X-Accel-Buffering: no` o `proxy_buffering off`), o el navegador recibirá todo de golpe al final.",
        },
        { type: "h2", text: "Errores por segmento" },
        {
          type: "p",
          text: "Así como `Suspense` aísla la espera, `error.tsx` aísla los fallos: si el widget de ventas lanza una excepción, solo ese segmento muestra el mensaje de error y el resto de la página sigue funcionando. `error.tsx` es un Client Component que recibe `error` y `reset`; en producción el mensaje se oculta y solo llega un `digest` que puedes buscar en tus logs. Para errores en el layout raíz existe `global-error.tsx`, que debe incluir sus propias etiquetas html y body.",
        },
        {
          type: "list",
          items: [
            "Coloca los límites de Suspense donde tenga sentido para el usuario, no alrededor de cada componente.",
            "Diseña fallbacks con las mismas dimensiones que el contenido final para no provocar CLS.",
            "Los metadatos dinámicos también se transmiten en streaming; los bots que no ejecutan JS los reciben en el head.",
            "Una vez enviado el primer byte, ya no puedes cambiar el código de estado: decide `notFound()` o `redirect()` antes del primer límite de Suspense.",
          ],
        },
      ],
      keyTakeaways: [
        "El streaming envía HTML por partes; cada `Suspense` se resuelve de forma independiente.",
        "Con Cache Components, Next.js genera un shell estático y transmite los huecos dinámicos.",
        "Los datos dinámicos deben estar dentro de `Suspense` o cacheados, o la compilación falla.",
        "`error.tsx` aísla fallos por segmento y en producción solo expone un `digest`.",
      ],
    },
    {
      slug: "nextjs-patrones-de-autenticacion",
      title: "Patrones de autenticación en el App Router",
      summary:
        "Implementa sesiones seguras con cookies, una capa de acceso a datos (DAL), comprobaciones en proxy y autorización en cada acción.",
      skillId: "nextjs",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "La autenticación en el App Router tiene una particularidad: tu código corre en varios lugares (proxy, Server Components, Server Actions, route handlers, cliente) y cada uno es una posible puerta de entrada. El error más común es proteger solo la página o solo el proxy y olvidar que una Server Action o un route handler se puede invocar directamente. La solución es **centralizar la verificación junto a los datos**.",
        },
        { type: "h2", text: "Tres capas" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Autenticación**: el usuario demuestra quién es (contraseña, passkey, OAuth). Normalmente lo delegas en una librería como Auth.js, Better Auth o un proveedor como Clerk o WorkOS.",
            "**Gestión de sesión**: tras el login guardas una sesión, en una cookie cifrada sin estado (JWT o JWE) o como un id en una cookie que apunta a una fila en la base de datos.",
            "**Autorización**: en cada lectura o mutación compruebas qué puede hacer ese usuario con ese recurso.",
          ],
        },
        { type: "h2", text: "Cookies de sesión seguras" },
        {
          type: "code",
          lang: "ts",
          code: `// lib/sesion.ts
import "server-only";
import { cookies } from "next/headers";
import { cifrar, descifrar } from "./jose"; // firma/cifrado con una clave del servidor

const SIETE_DIAS = 7 * 24 * 60 * 60 * 1000;

export async function crearSesion(userId: string, rol: "cliente" | "admin") {
  const expira = new Date(Date.now() + SIETE_DIAS);
  const token = await cifrar({ userId, rol, expira: expira.toISOString() });
  (await cookies()).set("session", token, {
    httpOnly: true,     // JavaScript del navegador no puede leerla
    secure: true,       // solo por HTTPS
    sameSite: "lax",    // mitiga CSRF en navegaciones cruzadas
    path: "/",
    expires: expira,
  });
}

export async function leerSesion() {
  const token = (await cookies()).get("session")?.value;
  return token ? await descifrar(token) : null; // null si es inválido o expiró
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Las sesiones en base de datos permiten revocar al instante (cerrar sesión en todos los dispositivos, bloquear una cuenta) a cambio de una consulta por petición. Las sesiones sin estado evitan esa consulta, pero no puedes invalidarlas antes de que expiren salvo con listas de revocación.",
        },
        { type: "h2", text: "La capa de acceso a datos (DAL)" },
        {
          type: "p",
          text: "La documentación oficial recomienda una **Data Access Layer**: un módulo `server-only` que es el único que habla con la base de datos y que verifica la sesión en cada función. Envuelve la verificación con `cache` de React para que, aunque diez componentes la llamen, se ejecute una sola vez por petición. Las funciones de la DAL devuelven **DTOs** con solo los campos seguros.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// lib/dal.ts
import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { leerSesion } from "./sesion";
import { db } from "./db";

export const verificarSesion = cache(async () => {
  const sesion = await leerSesion();
  if (!sesion) redirect("/login");
  return sesion;
});

export async function getPedido(pedidoId: string) {
  const { userId, rol } = await verificarSesion();
  const pedido = await db.pedido.findUnique({ where: { id: pedidoId } });
  if (!pedido || (pedido.clienteId !== userId && rol !== "admin")) return null; // evita IDOR
  return { id: pedido.id, total: pedido.total, estado: pedido.estado }; // DTO
}`,
        },
        { type: "h2", text: "Dónde verificar" },
        {
          type: "list",
          items: [
            "**proxy**: solo comprobaciones optimistas leyendo la cookie (redirigir a `/login` sin consultar la base de datos).",
            "**Server Components**: llaman a la DAL; nunca confíes en que el layout ya verificó, porque las páginas pueden renderizarse sin volver a ejecutar el layout.",
            "**Server Actions y route handlers**: verifican sesión y permisos al principio, siempre.",
            "**Cliente**: ocultar un botón es UX, no seguridad.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "No hagas la verificación de autorización solo en `layout.tsx`. Por el renderizado parcial, al navegar entre páginas hijas el layout no se vuelve a ejecutar en el servidor, y la página quedaría sin proteger. Verifica cerca de los datos.",
        },
        { type: "h2", text: "Login y logout" },
        {
          type: "p",
          text: "El login suele ser una Server Action que valida credenciales con un hash lento (Argon2id o bcrypt), limita intentos por IP y cuenta, crea la sesión y redirige. Devuelve siempre el mismo mensaje genérico (\"Correo o contraseña incorrectos\") para no revelar qué cuentas existen. El logout borra la cookie y, si usas sesiones en base de datos, elimina la fila. Para el parámetro `next` que indica a dónde volver tras el login, valida que sea una ruta interna: de lo contrario abres un **open redirect** que los atacantes usan en phishing.",
        },
      ],
      keyTakeaways: [
        "Distingue autenticación, gestión de sesión y autorización.",
        "Cookies de sesión con `httpOnly`, `secure`, `sameSite` y expiración.",
        "Centraliza la verificación en una DAL `server-only` memoizada con `cache`.",
        "proxy hace comprobaciones optimistas; Server Actions y route handlers verifican siempre.",
        "Valida el destino de las redirecciones post-login para evitar open redirects.",
      ],
    },

    // ───────────────────────── EN PRODUCCIÓN ─────────────────────────
    {
      slug: "nextjs-seguridad-en-produccion",
      title: "Seguridad en Next.js: CSP, secretos y Server Actions",
      summary:
        "Protege tu app Next.js: variables de entorno, server-only, Content Security Policy con nonce, cabeceras y seguridad de Server Actions.",
      skillId: "nextjs",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Next.js difumina la frontera entre servidor y cliente, y esa comodidad tiene un precio: es fácil filtrar un secreto al bundle, exponer un endpoint sin darte cuenta o confiar en que el framework valida por ti. En esta lección repasamos los riesgos específicos del App Router y las defensas concretas.",
        },
        { type: "h2", text: "Variables de entorno" },
        {
          type: "p",
          text: "Solo las variables con prefijo `NEXT_PUBLIC_` llegan al navegador, y lo hacen **incrustadas en el JavaScript en tiempo de compilación**: cambiarlas después en el servidor no las actualiza, y cualquiera puede leerlas. Las demás solo existen en el servidor. Nunca pongas el prefijo público a claves de API privadas, tokens de servicio o la URL de la base de datos. Valida tus variables al arrancar con un esquema para fallar pronto si falta alguna.",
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
    STRIPE_SECRET_KEY: z.string().startsWith("sk_"),
  })
  .parse(process.env);`,
          caption: "Si alguien importa este módulo desde un Client Component, la compilación falla.",
        },
        { type: "h2", text: "Content Security Policy con nonce" },
        {
          type: "p",
          text: "Una CSP estricta es la defensa más eficaz contra XSS: le dice al navegador qué scripts puede ejecutar. Como Next.js inserta scripts en línea para la hidratación, la forma robusta es generar un **nonce** aleatorio por petición en `proxy.ts` y enviarlo en la cabecera `Content-Security-Policy`. Next.js lee esa cabecera y aplica el nonce a sus propios scripts automáticamente.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// src/proxy.ts
import { NextResponse, type NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = [
    "default-src 'self'",
    "script-src 'self' 'nonce-" + nonce + "' 'strict-dynamic'",
    "style-src 'self' 'nonce-" + nonce + "'",
    "img-src 'self' blob: data:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; ");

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
          text: "Los nonces exigen renderizado dinámico: una página prerenderizada estáticamente tendría el mismo nonce para todos, lo que anula la protección. Si necesitas páginas estáticas, usa una CSP basada en hashes o acepta el trade-off de forma consciente.",
        },
        { type: "h2", text: "Seguridad de Server Actions" },
        {
          type: "list",
          items: [
            "Cada acción exportada es un endpoint POST público: **autentica y autoriza dentro de la acción**.",
            "Valida todos los argumentos con un esquema (Zod, Valibot); los tipos de TypeScript no existen en tiempo de ejecución.",
            "No devuelvas objetos completos de la base de datos; devuelve solo lo que la interfaz necesita.",
            "Next.js elimina del bundle las acciones no usadas y genera IDs no deterministas, pero eso no es control de acceso.",
            "Si ejecutas varias instancias, fija `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` para que todas cifren y descifren igual.",
          ],
        },
        { type: "h2", text: "Cabeceras y otras defensas" },
        {
          type: "p",
          text: "Configura en `next.config.ts` (función `headers()`) cabeceras como `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` y `Permissions-Policy`. Desactiva `poweredByHeader` para no anunciar el framework. Valida las URLs de redirección (solo rutas internas que empiecen con una barra y no con dos), limita la tasa de peticiones en login y endpoints costosos, y evita `dangerouslySetInnerHTML` con contenido de usuarios salvo que lo sanitices con una librería como DOMPurify.",
        },
        { type: "h2", text: "Mantente actualizado" },
        {
          type: "p",
          text: "Next.js y React han tenido vulnerabilidades graves: la omisión de middleware de 2025 y, a finales de ese año, una vulnerabilidad crítica de ejecución remota de código en el protocolo de React Server Components que afectó a Next.js. En ambos casos la única defensa real fue **actualizar rápido**. Suscríbete a los avisos de seguridad de GitHub del repositorio, activa Dependabot o Renovate y ten un proceso para desplegar parches el mismo día.",
        },
        {
          type: "p",
          text: "Por último, revisa periódicamente qué termina en el cliente. Busca en el bundle de producción (`.next/static`) cadenas como claves o URLs internas, inspecciona el payload RSC de tus páginas en la pestaña de red y audita cada `\"use server\"` exportado: cada uno es una superficie de ataque que debe tener un dueño y un test.",
        },
      ],
      keyTakeaways: [
        "`NEXT_PUBLIC_` incrusta valores públicos en compilación; los secretos nunca llevan ese prefijo.",
        "Protege módulos sensibles con `import \"server-only\"` y valida el entorno al arrancar.",
        "Una CSP con nonce por petición en proxy es la defensa más fuerte contra XSS.",
        "Las Server Actions son endpoints públicos: autoriza y valida dentro de cada una.",
        "Aplica parches de seguridad de Next.js y React en cuanto se publiquen.",
      ],
    },
    {
      slug: "nextjs-despliegue-y-self-hosting",
      title: "Despliegue, self-hosting y observabilidad",
      summary:
        "Despliega Next.js en Vercel o en tu propia infraestructura con output standalone, Docker, caché compartida, testing y observabilidad.",
      skillId: "nextjs",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Next.js se puede desplegar de tres formas: en una plataforma gestionada (Vercel, Netlify, Cloudflare y otras mediante adaptadores), como **servidor Node.js** en tu propia infraestructura, o como **exportación estática** (`output: \"export\"`) si no usas funciones de servidor. Todas las características del App Router funcionan en self-hosting; la diferencia es cuánto trabajo de infraestructura asumes tú.",
        },
        { type: "h2", text: "output standalone y Docker" },
        {
          type: "p",
          text: "Con `output: \"standalone\"`, `next build` traza las dependencias realmente usadas y genera en `.next/standalone` un servidor mínimo con solo los archivos de `node_modules` necesarios. Tu imagen de Docker pasa de más de un gigabyte a unos cientos de megas. Solo tienes que copiar además `public/` y `.next/static`, que no se incluyen por defecto porque lo ideal es servirlos desde una CDN.",
        },
        {
          type: "code",
          lang: "dockerfile",
          code: `FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:24-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]`,
          caption: "Imagen multi-etapa que corre como usuario no root.",
        },
        { type: "h2", text: "Varias instancias: caché y consistencia" },
        {
          type: "p",
          text: "Con una sola instancia, la caché de datos y de páginas vive en memoria y en disco y todo funciona. Con varias réplicas detrás de un balanceador aparecen problemas: una réplica revalida un tag y las demás siguen sirviendo la versión vieja. La solución es configurar un **cache handler** compartido (por ejemplo, sobre Redis) con las opciones `cacheHandler` y `cacheHandlers` de `next.config.ts`, para que todas las réplicas lean y escriban en el mismo almacén.",
        },
        {
          type: "list",
          items: [
            "Fija `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` y usa el mismo build en todas las réplicas.",
            "Configura `deploymentId` para que los clientes con una versión antigua detecten el cambio y recarguen en lugar de pedir chunks que ya no existen (version skew).",
            "Sirve `/_next/static` desde una CDN con caché inmutable de larga duración: los nombres incluyen un hash.",
            "Revisa que tu proxy inverso no haga buffering de las respuestas en streaming.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "La optimización de imágenes en self-hosting usa `sharp` y consume CPU. Si tienes mucho tráfico, coloca una CDN delante de `/_next/image` o usa un loader de un servicio de imágenes externo.",
        },
        { type: "h2", text: "Observabilidad" },
        {
          type: "p",
          text: "El archivo `instrumentation.ts` en la raíz exporta `register()`, que se ejecuta una vez al arrancar el servidor: es el lugar para inicializar OpenTelemetry (con `@vercel/otel` o el SDK oficial) y obtener trazas de cada petición, render y `fetch`. También puede exportar `onRequestError`, que Next.js invoca con cada error del servidor junto con el contexto de la ruta: ideal para enviarlo a Sentry o a tu sistema de logs.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// instrumentation.ts
import type { Instrumentation } from "next";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./lib/otel-node");
  }
}

export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  console.error(JSON.stringify({
    msg: "request_error",
    path: request.path,
    route: context.routePath,
    type: context.routeType,
    error: (err as Error).message,
  }));
};`,
        },
        { type: "h2", text: "Testing" },
        {
          type: "p",
          text: "Divide el testing en capas. La lógica pura (validaciones, formateos, reglas de negocio de la DAL) se prueba con **Vitest** o Jest. Los Client Components y los Server Components síncronos se prueban con Testing Library. Los Server Components asíncronos todavía no tienen buen soporte en herramientas de pruebas unitarias, así que cúbrelos con tests **end-to-end con Playwright** contra `next build && next start`, que además validan streaming, redirecciones y Server Actions reales.",
        },
        { type: "h2", text: "Errores frecuentes en producción" },
        {
          type: "list",
          items: [
            "Probar solo con `next dev`: el comportamiento de caché y prerenderizado se ve con `next build`.",
            "Leer `NEXT_PUBLIC_` en tiempo de ejecución esperando que cambie entre entornos sin recompilar.",
            "No configurar los límites de memoria del contenedor: Node necesita saber cuánta tiene (`--max-old-space-size`).",
            "Olvidar los healthchecks: expón un route handler `/api/salud` barato para el orquestador.",
          ],
        },
      ],
      keyTakeaways: [
        "`output: \"standalone\"` genera un servidor mínimo; copia aparte `public` y `.next/static`.",
        "Con varias réplicas, usa un cache handler compartido y la misma clave de cifrado de acciones.",
        "`deploymentId` y una CDN para estáticos evitan problemas de versiones mezcladas.",
        "`instrumentation.ts` inicializa OpenTelemetry y captura errores con `onRequestError`.",
        "Cubre los Server Components asíncronos con tests E2E sobre un build de producción.",
      ],
    },
  ],
};

export default track;
