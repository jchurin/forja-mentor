import type { Lesson } from "../../types";

/** Svelte (formato guiado), lecciones 17–24: SvelteKit (cont.) y En producción. Plan: docs/curriculum/svelte.md */
const lessons: Lesson[] = [
  {
    slug: "svelte-sveltekit-esperas-y-errores",
    title: "Esperas, streaming y errores",
    summary: "Muestra la página sin esperar los datos lentos con `{#await}` y streaming, evita cascadas de pedidos y responde a errores con `error()` y `+error.svelte`.",
    skillId: "svelte",
    level: "intermedio",
    minutes: 8,
    module: "Apps con SvelteKit",
    objective: "mostrar estados de carga con `{#await}`, transmitir datos lentos en streaming y responder con `error()` y `+error.svelte`.",
    blocks: [
      {
        type: "p",
        text: "La ficha del producto carga en un instante, pero las reseñas vienen de otro servicio que a veces tarda varios segundos. Si `load` espera las dos cosas, la persona mira una pantalla en blanco por culpa de lo menos importante. Y si el servicio de reseñas se cae, no quieres que se caiga la página entera.",
      },
      {
        type: "term",
        term: "Promesa",
        definition: "un objeto de JavaScript que representa un resultado que todavía no llegó: puede cumplirse con un valor o fallar con un error.",
      },
      { type: "h2", text: "{#await}: tres estados en la plantilla" },
      {
        type: "code",
        lang: "svelte",
        code: `{#await data.resenas}
  <p>Cargando reseñas…</p>
{:then resenas}
  <p>{resenas.length} reseñas</p>
{:catch}
  <p role="alert">No pudimos cargar las reseñas.</p>
{/await}`,
        caption: "Mientras la promesa no se resuelve se ve el primer bloque; después, `then` o `catch`.",
      },
      {
        type: "p",
        text: "`{#await}` recibe una promesa y muestra un bloque distinto según su estado: esperando, cumplida o con error. Si la promesa cambia antes de que termine la anterior, Svelte ignora la respuesta vieja. Así no se muestra el resultado de un pedido que ya no importa.",
      },
      {
        type: "check",
        question: "Usas `{#await}` sin el bloque `{:catch}` y el servicio de reseñas falla. ¿Qué es lo más probable?",
        options: [
          "Se muestra «Cargando reseñas…» para siempre, sin ningún error en la consola.",
          "El error no se maneja en la plantilla y puede romper la página; incluye `{:catch}`.",
          "Svelte reintenta el pedido automáticamente hasta que el servicio responda bien.",
        ],
        answer: 1,
        explanation: "Una promesa que falla sin quien la atienda es un error sin manejar. `{:catch}` te deja mostrar un mensaje amable y seguir con el resto de la página.",
      },
      { type: "h2", text: "Streaming desde load" },
      {
        type: "term",
        term: "Streaming",
        definition: "enviar la página en partes: primero lo listo y después, por la misma conexión, lo que tardaba más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante que te trae la entrada apenas está lista, en lugar de esperar a que todos los platos salgan juntos. Comes antes, y el plato principal llega cuando llega.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// src/routes/productos/[slug]/+page.server.ts
export const load: PageServerLoad = async ({ params }) => {
  const resenas = api.resenas(params.slug); // sin await: se envía después

  const [producto, stock] = await Promise.all([
    db.producto.buscarPorSlug(params.slug),
    db.stock.de(params.slug),
  ]);
  if (!producto) error(404, "Producto no encontrado");

  return { producto, stock, resenas };
};`,
        caption: "Lo esencial se espera en paralelo con `Promise.all`; las reseñas viajan como promesa.",
      },
      {
        type: "p",
        text: "Si devuelves una promesa sin `await`, SvelteKit envía la página apenas tiene lo demás y manda las reseñas cuando llegan. En la página las muestras con `{#await data.resenas}`. Además, lanzar los pedidos a la vez con `Promise.all` evita esperar uno detrás de otro.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir tres `await` seguidos para datos que no dependen entre sí. Cada uno espera al anterior y los tiempos se suman. Si son independientes, lánzalos juntos.",
      },
      { type: "h2", text: "Cuando algo sale mal" },
      {
        type: "p",
        text: "Para errores que esperas, como un producto que no existe, usa `error(404, \"mensaje\")`. SvelteKit corta la carga y muestra el `+error.svelte` más cercano con ese código. Para mandar a la persona a otra página, por ejemplo al login, usa `redirect(303, \"/login\")`.",
      },
      {
        type: "code",
        lang: "svelte",
        code: `<!-- src/routes/+error.svelte -->
<script lang="ts">
  import { page } from "$app/state";
</script>

<h1>{page.status === 404 ? "No encontramos esa página" : "Algo salió mal"}</h1>
<p>{page.error?.message}</p>
<a href="/">Volver al inicio</a>`,
      },
      {
        type: "p",
        text: "Los errores inesperados, como una excepción en tu código, se convierten en un 500 con un mensaje genérico. El detalle no se muestra a la persona, para no filtrar información interna. Lo verás en tus registros a través del hook `handleError`.",
      },
      {
        type: "p",
        text: "Para fallas dentro de un componente que ya está en pantalla, como un gráfico que se rompe, `<svelte:boundary>` atrapa el error de sus hijos y muestra un snippet `failed` en lugar de romper la página.",
      },
      {
        type: "try",
        prompt: "Tu `load` envuelve todo en un `try { ... } catch { return { producto: null } }` y dentro llama a `error(404)` si no encuentra el producto. La página de error nunca aparece. ¿Por qué?",
        answer: "`error()` y `redirect()` funcionan lanzando una excepción especial. Tu `catch` la atrapa y la convierte en `producto: null`, así que SvelteKit nunca se entera. Llama a `error()` fuera del `try`, o vuelve a lanzar lo que no sea tuyo.",
      },
      {
        type: "check",
        question: "Un servicio de recomendaciones tarda 4 segundos y no es esencial para la ficha del producto. ¿Qué haces en `load`?",
        options: [
          "Lo esperas con `await` para que la página llegue completa con todo junto.",
          "Lo devuelves como promesa sin `await` y lo muestras con `{#await}` cuando llegue.",
          "Lo cargas con un `setTimeout` de 4 segundos en la página, después de montar la ficha.",
        ],
        answer: 1,
        explanation: "Lo no esencial no debería frenar lo esencial. Con streaming, la persona ve el producto enseguida y las recomendaciones aparecen después.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes traer y mostrar datos. Ahora toca el otro sentido: que la persona envíe datos al servidor. En la próxima lección vas a procesar formularios con form actions.",
      },
    ],
    keyTakeaways: [
      "`{#await}` muestra carga, resultado y error de una promesa; incluye siempre `{:catch}`.",
      "Las promesas devueltas sin `await` en `load` llegan en streaming, después de lo esencial.",
      "Lanza en paralelo con `Promise.all` los pedidos que no dependen entre sí.",
      "`error()` muestra `+error.svelte` y `redirect()` cambia de página; no los atrapes con `try/catch`.",
    ],
  },
  {
    slug: "svelte-sveltekit-form-actions",
    title: "Formularios con form actions",
    summary: "Procesa formularios en el servidor con form actions: lee los datos, valida, devuelve errores con `fail` y redirige con 303 después de guardar.",
    skillId: "svelte",
    level: "intermedio",
    minutes: 9,
    module: "Apps con SvelteKit",
    objective: "procesar un formulario en el servidor, validarlo, devolver errores con `fail` y redirigir con 303.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda necesita un formulario de registro. Podrías escribir JavaScript que lea los campos, arme un JSON y lo mande a una API. Pero si el JavaScript tarda en cargar, por ejemplo con una conexión lenta en el celular, el botón no hace nada. SvelteKit propone algo más robusto: usar el formulario HTML de siempre.",
      },
      {
        type: "term",
        term: "Form action",
        definition: "una función en `+page.server.ts` que recibe el envío de un `<form method=\"POST\">` y lo procesa en el servidor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un buzón de sugerencias en un banco. Escribes en papel, lo dejas y alguien en la oficina lo revisa. Funciona aunque se corte la luz del cartel digital. Un formulario HTML con una action funciona igual: no depende de que cargue el JavaScript.",
      },
      { type: "h2", text: "La action en el servidor" },
      {
        type: "code",
        lang: "ts",
        code: `// src/routes/registro/+page.server.ts
import { fail, redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";
import { validarRegistro, crearUsuario } from "$lib/server/usuarios";

export const actions = {
  default: async ({ request }) => {
    const form = await request.formData();
    const { datos, errores } = validarRegistro(form);
    if (errores) return fail(400, { email: datos.email, errores }); // sin la contraseña

    await crearUsuario(datos);
    redirect(303, "/bienvenida");
  },
} satisfies Actions;`,
        caption: "La validación vive en una función aparte, fácil de testear; la action solo lee, decide y responde.",
      },
      {
        type: "p",
        text: "`request.formData()` trae lo que se envió. `form.get(\"email\")` devuelve el valor de un campo, y `form.getAll(\"intereses\")` todos los valores de campos repetidos, como varias casillas. Si algo está mal, `fail(400, {...})` responde con un error y datos para volver a pintar el formulario. Si todo sale bien, rediriges.",
      },
      {
        type: "check",
        question: "Después de crear la cuenta, ¿por qué conviene `redirect(303, \"/bienvenida\")` en lugar de devolver un mensaje de éxito en la misma página?",
        options: [
          "Porque una respuesta 303 llega más rápido que un 200 con el mensaje de éxito.",
          "Porque si la persona recarga tras un POST, el navegador podría reenviar el formulario.",
          "Porque las actions no pueden devolver datos a la página, solo redirigir a otra.",
        ],
        answer: 1,
        explanation: "Es el patrón Post/Redirect/Get: después de una acción que cambia datos, mandas al navegador a una página nueva. Recargar esa página ya no repite el envío.",
      },
      { type: "h2", text: "El formulario en la página" },
      {
        type: "code",
        lang: "svelte",
        code: `<script lang="ts">
  import type { PageProps } from "./$types";
  let { form }: PageProps = $props();
</script>

<form method="POST">
  <label>Email <input name="email" type="email" value={form?.email ?? ""} required /></label>
  {#if form?.errores?.email}<p class="error">{form.errores.email}</p>{/if}

  <label>Contraseña <input name="password" type="password" required /></label>
  {#if form?.errores?.password}<p class="error">{form.errores.password}</p>{/if}

  <button>Crear cuenta</button>
</form>`,
        caption: "Lo que pasaste a `fail` llega en la prop `form`, que solo existe después de un envío.",
      },
      {
        type: "p",
        text: "Cada campo necesita un atributo `name`: es la clave con la que lo lees en el servidor. Devolver el email que escribió la persona evita que tenga que tipearlo otra vez. La contraseña no se devuelve nunca: viajaría de vuelta dentro de la página.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: confiar en `required`, `type=\"email\"` o `minlength`. Son ayudas para quien se equivoca, pero cualquiera puede enviar un POST a mano sin pasar por tu formulario. Toda regla se vuelve a comprobar en la action.",
      },
      { type: "h2", text: "Varias acciones en una página" },
      {
        type: "p",
        text: "Una página puede tener varias actions con nombre en lugar de `default`, como `agregar` y `eliminar`. El formulario apunta a una con `action=\"?/eliminar\"`, o un botón concreto con `formaction=\"?/eliminar\"`. Para clientes que no son formularios, como otra app que envía JSON, usa un endpoint `+server.ts`.",
      },
      {
        type: "term",
        term: "Validación en el servidor",
        definition: "revisar en tu servidor que los datos recibidos cumplan las reglas, sin importar lo que haya revisado el navegador.",
      },
      {
        type: "try",
        prompt: "Escribe las reglas que pondrías en `validarRegistro` para un formulario con nombre, email y contraseña. Piensa en espacios sobrantes, mayúsculas y largos.",
        answer: "Por ejemplo: nombre sin espacios en los extremos y de 2 a 50 caracteres; email recortado, en minúsculas y con forma de email; contraseña de al menos 8 caracteres con una letra y un número, sin recortarla. Devuelve los errores por campo para mostrarlos junto a cada input. Es justo lo que pide el ejercicio de esta lección.",
      },
      {
        type: "check",
        question: "Un formulario de «Me interesa» tiene varias casillas `<input type=\"checkbox\" name=\"intereses\" value=\"...\">`. La persona marca tres. ¿Cómo las lees en la action?",
        options: [
          "`form.get(\"intereses\")`, que devuelve las tres separadas por comas.",
          "`form.getAll(\"intereses\")`, que devuelve un array con los tres valores.",
          "No se puede: cada casilla necesita un `name` distinto para leerla.",
        ],
        answer: 1,
        explanation: "`get` devuelve solo el primer valor de una clave. Para campos repetidos con el mismo `name`, `getAll` trae todos.",
      },
      {
        type: "callout",
        tone: "info",
        text: "SvelteKit también ofrece funciones remotas (`form`, `query`, `command`), una forma tipada de llamar al servidor. A fines de 2026 siguen marcadas como experimentales: conócelas, pero las form actions son la base estable.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu formulario funciona incluso sin JavaScript, pero cada envío recarga la página entera. En la próxima lección vas a mejorarlo con `use:enhance`: misma action, sin recargar y con un botón que dice «Creando…».",
      },
    ],
    keyTakeaways: [
      "Una form action recibe el POST de un `<form>` en `+page.server.ts` y funciona sin JavaScript.",
      "`fail(400, datos)` devuelve errores y valores para repintar el formulario; nunca devuelvas contraseñas.",
      "Después de guardar, `redirect(303, ...)` evita envíos duplicados al recargar.",
      "La validación del navegador es una ayuda: valida siempre en la action.",
    ],
    practice: ["svelte-validar-form-action-registro"],
  },
  {
    slug: "svelte-sveltekit-use-enhance",
    title: "Mejora progresiva con use:enhance",
    summary: "Mejora un formulario con `use:enhance` para enviarlo sin recargar la página, mostrar un estado de envío y mantener la protección contra CSRF.",
    skillId: "svelte",
    level: "intermedio",
    minutes: 7,
    module: "Apps con SvelteKit",
    objective: "mejorar un formulario con `use:enhance` para enviarlo sin recargar y mostrar un estado de envío.",
    blocks: [
      {
        type: "p",
        text: "Tu formulario de registro funciona, pero al enviarlo la página parpadea, el scroll vuelve arriba y la persona no sabe si el clic sirvió. Hace clic otra vez y se envía dos veces. Quieres que se sienta como una app, sin perder lo bueno: que funcione aunque el JavaScript no cargue.",
      },
      {
        type: "term",
        term: "Mejora progresiva",
        definition: "construir algo que funcione con lo más básico (HTML) y sumarle mejoras cuando el navegador puede (JavaScript), sin que lo básico dependa de ellas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una escalera con escalera mecánica al lado. Si la mecánica anda, subes más cómodo; si se rompe, la escalera común sigue ahí. `use:enhance` es la escalera mecánica: tu formulario HTML sigue siendo la escalera.",
      },
      { type: "h2", text: "Una palabra para mejorar el formulario" },
      {
        type: "code",
        lang: "svelte",
        code: `<script lang="ts">
  import { enhance } from "$app/forms";
  let { form } = $props();
  let enviando = $state(false);
</script>
<form method="POST" use:enhance={() => {
  enviando = true;
  return async ({ update }) => {
    await update(); // aplica el resultado: errores, redirección o datos nuevos
    enviando = false;
  };
}}>
  <button disabled={enviando}>{enviando ? "Creando…" : "Crear cuenta"}</button>
</form>`,
        caption: "La función de afuera corre al enviar; la que devuelve, cuando llega la respuesta.",
      },
      {
        type: "p",
        text: "Con solo `use:enhance`, sin función, SvelteKit intercepta el envío, lo manda con `fetch`, actualiza la prop `form`, sigue las redirecciones y vuelve a cargar los datos de la página. La función opcional te deja actuar antes y después: aquí desactiva el botón para evitar el doble envío.",
      },
      {
        type: "term",
        term: "Directiva use:",
        definition: "una forma de conectar una función a un elemento cuando aparece en la página. `use:enhance` conecta la lógica de envío mejorado al `<form>`.",
      },
      {
        type: "diagram",
        caption: "La misma action atiende los dos caminos: con JavaScript y sin él.",
        layout: "flow",
        nodes: [
          { label: "Clic en «Crear cuenta»" },
          { label: "¿Cargó el JavaScript?" },
          { label: "Sí: fetch sin recargar", sub: "use:enhance", highlight: true },
          { label: "No: envío HTML clásico", sub: "recarga la página" },
          { label: "Misma form action", sub: "valida y responde" },
        ],
      },
      {
        type: "check",
        question: "Activas `use:enhance` y un usuario con una conexión malísima envía el formulario antes de que el JavaScript termine de cargar. ¿Qué pasa?",
        options: [
          "El formulario no se envía hasta que cargue el JavaScript de `use:enhance`.",
          "Se envía como un formulario HTML común, con recarga, y la action lo procesa.",
          "Se pierde todo lo que escribió, porque sin JavaScript el envío falla en silencio.",
        ],
        answer: 1,
        explanation: "Esa es la gracia de la mejora progresiva: sin JavaScript, el `<form method=\"POST\">` funciona como siempre. `use:enhance` solo mejora cuando está disponible.",
      },
      { type: "h2", text: "Detalles que importan" },
      {
        type: "p",
        text: "Por defecto, `update()` vacía los campos cuando el envío sale bien. En un formulario de filtros quizá prefieras conservarlos: usa `update({ reset: false })`. También puedes leer el resultado con `result` en la función de respuesta, por ejemplo para mostrar un aviso de éxito.",
      },
      {
        type: "term",
        term: "CSRF",
        definition: "un ataque en el que otra página engaña al navegador de tu usuario para que envíe un formulario a tu sitio usando su sesión abierta.",
      },
      {
        type: "p",
        text: "SvelteKit te protege de CSRF por defecto: rechaza envíos de formularios que vienen de otro origen. No lo desactives salvo que sepas exactamente qué orígenes permitir. Esto funciona con y sin `use:enhance`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: desactivar el botón pero olvidar reactivarlo cuando hay un error. Si `enviando = false` no se ejecuta, la persona queda con un botón muerto. Ponlo después de `await update()`, que corre tanto si salió bien como si `fail` devolvió errores.",
      },
      {
        type: "try",
        prompt: "En el carrito, cada fila tiene un pequeño formulario «Quitar» que apunta a `?/quitar`. Quieres que la fila desaparezca al instante, sin esperar la respuesta del servidor. ¿Cómo lo harías con `use:enhance`?",
        answer: "En la función de afuera, que corre al enviar, marca la fila como quitada en tu estado local para que desaparezca enseguida. En la función de respuesta llamas a `update()`; si el servidor devolvió un error, vuelves a mostrar la fila y un aviso. Se llama actualización optimista.",
      },
      {
        type: "check",
        question: "Un formulario de búsqueda con `use:enhance` vacía el texto cada vez que la persona busca, y eso le molesta. ¿Qué cambias?",
        options: [
          "Quitas `use:enhance`, porque es lo que borra el texto al terminar el envío.",
          "Usas `update({ reset: false })` para conservar los valores del formulario.",
          "Guardas el texto en `localStorage` antes de enviar y lo restauras después.",
        ],
        answer: 1,
        explanation: "El reseteo es el comportamiento por defecto tras un envío exitoso. `reset: false` lo desactiva para formularios donde conservar lo escrito tiene sentido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya tiene páginas, datos y formularios. En el módulo final vas a prepararla para usuarios reales, empezando por saber quién inició sesión y proteger lo que no es para todos.",
      },
    ],
    keyTakeaways: [
      "`use:enhance` envía el formulario con fetch, sin recargar, usando la misma action.",
      "Sin JavaScript, el formulario sigue funcionando: eso es mejora progresiva.",
      "La función opcional muestra estados de envío; reactiva el botón después de `await update()`.",
      "SvelteKit bloquea envíos de otros orígenes (CSRF) por defecto.",
    ],
  },

  // ───────────────────────── En producción ─────────────────────────
  {
    slug: "svelte-sveltekit-hooks-y-sesiones",
    title: "Hooks, sesiones y rutas protegidas",
    summary: "Lee la sesión de cada visita en `hooks.server.ts`, guárdala en `locals` y protege páginas, form actions y endpoints como en una app real.",
    skillId: "svelte",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "leer la sesión en `hooks.server.ts`, guardarla en `locals` y proteger páginas, actions y endpoints.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda tiene un panel `/admin` para cargar productos. Solo deben entrar administradores. Podrías revisar la sesión en cada página del panel, pero con veinte páginas alguna se te va a escapar. Necesitas un lugar por donde pase cada pedido antes de llegar a tus páginas.",
      },
      {
        type: "term",
        term: "Hook",
        definition: "una función que SvelteKit ejecuta en momentos fijos, como al recibir cada pedido. `handle`, en `src/hooks.server.ts`, intercepta todos los pedidos al servidor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la recepción de un edificio. Cada visitante pasa por ahí: le piden el documento, le dan una tarjeta con su nombre y a qué pisos puede ir. Después, cada oficina solo mira la tarjeta. `handle` es la recepción y `locals` es la tarjeta.",
      },
      { type: "h2", text: "handle y locals" },
      {
        type: "code",
        lang: "ts",
        code: `// src/hooks.server.ts
import type { Handle } from "@sveltejs/kit";
import { redirect } from "@sveltejs/kit";
import { buscarSesion } from "$lib/server/sesiones";

export const handle: Handle = async ({ event, resolve }) => {
  const token = event.cookies.get("sesion");
  event.locals.usuario = token ? await buscarSesion(token) : null;

  if (event.url.pathname.startsWith("/admin") && event.locals.usuario?.rol !== "admin") {
    redirect(303, "/login");
  }
  return resolve(event); // sigue hacia la página, action o endpoint
};`,
      },
      {
        type: "p",
        text: "`handle` recibe cada pedido en `event`. Lee la cookie de sesión, busca al usuario y lo guarda en `event.locals`. Si alguien sin permiso pide algo bajo `/admin`, lo redirige al login. Si no, `resolve(event)` deja pasar el pedido. Desde ahí, cualquier `load` o action lee `locals.usuario`.",
      },
      {
        type: "term",
        term: "locals",
        definition: "un objeto que existe solo durante un pedido, ideal para guardar quién lo hizo. Cada visita tiene el suyo y no se mezcla con otras.",
      },
      {
        type: "p",
        text: "Para que TypeScript conozca `locals.usuario`, declara su tipo en `src/app.d.ts`, dentro de la interface `App.Locals`. Si necesitas varios hooks, como uno de sesión y otro de cabeceras, combínalos con `sequence` de `@sveltejs/kit/hooks`.",
      },
      {
        type: "check",
        question: "¿Por qué guardar el usuario en `event.locals` y no en una variable exportada de un módulo?",
        options: [
          "Porque `locals` es más rápido de leer que una variable importada de otro módulo.",
          "Porque `locals` es único por pedido y una variable de módulo se comparte entre visitas.",
          "Porque las variables exportadas de un módulo no existen cuando el código corre en el servidor.",
        ],
        answer: 1,
        explanation: "Es la misma trampa de la lección de estado compartido: en el servidor los módulos son de todos. `locals` nace y muere con cada pedido.",
      },
      { type: "h2", text: "Proteger también lo que no es una página" },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: proteger solo con un `+layout.server.ts` que redirige si no hay sesión. Las form actions y los endpoints `+server.ts` no pasan por la `load` del layout: alguien puede enviar un POST directo y saltarse tu chequeo. Protege en `handle` y vuelve a comprobar en cada action que cambia datos.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// src/routes/admin/productos/+page.server.ts
