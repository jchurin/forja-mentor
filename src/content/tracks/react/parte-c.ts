import type { Lesson } from "../../types";

/** React (formato guiado): lecciones 17–24. Ver docs/curriculum/react.md */
const lessons: Lesson[] = [
  {
    slug: "react-context-datos-compartidos",
    title: "Context y dónde vive cada tipo de estado",
    summary: "Comparte datos como la sesión o el tema con Context sin pasarlos por cada nivel, y elige el lugar correcto para cada tipo de estado de tu app.",
    skillId: "react",
    level: "intermedio",
    minutes: 8,
    module: "Apps que crecen",
    objective: "compartir datos con Context sin prop drilling y elegir dónde guardar cada tipo de estado.",
    blocks: [
      {
        type: "p",
        text: "El usuario logueado se necesita en el avatar del encabezado, en el formulario de comentarios y en la página de ajustes. Todos están cinco niveles por debajo de `App`. Para que el dato llegue, cada componente del medio recibe la prop `usuario` solo para pasársela al siguiente, aunque él no la use.",
      },
      {
        type: "term",
        term: "Prop drilling",
        definition: "pasar una prop a través de varios componentes que no la usan, solo para que llegue a uno que está más abajo en el árbol.",
      },
      {
        type: "term",
        term: "Context",
        definition: "un mecanismo de React para que un componente provea un valor y cualquier descendiente lo lea directamente, sin pasarlo por cada nivel.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el wifi de una casa. En lugar de llevar un cable a cada habitación, el router emite la señal y cualquier dispositivo la toma. El proveedor del contexto es el router. Dónde se rompe la analogía: cuando la señal cambia, todos los dispositivos conectados se enteran, aunque no les importe.",
      },
      { type: "h2", text: "Crear, proveer y leer" },
      {
        type: "code",
        lang: "tsx",
        code: `import { createContext, use, useState, type ReactNode } from "react";

type Sesion = { usuario: string | null; salir: () => void };
const SesionContext = createContext<Sesion | null>(null);

export function SesionProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<string | null>("Ana");
  return <SesionContext value={{ usuario, salir: () => setUsuario(null) }}>{children}</SesionContext>;
}

export function useSesion() {
  const sesion = use(SesionContext);
  if (!sesion) throw new Error("useSesion debe usarse dentro de <SesionProvider>");
  return sesion;
}`,
      },
      {
        type: "p",
        text: "`createContext` crea el contexto. `SesionProvider` lo provee: todo lo que esté dentro de él, a cualquier profundidad, puede leer la sesión. En React 19 el contexto se usa directamente como proveedor (`<SesionContext value={...}>`); en código anterior vas a ver `<SesionContext.Provider>`. Para leerlo se usa `use` o `useContext`.",
      },
      {
        type: "p",
        text: "Envolver la lectura en un hook propio, `useSesion`, tiene ventajas: un mensaje claro si alguien olvida el proveedor y un tipo sin `null`. En el avatar escribes `const { usuario, salir } = useSesion();` y listo, sin props en el medio.",
      },
      {
        type: "check",
        question: "Un componente llama a `useSesion()` pero está fuera de `<SesionProvider>`. ¿Qué pasa?",
        options: [
          "Recibe la sesión igual, porque el contexto es global y cualquier componente puede leerlo.",
          "`use` devuelve el valor por defecto (`null`) y el hook lanza el error con el mensaje claro.",
          "React busca el proveedor más cercano en otra rama del árbol y usa la sesión que encuentre.",
        ],
        answer: 1,
        explanation: "Sin proveedor arriba, se lee el valor por defecto de `createContext`, acá `null`. El hook lo detecta y avisa, en lugar de fallar más tarde con un error confuso como «no se puede leer usuario de null».",
      },
      { type: "h2", text: "El costo y cómo evitarlo" },
      {
        type: "p",
        text: "Cuando cambia el `value` de un proveedor, **todos** los componentes que leen ese contexto se vuelven a renderizar. Por eso Context funciona muy bien con datos que cambian poco, como la sesión, el tema o el idioma, y mal con datos que cambian muchas veces por segundo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Antes de crear un contexto, prueba la composición con `children`: muchas veces el componente intermedio puede recibir ya armado lo que va adentro, y el prop drilling desaparece sin costo. Y no mezcles en un mismo contexto datos que cambian a ritmos muy distintos: divídelos.",
      },
      { type: "h2", text: "Dónde vive cada tipo de estado" },
      {
        type: "compare",
        caption: "No todo el estado es igual: cada tipo tiene su lugar",
        columns: ["Ejemplo", "Dónde guardarlo"],
        rows: [
          { label: "De un componente", values: ["Un menú abierto, el texto de un input", "`useState` en ese componente"] },
          { label: "Compartido por hermanos", values: ["La búsqueda y la lista", "Elevado al padre común"] },
          { label: "Global que cambia poco", values: ["Sesión, tema, idioma", "Context"] },
          { label: "Global que cambia mucho", values: ["Un editor colaborativo, un tablero en vivo", "Una librería de estado, como Zustand o Redux Toolkit"] },
          { label: "Datos del servidor", values: ["Productos, pedidos, perfil", "Una caché, como TanStack Query, o Server Components"] },
          { label: "Lo que se comparte por link", values: ["Filtros, página, pestaña", "La URL"] },
        ],
      },
      {
        type: "p",
        text: "El error más caro en proyectos React es tratar los datos del servidor como estado propio: guardarlos en un contexto global y sincronizarlos a mano con efectos. Esos datos tienen dueño, el servidor. Lo que tú tienes es una copia que puede quedar vieja, y para manejar copias existen herramientas de caché.",
      },
      {
        type: "check",
        question: "En una tienda, los filtros de categoría y precio deben sobrevivir si el usuario recarga la página o comparte el link con un amigo. ¿Dónde los guardas?",
        options: [
          "En un `useState` del catálogo, que React guarda entre recargas.",
          "En un contexto global, que se comparte con cualquiera que abra la app.",
          "En la URL, como parámetros: `?categoria=mates&max=20000`.",
        ],
        answer: 2,
        explanation: "El estado de React y el contexto se pierden al recargar y no viajan en un link. La URL sí: quien abre el link ve los mismos filtros. Los routers de React tienen hooks para leer y cambiar esos parámetros.",
      },
      {
        type: "try",
        prompt: "Clasifica estos datos de una app de delivery: el tema oscuro, la lista de restaurantes cercanos, si el menú lateral está abierto, la dirección de entrega elegida en el checkout.",
        answer: "Tema oscuro: Context (global, cambia poco). Restaurantes cercanos: datos del servidor, en una caché. Menú lateral: `useState` local del componente del menú. Dirección elegida: estado del flujo de checkout, en el componente que lo dirige o en un reducer; si debe sobrevivir a una recarga, en la URL o guardada en el servidor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Dijimos que los datos del servidor merecen herramientas propias. En la próxima lección vas a cargarlos con una librería de caché y con `Suspense`, y a decidir qué mostrar mientras llegan.",
      },
    ],
    keyTakeaways: [
      "Context deja que cualquier descendiente lea un valor sin pasarlo por cada nivel.",
      "En React 19 provees con `<MiContexto value={...}>` y lees con `use` o `useContext`.",
      "Todos los que leen un contexto se re-renderizan cuando cambia: úsalo para datos que cambian poco.",
      "Cada tipo de estado tiene su lugar: local, elevado, Context, librería, caché del servidor o URL.",
    ],
  },
  {
    slug: "react-cargar-datos-con-suspense",
    title: "Cargar datos: Suspense, use() y caché",
    summary: "Carga datos del servidor con una librería de caché como TanStack Query o con use() y Suspense, y decide qué mostrar mientras llegan o si fallan.",
    skillId: "react",
    level: "intermedio",
    minutes: 8,
    module: "Apps que crecen",
    objective: "cargar datos con una librería de caché o con `use()` y decidir dónde poner los límites de `Suspense`.",
    blocks: [
      {
        type: "p",
        text: "La pantalla de un pedido muestra el resumen, el seguimiento y unas recomendaciones. Si cada parte pide sus datos con un efecto, hay tres estados de carga, tres manejos de error y spinners que aparecen y desaparecen. Además, si vuelves a la pantalla, todo se pide otra vez aunque nada haya cambiado.",
      },
      {
        type: "term",
        term: "Caché",
        definition: "una copia guardada de datos ya pedidos, para mostrarlos al instante la próxima vez y pedirlos de nuevo solo cuando haga falta.",
      },
      { type: "h2", text: "Una librería de caché" },
      {
        type: "p",
        text: "En una app que vive en el navegador, la opción más usada es TanStack Query. Le dices qué datos quieres y cómo pedirlos; ella se encarga de la caché, de no repetir pedidos iguales, de reintentar si fallan y de actualizar datos viejos.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `import { useQuery } from "@tanstack/react-query";

function MisPedidos() {
  const { data, isPending, error } = useQuery({
    queryKey: ["pedidos"],      // nombre de estos datos en la caché
    queryFn: obtenerPedidos,    // función async que hace el fetch
  });

  if (isPending) return <p>Cargando pedidos…</p>;
  if (error) return <p role="alert">No pudimos cargar tus pedidos.</p>;
  return <ul>{data.map((p) => <li key={p.id}>{p.numero}</li>)}</ul>;
}`,
      },
      {
        type: "p",
        text: "`queryKey` identifica los datos: si dos componentes piden `[\"pedidos\"]`, se hace un solo pedido y ambos reciben el resultado. Al volver a la pantalla, los datos se muestran al instante desde la caché y se actualizan por detrás. Tú solo escribes `obtenerPedidos`, que debe lanzar un error si la respuesta no es exitosa.",
      },
      {
        type: "check",
        question: "Tu encabezado y tu página de pedidos llaman a `useQuery({ queryKey: [\"pedidos\"], ... })` al mismo tiempo. ¿Cuántos pedidos al servidor se hacen?",
        options: [
          "Dos, uno por componente, porque cada `useQuery` pide sus propios datos.",
          "Uno: la librería ve la misma `queryKey` y comparte el resultado.",
          "Ninguno hasta que el usuario recargue la página.",
        ],
        answer: 1,
        explanation: "La `queryKey` es el nombre de los datos en la caché. Con el mismo nombre, la librería junta los pedidos en uno y ambos componentes reciben los mismos datos.",
      },
      { type: "h2", text: "Suspense: qué mostrar mientras esperas" },
      {
        type: "term",
        term: "Suspense",
        definition: "un componente de React que muestra un contenido provisorio (`fallback`) mientras alguna parte de adentro todavía espera datos o código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante: mientras preparan tu plato, te traen pan. No te dejan con la mesa vacía ni esperan a tener toda la comida para servir algo. `Suspense` es el pan: el `fallback` ocupa el lugar hasta que el contenido está listo.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `import { Suspense, use } from "react";

function Recomendaciones({ promesa }: { promesa: Promise<Producto[]> }) {
  const productos = use(promesa); // espera aquí sin escribir estados de carga
  return <ul>{productos.map((p) => <li key={p.id}>{p.nombre}</li>)}</ul>;
}

// En la página:
<Suspense fallback={<p>Buscando recomendaciones…</p>}>
  <Recomendaciones promesa={promesaRecomendaciones} />
</Suspense>`,
      },
      {
        type: "p",
        text: "`use(promesa)` lee el resultado de una promesa. Si todavía no llegó, el componente se **suspende**: React muestra el `fallback` del `Suspense` más cercano y vuelve a intentarlo cuando la promesa se resuelve. El resto de la página no espera.",
      },
      {
        type: "diagram",
        caption: "Solo la parte lenta muestra el fallback; el resto de la página ya se ve.",
        layout: "nested",
        root: {
          label: "Página del pedido",
          children: [
            { label: "Resumen", sub: "datos rápidos: ya visibles" },
            { label: "Seguimiento", sub: "ya visible" },
            {
              label: "Suspense",
              sub: "fallback: «Buscando…»",
              highlight: true,
              children: [{ label: "Recomendaciones", sub: "espera su promesa" }],
            },
          ],
        },
      },
      {
        type: "callout",
        tone: "warning",
        text: "No crees la promesa dentro del componente que la lee: `use(fetch(...))` en el render crea una promesa nueva en cada intento y entra en un bucle infinito. La promesa debe venir de afuera: de un Server Component, de una caché o de una librería, como `useSuspenseQuery` de TanStack Query.",
      },
      {
        type: "p",
        text: "Si una promesa falla, el error sube hasta el **Error Boundary** más cercano: un componente que muestra un mensaje en lugar de romper la página entera. Se suele usar la librería `react-error-boundary`. Pon los `Suspense` donde tenga sentido visual, por secciones, no alrededor de cada componente: muchos spinners a la vez marean.",
      },
      {
        type: "check",
        question: "Una página tiene un encabezado rápido y una tabla de reportes que tarda 4 segundos. Hoy todo está dentro de un único `Suspense` y el usuario ve un spinner durante 4 segundos. ¿Qué cambias?",
        options: [
          "Nada: es lo correcto para que la página aparezca completa y no se mueva al cargar.",
          "Envolver solo la tabla en su propio `Suspense`, así el encabezado se ve enseguida.",
          "Poner un `Suspense` alrededor de cada fila de la tabla, para que vayan apareciendo.",
        ],
        answer: 1,
        explanation: "Un límite propio para la parte lenta deja ver el resto de inmediato. Un `Suspense` por fila llenaría la pantalla de spinners que aparecen en distinto orden.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "¿Y si los datos no viajaran al navegador en absoluto, y los componentes se ejecutaran directamente en el servidor, cerca de la base de datos? Eso son los Server Components, el próximo tema.",
      },
    ],
    keyTakeaways: [
      "Los datos del servidor se manejan con una caché, como TanStack Query, y no con efectos a mano.",
      "La `queryKey` identifica los datos: pedidos iguales se comparten y se reutilizan.",
      "`Suspense` muestra un `fallback` mientras una parte espera; `use(promesa)` la hace esperar.",
      "Crea las promesas fuera del componente que las lee y pon los límites por secciones.",
    ],
  },
  {
    slug: "react-server-components-y-server-functions",
    title: "Server Components y Server Functions",
    summary: "Decide qué componentes corren en el servidor y cuáles en el navegador con use client, y escribe Server Functions que autentican y validan siempre.",
    skillId: "react",
    level: "avanzado",
    minutes: 9,
    module: "Apps que crecen",
    objective: "decidir qué componente corre en el servidor y cuál en el navegador, y escribir una Server Function segura.",
    blocks: [
      {
        type: "p",
        text: "La página de un producto muestra la descripción en Markdown, las opiniones y un botón de favorito. Para mostrarla, el teléfono del usuario descarga la librería de Markdown, el código que pide los datos y espera varias respuestas del servidor. Con una conexión lenta, tarda segundos. Y lo único interactivo es un botón.",
      },
      {
        type: "term",
        term: "Server Component",
        definition: "un componente que se ejecuta solo en el servidor. Puede leer la base de datos directamente, y su código nunca se descarga en el navegador.",
      },
      {
        type: "term",
        term: "Client Component",
        definition: "un componente que también se ejecuta en el navegador, y por eso puede usar estado, efectos y eventos. Se marca con `\"use client\"` al principio del archivo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. Los platos se preparan en la cocina, donde están los ingredientes y las herramientas pesadas. A la mesa llega el plato listo, más el salero, que es lo único que el cliente manipula. Los Server Components son la cocina; los Client Components, el salero.",
      },
      { type: "h2", text: "Dividir entre servidor y navegador" },
      {
        type: "code",
        lang: "tsx",
        code: `// app/productos/[id]/page.tsx: Server Component (por defecto)
import { BotonFavorito } from "./boton-favorito";

export default async function PaginaProducto({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const producto = await db.producto.buscar(id); // directo a la base, en el servidor
  return (
    <article>
      <h1>{producto.nombre}</h1>
      <Markdown texto={producto.descripcion} />  {/* esta librería no viaja al navegador */}
      <BotonFavorito productoId={producto.id} />
    </article>
  );
}`,
      },
      {
        type: "code",
        lang: "tsx",
        code: `// app/productos/[id]/boton-favorito.tsx
"use client";
import { useState } from "react";

export function BotonFavorito({ productoId }: { productoId: string }) {
  const [activo, setActivo] = useState(false);
  return <button onClick={() => setActivo(!activo)} aria-pressed={activo}>{activo ? "★" : "☆"}</button>;
}`,
      },
      {
        type: "p",
        text: "Esta división la usan frameworks como Next.js. Ahí, los componentes son de servidor salvo que digas lo contrario. Un Server Component puede ser `async` y esperar datos con `await`. `\"use client\"` marca una frontera: ese archivo, y todo lo que importa, se envía al navegador. Al teléfono solo llegan el HTML y el código del botón.",
      },
      {
        type: "list",
        items: [
          "Pon `\"use client\"` lo más abajo posible del árbol: en las hojas interactivas, no en la página entera.",
          "Las props que pasan del servidor a un Client Component deben poder convertirse en texto: datos, no funciones ni instancias de clases.",
          "Un Client Component puede recibir Server Components ya armados como `children`.",
        ],
      },
      {
        type: "check",
        question: "Escribes un `useState` en un componente que está en un archivo sin `\"use client\"`, dentro de un framework con Server Components. ¿Qué pasa?",
        options: [
          "Funciona normal: React detecta el hook y convierte solo el componente en uno de cliente.",
          "Da error: los Server Components no tienen estado; esa parte va en un archivo con `\"use client\"`.",
          "El estado se guarda en la base de datos del servidor y se comparte entre todos los usuarios conectados.",
        ],
        answer: 1,
        explanation: "Un Server Component se ejecuta una vez en el servidor y produce HTML: no hay nada que re-renderizar en el navegador. La parte con estado o eventos se separa en un Client Component.",
      },
      { type: "h2", text: "Server Functions: el navegador llama al servidor" },
      {
        type: "term",
        term: "Server Function",
        definition: "una función `async` marcada con `\"use server\"` que se ejecuta en el servidor, pero que puedes llamar desde el navegador, por ejemplo como `action` de un formulario.",
      },
      {
        type: "code",
        lang: "ts",
        code: `"use server";
import { z } from "zod";

const Opinion = z.object({ productoId: z.string().uuid(), texto: z.string().min(1).max(1000) });

export async function publicarOpinion(_previo: unknown, datos: FormData) {
  const usuario = await obtenerUsuarioDeSesion();       // 1. ¿quién llama?
  if (!usuario) return { error: "Inicia sesión para opinar" };
  const r = Opinion.safeParse(Object.fromEntries(datos)); // 2. ¿los datos son válidos?
  if (!r.success) return { error: "Revisa tu opinión" };
  await db.opinion.crear({ ...r.data, autorId: usuario.id }); // 3. recién ahora, guardar
  return { ok: true };
}`,
      },
      {
        type: "p",
        text: "Desde un Client Component la usas como cualquier acción: `useActionState(publicarOpinion, {})`, igual que en la lección de formularios. El framework se encarga de enviar los datos al servidor y traer la respuesta. Para que la pantalla responda al instante, puedes combinarla con `useOptimistic` y mostrar la opinión antes de que el servidor confirme.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Aunque se escriba como una función, una Server Function es un **endpoint público**: cualquiera puede llamarla con los datos que quiera, sin pasar por tu formulario. Siempre comprueba quién llama, valida la entrada y verifica que tenga permiso sobre lo que quiere tocar.",
      },
      {
        type: "check",
        question: "Escribes `eliminarProyecto(id)` con `\"use server\"`, y solo muestras el botón de eliminar al dueño del proyecto. ¿Es suficiente?",
        options: [
          "Sí: si el botón no se ve, nadie puede llamar a la función desde la página.",
          "No: la función debe verificar en el servidor que quien llama es el dueño de ese proyecto.",
          "Sí, siempre que el `id` sea un UUID difícil de adivinar y nunca aparezca en la URL ni en los logs.",
        ],
        answer: 1,
        explanation: "Esconder el botón es solo interfaz. Cualquiera puede llamar a la Server Function directamente. La verificación de permisos tiene que estar dentro de la función, en el servidor.",
      },
      {
        type: "compare",
        caption: "Qué puede hacer cada tipo de componente",
        columns: ["Server Component", "Client Component"],
        rows: [
          { label: "Leer la base de datos o secretos", values: ["Sí, directamente", "No: pide al servidor"] },
          { label: "useState, efectos, eventos", values: ["No", "Sí"] },
          { label: "Su código llega al navegador", values: ["No", "Sí"] },
        ],
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conoces todas las piezas para construir una app React completa. El último módulo es sobre producción: que sea rápida, que tenga tests, que la pueda usar cualquier persona, que sea segura y que llegue a internet.",
      },
    ],
    keyTakeaways: [
      "Los Server Components corren en el servidor: leen datos directo y su código no se descarga.",
      "`\"use client\"` marca los componentes interactivos; ponlo en las hojas, lo más abajo posible.",
      "Las Server Functions se llaman desde el navegador pero corren en el servidor.",
      "Una Server Function es un endpoint público: autentica, valida y verifica permisos siempre.",
    ],
  },
  {
    slug: "react-rendimiento-medir-y-optimizar",
    title: "Rendimiento: medir y optimizar",
    summary: "Encuentra con el Profiler qué hace lenta una pantalla y elige la técnica justa: bajar el estado, useDeferredValue, lazy, memo o React Compiler.",
    skillId: "react",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "encontrar con el Profiler qué hace lenta una pantalla y elegir la técnica que la arregla.",
    blocks: [
      {
        type: "p",
        text: "Tu buscador filtra un catálogo de 5.000 productos. En tu computadora va bien, pero en un teléfono de gama media cada tecla tarda en aparecer: escribes «zapatillas» y las letras llegan de a saltos. Antes de tocar código, hay que saber qué es lo lento.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un buen médico pide análisis antes de recetar. Tomar remedios «por las dudas» no cura y trae efectos secundarios. Optimizar sin medir es lo mismo: agregas complejidad al código y el problema real sigue ahí.",
      },
      {
        type: "term",
        term: "Profiler",
        definition: "la pestaña de React DevTools, la extensión de React para el navegador, que graba una interacción y muestra qué componentes se renderizaron, por qué y cuánto tardaron.",
      },
      { type: "h2", text: "Por qué se renderiza un componente" },
      {
        type: "list",
        items: [
          "Cambió su estado.",
          "Se renderizó su padre: por defecto, los hijos se renderizan con él.",
          "Cambió un contexto que lee.",
        ],
      },
      {
        type: "p",
        text: "Renderizar no es lo mismo que cambiar la pantalla: React compara y toca el DOM solo si algo cambió. La mayoría de los renders son baratos y no hay que hacer nada. El problema aparece cuando un render caro, como filtrar y dibujar miles de filas, ocurre en cada tecla.",
      },
      {
        type: "check",
        question: "El Profiler muestra que, al escribir en el buscador, toda la página se re-renderiza, incluido un gráfico pesado que no tiene nada que ver. El estado del texto vive en `App`. ¿Qué haces primero?",
        options: [
          "Envolver cada componente de la página en `memo`, empezando por el gráfico pesado y la barra lateral.",
          "Bajar el estado del texto al componente del buscador, para que solo él y la lista se rendericen.",
          "Reescribir el gráfico con otra librería más liviana que dibuje más rápido.",
        ],
        answer: 1,
        explanation: "Si el estado vive arriba, cada cambio arrastra a toda la página. Moverlo cerca de quien lo usa es la optimización más simple y efectiva, y no agrega código nuevo.",
      },
      { type: "h2", text: "Que escribir siga siendo fluido" },
      {
        type: "term",
        term: "Valor diferido",
        definition: "una copia de un valor que React actualiza con menos prioridad. La pantalla responde primero a lo urgente, como la tecla, y después recalcula lo pesado.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `import { memo, useDeferredValue, useState } from "react";
const ListaProductos = memo(function ListaProductos({ filtro }: { filtro: string }) {
  const visibles = filtrarCatalogo(filtro); // caro: miles de productos
  return <ul>{visibles.map((p) => <li key={p.id}>{p.nombre}</li>)}</ul>;
});
function Buscador() {
  const [texto, setTexto] = useState("");
  const textoDiferido = useDeferredValue(texto);
  return (
    <>
      <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      <ListaProductos filtro={textoDiferido} />
    </>
  );
}`,
      },
      {
        type: "p",
        text: "El input usa `texto` y se actualiza enseguida. La lista recibe `textoDiferido`, que React actualiza cuando tiene tiempo: si llega otra tecla a mitad del cálculo, lo descarta y empieza con el valor nuevo. `memo` evita que la lista se renderice si su prop no cambió. `useTransition` logra lo mismo cuando eres tú quien llama al `set`.",
      },
      {
        type: "compare",
        caption: "Qué técnica corresponde a cada síntoma",
        columns: ["Qué pasa", "Técnica"],
        rows: [
          { label: "Se renderiza de más", values: ["Partes que no usan el dato", "Bajar el estado; dividir contextos"] },
          { label: "Escritura trabada", values: ["Un cálculo caro en cada tecla", "`useDeferredValue` o `useTransition`"] },
          { label: "Lista enorme", values: ["Miles de filas en el DOM", "Virtualizar: dibujar solo lo visible"] },
          { label: "Carga inicial lenta", values: ["Mucho JavaScript al entrar", "`lazy` y `Suspense` para pantallas secundarias"] },
        ],
      },
      { type: "h2", text: "React Compiler" },
      {
        type: "p",
        text: "Durante años, la receta fue memorizar a mano con `memo`, `useMemo` y `useCallback`. Hoy existe **React Compiler**, estable desde fines de 2025: analiza tu código al hacer el build y agrega esa memorización automáticamente. Si tu proyecto lo usa, escribe código simple y deja la memorización manual para casos que el Profiler demuestre.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El compilador asume que respetas las reglas de React: componentes puros, sin mutar props ni estado y hooks siempre en el mismo orden. Si las rompes, no puede optimizar ese componente. Las reglas que viste en la ruta no son estilo: son lo que permite que tu código sea rápido.",
      },
      {
        type: "check",
        question: "Un compañero envuelve todos los cálculos en `useMemo` y todas las funciones en `useCallback`, sin haber medido nada, en un proyecto que ya usa React Compiler. ¿Qué le dices?",
        options: [
          "Que está bien: cuanta más memorización, más rápido, y el compilador no la duplica.",
          "Que mida primero: el compilador ya memoriza, y lo manual suma código y casi nunca cambia nada.",
          "Que use `memo` en vez de `useMemo` y `useCallback`, porque así memoriza el componente entero de una vez.",
        ],
        answer: 1,
        explanation: "Memorizar tiene un costo: más código y comparaciones en cada render. Con el compilador activo, la mayoría ya está hecha. Primero se mide y después se optimiza lo que el Profiler señala.",
      },
      {
        type: "try",
        prompt: "Tu app tiene una pantalla de «Reportes» con una librería de gráficos pesada que solo usa el 5% de los usuarios. ¿Cómo evitas que todos la descarguen al entrar?",
        answer: "Con carga diferida: `const Reportes = lazy(() => import(\"./Reportes\"));` y en la ruta `<Suspense fallback={<p>Cargando…</p>}><Reportes /></Suspense>`. El código de reportes se descarga recién cuando alguien abre esa pantalla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Optimizar o refactorizar sin red de seguridad da miedo: ¿y si rompes algo sin darte cuenta? Los tests son esa red. En la próxima lección vas a escribir tests que prueban lo que ve el usuario.",
      },
    ],
    keyTakeaways: [
      "Mide con el Profiler de React DevTools antes de optimizar; la mayoría de los renders son baratos.",
      "La optimización más simple es bajar el estado cerca de quien lo usa.",
      "`useDeferredValue` y `useTransition` mantienen fluida la escritura mientras se recalcula algo pesado.",
      "React Compiler memoriza automáticamente si respetas las reglas de React.",
    ],
  },
  {
    slug: "react-testing-de-componentes",
    title: "Testing de componentes",
    summary: "Escribe tests de componentes con Vitest y Testing Library que buscan elementos por su rol, simulan al usuario y esperan bien el contenido asíncrono.",
    skillId: "react",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "escribir un test de componente con Vitest y Testing Library que pruebe lo que ve el usuario.",
    blocks: [
      {
        type: "p",
        text: "Cambias el formulario de registro para agregar un campo de teléfono. Todo parece andar, lo subes y al otro día te avisan: el botón «Crear cuenta» ya no envía nada si el email tiene mayúsculas. Nadie lo probó a mano. Un test lo habría detectado en segundos, antes de subir el cambio.",
      },
      {
        type: "term",
        term: "Test de componente",
        definition: "un programa que renderiza un componente en un navegador simulado, interactúa con él como lo haría una persona y comprueba lo que se ve.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cliente incógnito que visita una tienda: entra, busca un producto, paga y cuenta cómo le fue. No revisa el depósito ni la planilla de stock. Un buen test de componente hace lo mismo: usa la pantalla como un usuario, sin mirar cómo está hecha por dentro.",
      },
      { type: "h2", text: "Las herramientas" },
      {
        type: "list",
        items: [
          "**Vitest**: ejecuta los tests. Es rápido y usa la misma configuración que Vite.",
          "**Testing Library** (`@testing-library/react`): renderiza componentes y los busca como lo haría una persona.",
          "**user-event** (`@testing-library/user-event`): simula clics y teclas de forma realista.",
          "**MSW**: intercepta los pedidos de red del test y responde con datos de prueba, sin tocar tu código.",
        ],
      },
      { type: "h2", text: "Un test que se lee como una historia" },
      {
        type: "code",
        lang: "tsx",
        code: `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Registro } from "./Registro";

it("envía el email cuando es válido", async () => {
  const user = userEvent.setup();
  const onRegistrar = vi.fn(); // función espía: registra cómo la llaman
  render(<Registro onRegistrar={onRegistrar} />);

  await user.type(screen.getByLabelText("Email"), "Ana@Forja.dev");
  await user.click(screen.getByRole("button", { name: "Crear cuenta" }));

  expect(onRegistrar).toHaveBeenCalledWith("Ana@Forja.dev");
});`,
      },
      {
        type: "p",
        text: "El test renderiza el formulario, busca el campo por su etiqueta, escribe, hace clic en el botón por su rol y nombre, y comprueba que se llamó a `onRegistrar` con el email. `vi.fn()` crea una función falsa que recuerda cómo la llamaron. No importa si adentro hay `useState` o `useReducer`: si el comportamiento es el mismo, el test pasa.",
      },
      {
        type: "check",
        question: "Un test busca el botón con `container.querySelector(\".btn-primario\")`. Un diseñador cambia la clase CSS y el test falla, aunque el botón funciona perfecto. ¿Qué cambiarías?",
        options: [
          "Pedirle al diseñador que no cambie nunca las clases CSS que usan los tests sin avisar al equipo.",
          "Buscar el botón por su rol y su texto: `screen.getByRole(\"button\", { name: \"Crear cuenta\" })`.",
          "Borrar el test, porque falla seguido y el botón se puede probar a mano antes de publicar.",
        ],
        answer: 1,
        explanation: "La clase CSS es un detalle interno. El rol y el nombre son lo que percibe el usuario. Además, si el test no encuentra el botón por su rol, un lector de pantalla probablemente tampoco: tus tests revisan la accesibilidad gratis.",
      },
      { type: "h2", text: "Buscar y esperar" },
      {
        type: "p",
        text: "Testing Library recomienda buscar en este orden: `getByRole`, después `getByLabelText`, `getByText`, y como último recurso `getByTestId`. Además, cada búsqueda tiene tres variantes según lo que esperas:",
      },
      {
        type: "compare",
        caption: "Tres variantes de cada búsqueda",
        columns: ["Qué hace", "Cuándo usarla"],
        rows: [
          { label: "`getBy...`", values: ["Lanza error si no lo encuentra", "El elemento ya debe estar en pantalla"] },
          { label: "`queryBy...`", values: ["Devuelve `null` si no está", "Comprobar que algo **no** aparece"] },
          { label: "`findBy...`", values: ["Espera y reintenta (devuelve una promesa)", "Contenido que llega después, como datos de la red"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si ves el aviso «not wrapped in act(...)», casi siempre el test terminó antes de que llegara una actualización asíncrona. La solución no es envolver todo en `act` a mano, sino esperar lo visible con `await screen.findBy...`.",
      },
      {
        type: "check",
        question: "Tu componente muestra «Cargando…» y, cuando responde la API (simulada con MSW), la lista de productos. ¿Cómo compruebas que aparece «Taza»?",
        options: [
          "`expect(screen.getByText(\"Taza\")).toBeInTheDocument()` justo después de `render`.",
          "`expect(await screen.findByText(\"Taza\")).toBeInTheDocument()`.",
          "Esperar 2 segundos con `setTimeout` y después usar `getByText`.",
        ],
        answer: 1,
        explanation: "`findBy` reintenta hasta que el elemento aparece o pasa un tiempo límite. `getBy` falla porque al principio solo está «Cargando…». Esperar un tiempo fijo hace tests lentos y que fallan al azar.",
      },
      {
        type: "try",
        prompt: "Escribe, en palabras, un test para el caso de email inválido del formulario de registro: qué escribe el usuario, qué hace y qué compruebas.",
        answer: "1) Escribe «ana@» en el campo Email. 2) Comprueba que aparece el mensaje de error con `screen.getByRole(\"alert\")`. 3) Comprueba que el botón está deshabilitado con `toBeDisabled()`, o, si lo clickea, que `onRegistrar` no fue llamada: `expect(onRegistrar).not.toHaveBeenCalled()`.",
      },
      {
        type: "p",
        text: "Prioriza lo que tiene lógica y riesgo: formularios, permisos, errores y listas vacías. Las reglas puras, como un reducer o un validador, se testean sin renderizar nada, y los flujos completos, como un checkout, con tests de punta a punta en un navegador real, por ejemplo con Playwright. Corre todo en cada pull request.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus tests ya buscan elementos por su rol y su etiqueta, como un lector de pantalla. En la próxima lección vas a ver cómo construir componentes que funcionen bien para todas las personas, con teclado o lector de pantalla.",
      },
    ],
    keyTakeaways: [
      "Un buen test usa el componente como un usuario y comprueba lo que se ve, no cómo está hecho.",
      "Busca elementos por rol y nombre; `getByTestId` es el último recurso.",
      "Usa `user-event` para interactuar y `findBy` para esperar contenido asíncrono.",
      "Testea la lógica pura sin React y los flujos críticos de punta a punta.",
    ],
  },
  {
    slug: "react-accesibilidad",
    title: "Accesibilidad en React",
    summary: "Construye botones, formularios y diálogos accesibles: HTML semántico antes que ARIA, etiquetas con useId, foco al navegar y el elemento dialog.",
    skillId: "react",
    level: "intermedio",
    minutes: 7,
    module: "En producción",
    objective: "construir botones, formularios y diálogos que funcionen con teclado y lector de pantalla.",
    blocks: [
      {
        type: "p",
        text: "En tu app, el botón «Agregar al carrito» es un `div` con `onClick`. Con el mouse funciona. Una persona que navega con teclado no puede llegar a él con Tab, y alguien que usa un lector de pantalla escucha solo «Agregar al carrito», sin saber que es un botón. Para ellos, tu tienda no vende nada.",
      },
      {
        type: "term",
        term: "Accesibilidad",
        definition: "que una app la pueda usar cualquier persona: con teclado, con lector de pantalla, con poca visión o con movimientos limitados.",
      },
      {
        type: "term",
        term: "Lector de pantalla",
        definition: "un programa que lee en voz alta lo que hay en la pantalla y permite navegarla con el teclado. Lo usan personas ciegas o con baja visión.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una rampa en la entrada de un edificio. Se pensó para sillas de ruedas, pero la usan también quien lleva un cochecito o una valija. La accesibilidad web funciona igual: un formulario bien etiquetado ayuda a todos, incluidos tus tests.",
      },
      { type: "h2", text: "El elemento correcto hace casi todo" },
      {
        type: "code",
        lang: "tsx",
        code: `// ❌ No se enfoca con Tab, no responde a Enter y no se anuncia como botón
<div className="boton" onClick={agregar}>Agregar al carrito</div>

// ✅ Todo eso viene incluido
<button type="button" onClick={agregar}>Agregar al carrito</button>

// ✅ Botón solo con ícono: necesita un nombre para el lector
<button type="button" onClick={cerrar} aria-label="Cerrar">✕</button>`,
      },
      {
        type: "term",
        term: "ARIA",
        definition: "atributos como `aria-label` o `role` que agregan información para los lectores de pantalla cuando el HTML solo no alcanza.",
      },
      {
        type: "p",
        text: "La primera regla de ARIA es no usar ARIA si existe un elemento nativo que haga lo mismo. Un `button` real ya es enfocable, responde a Enter y Espacio y se anuncia como botón. Usa `button` para acciones y `a` con `href` para navegar, nunca al revés.",
      },
      {
        type: "check",
        question: "Tienes un botón que solo muestra un ícono de basura para borrar un producto. ¿Qué escucha alguien con lector de pantalla y cómo lo arreglas?",
        options: [
          "Escucha «basura»: el lector describe los íconos solo, así que no hace falta cambiar nada.",
          "Escucha solo «botón», sin saber qué hace; le agregas `aria-label=\"Eliminar producto\"`.",
          "No escucha nada; hay que cambiarlo por un `div` con `onClick` para que el lector lo lea.",
        ],
        answer: 1,
        explanation: "Sin texto, el botón no tiene nombre accesible. `aria-label` le da uno. Lo ideal es que el nombre diga qué hace y sobre qué: «Eliminar Taza del carrito».",
      },
      { type: "h2", text: "Formularios, foco y diálogos" },
      {
        type: "code",
        lang: "tsx",
        code: `import { useId } from "react";

function Campo({ etiqueta, error }: { etiqueta: string; error?: string }) {
  const id = useId(); // id único y estable, también en el servidor
  return (
    <>
      <label htmlFor={id}>{etiqueta}</label>
      <input id={id} aria-invalid={!!error} aria-describedby={error ? id + "-error" : undefined} />
      {error && <p id={id + "-error"} role="alert">{error}</p>}
    </>
  );
}`,
      },
      {
        type: "p",
        text: "Si usas `Campo` dos veces en la misma página, un id escrito a mano se repetiría y las etiquetas apuntarían al campo equivocado. `useId` genera uno distinto por cada uso. El error queda unido a su campo y el lector de pantalla lo anuncia.",
      },
      {
        type: "list",
        items: [
          "**Al cambiar de pantalla** sin recargar, el lector no anuncia nada: mueve el foco al título nuevo o usa el anunciador de rutas de tu framework.",
          "**Para modales**, usa el elemento `dialog` con `showModal()`: atrapa el foco, cierra con Escape y devuelve el foco al botón que lo abrió.",
          "**Las imágenes** informativas llevan `alt` descriptivo; las decorativas, `alt=\"\"`.",
        ],
      },
      {
        type: "try",
        prompt: "Abre una app que hayas hecho (o cualquier sitio) y úsala solo con el teclado durante dos minutos: Tab para avanzar, Shift+Tab para volver, Enter y Espacio para activar. ¿Qué no pudiste hacer?",
        answer: "Lo típico: elementos con `onClick` que no reciben foco, un menú que no se abre con Enter, un modal del que no puedes salir con Escape o un foco invisible porque el CSS quitó el contorno (`outline: none`). Cada uno se arregla usando el elemento nativo correcto o devolviendo un estilo visible al foco.",
      },
      {
        type: "check",
        question: "Un modal hecho con `div` se abre al hacer clic, pero con el teclado el foco sigue en la página de atrás y Escape no hace nada. ¿Cuál es la solución más simple?",
        options: [
          "Reescribirlo con el elemento `dialog` y abrirlo con `showModal()`.",
          "Agregar `role=\"dialog\"` al `div` y nada más, porque así el navegador maneja el foco.",
          "Ocultar la página de atrás con `display: none` mientras el modal está abierto.",
        ],
        answer: 0,
        explanation: "`dialog` con `showModal()` atrapa el foco, cierra con Escape y vuelve inerte el fondo. `role=\"dialog\"` solo cambia cómo se anuncia: no mueve el foco ni maneja el teclado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Una app usable por todos también tiene que ser segura para todos. En la próxima lección vas a ver cómo React te protege de los ataques más comunes, y en qué casos esa protección desaparece.",
      },
    ],
    keyTakeaways: [
      "Usa el elemento HTML correcto antes que ARIA: un `button` real ya es accesible.",
      "Todo campo necesita una etiqueta; `useId` genera ids únicos para unirlos.",
      "Los botones con solo un ícono necesitan `aria-label`.",
      "Cuida el foco al cambiar de pantalla y usa `dialog` con `showModal()` para los modales.",
    ],
  },
  {
    slug: "react-seguridad-xss-y-secretos",
    title: "Seguridad: XSS, URLs y secretos",
    summary: "Aprovecha el escape automático de JSX, sanitiza el HTML que inyectas, valida las URLs de usuarios y mantén los secretos fuera del navegador.",
    skillId: "react",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "mostrar contenido de usuarios sin abrir un XSS y mantener los secretos fuera del navegador.",
    blocks: [
      {
        type: "p",
        text: "Tu app permite que los vendedores escriban la descripción de su tienda y pongan un link a su web. Un vendedor malicioso escribe en la descripción un trozo de HTML con un script y, como link, `javascript:robarSesion()`. Si tu app los muestra sin cuidado, cada visitante ejecuta su código.",
      },
      {
        type: "term",
        term: "XSS (Cross-Site Scripting)",
        definition: "un ataque en el que alguien logra que tu página ejecute su código en el navegador de otros usuarios, con acceso a lo que ellos ven y pueden hacer.",
      },
      { type: "h2", text: "React te protege por defecto" },
      {
        type: "p",
        text: "Todo lo que pones entre llaves en JSX se muestra como **texto**. Si la descripción contiene `<img src=x onerror=alert(1)>`, React muestra esos símbolos tal cual y el navegador no los ejecuta. Esa es tu principal defensa, y funciona sin que hagas nada. Los problemas aparecen cuando la esquivas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un intérprete que traduce una carta en voz alta. Si la carta dice «abre la caja fuerte», el intérprete lo lee, pero no la abre. JSX hace lo mismo con el texto: lo muestra, no lo obedece. `dangerouslySetInnerHTML` es pedirle al intérprete que haga lo que dice la carta.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `import DOMPurify from "dompurify";

// ❌ Cualquier HTML del vendedor se ejecuta en tu sitio
<div dangerouslySetInnerHTML={{ __html: tienda.descripcion }} />

// ✅ Limpia con una lista de lo permitido antes de inyectar
const limpio = DOMPurify.sanitize(tienda.descripcion, {
  ALLOWED_TAGS: ["p", "strong", "em", "ul", "li", "a"],
  ALLOWED_ATTR: ["href"],
});
<div dangerouslySetInnerHTML={{ __html: limpio }} />`,
      },
      {
        type: "term",
        term: "Sanitizar",
        definition: "limpiar un HTML para dejar solo las etiquetas y atributos permitidos, y eliminar todo lo que pueda ejecutar código.",
      },
      {
        type: "check",
        question: "Tu blog guarda los artículos en Markdown y los convierte a HTML para mostrarlos con `dangerouslySetInnerHTML`. Los artículos los escriben usuarios. ¿Qué haces?",
        options: [
          "Nada: el Markdown no puede tener código peligroso, porque solo admite títulos, listas, negritas y enlaces.",
          "Sanitizar el HTML resultante con una lista de permitidos, o usar un renderizador que produzca elementos React.",
          "Mostrarlo solo a usuarios logueados, así nadie de afuera puede ver ni ejecutar el contenido de los artículos.",
        ],
        answer: 1,
        explanation: "El Markdown puede incluir HTML crudo, y la conversión lo deja pasar. Sanitizar con lista de permitidos, o renderizar directamente a elementos React, evita que un artículo ejecute scripts.",
      },
      { type: "h2", text: "Links que vienen de usuarios" },
      {
        type: "code",
        lang: "ts",
        code: `function urlSegura(texto: string): string | undefined {
  try {
    const url = new URL(texto);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
  } catch {
    return undefined; // no era una URL válida
  }
}
// <a href={urlSegura(tienda.web)} target="_blank" rel="noopener noreferrer">Web</a>`,
      },
      {
        type: "p",
        text: "React bloquea los links `javascript:` en `href`, pero no cubre todos los casos peligrosos, ni lo que hagas fuera de JSX, como `window.location = texto`. Por eso conviene aceptar solo los protocolos que esperas. `rel=\"noopener noreferrer\"` evita que la página abierta controle la tuya.",
      },
      { type: "h2", text: "Secretos y otras puertas" },
      {
        type: "term",
        term: "Secreto",
        definition: "un dato que da acceso a algo, como una clave de API, la contraseña de la base de datos o un token de un servicio de pagos.",
      },
      {
        type: "list",
        items: [
          "**Todo lo que llega al navegador es público.** Las variables con prefijo `VITE_` o `NEXT_PUBLIC_` se copian dentro del JavaScript que cualquiera puede leer.",
          "**Server Functions y Server Components** corren en el servidor: autentica, valida y no pases a un Client Component objetos con campos sensibles.",
          "**Sesión**: prefiere cookies `HttpOnly`, que los scripts no pueden leer, antes que guardar tokens en `localStorage`.",
          "**Dependencias**: actualízalas y revisa avisos con `npm audit` o Dependabot. A fines de 2025 se corrigió una falla crítica en los Server Components; solo se protegió quien actualizó.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: poner la clave del servicio de pagos en `VITE_PAGOS_KEY` porque «es una variable de entorno, no está en el código». Con el prefijo `VITE_` va a parar al JavaScript que se descarga. Las claves privadas se usan solo en el servidor.",
      },
      {
        type: "check",
        question: "Tu app en Vite llama a una API de mapas con una clave privada que cobra por uso. ¿Cuál es la forma correcta?",
        options: [
          "Guardarla en `VITE_MAPAS_KEY`, porque las variables de entorno de Vite nunca llegan al código del navegador.",
          "Ofuscarla en el código para que sea difícil de leer y cambiarla cada pocos meses.",
          "Hacer la llamada desde tu servidor, que tiene la clave, y que el navegador llame a tu servidor.",
        ],
        answer: 2,
        explanation: "Cualquier cosa que llegue al navegador se puede leer, ofuscada o no. Si la clave es privada, solo la conoce tu servidor, que hace de intermediario. Algunas APIs dan claves públicas restringidas por dominio: esas sí pueden ir al navegador.",
      },
      {
        type: "p",
        text: "Como defensa extra, configura una **Content Security Policy**: un encabezado que le dice al navegador qué scripts puede ejecutar. Aunque se cuele un XSS, el navegador se niega a correr código no autorizado. Los frameworks y los servicios de hosting te permiten configurarla.",
      },
      {
        type: "try",
        prompt: "Revisa mentalmente un componente que hace `<div {...datosDelUsuario} />`, pasando todas las props que vienen de una API. ¿Qué podría salir mal?",
        answer: "Si la API (o alguien que la manipula) incluye `dangerouslySetInnerHTML` o un `onClick` en esos datos, se aplicarían al `div`. Lo seguro es elegir explícitamente las props: `<div title={datos.titulo} className={datos.clase} />`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app es rápida, tiene tests, es accesible y segura. Falta lo último: llevarla a internet. En la próxima lección vas a hacer el build, desplegarla y repasar los errores más comunes antes de publicarla.",
      },
    ],
    keyTakeaways: [
      "JSX muestra el texto tal cual: es tu principal defensa contra XSS.",
      "`dangerouslySetInnerHTML` solo con HTML sanitizado por una lista de permitidos.",
      "Valida las URLs de usuarios aceptando solo los protocolos que esperas.",
      "Todo lo que llega al navegador es público: los secretos se usan solo en el servidor.",
    ],
  },
  {
    slug: "react-build-y-despliegue",
    title: "Build, despliegue y errores comunes",
    summary: "Genera el build de tu app React, despliégala en un hosting, configura variables de entorno y repasa los errores más comunes antes de publicar.",
    skillId: "react",
    level: "intermedio",
    minutes: 8,
    module: "En producción",
    objective: "generar el build, desplegarlo, configurar variables de entorno y revisar los errores más comunes.",
    blocks: [
      {
        type: "p",
        text: "Tu app anda perfecto con `npm run dev`. La subes a un hosting y aparecen tres problemas: una pantalla en blanco, un error 404 cuando alguien recarga la página `/pedidos` y la URL de la API llega como `undefined`. Ninguno pasaba en desarrollo. Todos tienen explicación.",
      },
      {
        type: "term",
        term: "Build",
        definition: "el proceso que transforma tu proyecto en archivos finales optimizados (HTML, JavaScript y CSS comprimidos) listos para publicar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El modo desarrollo es un ensayo: puedes parar, corregir y repetir, y hay alguien soplándote la letra (los avisos de React). El build es la función de estreno: todo empaquetado, más rápido, sin avisos. Por eso hay que probar el estreno antes de abrir las puertas.",
      },
      { type: "h2", text: "Del proyecto a archivos publicables" },
      {
        type: "code",
        lang: "bash",
        code: `npm run build     # genera la carpeta dist/ con los archivos finales
npm run preview   # sirve dist/ en tu computadora para probarla como en producción`,
      },
      {
        type: "p",
        text: "Con Vite, el build deja todo en `dist/`: un `index.html` y archivos JavaScript y CSS con nombres raros, como `index-a1b2c3.js`. Ese código en el nombre cambia con cada versión, así el navegador nunca usa una copia vieja guardada. Siempre prueba con `preview` antes de subir: ahí aparecen errores que en desarrollo no se ven.",
      },
      {
        type: "term",
        term: "Hosting estático",
        definition: "un servicio que solo entrega archivos ya armados, sin ejecutar código propio en el servidor. Alcanza para una app de Vite, que vive entera en el navegador.",
      },
      {
        type: "compare",
        caption: "Dónde se despliega cada tipo de app React",
        columns: ["App de Vite (solo navegador)", "App con framework (Next.js…)"],
        rows: [
          { label: "Qué subes", values: ["La carpeta `dist/`", "El proyecto, que corre como servidor"] },
          { label: "Dónde", values: ["Cualquier hosting estático o almacenamiento con CDN", "Un hosting que ejecute Node.js o la plataforma del framework"] },
          { label: "Costo típico", values: ["Muy bajo o gratis en planes chicos", "Depende del tráfico y del servidor"] },
        ],
      },
      {
        type: "check",
        question: "Tu app de Vite usa rutas como `/pedidos`. Navegando desde la portada funciona, pero si recargas en `/pedidos` el hosting da 404. ¿Por qué?",
        options: [
          "Porque falta crear una página `pedidos.html` para cada ruta de la app, como en cualquier sitio de HTML tradicional.",
          "Porque el hosting busca un archivo `/pedidos` que no existe; hay que hacer que devuelva `index.html` en todas las rutas.",
          "Porque las rutas de React solo funcionan en desarrollo, y en producción hay que usar enlaces con `#` en la URL.",
        ],
        answer: 1,
        explanation: "Las rutas las maneja React en el navegador. Al recargar, el hosting recibe `/pedidos` y busca ese archivo. La solución es una regla que responda `index.html` para cualquier ruta; cada hosting tiene su forma de configurarla.",
      },
      { type: "h2", text: "Variables de entorno" },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un valor de configuración que se define fuera del código, como la URL de la API, para usar valores distintos en desarrollo y en producción.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// .env.production  →  VITE_API_URL=https://api.mitienda.com
const API = import.meta.env.VITE_API_URL;

export function obtenerProductos() {
  return fetch(\`\${API}/productos\`).then((r) => r.json());
}`,
      },
      {
        type: "p",
        text: "En Vite, solo las variables con prefijo `VITE_` llegan al código del navegador, y se copian dentro del JavaScript **en el momento del build**. Por eso, si la variable no existía cuando hiciste el build, queda `undefined`. Y recuerda la lección anterior: esas variables son públicas, nunca secretas.",
      },
      {
        type: "check",
        question: "Cambias `VITE_API_URL` en el panel del hosting, pero la app publicada sigue llamando a la URL vieja. ¿Qué falta?",
        options: [
          "Esperar unas horas a que el hosting propague la variable nueva a todos sus servidores y a la red de caché.",
          "Volver a hacer el build y desplegar: el valor se copió en el JavaScript durante el build anterior.",
          "Borrar la caché del navegador, que guardó la URL vieja de la API.",
        ],
        answer: 1,
        explanation: "Con Vite, el valor no se lee al abrir la página: se copia dentro del código al construirlo. Cambiar la variable solo tiene efecto en el próximo build.",
      },
      { type: "h2", text: "Repaso: los errores más comunes" },
      {
        type: "list",
        items: [
          "Listas con `key` igual al índice que después se reordenan o filtran.",
          "Estado mutado con `push` o `sort`, y la pantalla que no se actualiza.",
          "Efectos sin limpieza, sin dependencias completas, o que sobran porque el dato se podía calcular.",
          "Secretos con prefijo `VITE_` o `NEXT_PUBLIC_`, y Server Functions sin verificar permisos.",
          "Optimizar sin medir, y subir sin probar el build con `preview` ni correr los tests.",
        ],
      },
      {
        type: "try",
        prompt: "Antes de tu primer despliegue, arma tu propia lista de chequeo de cinco pasos con lo que viste en este módulo.",
        answer: "Por ejemplo: 1) Los tests pasan en CI. 2) `npm run build` y `npm run preview` sin errores en la consola. 3) Las variables `VITE_` de producción están definidas y ninguna es secreta. 4) El hosting devuelve `index.html` para todas las rutas. 5) Navegaste la app con el teclado y revisaste el Profiler en las pantallas más pesadas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes construir, probar y publicar una app React como en un equipo real. Para seguir, la ruta de Next.js profundiza en rutas, Server Components y despliegue de un framework, y la de TypeScript te da tipos más precisos para tus componentes.",
      },
    ],
    keyTakeaways: [
      "`npm run build` genera los archivos finales y `npm run preview` te deja probarlos antes de subir.",
      "Una app de Vite se publica en un hosting estático que devuelva `index.html` en todas las rutas.",
      "Las variables `VITE_` se copian en el código durante el build: son públicas y cambiarlas exige otro build.",
      "Antes de publicar, repasa keys, mutaciones, efectos, secretos y tests.",
    ],
  },
];

export default lessons;
