import type { Track } from "../types";

const track: Track = {
  slug: "svelte",
  title: "Svelte 5 y SvelteKit de cero a producción",
  description:
    "Aprende la reactividad con runes de Svelte 5, construye componentes reutilizables y lleva tus apps a producción con SvelteKit: rutas, carga de datos, formularios, SSR y seguridad.",
  kind: "tecnologia",
  icon: "🔥",
  skillIds: ["svelte"],
  lessons: [
    // ───────────────────────── Fundamentos ─────────────────────────
    {
      slug: "svelte-modelo-mental-y-primer-componente",
      title: "El modelo mental de Svelte y tu primer componente",
      summary:
        "Descubre por qué Svelte es un compilador, crea un proyecto con `sv`, entiende la anatomía de un archivo `.svelte` y la sintaxis básica de plantillas.",
      skillId: "svelte",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Svelte es un framework de interfaces con una idea distinta a la de React o Vue: en lugar de enviar al navegador una librería que interpreta tus componentes en tiempo de ejecución, Svelte es **un compilador**. Convierte cada componente en JavaScript que actualiza el DOM de forma quirúrgica, justo donde cambió un dato. El resultado son bundles pequeños, buen rendimiento por defecto y un código que se parece mucho a HTML, CSS y JavaScript normales.",
        },
        { type: "h2", text: "Svelte, SvelteKit y las runes" },
        {
          type: "list",
          items: [
            "**Svelte** es el lenguaje de componentes y su compilador. La versión actual, Svelte 5, introdujo las **runes**: funciones especiales como `$state` o `$derived` que declaran reactividad de forma explícita.",
            "**SvelteKit** es el framework de aplicación construido sobre Svelte y Vite: rutas basadas en archivos, carga de datos, renderizado en servidor (SSR), formularios y despliegue con adaptadores.",
            "Para casi cualquier proyecto nuevo, empieza con SvelteKit, aunque solo quieras una SPA: te da enrutado, build y estructura sin configurar nada.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `npx sv create mi-app      # asistente: plantilla, TypeScript, ESLint, Vitest, Playwright...
cd mi-app
npm install
npm run dev -- --open      # servidor de desarrollo con recarga instantánea`,
          caption: "`sv` es la CLI oficial; también permite añadir integraciones después con `npx sv add`.",
        },
        { type: "h2", text: "Anatomía de un componente" },
        {
          type: "p",
          text: "Un componente es un archivo `.svelte` con tres partes opcionales: un bloque `<script>` con la lógica, el marcado HTML con expresiones entre llaves y un bloque `<style>` cuyo CSS queda **acotado al componente** automáticamente: el compilador añade una clase única a los elementos para que tus estilos no se filtren al resto de la página.",
        },
        {
          type: "code",
          lang: "svelte",
          code: `<script lang="ts">
  let nombre = $state("mundo");
  let clics = $state(0);
</script>

<h1>Hola, {nombre.toUpperCase()}!</h1>

<input bind:value={nombre} placeholder="Tu nombre" />

<button onclick={() => clics++}>
  Clics: {clics}
</button>

{#if clics >= 5}
  <p class="aviso">¡Vas con todo!</p>
{/if}

<style>
  h1 { color: #ff3e00; }
  .aviso { font-weight: bold; }
</style>`,
          caption: "Las llaves evalúan cualquier expresión JavaScript; `onclick` es un atributo normal que recibe una función.",
        },
        { type: "h2", text: "Qué hace el compilador" },
        {
          type: "p",
          text: "Cuando Svelte compila el componente anterior, detecta que `clics` es estado reactivo y que solo un nodo de texto y un bloque `if` dependen de él. El código generado actualiza exactamente ese texto cuando cambia el valor, sin comparar árboles virtuales completos. Esta reactividad de grano fino se basa en **señales** (signals), el mismo concepto que hoy usan Solid, Angular o Vue Vapor.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Las runes solo tienen significado especial dentro de archivos `.svelte` y de archivos `.svelte.js` o `.svelte.ts`. Si escribes `$state` en un `.ts` normal, el compilador no lo procesa y obtendrás un error.",
        },
        { type: "h2", text: "Sintaxis de plantillas básica" },
        {
          type: "list",
          items: [
            "Atributos dinámicos: `<img src={url} alt={descripcion} />` o, si el nombre coincide, la forma abreviada `<img {src} {alt} />`.",
            "Clases condicionales: `class={{ activo: seleccionado, deshabilitado }}` (objetos y arrays en `class` desde Svelte 5.16) o la directiva `class:activo={seleccionado}`.",
            "Estilos dinámicos: `style:color={color}`.",
            "Texto con HTML se escapa siempre por defecto; para insertar HTML existe `{@html ...}`, que verás en la lección de seguridad porque abre la puerta a XSS.",
          ],
        },
        {
          type: "p",
          text: "Un buen hábito desde el primer día es activar TypeScript con `lang=\"ts\"` y ejecutar `npx sv check` (que usa `svelte-check`): revisa tipos, accesibilidad básica y usos incorrectos de runes en todos tus componentes. Svelte incluye advertencias de accesibilidad en el compilador, por ejemplo cuando una imagen no tiene `alt` o un `div` con `onclick` no es accesible por teclado.",
        },
        { type: "h2", text: "¿Por qué elegir Svelte?" },
        { type: "p", text: "Svelte encaja muy bien en equipos que valoran escribir poco código y enviar poco JavaScript: formularios, paneles, sitios de contenido, e-commerce o widgets embebidos en otras páginas. Su curva de aprendizaje es suave para quien conoce HTML y JavaScript, y SvelteKit cubre desde sitios estáticos hasta aplicaciones con servidor. A cambio, su ecosistema de librerías de componentes es más pequeño que el de React, y algunas integraciones de terceros solo ofrecen versión para React. Antes de elegirlo para un proyecto grande, comprueba que existen las piezas que necesitas: componentes accesibles (Bits UI, Melt UI), formularios, gráficos y autenticación." },
      ],
      keyTakeaways: [
        "Svelte es un compilador: genera código que actualiza solo las partes del DOM que cambian.",
        "SvelteKit añade rutas, carga de datos, SSR y despliegue; úsalo por defecto.",
        "Un componente combina script, marcado y CSS acotado en un solo archivo.",
        "Las runes funcionan en `.svelte`, `.svelte.js` y `.svelte.ts`.",
      ],
    },
    {
      slug: "svelte-runes-state-y-derived",
      title: "Reactividad con runes: $state y $derived",
      summary:
        "Domina `$state`, el estado profundo con proxies, `$state.raw`, `$derived` y `$derived.by` para calcular valores sin duplicar estado.",
      skillId: "svelte",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La reactividad es el corazón de Svelte: cuando cambia un dato, la interfaz se actualiza sola. En Svelte 5 la declaras con **runes**, símbolos que empiezan con `$` y que el compilador transforma en señales. Las dos más importantes son `$state` para el estado que cambia y `$derived` para todo lo que se calcula a partir de él.",
        },
        { type: "h2", text: "$state: estado reactivo" },
        {
          type: "p",
          text: "`let contador = $state(0)` declara una variable reactiva. La lees y la escribes como cualquier variable; Svelte registra quién la lee y avisa a esos lectores cuando se reasigna. Con objetos y arrays, `$state` crea un **proxy profundo**: mutar una propiedad anidada o hacer `push` en un array también dispara actualizaciones.",
        },
        {
          type: "code",
          lang: "svelte",
          code: `<script lang="ts">
  type Tarea = { id: number; texto: string; hecha: boolean };

  let tareas = $state<Tarea[]>([
    { id: 1, texto: "Aprender runes", hecha: false },
  ]);
  let nueva = $state("");

  function agregar() {
    if (!nueva.trim()) return;
    tareas.push({ id: Date.now(), texto: nueva.trim(), hecha: false }); // mutación reactiva
    nueva = "";
  }

  // Valores derivados: nunca los guardes en otro $state
  let pendientes = $derived(tareas.filter((t) => !t.hecha).length);
  let progreso = $derived.by(() => {
    if (tareas.length === 0) return 0;
    return Math.round(((tareas.length - pendientes) / tareas.length) * 100);
  });
</script>

<input bind:value={nueva} onkeydown={(e) => e.key === "Enter" && agregar()} />
<p>{pendientes} pendientes · {progreso}% completado</p>

{#each tareas as tarea (tarea.id)}
  <label><input type="checkbox" bind:checked={tarea.hecha} /> {tarea.texto}</label>
{/each}`,
          caption: "`tarea.hecha` se muta a través del proxy; `pendientes` y `progreso` se recalculan solos.",
        },
        { type: "h2", text: "$derived: calcula, no sincronices" },
        {
          type: "p",
          text: "`$derived(expresion)` declara un valor que depende de otros. Svelte rastrea automáticamente qué estado se lee durante el cálculo y lo recalcula de forma **perezosa**: solo cuando alguien lo lee y alguna dependencia cambió. Para cálculos de varias líneas usa `$derived.by(() => { ... })`. La expresión debe ser pura: nada de modificar estado ni hacer peticiones dentro.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El error más común al empezar es sincronizar estado con `$effect`: `$effect(() => { total = precio * cantidad; })`. Funciona a medias, provoca renders extra y ciclos difíciles de depurar. Si un valor se puede calcular a partir de otros, es un `$derived`, siempre.",
        },
        { type: "h2", text: "$state.raw y $state.snapshot" },
        {
          type: "list",
          items: [
            "`$state.raw(valor)` crea estado **no profundo**: solo reasignar la variable dispara cambios, mutar no. Es ideal para arrays grandes que reemplazas completos (resultados de una API) porque evita el coste del proxy.",
            "`$state.snapshot(proxy)` devuelve una copia plana del estado. Úsalo al pasar datos a librerías externas, a `structuredClone` o a `console.log` cuando el proxy estorba.",
            "Los valores derivados se pueden reasignar temporalmente (por ejemplo, para actualizaciones optimistas) desde Svelte 5.25; vuelven a calcularse cuando cambia una dependencia.",
          ],
        },
        { type: "h2", text: "Estado fuera de los componentes" },
        {
          type: "p",
          text: "Las runes también funcionan en archivos `.svelte.ts`, lo que permite crear estado compartido o lógica reutilizable al estilo de los hooks. Hay una regla importante: no puedes exportar directamente una variable `$state` que reasignas, porque quien la importe recibiría el valor, no la señal. Exporta un objeto con propiedades o una clase con campos `$state`.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// src/lib/carrito.svelte.ts
export class Carrito {
  items = $state<{ precio: number; cantidad: number }[]>([]);
  total = $derived(this.items.reduce((acc, i) => acc + i.precio * i.cantidad, 0));

  agregar(precio: number, cantidad = 1) {
    this.items.push({ precio, cantidad });
  }
}

export const carrito = new Carrito();`,
        },
        {
          type: "p",
          text: "Para depurar, `$inspect(valor)` registra en consola cada vez que el valor cambia (solo en desarrollo). Y recuerda que la reactividad sigue a las **lecturas**: si desestructuras `let { x } = objetoReactivo`, `x` es una copia que ya no se actualiza. Lee las propiedades donde las necesitas o usa `$derived`.",
        },
        { type: "p", text: "Un último matiz sobre igualdad: Svelte solo notifica cuando el nuevo valor es distinto del anterior. Asignar el mismo número no provoca trabajo, pero reasignar un objeto nuevo idéntico sí, porque es otra referencia. Por eso, en datos con `$state.raw`, cada actualización debe crear un objeto o array nuevo (`lista = [...lista, item]`); y en `$state` profundo, mutar en el sitio es lo idiomático y lo más eficiente." },
      ],
      keyTakeaways: [
        "`$state` declara estado reactivo; con objetos y arrays crea un proxy profundo.",
        "Todo lo que se pueda calcular es un `$derived`, nunca un efecto que sincroniza.",
        "`$state.raw` evita el proxy para datos grandes que reemplazas completos.",
        "Comparte estado desde `.svelte.ts` exportando objetos o clases, no variables reasignadas.",
      ],
    },
    {
      slug: "svelte-props-eventos-y-bindings",
      title: "Props, eventos y bindings",
      summary:
        "Comunica componentes con `$props`, callbacks como eventos, `bind:` y `$bindable`, y tipa todo con TypeScript siguiendo las convenciones de Svelte 5.",
      skillId: "svelte",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Una aplicación es un árbol de componentes que se pasan datos hacia abajo y avisan de cambios hacia arriba. En Svelte 5 ambos sentidos usan el mismo mecanismo: las **props**. Los datos son props y los eventos también, en forma de funciones callback.",
        },
        { type: "h2", text: "Declarar props con $props" },
        {
          type: "code",
          lang: "svelte",
          code: `<!-- src/lib/Boton.svelte -->
<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";

  interface Props extends HTMLButtonAttributes {
    variante?: "primario" | "secundario";
    cargando?: boolean;
    children: Snippet;
  }

  let { variante = "primario", cargando = false, children, ...resto }: Props = $props();
</script>

<button class={variante} disabled={cargando || resto.disabled} aria-busy={cargando} {...resto}>
  {#if cargando}Procesando…{:else}{@render children()}{/if}
</button>`,
          caption: "Valores por defecto con desestructuración y `...resto` para reenviar atributos nativos como `onclick` o `type`.",
        },
        {
          type: "p",
          text: "`$props()` devuelve un objeto con todas las props recibidas, que desestructuras con valores por defecto. Las props son reactivas: si el padre cambia el valor, el hijo se actualiza. Extender `HTMLButtonAttributes` hace que tu componente acepte cualquier atributo válido de un botón con autocompletado, y el spread `{...resto}` los aplica al elemento real.",
        },
        { type: "h2", text: "Eventos: callbacks como props" },
        {
          type: "p",
          text: "Los eventos del DOM son atributos: `onclick`, `oninput`, `onsubmit`. Para eventos propios de un componente, recibe una función por props y llámala. Este enfoque sustituye a `createEventDispatcher` de Svelte 4, que está obsoleto, y tiene ventajas claras: está tipado, puedes saber si el padre pasó el callback y puedes devolver valores.",
        },
        {
          type: "code",
          lang: "svelte",
          code: `<!-- src/lib/Valoracion.svelte -->
<script lang="ts">
  let { max = 5, valor = 0, oncambio }: {
    max?: number;
    valor?: number;
    oncambio?: (nuevo: number) => void;
  } = $props();
</script>

{#each { length: max }, i}
  <button aria-label={\`\${i + 1} estrellas\`} onclick={() => oncambio?.(i + 1)}>
    {i < valor ? "★" : "☆"}
  </button>
{/each}

<!-- Uso en el padre -->
<!-- <Valoracion valor={nota} oncambio={(n) => (nota = n)} /> -->`,
        },
        { type: "h2", text: "Bindings: datos en dos sentidos" },
        {
          type: "p",
          text: "`bind:value={nombre}` conecta un input con una variable en ambos sentidos. Existen bindings para `checked`, `group` (radios y checkboxes), `files`, `this` (referencia al elemento del DOM), dimensiones como `clientWidth` y propiedades de medios como `currentTime`. Para que un componente propio acepte `bind:`, declara la prop con `$bindable()`.",
        },
        {
          type: "code",
          lang: "svelte",
          code: `<!-- src/lib/CampoBusqueda.svelte -->
<script lang="ts">
  let { consulta = $bindable(""), placeholder = "Buscar…" } = $props();
</script>

<input type="search" bind:value={consulta} {placeholder} />

<!-- Padre: <CampoBusqueda bind:consulta={filtro} /> -->`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Usa `$bindable` con moderación. El flujo de datos de un solo sentido (prop hacia abajo, callback hacia arriba) es más fácil de razonar. Reserva el binding para componentes de formulario donde el padre realmente es dueño del valor.",
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "Mutar una prop de objeto que no es `$bindable`: Svelte muestra una advertencia de propiedad no poseída (ownership). El hijo debe pedir el cambio al padre mediante un callback.",
            "Copiar una prop a estado local (`let local = $state(valor)`) esperando que se sincronice: solo toma el valor inicial. Si quieres un valor editable que se reinicia al cambiar la prop, usa un `$derived` reasignable.",
            "Olvidar el `?.` al llamar callbacks opcionales, lo que lanza un error si el padre no los pasó.",
            "Nombres de eventos en camelCase con mayúscula (`onClick`): en elementos del DOM la convención es en minúsculas, como en HTML.",
          ],
        },
        {
          type: "p",
          text: "Si necesitas un identificador único por instancia, por ejemplo para enlazar un `label` con su `input`, usa `$props.id()`: genera un id estable que coincide entre el render del servidor y la hidratación, algo que `Math.random()` no garantiza.",
        },
        { type: "h2", text: "Props y TypeScript en la práctica" },
        { type: "p", text: "Declara una `interface Props` en cada componente reutilizable aunque parezca trivial: es la documentación que ve quien lo usa al pasar el cursor, y `svelte-check` marcará cualquier uso incorrecto en todo el proyecto. Para componentes de propósito general, usa los tipos de `svelte/elements` (`HTMLInputAttributes`, `HTMLAnchorAttributes`…) y reenvía el resto de atributos: así tu componente sigue aceptando `aria-*`, `data-*` y eventos nativos sin que tengas que enumerarlos uno a uno." },
      ],
      keyTakeaways: [
        "`$props()` recibe datos y callbacks; los valores por defecto van en la desestructuración.",
        "Los eventos de componentes son funciones pasadas como props; `createEventDispatcher` está obsoleto.",
        "`bind:` y `$bindable` permiten datos en dos sentidos; úsalos con moderación.",
        "No mutes props ajenas: pide el cambio al dueño con un callback.",
      ],
    },

    // ───────────────────────── Intermedio ─────────────────────────
    {
      slug: "svelte-bloques-de-control-y-snippets",
      title: "Bloques de control, listas con clave y snippets",
      summary:
        "Renderiza condicionales, listas con clave y promesas con `{#if}`, `{#each}` y `{#await}`, y reutiliza marcado con snippets y `{@render}`.",
      skillId: "svelte",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Las plantillas de Svelte añaden a HTML unos pocos bloques de control. Son el equivalente a los `map`, ternarios y componentes de orden superior de otros frameworks, pero con una sintaxis declarativa que el compilador optimiza.",
        },
        { type: "h2", text: "Condicionales y listas" },
        {
          type: "code",
          lang: "svelte",
          code: `<script lang="ts">
  let { productos, usuario } = $props();
</script>

{#if !usuario}
  <a href="/login">Inicia sesión</a>
{:else if usuario.rol === "admin"}
  <a href="/admin">Panel</a>
{:else}
  <span>Hola, {usuario.nombre}</span>
{/if}

<ul>
  {#each productos as producto, i (producto.id)}
    <li class:par={i % 2 === 0}>{producto.nombre}: {producto.precio} €</li>
  {:else}
    <li>No hay productos que coincidan.</li>
  {/each}
</ul>`,
          caption: "La expresión entre paréntesis es la clave de cada elemento; `{:else}` se muestra si la lista está vacía.",
        },
        {
          type: "p",
          text: "La **clave** `(producto.id)` le dice a Svelte cómo identificar cada elemento entre renders. Sin clave, si eliminas el primer elemento, Svelte reutiliza los nodos por posición y actualiza su contenido; con estado interno (un input con foco, una animación, un componente con estado) el resultado es que el estado \"salta\" al elemento equivocado. Usa siempre una clave estable y única, nunca el índice.",
        },
        { type: "h2", text: "Promesas con await" },
        {
          type: "code",
          lang: "svelte",
          code: `<script lang="ts">
  let { id } = $props();
  let perfil = $derived(fetch(\`/api/usuarios/\${id}\`).then((r) => {
    if (!r.ok) throw new Error(\`HTTP \${r.status}\`);
    return r.json();
  }));
</script>

{#await perfil}
  <p>Cargando…</p>
{:then datos}
  <h2>{datos.nombre}</h2>
{:catch error}
  <p role="alert">No se pudo cargar: {error.message}</p>
{/await}`,
        },
        {
          type: "p",
          text: "Como `perfil` es un `$derived`, al cambiar `id` se crea una nueva promesa y el bloque vuelve a mostrar el estado de carga. Si la respuesta de una promesa antigua llega tarde, Svelte la ignora: solo cuenta la promesa actual, lo que evita condiciones de carrera. En aplicaciones SvelteKit, sin embargo, la mayoría de los datos deberían llegar por las funciones `load`, que verás más adelante.",
        },
        { type: "h2", text: "Snippets: fragmentos reutilizables" },
        {
          type: "p",
          text: "Un **snippet** es un trozo de marcado con nombre y parámetros que puedes renderizar varias veces con `{@render}` o pasar a otro componente como prop. Sustituyen a los slots de Svelte 4 y son más potentes: están tipados y reciben argumentos explícitos.",
        },
        {
          type: "code",
          lang: "svelte",
          code: `<!-- src/lib/Tabla.svelte -->
<script lang="ts" generics="T">
  import type { Snippet } from "svelte";
  let { filas, cabecera, fila }: {
    filas: T[];
    cabecera: Snippet;
    fila: Snippet<[T]>;
  } = $props();
</script>

<table>
  <thead><tr>{@render cabecera()}</tr></thead>
  <tbody>
    {#each filas as item}
      <tr>{@render fila(item)}</tr>
    {/each}
  </tbody>
</table>

<!-- Uso: los snippets declarados dentro del componente se pasan como props -->
<!--
<Tabla filas={usuarios}>
  {#snippet cabecera()}<th>Nombre</th><th>Email</th>{/snippet}
  {#snippet fila(u)}<td>{u.nombre}</td><td>{u.email}</td>{/snippet}
</Tabla>
-->`,
          caption: "El atributo `generics` hace que el componente sea genérico: `u` se infiere con el tipo de `usuarios`.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Todo el contenido que pones entre las etiquetas de un componente y que no está dentro de un snippet con nombre llega como la prop especial `children`, que renderizas con `{@render children?.()}`.",
        },
        { type: "h2", text: "Otros bloques útiles" },
        {
          type: "list",
          items: [
            "`{#key valor}...{/key}` destruye y recrea su contenido cuando cambia `valor`; útil para reiniciar un componente o repetir una transición.",
            "`{@const total = a + b}` declara una constante local dentro de un bloque.",
            "`<svelte:window onkeydown={...} />` y `<svelte:document>` añaden listeners globales que se limpian solos al desmontar.",
            "`<svelte:head>` inserta etiquetas en el `head`, como `title` y metadatos SEO por página.",
            "`<svelte:boundary>` captura errores de renderizado de sus hijos y muestra una alternativa con el snippet `failed`.",
          ],
        },
        { type: "h2", text: "Snippets frente a componentes" },
        { type: "p", text: "¿Cuándo crear un snippet y cuándo un componente nuevo? Un snippet es ideal para repetir un trozo de marcado dentro del mismo archivo o para que el padre personalice una parte de un componente genérico (la celda de una tabla, el elemento de una lista, el pie de un modal). Si el fragmento tiene estado propio, estilos complejos o se usa en varios archivos, conviene un componente. Los snippets también pueden declararse en el nivel superior del componente y exportarse desde el bloque `<script module>` para reutilizarlos en otros archivos, aunque en ese caso un componente suele ser más claro." },
        { type: "p", text: "Recuerda que los bloques `{#if}` destruyen su contenido al ocultarse: el estado interno de los componentes que contienen se pierde. Si necesitas conservarlo (por ejemplo, el contenido escrito en una pestaña inactiva), oculta con CSS o eleva el estado al padre." },
      ],
      keyTakeaways: [
        "Usa siempre una clave estable en `{#each}` cuando los elementos tienen estado o se reordenan.",
        "`{#await}` maneja carga, éxito y error de una promesa e ignora respuestas obsoletas.",
        "Los snippets sustituyen a los slots: son tipados, reciben parámetros y se pasan como props.",
        "`svelte:window`, `svelte:head` y `svelte:boundary` resuelven casos globales sin código manual.",
      ],
    },
    {
      slug: "svelte-efectos-y-ciclo-de-vida",
      title: "$effect, ciclo de vida y cuándo no usar efectos",
      summary:
        "Aprende cuándo usar `$effect`, cómo limpiar recursos, la diferencia con `$effect.pre` y `onMount`, y los antipatrones que debes evitar.",
      skillId: "svelte",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un **efecto** es código que se ejecuta como consecuencia de un cambio de estado para sincronizar tu componente con algo **externo** a Svelte: el DOM directo, un canvas, una librería de mapas, un `WebSocket`, `localStorage`, analítica. Si no hay un sistema externo de por medio, casi seguro no necesitas un efecto.",
        },
        { type: "h2", text: "Cómo funciona $effect" },
        {
          type: "p",
          text: "`$effect(() => { ... })` se ejecuta después de que el componente se monta en el DOM y otra vez cada vez que cambia algún estado que leyó en su última ejecución. Las dependencias se rastrean automáticamente: no hay array de dependencias como en React. Si la función devuelve otra función, esta es la **limpieza**: se llama antes de cada re-ejecución y al destruir el componente.",
        },
        {
          type: "code",
          lang: "svelte",
          code: `<script lang="ts">
  let { sala }: { sala: string } = $props();
  let mensajes = $state<string[]>([]);
  let conectado = $state(false);

  $effect(() => {
    const ws = new WebSocket(\`wss://chat.ejemplo.com/salas/\${encodeURIComponent(sala)}\`);
    ws.onopen = () => (conectado = true);
    ws.onmessage = (e) => mensajes.push(String(e.data));

    return () => {
      // se ejecuta al cambiar 'sala' y al desmontar
      conectado = false;
      ws.close();
    };
  });
</script>`,
          caption: "Al cambiar `sala` se cierra la conexión anterior antes de abrir la nueva.",
        },
        {
          type: "p",
          text: "Ojo con un detalle: solo se rastrea lo que se lee de forma **síncrona**. Lo que leas después de un `await` o dentro de un `setTimeout` no es dependencia. Si necesitas leer algo sin crear dependencia, envuélvelo en `untrack(() => valor)`, importado de `svelte`.",
        },
        { type: "h2", text: "Variantes y alternativas" },
        {
          type: "list",
          items: [
            "`$effect.pre` se ejecuta **antes** de actualizar el DOM. Sirve para medir posiciones previas, por ejemplo para mantener el scroll al final de un chat cuando llegan mensajes.",
            "`onMount(fn)` se ejecuta una sola vez al montar y nunca en el servidor. Hoy es casi equivalente a un `$effect` sin dependencias, pero comunica mejor la intención de \"solo una vez\".",
            "Los efectos **no se ejecutan durante el SSR**: es el lugar seguro para usar `window`, `document` o `localStorage`.",
            "`$effect.root` crea un ámbito de efectos manual fuera de un componente, que debes limpiar tú; es poco común.",
            "Las **attachments** (`{@attach fn}`, Svelte 5.29) asocian lógica a un elemento concreto y se vuelven a ejecutar cuando cambian sus dependencias; sustituyen con ventaja a muchas acciones `use:`.",
          ],
        },
        {
          type: "code",
          lang: "svelte",
          code: `<script lang="ts">
  import type { Attachment } from "svelte/attachments";

  let { texto }: { texto: string } = $props();

  // Tooltip con una librería externa, ligado al ciclo de vida del elemento
  const tooltip = (contenido: string): Attachment<HTMLElement> => (el) => {
    el.title = contenido;
    const onFocus = () => el.setAttribute("data-tooltip-visible", "");
    el.addEventListener("focus", onFocus);
    return () => el.removeEventListener("focus", onFocus);
  };
</script>

<button {@attach tooltip(texto)}>Ayuda</button>`,
        },
        { type: "h2", text: "Antipatrones" },
        {
          type: "callout",
          tone: "warning",
          text: "Escribir en el mismo estado que el efecto lee (`$effect(() => { contador = contador + 1 })`) provoca un bucle infinito que Svelte detecta y aborta con el error `effect_update_depth_exceeded`. Si te pasa, casi siempre la solución es un `$derived` o mover la lógica al manejador del evento.",
        },
        {
          type: "list",
          items: [
            "Derivar estado: usa `$derived`.",
            "Responder a una acción del usuario (enviar un formulario, guardar): hazlo en el manejador `onclick` u `onsubmit`, no en un efecto que vigila un flag.",
            "Cargar datos de página en SvelteKit: usa funciones `load`, que se ejecutan en el servidor, en paralelo y antes de renderizar.",
            "Olvidar la limpieza de intervalos, suscripciones y listeners: provoca fugas de memoria y callbacks sobre componentes destruidos.",
          ],
        },
        {
          type: "p",
          text: "Una buena heurística: lee cada `$effect` de tu código y pregúntate qué sistema externo sincroniza. Si la respuesta es \"otra variable de Svelte\", reescríbelo. Los equipos que siguen esta regla tienen componentes más cortos y bugs de reactividad mucho más raros.",
        },
        { type: "p", text: "Para depurar por qué un efecto se ejecuta más de lo esperado, usa `$inspect.trace()` como primera línea del efecto en desarrollo: registra qué dependencia provocó cada re-ejecución. Suele revelar lecturas accidentales, como recorrer un array entero de estado solo para obtener su longitud." },
      ],
      keyTakeaways: [
        "`$effect` sincroniza con sistemas externos y rastrea dependencias leídas de forma síncrona.",
        "Devuelve una función de limpieza para cerrar conexiones, intervalos y listeners.",
        "Los efectos no corren en SSR: ahí es seguro usar APIs del navegador.",
        "No uses efectos para derivar estado ni para responder a acciones del usuario.",
      ],
    },
    {
      slug: "svelte-stores-contexto-y-estado-compartido",
      title: "Stores, contexto y estado compartido",
      summary:
        "Comparte estado entre componentes con módulos `.svelte.ts`, el contrato de stores (`writable`, `derived`), la API de contexto y evita fugas en SSR.",
      skillId: "svelte",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Cuando varios componentes alejados en el árbol necesitan el mismo dato (el usuario actual, un carrito, preferencias de tema), pasar props por cinco niveles se vuelve frágil. Svelte ofrece tres herramientas: estado con runes en módulos, **stores** y la **API de contexto**. Saber cuál usar, y por qué, es clave sobre todo cuando hay SSR.",
        },
        { type: "h2", text: "Estado compartido con runes" },
        {
          type: "p",
          text: "En Svelte 5 la opción por defecto es un módulo `.svelte.ts` que exporta un objeto o una instancia de clase con campos `$state`, como viste en la lección de runes. Cualquier componente que lo importe lee y modifica el mismo estado, con reactividad de grano fino.",
        },
        { type: "h2", text: "El contrato de stores" },
        {
          type: "p",
          text: "Antes de las runes, el estado compartido se hacía con stores, y siguen siendo útiles para flujos asíncronos y para integrar librerías. Un store es cualquier objeto con un método `subscribe(fn)` que llama a `fn` inmediatamente con el valor actual y cada vez que cambia, y devuelve una función para cancelar la suscripción. `writable` añade `set` y `update`; `derived` combina otros stores.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// src/lib/stores/conexion.ts
import { readable, writable, derived } from "svelte/store";

// readable con función start/stop: solo escucha mientras haya suscriptores
export const enLinea = readable(true, (set) => {
  const actualizar = () => set(navigator.onLine);
  window.addEventListener("online", actualizar);
  window.addEventListener("offline", actualizar);
  actualizar();
  return () => {
    window.removeEventListener("online", actualizar);
    window.removeEventListener("offline", actualizar);
  };
});

export const pendientes = writable<string[]>([]);
export const hayPendientes = derived(pendientes, ($p) => $p.length > 0);`,
        },
        {
          type: "p",
          text: "Dentro de un componente, prefijar el nombre con `$` (`{$hayPendientes}`) suscribe automáticamente al store y cancela la suscripción al destruir el componente. Fuera de componentes, usa `subscribe` manualmente o `get(store)` para leer el valor una vez. La función `start` del `readable` solo se ejecuta cuando aparece el primer suscriptor, y la de parada cuando se va el último: así no mantienes listeners que nadie usa.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Cuándo preferir stores hoy: cuando necesitas ese ciclo start/stop perezoso, cuando el valor viene de una fuente de eventos (WebSocket, Observable) o cuando una librería ya expone stores. Para estado de aplicación normal, las runes en `.svelte.ts` son más simples.",
        },
        { type: "h2", text: "Contexto: estado por árbol de componentes" },
        {
          type: "p",
          text: "`setContext(clave, valor)` hace que un valor esté disponible para todos los descendientes de un componente, que lo leen con `getContext(clave)`. A diferencia de un módulo global, cada instancia del componente proveedor tiene su propio valor. Ambas funciones deben llamarse durante la inicialización del componente, no en manejadores ni efectos.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// src/lib/tema.svelte.ts
import { getContext, setContext } from "svelte";

class Tema {
  modo = $state<"claro" | "oscuro">("claro");
  alternar() {
    this.modo = this.modo === "claro" ? "oscuro" : "claro";
  }
}

const CLAVE = Symbol("tema");

export function crearTema() {
  return setContext(CLAVE, new Tema());
}

export function usarTema(): Tema {
  const tema = getContext<Tema | undefined>(CLAVE);
  if (!tema) throw new Error("usarTema() requiere un proveedor crearTema() en un ancestro");
  return tema;
}`,
          caption: "Encapsular `setContext` y `getContext` en funciones da tipado y errores claros. Versiones recientes incluyen `createContext` para lo mismo.",
        },
        { type: "h2", text: "El peligro del estado global en SSR" },
        {
          type: "p",
          text: "En el servidor, los módulos se cargan **una sola vez** y se comparten entre todas las peticiones de todos los usuarios. Si guardas el usuario autenticado en un `$state` o store a nivel de módulo y lo asignas durante el render en el servidor, la petición de un usuario puede ver los datos de otro. Es una fuga de datos real que ha afectado a aplicaciones en producción.",
        },
        {
          type: "list",
          items: [
            "Datos por usuario o por petición: pásalos desde `load` mediante `data` y, si los necesitas en profundidad, ponlos en contexto en el layout.",
            "Estado global de módulo: solo para datos verdaderamente compartidos o que se crean exclusivamente en el navegador.",
            "En el servidor, la información de la petición vive en `event.locals`, que es única por petición.",
          ],
        },
        { type: "p", text: "Una regla final para decidir: si el estado pertenece a una página o a un subárbol (un asistente de varios pasos, un editor), usa contexto; si es verdaderamente global y solo existe en el navegador (preferencias guardadas en `localStorage`, estado de conexión), un módulo `.svelte.ts` o un store está bien." },
      ],
      keyTakeaways: [
        "Por defecto, comparte estado con runes en módulos `.svelte.ts`.",
        "Un store es un objeto con `subscribe`; `$store` gestiona la suscripción en componentes.",
        "El contexto da estado por árbol y se configura durante la inicialización del componente.",
        "Nunca guardes datos de usuario en estado de módulo en SSR: se comparte entre peticiones.",
      ],
    },
    {
      slug: "svelte-sveltekit-rutas-y-carga-de-datos",
      title: "SvelteKit: rutas, layouts y carga de datos",
      summary:
        "Crea rutas con archivos en SvelteKit, usa parámetros, layouts y grupos, y carga datos con funciones `load` universales y de servidor.",
      skillId: "svelte",
      level: "intermedio",
      minutes: 19,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "En SvelteKit, la estructura de carpetas dentro de `src/routes` **es** el router. Cada carpeta es un segmento de la URL y unos archivos con prefijo `+` definen qué ocurre en esa ruta: qué se renderiza, qué datos se cargan y qué hace el servidor.",
        },
        { type: "h2", text: "Archivos de ruta" },
        {
          type: "list",
          items: [
            "`+page.svelte`: el componente de la página.",
            "`+page.ts`: función `load` **universal**; se ejecuta en el servidor durante el SSR y en el navegador en las navegaciones del cliente.",
            "`+page.server.ts`: `load` que solo corre en el servidor (acceso a base de datos, secretos) y form actions.",
            "`+layout.svelte` y `+layout(.server).ts`: interfaz y datos compartidos por todas las rutas hijas.",
            "`+error.svelte`: página de error de ese segmento. `+server.ts`: endpoints de API (`GET`, `POST`…).",
          ],
        },
        {
          type: "code",
          lang: "text",
          code: `src/routes/
├── +layout.svelte              → envoltorio común (nav, footer)
├── +page.svelte                → /
├── blog/
│   ├── +page.server.ts         → carga la lista desde la BD
│   ├── +page.svelte            → /blog
│   └── [slug]/
│       ├── +page.ts
│       └── +page.svelte        → /blog/mi-articulo
├── docs/[...ruta]/+page.svelte → /docs/a/b/c (rest param)
├── productos/[[pagina]]/       → /productos y /productos/2 (opcional)
├── usuarios/[id=entero]/       → solo si pasa el matcher src/params/entero.ts
└── (marketing)/precios/        → /precios (el grupo no aparece en la URL)`,
        },
        { type: "h2", text: "Cargar datos con load" },
        {
          type: "code",
          lang: "ts",
          code: `// src/routes/blog/[slug]/+page.server.ts
import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { db } from "$lib/server/db";

export const load: PageServerLoad = async ({ params, locals, setHeaders }) => {
  const post = await db.post.findUnique({ where: { slug: params.slug } });
  if (!post || (!post.publicado && !locals.usuario?.esEditor)) {
    error(404, "Artículo no encontrado");
  }
  setHeaders({ "cache-control": "public, max-age=60" });
  return {
    post: { titulo: post.titulo, html: post.htmlSanitizado, fecha: post.fecha },
    comentarios: db.comentario.findMany({ where: { postId: post.id } }), // promesa: se transmite en streaming
  };
};`,
          caption: "`./$types` se genera automáticamente: `params.slug` está tipado según el nombre de la carpeta.",
        },
        {
          type: "code",
          lang: "svelte",
          code: `<!-- src/routes/blog/[slug]/+page.svelte -->
<script lang="ts">
  import type { PageProps } from "./$types";
  let { data }: PageProps = $props();
</script>

<svelte:head><title>{data.post.titulo}</title></svelte:head>

<article>{@html data.post.html}</article>

{#await data.comentarios}
  <p>Cargando comentarios…</p>
{:then comentarios}
  <p>{comentarios.length} comentarios</p>
{/await}`,
        },
        {
          type: "p",
          text: "Lo que devuelve `load` llega a la página como la prop `data`. Las promesas devueltas sin `await` se envían en **streaming**: la página se muestra en cuanto termina lo esencial y los comentarios llegan después. Las funciones `load` de layouts y páginas se ejecutan en paralelo; si una necesita los datos del padre, puede usar `await parent()`, pero hazlo después de lanzar sus propias peticiones para no crear cascadas.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Dentro de `load`, usa el `fetch` que recibes como argumento, no el global. Reenvía cookies en SSR, permite llamar a tus propios endpoints sin una petición HTTP real y evita pedir dos veces los mismos datos al hidratar.",
        },
        { type: "h2", text: "Navegación y reejecución" },
        {
          type: "p",
          text: "SvelteKit intercepta los clics en enlaces `a` normales y navega en el cliente, ejecutando solo las funciones `load` necesarias. Una función `load` se vuelve a ejecutar cuando cambian los `params` o `url` que lee, o cuando llamas a `invalidate(url)` o `invalidateAll()` tras una mutación. Para precargar datos al pasar el ratón, añade `data-sveltekit-preload-data=\"hover\"` (activado por defecto en la plantilla en el `body`). El estado de la página actual (URL, params, errores) está en el objeto `page` de `$app/state`.",
        },
        {
          type: "p",
          text: "Elige `+page.server.ts` cuando necesites secretos, base de datos o datos privados; `+page.ts` cuando llames a APIs públicas o necesites devolver cosas no serializables como componentes. Los datos de una `load` de servidor deben ser serializables (SvelteKit usa devalue, que admite `Date`, `Map`, `Set` y promesas).",
        },
        { type: "h2", text: "Errores y redirecciones en load" },
        { type: "p", text: "Dentro de `load` puedes llamar a `error(status, mensaje)` para mostrar la página `+error.svelte` más cercana con ese código HTTP, o a `redirect(status, destino)` para enviar al usuario a otra URL, por ejemplo al login si no hay sesión. Ambas funciones interrumpen la ejecución lanzando una excepción especial, así que no las envuelvas en un `try/catch` que las capture por accidente. Los errores inesperados (una excepción cualquiera) se convierten en un 500 con un mensaje genérico, y su detalle solo llega a tus logs a través del hook `handleError`." },
      ],
      keyTakeaways: [
        "La estructura de `src/routes` define las URLs: `[param]`, `[...rest]`, `[[opcional]]`, `(grupo)`.",
        "`+page.server.ts` corre solo en el servidor; `+page.ts` en ambos lados.",
        "Lo que devuelve `load` llega como `data`; las promesas sin `await` se transmiten en streaming.",
        "Usa el `fetch` de `load` y evita cascadas con `parent()`.",
      ],
    },

    // ───────────────────────── Avanzado ─────────────────────────
    {
      slug: "svelte-sveltekit-form-actions-y-mejora-progresiva",
      title: "Form actions y mejora progresiva en SvelteKit",
      summary:
        "Procesa formularios en el servidor con form actions, valida con `fail`, redirige tras guardar y mejora la experiencia con `use:enhance`.",
      skillId: "svelte",
      level: "avanzado",
      minutes: 19,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "SvelteKit apuesta por la web de siempre: un `form` HTML con `method=\"POST\"` funciona sin JavaScript, y con JavaScript se mejora. Las **form actions** son funciones del servidor que reciben ese POST. Obtienes formularios que funcionan aunque falle la carga del bundle, con conexiones lentas o con tecnologías de asistencia, y una sola ruta de código para validar.",
        },
        { type: "h2", text: "Definir actions" },
        {
          type: "code",
          lang: "ts",
          code: `// src/routes/registro/+page.server.ts
import { fail, redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";
import { crearUsuario, existeEmail } from "$lib/server/usuarios";

export const actions = {
  default: async ({ request, cookies }) => {
    const form = await request.formData();
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    const password = String(form.get("password") ?? "");
    const intereses = form.getAll("intereses").map(String);

    const errores: Record<string, string> = {};
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) errores.email = "Email no válido";
    if (password.length < 8) errores.password = "Mínimo 8 caracteres";
    if (!errores.email && (await existeEmail(email))) errores.email = "Ya existe una cuenta";

    if (Object.keys(errores).length) {
      // Nunca devuelvas la contraseña al cliente
      return fail(400, { email, intereses, errores });
    }

    const usuario = await crearUsuario({ email, password, intereses });
    cookies.set("sesion", usuario.tokenSesion, { path: "/", httpOnly: true, secure: true, sameSite: "lax" });
    redirect(303, "/bienvenida");
  },
} satisfies Actions;`,
          caption: "`fail` devuelve un 400 con datos para repintar el formulario; `redirect(303)` evita reenvíos al recargar.",
        },
        {
          type: "p",
          text: "Puedes tener varias actions con nombre en lugar de `default`, por ejemplo `crear` y `eliminar`, y apuntar a ellas con `action=\"?/eliminar\"` o con `formaction` en un botón concreto. Lo que devuelve la action (o pasa a `fail`) llega a la página como la prop `form`, que solo existe tras un envío.",
        },
        {
          type: "code",
          lang: "svelte",
          code: `<!-- src/routes/registro/+page.svelte -->
<script lang="ts">
  import { enhance } from "$app/forms";
  import type { PageProps } from "./$types";

  let { form }: PageProps = $props();
  let enviando = $state(false);
</script>

<form
  method="POST"
  use:enhance={() => {
    enviando = true;
    return async ({ update }) => {
      await update(); // aplica el resultado: actualiza form, redirige o muestra error
      enviando = false;
    };
  }}
>
  <label>Email <input name="email" type="email" value={form?.email ?? ""} required /></label>
  {#if form?.errores?.email}<p class="error">{form.errores.email}</p>{/if}

  <label>Contraseña <input name="password" type="password" minlength="8" required /></label>
  {#if form?.errores?.password}<p class="error">{form.errores.password}</p>{/if}

  <button disabled={enviando}>{enviando ? "Creando…" : "Crear cuenta"}</button>
</form>`,
        },
        { type: "h2", text: "Qué hace use:enhance" },
        {
          type: "p",
          text: "Sin `use:enhance`, el navegador envía el formulario y recarga la página completa. Con él, SvelteKit intercepta el envío, hace un `fetch`, actualiza `form` y `page.status`, invalida los datos de `load` si todo fue bien y respeta las redirecciones, sin perder el estado del resto de la página. Con la función opcional puedes mostrar estados de carga, aplicar actualizaciones optimistas o evitar el reseteo del formulario con `update({ reset: false })`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los atributos `required` o `minlength` mejoran la experiencia, pero cualquiera puede saltárselos enviando un POST a mano. Toda regla debe validarse en la action. Para formularios grandes, valida con un esquema (Zod, Valibot) o con una librería como Superforms, que reutiliza el esquema en cliente y servidor.",
        },
        { type: "h2", text: "Patrones avanzados" },
        {
          type: "list",
          items: [
            "Checkboxes múltiples y selects múltiples: usa `form.getAll(nombre)`, que devuelve todos los valores de una clave repetida.",
            "Archivos: añade `enctype=\"multipart/form-data\"` y lee `form.get(\"avatar\")` como `File`; valida tipo y tamaño en el servidor.",
            "Post/Redirect/Get: tras una mutación exitosa, redirige con 303 para que recargar no duplique la operación.",
            "Las actions solo existen en `+page.server.ts`; para clientes externos o JSON, usa un `+server.ts`.",
            "SvelteKit incluye funciones remotas (`query`, `form`, `command` en `$app/server`) como alternativa tipada de extremo a extremo; mientras sean experimentales, valora su estabilidad antes de adoptarlas en producción.",
          ],
        },
        {
          type: "p",
          text: "Las form actions también te protegen frente a CSRF por defecto: SvelteKit rechaza envíos de formularios cuyo origen no coincide con el de tu sitio. No desactives esta comprobación salvo que sepas exactamente qué orígenes necesitas permitir.",
        },
        { type: "p", text: "Un detalle práctico: devuelve en `fail` los valores introducidos (salvo contraseñas y otros secretos) para que el usuario no tenga que volver a escribir todo, y los errores indexados por nombre de campo para mostrarlos junto a cada input con `aria-describedby`. Es lo que distingue un formulario frustrante de uno profesional." },
      ],
      keyTakeaways: [
        "Las form actions procesan POST nativos en el servidor y funcionan sin JavaScript.",
        "`fail(400, datos)` repinta el formulario con errores; `redirect(303)` aplica Post/Redirect/Get.",
        "`use:enhance` mejora el envío con fetch sin recargar ni perder estado.",
        "La validación del navegador es cosmética: valida siempre en la action.",
      ],
    },
    {
      slug: "svelte-transiciones-animaciones-y-rendimiento",
      title: "Transiciones, animaciones y rendimiento",
      summary:
        "Anima entradas y salidas con `transition:`, reordena listas con `animate:flip`, y optimiza apps Svelte con estado raw, prerender y code splitting.",
      skillId: "svelte",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Svelte incluye en el propio framework un sistema de transiciones y animaciones que en otros ecosistemas requiere librerías aparte. Bien usadas, comunican cambios de estado; mal usadas, distraen y empeoran el rendimiento percibido. En la segunda mitad de la lección verás cómo mantener rápidas tus aplicaciones cuando crecen.",
        },
        { type: "h2", text: "Transiciones de entrada y salida" },
        {
          type: "code",
          lang: "svelte",
          code: `<script lang="ts">
  import { fade, fly, slide } from "svelte/transition";
  import { flip } from "svelte/animate";
  import { cubicOut } from "svelte/easing";

  let { avisos, cerrar }: { avisos: { id: string; texto: string }[]; cerrar: (id: string) => void } = $props();
  let abierto = $state(false);
</script>

<button onclick={() => (abierto = !abierto)} aria-expanded={abierto}>Filtros</button>
{#if abierto}
  <div transition:slide={{ duration: 200 }}>…</div>
{/if}

<ul>
  {#each avisos as aviso (aviso.id)}
    <li
      in:fly={{ y: -20, duration: 250, easing: cubicOut }}
      out:fade={{ duration: 150 }}
      animate:flip={{ duration: 200 }}
    >
      {aviso.texto} <button onclick={() => cerrar(aviso.id)}>×</button>
    </li>
  {/each}
</ul>`,
          caption: "`animate:` requiere un `{#each}` con clave y que el elemento sea hijo directo del bloque.",
        },
        {
          type: "list",
          items: [
            "`transition:` se aplica al entrar y salir del DOM y es reversible si se interrumpe; `in:` y `out:` permiten efectos distintos en cada sentido.",
            "Por defecto las transiciones son **locales**: solo se ejecutan cuando cambia el bloque inmediato. Añade `|global` si quieres que también se ejecuten al montar o desmontar un bloque padre.",
            "Las transiciones integradas usan animaciones CSS generadas por el compilador, que corren fuera del hilo principal cuando es posible.",
            "`Tween` y `Spring` de `svelte/motion` interpolan valores numéricos para gráficos, contadores o barras de progreso.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Respeta la preferencia de reducir movimiento. El objeto `prefersReducedMotion` de `svelte/motion` es reactivo: úsalo para poner `duration: 0` o desactivar animaciones grandes a quien lo haya pedido en su sistema operativo.",
        },
        { type: "h2", text: "Rendimiento: lo que Svelte ya hace por ti" },
        {
          type: "p",
          text: "Con reactividad de grano fino, cambiar un campo no re-renderiza el componente entero, solo los nodos que leen ese campo. Por eso en Svelte rara vez necesitas memoización manual. Los problemas de rendimiento reales suelen venir de otros sitios: demasiado trabajo en el cliente, listas enormes, cascadas de peticiones o JavaScript que no hacía falta enviar.",
        },
        { type: "h2", text: "Técnicas que importan" },
        {
          type: "list",
          items: [
            "**Estado raw para datos grandes**: un array de 10 000 filas en `$state` crea proxies para cada objeto. Con `$state.raw` y reemplazando el array completo, la lectura es mucho más barata.",
            "**Listas largas**: virtualiza (renderiza solo lo visible) o pagina en el servidor. Ninguna optimización compensa 5 000 nodos en el DOM.",
            "**Prerender**: con `export const prerender = true` en páginas que no dependen del usuario (landing, docs, blog), SvelteKit genera HTML estático en el build, servible desde un CDN.",
            "**Code splitting**: SvelteKit divide el código por ruta automáticamente. Para componentes pesados que no siempre se usan (un editor, un mapa), impórtalos de forma dinámica con `import()` tras una interacción.",
            "**Datos en paralelo y streaming**: evita `await` en serie en `load`; lanza las peticiones a la vez y transmite lo secundario como promesa.",
            "**Imágenes**: `@sveltejs/enhanced-img` genera formatos modernos y tamaños responsivos en el build.",
          ],
        },
        {
          type: "code",
          lang: "ts",
          code: `// src/routes/informes/+page.ts
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ fetch }) => {
  // Las tres peticiones arrancan a la vez; solo esperamos las dos esenciales
  const historico = fetch("/api/historico").then((r) => r.json());
  const [resumen, alertas] = await Promise.all([
    fetch("/api/resumen").then((r) => r.json()),
    fetch("/api/alertas").then((r) => r.json()),
  ]);
  return {
    resumen,
    alertas,
    historico, // promesa sin await: llega en streaming
  };
};`,
        },
        { type: "h2", text: "Mide antes de optimizar" },
        {
          type: "p",
          text: "Usa el panel Performance del navegador y Lighthouse para las Core Web Vitals (LCP, INP, CLS), y `vite-bundle-visualizer` o la salida del build para ver qué ocupa tu bundle. Una dependencia de 200 KB importada en el layout raíz suele pesar más que cualquier detalle de reactividad. Optimiza lo que el usuario nota.",
        },
        { type: "p", text: "Por último, evita animar propiedades que fuerzan a recalcular el layout (`width`, `height`, `top`) en elementos grandes; las transiciones basadas en `transform` y `opacity`, como `fly` y `fade`, son las más baratas para el navegador." },
      ],
      keyTakeaways: [
        "`transition:`, `in:`/`out:` y `animate:flip` cubren la mayoría de animaciones sin librerías.",
        "Respeta `prefers-reduced-motion` con `prefersReducedMotion` de `svelte/motion`.",
        "Usa `$state.raw` para datos grandes y virtualiza o pagina listas largas.",
        "Prerender, carga en paralelo, streaming y `import()` dinámico son las mayores palancas.",
      ],
    },

    // ───────────────────────── En producción ─────────────────────────
    {
      slug: "svelte-sveltekit-ssr-seguridad-y-despliegue",
      title: "SSR, seguridad y despliegue con SvelteKit",
      summary:
        "Controla SSR, CSR y prerender, protege tu app con hooks, variables de entorno privadas, CSRF, CSP y `{@html}` seguro, y despliega con adaptadores.",
      skillId: "svelte",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Una aplicación SvelteKit corre en dos sitios a la vez: el servidor, que renderiza HTML y ejecuta código privado, y el navegador, que hidrata la página y toma el control. Entender esa frontera es la base para que tu app sea rápida, indexable y, sobre todo, segura.",
        },
        { type: "h2", text: "Opciones de renderizado por ruta" },
        {
          type: "list",
          items: [
            "`export const ssr = false`: la página se renderiza solo en el cliente (útil para herramientas internas que dependen de APIs del navegador). Pierdes SEO y el primer pintado es más lento.",
            "`export const csr = false`: HTML sin JavaScript en el cliente; ideal para páginas de contenido puro.",
            "`export const prerender = true`: HTML generado en el build. Para todo un sitio estático, combínalo con `adapter-static`.",
            "Estas opciones se heredan: ponerlas en un `+layout.ts` afecta a todas las rutas hijas.",
          ],
        },
        { type: "h2", text: "Hooks: el middleware de SvelteKit" },
        {
          type: "code",
          lang: "ts",
          code: `// src/hooks.server.ts
import type { Handle, HandleServerError } from "@sveltejs/kit";
import { sequence } from "@sveltejs/kit/hooks";
import { validarSesion } from "$lib/server/auth";

const autenticacion: Handle = async ({ event, resolve }) => {
  const token = event.cookies.get("sesion");
  event.locals.usuario = token ? await validarSesion(token) : null;

  if (event.url.pathname.startsWith("/admin") && event.locals.usuario?.rol !== "admin") {
    return new Response("No autorizado", { status: 403 });
  }
  return resolve(event);
};

const cabeceras: Handle = async ({ event, resolve }) => {
  const res = await resolve(event);
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  return res;
};

export const handle = sequence(autenticacion, cabeceras);

export const handleError: HandleServerError = ({ error, event }) => {
  const id = crypto.randomUUID();
  console.error({ id, ruta: event.route.id, error }); // a tu sistema de logs
  return { message: "Error inesperado", id };          // lo único que ve el usuario
};`,
          caption: "Tipa `locals` ampliando `App.Locals` en `src/app.d.ts`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Proteger rutas solo en `+layout.server.ts` no basta: las form actions y los endpoints `+server.ts` no pasan por la `load` del layout. Comprueba la autorización en `handle` para prefijos completos y, además, en cada action o endpoint que modifique datos.",
        },
        { type: "h2", text: "Secretos y código solo de servidor" },
        {
          type: "list",
          items: [
            "`$env/static/private` y `$env/dynamic/private` solo se pueden importar en código de servidor. Si un componente las importa, el build falla: no se filtran por accidente.",
            "Solo las variables con prefijo `PUBLIC_` están disponibles en `$env/static/public`; asume que cualquiera puede leerlas.",
            "Los módulos en `src/lib/server/` o con extensión `.server.ts` no pueden importarse desde código de cliente. Pon ahí el acceso a la base de datos y los clientes con credenciales.",
            "Todo lo que devuelve una `load` acaba serializado en el HTML. No devuelvas el objeto de usuario completo con hash de contraseña o tokens: selecciona los campos.",
          ],
        },
        { type: "h2", text: "XSS, CSRF y CSP" },
        {
          type: "p",
          text: "Svelte escapa todas las expresiones `{...}` por defecto. La excepción es `{@html contenido}`, que inserta HTML sin escapar: si el contenido viene de usuarios, sanitízalo en el servidor (por ejemplo con DOMPurify o una lista blanca de etiquetas) antes de guardarlo o mostrarlo. Cuidado también con `href={urlDeUsuario}`: una URL `javascript:` ejecuta código, así que valida el protocolo. Contra CSRF, SvelteKit comprueba el origen de los envíos de formularios; usa cookies `httpOnly`, `secure` y `sameSite`. Y configura una **Content Security Policy** con la opción `kit.csp` de `svelte.config.js`, que añade automáticamente nonces o hashes a los scripts que genera SvelteKit.",
        },
        { type: "h2", text: "Despliegue con adaptadores" },
        {
          type: "code",
          lang: "js",
          code: `// svelte.config.js
import adapter from "@sveltejs/adapter-node";

/** @type {import('@sveltejs/kit').Config} */
export default {
  kit: {
    adapter: adapter(),
    csp: {
      mode: "auto",
      directives: { "default-src": ["self"], "script-src": ["self"], "object-src": ["none"] },
    },
  },
};`,
        },
        {
          type: "p",
          text: "El **adaptador** convierte tu app en el formato de la plataforma destino: `adapter-node` para un servidor Node en Docker o una VM, `adapter-static` para sitios estáticos, y adaptadores oficiales para Vercel, Netlify y Cloudflare. `adapter-auto` detecta la plataforma, pero en producción conviene fijar uno explícito. Con `adapter-node`, define `ORIGIN` (o las cabeceras de proxy) para que las URLs y la protección CSRF funcionen detrás de un balanceador, y añade un endpoint de salud para tu orquestador.",
        },
      ],
      keyTakeaways: [
        "Controla `ssr`, `csr` y `prerender` por ruta según las necesidades de cada página.",
        "Autentica en `handle`, guarda el usuario en `locals` y autoriza también en cada action.",
        "Secretos en `$env/*/private` y código sensible en `$lib/server`: el build impide filtrarlos.",
        "Sanitiza todo lo que pase por `{@html}` y configura CSP con `kit.csp`.",
        "Fija un adaptador explícito y configura `ORIGIN` detrás de proxies.",
      ],
    },
    {
      slug: "svelte-testing-y-buenas-practicas",
      title: "Testing, migración a Svelte 5 y buenas prácticas",
      summary:
        "Prueba lógica, componentes y flujos completos con Vitest y Playwright, migra de Svelte 4 a runes y aplica las buenas prácticas de equipos reales.",
      skillId: "svelte",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Una aplicación Svelte en producción necesita la misma disciplina que cualquier otra: tests en varios niveles, chequeo de tipos en CI y convenciones compartidas. Svelte facilita mucho el testing de lógica porque las runes funcionan fuera de componentes, en archivos `.svelte.ts` que puedes probar como funciones normales.",
        },
        { type: "h2", text: "La pirámide de tests en Svelte" },
        {
          type: "list",
          items: [
            "**Unitarios (Vitest)**: funciones puras, validaciones, lógica en clases `.svelte.ts`. Son rápidos y deberían ser la mayoría.",
            "**Componentes (Vitest + Testing Library o modo navegador)**: renderizas un componente, interactúas como un usuario y compruebas el resultado accesible.",
            "**End-to-end (Playwright)**: recorridos críticos contra la app real construida: registro, pago, permisos.",
            "**Estáticos**: `svelte-check` para tipos y plantillas, ESLint con `eslint-plugin-svelte` y Prettier con su plugin de Svelte.",
          ],
        },
        {
          type: "code",
          lang: "ts",
          code: `// src/lib/carrito.svelte.test.ts
import { describe, it, expect } from "vitest";
import { Carrito } from "./carrito.svelte";

describe("Carrito", () => {
  it("recalcula el total al agregar items", () => {
    const c = new Carrito();
    c.agregar(10, 2);
    c.agregar(5);
    expect(c.total).toBe(25);
  });
});

// src/lib/Valoracion.test.ts
import { render, screen } from "@testing-library/svelte";
import userEvent from "@testing-library/user-event";
import Valoracion from "./Valoracion.svelte";

it("notifica la estrella pulsada", async () => {
  const cambios: number[] = [];
  render(Valoracion, { props: { valor: 2, oncambio: (n: number) => cambios.push(n) } });
  await userEvent.click(screen.getByRole("button", { name: "4 estrellas" }));
  expect(cambios).toEqual([4]);
});`,
          caption: "Los archivos de test que usan runes deben llamarse `*.svelte.test.ts`. `flushSync` fuerza la ejecución de efectos pendientes cuando los pruebas.",
        },
        {
          type: "p",
          text: "Para las funciones `load` y las actions, extrae la lógica de negocio a módulos en `$lib/server` y pruébala de forma aislada; la función de SvelteKit queda como una capa fina que lee la petición y llama a tu lógica. Los tests E2E con Playwright cubren la integración: arrancan `vite preview` y recorren la app con un navegador real.",
        },
        { type: "h2", text: "Migrar de Svelte 4 a Svelte 5" },
        {
          type: "p",
          text: "Svelte 5 es compatible con la sintaxis de Svelte 4 componente a componente, así que puedes migrar poco a poco. El comando `npx sv migrate svelte-5` automatiza la mayor parte del trabajo.",
        },
        {
          type: "list",
          items: [
            "`let x = 0` reactivo pasa a `let x = $state(0)`; `$: doble = x * 2` pasa a `$derived`; los `$:` con efectos secundarios pasan a `$effect`.",
            "`export let prop` pasa a `let { prop } = $props()`.",
            "`on:click` pasa a `onclick`; `createEventDispatcher` a callbacks en props.",
            "Los slots pasan a snippets y `{@render children()}`.",
            "`new Componente({ target })` pasa a `mount(Componente, { target })`; y `$app/stores` a `$app/state`.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Revisa a mano cada `$:` que la herramienta convirtió en `$effect`. Muchos eran en realidad cálculos derivados y quedan mejor como `$derived`; otros dependían del orden de ejecución de Svelte 4 y merecen un test antes de tocarlos.",
        },
        { type: "h2", text: "Buenas prácticas de equipo" },
        {
          type: "list",
          items: [
            "Componentes pequeños con props tipadas; extrae la lógica compleja a `.svelte.ts` o a funciones puras testeables.",
            "Un `$effect` solo para sistemas externos, con limpieza siempre.",
            "Datos de página por `load`, mutaciones por form actions, y nada de datos de usuario en estado de módulo.",
            "Accesibilidad tratada como error: no ignores las advertencias `a11y` del compilador.",
            "`svelte-check`, lint y tests en CI; Playwright para los flujos que generan dinero o que, si fallan, bloquean al usuario.",
            "Observabilidad: registra errores con `handleError` (servidor y cliente) y conéctalo a tu herramienta de monitoreo con un id de correlación.",
          ],
        },
        {
          type: "p",
          text: "Con estas piezas tienes el ciclo completo: componentes reactivos sin efectos innecesarios, datos cargados en el servidor, formularios progresivos, seguridad por defecto y una red de tests que te permite cambiar código con confianza.",
        },
        { type: "p", text: "Al escribir tests de componentes, consulta los elementos como lo haría un usuario o un lector de pantalla: por rol, etiqueta o texto visible (`getByRole`, `getByLabelText`), no por clases CSS. Así los tests sobreviven a cambios de estilo y, de paso, verifican que tu interfaz es accesible. Evita también los tests de instantánea del HTML completo: se rompen con cualquier cambio irrelevante y acaban aprobándose sin leerlos." },
      ],
      keyTakeaways: [
        "Prueba la lógica en `.svelte.ts` con Vitest, los componentes con Testing Library y los flujos con Playwright.",
        "Ejecuta `svelte-check`, ESLint y los tests en CI.",
        "Migra a Svelte 5 con `npx sv migrate svelte-5` y revisa cada `$effect` generado.",
        "Mantén `load` y actions como capas finas sobre lógica testeable en `$lib/server`.",
      ],
    },
  ],
};

export default track;
