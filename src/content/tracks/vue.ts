import type { Track } from "../types";

const track: Track = {
  slug: "vue",
  title: "Vue 3 de cero a producción",
  description:
    "Aprende Vue 3.5 a fondo: reactividad, Composition API, componentes, Vue Router, Pinia, rendimiento, testing con Vitest, Nuxt y seguridad.",
  kind: "tecnologia",
  icon: "💚",
  skillIds: ["vue"],
  lessons: [
    // ───────────────────────── Fundamentos ─────────────────────────
    {
      slug: "vue-modelo-mental-vite-y-componentes-sfc",
      title: "Modelo mental, Vite y componentes de archivo único",
      summary:
        "Descubre cómo piensa Vue: plantillas declarativas, reactividad, componentes .vue con script setup y un proyecto moderno con Vite y TypeScript.",
      skillId: "vue",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Vue es un framework **progresivo**: puedes usarlo para animar un único widget de una página existente o para construir una aplicación completa con router, estado global y renderizado en servidor. Su núcleo se apoya en dos ideas: una **plantilla declarativa** que describe la interfaz en función del estado, y un sistema de **reactividad** que detecta qué estado cambió y actualiza solo las partes afectadas del DOM.",
        },
        { type: "h2", text: "Crear un proyecto" },
        {
          type: "p",
          text: "La herramienta oficial es `create-vue`, que genera un proyecto con **Vite** como servidor de desarrollo y empaquetador. Durante la creación te pregunta si quieres TypeScript, Vue Router, Pinia, Vitest, Playwright y ESLint. Para un proyecto profesional, responde que sí a casi todo.",
        },
        {
          type: "code",
          lang: "bash",
          code: `npm create vue@latest tienda
cd tienda
npm install
npm run dev        # servidor con recarga en caliente (HMR)
npm run build      # build de producción en dist/
npm run test:unit  # Vitest`,
        },
        { type: "h2", text: "Componentes de archivo único (SFC)" },
        {
          type: "p",
          text: "Un archivo `.vue` agrupa la lógica, la plantilla y los estilos de un componente. El compilador de Vue lo transforma en JavaScript optimizado en tiempo de build. La forma recomendada de escribir la lógica es `<script setup>`, una sintaxis compacta de la **Composition API**: todo lo que declaras en el script está disponible directamente en la plantilla.",
        },
        {
          type: "code",
          lang: "vue",
          code: `<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{ nombre: string; precio: number }>()
const cantidad = ref(1)
const total = computed(() => props.precio * cantidad.value)
</script>

<template>
  <article class="tarjeta">
    <h3>{{ nombre }}</h3>
    <p>{{ total.toFixed(2) }} €</p>
    <button @click="cantidad++">Añadir otra</button>
  </article>
</template>

<style scoped>
.tarjeta { padding: 1rem; border-radius: 8px; }
</style>`,
          caption: "Un SFC con script setup, plantilla y estilos con alcance.",
        },
        {
          type: "p",
          text: "Observa dos detalles. En el script, un `ref` se lee con `.value`; en la plantilla Vue lo **desenvuelve automáticamente**, así que escribes `cantidad++` sin `.value`. Y `<style scoped>` añade un atributo único a los elementos del componente para que sus estilos no se filtren a otros.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Instala la extensión oficial **Vue - Official** (antes Volar) en tu editor. Aporta autocompletado y verificación de tipos dentro de las plantillas, y `vue-tsc` hace lo mismo en CI.",
        },
        { type: "h2", text: "Options API frente a Composition API" },
        {
          type: "p",
          text: "Vue 2 popularizó la **Options API**, donde un componente es un objeto con `data`, `methods`, `computed` y `watch`. Sigue siendo válida y estará soportada, pero la **Composition API** agrupa el código por funcionalidad en lugar de por tipo de opción, se tipa mucho mejor con TypeScript y permite extraer lógica reutilizable en funciones llamadas *composables*. En proyectos nuevos, usa Composition API con `<script setup>`.",
        },
        { type: "h2", text: "Arranque de la aplicación" },
        {
          type: "code",
          lang: "typescript",
          code: `// src/main.ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

createApp(App).use(createPinia()).use(router).mount('#app')`,
        },
        {
          type: "p",
          text: "`createApp` crea una instancia de aplicación aislada; `use` instala plugins (router, Pinia, librerías de UI) y `mount` la conecta a un elemento del HTML. Puedes tener varias aplicaciones en la misma página, cada una con su propia configuración.",
        },
        { type: "h2", text: "Cómo organizar el proyecto" },
        {
          type: "list",
          items: [
            "Agrupa por funcionalidad: `src/features/carrito/` con sus componentes, composables y store.",
            "Nombra los componentes en PascalCase y con al menos dos palabras (`TarjetaProducto.vue`) para no chocar con etiquetas HTML.",
            "Mantén los componentes pequeños: si un SFC supera las 200 líneas, divide la plantilla o extrae un composable.",
            "Activa TypeScript estricto y ejecuta `vue-tsc --noEmit` en CI.",
          ],
        },
        { type: "h2", text: "Qué ocurre en el build" },
        {
          type: "p",
          text: "Durante el desarrollo, Vite sirve cada módulo por separado y aplica **HMR**: al guardar un componente, solo ese módulo se reemplaza en el navegador y el estado de la página se conserva. En producción, `vite build` usa Rollup (o Rolldown en las versiones más recientes) para generar bundles minificados con *code splitting* por ruta y nombres con hash para una caché agresiva. El compilador de plantillas corre en build, así que el navegador recibe el **runtime** de Vue sin el compilador, más ligero y compatible con una CSP estricta. Todo esto ocurre sin configuración: el archivo `vite.config.ts` generado solo registra el plugin `@vitejs/plugin-vue` y el alias `@` hacia `src`.",
        },
      ],
      keyTakeaways: [
        "Vue combina plantillas declarativas con un sistema de reactividad de grano fino.",
        "`create-vue` genera un proyecto con Vite, TypeScript, router, Pinia y Vitest.",
        "Los SFC con `<script setup>` son la forma recomendada de escribir componentes.",
        "Los refs se leen con `.value` en el script y se desenvuelven solos en la plantilla.",
      ],
    },
    {
      slug: "vue-plantillas-directivas-y-eventos",
      title: "Plantillas, directivas y eventos",
      summary:
        "Domina la sintaxis de plantillas de Vue: interpolación, v-bind, v-on, v-if, v-show, v-for con key, modificadores y v-model básico.",
      skillId: "vue",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Las plantillas de Vue son HTML válido extendido con **directivas**, atributos especiales que empiezan por `v-`. El compilador las convierte en funciones de render y aplica optimizaciones: marca qué nodos son estáticos para no compararlos nunca y qué atributos son dinámicos para revisar solo esos. Por eso, en la mayoría de casos, una plantilla es más rápida que escribir funciones de render a mano.",
        },
        { type: "h2", text: "Interpolación y v-bind" },
        {
          type: "p",
          text: "`{{ expresion }}` inserta texto escapado. Para enlazar atributos se usa `v-bind:atributo`, abreviado `:atributo`. Vue trata de forma especial `:class` y `:style`, que aceptan objetos y arrays. Desde Vue 3.4, si el atributo y la variable se llaman igual, puedes escribir solo `:id`.",
        },
        {
          type: "code",
          lang: "vue",
          code: `<script setup lang="ts">
import { ref } from 'vue'
const id = ref('campo-email')
const activo = ref(true)
const errores = ref(0)
</script>

<template>
  <label :for="id">Email</label>
  <input :id :class="{ activo, 'con-error': errores > 0 }" :aria-invalid="errores > 0" />
  <p :style="{ color: errores ? 'crimson' : 'inherit' }">{{ errores }} errores</p>
</template>`,
        },
        { type: "h2", text: "Renderizado condicional: v-if frente a v-show" },
        {
          type: "p",
          text: "`v-if`, `v-else-if` y `v-else` **crean y destruyen** elementos: el componente interno se monta y desmonta, con su estado. `v-show` siempre renderiza el elemento y solo alterna `display: none`. Usa `v-show` para cosas que se alternan con mucha frecuencia (un menú desplegable) y `v-if` cuando la condición rara vez cambia o cuando el contenido es costoso y quizá nunca se muestre.",
        },
        { type: "h2", text: "Listas con v-for y key" },
        {
          type: "code",
          lang: "vue",
          code: `<ul>
  <li v-for="(tarea, i) in tareas" :key="tarea.id" :class="{ hecha: tarea.hecha }">
    {{ i + 1 }}. {{ tarea.titulo }}
    <button @click="eliminar(tarea.id)">Eliminar</button>
  </li>
</ul>
<p v-if="tareas.length === 0">No hay tareas.</p>`,
        },
        {
          type: "p",
          text: "`:key` identifica cada elemento entre renders para que Vue pueda **reordenar** nodos en lugar de reutilizar el nodo equivocado. Usa un identificador estable del dato, nunca el índice si la lista puede reordenarse o filtrarse.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No combines `v-if` y `v-for` en el mismo elemento. En Vue 3 `v-if` tiene prioridad y no puede acceder a la variable del bucle. Filtra la lista con un `computed` o envuelve con un `<template v-for>`.",
        },
        { type: "h2", text: "Eventos con v-on y modificadores" },
        {
          type: "p",
          text: "`v-on:click`, abreviado `@click`, escucha eventos. Los **modificadores** expresan intenciones comunes sin código adicional:",
        },
        {
          type: "list",
          items: [
            "`@submit.prevent`: llama a `preventDefault()`, imprescindible en formularios gestionados por JavaScript.",
            "`@click.stop`: detiene la propagación del evento.",
            "`@keyup.enter` o `@keydown.esc`: filtra por tecla.",
            "`@click.once`: el manejador solo se ejecuta la primera vez.",
            "`@scroll.passive`: indica al navegador que no llamarás a `preventDefault`, mejorando el rendimiento del scroll.",
          ],
        },
        {
          type: "code",
          lang: "vue",
          code: `<form @submit.prevent="guardar">
  <input v-model.trim="titulo" @keydown.esc="titulo = ''" placeholder="Nueva tarea" />
  <button type="submit" :disabled="!titulo">Agregar</button>
</form>`,
        },
        { type: "h2", text: "v-model: binding bidireccional" },
        {
          type: "p",
          text: "`v-model` sincroniza el valor de un campo con un ref. Es azúcar sintáctico de `:value` más `@input` (o el evento adecuado según el tipo de campo). Admite modificadores: `.trim` elimina espacios, `.number` convierte a número y `.lazy` sincroniza en `change` en lugar de en cada tecla. En checkboxes múltiples, `v-model` sobre un array añade y quita valores automáticamente.",
        },
        { type: "h2", text: "Expresiones simples, lógica en el script" },
        {
          type: "p",
          text: "Las plantillas admiten expresiones JavaScript, pero no sentencias. Si una expresión crece, muévela a un `computed`: se cachea, tiene nombre y es fácil de probar. Evita llamar a funciones costosas desde la plantilla, porque se ejecutan en cada render del componente.",
        },
        {
          type: "code",
          lang: "vue",
          code: `<script setup lang="ts">
const tareas = ref<Tarea[]>([])
const filtro = ref<'todas' | 'pendientes'>('todas')

// ✅ Filtrado en un computed, no con v-if dentro del v-for
const visibles = computed(() =>
  filtro.value === 'todas' ? tareas.value : tareas.value.filter((t) => !t.hecha),
)
</script>

<template>
  <li v-for="t in visibles" :key="t.id">{{ t.titulo }}</li>
</template>`,
        },
        {
          type: "p",
          text: "Por último, ten presente que las plantillas solo pueden acceder a lo que declaras en `<script setup>` y a una lista limitada de globales (`Math`, `Date`, `JSON`…). No pueden leer `window` directamente, lo cual es una pequeña barrera de seguridad y un recordatorio de que la lógica pertenece al script.",
        },
      ],
      keyTakeaways: [
        "Las directivas `v-` extienden el HTML y el compilador las optimiza.",
        "`v-if` monta y desmonta; `v-show` solo oculta con CSS.",
        "`v-for` necesita una `:key` estable; no lo mezcles con `v-if` en el mismo elemento.",
        "Los modificadores (`.prevent`, `.stop`, `.enter`) evitan código repetitivo.",
        "`v-model` sincroniza campos y admite `.trim`, `.number` y `.lazy`.",
      ],
    },
    {
      slug: "vue-reactividad-ref-reactive-computed-y-watch",
      title: "Reactividad: ref, reactive, computed y watch",
      summary:
        "Entiende la reactividad de Vue 3.5: ref frente a reactive, computed con caché, watch y watchEffect, limpieza de efectos y errores comunes.",
      skillId: "vue",
      level: "principiante",
      minutes: 20,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "El sistema de reactividad de Vue se basa en **Proxies** de JavaScript. Cuando un efecto (el render de un componente, un `computed`, un `watch`) lee una propiedad reactiva, Vue **registra** esa dependencia; cuando alguien escribe en ella, Vue **dispara** de nuevo los efectos que la leyeron. No hay que declarar dependencias a mano: se descubren al ejecutar el código.",
        },
        { type: "h2", text: "ref y reactive" },
        {
          type: "code",
          lang: "typescript",
          code: `import { reactive, ref } from 'vue'

const contador = ref(0)          // cualquier tipo; se lee y escribe con .value
contador.value++

const usuario = ref({ nombre: 'Ana', edad: 30 })
usuario.value.edad++             // los objetos dentro de un ref también son reactivos

const filtros = reactive({ texto: '', soloActivos: false })
filtros.texto = 'vue'            // sin .value, pero solo para objetos`,
        },
        {
          type: "p",
          text: "`reactive` devuelve un Proxy del objeto y tiene limitaciones: no funciona con primitivos, **pierde la reactividad si lo desestructuras** (`const { texto } = filtros` copia el valor) y no puedes reemplazar el objeto entero sin romper las referencias existentes. Por eso la recomendación oficial es usar `ref` por defecto y reservar `reactive` para objetos de estado agrupado que nunca reasignas.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Desestructurar un objeto `reactive` o las props sin cuidado es el error más común. Si necesitas extraer propiedades conservando la reactividad, usa `toRefs(estado)` o `toRef(props, 'campo')`.",
        },
        { type: "h2", text: "computed: derivados con caché" },
        {
          type: "p",
          text: "Un `computed` calcula un valor a partir de otro estado reactivo. Es **perezoso** y se **cachea**: solo se recalcula cuando cambia alguna de sus dependencias y alguien lo vuelve a leer. Desde Vue 3.4, si el nuevo resultado es igual al anterior, los efectos que dependen del computed no se disparan.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `const items = ref([{ precio: 10, cantidad: 2 }, { precio: 5, cantidad: 1 }])
const subtotal = computed(() => items.value.reduce((s, i) => s + i.precio * i.cantidad, 0))
const envioGratis = computed(() => subtotal.value >= 50)

// computed escribible: útil para adaptar un valor a un v-model
const nombreCompleto = computed({
  get: () => \`\${nombre.value} \${apellido.value}\`,
  set: (v: string) => { [nombre.value, apellido.value] = v.split(' ') },
})`,
        },
        { type: "h2", text: "watch y watchEffect" },
        {
          type: "p",
          text: "Los watchers ejecutan **efectos secundarios** cuando cambia el estado: llamar a una API, guardar en `localStorage`, sincronizar con una librería externa. `watch` observa fuentes explícitas y recibe el valor nuevo y el anterior; `watchEffect` se ejecuta de inmediato y rastrea automáticamente todo lo que lee.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { onWatcherCleanup, watch, watchEffect } from 'vue'

watch(
  () => filtros.texto,
  async (texto, anterior) => {
    const controller = new AbortController()
    onWatcherCleanup(() => controller.abort()) // cancela la petición si cambia antes de terminar
    resultados.value = await buscar(texto, { signal: controller.signal })
  },
  { immediate: true },
)

watchEffect(() => {
  localStorage.setItem('tema', tema.value)
})`,
        },
        {
          type: "list",
          items: [
            "`immediate: true` ejecuta el callback también al crear el watcher.",
            "`deep: true` observa cambios anidados; en Vue 3.5 puedes pasar un número para limitar la profundidad.",
            "`once: true` deja de observar tras la primera ejecución.",
            "`flush: 'post'` ejecuta el callback después de actualizar el DOM, útil si necesitas medir elementos.",
          ],
        },
        { type: "h2", text: "Cuándo usar cada herramienta" },
        {
          type: "p",
          text: "Si un valor puede calcularse a partir de otro estado, es un `computed`, nunca un `watch` que copia valores en otro ref. Los watchers son para el mundo exterior. Un `watch` que hace `b.value = f(a.value)` duplica el estado, añade un render extra y abre la puerta a inconsistencias.",
        },
        { type: "h2", text: "Las actualizaciones se agrupan" },
        {
          type: "p",
          text: "Si cambias varios refs seguidos, Vue no renderiza tras cada cambio: agrupa las actualizaciones y aplica un único render en la siguiente microtarea. Si necesitas leer el DOM ya actualizado, espera con `await nextTick()`. Esto explica por qué, justo después de modificar el estado, el DOM todavía muestra el valor antiguo.",
        },
        {
          type: "p",
          text: "Para estructuras grandes que se reemplazan enteras (respuestas de API con miles de filas), `shallowRef` evita convertir en reactivo cada objeto anidado: solo la asignación a `.value` dispara efectos. Es una optimización sencilla con un gran impacto en memoria.",
        },
      ],
      keyTakeaways: [
        "Vue rastrea dependencias al leer y dispara efectos al escribir, usando Proxies.",
        "Usa `ref` por defecto; `reactive` pierde reactividad al desestructurarlo.",
        "`computed` es perezoso, cacheado y no dispara efectos si su valor no cambia.",
        "`watch` y `watchEffect` son para efectos secundarios; limpia con `onWatcherCleanup`.",
        "Las actualizaciones del DOM se agrupan; usa `nextTick` para leer el DOM actualizado.",
      ],
    },
    // ───────────────────────── Intermedio ─────────────────────────
    {
      slug: "vue-props-emits-slots-y-define-model",
      title: "Props, emits, slots y defineModel",
      summary:
        "Diseña componentes reutilizables en Vue con props tipadas y desestructuración reactiva, eventos con defineEmits, slots con alcance y defineModel.",
      skillId: "vue",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Los componentes se comunican con un contrato claro: el padre pasa datos mediante **props**, el hijo avisa de lo que ocurre mediante **eventos**, y el padre puede inyectar marcado en el hijo mediante **slots**. Diseñar bien este contrato es lo que separa una librería de componentes agradable de un montón de componentes acoplados.",
        },
        { type: "h2", text: "Props tipadas y valores por defecto" },
        {
          type: "code",
          lang: "vue",
          code: `<script setup lang="ts">
interface Props {
  titulo: string
  variante?: 'primaria' | 'secundaria'
  etiquetas?: string[]
}

// Vue 3.5: la desestructuración de props es reactiva y admite valores por defecto
const { titulo, variante = 'primaria', etiquetas = [] } = defineProps<Props>()
</script>

<template>
  <section :class="['tarjeta', \`tarjeta--\${variante}\`]">
    <h2>{{ titulo }}</h2>
    <span v-for="e in etiquetas" :key="e" class="chip">{{ e }}</span>
  </section>
</template>`,
        },
        {
          type: "p",
          text: "Desde Vue 3.5, desestructurar el resultado de `defineProps` **mantiene la reactividad**: el compilador reescribe cada acceso a `titulo` como `props.titulo`. Hay una trampa: si pasas una variable desestructurada a un `watch` o a un composable, debes envolverla en un getter (`watch(() => titulo, ...)`), porque fuera de la plantilla y de las funciones el compilador no puede transformarla.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Las props son de **solo lectura** para el hijo. Si necesitas un estado local que empiece con el valor de una prop, cópialo en un `ref` y asume que ya no se sincronizará; si debe derivarse, usa un `computed`.",
        },
        { type: "h2", text: "Eventos con defineEmits" },
        {
          type: "code",
          lang: "typescript",
          code: `const emit = defineEmits<{
  guardar: [datos: { titulo: string }]
  cancelar: []
}>()

function enviar() {
  emit('guardar', { titulo: titulo.value.trim() })
}`,
        },
        {
          type: "p",
          text: "Declarar los eventos documenta el componente, permite que el editor autocomplete `@guardar` en el padre y que TypeScript verifique la carga útil. El padre escucha con `@guardar=\"onGuardar\"`. Nombra los eventos por su significado de negocio, no por el detalle técnico que los dispara.",
        },
        { type: "h2", text: "defineModel: v-model en tus componentes" },
        {
          type: "p",
          text: "`defineModel()` declara una prop y un evento `update:modelValue` en una sola línea y devuelve un ref que puedes leer y escribir. Es la forma idiomática de crear controles propios compatibles con `v-model`, y admite varios modelos con nombre.",
        },
        {
          type: "code",
          lang: "vue",
          code: `<!-- SelectorCantidad.vue -->
<script setup lang="ts">
const cantidad = defineModel<number>({ default: 1 })
const { min = 1 } = defineProps<{ min?: number }>()
</script>

<template>
  <button :disabled="cantidad <= min" @click="cantidad--">−</button>
  <output>{{ cantidad }}</output>
  <button @click="cantidad++">+</button>
</template>

<!-- Uso: <SelectorCantidad v-model="unidades" :min="1" /> -->`,
        },
        { type: "h2", text: "Slots y slots con alcance" },
        {
          type: "p",
          text: "Un **slot** es un hueco en la plantilla del hijo que el padre rellena. Los slots con nombre permiten varias ranuras, y los **slots con alcance** (scoped slots) dejan que el hijo pase datos al contenido del padre. Es el patrón perfecto para componentes genéricos como tablas o listas: el hijo controla la lógica y el padre decide cómo se ve cada fila.",
        },
        {
          type: "code",
          lang: "vue",
          code: `<!-- ListaPaginada.vue -->
<template>
  <ul>
    <li v-for="item in visibles" :key="item.id">
      <slot name="item" :item="item">{{ item.id }}</slot>
    </li>
  </ul>
  <slot name="vacio" v-if="!visibles.length">Sin resultados</slot>
</template>

<!-- Uso -->
<ListaPaginada :items="pedidos">
  <template #item="{ item }">
    <strong>{{ item.cliente }}</strong> — {{ item.total }} €
  </template>
</ListaPaginada>`,
        },
        { type: "h2", text: "Atributos que no son props" },
        {
          type: "p",
          text: "Los atributos que el padre pasa y el hijo no declara como props (`class`, `id`, `aria-*`, listeners) se aplican automáticamente al elemento raíz del hijo: es el **fallthrough** de atributos. Si el componente tiene varios nodos raíz o quieres aplicarlos a un elemento interno, desactívalo con `defineOptions({ inheritAttrs: false })` y usa `v-bind=\"$attrs\"` donde corresponda.",
        },
        {
          type: "list",
          items: [
            "Mantén las props mínimas y con tipos estrictos; prefiere uniones literales a cadenas libres.",
            "No mutes objetos recibidos por props: emite un evento y deja que el dueño los cambie.",
            "Usa slots cuando el padre necesite controlar el marcado, no decenas de props de configuración.",
            "Documenta cada componente reutilizable con ejemplos de uso, por ejemplo en Storybook o Histoire, para que el equipo descubra su contrato sin leer el código.",
          ],
        },
      ],
      keyTakeaways: [
        "`defineProps` con tipos y desestructuración reactiva (Vue 3.5) define el contrato de entrada.",
        "`defineEmits` tipado documenta y verifica los eventos del componente.",
        "`defineModel` es la forma idiomática de soportar `v-model` en componentes propios.",
        "Los slots con alcance permiten componentes genéricos donde el padre decide el marcado.",
      ],
    },
    {
      slug: "vue-composables-provide-inject-y-ciclo-de-vida",
      title: "Composables, provide/inject y ciclo de vida",
      summary:
        "Extrae lógica reutilizable en composables, comparte dependencias con provide/inject tipado y usa bien los hooks de ciclo de vida de Vue.",
      skillId: "vue",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un **composable** es una función que usa la Composition API para encapsular y reutilizar lógica con estado. Es el equivalente en Vue de los custom hooks de React, pero sin sus reglas de orden: un composable se ejecuta una sola vez durante el `setup` del componente y lo que devuelve son refs reactivos que siguen vivos mientras el componente exista.",
        },
        { type: "h2", text: "Tu primer composable" },
        {
          type: "code",
          lang: "typescript",
          code: `// composables/useFetch.ts
import { ref, shallowRef, toValue, watchEffect, type MaybeRefOrGetter } from 'vue'

export function useFetch<T>(url: MaybeRefOrGetter<string>) {
  const datos = shallowRef<T | null>(null)
  const error = ref<Error | null>(null)
  const cargando = ref(false)

  watchEffect(async (onCleanup) => {
    const controller = new AbortController()
    onCleanup(() => controller.abort())
    cargando.value = true
    error.value = null
    try {
      const res = await fetch(toValue(url), { signal: controller.signal })
      if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
      datos.value = await res.json()
    } catch (e) {
      if ((e as Error).name !== 'AbortError') error.value = e as Error
    } finally {
      cargando.value = false
    }
  })

  return { datos, error, cargando }
}`,
          caption: "Un composable que reacciona a cambios de URL y cancela peticiones obsoletas.",
        },
        {
          type: "p",
          text: "Las convenciones importan: el nombre empieza por `use`, acepta argumentos que pueden ser valores, refs o getters (`MaybeRefOrGetter`) y los normaliza con `toValue`, y devuelve un objeto plano de refs para que quien lo use pueda desestructurarlo sin perder reactividad: `const { datos, cargando } = useFetch(() => \`/api/productos/\${id.value}\`)`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para lógica común (almacenamiento local, tamaño de ventana, debounce, intersección) revisa **VueUse** antes de escribir tu propio composable: tiene más de 200 composables probados y compatibles con SSR.",
        },
        { type: "h2", text: "Ciclo de vida" },
        {
          type: "p",
          text: "Los hooks de ciclo de vida se registran durante el `setup` y se ejecutan en momentos concretos. Los más usados son `onMounted` (el DOM ya existe: integra librerías, mide elementos), `onUnmounted` (limpia temporizadores y listeners globales) y `onBeforeUnmount`. En SSR, `onMounted` **no** se ejecuta en el servidor, por lo que es el lugar seguro para acceder a `window`.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `export function useTeclaEscape(callback: () => void) {
  const handler = (e: KeyboardEvent) => e.key === 'Escape' && callback()
  onMounted(() => window.addEventListener('keydown', handler))
  onUnmounted(() => window.removeEventListener('keydown', handler))
}`,
        },
        {
          type: "p",
          text: "Para acceder a un elemento del DOM, Vue 3.5 introdujo `useTemplateRef('nombre')`, que se asocia con `ref=\"nombre\"` en la plantilla y funciona también dentro de composables. Y `useId()` genera identificadores únicos estables entre servidor y cliente, perfectos para asociar `label` e `input`.",
        },
        { type: "h2", text: "provide e inject" },
        {
          type: "p",
          text: "Cuando un dato debe llegar a muchos descendientes, pasar props por cada nivel (*prop drilling*) se vuelve frágil. `provide` en un ancestro e `inject` en cualquier descendiente lo resuelven. Usa una `InjectionKey` con `Symbol` para que el tipo se infiera y no haya colisiones de nombres.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// tema.ts
import type { InjectionKey, Ref } from 'vue'
export interface Tema { modo: Ref<'claro' | 'oscuro'>; alternar: () => void }
export const TEMA_KEY: InjectionKey<Tema> = Symbol('tema')

// App.vue
const modo = ref<'claro' | 'oscuro'>('claro')
provide(TEMA_KEY, { modo: readonly(modo), alternar: () => (modo.value = modo.value === 'claro' ? 'oscuro' : 'claro') })

// BotonTema.vue (en cualquier nivel)
const tema = inject(TEMA_KEY)
if (!tema) throw new Error('BotonTema debe usarse dentro de un proveedor de tema')`,
        },
        {
          type: "p",
          text: "Expón refs de solo lectura (`readonly`) junto con funciones para modificarlos: así el estado solo cambia desde el proveedor, y es fácil saber quién lo modifica. Si el estado es verdaderamente global (sesión, carrito), usa Pinia; `provide/inject` brilla para estado de un subárbol, como un formulario de varios pasos o un componente compuesto tipo pestañas.",
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "Llamar a un composable fuera de `setup` o después de un `await`: los hooks de ciclo de vida ya no se asocian al componente.",
            "Declarar estado fuera de la función del composable: se vuelve un singleton compartido por todos los componentes, a veces sin querer.",
            "Olvidar limpiar listeners globales, causando fugas de memoria en aplicaciones de larga duración.",
          ],
        },
      ],
      keyTakeaways: [
        "Un composable es una función `useX` que encapsula lógica con estado reactivo.",
        "Acepta `MaybeRefOrGetter`, normaliza con `toValue` y devuelve un objeto de refs.",
        "`onMounted` y `onUnmounted` integran y limpian recursos; `onMounted` no corre en SSR.",
        "`provide/inject` con `InjectionKey` comparte estado de un subárbol sin prop drilling.",
      ],
    },
    {
      slug: "vue-router-rutas-guards-y-carga-diferida",
      title: "Vue Router: rutas, guards y carga diferida",
      summary:
        "Configura Vue Router 4 con rutas dinámicas y anidadas, carga diferida, guards de navegación, meta campos y el composable useRoute.",
      skillId: "vue",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "**Vue Router** es el router oficial. Asocia rutas con componentes, gestiona el historial del navegador y ofrece guards para controlar la navegación. En una SPA, cambiar de página no recarga el documento: el router actualiza la URL con la History API y renderiza el componente correspondiente en `<RouterView />`.",
        },
        { type: "h2", text: "Definir rutas" },
        {
          type: "code",
          lang: "typescript",
          code: `// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import Inicio from '@/views/Inicio.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'inicio', component: Inicio },
    { path: '/productos/:id(\\\\d+)', name: 'producto', component: () => import('@/views/Producto.vue'), props: true },
    {
      path: '/cuenta',
      component: () => import('@/views/cuenta/LayoutCuenta.vue'),
      meta: { requiereAuth: true },
      children: [
        { path: '', name: 'cuenta', component: () => import('@/views/cuenta/Resumen.vue') },
        { path: 'pedidos', name: 'pedidos', component: () => import('@/views/cuenta/Pedidos.vue') },
      ],
    },
    { path: '/:pathMatch(.*)*', name: 'no-encontrado', component: () => import('@/views/NoEncontrado.vue') },
  ],
  scrollBehavior: (_to, _from, guardada) => guardada ?? { top: 0 },
})

