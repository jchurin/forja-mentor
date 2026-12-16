import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "react-01",
    skillId: "react",
    difficulty: 1,
    prompt: "¿Qué atributo se usa en JSX para asignar una clase CSS?",
    options: ["`class`", "`cssClass`", "`styleName`", "`className`"],
    answer: 3,
    explanation:
      "JSX es JavaScript y `class` es una palabra reservada, así que los atributos siguen la convención del DOM: `className`.",
  },
  {
    id: "react-02",
    skillId: "react",
    difficulty: 1,
    prompt: "¿Cuál es la mejor `key` para los elementos de una lista de tareas que puede reordenarse?",
    options: [
      "El id único de cada tarea",
      "El índice del array",
      "`Math.random()` en cada render",
      "El texto de la tarea, aunque pueda repetirse",
    ],
    answer: 0,
    explanation:
      "La `key` debe ser estable y única entre hermanos. Un id de los datos lo cumple; el índice o un valor aleatorio asocian el estado al elemento equivocado.",
  },
  {
    id: "react-03",
    skillId: "react",
    difficulty: 1,
    prompt: "¿Cómo debe un componente hijo comunicar un cambio a su padre?",
    options: [
      "Modificando directamente las props que recibe",
      "Llamando a una función que el padre le pasa como prop",
      "Escribiendo en una variable global",
      "Usando `document.querySelector` sobre el padre",
    ],
    answer: 1,
    explanation:
      "Las props son de solo lectura y fluyen hacia abajo; el hijo se comunica hacia arriba llamando a callbacks que recibe del padre.",
  },
  {
    id: "react-04",
    skillId: "react",
    difficulty: 2,
    prompt:
      "Con `const [n, setN] = useState(0)`, un manejador llama tres veces a `setN(n + 1)`. ¿Cuánto vale `n` en el siguiente render?",
    options: ["3", "0", "1", "Lanza un error por actualizaciones repetidas"],
    answer: 2,
    explanation:
      "En ese render `n` vale 0, así que las tres llamadas programan el valor 1. Para sumar tres hay que usar la forma `setN(prev => prev + 1)`.",
  },
  {
    id: "react-05",
    skillId: "react",
    difficulty: 2,
    prompt:
      "Necesitas mostrar `nombreCompleto` a partir de los estados `nombre` y `apellido`. ¿Cuál es el enfoque recomendado?",
    options: [
      "Guardarlo en otro estado y actualizarlo con `useEffect`",
      "Usar un `ref` y actualizarlo en cada render",
      "Guardarlo en `localStorage`",
      "Calcularlo directamente durante el render",
    ],
    answer: 3,
    explanation:
      "Los datos derivados se calculan en el render. Sincronizarlos con un efecto añade un render extra y muestra valores momentáneamente incorrectos.",
  },
  {
    id: "react-06",
    skillId: "react",
    difficulty: 2,
    prompt: "¿Para qué sirve la función que devuelve un `useEffect`?",
    options: [
      "Para deshacer la conexión o suscripción antes de volver a ejecutar el efecto o al desmontar",
      "Para devolver el valor que mostrará el componente",
      "Para indicar las dependencias del efecto",
      "Para ejecutar código antes del primer render",
    ],
    answer: 0,
    explanation:
      "Es la función de limpieza: React la llama antes de reejecutar el efecto con nuevas dependencias y cuando el componente se desmonta.",
  },
  {
    id: "react-07",
    skillId: "react",
    difficulty: 3,
    prompt:
      "Un Server Component quiere pasar props a un Client Component marcado con `\"use client\"`. ¿Qué restricción se aplica?",
    options: [
      "Solo puede pasar strings",
      "Las props deben ser serializables, por lo que no se admiten funciones normales ni instancias de clase",
      "No puede pasarle ninguna prop",
      "Las props deben estar envueltas en `useMemo`",
    ],
    answer: 1,
    explanation:
      "Las props cruzan de servidor a cliente serializadas, así que deben ser datos como strings, números, objetos planos o arrays; las Server Functions son la excepción para invocar código del servidor.",
  },
  {
    id: "react-08",
    skillId: "react",
    difficulty: 3,
    prompt:
      "Un formulario de edición debe reiniciar todo su estado interno cuando cambia el `usuarioId` seleccionado. ¿Cuál es la solución más limpia?",
    options: [
      "Un `useEffect` que resetee cada estado cuando cambie `usuarioId`",
      "Recargar la página",
      "Renderizarlo con `key={usuarioId}` para que React cree una instancia nueva",
      "Guardar el estado en un contexto global y borrarlo manualmente",
    ],
    answer: 2,
    explanation:
      "Cambiar la `key` hace que React desmonte el componente anterior y monte uno nuevo con estado inicial, sin efectos ni renders intermedios.",
  },
  {
    id: "react-09",
    skillId: "react",
    difficulty: 1,
    prompt: "¿Qué diferencia a un input controlado de uno no controlado?",
    options: [
      "El controlado solo funciona dentro de un `<form>`",
      "El controlado recibe su `value` del estado de React y lo actualiza en `onChange`; el no controlado guarda el valor en el DOM",
      "El no controlado no puede leerse al enviar el formulario",
      "No hay diferencia; son dos nombres para lo mismo",
    ],
    answer: 1,
    explanation:
      "En un input controlado React es la fuente de verdad; en uno no controlado se usa `defaultValue` y el valor se lee al enviar, por ejemplo con `FormData`.",
  },
  {
    id: "react-10",
    skillId: "react",
    difficulty: 1,
    prompt: "¿Por qué no se puede llamar a `useState` dentro de un `if`?",
    options: [
      "Porque `useState` es asíncrono",
      "Porque el linter lo prohíbe por estilo, pero funcionaría igual",
      "Porque React identifica cada hook por su orden de llamada, y una condición puede alterar ese orden entre renders",
      "Porque los hooks solo pueden usarse en componentes de clase",
    ],
    answer: 2,
    explanation:
      "React guarda los hooks en una lista por posición; si uno se salta en algún render, los siguientes leen el estado equivocado.",
  },
  {
    id: "react-11",
    skillId: "react",
    difficulty: 1,
    prompt: "¿Qué consulta de Testing Library es la más recomendada para encontrar un botón \"Guardar\"?",
    options: [
      "`getByTestId(\"btn-guardar\")`",
      "`container.querySelector(\".btn-primary\")`",
      "`getByText(\"Guardar\")` sobre el `div` padre",
      "`getByRole(\"button\", { name: \"Guardar\" })`",
    ],
    answer: 3,
    explanation:
      "Consultar por rol y nombre accesible imita cómo encuentra el elemento un usuario o un lector de pantalla; `getByTestId` es el último recurso.",
  },
  {
    id: "react-12",
    skillId: "react",
    difficulty: 1,
    prompt: "Un usuario escribe `<script>alert(1)</script>` como nombre y lo muestras con `<p>{nombre}</p>`. ¿Qué ocurre?",
    options: [
      "Se muestra el texto literal; React escapa el contenido interpolado",
      "Se ejecuta el script",
      "React lanza un error y no renderiza",
      "El navegador elimina la etiqueta y no muestra nada",
    ],
    answer: 0,
    explanation:
      "JSX trata las expresiones entre llaves como texto, así que el HTML no se interpreta. El riesgo aparece con `dangerouslySetInnerHTML` o URLs sin validar.",
  },
  {
    id: "react-13",
    skillId: "react",
    difficulty: 2,
    prompt: "En React 19, ¿cómo expones el `<input>` interno de tu componente `CampoTexto` para que el padre pueda enfocarlo?",
    options: [
      "Es obligatorio envolverlo en `forwardRef`",
      "Leyendo `document.activeElement` desde el padre",
      "Recibiendo `ref` como una prop normal y pasándola al `<input>`",
      "Guardando el nodo en un contexto global",
    ],
    answer: 2,
    explanation:
      "Desde React 19 los componentes de función reciben `ref` como prop, así que `forwardRef` ya no es necesario para este caso.",
  },
  {
    id: "react-14",
    skillId: "react",
    difficulty: 2,
    prompt: "Un proveedor renderiza `<TemaContext value={{ tema, cambiar }}>` y su padre se re-renderiza a menudo. ¿Qué problema aparece?",
    options: [
      "Ninguno, React compara el contenido del objeto",
      "Cada render crea un objeto nuevo, así que todos los consumidores se re-renderizan aunque `tema` no cambie",
      "El contexto deja de funcionar tras el primer render",
      "Solo se re-renderiza el primer consumidor",
    ],
    answer: 1,
    explanation:
      "React compara el `value` con `Object.is`; un literal nuevo en cada render siempre es distinto. Memorízalo con `useMemo` (o con React Compiler) o divide el contexto.",
  },
  {
    id: "react-15",
    skillId: "react",
    difficulty: 2,
    prompt: "¿Qué hace este reducer con la acción `{ type: \"eliminado\", id: \"b\" }`?\n\n`case \"eliminado\": estado.items.splice(estado.items.findIndex(i => i.id === accion.id), 1); return estado;`",
    options: [
      "Funciona bien porque devuelve el estado",
      "Lanza un error porque `splice` no existe en arrays",
      "Crea una copia del array automáticamente",
      "Muta el estado y devuelve la misma referencia, así que React puede no re-renderizar",
    ],
    answer: 3,
    explanation:
      "Un reducer debe devolver un objeto nuevo. Al mutar y devolver la misma referencia, `Object.is` dice que nada cambió y React puede omitir el render.",
  },
  {
    id: "react-16",
    skillId: "react",
    difficulty: 2,
    prompt: "¿Cuál es la principal función de `useTransition`?",
    options: [
      "Marcar una actualización de estado como no urgente para que React pueda interrumpirla y mantener fluida la interfaz",
      "Animar la entrada y salida de componentes con CSS",
      "Retrasar un efecto hasta que termine una animación",
      "Memorizar el resultado de un cálculo costoso",
    ],
    answer: 0,
    explanation:
      "Las actualizaciones dentro de `startTransition` son interrumpibles: si llega una interacción urgente, React la atiende primero y retoma el render pesado después.",
  },
  {
    id: "react-17",
    skillId: "react",
    difficulty: 2,
    prompt: "¿Dónde debe llamarse `useFormStatus()` para conocer si un `<form>` se está enviando?",
    options: [
      "En el mismo componente que renderiza el `<form>`",
      "En un componente renderizado dentro del `<form>`, como su botón de envío",
      "En cualquier componente de la aplicación",
      "Solo dentro de una Server Function",
    ],
    answer: 1,
    explanation:
      "`useFormStatus` lee el estado del formulario padre más cercano, así que debe usarse en un componente hijo del `<form>`.",
  },
  {
    id: "react-18",
    skillId: "react",
    difficulty: 3,
    prompt: "Un Client Component hace `const datos = use(fetch(\"/api/x\").then(r => r.json()))`. ¿Qué problema tiene?",
    options: [
      "`use` no acepta promesas",
      "Ninguno; es el patrón recomendado en React 19",
      "Cada render crea una promesa nueva, el componente se suspende una y otra vez y no termina de cargar",
      "Solo falla en producción",
    ],
    answer: 2,
    explanation:
      "Las promesas leídas con `use` deben ser estables: créalas en un Server Component, en una caché o con una librería de datos, no durante el render del cliente.",
  },
  {
    id: "react-19",
    skillId: "react",
    difficulty: 3,
    prompt: "Tienes una Server Function `borrarProyecto(id)` que solo se llama desde un botón visible para administradores. ¿Qué es correcto?",
    options: [
      "Es segura porque el botón solo se muestra a administradores",
      "Es segura porque `\"use server\"` cifra los argumentos",
      "Basta con validar el `id` en el cliente",
      "Debe verificar en el servidor la sesión y el permiso del usuario, porque cualquiera puede invocarla directamente",
    ],
    answer: 3,
    explanation:
      "Una Server Function se expone como un endpoint HTTP público. Ocultar el botón no es control de acceso: hay que autenticar y autorizar dentro de la función.",
  },
  {
    id: "react-20",
    skillId: "react",
    difficulty: 3,
    prompt: "Necesitas mostrar HTML enriquecido escrito por usuarios. ¿Cuál es la opción más segura de las siguientes?",
    options: [
      "Sanitizar con DOMPurify y una lista de etiquetas y atributos permitidos antes de usar `dangerouslySetInnerHTML`",
      "Usar `dangerouslySetInnerHTML` directamente, porque React escapa el HTML",
      "Eliminar con una expresión regular las etiquetas `<script>`",
      "Insertarlo con `ref.current.innerHTML` en un efecto",
    ],
    answer: 0,
    explanation:
      "`dangerouslySetInnerHTML` no escapa nada. Una regex no cubre vectores como `onerror` o `javascript:`; hace falta un sanitizador robusto con lista de permitidos.",
  },
  {
    id: "react-21",
    skillId: "react",
    difficulty: 3,
    prompt: "Con React Compiler activado, ¿qué código le impide optimizar un componente de forma segura?",
    options: [
      "Usar `useState` y `useEffect`",
      "Mutar durante el render un array recibido por props, como `props.items.sort()`",
      "Dividir el componente en otros más pequeños",
      "Pasar `children` a otro componente",
    ],
    answer: 1,
    explanation:
      "El compilador asume componentes puros que no mutan props ni estado. `sort()` muta el array en el render; usa `toSorted()` para crear una copia.",
  },
];

export default questions;