import { error } from "@sveltejs/kit";
import type { Actions } from "./$types";

export const actions = {
  eliminar: async ({ request, locals }) => {
    if (locals.usuario?.rol !== "admin") error(403, "No autorizado");
    const id = String((await request.formData()).get("id"));
    await db.producto.eliminar(id);
  },
} satisfies Actions;`,
        caption: "Defensa en profundidad: aunque `handle` ya filtró, la action vuelve a mirar quién pide qué.",
      },
      {
        type: "term",
        term: "Cookie httpOnly",
        definition: "una cookie que el navegador envía al servidor pero que el JavaScript de la página no puede leer, así un script malicioso no puede robarla.",
      },
      {
        type: "p",
        text: "Al crear la sesión, guarda la cookie con `cookies.set(\"sesion\", token, { path: \"/\", httpOnly: true, secure: true, sameSite: \"lax\" })`. `secure` la manda solo por HTTPS y `sameSite` limita que otros sitios la usen. Cómo crear y guardar sesiones de forma segura es tema de la ruta de Seguridad.",
      },
      {
        type: "try",
        prompt: "Tu app tiene una página `/mis-pedidos` que muestra los pedidos del usuario. ¿Qué tiene que comprobar su `load`, además de que haya sesión?",
        answer: "Que los pedidos que devuelve sean del usuario de `locals.usuario`, filtrando por su id en la consulta. Si la URL fuera `/pedidos/[id]`, tendría que verificar que ese pedido le pertenece; si no, responder 404. Tener sesión no es lo mismo que tener permiso sobre cada dato.",
      },
      {
        type: "check",
        question: "Un compañero esconde el botón «Eliminar» cuando el usuario no es admin y dice que con eso alcanza. ¿Qué le respondes?",
        options: [
          "Que alcanza: sin el botón en pantalla no hay forma de pedir que se elimine algo.",
          "Que mejora la interfaz, pero la action debe verificar el rol: cualquiera puede enviar el POST.",
          "Que debería esconderlo con CSS en lugar de `{#if}`, así no queda rastro en el HTML.",
        ],
        answer: 1,
        explanation: "La interfaz es una sugerencia, no una barrera. La autorización real vive en el servidor, en cada operación que cambia datos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya controlas quién entra. En la próxima lección vas a cerrar las otras puertas: secretos que no deben llegar al navegador, contenido de usuarios que podría ejecutar código y datos que se escapan sin querer.",
      },
    ],
    keyTakeaways: [
      "`handle` en `src/hooks.server.ts` intercepta cada pedido antes de páginas, actions y endpoints.",
      "Guarda el usuario en `event.locals`, que es único por pedido, y tipalo en `App.Locals`.",
      "Protege en `handle` y vuelve a autorizar en cada action o endpoint que cambia datos.",
      "Las cookies de sesión van con `httpOnly`, `secure` y `sameSite`.",
    ],
  },
  {
    slug: "svelte-seguridad-en-sveltekit",
    title: "Seguridad: secretos, {@html} y CSP",
    summary: "Mantén claves y código privado fuera del navegador, muestra contenido de usuarios sin abrir un XSS, valida URLs y configura una CSP en SvelteKit.",
    skillId: "svelte",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "mantener los secretos fuera del navegador, mostrar contenido de usuarios sin abrir un XSS y evitar fugas de datos en SSR.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda cobra con una pasarela de pagos que te dio una clave secreta. Además, los vendedores pueden escribir descripciones con negritas y enlaces. Son dos puertas por las que se cuelan los problemas más comunes: una clave que termina en el navegador de cualquiera y un texto que en realidad es código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un local con mostrador. Detrás del mostrador (el servidor) están la caja y las llaves. Lo que pones sobre el mostrador (el navegador) lo puede ver y tocar cualquiera. La seguridad empieza por saber qué queda de cada lado.",
      },
      { type: "h2", text: "Secretos: del lado del servidor" },
      {
        type: "code",
        lang: "ts",
        code: `// src/lib/server/pagos.ts — solo se puede importar desde el servidor
import { PAGOS_CLAVE_SECRETA } from "$env/static/private";
import { PUBLIC_PAGOS_CLAVE_PUBLICA } from "$env/static/public"; // esta sí puede viajar

export async function crearCobro(monto: number) {
  return fetch("https://api.pagos.ejemplo/cobros", {
    method: "POST",
    headers: { Authorization: \`Bearer \${PAGOS_CLAVE_SECRETA}\` },
    body: JSON.stringify({ monto }),
  });
}`,
        caption: "Las variables se definen en `.env` (fuera de git) o en tu plataforma de despliegue.",
      },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un valor de configuración, como una clave, que se guarda fuera del código y se lee al ejecutar la app.",
      },
      {
        type: "p",
        text: "SvelteKit separa las variables en dos grupos. Las de `$env/static/private` y `$env/dynamic/private` solo se pueden importar en código de servidor: si un componente lo intenta, el build falla. Solo las que empiezan con `PUBLIC_` están en `$env/static/public`, y debes asumir que cualquiera puede leerlas.",
      },
      {
        type: "p",
        text: "Lo mismo vale para tus módulos: todo lo que está en `src/lib/server/`, o termina en `.server.ts`, no puede llegar al navegador. Pon ahí la conexión a la base de datos y los clientes con credenciales. Y recuerda que lo que devuelve `load` va dentro del HTML: elige campos, no devuelvas registros enteros.",
      },
      {
        type: "check",
        question: "Necesitas la clave secreta de pagos en un componente para mostrar «Pago seguro con…». ¿Qué haces?",
        options: [
          "La renombras con prefijo `PUBLIC_` para poder importarla desde el componente.",
          "No la necesitas: el cobro se hace en una action y el componente solo muestra texto.",
          "La pegas directamente en el código del componente, que el build se encarga de ocultar.",
        ],
        answer: 1,
        explanation: "Renombrarla a `PUBLIC_` la publicaría para todo el mundo. Lo secreto se usa en el servidor; al navegador solo llega lo que es seguro mostrar.",
      },
      { type: "h2", text: "XSS: cuando el texto es código" },
      {
        type: "term",
        term: "XSS",
        definition: "un ataque en el que alguien logra que tu página ejecute su código, por ejemplo escondiendo un script dentro de un comentario o una descripción.",
      },
      {
        type: "p",
        text: "Svelte escapa todo lo que muestras con llaves: si una descripción contiene `<script>`, se ve como texto y no se ejecuta. La excepción es `{@html contenido}`, que inserta HTML tal cual. Si ese contenido lo escribió un usuario, sanitízalo en el servidor con una librería como DOMPurify, que deja solo etiquetas seguras.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado también con los enlaces: `<a href={urlDelVendedor}>` parece inofensivo, pero una URL que empieza con `javascript:` ejecuta código al hacer clic. Acepta solo URLs que empiecen con `https:` o `http:` y valídalas en el servidor.",
      },
      {
        type: "term",
        term: "CSP",
        definition: "Content Security Policy: una cabecera que le dice al navegador de qué orígenes puede cargar scripts y otros recursos, y bloquea el resto.",
      },
      {
        type: "code",
        lang: "js",
        code: `// svelte.config.js
const config = {
  kit: {
    csp: {
      mode: "auto",
      directives: { "default-src": ["self"], "script-src": ["self"], "object-src": ["none"] },
    },
  },
};
export default config;`,
        caption: "Con `kit.csp`, SvelteKit agrega nonces o hashes a sus propios scripts para que la política no los bloquee.",
      },
      {
        type: "p",
        text: "Una CSP es tu segunda línea de defensa: si un script malicioso se cuela, el navegador se niega a ejecutarlo porque no está en la lista. Empieza estricta y abre solo lo que necesites, como el dominio de tu pasarela de pagos.",
      },
      {
        type: "try",
        prompt: "Revisa este fragmento como si fueras quien revisa el código del equipo: `<p>{@html comentario.texto}</p>` donde `comentario.texto` lo escribe cualquier cliente. ¿Qué riesgo hay y qué propones?",
        answer: "Es un XSS directo: un cliente puede escribir HTML con código y se ejecutaría en el navegador de todos los que lean el comentario. Si el comentario es texto plano, usa `{comentario.texto}` sin `@html`. Si necesitas formato, sanitízalo en el servidor antes de guardarlo o mostrarlo, y suma una CSP.",
      },
      {
        type: "check",
        question: "En el servidor, un módulo guarda `export const carritoActual = $state([])` y cada `load` lo llena con el carrito del visitante. ¿Qué puede pasar?",
        options: [
          "Nada: cada visitante tiene su propio servidor y su propia copia del módulo.",
          "Que un visitante vea el carrito de otro, porque el módulo se comparte entre peticiones.",
          "Que el carrito se borre al recargar, porque `$state` no sobrevive en el servidor.",
        ],
        answer: 1,
        explanation: "Es una de las fugas más comunes en apps con SSR. Los datos de cada visita van por `locals`, `load` y contexto, nunca en estado de módulo en el servidor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya es segura por defecto. Ahora vas a hacerla rápida: elegir cómo se genera cada página y aplicar las técnicas que más se notan, siempre después de medir.",
      },
    ],
    keyTakeaways: [
      "Los secretos van en `$env/*/private` y el código sensible en `$lib/server`: SvelteKit impide filtrarlos.",
      "Solo las variables `PUBLIC_` llegan al navegador; asume que son públicas.",
      "Sanitiza en el servidor todo lo que pase por `{@html}` y valida el protocolo de las URLs.",
      "Configura una CSP con `kit.csp` y nunca guardes datos por usuario en estado de módulo.",
    ],
  },
  {
    slug: "svelte-rendimiento-y-modos-de-renderizado",
    title: "Rendimiento y modos de renderizado",
    summary: "Elige entre SSR, prerender y solo cliente para cada ruta, y aplica las técnicas que más aceleran una app Svelte después de medir.",
    skillId: "svelte",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "elegir entre SSR, prerender y solo cliente por ruta y aplicar las técnicas que más aceleran una app Svelte, después de medir.",
    blocks: [
      {
        type: "p",
        text: "La tienda creció. La página «Quiénes somos» se genera en el servidor en cada visita aunque nunca cambia, el panel de administración tarda en abrir porque carga un editor pesado y una tabla de 10.000 ventas traba el navegador. Svelte ya es rápido de por sí, pero hay decisiones que solo puedes tomar tú.",
      },
      {
        type: "term",
        term: "SSR",
        definition: "renderizado en el servidor: el servidor arma el HTML de la página en cada visita y el navegador lo muestra enseguida, antes de que cargue el JavaScript.",
      },
      {
        type: "term",
        term: "Hidratación",
        definition: "el paso en que el JavaScript llega al navegador y se conecta al HTML ya mostrado para que los botones y formularios respondan.",
      },
      { type: "h2", text: "Cómo se genera cada página" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una panadería. El pan del día se hornea a la mañana y se vende hecho (prerender). Las tortas personalizadas se hacen al momento del pedido (SSR). Y hay kits para que el cliente arme todo en casa (solo cliente). Cada producto tiene su mejor forma.",
      },
      {
        type: "compare",
        caption: "Opciones por ruta, en `+page.ts` o `+layout.ts`",
        columns: ["Qué hace", "Ideal para"],
        rows: [
          { label: "SSR (por defecto)", values: ["HTML en cada visita, luego hidrata", "Páginas con datos que cambian: productos, carrito"] },
          { label: "`export const prerender = true`", values: ["HTML generado una vez, al construir", "Contenido igual para todos: «Quiénes somos», blog"] },
          { label: "`export const ssr = false`", values: ["Página vacía que arma el navegador", "Herramientas internas que dependen del navegador"] },
          { label: "`export const csr = false`", values: ["HTML sin JavaScript", "Páginas de contenido puro, sin interacción"] },
        ],
      },
      {
        type: "p",
        text: "Estas opciones se heredan: si las pones en un `+layout.ts`, afectan a todas las páginas de esa carpeta. Desactivar SSR tiene costo: los buscadores ven menos y la primera pantalla tarda más. Úsalo solo cuando de verdad lo necesites.",
      },
      {
        type: "check",
        question: "Tu página de términos y condiciones es igual para todos y cambia una vez al año. ¿Qué opción le conviene?",
        options: [
          "`ssr = false`, para que el servidor no trabaje y el navegador arme la página.",
          "`prerender = true`, para generar el HTML al construir y servirlo como archivo.",
          "SSR en cada visita, por si acaso el texto legal cambia antes de lo previsto.",
        ],
        answer: 1,
        explanation: "Si el contenido no depende del visitante, generarlo una vez y servirlo como archivo es lo más rápido y barato. Cuando cambie, vuelves a construir.",
      },
      { type: "h2", text: "Las técnicas que más se notan" },
      {
        type: "list",
        items: [
          "**Datos grandes:** `$state.raw` evita vigilar cada objeto por dentro; reemplazas el array entero en lugar de mutarlo.",
          "**Listas enormes:** pagina en el servidor o muestra solo las filas visibles. Ningún truco compensa miles de filas en pantalla.",
          "**Componentes pesados:** cárgalos con `import()` solo cuando hacen falta.",
          "**Imágenes:** `@sveltejs/enhanced-img` genera formatos modernos y tamaños adaptados al construir.",
        ],
      },
      {
        type: "code",
        lang: "svelte",
        code: `<script lang="ts">
  let ventas = $state.raw<Venta[]>([]);  // 10.000 filas: sin proxy profundo
  async function recargar() {
    ventas = await fetch("/api/ventas").then((r) => r.json()); // se reemplaza entero
  }

  let Editor = $state<typeof import("$lib/Editor.svelte").default | null>(null);
  async function abrirEditor() {
    Editor = (await import("$lib/Editor.svelte")).default; // se descarga recién ahora
  }
</script>

{#if Editor}<Editor />{:else}<button onclick={abrirEditor}>Editar</button>{/if}`,
      },
      {
        type: "term",
        term: "Code splitting",
        definition: "dividir el JavaScript en partes para que el navegador descargue solo lo que la página actual necesita. SvelteKit lo hace por ruta automáticamente.",
      },
      {
        type: "p",
        text: "Con `$state.raw`, mutar con `push` no actualiza la pantalla: tienes que asignar un array nuevo, como `ventas = [...ventas, nueva]`. A cambio, Svelte no tiene que vigilar diez mil objetos. Y el `import()` dentro de una función hace que el editor solo se descargue cuando alguien hace clic en «Editar».",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: optimizar a ciegas. Antes de tocar nada, mide con Lighthouse y el panel Performance del navegador, y mira qué pesa en tu build. Muchas veces el problema es una librería enorme importada en el layout, no tu reactividad.",
      },
      {
        type: "try",
        prompt: "La home de la tienda tarda en mostrarse. Mides y ves tres cosas: la `load` hace tres `await` seguidos, el layout importa una librería de gráficos que solo usa el panel, y el banner es una imagen enorme en PNG. Ordena qué arreglarías y cómo.",
        answer: "Una buena respuesta: 1) Lanzar los tres pedidos en paralelo con `Promise.all` y mandar lo secundario en streaming. 2) Sacar la librería de gráficos del layout y cargarla solo en el panel, con `import()` si hace falta. 3) Servir el banner con `enhanced-img` en un formato moderno y del tamaño justo. Después, medir de nuevo.",
      },
      {
        type: "check",
        question: "Cambias una lista de productos a `$state.raw` y ahora `productos.push(nuevo)` ya no actualiza la pantalla. ¿Qué haces?",
        options: [
          "Vuelves a `$state` normal, porque `raw` está roto para arrays con objetos.",
          "Asignas un array nuevo, `productos = [...productos, nuevo]`: con `raw` solo cuenta reasignar.",
          "Llamas a un `$effect` después del `push` para forzar que la pantalla se vuelva a dibujar con el dato.",
        ],
        answer: 1,
        explanation: "`$state.raw` cambia la regla a propósito: no vigila adentro, solo la variable. Es la contrapartida de ahorrarse el costo de vigilar cada elemento.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Rápida y segura no alcanza si un cambio de mañana rompe el checkout. En la próxima lección vas a armar la red de tests que le permite a un equipo cambiar código con confianza.",
      },
    ],
    keyTakeaways: [
      "SSR es el modo por defecto; `prerender` sirve para páginas iguales para todos y `ssr = false` solo cuando hace falta.",
      "Las opciones de renderizado se heredan desde `+layout.ts`.",
      "`$state.raw` para datos grandes que reemplazas enteros; `import()` para componentes pesados.",
      "Mide antes de optimizar: Lighthouse, el panel Performance y el peso del build.",
    ],
  },
  {
    slug: "svelte-testing",
    title: "Testing con Vitest y Playwright",
    summary: "Testea lógica con runes, componentes y flujos completos con Vitest, Testing Library y Playwright, y arma los chequeos de CI de un proyecto Svelte.",
    skillId: "svelte",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "testear lógica con runes, componentes y flujos completos, y armar los chequeos de CI de un proyecto Svelte.",
    blocks: [
      {
        type: "p",
        text: "Un compañero cambió cómo se calcula el descuento y, sin querer, los cupones de monto fijo dejaron de funcionar. Nadie lo notó hasta que llegaron quejas. Con tests, ese error habría aparecido en segundos, antes de publicar.",
      },
      {
        type: "term",
        term: "Test automatizado",
        definition: "código que usa tu código y comprueba que el resultado sea el esperado, y que puedes correr cuantas veces quieras con un comando.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los controles de una fábrica de autos. Se prueba cada pieza por separado (unitarios), después cómo encajan en un tablero (componentes) y al final se maneja el auto completo en una pista (de punta a punta). Muchas pruebas chicas y pocas grandes.",
      },
      { type: "h2", text: "Lógica con runes: Vitest" },
      {
        type: "code",
        lang: "ts",
        code: `// src/lib/carrito.svelte.test.ts
import { describe, it, expect } from "vitest";
import { Carrito } from "./carrito.svelte";

describe("Carrito", () => {
  it("cuenta las unidades al agregar", () => {
    const c = new Carrito();
    c.agregar({ id: "cafe", precio: 3500, cantidad: 2 });
    c.agregar({ id: "te", precio: 1800, cantidad: 1 });
    expect(c.unidades).toBe(3);
  });
});`,
        caption: "Si el test usa runes, el nombre del archivo debe incluir `.svelte`, como `carrito.svelte.test.ts`.",
      },
      {
        type: "p",
        text: "Vitest es la herramienta de tests que suele sumarse con `npx sv create` o `npx sv add vitest`. `describe` agrupa, `it` describe un caso y `expect` compara. Como tu lógica vive en clases `.svelte.ts` y funciones puras, la pruebas sin dibujar nada: son los tests más rápidos y deberían ser la mayoría.",
      },
      {
        type: "check",
        question: "Escribes un test en `carrito.test.ts` que crea un `Carrito` con `$state` adentro, y falla diciendo que `$state` no está definido. ¿Qué pasó?",
        options: [
          "Vitest no soporta clases con campos privados ni runes dentro de ellas.",
          "El test necesita `.svelte` en el nombre, como `carrito.svelte.test.ts`.",
          "Falta importar `$state` desde `svelte` al principio del archivo de test.",
        ],
        answer: 1,
        explanation: "Las runes solo se procesan en archivos `.svelte`, `.svelte.ts` o `.svelte.js`. El nombre del test tiene que seguir la misma regla.",
      },
      { type: "h2", text: "Componentes: como los usa una persona" },
      {
        type: "code",
        lang: "ts",
        code: `// src/lib/Valoracion.test.ts
import { render, screen } from "@testing-library/svelte";
import userEvent from "@testing-library/user-event";
import { it, expect, vi } from "vitest";
import Valoracion from "./Valoracion.svelte";

it("avisa la estrella elegida", async () => {
  const oncambio = vi.fn();
  render(Valoracion, { props: { valor: 2, oncambio } });
  await userEvent.click(screen.getByRole("button", { name: "4 estrellas" }));
  expect(oncambio).toHaveBeenCalledWith(4);
});`,
      },
      {
        type: "term",
        term: "Testing Library",
        definition: "una librería para testear componentes como los usaría una persona: buscando botones por su rol y su texto, y haciendo clic o escribiendo.",
      },
      {
        type: "p",
        text: "`render` dibuja el componente en un DOM simulado. `screen.getByRole` busca el botón como lo haría un lector de pantalla, y `userEvent.click` hace clic. `vi.fn()` crea una función espía que recuerda cómo la llamaron. Si pruebas efectos sin Testing Library, `flushSync()` de `svelte` aplica los cambios pendientes antes de comprobar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: buscar elementos por clase CSS (`.btn-estrella`). El test se rompe al cambiar estilos aunque todo funcione. Busca por rol, etiqueta o texto visible: el test dura más y además verifica que tu interfaz sea accesible.",
      },
      { type: "h2", text: "Flujos completos y CI" },
      {
        type: "p",
        text: "Los tests de punta a punta con Playwright abren un navegador real contra tu app construida y recorren un flujo: registrarse, agregar al carrito, pagar. Son lentos, así que guárdalos para los recorridos que, si fallan, cuestan dinero o bloquean al usuario.",
      },
      {
        type: "term",
        term: "CI",
        definition: "integración continua: un servicio que corre tus chequeos automáticamente en cada cambio que alguien propone, antes de aceptarlo.",
      },
      {
        type: "list",
        items: [
          "`npx sv check`: tipos, runes y accesibilidad.",
          "ESLint con `eslint-plugin-svelte` y Prettier con su plugin de Svelte.",
          "`vitest run`: unitarios y de componentes.",
          "Playwright para los flujos críticos.",
        ],
      },
      {
        type: "try",
        prompt: "Tu form action de registro mezcla leer el `FormData`, validar y guardar en la base. Quieres testear la validación sin levantar un servidor. ¿Cómo reorganizas el código?",
        answer: "Extrae la validación a una función pura en `$lib/server`, por ejemplo `validarRegistro(entradas)`, que recibe los valores y devuelve datos limpios o errores. La action queda como una capa fina: lee el `FormData`, llama a la función y responde. Ahora testeas `validarRegistro` con Vitest como cualquier función.",
      },
      {
        type: "check",
        question: "Tienes tiempo para escribir un solo test de punta a punta esta semana. ¿Cuál elegirías?",
        options: [
          "Que el color del encabezado sea el correcto en todas las páginas del sitio.",
          "Que una persona pueda agregar un producto al carrito y llegar al pago.",
          "Que la página «Quiénes somos» tenga tres párrafos y la foto del equipo.",
        ],
        answer: 1,
        explanation: "Los tests de punta a punta son caros: úsalos para el camino que genera ventas. Detalles visuales o de contenido se cubren mejor con tests chicos o revisión manual.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con tests y chequeos en CI tienes la red de seguridad. Falta el último paso: publicar la app en un servidor real, y aprender a reconocer el código de Svelte 4 que vas a encontrar en muchos equipos.",
      },
    ],
    keyTakeaways: [
      "Testea la lógica de `.svelte.ts` con Vitest; los tests con runes se llaman `*.svelte.test.ts`.",
      "Testea componentes con Testing Library, buscando por rol y texto como una persona.",
      "Reserva Playwright para los flujos críticos de punta a punta.",
      "En CI corre `sv check`, lint y tests en cada cambio.",
    ],
  },
  {
    slug: "svelte-despliegue-y-codigo-svelte-4",
    title: "Despliegue, código Svelte 4 y errores comunes",
    summary: "Publica tu app con un adaptador explícito, configura el servidor, lee y migra código de Svelte 4 y repasa los errores más comunes antes de publicar.",
    skillId: "svelte",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "desplegar con un adaptador explícito, leer y migrar código Svelte 4 y revisar los errores más comunes antes de publicar.",
    blocks: [
      {
        type: "p",
        text: "La tienda está lista y tiene que salir de tu computadora. Algunas plataformas corren servidores Node, otras funciones en la nube, otras solo archivos estáticos. Tu misma app SvelteKit puede ir a cualquiera, pero alguien tiene que empaquetarla en el formato que cada una entiende.",
      },
      {
        type: "term",
        term: "Adaptador",
        definition: "un paquete que convierte tu app SvelteKit construida en el formato que espera una plataforma: un servidor Node, archivos estáticos o funciones de un proveedor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los adaptadores de enchufe para viajar. Tu cargador es el mismo, pero cada país tiene su forma de enchufe. El adaptador de SvelteKit hace que tu app encaje en el enchufe de cada plataforma.",
      },
      { type: "h2", text: "Elegir el adaptador" },
      {
        type: "code",
        lang: "js",
        code: `// svelte.config.js
import adapter from "@sveltejs/adapter-node";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: { adapter: adapter() },
};
export default config;`,
        caption: "Con `adapter-node`, `npm run build` genera la carpeta `build/` y la app arranca con `node build`.",
      },
      {
        type: "p",
        text: "`adapter-node` sirve para un servidor Node en una máquina virtual, un contenedor Docker o plataformas como Railway o Render. `adapter-static` genera solo archivos, para sitios totalmente prerenderizados. Hay adaptadores oficiales para Vercel, Netlify y Cloudflare. `adapter-auto` intenta detectar la plataforma, pero en producción conviene fijar uno.",
      },
      {
        type: "p",
        text: "Con `adapter-node` detrás de un proxy o balanceador, define la variable `ORIGIN` con tu dirección pública, por ejemplo `https://mitienda.com`. Sin ella, SvelteKit puede creer que los formularios vienen de otro origen y rechazarlos por la protección CSRF. Antes de publicar, prueba la versión construida con `npm run preview`.",
      },
      {
        type: "check",
        question: "Despliegas con `adapter-node` detrás de un balanceador y todos los formularios fallan con un error de origen cruzado. Localmente funcionaban. ¿Qué revisas primero?",
        options: [
          "Que el balanceador tenga más memoria, porque los formularios fallan bajo carga.",
          "La variable `ORIGIN`: sin ella, SvelteKit no conoce tu dirección pública y rechaza los envíos.",
          "Desactivar la protección CSRF, que en producción detrás de un balanceador no hace falta.",
        ],
        answer: 1,
        explanation: "Detrás de un proxy, el servidor ve una dirección interna. `ORIGIN` le dice cuál es la real. Desactivar la protección tapa el síntoma y abre un agujero.",
      },
      { type: "h2", text: "Leer y migrar código Svelte 4" },
      {
        type: "p",
        text: "Muchos equipos tienen código anterior a las runes. Svelte 5 entiende la sintaxis vieja componente por componente, así que puedes migrar de a poco. `npx sv migrate svelte-5` hace la mayor parte del trabajo automáticamente.",
      },
      {
        type: "compare",
        caption: "Equivalencias entre Svelte 4 y Svelte 5",
        columns: ["Svelte 4", "Svelte 5"],
        rows: [
          { label: "Estado", values: ["`let n = 0` (reactivo implícito)", "`let n = $state(0)`"] },
          { label: "Valor calculado", values: ["`$: doble = n * 2`", "`let doble = $derived(n * 2)`"] },
          { label: "Props", values: ["`export let nombre`", "`let { nombre } = $props()`"] },
          { label: "Eventos", values: ["`on:click`, `createEventDispatcher`", "`onclick`, callbacks como props"] },
          { label: "Contenido del padre", values: ["`<slot />`", "`{@render children()}` y snippets"] },
          { label: "Estado de la página", values: ["`$app/stores`", "`$app/state`"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Revisa a mano cada `$effect` que generó la migración. Muchos `$:` de Svelte 4 eran cálculos y quedan mejor como `$derived`. Otros dependían del orden de ejecución viejo: escribe un test antes de tocarlos.",
      },
      { type: "h2", text: "Los errores más comunes antes de publicar" },
      {
        type: "list",
        items: [
          "Un `$effect` que copia un dato en otro: debería ser `$derived`.",
          "Un `{#each}` sin clave en listas que se reordenan o tienen estado.",
          "Datos por usuario en estado de módulo en el servidor.",
          "Autorización solo en la interfaz o en el layout, no en actions y endpoints.",
          "Advertencias de accesibilidad ignoradas y `sv check` sin correr en CI.",
        ],
      },
      {
        type: "try",
        prompt: "Encuentras este componente viejo: `export let precio; export let cantidad; $: total = precio * cantidad;` y un botón con `on:click={() => dispatch(\"comprar\")}`. Escríbelo en Svelte 5.",
        answer: "`let { precio, cantidad, oncomprar } = $props();`, `let total = $derived(precio * cantidad);` y `<button onclick={() => oncomprar?.()}>Comprar</button>`. El padre pasa de `on:comprar={...}` a `oncomprar={...}`. Puedes usar `npx sv migrate svelte-5` y después revisar el resultado.",
      },
      {
        type: "check",
        question: "Tu sitio es un blog donde todas las páginas son iguales para todos y no hay formularios. ¿Qué adaptador conviene?",
        options: [
          "`adapter-node`, porque siempre hace falta un servidor corriendo para servir un blog.",
          "`adapter-static` con `prerender = true` en el layout raíz: se publica como archivos.",
          "`adapter-auto`, porque es el más seguro en producción y elige el servidor por ti.",
        ],
        answer: 1,
        explanation: "Si todo se puede generar al construir, no necesitas un servidor corriendo. Archivos estáticos son más baratos, rápidos y simples de mantener.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: sabes construir componentes reactivos, armar una app SvelteKit con datos y formularios, protegerla, medirla, testearla y publicarla. Para seguir, practica con los ejercicios y continúa con las rutas de TypeScript, Testing o HTTP y diseño de APIs.",
      },
    ],
    keyTakeaways: [
      "Un adaptador empaqueta tu app para cada plataforma; en producción fija uno explícito.",
      "Con `adapter-node` detrás de un proxy, define `ORIGIN` y prueba el build con `npm run preview`.",
      "`npx sv migrate svelte-5` migra código viejo; revisa a mano los `$effect` que genere.",
      "Antes de publicar, repasa efectos que deberían ser derivados, claves, estado de módulo y autorización.",
    ],
  },
];

export default lessons;
