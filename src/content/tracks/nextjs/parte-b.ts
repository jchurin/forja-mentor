import type { Lesson } from "../../types";

/** Next.js (formato guiado): lecciones 9–16. Plan: docs/curriculum/nextjs.md */
const lessons: Lesson[] = [
  // ───────────── Datos y caché ─────────────
  {
    slug: "nextjs-cargar-datos-en-el-servidor",
    title: "Cargar datos en el servidor sin cascadas",
    summary: "Carga datos en Server Components, lanza las consultas independientes en paralelo con Promise.all y deduplica consultas repetidas con cache de React.",
    skillId: "nextjs",
    level: "intermedio",
    minutes: 7,
    module: "Datos y caché",
    objective: "cargar datos en paralelo en un Server Component y evitar consultas repetidas con `cache` de React.",
    blocks: [
      {
        type: "p",
        text: "El panel del dueño de la panadería muestra las ventas del día, los pedidos pendientes y el stock. Cada consulta tarda medio segundo. La página tarda un segundo y medio en aparecer, aunque ninguna consulta dependa de otra. Algo está mal en el orden.",
      },
      {
        type: "term",
        term: "Cascada (waterfall)",
        definition: "cuando una consulta espera a que termine la anterior sin necesitar su resultado. Los tiempos se suman en lugar de superponerse.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como cocinar fideos, salsa y ensalada de a uno: pones el agua, esperas que hierva, cocinas, y recién después empiezas la salsa. Un cocinero con experiencia prende las tres hornallas a la vez. La cena tarda lo que tarda el plato más lento, no la suma de todos.",
      },
      { type: "h2", text: "De la cascada al paralelo" },
      {
        type: "code",
        lang: "tsx",
        code: `// ❌ en cascada: 0,5 + 0,5 + 0,5 segundos
const ventas = await getVentas();
const pedidos = await getPedidos();
const stock = await getStock();

// ✅ en paralelo: lo que tarde la más lenta
const [ventas2, pedidos2, stock2] = await Promise.all([
  getVentas(),
  getPedidos(),
  getStock(),
]);`,
      },
      {
        type: "p",
        text: "Cada `await` detiene la función hasta que llega el resultado. Con tres `await` seguidos, la segunda consulta ni siquiera empieza hasta que termina la primera. `Promise.all` lanza las tres a la vez y espera a que terminen todas.",
      },
      {
        type: "diagram",
        caption: "Promise.all lanza las consultas juntas: el tiempo total es el de la más lenta, no la suma.",
        layout: "flow",
        nodes: [
          { label: "Lanzar las tres", sub: "Promise.all([...])", highlight: true },
          { label: "Esperan en paralelo", sub: "~0,5 s en total" },
          { label: "Armar la página" },
        ],
      },
      {
        type: "check",
        question: "Para mostrar los pedidos de un cliente necesitas primero buscar al cliente por su email y después sus pedidos por `cliente.id`. ¿Conviene `Promise.all`?",
        options: [
          "Sí: conviene usar siempre `Promise.all` cuando una página hace más de una consulta.",
          "No: la segunda consulta necesita el resultado de la primera, así que esperar es correcto.",
          "Sí, pero solo si las dos consultas leen de la misma tabla de la base de datos.",
        ],
        answer: 1,
        explanation: "Una cascada solo es un problema cuando las consultas son independientes. Si la segunda necesita el `id` de la primera, esperarla es lo correcto. `Promise.all` es para lo que puede empezar a la vez.",
      },
      { type: "h2", text: "El mismo dato, pedido desde varios lugares" },
      {
        type: "p",
        text: "En la página de un producto, el título de la pestaña, el encabezado y el bloque de precio necesitan el mismo producto. Si cada uno llama a `getProducto(slug)`, harías tres consultas iguales en la misma visita.",
      },
      {
        type: "term",
        term: "Deduplicar",
        definition: "evitar hacer dos veces el mismo trabajo: si ya se pidió un dato con los mismos argumentos, reutilizar el resultado en lugar de pedirlo otra vez.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// lib/productos.ts
import "server-only";
import { cache } from "react";
import { db } from "@/lib/db";

export const getProducto = cache(async (slug: string) => {
  return db.producto.findUnique({ where: { slug } });
});`,
      },
      {
        type: "p",
        text: "`cache` de React envuelve la función: durante **una misma petición**, la primera llamada con un `slug` consulta la base y las siguientes reciben el mismo resultado. Cuando termina la visita, ese recuerdo se borra. No es una caché entre usuarios: para eso está `\"use cache\"`, en dos lecciones.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Gracias a `cache`, cada componente puede pedir los datos que necesita sin coordinarse con los demás. No hace falta cargar todo arriba en la página y pasarlo hacia abajo por props.",
      },
      {
        type: "try",
        prompt: "Una página de artículo muestra el artículo, su autor y los comentarios. El autor se busca con `articulo.autorId`; los comentarios, con el `slug` de la URL. ¿Qué consultas lanzarías juntas y cuál esperarías?",
        answer: "El artículo y los comentarios dependen solo del `slug`: lánzalos juntos con `Promise.all`. El autor necesita `articulo.autorId`, así que lo pides cuando llega el artículo. En total son dos tiempos de espera en lugar de tres.",
      },
      {
        type: "check",
        question: "`getProducto` está envuelta con `cache` de React. Dos usuarios distintos visitan el mismo producto. ¿Cuántas consultas a la base se hacen?",
        options: [
          "Una: la segunda visita reutiliza el resultado que guardó la primera en la caché.",
          "Dos: `cache` de React solo reutiliza resultados dentro de una misma petición.",
          "Ninguna: el producto queda guardado al compilar y se sirve desde ahí.",
        ],
        answer: 1,
        explanation: "`cache` de React vive lo que dura una petición. Cada visita es una petición nueva. Para compartir un resultado entre visitas y usuarios vas a usar `\"use cache\"`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Aun en paralelo, si una consulta tarda tres segundos, la página entera espera tres segundos. En la próxima lección vas a mostrar primero lo que ya está listo y completar el resto a medida que llega.",
      },
    ],
    keyTakeaways: [
      "Varios `await` seguidos para consultas independientes forman una cascada: los tiempos se suman.",
      "`Promise.all` lanza las consultas juntas; el total es lo que tarde la más lenta.",
      "`cache` de React deduplica llamadas iguales dentro de una misma petición.",
      "Cada componente puede pedir sus datos sin coordinarse con los demás.",
    ],
  },
  {
    slug: "nextjs-streaming-y-suspense",
    title: "Streaming: mostrar la página por partes con Suspense",
    summary: "Envía primero lo que está listo y completa el resto después con loading.tsx y Suspense, y pasa promesas a Client Components con use().",
    skillId: "nextjs",
    level: "intermedio",
    minutes: 7,
    module: "Datos y caché",
    objective: "mostrar partes de una página mientras otras cargan, usando `loading.tsx` y límites de `Suspense`.",
    blocks: [
      {
        type: "p",
        text: "En el panel, el resumen de ventas consulta un reporte que tarda tres segundos. El resto (el menú, los pedidos, el stock) estaría listo en medio segundo. Pero el usuario mira una pantalla en blanco tres segundos, porque la página espera al más lento.",
      },
      {
        type: "term",
        term: "Streaming",
        definition: "enviar la página al navegador por partes, en la misma respuesta: primero lo que ya está listo y después cada pedazo a medida que sus datos llegan.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un restaurante que sirve la entrada apenas está lista, en lugar de esperar a tener todos los platos para traerlos juntos. Mientras comes la entrada, en la cocina terminan el principal.",
      },
      { type: "h2", text: "La forma simple: loading.tsx" },
      {
        type: "p",
        text: "Si creas un archivo `loading.tsx` junto a una página, Next.js lo muestra al instante mientras la página prepara sus datos. Al navegar, el usuario ve una respuesta inmediata en lugar de un clic que «no hace nada».",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// app/panel/loading.tsx
export default function Cargando() {
  return <p className="animate-pulse">Cargando el panel…</p>;
}`,
      },
      { type: "h2", text: "Control fino: tus propios límites de Suspense" },
      {
        type: "term",
        term: "Suspense",
        definition: "un componente de React que envuelve a otros y muestra un reemplazo (fallback) mientras ellos esperan datos. Cuando llegan, cambia el reemplazo por el contenido real.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// app/panel/page.tsx
import { Suspense } from "react";
export default function Panel() {
  return (
    <main>
      <h1>Panel</h1>
      <Suspense fallback={<TarjetaVacia />}>
        <ResumenVentas /> {/* async y lento: 3 s */}
      </Suspense>
      <Suspense fallback={<TarjetaVacia />}>
        <PedidosPendientes /> {/* async: 0,5 s */}
      </Suspense>
    </main>
  );
}`,
      },
      {
        type: "p",
        text: "El título se envía de inmediato junto con dos tarjetas vacías. A los 0,5 segundos aparecen los pedidos; a los 3, las ventas. Cada límite se resuelve por su cuenta: el componente lento ya no frena a los demás.",
      },
      {
        type: "diagram",
        caption: "La misma respuesta llega en tres partes. Cada límite de Suspense se completa cuando sus datos están listos.",
        layout: "flow",
        nodes: [
          { label: "0 s", sub: "título + tarjetas vacías" },
          { label: "0,5 s", sub: "llegan los pedidos" },
          { label: "3 s", sub: "llegan las ventas", highlight: true },
        ],
      },
      {
        type: "check",
        question: "Envuelves `ResumenVentas` y `PedidosPendientes` en **un solo** `Suspense`. ¿Cuándo aparecen los pedidos?",
        options: [
          "A los 0,5 segundos, como antes: cada componente sigue apareciendo por su cuenta.",
          "A los 3 segundos: un límite muestra su contenido cuando todo lo de adentro está listo.",
          "Nunca: un `Suspense` admite un solo hijo y la página falla al compilar.",
        ],
        answer: 1,
        explanation: "Un límite de Suspense espera a todo lo que contiene. Si quieres que cada parte aparezca por su cuenta, dale a cada una su propio límite.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Diseña el fallback con el mismo tamaño que el contenido final. Si la tarjeta vacía mide la mitad, la página «salta» cuando llega el contenido, y eso molesta al usuario.",
      },
      { type: "h2", text: "Pasar una promesa a un Client Component" },
      {
        type: "p",
        text: "A veces el componente que muestra los datos es interactivo, como una tabla que se puede ordenar. Puedes empezar la consulta en el servidor **sin esperarla** y pasar la promesa como prop. El Client Component la lee con `use()` de React dentro de un `Suspense`.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// servidor: lanza la consulta pero no la espera
const pedidos = getPedidos(); // promesa
<Suspense fallback={<TarjetaVacia />}>
  <TablaPedidos pedidos={pedidos} />
</Suspense>

// tabla-pedidos.tsx ("use client"): la lee cuando llega
const lista = use(pedidos);`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una vez que el servidor envió la primera parte, ya no puede cambiar el código de respuesta. Decide `notFound()` o `redirect()` antes del primer límite de Suspense, o el usuario recibirá un 200 con un mensaje de error adentro.",
      },
      {
        type: "check",
        question: "¿Dónde conviene poner los límites de Suspense en una página de producto con foto, precio y «opiniones de clientes» (lentas)?",
        options: [
          "Uno alrededor de cada elemento, incluso del título, para que todo cargue por separado.",
          "Uno alrededor de las opiniones, para que lo principal aparezca de inmediato.",
          "Ninguno: es mejor que todo aparezca junto, aunque haya que esperar.",
        ],
        answer: 1,
        explanation: "Los límites van donde tiene sentido para el usuario: lo lento y secundario. Poner uno por elemento llena la página de esqueletos; no poner ninguno hace esperar a todo por las opiniones.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ahora la página se siente rápida, pero cada visita vuelve a hacer las mismas consultas. Si el catálogo cambia una vez por día, ¿por qué consultarlo mil veces? En la próxima lección vas a guardar resultados con `\"use cache\"`.",
      },
    ],
    keyTakeaways: [
      "El streaming envía la página por partes en una sola respuesta.",
      "`loading.tsx` muestra un reemplazo al instante para toda la página.",
      "Cada `Suspense` se resuelve por su cuenta: dale un límite propio a cada parte lenta.",
      "Puedes pasar una promesa a un Client Component y leerla con `use()`.",
    ],
  },
  {
    slug: "nextjs-use-cache-y-cachelife",
    title: "Cachear resultados con \"use cache\" y cacheLife",
    summary: "Guarda resultados entre visitas con \"use cache\", elige cuánto viven con cacheLife y evita mezclar datos de distintos usuarios.",
    skillId: "nextjs",
    level: "intermedio",
    minutes: 8,
    module: "Datos y caché",
    objective: "cachear una función con `\"use cache\"`, elegir su `cacheLife` y explicar por qué no se leen cookies dentro.",
    blocks: [
      {
        type: "p",
        text: "El catálogo de la panadería cambia una vez por día, pero lo visitan miles de personas. Cada visita consulta la base de datos para obtener exactamente la misma lista. Es trabajo repetido, lento y, si la base cobra por uso, caro.",
      },
      {
        type: "term",
        term: "Caché",
        definition: "un lugar donde se guarda el resultado de un trabajo para reutilizarlo la próxima vez, en lugar de volver a hacerlo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es la vidriera de la panadería: el pan se hornea temprano y se exhibe. Cada cliente se lleva uno de la vidriera, no se hornea un pan por cliente. Cada tanto, el panadero repone la vidriera con pan fresco.",
      },
      { type: "h2", text: "Nada se cachea si no lo pides" },
      {
        type: "p",
        text: "En Next.js actual la regla es simple: los datos se buscan en cada visita salvo que digas lo contrario. En proyectos nuevos con la configuración recomendada viene activado **Cache Components** (`cacheComponents: true` en `next.config.ts`), que te da una forma explícita de pedirlo: la directiva `\"use cache\"`.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// lib/catalogo.ts
import { cacheLife } from "next/cache";
import { db } from "@/lib/db";

export async function getCatalogo() {
  "use cache";
  cacheLife("hours"); // cuánto vale este resultado
  return db.producto.findMany({ where: { activo: true } });
}`,
      },
      {
        type: "p",
        text: "La línea `\"use cache\"` al inicio de la función le dice a Next.js: guarda lo que devuelve y reutilízalo. La primera visita consulta la base; las siguientes reciben el resultado guardado. También puedes ponerla al inicio de un componente o de un archivo entero.",
      },
      {
        type: "term",
        term: "Clave de caché",
        definition: "lo que identifica cada resultado guardado. En `\"use cache\"`, los argumentos de la función forman parte de la clave: `getProducto(\"a\")` y `getProducto(\"b\")` se guardan por separado.",
      },
      {
        type: "check",
        question: "`getProducto(slug)` tiene `\"use cache\"`. Alguien visita `/productos/budin` y después otra persona visita `/productos/medialunas`. ¿Qué recibe la segunda?",
        options: [
          "El budín, porque la función ya estaba cacheada y devuelve lo que guardó primero.",
          "Las medialunas: con otro argumento, la clave es distinta y se consulta por separado.",
          "Un error, porque una función con `\"use cache\"` solo guarda un resultado.",
        ],
        answer: 1,
        explanation: "Los argumentos son parte de la clave. Cada `slug` tiene su propia entrada en la caché, así que nunca se mezclan los productos.",
      },
      { type: "h2", text: "cacheLife: cuánto dura lo guardado" },
      {
        type: "p",
        text: "Next.js trae perfiles con nombres fáciles: `seconds`, `minutes`, `hours`, `days`, `weeks` y `max`. Se recomienda poner siempre uno; si no, se aplica `default`. Cada perfil combina tres tiempos:",
      },
      {
        type: "list",
        items: [
          "**stale:** cuánto puede el navegador usar lo que ya tiene sin preguntar al servidor.",
          "**revalidate:** desde cuándo el servidor prepara un resultado nuevo en segundo plano, mientras sigue entregando el viejo.",
          "**expire:** cuándo lo viejo ya no se entrega y hay que esperar uno nuevo.",
        ],
      },
      {
        type: "term",
        term: "Stale-while-revalidate",
        definition: "entregar el resultado viejo de inmediato mientras se prepara uno nuevo por detrás. El usuario no espera; el siguiente ya recibe lo fresco.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dentro de `\"use cache\"` no puedes leer `cookies()`, `headers()` ni `searchParams`. El resultado se comparte entre usuarios: si leyeras la cookie de sesión, un usuario podría ver los datos de otro. Lee esos valores afuera y pásalos como argumento, o usa `\"use cache: private\"`, que no se guarda en la caché compartida.",
      },
      {
        type: "try",
        prompt: "Elige un perfil de `cacheLife` (o ninguna caché) para: el menú de categorías, el precio del dólar que muestra la tienda, el carrito del usuario y los términos y condiciones.",
        answer: "Categorías: `days` (cambian poco). Precio del dólar: `minutes`, porque cambia durante el día. Carrito: sin caché compartida, es de cada usuario. Términos y condiciones: `max` o `weeks`, y revalidas a mano cuando cambien.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Vas a encontrar proyectos sin Cache Components. Ahí la caché se pide de otra forma: `fetch(url, { next: { revalidate: 60, tags: [\"productos\"] } })` o `export const revalidate = 60` en la página. La idea es la misma: decidir explícitamente qué se guarda y cuánto dura.",
      },
      {
        type: "check",
        question: "Un compañero escribe una función con `\"use cache\"` que lee `cookies()` para saber el nombre del usuario y saludarlo. ¿Qué le dices?",
        options: [
          "Que está bien, porque la caché se separa automáticamente por usuario cuando lees cookies.",
          "Que lea la cookie fuera de la función cacheada y pase el dato como argumento, o no cachee el saludo.",
          "Que cambie `cacheLife` a `seconds`, así el saludo se actualiza para cada usuario.",
        ],
        answer: 1,
        explanation: "Next.js no permite leer cookies dentro de `\"use cache\"`, justamente para evitar mezclar usuarios. Bajar el tiempo no lo arregla. Leer afuera y pasar el valor como argumento lo vuelve parte de la clave.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La caché no solo ahorra consultas: también le dice a Next.js qué partes de la página pueden quedar listas de antemano. En la próxima lección vas a ver cómo arma una página con partes fijas y huecos que se completan en cada visita.",
      },
    ],
    keyTakeaways: [
      "Nada se cachea si no lo pides; con Cache Components lo pides con `\"use cache\"`.",
      "Los argumentos forman parte de la clave: cada combinación se guarda por separado.",
      "`cacheLife` elige un perfil con tiempos stale, revalidate y expire.",
      "Nunca leas cookies o headers dentro de una caché compartida.",
    ],
  },
  {
    slug: "nextjs-prerenderizado-parcial",
    title: "El shell estático y los huecos dinámicos",
    summary: "Entiende el prerenderizado parcial: qué partes de la página se preparan al compilar, cuáles en cada visita y cómo resolver el error de compilación.",
    skillId: "nextjs",
    level: "intermedio",
    minutes: 8,
    module: "Datos y caché",
    objective: "explicar qué partes de una página quedan en el shell estático y resolver el error de datos sin Suspense ni caché.",
    blocks: [
      {
        type: "p",
        text: "La portada de la tienda tiene el menú, los productos destacados (iguales para todos) y un saludo con el nombre del usuario. Lo ideal sería tener casi toda la página lista de antemano y completar solo el saludo en cada visita. Next.js hace exactamente eso.",
      },
      {
        type: "term",
        term: "Prerenderizar",
        definition: "armar el HTML de una página (o de una parte) al compilar, antes de que nadie la visite, para entregarlo al instante.",
      },
      {
        type: "term",
        term: "Shell estático",
        definition: "la parte de una página que ya se armó al compilar y es igual para todos. Se entrega primero y lleva «huecos» donde irá lo que depende de cada visita.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en tarjetas de cumpleaños impresas por mayor: el dibujo y el texto ya vienen hechos, y solo queda un espacio para escribir a mano el nombre. Imprimir mil tarjetas iguales es rápido; escribir el nombre lleva segundos.",
      },
      { type: "h2", text: "Cómo decide Next.js" },
      {
        type: "p",
        text: "Con Cache Components activado, al compilar Next.js intenta armar cada página. Todo lo que no depende de la visita entra al shell: textos fijos, componentes sin datos y lo que está marcado con `\"use cache\"`. Lo que necesita datos de la petición queda como hueco.",
      },
      {
        type: "diagram",
        caption: "El shell (cacheado o fijo) se entrega al instante. El hueco de Suspense se completa en cada visita.",
        layout: "nested",
        root: {
          label: "Portada",
          sub: "shell estático",
          children: [
            { label: "Menú", sub: "fijo: en el shell" },
            { label: "Destacados", sub: "\"use cache\": en el shell" },
            { label: "Saludo", sub: "lee cookies: hueco en Suspense", highlight: true },
          ],
        },
      },
      {
        type: "code",
        lang: "tsx",
        code: `import { Suspense } from "react";
import { cookies } from "next/headers";
async function Saludo() {
  const nombre = (await cookies()).get("nombre")?.value;
  return <p>Hola, {nombre ?? "visitante"}</p>;
}
export default async function Portada() {
  const destacados = await getDestacados(); // tiene "use cache": va al shell
  return (
    <>
      <Suspense fallback={<p>Hola…</p>}><Saludo /></Suspense>
      <Destacados productos={destacados} />
    </>
  );
}`,
      },
      {
        type: "check",
        question: "¿Qué parte de la portada de arriba se arma en cada visita?",
        options: [
          "Toda la página, porque alcanza con que un componente use `cookies()`.",
          "Solo el saludo, que está dentro de un `Suspense` y lee la cookie.",
          "Nada: todo se arma al compilar y se sirve igual a cada visitante.",
        ],
        answer: 1,
        explanation: "Los destacados están cacheados y entran al shell, junto con el fallback «Hola…». Solo `Saludo` necesita la petición, y como está dentro de `Suspense`, es un hueco que se completa en cada visita.",
      },
      { type: "h2", text: "El error que te obliga a decidir" },
      {
        type: "p",
        text: "Si un componente lee datos de la petición (`cookies()`, `headers()`, `searchParams`) o hace una consulta sin caché **fuera** de un `Suspense`, Next.js no sabe qué entregar primero. En desarrollo te lo marca y al compilar falla, señalando el lugar exacto.",
      },
      {
        type: "compare",
        caption: "Dos formas de resolver el error, según el dato",
        columns: ["Envolver en Suspense", "Cachear con \"use cache\""],
        rows: [
          { label: "Cuándo", values: ["El dato es distinto en cada visita", "El dato es igual para todos por un tiempo"] },
          { label: "Ejemplos", values: ["Sesión, carrito, saludo", "Catálogo, artículos, menú"] },
          { label: "Resultado", values: ["Hueco que se completa en cada visita", "Parte del shell, entregada al instante"] },
        ],
      },
      {
        type: "p",
        text: "Los `params` de una ruta dinámica también son datos de la petición. Si exportas `generateStaticParams` con la lista de productos conocidos, esas páginas se prerenderizan al compilar. Las direcciones que no estaban en la lista se arman en la primera visita y quedan guardadas.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// app/productos/[slug]/page.tsx
export async function generateStaticParams() {
  const masVendidos = await getMasVendidos(); // no todos: los 50 más visitados
  return masVendidos.map((p) => ({ slug: p.slug }));
}`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Con catálogos enormes, no prerenderices todo: la compilación tardaría muchísimo. Devuelve los más visitados y deja que el resto se genere bajo demanda.",
      },
      {
        type: "check",
        question: "La compilación falla porque `CarritoResumen` lee la cookie del carrito fuera de cualquier `Suspense`. ¿Qué haces?",
        options: [
          "Le agrego `\"use cache\"` para que entre al shell y se arme al compilar.",
          "Lo envuelvo en un `Suspense` con un fallback del mismo tamaño.",
          "Desactivo Cache Components para que desaparezca el error.",
        ],
        answer: 1,
        explanation: "El carrito es distinto para cada usuario: cachearlo no corresponde (y no se pueden leer cookies dentro de `\"use cache\"`). `Suspense` lo vuelve un hueco que se completa en cada visita. Desactivar la función solo esconde la decisión.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El catálogo está cacheado por horas. Pero si el dueño cambia un precio, no quiere esperar una hora para que se vea. En la próxima lección vas a borrar resultados guardados justo cuando cambian los datos.",
      },
    ],
    keyTakeaways: [
      "El shell estático se arma al compilar y se entrega al instante; los huecos, en cada visita.",
      "Entra al shell lo fijo y lo marcado con `\"use cache\"`.",
      "Datos de la petición fuera de `Suspense` hacen fallar la compilación: suspende o cachea.",
      "`generateStaticParams` prerenderiza las rutas dinámicas que conoces de antemano.",
    ],
  },
  {
    slug: "nextjs-revalidar-con-etiquetas",
    title: "Revalidar la caché después de un cambio",
    summary: "Etiqueta resultados con cacheTag y bórralos cuando cambian los datos con revalidateTag, updateTag, revalidatePath o refresh.",
    skillId: "nextjs",
    level: "intermedio",
    minutes: 7,
    module: "Datos y caché",
    objective: "etiquetar resultados cacheados y elegir entre `revalidateTag`, `updateTag`, `revalidatePath` y `refresh` después de un cambio.",
    blocks: [
      {
        type: "p",
        text: "El dueño sube el precio de las medialunas desde su panel. Guarda el cambio y vuelve a la tienda: sigue viendo el precio viejo, porque el catálogo está cacheado por horas. Los clientes también. Necesitas avisarle a la caché que ese dato ya no sirve.",
      },
      {
        type: "term",
        term: "Revalidar",
        definition: "marcar un resultado guardado como viejo para que se vuelva a calcular con los datos actuales.",
      },
      {
        type: "term",
        term: "Etiqueta (tag)",
        definition: "un nombre que le pones a resultados cacheados, como `productos`, para después invalidarlos a todos juntos con una sola llamada.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como poner etiquetas de colores a los frascos de una despensa. Si se echa a perder la harina, no revisas frasco por frasco: tiras todos los que tienen la etiqueta «harina».",
      },
      { type: "h2", text: "Etiquetar al cachear" },
      {
        type: "code",
        lang: "ts",
        code: `import { cacheLife, cacheTag } from "next/cache";

export async function getProducto(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("productos", "producto-" + slug); // general y específica
  return db.producto.findUnique({ where: { slug } });
}`,
      },
      {
        type: "p",
        text: "Conviene poner dos niveles de etiqueta: una general (`productos`) para cuando cambia mucho a la vez, y una específica (`producto-medialunas`) para cuando cambia uno solo. Así no borras todo el catálogo por un precio.",
      },
      {
        type: "check",
        question: "Cambia solo el precio de las medialunas. ¿Qué etiqueta invalidas?",
        options: [
          "`productos`, para estar seguro de que se actualice todo el catálogo.",
          "`producto-medialunas`: borra solo lo que depende de ese producto.",
          "Ninguna: la caché detecta sola los cambios en la base y se actualiza.",
        ],
        answer: 1,
        explanation: "La etiqueta específica borra lo justo. Invalidar `productos` también funciona, pero obliga a recalcular todo el catálogo. La caché no vigila la base de datos: tienes que avisarle tú.",
      },
      { type: "h2", text: "Cuatro herramientas, cuatro situaciones" },
      {
        type: "compare",
        caption: "Cómo revalidar según la situación (todas se importan de next/cache)",
        columns: ["Qué hace", "Cuándo usarla"],
        rows: [
          { label: "`revalidateTag(tag, \"max\")`", values: ["Marca como viejo; la próxima visita recibe lo viejo mientras se recalcula", "Cambios que pueden tardar unos segundos en verse: un CMS, un webhook"] },
          { label: "`updateTag(tag)`", values: ["Borra al instante y la próxima petición espera el dato nuevo", "Solo en Server Actions, cuando el usuario debe ver su propio cambio"] },
          { label: "`revalidatePath(ruta)`", values: ["Invalida todo lo de una dirección", "Cuando no tienes etiquetas finas"] },
          { label: "`refresh()`", values: ["Vuelve a pedir los datos no cacheados de la página actual", "Desde una Server Action, sin tocar la caché"] },
        ],
      },
      {
        type: "p",
        text: "La diferencia clave está entre las dos primeras. Con `revalidateTag` el visitante siguiente puede ver el precio viejo una vez, pero no espera. Con `updateTag` quien hizo el cambio lo ve de inmediato. Eso se llama **leer lo que escribiste**.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// app/panel/acciones.ts
"use server";
import { updateTag } from "next/cache";

export async function cambiarPrecio(slug: string, precio: number) {
  // (en la lección de Server Actions vas a agregar sesión y validación)
  await db.producto.update({ where: { slug }, data: { precio } });
  updateTag("producto-" + slug); // el dueño ve el precio nuevo al instante
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "En Next.js 16, `revalidateTag` necesita un segundo argumento: un perfil como `\"max\"`. La forma vieja de un solo argumento está obsoleta. Si copias código de tutoriales antiguos, revísalo.",
      },
      {
        type: "try",
        prompt: "Tu blog recibe un aviso (webhook) del CMS cada vez que un editor publica. Y en el panel, un usuario edita su propia biografía. ¿Qué función usas en cada caso?",
        answer: "Webhook del CMS: `revalidateTag(\"articulos\", \"max\")` en un route handler; los lectores pueden ver la versión vieja un instante y no esperan. Biografía: `updateTag(\"usuario-\" + id)` dentro de la Server Action, para que el usuario vea su cambio apenas guarda.",
      },
      {
        type: "check",
        question: "Un usuario cambia su foto de perfil y, al volver a su página, sigue viendo la vieja hasta recargar. Usaste `revalidateTag(\"usuario-7\", \"max\")` en la Server Action. ¿Qué cambias?",
        options: [
          "Nada: es normal que tarde, la foto nueva aparece cuando la caché vence sola.",
          "Uso `updateTag(\"usuario-7\")`, que borra la entrada al instante para quien editó.",
          "Quito `\"use cache\"` de toda la app para que nada quede guardado.",
        ],
        answer: 1,
        explanation: "`revalidateTag` con `\"max\"` entrega lo viejo mientras recalcula: bien para otros visitantes, mal para quien acaba de editar. `updateTag` está pensado para ese caso de leer lo que escribiste.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La función `cambiarPrecio` es una Server Action, pero todavía le falta lo más importante: verificar quién la llama y validar lo que recibe. En el próximo módulo vas a escribir formularios completos y seguros.",
      },
    ],
    keyTakeaways: [
      "`cacheTag` pone etiquetas a resultados cacheados; usa una general y una específica.",
      "`revalidateTag(tag, \"max\")` entrega lo viejo mientras recalcula.",
      "`updateTag` borra al instante, solo en Server Actions, para leer lo que escribiste.",
      "La caché no vigila la base de datos: después de cada cambio, revalida tú.",
    ],
    practice: ["nextjs-cache-con-tags"],
  },

  // ───────────── Formularios y APIs ─────────────
  {
    slug: "nextjs-server-actions",
    title: "Server Actions: formularios que guardan en el servidor",
    summary: "Escribe una Server Action con \"use server\", úsala en un form que funciona sin JavaScript y protégela: sesión, validación y revalidación.",
    skillId: "nextjs",
    level: "intermedio",
    minutes: 8,
    module: "Formularios y APIs",
    objective: "escribir una Server Action que verifica la sesión, valida los datos, guarda y revalida.",
    blocks: [
      {
        type: "p",
        text: "Los clientes quieren dejar una reseña de cada producto. Antes, eso implicaba escribir una API, hacer un `fetch` desde el formulario, manejar errores de red y mantener los tipos sincronizados entre los dos lados. En Next.js puedes llamar a una función del servidor directamente desde el formulario.",
      },
      {
        type: "term",
        term: "Server Action",
        definition: "una función `async` marcada con `\"use server\"` que corre en el servidor y que puedes usar desde un formulario o un botón como si fuera local.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el buzón de sugerencias de la panadería: el cliente escribe en un papel, lo mete por la ranura y el encargado lo procesa adentro. El cliente no entra a la oficina. Pero ojo: cualquiera puede meter un papel en el buzón, así que el encargado tiene que revisar cada uno.",
      },
      { type: "h2", text: "La acción y el formulario" },
      {
        type: "code",
        lang: "ts",
        code: `// app/productos/[slug]/acciones.ts
"use server";
import { z } from "zod";
import { updateTag } from "next/cache";
import { verificarSesion } from "@/lib/dal";

const Resena = z.object({ texto: z.string().trim().min(3).max(500), slug: z.string() });

export async function crearResena(formData: FormData) {
  const sesion = await verificarSesion();                   // 1) ¿quién es?
  const datos = Resena.parse(Object.fromEntries(formData)); // 2) ¿es válido?
  await db.resena.create({ data: { ...datos, autorId: sesion.userId } }); // 3) guardar
  updateTag("resenas-" + datos.slug);                       // 4) revalidar
}`,
      },
      {
        type: "p",
        text: "`\"use server\"` en la primera línea convierte cada función exportada del archivo en una Server Action. La acción recibe un `FormData` con los campos del formulario, por su atributo `name`. **Zod** es una librería que valida datos con un esquema: si el texto está vacío o es enorme, falla. `verificarSesion` la vas a escribir en la lección de sesiones.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// app/productos/[slug]/page.tsx (Server Component)
import { crearResena } from "./acciones";

<form action={crearResena}>
  <input type="hidden" name="slug" value={slug} />
  <textarea name="texto" required />
  <button>Publicar reseña</button>
</form>`,
      },
      {
        type: "term",
        term: "Mejora progresiva",
        definition: "construir algo que funciona con lo básico (HTML) y mejora cuando hay más recursos (JavaScript), en lugar de depender de lo avanzado para funcionar.",
      },
      {
        type: "p",
        text: "Al pasar la acción a `action` del `form`, el formulario funciona **aunque el JavaScript todavía no haya cargado**: el navegador envía una petición normal. Cuando el JavaScript ya está, React intercepta el envío y actualiza la página sin recargarla.",
      },
      {
        type: "check",
        question: "Un usuario con conexión muy lenta envía la reseña antes de que cargue el JavaScript de la página. ¿Qué pasa?",
        options: [
          "No se envía: sin JavaScript cargado, un formulario con Server Action no hace nada.",
          "Se envía igual: el navegador hace un envío de formulario normal y la acción corre en el servidor.",
          "La reseña se guarda en el navegador y se envía sola cuando termina de cargar la página.",
        ],
        answer: 1,
        explanation: "Un `form` con una Server Action en `action` funciona como un formulario HTML clásico. Esa es la mejora progresiva: el JavaScript mejora la experiencia, pero no es requisito.",
      },
      { type: "h2", text: "Una acción es una puerta pública" },
      {
        type: "p",
        text: "Next.js crea, para cada acción, un punto de entrada en el servidor que recibe peticiones. Aunque el formulario solo aparezca para usuarios con sesión, cualquiera puede enviar una petición armada a mano a esa acción. El botón oculto no protege nada.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dentro de **cada** acción: verifica la sesión, verifica que el usuario tenga permiso sobre ese recurso y valida todos los datos. Los tipos de TypeScript no existen cuando el código corre: no te protegen de una petición falsa.",
      },
      {
        type: "diagram",
        caption: "El esqueleto de toda Server Action: si falla un paso, no se llega al siguiente.",
        layout: "flow",
        nodes: [
          { label: "Verificar sesión", sub: "¿quién es?" },
          { label: "Autorizar", sub: "¿puede hacer esto?" },
          { label: "Validar", sub: "Zod: ¿datos correctos?", highlight: true },
          { label: "Guardar" },
          { label: "Revalidar", sub: "updateTag" },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Next.js agrega protecciones: compara el origen de la petición para frenar ataques desde otros sitios y limita el tamaño del cuerpo a 1 MB por defecto (configurable en `experimental.serverActions`). Son una red de seguridad, no reemplazan tu verificación.",
      },
      {
        type: "check",
        question: "La acción `borrarResena(id)` solo aparece como botón en las reseñas propias del usuario. ¿Qué falta dentro de la acción?",
        options: [
          "Nada: como el botón solo se muestra al autor, nadie más puede llamar a la acción.",
          "Verificar la sesión y que la reseña con ese `id` sea del usuario antes de borrarla.",
          "Validar que el `id` tenga formato de número; con eso ya no se puede abusar de ella.",
        ],
        answer: 1,
        explanation: "Cualquiera puede llamar a la acción con cualquier `id`. Sin comprobar que la reseña es suya, un usuario podría borrar reseñas ajenas. Validar el formato es necesario, pero no reemplaza el permiso.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El formulario guarda, pero si la reseña es muy corta la acción lanza un error y el usuario no entiende qué pasó. En la próxima lección vas a mostrar errores junto a cada campo y un «Guardando…» mientras se envía.",
      },
    ],
    keyTakeaways: [
      "Una Server Action es una función `\"use server\"` que corre en el servidor.",
      "Un `form` con `action={accion}` funciona incluso sin JavaScript.",
      "Cada acción es una puerta pública: verifica sesión, permisos y datos dentro de ella.",
      "El esqueleto: sesión, autorización, validación, guardado y revalidación.",
    ],
  },
  {
    slug: "nextjs-estados-de-formulario",
    title: "Estados de un formulario: errores y «Guardando…»",
    summary: "Muestra errores de validación y el estado de envío con useActionState y useFormStatus, y usa redirect y errores esperados sin trampas.",
    skillId: "nextjs",
    level: "intermedio",
    minutes: 7,
    module: "Formularios y APIs",
    objective: "mostrar errores por campo y el estado de envío de un formulario con `useActionState` y `useFormStatus`.",
    blocks: [
      {
        type: "p",
        text: "Un cliente escribe «ok» como reseña y toca «Publicar». No pasa nada visible: la validación falló en el servidor y el error se perdió. Toca el botón cuatro veces más. El formulario necesita contar qué está pasando: si se está enviando y qué está mal.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el cajero de un banco: cuando le das un formulario mal completado, no lo tira a la basura en silencio. Te lo devuelve marcando en rojo qué casillero corregir. La acción tiene que hacer lo mismo: devolver los errores en lugar de lanzarlos.",
      },
      { type: "h2", text: "Errores esperados: se devuelven, no se lanzan" },
      {
        type: "code",
        lang: "ts",
        code: `"use server"; // mismos imports y esquema Resena de la lección anterior
export type Estado = { ok: boolean; errores?: Record<string, string[]> };

export async function crearResena(_previo: Estado, formData: FormData): Promise<Estado> {
  const sesion = await verificarSesion();
  const r = Resena.safeParse(Object.fromEntries(formData));
  if (!r.success) {
    return { ok: false, errores: z.flattenError(r.error).fieldErrors };
  }
  await db.resena.create({ data: { ...r.data, autorId: sesion.userId } });
  updateTag("resenas-" + r.data.slug);
  return { ok: true };
}`,
      },
      {
        type: "p",
        text: "Dos cambios: `safeParse` no lanza, sino que devuelve si salió bien, y la acción ahora recibe primero el **estado anterior** y devuelve uno nuevo. Un texto corto es un error esperado: se informa como dato. Lo inesperado (la base caída) sí se lanza.",
      },
      {
        type: "term",
        term: "useActionState",
        definition: "un hook de React que envuelve una acción y te da el último estado que devolvió, la versión de la acción para el formulario y si se está enviando.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `"use client";
import { useActionState } from "react";
import { crearResena, type Estado } from "./acciones";

export function FormResena({ slug }: { slug: string }) {
  const [estado, accion, enviando] = useActionState<Estado, FormData>(crearResena, { ok: false });
  return (
    <form action={accion}>
      <input type="hidden" name="slug" value={slug} />
      <textarea name="texto" aria-describedby="texto-error" />
      <p id="texto-error" aria-live="polite">{estado.errores?.texto?.[0]}</p>
      <button disabled={enviando}>{enviando ? "Publicando…" : "Publicar"}</button>
    </form>
  );
}`,
      },
      {
        type: "p",
        text: "El formulario ahora es Client Component, porque usa un hook. Muestra el primer error del campo `texto` y deshabilita el botón mientras se envía. `aria-live` hace que los lectores de pantalla anuncien el error cuando aparece.",
      },
      {
        type: "check",
        question: "La validación detecta que el texto tiene 2 letras. ¿Qué debería hacer la acción?",
        options: [
          "Lanzar un error con el mensaje, para que `error.tsx` se lo muestre al usuario.",
          "Devolver `{ ok: false, errores: ... }` para que el formulario lo muestre junto al campo.",
          "Guardar la reseña igual y avisarle después al usuario por email que es muy corta.",
        ],
        answer: 1,
        explanation: "Un dato mal cargado es un error esperado: el usuario puede corregirlo en el mismo formulario. Lanzarlo reemplazaría la pantalla por una página de error. `error.tsx` es para fallas inesperadas.",
      },
      { type: "h2", text: "El botón que sabe si su formulario se envía" },
      {
        type: "term",
        term: "useFormStatus",
        definition: "un hook de `react-dom` que, usado dentro de un componente hijo de un `form`, informa si ese formulario se está enviando.",
      },
      {
        type: "p",
        text: "Si quieres un botón reutilizable para todos tus formularios, `useFormStatus` evita pasarle el estado por props: el botón le pregunta directamente al formulario que lo contiene.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `"use client";
import { useFormStatus } from "react-dom";

export function BotonEnviar({ texto }: { texto: string }) {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "Guardando…" : texto}</button>;
}`,
      },
      { type: "h2", text: "Redirigir y dar respuesta inmediata" },
      {
        type: "list",
        items: [
          "`redirect(\"/gracias\")` lleva a otra página al terminar. Funciona lanzando una excepción especial: llámalo **fuera** de cualquier `try/catch`, o el `catch` se la traga.",
          "`useOptimistic` de React muestra el resultado antes de que responda el servidor (la reseña aparece al instante) y lo revierte si falla.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: envolver toda la acción en `try { ... redirect(\"/ok\") } catch { return { error: \"falló\" } }`. La redirección se captura como si fuera un error y el usuario ve «falló» aunque todo salió bien. Pon `redirect` después del bloque `try/catch`.",
      },
      {
        type: "try",
        prompt: "Diseña los estados de un formulario de registro: ¿qué ve el usuario mientras envía, si el email ya existe, si la base de datos se cae y si todo sale bien?",
        answer: "Mientras envía: botón deshabilitado con «Creando cuenta…». Email existente: error esperado devuelto como dato y mostrado junto al campo. Base caída: error inesperado lanzado, lo captura `error.tsx` con un botón para reintentar. Todo bien: `redirect` al panel, fuera del `try/catch`.",
      },
      {
        type: "check",
        question: "Tu acción hace `try { await guardar(); redirect(\"/listo\"); } catch (e) { return { error: \"No se pudo guardar\" }; }`. El guardado funciona. ¿Qué ve el usuario?",
        options: [
          "La página `/listo`, porque el guardado funcionó y `redirect` se ejecuta normal.",
          "«No se pudo guardar», porque `redirect` lanza una excepción que el `catch` atrapa.",
          "Un error de compilación, porque `redirect` no se puede usar dentro de un `try`.",
        ],
        answer: 1,
        explanation: "`redirect` interrumpe lanzando una excepción especial. Dentro del `try`, el `catch` la atrapa y devuelve el mensaje de error. Mueve `redirect` fuera del bloque.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las Server Actions sirven para tu propia interfaz. Pero ¿qué pasa si la pasarela de pagos necesita avisarte que un pago se aprobó, o una app móvil quiere tus productos? Para eso, en la próxima lección, vas a crear tu propia API.",
      },
    ],
    keyTakeaways: [
      "Los errores esperados se devuelven como datos; los inesperados se lanzan.",
      "`useActionState` da el último estado, la acción para el `form` y si se está enviando.",
      "`useFormStatus` permite un botón que sabe si su formulario se envía.",
      "`redirect` lanza una excepción: llámalo fuera de `try/catch`.",
    ],
  },
  {
    slug: "nextjs-route-handlers",
    title: "Route handlers: tu propia API",
    summary: "Crea endpoints con route.ts para apps móviles, webhooks y servicios externos, y recibe un webhook verificando su firma o un secreto.",
    skillId: "nextjs",
    level: "intermedio",
    minutes: 7,
    module: "Formularios y APIs",
    objective: "crear un endpoint con `route.ts` y protegerlo con un secreto antes de procesar lo que recibe.",
    blocks: [
      {
        type: "p",
        text: "La panadería lanzó una app móvil que necesita la lista de productos en formato JSON. Además, la pasarela de pagos quiere avisarle a tu servidor cada vez que se aprueba un pago. Ninguno de los dos es una página: necesitan una dirección que responda datos.",
      },
      {
        type: "term",
        term: "Route handler",
        definition: "un archivo `route.ts` dentro de `app/` que responde peticiones HTTP con datos en lugar de una página. Exporta una función por cada método: `GET`, `POST`, etc.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Si las páginas son la vidriera de la panadería, los route handlers son la ventanilla de pedidos mayoristas: no se muestra nada lindo, se entregan cajas con lo que se pidió, en un formato acordado.",
      },
      { type: "h2", text: "Un endpoint GET" },
      {
        type: "code",
        lang: "ts",
        code: `// app/api/productos/[slug]/route.ts → GET /api/productos/medialunas
import { getProducto } from "@/lib/productos";

export async function GET(_req: Request, ctx: RouteContext<"/api/productos/[slug]">) {
  const { slug } = await ctx.params;
  const producto = await getProducto(slug);
  if (!producto) {
    return Response.json({ error: "No encontrado" }, { status: 404 });
  }
  return Response.json({ nombre: producto.nombre, precio: producto.precio });
}`,
      },
      {
        type: "p",
        text: "Usa las piezas estándar de la web: `Request` para lo que llega y `Response` para lo que devuelves. Como en las páginas, `params` es una promesa. Si llega un método que no exportaste, por ejemplo un `DELETE`, Next.js responde 405 (método no permitido).",
      },
      {
        type: "check",
        question: "Tienes `app/api/salud/page.tsx` y quieres agregar `app/api/salud/route.ts`. ¿Qué pasa?",
        options: [
          "Funcionan los dos: la página responde a navegadores y el handler a las apps.",
          "Un error: `page.tsx` y `route.ts` en la misma carpeta responderían la misma dirección.",
          "El `route.ts` reemplaza a la página sin avisar y la página deja de verse.",
        ],
        answer: 1,
        explanation: "Cada dirección tiene un solo dueño: o una página o un route handler. Si necesitas ambos, ponlos en carpetas distintas, como `/salud` y `/api/salud`.",
      },
      { type: "h2", text: "Recibir un webhook sin dejar la puerta abierta" },
      {
        type: "term",
        term: "Webhook",
        definition: "un aviso automático que un servicio externo (pagos, un CMS) envía a una dirección tuya cuando pasa algo, como «se aprobó el pago 123».",
      },
      {
        type: "p",
        text: "Esa dirección es pública: cualquiera podría enviarle «se aprobó el pago 123» y conseguir pan gratis. Por eso los servicios firman sus avisos con un secreto compartido, o lo envían en una cabecera. Antes de hacer nada, verificas.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// app/api/revalidar/route.ts
import { revalidateTag } from "next/cache";
import { timingSafeEqual } from "node:crypto";

export async function POST(req: Request) {
  const recibido = Buffer.from(req.headers.get("x-secreto") ?? "");
  const esperado = Buffer.from(process.env.REVALIDATE_SECRET ?? "");
  if (esperado.length === 0 || recibido.length !== esperado.length || !timingSafeEqual(recibido, esperado)) {
    return new Response("No autorizado", { status: 401 });
  }
  revalidateTag("articulos", "max");
  return Response.json({ ok: true });
}`,
      },
      {
        type: "p",
        text: "`timingSafeEqual` compara los dos secretos tardando siempre lo mismo, para que nadie pueda adivinarlo midiendo tiempos de respuesta. Si el proveedor firma el contenido, lee el cuerpo **crudo** con `await req.text()`: la firma se calcula sobre esos bytes exactos, y convertirlo a JSON antes la rompe.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Responde rápido al webhook. Si el trabajo es pesado (enviar mails, generar facturas), guárdalo en una cola y procésalo aparte: muchos proveedores reintentan si tardas, y podrías procesar dos veces el mismo pago.",
      },
      {
        type: "compare",
        caption: "¿Server Action o route handler?",
        columns: ["Server Action", "Route handler"],
        rows: [
          { label: "Quién llama", values: ["Tu propia interfaz", "Apps móviles, servicios externos, webhooks"] },
          { label: "Para qué", values: ["Crear, editar, borrar desde un formulario", "Exponer datos o recibir avisos"] },
          { label: "Leer datos para tus páginas", values: ["No: usa Server Components", "No: usa Server Components"] },
        ],
      },
      {
        type: "check",
        question: "Tu página de productos necesita la lista de productos. Un compañero propone hacer `fetch(\"/api/productos\")` desde el Server Component. ¿Qué le sugieres?",
        options: [
          "Que está bien: así se reutiliza la API y la lógica de productos queda en un solo lugar.",
          "Que llame directo a `getProductos()`: pasar por el route handler suma un viaje de red innecesario.",
          "Que lo haga desde un `useEffect` en el cliente, que es donde corresponde llamar a una API.",
        ],
        answer: 1,
        explanation: "El Server Component ya corre en el servidor: puede usar la misma función que usa el route handler. Llamar a tu propia API agrega una petición HTTP sin ganar nada. Los route handlers son para clientes externos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hay una pieza más que corre en el servidor, y lo hace antes que todo lo demás: el proxy. En la próxima lección vas a usarlo para redirigir y agregar cabeceras, y vas a ver por qué no alcanza para proteger tu app.",
      },
    ],
    keyTakeaways: [
      "Un `route.ts` exporta una función por método HTTP y usa `Request`/`Response` estándar.",
      "Una carpeta tiene `page.tsx` o `route.ts`, nunca los dos.",
      "Verifica secreto o firma de cada webhook antes de procesarlo, con comparación de tiempo constante.",
      "Los route handlers son para clientes externos; tus páginas leen datos directamente.",
    ],
  },
];

export default lessons;
