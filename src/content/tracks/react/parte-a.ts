import type { Lesson } from "../../types";

/** React (formato guiado): lecciones 1–8. Ver docs/curriculum/react.md */
const lessons: Lesson[] = [
  {
    slug: "react-que-es-react",
    title: "Qué es React y qué problema resuelve",
    summary: "Entiende por qué existe React con un ejemplo concreto: un carrito que aparece en tres lugares de la página y que hay que mantener al día.",
    skillId: "react",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve React y en qué se diferencia de actualizar la página a mano con JavaScript.",
    blocks: [
      {
        type: "p",
        text: "Imagina una tienda online. La cantidad de productos del carrito aparece en tres lugares: el ícono de arriba, el botón de pagar y el resumen lateral. Cada vez que alguien agrega un producto, los tres tienen que mostrar el mismo número. ¿Cómo te aseguras de no olvidarte ninguno?",
      },
      {
        type: "p",
        text: "Con JavaScript solo, tú buscas cada elemento de la página y le cambias el texto. Funciona con tres lugares. Con treinta, y con datos que cambian por clics, respuestas del servidor y temporizadores, siempre hay alguno que queda mostrando un valor viejo.",
      },
      {
        type: "term",
        term: "DOM",
        definition: "la versión de la página que el navegador tiene en memoria: un árbol con cada título, botón y texto. Cambiar el DOM es cambiar lo que se ve en pantalla.",
      },
      { type: "h2", text: "Dos formas de actualizar la pantalla" },
      {
        type: "code",
        lang: "js",
        code: `// Sin React: tú das cada orden, paso a paso
function agregarAlCarrito() {
  cantidad = cantidad + 1;
  document.querySelector("#icono-carrito").textContent = cantidad;
  document.querySelector("#boton-pagar").textContent = \`Pagar (\${cantidad})\`;
  // ¿y el resumen lateral? ¡Te olvidaste!
}`,
        caption: "La forma imperativa: cada cambio de dato obliga a tocar cada lugar a mano.",
      },
      {
        type: "p",
        text: "Este estilo se llama **imperativo**: le dices al navegador qué hacer en cada paso. React propone lo contrario. Tú describes cómo debe verse la pantalla para un valor dado, y cuando el valor cambia, React se encarga de actualizar todo lo que depende de él.",
      },
      {
        type: "code",
        lang: "jsx",
        code: `// Con React: describes qué se ve para cada cantidad
function IconoCarrito({ cantidad }) {
  return <span className="icono">🛒 {cantidad}</span>;
}`,
        caption: "La forma declarativa: una descripción que vale para cualquier cantidad.",
      },
      {
        type: "term",
        term: "Declarativo",
        definition: "un estilo en el que describes el resultado que quieres («el ícono muestra la cantidad») en lugar de los pasos para llegar a él («busca el ícono y cambia su texto»).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una hoja de cálculo. Escribes una vez la fórmula `=A1*2` y, cada vez que cambias A1, la celda se recalcula sola. No vas celda por celda actualizando resultados. Con React, cada parte de la pantalla es como una fórmula que depende de tus datos.",
      },
      {
        type: "check",
        question: "Tu app muestra el nombre del usuario en el menú, en el perfil y en los comentarios. El usuario cambia su nombre. Con React, ¿qué haces?",
        options: [
          "Buscas los tres elementos con `document.querySelector` y cambias su texto.",
          "Cambias el dato del nombre una vez; React actualiza los tres lugares que lo usan.",
          "Recargas la página completa para que se vea el nombre nuevo.",
        ],
        answer: 1,
        explanation: "Esa es la idea central de React: cambias el dato y la pantalla se ajusta sola. Buscar cada elemento es justamente el trabajo manual que React te ahorra, y recargar la página es lento y pierde lo que el usuario estaba haciendo.",
      },
      { type: "h2", text: "Cómo lo logra React" },
      {
        type: "p",
        text: "React organiza la pantalla en **componentes**: piezas como «ícono del carrito» o «tarjeta de producto», cada una escrita como una función. Cuando un dato cambia, React vuelve a ejecutar los componentes afectados, compara el resultado nuevo con el anterior y modifica en el DOM solo lo que cambió.",
      },
      {
        type: "diagram",
        caption: "Tú solo cambias el dato. Comparar y tocar el DOM es trabajo de React.",
        layout: "flow",
        nodes: [
          { label: "Cambia un dato", sub: "alguien agrega un producto" },
          { label: "React ejecuta tus componentes", sub: "calcula cómo debe verse", highlight: true },
          { label: "Compara con lo anterior", sub: "¿qué cambió?" },
          { label: "Actualiza el DOM", sub: "solo lo necesario" },
        ],
      },
      {
        type: "term",
        term: "Componente",
        definition: "una pieza reutilizable de la interfaz, escrita como una función de JavaScript que devuelve lo que se debe mostrar.",
      },
      {
        type: "try",
        prompt: "Abre una app que uses seguido, como una de delivery o de música. Señala tres piezas que se repiten en la pantalla. Esas piezas serían componentes en React.",
        answer: "En una app de delivery: la tarjeta de cada restaurante, el botón de «Agregar» de cada plato y el resumen del pedido. Cada tarjeta es el mismo componente con datos distintos: otro nombre, otra foto, otro precio.",
      },
      { type: "h2", text: "Qué es y qué no es React" },
      {
        type: "p",
        text: "React es una **biblioteca** para construir interfaces. No trae base de datos ni servidor, y por sí solo tampoco decide cómo navegar entre páginas. Para eso se combina con otras herramientas o se usa dentro de un framework, como Next.js, que suma esas piezas. Es la biblioteca de interfaces más usada de la web y la mantiene Meta con una gran comunidad.",
      },
      {
        type: "check",
        question: "En una entrevista te preguntan qué parte de una tienda online resuelve React. ¿Qué respondes?",
        options: [
          "La interfaz: lo que el usuario ve y con lo que interactúa.",
          "La base de datos donde se guardan los productos y sus precios.",
          "El servidor que cobra las compras con tarjeta.",
        ],
        answer: 0,
        explanation: "React se ocupa de la interfaz. Los productos viven en una base de datos y los cobros los hace un servidor; React muestra esos datos y reacciona a lo que hace el usuario.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué problema resuelve React. En la próxima lección vas a crear tu primer proyecto en tu computadora, ver qué archivos trae y entender qué hace cada uno.",
      },
    ],
    keyTakeaways: [
      "React es una biblioteca para construir interfaces que se actualizan solas cuando cambian los datos.",
      "En lugar de dar órdenes paso a paso al DOM, describes cómo se ve la pantalla para cada dato.",
      "La interfaz se arma con componentes: funciones que devuelven lo que hay que mostrar.",
      "React compara el resultado nuevo con el anterior y cambia en el DOM solo lo necesario.",
    ],
  },
  {
    slug: "react-tu-primer-proyecto",
    title: "Tu primer proyecto con Vite",
    summary: "Crea un proyecto React con Vite, recorre sus archivos principales y aprende cuándo conviene empezar con un framework como Next.js.",
    skillId: "react",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "crear un proyecto React con Vite, recorrer sus archivos y decidir cuándo conviene un framework.",
    blocks: [
      {
        type: "p",
        text: "Quieres escribir tu primer componente, pero hay un detalle: el navegador no entiende el código de React tal como lo escribes. Ese código mezcla JavaScript con etiquetas parecidas a HTML, y muchas veces con TypeScript. Alguien tiene que traducirlo antes de que llegue al navegador.",
      },
      {
        type: "term",
        term: "Herramienta de build",
        definition: "un programa que toma tu código fuente y lo transforma en archivos que el navegador entiende: JavaScript, HTML y CSS listos para usar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como una imprenta con corrector incluido. Mientras escribes, te muestra una prueba al instante cada vez que guardas. Cuando terminas, imprime la versión final, compacta y lista para repartir. Vite es esa imprenta.",
      },
      { type: "h2", text: "Crear el proyecto" },
      {
        type: "p",
        text: "Necesitas tener instalado Node.js, que trae el comando `npm`. Con estos cuatro comandos en la terminal creas un proyecto con React y TypeScript, instalas lo que necesita y lo abres en el navegador:",
      },
      {
        type: "code",
        lang: "bash",
        code: `npm create vite@latest mi-tienda -- --template react-ts
cd mi-tienda
npm install
npm run dev   # abre http://localhost:5173`,
        caption: "Cada vez que guardas un archivo, el navegador se actualiza solo.",
      },
      {
        type: "term",
        term: "TypeScript",
        definition: "JavaScript con anotaciones de tipos, como `precio: number`, que avisan errores antes de ejecutar. En esta ruta lo usamos poco; si no lo conoces, lee las anotaciones como comentarios.",
      },
      {
        type: "diagram",
        caption: "Los archivos que más vas a tocar al principio son main.tsx y App.tsx.",
        layout: "nested",
        root: {
          label: "mi-tienda/",
          children: [
            { label: "index.html", sub: "tiene un div vacío con id root" },
            { label: "package.json", sub: "dependencias y comandos" },
            {
              label: "src/",
              children: [
                { label: "main.tsx", sub: "arranca React", highlight: true },
                { label: "App.tsx", sub: "tu primer componente", highlight: true },
              ],
            },
          ],
        },
      },
      { type: "h2", text: "Cómo arranca la app" },
      {
        type: "code",
        lang: "tsx",
        code: `// src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);`,
      },
      {
        type: "p",
        text: "`createRoot` toma el `div` vacío de `index.html` y le dice a React: «desde acá, esta parte de la página es tuya». Luego `render` dibuja el componente `App` adentro. El signo `!` es de TypeScript: significa «confía, este elemento existe».",
      },
      {
        type: "p",
        text: "`StrictMode` no cambia nada en producción. En desarrollo, ejecuta algunas partes dos veces a propósito para que descubras errores temprano. Vas a ver por qué en la lección sobre cómo renderiza React.",
      },
      {
        type: "check",
        question: "Escribiste un componente en `App.tsx` y abres ese archivo con doble clic en el navegador. Ves texto raro o nada. ¿Por qué?",
        options: [
          "Porque React solo funciona en Chrome y con la extensión de herramientas para desarrolladores instalada.",
          "Porque el navegador no entiende `.tsx`: Vite tiene que traducirlo y servirlo con `npm run dev`.",
          "Porque falta escribir `<html>` y `<body>` al principio del archivo, como en cualquier página.",
        ],
        answer: 1,
        explanation: "Los archivos `.tsx` tienen JSX y TypeScript, que el navegador no lee directo. Vite los transforma al vuelo mientras desarrollas y genera archivos finales cuando haces el build.",
      },
      { type: "h2", text: "¿Vite o un framework?" },
      {
        type: "p",
        text: "La documentación oficial de React recomienda empezar las apps nuevas con un **framework**, como Next.js o React Router. Un framework suma lo que React no trae: rutas entre páginas, carga de datos y la posibilidad de generar HTML en el servidor. Vite te da solo React, y es ideal para aprender y para apps que viven enteras en el navegador.",
      },
      {
        type: "compare",
        caption: "Dos formas de empezar en 2026",
        columns: ["Vite + React", "Framework (Next.js, React Router)"],
        rows: [
          { label: "Ideal para", values: ["Aprender, paneles internos, apps detrás de un login", "Sitios públicos, tiendas, apps que necesitan buscadores"] },
          { label: "Rutas entre páginas", values: ["Las agregas tú con una librería", "Vienen incluidas"] },
          { label: "HTML generado en el servidor", values: ["No", "Sí"] },
          { label: "Complejidad inicial", values: ["Baja", "Media"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si un tutorial te pide usar `create-react-app`, es viejo: esa herramienta quedó deprecada en 2025 y ya no se recomienda. Usa Vite o un framework.",
      },
      {
        type: "check",
        question: "Tu equipo va a construir un panel interno para que el personal de un hospital cargue turnos. Solo se usa con usuario y contraseña y no necesita aparecer en Google. ¿Con qué empiezas?",
        options: [
          "Con Vite: es una app que vive en el navegador y no necesita HTML del servidor para buscadores.",
          "Con `create-react-app`, porque es la opción oficial y la que más tutoriales tiene.",
          "Sin herramienta: escribes los `.tsx` y los subes tal cual al servidor, que los interpreta al vuelo.",
        ],
        answer: 0,
        explanation: "Para una app privada detrás de un login, Vite es simple y suficiente. `create-react-app` está deprecado, y los `.tsx` siempre necesitan una herramienta que los transforme.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Abre `App.tsx` y vas a ver algo que parece HTML dentro de una función de JavaScript. Eso se llama JSX, y en la próxima lección vas a aprender sus reglas.",
      },
    ],
    keyTakeaways: [
      "El navegador no entiende JSX ni TypeScript: una herramienta de build como Vite los transforma.",
      "`npm create vite@latest` crea el proyecto y `npm run dev` lo abre con recarga instantánea.",
      "`createRoot(...).render(<App />)` conecta React con un elemento de `index.html`.",
      "Para sitios públicos completos, la documentación de React recomienda empezar con un framework.",
    ],
  },
  {
    slug: "react-jsx",
    title: "JSX: describir la pantalla con JavaScript",
    summary: "Aprende las reglas de JSX: valores entre llaves, className, etiquetas cerradas, fragmentos y cómo convertir HTML a JSX sin errores.",
    skillId: "react",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "escribir JSX correcto: insertar valores con llaves y convertir HTML a JSX sin errores.",
    blocks: [
      {
        type: "p",
        text: "Quieres mostrar la ficha de un producto: su nombre, su precio y un cartel de «Oferta» solo si está rebajado. En HTML escribirías el nombre a mano, pero acá el nombre viene de tus datos y cambia según el producto. Necesitas una forma de mezclar HTML con valores de JavaScript.",
      },
      {
        type: "term",
        term: "JSX",
        definition: "una forma de escribir, dentro de JavaScript, algo que parece HTML. No es HTML: la herramienta de build lo convierte en llamadas a funciones de React.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una carta modelo: «Estimado ____, su pedido ____ llega el ____». Los espacios en blanco se completan con datos. En JSX, esos espacios son las llaves `{}`. La diferencia es que en una llave puede ir cualquier cálculo, no solo un dato.",
      },
      { type: "h2", text: "Llaves: el puente hacia JavaScript" },
      {
        type: "code",
        lang: "tsx",
        code: `const producto = { nombre: "Yerba 1 kg", precio: 4500, oferta: true };

export default function App() {
  return (
    <article className="ficha">
      <h1>{producto.nombre}</h1>
      <p>Precio: {producto.precio.toLocaleString("es-AR")}</p>
      <p>{producto.oferta ? "¡Oferta!" : "Precio normal"}</p>
      <img src="/yerba.jpg" alt={producto.nombre} />
    </article>
  );
}`,
      },
      {
        type: "p",
        text: "Dentro de las llaves va una **expresión**: algo que da un valor. `producto.nombre` da un texto; `toLocaleString` formatea el número; el ternario `condición ? a : b` elige entre dos textos. Las llaves también sirven en atributos, como en `alt={producto.nombre}`, sin comillas alrededor.",
      },
      {
        type: "term",
        term: "Expresión",
        definition: "un trozo de código que produce un valor, como `2 + 2`, `usuario.nombre` o `activo ? \"Sí\" : \"No\"`. Un `if` o un `for` no son expresiones: no dan un valor.",
      },
      {
        type: "check",
        question: "Quieres mostrar «Agotado» cuando `stock` vale 0 y «Disponible» en otro caso. ¿Qué escribes dentro del JSX?",
        options: [
          "`{if (stock === 0) \"Agotado\" else \"Disponible\"}`",
          "`{stock === 0 ? \"Agotado\" : \"Disponible\"}`",
          "`\"{stock === 0 ? Agotado : Disponible}\"`",
        ],
        answer: 1,
        explanation: "En las llaves solo entran expresiones, y el ternario lo es. Un `if` no da un valor, así que no puede ir ahí. Y si envuelves las llaves en comillas, JSX muestra el texto literal en lugar de calcularlo.",
      },
      { type: "h2", text: "Las reglas que más confunden" },
      {
        type: "p",
        text: "Como JSX se convierte en JavaScript, algunas cosas cambian respecto del HTML. Estas cinco reglas cubren casi todos los errores de principiante:",
      },
      {
        type: "list",
        items: [
          "`class` se escribe `className` y `for` se escribe `htmlFor`, porque `class` y `for` son palabras reservadas de JavaScript.",
          "Los atributos van en camelCase: `onClick`, `tabIndex`, `autoComplete`.",
          "Toda etiqueta se cierra, también las vacías: `<img />`, `<br />`, `<input />`.",
          "Un componente devuelve un solo elemento raíz. Si no quieres un `div` extra, usa un fragmento: `<>...</>`.",
          "`style` recibe un objeto, no un texto: `style={{ color: \"red\" }}`.",
        ],
      },
      {
        type: "try",
        prompt: "Convierte este HTML a JSX: `<label for=\"email\" class=\"campo\">Email</label><input type=\"email\" id=\"email\">`. Recuerda que el componente debe devolver un solo elemento raíz.",
        answer: "Envuélvelos en un fragmento y corrige atributos y cierre: `<><label htmlFor=\"email\" className=\"campo\">Email</label><input type=\"email\" id=\"email\" /></>`. Cambiaron tres cosas: `for` pasó a `htmlFor`, `class` a `className` y el `input` se cerró con `/>`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: copiar un bloque de HTML de otra página y pegarlo tal cual. Vas a ver errores por `class`, por etiquetas sin cerrar o por comentarios `<!-- -->`. En JSX los comentarios se escriben `{/* así */}`.",
      },
      {
        type: "p",
        text: "Un detalle que da tranquilidad: todo lo que pones entre llaves se muestra como **texto**. Si un usuario escribe `<b>hola</b>` en su nombre, React muestra esos símbolos tal cual y no los interpreta como HTML. Esa protección es la base de la seguridad en React, que vas a ver al final de la ruta.",
      },
      {
        type: "check",
        question: "Un compañero escribe `return <h1>Hola</h1><p>Bienvenido</p>;` y el editor marca error. ¿Qué le recomiendas?",
        options: [
          "Envolver los dos elementos en un fragmento `<>...</>` o en un contenedor.",
          "Cambiar `h1` por `H1`, porque JSX distingue mayúsculas y minúsculas en las etiquetas.",
          "Poner el JSX entre comillas para que React lo trate como un solo texto.",
        ],
        answer: 0,
        explanation: "Un componente devuelve un único elemento, porque JSX se convierte en una sola llamada a función. El fragmento agrupa sin agregar nada al DOM. Las comillas convertirían todo en texto plano.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes escribir JSX dentro de `App`. Pero una app real no puede vivir en una sola función enorme. En la próxima lección vas a dividir la pantalla en componentes y pasarles datos.",
      },
    ],
    keyTakeaways: [
      "JSX parece HTML pero es JavaScript: la herramienta de build lo convierte en llamadas a funciones.",
      "Las llaves `{}` insertan cualquier expresión, en el contenido y en los atributos.",
      "Usa `className`, `htmlFor`, atributos en camelCase y cierra todas las etiquetas.",
      "Un componente devuelve un solo elemento raíz; el fragmento `<>...</>` agrupa sin agregar nada.",
    ],
  },
  {
    slug: "react-componentes-y-props",
    title: "Componentes y props: piezas reutilizables",
    summary: "Divide una pantalla en componentes, pásales datos con props, usa children para contenedores y descubre por qué las props no se modifican.",
    skillId: "react",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "dividir una pantalla en componentes reutilizables y pasarles datos con props y `children`.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda tiene 30 productos y cada uno se muestra en una tarjeta igual: foto, nombre, precio y botón. Podrías copiar el JSX 30 veces. Pero el día que el diseño cambie, tendrías que editar 30 lugares, y seguro te olvidas uno.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las etiquetas de precio de un supermercado. El diseño es siempre el mismo: logo, nombre y precio en grande. Lo que cambia es lo que se escribe en cada una. Un componente es el diseño de la etiqueta; las props son los datos que escribes en cada copia.",
      },
      {
        type: "term",
        term: "Props",
        definition: "los datos que un componente recibe de quien lo usa, como los argumentos de una función. Se escriben como atributos: `<Tarjeta nombre=\"Taza\" />`.",
      },
      { type: "h2", text: "Tu primer componente con props" },
      {
        type: "code",
        lang: "tsx",
        code: `type TarjetaProps = { nombre: string; precio: number; oferta?: boolean };

function TarjetaProducto({ nombre, precio, oferta = false }: TarjetaProps) {
  return (
    <article className="tarjeta">
      <h3>{nombre}</h3>
      <p>{precio} pesos</p>
      {oferta && <span className="etiqueta">Oferta</span>}
    </article>
  );
}

<TarjetaProducto nombre="Taza" precio={8500} oferta />
<TarjetaProducto nombre="Mate" precio={12000} />`,
      },
      {
        type: "p",
        text: "El tipo `TarjetaProps` describe qué recibe el componente; el `?` marca `oferta` como opcional. Entre las llaves del parámetro se **desestructuran** las props: sacas cada dato por su nombre y le das un valor por defecto si hace falta. Los textos van entre comillas y los números entre llaves. Escribir solo `oferta` equivale a `oferta={true}`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El nombre de un componente empieza siempre con mayúscula. Si escribes `<tarjetaProducto />`, React lo trata como una etiqueta HTML desconocida y no ejecuta tu función.",
      },
      {
        type: "check",
        question: "Para mostrar un descuento, alguien escribe dentro de `TarjetaProducto`: `precio = precio * 0.9`. ¿Qué es lo correcto?",
        options: [
          "Está bien: las props son variables como cualquier otra y se pueden reasignar dentro del componente.",
          "Calcular un valor nuevo, como `const precioFinal = precio * 0.9`, sin tocar la prop.",
          "Pedirle al padre que mande el precio dos veces para tener una copia de respaldo.",
        ],
        answer: 1,
        explanation: "Las props son de solo lectura: pertenecen a quien las mandó. Si necesitas otro valor, lo calculas en una variable nueva. Así el componente siempre muestra lo mismo para las mismas props.",
      },
      { type: "h2", text: "El árbol de componentes" },
      {
        type: "p",
        text: "Los componentes se usan dentro de otros componentes, como cajas dentro de cajas. Los datos viajan en una sola dirección: de padres a hijos. Si un hijo necesita avisar algo hacia arriba, como «me hicieron clic», el padre le pasa una función por props y el hijo la llama. Eso lo vas a practicar en la lección de estado.",
      },
      {
        type: "diagram",
        caption: "Cada caja es un componente. Las props bajan del padre a sus hijos.",
        layout: "nested",
        root: {
          label: "App",
          children: [
            { label: "Encabezado", sub: "recibe: usuario" },
            {
              label: "Catalogo",
              sub: "recibe: productos",
              children: [
                { label: "TarjetaProducto", sub: "nombre, precio", highlight: true },
                { label: "TarjetaProducto", sub: "nombre, precio", highlight: true },
              ],
            },
          ],
        },
      },
      {
        type: "term",
        term: "children",
        definition: "una prop especial que contiene lo que escribes entre la etiqueta de apertura y la de cierre de un componente: `<Caja>esto es children</Caja>`.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `import type { ReactNode } from "react";

function Panel({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="panel">
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}

<Panel titulo="Tus pedidos">
  <ListaPedidos />
</Panel>`,
        caption: "Panel no sabe qué va adentro: quien lo usa decide.",
      },
      {
        type: "p",
        text: "Con `children` creas contenedores genéricos: paneles, modales, tarjetas. Es mejor que agregar props como `conLista`, `conFormulario` o `modoCompacto` para cada variante. Esta forma de armar piezas dentro de otras se llama **composición**, y es la manera natural de reutilizar código en React.",
      },
      {
        type: "try",
        prompt: "Mira la pantalla principal de una app de delivery. Dibuja (en papel o en tu cabeza) cajas alrededor de cada parte que se repite. ¿Qué componentes ves y qué props recibiría cada uno?",
        answer: "Por ejemplo: `BarraBusqueda` (sin props o con un texto de ejemplo), `TarjetaRestaurante` (nombre, foto, demora, puntaje), `ListaRestaurantes` (un array de restaurantes) y `BotonCarrito` (cantidad). La lista usa muchas tarjetas, cada una con otros datos.",
      },
      {
        type: "check",
        question: "Necesitas un componente `Modal` que a veces muestra un formulario, a veces un mensaje y a veces una foto. ¿Cuál es el mejor diseño?",
        options: [
          "Tres props booleanas: `conFormulario`, `conMensaje` y `conFoto`.",
          "Tres componentes de modal casi iguales, uno por caso.",
          "Un `Modal` que recibe su contenido por `children`.",
        ],
        answer: 2,
        explanation: "Con `children`, el modal se ocupa de lo común (fondo oscuro, botón de cerrar) y quien lo usa pone lo de adentro. Las props booleanas se multiplican con cada caso nuevo, y copiar componentes repite código.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus componentes ya reciben datos. Falta que reaccionen a ellos: mostrar algo solo si se cumple una condición y repetir una tarjeta por cada producto de una lista. Eso viene en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un componente es una función con nombre en mayúscula que recibe props y devuelve JSX.",
      "Las props bajan de padre a hijo y son de solo lectura: si necesitas otro valor, lo calculas.",
      "`children` es lo que va entre las etiquetas de un componente; sirve para contenedores genéricos.",
      "Prefiere componer piezas con `children` antes que sumar props booleanas para cada variante.",
    ],
  },
  {
    slug: "react-condicionales-y-listas",
    title: "Mostrar u ocultar, y listas con key",
    summary: "Muestra contenido según una condición sin caer en la trampa del 0, y renderiza listas con map y una key estable que identifique cada elemento.",
    skillId: "react",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "mostrar contenido según una condición y renderizar listas con una `key` correcta.",
    blocks: [
      {
        type: "p",
        text: "La pantalla «Mis pedidos» de una app de delivery tiene tres situaciones: no hay pedidos, hay uno o hay cincuenta. Además, los pedidos en camino llevan un cartel. Tu componente tiene que decidir qué mostrar y repetir una fila por cada pedido.",
      },
      {
        type: "term",
        term: "Renderizado condicional",
        definition: "mostrar una cosa u otra según una condición, por ejemplo un mensaje de «no hay pedidos» cuando la lista está vacía.",
      },
      { type: "h2", text: "Tres formas de decidir qué mostrar" },
      {
        type: "code",
        lang: "tsx",
        code: `type Pedido = { id: string; local: string; enCamino: boolean };

function MisPedidos({ pedidos }: { pedidos: Pedido[] }) {
  if (pedidos.length === 0) return <p>Todavía no hiciste pedidos.</p>;

  return (
    <ul>
      {pedidos.map((p) => (
        <li key={p.id}>
          {p.local} {p.enCamino ? "🛵 En camino" : "✔ Entregado"}
        </li>
      ))}
    </ul>
  );
}`,
      },
      {
        type: "list",
        items: [
          "**`if` antes del `return`**: para casos que cambian toda la pantalla, como la lista vacía.",
          "**Ternario `a ? b : c`**: para elegir entre dos opciones dentro del JSX.",
          "**`&&`**: para mostrar algo o nada. `{oferta && <span>Oferta</span>}` muestra el cartel solo si `oferta` es verdadero.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "La trampa del cero: `{mensajes.length && <Aviso />}` muestra un «0» en pantalla cuando no hay mensajes, porque `0 && ...` da `0` y React lo dibuja como texto. Compara siempre: `{mensajes.length > 0 && <Aviso />}`.",
      },
      {
        type: "check",
        question: "En el ícono de notificaciones escribes `{cantidad && <Globo cantidad={cantidad} />}`. Cuando no hay notificaciones, ¿qué ve el usuario?",
        options: [
          "Nada: el globo desaparece.",
          "Un «0» suelto al lado del ícono.",
          "Un error que rompe la página.",
        ],
        answer: 1,
        explanation: "Con `cantidad` en 0, la expresión `0 && ...` da `0`, y React muestra los números. Con `false` o `null` no mostraría nada. Por eso conviene escribir `cantidad > 0 && ...`.",
      },
      { type: "h2", text: "Listas: map y la prop key" },
      {
        type: "p",
        text: "Para repetir un elemento por cada dato, transformas el array con `map`: cada pedido se convierte en un `li`. Cada elemento de la lista necesita una prop `key` que lo identifique entre sus hermanos. React la usa para saber qué elemento es cuál cuando la lista cambia.",
      },
      {
        type: "term",
        term: "key",
        definition: "un identificador estable y único entre hermanos que le dices a React para cada elemento de una lista. No se muestra: es solo para que React reconozca cada elemento.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una fila de un banco. Si identificas a cada persona por su lugar («el tercero»), cuando alguien se va todos pasan a ser otro número. Si la identificas por su documento, no importa cuánto se mueva la fila. La `key` es el documento de cada elemento.",
      },
      {
        type: "compare",
        caption: "Qué pasa al agregar un pedido al principio de la lista",
        columns: ["key = posición (index)", "key = id del pedido"],
        rows: [
          { label: "Qué cree React", values: ["Que todos los pedidos cambiaron", "Que hay uno nuevo arriba"] },
          { label: "Lo que se tocó en el DOM", values: ["Todas las filas", "Solo la fila nueva"] },
          { label: "Si una fila tenía algo escrito", values: ["Queda en la fila equivocada", "Se queda con su pedido"] },
        ],
      },
      {
        type: "p",
        text: "Usar la posición (`index`) como `key` solo es seguro si la lista nunca se reordena, filtra ni recibe elementos en el medio. Lo más sano es usar un identificador que venga de los datos, como el `id` que te da la base de datos.",
      },
      {
        type: "check",
        question: "Tienes una lista de tareas que el usuario puede reordenar arrastrando. ¿Qué usas como `key`?",
        options: [
          "El índice de `map`, porque siempre es único.",
          "`Math.random()`, para que nunca se repita.",
          "El `id` de cada tarea.",
          "El texto de la tarea.",
        ],
        answer: 2,
        explanation: "El índice cambia al reordenar, así que React confunde las tareas. `Math.random()` da una key distinta en cada render y React rehace todo, perdiendo lo escrito. El texto puede repetirse («Comprar pan» dos veces). El `id` es estable y único.",
      },
      {
        type: "try",
        prompt: "Tienes `const contactos = [{ id: 7, nombre: \"Ana\" }, { id: 9, nombre: \"Luis\" }]`. Escribe el JSX que muestra una lista con el nombre de cada contacto.",
        answer: "`<ul>{contactos.map((c) => <li key={c.id}>{c.nombre}</li>)}</ul>`. La `key` va en el elemento que devuelve `map` (el `li`), no adentro de él.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora tus componentes solo muestran datos que les llegan. En la próxima lección van a reaccionar a clics y recordar cosas, como cuántos productos hay en el carrito.",
      },
    ],
    keyTakeaways: [
      "Usa `if` para casos que cambian toda la pantalla, el ternario para elegir y `&&` para mostrar o no.",
      "Cuidado con `0 && ...`: muestra un 0. Compara con `> 0`.",
      "Renderiza listas con `map` y una `key` única y estable en cada elemento.",
      "Usa un id de los datos como `key`; el índice solo si la lista nunca cambia de orden.",
    ],
  },
  {
    slug: "react-usestate-y-eventos",
    title: "Estado y eventos: tu componente recuerda",
    summary: "Responde a clics con manejadores de eventos, guarda datos que cambian con useState y entiende por qué el estado funciona como una foto.",
    skillId: "react",
    level: "principiante",
    minutes: 8,
    module: "Interactividad",
    objective: "responder a un clic con un manejador y guardar datos que cambian con `useState`.",
    blocks: [
      {
        type: "p",
        text: "Pones un botón «Agregar al carrito» y escribes `let cantidad = 0` y, al hacer clic, `cantidad++`. Haces clic diez veces y la pantalla sigue mostrando 0. La variable sí cambió, pero React no se enteró, y además cada vez que vuelve a ejecutar tu componente la variable arranca de cero.",
      },
      {
        type: "term",
        term: "Render",
        definition: "cada vez que React ejecuta tu componente para calcular qué debe mostrar. Una función componente se ejecuta muchas veces durante la vida de la app.",
      },
      {
        type: "term",
        term: "Estado",
        definition: "la memoria de un componente: datos que cambian con el tiempo y que, al cambiar, hacen que React vuelva a renderizar para mostrar el valor nuevo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un actor que olvida todo cada vez que sale de escena. Lo único que conserva es lo que anota en su libreta, y React se la devuelve al volver a escena. Las variables comunes se olvidan en cada render; el estado es la libreta.",
      },
      { type: "h2", text: "useState y onClick" },
      {
        type: "code",
        lang: "tsx",
        code: `import { useState } from "react";

export function BotonCarrito() {
  const [cantidad, setCantidad] = useState(0);

  function agregar() {
    setCantidad(cantidad + 1);
  }

  return <button onClick={agregar}>🛒 Agregar ({cantidad})</button>;
}`,
      },
      {
        type: "p",
        text: "`useState(0)` crea un estado que empieza en 0 y devuelve dos cosas: el valor actual (`cantidad`) y una función para cambiarlo (`setCantidad`). Al llamar a `setCantidad`, React guarda el valor nuevo y vuelve a renderizar el componente, que ahora lee el número actualizado.",
      },
      {
        type: "term",
        term: "Hook",
        definition: "una función de React que empieza con `use`, como `useState`, y que le da a tu componente una capacidad extra: recordar, sincronizarse, leer datos compartidos.",
      },
      {
        type: "p",
        text: "`onClick={agregar}` registra un **manejador de evento**: una función que React llama cuando ocurre algo, como un clic (`onClick`), un cambio en un input (`onChange`) o el envío de un formulario (`onSubmit`). La función recibe un objeto con datos del evento, por ejemplo `e.target`.",
      },
      {
        type: "diagram",
        caption: "El clic no cambia la pantalla directamente: cambia el estado, y React vuelve a renderizar.",
        layout: "flow",
        nodes: [
          { label: "Clic en el botón" },
          { label: "agregar()", sub: "llama a setCantidad(1)" },
          { label: "React re-renderiza", sub: "ahora cantidad vale 1", highlight: true },
          { label: "La pantalla muestra 1" },
        ],
      },
      {
        type: "check",
        question: "En una lista de tareas escribes `<button onClick={eliminar(tarea.id)}>Borrar</button>`. Al abrir la página se borran todas las tareas solas. ¿Por qué?",
        options: [
          "Porque `onClick` se ejecuta una vez al cargar la página en todos los navegadores, para registrar el evento.",
          "Porque `eliminar(tarea.id)` se ejecuta en el render; hay que pasar una función: `onClick={() => eliminar(tarea.id)}`.",
          "Porque falta escribir `onclick` en minúscula, como en HTML, y React interpreta la versión con mayúscula como un llamado inmediato.",
        ],
        answer: 1,
        explanation: "Con paréntesis llamas a la función en el momento de renderizar, y le pasas a `onClick` su resultado. Una función flecha crea una función nueva que React llamará recién al hacer clic.",
      },
      { type: "h2", text: "El estado es una foto" },
      {
        type: "p",
        text: "Dentro de un render, `cantidad` es una constante: es una foto del estado en ese momento. `setCantidad` no cambia la variable al instante; pide un render nuevo. Por eso, si llamas tres veces seguidas a `setCantidad(cantidad + 1)`, las tres leen la misma foto y el resultado sube solo uno.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `function agregarTres() {
  // ❌ Las tres leen cantidad = 0 → resultado: 1
  setCantidad(cantidad + 1);
  setCantidad(cantidad + 1);
  setCantidad(cantidad + 1);

  // ✅ Forma con función: cada una recibe el valor más reciente → 3
  setCantidad((c) => c + 1);
  setCantidad((c) => c + 1);
  setCantidad((c) => c + 1);
}`,
      },
      {
        type: "check",
        question: "Tras `setCantidad(5)`, en la línea siguiente escribes `console.log(cantidad)`. Antes valía 2. ¿Qué se imprime?",
        options: [
          "5, porque el estado ya cambió y `cantidad` se actualiza en el acto.",
          "2, porque en este render `cantidad` sigue siendo la foto anterior.",
          "`undefined`, porque el estado queda vacío mientras se está actualizando.",
        ],
        answer: 1,
        explanation: "El nuevo valor se verá en el próximo render. Dentro del render actual, `cantidad` es una constante que vale 2. Si necesitas el valor nuevo enseguida, guárdalo en una variable: `const nueva = 5; setCantidad(nueva);`.",
      },
      {
        type: "try",
        prompt: "Escribe un componente `Me gusta` con un botón que alterna entre «🤍» y «❤️» en cada clic. ¿Qué estado necesitas y qué hace el manejador?",
        answer: "Un estado booleano: `const [activo, setActivo] = useState(false)`. El botón: `<button onClick={() => setActivo((a) => !a)}>{activo ? \"❤️\" : \"🤍\"}</button>`. La forma con función asegura que cada clic invierta el valor más reciente.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con números y booleanos el estado es sencillo. Con objetos y arrays, como un carrito con varios productos, hay una regla que, si la rompes, la pantalla deja de actualizarse. La vas a ver en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Las variables comunes se pierden en cada render; el estado de `useState` se conserva.",
      "Llamar al `set` del estado pide un render nuevo con el valor actualizado.",
      "A los eventos se les pasa una función: `onClick={agregar}`, no `onClick={agregar()}`.",
      "El estado es una foto del render actual; si dependes del valor anterior, usa `set((v) => ...)`.",
    ],
  },
  {
    slug: "react-estado-inmutable",
    title: "Objetos y arrays en el estado: copiar, no modificar",
    summary: "Agrega, modifica y quita elementos de arrays y objetos en el estado sin mutarlos, y entiende cómo React agrupa varias actualizaciones.",
    skillId: "react",
    level: "principiante",
    minutes: 8,
    module: "Interactividad",
    objective: "agregar, modificar y quitar elementos del estado sin mutarlo.",
    blocks: [
      {
        type: "p",
        text: "Tienes una lista de tareas en el estado. Para agregar una escribes `tareas.push(nueva)` y después `setTareas(tareas)`. No hay ningún error, pero la tarea nueva no aparece en pantalla. Revisas el array en la consola y la tarea está ahí. ¿Qué pasó?",
      },
      {
        type: "term",
        term: "Mutar",
        definition: "modificar un objeto o un array que ya existe, en lugar de crear uno nuevo. `push`, `sort` y asignar `obj.nombre = \"x\"` mutan.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el correo. React mira el sobre, no lee la carta: si le entregas el mismo sobre, asume que nada cambió y no hace nada. Si cambiaste la carta adentro, React no se entera. Para que note el cambio, tienes que darle un sobre nuevo.",
      },
      {
        type: "p",
        text: "Eso es lo que pasó: `push` cambió el array original, y `setTareas(tareas)` le pasó a React **el mismo array**. React compara la referencia vieja con la nueva, ve que es la misma y decide que no hace falta renderizar. La solución es crear siempre un array u objeto nuevo.",
      },
      {
        type: "term",
        term: "Inmutable",
        definition: "que no se modifica. Tratar el estado como inmutable significa que, para cambiarlo, creas una copia con los cambios y se la das a React.",
      },
      { type: "h2", text: "Las tres operaciones de siempre" },
      {
        type: "code",
        lang: "tsx",
        code: `type Tarea = { id: string; texto: string; hecha: boolean };
const [tareas, setTareas] = useState<Tarea[]>([]);

// Agregar: un array nuevo con todo lo anterior más la nueva
setTareas((prev) => [...prev, { id: crypto.randomUUID(), texto, hecha: false }]);

// Modificar una: map devuelve un array nuevo; solo cambia la que coincide
setTareas((prev) => prev.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));

// Quitar: filter devuelve un array nuevo sin la tarea
setTareas((prev) => prev.filter((t) => t.id !== id));`,
      },
      {
        type: "p",
        text: "Los tres puntos (`...`) copian el contenido de un array u objeto dentro de uno nuevo. `{ ...t, hecha: !t.hecha }` crea una tarea nueva igual a `t` pero con `hecha` invertido. `crypto.randomUUID()` genera un id único, que después sirve como `key` en la lista.",
      },
      {
        type: "check",
        question: "¿Cuál de estas líneas marca como hecha la tarea con `id` igual a 3 de forma correcta?",
        options: [
          "`const t = tareas.find((t) => t.id === 3); t.hecha = true; setTareas(tareas);`",
          "`setTareas(tareas.map((t) => (t.id === 3 ? { ...t, hecha: true } : t)));`",
          "`setTareas(tareas.filter((t) => t.id === 3).map((t) => ({ ...t, hecha: true })));`",
        ],
        answer: 1,
        explanation: "`map` crea un array nuevo y reemplaza solo esa tarea por una copia modificada. La primera muta el array y React no ve el cambio. La tercera reemplaza toda la lista por una sola tarea.",
      },
      {
        type: "compare",
        caption: "Lo que muta y su alternativa segura para el estado",
        columns: ["Muta (evítalo)", "Crea algo nuevo (úsalo)"],
        rows: [
          { label: "Agregar", values: ["`push`, `unshift`", "`[...prev, nuevo]`"] },
          { label: "Quitar", values: ["`splice`, `pop`", "`filter` o `toSpliced`"] },
          { label: "Ordenar", values: ["`sort`, `reverse`", "`toSorted`, `toReversed`"] },
          { label: "Cambiar un campo", values: ["`obj.precio = 10`", "`{ ...obj, precio: 10 }`"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "El spread copia solo un nivel. Si el estado es `{ usuario: { direccion: { ciudad } } }`, para cambiar la ciudad tienes que copiar cada nivel: `{ ...estado, usuario: { ...estado.usuario, direccion: { ...estado.usuario.direccion, ciudad: \"Lima\" } } }`. Si te pasa seguido, conviene aplanar el estado.",
      },
      { type: "h2", text: "Varias actualizaciones, un solo render" },
      {
        type: "p",
        text: "Si en un mismo clic cambias tres estados, React no renderiza tres veces. Junta todas las actualizaciones del evento y hace un único render al final. Esto se llama **agrupación** (en inglés, batching) y también ocurre dentro de promesas y temporizadores. Puedes actualizar varios estados seguidos sin preocuparte por pasos intermedios.",
      },
      {
        type: "try",
        prompt: "Tienes `const [carrito, setCarrito] = useState([{ id: \"a\", cantidad: 2 }])`. Escribe la actualización que suma 1 a la cantidad del producto `\"a\"` sin mutar nada.",
        answer: "`setCarrito((prev) => prev.map((p) => (p.id === \"a\" ? { ...p, cantidad: p.cantidad + 1 } : p)))`. `map` da un array nuevo y el spread, un objeto nuevo para el producto que cambia; los demás se reutilizan tal cual.",
      },
      {
        type: "check",
        question: "Para mostrar los productos ordenados por precio escribes `const ordenados = productos.sort(porPrecio)`, donde `productos` es estado. ¿Qué problema hay?",
        options: [
          "Ninguno: `sort` devuelve un array nuevo ordenado y deja `productos` tal como estaba antes.",
          "`sort` reordena el array del estado en el lugar; usa `productos.toSorted(porPrecio)`.",
          "`sort` no acepta funciones de comparación y ignora `porPrecio` por completo.",
        ],
        answer: 1,
        explanation: "`sort` muta el array original, y estarías modificando el estado durante el render. `toSorted` hace lo mismo pero devuelve una copia ordenada y deja el original intacto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cambiar el estado sin romperlo. La próxima pregunta es dónde ponerlo: ¿qué pasa cuando dos componentes necesitan el mismo dato? ¿Y qué datos no hace falta guardar en absoluto?",
      },
    ],
    keyTakeaways: [
      "React detecta cambios comparando referencias: si le das el mismo objeto, no renderiza.",
      "Para cambiar el estado, crea arrays y objetos nuevos con spread, `map` y `filter`.",
      "Evita `push`, `splice` y `sort` sobre el estado; usa `toSpliced` y `toSorted`.",
      "Las actualizaciones de un mismo evento se agrupan en un solo render.",
    ],
  },
  {
    slug: "react-elevar-y-derivar-estado",
    title: "Dónde vive el estado: elevarlo y derivarlo",
    summary: "Decide qué componente es dueño de cada dato, eleva el estado cuando dos hermanos lo comparten y calcula en el render lo que no hace falta guardar.",
    skillId: "react",
    level: "principiante",
    minutes: 8,
    module: "Interactividad",
    objective: "decidir en qué componente vive cada dato y calcular en el render lo que no hace falta guardar.",
    blocks: [
      {
        type: "p",
        text: "Tu catálogo tiene dos componentes hermanos: `Buscador`, con un input, y `ListaProductos`. Lo que escribes en el buscador tiene que filtrar la lista. Pero el texto vive en el estado del `Buscador`, y la lista no tiene forma de leerlo. ¿Dónde debería estar ese dato?",
      },
      {
        type: "term",
        term: "Elevar el estado",
        definition: "mover un estado desde un componente hijo a su padre común más cercano, para que varios hijos puedan usarlo a través de props.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Dos compañeros de departamento necesitan la clave del wifi. Si cada uno guarda su copia, el día que la cambian una queda vieja. Mejor pegarla en la heladera, donde los dos la leen. El padre común es la heladera: guarda el dato una sola vez y se lo pasa a quien lo necesita.",
      },
      { type: "h2", text: "Elevar: el padre es el dueño" },
      {
        type: "code",
        lang: "tsx",
        code: `function Catalogo({ productos }: { productos: Producto[] }) {
  const [busqueda, setBusqueda] = useState("");
  const visibles = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  return (
    <>
      <Buscador valor={busqueda} onCambiar={setBusqueda} />
      <ListaProductos productos={visibles} />
    </>
  );
}`,
      },
      {
        type: "p",
        text: "Ahora `Catalogo` es el dueño de `busqueda`. Al `Buscador` le pasa el valor y una función para cambiarlo; cuando el usuario escribe, el buscador llama a `onCambiar`. A la lista le pasa solo los productos visibles. Así cada dato tiene un único dueño y nunca hay dos versiones distintas.",
      },
      {
        type: "diagram",
        caption: "El estado vive en el padre. Baja como props; los cambios suben llamando a una función.",
        layout: "nested",
        root: {
          label: "Catalogo",
          sub: "estado: busqueda",
          highlight: true,
          children: [
            { label: "Buscador", sub: "recibe valor y onCambiar" },
            { label: "ListaProductos", sub: "recibe productos visibles" },
          ],
        },
      },
      {
        type: "check",
        question: "El ícono del carrito del `Encabezado` y el botón «Agregar» de cada `TarjetaProducto` usan la cantidad de productos. Ambos están dentro de `App`. ¿Dónde pones el estado del carrito?",
        options: [
          "En `TarjetaProducto`, porque ahí se hace el clic.",
          "En `Encabezado`, porque ahí se muestra.",
          "En `App`, el padre común, y lo pasas por props a los dos.",
        ],
        answer: 2,
        explanation: "Si el estado vive en uno de los hermanos, el otro no puede leerlo. El padre común lo guarda una vez y se lo pasa a ambos: al encabezado el número, a las tarjetas una función para agregar.",
      },
      { type: "h2", text: "Derivar: no guardes lo que puedes calcular" },
      {
        type: "p",
        text: "Fíjate en `visibles`: no es estado. Se calcula en cada render a partir de `productos` y `busqueda`. Si lo guardaras en otro `useState`, tendrías que acordarte de actualizarlo cada vez que cambie cualquiera de los dos, y tarde o temprano mostrarías una lista desactualizada.",
      },
      {
        type: "term",
        term: "Estado derivado",
        definition: "un valor que se calcula a partir de props o de otro estado, como un total, una lista filtrada o un nombre completo. Se calcula en el render; no se guarda.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: guardar `nombreCompleto` en un estado además de `nombre` y `apellido`. Cuando el usuario cambia el apellido, `nombreCompleto` queda viejo. Escribe `const nombreCompleto = nombre + \" \" + apellido` y listo.",
      },
      {
        type: "try",
        prompt: "Para un carrito, ¿cuáles de estos datos merecen estado y cuáles se derivan? Productos agregados, cantidad total de unidades, precio total, si el botón «Pagar» está habilitado.",
        answer: "Solo los productos agregados (con su cantidad) son estado. La cantidad total sale de sumar cantidades, el precio total de sumar precio por cantidad, y el botón se habilita si hay al menos un producto. Las tres últimas se calculan en el render.",
      },
      {
        type: "p",
        text: "Para decidir si algo es estado, hazte tres preguntas: ¿cambia con el tiempo? ¿No llega por props? ¿No se puede calcular a partir de otros datos? Solo si las tres respuestas son «sí», merece ser estado. Y ponlo lo más cerca posible de quien lo usa; elévalo únicamente cuando haga falta compartirlo.",
      },
      {
        type: "check",
        question: "Un compañero tiene `const [tareas, setTareas] = useState([])` y `const [pendientes, setPendientes] = useState(0)`, y actualiza `pendientes` cada vez que cambia una tarea. ¿Qué le sugieres?",
        options: [
          "Que actualice `pendientes` también al borrar tareas, que es donde se olvidó.",
          "Que borre el estado `pendientes` y lo calcule: `tareas.filter((t) => !t.hecha).length`.",
          "Que guarde `pendientes` dentro de cada tarea.",
        ],
        answer: 1,
        explanation: "`pendientes` se deriva de `tareas`. Calcularlo en el render garantiza que siempre esté al día, sin importar quién o cómo cambió la lista. Menos estado significa menos lugares donde equivocarse.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con estado, eventos y datos derivados ya puedes armar casi cualquier pantalla. El caso más común en apps reales son los formularios, y tienen sus propias reglas: las vas a ver en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Cada dato tiene un único dueño: el componente más cercano que lo necesita.",
      "Si dos hermanos comparten un dato, eleva el estado a su padre común y pásalo por props.",
      "Los hijos avisan cambios llamando a una función que reciben por props.",
      "Lo que se puede calcular a partir de otros datos se calcula en el render, no se guarda.",
    ],
    practice: ["react-filtrar-tareas-estado-derivado"],
  },
];

export default lessons;
