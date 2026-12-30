import type { Lesson } from "../../types";

/** React (formato guiado): lecciones 9–16. Ver docs/curriculum/react.md */
const lessons: Lesson[] = [
  {
    slug: "react-formularios-controlados",
    title: "Formularios: inputs controlados y validación",
    summary: "Escribe formularios con inputs controlados, valida derivando los errores del estado y muéstralos de forma accesible; conoce también los no controlados.",
    skillId: "react",
    level: "principiante",
    minutes: 8,
    module: "Interactividad",
    objective: "escribir un formulario con inputs controlados, validación derivada y mensajes de error accesibles.",
    blocks: [
      {
        type: "p",
        text: "Te piden el formulario de registro de una app: email y contraseña. El botón «Crear cuenta» debe estar deshabilitado hasta que los datos sean válidos, y los errores tienen que aparecer debajo de cada campo. Para eso, React necesita saber en todo momento qué hay escrito.",
      },
      {
        type: "term",
        term: "Input controlado",
        definition: "un campo cuyo valor viene del estado (`value`) y se actualiza en cada tecla (`onChange`). React es la fuente de verdad de lo que se ve escrito.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un input controlado es como una marioneta: solo se mueve cuando el titiritero tira del hilo. Lo que muestra el campo lo decide el estado. Si el estado no cambia, el campo no cambia, aunque el usuario teclee.",
      },
      { type: "h2", text: "Un registro controlado" },
      {
        type: "code",
        lang: "tsx",
        code: `function Registro({ onRegistrar }: { onRegistrar: (email: string) => void }) {
  const [email, setEmail] = useState("");
  const emailValido = email.includes("@") && email.includes(".");
  const mostrarError = email !== "" && !emailValido;

  return (
    <form onSubmit={(e) => { e.preventDefault(); onRegistrar(email); }}>
      <label htmlFor="email">Email</label>
      <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
        aria-invalid={mostrarError} aria-describedby="email-error" />
      {mostrarError && <p id="email-error" role="alert">Revisa el email</p>}
      <button disabled={!emailValido}>Crear cuenta</button>
    </form>
  );
}`,
      },
      {
        type: "p",
        text: "En cada tecla, `onChange` guarda el texto en el estado y React vuelve a renderizar. `emailValido` y `mostrarError` no son estado: se **derivan** del email en cada render, como viste en la lección anterior. `e.preventDefault()` evita que el navegador recargue la página al enviar, que es lo que hace un formulario HTML por defecto.",
      },
      {
        type: "p",
        text: "Los atributos de accesibilidad importan: `htmlFor` une la etiqueta con su campo, así que al tocar «Email» se enfoca el input. `aria-describedby` enlaza el mensaje de error, y `role=\"alert\"` hace que un lector de pantalla lo anuncie en voz alta.",
      },
      {
        type: "check",
        question: "Escribes `<input value={nombre} />` con `nombre` en el estado, pero no agregas `onChange`. ¿Qué pasa cuando el usuario intenta escribir?",
        options: [
          "Escribe normalmente y el estado se actualiza solo, porque `value` está conectado.",
          "No puede escribir: el campo siempre muestra `nombre`, que nunca cambia.",
          "React borra el campo en cada tecla y lo vuelve a llenar con `nombre`.",
        ],
        answer: 1,
        explanation: "Con `value`, el campo muestra exactamente lo que dice el estado. Sin `onChange` que lo actualice, el estado no cambia y el texto queda congelado. React además te avisa en la consola.",
      },
      { type: "h2", text: "Controlado o no controlado" },
      {
        type: "term",
        term: "Input no controlado",
        definition: "un campo que guarda su propio valor en el DOM, como en HTML común. Le das un valor inicial con `defaultValue` y lo lees al enviar.",
      },
      {
        type: "compare",
        caption: "Las dos formas son válidas: elige según lo que necesita la pantalla",
        columns: ["Controlado", "No controlado"],
        rows: [
          { label: "Dónde vive el valor", values: ["En el estado de React", "En el propio input"] },
          { label: "Cómo se escribe", values: ["`value` y `onChange`", "`defaultValue` y un `name`"] },
          { label: "Cómo lo lees", values: ["Siempre está en el estado", "Al enviar, con `FormData`"] },
          { label: "Úsalo cuando", values: ["Validas en vivo o formateas mientras escriben", "Solo te importa el valor final"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Inicializa siempre el estado de un input con `\"\"`, no con `undefined` ni `null`. Si `value` empieza en `undefined` y después recibe un texto, el campo pasa de no controlado a controlado y React muestra una advertencia.",
      },
      {
        type: "check",
        question: "Un buscador simple solo necesita leer el texto cuando el usuario aprieta «Buscar». No hay validación ni sugerencias mientras escribe. ¿Qué conviene?",
        options: [
          "Un input controlado, porque es la única forma correcta en React.",
          "Un input no controlado con `name`, leído al enviar con `FormData`.",
          "Un input sin `name` ni `value`, leído con `document.querySelector`.",
        ],
        answer: 1,
        explanation: "Si nada en la pantalla depende de lo que se escribe, no necesitas re-renderizar en cada tecla. El no controlado es más simple. Buscar el elemento a mano con `querySelector` es saltarse a React y suele traer errores.",
      },
      { type: "h2", text: "La validación del navegador no protege" },
      {
        type: "p",
        text: "Validar en el navegador es una cortesía para el usuario: le avisa antes de enviar. No es seguridad. Cualquiera puede saltarse tu formulario y mandar datos directo a tu servidor. Por eso el servidor siempre vuelve a validar. Muchos equipos escriben las reglas una sola vez con una librería de esquemas, como Zod, y las usan en los dos lados.",
      },
      {
        type: "try",
        prompt: "Agrega al registro un campo de contraseña controlado que muestre «Mínimo 12 caracteres» si tiene menos de 12, pero solo después de que el usuario empezó a escribir. ¿Qué es estado y qué se deriva?",
        answer: "Estado: `const [clave, setClave] = useState(\"\")`. Derivado: `const claveCorta = clave !== \"\" && clave.length < 12`. En el JSX: `{claveCorta && <p role=\"alert\">Mínimo 12 caracteres</p>}`. El botón se deshabilita con `!emailValido || clave.length < 12`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Falta la parte difícil: enviar los datos al servidor, mostrar «Enviando…», evitar el doble clic y mostrar el error si algo falla. React 19 trae una herramienta pensada para eso: las Actions.",
      },
    ],
    keyTakeaways: [
      "Un input controlado recibe `value` del estado y lo actualiza en `onChange`.",
      "Los errores de validación se derivan de los valores; no hace falta guardarlos en el estado.",
      "Los no controlados usan `defaultValue` y un `name`, y se leen al enviar con `FormData`.",
      "Une cada etiqueta con su campo y anuncia los errores; el servidor siempre vuelve a validar.",
    ],
    practice: ["react-validar-formulario-registro"],
  },
  {
    slug: "react-formularios-con-actions",
    title: "Enviar formularios con Actions",
    summary: "Envía formularios con la prop action y useActionState de React 19: estado pendiente, errores del servidor y campos que se reinician solos.",
    skillId: "react",
    level: "principiante",
    minutes: 8,
    module: "Interactividad",
    objective: "enviar un formulario con `useActionState` y mostrar el estado pendiente y los errores sin escribirlos a mano.",
    blocks: [
      {
        type: "p",
        text: "Al enviar el formulario de un newsletter tienes que hacer muchas cosas: mostrar «Enviando…», deshabilitar el botón para evitar el doble clic, mostrar un error si el servidor falla y limpiar el campo si salió bien. Con `useState` son tres estados y varios `try`/`catch`. React 19 te ofrece algo más simple.",
      },
      {
        type: "term",
        term: "Action",
        definition: "una función, normalmente asíncrona, que pasas a la prop `action` de un `<form>`. React la llama con los datos del formulario y se ocupa del estado de envío.",
      },
      {
        type: "term",
        term: "FormData",
        definition: "un objeto del navegador con los valores de un formulario, organizados por el atributo `name` de cada campo. Lees un valor con `datos.get(\"email\")`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en dejar ropa en una tintorería: entregas la bolsa, te dan un ticket y el local se encarga del resto. Mientras esperas, sabes que está «en proceso», y al final te dicen si salió bien o hubo un problema. Una Action es esa entrega: React lleva el estado por ti.",
      },
      { type: "h2", text: "useActionState: resultado y pendiente" },
      {
        type: "code",
        lang: "tsx",
        code: `import { useActionState } from "react";
async function suscribir(_previo: string | null, datos: FormData) {
  const res = await fetch("/api/newsletter", { method: "POST", body: datos });
  return res.ok ? null : "No pudimos suscribirte. Intenta de nuevo.";
}
export function Newsletter() {
  const [error, accion, pendiente] = useActionState(suscribir, null);
  return (
    <form action={accion}>
      <input name="email" type="email" required />
      <button disabled={pendiente}>{pendiente ? "Enviando…" : "Suscribirme"}</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}`,
      },
      {
        type: "p",
        text: "`useActionState` recibe tu función y un valor inicial (`null`, sin error). Devuelve tres cosas: el último resultado, una versión de la acción para el `form` y un booleano `pendiente`. Tu función recibe el resultado anterior y el `FormData`, y lo que devuelve pasa a ser el resultado nuevo: acá, un mensaje de error o `null`.",
      },
      {
        type: "diagram",
        caption: "Tú escribes solo la función; React maneja el pendiente y guarda el resultado.",
        layout: "flow",
        nodes: [
          { label: "Envío del form" },
          { label: "React llama a suscribir", sub: "con el FormData" },
          { label: "pendiente = true", sub: "botón deshabilitado", highlight: true },
          { label: "La función devuelve", sub: "null o un mensaje" },
          { label: "Nuevo render", sub: "pendiente = false" },
        ],
      },
      {
        type: "check",
        question: "En la acción, `datos.get(\"email\")` devuelve `null` aunque el usuario escribió su email. ¿Qué es lo más probable?",
        options: [
          "Que el input no tiene el atributo `name=\"email\"`.",
          "Que falta `value` y `onChange` en el input.",
          "Que `FormData` solo funciona con inputs controlados.",
        ],
        answer: 0,
        explanation: "`FormData` organiza los valores por el `name` de cada campo. Sin `name`, el valor no viaja. Los inputs no necesitan ser controlados: de hecho, con Actions lo habitual es que no lo sean.",
      },
      { type: "h2", text: "Detalles que te ahorran trabajo" },
      {
        type: "list",
        items: [
          "Cuando la acción termina bien, React **reinicia los campos no controlados** del formulario. No tienes que vaciar el input a mano.",
          "`useFormStatus()` (de `react-dom`) da el `pending` del formulario a un componente hijo, como un `BotonEnviar` reutilizable.",
          "`useOptimistic` muestra el resultado esperado al instante, como un comentario nuevo, y lo revierte si la acción falla.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "`useFormStatus` solo funciona en un componente que está **dentro** del `<form>`. Si lo llamas en el mismo componente que dibuja el formulario, siempre te dice que no hay nada pendiente.",
      },
      {
        type: "compare",
        caption: "El mismo envío, antes y con Actions",
        columns: ["onSubmit a mano", "action con useActionState"],
        rows: [
          { label: "Estado de carga", values: ["Un `useState` y acordarte de apagarlo", "`pendiente`, incluido"] },
          { label: "Error del servidor", values: ["Otro `useState` y un `try`/`catch`", "Lo que devuelve tu función"] },
          { label: "Limpiar el formulario", values: ["Lo haces tú", "Automático si sale bien"] },
          { label: "Leer los datos", values: ["Estado o `FormData`", "`FormData` por `name`"] },
        ],
      },
      {
        type: "check",
        question: "Un compañero crea `BotonEnviar` con `useFormStatus` y lo usa así: `<form action={accion}>...<BotonEnviar /></form>`. Otro llama a `useFormStatus` en `Newsletter`, el componente que dibuja el `form`. ¿Cuál funciona?",
        options: [
          "Los dos, porque `useFormStatus` lee cualquier formulario de la página.",
          "Solo `BotonEnviar`, porque está dentro del `<form>`.",
          "Solo el de `Newsletter`, porque es el dueño del formulario.",
        ],
        answer: 1,
        explanation: "`useFormStatus` lee el formulario que está por encima del componente en el árbol. `Newsletter` está por encima del `form`, no adentro, así que no tiene a quién leer.",
      },
      {
        type: "try",
        prompt: "Modifica la acción para que, si el email no tiene «@», devuelva «Email inválido» sin llamar al servidor. ¿Dónde va el chequeo?",
        answer: "Al principio de `suscribir`: `const email = String(datos.get(\"email\") ?? \"\"); if (!email.includes(\"@\")) return \"Email inválido\";`. Como lo que devuelve la función es el nuevo resultado, el mensaje aparece en pantalla sin tocar la red. El servidor igual debe validar por su cuenta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya construyes pantallas interactivas completas. Antes de seguir sumando herramientas, toca entender cómo trabaja React por dentro cuando renderiza. Eso explica casi todos los errores raros que vas a encontrar.",
      },
    ],
    keyTakeaways: [
      "En React 19, `<form action={fn}>` llama a tu función con el `FormData` del formulario.",
      "`useActionState` te da el último resultado, la acción y un indicador de pendiente.",
      "Los campos necesitan `name`; los no controlados se reinician solos si la acción sale bien.",
      "`useFormStatus` funciona solo dentro del `<form>`, y `useOptimistic` muestra el resultado esperado al instante.",
    ],
  },
  {
    slug: "react-como-renderiza",
    title: "Cómo renderiza React: pureza y posición en el árbol",
    summary: "Conoce las fases de un render, por qué tus componentes deben ser puros, qué hace StrictMode y cómo React conserva o reinicia el estado según la posición.",
    skillId: "react",
    level: "intermedio",
    minutes: 8,
    module: "Cómo piensa React",
    objective: "explicar las fases de un render, escribir componentes puros y reiniciar estado con `key`.",
    blocks: [
      {
        type: "p",
        text: "Dos errores raros. Uno: un componente que numera invitados muestra números que saltan de a dos, pero solo en desarrollo. Dos: en un chat, escribes un borrador para Ana, cambias a la conversación con Luis y el borrador sigue ahí. Los dos se explican sabiendo cómo renderiza React.",
      },
      { type: "h2", text: "Las fases de un render" },
      {
        type: "diagram",
        caption: "Tu código corre en la fase de render. Recién en el commit se toca la pantalla.",
        layout: "flow",
        nodes: [
          { label: "Disparo", sub: "primer montaje o un set de estado" },
          { label: "Render", sub: "React llama a tus componentes", highlight: true },
          { label: "Commit", sub: "aplica las diferencias al DOM" },
          { label: "El navegador pinta" },
        ],
      },
      {
        type: "term",
        term: "Reconciliación",
        definition: "el trabajo de React de comparar el resultado nuevo del render con el anterior para decidir qué cambiar en el DOM.",
      },
      {
        type: "p",
        text: "Durante el render, React solo calcula. Puede llamar a tus componentes más de una vez, pausar un render a medias o descartarlo si llega un dato más nuevo. Por eso el render tiene que ser **puro**: no debe cambiar nada que exista fuera del componente.",
      },
      {
        type: "term",
        term: "Componente puro",
        definition: "un componente que, con las mismas props y el mismo estado, devuelve siempre el mismo JSX y no modifica nada externo mientras renderiza.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una receta: con los mismos ingredientes sale siempre el mismo pastel. Si la receta dijera «y anota en la pared cuántas veces la leíste», cada lectura cambiaría algo. React puede leer tu receta varias veces para practicar; leerla no debe dejar marcas.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `let invitados = 0;

function Invitado() {
  invitados = invitados + 1; // ❌ modifica algo de afuera al renderizar
  return <p>Invitado #{invitados}</p>;
}

function InvitadoPuro({ numero }: { numero: number }) {
  return <p>Invitado #{numero}</p>; // ✅ mismo dato, mismo resultado
}`,
      },
      {
        type: "p",
        text: "En desarrollo, `StrictMode` renderiza cada componente dos veces a propósito. Un componente puro da el mismo resultado; uno impuro, como `Invitado`, se delata mostrando números que saltan de a dos. Ese es el primer error del principio. Los cambios hacia afuera van en manejadores de eventos o, como verás pronto, en efectos.",
      },
      {
        type: "check",
        question: "En desarrollo, tu lista muestra cada producto dos veces. En el componente hay un `listaGlobal.push(producto)` durante el render. ¿Qué pasa?",
        options: [
          "Es un error de React en modo desarrollo; en producción se arregla solo y la lista sale bien.",
          "El componente es impuro: modifica un array externo al renderizar, y StrictMode lo hace evidente.",
          "Hay que quitar `StrictMode` del archivo `main.tsx` para que deje de pasar, porque duplica los elementos.",
        ],
        answer: 1,
        explanation: "StrictMode no crea el error: lo muestra. En producción React también puede renderizar más de una vez, así que el error aparecería tarde o temprano. La solución es no modificar datos externos durante el render.",
      },
      { type: "h2", text: "El estado vive en una posición" },
      {
        type: "p",
        text: "React guarda el estado de cada componente según su **lugar en el árbol**. Si en el siguiente render hay el mismo tipo de componente en el mismo lugar, React conserva su estado. Si cambia el tipo de componente, o su `key`, React descarta el estado y empieza de cero. Por eso el borrador del chat sobrevivía: era el mismo `Chat` en el mismo lugar.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `function Mensajes({ contacto }: { contacto: Contacto }) {
  // Con una key distinta por contacto, React crea un Chat nuevo
  // y el borrador de Ana no aparece en la conversación con Luis
  return <Chat key={contacto.id} contacto={contacto} />;
}`,
      },
      {
        type: "check",
        question: "Tienes un formulario de edición de perfil. Al elegir otro usuario en la lista, el formulario sigue mostrando lo que escribiste para el anterior. ¿Cuál es la forma más simple de arreglarlo?",
        options: [
          "Poner `key={usuario.id}` en el formulario para que se reinicie al cambiar de usuario.",
          "Escribir un efecto que vacíe cada campo del formulario cuando cambia el usuario.",
          "Guardar el formulario en una variable global, fuera del componente, que se reinicia al elegir otro usuario.",
        ],
        answer: 0,
        explanation: "Con otra `key`, React entiende que es un formulario distinto y arranca con estado nuevo. Vaciar campos con un efecto funciona, pero provoca un render con datos viejos y es fácil olvidarse algún campo.",
      },
      {
        type: "try",
        prompt: "Esta misma idea es la que usa React con las listas: compara los hijos por `key` para saber cuáles conservar. Si una lista pasa de las keys `[a, b, c]` a `[c, a, d]`, ¿qué elementos conserva, cuáles monta y cuáles desmonta?",
        answer: "Conserva `a` y `c`, con su estado, porque sus keys siguen estando. Monta `d`, que es nueva, y desmonta `b`, que desapareció. Además, `c` cambió de lugar, así que React lo mueve en el DOM en vez de recrearlo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Si el render debe ser puro, ¿dónde va el código que conecta tu componente con algo de afuera, como un chat en tiempo real o un temporizador? Esa es la tarea de `useEffect`, la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un render tiene fases: disparo, render (tu código), commit (cambios en el DOM) y pintado.",
      "El render debe ser puro: mismas props y estado, mismo resultado, sin modificar nada externo.",
      "`StrictMode` renderiza dos veces en desarrollo para delatar componentes impuros.",
      "El estado se conserva por posición y tipo; cambiar la `key` reinicia el componente.",
    ],
    practice: ["react-reconciliar-listas-por-key"],
  },
  {
    slug: "react-useeffect-sincronizar",
    title: "useEffect: sincronizar con el mundo exterior",
    summary: "Usa useEffect para conectar un componente con algo externo, declara bien sus dependencias y escribe la limpieza que evita fugas y conexiones duplicadas.",
    skillId: "react",
    level: "intermedio",
    minutes: 8,
    module: "Cómo piensa React",
    objective: "conectar un componente a algo externo con `useEffect`, declarar sus dependencias y limpiarlo.",
    blocks: [
      {
        type: "p",
        text: "Tu app de soporte tiene salas de chat. Al abrir la sala «ventas», el componente debe conectarse a ese chat en tiempo real. Si el usuario cambia a «reclamos», hay que cortar la conexión anterior y abrir la nueva. Esto no lo provoca un clic: lo provoca que el componente esté en pantalla mostrando cierta sala.",
      },
      {
        type: "term",
        term: "Efecto",
        definition: "código que React ejecuta después de mostrar el componente, para mantenerlo sincronizado con algo que React no controla.",
      },
      {
        type: "term",
        term: "Sistema externo",
        definition: "cualquier cosa fuera de React: una conexión de chat, un temporizador, el título de la pestaña, un evento de la ventana o un mapa de otra librería.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en enchufar una lámpara. Mientras la lámpara esté en una habitación, va enchufada al tomacorriente de esa habitación. Si la mueves, primero la desenchufas y después la enchufas en el nuevo lugar. El efecto es enchufar; la limpieza es desenchufar.",
      },
      { type: "h2", text: "Conectar y desconectar" },
      {
        type: "code",
        lang: "tsx",
        code: `import { useEffect } from "react";

function SalaChat({ salaId }: { salaId: string }) {
  useEffect(() => {
    const conexion = crearConexion(salaId);
    conexion.conectar();
    return () => conexion.desconectar(); // limpieza
  }, [salaId]); // dependencias

  return <h2>Sala {salaId}</h2>;
}`,
      },
      {
        type: "p",
        text: "`useEffect` recibe una función y una lista de **dependencias**. Después del render, React ejecuta la función: se conecta. La función devuelve otra, la **limpieza**, que React llama antes de volver a ejecutar el efecto y cuando el componente desaparece de la pantalla.",
      },
      {
        type: "diagram",
        caption: "Cada cambio de sala desconecta la anterior antes de conectar la nueva.",
        layout: "flow",
        nodes: [
          { label: "Se muestra", sub: "salaId = ventas" },
          { label: "Efecto", sub: "conecta a ventas" },
          { label: "salaId cambia", sub: "ahora: reclamos" },
          { label: "Limpieza", sub: "desconecta ventas", highlight: true },
          { label: "Efecto", sub: "conecta a reclamos" },
        ],
      },
      {
        type: "check",
        question: "Un componente reloj hace `setInterval` en un efecto pero no devuelve limpieza. El usuario entra y sale de la pantalla cinco veces. ¿Qué pasa?",
        options: [
          "Nada: React detiene solo los intervalos y temporizadores que creó el componente cuando sale de la pantalla.",
          "Quedan cinco intervalos corriendo, que gastan recursos e intentan actualizar un componente que ya no está.",
          "El reloj se adelanta cinco segundos al volver y después se corrige solo en la siguiente actualización.",
        ],
        answer: 1,
        explanation: "React no sabe que creaste un intervalo: es algo externo. Si no lo detienes en la limpieza con `clearInterval`, cada montaje deja uno vivo. Es una fuga clásica.",
      },
      { type: "h2", text: "Las dependencias no se eligen" },
      {
        type: "p",
        text: "El array de dependencias debe tener **todos** los valores del componente que el efecto usa: props, estado y lo que se calcule con ellos. No es un interruptor para decidir cuándo correr. El linter de React (`eslint-plugin-react-hooks`) te avisa si falta alguno; hazle caso.",
      },
      {
        type: "compare",
        caption: "Qué significa cada forma del segundo argumento",
        columns: ["Cómo se escribe", "Cuándo se ejecuta el efecto"],
        rows: [
          { label: "`[salaId]`", values: ["`useEffect(fn, [salaId])`", "Al mostrarse y cada vez que cambia `salaId`"] },
          { label: "`[]`", values: ["`useEffect(fn, [])`", "Solo al mostrarse; la limpieza, al desaparecer"] },
          { label: "Sin array", values: ["`useEffect(fn)`", "Después de cada render (casi nunca es lo que quieres)"] },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "En desarrollo, `StrictMode` monta el componente, lo desmonta y lo vuelve a montar enseguida. Si ves que tu chat se conecta, desconecta y conecta, es eso. Con una limpieza correcta no hay problema; en producción el montaje ocurre una sola vez.",
      },
      {
        type: "check",
        question: "Escribes el efecto del chat con `[]` en lugar de `[salaId]` para que «se conecte una sola vez». ¿Qué pasa cuando el usuario cambia de sala?",
        options: [
          "Se reconecta igual, porque React detecta solo que cambió `salaId`.",
          "Sigue conectado a la primera sala aunque la pantalla diga otra.",
          "La app se rompe con un error.",
        ],
        answer: 1,
        explanation: "Con `[]`, el efecto no vuelve a correr y la conexión queda con el `salaId` del principio. La pantalla y el sistema externo quedan desincronizados. Por eso el array debe incluir todo lo que el efecto usa.",
      },
      {
        type: "p",
        text: "A veces el efecto necesita leer un valor sin que ese valor lo haga reconectar, como el tema visual para elegir el color de una notificación. Para eso existe `useEffectEvent`, estable desde React 19.2: envuelve esa parte en una función que siempre lee lo último y no va en las dependencias.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "`useEffect` es poderoso, y por eso se abusa de él. Muchos efectos que vas a ver en proyectos reales no deberían existir. En la próxima lección vas a aprender a reconocerlos y qué poner en su lugar.",
      },
    ],
    keyTakeaways: [
      "Un efecto sincroniza el componente con algo externo a React, después del render.",
      "Devuelve una limpieza que deshaga lo que hiciste: desconectar, desuscribir, detener.",
      "Las dependencias son todos los valores que el efecto usa; el linter te ayuda a no olvidarte.",
      "En desarrollo, StrictMode monta dos veces para comprobar que tu limpieza funciona.",
    ],
  },
  {
    slug: "react-cuando-no-usar-un-efecto",
    title: "Cuándo no necesitas un efecto",
    summary: "Reconoce los efectos innecesarios y reemplázalos por cálculos en el render, manejadores de eventos o key, y pide datos sin condiciones de carrera.",
    skillId: "react",
    level: "intermedio",
    minutes: 8,
    module: "Cómo piensa React",
    objective: "reemplazar efectos innecesarios por cálculos, manejadores o `key`, y pedir datos sin condiciones de carrera.",
    blocks: [
      {
        type: "p",
        text: "Revisas el código de un compañero y encuentras esto: un estado `filtrados` y un efecto que lo actualiza cada vez que cambian los productos o la categoría. Funciona, pero cada cambio provoca dos renders, y durante un instante la pantalla muestra la lista vieja. El efecto sobra.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// ❌ Estado + efecto para algo que se puede calcular
const [filtrados, setFiltrados] = useState<Producto[]>([]);
useEffect(() => {
  setFiltrados(productos.filter((p) => p.categoria === categoria));
}, [productos, categoria]);

// ✅ Se calcula durante el render: siempre al día, un solo render
const filtrados = productos.filter((p) => p.categoria === categoria);`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Usar un efecto para calcular algo es como mandarte un mail a ti mismo con el resultado de una suma, en lugar de hacer la suma. Llega tarde, ocupa lugar y, mientras tanto, tienes el número viejo en la cabeza.",
      },
      { type: "h2", text: "Los reemplazos más comunes" },
      {
        type: "p",
        text: "Recuerda para qué existe un efecto: sincronizar con algo **externo**. Si no hay nada externo de por medio, probablemente no lo necesitas. Estos son los casos que más aparecen en proyectos reales:",
      },
      {
        type: "compare",
        caption: "Situación, el efecto que sobra y lo que va en su lugar",
        columns: ["Ejemplo", "En lugar de un efecto"],
        rows: [
          { label: "Dato calculado", values: ["Total, lista filtrada, nombre completo", "Calcúlalo en el render"] },
          { label: "Respuesta a un clic", values: ["Mostrar un aviso tras comprar", "Hazlo en el manejador del clic"] },
          { label: "Reiniciar al cambiar una prop", values: ["Vaciar un formulario al cambiar de usuario", "Usa `key={usuario.id}`"] },
          { label: "Avisar al padre", values: ["Llamar a `onCambio` cuando cambia tu estado", "Llámalo en el mismo manejador"] },
        ],
      },
      {
        type: "check",
        question: "Después de pagar, quieres mostrar «¡Compra confirmada!». Un compañero guarda `pagado` en el estado y usa un efecto que muestra el aviso cuando `pagado` pasa a `true`. ¿Qué le sugieres?",
        options: [
          "Está bien: los efectos sirven justamente para reaccionar a cualquier cambio de estado.",
          "Mostrar el aviso en el manejador del botón de pagar, cuando la compra termina.",
          "Agregar `pagado` a las dependencias de otro efecto que muestre el aviso.",
        ],
        answer: 1,
        explanation: "El aviso ocurre porque el usuario hizo algo, no porque el componente está en pantalla. Ese código va en el manejador. Con el efecto, el aviso podría aparecer otra vez al volver a la página con `pagado` en `true`.",
      },
      {
        type: "p",
        text: "Una pregunta te sirve para decidir siempre: ¿por qué tiene que correr este código? Si es porque **el usuario hizo algo**, va en un manejador. Si es porque **el componente se está mostrando** y debe estar conectado a algo de afuera, es un efecto. Si solo estás calculando un valor, no es ninguna de las dos: es render.",
      },
      { type: "h2", text: "Pedir datos en un efecto, con cuidado" },
      {
        type: "term",
        term: "Condición de carrera",
        definition: "un error que aparece cuando dos tareas asíncronas terminan en un orden distinto del esperado, por ejemplo una respuesta vieja que llega después de una nueva.",
      },
      {
        type: "p",
        text: "Pedir datos al mostrarse es un caso válido de efecto: sincronizas la pantalla con el servidor. Pero hay una trampa. Si el usuario escribe «ca» y luego «cam», salen dos pedidos. Si el de «ca» tarda más, llega último y pisa los resultados correctos.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `useEffect(() => {
  const control = new AbortController();
  fetch(\`/api/buscar?q=\${encodeURIComponent(consulta)}\`, { signal: control.signal })
    .then((r) => r.json())
    .then(setResultados)
    .catch((e) => { if (e.name !== "AbortError") setError(true); });
  return () => control.abort(); // cancela el pedido viejo
}, [consulta]);`,
      },
      {
        type: "p",
        text: "La limpieza cancela el pedido anterior cada vez que cambia `consulta`, así que una respuesta vieja nunca llega a pisar la nueva. Aun así, en apps reales conviene no escribir esto a mano: librerías como TanStack Query, o un framework, resuelven caché, reintentos y cancelación por ti. Lo vas a ver en la lección de carga de datos.",
      },
      {
        type: "check",
        question: "En un buscador, a veces se ven resultados de una búsqueda anterior aunque el input muestra el texto nuevo. El efecto hace `fetch` sin limpieza. ¿Cuál es la causa?",
        options: [
          "El servidor devuelve datos viejos por un problema de caché en las búsquedas repetidas.",
          "Una condición de carrera: una respuesta vieja llegó después de la nueva y la pisó.",
          "El input está mal controlado y muestra un texto distinto del que tiene el estado.",
        ],
        answer: 1,
        explanation: "Sin cancelar o ignorar el pedido anterior, gana el que llega último, no el último que se pidió. Abortar en la limpieza, o usar una librería de datos, lo resuelve.",
      },
      {
        type: "try",
        prompt: "Un componente recibe `nombre` y `apellido` y tiene un estado `nombreCompleto` actualizado con un efecto. Además, un efecto llama a `onCambio(valor)` cada vez que cambia su estado `valor`. Reescribe los dos sin efectos.",
        answer: "1) Borra el estado y el efecto, y escribe `const nombreCompleto = nombre + \" \" + apellido`. 2) En el manejador donde cambias `valor`, haz las dos cosas juntas: `setValor(nuevo); onCambio(nuevo);`. Así el padre se entera en el mismo evento y hay un solo render.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya usaste `useState` y `useEffect`. Los dos son hooks, y los hooks tienen reglas propias. En la próxima lección vas a ver por qué existen esas reglas y cómo crear tus propios hooks para no repetir lógica.",
      },
    ],
    keyTakeaways: [
      "Si no hay un sistema externo de por medio, probablemente no necesitas un efecto.",
      "Los datos derivados se calculan en el render y las respuestas a acciones van en manejadores.",
      "Para reiniciar un componente al cambiar una prop, usa `key`.",
      "Si pides datos en un efecto, cancela el pedido viejo en la limpieza para evitar carreras.",
    ],
  },
  {
    slug: "react-hooks-personalizados",
    title: "Reglas de los hooks y tus propios hooks",
    summary: "Entiende por qué los hooks se llaman siempre en el mismo orden y extrae lógica repetida a hooks personalizados con una interfaz pequeña.",
    skillId: "react",
    level: "intermedio",
    minutes: 8,
    module: "Cómo piensa React",
    objective: "explicar las reglas de los hooks y extraer lógica repetida a un hook personalizado.",
    blocks: [
      {
        type: "p",
        text: "Tres componentes de tu app muestran un cartel cuando el usuario pierde la conexión: la barra superior, el formulario de pago y el chat. Los tres tienen las mismas doce líneas con `useState` y `useEffect` para escuchar los eventos `online` y `offline`. Si hay un error en esas líneas, está tres veces.",
      },
      {
        type: "term",
        term: "Hook personalizado",
        definition: "una función tuya cuyo nombre empieza con `use` y que llama a otros hooks. Sirve para reutilizar lógica con estado entre componentes.",
      },
      { type: "h2", text: "Extraer la lógica a un hook" },
      {
        type: "code",
        lang: "tsx",
        code: `import { useEffect, useState } from "react";
export function useEnLinea(): boolean {
  const [enLinea, setEnLinea] = useState(() => navigator.onLine);
  useEffect(() => {
    const alConectar = () => setEnLinea(true);
    const alDesconectar = () => setEnLinea(false);
    window.addEventListener("online", alConectar);
    window.addEventListener("offline", alDesconectar);
    return () => {
      window.removeEventListener("online", alConectar);
      window.removeEventListener("offline", alDesconectar);
    };
  }, []);
  return enLinea;
}`,
      },
      {
        type: "p",
        text: "Ahora cada componente escribe una línea: `const enLinea = useEnLinea();`. La función que se pasa a `useState` calcula el valor inicial una sola vez, en el primer render. El efecto escucha los eventos de la ventana y los deja de escuchar en la limpieza.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Para suscribirte a fuentes externas como esta, React ofrece además `useSyncExternalStore`, pensado para evitar que distintas partes de la pantalla muestren valores distintos de la misma fuente. Cuando veas ese hook en una librería, es este mismo patrón.",
      },
      {
        type: "check",
        question: "La barra superior y el chat llaman a `useCarrito()`, un hook tuyo con un `useState` adentro. La barra agrega un producto. ¿El chat ve el cambio?",
        options: [
          "Sí, porque los dos usan el mismo hook y React guarda un único estado por cada hook.",
          "No: cada llamada al hook tiene su propio estado; para compartirlo hay que elevarlo o usar Context.",
          "Solo si los dos componentes están en el mismo archivo y importan el hook desde el mismo lugar.",
        ],
        answer: 1,
        explanation: "Un hook comparte la lógica, no los datos. Cada componente que lo llama obtiene su propia copia del estado, como si hubiera escrito ese `useState` él mismo.",
      },
      { type: "h2", text: "Las dos reglas, y por qué existen" },
      {
        type: "list",
        ordered: true,
        items: [
          "Llama a los hooks **siempre en el nivel superior** del componente: nunca dentro de un `if`, un bucle o después de un `return` anticipado.",
          "Llama a los hooks **solo desde componentes u otros hooks**, nunca desde funciones comunes ni manejadores de eventos.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un guardarropa que entrega números por orden de llegada: el primero que llega recibe el 1, el segundo el 2. React hace lo mismo con tus hooks en cada render. Si un día te saltas uno con un `if`, todos los que vienen después reciben el número de otro, y cada `useState` lee el valor equivocado.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `function Panel({ esAdmin }: { esAdmin: boolean }) {
  // ❌ A veces existe y a veces no: corre el orden de los siguientes
  // if (esAdmin) { const [filtro, setFiltro] = useState(""); }

  // ✅ Siempre se llama; la condición va en cómo se usa
  const [filtro, setFiltro] = useState("");
  const [pagina, setPagina] = useState(1);
  const visibles = esAdmin ? filtrar(datos, filtro) : datos;
  // ...
}`,
      },
      {
        type: "check",
        question: "Un componente hace `if (!usuario) return <Login />;` y, debajo, `const [tab, setTab] = useState(\"perfil\");`. A veces se rompe al iniciar sesión. ¿Por qué?",
        options: [
          "Porque `useState` no acepta textos como valor inicial, solo números o booleanos.",
          "Porque el hook está después de un `return` anticipado: en unos renders se llama y en otros no.",
          "Porque `Login` también debería usar `useState` para que los dos componentes queden sincronizados.",
        ],
        answer: 1,
        explanation: "Cuando no hay usuario, el componente sale antes y el hook no se llama; cuando hay, sí. El orden de hooks cambia entre renders. La solución: mover todos los hooks arriba del `return` anticipado.",
      },
      {
        type: "p",
        text: "No tienes que vigilar esto de memoria: activa `eslint-plugin-react-hooks` con su configuración recomendada. Detecta hooks mal ubicados, dependencias olvidadas en los efectos y otros patrones que impiden que React optimice tu código.",
      },
      { type: "h2", text: "Cómo diseñar un buen hook" },
      {
        type: "list",
        items: [
          "Nómbralo por lo que resuelve (`useEnLinea`, `useCarrito`), no por cómo funciona por dentro.",
          "Devuelve algo pequeño: un valor, un par o un objeto con pocas claves.",
          "Si tu función no llama a ningún hook, no le pongas `use`: es una función común.",
          "Deja las reglas de negocio en funciones puras, como un reducer, y que el hook solo las conecte con React. Así puedes testearlas sin renderizar nada.",
        ],
      },
      {
        type: "try",
        prompt: "En un buscador quieres esperar a que el usuario deje de escribir 400 ms antes de buscar. Diseña un hook `useDiferido(valor, ms)`: ¿qué estado tiene, qué hace su efecto y qué devuelve?",
        answer: "Estado: `const [diferido, setDiferido] = useState(valor)`. Efecto con dependencias `[valor, ms]`: `const id = setTimeout(() => setDiferido(valor), ms); return () => clearTimeout(id);`. Devuelve `diferido`. Cada tecla cancela el temporizador anterior, así que el valor solo se actualiza tras una pausa.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El estado hace que la pantalla cambie. A veces necesitas lo contrario: recordar algo sin que la pantalla se vuelva a dibujar, o tocar directamente un elemento del DOM. Para eso están las refs.",
      },
    ],
    keyTakeaways: [
      "Un hook personalizado es una función que empieza con `use` y llama a otros hooks.",
      "Comparte la lógica, no el estado: cada componente que lo usa tiene su propia copia.",
      "React identifica los hooks por su orden: llámalos siempre arriba y nunca dentro de condiciones.",
      "Activa `eslint-plugin-react-hooks` para que te avise de los errores de reglas y dependencias.",
    ],
  },
  {
    slug: "react-refs-y-el-dom",
    title: "Refs: recordar sin renderizar y tocar el DOM",
    summary: "Usa useRef para guardar valores que no se muestran y para acceder a elementos del DOM, pasa ref como prop en React 19 y decide entre ref y estado.",
    skillId: "react",
    level: "intermedio",
    minutes: 8,
    module: "Cómo piensa React",
    objective: "usar una ref para enfocar un input o guardar un valor que no se muestra, y decidir entre ref y estado.",
    blocks: [
      {
        type: "p",
        text: "Dos pedidos del diseñador. Uno: un botón «Ir al buscador» que ponga el cursor en el campo de búsqueda. Dos: un cronómetro con botones de empezar y parar. Para parar necesitas el id del intervalo, pero ese número no se muestra en ningún lado. Ninguno de los dos casos es un buen trabajo para el estado.",
      },
      {
        type: "term",
        term: "Ref",
        definition: "una caja que guarda un valor entre renders, en `ref.current`. Puedes cambiarlo cuando quieras y React no vuelve a renderizar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El estado es una pizarra a la vista de todos: si escribes algo, todos se dan vuelta a mirar (React re-renderiza). Una ref es un cajón de tu escritorio: guardas algo, lo sacas cuando lo necesitas y nadie se entera.",
      },
      { type: "h2", text: "Guardar algo que no se muestra" },
      {
        type: "code",
        lang: "tsx",
        code: `import { useRef, useState } from "react";
function Cronometro() {
  const [segundos, setSegundos] = useState(0);
  const intervalo = useRef<number | null>(null);

  function empezar() {
    if (intervalo.current !== null) return; // ya está corriendo
    intervalo.current = window.setInterval(() => setSegundos((s) => s + 1), 1000);
  }
  function parar() {
    if (intervalo.current !== null) window.clearInterval(intervalo.current);
    intervalo.current = null;
  }
  return <p>{segundos} s <button onClick={empezar}>▶</button> <button onClick={parar}>⏸</button></p>;
}`,
      },
      {
        type: "p",
        text: "Los segundos **se muestran**, así que van en el estado. El id del intervalo **no se muestra**: solo se usa para pararlo, así que va en una ref. `useRef(null)` crea la caja una vez y la conserva entre renders. Leer y escribir `intervalo.current` no provoca ningún render.",
      },
      {
        type: "compare",
        caption: "Estado o ref: depende de si se ve en pantalla",
        columns: ["Estado (useState)", "Ref (useRef)"],
        rows: [
          { label: "Al cambiarlo", values: ["React vuelve a renderizar", "No pasa nada visible"] },
          { label: "Cómo se cambia", values: ["Con su función `set`", "Asignando `ref.current`"] },
          { label: "Úsalo para", values: ["Lo que aparece en la pantalla", "Ids de temporizadores, elementos del DOM, instancias de librerías"] },
        ],
      },
      {
        type: "check",
        question: "Quieres mostrar cuántas veces se hizo clic en un botón y lo guardas en `clics.current += 1`. ¿Qué ve el usuario?",
        options: [
          "El número se actualiza en cada clic, porque `current` avisa a React del cambio.",
          "El número no cambia en pantalla, porque modificar una ref no provoca render.",
          "Un error, porque las refs solo aceptan elementos del DOM, no números.",
        ],
        answer: 1,
        explanation: "La ref sí cuenta los clics, pero React no se entera y no vuelve a dibujar. Si algo se muestra, debe ser estado.",
      },
      { type: "h2", text: "Tocar un elemento del DOM" },
      {
        type: "term",
        term: "Nodo del DOM",
        definition: "un elemento real de la página, como un `input` o un `video`, con métodos propios del navegador: `focus()`, `play()`, `scrollIntoView()`.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `function CampoBusqueda({ ref }: { ref?: React.Ref<HTMLInputElement> }) {
  return <input ref={ref} type="search" placeholder="Buscar productos" />;
}

function Pagina() {
  const buscadorRef = useRef<HTMLInputElement>(null);
  return (
    <>
      <button onClick={() => buscadorRef.current?.focus()}>Ir al buscador</button>
      <CampoBusqueda ref={buscadorRef} />
    </>
  );
}`,
      },
      {
        type: "p",
        text: "Al pasar una ref a la prop `ref` de un elemento, React guarda ahí el nodo real cuando lo muestra, y `null` cuando lo quita. Desde React 19, tus componentes reciben `ref` como una prop más; antes hacía falta envolverlos con `forwardRef`, que vas a ver en código viejo. El `?.` evita un error si el nodo todavía no existe.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No leas ni escribas `ref.current` durante el render, en el cuerpo del componente: el resultado sería impredecible. Úsalo en manejadores de eventos y efectos. Y no uses refs para cambiar estilos o textos a mano: eso lo hace React con props y estado.",
      },
      {
        type: "list",
        items: [
          "**Usos correctos**: enfocar un campo, medir un elemento, desplazar el scroll, reproducir un video, integrar mapas o gráficos de otras librerías.",
          "En listas, la prop `ref` acepta una función que recibe el nodo y, desde React 19, puede devolver una limpieza.",
          "`useImperativeHandle` deja que un componente exponga solo algunas acciones, como `abrir()`; prefiere una prop como `abierto` si alcanza.",
        ],
      },
      {
        type: "check",
        question: "Integras un mapa de una librería externa que se crea con `new Mapa(nodo)` y se destruye con `mapa.destruir()`. ¿Cuál es la combinación correcta?",
        options: [
          "Crear el mapa durante el render y guardarlo en el estado, para que React lo destruya solo al desmontar el componente.",
          "Una ref al `div` contenedor, crear el mapa en un efecto, guardarlo en otra ref y destruirlo al limpiar.",
          "Crearlo en un manejador `onClick` del contenedor y destruirlo con otro clic cuando el usuario termine.",
        ],
        answer: 1,
        explanation: "El mapa es un sistema externo: se crea en un efecto, sobre el nodo que da la ref, y se destruye en la limpieza. La instancia va en una ref porque no se muestra como dato. Crearlo en el render lo haría impuro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste el módulo sobre cómo piensa React. Ahora vienen las herramientas para apps que crecen: estados con muchas reglas, datos que comparten muchos componentes y carga de datos del servidor.",
      },
    ],
    keyTakeaways: [
      "`useRef` guarda un valor que persiste entre renders sin provocarlos.",
      "Si algo se muestra en pantalla, es estado; si no, como un id de temporizador, puede ser una ref.",
      "Pasando una ref a la prop `ref` obtienes el nodo del DOM; en React 19, `ref` es una prop más.",
      "No uses `ref.current` durante el render: hazlo en manejadores y efectos.",
    ],
  },
  {
    slug: "react-usereducer-estado-complejo",
    title: "useReducer: cuando el estado tiene muchas reglas",
    summary: "Concentra las reglas de un estado complejo en un reducer puro, nombra las acciones como eventos y usa tipos que impidan estados imposibles.",
    skillId: "react",
    level: "intermedio",
    minutes: 9,
    module: "Apps que crecen",
    objective: "modelar un estado con varias transiciones en un reducer puro y evitar estados imposibles.",
    blocks: [
      {
        type: "p",
        text: "Tu carrito ya tiene agregar, quitar, cambiar cantidad, aplicar cupón y vaciar. Las reglas están repartidas en cinco manejadores, cada uno con su `setItems`. Un día aparece un bug: al poner cantidad 0, el producto queda en la lista. ¿En cuál de los cinco lugares está el error?",
      },
      {
        type: "term",
        term: "Reducer",
        definition: "una función pura que recibe el estado actual y una acción, y devuelve el estado siguiente: `(estado, accion) => nuevoEstado`.",
      },
      {
        type: "term",
        term: "Acción",
        definition: "un objeto que describe qué pasó, por ejemplo `{ type: \"agregado\", item }`. El reducer decide cómo cambia el estado por esa acción.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la caja de un banco. No metes la mano en la caja fuerte: llenas una boleta («depósito de 500») y el cajero aplica las reglas. Todas las operaciones pasan por la misma ventanilla, así que si algo sale mal, sabes dónde mirar. La boleta es la acción; el cajero, el reducer.",
      },
      { type: "h2", text: "Un reducer de carrito" },
      {
        type: "code",
        lang: "ts",
        code: `type Item = { id: string; nombre: string; precio: number; cantidad: number };
type Accion =
  | { type: "agregado"; item: Omit<Item, "cantidad"> }
  | { type: "cantidad_cambiada"; id: string; cantidad: number };
function carritoReducer(items: Item[], accion: Accion): Item[] {
  switch (accion.type) {
    case "agregado":
      return items.some((i) => i.id === accion.item.id)
        ? items.map((i) => (i.id === accion.item.id ? { ...i, cantidad: i.cantidad + 1 } : i))
        : [...items, { ...accion.item, cantidad: 1 }];
    case "cantidad_cambiada":
      if (accion.cantidad <= 0) return items.filter((i) => i.id !== accion.id);
      return items.map((i) => (i.id === accion.id ? { ...i, cantidad: accion.cantidad } : i));
  }
}`,
      },
      {
        type: "p",
        text: "El tipo `Accion` enumera todas las acciones posibles, y el `switch` define qué hace cada una. Si el producto ya está, `agregado` suma una unidad; si no, lo agrega con cantidad 1. `cantidad_cambiada` con 0 o menos lo quita. Todas las reglas viven en un solo lugar y nada se muta: siempre se devuelve un array nuevo. `Omit<Item, \"cantidad\">` es el tipo `Item` sin el campo `cantidad`.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `function Carrito() {
  const [items, dispatch] = useReducer(carritoReducer, []);
  const total = items.reduce((s, i) => s + i.precio * i.cantidad, 0); // derivado

  return items.map((i) => (
    <input key={i.id} type="number" value={i.cantidad}
      onChange={(e) => dispatch({ type: "cantidad_cambiada", id: i.id, cantidad: Number(e.target.value) })} />
  ));
}`,
      },
      {
        type: "p",
        text: "`useReducer` recibe el reducer y el estado inicial (un carrito vacío) y devuelve dos cosas: el estado actual y `dispatch`, la función para enviar acciones. El componente ya no decide cómo cambia el carrito: solo avisa qué pasó. El total no se guarda: se deriva de los items en cada render.",
      },
      {
        type: "diagram",
        caption: "Los componentes solo cuentan qué pasó. El reducer decide cómo cambia el estado.",
        layout: "flow",
        nodes: [
          { label: "El usuario cambia la cantidad" },
          { label: "dispatch(acción)", sub: "cantidad_cambiada" },
          { label: "reducer(estado, acción)", sub: "aplica las reglas", highlight: true },
          { label: "Estado nuevo", sub: "React re-renderiza" },
        ],
      },
      {
        type: "check",
        question: "Un compañero escribe en el reducer: `case \"agregado\": items.push({ ...accion.item, cantidad: 1 }); return items;`. ¿Qué problema tiene?",
        options: [
          "Ninguno: el reducer puede modificar el estado porque es suyo, y devolverlo avisa a React del cambio.",
          "Muta el array recibido y devuelve el mismo, así que React puede no re-renderizar y se pierde la pureza.",
          "`push` no funciona dentro de un `case` de un `switch`; hay que sacar esa lógica a una función auxiliar aparte.",
        ],
        answer: 1,
        explanation: "Un reducer es una función pura: no modifica lo que recibe. Al devolver el mismo array, React no ve cambio. Además, en desarrollo React puede llamar al reducer dos veces, y con `push` agregarías el producto dos veces.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Nombra las acciones como cosas que pasaron (`cantidad_cambiada`, `pago_rechazado`), no como órdenes (`setCantidad`). Así los componentes solo informan, y el reducer decide las consecuencias.",
      },
      { type: "h2", text: "Haz imposibles los estados imposibles" },
      {
        type: "p",
        text: "Imagina tres estados booleanos para un pedido al servidor: `cargando`, `error` y `exito`. Permiten combinaciones absurdas, como cargando y con error a la vez. Un tipo que enumera solo los casos válidos hace que esos errores no se puedan ni escribir:",
      },
      {
        type: "code",
        lang: "ts",
        code: `type Pedido =
  | { estado: "inactivo" }
  | { estado: "cargando" }
  | { estado: "exito"; datos: Producto[] }
  | { estado: "error"; mensaje: string };`,
      },
      {
        type: "term",
        term: "Unión discriminada",
        definition: "un tipo de TypeScript formado por varias opciones que se distinguen por un campo común, como `estado`. Solo existen los datos de la opción actual.",
      },
      {
        type: "check",
        question: "Con el tipo `Pedido` de arriba, ¿cuál de estos valores TypeScript no te deja escribir?",
        options: [
          "`{ estado: \"cargando\" }`",
          "`{ estado: \"error\", mensaje: \"Sin conexión\" }`",
          "`{ estado: \"cargando\", datos: productos }`",
        ],
        answer: 2,
        explanation: "En la opción `cargando` no existe `datos`, así que TypeScript marca el error. Mientras cargas, simplemente no puede haber datos: el tipo refleja la realidad.",
      },
      {
        type: "try",
        prompt: "Agrega al reducer una acción `vaciado`. ¿Cómo es su tipo y qué devuelve el `case`?",
        answer: "Tipo: suma `| { type: \"vaciado\" }` a `Accion`. En el `switch`: `case \"vaciado\": return [];`. No hace falta más: los componentes llaman a `dispatch({ type: \"vaciado\" })` y el reducer decide qué significa.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El reducer ordena las reglas, pero el estado sigue viviendo en un componente. ¿Y si veinte componentes en distintos niveles necesitan el carrito o el usuario logueado? Pasarlo por props a todos es agotador. Para eso existe Context.",
      },
    ],
    keyTakeaways: [
      "Un reducer concentra todas las reglas de un estado en una función pura `(estado, accion) => nuevo`.",
      "Los componentes llaman a `dispatch` con acciones que describen qué pasó.",
      "El reducer nunca muta lo que recibe: devuelve siempre un estado nuevo.",
      "Una unión discriminada impide representar combinaciones de estado que no tienen sentido.",
    ],
    practice: ["react-reducer-carrito-inmutable", "react-hook-historial-deshacer-rehacer"],
  },
];

export default lessons;
