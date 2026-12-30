import type { Lesson } from "../../types";

/** Vue (formato guiado): lecciones 1–8. Plan: docs/curriculum/vue.md */
const lessons: Lesson[] = [
  {
    slug: "vue-que-es-vue",
    title: "Qué es Vue y qué problema resuelve",
    summary: "Entiende por qué existe Vue con un ejemplo concreto: un dato que aparece en varios lugares de la página y que hay que mantener al día.",
    skillId: "vue",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve Vue y en qué se diferencia de actualizar la página a mano con JavaScript.",
    blocks: [
      {
        type: "p",
        text: "Imagina la app de un cine. Cuando eliges butacas, la cantidad elegida aparece en tres lugares: el contador de arriba, el botón «Pagar» y el resumen de la compra. Cada clic tiene que actualizar los tres. ¿Cómo te aseguras de que ninguno quede mostrando un número viejo?",
      },
      {
        type: "p",
        text: "Con JavaScript solo, buscas cada elemento de la página y le cambias el texto. Con tres lugares funciona. Con treinta, y con datos que cambian por clics, respuestas del servidor y temporizadores, tarde o temprano olvidas alguno.",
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
        code: `// Sin Vue: tú das cada orden, paso a paso
let butacas = 0
function elegirButaca() {
  butacas = butacas + 1
  document.querySelector('#contador').textContent = butacas
  document.querySelector('#pagar').textContent = \`Pagar (\${butacas})\`
  // ¿y el resumen? ¡Te olvidaste!
}`,
        caption: "La forma imperativa: cada cambio obliga a tocar cada lugar a mano.",
      },
      {
        type: "p",
        text: "Este estilo se llama **imperativo**: le dices al navegador qué hacer en cada paso. Vue propone otro camino. Escribes una **plantilla**, un HTML que dice dónde va cada dato, y cuando el dato cambia, Vue actualiza solo todos los lugares que lo usan.",
      },
      {
        type: "code",
        lang: "vue",
        code: `<template>
  <span id="contador">{{ butacas }} butacas</span>
  <button id="pagar">Pagar ({{ butacas }})</button>
  <p>Resumen: {{ butacas }} entradas</p>
</template>`,
        caption: "La forma declarativa: describes qué se ve para cualquier cantidad.",
      },
      {
        type: "term",
        term: "Reactividad",
        definition: "la capacidad de Vue de darse cuenta de que un dato cambió y actualizar por sí solo cada parte de la pantalla que lo muestra.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el marcador de un estadio. El operador solo cambia el número de goles, y el resultado se ve en la pantalla gigante, en la tele y en la app. Nadie actualiza cada pantalla a mano. En Vue, tú cambias el dato y la plantilla hace de pantalla que se actualiza sola.",
      },
      {
        type: "check",
        question: "Tu app muestra el nombre del usuario en el menú, en el perfil y en los comentarios. El usuario cambia su nombre. Con Vue, ¿qué haces?",
        options: [
          "Buscas los tres elementos con `document.querySelector` y cambias el texto de cada uno.",
          "Cambias el dato del nombre una vez; Vue actualiza los tres lugares que lo usan.",
          "Recargas la página para que el menú, el perfil y los comentarios lean el nombre nuevo.",
        ],
        answer: 1,
        explanation: "Esa es la idea central de Vue: cambias el dato y la pantalla se ajusta sola. Buscar cada elemento es justamente el trabajo manual que Vue te ahorra, y recargar la página es lento y pierde lo que el usuario estaba haciendo.",
      },
      { type: "h2", text: "Cómo lo logra Vue" },
      {
        type: "p",
        text: "Vue organiza la pantalla en **componentes**: piezas como «selector de butacas» o «resumen de compra», cada una en su propio archivo. Cuando un componente lee un dato, Vue toma nota. Cuando ese dato cambia, Vue vuelve a dibujar solo los componentes que lo leyeron y toca en el DOM únicamente lo que cambió.",
      },
      {
        type: "diagram",
        caption: "Tú solo cambias el dato. Saber qué redibujar es trabajo de Vue.",
        layout: "flow",
        nodes: [
          { label: "Cambia un dato", sub: "el usuario elige una butaca" },
          { label: "Vue sabe quién lo usa", sub: "lo anotó al dibujar", highlight: true },
          { label: "Redibuja esos componentes", sub: "y nada más" },
          { label: "Actualiza el DOM", sub: "solo lo necesario" },
        ],
      },
      {
        type: "term",
        term: "Framework",
        definition: "un conjunto de herramientas y reglas que te da la estructura de una app; tú completas las partes propias de tu proyecto.",
      },
      { type: "h2", text: "Un framework progresivo" },
      {
        type: "p",
        text: "Vue se define como **progresivo**: puedes usarlo para un solo widget dentro de una página que ya existe, o para una app completa con varias pantallas, estado compartido y renderizado en el servidor. Empiezas con poco y sumas piezas oficiales (Vue Router, Pinia, Nuxt) a medida que las necesitas.",
      },
      {
        type: "try",
        prompt: "Abre una app que uses seguido, como una de delivery o de música. Señala tres piezas que se repiten en la pantalla y un dato que aparece en más de un lugar.",
        answer: "En una app de delivery: la tarjeta de cada restaurante, el botón «Agregar» de cada plato y el resumen del pedido son componentes. El total del pedido aparece en el resumen y en el botón de pagar: en Vue sería un solo dato que ambos lugares muestran.",
      },
      {
        type: "check",
        question: "Una empresa tiene un sitio hecho hace años y quiere agregar solo un buscador interactivo en una página. ¿Puede usar Vue?",
        options: [
          "No: Vue obliga a reescribir el sitio completo como una app nueva.",
          "Sí: Vue es progresivo y puede manejar solo esa parte de la página.",
          "Solo si el sitio ya usa Nuxt, que es lo que permite montar Vue en páginas viejas.",
        ],
        answer: 1,
        explanation: "Vue puede montarse sobre un solo elemento de una página existente. Por eso se llama progresivo: no te obliga a usarlo todo desde el principio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué problema resuelve Vue. En la próxima lección vas a crear tu primer proyecto, levantarlo en tu computadora y ver qué hace cada archivo.",
      },
    ],
    keyTakeaways: [
      "Vue es un framework para construir interfaces que se actualizan solas cuando cambian los datos.",
      "En lugar de dar órdenes al DOM paso a paso, escribes una plantilla que dice dónde va cada dato.",
      "La reactividad hace que Vue sepa qué partes de la pantalla dependen de cada dato.",
      "Es progresivo: sirve para un widget o para una app completa.",
    ],
  },
  {
    slug: "vue-tu-primer-proyecto",
    title: "Tu primer proyecto con Vite",
    summary: "Crea un proyecto Vue con create-vue y Vite, levántalo en tu computadora y recorre los archivos que importan: index.html, main.ts y App.vue.",
    skillId: "vue",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "crear un proyecto Vue con `create-vue`, levantarlo en tu computadora y explicar qué hace cada archivo principal.",
    blocks: [
      {
        type: "p",
        text: "Quieres empezar a programar con Vue. Podrías crear las carpetas a mano, instalar paquetes uno por uno y configurar cómo se convierte tu código en algo que entienda el navegador. Eso lleva horas y es fácil equivocarse. La herramienta oficial lo hace por ti en un minuto.",
      },
      {
        type: "term",
        term: "Vite",
        definition: "una herramienta que, mientras programas, te muestra la app en el navegador y la recarga al guardar; y al final empaqueta todo en archivos listos para publicar.",
      },
      { type: "h2", text: "Crear el proyecto" },
      {
        type: "p",
        text: "Necesitas tener instalado Node.js. Después, en la terminal, ejecutas `npm create vue@latest`. El asistente te hace preguntas: el nombre del proyecto y si quieres TypeScript, Vue Router, Pinia, Vitest o ESLint. Para practicar, di que sí a TypeScript y a ESLint; el resto lo sumarás cuando llegues a esas lecciones.",
      },
      {
        type: "code",
        lang: "bash",
        code: `npm create vue@latest mi-cine   # crea la carpeta mi-cine
cd mi-cine
npm install                      # descarga las dependencias
npm run dev                      # abre el servidor de desarrollo`,
        caption: "Cuatro comandos y tienes una app Vue funcionando en tu navegador.",
      },
      {
        type: "p",
        text: "`npm run dev` muestra una dirección como `http://localhost:5173`. Ábrela: ahí está tu app. Si cambias un archivo y guardas, el navegador se actualiza al instante y sin perder lo que tenías en pantalla. Eso se llama **recarga en caliente**.",
      },
      {
        type: "check",
        question: "Cambiaste el texto de un título y guardaste, pero el navegador sigue mostrando el texto viejo. ¿Qué es lo más probable?",
        options: [
          "Hay que ejecutar `npm install` cada vez que cambias algo en un componente.",
          "El servidor de `npm run dev` no está corriendo, o abriste otra dirección.",
          "Vue solo muestra los cambios después de ejecutar `npm run build` otra vez.",
        ],
        answer: 1,
        explanation: "Mientras `npm run dev` está corriendo, Vite detecta cada cambio y lo muestra al instante. `npm install` solo hace falta al agregar dependencias, y `npm run build` es para publicar, no para desarrollar.",
      },
      { type: "h2", text: "Los archivos que importan" },
      {
        type: "diagram",
        caption: "El navegador abre index.html, que carga main.ts, que monta App.vue dentro del div #app.",
        layout: "flow",
        nodes: [
          { label: "index.html", sub: "tiene un <div id=\"app\">" },
          { label: "src/main.ts", sub: "crea la app y la monta", highlight: true },
          { label: "src/App.vue", sub: "el componente raíz" },
          { label: "src/components/", sub: "el resto de las piezas" },
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `// src/main.ts
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')`,
      },
      {
        type: "p",
        text: "`createApp(App)` crea tu aplicación a partir del componente raíz, `App.vue`. `.mount('#app')` la dibuja dentro del elemento con id `app` de `index.html`. Cuando sumes Vue Router o Pinia, se instalan en esta misma línea con `.use(...)`, antes de `mount`.",
      },
      {
        type: "term",
        term: "Componente raíz",
        definition: "el primer componente de la app, el que contiene a todos los demás, como el tronco de un árbol.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Instala en tu editor la extensión oficial **Vue - Official**. Te da autocompletado y te avisa de errores dentro de las plantillas, algo que el editor no hace por sí solo con archivos `.vue`.",
      },
      { type: "h2", text: "Desarrollar y publicar no es lo mismo" },
      {
        type: "compare",
        caption: "Los dos comandos que más vas a usar",
        columns: ["npm run dev", "npm run build"],
        rows: [
          { label: "Para qué", values: ["Programar y probar", "Generar la versión para publicar"] },
          { label: "Resultado", values: ["Un servidor en localhost", "Archivos optimizados en la carpeta dist/"] },
          { label: "Velocidad", values: ["Arranca en segundos", "Tarda más: comprime y optimiza"] },
        ],
      },
      {
        type: "try",
        prompt: "Crea el proyecto, ábrelo con `npm run dev` y cambia el texto de `App.vue`. Después busca en `index.html` el elemento donde se monta la app.",
        answer: "Verás que el cambio aparece en el navegador sin recargar. En `index.html` hay un `<div id=\"app\"></div>` vacío: Vue lo llena con tu componente raíz cuando `main.ts` llama a `mount('#app')`.",
      },
      {
        type: "check",
        question: "Tu compañera agregó Pinia al proyecto pero los componentes no lo encuentran. Revisas `main.ts`. ¿Qué buscas?",
        options: [
          "Que se llame a `.use(createPinia())` antes de `.mount('#app')`.",
          "Que `index.html` tenga un `<div id=\"pinia\">` donde se monte el store.",
          "Que se haya ejecutado `npm run build` después de instalar Pinia.",
        ],
        answer: 0,
        explanation: "Los plugins como Pinia o Vue Router se instalan en la app con `.use(...)` antes de montarla. Si no se instalan, los componentes no pueden usarlos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes un proyecto andando. En la próxima lección abres un archivo `.vue` por dentro: qué es cada una de sus tres partes y cómo se escribe un componente propio.",
      },
    ],
    keyTakeaways: [
      "`npm create vue@latest` crea un proyecto oficial con Vite listo para usar.",
      "`npm run dev` levanta un servidor que muestra cada cambio al instante; `npm run build` genera la versión para publicar.",
      "`main.ts` crea la app con `createApp(App)`, instala plugins con `.use()` y la monta en `index.html`.",
      "La extensión Vue - Official ayuda a detectar errores dentro de las plantillas.",
    ],
  },
  {
    slug: "vue-componentes-sfc",
    title: "Componentes de archivo único (.vue)",
    summary: "Abre un archivo .vue por dentro: script setup, plantilla y estilos con alcance. Escribe tu primer componente con un dato reactivo.",
    skillId: "vue",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "leer y escribir un componente `.vue` con `<script setup>`, plantilla y estilos con alcance.",
    blocks: [
      {
        type: "p",
        text: "En una página web clásica, la lógica de un botón está en un archivo JavaScript, su HTML en otro y sus estilos en un tercero. Para cambiar el botón saltas entre tres archivos y rezas para que el CSS no rompa otra parte del sitio. Vue junta todo lo de una pieza en un solo archivo.",
      },
      {
        type: "term",
        term: "SFC (Single-File Component)",
        definition: "un componente de archivo único: un archivo `.vue` con la lógica, la plantilla y los estilos de una pieza de la interfaz.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una receta de cocina. En una misma ficha están los ingredientes (la lógica), los pasos para armar el plato (la plantilla) y cómo presentarlo (los estilos). No tienes que buscar tres libros distintos para cocinar un plato.",
      },
      { type: "h2", text: "Las tres partes de un archivo .vue" },
      {
        type: "code",
        lang: "vue",
        code: `<script setup lang="ts">
import { ref } from 'vue'
const butacas = ref(0)
</script>

<template>
  <p>Elegiste {{ butacas }} butacas</p>
  <button @click="butacas++">Agregar butaca</button>
</template>

<style scoped>
p { font-weight: bold; }
</style>`,
        caption: "SelectorButacas.vue: lógica, plantilla y estilos en un archivo.",
      },
      {
        type: "list",
        items: [
          "`<script setup>`: la lógica. Todo lo que declaras aquí se puede usar directamente en la plantilla. `lang=\"ts\"` activa TypeScript.",
          "`<template>`: el HTML del componente, con datos entre `{{ }}` y eventos con `@`.",
          "`<style scoped>`: estilos que se aplican **solo** a este componente.",
        ],
      },
      {
        type: "term",
        term: "ref",
        definition: "una caja que guarda un valor y avisa a Vue cuando cambia. En el script lees y escribes su contenido con `.value`.",
      },
      {
        type: "p",
        text: "`ref(0)` crea una caja con el número 0. En el script escribirías `butacas.value++`. En la plantilla, en cambio, Vue abre la caja por ti: por eso escribes `{{ butacas }}` y `butacas++`, sin `.value`. Al hacer clic, el número cambia y el párrafo se actualiza solo.",
      },
      {
        type: "check",
        question: "Dentro de `<script setup>` tienes `const total = ref(10)`. Quieres sumarle 5 en una función. ¿Cómo lo escribes?",
        options: [
          "`total = total + 5`, como con cualquier variable",
          "`total.value = total.value + 5`, que cambia su contenido",
          "`{{ total + 5 }}`, que suma y muestra el valor nuevo",
        ],
        answer: 1,
        explanation: "En el script, el valor de un `ref` está en `.value`. `total` es la caja, no el número, y además es `const`. Las llaves `{{ }}` solo existen en la plantilla.",
      },
      { type: "h2", text: "Usar un componente dentro de otro" },
      {
        type: "p",
        text: "Para usar `SelectorButacas` en `App.vue`, lo importas en el script y lo escribes en la plantilla como si fuera una etiqueta HTML: `<SelectorButacas />`. Por convención, los nombres van en PascalCase y con al menos dos palabras, así no chocan con etiquetas HTML como `button` o `header`.",
      },
      {
        type: "code",
        lang: "vue",
        code: `<script setup lang="ts">
import SelectorButacas from './components/SelectorButacas.vue'
</script>

<template>
  <h1>Cine Central</h1>
  <SelectorButacas />
  <SelectorButacas />
</template>`,
      },
      {
        type: "p",
        text: "Cada `<SelectorButacas />` es una **instancia** independiente: tiene su propio `ref` y su propio contador. Si haces clic en el primero, el segundo no cambia. Así puedes reutilizar una pieza muchas veces sin que se pisen entre sí.",
      },
      {
        type: "try",
        prompt: "Sin `scoped`, ¿qué pasaría con la regla `p { font-weight: bold; }` en una app grande con cientos de párrafos?",
        answer: "Se aplicaría a todos los párrafos de la app, no solo a los de este componente. `scoped` hace que Vue marque los elementos del componente con un atributo único y limite la regla a ellos.",
      },
      { type: "h2", text: "Options API y Composition API" },
      {
        type: "p",
        text: "En tutoriales viejos verás componentes escritos como un objeto con `data`, `methods` y `computed`: es la **Options API**, el estilo de Vue 2. Sigue funcionando, pero en proyectos nuevos se usa la **Composition API** con `<script setup>`, que es más corta, se lleva mejor con TypeScript y permite reutilizar lógica. Es la que usa toda esta ruta.",
      },
      {
        type: "check",
        question: "En un proyecto ves dos instancias de `<SelectorButacas />`. Haces clic tres veces en la primera. ¿Qué muestra la segunda?",
        options: [
          "3, porque comparten el mismo archivo.",
          "0, porque cada instancia tiene su propio estado.",
          "Da error: un componente no se puede usar dos veces.",
        ],
        answer: 1,
        explanation: "El archivo es como un molde: cada vez que lo usas, Vue crea una instancia nueva con su propio `ref`. Para compartir un dato entre instancias hay herramientas específicas que verás más adelante.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cómo es un componente. En la próxima lección vas a dominar la plantilla: mostrar datos, conectar atributos y responder a clics y teclas.",
      },
    ],
    keyTakeaways: [
      "Un archivo `.vue` junta lógica (`<script setup>`), plantilla (`<template>`) y estilos (`<style scoped>`).",
      "Un `ref` guarda un valor reactivo: en el script se usa `.value`; en la plantilla, no.",
      "Cada uso de un componente es una instancia con su propio estado.",
      "En proyectos nuevos se usa Composition API con `<script setup>`.",
    ],
  },
  {
    slug: "vue-plantillas-datos-atributos-y-eventos",
    title: "Plantillas: datos, atributos y eventos",
    summary: "Conecta la plantilla con el script de tres formas: texto con {{ }}, atributos con : y eventos con @, más los modificadores que ahorran código.",
    skillId: "vue",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "mostrar datos con `{{ }}`, enlazar atributos con `:` y responder a eventos con `@` y sus modificadores.",
    blocks: [
      {
        type: "p",
        text: "Estás armando la ficha de una película: el título viene de un dato, la imagen del póster depende de la película elegida, el botón «Comprar» se desactiva si no hay funciones y al tocarlo hay que hacer algo. Son tres necesidades distintas: mostrar texto, cambiar atributos y escuchar acciones.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la plantilla como un formulario impreso con espacios en blanco. Las llaves `{{ }}` son los espacios donde va un dato, los dos puntos `:` son casillas que cambian según el caso, y la arroba `@` es la línea que dice «si pasa esto, llama a tal persona».",
      },
      { type: "h2", text: "Texto con llaves y atributos con dos puntos" },
      {
        type: "code",
        lang: "vue",
        code: `<script setup lang="ts">
import { ref } from 'vue'
const titulo = ref('El viaje de Chihiro')
const poster = ref('/posters/chihiro.jpg')
const hayFunciones = ref(false)
</script>

<template>
  <h2>{{ titulo }}</h2>
  <img :src="poster" :alt="titulo" />
  <button :disabled="!hayFunciones">Comprar</button>
</template>`,
      },
      {
        type: "p",
        text: "`{{ titulo }}` inserta el valor como texto. Para un atributo no puedes usar llaves: escribes `:src=\"poster\"`. Los dos puntos le dicen a Vue que lo de adentro de las comillas es JavaScript, no un texto fijo. `:disabled=\"!hayFunciones\"` desactiva el botón mientras no haya funciones.",
      },
      {
        type: "term",
        term: "Directiva",
        definition: "un atributo especial de Vue que empieza con `v-`, como `v-bind` o `v-on`. Le da a la plantilla un comportamiento que el HTML normal no tiene.",
      },
      {
        type: "p",
        text: "`:src` es la forma corta de la directiva `v-bind:src`, y `@click` es la forma corta de `v-on:click`. Casi siempre verás las formas cortas. Si el atributo y la variable se llaman igual, puedes acortar aún más: `:alt` alcanza si tienes una variable `alt`.",
      },
      {
        type: "check",
        question: "Escribes `<img src=\"poster\">` y la imagen no aparece. El navegador intenta cargar un archivo llamado «poster». ¿Qué falta?",
        options: [
          "Poner `{{ poster }}` dentro de las comillas para que Vue lo reemplace.",
          "Los dos puntos: `:src=\"poster\"`, para que Vue lo lea como una variable.",
          "Convertir `poster` en un `ref` dentro de la plantilla, con `ref(poster)`.",
        ],
        answer: 1,
        explanation: "Sin los dos puntos, `src` recibe el texto literal «poster». Las llaves no funcionan dentro de atributos: para eso existe `v-bind`, abreviado `:`.",
      },
      { type: "h2", text: "Clases y estilos dinámicos" },
      {
        type: "p",
        text: "`:class` acepta un objeto: cada clave es una clase y su valor dice si se aplica. `:class=\"{ agotada: !hayFunciones }\"` suma la clase `agotada` solo cuando no hay funciones. `:style` acepta un objeto de propiedades CSS. Puedes combinarlos con un `class` fijo en el mismo elemento.",
      },
      { type: "h2", text: "Eventos con @ y modificadores" },
      {
        type: "code",
        lang: "vue",
        code: `<template>
  <form @submit.prevent="buscar">
    <input v-model="texto" @keydown.esc="texto = ''" />
    <button type="submit">Buscar</button>
  </form>
  <button @click.once="mostrarTrailer">Ver tráiler</button>
</template>`,
      },
      {
        type: "p",
        text: "`@submit=\"buscar\"` llama a la función `buscar` al enviar el formulario. Lo que va después del punto es un **modificador**: `.prevent` evita que el navegador recargue la página, `.esc` filtra por tecla y `.once` hace que el clic funcione una sola vez. Para el enlace del campo con `texto` se usa `v-model`, que verás en detalle en otra lección.",
      },
      {
        type: "term",
        term: "Modificador",
        definition: "un sufijo con punto en una directiva, como `.prevent` o `.enter`, que agrega un comportamiento común sin escribir código extra.",
      },
      {
        type: "compare",
        caption: "Las tres conexiones entre plantilla y script",
        columns: ["Sintaxis", "Para qué", "Ejemplo"],
        rows: [
          { label: "Texto", values: ["{{ dato }}", "Mostrar un valor", "{{ precio }}"] },
          { label: "Atributo", values: [":atributo", "Cambiar un atributo según un dato", ":disabled=\"agotado\""] },
          { label: "Evento", values: ["@evento", "Reaccionar a una acción", "@click=\"comprar\""] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: olvidar `.prevent` en `@submit`. El formulario se envía al estilo clásico, la página se recarga y pierdes todo el estado. Si el formulario lo maneja JavaScript, usa siempre `@submit.prevent`.",
      },
      {
        type: "try",
        prompt: "Escribe un botón «Favorito» que muestre «★» si la variable `favorito` es verdadera y «☆» si no, y que al hacer clic alterne el valor.",
        answer: "`<button @click=\"favorito = !favorito\">{{ favorito ? '★' : '☆' }}</button>`. Las plantillas aceptan expresiones cortas como un ternario o una asignación. Si la lógica crece, muévela a una función en el script.",
      },
      {
        type: "check",
        question: "Un buscador debe ejecutarse al presionar Enter en el campo, sin botón. ¿Qué escribes?",
        options: [
          "`<input @keyup.enter=\"buscar\" />`",
          "`<input :enter=\"buscar\" />`, que reacciona a Enter",
          "`<input {{ buscar }} />`",
        ],
        answer: 0,
        explanation: "`@keyup` escucha el evento de soltar una tecla y el modificador `.enter` lo filtra para que solo cuente Enter. `:` es para atributos, no para eventos, y las llaves no van dentro de etiquetas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conectas datos, atributos y eventos. En la próxima lección vas a mostrar u ocultar partes de la plantilla según una condición y a repetir elementos para cada dato de una lista.",
      },
    ],
    keyTakeaways: [
      "`{{ }}` muestra un dato como texto; nunca se usa dentro de atributos.",
      "`:atributo` (v-bind) enlaza un atributo a una expresión; `:class` y `:style` aceptan objetos.",
      "`@evento` (v-on) llama a una función o ejecuta una expresión corta cuando ocurre algo.",
      "Los modificadores como `.prevent`, `.enter` y `.once` resuelven casos comunes sin código extra.",
    ],
  },
  {
    slug: "vue-v-if-v-show-y-v-for",
    title: "Mostrar, ocultar y repetir: v-if, v-show y v-for",
    summary: "Muestra contenido según una condición con v-if o v-show y repite elementos para cada dato con v-for y una :key estable.",
    skillId: "vue",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "elegir entre `v-if` y `v-show` y renderizar listas con una `:key` correcta.",
    blocks: [
      {
        type: "p",
        text: "La cartelera de un cine muestra una lista de películas que cambia cada semana. Si no hay películas, debe decir «Sin funciones hoy». Y el menú de filtros aparece y desaparece cada vez que tocas un botón. No puedes escribir a mano una tarjeta por película: la lista viene de un servidor.",
      },
      { type: "h2", text: "Mostrar u ocultar: v-if y v-show" },
      {
        type: "code",
        lang: "vue",
        code: `<template>
  <p v-if="cargando">Cargando cartelera…</p>
  <p v-else-if="peliculas.length === 0">Sin funciones hoy</p>
  <ListaPeliculas v-else :peliculas="peliculas" />

  <button @click="filtrosAbiertos = !filtrosAbiertos">Filtros</button>
  <PanelFiltros v-show="filtrosAbiertos" />
</template>`,
      },
      {
        type: "p",
        text: "`v-if` crea el elemento solo si la condición es verdadera; si se vuelve falsa, lo **destruye**, con todo su estado. `v-else-if` y `v-else` van justo después y cubren los otros casos. `v-show` hace algo distinto: el elemento siempre existe y solo se oculta con CSS (`display: none`).",
      },
      {
        type: "compare",
        caption: "v-if frente a v-show",
        columns: ["v-if", "v-show"],
        rows: [
          { label: "Qué hace", values: ["Crea y destruye el elemento", "Lo oculta con CSS"] },
          { label: "Estado interno", values: ["Se pierde al ocultar", "Se conserva"] },
          { label: "Conviene para", values: ["Condiciones que cambian poco", "Cosas que se abren y cierran seguido"] },
        ],
      },
      {
        type: "check",
        question: "Un panel de filtros tiene casillas marcadas. El usuario lo cierra y lo vuelve a abrir, y las casillas aparecen desmarcadas. ¿Qué directiva se usó, y cuál conservaría las marcas?",
        options: [
          "Se usó `v-show`, que reinicia el panel cada vez que lo muestra; con `v-if` se conservarían las marcas.",
          "Se usó `v-if`, que destruyó el panel; con `v-show` solo se ocultaría y conservaría su estado.",
          "Es un error de CSS al ocultar el panel; las directivas no influyen en las casillas.",
        ],
        answer: 1,
        explanation: "`v-if` destruye el componente al ocultarlo y lo crea de cero al mostrarlo, así que su estado interno se reinicia. `v-show` solo lo oculta, y el estado sigue ahí.",
      },
      { type: "h2", text: "Repetir para cada dato: v-for" },
      {
        type: "code",
        lang: "vue",
        code: `<template>
  <ul>
    <li v-for="peli in peliculas" :key="peli.id">
      {{ peli.titulo }} — {{ peli.horario }}
    </li>
  </ul>
</template>`,
      },
      {
        type: "p",
        text: "`v-for=\"peli in peliculas\"` repite el `<li>` una vez por cada película, y dentro puedes usar `peli`. Si también necesitas la posición, escribe `(peli, i) in peliculas`. Y fíjate en `:key=\"peli.id\"`: es obligatoria en la práctica y tiene un motivo importante.",
      },
      {
        type: "term",
        term: "key",
        definition: "un identificador único y estable para cada elemento de una lista, que Vue usa para saber cuál es cuál cuando la lista cambia.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el número de asiento de cada espectador. Si alguien se cambia de lugar, sabes exactamente quién es por su entrada, no por la fila en la que está sentado. La `key` es esa entrada: si usaras la posición como identificador, al moverse uno, todos parecerían otras personas.",
      },
      {
        type: "p",
        text: "Cuando la lista se reordena o se filtra, Vue usa la `key` para mover los elementos existentes en lugar de reescribirlos. Si usas el índice como `key` y borras el primer elemento, todos los demás cambian de índice y Vue puede dejar datos o el foco en el elemento equivocado. Usa siempre un id que venga del dato.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No pongas `v-if` y `v-for` en el mismo elemento. En Vue 3, `v-if` se evalúa primero y no puede ver la variable del bucle. Para mostrar solo algunas películas, filtra la lista antes (con un `computed`, que verás pronto) o usa un `<template v-for>` por fuera.",
      },
      {
        type: "try",
        prompt: "Tienes `entradas`, un array de objetos con `id`, `pelicula` y `butaca`. Escribe la plantilla que las liste y muestre «No compraste entradas» si está vacío.",
        answer: "`<p v-if=\"entradas.length === 0\">No compraste entradas</p>` y debajo `<ul v-else><li v-for=\"e in entradas\" :key=\"e.id\">{{ e.pelicula }} · butaca {{ e.butaca }}</li></ul>`. La `key` es el `id`, no la butaca ni el índice.",
      },
      {
        type: "check",
        question: "Una lista de comentarios se puede ordenar por fecha o por votos. ¿Qué `:key` usas?",
        options: [
          "El índice `i` del `v-for`.",
          "El `id` de cada comentario.",
          "El texto del comentario.",
          "No hace falta `key` si la lista es corta.",
        ],
        answer: 1,
        explanation: "El índice cambia al reordenar, y dos comentarios pueden tener el mismo texto. El id es único y no cambia, así Vue identifica bien cada comentario en cualquier orden.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya usas `ref` sin saber bien qué hace por dentro. En la próxima lección vas a entender el estado reactivo a fondo: `ref`, `reactive` y el error más común al usarlos.",
      },
    ],
    keyTakeaways: [
      "`v-if` crea y destruye elementos; `v-show` solo los oculta con CSS y conserva su estado.",
      "`v-else-if` y `v-else` van justo después de un `v-if`.",
      "`v-for` repite un elemento por cada dato y necesita una `:key` única y estable.",
      "No combines `v-if` y `v-for` en el mismo elemento: filtra la lista antes.",
    ],
  },
  {
    slug: "vue-ref-y-reactive",
    title: "Estado reactivo: ref y reactive",
    summary: "Guarda estado con ref y reactive, evita perder la reactividad al desestructurar y entiende por qué el DOM se actualiza un instante después.",
    skillId: "vue",
    level: "principiante",
    minutes: 8,
    module: "Datos que reaccionan",
    objective: "guardar estado con `ref` y `reactive`, evitar perder la reactividad al desestructurar y explicar por qué el DOM se actualiza después.",
    blocks: [
      {
        type: "p",
        text: "Haces un carrito de compras. Declaras `let total = 0` y al agregar un producto le sumas el precio. En la consola el número cambia, pero la pantalla sigue mostrando 0. Vue no se enteró. Para que Vue sepa que un dato cambió, el dato tiene que ser **reactivo**.",
      },
      {
        type: "term",
        term: "Estado",
        definition: "los datos que un componente recuerda y que pueden cambiar mientras la app está abierta, como el contenido del carrito o si un menú está abierto.",
      },
      { type: "h2", text: "ref: una caja con alarma" },
      {
        type: "callout",
        tone: "analogy",
        text: "Un `ref` es como una caja con una alarma. Cada vez que alguien mira adentro, Vue anota quién miró. Cada vez que alguien cambia el contenido, suena la alarma y Vue avisa a todos los que habían mirado. Una variable común es una caja sin alarma: puedes cambiarla, pero nadie se entera.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { ref, reactive } from 'vue'

const total = ref(0)                 // números, textos, booleanos...
total.value += 1500

const usuario = ref({ nombre: 'Ana', puntos: 10 })
usuario.value.puntos++               // lo de adentro también es reactivo

const filtros = reactive({ texto: '', soloEstrenos: false })
filtros.texto = 'terror'             // sin .value, pero solo para objetos`,
      },
      {
        type: "p",
        text: "`ref` sirve para cualquier tipo de valor y se lee con `.value`. Si guardas un objeto, sus propiedades internas también son reactivas. `reactive` es otra opción, solo para objetos: te ahorra el `.value`, pero tiene trampas que conviene conocer antes de elegirlo.",
      },
      {
        type: "term",
        term: "Proxy",
        definition: "un objeto de JavaScript que envuelve a otro y puede interceptar cada lectura y escritura. Vue lo usa para enterarse de qué datos se leen y cuáles cambian.",
      },
      { type: "h2", text: "La trampa de desestructurar" },
      {
        type: "code",
        lang: "typescript",
        code: `import { reactive, toRefs } from 'vue'
const filtros = reactive({ texto: '', soloEstrenos: false })

const { texto } = filtros        // ❌ copia el valor de ese momento
filtros.texto = 'comedia'        // texto sigue siendo ''

const { texto: textoRef } = toRefs(filtros) // ✅ ref conectado
filtros.texto = 'drama'          // textoRef.value === 'drama'`,
      },
      {
        type: "p",
        text: "Al desestructurar un `reactive` obtienes una copia simple del valor, ya sin alarma. Tampoco puedes reemplazar el objeto entero (`filtros = {...}`) sin romper la conexión. Por eso la recomendación oficial es usar `ref` por defecto y dejar `reactive` para grupos de datos que nunca reemplazas. Si necesitas desestructurar, usa `toRefs`.",
      },
      {
        type: "check",
        question: "Escribiste `const { puntos } = reactive({ puntos: 0 })` y luego sumas puntos desde un botón, pero la pantalla no cambia. ¿Por qué?",
        options: [
          "Porque `reactive` no funciona con números, solo con objetos y arrays anidados.",
          "Porque al desestructurar, `puntos` es una copia del valor y ya no es reactiva.",
          "Porque falta escribir `puntos.value` al sumar, como con cualquier `ref`.",
        ],
        answer: 1,
        explanation: "Desestructurar saca el valor del Proxy y lo copia en una variable común. Vue ya no puede enterarse de sus cambios. Usa un `ref`, modifica `estado.puntos` directamente o desestructura con `toRefs`.",
      },
      {
        type: "compare",
        caption: "Cuándo usar cada uno",
        columns: ["ref", "reactive"],
        rows: [
          { label: "Tipos de valor", values: ["Cualquiera", "Solo objetos y arrays"] },
          { label: "Cómo se lee en el script", values: ["Con .value", "Directo: estado.campo"] },
          { label: "Reemplazar el valor entero", values: ["Sí: x.value = nuevo", "No: rompe la reactividad"] },
          { label: "Recomendación", values: ["Úsalo por defecto", "Para grupos que no reemplazas"] },
        ],
      },
      { type: "h2", text: "Vue agrupa los cambios" },
      {
        type: "p",
        text: "Si cambias tres datos seguidos, Vue no redibuja tres veces: espera a que termine tu código y actualiza el DOM una sola vez, un instante después. Por eso, justo después de cambiar un dato, el DOM todavía muestra lo anterior. Si necesitas leer el DOM ya actualizado, espera con `await nextTick()`.",
      },
      {
        type: "term",
        term: "nextTick",
        definition: "una función de Vue que devuelve una promesa que se cumple cuando Vue terminó de aplicar al DOM los cambios pendientes.",
      },
      {
        type: "try",
        prompt: "Al agregar un mensaje a un chat quieres hacer scroll hasta el final de la lista. Piensa: ¿por qué hacer scroll justo después de `mensajes.value.push(nuevo)` no llega al último mensaje?",
        answer: "Porque en ese momento Vue todavía no agregó el nuevo elemento al DOM: el cambio se aplica un instante después. Si escribes `await nextTick()` antes de hacer scroll, el mensaje ya existe en la página y el scroll llega hasta él.",
      },
      {
        type: "check",
        question: "Tienes `const pelicula = ref({ titulo: 'Coco' })` y llega una película nueva del servidor. ¿Cuál es la forma correcta de reemplazarla?",
        options: [
          "`pelicula = nuevaPelicula`",
          "`pelicula.value = nuevaPelicula`",
          "`pelicula.titulo = nuevaPelicula`",
        ],
        answer: 1,
        explanation: "Con `ref` reemplazas el contenido de la caja a través de `.value`, y Vue avisa a todos los que la leían. `pelicula` es una constante y no se puede reasignar, y `pelicula.titulo` no existe: el objeto está dentro de `.value`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ahora que tu estado es reactivo, el próximo paso es calcular datos a partir de él, como el total de un carrito, sin repetir cuentas ni dejar números desactualizados.",
      },
    ],
    keyTakeaways: [
      "Solo los datos reactivos actualizan la pantalla al cambiar; una variable común no.",
      "Usa `ref` por defecto: sirve para cualquier valor y se reemplaza con `.value`.",
      "Desestructurar un `reactive` copia los valores y pierde la reactividad; usa `toRefs` si lo necesitas.",
      "Vue agrupa los cambios y actualiza el DOM un instante después; `await nextTick()` espera ese momento.",
    ],
  },
  {
    slug: "vue-computed",
    title: "Valores derivados con computed",
    summary: "Calcula totales, filtros y textos a partir del estado con computed: se actualiza solo, guarda su resultado y nunca queda desactualizado.",
    skillId: "vue",
    level: "principiante",
    minutes: 7,
    module: "Datos que reaccionan",
    objective: "calcular datos a partir del estado con `computed` y explicar por qué es mejor que copiar valores a mano.",
    blocks: [
      {
        type: "p",
        text: "Tu carrito tiene productos con precio y cantidad. Quieres mostrar el subtotal, si el envío es gratis y cuántas unidades hay. Podrías guardar cada uno en su propio `ref` y actualizarlos cada vez que cambia el carrito. Pero el día que olvides actualizar uno, la pantalla mostrará un total equivocado.",
      },
      {
        type: "term",
        term: "Valor derivado",
        definition: "un dato que se puede calcular a partir de otros, como el total de un carrito a partir de sus productos. No hace falta guardarlo aparte.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una celda de hoja de cálculo con la fórmula `=SUMA(B2:B10)`. No escribes el total a mano: lo calcula la fórmula y se actualiza cuando cambia cualquier celda del rango. Un `computed` es esa fórmula dentro de tu componente.",
      },
      { type: "h2", text: "Tu primer computed" },
      {
        type: "code",
        lang: "typescript",
        code: `import { computed, ref } from 'vue'

const items = ref([
  { nombre: 'Palomitas', precio: 3000, cantidad: 2 },
  { nombre: 'Gaseosa', precio: 2000, cantidad: 1 },
])

const subtotal = computed(() =>
  items.value.reduce((suma, i) => suma + i.precio * i.cantidad, 0),
)
const envioGratis = computed(() => subtotal.value >= 10000)`,
      },
      {
        type: "p",
        text: "`computed` recibe una función que calcula el valor. Vue anota qué datos reactivos leyó esa función y, cuando alguno cambia, sabe que el resultado quedó viejo. Igual que un `ref`, se lee con `.value` en el script y sin `.value` en la plantilla: `{{ subtotal }}`. Un `computed` puede usar otro, como `envioGratis` usa `subtotal`.",
      },
      {
        type: "check",
        question: "Agregas un producto al carrito con `items.value.push(...)`. ¿Qué pasa con `subtotal`?",
        options: [
          "Nada: hay que llamar a una función que lo recalcule a mano cada vez que cambia `items`.",
          "Vue sabe que depende de `items` y la próxima vez que se lea tendrá el valor nuevo.",
          "Se recalcula una vez por segundo, sin importar si `items` cambió o no.",
        ],
        answer: 1,
        explanation: "El `computed` registró que leía `items`. Al cambiar `items`, Vue marca el resultado como desactualizado y lo recalcula cuando alguien lo vuelve a leer, por ejemplo la plantilla.",
      },
      { type: "h2", text: "Guarda su resultado" },
      {
        type: "p",
        text: "Un `computed` es **perezoso** y tiene **caché**: solo recalcula cuando cambió alguna dependencia y alguien pide el valor. Si la plantilla lee `subtotal` diez veces y nada cambió, la cuenta se hace una sola vez. Una función común llamada desde la plantilla, en cambio, se ejecuta en cada redibujo del componente.",
      },
      {
        type: "term",
        term: "Caché",
        definition: "un resultado guardado para no repetir un cálculo mientras sus datos de entrada no cambien.",
      },
      {
        type: "compare",
        caption: "Tres formas de mostrar el subtotal",
        columns: ["Resultado", "Riesgo"],
        rows: [
          { label: "ref que actualizas a mano", values: ["Funciona si no olvidas ningún lugar", "Queda desactualizado al primer descuido"] },
          { label: "Función en la plantilla", values: ["Siempre correcto", "Se recalcula en cada redibujo"] },
          { label: "computed", values: ["Siempre correcto", "Ninguno: recalcula solo cuando hace falta"] },
        ],
      },
      { type: "h2", text: "Filtrar listas con computed" },
      {
        type: "p",
        text: "En la lección anterior viste que no se mezclan `v-if` y `v-for`. El reemplazo es un `computed` que filtra la lista; la plantilla recorre la lista ya filtrada:",
      },
      {
        type: "code",
        lang: "vue",
        code: `<script setup lang="ts">
const soloEstrenos = ref(false)
const visibles = computed(() =>
  soloEstrenos.value ? peliculas.value.filter((p) => p.estreno) : peliculas.value,
)
</script>

<template>
  <li v-for="p in visibles" :key="p.id">{{ p.titulo }}</li>
</template>`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un `computed` solo calcula y devuelve: no llames a una API, no cambies otros datos ni modifiques el array original (por ejemplo, `sort()` ordena en el lugar). Para ordenar, copia primero: `[...lista.value].sort(...)`. Los efectos secundarios van en otro lado, como verás en la próxima lección.",
      },
      {
        type: "try",
        prompt: "Tienes `nombre` y `apellido` como refs. Escribe un `computed` llamado `nombreCompleto` y piensa: ¿qué pasa si el usuario cambia solo el apellido?",
        answer: "`const nombreCompleto = computed(() => nombre.value + ' ' + apellido.value)`. Como el `computed` leyó los dos refs, al cambiar el apellido Vue marca el resultado como viejo y la plantilla muestra el nombre completo nuevo.",
      },
      {
        type: "check",
        question: "Una lista de 5.000 productos se filtra por texto, y en la misma pantalla hay un reloj que cambia cada segundo. ¿Por qué conviene un `computed` para el filtro en lugar de una función en la plantilla?",
        options: [
          "Porque las funciones en la plantilla no pueden filtrar arrays de más de mil elementos.",
          "Porque el reloj redibuja cada segundo: la función filtraría todo otra vez y el `computed` reutiliza su resultado.",
          "Porque el `computed` filtra más rápido que JavaScript, ya que Vue lo compila de forma optimizada.",
        ],
        answer: 1,
        explanation: "El `computed` no es más rápido por sí mismo: evita repetir el trabajo. Mientras la lista y el texto no cambien, devuelve el resultado guardado aunque el componente se redibuje.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los `computed` calculan valores. Pero a veces un cambio debe provocar una acción fuera de la pantalla, como pedir datos al servidor o guardar en el navegador. Para eso están los watchers.",
      },
    ],
    keyTakeaways: [
      "Si un dato se puede calcular a partir de otros, es un `computed`, no un `ref` que actualizas a mano.",
      "Un `computed` registra sus dependencias y recalcula solo cuando cambian y alguien lo lee.",
      "Filtrar listas con un `computed` reemplaza a mezclar `v-if` con `v-for`.",
      "Dentro de un `computed` solo se calcula: nada de pedir datos ni modificar otros valores.",
    ],
  },
  {
    slug: "vue-watch-y-watcheffect",
    title: "Efectos secundarios: watch y watchEffect",
    summary: "Reacciona a cambios del estado con watch y watchEffect: pide datos, guarda en el navegador, cancela peticiones viejas y evita watchers innecesarios.",
    skillId: "vue",
    level: "principiante",
    minutes: 8,
    module: "Datos que reaccionan",
    objective: "reaccionar a cambios con `watch` o `watchEffect`, cancelar peticiones viejas y decidir cuándo no necesitas un watcher.",
    blocks: [
      {
        type: "p",
        text: "En el buscador de películas, cada vez que el usuario escribe hay que pedir resultados al servidor. Y la preferencia de tema oscuro tiene que guardarse en el navegador para la próxima visita. Ninguna de las dos cosas es «calcular un valor»: son acciones hacia afuera de Vue. Un `computed` no sirve aquí.",
      },
      {
        type: "term",
        term: "Efecto secundario",
        definition: "algo que tu código hace fuera de calcular un valor: pedir datos a un servidor, escribir en el almacenamiento del navegador, mover el scroll o avisar a otra librería.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un watcher es como una alarma de movimiento conectada a una luz: no calcula nada, solo dice «cuando pase esto, haz aquello». El `computed` es la fórmula de la hoja de cálculo; el watcher es el aviso por mensaje que te llega cuando cambia una celda.",
      },
      { type: "h2", text: "watch: observar algo concreto" },
      {
        type: "code",
        lang: "typescript",
        code: `import { ref, watch } from 'vue'

const texto = ref('')
const resultados = ref<Pelicula[]>([])

watch(texto, async (nuevo, anterior) => {
  console.log(\`Cambió de "\${anterior}" a "\${nuevo}"\`)
  resultados.value = await buscarPeliculas(nuevo)
})`,
      },
      {
        type: "p",
        text: "`watch` recibe qué observar (aquí, el ref `texto`) y una función que se ejecuta cuando cambia, con el valor nuevo y el anterior. Para observar una propiedad de un objeto reactivo, pásale un getter: `watch(() => filtros.genero, ...)`. Por defecto no se ejecuta al crearse; con `{ immediate: true }` sí.",
      },
      {
        type: "term",
        term: "Getter",
        definition: "una función sin argumentos que devuelve un valor, como `() => filtros.genero`. Vue la ejecuta para saber qué leer.",
      },
      {
        type: "check",
        question: "Escribes `watch(filtros.genero, ...)`, donde `filtros` es un `reactive`, y el watcher nunca se dispara. ¿Qué pasó?",
        options: [
          "`watch` no funciona con objetos `reactive`, solo con `ref`, así que hay que cambiar `filtros`.",
          "Pasaste el valor actual (un texto común), no algo reactivo; debe ser un getter: `() => filtros.genero`.",
          "Falta `deep: true`, porque sin esa opción `watch` no mira propiedades de un objeto.",
        ],
        answer: 1,
        explanation: "`filtros.genero` se evalúa en ese momento y entrega un texto simple, que no avisa cuando cambia. Con el getter, Vue lee la propiedad cada vez y detecta los cambios.",
      },
      { type: "h2", text: "watchEffect: observa todo lo que lee" },
      {
        type: "code",
        lang: "typescript",
        code: `import { watchEffect } from 'vue'

watchEffect(() => {
  localStorage.setItem('tema', tema.value)
})`,
      },
      {
        type: "p",
        text: "`watchEffect` se ejecuta de inmediato y vuelve a ejecutarse cada vez que cambia algo de lo que leyó. No indicas qué observar: lo descubre solo. Es cómodo para efectos cortos. `watch` es mejor cuando quieres el valor anterior o controlar con precisión qué dispara el efecto.",
      },
      { type: "h2", text: "Cancelar lo que quedó viejo" },
      {
        type: "p",
        text: "Si el usuario escribe «co», «coc» y «coco» rápido, salen tres peticiones. Si la de «co» tarda más y llega última, pisará los resultados de «coco». La solución es cancelar la petición anterior cuando el texto cambia, con `onWatcherCleanup` y un `AbortController`:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { onWatcherCleanup, watch } from 'vue'

watch(texto, async (nuevo) => {
  const control = new AbortController()
  onWatcherCleanup(() => control.abort()) // se ejecuta si texto cambia otra vez
  const res = await fetch(\`/api/peliculas?q=\${nuevo}\`, { signal: control.signal })
  resultados.value = await res.json()
})`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar un watcher para copiar valores, como `watch(a, () => b.value = a.value * 2)`. Eso duplica el estado y agrega un redibujo extra. Si un valor se calcula a partir de otro, es un `computed`. Los watchers son solo para el mundo exterior.",
      },
      {
        type: "try",
        prompt: "Decide para cada caso si usarías `computed` o `watch`: (1) mostrar el precio con impuestos, (2) guardar el carrito en `localStorage` cada vez que cambia, (3) pedir los horarios cuando el usuario elige otra película.",
        answer: "(1) `computed`: es un cálculo a partir del precio. (2) `watch` o `watchEffect`: escribir en el navegador es un efecto secundario. (3) `watch` sobre la película elegida: pedir datos al servidor es un efecto, y conviene cancelar la petición anterior.",
      },
      {
        type: "check",
        question: "Un formulario muestra «Contraseña débil» si la clave tiene menos de 12 caracteres. Un compañero lo hizo con un `watch` que actualiza un ref `esDebil`. ¿Qué le sugieres?",
        options: [
          "Agregar `immediate: true` al `watch`, para que `esDebil` se calcule apenas carga.",
          "Reemplazarlo por `const esDebil = computed(() => clave.value.length < 12)`.",
          "Usar `watchEffect` en lugar de `watch`, que actualiza `esDebil` sin quedar viejo.",
        ],
        answer: 1,
        explanation: "`esDebil` se calcula a partir de la clave: es un valor derivado. Con `computed` no hay estado duplicado ni momentos en que el mensaje quede desactualizado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con `ref`, `computed` y `watch` tienes las herramientas del estado. En la próxima lección las combinas en lo más común de cualquier app: un formulario con validación.",
      },
    ],
    keyTakeaways: [
      "Los watchers ejecutan efectos secundarios cuando cambia el estado; los `computed` solo calculan.",
      "`watch` observa fuentes concretas (un ref o un getter) y da el valor nuevo y el anterior.",
      "`watchEffect` se ejecuta enseguida y observa todo lo que lee.",
      "Cancela el trabajo viejo con `onWatcherCleanup` para que una respuesta lenta no pise a la nueva.",
    ],
  },
];

export default lessons;
