import type { Lesson } from "../../types";

/** React Native (formato guiado): lecciones 9–16. Ver docs/curriculum/react-native.md */
const lessons: Lesson[] = [
  {
    slug: "react-native-navegacion-con-expo-router",
    title: "Navegación con Expo Router",
    summary: "Crea pantallas con archivos, navega entre ellas con una pila como en cualquier app y pasa parámetros sin meter objetos enteros.",
    skillId: "react-native",
    level: "intermedio",
    minutes: 9,
    module: "Navegar entre pantallas",
    objective: "crear pantallas con archivos, navegar entre ellas con una pila y pasar parámetros correctamente.",
    blocks: [
      {
        type: "p",
        text: "En el catálogo tocas un producto y quieres ver su detalle. Después, desde el detalle, ir al carrito. Y con el gesto de deslizar desde el borde, volver atrás. En una app no hay barra de direcciones ni botón de «atrás» del navegador: la navegación la tienes que armar tú.",
      },
      {
        type: "term",
        term: "Pila de navegación (stack)",
        definition: "la forma en que una app guarda las pantallas abiertas: cada pantalla nueva se pone encima, y volver atrás quita la de arriba.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una pila de platos. Abrir una pantalla es poner un plato encima; volver es sacar el de arriba. Solo ves el último plato, pero los de abajo siguen ahí, tal como los dejaste. Por eso al volver al catálogo sigues en la misma posición del scroll.",
      },
      { type: "h2", text: "Cada archivo es una pantalla" },
      {
        type: "p",
        text: "**Expo Router** viene en la plantilla de Expo y se apoya en React Navigation, la librería de navegación más usada. Su idea central: cada archivo dentro de la carpeta `app/` es una pantalla, y su ruta sale del nombre del archivo.",
      },
      {
        type: "code",
        lang: "text",
        code: `app/
├── _layout.tsx         # cómo se organizan las pantallas: una pila
├── index.tsx           # "/"            → catálogo
├── carrito.tsx         # "/carrito"
└── producto/
    └── [id].tsx        # "/producto/42" → ruta dinámica`,
        caption: "Los corchetes marcan una parte variable de la ruta: `[id]` recibe «42», «43», etc.",
      },
      {
        type: "term",
        term: "Layout",
        definition: "un archivo `_layout.tsx` que decide cómo se muestran las pantallas de su carpeta: en una pila, en pestañas, con qué encabezado.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// app/_layout.tsx
import { Stack } from "expo-router";
export default function Layout() {
  return <Stack />; // todas las pantallas de app/ se apilan
}

// app/producto/[id].tsx
import { Link, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
export default function DetalleProducto() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const producto = useProducto(id); // los datos se buscan con el id
  return <View><Text>{producto?.nombre}</Text><Link href="/carrito">Ir al carrito</Link></View>;
}`,
        caption: "`Stack` usa la navegación nativa de cada sistema, con sus animaciones y gestos.",
      },
      {
        type: "p",
        text: "`<Link href=\"/carrito\">` pone la pantalla del carrito encima de la pila al tocarlo. Desde código usas `router.push(\"/producto/42\")` para apilar, `router.back()` para volver y `router.replace()` para cambiar la pantalla actual sin dejar rastro, como tras un login.",
      },
      {
        type: "check",
        question: "Estás en Catálogo → Producto 7 → Carrito. Llamas a `router.back()` dos veces. ¿Dónde quedas?",
        options: ["En Producto 7.", "En Catálogo.", "La app se cierra."],
        answer: 1,
        explanation: "Cada `back()` saca la pantalla de arriba: primero el Carrito, después Producto 7. Queda Catálogo, que estaba abajo de todo. La pila nunca queda vacía mientras la app esté abierta.",
      },
      { type: "h2", text: "Parámetros: el id, no el objeto" },
      {
        type: "p",
        text: "Es tentador pasarle al detalle el producto entero como parámetro. No lo hagas: los parámetros forman parte de la dirección de la pantalla y deben ser pequeños y de texto. Pasa el `id` y deja que la pantalla busque los datos, idealmente desde una caché que ya los tenga.",
      },
      {
        type: "compare",
        caption: "Dos formas de abrir el detalle de un producto",
        columns: ["Pasar el objeto entero", "Pasar solo el id"],
        rows: [
          { label: "Si se abre desde un enlace o notificación", values: ["No hay objeto: la pantalla falla", "Funciona igual: busca por id"] },
          { label: "Si el precio cambió", values: ["Muestra el precio viejo", "Muestra el dato actual"] },
          { label: "Tamaño de la ruta", values: ["Enorme", "`/producto/42`"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los parámetros pueden llegar desde fuera de la app, por un enlace. Trátalos como datos no confiables: valida su formato antes de usarlos y nunca dejes que un parámetro, por sí solo, confirme algo importante como un pago.",
      },
      {
        type: "try",
        prompt: "Estás en Catálogo → Producto 7 → Carrito y llamas a `router.navigate(\"/producto/7\")`. En React Navigation, `navigate` vuelve a una pantalla si ya está en la pila. ¿Cómo queda la pila?",
        answer: "Queda Catálogo → Producto 7: `navigate` encuentra Producto 7 en la pila y saca lo que tiene encima, el Carrito. En cambio, `push` habría apilado un segundo Producto 7 arriba del Carrito.",
      },
      {
        type: "check",
        question: "Una notificación dice «Tu pedido 815 está en camino» y al tocarla debe abrir el seguimiento. ¿Qué ruta es mejor?",
        options: [
          "`/pedido/815/seguimiento`, y la pantalla busca el pedido con ese id.",
          "Una ruta con todo el pedido convertido a texto como parámetro, para no tener que buscarlo.",
          "Abrir siempre el inicio y que el usuario busque su pedido.",
        ],
        answer: 0,
        explanation: "Con el id en la ruta, la pantalla funciona igual desde la app, desde una notificación o desde un enlace. Meter el pedido entero hace la ruta enorme y muestra datos que pueden estar desactualizados.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya navegas con una pila. Casi todas las apps suman pestañas abajo, ventanas que aparecen por encima y pantallas que solo se ven con sesión iniciada. Eso es lo que vas a armar en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Una pila guarda las pantallas abiertas: abrir apila, volver saca la de arriba.",
      "En Expo Router cada archivo de `app/` es una pantalla y `_layout.tsx` decide cómo se organizan.",
      "Navega con `Link`, `router.push`, `router.back`, `router.replace` y `router.navigate`.",
      "Pasa ids como parámetros, no objetos, y valídalos: pueden llegar desde un enlace.",
    ],
    practice: ["react-native-reducer-pila-navegacion"],
  },
  {
    slug: "react-native-tabs-modales-y-rutas-protegidas",
    title: "Pestañas, modales y rutas protegidas",
    summary: "Organiza tu app con pestañas que guardan su historial, abre modales para tareas cortas y separa las pantallas con y sin sesión.",
    skillId: "react-native",
    level: "intermedio",
    minutes: 8,
    module: "Navegar entre pantallas",
    objective: "organizar una app con pestañas, abrir modales y mostrar pantallas distintas según haya sesión o no.",
    blocks: [
      {
        type: "p",
        text: "La app de la cafetería crece: abajo quieres tres pestañas (Inicio, Pedidos, Perfil). El carrito debería aparecer por encima, como una hoja que se cierra con un gesto. Y quien no inició sesión solo debería ver la pantalla de login.",
      },
      {
        type: "term",
        term: "Grupo de rutas",
        definition: "una carpeta con el nombre entre paréntesis, como `(tabs)`, que agrupa pantallas con su propio layout sin agregar nada a la ruta.",
      },
      { type: "h2", text: "Pestañas con su propio historial" },
      {
        type: "code",
        lang: "text",
        code: `app/
├── _layout.tsx        # pila raíz: decide qué grupos se ven
├── login.tsx
├── carrito.tsx        # se muestra como modal
└── (tabs)/
    ├── _layout.tsx    # <Tabs />: barra inferior
    ├── index.tsx      # Inicio  → "/"
    ├── pedidos.tsx    # "/pedidos"
    └── perfil.tsx     # "/perfil"`,
        caption: "El grupo `(tabs)` arma la barra de pestañas; los paréntesis no aparecen en la ruta.",
      },
      {
        type: "p",
        text: "Dentro de `(tabs)/_layout.tsx` devuelves `<Tabs />` en lugar de `<Stack />`, y cada archivo del grupo es una pestaña. El grupo completo vive dentro de la pila raíz, así que desde cualquier pestaña puedes apilar el detalle de un producto encima.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio con tres puertas de entrada, una por pestaña. Detrás de cada puerta hay un pasillo con su propio recorrido. Si sales por una puerta y entras por otra, al volver a la primera sigues en el punto del pasillo donde estabas.",
      },
      {
        type: "term",
        term: "Modal",
        definition: "una pantalla que aparece por encima de la actual, desde abajo, para una tarea corta. Se cierra y vuelves exactamente a donde estabas.",
      },
      {
        type: "check",
        question: "¿Qué conviene mostrar como modal en la app de la cafetería?",
        options: [
          "El catálogo completo, que es la pantalla principal y conviene tenerlo siempre encima de todo.",
          "Los filtros del catálogo o el carrito: tareas cortas que terminan y vuelven a lo anterior.",
          "La pestaña de Perfil, porque el usuario la abre seguido y así no pierde la pestaña en la que estaba.",
        ],
        answer: 1,
        explanation: "Un modal es para una tarea corta y autocontenida: elegir filtros, revisar el carrito, compartir. El flujo principal va en pantallas normales y pestañas.",
      },
      { type: "h2", text: "Pantallas solo con sesión" },
      {
        type: "p",
        text: "Revisar en cada pantalla si hay sesión es repetitivo y fácil de olvidar. Expo Router permite declararlo una sola vez en el layout raíz con `Stack.Protected`: un grupo de pantallas solo existe si su condición (`guard`) es verdadera.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `export default function RootLayout() { // app/_layout.tsx
  const { usuario, cargando } = useSesion();
  if (cargando) return null; // mientras tanto sigue visible la pantalla de inicio
  return (
    <Stack>
      <Stack.Protected guard={!!usuario}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="carrito" options={{ presentation: "modal" }} />
      </Stack.Protected>
      <Stack.Protected guard={!usuario}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}`,
        caption: "Al cambiar la sesión, las pantallas que dejaron de estar permitidas se quitan solas.",
      },
      {
        type: "p",
        text: "Cuando el usuario cierra sesión, `usuario` pasa a `null`: las pestañas y el carrito desaparecen de la pila y queda el login. Esto protege la navegación, no los datos: el servidor igual tiene que rechazar pedidos sin una sesión válida.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las pantallas de una pila no se desmontan al apilar otra encima. Si una pantalla debe refrescar datos o pausar un video al volver a verse o al quedar tapada, usa `useFocusEffect`: corre al ganar el foco y limpia al perderlo.",
      },
      {
        type: "try",
        prompt: "Un formulario de reseña largo se pierde si el usuario vuelve atrás sin querer. ¿Desactivarías el gesto de volver? ¿Qué harías?",
        answer: "No conviene desactivar el gesto: rompe lo que el usuario espera en iOS y el botón Atrás en Android. Mejor pedir confirmación solo si hay cambios sin guardar, con `usePreventRemove` de React Navigation, o guardar un borrador.",
      },
      {
        type: "check",
        question: "Un usuario cierra sesión y aprieta el botón Atrás de Android. Con `Stack.Protected`, ¿qué ve?",
        options: [
          "La pestaña de Pedidos de la sesión anterior, porque Atrás siempre vuelve a la última pantalla vista.",
          "No vuelve a pantallas protegidas: ya no están en la pila, así que sale de la app o queda en el login.",
          "Un error, porque la pila quedó vacía y Expo Router no sabe a qué pantalla volver sin sesión.",
        ],
        answer: 1,
        explanation: "Al cambiar el `guard`, Expo Router saca de la pila las pantallas que ya no están permitidas. No quedan pantallas de la sesión anterior para volver a ellas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La estructura de la app ya está. Ahora toca llenarla con datos reales. En el próximo módulo vas a pedir datos a un servidor de una forma que aguanta las redes móviles.",
      },
    ],
    keyTakeaways: [
      "Un grupo `(tabs)` con `<Tabs />` arma la barra inferior; cada pestaña conserva su historial.",
      "Los modales son para tareas cortas: filtros, carrito, compartir.",
      "`Stack.Protected` muestra u oculta grupos de pantallas según la sesión, en un solo lugar.",
      "Proteger la navegación no protege los datos: el servidor siempre valida la sesión.",
    ],
  },
  {
    slug: "react-native-datos-remotos-con-tanstack-query",
    title: "Pedir datos al servidor con TanStack Query",
    summary: "Carga datos de una API con useQuery: caché, estados de carga y error, reintentos y actualizaciones optimistas que ocultan la latencia.",
    skillId: "react-native",
    level: "intermedio",
    minutes: 8,
    module: "Datos y dispositivo",
    objective: "cargar datos de una API con `useQuery`, mostrar carga y error, y actualizar la pantalla al instante tras un cambio.",
    blocks: [
      {
        type: "p",
        text: "Tu pantalla de pedidos hace `fetch` dentro de un `useEffect`. Funciona, pero cada vez que entras a la pantalla vuelve a cargar desde cero, si sales antes de que termine queda un pedido en el aire, y si falla la red no hay forma de reintentar. Escribir todo eso a mano en cada pantalla es mucho código repetido.",
      },
      {
        type: "term",
        term: "Caché del servidor",
        definition: "una copia local de datos que viven en el servidor, como tus pedidos. Sirve para mostrarlos al instante, sabiendo que pueden estar algo desactualizados.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la pizarra de precios de una cafetería. El encargado no llama al proveedor cada vez que alguien pregunta un precio: mira la pizarra y la actualiza cada cierto tiempo. TanStack Query es ese encargado: responde con lo que tiene y renueva en segundo plano cuando hace falta.",
      },
      { type: "h2", text: "Tres tipos de estado" },
      {
        type: "compare",
        caption: "No todo el estado es igual: cada tipo tiene su herramienta",
        columns: ["Ejemplo", "Herramienta"],
        rows: [
          { label: "Estado de la pantalla", values: ["Texto de un buscador, modal abierto", "`useState`"] },
          { label: "Estado global del cliente", values: ["Sesión, preferencias, carrito local", "Context o una librería de estado global como Zustand"] },
          { label: "Datos del servidor", values: ["Productos, pedidos, perfil", "TanStack Query"] },
        ],
      },
      {
        type: "code",
        lang: "tsx",
        code: `import { useQuery } from "@tanstack/react-query";

export function usePedidos() {
  return useQuery({
    queryKey: ["pedidos"],
    queryFn: async ({ signal }) => {
      const res = await fetch(\`\${API_URL}/pedidos\`, { signal });
      if (!res.ok) throw new Error(\`Error \${res.status}\`);
      return (await res.json()) as Pedido[];
    },
    staleTime: 60_000, // durante un minuto, los datos se consideran frescos
  });
}
// En la pantalla: const { data, isPending, isError, refetch } = usePedidos();`,
        caption: "Una clave para identificar los datos y una función que los trae.",
      },
      {
        type: "term",
        term: "Query key",
        definition: "la etiqueta que identifica unos datos en la caché, como `[\"pedidos\"]` o `[\"producto\", 42]`. Dos pantallas con la misma clave comparten los mismos datos.",
      },
      {
        type: "p",
        text: "La librería guarda el resultado con esa clave. Si otra pantalla pide lo mismo, recibe la copia al instante. Si dos piden a la vez, se hace un solo pedido. Si falla, reintenta. Y como el `signal` llega a `fetch`, si sales de la pantalla el pedido se cancela.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`fetch` no falla con un error 404 o 500: solo rechaza la promesa si no hay red. Por eso el código revisa `res.ok` y lanza un error. Sin esa línea, la pantalla mostraría «éxito» con una respuesta de error.",
      },
      {
        type: "check",
        question: "El servidor responde 500 y tu pantalla muestra una lista vacía en lugar del mensaje de error. ¿Qué falta en la `queryFn`?",
        options: [
          "Revisar `res.ok` y lanzar un error si es `false`.",
          "Poner `staleTime: 0` para que la query vuelva a pedir los datos.",
          "Cambiar la query key para que la caché no guarde la respuesta vacía.",
        ],
        answer: 0,
        explanation: "`fetch` considera que un 500 es una respuesta válida. Si no lanzas un error, TanStack Query no sabe que falló y no muestra error ni reintenta.",
      },
      { type: "h2", text: "Cambios que se ven al instante" },
      {
        type: "p",
        text: "En el móvil, cada pedido puede tardar uno o dos segundos. Si al marcar un favorito esperas la respuesta, la app se siente lenta. Con `useMutation` puedes hacer una **actualización optimista**: cambias la caché de inmediato, y si el servidor falla, vuelves al valor anterior.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "`onMutate`: guardas el valor actual y escribes el nuevo en la caché.",
          "`onError`: si falló, restauras el valor guardado y avisas al usuario.",
          "`onSettled`: invalidas la query para traer el dato real del servidor.",
        ],
      },
      {
        type: "try",
        prompt: "¿Usarías una actualización optimista para «dar me gusta» a un producto? ¿Y para «pagar el pedido»?",
        answer: "Para el «me gusta», sí: si falla, revertir es inofensivo. Para pagar, no: mostrar «pagado» antes de que el servidor lo confirme puede engañar al usuario. Ahí conviene un estado de «procesando» y esperar la confirmación.",
      },
      {
        type: "check",
        question: "Entras al detalle de un producto que ya viste en la lista hace 20 segundos, con `staleTime` de un minuto. ¿Qué pasa?",
        options: [
          "Se muestra una pantalla de carga hasta que llega la respuesta, porque cada pantalla pide sus propios datos.",
          "Se muestran los datos de la caché al instante y no se vuelve a pedir, porque siguen frescos.",
          "Da error porque los datos de la caché ya se usaron en la lista y no se pueden compartir.",
        ],
        answer: 1,
        explanation: "Dentro del `staleTime` los datos se consideran frescos: se muestran desde la caché sin pedir de nuevo. Pasado ese tiempo, se mostrarían igual al instante y se revalidarían en segundo plano.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya pides datos con caché y reintentos. Pero en el móvil la red se corta en un ascensor y la app pasa horas en segundo plano. En la próxima lección vas a conectar TanStack Query con la red y el ciclo de vida del teléfono.",
      },
    ],
    keyTakeaways: [
      "Separa el estado de la pantalla, el global del cliente y la caché de datos del servidor.",
      "`useQuery` con una query key cachea, deduplica, reintenta y cancela pedidos por ti.",
      "Revisa siempre `res.ok`: `fetch` no falla con respuestas 4xx o 5xx.",
      "Las actualizaciones optimistas ocultan la latencia en acciones fáciles de revertir.",
    ],
  },
  {
    slug: "react-native-red-movil-y-ciclo-de-vida",
    title: "Redes que fallan y apps que se duermen",
    summary: "Prepara tu app para perder la conexión, volver de segundo plano, poner tiempos límite y reintentar sin duplicar un pago.",
    skillId: "react-native",
    level: "intermedio",
    minutes: 8,
    module: "Datos y dispositivo",
    objective: "preparar tu app para perder la conexión, volver de segundo plano y reintentar sin duplicar operaciones.",
    blocks: [
      {
        type: "p",
        text: "Una clienta abre la app en el metro, sin señal: ve una pantalla de error. Sale de la app, vuelve dos horas después y los pedidos que ve son los de la mañana. Más tarde, con una red mala, toca «Pagar», la app tarda, toca otra vez… y le cobran dos veces.",
      },
      {
        type: "term",
        term: "AppState",
        definition: "la API de React Native que te dice si la app está activa en pantalla o en segundo plano, y te avisa cuando cambia.",
      },
      { type: "h2", text: "Conectar la librería con el teléfono" },
      {
        type: "p",
        text: "En el navegador, TanStack Query sabe solo cuándo hay red y cuándo la pestaña vuelve a estar visible. En React Native tienes que decírselo tú, una vez, al iniciar la app: la conexión real la da `NetInfo` y el «volver a la app» lo da `AppState`.",
      },
      {
        type: "code",
        lang: "ts",
        code: `import NetInfo from "@react-native-community/netinfo";
import { focusManager, onlineManager } from "@tanstack/react-query";
import { AppState } from "react-native";

// Sin red, las consultas se pausan en lugar de fallar; vuelven solas al reconectar
onlineManager.setEventListener((setOnline) =>
  NetInfo.addEventListener((estado) => setOnline(!!estado.isConnected))
);

// Volver a primer plano cuenta como "foco": revalida los datos viejos
AppState.addEventListener("change", (estado) => {
  focusManager.setFocused(estado === "active");
});`,
        caption: "Dos conexiones que hacen que la caché reaccione a la red y al ciclo de vida.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un cartero que, si encuentra la calle cortada, guarda las cartas y vuelve cuando la abren, en lugar de tirarlas. Y cuando regresas de vacaciones, revisa si hay correspondencia nueva antes de que preguntes.",
      },
      {
        type: "check",
        question: "Con esta configuración, el usuario vuelve a la app después de tres horas. ¿Qué pasa con la lista de pedidos?",
        options: [
          "Muestra los datos de hace tres horas para siempre, porque ya están guardados en la caché y nadie los invalidó.",
          "Muestra lo que tenía y, como los datos ya no están frescos, los vuelve a pedir en segundo plano.",
          "Borra la lista y muestra una pantalla de carga vacía hasta que el servidor responda de nuevo.",
        ],
        answer: 1,
        explanation: "Al pasar a `active`, `focusManager` avisa que la app recuperó el foco. Las consultas con datos más viejos que su `staleTime` se revalidan, mientras se sigue viendo lo anterior.",
      },
      { type: "h2", text: "Diseñar para la peor red" },
      {
        type: "list",
        items: [
          "**Tiempo límite:** en una red mala, un pedido puede quedar colgado. `AbortSignal.timeout(15_000)` lo corta a los 15 segundos.",
          "**Reintentos con cuidado:** reintenta solo operaciones que se pueden repetir sin efecto doble.",
          "**Estados honestos:** muestra datos guardados con un aviso de «sin conexión», o un error con botón de reintentar, nunca una pantalla en blanco.",
          "**Pide poco:** paginación y solo los campos necesarios; cada kilobyte cuesta datos y batería.",
        ],
      },
      {
        type: "term",
        term: "Idempotente",
        definition: "una operación que da el mismo resultado si la haces una o varias veces. Leer un pedido lo es; cobrar un pedido, no, salvo que la protejas.",
      },
      {
        type: "p",
        text: "Para pagos y otras acciones delicadas, la app genera una **clave de idempotencia** única por intento y la envía en un encabezado (header) del pedido HTTP. Si el pedido se repite por un reintento o un doble toque, el servidor ve la misma clave y no cobra dos veces. Además, desactiva el botón mientras se procesa.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En segundo plano, el sistema puede cerrar tu app sin avisar para liberar memoria. Todo lo que estaba solo en memoria se pierde: un formulario largo a medio llenar, el paso de un checkout. Guarda esos borradores en el almacenamiento del teléfono.",
      },
      {
        type: "try",
        prompt: "Tu app tiene la versión 2.0 en las tiendas, pero muchos usuarios siguen con la 1.6 porque no actualizan. Cambias un campo de la API. ¿Qué puede pasar y cómo lo evitas?",
        answer: "Los usuarios de la 1.6 esperan el campo viejo y su app puede romperse. En móvil conviven varias versiones durante meses, así que el servidor debe seguir aceptando el formato anterior un tiempo, o la app debe pedir una actualización obligatoria.",
      },
      {
        type: "check",
        question: "¿Cuál de estos pedidos es seguro reintentar automáticamente sin ninguna protección extra?",
        options: [
          "`POST /pagos` para cobrar el pedido del cliente.",
          "`GET /pedidos` para leer la lista de pedidos.",
          "`POST /pedidos` para crear un pedido nuevo.",
        ],
        answer: 1,
        explanation: "Leer es idempotente: repetirlo no cambia nada. Cobrar o crear un pedido dos veces sí causa daño, así que necesitan una clave de idempotencia antes de reintentarse.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes que la memoria se pierde cuando el sistema cierra la app. En la próxima lección vas a ver dónde guardar datos en el teléfono y qué opción usar para cada tipo de dato.",
      },
    ],
    keyTakeaways: [
      "Conecta TanStack Query con `NetInfo` y `AppState` para pausar sin red y revalidar al volver.",
      "Pon tiempos límite a los pedidos: en una red mala pueden quedar colgados.",
      "Reintenta solo lo idempotente, o protégelo con una clave de idempotencia.",
      "El sistema puede cerrar tu app en segundo plano: guarda los borradores importantes.",
    ],
  },
  {
    slug: "react-native-guardar-datos-en-el-telefono",
    title: "Guardar datos en el teléfono",
    summary: "Elige dónde guardar cada dato: AsyncStorage, MMKV, SQLite, almacenamiento seguro o archivos, y abre la app con datos aunque no haya red.",
    skillId: "react-native",
    level: "intermedio",
    minutes: 8,
    module: "Datos y dispositivo",
    objective: "elegir entre AsyncStorage, MMKV, SQLite, almacenamiento seguro y archivos según el tipo de dato.",
    blocks: [
      {
        type: "p",
        text: "Cada vez que alguien abre la app, ve una pantalla vacía hasta que llegan los datos. Además olvida si eligió el modo oscuro, pierde el borrador de su reseña y le pide iniciar sesión otra vez. Todo eso se resuelve guardando datos en el teléfono, pero no todo dato va en el mismo lugar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en tu casa. Las llaves van en un cajón con llave, los papeles importantes en un archivador ordenado, las notas rápidas pegadas en la puerta del refrigerador y las cajas grandes en el depósito. Guardar todo en el refrigerador es posible, pero es mala idea.",
      },
      { type: "h2", text: "Las opciones y para qué sirve cada una" },
      {
        type: "term",
        term: "Clave-valor",
        definition: "una forma de guardar datos como en un diccionario: le das un nombre (la clave) y guardas un valor, como `\"tema\" → \"oscuro\"`.",
      },
      {
        type: "compare",
        caption: "Dónde guardar cada tipo de dato",
        columns: ["Para qué", "Ojo con"],
        rows: [
          { label: "AsyncStorage", values: ["Preferencias pequeñas, clave-valor simple", "Es lento con muchos datos y no está cifrado"] },
          { label: "MMKV", values: ["Clave-valor muy rápido; persistir la caché o una store", "No es para secretos sin una clave de cifrado segura"] },
          { label: "SQLite", values: ["Muchos datos con estructura: mensajes, catálogo", "Tienes que diseñar tablas y migraciones"] },
          { label: "Almacenamiento seguro", values: ["Tokens y secretos pequeños", "Solo valores chicos"] },
          { label: "Archivos", values: ["Fotos, PDFs, descargas", "Guarda en la base solo la ruta del archivo"] },
        ],
      },
      {
        type: "p",
        text: "**MMKV** (`react-native-mmkv`) es una de las opciones más usadas en apps nuevas: lee y escribe de forma síncrona, sin `await`, y es mucho más rápido que AsyncStorage. Ideal para preferencias y para guardar la caché de datos entre aperturas.",
      },
      {
        type: "code",
        lang: "ts",
        code: `import { createMMKV } from "react-native-mmkv";

export const storage = createMMKV();

storage.set("tema", "oscuro");
storage.set("vecesAbierta", 12);

const tema = storage.getString("tema");          // "oscuro"
const veces = storage.getNumber("vecesAbierta"); // 12
storage.remove("tema");`,
        caption: "Lecturas y escrituras síncronas: puedes leer la preferencia antes de dibujar la pantalla.",
      },
      {
        type: "check",
        question: "Tu app guarda el token de sesión en AsyncStorage. ¿Qué problema tiene?",
        options: [
          "Ninguno: AsyncStorage es el lugar indicado para tokens porque solo tu app puede leer esos datos.",
          "AsyncStorage no está cifrado: el token debería ir en el almacenamiento seguro (Keychain o Keystore).",
          "AsyncStorage borra los datos al cerrar la app, así que el usuario tendría que iniciar sesión cada vez.",
        ],
        answer: 1,
        explanation: "AsyncStorage guarda texto sin cifrar en un archivo. En un teléfono comprometido o en una copia de seguridad se puede leer. Los tokens van en el almacenamiento seguro del sistema, que verás en la lección de seguridad.",
      },
      { type: "h2", text: "SQLite y abrir la app con datos" },
      {
        type: "p",
        text: "Para un catálogo de miles de productos con búsqueda y filtros, un clave-valor se queda corto. `expo-sqlite` te da una base de datos SQL completa dentro del teléfono: tablas, índices y consultas. Puedes usarla directamente o con un ORM como Drizzle.",
      },
      {
        type: "code",
        lang: "ts",
        code: `import * as SQLite from "expo-sqlite";

const db = await SQLite.openDatabaseAsync("cafeteria.db");
await db.execAsync("CREATE TABLE IF NOT EXISTS producto (id TEXT PRIMARY KEY, nombre TEXT, precio REAL)");
await db.runAsync("INSERT OR REPLACE INTO producto VALUES (?, ?, ?)", "p1", "Capuchino", 2500);
const baratos = await db.getAllAsync("SELECT * FROM producto WHERE precio < ?", 3000);`,
        caption: "Los `?` reciben los valores aparte: así nunca armas SQL pegando texto del usuario.",
      },
      {
        type: "p",
        text: "Otra técnica muy útil: **persistir la caché** de TanStack Query en MMKV con sus paquetes de persistencia. Así, al abrir la app se ven los últimos datos conocidos al instante, aunque no haya red, y se actualizan en segundo plano.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si cambias la forma de los datos guardados entre versiones, la app nueva puede leer datos viejos con otra estructura y romperse. Las herramientas de persistencia permiten indicar una versión de la caché (`buster`); cámbiala cuando cambie la forma de los datos.",
      },
      {
        type: "try",
        prompt: "Clasifica: el idioma elegido, 5.000 mensajes de un chat, el refresh token, las fotos que sacó el usuario. ¿Dónde guardas cada uno?",
        answer: "Idioma: MMKV o AsyncStorage. Mensajes: SQLite, porque son muchos y necesitas buscar y ordenar. Refresh token: almacenamiento seguro. Fotos: sistema de archivos, guardando la ruta en SQLite si las listas.",
      },
      {
        type: "check",
        question: "Tu app muestra la última lista de pedidos al abrirse sin red, pero después de una actualización empieza a cerrarse al arrancar. ¿Qué sospechas primero?",
        options: [
          "Que la caché guardada tiene la forma vieja de los datos y la versión nueva no la entiende.",
          "Que SQLite dejó de existir en el teléfono después de la actualización del sistema operativo.",
          "Que el usuario desactivó el modo oscuro y la app no encuentra los colores del tema guardado.",
        ],
        answer: 0,
        explanation: "Es un error clásico al persistir datos: la app nueva lee estructuras antiguas. Invalidar la caché persistida al cambiar su forma (con el `buster`) lo evita.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes leer datos sin red. Falta lo difícil: que el usuario pueda **escribir** sin red, y que esos cambios lleguen al servidor sin perderse ni duplicarse. Eso es una app offline-first.",
      },
    ],
    keyTakeaways: [
      "Cada dato tiene su lugar: clave-valor, SQLite, almacenamiento seguro o archivos.",
      "MMKV es un clave-valor síncrono y rápido, ideal para preferencias y para persistir la caché.",
      "SQLite sirve para muchos datos estructurados; usa parámetros `?`, nunca SQL armado con texto.",
      "Nunca guardes tokens en AsyncStorage ni en MMKV sin cifrar.",
    ],
  },
  {
    slug: "react-native-apps-offline-first",
    title: "Apps que funcionan sin conexión",
    summary: "Diseña una app offline-first: cola de cambios pendientes, compactación, ids generados en el teléfono y una estrategia para conflictos.",
    skillId: "react-native",
    level: "avanzado",
    minutes: 9,
    module: "Datos y dispositivo",
    objective: "diseñar una cola de cambios pendientes, compactarla y sincronizarla sin duplicados ni pérdidas.",
    blocks: [
      {
        type: "p",
        text: "Un técnico que repara aires acondicionados usa tu app en sótanos sin señal. Carga notas, marca tareas como hechas y borra otras. Si la app muestra un error cada vez que no hay red, no le sirve. Si guarda los cambios y nunca los envía, peor: el jefe cree que no trabajó.",
      },
      {
        type: "term",
        term: "Offline-first",
        definition: "un diseño donde la app usa primero los datos del teléfono, funciona igual sin red y sincroniza con el servidor cuando hay conexión.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como anotar los pedidos en una libreta cuando se corta el sistema de la caja. Atiendes igual, y cuando vuelve el sistema, cargas lo anotado. Si un cliente pidió un café y después lo cambió por un té, cargas solo el té.",
      },
      { type: "h2", text: "La cola de cambios pendientes" },
      {
        type: "diagram",
        caption: "El cambio se ve al instante en la app; la cola lo lleva al servidor cuando puede.",
        layout: "flow",
        nodes: [
          { label: "El usuario edita", sub: "marca una tarea" },
          { label: "Se guarda local", sub: "la pantalla cambia ya" },
          { label: "Entra en la cola", sub: "persistida en el teléfono", highlight: true },
          { label: "Vuelve la red", sub: "se envía en orden" },
          { label: "Sale de la cola", sub: "cuando el servidor confirma" },
        ],
      },
      {
        type: "p",
        text: "La cola tiene que estar guardada en el teléfono, no solo en memoria: si el sistema cierra la app con cambios pendientes, al volver siguen ahí. Y cada operación se quita de la cola solo cuando el servidor confirmó que la recibió.",
      },
      {
        type: "term",
        term: "Compactar la cola",
        definition: "juntar las operaciones de un mismo elemento en la mínima cantidad posible antes de enviarlas, para no mandar trabajo inútil.",
      },
      {
        type: "list",
        items: [
          "Crear una nota y después editarla equivale a crearla con el texto final.",
          "Crear una nota y después borrarla equivale a no hacer nada: el servidor nunca supo de ella.",
          "Editar dos veces equivale a una sola edición con los cambios combinados.",
          "Editar y después borrar equivale a solo borrar.",
        ],
      },
      {
        type: "check",
        question: "Sin red, el técnico crea la nota A, la edita y la borra. También edita la nota B, que ya existía. ¿Qué debe enviar la cola compactada?",
        options: [
          "Las cuatro operaciones, en orden, para que el servidor repita exactamente lo que pasó.",
          "Solo la edición de B: la nota A nació y murió sin que el servidor la conociera.",
          "Un borrado de A y la edición de B, porque el servidor necesita saber que A ya no existe.",
        ],
        answer: 1,
        explanation: "Crear y borrar la misma nota sin haber sincronizado se cancela. Enviar un borrado de A haría que el servidor busque algo que nunca existió. Solo queda la edición de B.",
      },
      { type: "h2", text: "Enviar sin duplicar" },
      {
        type: "code",
        lang: "ts",
        code: `async function sincronizar(cola: Operacion[]) {
  for (const op of cola) {
    const res = await fetch(\`\${API_URL}/sync\`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": op.clave },
      body: JSON.stringify(op),
    });
    if (res.status === 409) await resolverConflicto(op, await res.json());
    else if (!res.ok) throw new Error("Sincronización interrumpida"); // se reintenta más tarde
    await quitarDeLaCola(op.clave);
  }
}`,
        caption: "Cada operación lleva su clave de idempotencia: reintentarla nunca la duplica.",
      },
      {
        type: "p",
        text: "Dos detalles importantes. Primero, los ids de las notas nuevas se generan en el teléfono como UUID (identificadores aleatorios que prácticamente nunca se repiten), así una nota creada sin red ya tiene identidad. Segundo, la clave de idempotencia: si la red cae justo después de que el servidor guardó la nota, el reintento no crea una copia.",
      },
      {
        type: "term",
        term: "Conflicto",
        definition: "cuando dos dispositivos cambian el mismo dato sin conexión y, al sincronizar, el servidor recibe dos versiones distintas.",
      },
      {
        type: "compare",
        caption: "Estrategias de conflicto, de la más simple a la más cuidadosa",
        columns: ["Cómo funciona", "Cuándo sirve"],
        rows: [
          { label: "Última escritura gana", values: ["Se queda el cambio que llegó último", "Datos poco importantes, como un «me gusta»"] },
          { label: "Control de versión", values: ["El servidor responde con error 409 (conflicto) si la versión no coincide", "Cuando el usuario puede decidir o fusionar"] },
          { label: "Fusión por campo", values: ["Cada campo conserva su cambio más reciente", "Formularios donde cada persona edita partes distintas"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Prueba en condiciones reales: modo avión a mitad de una operación, cerrar la app a la fuerza con la cola llena y dos teléfonos editando lo mismo. Los errores de sincronización casi nunca aparecen probando con wifi en tu escritorio.",
      },
      {
        type: "try",
        prompt: "Una app de historias clínicas y una app de listas de compras compartidas. ¿Qué estrategia de conflictos elegirías para cada una?",
        answer: "Historias clínicas: control de versión, para que nadie pise un cambio sin verlo; perder un dato médico es grave. Lista de compras: fusión por campo o incluso última escritura gana, porque perder un cambio menor cuesta poco.",
      },
      {
        type: "check",
        question: "La red cae justo después de que el servidor guardó una nota nueva, y la app no recibió la respuesta. Al reintentar, ¿qué evita que se cree una nota duplicada?",
        options: [
          "Esperar más tiempo antes de reintentar, para darle al servidor la oportunidad de avisar que ya guardó la nota.",
          "Enviar la misma clave de idempotencia y el mismo id generado en el teléfono: el servidor reconoce que ya la tiene.",
          "Borrar la cola y empezar de nuevo, pidiéndole al usuario que vuelva a escribir la nota cuando haya buena señal.",
        ],
        answer: 1,
        explanation: "El servidor ve una clave que ya procesó y devuelve el resultado anterior sin crear nada. Esperar no cambia nada, y borrar la cola pierde los cambios del usuario.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Si tu app vive de esto, existen motores de sincronización que lo resuelven por ti, como PowerSync o WatermelonDB. Ahora vas a salir de los datos para usar el hardware del teléfono: cámara, ubicación y notificaciones, pidiendo permisos bien.",
      },
    ],
    keyTakeaways: [
      "Offline-first: la app usa los datos locales primero y sincroniza cuando hay red.",
      "Los cambios van a una cola persistida, compactada y que se vacía solo con la confirmación del servidor.",
      "Ids generados en el teléfono y claves de idempotencia evitan duplicados al reintentar.",
      "Elige la estrategia de conflictos según lo que cuesta perder un cambio.",
    ],
    practice: ["react-native-compactar-cola-offline"],
  },
  {
    slug: "react-native-permisos-y-apis-del-dispositivo",
    title: "Permisos y APIs del dispositivo",
    summary: "Usa ubicación, cámara y notificaciones pidiendo permisos en el momento justo, maneja un «no» y escribe código por plataforma solo si hace falta.",
    skillId: "react-native",
    level: "intermedio",
    minutes: 9,
    module: "Datos y dispositivo",
    objective: "pedir un permiso en el momento justo, manejar un «no» y escribir código distinto por plataforma solo cuando hace falta.",
    blocks: [
      {
        type: "p",
        text: "Al abrir tu app por primera vez aparecen cuatro ventanas seguidas: «¿Permitir ubicación?», «¿Cámara?», «¿Notificaciones?», «¿Contactos?». La mayoría de la gente toca «No» en todas y algunos desinstalan la app ahí mismo.",
      },
      {
        type: "term",
        term: "Permiso",
        definition: "la autorización que el usuario le da a una app para usar algo sensible del teléfono, como la cámara o la ubicación. Se puede negar o quitar en cualquier momento.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como pedir prestado el auto a un amigo. Si se lo pides el primer día que lo conoces, sin explicar para qué, te dice que no. Si se lo pides cuando necesitas llevar algo pesado y le explicas por qué, es mucho más probable que acepte.",
      },
      { type: "h2", text: "Los estados de un permiso" },
      {
        type: "diagram",
        caption: "Si el permiso queda bloqueado, el sistema ya no muestra la ventana: solo queda ir a Ajustes.",
        layout: "flow",
        nodes: [
          { label: "Sin preguntar", sub: "nunca se pidió" },
          { label: "Se pide en contexto", sub: "ventana del sistema", highlight: true },
          { label: "Concedido o negado", sub: "se puede volver a pedir" },
          { label: "Bloqueado", sub: "solo desde Ajustes" },
        ],
      },
      {
        type: "p",
        text: "iOS muestra la ventana del sistema una sola vez por permiso; Android deja repetirla, pero después de un par de negativas deja de mostrarla. Las librerías de Expo te lo resumen en dos datos: `granted` (si está concedido) y `canAskAgain` (si todavía puedes preguntar).",
      },
      {
        type: "code",
        lang: "ts",
        code: `import * as Location from "expo-location";
import { Linking } from "react-native";

export async function ubicacionParaSucursales() {
  let permiso = await Location.getForegroundPermissionsAsync();
  if (!permiso.granted && permiso.canAskAgain) {
    permiso = await Location.requestForegroundPermissionsAsync(); // al tocar "Sucursales cercanas"
  }
  if (!permiso.granted) {
    if (!permiso.canAskAgain) ofrecerAjustes(() => Linking.openSettings());
    return null; // la app sigue: el usuario puede buscar por dirección
  }
  const pos = await Location.getCurrentPositionAsync();
  return { lat: pos.coords.latitude, lng: pos.coords.longitude };
}`,
        caption: "Consultar, pedir en contexto, ofrecer Ajustes si está bloqueado y seguir funcionando sin el permiso.",
      },
      {
        type: "check",
        question: "Un usuario negó la cámara dos veces en Android y ahora tu botón «Escanear» no muestra ninguna ventana. ¿Qué haces?",
        options: [
          "Llamas a `requestCameraPermissionsAsync()` en un bucle hasta que acepte, porque Android vuelve a mostrar la ventana cada tanto.",
          "Le explicas para qué sirve, le ofreces abrir los Ajustes con `Linking.openSettings()` y una alternativa, como escribir el código a mano.",
          "Cierras la app con un mensaje, porque sin cámara no puede usarla y en Android ya no hay forma de volver a dar el permiso.",
        ],
        answer: 1,
        explanation: "Con `canAskAgain` en `false`, el sistema ya no muestra la ventana. Lo único que puede reactivarlo es el usuario desde Ajustes. Mientras tanto, la app debe ofrecer otro camino.",
      },
      { type: "h2", text: "Pedir bien y declarar el propósito" },
      {
        type: "list",
        items: [
          "**Pide en contexto:** justo cuando el usuario toca la función que lo necesita.",
          "**Explica antes** con una pantalla propia si el beneficio no es obvio.",
          "**Pide lo mínimo:** ubicación aproximada si basta; mientras se usa la app antes que siempre.",
          "**Vuelve a comprobar** al regresar a la app: el permiso se puede quitar desde Ajustes.",
        ],
      },
      {
        type: "p",
        text: "En iOS, cada permiso necesita un texto que explique para qué lo usas; sin él la app se cierra al pedirlo y Apple la rechaza en la revisión. Con Expo no tocas los archivos nativos: lo declaras en `app.config.ts` mediante **config plugins**, que aplican esos cambios al generar los proyectos de iOS y Android.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// app.config.ts
export default {
  name: "Cafetería",
  plugins: [
    ["expo-location", { locationWhenInUsePermission: "Usamos tu ubicación para mostrarte las sucursales cercanas." }],
    ["expo-camera", { cameraPermission: "Usamos la cámara para escanear el QR de tu mesa." }],
  ],
};`,
        caption: "Los textos de propósito se declaran en la configuración, no editando Xcode a mano.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Desde Android 13, las notificaciones también piden permiso, igual que en iOS. Pídelo después de que el usuario haga algo que lo justifique, como su primer pedido: «¿Te avisamos cuando tu café esté listo?».",
      },
      { type: "h2", text: "Código por plataforma, solo si hace falta" },
      {
        type: "p",
        text: "A veces iOS y Android necesitan algo distinto. `Platform.OS` vale `\"ios\"` o `\"android\"`, y `Platform.select({ ios: …, android: … })` elige un valor. Si la diferencia es grande, puedes crear `Boton.ios.tsx` y `Boton.android.tsx`: al importar `./Boton` se usa el que corresponde. Antes de ramificar, busca un módulo de Expo que ya resuelva la diferencia.",
      },
      {
        type: "try",
        prompt: "Tu app de delivery quiere la ubicación «siempre», incluso con la app cerrada, para sugerir promociones. ¿Qué le dirías al equipo?",
        answer: "Que pidan solo la ubicación mientras se usa la app, al tocar «Usar mi ubicación». La ubicación siempre activa es más invasiva, las tiendas la revisan con lupa y la mayoría de los usuarios la niega. Las promociones pueden basarse en la dirección de entrega.",
      },
      {
        type: "check",
        question: "Tu app pide la cámara para escanear el QR de la mesa, pero en iOS se cierra justo al tocar «Escanear». En Android funciona. ¿Qué es lo más probable?",
        options: [
          "Falta declarar el texto de propósito de la cámara en `app.config.ts` y regenerar el build.",
          "iOS no permite usar la cámara en apps de React Native; solo funciona en apps hechas con Swift.",
          "Hay que pedir el permiso dos veces seguidas en iOS, porque la primera llamada solo prepara la cámara.",
        ],
        answer: 0,
        explanation: "Sin el texto de propósito, iOS cierra la app en cuanto se pide el permiso. Se declara con el config plugin de `expo-camera` y, como es un cambio nativo, requiere un build nuevo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya usas el hardware del teléfono. Antes de hacer animaciones fluidas, vas a mirar debajo del capó: cómo se conecta tu JavaScript con las vistas nativas y por qué eso decide si una app se siente rápida.",
      },
    ],
    keyTakeaways: [
      "Pide permisos en contexto, explica el porqué y solicita el alcance mínimo.",
      "Un permiso bloqueado ya no muestra la ventana: ofrece abrir Ajustes y una alternativa.",
      "Declara los textos de propósito con config plugins en `app.config.ts`.",
      "Usa `Platform.select` o archivos `.ios`/`.android` solo cuando la diferencia lo justifica.",
    ],
  },
  {
    slug: "react-native-como-funciona-por-dentro",
    title: "Cómo funciona por dentro: hilos y Nueva Arquitectura",
    summary: "Entiende qué pasa entre tu código y la pantalla: el hilo de JavaScript, el hilo de UI, Hermes, JSI y por qué una app se congela.",
    skillId: "react-native",
    level: "intermedio",
    minutes: 8,
    module: "Por dentro y con fluidez",
    objective: "explicar qué hacen el hilo de JavaScript y el de UI, y por qué bloquear uno congela la app.",
    blocks: [
      {
        type: "p",
        text: "Al tocar «Calcular total», tu app recorre 50.000 pedidos para armar un resumen. Durante un segundo entero la pantalla no responde: no puedes desplazarte ni tocar nada. No hay error, ningún mensaje. ¿Qué pasó?",
      },
      {
        type: "term",
        term: "Hilo",
        definition: "una fila de tareas que el procesador ejecuta de a una, en orden. Si una tarea tarda mucho, las que esperan detrás no avanzan.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cafetería con dos personas. Una toma los pedidos y decide qué hacer (el hilo de JavaScript). La otra está en la barra preparando y entregando (el hilo de UI). Si la de los pedidos se pone a contar todas las monedas de la caja, nadie toma pedidos nuevos, aunque la barra esté libre.",
      },
      { type: "h2", text: "Dos hilos que importan" },
      {
        type: "list",
        items: [
          "**Hilo de JavaScript:** corre tu código de React, los manejadores como `onPress` y la lógica. Usa el motor **Hermes**, hecho para móviles.",
          "**Hilo de UI (principal):** el del sistema; dibuja las vistas nativas y recibe los toques.",
          "**Hilos en segundo plano:** calculan el tamaño y la posición de cada vista a partir de tus estilos flexbox.",
        ],
      },
      {
        type: "term",
        term: "Hermes",
        definition: "el motor de JavaScript que usa React Native. Convierte tu código en un formato más rápido de cargar cuando se compila la app, lo que acelera el arranque.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// ❌ Bloquea el hilo de JavaScript: nada responde hasta que termine
<Pressable onPress={() => setResumen(calcularResumen(pedidos))}>
  <Text>Calcular total</Text>
</Pressable>

// ✅ Mejor: que lo calcule el servidor, o procesar menos datos,
// y mostrar un indicador mientras tanto
<Pressable onPress={() => pedirResumenAlServidor()}>
  <Text>Calcular total</Text>
</Pressable>`,
        caption: "JavaScript corre en un solo hilo: un cálculo largo frena los toques y lo que depende de JS.",
      },
      {
        type: "check",
        question: "Durante una animación que maneja JavaScript, la app procesa una respuesta grande del servidor. La animación da saltos. ¿Por qué?",
        options: [
          "Porque el hilo de JavaScript está ocupado y no calcula los cuadros de la animación a tiempo.",
          "Porque el hilo de UI no sabe dibujar animaciones mientras haya una petición de red abierta.",
          "Porque la respuesta del servidor llegó con error y React Native reinicia la animación cada vez.",
        ],
        answer: 0,
        explanation: "Si la animación depende del hilo de JavaScript, compite con todo lo demás que corre ahí. Por eso las animaciones fluidas se ejecutan en el hilo de UI, como verás en la próxima lección.",
      },
      { type: "h2", text: "La Nueva Arquitectura" },
      {
        type: "p",
        text: "Al principio, JavaScript y la parte nativa se comunicaban por un **puente**: cada mensaje se convertía a texto, se encolaba y se leía del otro lado. Funcionaba, pero era lento para cosas intensas, como un gesto que actualiza la pantalla muchas veces por segundo.",
      },
      {
        type: "term",
        term: "JSI",
        definition: "la interfaz que permite que JavaScript llame directamente a funciones nativas, incluso sin esperar, sin convertir cada mensaje a texto.",
      },
      {
        type: "p",
        text: "La **Nueva Arquitectura** reemplazó el puente por JSI y hoy es la única forma en que funciona React Native. Sobre JSI trabajan **Fabric**, el sistema que dibuja las vistas, y los **TurboModules**, módulos nativos (cámara, almacenamiento) que se cargan recién cuando los usas.",
      },
      {
        type: "diagram",
        caption: "Tu código describe la pantalla; Fabric, vía JSI, crea y actualiza las vistas nativas.",
        layout: "flow",
        nodes: [
          { label: "Tu componente React", sub: "hilo de JavaScript (Hermes)" },
          { label: "JSI", sub: "llamada directa, sin texto", highlight: true },
          { label: "Fabric", sub: "calcula qué vistas cambian" },
          { label: "Vistas nativas", sub: "hilo de UI dibuja" },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Al elegir una librería con código nativo, revisa que sea compatible con la Nueva Arquitectura y que tenga actividad reciente. Una que no lo es, hoy, está prácticamente abandonada y te va a frenar al actualizar.",
      },
      {
        type: "check",
        question: "Un compañero propone una librería nativa de mapas que no se actualiza hace años y solo funciona con el viejo puente. ¿Qué le dices?",
        options: [
          "Que está bien: el puente sigue disponible como opción por defecto y las librerías viejas funcionan sin cambios.",
          "Que es un riesgo: hoy React Native funciona solo con la Nueva Arquitectura; conviene una librería compatible y mantenida.",
          "Que da igual, porque las librerías nativas no afectan a JavaScript y React Native las adapta solo al compilar.",
        ],
        answer: 1,
        explanation: "La Nueva Arquitectura es la única disponible. Una librería que depende del puente no va a funcionar bien o va a bloquear las actualizaciones de tu proyecto.",
      },
      {
        type: "try",
        prompt: "Clasifica cada síntoma según el hilo que probablemente lo causa: (a) tocas un botón y tarda en reaccionar; (b) una lista con fotos enormes da tirones al desplazarse aunque no haya lógica.",
        answer: "(a) Hilo de JavaScript: el manejador o un render pesado lo tiene ocupado. (b) Hilo de UI: decodificar y dibujar imágenes enormes es trabajo de la parte nativa. Distinguirlos es el primer paso para arreglar el rendimiento.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con este mapa, lo que sigue encaja: las animaciones fluidas viven en el hilo de UI y el rendimiento consiste en mantener libres los dos hilos. En la próxima lección vas a animar con Reanimated.",
      },
    ],
    keyTakeaways: [
      "Tu JavaScript corre en un solo hilo con Hermes; un cálculo largo congela los toques.",
      "El hilo de UI dibuja las vistas nativas y recibe los toques; también hay que mantenerlo libre.",
      "La Nueva Arquitectura usa JSI para llamadas directas entre JavaScript y lo nativo.",
      "Fabric dibuja las vistas y los TurboModules cargan módulos nativos solo cuando se usan.",
    ],
  },
];

export default lessons;
