import type { Lesson } from "../../types";

/** Svelte (formato guiado), lecciones 1–8: Primeros pasos y Datos que reaccionan. Plan: docs/curriculum/svelte.md */
const lessons: Lesson[] = [
  // ───────────────────────── Primeros pasos ─────────────────────────
  {
    slug: "svelte-que-es-svelte",
    title: "Qué es Svelte y por qué es un compilador",
    summary: "Qué problema resuelve Svelte, por qué se llama compilador y qué agrega SvelteKit, con un ejemplo de contador hecho a mano y con Svelte.",
    skillId: "svelte",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve Svelte, en qué se diferencia de actualizar la página a mano y qué agrega SvelteKit.",
    blocks: [
      {
        type: "p",
        text: "Imagina la página de un carrito de compras. Cada vez que alguien suma un producto tienen que cambiar el número del ícono, el subtotal, el costo de envío y el botón de pagar. Si lo haces con JavaScript a mano, tienes que acordarte de actualizar cada uno de esos lugares. Basta olvidar uno para que la pantalla muestre datos viejos.",
      },
      {
        type: "p",
        text: "Ese es el problema que resuelven los frameworks de interfaces: tú describes **qué** debe mostrarse según tus datos y la herramienta se ocupa de **cómo** y **cuándo** cambiar la pantalla.",
      },
      {
        type: "term",
        term: "DOM",
        definition: "la versión en memoria de la página que arma el navegador a partir del HTML. Cambiar el DOM es cambiar lo que la persona ve.",
      },
      { type: "h2", text: "El mismo contador, a mano y con Svelte" },
      {
        type: "p",
        text: "Mira un botón que cuenta clics. Arriba está la versión en JavaScript puro: buscas el elemento, escuchas el clic y cambias el texto tú. Abajo, la versión en Svelte: declaras el dato y lo usas entre llaves.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<!-- A mano: tú decides qué tocar del DOM -->
<!-- let n = 0; boton.onclick = () => { n++; boton.textContent = n; }; -->

<!-- Con Svelte: describes la pantalla según el dato -->
<script>
  let clics = $state(0);
</script>

<button onclick={() => clics++}>
  Clics: {clics}
</button>`,
        caption: "En Svelte no escribes la línea que actualiza el texto: el compilador la genera por ti.",
      },
      {
        type: "p",
        text: "La línea `let clics = $state(0)` crea un dato que Svelte vigila. `{clics}` muestra su valor en el botón, y `onclick` suma uno en cada clic. Cuando `clics` cambia, el texto del botón se actualiza solo. No hay ninguna línea que diga «cambia el texto».",
      },
      {
        type: "check",
        question: "En la página del carrito, agregas un producto y el subtotal se actualiza pero el ícono sigue mostrando el número anterior. ¿Qué problema de hacerlo a mano muestra este bug?",
        options: [
          "Que JavaScript es demasiado lento para actualizar dos lugares de la pantalla en el mismo clic.",
          "Que al actualizar la pantalla a mano tienes que recordar cada lugar que depende del dato.",
          "Que el navegador no permite cambiar dos elementos a la vez sin recargar la página.",
        ],
        answer: 1,
        explanation: "El navegador puede cambiar todo lo que quieras; el problema es humano. Con un framework declaras que el ícono depende del carrito y la actualización deja de depender de tu memoria.",
      },
      { type: "h2", text: "Por qué se dice que Svelte es un compilador" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como un traductor que trabaja antes del viaje. Otros frameworks viajan con un intérprete que traduce mientras hablas: ese intérprete ocupa lugar en la maleta. Svelte traduce tu texto en casa y te da la versión final ya escrita, así viajas más liviano.",
      },
      {
        type: "term",
        term: "Compilador",
        definition: "un programa que transforma tu código en otro código antes de que llegue al usuario. Svelte convierte cada archivo `.svelte` en JavaScript común.",
      },
      {
        type: "p",
        text: "Cuando construyes tu app, Svelte lee tus componentes y genera JavaScript que sabe exactamente qué parte de la página depende de cada dato. Por eso envía poco código al navegador y actualiza solo lo que cambió, sin repasar la página entera.",
      },
      {
        type: "term",
        term: "Runes",
        definition: "palabras especiales de Svelte 5 que empiezan con `$`, como `$state`. No son funciones comunes: le indican al compilador qué datos son reactivos.",
      },
      {
        type: "diagram",
        caption: "Tu código pasa por el compilador antes de llegar al navegador: lo que viaja es JavaScript común y liviano.",
        layout: "flow",
        nodes: [
          { label: "Componente .svelte", sub: "HTML, CSS y JS con runes" },
          { label: "Compilador de Svelte", sub: "al construir la app", highlight: true },
          { label: "JavaScript común", sub: "actualiza solo lo necesario" },
          { label: "Navegador", sub: "lo que ve el usuario" },
        ],
      },
      { type: "h2", text: "Svelte y SvelteKit" },
      {
        type: "p",
        text: "Svelte se ocupa de los componentes: botones, formularios, tarjetas. Una app real necesita más: varias páginas con su URL, datos que vienen de un servidor, formularios que se envían y una forma de publicarla. Eso lo agrega **SvelteKit**, el framework de aplicaciones construido sobre Svelte.",
      },
      {
        type: "compare",
        caption: "Qué pone cada uno",
        columns: ["Svelte", "SvelteKit"],
        rows: [
          { label: "Se ocupa de", values: ["Componentes y reactividad", "La app completa: páginas, datos, servidor"] },
          { label: "Ejemplo", values: ["Un botón que cuenta clics", "Una tienda con /productos y /carrito"] },
          { label: "¿Lo necesitas?", values: ["Siempre", "Para casi cualquier proyecto nuevo"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si buscas ayuda en internet, fíjate la fecha. Mucho material viejo es de Svelte 4, que no usaba runes: verás `let x = 0` reactivo, `export let` y `on:click`. Esta ruta usa Svelte 5. Al final verás cómo leer código antiguo.",
      },
      {
        type: "check",
        question: "Tu equipo quiere un sitio con página de inicio, listado de productos y formulario de contacto que guarde mensajes en el servidor. ¿Qué conviene usar?",
        options: [
          "Solo Svelte, porque SvelteKit está pensado para apps muy grandes con muchos equipos.",
          "SvelteKit, porque además de componentes necesitas varias páginas y código en el servidor.",
          "Ninguno: Svelte solo sirve para apps de una sola pantalla, sin formularios que guarden datos.",
        ],
        answer: 1,
        explanation: "Varias URLs y un formulario que guarda datos piden rutas y servidor, justo lo que agrega SvelteKit. Además, SvelteKit sirve igual para proyectos chicos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es Svelte y para qué está SvelteKit. En la próxima lección vas a crear tu primer proyecto en tu computadora y vas a ver qué hay en cada carpeta.",
      },
    ],
    keyTakeaways: [
      "Un framework de interfaces actualiza la pantalla cuando cambian tus datos, sin que lo hagas a mano.",
      "Svelte es un compilador: convierte tus componentes en JavaScript liviano antes de llegar al navegador.",
      "Las runes, como `$state`, le indican al compilador qué datos son reactivos.",
      "SvelteKit agrega páginas, carga de datos, servidor y despliegue: úsalo para proyectos nuevos.",
    ],
  },
  {
    slug: "svelte-tu-primer-proyecto",
    title: "Tu primer proyecto con sv",
    summary: "Crea un proyecto SvelteKit con la CLI oficial `sv`, levántalo en tu computadora y entiende para qué sirve cada carpeta importante.",
    skillId: "svelte",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "crear un proyecto SvelteKit con `npx sv create`, levantarlo en tu computadora y ubicar los archivos principales.",
    blocks: [
      {
        type: "p",
        text: "Quieres empezar a programar con Svelte. Podrías crear las carpetas a mano, configurar el compilador y armar un servidor de prueba, pero tardarías horas y seguro algo quedaría mal. Por suerte, el equipo de Svelte tiene una herramienta que lo hace por ti en un minuto.",
      },
      {
        type: "term",
        term: "CLI",
        definition: "un programa que usas escribiendo comandos en la terminal en lugar de hacer clic. La de Svelte se llama `sv`.",
      },
      { type: "h2", text: "Crear y levantar el proyecto" },
      {
        type: "p",
        text: "Necesitas tener Node.js instalado. Después, en una terminal, escribe estos comandos. El primero hace unas preguntas: qué plantilla quieres, si usarás TypeScript y qué herramientas sumar.",
      },
      {
        type: "code",
        lang: "bash",
        code: `npx sv create mi-tienda   # asistente: plantilla mínima, TypeScript, ESLint, Vitest...
cd mi-tienda
npm install               # descarga las dependencias
npm run dev -- --open     # levanta la app y abre el navegador`,
        caption: "Para empezar, elige la plantilla mínima y TypeScript. Puedes sumar integraciones después con `npx sv add`.",
      },
      {
        type: "term",
        term: "Servidor de desarrollo",
        definition: "un programa que corre tu app en tu computadora mientras la escribes y recarga la página en cuanto guardas un cambio.",
      },
      {
        type: "p",
        text: "`npm run dev` deja corriendo el servidor de desarrollo, normalmente en `http://localhost:5173`. Ahora abre el archivo de la página principal, cambia un texto y guarda: el navegador muestra el cambio al instante, sin que recargues nada.",
      },
      {
        type: "check",
        question: "Corriste `npm run dev`, cambiaste un título y guardaste, pero el navegador no cambia. Cerraste la terminal hace un rato. ¿Qué pasó?",
        options: [
          "Svelte necesita que compiles a mano con `npm run build` cada vez que guardas un archivo nuevo.",
          "Al cerrar la terminal se detuvo el servidor de desarrollo; vuelve a correr `npm run dev`.",
          "Los cambios en títulos solo se ven después de publicar la app en un servidor real.",
        ],
        answer: 1,
        explanation: "El servidor de desarrollo vive mientras la terminal que lo lanzó siga abierta. Si lo cierras, nadie compila ni sirve tu app.",
      },
      { type: "h2", text: "Qué hay en cada carpeta" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el proyecto como una casa recién entregada. `src/routes` son las habitaciones que la gente visita; `src/lib` es el depósito con tus herramientas; `static` es el patio donde dejas cosas tal cual, como el logo. El resto son las instalaciones: no las tocas todos los días, pero sostienen todo.",
      },
      {
        type: "diagram",
        caption: "Las carpetas que vas a usar todos los días están dentro de src. Lo resaltado es donde escribes páginas.",
        layout: "nested",
        root: {
          label: "mi-tienda/",
          children: [
            {
              label: "src/",
              children: [
                { label: "routes/", sub: "páginas: +page.svelte", highlight: true },
                { label: "lib/", sub: "componentes y lógica reutilizable" },
                { label: "app.html", sub: "plantilla HTML base" },
              ],
            },
            { label: "static/", sub: "archivos tal cual: logo, favicon" },
            { label: "svelte.config.js", sub: "configuración de SvelteKit" },
          ],
        },
      },
      {
        type: "p",
        text: "La página de inicio vive en `src/routes/+page.svelte`. El signo `+` marca los archivos especiales de SvelteKit; más adelante verás que cada carpeta dentro de `routes` es una URL. Lo que pongas en `src/lib` lo importas con el atajo `$lib`, por ejemplo `import Boton from \"$lib/Boton.svelte\"`.",
      },
      {
        type: "try",
        prompt: "Quieres agregar el logo de la tienda y un componente de tarjeta de producto que vas a usar en varias páginas. ¿En qué carpeta va cada uno?",
        answer: "El logo va en `static/`, porque es un archivo que se sirve tal cual (quedaría en `/logo.png`). La tarjeta va en `src/lib/`, por ejemplo `src/lib/TarjetaProducto.svelte`, porque es un componente reutilizable que importas con `$lib`.",
      },
      { type: "h2", text: "Tu red de seguridad: sv check" },
      {
        type: "p",
        text: "El compilador de Svelte avisa de errores mientras programas, y además tienes un revisor más completo. `npx sv check` recorre todos tus componentes y marca errores de tipos, usos incorrectos de runes y problemas de accesibilidad, como una imagen sin texto alternativo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: ignorar las advertencias amarillas del compilador porque «la página igual funciona». Muchas son de accesibilidad: por ejemplo, un `div` con `onclick` que no se puede usar con teclado. Trátalas como errores desde el primer día.",
      },
      {
        type: "check",
        question: "Un compañero subió un cambio y la app funciona en su navegador, pero `npx sv check` muestra un error de tipos en un componente. ¿Qué haces?",
        options: [
          "Nada: si funciona en el navegador, el chequeo está mal configurado y se puede ignorar.",
          "Revisas el error: `sv check` detecta problemas que quizá todavía no viste en pantalla.",
          "Borras TypeScript del proyecto, así el chequeo deja de marcar errores de tipos.",
        ],
        answer: 1,
        explanation: "Que una pantalla funcione en un caso no significa que esté bien en todos. El chequeo de tipos encuentra errores antes de que les pasen a tus usuarios.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tienes el proyecto andando. En la próxima lección vas a mirar de cerca un archivo `.svelte`: sus tres partes, cómo se muestran datos y por qué sus estilos no se mezclan con los del resto de la página.",
      },
    ],
    keyTakeaways: [
      "`npx sv create` arma un proyecto SvelteKit listo, y `npm run dev` lo levanta con recarga instantánea.",
      "Las páginas viven en `src/routes`; los componentes reutilizables, en `src/lib`, y se importan con `$lib`.",
      "`static/` guarda archivos que se sirven tal cual, como el logo.",
      "`npx sv check` revisa tipos, runes y accesibilidad: úsalo seguido.",
    ],
  },
  {
    slug: "svelte-anatomia-de-un-componente",
    title: "Anatomía de un componente .svelte",
    summary: "Las tres partes de un archivo .svelte, cómo mostrar datos con llaves, atributos dinámicos, estilos acotados y cómo usar un componente dentro de otro.",
    skillId: "svelte",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "escribir un componente con script, marcado con llaves, atributos dinámicos y estilos acotados, y usarlo dentro de otro.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda muestra decenas de productos, y cada uno tiene la misma tarjeta: foto, nombre y precio. Copiar ese HTML cuarenta veces sería un desastre: si mañana cambias el diseño, tendrías que editar cuarenta lugares. Lo que quieres es escribir la tarjeta una vez y reutilizarla.",
      },
      {
        type: "term",
        term: "Componente",
        definition: "una pieza de interfaz con su propio HTML, lógica y estilos, que puedes usar muchas veces como si fuera una etiqueta nueva.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un componente es como un sello. Lo diseñas una vez y lo estampas donde haga falta. Si cambias el sello, todas las estampas nuevas salen con el diseño nuevo.",
      },
      { type: "h2", text: "Las tres partes de un archivo .svelte" },
      {
        type: "p",
        text: "Un componente es un archivo `.svelte` con hasta tres partes: un bloque `<script>` con la lógica, el marcado HTML, y un bloque `<style>` con el CSS. Ninguna es obligatoria.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<!-- src/lib/TarjetaProducto.svelte -->
<script lang="ts">
  let nombre = "Yerba mate 1 kg";
  let precio = 4200;
</script>

<article class="tarjeta">
  <img src="/yerba.jpg" alt={nombre} />
  <h3>{nombre.toUpperCase()}</h3>
  <p>$ {precio.toLocaleString("es-AR")}</p>
</article>

<style>.tarjeta { border: 1px solid #ddd; padding: 1rem; }</style>`,
        caption: "Cualquier expresión de JavaScript entre llaves se evalúa y se muestra.",
      },
      {
        type: "p",
        text: "`lang=\"ts\"` activa TypeScript. Las llaves `{ }` sirven en el texto y en los atributos: `alt={nombre}` pone el valor de la variable en el atributo. Si el atributo y la variable se llaman igual, puedes abreviar: `<img {src} />` equivale a `<img src={src} />`.",
      },
      {
        type: "check",
        question: "Escribes `<img src=\"foto\" />` en lugar de `<img src={foto} />`. ¿Qué pasa?",
        options: [
          "Lo mismo: Svelte detecta que `foto` es una variable y pone su valor dentro del atributo.",
          "El navegador busca un archivo llamado literalmente «foto»: sin llaves es texto fijo.",
          "El compilador da error, porque en Svelte el atributo `src` siempre necesita llaves.",
        ],
        answer: 1,
        explanation: "Sin llaves, el valor es texto literal, como en HTML común. Las llaves son las que le dicen a Svelte «evalúa esto como JavaScript».",
      },
      { type: "h2", text: "Estilos que no se escapan" },
      {
        type: "term",
        term: "Estilos acotados",
        definition: "CSS que afecta solo al componente donde lo escribiste, aunque otro componente use los mismos nombres de clase.",
      },
      {
        type: "p",
        text: "El CSS del bloque `<style>` queda encerrado en su componente. El compilador agrega una clase única a cada elemento, así tu regla `.tarjeta` no pisa otra `.tarjeta` de otra parte de la página. Si de verdad quieres un estilo global, envuelve el selector en `:global(...)`.",
      },
      {
        type: "p",
        text: "Para clases que dependen de un dato, Svelte acepta un objeto: `class={{ agotado: stock === 0 }}` agrega la clase `agotado` solo cuando la condición es verdadera. Y `style:color={color}` cambia una sola propiedad de estilo.",
      },
      {
        type: "compare",
        caption: "Formas de dar estilo según los datos",
        columns: ["Escribes", "Resultado"],
        rows: [
          { label: "Clase condicional", values: ["`class={{ agotado: stock === 0 }}`", "Agrega `agotado` si no hay stock"] },
          { label: "Directiva de clase", values: ["`class:agotado={stock === 0}`", "Lo mismo, forma más antigua"] },
          { label: "Estilo puntual", values: ["`style:color={color}`", "Cambia solo la propiedad `color`"] },
        ],
      },
      { type: "h2", text: "Usar un componente dentro de otro" },
      {
        type: "p",
        text: "Para usar la tarjeta en la página de inicio, la importas en el `<script>` y la escribes como una etiqueta con mayúscula inicial. La mayúscula es la forma de distinguir tus componentes de las etiquetas HTML.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<!-- src/routes/+page.svelte -->
<script lang="ts">
  import TarjetaProducto from "$lib/TarjetaProducto.svelte";
</script>

<h1>Ofertas</h1>
<TarjetaProducto />
<TarjetaProducto />`,
      },
      {
        type: "try",
        prompt: "Las dos tarjetas de arriba muestran el mismo producto. ¿Qué le falta al componente para poder mostrar productos distintos?",
        answer: "Le falta recibir los datos desde afuera. Hoy `nombre`, `precio` y la foto están fijos dentro del componente. En la lección de props vas a ver cómo el padre le pasa datos distintos a cada tarjeta, por ejemplo `<TarjetaProducto nombre=\"Café\" precio={3500} />`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir el componente en minúscula (`<tarjetaProducto />`). Svelte lo trata como una etiqueta HTML desconocida y no muestra nada útil. Los componentes siempre empiezan con mayúscula.",
      },
      {
        type: "check",
        question: "Dos componentes distintos tienen una regla `.titulo { color: red }` y `.titulo { color: blue }` en sus bloques `<style>`. ¿De qué color se ve cada título?",
        options: [
          "Los dos del mismo color: gana la regla del componente que se cargó último.",
          "Cada uno con su color, porque los estilos están acotados a su componente.",
          "Ninguno tiene color: Svelte ignora las clases que se repiten en dos componentes.",
        ],
        answer: 1,
        explanation: "El compilador hace que cada `.titulo` apunte solo a los elementos de su propio componente, así que no compiten entre sí.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Por ahora tus componentes muestran datos que no cambian. En la próxima lección vas a darles vida con `$state`: datos que cambian cuando la persona hace clic y una pantalla que se actualiza sola.",
      },
    ],
    keyTakeaways: [
      "Un componente `.svelte` tiene hasta tres partes: `<script>`, marcado y `<style>`.",
      "Las llaves evalúan JavaScript en el texto y en los atributos; `{src}` abrevia `src={src}`.",
      "Los estilos están acotados al componente; para estilos globales usa `:global(...)`.",
      "Para usar un componente lo importas y lo escribes como etiqueta con mayúscula.",
    ],
  },
  {
    slug: "svelte-state-y-eventos",
    title: "Estado con $state y eventos",
    summary: "Declara datos que cambian con `$state`, modifícalos desde eventos como `onclick` y entiende por qué la pantalla se actualiza sola.",
    skillId: "svelte",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "declarar estado con `$state`, cambiarlo desde un `onclick` y explicar por qué la pantalla se actualiza sola.",
    blocks: [
      {
        type: "p",
        text: "En la tarjeta de producto quieres un selector de cantidad: un botón «−», un número y un botón «+». Si declaras `let cantidad = 1` y le sumas uno en cada clic, la variable cambia, pero la pantalla sigue mostrando 1. A Svelte le falta saber que ese dato debe vigilarse.",
      },
      {
        type: "term",
        term: "Estado",
        definition: "los datos de un componente que pueden cambiar mientras la persona lo usa, como una cantidad, un texto escrito o si un menú está abierto.",
      },
      {
        type: "term",
        term: "Reactividad",
        definition: "la capacidad de que la pantalla se actualice sola cuando cambia un dato del que depende.",
      },
      { type: "h2", text: "$state: un dato que Svelte vigila" },
      {
        type: "code",
        lang: "svelte",
        code: `<script lang="ts">
  let cantidad = $state(1);

  function restar() {
    if (cantidad > 1) cantidad--;
  }
</script>

<button onclick={restar} aria-label="Quitar uno">−</button>
<span>{cantidad}</span>
<button onclick={() => cantidad++} aria-label="Agregar uno">+</button>`,
        caption: "`cantidad` se lee y se escribe como cualquier variable; la diferencia es que Svelte avisa a la pantalla.",
      },
      {
        type: "p",
        text: "`$state(1)` crea un dato reactivo que empieza en 1. Lo usas como una variable normal: `cantidad--` o `cantidad++`. Cada vez que cambia, Svelte actualiza solo el `<span>` que lo muestra. El resto de la tarjeta no se toca.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un tablero de aeropuerto. Cuando un vuelo se demora, solo cambia la fila de ese vuelo, no el tablero entero. `$state` es avisarle al tablero qué datos debe mirar; el compilador sabe qué fila depende de cada dato.",
      },
      {
        type: "check",
        question: "Tienes `let abierto = false` (sin `$state`) y un botón que hace `abierto = !abierto` para mostrar un menú. El menú nunca aparece. ¿Por qué?",
        options: [
          "Porque los booleanos no pueden cambiar en Svelte una vez que el componente se dibujó.",
          "Porque sin `$state` Svelte no vigila la variable y no sabe que debe actualizar la pantalla.",
          "Porque `!abierto` no es JavaScript válido dentro de un manejador de un componente.",
        ],
        answer: 1,
        explanation: "La variable sí cambia, pero nadie se entera. `let abierto = $state(false)` es lo que conecta el dato con la pantalla.",
      },
      { type: "h2", text: "Eventos: responder a lo que hace la persona" },
      {
        type: "term",
        term: "Evento",
        definition: "algo que pasa en la página y a lo que puedes responder: un clic, una tecla, un cambio en un campo, el envío de un formulario.",
      },
      {
        type: "p",
        text: "En Svelte 5 los eventos son atributos comunes, en minúscula como en HTML: `onclick`, `oninput`, `onkeydown`, `onsubmit`. Les pasas una función. Puede ser una función con nombre, como `restar`, o una flecha corta escrita ahí mismo, como `() => cantidad++`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir `onclick={restar()}` con paréntesis. Así llamas a la función en el momento de dibujar el botón, no al hacer clic. Pasa la función sin llamarla: `onclick={restar}`, o envuélvela: `onclick={() => restar()}`.",
      },
      { type: "h2", text: "Objetos y listas también reaccionan" },
      {
        type: "p",
        text: "Si el estado es un objeto o un array, Svelte vigila también lo que hay adentro. Puedes hacer `carrito.items.push(producto)` o `usuario.nombre = \"Ana\"` y la pantalla se entera. No necesitas copiar el array entero para que funcione.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<script lang="ts">
  let carrito = $state({ items: [] as string[] });
</script>

<button onclick={() => carrito.items.push("Café")}>Agregar café</button>
<p>Tienes {carrito.items.length} productos</p>`,
      },
      {
        type: "try",
        prompt: "Escribe mentalmente un componente con un campo de texto y un saludo: cada vez que la persona escribe, el saludo dice «Hola, <lo escrito>». Pista: el evento `oninput` te da el campo en `e.currentTarget`.",
        answer: "Una solución: `let nombre = $state(\"\")`, luego `<input oninput={(e) => (nombre = e.currentTarget.value)} />` y `<p>Hola, {nombre}</p>`. En unas lecciones verás `bind:value`, que hace esto mismo en una sola palabra.",
      },
      {
        type: "check",
        question: "Un contador en la tarjeta 1 y otro en la tarjeta 2 usan el mismo componente con `let cantidad = $state(1)`. Haces clic en «+» de la tarjeta 1. ¿Qué pasa con la tarjeta 2?",
        options: [
          "También sube, porque las dos tarjetas usan el mismo componente y comparten su estado.",
          "No cambia: cada vez que usas el componente se crea su propio estado.",
          "Se reinicia a cero, porque el clic vuelve a crear todas las instancias.",
        ],
        answer: 1,
        explanation: "Cada uso de un componente es una instancia con su propio estado, como dos estampas del mismo sello que luego pintas distinto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes datos que cambian. Ahora vas a usar esos datos para decidir qué se muestra: un mensaje solo si el carrito está vacío, y una lista con un elemento por producto.",
      },
    ],
    keyTakeaways: [
      "`$state(valorInicial)` crea un dato reactivo: al cambiarlo, la pantalla se actualiza sola.",
      "Los eventos son atributos en minúscula, como `onclick`, que reciben una función.",
      "Pasa la función sin llamarla: `onclick={restar}`, no `onclick={restar()}`.",
      "Con objetos y arrays en `$state`, mutar adentro (`push`, asignar una propiedad) también actualiza la pantalla.",
    ],
  },
  {
    slug: "svelte-if-y-each",
    title: "Mostrar, ocultar y repetir: {#if} y {#each}",
    summary: "Muestra contenido según condiciones con `{#if}` y renderiza listas con `{#each}`, usando una clave estable para que nada se mezcle.",
    skillId: "svelte",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "mostrar contenido según una condición y renderizar listas con una clave correcta.",
    blocks: [
      {
        type: "p",
        text: "El carrito tiene dos caras. Si está vacío, quieres un mensaje que invite a comprar. Si tiene productos, quieres una fila por cada uno. HTML no tiene «si» ni «para cada», así que Svelte agrega unos pocos bloques especiales a la plantilla.",
      },
      {
        type: "term",
        term: "Bloque de plantilla",
        definition: "una instrucción de Svelte que se escribe entre llaves con `#` para abrir y `/` para cerrar, como `{#if}...{/if}`, y controla qué partes del HTML se muestran.",
      },
      { type: "h2", text: "{#if}: mostrar según una condición" },
      {
        type: "code",
        lang: "svelte",
        code: `{#if items.length === 0}
  <p>Tu carrito está vacío. <a href="/ofertas">Mira las ofertas</a></p>
{:else if items.length > 10}
  <p>¡Uf! Llevas muchos productos.</p>
{:else}
  <p>Llevas {items.length} productos.</p>
{/if}`,
        caption: "`{:else if}` y `{:else}` son opcionales. Las condiciones son JavaScript común.",
      },
      {
        type: "p",
        text: "Cuando la condición deja de cumplirse, Svelte **quita** ese HTML de la página, y cuando vuelve a cumplirse, lo crea de nuevo. Eso tiene una consecuencia: si dentro había un campo con texto escrito, ese texto se pierde al ocultarse.",
      },
      {
        type: "check",
        question: "Tienes pestañas hechas con `{#if pestaña === \"envio\"}`. La persona escribe su dirección, cambia a otra pestaña y vuelve. El campo aparece vacío. ¿Por qué?",
        options: [
          "Porque Svelte borra el estado de toda la página cada vez que cambias de pestaña.",
          "Porque `{#if}` quitó el campo de la página al ocultarlo y lo creó de nuevo al volver.",
          "Porque los campos de texto nunca guardan lo escrito cuando están dentro de un `{#if}`.",
        ],
        answer: 1,
        explanation: "`{#if}` destruye lo que oculta. Si quieres conservar lo escrito, guarda el dato en un estado del padre o oculta el campo con CSS en lugar de quitarlo.",
      },
      { type: "h2", text: "{#each}: una fila por elemento" },
      {
        type: "code",
        lang: "svelte",
        code: `<ul>
  {#each items as item, i (item.id)}
    <li>{i + 1}. {item.nombre}: $ {item.precio}</li>
  {:else}
    <li>No hay productos.</li>
  {/each}
</ul>`,
        caption: "`item` es cada elemento, `i` su posición y `(item.id)` la clave. `{:else}` se muestra si la lista está vacía.",
      },
      {
        type: "term",
        term: "Clave",
        definition: "un valor único y estable de cada elemento, como su id, que Svelte usa para reconocerlo aunque la lista cambie de orden.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un guardarropa. Si los abrigos se identifican por el número de percha, cuando alguien retira uno los demás quedan corridos y se entregan mal. Si cada abrigo tiene su ticket con nombre, siempre llega a su dueño. La clave es ese ticket.",
      },
      {
        type: "p",
        text: "Sin clave, Svelte reutiliza las filas por posición. Si borras el primer producto, la primera fila pasa a mostrar el segundo, y así. Mientras la fila sea solo texto no se nota. Pero si una fila tiene estado propio, como un campo con foco o una animación, ese estado queda pegado a la posición y salta al producto equivocado.",
      },
      {
        type: "diagram",
        caption: "Con clave, al borrar «Café» Svelte quita exactamente su fila; las demás no se tocan.",
        layout: "flow",
        nodes: [
          { label: "Lista: Café, Té, Mate" },
          { label: "Borras «Café»" },
          { label: "Svelte busca la clave", sub: "id de Café", highlight: true },
          { label: "Quita solo esa fila", sub: "Té y Mate quedan intactos" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar la posición como clave, `(i)`. Es lo mismo que no tener clave, porque la posición cambia cuando borras o reordenas. Usa siempre un id que viaje con el elemento.",
      },
      {
        type: "try",
        prompt: "Tienes una lista de tareas con `{#each tareas as tarea}` y cada fila tiene una casilla para marcarla. Marcas la segunda tarea y borras la primera: ahora aparece marcada otra. ¿Cómo lo arreglas?",
        answer: "Agrega una clave estable: `{#each tareas as tarea (tarea.id)}`. Así Svelte sabe qué fila corresponde a cada tarea y al borrar la primera quita su fila, en lugar de correr el contenido de las demás.",
      },
      {
        type: "check",
        question: "Tu lista de productos viene de una API y cada uno tiene `sku`, un código único. ¿Qué clave usas?",
        options: [
          "`(i)`, la posición en la lista, porque siempre es única y no hace falta otro dato.",
          "`(producto.sku)`, porque es único y no cambia aunque la lista se reordene.",
          "`(producto.precio)`, porque todos los productos tienen precio.",
        ],
        answer: 1,
        explanation: "Una buena clave es única y estable. Dos productos pueden costar lo mismo, y la posición cambia al ordenar. El `sku` cumple las dos condiciones.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes mostrar y repetir. Pero tu carrito necesita números que dependen de otros, como el subtotal o la cantidad total. En la próxima lección vas a calcularlos con `$derived` sin copiar datos a mano.",
      },
    ],
    keyTakeaways: [
      "`{#if}`, `{:else if}` y `{:else}` muestran HTML según condiciones; lo oculto se destruye.",
      "`{#each lista as item, i (clave)}` repite HTML por elemento; `{:else}` cubre la lista vacía.",
      "La clave debe ser única y estable, como un id; nunca la posición.",
      "Sin clave, el estado de cada fila puede saltar al elemento equivocado al borrar o reordenar.",
    ],
  },

  // ───────────────────────── Datos que reaccionan ─────────────────────────
  {
    slug: "svelte-derived",
    title: "Valores calculados con $derived",
    summary: "Calcula subtotales, filtros y contadores a partir del estado con `$derived` y `$derived.by`, en lugar de copiarlos y sincronizarlos a mano.",
    skillId: "svelte",
    level: "principiante",
    minutes: 7,
    module: "Datos que reaccionan",
    objective: "calcular datos a partir del estado con `$derived` y `$derived.by` en lugar de copiarlos a mano.",
    blocks: [
      {
        type: "p",
        text: "Tu carrito guarda los productos en un `$state`. Ahora necesitas mostrar el subtotal. Una idea es crear otro `$state` llamado `subtotal` y actualizarlo cada vez que agregas o quitas algo. Funciona hasta el día en que alguien cambia una cantidad desde otro lugar y se olvida de recalcular.",
      },
      {
        type: "term",
        term: "Valor derivado",
        definition: "un dato que no guardas por separado porque siempre se puede calcular a partir de otros, como el subtotal a partir de los productos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una planilla de cálculo. No escribes el total a mano: pones una fórmula `=SUMA(B2:B10)` y se recalcula sola cuando cambia una celda. `$derived` es esa fórmula.",
      },
      { type: "h2", text: "$derived: la fórmula del componente" },
      {
        type: "code",
        lang: "svelte",
        code: `<script lang="ts">
  let items = $state([
    { nombre: "Café", precio: 3500, cantidad: 2 },
    { nombre: "Té", precio: 1800, cantidad: 1 },
  ]);

  let unidades = $derived(items.reduce((n, i) => n + i.cantidad, 0));
  let subtotal = $derived(items.reduce((s, i) => s + i.precio * i.cantidad, 0));
</script>

<p>{unidades} unidades · $ {subtotal}</p>`,
        caption: "Si cambia la cantidad de un producto, `unidades` y `subtotal` se recalculan solos.",
      },
      {
        type: "p",
        text: "`$derived(expresión)` declara un valor que depende de otros. Svelte mira qué estado lees dentro de la expresión, en este caso `items`, y vuelve a calcular cuando eso cambia. Además es perezoso: solo recalcula cuando alguien necesita leer el valor.",
      },
      {
        type: "check",
        question: "Tienes `let precio = $state(100)` y `let conIva = $derived(precio * 1.21)`. Haces `precio = 200`. ¿Cuánto vale `conIva`?",
        options: [
          "121, porque `$derived` se calculó una sola vez al empezar.",
          "242, porque `conIva` depende de `precio` y se recalcula.",
          "Da error: no se puede cambiar un valor del que depende un `$derived`.",
        ],
        answer: 1,
        explanation: "Esa es la idea: el valor derivado sigue a sus dependencias. Nunca queda desactualizado.",
      },
      { type: "h2", text: "Cálculos de varias líneas: $derived.by" },
      {
        type: "p",
        text: "Cuando el cálculo no entra en una expresión, por ejemplo porque tiene condiciones, usa `$derived.by` con una función. La regla es la misma: la función solo calcula y devuelve un valor.",
      },
      {
        type: "code",
        lang: "ts",
        code: `let cupon = $state<{ tipo: "porcentaje" | "fijo"; valor: number } | null>(null);

let descuento = $derived.by(() => {
  if (!cupon) return 0;
  const d = cupon.tipo === "porcentaje" ? (subtotal * cupon.valor) / 100 : cupon.valor;
  return Math.min(Math.max(d, 0), subtotal); // nunca negativo ni mayor al subtotal
});`,
      },
      {
        type: "term",
        term: "Función pura",
        definition: "una función que, con los mismos datos de entrada, siempre devuelve el mismo resultado y no cambia nada afuera de ella.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dentro de un `$derived` no cambies estado, no hagas pedidos a una API ni escribas en `localStorage`. Solo calcula. Si necesitas hacer algo cuando un dato cambia, eso es un efecto, y lo verás en la próxima lección.",
      },
      {
        type: "try",
        prompt: "Tienes `let productos = $state([...])` y `let busqueda = $state(\"\")`. Escribe el valor derivado que tenga solo los productos cuyo nombre incluye lo buscado, sin importar mayúsculas.",
        answer: "`let visibles = $derived(productos.filter((p) => p.nombre.toLowerCase().includes(busqueda.toLowerCase())))`. Se recalcula cuando cambian `productos` o `busqueda`, y en la plantilla usas `{#each visibles as p (p.id)}`.",
      },
      {
        type: "p",
        text: "Para ver cómo cambian tus valores mientras programas, `$inspect(subtotal)` los muestra en la consola del navegador cada vez que cambian. Solo funciona en desarrollo, así que no ensucia la versión publicada.",
      },
      {
        type: "check",
        question: "Un compañero guardó `total` en un `$state` y lo actualiza en tres funciones distintas: agregar, quitar y cambiar cantidad. ¿Qué le sugieres?",
        options: [
          "Que agregue una cuarta actualización por si acaso, en el botón de vaciar el carrito.",
          "Que lo convierta en `$derived` a partir de los productos, así no hay que actualizarlo.",
          "Que guarde el total en `localStorage` para no perderlo al recargar ni al cambiar de página.",
        ],
        answer: 1,
        explanation: "Si un dato se puede calcular, guardarlo aparte crea dos fuentes de verdad que pueden diferir. Con `$derived` hay una sola: los productos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "`$derived` cubre todo lo que se calcula. Pero a veces un cambio tiene que provocar algo fuera de Svelte, como guardar en el navegador o conectarse a un chat. Para eso está `$effect`, la herramienta más poderosa y más mal usada de Svelte.",
      },
    ],
    keyTakeaways: [
      "Si un dato se puede calcular a partir de otros, es un `$derived`, no otro `$state`.",
      "`$derived(expresión)` se recalcula solo cuando cambia lo que lee.",
      "`$derived.by(() => ...)` sirve para cálculos de varias líneas.",
      "Un valor derivado solo calcula: nada de cambiar estado ni llamar APIs dentro.",
    ],
    practice: ["svelte-resumen-carrito-derivado"],
  },
  {
    slug: "svelte-effect",
    title: "Efectos con $effect y cuándo no usarlos",
    summary: "Sincroniza un componente con algo externo, como un chat o el almacenamiento del navegador, usando `$effect` con limpieza, y evita los antipatrones.",
    skillId: "svelte",
    level: "intermedio",
    minutes: 8,
    module: "Datos que reaccionan",
    objective: "sincronizar un componente con algo externo usando `$effect` con limpieza, y reconocer cuándo no hace falta un efecto.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda tiene un chat de soporte. Cuando la persona elige un tema, como «envíos» o «pagos», el componente tiene que conectarse a la sala correcta del servidor de chat. Y si cambia de tema, debe cerrar la conexión vieja antes de abrir la nueva. Esto ya no es un cálculo: es hablar con algo que está fuera de Svelte.",
      },
      {
        type: "term",
        term: "Efecto",
        definition: "código que se ejecuta como consecuencia de un cambio de estado para mantener sincronizado algo externo: una conexión, el almacenamiento del navegador, una librería de mapas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el termostato de un aire acondicionado. Tú cambias la temperatura deseada (el estado) y el termostato se encarga de prender o apagar la máquina (el sistema externo). El termostato no calcula nada para la pantalla: sincroniza el mundo real con tu decisión.",
      },
      { type: "h2", text: "Cómo funciona $effect" },
      {
        type: "code",
        lang: "svelte",
        code: `<script lang="ts">
  let tema = $state("envios");
  let mensajes = $state<string[]>([]);

  $effect(() => {
    const ws = new WebSocket(\`wss://chat.ejemplo.com/salas/\${tema}\`);
    ws.onmessage = (e) => mensajes.push(String(e.data));

    return () => ws.close(); // limpieza: antes de reconectar y al cerrar el componente
  });
</script>`,
        caption: "El efecto lee `tema`, así que se vuelve a ejecutar cuando `tema` cambia.",
      },
      {
        type: "p",
        text: "`new WebSocket(...)` abre una conexión que queda abierta con el servidor de chat para recibir mensajes. `$effect` corre después de que el componente aparece en la pantalla. Svelte anota qué estado leíste adentro, en este caso `tema`, y vuelve a ejecutarlo cuando cambia. No tienes que listar las dependencias a mano.",
      },
      {
        type: "term",
        term: "Limpieza",
        definition: "la función que devuelve un efecto para deshacer lo que hizo: cerrar una conexión, cancelar un temporizador o dejar de escuchar un evento.",
      },
      {
        type: "p",
        text: "La función que devuelves es la limpieza. Svelte la llama antes de volver a ejecutar el efecto y cuando el componente desaparece. Sin ella, cada cambio de tema dejaría una conexión vieja abierta, recibiendo mensajes que ya nadie mira.",
      },
      {
        type: "diagram",
        caption: "Cada cambio de tema limpia lo anterior antes de volver a conectar.",
        layout: "flow",
        nodes: [
          { label: "Aparece el componente" },
          { label: "Efecto: conecta a «envíos»" },
          { label: "Cambia el tema a «pagos»" },
          { label: "Limpieza: cierra «envíos»", highlight: true },
          { label: "Efecto: conecta a «pagos»" },
        ],
      },
      {
        type: "check",
        question: "Un efecto inicia un `setInterval` que cada segundo consulta si hay stock, pero no devuelve ninguna función. La persona entra y sale de la página cinco veces. ¿Qué pasa?",
        options: [
          "Nada: Svelte cancela por su cuenta los intervalos que se crearon dentro de un `$effect`.",
          "Quedan cinco intervalos corriendo a la vez, consultando sin que nadie mire la página.",
          "El intervalo se detiene solo al cambiar de página, porque el navegador lo limpia.",
        ],
        answer: 1,
        explanation: "Svelte no sabe qué hiciste dentro del efecto. Sin `return () => clearInterval(id)`, cada visita deja un intervalo vivo: una fuga de memoria y pedidos de más al servidor.",
      },
      { type: "h2", text: "Cuándo NO usar un efecto" },
      {
        type: "p",
        text: "La pregunta que tienes que hacerte ante cada `$effect` es: «¿qué sistema externo estoy sincronizando?». Si la respuesta es «otra variable de Svelte», casi seguro no lo necesitas.",
      },
      {
        type: "compare",
        caption: "Qué usar en cada caso",
        columns: ["Necesitas…", "Usa"],
        rows: [
          { label: "Calcular un dato a partir de otros", values: ["Mostrar el total del carrito", "`$derived`"] },
          { label: "Responder a una acción", values: ["Guardar al hacer clic en «Enviar»", "El manejador `onclick` u `onsubmit`"] },
          { label: "Sincronizar algo externo", values: ["Guardar preferencias en `localStorage`", "`$effect` con limpieza si hace falta"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: `$effect(() => { total = precio * cantidad; })`. Funciona a medias, hace trabajo extra y puede formar ciclos. Si el efecto escribe en el mismo estado que lee, Svelte corta el bucle con el error `effect_update_depth_exceeded`. La solución casi siempre es un `$derived`.",
      },
      {
        type: "p",
        text: "Tres detalles útiles. Los efectos no corren en el servidor, así que adentro puedes usar `window` o `localStorage` sin miedo. Solo cuentan como dependencias las lecturas que ocurren antes de cualquier `await`. Y si quieres leer un dato sin que sea dependencia, envuélvelo en `untrack(() => dato)`, que se importa de `svelte`.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<script lang="ts">
  import { onMount } from "svelte";
  onMount(() => console.log("apareció una sola vez")); // no depende de nada
</script>

<!-- Escuchar la ventana sin limpiar a mano -->
<svelte:window onkeydown={(e) => e.key === "Escape" && cerrarChat()} />

<!-- Lógica atada a un elemento: {@attach} -->
<input {@attach (el) => el.focus()} />`,
        caption: "`onMount` corre una sola vez; `<svelte:window>` y `{@attach}` se limpian solos.",
      },
      {
        type: "try",
        prompt: "Quieres que el tema elegido (claro u oscuro) sobreviva a recargar la página. Tienes `let modo = $state(\"claro\")`. ¿Cómo lo guardarías y por qué es un caso válido para `$effect`?",
        answer: "`$effect(() => { localStorage.setItem(\"modo\", modo); })`. Es válido porque `localStorage` es un sistema externo a Svelte: el efecto lo mantiene al día cada vez que cambia `modo`. Al iniciar, puedes leer el valor guardado dentro de `onMount`.",
      },
      {
        type: "check",
        question: "Al enviar un formulario, un compañero cambia `enviado = true` y tiene un `$effect` que, cuando `enviado` es verdadero, llama a la API. ¿Qué le recomiendas?",
        options: [
          "Que agregue `untrack` dentro del efecto para que la llamada a la API no se repita.",
          "Que llame a la API directamente en `onsubmit`, porque responde a una acción de la persona.",
          "Que lo cambie por un `$derived` que llame a la API cada vez que `enviado` pase a ser verdadero.",
        ],
        answer: 1,
        explanation: "Una acción concreta del usuario se responde en su manejador. Un efecto que vigila una bandera es más difícil de seguir y puede dispararse de más. Y un `$derived` nunca debe llamar APIs.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya dominas las tres runes de reactividad: `$state`, `$derived` y `$effect`. Antes de pasar a cómo se comunican los componentes, vas a ver una de las partes más vistosas de Svelte: animar lo que aparece y desaparece.",
      },
    ],
    keyTakeaways: [
      "`$effect` sincroniza tu componente con algo externo y se repite cuando cambia lo que lee.",
      "Devuelve una función de limpieza para cerrar conexiones, temporizadores y escuchas de eventos.",
      "Si el efecto solo actualiza otra variable, usa `$derived`; si responde a una acción, usa el manejador.",
      "Los efectos no corren en el servidor: adentro es seguro usar `window` y `localStorage`.",
    ],
  },
  {
    slug: "svelte-transiciones-y-animaciones",
    title: "Transiciones y animaciones",
    summary: "Anima lo que aparece, desaparece y se reordena con `transition:`, `in:`, `out:` y `animate:flip`, respetando a quien prefiere menos movimiento.",
    skillId: "svelte",
    level: "intermedio",
    minutes: 7,
    module: "Datos que reaccionan",
    objective: "animar la entrada, la salida y el reordenamiento de elementos respetando a quien prefiere menos movimiento.",
    blocks: [
      {
        type: "p",
        text: "Cuando alguien agrega un producto, aparece un aviso «Agregado al carrito». Si surge de golpe y desaparece de golpe, la persona apenas lo ve y no entiende qué pasó. Una animación corta ayuda a seguir el cambio con la vista. En otros frameworks necesitarías una librería; Svelte trae esto incorporado.",
      },
      {
        type: "term",
        term: "Transición",
        definition: "una animación que se reproduce cuando un elemento entra a la página o sale de ella, por ejemplo al mostrarse con `{#if}`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las puertas de un ascensor. Podrían aparecer y desaparecer de golpe, pero se deslizan para que entiendas qué está pasando. Una buena transición es eso: corta y con un propósito, no un espectáculo.",
      },
      { type: "h2", text: "Entrar y salir con transition:" },
      {
        type: "code",
        lang: "svelte",
        code: `<script lang="ts">
  import { fade, fly } from "svelte/transition";
  let visible = $state(false);
</script>

<button onclick={() => (visible = !visible)}>Agregar</button>

{#if visible}
  <p transition:fade={{ duration: 200 }}>Agregado al carrito</p>
{/if}

{#if visible}
  <div in:fly={{ y: -20 }} out:fade>Envío gratis desbloqueado</div>
{/if}`,
        caption: "`transition:` usa el mismo efecto al entrar y al salir; `in:` y `out:` permiten uno distinto para cada caso.",
      },
      {
        type: "p",
        text: "`transition:fade` hace que el párrafo aparezca y desaparezca con un fundido. Las opciones entre llaves dobles ajustan la duración en milisegundos. Svelte trae varias listas para usar en `svelte/transition`: `fade`, `fly`, `slide`, `scale` y otras.",
      },
      {
        type: "check",
        question: "Pones `transition:fade` en un párrafo que siempre está visible, sin ningún `{#if}` alrededor. ¿Cuándo se ve la animación?",
        options: [
          "Cada vez que cambia el texto del párrafo, porque `fade` se vuelve a reproducir con cada dato nuevo.",
          "Casi nunca: las transiciones se reproducen al entrar o salir del DOM, y ese párrafo no lo hace.",
          "Cada segundo, en bucle, mientras el párrafo siga visible en la pantalla.",
        ],
        answer: 1,
        explanation: "Una transición acompaña la llegada o la partida de un elemento. Si quieres repetirla cuando cambia un dato, envuelve el elemento en `{#key dato}`, que lo destruye y lo vuelve a crear.",
      },
      { type: "h2", text: "Listas que se reordenan: animate:flip" },
      {
        type: "p",
        text: "Si ordenas los productos por precio, las filas saltan de lugar de golpe. Con `animate:flip` cada fila se desliza hasta su nueva posición, y la persona ve qué se movió a dónde.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<script lang="ts">
  import { flip } from "svelte/animate";
  import { slide } from "svelte/transition";
  let { productos } = $props();
</script>

<ul>
  {#each productos as p (p.id)}
    <li animate:flip={{ duration: 250 }} transition:slide>{p.nombre}</li>
  {/each}
</ul>`,
        caption: "`animate:` necesita un `{#each}` con clave, y el elemento animado debe ser el hijo directo del bloque.",
      },
      {
        type: "term",
        term: "FLIP",
        definition: "una técnica de animación que mide dónde estaba un elemento y dónde quedó, y lo desliza entre las dos posiciones de forma eficiente.",
      },
      {
        type: "p",
        text: "Aquí vuelve a aparecer la clave de la lección de listas: sin ella, Svelte no sabe qué fila es cuál y no puede animar su viaje. `$props()` es la forma de recibir datos del padre; la verás a fondo en el próximo módulo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Algunas personas configuran su sistema para reducir el movimiento, porque las animaciones les causan mareo. Respeta esa preferencia: `prefersReducedMotion` de `svelte/motion` es reactivo, y puedes usar `duration: prefersReducedMotion.current ? 0 : 250`.",
      },
      {
        type: "term",
        term: "Tween",
        definition: "un valor numérico que, en lugar de saltar al número nuevo, pasa suavemente por los intermedios. Útil para barras de progreso y contadores.",
      },
      {
        type: "p",
        text: "Para animar números, `svelte/motion` ofrece `Tween` y `Spring`. Por ejemplo, `const progreso = new Tween(0)` y luego `progreso.target = 80` hace que `progreso.current` suba de a poco hasta 80. Úsalo en una barra de «te faltan $ 2000 para el envío gratis».",
      },
      {
        type: "try",
        prompt: "Tienes una lista de notificaciones que se pueden cerrar. Quieres que las nuevas entren deslizándose desde arriba y las cerradas se desvanezcan, y que el resto se acomode suave. ¿Qué directivas pondrías en cada `<li>`?",
        answer: "En un `{#each avisos as aviso (aviso.id)}`, el `<li>` lleva `in:fly={{ y: -20 }}`, `out:fade` y `animate:flip`. `fly` para la entrada, `fade` para la salida y `flip` para que los demás avisos se deslicen a su nuevo lugar.",
      },
      {
        type: "check",
        question: "Tu panel de administración tiene animaciones de un segundo en cada fila de una tabla de 500 filas y la gente se queja de que «está lento». ¿Qué haces primero?",
        options: [
          "Subes la duración para que se vean mejor y la gente entienda qué cambió.",
          "Acortas o quitas animaciones que no comunican nada; en listas grandes, menos es más.",
          "Pasas todas las animaciones a un `$effect`, que corre más rápido que una transición.",
        ],
        answer: 1,
        explanation: "Una animación que no ayuda a entender un cambio solo agrega espera. Reserva las transiciones para cambios puntuales y mantenlas cortas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta acá cada componente vivía aislado, con sus propios datos. En el próximo módulo vas a conectar componentes: el padre le pasa datos al hijo con props, y el hijo le avisa al padre cuando algo pasa.",
      },
    ],
    keyTakeaways: [
      "`transition:`, `in:` y `out:` animan elementos que entran o salen, por ejemplo con `{#if}`.",
      "`animate:flip` desliza filas a su nueva posición y necesita un `{#each}` con clave.",
      "`Tween` y `Spring` animan números, como barras de progreso.",
      "Respeta `prefersReducedMotion` y usa animaciones cortas que expliquen un cambio.",
    ],
  },
];

export default lessons;
