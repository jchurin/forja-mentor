import type { Track } from "../types";

const track: Track = {
  slug: "react-native",
  title: "React Native de cero a producción",
  description:
    "Crea apps nativas para iOS y Android con React Native y Expo: arquitectura, estilos, listas, navegación, datos offline, animaciones, rendimiento, publicación y seguridad.",
  kind: "tecnologia",
  icon: "📱",
  skillIds: ["react-native"],
  lessons: [
    {
      slug: "react-native-arquitectura-nueva-jsi-fabric",
      title: "Cómo funciona React Native: Nueva Arquitectura, JSI y Fabric",
      summary:
        "Entiende qué ocurre entre tu código React y la pantalla del móvil: hilos, Hermes, JSI, Fabric, TurboModules y Codegen en la Nueva Arquitectura.",
      skillId: "react-native",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "React Native te permite escribir aplicaciones móviles con React y JavaScript, pero el resultado no es una página web dentro de una app: cada `<View>` se convierte en una vista **nativa** real (`UIView` en iOS, `android.view.View` en Android). Entender cómo se conecta tu JavaScript con esas vistas explica casi todo lo demás: por qué algunas animaciones van fluidas y otras no, por qué una lista larga se atasca o por qué ciertas librerías requieren una versión mínima.",
        },
        { type: "h2", text: "El modelo mental: React describe, la plataforma pinta" },
        {
          type: "p",
          text: "Igual que en la web, tus componentes son funciones que devuelven una descripción de la interfaz. La diferencia está en el **renderer**: en lugar de `react-dom`, que crea nodos del DOM, React Native usa un renderer que crea y actualiza vistas nativas. Tu lógica (estado, hooks, peticiones) es React puro; lo que cambia son los componentes primitivos y el camino hasta la pantalla.",
        },
        {
          type: "list",
          items: [
            "**Hilo de JavaScript**: ejecuta tu código React, los manejadores de eventos y la lógica de negocio sobre el motor **Hermes**, optimizado para móviles (compila a bytecode en el build y arranca rápido).",
            "**Hilo principal o de UI**: el de la plataforma; dibuja las vistas nativas y recibe los toques. Si se bloquea, la app se congela.",
            "**Hilos en segundo plano**: calculan el layout con **Yoga**, el motor que implementa flexbox en C++.",
          ],
        },
        { type: "h2", text: "Del bridge a JSI" },
        {
          type: "p",
          text: "La arquitectura original comunicaba JavaScript y nativo a través de un **bridge** asíncrono: cada llamada se serializaba a JSON, se encolaba y se procesaba en el otro lado. Funcionaba, pero añadía latencia, impedía llamadas síncronas y convertía en cuello de botella cualquier interacción intensa, como un gesto que actualiza la interfaz 60 veces por segundo.",
        },
        {
          type: "p",
          text: "La **Nueva Arquitectura**, activada por defecto desde React Native 0.76 y la única disponible desde 0.82, sustituye el bridge por **JSI** (JavaScript Interface): una API en C++ que permite al motor de JavaScript mantener referencias directas a objetos nativos y llamar a sus métodos, incluso de forma síncrona, sin serializar nada. Sobre JSI se construyen las otras piezas:",
        },
        {
          type: "list",
          items: [
            "**Fabric**, el nuevo renderer: mantiene el árbol de vistas en C++, admite las funciones concurrentes de React 18/19 (transiciones, Suspense) y permite medir el layout de forma síncrona, por lo que `useLayoutEffect` funciona como en la web, sin parpadeos.",
            "**TurboModules**: módulos nativos (cámara, almacenamiento, sensores) que se cargan de forma perezosa cuando se usan por primera vez, mejorando el arranque.",
            "**Codegen**: genera el código de unión C++/Objective-C/Kotlin a partir de una especificación tipada en TypeScript, para que JS y nativo no se desincronicen.",
            "**Modo bridgeless**: ya no existe el bridge ni siquiera como capa de compatibilidad para el código nuevo.",
          ],
        },
        {
          type: "code",
          lang: "ts",
          code: `// specs/NativeDeviceInfo.ts — especificación de un TurboModule
import type { TurboModule } from "react-native";
import { TurboModuleRegistry } from "react-native";

export interface Spec extends TurboModule {
  getBatteryLevel(): number;            // síncrono gracias a JSI
  getFreeDiskSpace(): Promise<number>;  // asíncrono cuando la operación es lenta
}

export default TurboModuleRegistry.getEnforcing<Spec>("NativeDeviceInfo");`,
          caption: "Codegen genera a partir de este archivo las interfaces nativas que debes implementar.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Rara vez escribirás TurboModules a mano: con Expo Modules API (Swift y Kotlin) o con librerías existentes cubres casi todos los casos. Pero saber que existen te ayuda a evaluar dependencias: una librería que no soporta la Nueva Arquitectura hoy es una librería abandonada.",
        },
        { type: "h2", text: "Qué implica para tu código" },
        {
          type: "list",
          items: [
            "Tu JavaScript sigue corriendo en un solo hilo: un cálculo de 200 ms en un `onPress` bloquea los toques y las animaciones que dependan de JS.",
            "Las animaciones fluidas se ejecutan en el hilo de UI (con Reanimated o el driver nativo), no en el de JavaScript.",
            "Las APIs del navegador no existen: no hay `window.document`, `localStorage` ni CSS. Sí hay `fetch`, `setTimeout`, `Intl` y la mayor parte del JavaScript moderno.",
            "React es el mismo: hooks, contexto, reducers, Suspense y React Compiler funcionan igual que en la web.",
          ],
        },
        {
          type: "p",
          text: "Con este mapa en la cabeza, el resto de la ruta encaja: los estilos son objetos que Yoga traduce a layout, las listas virtualizan para no crear miles de vistas nativas, y el rendimiento consiste en mantener libres tanto el hilo de JavaScript como el de UI.",
        },
      ],
      keyTakeaways: [
        "React Native renderiza vistas nativas reales; tu lógica es React estándar.",
        "Hay al menos dos hilos clave: JavaScript (Hermes) y UI; bloquear cualquiera congela la app.",
        "JSI sustituye al bridge y permite llamadas directas, incluso síncronas, entre JS y nativo.",
        "Fabric, TurboModules y Codegen forman la Nueva Arquitectura, la única desde React Native 0.82.",
      ],
    },
    {
      slug: "react-native-expo-vs-bare-y-entorno",
      title: "Expo o proyecto nativo puro: crear y estructurar tu app",
      summary:
        "Compara Expo y React Native sin framework, entiende development builds, prebuild y config plugins, y monta un entorno de desarrollo profesional.",
      skillId: "react-native",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Durante años la primera decisión de un proyecto React Native fue \"¿Expo o bare?\", y la respuesta típica era \"Expo para prototipos, bare para apps serias\". Eso ya no es cierto. La documentación oficial de React Native recomienda empezar con un **framework**, y Expo es el que la mayoría de equipos usa en producción, incluidas apps con millones de usuarios.",
        },
        { type: "h2", text: "Qué es Expo hoy" },
        {
          type: "list",
          items: [
            "**SDK**: módulos mantenidos y probados juntos para cámara, archivos, notificaciones, almacenamiento seguro, localización, imágenes y más, todos compatibles con la Nueva Arquitectura.",
            "**Expo Router**: navegación basada en archivos, con deep links automáticos.",
            "**Development builds**: tu propia versión de la app de desarrollo, con exactamente las librerías nativas que usas. Expo Go sigue existiendo, pero solo para aprender y prototipar: no admite código nativo personalizado.",
            "**Continuous Native Generation (CNG)**: las carpetas `ios/` y `android/` se generan a partir de `app.json` y de los config plugins con `npx expo prebuild`, en lugar de editarse a mano.",
            "**EAS** (servicios en la nube): builds firmados (`eas build`), envío a las tiendas (`eas submit`) y actualizaciones OTA (`eas update`).",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `# Crear el proyecto (plantilla con Expo Router y TypeScript)
npx create-expo-app@latest mi-app
cd mi-app

# Añadir una librería nativa con la versión compatible con tu SDK
npx expo install expo-camera react-native-mmkv

# Generar un development build y ejecutarlo en el simulador/dispositivo
npx expo run:ios      # o: npx expo run:android
# ...o en la nube:
eas build --profile development --platform android`,
          caption: "Flujo habitual: `expo install` resuelve versiones compatibles con tu SDK.",
        },
        { type: "h2", text: "Config plugins en lugar de editar Xcode" },
        {
          type: "p",
          text: "Con CNG, cualquier cambio nativo (permisos, esquemas de URL, iconos, entitlements) se declara en la configuración y se aplica al generar los proyectos nativos. Esto hace que actualizar de versión sea mucho más fácil: en vez de fusionar a mano cambios en `AppDelegate` o en `build.gradle`, regeneras.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// app.config.ts
import type { ExpoConfig } from "expo/config";

const config: ExpoConfig = {
  name: "Mi Tienda",
  slug: "mi-tienda",
  scheme: "mitienda", // deep links: mitienda://...
  ios: { bundleIdentifier: "com.ejemplo.mitienda" },
  android: { package: "com.ejemplo.mitienda" },
  plugins: [
    "expo-router",
    ["expo-camera", { cameraPermission: "Usamos la cámara para escanear códigos de productos." }],
  ],
  experiments: { typedRoutes: true },
};

export default config;`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Añade `ios/` y `android/` al `.gitignore` cuando uses CNG. Si alguna vez necesitas un cambio que ningún plugin cubre, escribe un config plugin propio en lugar de editar los archivos generados: tus cambios sobrevivirán al siguiente `prebuild`.",
        },
        { type: "h2", text: "¿Cuándo un proyecto sin framework?" },
        {
          type: "p",
          text: "Un proyecto creado con la CLI de la comunidad (`npx @react-native-community/cli init`) te da control total sobre los proyectos nativos, a cambio de mantener tú mismo la configuración, las actualizaciones y la compatibilidad entre librerías. Tiene sentido cuando integras React Native **dentro de una app nativa existente** (brownfield), cuando tu equipo tiene mucha experiencia nativa y requisitos de build muy específicos, o cuando una política corporativa impide ciertos servicios. Incluso en esos casos puedes usar módulos de Expo sueltos instalando el paquete `expo`.",
        },
        {
          type: "p",
          text: "Sea cual sea tu elección, planifica las actualizaciones. Expo publica varias versiones de SDK al año, cada una ligada a una versión concreta de React Native, y conviene no quedarse más de una o dos por detrás: las tiendas exigen periódicamente versiones recientes de los SDK de iOS y Android. Con CNG, actualizar suele reducirse a `npx expo install expo@latest`, `npx expo install --fix` para alinear dependencias, `npx expo-doctor` para detectar incompatibilidades y regenerar los proyectos nativos.",
        },
        { type: "h2", text: "Un entorno profesional" },
        {
          type: "list",
          items: [
            "**TypeScript** en modo estricto desde el primer día y alias de rutas (`@/components`).",
            "**React Native DevTools** (se abre con la tecla `j` en Metro) para depurar con breakpoints, inspeccionar componentes y perfilar.",
            "ESLint con `eslint-config-expo` y las reglas de hooks; Prettier para el formato.",
            "Dispositivos reales además de simuladores: el rendimiento, los permisos y las notificaciones se comportan distinto.",
            "Variables de entorno con prefijo `EXPO_PUBLIC_` solo para valores públicos: se incrustan en el bundle y cualquiera puede leerlas.",
            "Perfiles en `eas.json` (`development`, `preview`, `production`) con identificadores y endpoints distintos para no mezclar datos de prueba y reales.",
          ],
        },
      ],
      keyTakeaways: [
        "React Native recomienda empezar con un framework; Expo es la opción estándar en 2026.",
        "Usa development builds para trabajar con librerías nativas; Expo Go es solo para prototipos.",
        "Con CNG, los cambios nativos se declaran en `app.config.ts` y config plugins, y `ios/`/`android/` se regeneran.",
        "Un proyecto sin framework tiene sentido sobre todo en apps brownfield o con requisitos nativos muy específicos.",
      ],
    },
    {
      slug: "react-native-componentes-core-y-estilos-flexbox",
      title: "Componentes básicos, estilos y flexbox en React Native",
      summary:
        "Aprende View, Text, Image, Pressable, TextInput y ScrollView, cómo funciona StyleSheet y las diferencias del flexbox móvil frente a la web.",
      skillId: "react-native",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En React Native no existen `div`, `span` ni CSS. En su lugar tienes un conjunto pequeño de **componentes primitivos** que se traducen a vistas nativas, y estilos escritos como objetos de JavaScript. Con media docena de primitivos y flexbox construyes prácticamente cualquier pantalla.",
        },
        { type: "h2", text: "Los primitivos esenciales" },
        {
          type: "list",
          items: [
            "`View`: el contenedor genérico, equivalente a un `div`. Admite layout, estilos, toques y accesibilidad.",
            "`Text`: **todo texto debe ir dentro de un `Text`**; poner un string suelto dentro de una `View` lanza un error. Los `Text` anidados heredan estilos de texto.",
            "`Image`: imágenes locales (`require`) o remotas (`{ uri }`); las remotas necesitan dimensiones explícitas. En proyectos Expo, `expo-image` añade caché en disco, placeholders y mejor rendimiento.",
            "`Pressable`: la base para cualquier elemento tocable, con estados `pressed`, `hitSlop` para ampliar el área táctil y soporte de pulsación larga.",
            "`TextInput`: campo de texto, con `keyboardType`, `autoComplete`, `secureTextEntry` y `returnKeyType`.",
            "`ScrollView`: contenido desplazable que renderiza **todos** sus hijos; para listas largas usa `FlatList`.",
          ],
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { Image, Pressable, StyleSheet, Text, View } from "react-native";

type Props = { nombre: string; precio: number; foto: string; onAgregar: () => void };

export function TarjetaProducto({ nombre, precio, foto, onAgregar }: Props) {
  return (
    <View style={styles.tarjeta}>
      <Image source={{ uri: foto }} style={styles.foto} accessibilityIgnoresInvertColors />
      <View style={styles.info}>
        <Text style={styles.nombre} numberOfLines={2}>{nombre}</Text>
        <Text style={styles.precio}>{precio.toFixed(2)} €</Text>
      </View>
      <Pressable
        onPress={onAgregar}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={\`Añadir \${nombre} al carrito\`}
        style={({ pressed }) => [styles.boton, pressed && styles.botonPulsado]}
      >
        <Text style={styles.botonTexto}>Añadir</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 12, backgroundColor: "#fff" },
  foto: { width: 64, height: 64, borderRadius: 8 },
  info: { flex: 1 }, // ocupa el espacio sobrante entre la foto y el botón
  nombre: { fontSize: 16, fontWeight: "600" },
  precio: { marginTop: 4, color: "#555" },
  boton: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 8, backgroundColor: "#1f6feb" },
  botonPulsado: { opacity: 0.7 },
  botonTexto: { color: "#fff", fontWeight: "600" },
});`,
          caption: "Fila con imagen, texto flexible y botón con estado pulsado.",
        },
        { type: "h2", text: "Estilos como objetos" },
        {
          type: "p",
          text: "Los estilos usan camelCase (`backgroundColor`) y números sin unidad, que representan **puntos independientes de la densidad** (dp): 16 se ve del mismo tamaño físico en una pantalla normal y en una de alta densidad. No hay cascada ni selectores; cada componente recibe su estilo explícitamente. La prop `style` acepta un array, y los elementos posteriores sobrescriben a los anteriores, lo que permite componer variantes con condiciones: `[styles.base, activo && styles.activo]`. Los valores falsos del array se ignoran.",
        },
        {
          type: "p",
          text: "`StyleSheet.create` valida los estilos en desarrollo y documenta la intención; `StyleSheet.flatten` combina un array en un solo objeto. Muchos equipos usan además una capa de diseño: temas con tokens (colores, espaciados), o librerías como NativeWind (clases de Tailwind) o Tamagui, que compilan estilos de forma eficiente.",
        },
        { type: "h2", text: "Flexbox con valores por defecto distintos" },
        {
          type: "list",
          items: [
            "`flexDirection` es `column` por defecto (en la web es `row`): los hijos se apilan verticalmente.",
            "`flex: 1` hace que un elemento ocupe el espacio disponible en el eje principal; la vista raíz de una pantalla suele llevarlo.",
            "`alignContent` es `flex-start` y `flexShrink` es `0` por defecto.",
            "`gap`, `rowGap` y `columnGap` están soportados y evitan márgenes en cada hijo.",
            "Posicionamiento `absolute` relativo al padre; no hay `fixed` ni `float`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Respeta las zonas seguras: la muesca, la isla dinámica y la barra de gestos tapan contenido. Usa `react-native-safe-area-context` (`SafeAreaView` o `useSafeAreaInsets`) en lugar de márgenes fijos, porque cada dispositivo es distinto. El `SafeAreaView` del core está obsoleto.",
        },
        { type: "h2", text: "Adaptarse a la pantalla y al usuario" },
        {
          type: "p",
          text: "Usa `useWindowDimensions()` para reaccionar al tamaño y la orientación (tabletas, pantallas plegables), y `useColorScheme()` para el modo oscuro. Respeta el tamaño de letra que el usuario eligió en el sistema: no desactives `allowFontScaling` y diseña para que el texto pueda crecer sin cortarse. Para teclados, `KeyboardAvoidingView` o librerías como `react-native-keyboard-controller` evitan que el teclado tape el input activo.",
        },
      ],
      keyTakeaways: [
        "Todo texto va dentro de `Text`; `View` es el contenedor genérico y `Pressable` la base de lo tocable.",
        "Los estilos son objetos en camelCase con unidades independientes de la densidad; los arrays permiten variantes.",
        "Flexbox usa `column` por defecto y `flex: 1` para ocupar el espacio disponible.",
        "Respeta zonas seguras, tamaño de letra del sistema y modo oscuro.",
      ],
    },
    {
      slug: "react-native-listas-flatlist-rendimiento",
      title: "Listas en React Native: FlatList, SectionList y FlashList",
      summary:
        "Renderiza listas largas sin tirones: virtualización, keyExtractor, getItemLayout, ventanas de render, paginación infinita y FlashList.",
      skillId: "react-native",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Casi todas las apps móviles giran en torno a listas: feeds, chats, catálogos, resultados de búsqueda. Una `ScrollView` con 2.000 elementos crea 2.000 árboles de vistas nativas de golpe, consume memoria y tarda segundos en aparecer. Las listas **virtualizadas** resuelven el problema renderizando solo lo que está en pantalla y un margen alrededor.",
        },
        { type: "h2", text: "Cómo virtualiza FlatList" },
        {
          type: "p",
          text: "`FlatList` mantiene montada una **ventana** de elementos alrededor de la zona visible, medida en pantallas completas (`windowSize`, 21 por defecto: 10 por arriba, 10 por abajo y la visible). Al desplazarte, monta los que entran en la ventana por lotes y desmonta los que salen, mostrando espacio en blanco si el usuario va más rápido que el render. Consecuencia importante: un elemento que sale de la ventana **pierde su estado local**, así que no guardes en él nada que deba sobrevivir al scroll.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { memo, useCallback } from "react";
import { FlatList, Text, View, StyleSheet } from "react-native";

type Mensaje = { id: string; autor: string; texto: string };
const ALTO = 72;

const FilaMensaje = memo(function FilaMensaje({ item }: { item: Mensaje }) {
  return (
    <View style={styles.fila}>
      <Text style={styles.autor}>{item.autor}</Text>
      <Text numberOfLines={1}>{item.texto}</Text>
    </View>
  );
});

export function ListaMensajes({ mensajes, cargarMas, cargando }: {
  mensajes: Mensaje[]; cargarMas: () => void; cargando: boolean;
}) {
  const renderItem = useCallback(({ item }: { item: Mensaje }) => <FilaMensaje item={item} />, []);

  return (
    <FlatList
      data={mensajes}
      renderItem={renderItem}
      keyExtractor={(m) => m.id}
      getItemLayout={(_, index) => ({ length: ALTO, offset: ALTO * index, index })}
      onEndReached={() => { if (!cargando) cargarMas(); }}
      onEndReachedThreshold={0.5} // a media pantalla del final
      ListEmptyComponent={<Text>No hay mensajes todavía.</Text>}
      ListFooterComponent={cargando ? <Text>Cargando…</Text> : null}
      initialNumToRender={12}
      windowSize={11}
    />
  );
}

const styles = StyleSheet.create({
  fila: { height: ALTO, paddingHorizontal: 16, justifyContent: "center" },
  autor: { fontWeight: "600" },
});`,
          caption: "Fila memorizada, key estable, layout conocido y paginación al llegar al final.",
        },
        { type: "h2", text: "Las props que más importan" },
        {
          type: "list",
          items: [
            "`keyExtractor`: devuelve un id estable del dato. Igual que en React web, el índice provoca errores al insertar o reordenar.",
            "`getItemLayout`: si todas las filas tienen la misma altura, evita que la lista tenga que medirlas y hace que `scrollToIndex` funcione al instante. El offset de la fila `i` es `alto * i` (más los separadores si los hay).",
            "`renderItem` estable y filas memorizadas: si el padre se re-renderiza, las filas no deberían hacerlo. React Compiler hace esta memorización por ti si lo tienes activado.",
            "`windowSize`, `initialNumToRender` y `maxToRenderPerBatch`: valores más bajos ahorran memoria y CPU a cambio de más zonas en blanco al hacer scroll rápido.",
            "`extraData`: si la fila depende de algo que no está en `data` (por ejemplo el id seleccionado), pásalo aquí o la lista no se enterará del cambio.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca anides una `FlatList` vertical dentro de una `ScrollView` vertical: la lista interior pierde la virtualización y renderiza todo. Usa `ListHeaderComponent` y `ListFooterComponent` para el contenido que va antes y después, o una `SectionList` si hay grupos.",
        },
        { type: "h2", text: "SectionList y FlashList" },
        {
          type: "p",
          text: "`SectionList` añade cabeceras de sección (contactos por letra, pedidos por fecha) con la opción de dejarlas fijas mientras se desplaza. Para listas exigentes, **FlashList** de Shopify cambia de estrategia: en lugar de montar y desmontar, **recicla** las vistas que salen de pantalla para los elementos que entran, como hacen `UICollectionView` y `RecyclerView`. Su versión 2, construida para la Nueva Arquitectura, ya no necesita estimar el tamaño de los elementos y suele ser la mejor opción para feeds con miles de filas heterogéneas.",
        },
        {
          type: "p",
          text: "El reciclaje tiene una contrapartida: el componente de la fila se reutiliza con otro `item`, así que si guardas estado local con `useState` verás datos del elemento anterior. Deriva todo del `item` o reinicia el estado cuando cambie su id. Para filas de tipos muy distintos (texto, imagen, anuncio), indica `getItemType` para que solo se reciclen entre sí las del mismo tipo.",
        },
        { type: "h2", text: "Paginación e imágenes" },
        {
          type: "p",
          text: "`onEndReached` puede dispararse varias veces seguidas; protégete con un indicador de carga o, mejor, usa `useInfiniteQuery` de TanStack Query, que deduplica peticiones y gestiona el cursor. Para \"tirar para refrescar\" usa `refreshing` y `onRefresh`. Las imágenes son la causa más común de listas lentas: pide al servidor miniaturas del tamaño real en el que se muestran, usa `expo-image` con caché y evita decodificar fotos de 4000 píxeles para un avatar de 40.",
        },
      ],
      keyTakeaways: [
        "Usa listas virtualizadas para cualquier colección que pueda crecer; `ScrollView` renderiza todo.",
        "Da `keyExtractor` con ids estables y `getItemLayout` si la altura es fija.",
        "Memoriza filas y `renderItem` para que un render del padre no repinte toda la lista.",
        "FlashList recicla vistas: deriva el contenido del `item` y no guardes estado por fila.",
        "Optimiza imágenes y pagina con un mecanismo que evite peticiones duplicadas.",
      ],
    },
    {
      slug: "react-native-navegacion-expo-router",
      title: "Navegación con Expo Router y React Navigation",
      summary:
        "Estructura la navegación de tu app con stacks, tabs y modales usando Expo Router, rutas dinámicas, parámetros tipados y rutas protegidas.",
      skillId: "react-native",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La navegación móvil no se parece a la web. No hay una barra de direcciones: hay **pilas** de pantallas que se apilan y se retiran con un gesto, **pestañas** que conservan su propio historial y **modales** que se presentan por encima. Los usuarios esperan las transiciones y gestos nativos de cada plataforma, así que conviene usar navegadores que los implementen de verdad.",
        },
        { type: "h2", text: "React Navigation y Expo Router" },
        {
          type: "p",
          text: "**React Navigation** es la librería de referencia: su `native-stack` usa los controladores de navegación nativos (`UINavigationController`, fragments en Android), con gestos y animaciones auténticos. **Expo Router** se construye encima y añade **rutas basadas en archivos**: cada archivo dentro de `app/` es una pantalla, y la estructura de carpetas define la jerarquía. A cambio obtienes deep links automáticos para todas las pantallas, rutas tipadas y un modelo mental parecido al de Next.js.",
        },
        {
          type: "code",
          lang: "text",
          code: `app/
├── _layout.tsx            # Stack raíz
├── (auth)/
│   ├── _layout.tsx
│   └── login.tsx          # /login
├── (tabs)/
│   ├── _layout.tsx        # Tabs: inicio, buscar, perfil
│   ├── index.tsx          # /
│   ├── buscar.tsx         # /buscar
│   └── perfil.tsx         # /perfil
├── producto/[id].tsx      # /producto/42  (ruta dinámica)
└── carrito.tsx            # presentado como modal`,
          caption: "Los grupos entre paréntesis organizan rutas sin aparecer en la URL.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `// app/_layout.tsx
import { Stack } from "expo-router";
import { useSesion } from "@/lib/sesion";

export default function RootLayout() {
  const { usuario, cargando } = useSesion();
  if (cargando) return null; // o mantener la pantalla de inicio (splash)

  return (
    <Stack>
      <Stack.Protected guard={!!usuario}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="producto/[id]" options={{ title: "Producto" }} />
        <Stack.Screen name="carrito" options={{ presentation: "modal" }} />
      </Stack.Protected>
      <Stack.Protected guard={!usuario}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

// app/producto/[id].tsx
import { Link, useLocalSearchParams, router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Producto() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data } = useProducto(id); // los datos se piden con el id, no se pasan por parámetros
  return (
    <View>
      <Text>{data?.nombre}</Text>
      <Link href="/carrito">Ver carrito</Link>
      <Button title="Volver" onPress={() => router.back()} />
    </View>
  );
}`,
          caption: "Rutas protegidas por sesión, modal y ruta dinámica con parámetros.",
        },
        { type: "h2", text: "Parámetros: identificadores, no objetos" },
        {
          type: "p",
          text: "Es tentador pasar el objeto completo de un producto como parámetro de navegación. No lo hagas: los parámetros deben ser **serializables y pequeños** porque forman parte del deep link y del estado de navegación persistido. Pasa el `id` y deja que la pantalla obtenga los datos, idealmente desde una caché como TanStack Query, que ya los tendrá si vienes de la lista. Así la pantalla funciona igual si se abre desde la app, desde una notificación o desde un enlace.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los parámetros de ruta llegan de fuera cuando la app se abre con un deep link. Trátalos como entrada no confiable: valida su formato antes de usarlos y nunca dejes que un parámetro decida, por sí solo, una acción sensible como confirmar un pago.",
        },
        { type: "h2", text: "Patrones habituales" },
        {
          type: "list",
          items: [
            "**Autenticación**: rutas protegidas (`Stack.Protected` o redirecciones en el layout) en lugar de comprobar la sesión en cada pantalla. Cuando el guard cambia, el navegador elimina las pantallas que ya no son accesibles.",
            "**Tabs con stacks anidados**: cada pestaña tiene su propio stack, de modo que volver a una pestaña conserva dónde estabas.",
            "**Modales** para tareas cortas y autocontenidas (filtros, carrito, compartir); pantallas normales para el flujo principal.",
            "**Estado en la URL**: filtros y búsquedas como parámetros (`router.setParams`) para que sobrevivan y se puedan compartir.",
            "**Eventos de foco**: `useFocusEffect` para refrescar datos o pausar un vídeo al entrar o salir de una pantalla, ya que las pantallas de un stack no se desmontan al navegar hacia delante.",
          ],
        },
        { type: "h2", text: "Gestos y plataforma" },
        {
          type: "p",
          text: "Respeta las convenciones de cada sistema: en iOS el gesto de deslizar desde el borde vuelve atrás; en Android el botón o gesto Atrás del sistema debe hacer lo mismo y, en la raíz, salir de la app. Ambos navegadores lo gestionan por ti si no los bloqueas. Si necesitas impedir la salida de una pantalla con cambios sin guardar, usa `usePreventRemove` para pedir confirmación en lugar de desactivar el gesto.",
        },
      ],
      keyTakeaways: [
        "Expo Router define la navegación con archivos sobre React Navigation y da deep links automáticos.",
        "Usa `native-stack` para gestos y transiciones nativas reales.",
        "Pasa identificadores como parámetros y obtén los datos en la pantalla.",
        "Protege rutas desde el layout según la sesión y valida los parámetros que llegan por deep link.",
      ],
    },
    {
      slug: "react-native-estado-y-datos-remotos",
      title: "Estado y datos remotos en apps móviles",
      summary:
        "Gestiona estado local, global y del servidor en React Native con TanStack Query, conectividad, foco de la app y reintentos en redes móviles.",
      skillId: "react-native",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Todo lo que sabes de estado en React se aplica en React Native: `useState` para lo local, `useReducer` para transiciones complejas, contexto para lo transversal. Lo que cambia es el entorno: la red puede desaparecer en un túnel, la app pasa a segundo plano y vuelve horas después, y el sistema operativo puede matarla en cualquier momento para liberar memoria.",
        },
        { type: "h2", text: "Separa estado del cliente y caché del servidor" },
        {
          type: "list",
          items: [
            "**Estado de UI**: formularios, pestaña activa, un modal abierto. Local, con `useState`.",
            "**Estado global del cliente**: sesión, preferencias, carrito local. Contexto o una store ligera como Zustand o Jotai.",
            "**Datos del servidor**: productos, mensajes, perfil. Es una **caché** de algo que vive en otro sitio; usa TanStack Query, que gestiona caché, reintentos, deduplicación, paginación y revalidación.",
          ],
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { QueryClient, QueryClientProvider, focusManager, onlineManager, useQuery } from "@tanstack/react-query";
import NetInfo from "@react-native-community/netinfo";
import { AppState, Platform } from "react-native";
import { useEffect } from "react";

// 1. La conectividad real del dispositivo alimenta a TanStack Query
onlineManager.setEventListener((setOnline) =>
  NetInfo.addEventListener((s) => setOnline(!!s.isConnected))
);

// 2. Volver a primer plano cuenta como "foco": revalida datos obsoletos
function useFocoDeApp() {
  useEffect(() => {
    const sub = AppState.addEventListener("change", (estado) => {
      if (Platform.OS !== "web") focusManager.setFocused(estado === "active");
    });
    return () => sub.remove();
  }, []);
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, retry: 2, gcTime: 24 * 60 * 60_000 },
  },
});

export function Proveedores({ children }: { children: React.ReactNode }) {
  useFocoDeApp();
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

export function usePedidos() {
  return useQuery({
    queryKey: ["pedidos"],
    queryFn: async ({ signal }) => {
      const res = await fetch(\`\${process.env.EXPO_PUBLIC_API_URL}/pedidos\`, { signal });
      if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
      return (await res.json()) as Pedido[];
    },
  });
}`,
          caption: "Conectar TanStack Query con la red del dispositivo y el ciclo de vida de la app.",
        },
        {
          type: "p",
          text: "Con esta configuración, si el usuario pierde la conexión las consultas se pausan en lugar de fallar; cuando vuelve, se reanudan. Al regresar a la app tras un rato, los datos más antiguos que `staleTime` se revalidan automáticamente. Y como el `signal` llega a `fetch`, salir de una pantalla cancela la petición en curso.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "`fetch` no falla con respuestas 4xx o 5xx: solo rechaza la promesa ante errores de red. Comprueba siempre `res.ok` y lanza un error para que la librería lo trate como fallo y aplique reintentos.",
        },
        { type: "h2", text: "Mutaciones y actualizaciones optimistas" },
        {
          type: "p",
          text: "En móvil la latencia es alta y variable, así que las **actualizaciones optimistas** se notan muchísimo: marcar un mensaje como leído o dar like debería reflejarse al instante. Con `useMutation`, en `onMutate` actualizas la caché de forma provisional y guardas el valor anterior; en `onError` lo restauras; en `onSettled` invalidas la consulta para sincronizar con el servidor. Para mutaciones que deben sobrevivir a un cierre de la app, persiste la cola (lo verás en la lección de almacenamiento offline).",
        },
        { type: "h2", text: "Redes móviles: diseña para lo peor" },
        {
          type: "list",
          items: [
            "Pon **timeouts** a las peticiones (`AbortSignal.timeout(15_000)` o un `AbortController`): en una red mala, una petición puede quedarse colgada indefinidamente.",
            "Reintenta solo operaciones **idempotentes** o con clave de idempotencia; reintentar un `POST` de pago sin ella puede cobrar dos veces.",
            "Muestra estados vacíos, de error con un botón de reintentar y datos en caché con un aviso de \"sin conexión\" en lugar de una pantalla en blanco.",
            "Pide solo lo que necesitas: paginación, campos concretos y compresión. Cada kilobyte cuesta batería y datos al usuario.",
            "Recuerda que puede haber **varias versiones de tu app** en uso a la vez: el servidor debe seguir aceptando las versiones antiguas durante meses.",
          ],
        },
        { type: "h2", text: "El ciclo de vida importa" },
        {
          type: "p",
          text: "Cuando la app pasa a segundo plano, el sistema puede suspenderla y, más tarde, terminarla sin avisar. Todo lo que esté solo en memoria desaparece. Guarda el borrador de un formulario largo, el carrito o la posición en un flujo de varios pasos en almacenamiento persistente, y restaura el estado de navegación si tiene sentido. Usa `AppState` para pausar trabajo costoso (sondeos, temporizadores, vídeo) cuando la app no está activa.",
        },
      ],
      keyTakeaways: [
        "Separa estado de UI, estado global del cliente y caché de datos del servidor.",
        "Conecta TanStack Query con NetInfo y `AppState` para pausar sin red y revalidar al volver.",
        "Comprueba `res.ok`, usa timeouts y reintenta solo operaciones idempotentes.",
        "Usa actualizaciones optimistas para ocultar la latencia móvil.",
        "Persiste lo importante: el sistema puede terminar tu app en segundo plano.",
      ],
    },
    {
      slug: "react-native-apis-de-plataforma-y-permisos",
      title: "APIs de plataforma y permisos en iOS y Android",
      summary:
        "Accede a cámara, ubicación y notificaciones pidiendo permisos en el momento justo, y escribe código específico por plataforma sin duplicar la app.",
      skillId: "react-native",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Lo que hace valiosa una app móvil frente a una web suele ser el acceso al dispositivo: cámara, ubicación, notificaciones, biometría, contactos, sensores. Cada una de esas capacidades está protegida por **permisos** que el usuario concede o niega, y que iOS y Android gestionan de forma ligeramente distinta. Hacerlo bien marca la diferencia entre una app que inspira confianza y una que se desinstala en el primer minuto.",
        },
        { type: "h2", text: "Código por plataforma" },
        {
          type: "list",
          items: [
            "`Platform.OS` vale `\"ios\"`, `\"android\"` o `\"web\"`; `Platform.select({ ios: ..., android: ..., default: ... })` elige un valor.",
            "Extensiones de archivo: `Boton.ios.tsx` y `Boton.android.tsx` se resuelven automáticamente al importar `./Boton`. Úsalas cuando la diferencia es grande.",
            "`Platform.Version` da la versión del sistema (número de API en Android), útil para funciones que solo existen desde cierta versión.",
            "Prefiere módulos que abstraen la diferencia (los del SDK de Expo) antes que ramificar tu código.",
          ],
        },
        { type: "h2", text: "El ciclo de un permiso" },
        {
          type: "p",
          text: "Un permiso pasa por varios estados: **no determinado** (nunca se ha preguntado), **concedido**, **denegado** (pero se puede volver a preguntar) y **denegado de forma permanente**, cuando el sistema ya no mostrará el diálogo y la única salida es que el usuario lo active en Ajustes. iOS solo muestra el diálogo del sistema una vez; Android permite repetir, pero tras dos negativas deja de mostrarlo. Las APIs de Expo exponen esto como `status`, `granted` y `canAskAgain`.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import * as Location from "expo-location";
import { Alert, Linking } from "react-native";

export async function obtenerUbicacionParaTiendas() {
  let permiso = await Location.getForegroundPermissionsAsync();

  if (!permiso.granted && permiso.canAskAgain) {
    // Pedimos en el momento en que el usuario toca "Tiendas cercanas", no al arrancar
    permiso = await Location.requestForegroundPermissionsAsync();
  }

  if (!permiso.granted) {
    if (!permiso.canAskAgain) {
      Alert.alert(
        "Ubicación desactivada",
        "Para ver tiendas cercanas, activa la ubicación en los ajustes de la app.",
        [{ text: "Ahora no", style: "cancel" }, { text: "Abrir ajustes", onPress: () => Linking.openSettings() }]
      );
    }
    return null; // la app sigue funcionando: el usuario puede buscar por código postal
  }

  const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  return { lat: pos.coords.latitude, lng: pos.coords.longitude };
}`,
          caption: "Consultar, pedir en contexto, ofrecer Ajustes si está bloqueado y degradar con elegancia.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "En iOS, cada permiso necesita un texto de propósito en `Info.plist` (por ejemplo `NSCameraUsageDescription`); sin él la app se cierra al pedirlo y Apple la rechaza en la revisión. Con Expo lo declaras en los config plugins de `app.config.ts`. En Android, declara en el manifiesto solo los permisos que usas: las tiendas revisan los sensibles.",
        },
        { type: "h2", text: "Buenas prácticas de permisos" },
        {
          type: "list",
          items: [
            "**Pide en contexto**: justo cuando el usuario inicia la acción que lo necesita. Un muro de cinco diálogos al abrir la app consigue negativas.",
            "**Explica antes** con una pantalla propia (pre-permiso) cuando el valor no sea obvio; si el usuario dice que no ahí, no has gastado el diálogo del sistema.",
            "**Pide lo mínimo**: ubicación aproximada en lugar de precisa si basta, en primer plano antes que en segundo plano, acceso limitado a fotos con el selector del sistema en lugar de toda la galería.",
            "**Degrada con elegancia**: sin cámara, permite subir una foto; sin ubicación, buscar por dirección.",
            "**Vuelve a comprobar** al regresar a la app: el usuario puede revocar permisos desde Ajustes en cualquier momento.",
          ],
        },
        { type: "h2", text: "Notificaciones y otras APIs" },
        {
          type: "p",
          text: "Desde Android 13 las notificaciones también requieren un permiso en tiempo de ejecución, igual que en iOS. Con `expo-notifications` obtienes el token de push, programas notificaciones locales y defines canales en Android. Para la autenticación biométrica, `expo-local-authentication` muestra Face ID o la huella; úsala para desbloquear algo guardado en el almacenamiento seguro, no como única prueba de identidad ante tu servidor. Otras APIs frecuentes: `expo-haptics` para vibraciones sutiles, `expo-sharing` para la hoja de compartir del sistema y `Linking` para abrir URLs, teléfonos o la configuración.",
        },
      ],
      keyTakeaways: [
        "Usa `Platform.select` y extensiones `.ios`/`.android` solo cuando la diferencia lo justifique.",
        "Un permiso puede estar concedido, denegado o bloqueado; con bloqueo solo queda abrir Ajustes.",
        "Pide permisos en contexto, explica el porqué y solicita el alcance mínimo.",
        "Declara los textos de propósito de iOS y diseña la app para funcionar sin el permiso.",
      ],
    },
    {
      slug: "react-native-almacenamiento-offline",
      title: "Almacenamiento local y apps offline-first",
      summary:
        "Elige entre AsyncStorage, MMKV y SQLite, persiste la caché de datos y diseña una cola de sincronización offline que resuelva conflictos.",
      skillId: "react-native",
      level: "avanzado",
      minutes: 19,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "En el móvil, la ausencia de red no es un error excepcional: es una situación cotidiana en el metro, en un avión o en una nave industrial. Una app **offline-first** trata el almacenamiento local como fuente inmediata de verdad para la interfaz y sincroniza con el servidor cuando puede. Requiere elegir bien dónde guardar los datos y diseñar con cuidado la sincronización.",
        },
        { type: "h2", text: "Las opciones de almacenamiento" },
        {
          type: "list",
          items: [
            "**AsyncStorage**: clave-valor asíncrono y sencillo, almacena strings. Adecuado para preferencias pequeñas. No está cifrado y es lento con muchos datos.",
            "**MMKV** (`react-native-mmkv`): clave-valor **síncrono** sobre JSI, muchísimo más rápido que AsyncStorage. Ideal para preferencias, flags y para persistir stores o la caché de consultas. Admite una clave de cifrado, pero esa clave debe venir del almacenamiento seguro.",
            "**SQLite** (`expo-sqlite`, `op-sqlite`): base de datos relacional completa, con índices, transacciones y consultas. La opción para datos estructurados y voluminosos: mensajes, catálogos, registros. Se combina bien con ORMs como Drizzle.",
            "**Almacenamiento seguro** (`expo-secure-store`): Keychain en iOS y Keystore en Android, para tokens y secretos pequeños. Lo veremos en la lección de seguridad.",
            "**Sistema de archivos** (`expo-file-system`): fotos, PDFs y descargas grandes; guarda en la base de datos solo la ruta.",
          ],
        },
        {
          type: "code",
          lang: "ts",
          code: `import { createMMKV } from "react-native-mmkv";
import { QueryClient } from "@tanstack/react-query";
import { persistQueryClient } from "@tanstack/react-query-persist-client";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";

export const storage = createMMKV({ id: "app-cache" });

const persister = createSyncStoragePersister({
  storage: {
    getItem: (k) => storage.getString(k) ?? null,
    setItem: (k, v) => storage.set(k, v),
    removeItem: (k) => storage.remove(k),
  },
});

export const queryClient = new QueryClient({
  defaultOptions: { queries: { gcTime: 7 * 24 * 60 * 60_000 } }, // conservar una semana
});

persistQueryClient({ queryClient, persister, buster: "v3" }); // cambiar buster invalida cachés viejas`,
          caption: "La caché de TanStack Query sobrevive a reinicios gracias a MMKV: la app abre con datos.",
        },
        {
          type: "p",
          text: "Con esto, la app muestra los últimos datos conocidos al abrirse, incluso sin conexión, y los revalida en segundo plano. El parámetro `buster` es importante: si cambias la forma de los datos entre versiones, invalida la caché persistida para no leer estructuras antiguas que rompan la interfaz.",
        },
        { type: "h2", text: "La cola de sincronización" },
        {
          type: "p",
          text: "Leer offline es la parte fácil. Escribir offline exige una **cola de operaciones pendientes** persistida: cada cambio del usuario se aplica a los datos locales al instante y se encola; cuando vuelve la red, la cola se envía en orden. Para que la cola no crezca sin control y no envíe trabajo inútil, se **compacta**: crear y después editar una nota offline equivale a crearla con el contenido final; crearla y borrarla equivale a no hacer nada.",
        },
        {
          type: "code",
          lang: "ts",
          code: `type Operacion =
  | { tipo: "crear"; id: string; datos: Nota; idempotencia: string }
  | { tipo: "editar"; id: string; cambios: Partial<Nota>; version: number; idempotencia: string }
  | { tipo: "borrar"; id: string; idempotencia: string };

async function sincronizar(cola: Operacion[]) {
  for (const op of cola) {
    const res = await fetch(\`\${API}/notas/sync\`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": op.idempotencia },
      body: JSON.stringify(op),
    });
    if (res.status === 409) await resolverConflicto(op, await res.json());
    else if (!res.ok) throw new Error("Sincronización interrumpida"); // se reintenta luego
    await quitarDeLaCola(op.idempotencia);
  }
}`,
          caption: "Cada operación lleva una clave de idempotencia: reintentarla nunca la duplica.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Genera los ids de las entidades en el cliente (UUID v4 o v7) para que una nota creada offline tenga identidad antes de llegar al servidor, y envía una clave de idempotencia por operación. Si la red cae justo después de que el servidor procese la petición, el reintento no creará un duplicado.",
        },
        { type: "h2", text: "Conflictos" },
        {
          type: "p",
          text: "Si dos dispositivos editan lo mismo sin conexión, alguien tiene que decidir. Las estrategias, de menos a más complejas: **última escritura gana** (simple, pero pierde datos), **control de versiones optimista** (el servidor rechaza con 409 si la versión no coincide y el cliente fusiona o pregunta al usuario), **fusión por campo** (cada campo con su propia marca de tiempo) y **CRDTs**, estructuras que convergen solas y que usan los editores colaborativos. Elige según el coste de perder un cambio: para un \"me gusta\" basta lo simple; para una historia clínica, no.",
        },
        {
          type: "p",
          text: "Si tu dominio es intensamente offline, considera soluciones que resuelven la sincronización por ti, como PowerSync, ElectricSQL o WatermelonDB con su protocolo de sync. Y prueba siempre en condiciones reales: modo avión a mitad de una operación, la app cerrada a la fuerza con la cola llena y dos dispositivos editando lo mismo.",
        },
      ],
      keyTakeaways: [
        "AsyncStorage para lo pequeño, MMKV para clave-valor rápido, SQLite para datos estructurados.",
        "Persistir la caché de consultas permite abrir la app con datos aunque no haya red.",
        "Las escrituras offline van a una cola persistida, compactada y con claves de idempotencia.",
        "Elige una estrategia de conflictos según el coste de perder un cambio.",
      ],
    },
    {
      slug: "react-native-animaciones-reanimated-y-gestos",
      title: "Animaciones fluidas con Reanimated y Gesture Handler",
      summary:
        "Crea animaciones a 60–120 fps con Reanimated: shared values, worklets en el hilo de UI, gestos, animaciones de layout y transiciones CSS.",
      skillId: "react-native",
      level: "avanzado",
      minutes: 19,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "En móvil, una animación que da un tirón se nota más que en cualquier otra plataforma, porque el usuario está tocando la pantalla con el dedo: espera que el contenido lo siga exactamente. Para conseguir 60 o 120 fotogramas por segundo, cada fotograma debe calcularse en menos de 16 u 8 milisegundos. Si ese cálculo depende del hilo de JavaScript, que también está ejecutando React, pidiendo datos y procesando eventos, cualquier trabajo extra provoca saltos.",
        },
        { type: "h2", text: "La idea de Reanimated: animar en el hilo de UI" },
        {
          type: "p",
          text: "**Reanimated** resuelve el problema ejecutando la lógica de animación directamente en el hilo de UI. Su versión 4 funciona exclusivamente sobre la Nueva Arquitectura y se apoya en el paquete `react-native-worklets`. Los conceptos clave son tres:",
        },
        {
          type: "list",
          items: [
            "**Shared values** (`useSharedValue`): valores que viven en el hilo de UI y se pueden leer y escribir desde ambos hilos con `.value` (o `get()`/`set()`, recomendados con React Compiler). Cambiarlos **no provoca renders de React**.",
            "**Worklets**: funciones pequeñas que se ejecutan en el hilo de UI. Las funciones que pasas a `useAnimatedStyle` o a los callbacks de gestos se convierten automáticamente en worklets.",
            "**Animaciones**: `withTiming`, `withSpring`, `withDecay`, `withSequence`, `withRepeat`, que describen cómo debe evolucionar un shared value.",
          ],
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { StyleSheet } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { useAnimatedStyle, useSharedValue, withSpring, interpolate, Extrapolation } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

const UMBRAL = 120;

export function TarjetaDeslizable({ onDescartar, children }: { onDescartar: () => void; children: React.ReactNode }) {
  const x = useSharedValue(0);

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      x.value = e.translationX; // en el hilo de UI: sigue al dedo sin pasar por JS
    })
    .onEnd((e) => {
      if (Math.abs(e.translationX) > UMBRAL) {
        x.value = withSpring(Math.sign(e.translationX) * 500);
        scheduleOnRN(onDescartar); // volver al hilo de JS para actualizar estado de React
      } else {
        x.value = withSpring(0);
      }
    });

  const estilo = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { rotate: \`\${x.value / 20}deg\` }],
    opacity: interpolate(Math.abs(x.value), [0, 300], [1, 0.3], Extrapolation.CLAMP),
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.tarjeta, estilo]}>{children}</Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({ tarjeta: { padding: 24, borderRadius: 16, backgroundColor: "#fff" } });`,
          caption: "Gesto y animación corren en el hilo de UI; solo el resultado final vuelve a React.",
        },
        {
          type: "p",
          text: "Observa el reparto: mientras el dedo se mueve, nada pasa por React ni por el hilo de JavaScript. Solo cuando la tarjeta se descarta, `scheduleOnRN` (antes `runOnJS`) programa la llamada a `onDescartar` en el hilo de JS para actualizar el estado. Ese es el patrón general: **gestos y animaciones en UI, decisiones de negocio en JS**.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No leas `sharedValue.value` durante el render de un componente ni guardes en estado de React valores que cambian en cada fotograma. Eso devuelve la animación al hilo de JavaScript y provoca un render por fotograma, justo lo que Reanimated evita.",
        },
        { type: "h2", text: "Transiciones CSS y animaciones de layout" },
        {
          type: "p",
          text: "Para casos sencillos, Reanimated 4 admite una API inspirada en CSS: declaras `transitionProperty` y `transitionDuration` en el estilo de un `Animated.View` y los cambios de esas propiedades se animan solos, o defines `animationName` con fotogramas clave. Para elementos que aparecen, desaparecen o cambian de posición en una lista, las **animaciones de layout** (`entering={FadeIn}`, `exiting={FadeOut}`, `layout={LinearTransition}`) animan el cambio sin que calcules nada.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `<Animated.View
  style={{
    width: abierto ? 280 : 64,
    backgroundColor: abierto ? "#1f6feb" : "#444",
    transitionProperty: ["width", "backgroundColor"],
    transitionDuration: 250,
  }}
/>

{toasts.map((t) => (
  <Animated.View key={t.id} entering={FadeInDown} exiting={FadeOutUp} layout={LinearTransition}>
    <Text>{t.mensaje}</Text>
  </Animated.View>
))}`,
        },
        { type: "h2", text: "Buenas prácticas" },
        {
          type: "list",
          items: [
            "Anima `transform` y `opacity` siempre que puedas: no obligan a recalcular el layout de toda la pantalla, a diferencia de `width`, `height` o `margin`.",
            "Respeta la preferencia de reducir movimiento del sistema: `useReducedMotion()` te permite acortar o eliminar animaciones grandes.",
            "Usa springs para interacciones con el dedo: continúan con la velocidad del gesto y se sienten naturales.",
            "Mide en un build de release y en un Android de gama baja: el modo desarrollo y un iPhone reciente esconden los problemas.",
            "Para animaciones ilustradas complejas (onboarding, celebraciones) usa Lottie o Rive en lugar de programarlas a mano.",
          ],
        },
      ],
      keyTakeaways: [
        "Las animaciones fluidas deben ejecutarse en el hilo de UI, no en el de JavaScript.",
        "Los shared values cambian sin provocar renders; `useAnimatedStyle` los traduce a estilos.",
        "Gesture Handler y Reanimated juntos permiten que el contenido siga al dedo sin pasar por React.",
        "Usa transiciones CSS y animaciones de layout para casos sencillos.",
        "Anima `transform` y `opacity` y respeta la preferencia de reducir movimiento.",
      ],
    },
    {
      slug: "react-native-rendimiento-y-perfilado",
      title: "Rendimiento en React Native: arranque, renders y memoria",
      summary:
        "Diagnostica y corrige apps lentas: mide en release, perfila con React Native DevTools, reduce renders, acelera el arranque y controla la memoria.",
      skillId: "react-native",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "\"La app va lenta\" puede significar cosas muy distintas: tarda en abrir, el scroll da tirones, un botón tarda en responder o el teléfono se calienta. Cada síntoma tiene una causa y una herramienta diferente, y la regla de oro es la misma que en la web: **mide antes de optimizar**. Lo que cambia en móvil es que tus usuarios tienen dispositivos mucho más lentos que el tuyo.",
        },
        { type: "h2", text: "Mide en condiciones reales" },
        {
          type: "list",
          items: [
            "**Siempre en release**: en desarrollo, React hace comprobaciones extra, el código no está minificado y Hermes no usa bytecode precompilado. Una app puede ser cinco veces más lenta en modo dev.",
            "**En un Android de gama media o baja**: es el dispositivo típico de buena parte de tus usuarios. Si va bien ahí, irá bien en todos.",
            "**Monitor de rendimiento** (menú de desarrollo): muestra los fps del hilo de UI y del de JS. Si cae el de JS, el problema está en tu código React; si cae el de UI, en layout, vistas o imágenes.",
            "**React Native DevTools**: perfilador de React (qué componentes se renderizan y por qué) y pestaña de rendimiento con la actividad del hilo de JavaScript.",
            "**Herramientas nativas**: Android Studio Profiler y Xcode Instruments para CPU, memoria y tiempo de arranque reales.",
          ],
        },
        { type: "h2", text: "El hilo de JavaScript: menos trabajo, menos renders" },
        {
          type: "p",
          text: "La causa más habitual de lentitud es renderizar más de lo necesario. Un estado global que cambia con cada tecla y lo leen cuarenta componentes, un contexto con un objeto nuevo en cada render o una lista cuyas filas se repintan enteras al cambiar un contador. Las soluciones son las mismas que en React web: estado cerca de quien lo usa, selectores en las stores, contextos divididos y memorización donde el perfilador lo justifique. **React Compiler** está soportado en proyectos Expo y automatiza la mayor parte de esa memorización.",
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { create } from "zustand";
import { InteractionManager } from "react-native";

type Carrito = { items: Record<string, number>; agregar: (id: string) => void };

export const useCarrito = create<Carrito>((set) => ({
  items: {},
  agregar: (id) => set((s) => ({ items: { ...s.items, [id]: (s.items[id] ?? 0) + 1 } })),
}));

// ❌ Se re-renderiza con cualquier cambio del carrito
const { items } = useCarrito();

// ✅ Solo se re-renderiza cuando cambia la cantidad de ESTE producto
const cantidad = useCarrito((s) => s.items[productoId] ?? 0);

// Trabajo pesado no urgente: después de que termine la transición de pantalla
useEffect(() => {
  const tarea = InteractionManager.runAfterInteractions(() => precalcularRecomendaciones());
  return () => tarea.cancel();
}, []);`,
          caption: "Selectores para suscripciones finas y trabajo diferido tras las animaciones.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Elimina los `console.log` en producción (por ejemplo con `babel-plugin-transform-remove-console`): en React Native cada log cruza al lado nativo y, dentro de una lista o un gesto, puede costar fotogramas.",
        },
        { type: "h2", text: "Tiempo de arranque" },
        {
          type: "p",
          text: "El arranque en frío es la primera impresión. Hermes ya precompila tu JavaScript a bytecode, pero el tamaño del bundle y el trabajo inicial siguen importando:",
        },
        {
          type: "list",
          items: [
            "Retrasa lo que no se ve en la primera pantalla: SDKs de analítica, librerías pesadas y pantallas secundarias pueden cargarse más tarde con `import()` o con las rutas perezosas de tu navegador.",
            "No hagas peticiones en cadena antes de mostrar algo: pinta una interfaz con la caché persistida y revalida en segundo plano.",
            "Mantén la pantalla de inicio (splash) solo lo imprescindible y ocúltala cuando la primera pantalla esté lista, no tras un temporizador.",
            "Revisa periódicamente el tamaño del bundle y las dependencias: una librería de fechas completa o de iconos sin tree shaking puede añadir cientos de kilobytes.",
          ],
        },
        { type: "h2", text: "Hilo de UI, imágenes y memoria" },
        {
          type: "p",
          text: "Si el hilo de UI es el que cae, sospecha de jerarquías de vistas muy profundas, sombras y transparencias costosas en elementos de lista, o imágenes enormes. Una foto de 12 megapíxeles decodificada ocupa unos 48 MB de memoria aunque la muestres en 100×100 puntos; con varias en un feed, el sistema terminará tu app. Pide al servidor imágenes del tamaño real de pantalla, usa `expo-image` con caché y libera suscripciones, temporizadores y listeners en las funciones de limpieza para evitar fugas de memoria.",
        },
        {
          type: "p",
          text: "Por último, vigila el rendimiento en producción: herramientas como Sentry o Firebase Performance registran el tiempo de arranque, los fotogramas congelados y las pantallas lentas en dispositivos reales, lo que te permite detectar regresiones que nunca verías en tu equipo de desarrollo.",
        },
      ],
      keyTakeaways: [
        "Mide siempre en builds de release y en dispositivos Android modestos.",
        "El monitor de rendimiento te dice si el cuello de botella está en el hilo de JS o en el de UI.",
        "Reduce renders con estado local, selectores, contextos divididos y React Compiler.",
        "Acelera el arranque cargando de forma diferida lo que no se ve y mostrando datos en caché.",
        "Dimensiona las imágenes y limpia suscripciones para controlar la memoria.",
      ],
    },
    {
      slug: "react-native-testing-publicacion-y-ota",
      title: "Testing, publicación en tiendas y actualizaciones OTA",
      summary:
        "Prueba tu app con Jest, React Native Testing Library y Maestro, publícala con EAS Build y Submit y distribuye actualizaciones OTA con seguridad.",
      skillId: "react-native",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Publicar una app móvil no se parece a desplegar una web. Cada versión pasa una revisión de las tiendas, los usuarios actualizan cuando quieren (o nunca) y un error grave puede quedarse en millones de teléfonos durante días. Por eso en móvil el testing automatizado y una estrategia de publicación cuidadosa valen todavía más que en la web.",
        },
        { type: "h2", text: "La pirámide de tests en React Native" },
        {
          type: "list",
          items: [
            "**Unitarios** con Jest (preset `jest-expo`): reducers, validadores, formateadores, lógica de sincronización. Rápidos y sin dependencias del dispositivo.",
            "**De componentes** con React Native Testing Library: renderizas pantallas en un entorno simulado, consultas por rol, etiqueta o texto, y simulas interacciones con `userEvent`.",
            "**End-to-end** con Maestro o Detox: la app real en un simulador o dispositivo, ejecutando flujos completos como registrarse y comprar.",
          ],
        },
        {
          type: "code",
          lang: "tsx",
          code: `import { render, screen, userEvent } from "@testing-library/react-native";
import { FormLogin } from "./FormLogin";

jest.mock("expo-secure-store", () => ({ setItemAsync: jest.fn(), getItemAsync: jest.fn() }));

test("muestra un error con credenciales vacías y no llama al servidor", async () => {
  const user = userEvent.setup();
  const onLogin = jest.fn();
  render(<FormLogin onLogin={onLogin} />);

  await user.press(screen.getByRole("button", { name: "Entrar" }));

  expect(await screen.findByText("Introduce tu email")).toBeOnTheScreen();
  expect(onLogin).not.toHaveBeenCalled();
});

test("envía email y contraseña", async () => {
  const user = userEvent.setup();
  const onLogin = jest.fn();
  render(<FormLogin onLogin={onLogin} />);

  await user.type(screen.getByLabelText("Email"), "ana@ejemplo.com");
  await user.type(screen.getByLabelText("Contraseña"), "una-clave-segura-1");
  await user.press(screen.getByRole("button", { name: "Entrar" }));

  expect(onLogin).toHaveBeenCalledWith("ana@ejemplo.com", "una-clave-segura-1");
});`,
          caption: "Tests de comportamiento: los módulos nativos se simulan con `jest.mock`.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `# .maestro/compra.yaml — flujo E2E con Maestro
appId: com.ejemplo.mitienda
---
- launchApp:
    clearState: true
- tapOn: "Buscar"
- inputText: "taza"
- tapOn: "Taza de cerámica"
- tapOn: "Añadir al carrito"
- tapOn: "Ver carrito"
- assertVisible: "Total: 8,50 €"`,
        },
        {
          type: "p",
          text: "Pocos flujos E2E bien elegidos (login, compra, la funcionalidad principal) detectan los errores que más cuestan. Ejecútalos en CI sobre un build de preview antes de cada publicación.",
        },
        { type: "h2", text: "Builds y publicación con EAS" },
        {
          type: "p",
          text: "EAS Build compila tu app en la nube con perfiles definidos en `eas.json` y gestiona por ti los certificados de iOS y el keystore de Android. EAS Submit la sube a App Store Connect y Google Play. Antes de producción, distribuye builds internos a tu equipo y usa TestFlight y las pistas de prueba de Google Play con usuarios reales.",
        },
        {
          type: "list",
          items: [
            "Incrementa la versión visible (`1.4.0`) y el número de build en cada envío; EAS puede autoincrementarlo.",
            "Sube los **source maps** de Hermes a tu herramienta de errores (Sentry, Bugsnag) para ver trazas legibles de los fallos en producción.",
            "Publica de forma **escalonada** (staged rollout) en Google Play y por fases en App Store: si sube la tasa de cierres inesperados, detén el despliegue.",
            "Fuerza la actualización mínima desde el servidor cuando una versión antigua deba dejar de usarse (por ejemplo, tras un cambio incompatible en la API).",
          ],
        },
        { type: "h2", text: "Actualizaciones OTA" },
        {
          type: "p",
          text: "Como una parte de tu app es JavaScript y recursos, puedes actualizarla **por el aire** (OTA) sin pasar por la tienda: la app descarga el nuevo bundle y lo usa en el siguiente arranque. Con `expo-updates` y EAS Update publicas en un **canal** (`production`, `preview`) y cada build escucha el suyo. Tras el cierre de App Center y CodePush en 2025, EAS Update y soluciones autoalojadas son las opciones habituales.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Una actualización OTA solo puede cambiar JavaScript y recursos, nunca código nativo. Si publicas un bundle que usa un módulo nativo que el build instalado no tiene, la app fallará al arrancar. El `runtimeVersion` (por ejemplo con la política `fingerprint`) garantiza que cada actualización solo llegue a builds con el mismo código nativo.",
        },
        {
          type: "list",
          items: [
            "Úsala para correcciones y cambios menores; las funcionalidades grandes, por la tienda. Las normas de Apple y Google permiten OTA siempre que no cambie el propósito de la app.",
            "Despliega OTA de forma gradual (por porcentaje) y ten preparado `eas update:rollback` para volver atrás.",
            "Prueba la actualización en un build de preview del mismo `runtimeVersion` antes de publicarla en producción.",
          ],
        },
      ],
      keyTakeaways: [
        "Combina tests unitarios con Jest, de componentes con React Native Testing Library y E2E con Maestro o Detox.",
        "EAS Build y Submit automatizan firma, compilación y envío a las tiendas.",
        "Publica de forma escalonada y sube los source maps para diagnosticar errores en producción.",
        "Las actualizaciones OTA solo cambian JavaScript y recursos; `runtimeVersion` evita incompatibilidades nativas.",
      ],
    },
    {
      slug: "react-native-seguridad-almacenamiento-seguro-deep-links",
      title: "Seguridad en React Native: secretos, tokens y deep links",
      summary:
        "Protege tu app móvil: nada de secretos en el bundle, tokens en almacenamiento seguro, OAuth con PKCE, deep links verificados y validados.",
      skillId: "react-native",
      level: "avanzado",
      minutes: 19,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "La premisa de la seguridad móvil es incómoda pero liberadora: **tu app corre en un dispositivo que no controlas**. Cualquiera puede descargar el paquete de la tienda, extraer el bundle de JavaScript, leer las cadenas que contiene, interceptar su tráfico en un teléfono con root o modificarla. Por eso la seguridad real vive en el servidor, y la app se diseña asumiendo que el cliente no es de confianza.",
        },
        { type: "h2", text: "Nada de secretos en el cliente" },
        {
          type: "p",
          text: "Una clave de API privada en el código, en una variable `EXPO_PUBLIC_` o en un archivo de configuración incluido en el build es una clave publicada. Ofuscar no ayuda: se extrae en minutos. Si un servicio requiere una clave secreta (pagos, envío de correo, un modelo de IA), la app llama a **tu backend** y es este quien usa la clave. Las claves que sí pueden ir en el cliente son las diseñadas para ello y restringidas por plataforma, como la de un SDK de mapas limitada a tu bundle id.",
        },
        { type: "h2", text: "Tokens en almacenamiento seguro" },
        {
          type: "p",
          text: "AsyncStorage y MMKV sin cifrar guardan los datos en archivos legibles en un dispositivo comprometido o en una copia de seguridad. Para tokens de sesión, refresh tokens y claves de cifrado usa el almacenamiento respaldado por hardware: **Keychain** en iOS y **Keystore** en Android, a través de `expo-secure-store` o `react-native-keychain`.",
        },
        {
          type: "code",
          lang: "ts",
          code: `import * as SecureStore from "expo-secure-store";

const OPCIONES: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY, // no viaja en backups a otro equipo
};