export default router`,
          caption: "Rutas con parámetros, carga diferida, anidación y comodín.",
        },
        {
          type: "p",
          text: "A diferencia de otros routers, Vue Router **no depende del orden** de declaración: ordena las rutas por especificidad. Una ruta estática como `/productos/nuevo` gana a `/productos/:id` aunque esté declarada después, y el comodín `/:pathMatch(.*)*` siempre queda al final. Las importaciones dinámicas `() => import(...)` crean un chunk por vista que solo se descarga al navegar.",
        },
        { type: "h2", text: "Parámetros como props" },
        {
          type: "p",
          text: "Con `props: true`, los parámetros llegan como props del componente. Así el componente no depende del router y se prueba fácilmente. Si prefieres leer la ruta, `useRoute()` devuelve un objeto reactivo con `params`, `query` y `meta`, y `useRouter()` da acceso a la navegación programática.",
        },
        {
          type: "code",
          lang: "vue",
          code: `<script setup lang="ts">
const { id } = defineProps<{ id: string }>()
const router = useRouter()
const { datos: producto } = useFetch(() => \`/api/productos/\${id}\`)

function verRelacionado(otroId: number) {
  router.push({ name: 'producto', params: { id: otroId } })
}
</script>`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Al navegar de `/productos/1` a `/productos/2`, Vue **reutiliza** el mismo componente: `onMounted` no vuelve a ejecutarse. Si cargas datos ahí, la vista quedará con el producto anterior. Reacciona al parámetro con un `watch`, un getter en tu composable o `onBeforeRouteUpdate`.",
        },
        { type: "h2", text: "Guards de navegación" },
        {
          type: "code",
          lang: "typescript",
          code: `router.beforeEach(async (to) => {
  const auth = useAuthStore()
  if (to.meta.requiereAuth && !auth.estaAutenticado) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.rol && !auth.roles.includes(to.meta.rol)) {
    return { name: 'prohibido' }
  }
  // no devolver nada (o true) permite la navegación
})`,
        },
        {
          type: "p",
          text: "Los guards globales (`beforeEach`, `beforeResolve`, `afterEach`) se complementan con guards por ruta (`beforeEnter`) y dentro de componentes (`onBeforeRouteLeave` para avisar de cambios sin guardar). Un guard puede devolver `false` para cancelar, una ruta para redirigir o nada para continuar. Los `meta` de rutas anidadas se combinan en `to.meta`, así que marcar el padre protege a todos sus hijos.",
        },
        {
          type: "p",
          text: "Para tipar los campos `meta`, amplía la interfaz `RouteMeta` del módulo `vue-router` con `declare module`. Y recuerda que estos guards solo mejoran la experiencia: la API debe verificar permisos en cada petición.",
        },
        { type: "h2", text: "Hash frente a history" },
        {
          type: "p",
          text: "`createWebHistory` produce URLs limpias (`/productos/7`) pero exige que el servidor devuelva `index.html` para cualquier ruta desconocida; si no, recargar una página interna da un 404. `createWebHashHistory` usa URLs con `#` (`/#/productos/7`), que funcionan en cualquier hosting estático sin configuración, a costa de peor SEO y URLs menos elegantes. Para SSR existe `createMemoryHistory`. En producción, casi siempre quieres history y una regla de *fallback* en tu servidor o CDN.",
        },
        { type: "h2", text: "Buenas prácticas" },
        {
          type: "list",
          items: [
            "Navega por `name` en lugar de construir rutas como cadenas: si cambias el path, los enlaces no se rompen.",
            "Usa `<RouterLink>` para enlaces internos: gestiona clases activas y evita recargas.",
            "Guarda filtros y paginación en `query`: la URL se puede compartir y el botón atrás funciona.",
            "Configura el servidor para devolver `index.html` en cualquier ruta cuando uses `createWebHistory`.",
          ],
        },
      ],
      keyTakeaways: [
        "Vue Router ordena las rutas por especificidad, no por orden de declaración.",
        "`() => import(...)` divide el código por vista.",
        "Con `props: true` los parámetros llegan como props y el componente no depende del router.",
        "Los componentes se reutilizan entre rutas con distinto parámetro: reacciona a los cambios.",
        "`beforeEach` con `meta` centraliza autenticación y roles, pero la seguridad real está en la API.",
      ],
    },
    {
      slug: "vue-pinia-stores-getters-y-acciones",
      title: "Pinia: estado global con stores, getters y acciones",
      summary:
        "Gestiona estado global en Vue con Pinia: setup stores y option stores, getters, acciones asíncronas, storeToRefs, $patch y persistencia.",
      skillId: "vue",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "**Pinia** es la librería oficial de estado global de Vue y la sucesora de Vuex. Un store es un objeto reactivo con **estado**, **getters** (valores derivados) y **acciones** (funciones que modifican el estado), accesible desde cualquier componente. Comparado con un simple `reactive` exportado de un módulo, Pinia aporta integración con DevTools, soporte de SSR seguro, plugins y una API de testing.",
        },
        { type: "h2", text: "Dos estilos: option stores y setup stores" },
        {
          type: "code",
          lang: "typescript",
          code: `// stores/carrito.ts — option store
import { defineStore } from 'pinia'

export const useCarritoStore = defineStore('carrito', {
  state: () => ({ items: [] as { id: number; precio: number; cantidad: number }[], cupon: null as string | null }),
  getters: {
    totalUnidades: (state) => state.items.reduce((s, i) => s + i.cantidad, 0),
    subtotal: (state) => state.items.reduce((s, i) => s + i.precio * i.cantidad, 0),
    total(): number {
      return this.cupon === 'VERANO' ? this.subtotal * 0.9 : this.subtotal
    },
  },
  actions: {
    agregar(id: number, precio: number) {
      const existente = this.items.find((i) => i.id === id)
      if (existente) existente.cantidad++
      else this.items.push({ id, precio, cantidad: 1 })
    },
  },
})`,
        },
        {
          type: "code",
          lang: "typescript",
          code: `// stores/sesion.ts — setup store
export const useSesionStore = defineStore('sesion', () => {
  const usuario = ref<Usuario | null>(null)
  const estaAutenticado = computed(() => usuario.value !== null)

  async function iniciarSesion(email: string, clave: string) {
    usuario.value = await api.login(email, clave)
  }
  function cerrarSesion() {
    usuario.value = null
  }

  return { usuario, estaAutenticado, iniciarSesion, cerrarSesion }
})`,
        },
        {
          type: "p",
          text: "En un **setup store**, los `ref` son estado, los `computed` son getters y las funciones son acciones. Es más flexible (puedes usar composables y watchers dentro) y es el estilo preferido en proyectos con Composition API. Debes devolver **todo** el estado para que DevTools, SSR y los plugins lo vean.",
        },
        { type: "h2", text: "Usar un store en un componente" },
        {
          type: "code",
          lang: "vue",
          code: `<script setup lang="ts">
import { storeToRefs } from 'pinia'
const carrito = useCarritoStore()
const { items, total } = storeToRefs(carrito) // conserva la reactividad
const { agregar } = carrito                   // las acciones se desestructuran directamente
</script>

<template>
  <p>{{ items.length }} productos — {{ total.toFixed(2) }} €</p>
  <button @click="agregar(7, 19.9)">Añadir</button>
</template>`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Desestructurar el store directamente (`const { total } = useCarritoStore()`) rompe la reactividad: obtienes una copia del valor en ese instante. Usa `storeToRefs` para estado y getters.",
        },
        { type: "h2", text: "$patch, $reset y $subscribe" },
        {
          type: "list",
          items: [
            "`store.$patch({ cupon: 'VERANO' })` aplica varios cambios en una sola entrada de DevTools; también acepta una función para mutaciones complejas.",
            "`store.$reset()` vuelve al estado inicial (en option stores; en setup stores debes implementarlo tú).",
            "`store.$subscribe((mutacion, estado) => ...)` observa cambios, útil para persistir en `localStorage`.",
            "`store.$onAction(...)` intercepta acciones para registrar analítica o errores.",
          ],
        },
        { type: "h2", text: "Diseño de stores" },
        {
          type: "p",
          text: "Crea stores por **dominio** (sesión, carrito, preferencias), no un único store gigante. Los stores pueden usar otros stores llamando a `useOtroStore()` dentro de acciones o getters. Mantén en el store solo el estado que realmente es global: el estado de un formulario o de una pantalla suele vivir mejor en el componente o en un composable.",
        },
        {
          type: "p",
          text: "Para datos del servidor (listas, detalles, paginación), considera una librería de caché de consultas como TanStack Query o Pinia Colada. Resuelven caché, revalidación, deduplicación y estados de carga, cosas que reimplementar a mano en un store es una fuente frecuente de bugs. Pinia queda entonces para el estado que de verdad pertenece al cliente: sesión, preferencias, carrito o borradores.",
        },
        { type: "h2", text: "SSR y seguridad del estado" },
        {
          type: "p",
          text: "En SSR, cada petición debe tener su propia instancia de Pinia; de lo contrario, el carrito de un usuario podría filtrarse a otro. Nuxt lo hace automáticamente. Si montas SSR a mano, crea `createPinia()` dentro de la función que crea la app por petición, nunca a nivel de módulo, y serializa el estado con un serializador seguro para enviarlo al cliente.",
        },
      ],
      keyTakeaways: [
        "Pinia organiza el estado global en stores con estado, getters y acciones.",
        "Los setup stores usan `ref`, `computed` y funciones; devuelve todo el estado.",
        "Usa `storeToRefs` para desestructurar estado y getters sin perder reactividad.",
        "Crea stores por dominio y deja el estado local en componentes o composables.",
        "En SSR, una instancia de Pinia por petición evita fugas de datos entre usuarios.",
      ],
    },
    // ───────────────────────── Avanzado ─────────────────────────
    {
      slug: "vue-formularios-v-model-y-transiciones",
      title: "Formularios robustos y transiciones",
      summary:
        "Construye formularios en Vue con v-model, validación con esquemas y accesibilidad, y anima la interfaz con Transition y TransitionGroup.",
      skillId: "vue",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Un formulario de producción hace mucho más que enlazar campos: valida, muestra errores en el momento adecuado, evita envíos duplicados, conserva el foco y es accesible. Vue no trae una librería de formularios oficial, pero su reactividad hace que construir uno sólido sea sencillo, y librerías como VeeValidate o FormKit cubren los casos complejos.",
        },
        { type: "h2", text: "Estado, validación y envío" },
        {
          type: "code",
          lang: "vue",
          code: `<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { z } from 'zod'

const esquema = z.object({
  email: z.string().email('Email no válido'),
  clave: z.string().min(12, 'Mínimo 12 caracteres'),
})

const form = reactive({ email: '', clave: '' })
const tocados = reactive<Record<string, boolean>>({})
const enviando = ref(false)

const errores = computed(() => {
  const r = esquema.safeParse(form)
  return r.success ? {} : r.error.flatten().fieldErrors
})

async function enviar() {
  Object.keys(form).forEach((k) => (tocados[k] = true))
  if (Object.keys(errores.value).length || enviando.value) return
  enviando.value = true
  try {
    await api.registrar(form)
  } finally {
    enviando.value = false
  }
}
</script>`,
          caption: "Validación derivada con un esquema y protección contra envíos dobles.",
        },
        {
          type: "p",
          text: "Los errores son un **computed** del estado del formulario, no algo que se sincroniza a mano: así nunca quedan desactualizados. El objeto `tocados` decide cuándo mostrarlos, y la bandera `enviando` evita que un doble clic cree dos registros. Usar el mismo esquema Zod en el cliente y en el servidor (por ejemplo, en una ruta de Nuxt) garantiza reglas coherentes.",
        },
        {
          type: "code",
          lang: "vue",
          code: `<template>
  <form novalidate @submit.prevent="enviar">
    <label for="email">Email</label>
    <input id="email" v-model.trim="form.email" type="email" autocomplete="email"
           :aria-invalid="!!(tocados.email && errores.email)" aria-describedby="email-error"
           @blur="tocados.email = true" />
    <p v-if="tocados.email && errores.email" id="email-error" class="error">{{ errores.email[0] }}</p>
    <button type="submit" :disabled="enviando">{{ enviando ? 'Enviando…' : 'Crear cuenta' }}</button>
  </form>
</template>`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Asocia cada error con su campo mediante `aria-describedby` y marca el campo con `aria-invalid`. Tras un envío fallido, mueve el foco al primer campo con error: los usuarios de lectores de pantalla lo agradecerán.",
        },
        { type: "h2", text: "v-model en componentes de campo" },
        {
          type: "p",
          text: "Para no repetir etiqueta, error y atributos ARIA en cada campo, crea un componente `CampoTexto` con `defineModel` y props para la etiqueta y el error. `useId()` genera el `id` que enlaza `label`, `input` y mensaje de error, estable entre servidor y cliente. Los modificadores personalizados de `v-model` (como `v-model.mayusculas`) se leen desde el segundo valor que devuelve `defineModel`.",
        },
        { type: "h2", text: "Transiciones" },
        {
          type: "p",
          text: "`<Transition>` aplica clases CSS cuando un elemento entra o sale por un `v-if` o `v-show`: `v-enter-from`, `v-enter-active`, `v-enter-to` y sus equivalentes `leave`. Con el atributo `name` cambias el prefijo. Vue espera a que termine la transición CSS antes de retirar el elemento del DOM.",
        },
        {
          type: "code",
          lang: "vue",
          code: `<Transition name="aparecer" mode="out-in">
  <p v-if="mensaje" :key="mensaje">{{ mensaje }}</p>
</Transition>

<TransitionGroup name="lista" tag="ul">
  <li v-for="t in tareas" :key="t.id">{{ t.titulo }}</li>
</TransitionGroup>

<style>
.aparecer-enter-active, .aparecer-leave-active { transition: opacity .2s, transform .2s; }
.aparecer-enter-from, .aparecer-leave-to { opacity: 0; transform: translateY(-4px); }
.lista-move { transition: transform .3s; }
@media (prefers-reduced-motion: reduce) {
  .aparecer-enter-active, .aparecer-leave-active, .lista-move { transition: none; }
}
</style>`,
        },
        {
          type: "p",
          text: "`<TransitionGroup>` anima listas: entradas, salidas y, con la clase `-move`, los desplazamientos cuando se reordenan los elementos (técnica FLIP). Requiere `:key` en cada hijo. `mode=\"out-in\"` en `<Transition>` espera a que el elemento saliente termine antes de mostrar el nuevo, evitando saltos de layout.",
        },
        { type: "h2", text: "Rendimiento y accesibilidad en animaciones" },
        {
          type: "list",
          items: [
            "Anima solo `transform` y `opacity`: no provocan recálculo de layout y el navegador los acelera por GPU.",
            "Respeta `prefers-reduced-motion` para usuarios sensibles al movimiento.",
            "Mantén las transiciones cortas (150–300 ms): una interfaz lenta se percibe como torpe.",
            "Para rutas, envuelve `<RouterView v-slot=\"{ Component }\">` en una `<Transition>`.",
          ],
        },
        {
          type: "p",
          text: "Cuando el formulario crece (pasos múltiples, campos condicionales, arrays de elementos), evalúa una librería como VeeValidate con su integración de Zod: aporta estado por campo (`dirty`, `touched`, `valid`), validación asíncrona con cancelación y manejo de arrays. La clave sigue siendo la misma: el esquema es la única fuente de verdad de las reglas, y el servidor lo vuelve a aplicar.",
        },
      ],
      keyTakeaways: [
        "Deriva los errores del estado del formulario con `computed` y un esquema.",
        "Controla cuándo mostrar errores con un registro de campos tocados y evita envíos dobles.",
        "`aria-invalid`, `aria-describedby` y `useId()` hacen el formulario accesible.",
        "`<Transition>` y `<TransitionGroup>` animan entradas, salidas y reordenamientos.",
        "Anima `transform` y `opacity` y respeta `prefers-reduced-motion`.",
      ],
    },
    {
      slug: "vue-rendimiento-y-reactividad-por-dentro",
      title: "Rendimiento y reactividad por dentro",
      summary:
        "Entiende cómo funciona la reactividad de Vue internamente y optimiza con shallowRef, v-memo, v-once, componentes asíncronos y KeepAlive.",
      skillId: "vue",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Para optimizar con criterio hay que entender qué hace Vue por dentro. Su reactividad es de **grano fino**: cada componente tiene un efecto de render que solo se vuelve a ejecutar cuando cambia algo que leyó. Combinado con un compilador que marca las partes dinámicas de la plantilla, Vue evita la mayoría del trabajo innecesario sin que tengas que memoizar a mano.",
        },
        { type: "h2", text: "track y trigger" },
        {
          type: "p",
          text: "`reactive` envuelve el objeto en un Proxy. La trampa `get` llama a `track(objeto, clave)`, que registra el **efecto activo** como suscriptor de esa clave. La trampa `set` llama a `trigger(objeto, clave)`, que programa la ejecución de los suscriptores si el valor realmente cambió. Internamente hay un `WeakMap` de objetos a mapas de claves a conjuntos de efectos. Vue 3.4 y 3.5 reescribieron este sistema con listas enlazadas y versionado, reduciendo el consumo de memoria más de un 50 % y haciendo que los `computed` solo notifiquen cuando su valor cambia.",
        },
        {
          type: "code",
          lang: "javascript",
          code: `// Esquema simplificado del corazón de la reactividad
const deps = new WeakMap()
let efectoActivo = null

function track(obj, clave) {
  if (!efectoActivo) return
  let mapa = deps.get(obj) ?? deps.set(obj, new Map()).get(obj)
  let set = mapa.get(clave) ?? mapa.set(clave, new Set()).get(clave)
  set.add(efectoActivo)
}

function trigger(obj, clave) {
  deps.get(obj)?.get(clave)?.forEach((efecto) => efecto())
}`,
        },
        { type: "h2", text: "El compilador también optimiza" },
        {
          type: "p",
          text: "Al compilar una plantilla, Vue **eleva** los nodos estáticos fuera de la función de render (se crean una sola vez), añade *patch flags* que indican qué tiene de dinámico cada nodo (solo texto, solo clase, solo props concretas) y agrupa los nodos dinámicos en bloques planos. Durante la actualización, Vue recorre solo esos nodos dinámicos. Por eso las plantillas suelen ser más eficientes que JSX en Vue.",
        },
        { type: "h2", text: "Herramientas de optimización" },
        {
          type: "list",
          items: [
            "`shallowRef` y `shallowReactive`: solo la primera capa es reactiva. Ideal para listas grandes de datos inmutables que se reemplazan enteras.",
            "`markRaw`: excluye un objeto de la reactividad, útil para instancias de librerías (mapas, gráficos, editores).",
            "`v-once`: renderiza el contenido una sola vez y lo trata como estático.",
            "`v-memo=\"[dep1, dep2]\"`: omite la actualización de un subárbol si sus dependencias no cambiaron; útil en listas enormes con selección.",
            "`defineAsyncComponent`: carga componentes pesados bajo demanda, con estados de carga y error.",
            "`<KeepAlive>`: conserva en memoria componentes desmontados (pestañas) para no recrearlos.",
          ],
        },
        {
          type: "code",
          lang: "vue",
          code: `<script setup lang="ts">
import { defineAsyncComponent, shallowRef } from 'vue'

const GraficoVentas = defineAsyncComponent({
  loader: () => import('./GraficoVentas.vue'),
  delay: 200,
  timeout: 10_000,
})

const filas = shallowRef<Fila[]>([])
async function cargar() {
  filas.value = await api.ventas() // reemplazo completo: un solo trigger
}
</script>

<template>
  <div v-for="f in filas" :key="f.id" v-memo="[f.id === seleccionada]">
    <FilaVenta :fila="f" :seleccionada="f.id === seleccionada" />
  </div>
  <GraficoVentas v-if="mostrarGrafico" :datos="filas" />
</template>`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Con `shallowRef`, mutar un elemento interno (`filas.value[0].total = 5`) **no** actualiza la vista. Reemplaza el array o llama a `triggerRef(filas)`. Documenta esta decisión en el código para que nadie se sorprenda.",
        },
        { type: "h2", text: "Estabilidad de props" },
        {
          type: "p",
          text: "Un hijo se vuelve a renderizar cuando cambia alguna de sus props. Si pasas a cada fila `:seleccionada-id=\"seleccionadaId\"`, **todas** las filas se actualizan al cambiar la selección. Si pasas `:seleccionada=\"f.id === seleccionadaId\"`, solo cambian dos filas. Calcula en el padre lo que el hijo necesita para que sus props sean lo más estables posible.",
        },
        { type: "h2", text: "Listas muy grandes" },
        {
          type: "p",
          text: "Ninguna optimización compensa renderizar 10 000 filas en el DOM. Para listas grandes usa **virtualización**: solo se renderizan las filas visibles (librerías como `vue-virtual-scroller` o el composable `useVirtualList` de VueUse). Combínala con paginación o carga infinita en el servidor.",
        },
        { type: "h2", text: "Mide primero" },
        {
          type: "p",
          text: "Vue DevTools muestra la línea de tiempo de renders y eventos de cada componente, y el panel de rendimiento del navegador revela tareas largas. Analiza el bundle con `rollup-plugin-visualizer` para encontrar dependencias pesadas. Las ganancias grandes suelen venir de cargar menos JavaScript, no de micro-optimizar componentes.",
        },
      ],
      keyTakeaways: [
        "La reactividad usa Proxies con `track` al leer y `trigger` al escribir.",
        "El compilador eleva nodos estáticos y marca solo las partes dinámicas.",
        "`shallowRef`, `markRaw`, `v-memo` y `v-once` reducen trabajo en casos concretos.",
        "Haz las props estables y virtualiza listas grandes.",
        "Mide con DevTools y el analizador de bundles antes de optimizar.",
      ],
    },
    {
      slug: "vue-nuxt-ssr-y-hidratacion",
      title: "Nuxt, SSR e hidratación",
      summary:
        "Conoce Nuxt: rutas por archivos, useFetch y useAsyncData, rutas de servidor con Nitro, modos de renderizado e hidratación diferida en Vue 3.5.",
      skillId: "vue",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Una SPA de Vue envía al navegador un HTML vacío y renderiza todo con JavaScript. Eso perjudica el tiempo hasta el primer contenido y el SEO. El **renderizado en servidor** (SSR) genera el HTML en el servidor y luego lo **hidrata** en el cliente: Vue recorre el DOM existente y le conecta los listeners y la reactividad sin recrearlo. **Nuxt** es el meta-framework oficial que resuelve SSR, routing, obtención de datos y despliegue con convenciones.",
        },
        { type: "h2", text: "Convenciones de Nuxt" },
        {
          type: "list",
          items: [
            "`pages/`: cada archivo es una ruta. `pages/productos/[id].vue` responde a `/productos/:id`.",
            "`components/` y `composables/`: se importan automáticamente donde se usen.",
            "`layouts/`: plantillas compartidas que envuelven las páginas.",
            "`server/api/`: endpoints del backend con **Nitro**, desplegables en Node, serverless o edge.",
            "`middleware/`: guards de ruta que se ejecutan en servidor y cliente.",
          ],
        },
        {
          type: "p",
          text: "Nuxt 4 reorganizó la estructura para colocar el código de la aplicación en `app/`, separado de `server/`, y mejoró la obtención de datos y el rendimiento de TypeScript. La mayoría de conceptos de Nuxt 3 siguen siendo válidos.",
        },
        { type: "h2", text: "Obtener datos sin duplicar peticiones" },
        {
          type: "code",
          lang: "vue",
          code: `<!-- app/pages/productos/[id].vue -->
<script setup lang="ts">
const route = useRoute()
const { data: producto, status, error } = await useFetch(() => \`/api/productos/\${route.params.id}\`, {
  pick: ['id', 'nombre', 'precio', 'descripcion'],
})

useSeoMeta({
  title: () => producto.value?.nombre ?? 'Producto',
  description: () => producto.value?.descripcion?.slice(0, 150),
})
</script>

<template>
  <p v-if="status === 'pending'">Cargando…</p>
  <p v-else-if="error">No encontramos este producto.</p>
  <article v-else-if="producto">
    <h1>{{ producto.nombre }}</h1>
  </article>
</template>`,
        },
        {
          type: "p",
          text: "`useFetch` y `useAsyncData` ejecutan la petición en el servidor, serializan el resultado en el HTML y el cliente lo **reutiliza** al hidratar, en lugar de volver a pedirlo. Si usaras `fetch` directamente en `setup`, la petición se haría dos veces: en el servidor y en el navegador. `pick` reduce lo que viaja en el payload.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Todo lo que devuelve `useFetch` se incrusta en el HTML de la página. Nunca obtengas en el servidor datos que el usuario no deba ver, confiando en filtrarlos después en la plantilla: quedarían expuestos en el código fuente.",
        },
        { type: "h2", text: "Rutas de servidor" },
        {
          type: "code",
          lang: "typescript",
          code: `// server/api/productos/[id].get.ts
import { z } from 'zod'

export default defineEventHandler(async (event) => {
  const { id } = await getValidatedRouterParams(event, z.object({ id: z.coerce.number().int().positive() }).parse)
  const producto = await db.productos.buscar(id)
  if (!producto) throw createError({ statusCode: 404, statusMessage: 'Producto no encontrado' })
  return producto
})`,
        },
        { type: "h2", text: "Modos de renderizado e hidratación diferida" },
        {
          type: "p",
          text: "Con `routeRules` en `nuxt.config.ts` decides por ruta: prerender en build, SSR en cada petición, revalidación incremental (ISR/SWR) o solo cliente. Por ejemplo, el blog se prerenderiza, las fichas de producto usan `swr: 600` y el panel de usuario es `ssr: false`.",
        },
        {
          type: "p",
          text: "Vue 3.5 añadió la **hidratación diferida** para componentes asíncronos: estrategias como `hydrateOnVisible`, `hydrateOnIdle` o `hydrateOnInteraction` renderizan el HTML en el servidor pero retrasan la descarga e hidratación del JavaScript. Nuxt lo expone con prefijos como `<LazyComentarios hydrate-on-visible />`.",
        },
        { type: "h2", text: "Errores de hidratación" },
        {
          type: "p",
          text: "Si el HTML del servidor y el render del cliente no coinciden, Vue avisa con un *hydration mismatch* y corrige el DOM, con un coste de rendimiento y posibles parpadeos. Causas típicas: fechas y números aleatorios, leer `window` o `localStorage` durante el render, o HTML inválido (un `div` dentro de un `p`). Usa `<ClientOnly>` para lo que solo tiene sentido en el navegador y `useId()` para identificadores. En desarrollo, Vue indica el nodo exacto que no coincide; trátalo como un bug, no como una advertencia sin importancia.",
        },
        {
          type: "p",
          text: "Por último, recuerda que el estado a nivel de módulo se comparte entre todas las peticiones del servidor. Usa `useState` de Nuxt o Pinia para estado que debe ser por petición. Antes de elegir Nuxt, pregúntate si lo necesitas: un panel interno detrás de login no gana nada con SSR y una SPA con Vite es más simple de operar; un sitio público con contenido indexable, en cambio, se beneficia mucho de Nuxt.",
        },
      ],
      keyTakeaways: [
        "SSR genera HTML en el servidor y la hidratación lo conecta sin recrearlo.",
        "Nuxt aporta rutas por archivos, auto-imports, layouts y un backend con Nitro.",
        "`useFetch` y `useAsyncData` evitan peticiones duplicadas entre servidor y cliente.",
        "`routeRules` combina prerender, SSR, SWR y CSR por ruta.",
        "Evita valores no deterministas en el render para no provocar errores de hidratación.",
      ],
    },
    // ───────────────────────── En producción ─────────────────────────
    {
      slug: "vue-testing-con-vitest-y-vue-test-utils",
      title: "Testing con Vitest y Vue Test Utils",
      summary:
        "Prueba composables, componentes y stores de Vue con Vitest y Vue Test Utils: mount, eventos, flushPromises, mocks de red y createTestingPinia.",
      skillId: "vue",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "**Vitest** es el runner de tests natural para proyectos con Vite: comparte su configuración, entiende archivos `.vue` y TypeScript sin pasos extra y es muy rápido en modo watch. **Vue Test Utils** (VTU) monta componentes y ofrece una API para interactuar con ellos. Juntos cubren desde funciones puras hasta componentes con router y Pinia.",
        },
        { type: "h2", text: "La pirámide en un proyecto Vue" },
        {
          type: "list",
          items: [
            "**Funciones y composables**: tests unitarios rápidos, sin montar componentes cuando no usan ciclo de vida.",
            "**Componentes**: monta, interactúa como el usuario y verifica lo que se ve.",
            "**Stores**: prueba acciones y getters con una instancia de Pinia nueva en cada test.",
            "**Flujos completos**: Playwright contra la app construida para login, compra o alta.",
          ],
        },
        { type: "h2", text: "Probar un componente" },
        {
          type: "code",
          lang: "typescript",
          code: `import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SelectorCantidad from './SelectorCantidad.vue'

describe('SelectorCantidad', () => {
  it('emite el nuevo valor al pulsar +', async () => {
    const wrapper = mount(SelectorCantidad, { props: { modelValue: 1 } })
    await wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[2]])
  })

  it('deshabilita − en el mínimo', () => {
    const wrapper = mount(SelectorCantidad, { props: { modelValue: 2, min: 2 } })
    expect(wrapper.get('button').attributes('disabled')).toBeDefined()
  })
})`,
        },
        {
          type: "p",
          text: "`trigger` devuelve una promesa que espera al siguiente render, por eso se usa `await`. Para esperar promesas pendientes de tu código (una petición simulada), usa `await flushPromises()`. Busca elementos con `get` (falla si no existe, mejor mensaje de error) y `find` (devuelve un wrapper vacío). Preferir atributos `data-test` o texto visible frente a clases CSS hace los tests más estables.",
        },
        { type: "h2", text: "Componentes con Pinia y router" },
        {
          type: "code",
          lang: "typescript",
          code: `import { createTestingPinia } from '@pinia/testing'

it('muestra el total del carrito', () => {
  const wrapper = mount(ResumenCarrito, {
    global: {
      plugins: [createTestingPinia({
        initialState: { carrito: { items: [{ id: 1, precio: 10, cantidad: 3 }] } },
        createSpy: vi.fn,
      })],
      stubs: { RouterLink: true },
    },
  })
  expect(wrapper.text()).toContain('30.00 €')
  const carrito = useCarritoStore()
  expect(carrito.agregar).not.toHaveBeenCalled() // las acciones son espías por defecto
})`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para probar un **store** en sí, no uses `createTestingPinia`: crea una instancia real con `setActivePinia(createPinia())` en un `beforeEach` y llama a sus acciones. Así cada test empieza con estado limpio.",
        },
        { type: "h2", text: "Simular la red" },
        {
          type: "p",
          text: "En lugar de simular `fetch` a mano en cada test, usa **MSW** (Mock Service Worker): defines manejadores por URL y método, y tanto los tests como el entorno de desarrollo pueden usarlos. Tu código de producción no cambia y los tests cubren también la serialización de peticiones.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `const server = setupServer(
  http.get('/api/productos/:id', ({ params }) => HttpResponse.json({ id: Number(params.id), nombre: 'Teclado' })),
)
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())`,
        },
        { type: "h2", text: "Probar composables" },
        {
          type: "p",
          text: "Un composable que solo usa `ref` y `computed` se prueba llamándolo directamente. Si usa hooks de ciclo de vida o `inject`, móntalo dentro de un componente mínimo de prueba o usa una utilidad `withSetup` que crea una app, ejecuta el composable en su `setup` y devuelve el resultado. Recuerda desmontar la app al final para ejecutar las limpiezas.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { createApp } from 'vue'

export function withSetup<T>(composable: () => T) {
  let resultado!: T
  const app = createApp({ setup() { resultado = composable(); return () => null } })
  app.mount(document.createElement('div'))
  return [resultado, app] as const
}

it('cuenta pulsaciones de Escape', () => {
  let n = 0
  const [, app] = withSetup(() => useTeclaEscape(() => n++))
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  app.unmount()
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  expect(n).toBe(1) // tras desmontar, el listener se eliminó
})`,
        },
        { type: "h2", text: "Hábitos que evitan tests frágiles" },
        {
          type: "list",
          items: [
            "No pruebes detalles internos (`wrapper.vm.algo`) salvo que no haya alternativa.",
            "Controla el tiempo con `vi.useFakeTimers()` y las fechas con `vi.setSystemTime`.",
            "Usa `@testing-library/vue` si prefieres consultas por rol accesible.",
            "Ejecuta `vitest --coverage` en CI y revisa las ramas críticas, no solo el porcentaje.",
          ],
        },
      ],
      keyTakeaways: [
        "Vitest comparte la configuración de Vite y entiende `.vue` y TypeScript.",
        "Monta con `mount`, interactúa con `trigger` y espera con `await` o `flushPromises`.",
        "`createTestingPinia` aísla componentes; prueba los stores con una instancia real.",
        "MSW simula la red de forma realista y reutilizable.",
      ],
    },
    {
      slug: "vue-seguridad-xss-v-html-y-despliegue",
      title: "Seguridad en Vue: XSS, v-html y despliegue seguro",
      summary:
        "Protege tus apps Vue frente a XSS: cuándo es peligroso v-html, URLs y estilos inyectados, plantillas dinámicas, CSP, tokens y dependencias.",
      skillId: "vue",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Vue protege por defecto contra la forma más común de XSS: todo lo que interpolas con `{{ }}` o enlazas con `v-bind` se trata como texto o como valor de atributo y se **escapa**. Pero Vue no puede protegerte de todo. Hay APIs que, por diseño, ejecutan o insertan contenido sin escapar, y conviene conocerlas una a una.",
        },
        { type: "h2", text: "v-html: inserta HTML sin escapar" },
        {
          type: "p",
          text: "`v-html` asigna `innerHTML` directamente. A diferencia de Angular, **Vue no sanitiza** ese contenido. Si el HTML proviene del usuario, aunque sea indirectamente (un CMS, un campo de perfil, un comentario guardado), un atacante puede inyectar `<img src=x onerror=...>` y ejecutar código en tu dominio.",
        },
        {
          type: "code",
          lang: "vue",
          code: `<script setup lang="ts">
import DOMPurify from 'dompurify'
import { marked } from 'marked'

const { markdown } = defineProps<{ markdown: string }>()

const htmlSeguro = computed(() =>
  DOMPurify.sanitize(marked.parse(markdown, { async: false }), {
    ALLOWED_TAGS: ['p', 'strong', 'em', 'a', 'ul', 'ol', 'li', 'code', 'pre'],
    ALLOWED_ATTR: ['href'],
  }),
)
</script>

<template>
  <!-- ❌ <div v-html="markdown" /> -->
  <div class="contenido" v-html="htmlSeguro" />
</template>`,
          caption: "Si necesitas v-html, sanitiza con una lista blanca estricta.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Sanitiza también en el servidor al guardar el contenido. La sanitización en el cliente protege tu vista, pero otros consumidores de la API (apps móviles, emails) podrían renderizar el HTML malicioso.",
        },
        { type: "h2", text: "URLs y estilos controlados por el usuario" },
        {
          type: "p",
          text: "`:href=\"usuario.web\"` parece inofensivo, pero si el valor es `javascript:alert(document.cookie)`, el enlace ejecuta código al hacer clic. Vue no filtra protocolos. Valida las URLs con una lista de protocolos permitidos. Lo mismo ocurre con `:style` cuando el usuario controla el CSS completo: puede superponer elementos falsos para engañar con clics (*clickjacking* en la propia página).",
        },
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
}`,
        },
        { type: "h2", text: "Nunca uses contenido del usuario como plantilla" },
        {
          type: "p",
          text: "Si montas una aplicación Vue sobre HTML renderizado por el servidor que contiene datos del usuario, o compilas plantillas en tiempo de ejecución con contenido externo, un atacante puede escribir `{{ constructor.constructor('alert(1)')() }}` y Vue lo evaluará como expresión. Usa el build de solo runtime con plantillas precompiladas y, si Vue controla un fragmento de HTML generado por el servidor, escapa las llaves o usa `v-pre` en las zonas con contenido del usuario.",
        },
        { type: "h2", text: "Tokens, CSP y cabeceras" },
        {
          type: "list",
          items: [
            "Prefiere cookies `HttpOnly`, `Secure` y `SameSite` para la sesión en lugar de tokens en `localStorage`, que cualquier XSS puede leer.",
            "Si usas cookies, protege las mutaciones contra CSRF con un token o comprobando el origen en el servidor.",
            "Define una **Content Security Policy** estricta: sin `unsafe-inline` ni `unsafe-eval` en `script-src`. El build de Vue con plantillas precompiladas no necesita `eval`.",
            "Añade `X-Content-Type-Options: nosniff`, `Referrer-Policy` y `frame-ancestors` en la CSP para evitar que embeban tu app.",
          ],
        },
        { type: "h2", text: "SSR: serializar el estado con seguridad" },
        {
          type: "p",
          text: "En SSR el estado inicial se incrusta en el HTML dentro de un `script`. Si se serializa con `JSON.stringify` y contiene `</script>`, un atacante puede cerrar la etiqueta e inyectar código. Nuxt usa `devalue`, que escapa estos casos. Si montas SSR a mano, usa un serializador seguro y nunca concatenes cadenas en el HTML.",
        },
        { type: "h2", text: "Dependencias y secretos" },
        {
          type: "p",
          text: "Las variables con prefijo `VITE_` se incrustan en el bundle del cliente y cualquiera puede leerlas: nunca pongas ahí claves privadas. En Nuxt, solo `runtimeConfig.public` llega al cliente. Ejecuta `npm audit` y una herramienta como Renovate o Dependabot, fija versiones con el lockfile y revisa con lupa los componentes de terceros que usan `v-html` internamente.",
        },
        {
          type: "p",
          text: "Por último, mantén Vue y sus librerías al día: el equipo publica correcciones de seguridad en versiones de parche, y quedarse varios minors atrás hace que actualizar cuando surge una vulnerabilidad sea mucho más arriesgado.",
        },
      ],
      keyTakeaways: [
        "Vue escapa la interpolación y los bindings, pero `v-html` no se sanitiza.",
        "Sanitiza HTML con DOMPurify y una lista blanca, también en el servidor.",
        "Valida protocolos de URLs dinámicas: Vue no bloquea `javascript:`.",
        "Nunca compiles contenido del usuario como plantilla; usa `v-pre` si hace falta.",
        "Las variables `VITE_` son públicas; los secretos solo viven en el servidor.",
      ],
    },
  ],
};

export default track;
