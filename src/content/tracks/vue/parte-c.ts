import type { Lesson } from "../../types";

/** Vue (formato guiado): lecciones 17–24. Plan: docs/curriculum/vue.md */
const lessons: Lesson[] = [
  {
    slug: "vue-router-guards-y-navegacion",
    title: "Navegar y proteger rutas",
    summary: "Navega desde el código por nombre, guarda filtros en la URL con query y protege pantallas con beforeEach y meta, sin confundirlo con seguridad real.",
    skillId: "vue",
    level: "intermedio",
    minutes: 8,
    module: "Apps con varias pantallas",
    objective: "navegar por nombre, guardar filtros en la URL y proteger rutas con `beforeEach` y `meta`, sabiendo que la seguridad real está en la API.",
    blocks: [
      {
        type: "p",
        text: "Tres situaciones de tu app de cine: después de pagar hay que llevar a la persona a «Mis compras»; la cartelera filtrada por «terror» debería poder compartirse con un enlace; y «Mis compras» no debería abrirse si nadie inició sesión. Las tres se resuelven con el router.",
      },
      { type: "h2", text: "Navegar desde el código" },
      {
        type: "code",
        lang: "typescript",
        code: `import { useRoute, useRouter } from 'vue-router'

const router = useRouter()  // para navegar
const route = useRoute()    // la ruta actual, reactiva

async function pagar() {
  await api.pagar(carrito)
  router.push({ name: 'compras' })
}

function filtrar(genero: string) {
  router.push({ query: { ...route.query, genero } }) // /?genero=terror
}`,
      },
      {
        type: "p",
        text: "`useRouter()` te da el router para navegar con `push`. Navegar por `name` en lugar de escribir la URL a mano tiene una ventaja: si mañana cambias el path de «compras», los enlaces siguen funcionando. `useRoute()` te da la ruta actual, con `params`, `query` y `meta`, y es reactiva: si cambia la URL, cambia.",
      },
      {
        type: "term",
        term: "Query",
        definition: "la parte de la URL después del signo de pregunta, como `?genero=terror&pagina=2`. Sirve para guardar filtros, búsquedas y paginación.",
      },
      {
        type: "check",
        question: "Guardas el filtro de género en un `ref` del componente. Un usuario filtra por «terror», copia la URL y se la manda a un amigo, que ve la cartelera completa. ¿Qué cambio lo arregla?",
        options: [
          "Guardar el filtro en `localStorage`, así se mantiene aunque se recargue la página.",
          "Guardar el filtro en la query de la URL (`?genero=terror`) y leerlo desde `route.query`.",
          "Crear una ruta distinta para cada género, como `/terror` o `/comedia`.",
        ],
        answer: 1,
        explanation: "Lo que está en la URL viaja con el enlace y sobrevive a recargas y al botón «atrás». `localStorage` queda en el navegador de quien filtró, y una ruta por género no escala.",
      },
      { type: "h2", text: "Proteger rutas con guards" },
      {
        type: "term",
        term: "Guard de navegación",
        definition: "una función que el router ejecuta antes de cambiar de pantalla y que puede dejar pasar, cancelar o redirigir la navegación.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un guard es el control de entradas en la puerta de la sala: revisa tu entrada antes de dejarte pasar y, si no tienes, te manda a la boletería. Pero ojo: si alguien se mete por la salida de emergencia, el control de la puerta no lo ve. Eso es lo que verás en la advertencia de abajo.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// En la ruta: { path: '/cuenta', meta: { requiereSesion: true }, ... }

router.beforeEach((to) => {
  const sesion = useSesionStore()
  if (to.meta.requiereSesion && !sesion.activa) {
    return { name: 'login', query: { volver: to.fullPath } }
  }
  // no devolver nada deja pasar
})`,
      },
      {
        type: "p",
        text: "`meta` es un objeto libre donde marcas cada ruta, por ejemplo con `requiereSesion`. `beforeEach` corre antes de cada navegación: si la ruta pide sesión y no la hay, devuelve otra ruta y el router redirige. Guardar `volver` permite regresar a donde iba la persona después del login. Las rutas hijas heredan el `meta` del padre, así que proteger `/cuenta` protege `/cuenta/compras`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un guard solo mejora la experiencia: todo el código de tu app llega al navegador y cualquiera puede saltarse un guard. La seguridad real está en el servidor, que debe revisar la sesión y los permisos en **cada** petición a la API.",
      },
      {
        type: "p",
        text: "También hay guards dentro de un componente. `onBeforeRouteLeave` sirve para avisar «tienes cambios sin guardar»: si la función devuelve `false`, la navegación se cancela. Con TypeScript, puedes declarar qué campos acepta `meta` ampliando la interfaz `RouteMeta` de `vue-router`.",
      },
      {
        type: "try",
        prompt: "Un formulario de reseña no debe perder lo escrito si la persona toca otro enlace por error. Piensa qué guard usarías y qué devolvería.",
        answer: "`onBeforeRouteLeave(() => { if (hayCambios.value) return confirm('¿Salir sin guardar?') })`. Si la persona cancela, `confirm` devuelve `false` y la navegación se detiene. Si no hay cambios, no se devuelve nada y la navegación sigue.",
      },
      {
        type: "check",
        question: "Un compañero dice: «Las compras ya están protegidas, porque la ruta `/cuenta` tiene un guard». ¿Qué le respondes?",
        options: [
          "Tiene razón: sin pasar el guard, nadie puede ver las compras de otra cuenta.",
          "El guard solo evita mostrar la pantalla; la API de compras debe verificar la sesión.",
          "Debería duplicar el guard en `beforeResolve`, así una segunda revisión lo vuelve seguro.",
        ],
        answer: 1,
        explanation: "El código del navegador está en manos del usuario. Cualquiera puede pedir `/api/compras` con otra herramienta. Los guards ordenan la navegación; los permisos los decide el servidor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El guard usó un `useSesionStore()`: un dato que necesitan muchas pantallas. En la próxima lección vas a crear ese tipo de estado global con Pinia.",
      },
    ],
    keyTakeaways: [
      "`useRouter().push({ name })` navega desde el código; navegar por nombre resiste cambios de path.",
      "Guarda filtros y paginación en la query para que la URL se pueda compartir.",
      "`beforeEach` con `meta` redirige antes de mostrar una pantalla; las rutas hijas heredan el `meta`.",
      "Los guards mejoran la experiencia, pero la seguridad real la decide la API.",
    ],
  },
  {
    slug: "vue-pinia-estado-global",
    title: "Pinia: estado global",
    summary: "Crea stores de Pinia con estado, getters y acciones, úsalos sin perder reactividad con storeToRefs y decide qué estado merece ser global.",
    skillId: "vue",
    level: "intermedio",
    minutes: 9,
    module: "Apps con varias pantallas",
    objective: "crear un store de Pinia con estado, getters y acciones, usarlo sin perder reactividad y decidir qué estado merece ser global.",
    blocks: [
      {
        type: "p",
        text: "La sesión del usuario la necesitan el menú, el guard del router, la pantalla de compras y el botón de pagar. El carrito, el ícono de arriba y el resumen. Esos componentes están en ramas distintas del árbol. Pasarlo todo con props o `provide` se vuelve un enredo.",
      },
      {
        type: "term",
        term: "Store",
        definition: "un contenedor de estado global: datos, valores calculados y funciones para cambiarlos, que cualquier componente de la app puede usar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un store es como la caja de un negocio. Todos los empleados pueden mirar cuánto hay, pero solo se mueve dinero con operaciones registradas: cobrar, dar vuelto. Las acciones de un store son esas operaciones, y en las herramientas de desarrollo ves cada una registrada.",
      },
      { type: "h2", text: "Tu primer store" },
      {
        type: "code",
        lang: "typescript",
        code: `// stores/carrito.ts
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useCarritoStore = defineStore('carrito', () => {
  const items = ref<{ id: number; precio: number; cantidad: number }[]>([])
  const total = computed(() => items.value.reduce((s, i) => s + i.precio * i.cantidad, 0))

  function agregar(id: number, precio: number) {
    const item = items.value.find((i) => i.id === id)
    if (item) item.cantidad++
    else items.value.push({ id, precio, cantidad: 1 })
  }
  return { items, total, agregar }
})`,
      },
      {
        type: "p",
        text: "`defineStore('carrito', ...)` crea un store con un nombre único. Por dentro escribes lo que ya conoces: los `ref` son el **estado**, los `computed` son los **getters** y las funciones son las **acciones**. Devuelve todo el estado; si escondes un `ref`, las herramientas de desarrollo y el renderizado en servidor no lo verán. Antes de usarlo, instala Pinia en `main.ts` con `.use(createPinia())`.",
      },
      {
        type: "term",
        term: "Getter",
        definition: "en un store, un valor calculado a partir del estado, como el total del carrito. Es un `computed` que vive en el store.",
      },
      { type: "h2", text: "Usarlo sin perder reactividad" },
      {
        type: "code",
        lang: "vue",
        code: `<script setup lang="ts">
import { storeToRefs } from 'pinia'
const carrito = useCarritoStore()
const { items, total } = storeToRefs(carrito) // estado y getters: con storeToRefs
const { agregar } = carrito                   // acciones: directo
</script>

<template>
  <p>{{ items.length }} productos · $ {{ total }}</p>
  <button @click="agregar(7, 3000)">Agregar palomitas</button>
</template>`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "El error más común con Pinia: `const { total } = useCarritoStore()`. El store es reactivo, y al desestructurarlo copias el valor de ese instante, igual que con `reactive`. Usa `storeToRefs` para estado y getters, o escribe `carrito.total` directamente.",
      },
      {
        type: "check",
        question: "Cada vez que el usuario agrega un producto, el ícono del carrito sigue mostrando «0». El componente tiene `const { items } = useCarritoStore()`. ¿Qué cambias?",
        options: [
          "Nada: hay que recargar la página para que el ícono lea el store otra vez.",
          "`const { items } = storeToRefs(useCarritoStore())`, para que siga conectado.",
          "Mover `items` a un `ref` del componente y copiar ahí el valor del store.",
        ],
        answer: 1,
        explanation: "Desestructurar directamente copia el valor y pierde la conexión. `storeToRefs` convierte el estado y los getters en refs conectados al store, así el ícono se actualiza.",
      },
      { type: "h2", text: "Herramientas del store y buen diseño" },
      {
        type: "list",
        items: [
          "`carrito.$patch({ ... })` cambia varias cosas de una vez, en un solo registro de las herramientas de desarrollo.",
          "`carrito.$subscribe((cambio, estado) => ...)` avisa cada vez que cambia el estado; sirve para guardarlo en `localStorage`.",
          "`carrito.$reset()` vuelve al estado inicial en los stores escritos con opciones (`state`, `getters`, `actions`); en los de función como este, lo programas tú.",
        ],
      },
      {
        type: "p",
        text: "Crea un store por tema (sesión, carrito, preferencias), no uno gigante. Un store puede usar otro llamando a `useSesionStore()` dentro de una acción. Y no todo va a Pinia: el estado de un formulario o de una sola pantalla vive mejor en el componente o en un composable.",
      },
      {
        type: "compare",
        caption: "Dónde vive cada dato",
        columns: ["Ejemplo", "Dónde"],
        rows: [
          { label: "Lo usa un solo componente", values: ["Campos de un formulario", "ref en el componente"] },
          { label: "Lo usa un subárbol", values: ["Pestaña activa", "provide / inject"] },
          { label: "Lo usa toda la app", values: ["Sesión, carrito", "Store de Pinia"] },
          { label: "Viene del servidor", values: ["Cartelera, compras", "Librería de caché de datos"] },
        ],
      },
      {
        type: "p",
        text: "La última fila importa: para datos del servidor, con caché, recarga y estados de carga, conviene una librería pensada para eso, como Pinia Colada o TanStack Query. Reprogramarlo a mano dentro de un store es fuente frecuente de bugs.",
      },
      {
        type: "try",
        prompt: "Diseña en tu cabeza un `useSesionStore` con: el usuario (o `null`), si hay sesión activa, y las acciones para iniciar y cerrar sesión. ¿Qué es estado, qué es getter y qué es acción?",
        answer: "Estado: `const usuario = ref<Usuario | null>(null)`. Getter: `const activa = computed(() => usuario.value !== null)`. Acciones: `async function iniciar(email, clave) { usuario.value = await api.login(email, clave) }` y `function cerrar() { usuario.value = null }`. Se devuelven los cuatro.",
      },
      {
        type: "check",
        question: "Un compañero quiere guardar en Pinia el texto que se escribe en el buscador de una sola pantalla. ¿Qué le recomiendas?",
        options: [
          "Pinia, porque todo el estado de la app debería estar centralizado en un store.",
          "Un `ref` en el componente del buscador, porque nadie más lo usa; si se comparte, la URL.",
          "`localStorage`, para que el texto no se pierda nunca, aunque cierre el navegador.",
        ],
        answer: 1,
        explanation: "Lo global se justifica cuando varias partes lejanas de la app usan el dato. Un texto de búsqueda de una pantalla es estado local, y si debe poder compartirse, su lugar es la URL.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Implementar un `defineStore` mínimo en el ejercicio te va a mostrar cómo funciona por dentro. Después cierras el módulo con un toque de pulido: transiciones y animaciones.",
      },
    ],
    keyTakeaways: [
      "Pinia guarda estado global en stores: los `ref` son estado, los `computed` getters y las funciones acciones.",
      "Desestructura estado y getters con `storeToRefs`; las acciones, directo.",
      "Crea un store por tema y deja en los componentes el estado que no es global.",
      "Para datos del servidor, una librería de caché suele ser mejor que un store hecho a mano.",
    ],
    practice: ["vue-store-estilo-pinia"],
  },
  {
    slug: "vue-transiciones",
    title: "Transiciones y animaciones",
    summary: "Anima la entrada, salida y reordenamiento de elementos con Transition y TransitionGroup, con buen rendimiento y respetando a quien prefiere menos movimiento.",
    skillId: "vue",
    level: "intermedio",
    minutes: 6,
    module: "Apps con varias pantallas",
    objective: "animar la entrada, salida y reordenamiento de elementos con `<Transition>` y `<TransitionGroup>` respetando a quien prefiere menos movimiento.",
    blocks: [
      {
        type: "p",
        text: "Al agregar una entrada al carrito, el aviso «¡Agregada!» aparece de golpe y desaparece de golpe. Al quitar una película de favoritos, la lista salta. Funciona, pero la app se siente brusca. Una animación corta ayuda a entender qué cambió.",
      },
      {
        type: "term",
        term: "Transición",
        definition: "un cambio animado entre dos estados de un elemento, por ejemplo de invisible a visible, en lugar de un cambio instantáneo.",
      },
      { type: "h2", text: "Animar entradas y salidas" },
      {
        type: "code",
        lang: "vue",
        code: `<template>
  <Transition name="aviso">
    <p v-if="mostrarAviso" class="aviso">¡Entrada agregada!</p>
  </Transition>
</template>

<style>
.aviso-enter-active, .aviso-leave-active { transition: opacity .2s, transform .2s; }
.aviso-enter-from, .aviso-leave-to { opacity: 0; transform: translateY(-8px); }
</style>`,
      },
      {
        type: "p",
        text: "`<Transition>` envuelve un elemento que entra o sale con `v-if` o `v-show`. Vue le pone clases CSS en cada momento: `-enter-from` al empezar a entrar, `-enter-active` durante la entrada, y sus pares `-leave-` al salir. El prefijo es el `name`. Al salir, Vue espera a que termine la animación antes de quitar el elemento.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un telón de teatro: Vue no te deja sacar al actor del escenario hasta que el telón terminó de cerrarse. Tú escribes cómo se mueve el telón (el CSS) y Vue decide cuándo subirlo y bajarlo.",
      },
      {
        type: "check",
        question: "Pusiste `<Transition name=\"aviso\">` pero escribiste las clases como `.fade-enter-from`. No se anima nada. ¿Por qué?",
        options: [
          "Porque `Transition` solo funciona con `v-show` y no con elementos que usan `v-if`.",
          "Porque las clases se arman con el `name`: deberían ser `.aviso-enter-from`, etc.",
          "Porque falta `mode=\"out-in\"`, sin el cual Vue no aplica ninguna clase.",
        ],
        answer: 1,
        explanation: "Vue busca clases con el prefijo del `name`. Con `name=\"aviso\"` aplica `aviso-enter-from`; las clases `fade-` nunca se usan. Sin `name`, el prefijo es `v-`.",
      },
      { type: "h2", text: "Listas que se mueven" },
      {
        type: "code",
        lang: "vue",
        code: `<TransitionGroup name="lista" tag="ul">
  <li v-for="p in favoritas" :key="p.id">{{ p.titulo }}</li>
</TransitionGroup>

<style>
.lista-enter-from, .lista-leave-to { opacity: 0; }
.lista-move, .lista-enter-active, .lista-leave-active { transition: all .3s; }
.lista-leave-active { position: absolute; } /* deja que los demás se acomoden */
</style>`,
      },
      {
        type: "p",
        text: "`<TransitionGroup>` anima cada elemento de una lista que entra o sale, y con la clase `-move` anima también a los que cambian de lugar. Por eso cada hijo necesita su `:key`: es como Vue sabe quién se movió. Para cambiar de contenido en el mismo lugar, `mode=\"out-in\"` en `<Transition>` espera a que salga el viejo antes de mostrar el nuevo.",
      },
      {
        type: "compare",
        caption: "Qué animar",
        columns: ["Conviene", "Evita"],
        rows: [
          { label: "Propiedades", values: ["transform y opacity", "width, height, top, margin"] },
          { label: "Duración", values: ["Entre 150 y 300 ms", "Animaciones largas en acciones frecuentes"] },
          { label: "Movimiento reducido", values: ["Desactivar con prefers-reduced-motion", "Ignorar la preferencia del sistema"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Algunas personas se marean con el movimiento en pantalla y lo indican en su sistema. Respeta esa preferencia: dentro de `@media (prefers-reduced-motion: reduce)` pon `transition: none` en tus clases de animación.",
      },
      {
        type: "try",
        prompt: "Quieres que al cambiar de pantalla con el router la vista nueva aparezca con un fundido. Piensa qué elemento envolverías con `<Transition>`.",
        answer: "La vista del router. Se escribe `<RouterView v-slot=\"{ Component }\"><Transition name=\"fundido\" mode=\"out-in\"><component :is=\"Component\" /></Transition></RouterView>`. `RouterView` entrega el componente de la pantalla actual a través de un slot con alcance.",
      },
      {
        type: "check",
        question: "Una lista de 200 favoritos se anima animando `height` y se ve trabada en celulares. ¿Qué cambio ayuda más?",
        options: [
          "Hacer la animación más larga, para que cada cuadro tenga más tiempo de dibujarse.",
          "Animar `opacity` y `transform`, que se mueven sin recalcular el diseño de la página.",
          "Quitar las `key` de la lista, así Vue no tiene que seguir 200 elementos a la vez.",
        ],
        answer: 1,
        explanation: "Cambiar `height` obliga al navegador a recalcular la posición de todo lo que hay alrededor en cada cuadro. `transform` y `opacity` se animan de forma mucho más barata. Sin `key`, `TransitionGroup` ni siquiera funciona.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya tiene pantallas, estado global y animaciones. En el último módulo la preparas para el mundo real, empezando por entender cómo decide Vue qué actualizar y qué hacer cuando una pantalla se pone lenta.",
      },
    ],
    keyTakeaways: [
      "`<Transition>` anima elementos que entran o salen con `v-if` o `v-show` usando clases con el prefijo de `name`.",
      "`<TransitionGroup>` anima listas, incluidos los movimientos, y necesita `:key` en cada hijo.",
      "Anima `transform` y `opacity`, con duraciones cortas.",
      "Respeta `prefers-reduced-motion` desactivando las animaciones.",
    ],
  },
  {
    slug: "vue-rendimiento",
    title: "Rendimiento: cómo decide Vue qué actualizar",
    summary: "Entiende cómo rastrea Vue las dependencias y qué hace su compilador, mide antes de optimizar y elige la técnica que arregla una pantalla lenta.",
    skillId: "vue",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "explicar cómo rastrea Vue las dependencias y elegir la técnica que arregla una pantalla lenta después de medirla.",
    blocks: [
      {
        type: "p",
        text: "El panel de ventas de un cine carga 5.000 funciones y un gráfico. Al marcar una fila, la pantalla tarda en responder. Podrías empezar a probar trucos al azar, pero sin saber qué hace Vue por dentro y sin medir, es muy probable que optimices lo que no era el problema.",
      },
      { type: "h2", text: "Rastrear y disparar" },
      {
        type: "p",
        text: "Cuando un componente se dibuja, Vue ejecuta su render como un **efecto**. Cada dato reactivo que el render lee queda anotado: eso es **rastrear** (track). Cuando ese dato cambia, Vue vuelve a ejecutar los efectos anotados: eso es **disparar** (trigger). Por eso solo se redibujan los componentes que leyeron el dato que cambió.",
      },
      {
        type: "term",
        term: "Efecto",
        definition: "una función que Vue vuelve a ejecutar cuando cambian los datos reactivos que leyó. El render de un componente, un `computed` y un watcher son efectos.",
      },
      {
        type: "diagram",
        caption: "Leer anota la dependencia; escribir avisa solo a quienes la leyeron.",
        layout: "flow",
        nodes: [
          { label: "El render lee filas", sub: "track: se anota" },
          { label: "Mapa de dependencias", sub: "filas → [render de Tabla]", highlight: true },
          { label: "Alguien cambia filas", sub: "trigger" },
          { label: "Solo Tabla se redibuja", sub: "el resto no se toca" },
        ],
      },
      {
        type: "p",
        text: "Además, el compilador de plantillas marca qué partes son fijas y cuáles dependen de datos. Las fijas se crean una vez; al actualizar, Vue revisa solo las dinámicas. Por eso, en Vue, rara vez necesitas optimizar a mano: la mayor parte del trabajo ya está hecha.",
      },
      {
        type: "check",
        question: "Una pantalla tiene un `Encabezado` que muestra el nombre del usuario y una `Tabla` que muestra `filas`. Cambias una fila. ¿Qué se redibuja?",
        options: [
          "Toda la pantalla, porque cambió un dato y Vue redibuja el componente padre entero.",
          "Solo la `Tabla`, porque es el único componente cuyo render leyó `filas`.",
          "Nada hasta llamar a `nextTick`, que es lo que aplica los cambios pendientes.",
        ],
        answer: 1,
        explanation: "El render del `Encabezado` nunca leyó `filas`, así que no quedó anotado como dependiente. Vue redibuja solo los efectos que leyeron el dato modificado.",
      },
      { type: "h2", text: "Primero mide" },
      {
        type: "p",
        text: "Instala Vue DevTools, la extensión oficial para el navegador: su línea de tiempo muestra qué componentes se redibujan y cuánto tardan. El panel de rendimiento del navegador muestra tareas largas. Y analiza el tamaño del build: muchas veces la mejora grande es enviar menos JavaScript, no acelerar un componente.",
      },
      {
        type: "compare",
        caption: "Síntoma, causa probable y técnica",
        columns: ["Causa probable", "Técnica"],
        rows: [
          { label: "Lista enorme que traba el scroll", values: ["Miles de elementos en el DOM", "Virtualizar: dibujar solo las filas visibles"] },
          { label: "Datos grandes que se reemplazan enteros", values: ["Vue vuelve reactivo cada objeto interno", "shallowRef"] },
          { label: "Al marcar una fila se redibujan todas", values: ["Una prop que cambia para todas las filas", "Props estables o v-memo"] },
          { label: "La primera carga es lenta", values: ["Demasiado JavaScript al inicio", "Carga diferida con defineAsyncComponent"] },
        ],
      },
      {
        type: "code",
        lang: "vue",
        code: `<script setup lang="ts">
import { defineAsyncComponent, shallowRef } from 'vue'
const GraficoVentas = defineAsyncComponent(() => import('./GraficoVentas.vue'))
const filas = shallowRef<Funcion[]>([])
async function cargar() { filas.value = await api.funciones() } // reemplazo completo
</script>

<template>
  <FilaFuncion v-for="f in filas" :key="f.id" :fila="f" :marcada="f.id === marcadaId" />
  <GraficoVentas v-if="verGrafico" :datos="filas" />
</template>`,
      },
      {
        type: "p",
        text: "`shallowRef` solo vigila la asignación de `.value`, no cada objeto de adentro: con 5.000 filas ahorra mucha memoria. `defineAsyncComponent` descarga el gráfico solo cuando se muestra. Y la prop `:marcada` es un booleano por fila: al cambiar la selección, solo cambian dos filas. Si pasaras `:marcada-id` a todas, se redibujarían las 5.000.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Con `shallowRef`, cambiar algo de adentro (`filas.value[0].precio = 10`) **no** actualiza la pantalla. Reemplaza el array entero o llama a `triggerRef(filas)`. Deja un comentario en el código: quien venga después se va a sorprender.",
      },
      {
        type: "list",
        items: [
          "`v-once`: dibuja una parte una sola vez y nunca la actualiza.",
          "`v-memo=\"[dep]\"`: salta la actualización de una parte si esas dependencias no cambiaron.",
          "`<KeepAlive>`: mantiene en memoria pantallas o pestañas para no recrearlas al volver.",
          "`markRaw`: excluye de la reactividad objetos de librerías, como un mapa o un editor.",
        ],
      },
      {
        type: "try",
        prompt: "Una pantalla con pestañas «Cartelera», «Estrenos» y «Mis compras» vuelve a pedir los datos cada vez que cambias de pestaña y pierde el scroll. ¿Qué herramienta de la lista probarías?",
        answer: "`<KeepAlive>` alrededor del componente de la pestaña activa: los componentes ocultos quedan en memoria con su estado y su scroll, en lugar de destruirse y crearse de nuevo. A cambio, usan memoria: conviene limitarlo con `max` si son muchas.",
      },
      {
        type: "check",
        question: "Un listado de 10.000 comentarios tarda varios segundos en aparecer. ¿Qué ataca la causa?",
        options: [
          "Envolver cada comentario en `v-memo`, para que Vue no tenga que crearlo dos veces.",
          "Virtualizar la lista o paginarla, para que el DOM tenga solo lo visible.",
          "Cambiar todos los `ref` por `reactive`, que sigue mejor los arrays grandes.",
        ],
        answer: 1,
        explanation: "Ninguna optimización compensa crear 10.000 elementos en el DOM. Virtualizar (por ejemplo, con `useVirtualList` de VueUse) o paginar reduce lo que existe en la página. `v-memo` ayuda con las actualizaciones, no con la carga inicial.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En el ejercicio vas a construir un mini sistema de reactividad con `track` y `trigger`. Después verás otra forma de que una app cargue rápido: generar el HTML en el servidor con Nuxt.",
      },
    ],
    keyTakeaways: [
      "Vue anota qué datos lee cada efecto (track) y vuelve a ejecutar solo esos efectos cuando cambian (trigger).",
      "Mide con Vue DevTools y el navegador antes de optimizar.",
      "Virtualiza listas enormes, usa `shallowRef` para datos grandes y carga diferida para lo pesado.",
      "Props estables por fila evitan redibujar toda una lista al cambiar la selección.",
    ],
    practice: ["vue-mini-reactividad"],
  },
  {
    slug: "vue-nuxt-ssr-y-hidratacion",
    title: "Nuxt, SSR e hidratación",
    summary: "Decide si tu proyecto necesita Nuxt, entiende SSR e hidratación, carga datos con useFetch sin duplicar peticiones y evita errores de hidratación.",
    skillId: "vue",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "decidir si un proyecto necesita Nuxt, cargar datos con `useFetch` sin duplicar peticiones y evitar errores de hidratación.",
    blocks: [
      {
        type: "p",
        text: "La app de tu cine es una SPA: el servidor envía un HTML casi vacío y JavaScript dibuja todo. En un celular lento, la persona ve una pantalla en blanco unos segundos. Y cuando alguien comparte una película en redes, la vista previa sale vacía, porque el HTML no tiene el título ni la descripción.",
      },
      {
        type: "term",
        term: "SSR (renderizado en el servidor)",
        definition: "generar el HTML completo de la página en el servidor, para que el navegador lo muestre de inmediato, antes de que cargue el JavaScript.",
      },
      {
        type: "term",
        term: "Hidratación",
        definition: "el paso en que Vue, ya en el navegador, toma el HTML que llegó del servidor y le conecta los eventos y la reactividad, sin volver a dibujarlo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mueble que llega armado en lugar de en una caja con piezas. Lo puedes usar enseguida (el HTML del servidor). Después viene el técnico y le conecta la luz y los motores (la hidratación). Si el mueble que llegó no coincide con el plano del técnico, tiene que desarmar partes: eso es un error de hidratación.",
      },
      { type: "h2", text: "Nuxt: Vue con servidor incluido" },
      {
        type: "p",
        text: "**Nuxt** es el framework oficial para hacer SSR con Vue. Arma las rutas a partir de archivos (`app/pages/peliculas/[id].vue` responde a `/peliculas/42`), importa solos tus componentes y composables, y trae un servidor donde escribir tu API en `server/api/`. Lo que ya sabes de Vue sigue valiendo.",
      },
      {
        type: "code",
        lang: "vue",
        code: `<!-- app/pages/peliculas/[id].vue -->
<script setup lang="ts">
const route = useRoute()
const { data: peli, error } = await useFetch(() => \`/api/peliculas/\${route.params.id}\`)
useSeoMeta({ title: () => peli.value?.titulo ?? 'Película' })
</script>

<template>
  <p v-if="error">No encontramos esta película.</p>
  <h1 v-else-if="peli">{{ peli.titulo }}</h1>
</template>`,
      },
      {
        type: "p",
        text: "`useFetch` pide los datos en el servidor, los incluye en el HTML y, al hidratar, el navegador los **reutiliza** en lugar de pedirlos otra vez. Si usaras `fetch` a secas en el `setup`, la petición se haría dos veces: una en el servidor y otra en el navegador. `useSeoMeta` pone el título en el HTML, y la vista previa en redes ya no sale vacía.",
      },
      {
        type: "check",
        question: "En una página de Nuxt alguien escribió `const datos = await fetch('/api/cartelera').then(r => r.json())` en el `setup`. ¿Qué problema tiene?",
        options: [
          "Ninguno: Nuxt intercepta todos los `fetch` del `setup` y guarda su resultado.",
          "Se pide en el servidor y otra vez en el navegador al hidratar; `useFetch` evita la duplicada.",
          "`fetch` no existe en el servidor de Nuxt, así que la página falla antes de mostrarse.",
        ],
        answer: 1,
        explanation: "El `setup` corre en el servidor y otra vez en el navegador. `useFetch` (o `useAsyncData`) guarda el resultado del servidor en la página para que el navegador lo reutilice.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Todo lo que devuelve `useFetch` viaja dentro del HTML y cualquiera puede verlo en el código fuente. Nunca traigas datos que el usuario no deba ver pensando en «ocultarlos» después en la plantilla. Filtra en el servidor.",
      },
      { type: "h2", text: "Errores de hidratación" },
      {
        type: "p",
        text: "Si el HTML del servidor y el del navegador no coinciden, Vue avisa con un **hydration mismatch** y corrige la página, con parpadeos y trabajo extra. Las causas típicas: mostrar `new Date()` o `Math.random()`, leer `window` o `localStorage` mientras se dibuja, o HTML inválido, como un `<div>` dentro de un `<p>`.",
      },
      {
        type: "compare",
        caption: "Causa y solución de errores de hidratación",
        columns: ["Por qué falla", "Solución"],
        rows: [
          { label: "Hora actual en la plantilla", values: ["El servidor y el navegador dan horas distintas", "Calcularla en onMounted o mostrarla en <ClientOnly>"] },
          { label: "localStorage al dibujar", values: ["No existe en el servidor", "Leerlo en onMounted"] },
          { label: "Ids generados al azar", values: ["Cada lado genera otro", "Usar useId()"] },
        ],
      },
      {
        type: "p",
        text: "En el servidor, un mismo proceso atiende a muchas personas. Por eso nunca guardes estado de usuario en una variable a nivel de módulo: el carrito de una persona podría verse en la página de otra. Nuxt crea una instancia de Pinia por petición, y `useState` sirve para estado simple compartido entre servidor y navegador.",
      },
      {
        type: "try",
        prompt: "Decide si usarías Nuxt para: (1) un panel interno de ventas detrás de un login, (2) el sitio público de la cartelera, que debe aparecer en buscadores.",
        answer: "(1) Probablemente no: nadie lo busca en Google y una SPA con Vite es más simple de operar. (2) Sí: el HTML del servidor carga rápido, se indexa bien y las vistas previas en redes muestran la película. Con `routeRules` en Nuxt puedes incluso mezclar: generar la cartelera al publicar y dibujar el panel solo en el navegador.",
      },
      {
        type: "check",
        question: "En una página de Nuxt aparece «Hydration mismatch» en una línea que muestra «Hace 3 minutos». ¿Cuál es la causa probable?",
        options: [
          "Que Nuxt no soporta textos que mezclan números y palabras en la misma línea.",
          "Que el texto usa la hora actual, distinta en el servidor y en el navegador al hidratar.",
          "Que falta `await` en `useFetch`, y el navegador muestra el texto antes de tener los datos.",
        ],
        answer: 1,
        explanation: "El servidor calculó «hace 3 minutos» y el navegador, unos segundos después, puede calcular otro valor. Calcula los tiempos relativos en el navegador después de montar, o muestra una fecha fija desde el servidor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con o sin Nuxt, tu app tiene que seguir funcionando después de cada cambio. En la próxima lección vas a escribir tests de componentes, stores y composables.",
      },
    ],
    keyTakeaways: [
      "SSR genera el HTML en el servidor; la hidratación le conecta eventos y reactividad en el navegador.",
      "Nuxt suma rutas por archivos, auto-importaciones y un servidor para tu API.",
      "`useFetch` evita pedir los datos dos veces, pero todo lo que devuelve queda visible en el HTML.",
      "Evita la hora actual, el azar y `window` durante el render para no causar errores de hidratación.",
    ],
  },
  {
    slug: "vue-testing-con-vitest-y-vue-test-utils",
    title: "Testing con Vitest y Vue Test Utils",
    summary: "Prueba componentes, stores y composables de Vue con Vitest y Vue Test Utils: montar, interactuar, esperar el render y simular la red.",
    skillId: "vue",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests de componentes, stores y composables con Vitest y Vue Test Utils, simulando la red sin tocarla.",
    blocks: [
      {
        type: "p",
        text: "Cambiaste el cálculo del total del carrito para aplicar un descuento. Funciona en la pantalla que probaste, pero rompió el botón de pagar en otra que no abriste. Te enteras por un cliente enojado. Los tests automáticos revisan esas pantallas por ti cada vez que cambias algo.",
      },
      {
        type: "term",
        term: "Vitest",
        definition: "una herramienta que ejecuta tests de JavaScript. Usa la misma configuración que Vite, así que entiende archivos `.vue` y TypeScript sin pasos extra.",
      },
      {
        type: "term",
        term: "Vue Test Utils",
        definition: "la librería oficial para montar un componente en un test, interactuar con él (hacer clic, escribir) y revisar lo que muestra.",
      },
      { type: "h2", text: "Probar un componente" },
      {
        type: "code",
        lang: "typescript",
        code: `import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SelectorCantidad from './SelectorCantidad.vue'

describe('SelectorCantidad', () => {
  it('avisa el nuevo valor al tocar +', async () => {
    const wrapper = mount(SelectorCantidad, { props: { modelValue: 1 } })
    await wrapper.get('[data-test="sumar"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[2]])
  })
  it('desactiva − en el mínimo', () => {
    const wrapper = mount(SelectorCantidad, { props: { modelValue: 1 } })
    expect(wrapper.get('[data-test="restar"]').attributes('disabled')).toBeDefined()
  })
})`,
      },
      {
        type: "p",
        text: "`mount` crea el componente con las props que le pases. `get` busca un elemento y falla con un mensaje claro si no existe. `trigger('click')` simula el clic y devuelve una promesa que espera el siguiente redibujo, por eso lleva `await`. `emitted` muestra qué eventos emitió el componente y con qué datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un test de componente es como un cliente misterioso: entra a la tienda, toca los botones como cualquier persona y anota lo que ve. No abre la caja registradora ni revisa el depósito. Si el test depende de detalles internos, se rompe cada vez que reorganizas la tienda aunque todo funcione.",
      },
      {
        type: "check",
        question: "Un test hace `wrapper.get('button').trigger('click')` sin `await` y luego revisa el texto, que todavía muestra el valor viejo. ¿Por qué?",
        options: [
          "Porque `trigger` no funciona con botones, solo con inputs y formularios.",
          "Porque Vue actualiza el DOM un instante después; hay que esperar con `await` a `trigger`.",
          "Porque hay que llamar a `mount` otra vez para que el wrapper lea el estado nuevo.",
        ],
        answer: 1,
        explanation: "Vue agrupa los cambios y redibuja después. `await trigger(...)` espera ese redibujo. Para promesas de tu propio código, como una petición simulada, se usa `await flushPromises()`.",
      },
      { type: "h2", text: "Stores, router y red" },
      {
        type: "list",
        items: [
          "Para probar un **store**: crea una Pinia nueva antes de cada test con `setActivePinia(createPinia())` y llama a sus acciones.",
          "Para un **componente que usa un store**: `createTestingPinia` de `@pinia/testing` te deja fijar el estado inicial y espiar las acciones.",
          "Para el **router**: pasa el router en `global.plugins` o reemplaza `RouterLink` con `stubs`.",
          "Para la **red**: MSW intercepta las peticiones y responde lo que definas, sin tocar tu código.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { beforeEach, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCarritoStore } from './carrito'

beforeEach(() => setActivePinia(createPinia())) // estado limpio en cada test

it('suma la cantidad si el producto ya estaba', () => {
  const carrito = useCarritoStore()
  carrito.agregar(7, 3000)
  carrito.agregar(7, 3000)
  expect(carrito.items).toEqual([{ id: 7, precio: 3000, cantidad: 2 }])
  expect(carrito.total).toBe(6000)
})`,
      },
      {
        type: "term",
        term: "MSW (Mock Service Worker)",
        definition: "una librería que intercepta las peticiones de red en tests y en desarrollo y devuelve respuestas que tú defines por URL.",
      },
      {
        type: "p",
        text: "Un composable que solo usa `ref` y `computed` se prueba llamándolo directamente. Si usa `onMounted` o `inject`, necesita un componente: lo montas dentro de uno mínimo de prueba y, al final, lo desmontas para comprobar que limpió lo que conectó.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: buscar elementos por clases CSS o leer `wrapper.vm` para ver variables internas. Al cambiar un estilo o renombrar una variable, el test se rompe aunque la app funcione. Busca por texto visible, rol o un atributo `data-test`, y revisa lo que la persona ve.",
      },
      {
        type: "try",
        prompt: "Piensa dos tests para el formulario de registro de la lección de `v-model`. ¿Qué haría cada uno y qué revisaría?",
        answer: "Uno: escribir un email sin «@», salir del campo y revisar que aparece «Escribe un email válido». Dos: completar bien el formulario, simular la API con MSW, hacer clic dos veces en «Crear cuenta» y revisar que llegó una sola petición. Los dos actúan como una persona y miran el resultado.",
      },
      {
        type: "check",
        question: "Los tests de un store pasan solos, pero fallan si se ejecutan todos juntos: uno ve productos que agregó otro. ¿Qué falta?",
        options: [
          "Ejecutarlos en otro orden, de modo que el que agrega productos corra al final.",
          "Crear una Pinia nueva en `beforeEach` con `setActivePinia(createPinia())`.",
          "Usar `createTestingPinia` en el test del store, que limpia el estado entre tests.",
        ],
        answer: 1,
        explanation: "Sin una Pinia nueva, todos los tests comparten el mismo store y su estado. `createTestingPinia` es para probar componentes: convierte las acciones en espías y no ejecutaría la lógica real del store.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los tests cuidan que tu app haga lo que debe. En la próxima lección te ocupas de que no haga lo que no debe: los agujeros de seguridad propios de una app Vue.",
      },
    ],
    keyTakeaways: [
      "Vitest ejecuta los tests con la configuración de Vite; Vue Test Utils monta e interactúa con componentes.",
      "Espera los redibujos con `await` y las promesas de tu código con `flushPromises`.",
      "Prueba stores con una Pinia nueva por test y simula la red con MSW.",
      "Revisa lo que ve la persona, no los detalles internos del componente.",
    ],
  },
  {
    slug: "vue-seguridad-xss-y-secretos",
    title: "Seguridad: XSS, v-html y secretos",
    summary: "Muestra contenido de usuarios sin abrir un XSS: qué protege Vue, por qué v-html es peligroso, cómo validar URLs y por qué VITE_ no es secreto.",
    skillId: "vue",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "mostrar contenido de usuarios sin abrir un XSS, validar URLs dinámicas y mantener los secretos fuera del bundle.",
    blocks: [
      {
        type: "p",
        text: "Tu cine permite dejar reseñas. Alguien escribe como reseña: `<img src=x onerror=\"robarSesion()\">`. Si tu app inserta ese texto como HTML, el código se ejecuta en el navegador de cada persona que lea la reseña, con su sesión abierta. Es uno de los ataques más comunes en la web.",
      },
      {
        type: "term",
        term: "XSS (Cross-Site Scripting)",
        definition: "un ataque en el que alguien logra que tu página ejecute su código en el navegador de otras personas, por ejemplo para robar su sesión.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un cartel de anuncios en un edificio donde cualquiera puede pegar papeles. Si el portero pega los papeles tal como llegan, alguien puede pegar una «orden del administrador» falsa. Vue, por defecto, pone cada papel dentro de un sobre transparente: se lee, pero no se toma como orden.",
      },
      { type: "h2", text: "Lo que Vue protege y lo que no" },
      {
        type: "p",
        text: "Todo lo que muestras con `{{ }}` o con `:atributo` se **escapa**: el texto `<img ...>` aparece tal cual en pantalla, como letras, y no se ejecuta. Esa protección se pierde con `v-html`, que inserta el contenido como HTML real. Vue no lo limpia por ti.",
      },
      {
        type: "term",
        term: "Escapar",
        definition: "convertir caracteres especiales como `<` en texto inofensivo, para que el navegador los muestre en lugar de interpretarlos como código.",
      },
      {
        type: "code",
        lang: "vue",
        code: `<script setup lang="ts">
import DOMPurify from 'dompurify'
import { marked } from 'marked'
const { resena } = defineProps<{ resena: string }>()

const htmlSeguro = computed(() =>
  DOMPurify.sanitize(marked.parse(resena, { async: false }), {
    ALLOWED_TAGS: ['p', 'strong', 'em', 'ul', 'li', 'a'], ALLOWED_ATTR: ['href'],
  }),
)
</script>

<template>
  <div v-html="htmlSeguro" /> <!-- ❌ nunca v-html="resena" -->
</template>`,
        caption: "Si necesitas HTML (por ejemplo, Markdown), límpialo con una lista estricta de etiquetas.",
      },
      {
        type: "p",
        text: "Si no necesitas formato, no uses `v-html`: muestra el texto con `{{ }}`. Si lo necesitas, por ejemplo porque las reseñas aceptan Markdown, **sanitiza** con una librería como DOMPurify y una lista corta de etiquetas permitidas. Y sanitiza también en el servidor al guardar, porque otras apps pueden mostrar el mismo contenido.",
      },
      {
        type: "check",
        question: "En una revisión de código ves `<p v-html=\"comentario.texto\" />`, y el texto lo escribe cualquier usuario sin formato especial. ¿Qué sugieres?",
        options: [
          "Dejarlo: Vue sanitiza automáticamente todo lo que pasa por `v-html`.",
          "Cambiarlo por `<p>{{ comentario.texto }}</p>`, que escapa el contenido.",
          "Agregar `.trim` al `v-html`, para que quite los espacios y las etiquetas sobrantes.",
        ],
        answer: 1,
        explanation: "Vue no limpia lo que pasa por `v-html`. Si el texto no necesita formato, la interpolación con `{{ }}` lo escapa y elimina el riesgo por completo.",
      },
      { type: "h2", text: "URLs y plantillas: dos agujeros menos obvios" },
      {
        type: "code",
        lang: "typescript",
        code: `export function urlSegura(valor: string): string {
  try {
    const url = new URL(valor, window.location.origin)
    return ['http:', 'https:', 'mailto:'].includes(url.protocol) ? url.href : '#'
  } catch {
    return '#'
  }
}
// <a :href="urlSegura(perfil.web)">Mi web</a>`,
      },
      {
        type: "p",
        text: "`:href=\"perfil.web\"` parece inocente, pero si el valor es `javascript:robarSesion()`, el enlace ejecuta código al hacer clic. Vue no filtra protocolos: valida con una lista de los permitidos, como hace `urlSegura`. Otro agujero: nunca uses texto de usuarios como plantilla de Vue. Si escribieran `{{ ... }}`, Vue lo evaluaría como código.",
      },
      { type: "h2", text: "Secretos y sesión" },
      {
        type: "list",
        items: [
          "Las variables de entorno con prefijo `VITE_` se copian dentro del JavaScript que descarga el navegador: cualquiera puede leerlas. Nunca pongas ahí claves privadas.",
          "En Nuxt, solo `runtimeConfig.public` llega al navegador; el resto queda en el servidor.",
          "Para la sesión, prefiere cookies `HttpOnly`, `Secure` y `SameSite` antes que un token en `localStorage`, que cualquier XSS puede leer.",
          "Una Content Security Policy (CSP) estricta limita qué scripts puede ejecutar la página, y frena muchos XSS aunque se te escape uno.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: poner la clave de una API de pagos en `VITE_PAGOS_KEY` «porque el `.env` no se sube a Git». El `.env` no se sube, pero su valor sí se incrusta en el bundle publicado. Las llamadas con claves privadas van siempre desde tu servidor.",
      },
      {
        type: "try",
        prompt: "Revisa este fragmento como si fueras de seguridad: `<a :href=\"evento.link\">Más info</a>` y `<div v-html=\"evento.descripcion\" />`, donde los eventos los cargan organizadores externos. ¿Qué cambiarías?",
        answer: "El enlace pasa por `urlSegura(evento.link)` para bloquear `javascript:`. La descripción se muestra con `{{ }}` si no necesita formato; si lo necesita, se sanitiza con DOMPurify y una lista de etiquetas, y también se limpia en el servidor al guardarla.",
      },
      {
        type: "check",
        question: "Tu app llama a una API de clima que exige una clave privada. ¿Dónde debe estar la clave?",
        options: [
          "En `VITE_CLIMA_KEY`, porque las variables de entorno no llegan al navegador.",
          "En tu servidor (o una ruta de servidor de Nuxt), que llama a la API de clima.",
          "En el código, pero ofuscada para que nadie pueda reconocerla al leer el bundle.",
        ],
        answer: 1,
        explanation: "Todo lo que llega al navegador es público, incluidas las variables `VITE_` y el código ofuscado. Un servidor intermedio guarda la clave y, de paso, puede limitar cuántas llamadas se hacen.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya es más segura. Falta el último paso: publicarla. En la próxima lección generas el build, lo despliegas y repasas los errores más comunes de Vue.",
      },
    ],
    keyTakeaways: [
      "Vue escapa `{{ }}` y `:atributo`, pero `v-html` inserta HTML sin limpiar.",
      "Si necesitas HTML de usuarios, sanitiza con DOMPurify y una lista estricta, también en el servidor.",
      "Valida los protocolos de URLs dinámicas: Vue no bloquea `javascript:`.",
      "Las variables `VITE_` son públicas; los secretos viven solo en el servidor.",
    ],
  },
  {
    slug: "vue-build-despliegue-y-errores-comunes",
    title: "Build, despliegue y errores comunes",
    summary: "Genera el build de producción, despliega una SPA sin 404 al recargar, configura variables de entorno y repasa los errores más comunes en Vue.",
    skillId: "vue",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "generar el build, desplegar una SPA sin 404 al recargar, configurar variables de entorno y revisar los errores más comunes.",
    blocks: [
      {
        type: "p",
        text: "Subiste tu app al hosting y la página de inicio funciona. Pero alguien entra directo a `/peliculas/42` y ve «404 Not Found». Otro usuario dice que, después de tu última actualización, sigue viendo la versión vieja. Publicar bien tiene sus propias reglas.",
      },
      { type: "h2", text: "Del código al build" },
      {
        type: "code",
        lang: "bash",
        code: `npm run type-check   # revisa los tipos de .ts y .vue (vue-tsc)
npm run build        # genera la carpeta dist/
npx vite preview     # sirve dist/ en tu compu, como en producción`,
      },
      {
        type: "p",
        text: "`npm run build` compila las plantillas, junta y comprime el código y lo divide en partes por pantalla. El resultado es la carpeta `dist/`: archivos estáticos que puede servir cualquier hosting. Los nombres llevan un código único, como `index-a1b2c3.js`, que cambia con cada versión.",
      },
      {
        type: "term",
        term: "Build",
        definition: "la versión de tu app preparada para publicar: el código convertido, comprimido y dividido en archivos estáticos listos para que un servidor los entregue.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El código único en el nombre es como la fecha en el envase de la leche. El navegador puede guardar el archivo por mucho tiempo, porque si cambia el contenido, cambia el nombre y sabe que es otro producto. El único archivo que no debe quedar guardado es `index.html`, la «góndola» que indica qué envases hay hoy.",
      },
      { type: "h2", text: "El 404 al recargar" },
      {
        type: "p",
        text: "Con `createWebHistory`, la URL `/peliculas/42` existe solo para Vue Router, no como archivo en el servidor. Si alguien entra directo, el servidor busca ese archivo, no lo encuentra y responde 404. La solución es una regla de **fallback**: para cualquier ruta que no sea un archivo, devolver `index.html` y dejar que el router decida.",
      },
      {
        type: "code",
        lang: "nginx",
        code: `location / {
  try_files $uri $uri/ /index.html;   # si no es un archivo, entrega la app
}`,
        caption: "La regla de fallback en nginx; los hostings estáticos tienen una opción equivalente.",
      },
      {
        type: "check",
        question: "Tras desplegar, el inicio carga bien, pero recargar en `/cuenta/compras` da 404. ¿Qué falta?",
        options: [
          "Volver a ejecutar `npm run build`, porque esa ruta no se generó en el primer build.",
          "Configurar el servidor para devolver `index.html` en cualquier ruta que no sea un archivo.",
          "Cambiar todas las rutas a minúsculas, porque el servidor distingue mayúsculas.",
        ],
        answer: 1,
        explanation: "Al recargar, el pedido va al servidor, que no tiene un archivo `/cuenta/compras`. Con el fallback entrega `index.html`, la app arranca y Vue Router muestra la pantalla correcta. La alternativa sin configuración es `createWebHashHistory`, con URLs del estilo `/#/cuenta/compras`.",
      },
      { type: "h2", text: "Variables de entorno" },
      {
        type: "p",
        text: "La dirección de tu API no es la misma en desarrollo y en producción. Vite lee archivos como `.env.development` y `.env.production`, y expone en el código solo las variables que empiezan con `VITE_`, a través de `import.meta.env.VITE_API_URL`. Recuerda la lección anterior: esas variables son públicas. Si tu app no está en la raíz del dominio, ajusta `base` en `vite.config.ts`.",
      },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un valor de configuración que cambia según dónde corre la app (desarrollo, pruebas, producción) y se define fuera del código.",
      },
      { type: "h2", text: "Los errores más comunes en Vue" },
      {
        type: "compare",
        caption: "Síntoma y causa de los errores que más se repiten",
        columns: ["Síntoma", "Causa y arreglo"],
        rows: [
          { label: "Olvidar .value", values: ["El número no cambia o muestra [object Object]", "En el script, un ref se lee con .value"] },
          { label: "Desestructurar estado", values: ["La pantalla deja de actualizarse", "toRefs o storeToRefs"] },
          { label: "key con el índice", values: ["Datos o foco en la fila equivocada", "Usar un id estable"] },
          { label: "Modificar una prop", values: ["Aviso en consola y datos desfasados", "Emitir un evento o defineModel"] },
          { label: "Datos solo en onMounted", values: ["Al cambiar de id se ve lo anterior", "watch o composable con getter"] },
        ],
      },
      {
        type: "list",
        items: [
          "En CI, ejecuta al menos el chequeo de tipos, el linter, los tests y el build antes de cada despliegue.",
          "Mantén Vue y sus librerías al día: las correcciones de seguridad llegan en versiones de parche.",
          "Revisa la consola en desarrollo: Vue avisa de muchos de estos errores antes de que lleguen a producción.",
        ],
      },
      {
        type: "try",
        prompt: "Arma la lista de pasos que debería correr tu CI antes de publicar una versión nueva de la app del cine, en orden.",
        answer: "1) Instalar dependencias con el lockfile (`npm ci`). 2) Chequeo de tipos (`npm run type-check`). 3) Linter. 4) Tests (`npm run test:unit`). 5) Build (`npm run build`). 6) Publicar `dist/` con la regla de fallback y sin caché para `index.html`. Si un paso falla, no se publica.",
      },
      {
        type: "check",
        question: "Después de publicar, algunos usuarios siguen viendo la versión anterior por horas. Los archivos JS tienen nombres con código único. ¿Qué revisas primero?",
        options: [
          "Que `index.html` no quede guardado en caché por mucho tiempo, porque apunta a los JS nuevos.",
          "Que los archivos JS no tengan código en el nombre, porque eso impide que el navegador los actualice.",
          "Que el build se haya hecho con `npm run dev`, que genera archivos que se cachean de más.",
        ],
        answer: 0,
        explanation: "Los JS con código único pueden guardarse en caché sin problema, porque cada versión tiene otros nombres. Pero si el navegador guarda un `index.html` viejo, sigue pidiendo los archivos viejos. `index.html` debe revalidarse en cada visita.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes construir, probar, proteger y publicar una app Vue en un equipo real. Para seguir, la ruta de TypeScript te ayuda a tipar componentes más complejos y la de Testing profundiza en tests de punta a punta.",
      },
    ],
    keyTakeaways: [
      "`npm run build` genera `dist/` con archivos estáticos cuyos nombres cambian en cada versión.",
      "Con `createWebHistory`, el servidor necesita un fallback a `index.html` para no dar 404 al recargar.",
      "Las variables `VITE_` cambian según el entorno, pero son públicas.",
      "Los errores más comunes (olvidar `.value`, desestructurar, `key` con índice, mutar props) se evitan con lo que viste en la ruta.",
    ],
  },
];

export default lessons;
