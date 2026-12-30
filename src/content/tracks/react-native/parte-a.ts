import type { Lesson } from "../../types";

/** React Native (formato guiado): lecciones 1–8. Ver docs/curriculum/react-native.md */
const lessons: Lesson[] = [
  {
    slug: "react-native-que-es-react-native",
    title: "Qué es React Native y por qué existe",
    summary: "Entiende qué problema resuelve React Native: una sola base de código en React para una app de verdad en iPhone y en Android.",
    skillId: "react-native",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué es React Native, en qué se diferencia de una página web y cuándo conviene usarlo.",
    blocks: [
      {
        type: "p",
        text: "Imagina que una cafetería de tu barrio te pide una app para pedir y pagar desde el celular. Algunos clientes tienen iPhone y otros, Android. Cada sistema tiene su propio lenguaje oficial: Swift para iPhone y Kotlin para Android. ¿Tienes que escribir la misma app dos veces?",
      },
      {
        type: "p",
        text: "Durante años la respuesta fue «sí»: dos equipos, dos códigos, dos veces los mismos errores. Otra opción era meter una página web dentro de una app, pero se notaba: los botones, el desplazamiento y los gestos no se sentían como en el resto del teléfono.",
      },
      {
        type: "term",
        term: "App nativa",
        definition: "una app que usa los botones, listas y pantallas propios del sistema del teléfono (iOS o Android), en lugar de dibujar una página web.",
      },
      { type: "h2", text: "La idea: escribes React, el teléfono pone sus piezas" },
      {
        type: "p",
        text: "**React Native** te deja escribir la app con React y JavaScript (o TypeScript), una sola vez. Cuando la app corre, cada componente que escribiste se convierte en una pieza nativa real: un texto de iOS en el iPhone y un texto de Android en el Android.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como una receta escrita una vez y cocinada en dos cocinas. Tú escribes «un plato de arroz con verduras»; cada cocina lo prepara con sus ollas y su horno. El plato sale con el sabor de cada lugar. La analogía tiene un límite: a veces una cocina no tiene cierto ingrediente y tienes que escribir una nota especial solo para ella.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `import { Text, View } from "react-native";

// Un componente de React Native: se ve como React, pero sin HTML
export function Saludo({ nombre }: { nombre: string }) {
  return (
    <View>
      <Text>Hola, {nombre}. Tu café está listo ☕</Text>
    </View>
  );
}`,
        caption: "`View` y `Text` se convierten en vistas nativas de iOS o de Android.",
      },
      {
        type: "p",
        text: "Si ya conoces React, casi todo te suena: componentes, props, `useState`, `useEffect`. Lo que cambia son las piezas de base. En lugar de `div` y `p` usas `View` y `Text`, que React Native traduce a vistas del sistema.",
      },
      {
        type: "check",
        question: "Un compañero dice: «React Native muestra una página web dentro de la app». ¿Qué le respondes?",
        options: [
          "Tiene razón: es una página web empaquetada que el teléfono abre como si fuera una app.",
          "No: cada componente se convierte en una vista nativa real del teléfono.",
          "Depende: en iPhone se dibuja con un navegador interno y en Android con vistas nativas.",
        ],
        answer: 1,
        explanation: "React Native no usa el navegador para dibujar la interfaz. `View`, `Text` y el resto se traducen a vistas nativas de cada sistema. Por eso los gestos y el desplazamiento se sienten como en cualquier otra app.",
      },
      { type: "h2", text: "Tres formas de hacer una app" },
      {
        type: "compare",
        caption: "Opciones para la app de la cafetería",
        columns: ["Dos apps nativas", "Web dentro de una app", "React Native"],
        rows: [
          { label: "Código", values: ["Dos: Swift y Kotlin", "Uno: HTML y JavaScript", "Uno: React"] },
          { label: "Cómo se siente", values: ["Totalmente nativa", "Se nota que es web", "Nativa"] },
          { label: "Acceso al teléfono", values: ["Completo", "Limitado", "Casi completo, con librerías"] },
          { label: "Equipo necesario", values: ["Dos especialistas", "Web", "React, con ayuda nativa a veces"] },
        ],
      },
      {
        type: "p",
        text: "No es magia: por debajo sigue habiendo un proyecto de iOS y uno de Android. Para cosas muy específicas del teléfono a veces hace falta código nativo, aunque casi siempre ya existe una librería que lo resuelve. Apps conocidas de compras, mensajería y finanzas usan React Native en producción.",
      },
      {
        type: "try",
        prompt: "Piensa en tres apps que usas cada semana. Para cada una, ¿necesita sobre todo mostrar datos y formularios, o algo muy pegado al hardware, como editar video en tiempo real?",
        answer: "Una app de delivery, un banco o una red social son sobre todo pantallas, listas y formularios: encajan muy bien con React Native. Un editor de video profesional o un juego 3D exigente suelen escribirse con herramientas nativas o motores de juegos.",
      },
      {
        type: "check",
        question: "Una startup tiene tres programadores que saben React y necesita lanzar su app en iPhone y Android en pocos meses. ¿Qué opción tiene más sentido?",
        options: [
          "Contratar dos equipos nuevos, uno de Swift y otro de Kotlin.",
          "Usar React Native: aprovechan lo que saben y mantienen un solo código.",
          "Hacer solo la versión de iPhone y dejar Android para dentro de un año.",
        ],
        answer: 1,
        explanation: "Con React Native el equipo reutiliza su conocimiento de React y entrega en las dos plataformas con un solo código. Dos equipos nativos cuestan más y tardan más; dejar afuera a Android pierde a buena parte de los usuarios.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es React Native. En la próxima lección vas a crear tu primer proyecto con Expo, la herramienta que la mayoría de los equipos usa para empezar, y lo vas a ver funcionando en tu propio teléfono.",
      },
    ],
    keyTakeaways: [
      "React Native permite escribir una app para iOS y Android con React y un solo código.",
      "Cada componente se convierte en una vista nativa real, no en una página web.",
      "Tu conocimiento de React sirve casi entero; cambian las piezas de base como `View` y `Text`.",
      "Para necesidades muy pegadas al hardware a veces hace falta código nativo o una librería.",
    ],
  },
  {
    slug: "react-native-tu-primer-proyecto-con-expo",
    title: "Tu primer proyecto con Expo",
    summary: "Crea una app con Expo, mírala en tu teléfono mientras programas y entiende la diferencia entre Expo Go y un development build.",
    skillId: "react-native",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear una app con Expo, verla en tu teléfono y elegir entre Expo Go y un development build.",
    blocks: [
      {
        type: "p",
        text: "Para hacer una app de iPhone hace falta Xcode; para Android, Android Studio. Configurarlos, firmar la app y mantener al día cada librería nativa puede llevar días antes de escribir tu primera pantalla. Mucha gente abandona en ese paso.",
      },
      {
        type: "term",
        term: "Expo",
        definition: "un framework sobre React Native que trae herramientas para crear, probar y publicar la app, y un conjunto de librerías listas para cámara, archivos, notificaciones y más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "React Native es como el motor de un auto. Expo es el auto completo: motor, volante, tablero y un taller oficial que hace el mantenimiento. Puedes armar un auto alrededor del motor tú mismo, pero casi nadie lo necesita.",
      },
      { type: "h2", text: "Crear la app y verla en tu teléfono" },
      {
        type: "p",
        text: "La documentación oficial de React Native recomienda empezar con un framework, y Expo es el más usado. Con dos comandos tienes un proyecto con TypeScript y navegación ya configurados.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Crea el proyecto (plantilla con TypeScript y Expo Router)
npx create-expo-app@latest cafeteria
cd cafeteria

# Arranca el servidor de desarrollo
npx expo start

# Agrega una librería con la versión compatible con tu proyecto
npx expo install expo-image`,
        caption: "`npx expo install` elige la versión de cada librería que funciona con tu versión de Expo.",
      },
      {
        type: "term",
        term: "Metro",
        definition: "el programa que junta todo tu código JavaScript en un solo paquete y se lo envía a la app mientras programas.",
      },
      {
        type: "p",
        text: "Al correr `npx expo start` aparece un código QR. Lo escaneas con el teléfono y la app se abre. Cada vez que guardas un archivo, Metro manda el código nuevo y la pantalla se actualiza en uno o dos segundos, sin perder lo que estabas viendo. Eso se llama **Fast Refresh**.",
      },
      {
        type: "diagram",
        caption: "El ciclo de trabajo: guardas, Metro empaqueta y el teléfono se actualiza solo.",
        layout: "flow",
        nodes: [
          { label: "Guardas un archivo", sub: "en tu editor" },
          { label: "Metro empaqueta", sub: "junta el JavaScript", highlight: true },
          { label: "El teléfono recibe", sub: "por tu red local" },
          { label: "La pantalla cambia", sub: "Fast Refresh" },
        ],
      },
      {
        type: "check",
        question: "Cambiaste el color de un botón, guardaste y en el teléfono no pasa nada. ¿Qué revisas primero?",
        options: [
          "Que Metro siga corriendo en la terminal y el teléfono esté conectado a él.",
          "Que hayas publicado la app en la tienda, porque el teléfono solo toma los cambios desde ahí.",
          "Que hayas reinstalado Xcode, ya que cada cambio de estilo necesita compilarse de nuevo.",
        ],
        answer: 0,
        explanation: "Durante el desarrollo, el código llega al teléfono desde Metro. Si cerraste la terminal o el teléfono perdió la conexión, los cambios no llegan. La tienda y Xcode no tienen nada que ver con este ciclo.",
      },
      { type: "h2", text: "Expo Go o development build" },
      {
        type: "p",
        text: "Para abrir tu proyecto necesitas una app «contenedora» en el teléfono. Hay dos opciones, y elegir mal es una fuente clásica de confusión.",
      },
      {
        type: "term",
        term: "Development build",
        definition: "una versión de desarrollo de tu propia app, que incluye exactamente las librerías nativas que usa tu proyecto y se conecta a Metro.",
      },
      {
        type: "compare",
        caption: "Las dos formas de probar tu app mientras programas",
        columns: ["Expo Go", "Development build"],
        rows: [
          { label: "Qué es", values: ["Una app de la tienda, igual para todos", "Tu propia app en modo desarrollo"] },
          { label: "Librerías nativas", values: ["Solo las que ya trae", "Las que tú agregues"] },
          { label: "Cómo se instala", values: ["Desde la tienda, en segundos", "Se compila una vez: `npx expo run:android` o en la nube"] },
          { label: "Para qué sirve", values: ["Aprender y prototipar", "Proyectos reales"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: instalar una librería con código nativo, abrir el proyecto en Expo Go y ver un error de «módulo no encontrado». Expo Go no puede incluir librerías que no trae de fábrica. Cuando tu proyecto necesita una, pasa a un development build.",
      },
      {
        type: "p",
        text: "También existe la opción de crear un proyecto sin framework, con la herramienta de la comunidad. Tiene sentido sobre todo si sumas React Native a una app nativa que ya existe, o si tu equipo tiene mucha experiencia nativa y requisitos muy particulares.",
      },
      {
        type: "check",
        question: "Tu app necesita leer códigos de barras con una librería que no viene en Expo Go. ¿Cómo la pruebas en tu teléfono?",
        options: [
          "Sigues usando Expo Go; la librería se descarga sola la primera vez que la importas.",
          "Creas un development build que incluya esa librería y lo instalas en el teléfono.",
          "Solo se puede probar publicando la app en la tienda, como versión de prueba interna.",
        ],
        answer: 1,
        explanation: "Expo Go solo trae un conjunto fijo de librerías. Un development build es tu app con tus librerías nativas, y sigue conectándose a Metro para recibir tus cambios al instante.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes un proyecto corriendo. En la próxima lección vas a conocer las piezas con las que se arma cualquier pantalla: `View`, `Text`, `Image` y `ScrollView`.",
      },
    ],
    keyTakeaways: [
      "Expo es el framework recomendado para empezar con React Native y el más usado en producción.",
      "`npx expo start` levanta Metro, que envía tu código al teléfono y lo actualiza con Fast Refresh.",
      "Expo Go sirve para aprender; un proyecto con librerías nativas propias necesita un development build.",
      "Instala librerías con `npx expo install` para obtener versiones compatibles con tu proyecto.",
    ],
  },
  {
    slug: "react-native-view-text-e-image",
    title: "View, Text e Image: las piezas básicas",
    summary: "Arma tu primera pantalla con View, Text, Image y ScrollView, y evita los errores típicos de quien llega desde la web.",
    skillId: "react-native",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "armar una pantalla con `View`, `Text`, `Image` y `ScrollView` sin los errores típicos de quien viene de la web.",
    blocks: [
      {
        type: "p",
        text: "Quieres mostrar el perfil de la cafetería: una foto, el nombre y la dirección. Por costumbre escribes `<div>` y `<img>`, guardas, y la app muestra un error en rojo. En React Native no hay HTML: hay un grupo pequeño de componentes propios.",
      },
      {
        type: "term",
        term: "Componente primitivo",
        definition: "una pieza básica que trae React Native, como `View` o `Text`, y que se traduce directamente a una vista nativa del teléfono.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un juego de bloques con pocas formas: cajas, carteles y marcos para fotos. Con esas pocas piezas, bien combinadas, armas cualquier construcción. No hay piezas especiales para cada cosa; todo sale de combinar las mismas.",
      },
      { type: "h2", text: "Las cuatro piezas que más vas a usar" },
      {
        type: "list",
        items: [
          "`View`: una caja que agrupa otras piezas. Es lo más parecido a un `div`.",
          "`Text`: cualquier texto. **Todo texto tiene que ir dentro de un `Text`.**",
          "`Image`: una foto, local o descargada de internet.",
          "`ScrollView`: una caja que se puede desplazar cuando el contenido no entra en la pantalla.",
        ],
      },
      {
        type: "code",
        lang: "tsx",
        code: `import { Image, ScrollView, Text, View } from "react-native";

export function PerfilCafeteria() {
  return (
    <ScrollView>
      <Image source={{ uri: "https://ejemplo.com/cafeteria.jpg" }} style={{ width: "100%", height: 200 }} />
      <View>
        <Text style={{ fontSize: 22 }}>Café del Puerto</Text>
        <Text>Av. Costanera 1234</Text>
      </View>
    </ScrollView>
  );
}`,
        caption: "La foto remota lleva alto explícito; los textos van siempre dentro de `Text`.",
      },
      {
        type: "p",
        text: "Fíjate en la imagen: para fotos de internet pasas un objeto con `uri`. Para una imagen que está en tu proyecto usas `require(\"./logo.png\")`. Y en las remotas tienes que indicar el tamaño, porque la app no sabe cuánto mide la foto hasta descargarla.",
      },
      {
        type: "check",
        question: "Escribes `<View>Abierto ahora</View>` y la app muestra un error. ¿Por qué?",
        options: [
          "Porque `View` no acepta hijos: es un contenedor vacío que solo sirve para dar espacio.",
          "Porque el texto tiene que ir dentro de un `Text`: `<View><Text>Abierto ahora</Text></View>`.",
          "Porque falta importar `div` desde `react-native`, que es el equivalente para mostrar texto.",
        ],
        answer: 1,
        explanation: "En React Native, un texto suelto dentro de una `View` es un error. El texto solo puede vivir dentro de `Text`. `View` sí acepta hijos, pero tienen que ser componentes.",
      },
      { type: "h2", text: "Errores típicos de quien viene de la web" },
      {
        type: "compare",
        caption: "Lo que escribías en la web y lo que escribes ahora",
        columns: ["En la web", "En React Native"],
        rows: [
          { label: "Caja contenedora", values: ["`<div>`", "`<View>`"] },
          { label: "Texto", values: ["`<p>` o texto suelto", "Siempre `<Text>`"] },
          { label: "Imagen", values: ["`<img src>` mide sola", "`<Image source>` con tamaño si es remota"] },
          { label: "Desplazar", values: ["La página se desplaza sola", "Tienes que usar `ScrollView` o una lista"] },
        ],
      },
      {
        type: "p",
        text: "Ese último punto sorprende: una pantalla de React Native no se desplaza por defecto. Si el contenido es más alto que la pantalla, lo que sobra queda cortado. Para eso existe `ScrollView`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "En proyectos con Expo, el componente `Image` del paquete `expo-image` guarda las fotos en caché en el teléfono y muestra un marcador mientras cargan. Es la opción habitual para apps con muchas imágenes.",
      },
      {
        type: "try",
        prompt: "Convierte este HTML a React Native: `<div><img src=\"logo.png\"><p>Menú del día</p></div>`.",
        answer: "Algo así: `<View><Image source={require(\"./logo.png\")} /><Text>Menú del día</Text></View>`. El `div` pasa a `View`, el `img` a `Image` con `source` y `require` porque es local, y el `p` a `Text`.",
      },
      {
        type: "check",
        question: "Muestras el avatar de un usuario con `<Image source={{ uri: url }} />` y no aparece nada, aunque la URL funciona en el navegador. ¿Qué falta?",
        options: [
          "Envolver la imagen en un `Text`, porque las imágenes remotas se muestran como texto.",
          "Darle un tamaño con `style`, por ejemplo `{ width: 48, height: 48 }`.",
          "Cambiar la URL por una que empiece con `file://`, que es lo único que acepta `Image`.",
        ],
        answer: 1,
        explanation: "Una imagen remota sin tamaño mide cero, así que no se ve. Con ancho y alto explícitos aparece. Meter una imagen dentro de `Text` no es la solución.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu pantalla ya muestra cosas, pero todas apiladas y sin diseño. En la próxima lección vas a darles estilo y ubicarlas con flexbox, que en el móvil tiene algunas diferencias con la web.",
      },
    ],
    keyTakeaways: [
      "En React Native no hay HTML: se usan componentes primitivos como `View`, `Text`, `Image` y `ScrollView`.",
      "Todo texto va dentro de un `Text`; un texto suelto en una `View` da error.",
      "Las imágenes remotas necesitan ancho y alto explícitos.",
      "Una pantalla no se desplaza por defecto: para eso existe `ScrollView`.",
    ],
  },
  {
    slug: "react-native-estilos-y-flexbox",
    title: "Estilos y flexbox en el móvil",
    summary: "Da estilo a tus pantallas con StyleSheet, combina variantes con arrays y ubica elementos con flexbox, que en móvil apila en columna.",
    skillId: "react-native",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "dar estilo a una pantalla con `StyleSheet`, combinar variantes con arrays y ubicar elementos con flexbox.",
    blocks: [
      {
        type: "p",
        text: "Quieres una fila con la foto de un producto a la izquierda, el nombre al medio y el precio a la derecha. En la web escribirías CSS en un archivo aparte. En React Native no hay archivos CSS ni selectores: los estilos son objetos de JavaScript que le pasas a cada componente.",
      },
      {
        type: "term",
        term: "StyleSheet",
        definition: "la herramienta de React Native para definir estilos como objetos con nombre, por ejemplo `styles.titulo`, y reutilizarlos en tus componentes.",
      },
      { type: "h2", text: "Estilos como objetos" },
      {
        type: "code",
        lang: "tsx",
        code: `import { StyleSheet, Text, View } from "react-native";

export function Producto({ nombre, agotado }: { nombre: string; agotado: boolean }) {
  return (
    <View style={styles.fila}>
      <Text style={[styles.nombre, agotado && styles.agotado]}>{nombre}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: { flexDirection: "row", padding: 12, gap: 8, backgroundColor: "#fff" },
  nombre: { fontSize: 16, fontWeight: "600", color: "#222" },
  agotado: { color: "#999", textDecorationLine: "line-through" },
});`,
        caption: "Un array de estilos: el de la derecha gana, y un `false` se ignora.",
      },
      {
        type: "p",
        text: "Tres diferencias con CSS: los nombres van en camelCase (`backgroundColor`, no `background-color`), los números no llevan unidad y no hay cascada. Cada componente recibe su estilo directamente; un `View` no le pasa el color a los textos que contiene.",
      },
      {
        type: "term",
        term: "Punto independiente de la densidad (dp)",
        definition: "la unidad de los números en los estilos. `16` se ve del mismo tamaño físico en una pantalla común y en una de muy alta resolución.",
      },
      {
        type: "p",
        text: "La prop `style` acepta un array, y los estilos se aplican de izquierda a derecha: el último gana. Así armas variantes: `[styles.nombre, agotado && styles.agotado]`. Si `agotado` es `false`, ese elemento se ignora y queda solo el estilo base.",
      },
      {
        type: "check",
        question: "Escribes `style={[styles.boton, { backgroundColor: \"red\" }, styles.botonAzul]}` y `botonAzul` tiene `backgroundColor: \"blue\"`. ¿De qué color se ve?",
        options: [
          "Rojo, porque el estilo escrito directamente en línea siempre gana sobre los de `StyleSheet`.",
          "Azul, porque en un array gana el último estilo que define esa propiedad.",
          "Da error, porque una misma propiedad no puede aparecer dos veces en el array.",
        ],
        answer: 1,
        explanation: "Los estilos del array se combinan de izquierda a derecha y cada propiedad queda con el último valor que la define. Por eso el estilo base va primero y las variantes después.",
      },
      { type: "h2", text: "Flexbox: columna por defecto" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una estantería. `flexDirection` decide si los objetos se ponen uno arriba de otro (columna) o uno al lado de otro (fila). `flex: 1` es decirle a un objeto «ocupa todo el espacio que sobre en el estante».",
      },
      {
        type: "list",
        items: [
          "`flexDirection` es `\"column\"` por defecto: los hijos se apilan de arriba hacia abajo. En la web es fila.",
          "`flex: 1` hace que un elemento ocupe el espacio libre. La vista raíz de una pantalla suele llevarlo.",
          "`justifyContent` reparte en el eje principal y `alignItems` en el cruzado.",
          "`gap` deja espacio entre los hijos sin poner márgenes a cada uno.",
        ],
      },
      {
        type: "diagram",
        caption: "Una fila: la foto y el precio miden lo suyo; el nombre, con `flex: 1`, se estira en el medio.",
        layout: "nested",
        root: {
          label: "View fila",
          sub: "flexDirection: row",
          children: [
            { label: "Foto", sub: "width: 64" },
            { label: "Nombre", sub: "flex: 1 (ocupa lo que sobra)", highlight: true },
            { label: "Precio", sub: "mide lo que su texto" },
          ],
        },
      },
      {
        type: "try",
        prompt: "Quieres un botón pegado abajo de la pantalla y el contenido arriba ocupando el resto. ¿Qué estilos les pones a la vista raíz y al contenido?",
        answer: "A la vista raíz, `flex: 1` (en columna, que es el valor por defecto) para que ocupe toda la pantalla. Al contenido, `flex: 1` para que tome todo el espacio libre. El botón va último y mide lo suyo, así que queda abajo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si una pantalla aparece vacía o aplastada arriba, casi siempre falta `flex: 1` en la vista raíz. Sin él, la vista mide solo lo que su contenido, y los hijos con `flex: 1` no tienen espacio para repartirse.",
      },
      {
        type: "check",
        question: "Pones tres `Text` dentro de una `View` sin estilos y quieres que queden uno al lado del otro. Aparecen uno debajo de otro. ¿Qué cambias?",
        options: [
          "Agregas `flexDirection: \"row\"` a la `View`.",
          "Agregas `display: \"inline\"` a cada `Text`.",
          "Agregas `flex: 1` a cada `Text` para repartir el ancho.",
        ],
        answer: 0,
        explanation: "En React Native el eje por defecto es la columna. Para ponerlos en fila, la caja que los contiene necesita `flexDirection: \"row\"`. `display: \"inline\"` no existe aquí, y `flex: 1` reparte espacio sin cambiar la dirección.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu pantalla ya tiene diseño. Ahora falta que el usuario pueda hacer algo con ella: en la próxima lección vas a crear botones que se pueden tocar y campos para escribir.",
      },
    ],
    keyTakeaways: [
      "Los estilos son objetos en camelCase, con números sin unidad (dp) y sin cascada.",
      "En un array de estilos gana el último; los valores falsos se ignoran, lo que permite crear variantes.",
      "Flexbox apila en columna por defecto; `flex: 1` hace que un elemento ocupe el espacio libre.",
      "Si una pantalla se ve aplastada, revisa que la vista raíz tenga `flex: 1`.",
    ],
    practice: ["react-native-aplanar-estilos"],
  },
  {
    slug: "react-native-pressable-y-textinput",
    title: "Tocar y escribir: Pressable y TextInput",
    summary: "Crea botones con Pressable y formularios con TextInput pensados para el dedo, el teclado del teléfono y los lectores de pantalla.",
    skillId: "react-native",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear botones con `Pressable` y formularios con `TextInput` cómodos de usar con el dedo y el teclado del teléfono.",
    blocks: [
      {
        type: "p",
        text: "La app de la cafetería necesita un buscador: un campo para escribir «capuchino» y un botón «Buscar». En un teléfono no hay mouse ni teclado físico: hay un dedo, que es mucho menos preciso, y un teclado en pantalla que tapa media app.",
      },
      {
        type: "term",
        term: "Pressable",
        definition: "el componente de React Native para cualquier cosa que se pueda tocar: botones, tarjetas, íconos. Avisa cuándo lo tocan y si el dedo sigue apoyado.",
      },
      {
        type: "term",
        term: "TextInput",
        definition: "el campo de texto de React Native. Abre el teclado del teléfono y te avisa cada vez que el usuario escribe.",
      },
      { type: "h2", text: "Un buscador completo" },
      {
        type: "code",
        lang: "tsx",
        code: `import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
export function Buscador({ onBuscar }: { onBuscar: (texto: string) => void }) {
  const [texto, setTexto] = useState("");
  return (
    <View style={{ flexDirection: "row", gap: 8 }}>
      <TextInput value={texto} onChangeText={setTexto} placeholder="¿Qué quieres tomar?"
        returnKeyType="search" onSubmitEditing={() => onBuscar(texto)} style={{ flex: 1 }} />
      <Pressable onPress={() => onBuscar(texto)} hitSlop={8} accessibilityRole="button"
        style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, padding: 12 })}>
        <Text>Buscar</Text>
      </Pressable>
    </View>
  );
}`,
        caption: "El input es controlado con `useState` y el botón cambia de opacidad mientras se toca.",
      },
      {
        type: "p",
        text: "El `TextInput` funciona como un input controlado de React: `value` muestra el estado y `onChangeText` lo actualiza con el texto nuevo (ya viene como string, sin `event.target`). `returnKeyType=\"search\"` cambia la tecla de Enter por una lupa, y `onSubmitEditing` se dispara al tocarla.",
      },
      {
        type: "p",
        text: "En el `Pressable`, `onPress` corre al levantar el dedo. Su `style` puede ser una función que recibe `pressed`, así el botón responde visualmente mientras lo tocas. `hitSlop` agranda el área táctil sin cambiar cómo se ve.",
      },
      {
        type: "check",
        question: "Un usuario se queja de que el ícono de «favorito» cuesta mucho tocarlo: es muy chico. No quieres agrandar el dibujo. ¿Qué haces?",
        options: [
          "Le agregas `hitSlop` al `Pressable` para ampliar el área que responde al toque.",
          "Cambias `onPress` por `onLongPress`, que acepta toques un poco fuera del ícono.",
          "Le pides al usuario que use el teléfono en horizontal, donde los íconos se ven más grandes.",
        ],
        answer: 0,
        explanation: "`hitSlop` extiende la zona táctil alrededor del elemento sin cambiar su tamaño visual. Las guías de iOS y Android recomiendan áreas táctiles bastante más grandes que un ícono pequeño.",
      },
      { type: "h2", text: "El teclado correcto para cada dato" },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un formulario en papel bien diseñado: el casillero del teléfono tiene cuadraditos para números y el del email deja espacio para la arroba. Si le das a cada campo la forma correcta, el usuario se equivoca menos y termina antes.",
      },
      {
        type: "compare",
        caption: "Props de `TextInput` según el dato que pides",
        columns: ["Qué ve el usuario", "Props recomendadas"],
        rows: [
          { label: "Email", values: ["Teclado con arroba", "`keyboardType=\"email-address\"`, `autoCapitalize=\"none\"`, `autoComplete=\"email\"`"] },
          { label: "Contraseña", values: ["Puntos en lugar de letras", "`secureTextEntry`, `autoComplete=\"current-password\"`"] },
          { label: "Teléfono", values: ["Teclado de teléfono", "`keyboardType=\"phone-pad\"`, `autoComplete=\"tel\"`"] },
          { label: "Cantidad", values: ["Solo números", "`keyboardType=\"number-pad\"`"] },
        ],
      },
      {
        type: "p",
        text: "`autoComplete` le dice al sistema qué dato es, así puede ofrecer el email guardado o una contraseña del gestor de contraseñas. Y no olvides la accesibilidad: `accessibilityRole=\"button\"` y un `accessibilityLabel` claro hacen que un lector de pantalla anuncie bien cada botón.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: un campo de email que pone la primera letra en mayúscula y corrige «gmial» por «gmail» sin pedir permiso. Desactiva el autocapitalizado en emails y usuarios, o el inicio de sesión fallará sin que nadie entienda por qué.",
      },
      {
        type: "try",
        prompt: "Diseña el `TextInput` de un código de verificación de 6 dígitos que llega por SMS. ¿Qué props le pondrías?",
        answer: "`keyboardType=\"number-pad\"` para mostrar solo números, `maxLength={6}`, y `autoComplete=\"sms-otp\"` (o `textContentType=\"oneTimeCode\"` en iOS) para que el sistema ofrezca el código del SMS con un toque.",
      },
      {
        type: "check",
        question: "Haces un login y en el campo de contraseña se ven los caracteres al escribir. ¿Qué prop falta?",
        options: [
          "`keyboardType=\"password\"`, que muestra puntos en lugar de letras.",
          "`secureTextEntry`, que oculta lo que se escribe.",
          "`autoCapitalize=\"none\"`, que evita mostrar lo que escribes.",
        ],
        answer: 1,
        explanation: "`secureTextEntry` oculta el texto y avisa al sistema de que es una contraseña. `keyboardType=\"password\"` no existe, y `autoCapitalize` solo evita mayúsculas automáticas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes pantallas que se ven bien y responden al dedo. Pero cada teléfono es distinto: hay muescas, teclados que tapan campos y personas con letra grande. En la próxima lección vas a hacer que tu pantalla se adapte a todo eso.",
      },
    ],
    keyTakeaways: [
      "`Pressable` es la base de todo lo que se toca; su `style` puede reaccionar a `pressed`.",
      "`TextInput` es un input controlado: `value` y `onChangeText`, que ya entrega el texto.",
      "Elige `keyboardType`, `autoComplete` y `autoCapitalize` según el dato que pides.",
      "Agranda las áreas táctiles con `hitSlop` y etiqueta los botones para lectores de pantalla.",
    ],
  },
  {
    slug: "react-native-pantallas-que-se-adaptan",
    title: "Pantallas que se adaptan a cada teléfono",
    summary: "Respeta la muesca y la barra de gestos, evita que el teclado tape campos y adapta la app al modo oscuro y a la letra grande.",
    skillId: "react-native",
    level: "principiante",
    minutes: 8,
    module: "Pantallas de verdad",
    objective: "respetar la zona segura, el teclado, el modo oscuro y el tamaño de letra del usuario en tus pantallas.",
    blocks: [
      {
        type: "p",
        text: "Pruebas tu app en un iPhone reciente y el título queda escondido detrás de la cámara. En un Android, el botón de pagar queda debajo de la barra de gestos. Y cuando abres el teclado, tapa justo el campo donde estás escribiendo.",
      },
      {
        type: "term",
        term: "Zona segura (safe area)",
        definition: "la parte de la pantalla que no queda tapada por la muesca, la cámara, las esquinas redondeadas ni la barra de gestos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como colgar un cuadro en una pared con un enchufe y un interruptor. No pones el cuadro encima del enchufe: mides el espacio libre y lo ubicas ahí. La zona segura es ese espacio libre, y cada teléfono tiene los «enchufes» en lugares distintos.",
      },
      { type: "h2", text: "Respetar la zona segura" },
      {
        type: "p",
        text: "Los márgenes fijos no sirven: cada modelo tiene la muesca de un tamaño distinto. La librería `react-native-safe-area-context`, incluida en los proyectos de Expo, te dice cuánto espacio tapado hay en cada borde del teléfono actual.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function PantallaPago({ children }: { children: React.ReactNode }) {
  const insets = useSafeAreaInsets(); // { top, bottom, left, right } en dp

  return (
    <View style={{ flex: 1, paddingTop: insets.top, paddingBottom: insets.bottom }}>
      {children}
    </View>
  );
}`,
        caption: "Cada teléfono devuelve sus propios valores: el padding se ajusta solo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "React Native trae un `SafeAreaView` propio, pero está obsoleto y solo funcionaba en iOS. Usa el de `react-native-safe-area-context` o su hook `useSafeAreaInsets`. Si usas Expo Router, los encabezados de navegación ya respetan la zona superior.",
      },
      {
        type: "check",
        question: "Pones `paddingTop: 44` para esquivar la muesca de tu iPhone. ¿Qué problema tiene?",
        options: [
          "Ninguno: todos los teléfonos con muesca la tienen del mismo tamaño, así que 44 sirve siempre.",
          "En otros teléfonos sobra o falta espacio; conviene usar los valores de `useSafeAreaInsets`.",
          "Que `paddingTop` no existe en React Native; hay que usar `marginTop` sobre la pantalla entera.",
        ],
        answer: 1,
        explanation: "Cada modelo tiene un espacio tapado distinto, y en algunos Android no hay muesca. Los insets te dan el valor real del teléfono donde corre la app.",
      },
      { type: "h2", text: "El teclado, el modo oscuro y la letra grande" },
      {
        type: "list",
        items: [
          "**Teclado:** envuelve los formularios en `KeyboardAvoidingView` (o usa `react-native-keyboard-controller`) para que el campo activo suba y no quede tapado.",
          "**Modo oscuro:** `useColorScheme()` devuelve `\"light\"` o `\"dark\"` según lo que eligió el usuario en el sistema.",
          "**Tamaño de pantalla:** `useWindowDimensions()` da ancho y alto, y se actualiza al girar el teléfono o abrir un plegable.",
          "**Letra grande:** los `Text` crecen según la preferencia del sistema. Diseña para que el texto pueda ocupar más líneas sin cortarse.",
        ],
      },
      {
        type: "term",
        term: "Accesibilidad",
        definition: "que la app se pueda usar con distintas capacidades: con letra grande, con lector de pantalla, sin distinguir colores o con poca precisión al tocar.",
      },
      {
        type: "p",
        text: "Mucha gente usa el teléfono con la letra agrandada. Si desactivas el escalado de letra para que «no se rompa el diseño», esas personas no pueden leer tu app. Es mejor permitir que las filas crezcan en alto y evitar alturas fijas en elementos con texto.",
      },
      {
        type: "try",
        prompt: "Abre la configuración de tu teléfono, sube el tamaño de letra al máximo y abre dos apps que uses. ¿Cuál se adapta mejor? ¿Qué le pasa a la otra?",
        answer: "Las apps bien hechas muestran el texto más grande y dejan que las filas crezcan. Las otras cortan palabras con puntos suspensivos, superponen textos o dejan botones fuera de la pantalla. Esos son los problemas que evitas sin alturas fijas.",
      },
      {
        type: "check",
        question: "Una usuaria usa el modo oscuro y tu app se ve con fondo blanco brillante de noche. ¿Qué haces?",
        options: [
          "Lees `useColorScheme()` y eliges colores de un tema claro u oscuro según el valor.",
          "Le pides que desactive el modo oscuro, porque las apps de React Native no pueden detectarlo.",
          "Pones siempre fondo negro, para que se vea bien de noche aunque el teléfono esté en modo claro.",
        ],
        answer: 0,
        explanation: "`useColorScheme()` te dice qué eligió la persona en el sistema, y con eso aplicas el tema correspondiente. Forzar siempre un fondo ignora a quienes prefieren el modo claro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus pantallas ya se adaptan a cada teléfono. Ahora llega algo que casi toda app tiene: listas largas, como un menú con cientos de productos. En la próxima lección vas a ver por qué una `ScrollView` no alcanza.",
      },
    ],
    keyTakeaways: [
      "La zona segura cambia según el teléfono: usa `useSafeAreaInsets` en lugar de márgenes fijos.",
      "`KeyboardAvoidingView` evita que el teclado tape el campo que se está usando.",
      "`useColorScheme()` y `useWindowDimensions()` adaptan la app al modo oscuro y al tamaño de pantalla.",
      "Respeta la letra grande del sistema: evita alturas fijas en elementos con texto.",
    ],
  },
  {
    slug: "react-native-listas-con-flatlist",
    title: "Listas largas con FlatList",
    summary: "Muestra miles de elementos sin trabar la app: qué es la virtualización, cómo se usa FlatList y por qué ScrollView no alcanza.",
    skillId: "react-native",
    level: "principiante",
    minutes: 8,
    module: "Pantallas de verdad",
    objective: "mostrar una lista de miles de elementos con `FlatList` y explicar por qué no conviene `ScrollView`.",
    blocks: [
      {
        type: "p",
        text: "El menú de la cafetería creció: ahora es un catálogo de 2.000 productos. Lo muestras con un `ScrollView` y un `.map()`. La pantalla tarda varios segundos en aparecer, el teléfono se calienta y en un Android viejo la app se cierra sola.",
      },
      {
        type: "p",
        text: "El problema es que `ScrollView` crea **todos** sus hijos de una vez: 2.000 filas con foto, nombre y precio, aunque en pantalla solo entren diez. Cada fila es una vista nativa que ocupa memoria.",
      },
      {
        type: "term",
        term: "Virtualización",
        definition: "mostrar solo las filas que están en pantalla y unas pocas alrededor, creando las nuevas al desplazarte y descartando las que quedaron lejos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las vías de un tren de juguete que va colocando rieles adelante y levantando los de atrás. El tren recorre kilómetros, pero nunca hay más que unos pocos rieles en el suelo. Una lista virtualizada hace lo mismo con las filas.",
      },
      { type: "h2", text: "FlatList: la lista virtualizada" },
      {
        type: "code",
        lang: "tsx",
        code: `import { FlatList, Text, View } from "react-native";
type Producto = { id: string; nombre: string; precio: number };

export function Catalogo({ productos }: { productos: Producto[] }) {
  return (
    <FlatList
      data={productos}
      keyExtractor={(p) => p.id}
      renderItem={({ item }) => (
        <View style={{ padding: 16 }}><Text>{item.nombre} · $ {item.precio}</Text></View>
      )}
      ListEmptyComponent={<Text>No hay productos todavía.</Text>}
    />
  );
}`,
        caption: "Le das los datos y cómo dibujar una fila; `FlatList` decide cuáles crear.",
      },
      {
        type: "p",
        text: "En lugar de hacer tú el `.map()`, le pasas a `FlatList` el array en `data` y una función `renderItem` que dibuja una fila. La lista llama a esa función solo para las filas que hacen falta. `ListEmptyComponent` se muestra cuando el array está vacío.",
      },
      {
        type: "term",
        term: "keyExtractor",
        definition: "la función que le dice a la lista qué identificador único tiene cada elemento, como la `key` de React en un `.map()`.",
      },
      {
        type: "diagram",
        caption: "Solo existen las filas de la ventana: las visibles y un margen arriba y abajo.",
        layout: "nested",
        root: {
          label: "Catálogo: 2.000 productos",
          children: [
            { label: "Filas lejanas arriba", sub: "no existen: espacio vacío" },
            { label: "Ventana montada", sub: "visibles + un margen", highlight: true, children: [{ label: "Fila 40" }, { label: "Fila 41" }, { label: "…" }, { label: "Fila 60" }] },
            { label: "Filas lejanas abajo", sub: "se crearán al llegar" },
          ],
        },
      },
      {
        type: "check",
        question: "Usas el índice del array como key en una lista de pedidos. Al llegar un pedido nuevo arriba, las filas muestran datos mezclados por un instante. ¿Por qué?",
        options: [
          "Porque `FlatList` no admite pedidos nuevos arriba: solo agrega elementos al final, y hay que recargar la lista entera.",
          "Porque al insertar arriba cambian todos los índices y la lista confunde las filas; conviene usar el `id` del pedido.",
          "Porque falta un `ScrollView` alrededor de la lista, que es el que mantiene cada fila en su lugar al cambiar los datos.",
        ],
        answer: 1,
        explanation: "Con el índice como key, la fila «0» pasa a ser otro pedido y la lista reutiliza mal lo que tenía. Un `id` estable del dato identifica a cada elemento aunque cambie de posición.",
      },
      { type: "h2", text: "Cosas que la lista hace por ti (y una trampa)" },
      {
        type: "list",
        items: [
          "`refreshing` y `onRefresh`: el gesto de «tirar hacia abajo para actualizar».",
          "`ListHeaderComponent` y `ListFooterComponent`: contenido antes y después de las filas.",
          "`ItemSeparatorComponent`: una línea entre filas.",
          "`SectionList`: la misma idea con títulos de sección, como contactos agrupados por letra.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca pongas una `FlatList` vertical dentro de un `ScrollView` vertical: la lista pierde la virtualización y vuelve a crear todo. Si necesitas contenido antes de la lista, como un banner, usa `ListHeaderComponent`.",
      },
      {
        type: "p",
        text: "Otra consecuencia de la virtualización: cuando una fila sale de la ventana, se desmonta y **pierde su estado local**. Si cada fila guardaba con `useState` si estaba expandida, al volver estará cerrada. Ese tipo de dato tiene que vivir fuera de la fila.",
      },
      {
        type: "try",
        prompt: "Tu pantalla de un restaurante tiene foto grande, descripción y abajo la lista de 300 platos. Hoy todo está en un `ScrollView`. ¿Cómo lo reorganizas?",
        answer: "Reemplazas el `ScrollView` por una sola `FlatList` con los 300 platos en `data`, y pasas la foto y la descripción en `ListHeaderComponent`. Así todo se desplaza junto y los platos siguen virtualizados.",
      },
      {
        type: "check",
        question: "En una lista de tareas, cada fila guarda con `useState` si está marcada. Al desplazarte lejos y volver, las marcas desaparecieron. ¿Cuál es la solución?",
        options: [
          "Guardar las tareas marcadas en el estado del padre (o en los datos) y pasarlo a cada fila.",
          "Cambiar `FlatList` por `ScrollView` para siempre, porque `FlatList` borra el estado de sus filas a propósito.",
          "Poner `useState` dos veces en cada fila, para que una copia quede guardada si la primera se pierde.",
        ],
        answer: 0,
        explanation: "La fila se desmontó al salir de la ventana y perdió su estado. Si el dato vive en el padre o en el array, la fila lo vuelve a leer al montarse. Volver a `ScrollView` arregla esto, pero trae de vuelta la lentitud.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu lista ya no crea miles de filas. En la próxima lección vas a hacer que se desplace sin tirones, que cargue más productos al llegar al final y vas a conocer FlashList, una lista todavía más eficiente.",
      },
    ],
    keyTakeaways: [
      "`ScrollView` crea todos sus hijos; para listas que pueden crecer usa `FlatList`.",
      "La virtualización monta solo las filas cercanas a la pantalla y descarta las lejanas.",
      "Usa `keyExtractor` con un id estable del dato, no el índice.",
      "Una fila que sale de la ventana pierde su estado local: guarda ese dato fuera de la fila.",
    ],
  },
  {
    slug: "react-native-listas-rapidas-y-flashlist",
    title: "Listas rápidas: paginación y FlashList",
    summary: "Haz que una lista se desplace sin tirones: filas memorizadas, altura conocida, carga al llegar al final, imágenes livianas y FlashList.",
    skillId: "react-native",
    level: "intermedio",
    minutes: 9,
    module: "Pantallas de verdad",
    objective: "hacer que una lista larga se desplace sin tirones, cargue más al llegar al final y decidir cuándo usar FlashList.",
    blocks: [
      {
        type: "p",
        text: "Tu catálogo ya usa `FlatList`, pero al desplazarte rápido aparecen espacios en blanco y la lista da pequeños saltos. Además, pedir los 2.000 productos de una vez tarda demasiado con datos móviles. Hay que pulir la lista y traer los datos de a poco.",
      },
      { type: "h2", text: "Que cada fila cueste poco" },
      {
        type: "p",
        text: "Cuando el componente padre se vuelve a renderizar, por ejemplo porque cambió un contador del carrito, todas las filas visibles podrían volver a dibujarse. Si cada fila se dibuja solo cuando cambian sus datos, la lista trabaja mucho menos.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `const ALTO = 72;

const Fila = memo(function Fila({ item }: { item: Producto }) {
  return <View style={{ height: ALTO }}><Text>{item.nombre}</Text></View>;
});

<FlatList
  data={productos}
  keyExtractor={(p) => p.id}
  renderItem={({ item }) => <Fila item={item} />}
  getItemLayout={(_, index) => ({ length: ALTO, offset: ALTO * index, index })}
  onEndReached={() => { if (!cargando) cargarMas(); }}
  onEndReachedThreshold={0.5}
/>`,
        caption: "Fila memorizada, altura conocida y carga de la página siguiente al acercarse al final.",
      },
      {
        type: "p",
        text: "`memo` hace que `Fila` se salte el render si su `item` no cambió. Si tu proyecto tiene activado React Compiler, esta memorización ocurre sola. `getItemLayout` le dice a la lista dónde empieza cada fila sin medirla: la fila `i` empieza en `ALTO * i`.",
      },
      {
        type: "term",
        term: "Offset",
        definition: "la distancia, en dp, desde el principio de la lista hasta el borde superior de una fila. Con filas de 72, la fila 3 empieza en 216.",
      },
      {
        type: "check",
        question: "Tus filas miden 60 y hay un separador de 1 entre fila y fila. ¿En qué offset empieza la fila 10 (contando desde 0)?",
        options: ["600", "610", "601"],
        answer: 1,
        explanation: "Cada fila ocupa su alto más un separador: 61. Antes de la fila 10 hay diez filas con su separador, así que empieza en 10 × 61 = 610. Olvidar los separadores en `getItemLayout` hace que la lista se desalinee al saltar a una posición.",
      },
      { type: "h2", text: "Traer los datos de a poco" },
      {
        type: "term",
        term: "Paginación",
        definition: "pedir los datos en partes, por ejemplo de 20 en 20, y traer la siguiente parte cuando el usuario se acerca al final.",
      },
      {
        type: "p",
        text: "`onEndReached` avisa cuando el usuario está cerca del final; `onEndReachedThreshold={0.5}` significa «a media pantalla del final». Puede dispararse varias veces seguidas, por eso el código revisa `cargando` antes de pedir más. En la lección de datos remotos verás una librería que resuelve esto por ti.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las imágenes son la causa más común de listas lentas. Una foto de varios megapíxeles ocupa mucha memoria aunque se muestre en 64 × 64. Pídele al servidor miniaturas del tamaño en que se muestran y usa `expo-image`, que guarda en caché.",
      },
      { type: "h2", text: "FlashList: reciclar en lugar de crear" },
      {
        type: "callout",
        tone: "analogy",
        text: "`FlatList` es como imprimir un cartel nuevo para cada producto que entra en la vitrina y tirar el que sale. FlashList guarda los marcos de los carteles que salen y les cambia el contenido para los que entran. Se gasta mucho menos.",
      },
      {
        type: "p",
        text: "**FlashList**, de Shopify, tiene casi la misma forma de uso que `FlatList`, pero **recicla** las vistas: la fila que sale por arriba se reutiliza con otro producto abajo. En listas largas y variadas, como un feed, suele desplazarse con menos huecos en blanco y menos memoria.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Trampa del reciclaje: si una fila guarda estado propio con `useState`, al reciclarse puede mostrar datos del producto anterior. Deriva todo del `item` que recibe. Si tienes filas muy distintas (texto, foto, anuncio), indica `getItemType` para que solo se reciclen entre las del mismo tipo.",
      },
      {
        type: "try",
        prompt: "Tienes un feed con publicaciones de texto, de foto y anuncios, cada una de alto distinto, y miles de elementos. ¿`FlatList` con `getItemLayout` o FlashList? ¿Por qué?",
        answer: "FlashList con `getItemType`: las filas tienen alturas distintas, así que `getItemLayout` no aplica, y reciclar vistas por tipo rinde mucho en listas largas y variadas. Para una lista corta y simple, `FlatList` alcanza.",
      },
      {
        type: "check",
        question: "Al hacer scroll rápido, tu lista dispara `cargarMas()` tres veces y aparecen productos repetidos. ¿Qué cambias?",
        options: [
          "Bajas `onEndReachedThreshold` a 0 para que no se dispare nunca antes de tocar el final exacto.",
          "Antes de pedir más, revisas si ya hay una carga en curso (o usas una librería que lo controle).",
          "Cambias `FlatList` por `ScrollView`, que llama a `onEndReached` una sola vez por lista.",
        ],
        answer: 1,
        explanation: "`onEndReached` puede llamarse varias veces mientras llega la página siguiente. Proteger la llamada con un indicador de carga evita pedidos duplicados. Con umbral 0 la carga llega tarde y el usuario ve el final vacío.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus pantallas ya muestran listas rápidas. Pero una app tiene muchas pantallas: el catálogo, el detalle de un producto, el carrito. En el próximo módulo vas a aprender a navegar entre ellas con Expo Router.",
      },
    ],
    keyTakeaways: [
      "Memoriza las filas (o activa React Compiler) para que un render del padre no repinte toda la lista.",
      "Con filas de altura fija, `getItemLayout` evita medir: offset = (alto + separador) × índice.",
      "Pagina con `onEndReached` y evita pedidos duplicados mientras hay una carga en curso.",
      "FlashList recicla vistas: deriva todo del `item` y no guardes estado propio en la fila.",
    ],
    practice: ["react-native-rango-visible-lista"],
  },
];

export default lessons;
