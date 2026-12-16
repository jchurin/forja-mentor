import type { Track } from "../types";

const track: Track = {
  slug: "react",
  title: "React 19 de cero a producción",
  description:
    "Construye interfaces con React 19 pensando en componentes, estado y datos: desde JSX y formularios hasta Server Components, testing, accesibilidad y seguridad.",
  kind: "tecnologia",
  icon: "⚛️",
  skillIds: ["react"],
  lessons: [
    {
      slug: "react-componentes-props-y-jsx",
      title: "Componentes, props y JSX",
      summary:
        "Aprende a pensar en componentes: qué es JSX, cómo pasar datos con props, renderizar listas con key y mantener tus componentes puros.",
      skillId: "react",
      level: "principiante",
      minutes: 12,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "React propone una idea sencilla y poderosa: la interfaz es una función de los datos. En lugar de manipular el DOM paso a paso, describes qué debería verse para un estado dado, y React se encarga de actualizar la pantalla cuando ese estado cambia. La unidad básica de esa descripción es el **componente**.",
        },
        { type: "h2", text: "Qué es un componente" },
        {
          type: "p",
          text: "Un componente es una función de JavaScript que devuelve una descripción de interfaz. Su nombre empieza por mayúscula, para que React lo distinga de las etiquetas HTML, y se puede reutilizar tantas veces como quieras. Las aplicaciones se construyen anidando componentes pequeños dentro de otros más grandes, como piezas de un árbol.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `type TarjetaProps = {
  titulo: string;
  precio: number;
  destacado?: boolean;
};

function TarjetaProducto({ titulo, precio, destacado = false }: TarjetaProps) {
  return (
    <article className={destacado ? "tarjeta tarjeta--destacada" : "tarjeta"}>
      <h3>{titulo}</h3>
      <p>{precio.toFixed(2)} €</p>
      {destacado && <span>Oferta</span>}
    </article>
  );
}

export function Catalogo() {
  return (
    <section>
      <TarjetaProducto titulo="Teclado" precio={49.9} destacado />
      <TarjetaProducto titulo="Ratón" precio={19.5} />
    </section>
  );
}`,
          caption: "Un componente recibe props y devuelve JSX.",
        },
        { type: "h2", text: "JSX: HTML que es JavaScript" },
        {
          type: "p",
          text: "JSX parece HTML, pero se transforma en llamadas a funciones de JavaScript. Eso explica sus reglas particulares:",
        },
        {
          type: "list",
          items: [
            "Las llaves `{}` insertan cualquier expresión de JavaScript: variables, llamadas o ternarios.",
            "Los atributos usan camelCase: `className` en lugar de `class` y `onClick` en lugar de `onclick`.",
            "Un componente devuelve un único elemento raíz; si no quieres un contenedor extra, usa un fragmento `<>...</>`.",
            "Todas las etiquetas deben cerrarse, incluidas las vacías como `<img />`.",
            "No admite sentencias como `if` o `for` dentro del JSX; usa ternarios, `&&` o calcula antes del `return`.",
          ],
        },
        { type: "h2", text: "Props: datos de padre a hijo" },
        {
          type: "p",
          text: "Las **props** son los argumentos de un componente. Fluyen en una sola dirección, de padres a hijos, y el hijo nunca debe modificarlas. Si necesitas que un hijo comunique algo hacia arriba, el padre le pasa una función como prop y el hijo la llama. Este flujo unidireccional hace que sea fácil seguir de dónde viene cada dato.",
        },
        {
          type: "p",
          text: "Hay una prop especial, `children`, que contiene lo que escribes entre la etiqueta de apertura y la de cierre. Permite crear contenedores genéricos como un `Modal` o un `Card` sin saber qué irá dentro.",
        },
        { type: "h2", text: "Listas y la prop key" },
        {
          type: "p",
          text: "Para renderizar una colección, transforma el array en elementos con `map`. Cada elemento necesita una prop `key` estable y única entre sus hermanos. React la usa para saber qué elemento es cuál entre renders y así conservar su estado y evitar trabajo innecesario.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `function ListaTareas({ tareas }: { tareas: { id: string; texto: string }[] }) {
  if (tareas.length === 0) return <p>No hay tareas pendientes.</p>;

  return (
    <ul>
      {tareas.map((tarea) => (
        <li key={tarea.id}>{tarea.texto}</li>
      ))}
    </ul>
  );
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita usar el índice del array como `key` si la lista puede reordenarse, filtrarse o recibir elementos en medio. React asociará el estado al elemento equivocado. Usa un identificador que venga de los datos.",
        },
        { type: "h2", text: "Componentes puros" },
        {
          type: "p",
          text: "React espera que tus componentes sean **puros** durante el render: con las mismas props y el mismo estado, deben devolver el mismo resultado y no modificar nada externo. Nada de cambiar variables globales, lanzar peticiones o tocar el DOM directamente mientras se calcula el JSX. Esa disciplina permite a React renderizar varias veces, pausar trabajo o reordenarlo sin romper tu aplicación. En desarrollo, el modo estricto ejecuta los componentes dos veces precisamente para ayudarte a detectar impurezas.",
        },
        {
          type: "p",
          text: "Un buen ejercicio para empezar es tomar una página que conozcas y dibujar cajas alrededor de cada parte reutilizable. Cada caja es un candidato a componente, y la jerarquía que dibujes será tu árbol de componentes.",
        },
        { type: "h2", text: "Cómo empezar un proyecto en 2026" },
        {
          type: "p",
          text: "Para una aplicación nueva, la documentación oficial recomienda partir de un framework como Next.js o React Router en modo framework, que resuelven enrutado, carga de datos y renderizado en servidor. Si solo necesitas una SPA o estás aprendiendo, `npm create vite@latest` con la plantilla `react-ts` te da un entorno mínimo con TypeScript y recarga instantánea. En ambos casos, activa el modo estricto (`StrictMode`) y el linter de hooks desde el primer día: detectan errores de pureza mucho antes de que lleguen a producción.",
        },
      ],
      keyTakeaways: [
        "Un componente es una función pura que recibe props y devuelve JSX.",
        "JSX es JavaScript: usa llaves para expresiones y camelCase para atributos.",
        "Las props fluyen de padre a hijo y no se modifican; los hijos se comunican con callbacks.",
        "Cada elemento de una lista necesita una `key` estable, idealmente un id de los datos.",
      ],
    },
    {
      slug: "react-estado-y-eventos",
      title: "Estado y eventos en React",
      summary:
        "Maneja interacción con useState y eventos, entiende por qué el estado es inmutable, cómo se agrupan las actualizaciones y dónde colocar el estado.",
      skillId: "react",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Las props permiten mostrar datos, pero una interfaz necesita recordar cosas: qué pestaña está abierta, qué ha escrito el usuario o cuántos productos hay en el carrito. Para eso existe el **estado**, la memoria de un componente que, al cambiar, provoca un nuevo render.",
        },
        { type: "h2", text: "useState" },
        {
          type: "p",
          text: "El hook `useState` devuelve un par: el valor actual y una función para actualizarlo. Cuando llamas a esa función, React guarda el nuevo valor y vuelve a ejecutar el componente para producir la interfaz actualizada.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { useState } from "react";

export function Contador() {
  const [cuenta, setCuenta] = useState(0);

  function sumarTres() {
    // Forma de actualización: cada llamada recibe el valor más reciente
    setCuenta((c) => c + 1);
    setCuenta((c) => c + 1);
    setCuenta((c) => c + 1);
  }

  return (
    <div>
      <p>Cuenta: {cuenta}</p>
      <button onClick={() => setCuenta(cuenta + 1)}>+1</button>
      <button onClick={sumarTres}>+3</button>
    </div>
  );
}`,
        },
        {
          type: "p",
          text: "Un detalle clave: dentro de un render, `cuenta` es una constante. Llamar a `setCuenta` no cambia la variable al instante, sino que programa un render nuevo. Por eso tres llamadas a `setCuenta(cuenta + 1)` seguidas solo sumarían uno. Cuando el valor nuevo depende del anterior, usa la forma con función, como en `sumarTres`.",
        },
        { type: "h2", text: "Eventos" },
        {
          type: "p",
          text: "Los manejadores de eventos se pasan como props, como `onClick`, `onChange` o `onSubmit`. Pasa la función, no el resultado de llamarla: `onClick={guardar}` es correcto, mientras que `onClick={guardar()}` la ejecutaría durante el render. Los manejadores son el lugar natural para los efectos secundarios provocados por el usuario, como enviar un formulario o llamar a una API.",
        },
        { type: "h2", text: "El estado es inmutable" },
        {
          type: "p",
          text: "React detecta cambios comparando referencias. Si modificas un objeto o un array del estado directamente, la referencia sigue siendo la misma y React puede no enterarse. Trata el estado como de solo lectura y crea siempre copias nuevas.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `type Item = { id: string; texto: string; hecho: boolean };

const [items, setItems] = useState<Item[]>([]);

// Añadir
setItems((prev) => [...prev, { id: crypto.randomUUID(), texto, hecho: false }]);

// Actualizar uno
setItems((prev) =>
  prev.map((it) => (it.id === id ? { ...it, hecho: !it.hecho } : it))
);

// Eliminar
setItems((prev) => prev.filter((it) => it.id !== id));`,
          caption: "Operaciones inmutables habituales sobre una lista en el estado.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Métodos como `push`, `sort` o `splice` mutan el array original. Sobre el estado usa sus versiones sin mutación: spread, `map`, `filter`, `toSorted()` o `toSpliced()`.",
        },
        { type: "h2", text: "Agrupación de actualizaciones" },
        {
          type: "p",
          text: "React agrupa (batching) todas las actualizaciones de estado que ocurren en el mismo evento y hace un único render al final. Esto ocurre también dentro de promesas y temporizadores. Es una optimización automática que te permite actualizar varios estados seguidos sin preocuparte por renders intermedios.",
        },
        { type: "h2", text: "Dónde vive el estado" },
        {
          type: "list",
          items: [
            "Mantén el estado tan cerca como puedas del componente que lo usa.",
            "Si dos componentes hermanos necesitan el mismo dato, **eleva el estado** al padre común y pásalo por props.",
            "No dupliques: si un valor se puede calcular a partir de props o de otro estado, calcúlalo durante el render en lugar de guardarlo.",
            "Para estados con muchas transiciones relacionadas, considera `useReducer`, que centraliza la lógica en una función pura.",
          ],
        },
        {
          type: "p",
          text: "En los formularios, un input **controlado** recibe su `value` del estado y lo actualiza en `onChange`, lo que te da control total para validar o transformar. Para formularios sencillos que se envían al servidor, React 19 ofrece Actions y el hook `useActionState`, que gestionan el estado pendiente y el resultado del envío sin tanto código manual.",
        },
        {
          type: "p",
          text: "Si al diseñar un componente dudas qué guardar en el estado, pregúntate: ¿cambia con el tiempo?, ¿llega por props?, ¿puedo calcularlo? Solo lo que cambia, no llega de fuera y no se puede derivar merece ser estado.",
        },
        {
          type: "p",
          text: "Una última idea que conviene interiorizar: el estado de cada componente está ligado a su **posición en el árbol**. Si renderizas el mismo componente en el mismo lugar, React conserva su estado entre renders; si cambias el tipo de componente en esa posición o le das una `key` distinta, el estado se descarta y empieza de cero. Por eso dos `<Contador />` hermanos tienen cuentas independientes, y por eso cambiar la `key` es la forma idiomática de reiniciar un formulario.",
        },
      ],
      keyTakeaways: [
        "`useState` guarda la memoria de un componente y cada cambio provoca un render.",
        "Dentro de un render el estado es una constante; usa la forma con función si dependes del valor anterior.",
        "Nunca mutes el estado: crea objetos y arrays nuevos.",
        "Coloca el estado cerca de quien lo usa y elévalo solo cuando haga falta compartirlo.",
        "No guardes en el estado lo que puedes calcular.",
      ],
    },
    {
      slug: "react-formularios-eventos-y-actions",
      title: "Formularios en React 19: inputs controlados, validación y Actions",
      summary:
        "Domina los formularios en React 19: inputs controlados y no controlados, validación accesible y Actions con useActionState y useFormStatus.",
      skillId: "react",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Casi toda aplicación real termina en un formulario: registro, búsqueda, checkout, ajustes. React 19 cambió bastante la forma recomendada de escribirlos, porque ahora `<form>` acepta una función en su prop `action` y hay hooks pensados para el estado de envío. Antes de llegar ahí conviene dominar la base: eventos, inputs controlados y no controlados, y validación.",
        },
        { type: "h2", text: "Eventos sintéticos" },
        {
          type: "p",
          text: "Los manejadores reciben un **evento sintético**: un envoltorio de React sobre el evento nativo con la misma interfaz en todos los navegadores (`target`, `currentTarget`, `preventDefault()`, `stopPropagation()`). React registra los listeners en la raíz de la aplicación y los despacha él mismo, por eso puedes poner `onClick` en mil filas sin coste extra. En `onChange`, a diferencia del DOM, el evento se dispara con cada tecla, no al perder el foco.",
        },
        { type: "h2", text: "Controlados vs no controlados" },
        {
          type: "p",
          text: "Un input **controlado** recibe `value` desde el estado y lo actualiza en `onChange`: React es la fuente de verdad, lo que te permite formatear, validar en vivo o deshabilitar el botón de envío. Un input **no controlado** deja el valor en el DOM; lo inicializas con `defaultValue` y lo lees al enviar, con `FormData` o con un ref. Ambos son válidos: elige controlado cuando la interfaz reacciona a lo que se escribe y no controlado cuando solo te importa el valor final.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { useState } from "react";

type Errores = Partial<Record<"email" | "clave", string>>;

function validar(email: string, clave: string): Errores {
  const e: Errores = {};
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) e.email = "Introduce un email válido";
  if (clave.length < 12) e.clave = "Mínimo 12 caracteres";
  return e;
}

export function Registro({ onRegistrar }: { onRegistrar: (email: string, clave: string) => void }) {
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const [tocado, setTocado] = useState(false);
  const errores = validar(email, clave); // derivado: no va en el estado

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTocado(true);
    if (Object.keys(errores).length === 0) onRegistrar(email, clave);
  }

  return (
    <form onSubmit={enviar} noValidate>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-invalid={tocado && !!errores.email}
        aria-describedby="email-error"
      />
      {tocado && errores.email && <p id="email-error" role="alert">{errores.email}</p>}

      <label htmlFor="clave">Contraseña</label>
      <input id="clave" type="password" value={clave} onChange={(e) => setClave(e.target.value)} />
      {tocado && errores.clave && <p role="alert">{errores.clave}</p>}

      <button type="submit">Crear cuenta</button>
    </form>
  );
}`,
          caption: "Inputs controlados con validación derivada del estado y mensajes accesibles.",
        },
        {
          type: "p",
          text: "Fíjate en que los errores no se guardan en el estado: se **derivan** de los valores en cada render. Solo guardamos `tocado` para no gritarle al usuario antes de que intente enviar. Cada `label` está asociado a su input con `htmlFor`, y el error se enlaza con `aria-describedby` para que un lector de pantalla lo anuncie.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un input no debe pasar de no controlado a controlado. Si `value` empieza como `undefined` y luego es un string, React te avisará. Inicializa siempre el estado con `\"\"` y no con `undefined` o `null`.",
        },
        { type: "h2", text: "Actions: formularios que llaman a funciones" },
        {
          type: "p",
          text: "En React 19 puedes pasar una función a `<form action={...}>`. React la llama con el `FormData` del formulario, gestiona la transición y, cuando termina con éxito, **reinicia los campos no controlados** automáticamente. Combinada con `useActionState`, obtienes el resultado de la última ejecución y un indicador de pendiente sin escribir estados de carga a mano.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { useActionState } from "react";
import { useFormStatus } from "react-dom";

type Estado = { error?: string; ok?: boolean };

async function suscribir(_prev: Estado, datos: FormData): Promise<Estado> {
  const email = String(datos.get("email") ?? "").trim();
  if (!email.includes("@")) return { error: "Email inválido" };
  const res = await fetch("/api/newsletter", { method: "POST", body: JSON.stringify({ email }) });
  return res.ok ? { ok: true } : { error: "No pudimos suscribirte, inténtalo de nuevo" };
}

function BotonEnviar() {
  const { pending } = useFormStatus(); // lee el estado del <form> padre
  return <button disabled={pending}>{pending ? "Enviando…" : "Suscribirme"}</button>;
}

export function Newsletter() {
  const [estado, accion] = useActionState(suscribir, {});
  return (
    <form action={accion}>
      <input name="email" type="email" required defaultValue="" />
      <BotonEnviar />
      {estado.error && <p role="alert">{estado.error}</p>}
      {estado.ok && <p>¡Listo! Revisa tu correo.</p>}
    </form>
  );
}`,
          caption: "useActionState guarda el último resultado; useFormStatus expone el envío en curso.",
        },
        {
          type: "list",
          items: [
            "`useActionState(fn, inicial)` devuelve `[estado, accionEnvuelta, pendiente]`; la función recibe el estado previo y el `FormData`.",
            "`useFormStatus()` (de `react-dom`) solo funciona en un componente **dentro** del `<form>`, no en el que lo renderiza.",
            "`useOptimistic` permite mostrar el resultado esperado al instante (un comentario nuevo, un like) y revertirlo si la acción falla.",
            "Con Server Functions (`\"use server\"`) la misma acción se ejecuta en el servidor y el formulario funciona incluso antes de que cargue el JavaScript.",
          ],
        },
        { type: "h2", text: "Validar dos veces" },
        {
          type: "p",
          text: "La validación en el cliente es una cortesía para el usuario, no una medida de seguridad: cualquiera puede saltársela con las herramientas del navegador o llamando a tu API directamente. Valida siempre en el servidor con un esquema (por ejemplo con Zod o Valibot) y reutiliza ese mismo esquema en el cliente para mostrar los mismos mensajes. Para formularios grandes, con decenas de campos y reglas dependientes, librerías como React Hook Form o TanStack Form reducen renders y código repetido.",
        },
      ],
      keyTakeaways: [
        "Los inputs controlados hacen de React la fuente de verdad; los no controlados se leen al enviar con `FormData`.",
        "Los errores de validación se derivan de los valores; no los dupliques en el estado.",
        "En React 19, `<form action={fn}>` con `useActionState` y `useFormStatus` gestiona envío, resultado y pendiente.",
        "Asocia `label` e input y anuncia los errores con `role=\"alert\"` o `aria-describedby`.",
        "Valida siempre también en el servidor: la validación del cliente es solo experiencia de usuario.",
      ],
    },
    {
      slug: "react-efectos-cuando-no-usar-useeffect",
      title: "Efectos y sincronización: cuándo NO usar useEffect",
      summary:
        "Aprende para qué sirve realmente useEffect, cómo escribir la limpieza y qué casos comunes se resuelven mejor sin ningún efecto.",
      skillId: "react",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "`useEffect` es probablemente el hook peor usado de React. Muchas bases de código lo emplean como un comodín para todo lo que ocurra después de renderizar, y el resultado son renders encadenados, datos desincronizados y errores difíciles de reproducir. La clave es entender su propósito real: **sincronizar** un componente con un sistema externo.",
        },
        { type: "h2", text: "Para qué sirve un efecto" },
        {
          type: "p",
          text: "Un sistema externo es cualquier cosa que React no controla: una conexión WebSocket, una suscripción a eventos del navegador, un widget de una librería que no es de React, un temporizador o el título del documento. El efecto describe cómo conectarse a ese sistema según las props y el estado actuales, y cómo desconectarse.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { useEffect, useState } from "react";

function useAnchoVentana() {
  const [ancho, setAncho] = useState(() => window.innerWidth);

  useEffect(() => {
    const alCambiar = () => setAncho(window.innerWidth);
    window.addEventListener("resize", alCambiar);
    return () => window.removeEventListener("resize", alCambiar); // limpieza
  }, []);

  return ancho;
}

function Chat({ salaId }: { salaId: string }) {
  useEffect(() => {
    const conexion = conectarSala(salaId);
    return () => conexion.cerrar();
  }, [salaId]); // se reconecta cuando cambia la sala
  return null;
}`,
          caption: "Un efecto conecta con algo externo y devuelve cómo desconectarse.",
        },
        {
          type: "p",
          text: "El array de dependencias no es una herramienta para controlar cuándo se ejecuta el efecto a tu gusto: debe incluir todos los valores reactivos que el efecto usa. El linter de React te avisa cuando falta alguno. Si una dependencia provoca ejecuciones de más, la solución es reestructurar el código, no mentir en el array.",
        },
        {
          type: "callout",
          tone: "info",
          text: "En desarrollo, con el modo estricto, React monta, desmonta y vuelve a montar cada componente una vez. Si tu efecto falla con eso, le falta una limpieza correcta. En producción solo se ejecuta una vez.",
        },
        { type: "h2", text: "Casos donde NO necesitas un efecto" },
        {
          type: "p",
          text: "Si no hay un sistema externo de por medio, probablemente no necesitas un efecto. Estos son los casos más frecuentes y su alternativa:",
        },
        {
          type: "list",
          items: [
            "**Datos derivados**: si `nombreCompleto` sale de `nombre` y `apellido`, calcúlalo en el render. Guardarlo en estado y sincronizarlo con un efecto produce un render extra y datos momentáneamente incorrectos.",
            "**Cálculos costosos**: memoriza con `useMemo` en vez de guardar el resultado en estado desde un efecto.",
            "**Respuesta a acciones del usuario**: enviar un formulario o mostrar una notificación tras un clic va en el manejador del evento, no en un efecto que observa un estado.",
            "**Reiniciar estado al cambiar una prop**: pasa una `key` distinta al componente, por ejemplo `key={usuarioId}`, y React creará una instancia nueva.",
            "**Notificar al padre**: llama al callback del padre en el mismo manejador donde cambias tu estado.",
            "**Cadenas de efectos** que actualizan estado para disparar otro efecto: suelen colapsar en un único cálculo o manejador.",
          ],
        },
        {
          type: "code",
          lang: "tsx",
          code: `// Evita esto
const [filtrados, setFiltrados] = useState<Producto[]>([]);
useEffect(() => {
  setFiltrados(productos.filter((p) => p.categoria === categoria));
}, [productos, categoria]);

// Mejor: derivado durante el render
const filtrados = productos.filter((p) => p.categoria === categoria);`,
        },
        { type: "h2", text: "¿Y para pedir datos?" },
        {
          type: "p",
          text: "Pedir datos en un efecto funciona, pero obliga a resolver a mano condiciones de carrera, caché, estados de carga y reintentos. En aplicaciones reales es mejor delegar: los frameworks como Next.js permiten cargar datos en Server Components, y en el cliente librerías como TanStack Query resuelven caché, deduplicación e invalidación. React 19 también ofrece `use()` para leer una promesa dentro de un límite de `Suspense`.",
        },
        {
          type: "p",
          text: "Si aun así haces fetch en un efecto, añade siempre una forma de ignorar respuestas obsoletas, por ejemplo con un `AbortController` cuya señal pasas a `fetch` y que abortas en la limpieza. Si no lo haces, una respuesta lenta de una petición antigua puede sobrescribir los datos de la más reciente.",
        },
        { type: "h2", text: "Una pregunta para decidir" },
        {
          type: "p",
          text: "Antes de escribir `useEffect`, pregúntate: ¿este código se ejecuta porque el componente **se muestra** o porque el usuario **hizo algo**? Si es por una acción, va en un manejador. Si es porque el componente está en pantalla y debe estar sincronizado con algo de fuera, es un efecto. Y si solo estás calculando un valor, no es ninguna de las dos cosas: es render.",
        },
      ],
      keyTakeaways: [
        "`useEffect` sirve para sincronizar con sistemas externos a React.",
        "Devuelve siempre una función de limpieza cuando te conectas o suscribes a algo.",
        "Declara todas las dependencias reales; no uses el array para controlar la ejecución.",
        "Los datos derivados se calculan en el render y las acciones del usuario van en manejadores.",
        "Para pedir datos, prefiere el framework o una librería de data fetching.",
      ],
    },
    {
      slug: "react-reglas-de-hooks-y-hooks-personalizados",
      title: "Reglas de los hooks y hooks personalizados",
      summary:
        "Entiende por qué existen las reglas de los hooks, cómo funcionan por dentro y cómo extraer lógica reutilizable en hooks personalizados bien diseñados.",
      skillId: "react",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Los hooks son funciones que empiezan por `use` y que permiten a un componente engancharse a capacidades de React: estado, efectos, contexto, refs, transiciones. Parecen funciones normales, pero vienen con dos reglas estrictas. Entender **por qué** existen esas reglas te ahorra horas de depuración y es la base para escribir tus propios hooks.",
        },
        { type: "h2", text: "Las dos reglas" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Llama a los hooks solo en el nivel superior** del componente o de otro hook: nunca dentro de condicionales, bucles, funciones anidadas, `try/catch` ni después de un `return` anticipado.",
            "**Llama a los hooks solo desde funciones de React**: componentes o hooks personalizados, no desde funciones utilitarias ni manejadores de eventos.",
          ],
        },
        {
          type: "p",
          text: "La razón es de implementación. React no sabe el nombre de tus estados; guarda los hooks de cada componente en una lista ordenada y los identifica por **posición**. En el primer render, el primer `useState` ocupa la casilla 0, el segundo la 1, y así. En los renders siguientes React recorre la lista en el mismo orden. Si un `useState` dentro de un `if` se salta una vez, todos los posteriores se desplazan y cada uno lee el estado de otro.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `// ❌ El orden de los hooks cambia según isAdmin
function Panel({ isAdmin }: { isAdmin: boolean }) {
  if (isAdmin) {
    const [filtro, setFiltro] = useState(""); // casilla 0... a veces
  }
  const [pagina, setPagina] = useState(1); // casilla 0 o 1 según el render
  // ...
}

// ✅ Siempre el mismo orden; la condición va dentro del uso
function Panel({ isAdmin }: { isAdmin: boolean }) {
  const [filtro, setFiltro] = useState("");
  const [pagina, setPagina] = useState(1);
  const visibles = isAdmin ? aplicarFiltro(datos, filtro) : datos;
  // ...
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "`use()`, introducido en React 19, es la excepción: puede llamarse dentro de condicionales y bucles porque no guarda estado por posición. Aun así, solo puede usarse en componentes o hooks.",
        },
        {
          type: "p",
          text: "No memorices excepciones: activa `eslint-plugin-react-hooks` con su configuración recomendada. Además de `rules-of-hooks` y `exhaustive-deps`, las versiones recientes incluyen reglas derivadas de React Compiler que detectan mutaciones durante el render, lecturas de refs en el render y otros patrones que impiden optimizar.",
        },
        { type: "h2", text: "Hooks personalizados: compartir lógica, no estado" },
        {
          type: "p",
          text: "Un hook personalizado es una función que empieza por `use` y llama a otros hooks. Sirve para extraer **lógica con estado** que se repite: suscribirse al tamaño de la ventana, sincronizar con `localStorage`, gestionar un temporizador. Cada componente que llama al hook obtiene **su propio estado**; el hook comparte el comportamiento, no los datos. Si necesitas que dos componentes vean el mismo valor, eso es trabajo de elevar el estado, de un contexto o de una store externa.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { useEffect, useState } from "react";

export function useDebounce<T>(valor: T, ms = 300): T {
  const [diferido, setDiferido] = useState(valor);

  useEffect(() => {
    const id = setTimeout(() => setDiferido(valor), ms);
    return () => clearTimeout(id); // cada nuevo valor cancela el anterior
  }, [valor, ms]);

  return diferido;
}

export function useOnline(): boolean {
  const [online, setOnline] = useState(() => navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}

// Uso
function Buscador() {
  const [q, setQ] = useState("");
  const qDiferida = useDebounce(q, 400);
  const online = useOnline();
  const resultados = useBusqueda(qDiferida); // otro hook, p.ej. sobre TanStack Query
  // ...
}`,
          caption: "Dos hooks personalizados pequeños y con un único propósito.",
        },
        {
          type: "p",
          text: "Para suscripciones a fuentes externas como `navigator.onLine`, React ofrece además `useSyncExternalStore`, que evita inconsistencias visuales (tearing) con el renderizado concurrente y funciona bien con SSR gracias a su tercer argumento `getServerSnapshot`. `useOnline` podría reescribirse con él en cuatro líneas.",
        },
        { type: "h2", text: "useEffectEvent: leer lo último sin reconectar" },
        {
          type: "p",
          text: "Un problema clásico: un efecto de chat se reconecta cuando cambia `salaId`, pero también lee `tema` para mostrar una notificación, y añadir `tema` a las dependencias provoca reconexiones innecesarias. `useEffectEvent`, estable desde React 19.2, extrae esa parte a un **evento de efecto** que siempre ve las props y el estado más recientes sin ser una dependencia reactiva. Úsalo solo para lógica disparada desde efectos, nunca como atajo para silenciar el linter.",
        },
        { type: "h2", text: "Cómo diseñar un buen hook" },
        {
          type: "list",
          items: [
            "Nómbralo por su propósito concreto (`useCarrito`, `useAnchoVentana`), no por su mecánica (`useMountEffect`).",
            "Devuelve una interfaz pequeña y estable: un valor, una tupla o un objeto con pocas claves.",
            "Si no llama a ningún hook, no es un hook: escríbelo como función normal sin el prefijo `use`.",
            "Mantén la lógica de negocio en funciones puras (un reducer, un validador) y deja al hook solo la conexión con React; así puedes testearla sin renderizar nada.",
          ],
        },
      ],
      keyTakeaways: [
        "React identifica cada hook por su posición, por eso deben llamarse siempre en el mismo orden.",
        "Activa `eslint-plugin-react-hooks`: detecta violaciones de las reglas y dependencias olvidadas.",
        "Un hook personalizado comparte lógica con estado; cada llamada tiene su propio estado.",
        "Usa `useSyncExternalStore` para suscribirte a fuentes externas y `useEffectEvent` para leer valores recientes en efectos.",
        "Extrae la lógica de negocio a funciones puras y testéala sin React.",
      ],
    },
    {
      slug: "react-usereducer-y-arquitectura-de-estado",
      title: "useReducer y arquitectura de estado",
      summary:
        "Modela estado complejo con useReducer, evita estados imposibles y decide entre estado local, elevado, contexto, store externa o caché del servidor.",
      skillId: "react",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Cuando un componente acumula cinco o seis `useState` que cambian juntos, aparecen los bugs de coordinación: olvidas poner `cargando` a `false` en una rama, o `error` y `datos` conviven a la vez. `useReducer` concentra todas las transiciones en una función pura, y pensar en la **forma del estado** antes de escribir código evita la mayoría de esos problemas.",
        },
        { type: "h2", text: "Un reducer es una función pura" },
        {
          type: "p",
          text: "Un reducer recibe el estado actual y una acción que describe **qué pasó** (no qué hacer), y devuelve el estado siguiente sin mutar el anterior. Como es una función pura, puedes testearlo sin React, reproducir bugs a partir de una secuencia de acciones y leer en un solo sitio todas las formas en que el estado puede cambiar.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `type Item = { id: string; nombre: string; precio: number; cantidad: number };
type Estado = { items: Item[]; cupon: string | null };
type Accion =
  | { type: "agregado"; item: Omit<Item, "cantidad"> }
  | { type: "cantidad_cambiada"; id: string; cantidad: number }
  | { type: "eliminado"; id: string }
  | { type: "cupon_aplicado"; codigo: string };

function carritoReducer(estado: Estado, accion: Accion): Estado {
  switch (accion.type) {
    case "agregado": {
      const existe = estado.items.find((i) => i.id === accion.item.id);
      const items = existe
        ? estado.items.map((i) => (i.id === accion.item.id ? { ...i, cantidad: i.cantidad + 1 } : i))
        : [...estado.items, { ...accion.item, cantidad: 1 }];
      return { ...estado, items };
    }
    case "cantidad_cambiada":
      return {
        ...estado,
        items: accion.cantidad <= 0
          ? estado.items.filter((i) => i.id !== accion.id)
          : estado.items.map((i) => (i.id === accion.id ? { ...i, cantidad: accion.cantidad } : i)),
      };
    case "eliminado":
      return { ...estado, items: estado.items.filter((i) => i.id !== accion.id) };
    case "cupon_aplicado":
      return { ...estado, cupon: accion.codigo.trim().toUpperCase() };
    default: {
      const nunca: never = accion; // TypeScript avisa si falta un caso
      return estado;
    }
  }
}

function Carrito() {
  const [estado, dispatch] = useReducer(carritoReducer, { items: [], cupon: null });
  const total = estado.items.reduce((s, i) => s + i.precio * i.cantidad, 0); // derivado
  // dispatch({ type: "agregado", item: { id: "p1", nombre: "Taza", precio: 8 } })
}`,
          caption: "Acciones nombradas en pasado, transiciones inmutables y total derivado.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Nombra las acciones como eventos (`cantidad_cambiada`, `pago_rechazado`) en lugar de setters (`setCantidad`). Así el reducer decide las consecuencias y los componentes solo cuentan lo que ocurrió.",
        },
        { type: "h2", text: "Haz imposibles los estados imposibles" },
        {
          type: "p",
          text: "Tres booleanos `cargando`, `error` y `exito` permiten ocho combinaciones, y solo cuatro tienen sentido. Una **unión discriminada** deja representar únicamente las válidas, y TypeScript te obliga a tratar cada caso:",
        },
        {
          type: "code",
          lang: "ts",
          code: `type Peticion<T> =
  | { estado: "inactiva" }
  | { estado: "cargando" }
  | { estado: "exito"; datos: T }
  | { estado: "error"; mensaje: string };`,
        },
        {
          type: "p",
          text: "Aplica también los principios de estructura que ya conoces: no dupliques datos (guarda `seleccionadoId`, no una copia del objeto seleccionado, que quedaría desactualizada), no guardes lo derivable y **normaliza** colecciones grandes en un mapa por id cuando hagas muchas búsquedas o actualizaciones puntuales.",
        },
        { type: "h2", text: "¿Dónde vive cada tipo de estado?" },
        {
          type: "list",
          items: [
            "**Estado de UI local** (un menú abierto, el texto de un input): `useState` en el componente que lo usa.",
            "**Estado compartido por hermanos**: elévalo al ancestro común más cercano.",
            "**Estado global de cliente que cambia poco** (tema, idioma, sesión): contexto.",
            "**Estado global de cliente que cambia mucho** o lo leen muchos componentes: una store externa como Zustand, Jotai o Redux Toolkit, que permiten suscripciones selectivas.",
            "**Datos del servidor** (productos, pedidos, perfil): no es estado tuyo, es una **caché**. Usa Server Components o TanStack Query, que resuelven caché, revalidación y deduplicación.",
            "**Estado en la URL** (filtros, página, pestaña): en los parámetros de búsqueda, para que se pueda compartir y sobreviva a una recarga.",
          ],
        },
        {
          type: "p",
          text: "El error más caro en proyectos React es meter datos del servidor en una store global y sincronizarlos a mano con efectos. Separar estado del cliente y caché del servidor suele reducir a la mitad el código de estado de una aplicación.",
        },
        { type: "h2", text: "Reducer más contexto" },
        {
          type: "p",
          text: "Para una funcionalidad mediana, como un editor o un asistente de varios pasos, un patrón muy usado es combinar `useReducer` con dos contextos: uno para el estado y otro para `dispatch`. Los componentes que solo disparan acciones no se re-renderizan cuando cambia el estado, porque `dispatch` es estable. Lo veremos en la lección de contexto.",
        },
      ],
      keyTakeaways: [
        "Un reducer es una función pura `(estado, accion) => nuevoEstado` que centraliza las transiciones.",
        "Nombra las acciones como eventos y nunca mutes el estado recibido.",
        "Usa uniones discriminadas para que los estados imposibles no puedan representarse.",
        "Distingue estado de UI, estado global de cliente, caché del servidor y estado en la URL.",
      ],
    },
    {
      slug: "react-context-compartir-estado-sin-prop-drilling",
      title: "Context: compartir datos sin prop drilling",
      summary:
        "Usa Context en React 19 para tema, sesión o idioma, entiende cuándo provoca renders de más y cómo dividirlo para que escale bien.",
      skillId: "react",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Pasar una prop a través de cinco componentes que no la usan, solo para que llegue al sexto, se llama **prop drilling**. Es molesto, acopla componentes intermedios y complica los refactors. Context resuelve ese problema: un componente provee un valor y cualquier descendiente lo lee directamente, sin importar cuántos niveles haya en medio.",
        },
        { type: "h2", text: "Crear, proveer y consumir" },
        {
          type: "p",
          text: "En React 19 el propio objeto de contexto puede usarse como proveedor (`<TemaContext value={...}>`), sin el antiguo `.Provider`. Para leerlo usa `useContext` o `use`, que además puede llamarse dentro de un condicional.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { createContext, use, useMemo, useState, type ReactNode } from "react";

type Sesion = { usuario: { id: string; nombre: string } | null; salir: () => void };

const SesionContext = createContext<Sesion | null>(null);

export function SesionProvider({ children, inicial }: { children: ReactNode; inicial: Sesion["usuario"] }) {
  const [usuario, setUsuario] = useState(inicial);
  const valor = useMemo(() => ({ usuario, salir: () => setUsuario(null) }), [usuario]);
  return <SesionContext value={valor}>{children}</SesionContext>;
}

export function useSesion(): Sesion {
  const ctx = use(SesionContext);
  if (!ctx) throw new Error("useSesion debe usarse dentro de <SesionProvider>");
  return ctx;
}

function Avatar() {
  const { usuario, salir } = useSesion();
  if (!usuario) return <a href="/login">Entrar</a>;
  return <button onClick={salir}>Salir ({usuario.nombre})</button>;
}`,
          caption: "Proveedor, hook de acceso con error claro y consumo en un componente profundo.",
        },
        {
          type: "p",
          text: "Exponer un hook propio (`useSesion`) en lugar del contexto crudo tiene tres ventajas: tipos sin `null`, un error explícito si alguien olvida el proveedor y la libertad de cambiar la implementación más adelante sin tocar a los consumidores.",
        },
        { type: "h2", text: "El coste: todos los consumidores se re-renderizan" },
        {
          type: "p",
          text: "Cuando el `value` de un proveedor cambia (comparado con `Object.is`), **todos** los componentes que leen ese contexto se re-renderizan, aunque solo usen una parte del valor. Por eso:",
        },
        {
          type: "list",
          items: [
            "Si pasas un objeto literal nuevo en cada render (`value={{ usuario, salir }}`), cada render del proveedor fuerza renders en todos los consumidores. Memoriza el valor con `useMemo` o deja que React Compiler lo haga.",
            "**Divide** contextos por frecuencia de cambio: no mezcles el tema (casi nunca cambia) con la posición del ratón (cambia 60 veces por segundo).",
            "Separa estado y acciones: con `useReducer`, un contexto para `estado` y otro para `dispatch`. Los botones que solo despachan acciones no se re-renderizan al cambiar el estado.",
            "Para estado global muy dinámico (un editor colaborativo, un tablero en tiempo real), una store externa con selectores escala mejor que Context.",
          ],
        },
        {
          type: "code",
          lang: "tsx",
          code: `const TareasContext = createContext<Tarea[]>([]);
const TareasDispatchContext = createContext<React.Dispatch<Accion>>(() => {});

export function TareasProvider({ children }: { children: ReactNode }) {
  const [tareas, dispatch] = useReducer(tareasReducer, []);
  return (
    <TareasContext value={tareas}>
      <TareasDispatchContext value={dispatch}>{children}</TareasDispatchContext>
    </TareasContext>
  );
}

function BotonNuevaTarea() {
  const dispatch = use(TareasDispatchContext); // no depende de "tareas"
  return <button onClick={() => dispatch({ type: "creada", texto: "Nueva" })}>Añadir</button>;
}`,
          caption: "Patrón reducer + dos contextos: el dispatch es estable y no provoca renders.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Context no es una herramienta de gestión de estado en sí: es un mecanismo de **inyección de dependencias**. No lo uses para evitar pasar dos props un nivel; prueba antes la composición con `children`, que suele eliminar el prop drilling sin coste alguno.",
        },
        { type: "h2", text: "Casos de uso adecuados" },
        {
          type: "p",
          text: "Context brilla con datos que son verdaderamente transversales: tema visual, idioma y formato de fechas, usuario autenticado y permisos, cliente de una API o de analítica, y estado interno de **componentes compuestos** como un `<Tabs>` cuyos `<Tab>` necesitan saber cuál está activo. En ese último caso el contexto es un detalle de implementación del componente y nunca se exporta.",
        },
        {
          type: "p",
          text: "Un detalle útil para tests y Storybook: si un componente lee un contexto sin proveedor, recibe el valor por defecto de `createContext`. Elegir un valor por defecto razonable, o lanzar un error claro como en `useSesion`, hace evidente cuándo falta el proveedor en lugar de fallar de forma silenciosa.",
        },
        {
          type: "p",
          text: "Por último, ten presente que un proveedor solo afecta a su subárbol. Puedes anidar proveedores del mismo contexto para sobrescribir el valor en una zona concreta, por ejemplo un tema oscuro solo dentro de un panel lateral, y el consumidor siempre leerá el proveedor más cercano por encima de él. Este comportamiento es muy útil para componentes de diseño que deben adaptarse a la sección donde se usan.",
        },
      ],
      keyTakeaways: [
        "Context evita el prop drilling; en React 19 se provee con `<MiContext value={...}>`.",
        "Envuelve el contexto en un hook propio que valide la presencia del proveedor.",
        "Todo consumidor se re-renderiza cuando cambia el `value`: memorízalo y divide contextos.",
        "Separa estado y `dispatch` en contextos distintos; para estado muy dinámico usa una store externa.",
        "Prueba primero la composición con `children` antes de recurrir a Context.",
      ],
    },
    {
      slug: "react-refs-dom-y-valores-mutables",
      title: "Refs: acceso al DOM y valores que no provocan render",
      summary:
        "Aprende cuándo usar useRef, cómo pasar refs como prop en React 19, callbacks de ref con limpieza y useImperativeHandle sin romper el modelo de React.",
      skillId: "react",
      level: "avanzado",
      minutes: 15,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "El estado es la memoria que se ve: cambiarlo provoca un render. A veces necesitas una memoria que **no** se ve: el id de un temporizador, la instancia de un mapa de una librería externa o el nodo del DOM para enfocarlo. Para eso existen las **refs**, una vía de escape deliberada del flujo declarativo de React.",
        },
        { type: "h2", text: "useRef: una caja mutable" },
        {
          type: "p",
          text: "`useRef(inicial)` devuelve un objeto `{ current }` que persiste entre renders. Puedes leer y escribir `ref.current` libremente y React no se entera: no hay re-render. Esa es su virtud y su peligro. La regla es sencilla: **no leas ni escribas refs durante el render** (salvo la inicialización perezosa); hazlo en manejadores de eventos y efectos. Si un valor afecta a lo que se pinta, debe ser estado.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { useRef, useState } from "react";

export function Cronometro() {
  const [inicio, setInicio] = useState<number | null>(null);
  const [ahora, setAhora] = useState<number | null>(null);
  const intervalo = useRef<ReturnType<typeof setInterval> | null>(null);

  function empezar() {
    setInicio(Date.now());
    setAhora(Date.now());
    if (intervalo.current) clearInterval(intervalo.current);
    intervalo.current = setInterval(() => setAhora(Date.now()), 100);
  }

  function parar() {
    if (intervalo.current) clearInterval(intervalo.current);
    intervalo.current = null;
  }

  const segundos = inicio && ahora ? ((ahora - inicio) / 1000).toFixed(1) : "0.0";
  return (
    <div>
      <p>{segundos} s</p>
      <button onClick={empezar}>Empezar</button>
      <button onClick={parar}>Parar</button>
    </div>
  );
}`,
          caption: "El id del intervalo no se muestra: va en una ref. El tiempo sí se muestra: va en el estado.",
        },
        { type: "h2", text: "Refs al DOM y ref como prop" },
        {
          type: "p",
          text: "Pasa una ref a la prop `ref` de un elemento nativo y React asignará el nodo a `ref.current` tras montarlo, y `null` al desmontarlo. En React 19 los componentes de función **reciben `ref` como una prop normal**, así que ya no necesitas `forwardRef` para exponer el input interno de un componente propio.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `function CampoTexto({ etiqueta, ref, ...props }: { etiqueta: string; ref?: React.Ref<HTMLInputElement> } & React.ComponentProps<"input">) {
  return (
    <label>
      {etiqueta}
      <input ref={ref} {...props} />
    </label>
  );
}

function Busqueda() {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <>
      <CampoTexto etiqueta="Buscar" ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>Ir al buscador</button>
    </>
  );
}`,
        },
        { type: "h2", text: "Callbacks de ref con limpieza" },
        {
          type: "p",
          text: "La prop `ref` también acepta una función que recibe el nodo. En React 19 esa función puede **devolver una limpieza**, igual que un efecto, lo que la convierte en el lugar ideal para conectar observadores ligados a un nodo concreto, incluso dentro de listas donde no puedes llamar a `useRef` por elemento.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `function Galeria({ fotos }: { fotos: { id: string; url: string }[] }) {
  return fotos.map((f) => (
    <img
      key={f.id}
      alt=""
      data-src={f.url}
      ref={(nodo) => {
        const obs = new IntersectionObserver(([e]) => {
          if (e.isIntersecting) nodo.src = nodo.dataset.src!;
        });
        obs.observe(nodo);
        return () => obs.disconnect(); // al desmontar o cambiar la ref
      }}
    />
  ));
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si pasas una función de ref nueva en cada render, React ejecuta la limpieza y la vuelve a llamar en cada render. Para observadores caros, define el callback fuera del render o memorízalo con `useCallback` (React Compiler lo hará por ti).",
        },
        { type: "h2", text: "useImperativeHandle: exponer una API mínima" },
        {
          type: "p",
          text: "A veces un componente quiere ofrecer a su padre acciones imperativas (`abrir()`, `reproducir()`, `desplazarAlFinal()`) sin entregar el nodo completo. `useImperativeHandle(ref, () => ({ ... }))` define exactamente qué objeto verá el padre. Úsalo con moderación: si puedes expresar algo como prop (`abierto={true}`), es preferible, porque la API declarativa es más fácil de razonar y testear.",
        },
        { type: "h2", text: "Usos legítimos y abusos" },
        {
          type: "list",
          items: [
            "**Sí**: gestionar el foco, medir tamaños y posiciones, desplazar un scroll, integrar librerías no React (mapas, gráficos, editores), guardar ids de temporizadores o la última respuesta de una petición para ignorar las obsoletas.",
            "**No**: leer el valor de un input en cada tecla para mostrarlo (usa estado), cambiar estilos o clases del DOM a mano (usa props), ni usar una ref como \"estado que no re-renderiza\" para algo que sí se pinta.",
            "Cuando integras una librería imperativa, crea la instancia en un efecto, guárdala en una ref y destrúyela en la limpieza.",
          ],
        },
      ],
      keyTakeaways: [
        "`useRef` guarda un valor mutable que persiste entre renders sin provocarlos.",
        "No leas ni escribas `ref.current` durante el render; hazlo en eventos y efectos.",
        "En React 19 `ref` es una prop normal en componentes de función: `forwardRef` ya no es necesario.",
        "Los callbacks de ref pueden devolver una función de limpieza.",
        "Prefiere props declarativas; usa `useImperativeHandle` solo para APIs imperativas mínimas.",
      ],
    },
    {
      slug: "react-composicion-rendimiento-server-components",
      title: "Composición, rendimiento y Server Components",
      summary:
        "Diseña componentes componibles, optimiza el rendimiento midiendo antes, aprovecha React Compiler y entiende Server y Client Components.",
      skillId: "react",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "A medida que una aplicación crece, los problemas dejan de ser cómo mostrar un botón y pasan a ser cómo organizar cientos de componentes, mantener la interfaz rápida y decidir qué código se ejecuta en el servidor y cuál en el navegador. Esta lección reúne las tres ideas que más impacto tienen en ese salto.",
        },
        { type: "h2", text: "Composición antes que configuración" },
        {
          type: "p",
          text: "Un error común es crear componentes con decenas de props booleanas para cubrir cada variante: `mostrarIcono`, `conCabecera`, `modoCompacto`. Cada combinación nueva complica el componente. La alternativa es la **composición**: aceptar `children` o elementos como props y dejar que quien usa el componente decida qué va dentro.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import type { ReactNode } from "react";

function Panel({ cabecera, children }: { cabecera?: ReactNode; children: ReactNode }) {
  return (
    <section className="panel">
      {cabecera && <header>{cabecera}</header>}
      <div className="panel__cuerpo">{children}</div>
    </section>
  );
}

// Quien lo usa compone libremente
<Panel cabecera={<h2>Pedidos recientes</h2>}>
  <TablaPedidos />
</Panel>;`,
        },
        {
          type: "p",
          text: "La composición también resuelve el **prop drilling**, es decir, pasar props a través de muchos niveles que no las usan. Antes de recurrir a un contexto, prueba a pasar el componente ya construido como `children`. Usa Context para datos realmente globales y que cambian poco, como el tema, el idioma o el usuario autenticado.",
        },
        { type: "h2", text: "Rendimiento: mide antes de optimizar" },
        {
          type: "p",
          text: "Un componente se vuelve a renderizar cuando cambia su estado, cuando se renderiza su padre o cuando cambia un contexto que consume. Renderizar no es lo mismo que tocar el DOM: React solo aplica las diferencias. La mayoría de los renders son baratos y no merecen optimización.",
        },
        {
          type: "list",
          items: [
            "Usa el Profiler de React DevTools para identificar qué componentes tardan de verdad.",
            "Baja el estado: si solo un trozo pequeño necesita un valor que cambia mucho, muévelo a un componente propio.",
            "Virtualiza listas muy largas para renderizar solo lo visible.",
            "Usa `useTransition` o `useDeferredValue` para mantener fluida la escritura mientras se actualiza algo pesado.",
            "Divide el código con `lazy` y `Suspense` para no cargar pantallas que el usuario aún no ha visitado.",
          ],
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { memo, useState, useTransition } from "react";

const ListaResultados = memo(function ListaResultados({ consulta }: { consulta: string }) {
  const items = buscarEnCatalogo(consulta); // cálculo caro (miles de filas)
  return <ul>{items.map((i) => <li key={i.id}>{i.nombre}</li>)}</ul>;
});

export function Buscador() {
  const [texto, setTexto] = useState("");
  const [consulta, setConsulta] = useState("");
  const [pendiente, startTransition] = useTransition();

  return (
    <>
      <input
        value={texto}
        onChange={(e) => {
          setTexto(e.target.value); // urgente: el input responde ya
          startTransition(() => setConsulta(e.target.value)); // interrumpible
        }}
      />
      {pendiente && <p aria-live="polite">Actualizando…</p>}
      <ListaResultados consulta={consulta} />
    </>
  );
}`,
          caption: "La escritura es urgente; recalcular la lista es una transición que React puede interrumpir.",
        },
        {
          type: "p",
          text: "`memo` evita re-renderizar un hijo si sus props no cambiaron (comparación superficial con `Object.is`), y `useTransition` marca una actualización como no urgente: si el usuario sigue tecleando, React descarta el render a medias y empieza con el valor nuevo. `useDeferredValue` logra algo parecido cuando no controlas el `set` que origina el cambio.",
        },
        {
          type: "p",
          text: "Durante años, la herramienta habitual fue memorizar a mano con `memo`, `useMemo` y `useCallback`. Hoy, **React Compiler**, estable desde finales de 2025, analiza tus componentes en el build y aplica esa memorización automáticamente. Si tu proyecto lo usa, escribe código simple y deja la memorización manual para casos puntuales que el Profiler demuestre necesarios. Desde React 19.2, además, las pistas de rendimiento de React aparecen en el panel Performance de Chrome DevTools, junto a la actividad del navegador.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "React Compiler asume que respetas las reglas de React: componentes puros, sin mutar props ni estado y hooks llamados siempre en el mismo orden. Seguir esas reglas no es solo estilo, es lo que permite optimizar tu código de forma segura.",
        },
        { type: "h2", text: "Server Components y Client Components" },
        {
          type: "p",
          text: "Los **React Server Components** se ejecutan solo en el servidor, ya sea en build o por petición. Pueden ser `async`, leer directamente de una base de datos o del sistema de archivos y no envían su código al navegador. Los **Client Components** son los de siempre: se renderizan también en el cliente y pueden usar estado, efectos y eventos. En frameworks como Next.js con App Router, los componentes son de servidor por defecto.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `// app/productos/page.tsx (Server Component)
import { BotonFavorito } from "./boton-favorito";

export default async function Pagina() {
  const productos = await db.producto.findMany(); // en el servidor
  return (
    <ul>
      {productos.map((p) => (
        <li key={p.id}>
          {p.nombre} <BotonFavorito id={p.id} />
        </li>
      ))}
    </ul>
  );
}

// app/productos/boton-favorito.tsx
"use client";
import { useState } from "react";

export function BotonFavorito({ id }: { id: string }) {
  const [activo, setActivo] = useState(false);
  return <button onClick={() => setActivo(!activo)}>{activo ? "★" : "☆"}</button>;
}`,
          caption: "El servidor obtiene los datos; solo el botón interactivo viaja al cliente.",
        },
        {
          type: "list",
          items: [
            "La directiva `\"use client\"` marca la frontera: ese archivo y lo que importa forman parte del bundle del cliente.",
            "Las props que cruzan del servidor al cliente deben ser serializables: nada de funciones normales ni instancias de clases.",
            "Coloca la frontera lo más abajo posible del árbol para enviar menos JavaScript.",
            "Un Server Component puede pasar otros Server Components como `children` a un Client Component.",
            "Las Server Functions, marcadas con `\"use server\"`, permiten que el cliente invoque código del servidor, por ejemplo desde un formulario.",
          ],
        },
        {
          type: "p",
          text: "Piensa en el reparto así: los datos y el contenido estático en el servidor, la interactividad en hojas pequeñas del cliente. Esa división, junto con la composición y la medición, es la base de aplicaciones React rápidas y fáciles de mantener.",
        },
      ],
      keyTakeaways: [
        "Prefiere composición con `children` a componentes con muchas props booleanas.",
        "Mide con el Profiler antes de optimizar; la mayoría de los renders son baratos.",
        "React Compiler automatiza la memorización si respetas las reglas de React.",
        "Los Server Components obtienen datos en el servidor y no envían su código al navegador.",
        "Coloca `\"use client\"` lo más abajo posible y pasa solo props serializables.",
      ],
    },
    {
      slug: "react-suspense-use-y-server-actions",
      title: "Suspense, use() y Server Functions: datos y mutaciones en React 19",
      summary:
        "Carga datos con Suspense y use(), haz streaming desde Server Components y muta datos con Server Functions y useOptimistic de forma segura.",
      skillId: "react",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "El patrón clásico de pedir datos (`useEffect` + `useState` para `cargando`, `error` y `datos`) obliga a cada componente a gestionar sus estados intermedios y produce **cascadas**: el padre carga, renderiza al hijo, el hijo empieza a cargar. React 19 ofrece un modelo distinto: los componentes **declaran** qué datos necesitan y los límites de `Suspense` deciden qué mostrar mientras llegan.",
        },
        { type: "h2", text: "Suspense como límite de carga" },
        {
          type: "p",
          text: "`<Suspense fallback={...}>` envuelve una parte del árbol. Si algún componente dentro \"se suspende\" porque espera datos o código (`lazy`), React muestra el `fallback` del límite más cercano y, cuando todo está listo, revela el contenido de una vez. Tú decides la granularidad: un límite por página produce una carga única; varios límites anidados permiten mostrar primero la cabecera y después el contenido lento. Los errores se capturan de forma análoga con un **Error Boundary**.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `// app/pedidos/[id]/page.tsx — Server Component
import { Suspense } from "react";

export default async function PaginaPedido({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pedido = await obtenerPedido(id); // rápido: bloquea el primer HTML
  const recomendaciones = obtenerRecomendaciones(id); // lento: NO se espera aquí

  return (
    <main>
      <h1>Pedido {pedido.numero}</h1>
      <ResumenPedido pedido={pedido} />
      <Suspense fallback={<p>Cargando recomendaciones…</p>}>
        <Recomendaciones promesa={recomendaciones} />
      </Suspense>
    </main>
  );
}

// recomendaciones.tsx
"use client";
import { use } from "react";

export function Recomendaciones({ promesa }: { promesa: Promise<Producto[]> }) {
  const productos = use(promesa); // se suspende hasta que se resuelve
  return <ul>{productos.map((p) => <li key={p.id}>{p.nombre}</li>)}</ul>;
}`,
          caption: "El servidor envía el HTML principal y hace streaming de la parte lenta cuando termina.",
        },
        {
          type: "p",
          text: "Aquí ocurren varias cosas. El Server Component lanza las dos peticiones **en paralelo** (no hay cascada), espera solo la rápida y pasa la promesa lenta a un Client Component. Con SSR en streaming, el navegador recibe primero el HTML con el `fallback` y, cuando la promesa se resuelve, el servidor envía el fragmento restante por la misma respuesta.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No crees la promesa dentro de un Client Component durante el render (`use(fetch(...))`): cada render crearía una promesa nueva y entrarías en un bucle de suspensión. Las promesas que lees con `use` deben venir de un Server Component, de una caché o de una librería como TanStack Query (`useSuspenseQuery`).",
        },
        { type: "h2", text: "Server Functions y Actions" },
        {
          type: "p",
          text: "Una **Server Function** es una función `async` marcada con `\"use server\"`. El bundler la sustituye en el cliente por una referencia: al llamarla, React hace una petición al servidor, ejecuta la función allí y devuelve el resultado serializado. Cuando se usa como `action` de un formulario o dentro de `startTransition`, se la llama **Server Action**. Con un framework como Next.js, el formulario funciona incluso antes de hidratarse.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `// acciones.ts
"use server";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const Comentario = z.object({ postId: z.string().uuid(), texto: z.string().min(1).max(2000) });

export async function comentar(_prev: unknown, datos: FormData) {
  const usuario = await obtenerUsuarioDeSesion(); // ¡autentica SIEMPRE!
  if (!usuario) return { error: "Inicia sesión para comentar" };

  const r = Comentario.safeParse(Object.fromEntries(datos));
  if (!r.success) return { error: "Comentario inválido" };

  await db.comentario.create({ data: { ...r.data, autorId: usuario.id } });
  revalidatePath(\`/posts/\${r.data.postId}\`);
  return { ok: true };
}`,
          caption: "Una Server Function es un endpoint público: autentica, autoriza y valida su entrada.",
        },
        {
          type: "p",
          text: "Ese último punto es crítico: aunque se invoque como una función, una Server Function es un **endpoint HTTP público**. Cualquiera puede llamarla con argumentos arbitrarios. Valida la entrada con un esquema, comprueba la sesión y verifica que el usuario tiene permiso sobre el recurso, exactamente como harías en una API REST.",
        },
        { type: "h2", text: "Interfaz optimista" },
        {
          type: "p",
          text: "`useOptimistic(estado, actualizar)` devuelve una versión del estado que puedes modificar de forma provisional mientras una acción está en curso. Cuando la acción termina, React descarta la versión optimista y vuelve al estado real, ya actualizado por el servidor o intacto si falló.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `"use client";
import { useOptimistic, startTransition } from "react";

export function BotonLike({ likes, darLike }: { likes: number; darLike: () => Promise<void> }) {
  const [optimistas, sumar] = useOptimistic(likes, (actual, n: number) => actual + n);
  return (
    <button
      onClick={() =>
        startTransition(async () => {
          sumar(1);          // la UI muestra +1 al instante
          await darLike();   // Server Function
        })
      }
    >
      ♥ {optimistas}
    </button>
  );
}`,
        },
        { type: "h2", text: "Elegir estrategia" },
        {
          type: "list",
          items: [
            "Con un framework con RSC (Next.js, React Router en modo framework): carga datos en Server Components y muta con Server Functions.",
            "En una SPA sin servidor React: TanStack Query o SWR, con `useSuspenseQuery` si quieres integrarte con Suspense.",
            "Coloca los límites de `Suspense` donde tenga sentido visual, no alrededor de cada componente, para evitar efectos de \"palomitas\" con muchos spinners.",
            "Inicia las peticiones lo antes posible (en el servidor o en el router) y en paralelo; espera solo lo imprescindible para el primer pintado.",
          ],
        },
      ],
      keyTakeaways: [
        "`Suspense` define qué mostrar mientras una parte del árbol espera datos o código.",
        "`use(promesa)` lee una promesa estable; no la crees en el render de un Client Component.",
        "Lanza las peticiones en paralelo en el servidor y deja que el streaming envíe lo lento después.",
        "Una Server Function es un endpoint público: autentica, autoriza y valida siempre.",
        "`useOptimistic` muestra el resultado esperado y se revierte solo si la acción falla.",
      ],
    },
    {
      slug: "react-testing-library-y-vitest",
      title: "Testing de componentes con Testing Library y Vitest",
      summary:
        "Escribe tests de React que prueban comportamiento y no implementación: consultas por rol, user-event, código asíncrono y mocks de red con MSW.",
      skillId: "react",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Un buen test de componente responde a una pregunta: **¿funciona para el usuario?** No le importa si usas `useState` o `useReducer`, cuántos componentes hay dentro ni cómo se llama una clase CSS. React Testing Library está diseñada alrededor de esa idea: renderizas el componente, lo buscas como lo haría una persona (por su texto, su rol o su etiqueta) e interactúas con él.",
        },
        { type: "h2", text: "La pila habitual en 2026" },
        {
          type: "list",
          items: [
            "**Vitest** como runner (rápido, compatible con la API de Jest y con la configuración de Vite) y entorno `jsdom` o `happy-dom`; su modo navegador permite ejecutar los tests en un navegador real.",
            "**@testing-library/react** para renderizar y consultar, y **@testing-library/user-event** para simular interacciones realistas.",
            "**@testing-library/jest-dom** para matchers legibles como `toBeInTheDocument()` o `toBeDisabled()`.",
            "**MSW** (Mock Service Worker) para interceptar peticiones de red sin tocar el código de producción.",
            "**Playwright** para tests end-to-end de flujos completos en navegadores reales.",
          ],
        },
        { type: "h2", text: "Un test que se lee como una historia" },
        {
          type: "code",
          lang: "tsx",
          code: `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Registro } from "./Registro";

describe("Registro", () => {
  it("muestra errores y no envía si el email es inválido", async () => {
    const user = userEvent.setup();
    const onRegistrar = vi.fn();
    render(<Registro onRegistrar={onRegistrar} />);

    await user.type(screen.getByLabelText("Email"), "ana@");
    await user.type(screen.getByLabelText("Contraseña"), "una-clave-larga");
    await user.click(screen.getByRole("button", { name: "Crear cuenta" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Introduce un email válido");
    expect(onRegistrar).not.toHaveBeenCalled();
  });

  it("envía los datos cuando son válidos", async () => {
    const user = userEvent.setup();
    const onRegistrar = vi.fn();
    render(<Registro onRegistrar={onRegistrar} />);

    await user.type(screen.getByLabelText("Email"), "ana@ejemplo.com");
    await user.type(screen.getByLabelText("Contraseña"), "una-clave-larga");
    await user.click(screen.getByRole("button", { name: /crear cuenta/i }));

    expect(onRegistrar).toHaveBeenCalledWith("ana@ejemplo.com", "una-clave-larga");
  });
});`,
          caption: "Consultas por etiqueta y rol, interacciones con user-event y aserciones sobre lo visible.",
        },
        { type: "h2", text: "Prioridad de consultas" },
        {
          type: "p",
          text: "Testing Library recomienda un orden: `getByRole` (con `name`) primero, luego `getByLabelText`, `getByPlaceholderText`, `getByText` y, como último recurso, `getByTestId`. Consultar por rol tiene un efecto secundario muy valioso: si el test no encuentra tu botón por su rol y nombre, probablemente un lector de pantalla tampoco. Tus tests se convierten en una auditoría de accesibilidad gratuita.",
        },
        {
          type: "list",
          items: [
            "`getBy*`: el elemento debe existir ahora; lanza un error si no está.",
            "`queryBy*`: devuelve `null` si no existe; úsalo para afirmar ausencias.",
            "`findBy*`: devuelve una promesa y reintenta hasta que aparece; úsalo para contenido asíncrono.",
          ],
        },
        { type: "h2", text: "Asincronía y red" },
        {
          type: "code",
          lang: "tsx",
          code: `import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

const server = setupServer(
  http.get("/api/productos", () => HttpResponse.json([{ id: "1", nombre: "Taza" }]))
);
beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

it("muestra los productos", async () => {
  render(<Catalogo />);
  expect(screen.getByText(/cargando/i)).toBeInTheDocument();
  expect(await screen.findByText("Taza")).toBeInTheDocument();
  expect(screen.queryByText(/cargando/i)).not.toBeInTheDocument();
});

it("muestra un error si la API falla", async () => {
  server.use(http.get("/api/productos", () => new HttpResponse(null, { status: 500 })));
  render(<Catalogo />);
  expect(await screen.findByRole("alert")).toHaveTextContent(/no pudimos cargar/i);
});`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si ves el aviso \"not wrapped in act(...)\", casi siempre significa que el test terminó antes de que una actualización asíncrona ocurriera. La solución no es envolver todo en `act` a mano, sino esperar el resultado visible con `findBy*` o `waitFor`.",
        },
        { type: "h2", text: "Qué testear y qué no" },
        {
          type: "p",
          text: "Prioriza los flujos con lógica y riesgo: formularios, permisos, estados de error y vacíos, interacciones complejas. Extrae la lógica pura (reducers, validadores, formateadores) a funciones y testéala con tests unitarios sin renderizar, que son más rápidos y precisos. Evita los tests de snapshot de componentes grandes: fallan con cualquier cambio de marcado, nadie revisa el diff y acaban actualizándose sin pensar. Para Server Components asíncronos, las herramientas aún son limitadas; cúbrelos con tests end-to-end en Playwright y testea por separado sus funciones de datos.",
        },
        { type: "h2", text: "Hooks, CI y cobertura" },
        {
          type: "p",
          text: "Para hooks personalizados con estado, `renderHook` de Testing Library monta el hook en un componente de prueba y te devuelve `result.current`; envuelve las actualizaciones en `act` o espera con `waitFor`. Ejecuta los tests en cada pull request en CI, falla el pipeline si hay advertencias de `act` o consola inesperadas y usa la cobertura como linterna para encontrar ramas sin probar, no como un número que perseguir. Un 70 % de cobertura con tests de comportamiento vale más que un 95 % lleno de snapshots.",
        },
      ],
      keyTakeaways: [
        "Testea comportamiento visible, no detalles de implementación.",
        "Consulta por rol y nombre accesible; `getByTestId` es el último recurso.",
        "Usa `user-event` para interacciones y `findBy*` para contenido asíncrono.",
        "Simula la red con MSW en lugar de mockear `fetch` o tus módulos de datos.",
        "Testea la lógica pura sin React y los flujos críticos de punta a punta con Playwright.",
      ],
    },
    {
      slug: "react-accesibilidad-y-seguridad-xss",
      title: "Accesibilidad y seguridad en React: XSS, dangerouslySetInnerHTML y más",
      summary:
        "Construye interfaces React accesibles y seguras: HTML semántico, foco y ARIA, escape automático, sanitización, URLs peligrosas y secretos.",
      skillId: "react",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Dos cualidades distinguen una aplicación profesional de un prototipo, y ninguna se ve en una demo: que la pueda usar cualquier persona, con teclado o lector de pantalla, y que no se pueda usar **contra** sus usuarios. React ayuda en ambas, pero también ofrece salidas de emergencia que, mal usadas, deshacen esa ayuda.",
        },
        { type: "h2", text: "Accesibilidad: HTML semántico primero" },
        {
          type: "p",
          text: "La mayor parte de la accesibilidad viene gratis si usas el elemento correcto. Un `<button>` es enfocable, se activa con Enter y Espacio y se anuncia como botón; un `<div onClick>` no hace nada de eso. La primera regla de ARIA es no usar ARIA si existe un elemento nativo que haga lo mismo.",
        },
        {
          type: "list",
          items: [
            "Usa `button` para acciones y `a` con `href` para navegar; nunca al revés.",
            "Todo input necesita una etiqueta: `label` con `htmlFor`, o `aria-label` si no hay texto visible.",
            "Las imágenes informativas llevan `alt` descriptivo; las decorativas, `alt=\"\"`.",
            "Estructura con `main`, `nav`, `header` y encabezados en orden (`h1`, `h2`…), que los lectores usan para navegar.",
            "Usa `useId()` para generar ids únicos y estables (también con SSR) al enlazar etiquetas, descripciones y errores.",
            "Anuncia cambios dinámicos (resultados de búsqueda, errores de envío) con regiones `aria-live` o `role=\"alert\"`.",
          ],
        },
        { type: "h2", text: "Gestión del foco en una SPA" },
        {
          type: "p",
          text: "En una aplicación de una sola página, cambiar de ruta no recarga el documento, así que el lector de pantalla no anuncia nada y el foco se queda donde estaba. Al navegar, mueve el foco al `h1` de la nueva vista (con `tabIndex={-1}`) o usa el anunciador de rutas de tu framework. En diálogos, usa el elemento nativo `dialog` con `showModal()`, que atrapa el foco, cierra con Escape y devuelve el foco al disparador.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { useEffect, useRef } from "react";

export function Confirmacion({ abierto, onCerrar, children }: { abierto: boolean; onCerrar: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) d.showModal(); // foco atrapado, Escape y fondo inerte
    if (!abierto && d.open) d.close();
  }, [abierto]);

  return (
    <dialog ref={ref} onClose={onCerrar} aria-labelledby="conf-titulo">
      <h2 id="conf-titulo">¿Eliminar el proyecto?</h2>
      {children}
      <button onClick={onCerrar}>Cancelar</button>
    </dialog>
  );
}`,
          caption: "El elemento nativo dialog resuelve foco, teclado y fondo inerte sin librerías.",
        },
        { type: "h2", text: "Seguridad: React escapa por defecto" },
        {
          type: "p",
          text: "Todo lo que interpolas con llaves en JSX se trata como **texto**: si `comentario` vale `<img src=x onerror=alert(1)>`, React lo muestra literalmente y el navegador no lo interpreta como HTML. Esa es la principal defensa contra XSS (Cross-Site Scripting) y funciona sin que hagas nada. Los problemas aparecen cuando la esquivas.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import DOMPurify from "dompurify";

// ❌ XSS: cualquier HTML del usuario se ejecuta en tu dominio
<div dangerouslySetInnerHTML={{ __html: post.html }} />

// ✅ Sanitiza con una lista de permitidos antes de inyectar
const limpio = DOMPurify.sanitize(post.html, {
  ALLOWED_TAGS: ["p", "strong", "em", "ul", "ol", "li", "a", "code", "pre"],
  ALLOWED_ATTR: ["href"],
});
<div dangerouslySetInnerHTML={{ __html: limpio }} />

// ✅ Aún mejor: guarda Markdown y renderízalo a elementos React (sin HTML crudo)

// ❌ URL controlada por el usuario sin validar
<a href={perfil.web}>Web</a>

// ✅ Solo protocolos permitidos
function urlSegura(u: string) {
  try {
    const url = new URL(u, window.location.origin);
    return ["https:", "http:", "mailto:"].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}
<a href={urlSegura(perfil.web)} rel="noopener noreferrer" target="_blank">Web</a>`,
          caption: "Las dos fuentes más comunes de XSS en React: HTML crudo y URLs del usuario.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "React 19 bloquea las URLs `javascript:` en atributos como `href`, pero no protege `data:` en todos los contextos, ni lo que hagas fuera de JSX (`window.location = ...`, `eval`, `innerHTML` en una ref) ni el HTML que inyectes. Valida siempre las URLs con una lista de protocolos permitidos.",
        },
        { type: "h2", text: "Otras superficies de ataque" },
        {
          type: "list",
          items: [
            "**Spread de props del usuario**: `<div {...datosExternos}>` permite colar `dangerouslySetInnerHTML` o manejadores. Selecciona explícitamente las props que aceptas.",
            "**Estado serializado en el HTML** durante SSR: si incrustas JSON en un `script`, escápalo (los frameworks lo hacen); nunca concatenes strings a mano.",
            "**Secretos en el cliente**: todo lo que llega al bundle es público. Las variables con prefijo `VITE_` o `NEXT_PUBLIC_` se incrustan en el JavaScript; las claves privadas solo deben usarse en el servidor.",
            "**Server Functions y Server Components**: son código de servidor con acceso a la base de datos; autentica, autoriza y valida cada llamada, y no pases a Client Components objetos con campos sensibles (hashes, tokens) solo porque el componente no los muestra.",
            "**Dependencias**: audita con `npm audit` o Dependabot y fija versiones; un paquete comprometido corre con los mismos privilegios que tu código.",
          ],
        },
        {
          type: "p",
          text: "Como defensa en profundidad, configura una **Content Security Policy** estricta basada en nonces o hashes: aunque se cuele un XSS, el navegador se negará a ejecutar scripts no autorizados. Usa cookies `HttpOnly`, `Secure` y `SameSite` para la sesión en lugar de guardar tokens en `localStorage`, donde cualquier script inyectado puede leerlos.",
        },
      ],
      keyTakeaways: [
        "Usa HTML semántico antes que ARIA; un `button` real vale más que un `div` con roles.",
        "Gestiona el foco al navegar y en diálogos; el elemento `dialog` nativo resuelve gran parte.",
        "JSX escapa el texto por defecto; `dangerouslySetInnerHTML` solo con HTML sanitizado por lista de permitidos.",
        "Valida las URLs del usuario con una lista de protocolos y nunca expongas secretos en el bundle.",
        "Añade CSP y cookies `HttpOnly` como defensa en profundidad.",
      ],
    },
  ],
};

export default track;
