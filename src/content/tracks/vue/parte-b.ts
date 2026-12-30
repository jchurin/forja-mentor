import type { Lesson } from "../../types";

/** Vue (formato guiado): lecciones 9–16. Plan: docs/curriculum/vue.md */
const lessons: Lesson[] = [
  {
    slug: "vue-formularios-con-v-model",
    title: "Formularios con v-model y validación",
    summary: "Conecta campos con v-model y sus modificadores, deriva los errores con un computed, muéstralos en el momento justo y evita envíos dobles.",
    skillId: "vue",
    level: "principiante",
    minutes: 8,
    module: "Datos que reaccionan",
    objective: "conectar campos con `v-model`, validar con un `computed` y evitar envíos dobles con mensajes de error accesibles.",
    blocks: [
      {
        type: "p",
        text: "Vas a hacer el registro de una app de entradas: email, contraseña y cantidad de entradas. Necesitas leer lo que escribe la persona, avisarle si algo está mal sin gritarle antes de que termine, y que un doble clic en «Crear cuenta» no cree dos cuentas.",
      },
      {
        type: "term",
        term: "v-model",
        definition: "una directiva que conecta un campo del formulario con un dato en las dos direcciones: lo que se escribe actualiza el dato, y si el dato cambia, el campo lo muestra.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "`v-model` es como un documento compartido en línea: si tú escribes, el otro lo ve al instante, y si el otro corrige, tú también lo ves. El campo y el dato siempre muestran lo mismo.",
      },
      { type: "h2", text: "Conectar campos con v-model" },
      {
        type: "code",
        lang: "vue",
        code: `<script setup lang="ts">
import { reactive } from 'vue'
const form = reactive({ email: '', clave: '', entradas: 1, acepta: false })
</script>

<template>
  <input v-model.trim="form.email" type="email" />
  <input v-model="form.clave" type="password" />
  <input v-model.number="form.entradas" type="number" min="1" />
  <label><input v-model="form.acepta" type="checkbox" /> Acepto los términos</label>
</template>`,
      },
      {
        type: "p",
        text: "Aquí `reactive` va bien: el formulario es un grupo de datos que nunca reemplazas entero. Los modificadores limpian el valor por ti: `.trim` quita espacios al principio y al final, `.number` convierte el texto en número y `.lazy` actualiza al salir del campo en lugar de en cada tecla. En un checkbox, `v-model` guarda `true` o `false`.",
      },
      {
        type: "check",
        question: "El campo de entradas tiene `v-model=\"form.entradas\"` sin modificador. El usuario escribe 2 y tu código hace `form.entradas + 1`. ¿Qué obtienes?",
        options: [
          "3, porque `type=\"number\"` hace que el campo entregue un número.",
          "«21», porque el campo entrega texto y `+` lo concatena.",
          "Un error de Vue, porque no se puede sumar un texto a un número.",
        ],
        answer: 1,
        explanation: "Los campos del navegador entregan texto, incluso los de tipo número. Sin `.number`, `form.entradas` vale «2» y «2» + 1 da «21». `v-model.number` lo convierte en número.",
      },
      { type: "h2", text: "Errores derivados, no sincronizados" },
      {
        type: "p",
        text: "Los errores dependen de lo que hay en el formulario: son un valor derivado. Por eso van en un `computed`, nunca en refs que actualizas a mano. Además, nadie quiere ver «email inválido» antes de terminar de escribir: guardas qué campos ya fueron **tocados** y muestras el error solo en esos.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `const tocados = reactive({ email: false, clave: false })
const enviando = ref(false)

const errores = computed(() => ({
  email: form.email.includes('@') ? '' : 'Escribe un email válido',
  clave: form.clave.length >= 12 ? '' : 'Mínimo 12 caracteres',
}))
const valido = computed(() => !errores.value.email && !errores.value.clave)

async function enviar() {
  tocados.email = tocados.clave = true
  if (!valido.value || enviando.value) return
  enviando.value = true
  try { await api.registrar(form) } finally { enviando.value = false }
}`,
      },
      {
        type: "p",
        text: "Al enviar, marcas todo como tocado para mostrar los errores pendientes. La bandera `enviando` corta un segundo envío mientras el primero sigue en curso, y `finally` la apaga aunque la petición falle. En proyectos grandes, las reglas se escriben con un **esquema** de una librería como Zod, y el mismo esquema se usa también en el servidor.",
      },
      {
        type: "term",
        term: "Esquema de validación",
        definition: "una descripción de cómo debe ser cada dato (un email, un número mayor que 0) que una librería usa para revisar el formulario y devolver los errores.",
      },
      {
        type: "code",
        lang: "vue",
        code: `<template>
  <form novalidate @submit.prevent="enviar">
    <label for="email">Email</label>
    <input id="email" v-model.trim="form.email" @blur="tocados.email = true"
           :aria-invalid="tocados.email && !!errores.email" aria-describedby="email-error" />
    <p v-if="tocados.email && errores.email" id="email-error">{{ errores.email }}</p>
    <button type="submit" :disabled="enviando">{{ enviando ? 'Creando…' : 'Crear cuenta' }}</button>
  </form>
</template>`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para que el formulario sea accesible, conecta cada campo con su `label` mediante `for` e `id`, marca el campo con `aria-invalid` cuando tiene un error y enlaza el mensaje con `aria-describedby`. Así un lector de pantalla lee el error al entrar en el campo.",
      },
      {
        type: "try",
        prompt: "Imagina que el usuario hace doble clic muy rápido en «Crear cuenta». Recorre la función `enviar`: ¿qué pasa en el segundo clic?",
        answer: "En el primer clic, `enviando` pasa a `true` antes de esperar al servidor. El segundo clic llega mientras tanto, encuentra `enviando.value === true` y sale con `return` sin enviar nada. Además el botón queda desactivado con `:disabled=\"enviando\"`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La validación del navegador ayuda a la persona, pero no protege nada: cualquiera puede enviar datos a tu API sin pasar por el formulario. El servidor siempre tiene que volver a validar.",
      },
      {
        type: "check",
        question: "Un compañero guarda los errores en `const errorEmail = ref('')` y los actualiza dentro de `@input`. A veces el mensaje queda viejo cuando el email se rellena con autocompletar. ¿Qué cambio lo arregla de raíz?",
        options: [
          "Escuchar también `@change` y `@blur` además de `@input`, así ningún cambio del campo queda sin validar.",
          "Calcular los errores con un `computed` a partir de `form`, así siempre coinciden con el campo.",
          "Usar `v-model.lazy`, que sincroniza el valor justo cuando el autocompletar termina.",
        ],
        answer: 1,
        explanation: "Sumar eventos tapa un caso pero deja otros. Si los errores se derivan del estado con `computed`, cualquier forma de cambiar el campo (teclado, autocompletar, código) los mantiene al día.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta aquí todo vivía en un solo componente. En el próximo módulo vas a dividir la pantalla en piezas que se pasan datos entre sí, empezando por las props.",
      },
    ],
    keyTakeaways: [
      "`v-model` conecta un campo con un dato en las dos direcciones; `.trim`, `.number` y `.lazy` ajustan el valor.",
      "Los errores son un `computed` del formulario; los campos tocados deciden cuándo mostrarlos.",
      "Una bandera `enviando` con `finally` evita envíos dobles.",
      "Conecta `label`, `aria-invalid` y `aria-describedby`, y valida siempre otra vez en el servidor.",
    ],
  },
  {
    slug: "vue-props",
    title: "Props: pasar datos al hijo",
    summary: "Declara props tipadas con defineProps, dales valores por defecto, desestructúralas sin perder reactividad y entiende por qué son de solo lectura.",
    skillId: "vue",
    level: "intermedio",
    minutes: 8,
    module: "Componentes que se hablan",
    objective: "declarar props tipadas con valores por defecto y explicar por qué el hijo no debe modificarlas.",
    blocks: [
      {
        type: "p",
        text: "Tu cartelera muestra veinte tarjetas de películas. Todas se ven igual, pero cada una tiene otro título, otro póster y otra duración. No vas a escribir veinte componentes: escribes uno, `TarjetaPelicula`, y el componente padre le pasa los datos de cada película.",
      },
      {
        type: "term",
        term: "Prop",
        definition: "un dato que el componente padre le pasa al hijo, escrito como un atributo: `<TarjetaPelicula titulo=\"Coco\" />`. El hijo lo recibe y lo usa, pero no lo cambia.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Las props son como el pedido que le pasas a un cocinero: «una pizza grande, sin cebolla». El cocinero la prepara según el pedido, pero no puede cambiar lo que pediste. Si quiere sugerir otra cosa, te avisa, y tú decides.",
      },
      { type: "h2", text: "Declarar props con defineProps" },
      {
        type: "code",
        lang: "vue",
        code: `<!-- TarjetaPelicula.vue -->
<script setup lang="ts">
const { titulo, duracion, apta = 'ATP', etiquetas = [] } = defineProps<{
  titulo: string
  duracion: number
  apta?: 'ATP' | '+13' | '+16'
  etiquetas?: string[]
}>()
</script>

<template>
  <h3>{{ titulo }} · {{ duracion }} min · {{ apta }}</h3>
  <span v-for="e in etiquetas" :key="e">{{ e }}</span>
</template>`,
      },
      {
        type: "p",
        text: "`defineProps` declara qué props acepta el componente. Entre `< >` va el tipo: `titulo` es obligatoria y es texto; `apta?` lleva signo de pregunta porque es opcional, y solo acepta tres valores. Al desestructurar puedes dar valores por defecto con `=`: si el padre no pasa `apta`, vale `'ATP'`.",
      },
      {
        type: "term",
        term: "Tipo",
        definition: "una etiqueta que dice qué forma tiene un dato (texto, número, lista de textos). TypeScript la usa para avisarte, mientras escribes, si pasas algo que no corresponde.",
      },
      { type: "h2", text: "Pasar props desde el padre" },
      {
        type: "code",
        lang: "vue",
        code: `<template>
  <TarjetaPelicula
    v-for="p in peliculas" :key="p.id"
    :titulo="p.titulo"
    :duracion="p.minutos"
    apta="+13"
  />
</template>`,
      },
      {
        type: "p",
        text: "Recuerda los dos puntos: `:duracion=\"p.minutos\"` pasa el número de la variable, mientras que `apta=\"+13\"` pasa el texto literal. Sin los dos puntos, `duracion=\"120\"` llegaría como el texto «120», no como número, y TypeScript te avisaría. En la plantilla del padre puedes escribir las props en camelCase o en kebab-case (`fecha-estreno`): Vue las trata igual.",
      },
      {
        type: "check",
        question: "Escribes `<TarjetaPelicula titulo=\"p.titulo\" />` y todas las tarjetas dicen «p.titulo». ¿Qué falta?",
        options: [
          "Declarar `titulo` como opcional en `defineProps` del hijo.",
          "Los dos puntos: `:titulo=\"p.titulo\"`, para que se evalúe la variable.",
          "Usar `{{ p.titulo }}` como valor del atributo, entre las comillas.",
        ],
        answer: 1,
        explanation: "Sin `:`, el atributo recibe el texto literal. Con `:` (v-bind), Vue evalúa la expresión y pasa el valor de `p.titulo`.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Dos detalles que verás seguido. Una prop booleana funciona como en HTML: escribir solo `<TarjetaPelicula destacada />` equivale a `true`, y si no la escribes vale `false`. Y si falta una prop obligatoria o llega con otro tipo, Vue te avisa en la consola mientras desarrollas.",
      },
      { type: "h2", text: "Las props son de solo lectura" },
      {
        type: "p",
        text: "Los datos fluyen en un solo sentido: del padre al hijo. Si el hijo cambiara una prop, el padre no se enteraría y los dos quedarían mostrando cosas distintas. Vue te avisa en la consola si lo intentas. Si el hijo necesita un valor propio que arranca con la prop, cópialo en un `ref`; si es un cálculo, usa un `computed`.",
      },
      {
        type: "diagram",
        caption: "Los datos bajan como props; los cambios suben como eventos (lo ves en la próxima lección).",
        layout: "flow",
        nodes: [
          { label: "Padre", sub: "dueño de los datos" },
          { label: "Props", sub: "bajan al hijo", highlight: true },
          { label: "Hijo", sub: "los muestra, no los cambia" },
          { label: "Evento", sub: "sube al padre para pedir cambios" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Desde Vue 3.5, desestructurar `defineProps` mantiene la reactividad dentro del componente. La trampa: si pasas una de esas variables a un `watch` o a un composable, envuélvela en un getter, `watch(() => titulo, ...)`. Si pasas `titulo` a secas, se pasa el valor de ese momento y no se entera de los cambios.",
      },
      {
        type: "try",
        prompt: "Un componente `ContadorEntradas` recibe la prop `inicial` y tiene un botón «+». Piensa cómo harías que el botón sume sin modificar la prop.",
        answer: "Copia la prop en un estado propio: `const cantidad = ref(inicial)` y el botón hace `cantidad.value++`. La prop solo da el punto de partida; desde ahí el hijo maneja su propio estado. Si el padre necesita conocer la cantidad, el hijo le avisa con un evento.",
      },
      {
        type: "check",
        question: "Una prop `etiquetas?: string[]` es opcional. El padre no la pasa y la plantilla del hijo hace `etiquetas.length`. ¿Cómo evitas el error?",
        options: [
          "Dando un valor por defecto al desestructurar: `etiquetas = []`.",
          "Haciendo `etiquetas.push('nueva')` en el hijo para que nunca esté vacía.",
          "Marcándola como obligatoria y confiando en que siempre llegue.",
        ],
        answer: 0,
        explanation: "Si no se pasa una prop opcional, vale `undefined`. Un valor por defecto la deja siempre definida. Modificarla en el hijo está prohibido, y hacerla obligatoria cambia el contrato del componente.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las props llevan datos hacia abajo. En la próxima lección vas a hacer el camino inverso: que el hijo avise al padre que algo pasó, y crear controles propios que funcionen con `v-model`.",
      },
    ],
    keyTakeaways: [
      "Las props pasan datos del padre al hijo y se declaran con `defineProps` y un tipo.",
      "Al desestructurar puedes dar valores por defecto; para usarlas en un `watch`, envuélvelas en un getter.",
      "Usa `:` para pasar valores de variables; sin `:` pasas un texto literal.",
      "El hijo nunca modifica una prop: copia el valor en un `ref` o pide el cambio con un evento.",
    ],
  },
  {
    slug: "vue-emits-y-define-model",
    title: "Eventos propios y v-model en tus componentes",
    summary: "Haz que un hijo avise al padre con defineEmits y crea controles propios compatibles con v-model usando defineModel.",
    skillId: "vue",
    level: "intermedio",
    minutes: 8,
    module: "Componentes que se hablan",
    objective: "avisar al padre con `defineEmits` y crear un control propio compatible con `v-model` usando `defineModel`.",
    blocks: [
      {
        type: "p",
        text: "Tienes un componente `SelectorButacas` y el padre necesita saber qué butaca eligió la persona para calcular el precio. El hijo no puede cambiar los datos del padre. ¿Cómo le avisa que algo pasó?",
      },
      {
        type: "term",
        term: "Emitir un evento",
        definition: "que un componente hijo avise a su padre que algo ocurrió, igual que un botón avisa con `click`. El padre lo escucha con `@`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Volvamos al cocinero. Si se terminó el queso, no cambia tu pedido por su cuenta: toca el timbre y te avisa «no hay queso». Tú decides qué hacer. Emitir un evento es tocar ese timbre.",
      },
      { type: "h2", text: "Declarar eventos con defineEmits" },
      {
        type: "code",
        lang: "vue",
        code: `<!-- SelectorButacas.vue -->
<script setup lang="ts">
const emit = defineEmits<{
  elegir: [butaca: string]
  cancelar: []
}>()
</script>

<template>
  <button v-for="b in ['A1', 'A2', 'A3']" :key="b" @click="emit('elegir', b)">{{ b }}</button>
  <button @click="emit('cancelar')">Cancelar</button>
</template>`,
      },
      {
        type: "p",
        text: "`defineEmits` declara qué eventos puede emitir el componente y qué datos lleva cada uno: `elegir` lleva un texto con la butaca, `cancelar` no lleva nada. `emit('elegir', b)` dispara el evento. Declararlo documenta el componente y permite que el editor autocomplete y revise los datos.",
      },
      {
        type: "code",
        lang: "vue",
        code: `<!-- El padre -->
<SelectorButacas @elegir="(b) => (butacaElegida = b)" @cancelar="volver" />`,
      },
      {
        type: "check",
        question: "Un compañero nombró un evento `click-boton-azul`. ¿Qué le sugieres?",
        options: [
          "Nada, es un buen nombre porque describe con precisión qué botón se tocó.",
          "Nombrarlo por lo que significa para la app, como `elegir` o `confirmar-compra`.",
          "Usar siempre `change` para todos los eventos, así el padre escucha uno solo.",
        ],
        answer: 1,
        explanation: "Al padre le importa qué pasó, no qué botón se tocó. Si mañana el botón cambia de color o se vuelve un menú, `elegir` sigue teniendo sentido.",
      },
      { type: "h2", text: "v-model en tus propios componentes" },
      {
        type: "p",
        text: "Muchas veces el patrón es «el padre pasa un valor y el hijo avisa cuando cambia». Es lo que hace `v-model` con un `<input>`. Con `defineModel` puedes lograr lo mismo en tus componentes con una sola línea: declara la prop y el evento a la vez, y te da un `ref` que puedes leer y escribir.",
      },
      {
        type: "code",
        lang: "vue",
        code: `<!-- SelectorCantidad.vue -->
<script setup lang="ts">
const cantidad = defineModel<number>({ default: 1 })
const { max = 10 } = defineProps<{ max?: number }>()
</script>

<template>
  <button :disabled="cantidad <= 1" @click="cantidad--">−</button>
  <output>{{ cantidad }}</output>
  <button :disabled="cantidad >= max" @click="cantidad++">+</button>
</template>

<!-- Uso en el padre: <SelectorCantidad v-model="entradas" :max="6" /> -->`,
      },
      {
        type: "p",
        text: "Cuando el hijo hace `cantidad++`, no modifica ninguna prop: `defineModel` emite por dentro un evento llamado `update:modelValue` con el valor nuevo, y el `v-model` del padre actualiza su variable `entradas`. El dato sigue siendo del padre; el hijo solo pide el cambio de forma cómoda.",
      },
      {
        type: "term",
        term: "defineModel",
        definition: "una función de Vue que crea en un componente la pareja «prop + evento de actualización» que `v-model` necesita, y la entrega como un `ref`.",
      },
      {
        type: "diagram",
        caption: "v-model en un componente propio es una prop que baja y un evento que sube.",
        layout: "flow",
        nodes: [
          { label: "Padre: entradas = 2", sub: "v-model=\"entradas\"" },
          { label: "Prop modelValue", sub: "baja el 2" },
          { label: "Hijo: cantidad++", sub: "defineModel", highlight: true },
          { label: "update:modelValue", sub: "sube el 3" },
          { label: "Padre: entradas = 3", sub: "todo se actualiza" },
        ],
      },
      {
        type: "try",
        prompt: "Un formulario de compra necesita dos valores de un mismo componente: la cantidad y el tipo de entrada. ¿Cómo lo resolverías con `defineModel`?",
        answer: "Con modelos con nombre: en el hijo, `const cantidad = defineModel<number>('cantidad')` y `const tipo = defineModel<string>('tipo')`. En el padre: `<SelectorEntradas v-model:cantidad=\"n\" v-model:tipo=\"t\" />`. Cada uno es su propia pareja de prop y evento.",
      },
      {
        type: "check",
        question: "Usas `<SelectorCantidad v-model=\"entradas\" />` pero al tocar «+» el número del padre no cambia. En el hijo ves `const { modelValue } = defineProps<{ modelValue: number }>()` y `modelValue++`. ¿Qué pasa?",
        options: [
          "El hijo intenta modificar una prop, de solo lectura; debería usar `defineModel` o emitir `update:modelValue`.",
          "Falta `.number` en el `v-model` del padre, así que el `++` trabaja sobre un texto y el padre lo ignora.",
          "`v-model` solo funciona con inputs nativos; en componentes hay que pasar el valor y escuchar `@click`.",
        ],
        answer: 0,
        explanation: "Las props no se modifican desde el hijo. Para que `v-model` funcione, el hijo tiene que emitir `update:modelValue`, y `defineModel` lo hace por ti cuando escribes en su ref.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con props y eventos ya armas componentes que se comunican. En la próxima lección vas a dejar que el padre decida qué contenido va dentro del hijo, con slots.",
      },
    ],
    keyTakeaways: [
      "Un hijo avisa al padre emitiendo eventos declarados con `defineEmits`.",
      "Nombra los eventos por lo que significan para la app, no por el detalle de la interfaz.",
      "`defineModel` crea la prop y el evento que `v-model` necesita y te da un `ref` para usarlos.",
      "Con modelos con nombre (`v-model:tipo`) un componente puede tener varios `v-model`.",
    ],
  },
  {
    slug: "vue-slots-y-atributos",
    title: "Slots y atributos heredados",
    summary: "Deja huecos en un componente para que el padre ponga su contenido con slots, pasa datos con slots con alcance y controla a dónde van los atributos.",
    skillId: "vue",
    level: "intermedio",
    minutes: 8,
    module: "Componentes que se hablan",
    objective: "dejar huecos que el padre rellena con slots (también con alcance) y controlar a dónde van los atributos que no son props.",
    blocks: [
      {
        type: "p",
        text: "Haces un componente `Tarjeta` con borde, sombra y título. En una pantalla adentro va un póster; en otra, un formulario; en otra, una lista de horarios. Si agregas una prop por cada caso, terminas con un componente de veinte props. Lo que quieres es una caja donde el padre ponga lo que necesite.",
      },
      {
        type: "term",
        term: "Slot",
        definition: "un hueco en la plantilla de un componente que el padre rellena con su propio contenido.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un slot es como un marco de fotos: el marco pone el borde y el vidrio, y tú decides qué foto va adentro. Un marco con varios espacios (uno grande y dos chicos) sería un componente con slots con nombre.",
      },
      { type: "h2", text: "Slots simples y con nombre" },
      {
        type: "code",
        lang: "vue",
        code: `<!-- Tarjeta.vue -->
<template>
  <article class="tarjeta">
    <header><slot name="titulo">Sin título</slot></header>
    <slot />
  </article>
</template>

<!-- Uso -->
<Tarjeta>
  <template #titulo>Funciones de hoy</template>
  <p>18:00 · 20:30 · 23:00</p>
</Tarjeta>`,
      },
      {
        type: "p",
        text: "`<slot />` es el hueco principal: ahí va todo lo que el padre escriba entre `<Tarjeta>` y `</Tarjeta>`. `<slot name=\"titulo\">` es un hueco con nombre, que el padre rellena con `<template #titulo>`. El texto dentro de `<slot>` («Sin título») es lo que se muestra si el padre no pone nada.",
      },
      {
        type: "check",
        question: "Un componente `Modal` necesita un título, un contenido y botones al pie que cambian en cada pantalla. ¿Qué diseño es más flexible?",
        options: [
          "Props `titulo`, `texto`, `boton1`, `boton2` y `boton3`, con un `v-if` para cada botón.",
          "Un slot `titulo`, el slot principal para el contenido y un slot `pie` para los botones.",
          "Un componente modal distinto para cada pantalla, copiando el estilo base.",
        ],
        answer: 1,
        explanation: "Con slots, cada pantalla pone el contenido y los botones que necesita sin que el modal tenga que preverlos. Las props sirven para datos simples; el marcado variable va en slots.",
      },
      { type: "h2", text: "Slots con alcance: el hijo pasa datos" },
      {
        type: "p",
        text: "A veces el hijo tiene los datos y el padre decide cómo se ven. Una `ListaPaginada` sabe qué elementos mostrar en cada página, pero cada pantalla dibuja las filas distinto. El hijo pasa cada elemento al slot como si fuera una prop, y el padre lo recibe al rellenarlo.",
      },
      {
        type: "code",
        lang: "vue",
        code: `<!-- ListaPaginada.vue -->
<li v-for="item in visibles" :key="item.id">
  <slot name="fila" :item="item">{{ item.id }}</slot>
</li>

<!-- Uso -->
<ListaPaginada :items="compras">
  <template #fila="{ item }">
    <strong>{{ item.pelicula }}</strong> — {{ item.total }}
  </template>
</ListaPaginada>`,
      },
      {
        type: "term",
        term: "Slot con alcance",
        definition: "un slot que entrega datos del hijo al contenido que escribe el padre, como `:item=\"item\"`, para que el padre decida cómo mostrarlos.",
      },
      { type: "h2", text: "Atributos que no son props" },
      {
        type: "p",
        text: "Si el padre escribe `<Tarjeta class=\"destacada\" id=\"hoy\" />` y `Tarjeta` no declara esas props, Vue las aplica solas al elemento raíz del hijo, el `<article>`. Esto se llama **herencia de atributos** y sirve para `class`, `id`, atributos `aria-*` y también para eventos como `@click`.",
      },
      {
        type: "term",
        term: "Atributos heredados (fallthrough)",
        definition: "los atributos que el padre pasa y el hijo no declaró como props; Vue los agrega al elemento raíz del hijo.",
      },
      {
        type: "code",
        lang: "vue",
        code: `<!-- CampoTexto.vue: los atributos van al input, no a la caja -->
<script setup lang="ts">
defineOptions({ inheritAttrs: false })
const { etiqueta } = defineProps<{ etiqueta: string }>()
</script>

<template>
  <label class="campo">{{ etiqueta }} <input v-bind="$attrs" /></label>
</template>`,
      },
      {
        type: "p",
        text: "Aquí el padre escribe `<CampoTexto etiqueta=\"Email\" type=\"email\" required />` y quiere que `type` y `required` lleguen al `<input>`, no al `<label>`. Con `inheritAttrs: false` apagas la herencia automática, y `v-bind=\"$attrs\"` pone esos atributos donde corresponde.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si un componente tiene varios elementos raíz, Vue no sabe a cuál darle los atributos y te avisa en la consola. En ese caso, usa `inheritAttrs: false` y `v-bind=\"$attrs\"` en el elemento que corresponda.",
      },
      {
        type: "try",
        prompt: "Tu componente `Boton` declara la prop `variante`. El padre escribe `<Boton variante=\"primario\" disabled aria-label=\"Pagar\" />`. ¿Qué llega como prop y qué como atributo heredado?",
        answer: "`variante` es una prop declarada, así que llega a `defineProps`. `disabled` y `aria-label` no están declaradas: son atributos heredados y Vue los aplica al elemento raíz del componente, normalmente el `<button>`.",
      },
      {
        type: "check",
        question: "Un compañero se queja: puso `class=\"grande\"` en `<CampoTexto>` y el estilo se aplica al `<input>`, no a la caja. ¿Por qué?",
        options: [
          "Porque `class` nunca se hereda en Vue: siempre va al primer elemento con estilos propios.",
          "Porque usa `inheritAttrs: false` y `v-bind=\"$attrs\"` en el input, y `$attrs` incluye `class`.",
          "Porque `class` debe declararse como prop en `defineProps` para llegar a la caja.",
        ],
        answer: 1,
        explanation: "`$attrs` contiene todos los atributos no declarados, `class` incluida. Si quieres que la clase vaya a la caja y el resto al input, tienes que repartirlos a mano. Conocer este detalle evita sorpresas con estilos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya diseñas el contrato completo de un componente. Para practicarlo, el ejercicio de esta lección te pide separar props de atributos como lo hace Vue. Después vas a ver qué pasa cuando un componente aparece y desaparece de la pantalla.",
      },
    ],
    keyTakeaways: [
      "Un slot es un hueco que el padre rellena; los slots con nombre permiten varios huecos.",
      "Los slots con alcance pasan datos del hijo al contenido del padre.",
      "Los atributos no declarados como props se heredan al elemento raíz del hijo.",
      "Con `inheritAttrs: false` y `v-bind=\"$attrs\"` decides a qué elemento van.",
    ],
    practice: ["vue-resolver-props"],
  },
  {
    slug: "vue-ciclo-de-vida-y-refs-de-plantilla",
    title: "Ciclo de vida y acceso al DOM",
    summary: "Ejecuta código cuando un componente aparece o desaparece con onMounted y onUnmounted, limpia lo que dejaste y accede a elementos con useTemplateRef.",
    skillId: "vue",
    level: "intermedio",
    minutes: 7,
    module: "Componentes que se hablan",
    objective: "ejecutar código al montar y desmontar un componente, limpiar lo que dejaste y acceder a un elemento con `useTemplateRef`.",
    blocks: [
      {
        type: "p",
        text: "Un buscador debe poner el cursor en el campo apenas se abre. Un modal debe cerrarse con la tecla Escape, escuchando el teclado de toda la ventana. Las dos cosas necesitan que el componente ya esté en pantalla, y la segunda debe dejar de escuchar cuando el modal se cierra.",
      },
      {
        type: "term",
        term: "Ciclo de vida",
        definition: "las etapas por las que pasa un componente: se crea, aparece en la página (se monta), se actualiza y desaparece (se desmonta).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en alquilar un departamento. Al mudarte (montar), conectas la luz y el internet. Al irte (desmontar), tienes que darlos de baja; si no, siguen funcionando y pagándose aunque ya no vivas ahí. Los listeners que no limpias son esas cuentas que siguen corriendo.",
      },
      { type: "h2", text: "onMounted y onUnmounted" },
      {
        type: "code",
        lang: "vue",
        code: `<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
const emit = defineEmits<{ cerrar: [] }>()

function alPresionar(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('cerrar')
}
onMounted(() => window.addEventListener('keydown', alPresionar))
onUnmounted(() => window.removeEventListener('keydown', alPresionar))
</script>`,
      },
      {
        type: "p",
        text: "`onMounted` recibe una función que Vue ejecuta cuando el componente ya está en la página: el DOM existe y puedes medirlo o conectar librerías. `onUnmounted` se ejecuta cuando el componente desaparece. Todo lo que conectas al montar (listeners globales, temporizadores, conexiones) lo desconectas al desmontar.",
      },
      {
        type: "diagram",
        caption: "El código de setup corre primero; el DOM ya existe en onMounted.",
        layout: "flow",
        nodes: [
          { label: "setup", sub: "script setup se ejecuta" },
          { label: "onMounted", sub: "el DOM ya existe", highlight: true },
          { label: "Actualizaciones", sub: "cuando cambian los datos" },
          { label: "onUnmounted", sub: "limpia lo que conectaste", highlight: true },
        ],
      },
      {
        type: "check",
        question: "Un modal agrega un listener de teclado a `window` al montarse, pero nunca lo quita. El usuario abre y cierra el modal diez veces. ¿Qué pasa al presionar Escape?",
        options: [
          "Nada raro: Vue quita los listeners de `window` automáticamente al desmontar.",
          "Se ejecutan diez listeners: cada apertura agregó uno y ninguno se quitó.",
          "El listener solo funciona la primera vez y después Escape deja de responder.",
        ],
        answer: 1,
        explanation: "Vue limpia los eventos de la plantilla, pero no lo que tú conectaste a mano en `window`. Cada montaje sumó un listener que sigue vivo: es una fuga de memoria y de comportamiento. Por eso va `removeEventListener` en `onUnmounted`.",
      },
      { type: "h2", text: "Tocar un elemento con useTemplateRef" },
      {
        type: "code",
        lang: "vue",
        code: `<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'
const campo = useTemplateRef<HTMLInputElement>('buscador')
onMounted(() => campo.value?.focus())
</script>

<template>
  <input ref="buscador" placeholder="Buscar película" />
</template>`,
      },
      {
        type: "p",
        text: "El atributo `ref=\"buscador\"` marca el elemento, y `useTemplateRef('buscador')` te da un ref que apunta a él. Antes de montar vale `null`, por eso se usa `?.`. Úsalo solo para lo que la plantilla no puede hacer: enfocar, medir, hacer scroll o pasarle el elemento a una librería de gráficos o mapas.",
      },
      {
        type: "term",
        term: "useId",
        definition: "una función de Vue que genera un identificador único y estable, útil para conectar un `label` con su `input` aunque el componente se use varias veces.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los hooks de ciclo de vida se registran mientras corre el `setup`. Si llamas a `onMounted` dentro de un `setTimeout` o después de un `await`, Vue ya no sabe a qué componente pertenece y no lo ejecuta. Regístralos siempre al principio, de forma síncrona.",
      },
      {
        type: "try",
        prompt: "Un componente muestra un reloj con `setInterval` que actualiza la hora cada segundo. Escribe en tu cabeza qué va en `onMounted` y qué en `onUnmounted`.",
        answer: "En `onMounted`: `const id = setInterval(() => (hora.value = new Date()), 1000)`, guardando `id` en una variable del componente. En `onUnmounted`: `clearInterval(id)`. Sin la limpieza, el temporizador seguiría corriendo después de cerrar la pantalla.",
      },
      {
        type: "check",
        question: "En el `setup` escribes `document.querySelector('#mapa').style.height = '400px'` y da error porque el elemento es `null`. ¿Por qué?",
        options: [
          "Porque `querySelector` no funciona en Vue: el DOM lo maneja el framework y no se puede consultar.",
          "Porque el `setup` corre antes de que el componente esté en la página; espera a `onMounted`.",
          "Porque falta `await nextTick()` en `main.ts` antes de montar la app sobre `#app`.",
        ],
        answer: 1,
        explanation: "Durante el `setup` el DOM del componente todavía no existe. En `onMounted` ya está, y `useTemplateRef` te da el elemento sin depender de ids globales.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El código para escuchar Escape sirve en muchos componentes. En la próxima lección vas a sacarlo a una función reutilizable: un composable.",
      },
    ],
    keyTakeaways: [
      "`onMounted` corre cuando el componente ya está en la página; `onUnmounted`, cuando desaparece.",
      "Todo lo que conectas a mano al montar (listeners globales, temporizadores) lo limpias al desmontar.",
      "`useTemplateRef` da acceso a un elemento marcado con `ref` en la plantilla.",
      "Registra los hooks al principio del `setup`, nunca después de un `await`.",
    ],
  },
  {
    slug: "vue-composables",
    title: "Composables: lógica reutilizable",
    summary: "Extrae lógica con estado a funciones useX reutilizables: qué reciben, qué devuelven, cómo aceptan refs o getters y qué errores evitar.",
    skillId: "vue",
    level: "intermedio",
    minutes: 8,
    module: "Componentes que se hablan",
    objective: "extraer lógica con estado a una función `useX` que acepte refs o getters y devuelva refs.",
    blocks: [
      {
        type: "p",
        text: "Tres pantallas de tu app piden datos al servidor: la cartelera, el detalle de una película y tus compras. En las tres escribiste lo mismo: un ref para los datos, otro para el error y un watcher que pide y cancela. Copiar y pegar funciona hasta que encuentras un bug y tienes que arreglarlo en tres lugares.",
      },
      {
        type: "term",
        term: "Composable",
        definition: "una función, por convención llamada `useAlgo`, que usa `ref`, `computed`, watchers o hooks de ciclo de vida para encapsular lógica con estado y reutilizarla en varios componentes.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un composable es como un electrodoméstico que enchufas en cada cocina que lo necesita. La licuadora es la misma en todas las casas, pero cada una tiene la suya, con su propio contenido adentro. Cada componente que llama a `useFetch` recibe su propio estado.",
      },
      { type: "h2", text: "Tu primer composable" },
      {
        type: "code",
        lang: "typescript",
        code: `import { ref, toValue, watchEffect, type MaybeRefOrGetter } from 'vue'
export function useFetch<T>(url: MaybeRefOrGetter<string>) {
  const datos = ref<T | null>(null)
  const error = ref<string | null>(null)
  watchEffect(async (onCleanup) => {
    const control = new AbortController()
    onCleanup(() => control.abort()) // la URL cambió: cancela la petición vieja
    try {
      const res = await fetch(toValue(url), { signal: control.signal })
      datos.value = await res.json()
      error.value = null
    } catch { if (!control.signal.aborted) error.value = 'No se pudo cargar' }
  })
  return { datos, error }
}`,
        caption: "composables/useFetch.ts: pide datos, reacciona a la URL y cancela lo viejo.",
      },
      {
        type: "p",
        text: "El composable crea sus refs adentro, así que cada llamada tiene los suyos. `watchEffect` vuelve a pedir los datos cuando cambia la URL y cancela la petición anterior con `onCleanup`. Al final devuelve un objeto con los refs. Al usarlo, desestructuras sin miedo, porque son refs: `const { datos, error } = useFetch(...)`.",
      },
      {
        type: "check",
        question: "Usas `useFetch` en dos componentes distintos. ¿Comparten el mismo `datos`?",
        options: [
          "Sí, porque es la misma función y guarda los datos en un solo lugar.",
          "No: cada llamada crea sus propios refs dentro de la función.",
          "Solo si están en la misma pantalla y piden la misma URL.",
        ],
        answer: 1,
        explanation: "Los refs se crean cuando llamas a la función, así que cada componente que la llama tiene los suyos. Es como dos licuadoras iguales: cada una tiene su contenido.",
      },
      { type: "h2", text: "Aceptar valores, refs o getters" },
      {
        type: "p",
        text: "`MaybeRefOrGetter<string>` significa «un texto, un ref de texto o una función que devuelve un texto». `toValue(url)` saca el valor de cualquiera de los tres. Así el composable funciona con una URL fija o con una que cambia: `useFetch(() => '/api/peliculas/' + id)`. Como `watchEffect` lee `toValue(url)`, se vuelve a ejecutar cuando cambia `id`.",
      },
      {
        type: "term",
        term: "MaybeRefOrGetter",
        definition: "un tipo de Vue que acepta un valor común, un ref o un getter. Combinado con `toValue`, permite que un composable reaccione si el argumento cambia.",
      },
      {
        type: "compare",
        caption: "Qué pasar como argumento a un composable",
        columns: ["Lo que pasas", "¿Reacciona a cambios?"],
        rows: [
          { label: "useFetch('/api/peliculas')", values: ["Un texto fijo", "No hace falta: nunca cambia"] },
          { label: "useFetch(url)", values: ["Un ref", "Sí"] },
          { label: "useFetch(() => '/api/p/' + id)", values: ["Un getter", "Sí, cuando cambia id"] },
          { label: "useFetch('/api/p/' + id)", values: ["El texto de ese momento", "No: queda con el id inicial"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos errores típicos. Uno: declarar el estado fuera de la función del composable; así lo comparten todos los componentes sin querer. Dos: llamar al composable dentro de un `setTimeout` o después de un `await`; los watchers y hooks de adentro ya no quedan asociados al componente.",
      },
      {
        type: "p",
        text: "Antes de escribir un composable para algo común, como leer el tamaño de la ventana, guardar en `localStorage` o esperar a que el usuario deje de escribir, revisa **VueUse**: una colección muy usada de composables probados.",
      },
      {
        type: "try",
        prompt: "Piensa un composable `useContador(inicial = 0)` que devuelva `cuenta`, `sumar` y `reiniciar`. ¿Qué va dentro de la función y qué devuelve?",
        answer: "Dentro: `const cuenta = ref(inicial)`, `function sumar() { cuenta.value++ }` y `function reiniciar() { cuenta.value = inicial }`. Devuelve `{ cuenta, sumar, reiniciar }`. El ref se crea dentro, así cada componente tiene su propio contador.",
      },
      {
        type: "check",
        question: "Llamas `useFetch('/api/peliculas/' + id)`, donde `id` viene de una prop. Al cambiar de película, los datos no se actualizan. ¿Qué cambias?",
        options: [
          "Nada: es un bug de Vue con props y composables, que se arregla recargando.",
          "Pasar un getter: `useFetch(() => '/api/peliculas/' + id)`, así lee el id actual.",
          "Llamar a `useFetch` dentro de `onMounted`, para que corra con la prop ya cargada.",
        ],
        answer: 1,
        explanation: "Con el texto armado de antemano, el composable recibe la URL de ese momento y no tiene forma de enterarse del cambio. Con un getter, `toValue` lo ejecuta dentro del `watchEffect` y Vue registra la dependencia con el id.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Practica con el ejercicio de paginación, que modela un composable típico. Después vas a ver cómo compartir datos con muchos componentes de un subárbol sin pasarlos por cada nivel.",
      },
    ],
    keyTakeaways: [
      "Un composable es una función `useX` que encapsula estado y lógica reutilizable.",
      "Crea el estado dentro de la función para que cada componente tenga el suyo.",
      "Acepta `MaybeRefOrGetter` y usa `toValue` para reaccionar si el argumento cambia.",
      "Devuelve un objeto de refs para que se pueda desestructurar sin perder reactividad.",
    ],
    practice: ["vue-composable-paginacion"],
  },
  {
    slug: "vue-provide-inject",
    title: "provide e inject: datos para todo un subárbol",
    summary: "Comparte datos con muchos descendientes sin pasar props por cada nivel, usando provide e inject con una clave tipada y estado de solo lectura.",
    skillId: "vue",
    level: "intermedio",
    minutes: 7,
    module: "Componentes que se hablan",
    objective: "compartir datos con muchos descendientes sin prop drilling, con una clave tipada y estado de solo lectura.",
    blocks: [
      {
        type: "p",
        text: "Tu app tiene un tema claro u oscuro. El botón que lo cambia está en el menú, y lo usan tarjetas, botones e íconos a cinco niveles de profundidad. Pasar el tema como prop por cada componente intermedio, aunque no lo usen, es tedioso y frágil.",
      },
      {
        type: "term",
        term: "Prop drilling",
        definition: "pasar una prop por varios componentes intermedios que no la usan, solo para que llegue a uno que está más abajo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el wifi de una casa. No pasas un cable de habitación en habitación: el router emite la señal y cualquier dispositivo de la casa se conecta. `provide` es el router y `inject` es conectarse. Fuera de la casa, es decir, fuera de ese subárbol de componentes, no hay señal.",
      },
      { type: "h2", text: "Proveer e inyectar" },
      {
        type: "code",
        lang: "typescript",
        code: `// tema.ts
import type { InjectionKey, Ref } from 'vue'
export interface Tema { modo: Readonly<Ref<'claro' | 'oscuro'>>; alternar: () => void }
export const TEMA: InjectionKey<Tema> = Symbol('tema')

// App.vue (el ancestro)
const modo = ref<'claro' | 'oscuro'>('claro')
provide(TEMA, {
  modo: readonly(modo),
  alternar: () => (modo.value = modo.value === 'claro' ? 'oscuro' : 'claro'),
})

// BotonTema.vue (en cualquier nivel por debajo)
const tema = inject(TEMA)
if (!tema) throw new Error('BotonTema necesita estar dentro de App')`,
      },
      {
        type: "p",
        text: "`provide(clave, valor)` deja un valor disponible para todos los descendientes. `inject(clave)` lo busca hacia arriba en el árbol y lo devuelve. Si nadie lo proveyó, devuelve `undefined`, por eso conviene comprobarlo y dar un error claro.",
      },
      {
        type: "term",
        term: "InjectionKey",
        definition: "una clave única (creada con `Symbol`) que identifica lo que se provee. Lleva el tipo del valor, así `inject` sabe qué forma tiene lo que devuelve.",
      },
      {
        type: "check",
        question: "¿Por qué se usa `Symbol('tema')` como clave en lugar del texto `'tema'`?",
        options: [
          "Porque `provide` no acepta textos como clave, solo objetos y símbolos.",
          "Porque cada `Symbol` es único y no choca con otra clave; la `InjectionKey` lleva el tipo.",
          "Porque los `Symbol` son más rápidos de buscar y `inject` encuentra el valor antes.",
        ],
        answer: 1,
        explanation: "Con textos, dos librerías podrían usar `'tema'` y pisarse. Un `Symbol` es único aunque tenga la misma descripción, y la `InjectionKey` hace que TypeScript conozca el tipo del valor inyectado.",
      },
      { type: "h2", text: "Quién puede cambiar el dato" },
      {
        type: "p",
        text: "Fíjate que se provee `readonly(modo)` junto con la función `alternar`. Los descendientes pueden leer el modo, pero solo pueden cambiarlo a través de la función. Así el estado cambia en un solo lugar y, cuando hay un bug, sabes dónde buscar.",
      },
      {
        type: "diagram",
        caption: "Lo provisto llega a todo el subárbol del componente que lo provee, sin pasar por props.",
        layout: "nested",
        root: {
          label: "App.vue",
          sub: "provide(TEMA)",
          highlight: true,
          children: [
            { label: "Menu.vue", sub: "no lo usa", children: [{ label: "BotonTema.vue", sub: "inject(TEMA)", highlight: true }] },
            { label: "Cartelera.vue", sub: "no lo usa", children: [{ label: "TarjetaPelicula.vue", sub: "inject(TEMA)", highlight: true }] },
          ],
        },
      },
      {
        type: "compare",
        caption: "Tres formas de compartir datos",
        columns: ["Alcance", "Cuándo usarla"],
        rows: [
          { label: "Props", values: ["Padre a hijo directo", "Casi siempre: es explícito y fácil de seguir"] },
          { label: "provide / inject", values: ["Un subárbol", "Tema, un formulario de varios pasos, pestañas"] },
          { label: "Pinia", values: ["Toda la app", "Sesión, carrito, preferencias globales"] },
        ],
      },
      {
        type: "try",
        prompt: "Un componente `Pestanas` tiene varios hijos `Pestana`, y cada uno necesita saber cuál está activa y poder activarse. ¿Qué proveerías?",
        answer: "En `Pestanas`: `provide(PESTANAS, { activa: readonly(activa), activar: (id) => (activa.value = id) })`. Cada `Pestana` hace `inject(PESTANAS)`, compara su id con `activa.value` y llama a `activar(id)` al hacer clic. El estado vive en un solo lugar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No uses `provide/inject` para todo. Las props hacen visible de dónde viene cada dato; con `inject` esa conexión queda escondida. Úsalo cuando el prop drilling realmente molesta, y para estado de toda la app prefiere Pinia, que verás pronto.",
      },
      {
        type: "check",
        question: "Un componente hace `inject(TEMA)` y recibe `undefined`. ¿Qué es lo más probable?",
        options: [
          "Que el componente no está dentro del subárbol del ancestro que hizo `provide`.",
          "Que `inject` solo funciona en el hijo directo de quien hizo `provide`, no en los nietos.",
          "Que hay que llamar a `inject` en `onMounted`, cuando el ancestro ya terminó de proveer.",
        ],
        answer: 0,
        explanation: "`inject` busca hacia arriba en el árbol de componentes. Si el componente vive fuera del subárbol de quien proveyó (por ejemplo, en otra rama), no encuentra nada. Funciona a cualquier profundidad, no solo en el hijo directo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes armar y conectar componentes. En el próximo módulo tu app crece a varias pantallas: vas a usar Vue Router para tener una URL por pantalla.",
      },
    ],
    keyTakeaways: [
      "`provide` deja un valor disponible para todo el subárbol; `inject` lo busca hacia arriba.",
      "Usa una `InjectionKey` con `Symbol` para tener claves únicas y tipos correctos.",
      "Provee estado de solo lectura con `readonly` y funciones para cambiarlo.",
      "Prefiere props cuando alcanzan; `provide/inject` es para subárboles y Pinia para toda la app.",
    ],
  },
  {
    slug: "vue-router-rutas",
    title: "Vue Router: rutas y parámetros",
    summary: "Da una URL a cada pantalla con Vue Router: rutas con parámetros, anidadas y con carga diferida, y cómo elige la ruta ganadora.",
    skillId: "vue",
    level: "intermedio",
    minutes: 9,
    module: "Apps con varias pantallas",
    objective: "definir rutas con parámetros, anidadas y con carga diferida, y explicar cómo elige Vue Router la ruta ganadora.",
    blocks: [
      {
        type: "p",
        text: "Tu app ya tiene cartelera, detalle de película y «Mis compras». Si todo vive en una sola pantalla con `v-if`, no puedes compartir el enlace a una película, el botón «atrás» del navegador te saca de la app y al recargar vuelves al inicio. Cada pantalla necesita su propia dirección.",
      },
      {
        type: "term",
        term: "SPA (Single-Page Application)",
        definition: "una app web que carga una sola página HTML y cambia de pantalla con JavaScript, sin pedir una página nueva al servidor en cada clic.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Vue Router es como la recepción de un edificio de oficinas. Le dices la dirección («piso 3, oficina 12») y te indica a qué oficina ir. La URL es la dirección y cada componente de pantalla es una oficina. Tú no recorres el edificio: la recepción decide.",
      },
      { type: "h2", text: "Definir las rutas" },
      {
        type: "code",
        lang: "typescript",
        code: `// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import Cartelera from '@/views/Cartelera.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'cartelera', component: Cartelera },
    { path: '/peliculas/:id', name: 'pelicula', component: () => import('@/views/Pelicula.vue'), props: true },
    { path: '/cuenta', component: () => import('@/views/Cuenta.vue'), children: [
      { path: 'compras', name: 'compras', component: () => import('@/views/Compras.vue') },
    ] },
    { path: '/:pathMatch(.*)*', name: 'no-encontrada', component: () => import('@/views/NoEncontrada.vue') },
  ],
})`,
      },
      {
        type: "p",
        text: "Cada ruta une un `path` con un componente. `:id` es un **parámetro**: `/peliculas/42` y `/peliculas/7` usan la misma vista con distinto id. `children` arma rutas anidadas: `/cuenta/compras` muestra `Compras` dentro de `Cuenta`. La última ruta atrapa cualquier dirección que no exista y muestra una página de «no encontrada».",
      },
      {
        type: "term",
        term: "Parámetro de ruta",
        definition: "una parte variable de la URL, escrita con dos puntos en el path (`:id`), que la vista recibe para saber qué mostrar.",
      },
      {
        type: "p",
        text: "En `App.vue` pones `<RouterView />` donde va la pantalla actual, y navegas con `<RouterLink :to=\"{ name: 'pelicula', params: { id: 42 } }\">`. A diferencia de un `<a>` común, `RouterLink` cambia de pantalla sin recargar la página. No olvides instalar el router en `main.ts` con `.use(router)`.",
      },
      {
        type: "check",
        question: "El usuario entra a `/peliculas/42` desde un enlace compartido por WhatsApp. ¿Qué hace Vue Router?",
        options: [
          "Muestra la cartelera, porque las SPA siempre empiezan en `/` y después navegan.",
          "Encuentra la ruta `/peliculas/:id` y muestra la vista de película con el id 42.",
          "Muestra la página de no encontrada, porque esa URL no está escrita tal cual.",
        ],
        answer: 1,
        explanation: "El router compara la URL con los paths declarados. `/peliculas/:id` coincide, y `42` llega como parámetro. Eso es lo que permite compartir enlaces a pantallas internas.",
      },
      { type: "h2", text: "Carga diferida y parámetros como props" },
      {
        type: "p",
        text: "`component: () => import(...)` hace que el código de esa pantalla se descargue solo cuando alguien la visita, y no todo junto al abrir la app. Así la primera carga es más liviana. Con `props: true`, el parámetro `id` llega como prop de la vista: el componente no depende del router y es más fácil de probar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Al ir de `/peliculas/1` a `/peliculas/2`, Vue **reutiliza** la misma vista: no se desmonta ni vuelve a ejecutar `onMounted`. Si cargas los datos solo al montar, verás la película anterior. Reacciona al cambio del id con un `watch` o con un composable que reciba un getter.",
      },
      { type: "h2", text: "Cómo elige la ruta ganadora" },
      {
        type: "p",
        text: "Supón que tienes `/peliculas/:id` y `/peliculas/estrenos`. La URL `/peliculas/estrenos` coincide con las dos. Vue Router no elige la primera declarada: elige la **más específica**. Un segmento fijo como `estrenos` le gana a un parámetro, y un parámetro le gana al comodín del final.",
      },
      {
        type: "compare",
        caption: "Qué ruta gana para cada URL",
        columns: ["URL", "Ruta ganadora", "Por qué"],
        rows: [
          { label: "Caso 1", values: ["/peliculas/estrenos", "/peliculas/estrenos", "Segmento fijo gana a :id"] },
          { label: "Caso 2", values: ["/peliculas/42", "/peliculas/:id", "Solo coincide el parámetro"] },
          { label: "Caso 3", values: ["/peliculas/42/x", "/:pathMatch(.*)*", "Ninguna otra coincide entera"] },
        ],
      },
      {
        type: "try",
        prompt: "Quieres una página para cada cine y, dentro, la cartelera de cada sala: `/cines/palermo/salas/3`. Escribe el path de la ruta con sus parámetros.",
        answer: "`{ path: '/cines/:cine/salas/:sala', name: 'sala', component: ... }`. La vista recibe `cine = 'palermo'` y `sala = '3'`. Ojo: los parámetros llegan como texto, así que convierte `sala` a número si lo necesitas.",
      },
      {
        type: "check",
        question: "Declaras primero `/peliculas/:id` y después `/peliculas/nueva`. ¿Qué muestra `/peliculas/nueva`?",
        options: [
          "La vista de película con `id = 'nueva'`, porque se declaró antes y el router usa la primera.",
          "La vista de `/peliculas/nueva`: Vue Router ordena por especificidad y el segmento fijo gana.",
          "Un error por rutas duplicadas, porque las dos coinciden con la misma dirección.",
        ],
        answer: 1,
        explanation: "Vue Router puntúa cada ruta: los segmentos fijos valen más que los parámetros. El orden de declaración solo desempata entre rutas igual de específicas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El ejercicio de esta lección te pide implementar ese ranking de rutas. En la próxima lección vas a navegar desde el código, guardar filtros en la URL y proteger pantallas que necesitan sesión.",
      },
    ],
    keyTakeaways: [
      "Vue Router da una URL a cada pantalla; `<RouterView />` muestra la actual y `<RouterLink>` navega sin recargar.",
      "Los parámetros (`:id`) son partes variables de la URL; con `props: true` llegan como props.",
      "`() => import(...)` descarga cada pantalla solo cuando se visita.",
      "Gana la ruta más específica, no la primera declarada; al cambiar solo el parámetro, la vista se reutiliza.",
    ],
    practice: ["vue-matching-de-rutas"],
  },
];

export default lessons;