export async function guardarSesion(tokens: { access: string; refresh: string }) {
  await SecureStore.setItemAsync("refresh_token", tokens.refresh, OPCIONES);
  memoria.access = tokens.access; // el access token, de vida corta, solo en memoria
}

export async function cerrarSesion() {
  memoria.access = null;
  await SecureStore.deleteItemAsync("refresh_token", OPCIONES);
  await fetch(\`\${API}/auth/logout\`, { method: "POST" }); // revocar también en el servidor
}

const memoria: { access: string | null } = { access: null };`,
          caption: "Refresh token en Keychain/Keystore; access token de vida corta solo en memoria.",
        },
        {
          type: "p",
          text: "Para el inicio de sesión con un proveedor externo usa **OAuth 2.0 con PKCE** en el navegador del sistema (`expo-auth-session` o `expo-web-browser`), nunca un WebView propio donde la app podría ver la contraseña. PKCE impide que otra app que intercepte la redirección canjee el código de autorización.",
        },
        { type: "h2", text: "Deep links: la puerta de entrada que todos pueden tocar" },
        {
          type: "p",
          text: "Un deep link es entrada externa no confiable, igual que una petición HTTP. Hay dos tipos y no son igual de seguros:",
        },
        {
          type: "list",
          items: [
            "**Esquemas personalizados** (`mitienda://pedido/42`): cualquier app puede registrar el mismo esquema y capturar los enlaces. No los uses para transportar secretos ni redirecciones de OAuth sin PKCE.",
            "**Universal Links** (iOS) y **App Links** (Android): URLs `https` de tu dominio, verificadas mediante `apple-app-site-association` y `assetlinks.json`. Solo tu app puede reclamarlas, y si no está instalada se abren en la web. Son la opción recomendada.",
          ],
        },
        {
          type: "code",
          lang: "ts",
          code: `const RUTAS_PERMITIDAS = [/^\\/producto\\/[0-9]{1,10}$/, /^\\/pedido\\/[a-f0-9-]{36}$/];

export function rutaSegura(url: string): string | null {
  let u: URL;
  try { u = new URL(url); } catch { return null; }
  const origenValido = u.protocol === "https:" && u.hostname === "tienda.ejemplo.com";
  if (!origenValido) return null;
  return RUTAS_PERMITIDAS.some((re) => re.test(u.pathname)) ? u.pathname : null;
}
// Un enlace nunca ejecuta una acción sensible por sí solo: como mucho abre la pantalla
// y el usuario confirma, con su sesión validada en el servidor.`,
          caption: "Lista de permitidos de orígenes y rutas; todo lo demás se descarta.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca hagas que un deep link dispare directamente acciones como transferir dinero, cambiar el email o aceptar una invitación sin confirmación del usuario. Y nunca cargues en un WebView una URL que venga de un parámetro sin validarla contra una lista de dominios permitidos: es la receta de un phishing dentro de tu propia app.",
        },
        { type: "h2", text: "Más capas de defensa" },
        {
          type: "list",
          items: [
            "**Transporte**: solo HTTPS (iOS lo exige por defecto con ATS; en Android desactiva el tráfico en claro). El certificate pinning añade protección frente a proxies, pero planifica bien la rotación de certificados o dejarás la app sin conexión.",
            "**Integridad**: App Attest (iOS) y Play Integrity (Android) permiten al servidor comprobar que las peticiones vienen de tu app legítima en un dispositivo no manipulado. La detección de root o jailbreak en el cliente es fácil de evadir.",
            "**Datos sensibles en pantalla**: oculta información en la vista previa del selector de apps y evita registrar datos personales en logs o herramientas de analítica.",
            "**WebViews**: desactiva lo que no uses (`javaScriptEnabled`, acceso a archivos) y restringe la navegación con `onShouldStartLoadWithRequest`.",
            "**Dependencias**: audítalas; un paquete npm comprometido se ejecuta con todos los permisos de tu app. Fija versiones y revisa los cambios en módulos nativos.",
          ],
        },
        {
          type: "p",
          text: "Como referencia, la guía OWASP MASVS (Mobile Application Security Verification Standard) agrupa estos controles por áreas como almacenamiento, criptografía, autenticación, red y resiliencia, y es un buen checklist para revisiones antes de publicar.",
        },
      ],
      keyTakeaways: [
        "Asume que el cliente es hostil: nada de secretos en el bundle ni en variables `EXPO_PUBLIC_`.",
        "Guarda tokens en Keychain/Keystore con `expo-secure-store`, nunca en AsyncStorage.",
        "Usa OAuth con PKCE en el navegador del sistema, no en un WebView propio.",
        "Prefiere Universal Links y App Links, y valida cada deep link con una lista de permitidos.",
        "Complementa con HTTPS estricto, verificación de integridad y auditoría de dependencias.",
      ],
    },
  ],
};

export default track;
