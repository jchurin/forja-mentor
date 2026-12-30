import type { Lesson } from "../../types";

/** Svelte (formato guiado), lecciones 9–16: Componentes que se hablan y primeras de SvelteKit. Plan: docs/curriculum/svelte.md */
const lessons: Lesson[] = [
  // ───────────────────────── Componentes que se hablan ─────────────────────────
  {
    slug: "svelte-props",
    title: "Props: pasar datos al hijo",
    summary: "Haz componentes reutilizables que reciben datos del padre con `$props`, con tipos, valores por defecto y reenvío de atributos nativos.",
    skillId: "svelte",
    level: "intermedio",
    minutes: 7,
    module: "Componentes que se hablan",
    objective: "declarar props tipadas con `$props`, valores por defecto y reenvío de atributos.",
    blocks: [
      {
        type: "p",
        text: "Tu tarjeta de producto tiene un problema: siempre muestra la misma yerba. Quieres usarla para cuarenta productos distintos, cada uno con su nombre, precio y foto. El componente tiene que poder recibir esos datos desde afuera, igual que una etiqueta HTML recibe atributos.",
      },
      {
        type: "term",
        term: "Prop",
        definition: "un dato que el componente padre le pasa al hijo, escrito como un atributo: `<TarjetaProducto nombre=\"Café\" />`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un formulario impreso con espacios en blanco. El formulario (el componente) es siempre el mismo, y quien lo usa (el padre) completa los espacios (las props). El formulario no decide qué se escribe en sus espacios.",
      },
      { type: "h2", text: "Recibir props con $props" },
      {
        type: "code",
        lang: "svelte",
        code: `<!-- src/lib/TarjetaProducto.svelte -->
<script lang="ts">
  interface Props {
    nombre: string;
    precio: number;
    foto?: string; // el ? la vuelve opcional
    destacado?: boolean;
  }
  let { nombre, precio, foto = "/sin-foto.png", destacado = false }: Props = $props();
</script>
<article class={{ destacado }}>
  <img src={foto} alt={nombre} />
  <h3>{nombre}</h3>
  <p>$ {precio}</p>
</article>`,
        caption: "Los valores por defecto se escriben en la desestructuración, con `=`.",
      },
      {
        type: "p",
        text: "`$props()` devuelve todas las props que llegaron, y las separas con desestructuración, la sintaxis `let { a, b } = objeto`. La `interface Props` es TypeScript: describe qué props existen y de qué tipo son. Si alguien olvida `precio` o le pasa un texto, el editor y `sv check` lo marcan.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<TarjetaProducto nombre="Café molido" precio={3500} />
<TarjetaProducto nombre="Yerba 1 kg" precio={4200} foto="/yerba.jpg" destacado />`,
        caption: "Texto fijo entre comillas; números, booleanos y variables entre llaves. `destacado` solo equivale a `destacado={true}`.",
      },
      {
        type: "check",
        question: "Usas `<TarjetaProducto nombre=\"Té\" precio=\"1800\" />` y `sv check` marca un error. ¿Por qué?",
        options: [
          "Porque `nombre` debe ir entre llaves, como cualquier prop que reciba un texto.",
          "Porque entre comillas `\"1800\"` es texto y la interface pide un número: `precio={1800}`.",
          "Porque las props no pueden tener números: el precio se tiene que pasar como texto.",
        ],
        answer: 1,
        explanation: "Igual que en los atributos, lo que va entre comillas es texto literal. Para pasar un número, usa llaves. TypeScript te avisa antes de que el precio se muestre mal.",
      },
      { type: "h2", text: "Las props son del padre" },
      {
        type: "p",
        text: "Las props son reactivas: si el padre cambia el precio, la tarjeta se actualiza sola. Pero el hijo no es dueño de esos datos. Si el hijo intenta cambiar una prop, Svelte lo deja pasar solo localmente o muestra una advertencia, y el padre no se entera.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: copiar una prop a estado local con `let precioLocal = $state(precio)` y esperar que se actualice. `$state` solo toma el valor inicial; si el padre cambia `precio`, `precioLocal` queda viejo. Si solo la muestras o calculas algo, usa la prop directamente o un `$derived`.",
      },
      { type: "h2", text: "Reenviar atributos nativos" },
      {
        type: "p",
        text: "Para un botón propio quieres aceptar cualquier atributo de un `<button>` común, como `type`, `disabled` o `aria-label`, sin listarlos uno por uno. Para eso recoges «el resto» y lo aplicas al elemento real con `{...resto}`.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<!-- src/lib/Boton.svelte -->
<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";

  interface Props extends HTMLButtonAttributes {
    variante?: "primario" | "secundario";
  }
  let { variante = "primario", ...resto }: Props = $props();
</script>

<button class={variante} {...resto}>Comprar</button>`,
        caption: "`HTMLButtonAttributes` trae los tipos de todos los atributos de un botón, con autocompletado.",
      },
      {
        type: "term",
        term: "Spread",
        definition: "la sintaxis `...`, que en `{...resto}` reparte todas las propiedades de un objeto como atributos del elemento.",
      },
      {
        type: "try",
        prompt: "Diseña las props de un componente `Avatar` que muestra la foto de un usuario: debe recibir la URL de la foto, el nombre (para el texto alternativo) y un tamaño opcional que por defecto sea 40 píxeles. Escribe la interface y la línea de `$props()`.",
        answer: "`interface Props { foto: string; nombre: string; tamaño?: number }` y `let { foto, nombre, tamaño = 40 }: Props = $props();`. En la plantilla: `<img src={foto} alt={nombre} width={tamaño} height={tamaño} />`.",
      },
      {
        type: "check",
        question: "Tu componente `Boton` usa `{...resto}` pero en la página pones `<Boton onclick={pagar} />` y el clic no hace nada. Revisas y el `<button>` interno no tiene `{...resto}`. ¿Qué pasó?",
        options: [
          "`onclick` llegó al componente dentro de `resto`, pero nunca se aplicó al botón real.",
          "Los componentes no pueden recibir eventos: solo los elementos HTML como `<button>`.",
          "Hay que escribir `on:click` en componentes propios, porque `onclick` es solo para HTML.",
        ],
        answer: 0,
        explanation: "El componente recibe todo, pero lo que no aplicas a un elemento no tiene efecto. `{...resto}` en el `<button>` es lo que conecta los atributos y eventos que mandó el padre.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con props los datos bajan del padre al hijo. Pero ¿qué pasa cuando el hijo tiene que avisarle algo al padre, como «la persona eligió cinco estrellas»? Eso es lo próximo: callbacks como props.",
      },
    ],
    keyTakeaways: [
      "Las props son los datos que el padre le pasa al hijo, escritos como atributos.",
      "`let { a, b = valorPorDefecto }: Props = $props()` las recibe con tipos y valores por defecto.",
      "El hijo no es dueño de sus props: no las copies a `$state` esperando que se sincronicen.",
      "`...resto` y `{...resto}` reenvían atributos nativos al elemento real.",
    ],
  },
  {
    slug: "svelte-eventos-de-componentes",
    title: "Avisar al padre: callbacks como props",
    summary: "Haz que un componente hijo avise al padre que algo pasó pasándole una función por props, sin mutar datos que no le pertenecen.",
    skillId: "svelte",
    level: "intermedio",
    minutes: 7,
    module: "Componentes que se hablan",
    objective: "hacer que un hijo avise al padre con una función recibida por props, sin mutar datos ajenos.",
    blocks: [
      {
        type: "p",
        text: "Creaste un componente `Valoracion` con cinco estrellas para que la gente califique un producto. La persona hace clic en la cuarta estrella. El componente lo sabe, pero quien tiene que guardar esa nota es la página del producto, que es el padre. ¿Cómo se entera?",
      },
      {
        type: "term",
        term: "Callback",
        definition: "una función que le das a otro para que la llame cuando pase algo. Es como dejar tu número para que te llamen cuando el pedido esté listo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la cocina de un restaurante. El cocinero (el hijo) no lleva el plato a la mesa: toca el timbre (el callback) y el mozo (el padre) decide qué hacer. El padre es dueño de los datos; el hijo solo avisa.",
      },
      { type: "h2", text: "El hijo recibe una función y la llama" },
      {
        type: "code",
        lang: "svelte",
        code: `<!-- src/lib/Valoracion.svelte -->
<script lang="ts">
  interface Props {
    valor: number;
    oncambio?: (nueva: number) => void;
  }
  let { valor, oncambio }: Props = $props();
</script>

{#each [1, 2, 3, 4, 5] as n}
  <button aria-label={\`\${n} estrellas\`} onclick={() => oncambio?.(n)}>
    {n <= valor ? "★" : "☆"}
  </button>
{/each}`,
        caption: "`oncambio?.(n)` llama a la función solo si el padre la pasó.",
      },
      {
        type: "p",
        text: "En la interface, `oncambio` es una función que recibe un número y no devuelve nada. El hijo no cambia la nota: llama a `oncambio` con la estrella elegida. El `?.` evita un error si el padre no pasó la función. Por convención, estos nombres empiezan con `on`, como los eventos del navegador.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<!-- src/routes/productos/+page.svelte -->
<script lang="ts">
  import Valoracion from "$lib/Valoracion.svelte";
  let nota = $state(0);
</script>

<Valoracion valor={nota} oncambio={(n) => (nota = n)} />
<p>Tu nota: {nota}</p>`,
      },
      {
        type: "diagram",
        caption: "Los datos bajan por props y los avisos suben por callbacks: el padre sigue siendo el dueño de la nota.",
        layout: "flow",
        nodes: [
          { label: "Padre: nota = 0", sub: "dueño del dato" },
          { label: "Hijo recibe valor={nota}", sub: "baja por props" },
          { label: "Clic en la 4.ª estrella" },
          { label: "Hijo llama oncambio(4)", sub: "sube el aviso", highlight: true },
          { label: "Padre: nota = 4", sub: "el hijo se redibuja" },
        ],
      },
      {
        type: "check",
        question: "¿Por qué el hijo no hace directamente `valor = n` cuando la persona elige una estrella?",
        options: [
          "Porque los números que llegan como props no se pueden cambiar en Svelte.",
          "Porque `valor` le pertenece al padre: si el hijo lo cambia, el padre no se entera.",
          "Porque así el componente carga más rápido y no tiene que redibujar todas las estrellas.",
        ],
        answer: 1,
        explanation: "El padre guarda la nota y quizá la envía al servidor. Si el hijo la cambia por su cuenta, se rompe la única fuente de verdad. Avisar con un callback mantiene a todos de acuerdo.",
      },
      { type: "h2", text: "Callbacks que llevan datos" },
      {
        type: "p",
        text: "Un callback puede llevar lo que haga falta: un número, un objeto con varios campos o el producto entero. Y como es una función común, puede devolver algo al hijo, por ejemplo `true` si la acción se pudo hacer. Además, al estar en la interface, el editor te avisa si el padre pasa una función con la forma equivocada.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si un hijo recibe un objeto por props y le cambia una propiedad (`producto.stock--`), Svelte muestra una advertencia de «propiedad no poseída». El arreglo no es silenciar la advertencia, sino pedir el cambio al padre: `onvender?.(producto.id)`.",
      },
      {
        type: "p",
        text: "Si lees código anterior a Svelte 5, verás `createEventDispatcher` y `on:cambio`. Era la forma antigua de emitir eventos desde componentes y hoy está obsoleta: los callbacks son más simples, tienen tipos y funcionan igual en elementos y componentes.",
      },
      {
        type: "try",
        prompt: "Tienes un componente `FilaCarrito` que muestra un producto con un botón «Quitar». El carrito vive en el padre como `let items = $state([...])`. Escribe la prop del hijo y lo que pasa el padre.",
        answer: "En el hijo: `interface Props { item: Item; onquitar: (id: string) => void }` y `<button onclick={() => onquitar(item.id)}>Quitar</button>`. En el padre: `<FilaCarrito {item} onquitar={(id) => (items = items.filter((i) => i.id !== id))} />`. El padre decide cómo quitar; el hijo solo avisa cuál.",
      },
      {
        type: "check",
        question: "Un `Buscador` debe avisar al padre cada vez que la persona escribe. ¿Qué nombre y forma de prop es más idiomática en Svelte 5?",
        options: [
          "`onbuscar?: (texto: string) => void`, llamada con `onbuscar?.(texto)`.",
          "Un `createEventDispatcher` que emita `buscar` con el texto en `detail`.",
          "Una variable global con el texto, que el padre lee cada segundo.",
        ],
        answer: 0,
        explanation: "Un callback tipado con prefijo `on` es la forma actual. `createEventDispatcher` está obsoleto, y revisar una variable cada segundo desperdicia trabajo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Props abajo y callbacks arriba cubren casi todo. Para campos de formulario existe un atajo que conecta los dos sentidos a la vez: `bind:`. Lo verás en la próxima lección, junto con cuándo conviene y cuándo no.",
      },
    ],
    keyTakeaways: [
      "Un hijo avisa al padre llamando a una función que recibió por props.",
      "Nombra los callbacks con prefijo `on` y llámalos con `?.` si son opcionales.",
      "El padre es el dueño del dato: el hijo pide cambios, no los hace.",
      "`createEventDispatcher` y `on:evento` son de Svelte 4 y están obsoletos.",
    ],
  },
  {
    slug: "svelte-bind-y-formularios",
    title: "bind: y formularios",
    summary: "Conecta campos de formulario con tus datos en ambos sentidos usando `bind:value`, `bind:checked` y `bind:group`, y crea componentes con `$bindable`.",
    skillId: "svelte",
    level: "intermedio",
    minutes: 8,
    module: "Componentes que se hablan",
    objective: "conectar campos de formulario con `bind:` y crear un componente propio compatible con `bind:` usando `$bindable`.",
    blocks: [
      {
        type: "p",
        text: "En el checkout pides nombre, dirección, método de envío y si quiere factura. Con lo que sabes, cada campo necesita un `$state`, un atributo `value` y un `oninput` que copie lo escrito al estado. Con cinco campos son quince piezas que mantener. Svelte tiene un atajo.",
      },
      {
        type: "term",
        term: "Binding",
        definition: "una conexión en dos sentidos entre un dato y un campo: si cambia el dato, cambia el campo, y si la persona escribe en el campo, cambia el dato.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un documento compartido en la nube: si tú escribes, el otro lo ve, y si el otro escribe, lo ves tú. Un binding hace eso entre una variable y un campo de formulario.",
      },
      { type: "h2", text: "bind:value y sus primos" },
      {
        type: "code",
        lang: "svelte",
        code: `<script lang="ts">
  let nombre = $state("");
  let envio = $state("domicilio");
  let factura = $state(false);
</script>

<input bind:value={nombre} placeholder="Nombre" />

<label><input type="radio" bind:group={envio} value="domicilio" /> A domicilio</label>
<label><input type="radio" bind:group={envio} value="sucursal" /> Retiro en sucursal</label>

<label><input type="checkbox" bind:checked={factura} /> Quiero factura</label>

<p>{nombre || "Sin nombre"} · {envio} · {factura ? "con" : "sin"} factura</p>`,
        caption: "Una palabra por campo: Svelte escucha los cambios y actualiza el estado.",
      },
      {
        type: "p",
        text: "`bind:value` conecta el texto. `bind:group` agrupa radios: la variable toma el `value` del elegido. `bind:checked` conecta una casilla con un booleano. Con `type=\"number\"`, `bind:value` te entrega un número, no un texto.",
      },
      {
        type: "check",
        question: "Tienes `<input bind:value={nombre} />` y un botón «Limpiar» que hace `nombre = \"\"`. ¿Qué pasa con el campo?",
        options: [
          "Nada: el binding solo va del campo a la variable, nunca al revés.",
          "El campo se vacía, porque el binding funciona en los dos sentidos.",
          "Da error: no se puede cambiar a mano una variable conectada con `bind:`.",
        ],
        answer: 1,
        explanation: "Esa es la diferencia con un `oninput`: el binding también lleva el dato al campo. Cambiar la variable cambia lo que se ve.",
      },
      {
        type: "p",
        text: "Hay más bindings: `bind:files` para subir archivos, `bind:this` para obtener el elemento real del DOM y `bind:clientWidth` para leer su ancho. No necesitas memorizarlos: cuando te falte uno, búscalo en la documentación.",
      },
      { type: "h2", text: "Ids únicos para label e input" },
      {
        type: "p",
        text: "Para que un lector de pantalla asocie un `<label>` con su campo, ambos necesitan un id compartido. Si el componente se usa varias veces en la página, el id tiene que ser distinto en cada uso. `$props.id()` genera uno único y estable.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<script lang="ts">
  const id = $props.id();
  let { etiqueta, valor = $bindable("") } = $props();
</script>

<label for={id}>{etiqueta}</label>
<input {id} bind:value={valor} />`,
        caption: "Un campo propio: `$props.id()` da un id único y `$bindable` permite que el padre use `bind:valor`.",
      },
      {
        type: "term",
        term: "$bindable",
        definition: "la rune que marca una prop para que el padre pueda conectarla con `bind:`, así los cambios del hijo vuelven al padre.",
      },
      {
        type: "p",
        text: "Con `$bindable(\"\")`, el padre puede escribir `<Campo etiqueta=\"Nombre\" bind:valor={nombre} />` y lo que la persona escriba vuelve a su variable. Sin `$bindable`, Svelte no te deja usar `bind:` en esa prop: es la forma de declarar que el hijo puede cambiarla.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `$bindable` en todos lados porque es cómodo. Con muchos bindings encadenados cuesta saber quién cambió un dato. Resérvalo para controles de formulario; para lo demás, props hacia abajo y callbacks hacia arriba.",
      },
      {
        type: "try",
        prompt: "Quieres un componente `SelectorCantidad` con botones «−» y «+» que el padre pueda usar como `<SelectorCantidad bind:cantidad={c} />`. ¿Cómo declaras la prop y cómo la cambias?",
        answer: "`let { cantidad = $bindable(1), max = 10 } = $props();` y en los botones `onclick={() => cantidad > 1 && cantidad--}` y `onclick={() => cantidad < max && cantidad++}`. Como es `$bindable`, cada cambio vuelve a la variable `c` del padre.",
      },
      {
        type: "check",
        question: "Un formulario de registro valida el email solo con el atributo `type=\"email\"` y `required` del campo. ¿Es suficiente?",
        options: [
          "Sí: el navegador no deja enviar el formulario si el email es inválido o está vacío.",
          "No: mejora la experiencia, pero cualquiera puede saltarse el navegador; valida en el servidor.",
          "Sí, siempre que uses `bind:value`, que repite la validación al escribir.",
        ],
        answer: 1,
        explanation: "Lo que pasa en el navegador lo controla la persona. La validación del navegador ayuda a quien se equivoca, pero no frena a quien quiere enviar datos inválidos. Lo verás en form actions.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus componentes ya reciben datos, avisan y se conectan a formularios. Ahora vas a hacer componentes con huecos que el padre rellena, como un modal que no sabe qué va a mostrar adentro.",
      },
    ],
    keyTakeaways: [
      "`bind:value`, `bind:checked` y `bind:group` conectan campos y datos en ambos sentidos.",
      "`$props.id()` genera un id único para enlazar `label` e `input`.",
      "`$bindable` permite que el padre use `bind:` sobre una prop de tu componente.",
      "Usa bindings para controles de formulario; para lo demás, props y callbacks.",
    ],
  },
  {
    slug: "svelte-snippets-y-children",
    title: "Snippets y children: componentes con huecos",
    summary: "Crea componentes que el padre rellena: contenido con `children`, huecos con nombre y snippets con parámetros que se muestran con `{@render}`.",
    skillId: "svelte",
    level: "intermedio",
    minutes: 8,
    module: "Componentes que se hablan",
    objective: "crear componentes que el padre rellena con `children` y snippets con parámetros.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda necesita ventanas modales: una para confirmar la compra, otra para el aviso de cookies, otra para elegir la sucursal. Todas comparten el fondo oscuro, la caja y el botón de cerrar, pero el contenido es distinto. Las props sirven para textos cortos; no sirven para pasar un formulario entero.",
      },
      {
        type: "term",
        term: "Snippet",
        definition: "un trozo de marcado con nombre, y opcionalmente con parámetros, que puedes mostrar varias veces o pasar a otro componente.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un portarretratos. El marco (el componente) es siempre el mismo; la foto (el contenido) la elige quien lo usa. Los snippets son las fotos que el padre pone en los huecos del marco.",
      },
      { type: "h2", text: "children: el contenido entre las etiquetas" },
      {
        type: "code",
        lang: "svelte",
        code: `<!-- src/lib/Modal.svelte -->
<script lang="ts">
  import type { Snippet } from "svelte";
  let { titulo, children, oncerrar }: {
    titulo: string;
    children: Snippet;
    oncerrar: () => void;
  } = $props();
</script>

<div class="fondo" role="dialog" aria-modal="true" aria-label={titulo}>
  <h2>{titulo}</h2>
  {@render children()}
  <button onclick={oncerrar}>Cerrar</button>
</div>`,
        caption: "`{@render children()}` muestra lo que el padre escribió entre `<Modal>` y `</Modal>`.",
      },
      {
        type: "p",
        text: "Todo lo que el padre escribe entre las etiquetas del componente llega como una prop especial llamada `children`. Su tipo es `Snippet`, que viene de `svelte`. El hijo decide dónde mostrarlo con `{@render children()}`.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<Modal titulo="Confirmar compra" oncerrar={() => (abierto = false)}>
  <p>Vas a pagar $ {total}. ¿Confirmas?</p>
  <button onclick={pagar}>Pagar</button>
</Modal>`,
      },
      {
        type: "check",
        question: "En `Modal.svelte` quitas la línea `{@render children()}`. ¿Qué se ve al abrir el modal de confirmar compra?",
        options: [
          "Todo igual: Svelte coloca el contenido automáticamente al final del modal.",
          "El título y el botón «Cerrar», pero no el texto ni el botón «Pagar».",
          "Un error que impide compilar, porque `children` llega y no se usa.",
        ],
        answer: 1,
        explanation: "El contenido llega como `children`, pero el hijo decide si y dónde mostrarlo. Sin `{@render}`, se recibe y no se usa.",
      },
      { type: "h2", text: "Snippets con nombre y con parámetros" },
      {
        type: "p",
        text: "A veces un componente tiene varios huecos. Una tabla genérica sabe recorrer filas, pero no sabe qué columnas mostrar. El padre le pasa un snippet `fila` que recibe cada elemento como parámetro y dice cómo dibujarlo.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<!-- src/lib/Lista.svelte -->
<script lang="ts" generics="T extends { id: string }">
  import type { Snippet } from "svelte";
  let { items, fila, vacio }: { items: T[]; fila: Snippet<[T]>; vacio?: Snippet } = $props();
</script>

<ul>
  {#each items as item (item.id)}
    <li>{@render fila(item)}</li>
  {:else}
    {@render vacio?.()}
  {/each}
</ul>`,
        caption: "`Snippet<[T]>` es un snippet que recibe un parámetro de tipo `T`; `generics` hace que `T` se adapte a lo que pase el padre.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<Lista items={pedidos}>
  {#snippet fila(pedido)}
    <strong>#{pedido.id}</strong> · {pedido.estado}
  {/snippet}
  {#snippet vacio()}<p>Todavía no hiciste pedidos.</p>{/snippet}
</Lista>`,
        caption: "Los snippets declarados dentro del componente se pasan como props con ese nombre.",
      },
      {
        type: "term",
        term: "Genérico",
        definition: "un tipo que se completa al usar el componente. Con `generics=\"T\"`, la lista sabe que cada `pedido` es un pedido y te autocompleta sus campos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir `{@render vacio()}` cuando el snippet es opcional. Si el padre no lo pasó, `vacio` es `undefined` y la página falla. Usa `{@render vacio?.()}` para los opcionales.",
      },
      {
        type: "try",
        prompt: "Quieres un componente `Tarjeta` con un encabezado personalizable, un cuerpo y un pie opcional con botones. ¿Qué props de tipo snippet le darías y cómo las mostrarías?",
        answer: "Props: `encabezado: Snippet`, `children: Snippet` para el cuerpo y `pie?: Snippet`. En la plantilla: `<header>{@render encabezado()}</header>`, `<div>{@render children()}</div>` y `{#if pie}<footer>{@render pie()}</footer>{/if}`, así no queda un pie vacío.",
      },
      {
        type: "check",
        question: "¿Cuándo conviene un snippet dentro del mismo archivo y cuándo un componente nuevo?",
        options: [
          "Siempre componentes: los snippets son de Svelte 4 y quedaron obsoletos con la llegada de las runes.",
          "Snippet para repetir marcado en el archivo; componente si tiene estado propio o se usa en varios.",
          "Siempre snippets: son más rápidos que los componentes y no necesitan archivo propio.",
        ],
        answer: 1,
        explanation: "Los snippets son livianos y viven donde se declaran. Cuando un trozo crece, tiene su propio estado o se reutiliza en varias páginas, merece su propio archivo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los snippets resuelven la forma de un componente. Pero hay datos que necesitan muchos componentes alejados entre sí, como el carrito o el usuario actual. Pasarlos por props a través de cinco niveles es frágil. En la próxima lección vas a compartir estado.",
      },
    ],
    keyTakeaways: [
      "Lo que el padre escribe entre las etiquetas llega como `children` y se muestra con `{@render children()}`.",
      "Los snippets con nombre crean varios huecos; con parámetros, el hijo le pasa datos al padre para dibujar.",
      "Usa `{@render snippet?.()}` para snippets opcionales.",
      "Los snippets reemplazan a los slots de Svelte 4.",
    ],
  },
  {
    slug: "svelte-estado-compartido-y-contexto",
    title: "Estado compartido: módulos .svelte.ts y contexto",
    summary: "Comparte el carrito o el tema entre componentes lejanos con una clase en un archivo `.svelte.ts` o con contexto, y aprende cuál elegir.",
    skillId: "svelte",
    level: "intermedio",
    minutes: 8,
    module: "Componentes que se hablan",
    objective: "compartir estado entre componentes lejanos con una clase en `.svelte.ts` o con contexto, y elegir cuál usar.",
    blocks: [
      {
        type: "p",
        text: "El ícono del carrito está en el encabezado. El botón «Agregar» está en la tarjeta de producto, cuatro niveles más abajo. Para que se hablen con props, cada componente intermedio tendría que recibir el carrito solo para pasárselo al siguiente. Esa cadena se rompe en cuanto alguien olvida un eslabón.",
      },
      {
        type: "term",
        term: "Prop drilling",
        definition: "pasar un dato por props a través de varios componentes que no lo usan, solo para que llegue a uno de más abajo.",
      },
      { type: "h2", text: "Opción 1: una clase en un archivo .svelte.ts" },
      {
        type: "p",
        text: "Las runes también funcionan fuera de los componentes, en archivos que terminan en `.svelte.ts` o `.svelte.js`. Ahí puedes escribir una clase con campos `$state` y `$derived`, crear una instancia y exportarla. Cualquier componente que la importe usa el mismo carrito.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// src/lib/carrito.svelte.ts
type Item = { id: string; precio: number; cantidad: number };

export class Carrito {
  items = $state<Item[]>([]);
  unidades = $derived(this.items.reduce((n, i) => n + i.cantidad, 0));

  agregar(item: Item) {
    this.items.push(item);
  }
}

export const carrito = new Carrito();`,
        caption: "En el encabezado: `{carrito.unidades}`. En la tarjeta: `carrito.agregar(...)`. Los dos ven lo mismo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir `export let total = $state(0)` y reasignarlo desde otro archivo. Quien importa recibe el valor, no la conexión, y deja de actualizarse. Exporta un objeto o una clase y cambia sus propiedades, como `carrito.items`.",
      },
      {
        type: "check",
        question: "Escribes `const { unidades } = carrito;` en el encabezado y el número nunca cambia. ¿Por qué?",
        options: [
          "Porque las clases no son reactivas en Svelte, aunque tengan campos con `$state`.",
          "Porque al desestructurar copiaste el valor de ese momento; lee `carrito.unidades`.",
          "Porque `unidades` debería ser `$state` y no `$derived` para poder desestructurarla.",
        ],
        answer: 1,
        explanation: "La reactividad sigue a las lecturas. `const { unidades } = carrito` lee una vez y guarda un número suelto. `{carrito.unidades}` en la plantilla lee cada vez.",
      },
      { type: "h2", text: "Opción 2: contexto para un subárbol" },
      {
        type: "term",
        term: "Contexto",
        definition: "un valor que un componente pone a disposición de todos sus descendientes, sin pasarlo por props, y que solo ellos pueden leer.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un módulo exportado es como un cartel en la plaza del pueblo: todos ven el mismo. El contexto es como un cartel dentro de una casa: solo lo ven quienes viven ahí, y cada casa puede tener el suyo.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// src/lib/tema.svelte.ts
import { createContext } from "svelte";

export class Tema {
  modo = $state<"claro" | "oscuro">("claro");
  alternar() {
    this.modo = this.modo === "claro" ? "oscuro" : "claro";
  }
}

export const [usarTema, ponerTema] = createContext<Tema>();`,
        caption: "En el layout: `ponerTema(new Tema())`. En cualquier descendiente: `const tema = usarTema()`.",
      },
      {
        type: "p",
        text: "`createContext` devuelve dos funciones: una para leer y otra para poner el valor. Las dos se llaman al inicializar el componente, en el `<script>`, no dentro de un clic ni de un efecto. En proyectos más viejos verás `setContext(clave, valor)` y `getContext(clave)`, que hacen lo mismo con una clave a mano.",
      },
      {
        type: "diagram",
        caption: "El layout pone el tema en contexto; cualquier descendiente lo lee sin que los intermedios lo pasen.",
        layout: "nested",
        root: {
          label: "Layout", sub: "ponerTema(new Tema())", highlight: true,
          children: [
            { label: "Encabezado", children: [{ label: "BotonTema", sub: "usarTema().alternar()" }] },
            { label: "Página", children: [{ label: "Tarjeta", sub: "usarTema().modo" }] },
          ],
        },
      },
      { type: "h2", text: "Cuál elegir" },
      {
        type: "p",
        text: "Si el dato existe solo en el navegador y es uno para toda la app, como la conexión a internet, un módulo `.svelte.ts` es lo más simple. Si el dato pertenece a una parte de la página, como los pasos de un asistente, o depende del usuario, usa contexto. Con SvelteKit esto importa mucho, por la razón que verás en seguridad.",
      },
      {
        type: "try",
        prompt: "Tu página tiene dos editores de texto iguales, lado a lado, y cada uno tiene su propia barra de herramientas con «negrita» activada o no. ¿Módulo o contexto?",
        answer: "Contexto. Cada editor pone su propio estado en contexto y su barra lo lee. Con un módulo exportado habría una sola instancia compartida: activar negrita en uno la activaría en los dos.",
      },
      {
        type: "check",
        question: "En una app SvelteKit con servidor, un compañero guarda el usuario que inició sesión en un `$state` exportado desde un módulo y lo asigna durante el render en el servidor. ¿Cuál es el riesgo?",
        options: [
          "Ninguno: cada visitante tiene su propia copia del módulo en el servidor.",
          "El módulo se comparte entre todas las visitas, así que un usuario podría ver datos de otro.",
          "Que la página cargue más lento, porque el servidor espera al usuario antes de dibujar.",
        ],
        answer: 1,
        explanation: "El servidor carga cada módulo una sola vez para todos. Un dato por usuario en estado de módulo se mezcla entre peticiones. Los datos del usuario van por `load` y contexto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las runes son la forma moderna de compartir estado, pero vas a encontrar otra en muchos proyectos y librerías: los stores. En la próxima lección vas a entender su contrato y a implementar uno tú.",
      },
    ],
    keyTakeaways: [
      "En archivos `.svelte.ts` puedes crear clases con `$state` y `$derived` y compartir una instancia.",
      "Exporta objetos o clases, no variables `$state` reasignadas, y no desestructures si quieres reactividad.",
      "El contexto comparte un valor con un subárbol; se pone y se lee al inicializar el componente.",
      "Datos por usuario nunca en estado de módulo cuando hay servidor: se comparten entre visitas.",
    ],
  },
  {
    slug: "svelte-stores",
    title: "Stores: el contrato subscribe",
    summary: "Entiende el contrato de los stores de Svelte, usa `writable`, `readable` y `derived`, léelos con `$` y decide cuándo convienen frente a las runes.",
    skillId: "svelte",
    level: "intermedio",
    minutes: 8,
    module: "Componentes que se hablan",
    objective: "leer y crear stores `writable`, `readable` y `derived`, y decidir cuándo convienen frente a las runes.",
    blocks: [
      {
        type: "p",
        text: "Te sumas a un equipo con una app Svelte de hace años. En lugar de clases con `$state` ves `writable(0)`, `$carrito` con un signo pesos y `subscribe` por todos lados. Son stores, la forma de compartir estado antes de las runes. Siguen en Svelte 5 y muchas librerías los usan.",
      },
      {
        type: "term",
        term: "Store",
        definition: "cualquier objeto con un método `subscribe` que avisa a quien se suscribe cada vez que su valor cambia.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un store es como suscribirte a un canal de noticias. Al suscribirte recibes la noticia actual, después te llega cada novedad, y cuando te das de baja dejan de escribirte. Si nadie está suscrito, el canal puede dejar de trabajar.",
      },
      { type: "h2", text: "El contrato" },
      {
        type: "list",
        items: [
          "`subscribe(fn)` llama a `fn` **en el acto** con el valor actual y luego en cada cambio.",
          "`subscribe` devuelve una función para darse de baja.",
          "`writable` agrega `set(valor)` y `update(fn)` para cambiar el valor.",
          "Si el valor nuevo es igual al anterior, no se avisa a nadie.",
        ],
      },
      {
        type: "code",
        lang: "ts",
        code: `import { writable, derived, get } from "svelte/store";

const unidades = writable(0);
const hayProductos = derived(unidades, (n) => n > 0);

const baja = hayProductos.subscribe((v) => console.log("¿hay?", v)); // ¿hay? false
unidades.set(2);                                                        // ¿hay? true
unidades.update((n) => n + 1); // 3: sigue true, no vuelve a avisar
baja();

console.log(get(unidades)); // 3: lee una vez, sin quedarte suscrito`,
        caption: "`derived` calcula un store a partir de otros y solo avisa cuando su resultado cambia.",
      },
      {
        type: "check",
        question: "Te suscribes a un store que ya vale 5. ¿Cuándo se ejecuta tu función por primera vez?",
        options: [
          "Recién cuando el valor cambie a otro número distinto de 5.",
          "Inmediatamente, con el 5, y después en cada cambio.",
          "Nunca, hasta que llames a `get` para leer el valor actual.",
        ],
        answer: 1,
        explanation: "Es una regla del contrato: al suscribirte recibes el valor actual en el acto. Así quien se suscribe siempre puede dibujar algo sin esperar.",
      },
      { type: "h2", text: "El atajo $ en componentes" },
      {
        type: "p",
        text: "Dentro de un componente no llamas a `subscribe` a mano. Escribes el nombre del store con `$` delante, como `{$unidades}`, y Svelte se suscribe, mantiene el valor al día y se da de baja cuando el componente desaparece. También puedes asignar: `$unidades = 0` equivale a `unidades.set(0)`.",
      },
      {
        type: "term",
        term: "Perezoso",
        definition: "que no hace trabajo hasta que alguien lo necesita. Un store perezoso no empieza a escuchar su fuente hasta que llega el primer suscriptor.",
      },
      {
        type: "code",
        lang: "ts",
        code: `import { readable } from "svelte/store";

export const enLinea = readable(true, (set) => {
  const actualizar = () => set(navigator.onLine);
  window.addEventListener("online", actualizar);
  window.addEventListener("offline", actualizar);
  return () => {
    window.removeEventListener("online", actualizar);
    window.removeEventListener("offline", actualizar);
  };
});`,
        caption: "La función de inicio corre con el primer suscriptor; la que devuelve, cuando se va el último.",
      },
      {
        type: "p",
        text: "Este es el superpoder de los stores: el ciclo de inicio y fin. `enLinea` solo escucha la red mientras algún componente lo muestra. Cuando se van todos, deja de escuchar los eventos de la red. Por eso siguen siendo útiles para fuentes de eventos como un WebSocket o datos de una librería que ya expone stores.",
      },
      {
        type: "compare",
        caption: "Runes en .svelte.ts frente a stores",
        columns: ["Runes en .svelte.ts", "Stores"],
        rows: [
          { label: "Estado normal de la app", values: ["Opción por defecto hoy", "Funciona, con más ceremonia"] },
          { label: "Fuente de eventos con inicio y fin", values: ["Posible, con más trabajo", "Muy natural con `readable`"] },
          { label: "Código existente o librerías", values: ["—", "Muy común en proyectos anteriores a Svelte 5"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: suscribirte a mano fuera de un componente y nunca llamar a la función de baja. El store sigue avisando a una función que nadie necesita y, si es perezoso, nunca se detiene. Guarda lo que devuelve `subscribe` y llámalo al terminar.",
      },
      {
        type: "try",
        prompt: "Tienes `const precio = writable(100)` y `const cantidad = writable(2)`. Escribe un store `total` que valga precio por cantidad.",
        answer: "`const total = derived([precio, cantidad], ([$p, $c]) => $p * $c);`. Con un array de stores, la función recibe un array con sus valores en el mismo orden. En un componente lo muestras con `{$total}`.",
      },
      {
        type: "check",
        question: "Un store `derived` de un `writable` que vale 3 no tiene suscriptores. Haces `fuente.set(4)` y `fuente.set(5)`. ¿Cuántas veces se calculó el derivado?",
        options: [
          "Dos, una por cada `set`, aunque nadie lea el resultado.",
          "Ninguna: es perezoso y no calcula hasta que alguien se suscribe.",
          "Tres, contando el valor inicial que se calculó al crearlo.",
        ],
        answer: 1,
        explanation: "Sin suscriptores, el derivado ni siquiera escucha a su fuente. Cuando llegue el primero, se suscribe y calcula una vez con el valor actual, 5.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto cierras el módulo de componentes. En el próximo pasas a SvelteKit: vas a ver cómo las carpetas se convierten en páginas con su propia URL.",
      },
    ],
    keyTakeaways: [
      "Un store es un objeto con `subscribe` que avisa en el acto y en cada cambio.",
      "`writable` agrega `set` y `update`; `derived` calcula a partir de otros stores; `get` lee una vez.",
      "En componentes, `$store` se suscribe y se da de baja solo.",
      "Los stores brillan con fuentes de eventos de inicio y fin; para lo demás, runes.",
    ],
    practice: ["svelte-implementar-writable-store", "svelte-implementar-derived-store"],
  },

  // ───────────────────────── Apps con SvelteKit ─────────────────────────
  {
    slug: "svelte-sveltekit-rutas-y-layouts",
    title: "Rutas con carpetas y layouts",
    summary: "Crea páginas en SvelteKit con carpetas: parámetros, rutas opcionales y comodines, grupos y layouts que comparten encabezado y pie.",
    skillId: "svelte",
    level: "intermedio",
    minutes: 8,
    module: "Apps con SvelteKit",
    objective: "crear páginas, rutas con parámetros, grupos y layouts compartidos, y predecir qué ruta atiende una URL.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda necesita varias direcciones: `/` para el inicio, `/productos` para el listado, `/productos/yerba-1kg` para cada producto y `/carrito`. En SvelteKit no escribes una tabla de rutas: creas carpetas. La estructura de `src/routes` es el mapa de tu sitio.",
      },
      {
        type: "term",
        term: "Ruta",
        definition: "la relación entre una dirección de tu sitio, como `/carrito`, y el código que responde cuando alguien la visita.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el directorio de un edificio de oficinas. El piso y la puerta te dicen a qué oficina llegas. En SvelteKit, cada carpeta es un piso de la dirección y el archivo `+page.svelte` es la oficina que te atiende.",
      },
      { type: "h2", text: "Carpetas que son URLs" },
      {
        type: "code",
        lang: "text",
        code: `src/routes/
├── +layout.svelte              → envoltorio de todas las páginas
├── +page.svelte                → /
├── carrito/+page.svelte        → /carrito
├── productos/
│   ├── +page.svelte            → /productos
│   └── [slug]/+page.svelte     → /productos/yerba-1kg
├── ayuda/[...ruta]/            → /ayuda/envios/plazos (cualquier profundidad)
├── ofertas/[[pagina]]/         → /ofertas y /ofertas/2
└── (marketing)/nosotros/       → /nosotros (el grupo no aparece en la URL)`,
      },
      {
        type: "term",
        term: "Parámetro de ruta",
        definition: "una parte variable de la URL, escrita entre corchetes en el nombre de la carpeta, como `[slug]`, que tu código recibe para saber qué mostrar.",
      },
      {
        type: "p",
        text: "`[slug]` acepta cualquier valor en ese segmento y te lo da como `params.slug`. `[...ruta]` acepta cero o más segmentos. Con dobles corchetes, `[[pagina]]`, el segmento es opcional. Los paréntesis, como `(marketing)`, agrupan carpetas para organizarte sin cambiar la URL.",
      },
      {
        type: "check",
        question: "Tienes `productos/nuevo/+page.svelte` y `productos/[slug]/+page.svelte`. Alguien visita `/productos/nuevo`. ¿Qué página responde?",
        options: [
          "`[slug]`, porque fue la primera carpeta que se creó en `productos/`.",
          "`nuevo`, porque un segmento fijo es más específico que un parámetro.",
          "Las dos a la vez, una debajo de la otra en el mismo layout.",
        ],
        answer: 1,
        explanation: "SvelteKit elige la ruta más específica. Un segmento escrito tal cual le gana a uno variable, y un parámetro le gana a un comodín `[...resto]`.",
      },
      {
        type: "p",
        text: "También puedes exigir una forma al parámetro con un matcher: `[id=entero]` solo coincide si la función de `src/params/entero.ts` devuelve verdadero. Si no coincide, SvelteKit prueba la siguiente ruta posible.",
      },
      { type: "h2", text: "Layouts: lo que comparten las páginas" },
      {
        type: "p",
        text: "El encabezado con el logo y el carrito aparece en todas las páginas. En lugar de repetirlo, lo pones en `+layout.svelte`. Un layout envuelve a todas las páginas de su carpeta y de las subcarpetas, y muestra la página actual con `{@render children()}`.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<!-- src/routes/+layout.svelte -->
<script lang="ts">
  import { page } from "$app/state";
  let { children } = $props();
</script>

<nav>
  <a href="/" aria-current={page.url.pathname === "/" ? "page" : undefined}>Inicio</a>
  <a href="/productos">Productos</a>
</nav>
{@render children()}`,
        caption: "`page` de `$app/state` tiene la URL y los parámetros actuales; aquí marca el enlace activo.",
      },
      {
        type: "diagram",
        caption: "Al visitar /productos/yerba-1kg, los layouts se anidan como capas alrededor de la página.",
        layout: "nested",
        root: {
          label: "routes/+layout.svelte", sub: "encabezado y pie",
          children: [
            {
              label: "productos/+layout.svelte", sub: "filtros laterales",
              children: [{ label: "[slug]/+page.svelte", sub: "ficha del producto", highlight: true }],
            },
          ],
        },
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: crear `productos.svelte` o `productos/index.svelte`. SvelteKit solo reconoce los archivos con `+`: `+page.svelte`, `+layout.svelte`, `+error.svelte`. Además, `+server.ts` sirve para responder con JSON, como una API.",
      },
      {
        type: "try",
        prompt: "Quieres páginas de categorías `/categoria/almacen` y `/categoria/bebidas`, cada una con paginación opcional: `/categoria/bebidas/3`. ¿Qué carpetas creas?",
        answer: "`src/routes/categoria/[nombre]/[[pagina=entero]]/+page.svelte`. `[nombre]` captura la categoría y `[[pagina=entero]]` es un número opcional, validado con un matcher en `src/params/entero.ts`. Sin número, `params.pagina` no existe y muestras la primera página.",
      },
      {
        type: "check",
        question: "Quieres que `/login` y `/registro` tengan un layout sin menú, distinto del resto del sitio, pero sin que la URL cambie. ¿Qué haces?",
        options: [
          "Las pones en una carpeta `(auth)` con su propio `+layout.svelte`; no cambia la URL.",
          "Las pones en una carpeta `auth`, aunque la URL pase a ser `/auth/login`.",
          "Escondes el menú con CSS en cada página, mirando la URL con `page.url`.",
        ],
        answer: 0,
        explanation: "Los grupos existen justamente para esto: organizar rutas y darles layouts distintos sin tocar las direcciones públicas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus páginas ya tienen dirección, pero todavía no tienen datos de verdad. En la próxima lección vas a traer el producto desde el servidor con una función `load` antes de mostrar la página.",
      },
    ],
    keyTakeaways: [
      "Cada carpeta de `src/routes` es un segmento de URL y `+page.svelte` es la página.",
      "`[param]`, `[[opcional]]`, `[...resto]` y `[param=matcher]` hacen URLs variables.",
      "Gana la ruta más específica: segmento fijo, luego parámetro, luego comodín.",
      "`+layout.svelte` envuelve a sus páginas hijas, y los grupos `(nombre)` organizan sin cambiar la URL.",
    ],
    practice: ["svelte-sveltekit-matching-de-rutas"],
  },
  {
    slug: "svelte-sveltekit-load",
    title: "Cargar datos con load",
    summary: "Trae los datos de una página con funciones `load`, elige entre `+page.ts` y `+page.server.ts`, y úsalos con la prop `data`.",
    skillId: "svelte",
    level: "intermedio",
    minutes: 8,
    module: "Apps con SvelteKit",
    objective: "traer datos para una página con `load`, elegir entre `+page.ts` y `+page.server.ts` y mostrarlos con la prop `data`.",
    blocks: [
      {
        type: "p",
        text: "La ficha `/productos/yerba-1kg` tiene que mostrar el producto real, que está en tu base de datos. Podrías pedirlo con un `$effect` después de que la página aparece, pero la persona vería primero una página vacía, y Google también. Lo ideal es tener los datos antes de dibujar.",
      },
      {
        type: "term",
        term: "Función load",
        definition: "una función que exportas junto a una página y que SvelteKit ejecuta antes de mostrarla para conseguir sus datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mozo que prepara la mesa antes de que llegues: cubiertos, pan y agua ya están. La página (la mesa) se muestra completa. `load` es ese mozo que trae todo antes de que la persona vea algo.",
      },
      { type: "h2", text: "load en el servidor" },
      {
        type: "code",
        lang: "ts",
        code: `// src/routes/productos/[slug]/+page.server.ts
import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { db } from "$lib/server/db";

export const load: PageServerLoad = async ({ params }) => {
  const producto = await db.producto.buscarPorSlug(params.slug);
  if (!producto) error(404, "Producto no encontrado");

  return { producto: { nombre: producto.nombre, precio: producto.precio } };
};`,
        caption: "`./$types` lo genera SvelteKit: `params.slug` ya viene tipado por el nombre de la carpeta.",
      },
      {
        type: "p",
        text: "El archivo `+page.server.ts` corre solo en el servidor, así que puede hablar con la base de datos y usar claves secretas. `params.slug` trae la parte variable de la URL. Lo que devuelves llega a la página. Si el producto no existe, `error(404, ...)` corta y muestra la página de error.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<!-- src/routes/productos/[slug]/+page.svelte -->
<script lang="ts">
  import type { PageProps } from "./$types";
  let { data }: PageProps = $props();
</script>

<svelte:head><title>{data.producto.nombre} | Mi tienda</title></svelte:head>

<h1>{data.producto.nombre}</h1>
<p>$ {data.producto.precio}</p>`,
        caption: "`<svelte:head>` pone el título de la pestaña y otros datos para buscadores, distintos en cada página.",
      },
      {
        type: "check",
        question: "Tu `load` devuelve `{ producto }`. ¿Cómo lo lees en `+page.svelte`?",
        options: [
          "Importando la función `load` en la página y llamándola al montar.",
          "Con la prop `data`: `let { data } = $props()` y luego `data.producto`.",
          "Con un `fetch` a `/productos/yerba-1kg` dentro de un `$effect`.",
        ],
        answer: 1,
        explanation: "SvelteKit ejecuta `load` por ti y entrega lo que devolvió en la prop `data`. La página nunca llama a `load` a mano.",
      },
      { type: "h2", text: "Servidor o universal" },
      {
        type: "term",
        term: "load universal",
        definition: "una función `load` en `+page.ts` (sin `.server`) que corre en el servidor en la primera visita y en el navegador cuando navegas dentro de la app.",
      },
      {
        type: "compare",
        caption: "Dónde poner tu load",
        columns: ["+page.server.ts", "+page.ts"],
        rows: [
          { label: "Dónde corre", values: ["Solo en el servidor", "Servidor y navegador"] },
          { label: "Base de datos y secretos", values: ["Sí", "No: su código llega al navegador"] },
          { label: "Ideal para", values: ["Datos privados o de tu base", "APIs públicas"] },
          { label: "Qué puede devolver", values: ["Datos serializables", "Cualquier cosa, incluso componentes"] },
        ],
      },
      {
        type: "term",
        term: "Serializable",
        definition: "un dato que se puede convertir en texto para viajar por la red y reconstruirse del otro lado, como números, textos, fechas u objetos simples.",
      },
      {
        type: "p",
        text: "Dentro de `load`, usa el `fetch` que recibes como argumento y no el global. En el servidor reenvía las cookies de la persona y puede llamar a tus propios endpoints sin salir a la red; además evita repetir el pedido cuando la página se activa en el navegador.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Todo lo que devuelve `load` termina dentro del HTML de la página, visible para quien lo mire. No devuelvas el registro entero de la base: elige los campos. Un `return { usuario }` puede filtrar el hash de la contraseña o datos internos.",
      },
      {
        type: "p",
        text: "SvelteKit vuelve a ejecutar `load` cuando cambia lo que lee: al pasar de `/productos/yerba` a `/productos/cafe`, cambia `params.slug` y se cargan los datos nuevos. Si cambias datos y quieres recargar, `invalidateAll()` de `$app/navigation` vuelve a ejecutar las funciones `load` de la página.",
      },
      {
        type: "try",
        prompt: "Tienes dos datos para la ficha: el producto, que sale de tu base de datos, y el clima de la ciudad de envío, que sale de una API pública sin clave. ¿Dónde cargas cada uno?",
        answer: "El producto en `+page.server.ts`, porque necesita la base de datos. El clima podría ir en `+page.ts` con el `fetch` de `load`, porque es público. Si una página tiene los dos archivos, lo que devuelve el de servidor le llega a `+page.ts` como `data`. Muchos equipos simplifican y ponen todo en el servidor.",
      },
      {
        type: "check",
        question: "Un compañero importa `$lib/server/db` en `+page.ts` para leer productos. ¿Qué pasa?",
        options: [
          "Funciona igual que en `+page.server.ts`, porque los dos archivos corren en el servidor.",
          "SvelteKit da error: `+page.ts` también corre en el navegador y no puede importar `$lib/server`.",
          "Funciona, pero un poco más lento, porque la consulta pasa primero por el navegador.",
        ],
        answer: 1,
        explanation: "SvelteKit protege la frontera: lo que está en `$lib/server` no puede terminar en el navegador. Mover la carga a `+page.server.ts` resuelve el error.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "¿Qué pasa si un dato tarda mucho, como las reseñas del producto? ¿O si el servidor falla? En la próxima lección vas a mostrar la página sin esperar lo lento y a manejar los errores con elegancia.",
      },
    ],
    keyTakeaways: [
      "`load` consigue los datos antes de mostrar la página; lo que devuelve llega en la prop `data`.",
      "`+page.server.ts` corre solo en el servidor: base de datos y secretos van ahí.",
      "`+page.ts` corre en servidor y navegador: solo para datos públicos.",
      "Devuelve solo los campos necesarios: todo lo que sale de `load` queda en el HTML.",
    ],
  },
];

export default lessons;
