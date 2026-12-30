import type { Lesson } from "../../types";

/** React Native (formato guiado): lecciones 17–24. Ver docs/curriculum/react-native.md */
const lessons: Lesson[] = [
  {
    slug: "react-native-animaciones-con-reanimated",
    title: "Animaciones con Reanimated",
    summary: "Crea animaciones fluidas con Reanimated: shared values, withTiming y withSpring, transiciones de estilo y animaciones de entrada y salida.",
    skillId: "react-native",
    level: "intermedio",
    minutes: 8,
    module: "Por dentro y con fluidez",
    objective: "crear animaciones fluidas con shared values, transiciones y animaciones de entrada y salida.",
    blocks: [
      {
        type: "p",
        text: "Quieres que el botón «Agregar al carrito» crezca un poco al tocarlo y que el aviso «¡Agregado!» aparezca deslizándose. Lo intentas cambiando un `useState` en cada cuadro con un temporizador, y en un Android económico la animación va a los saltos.",
      },
      {
        type: "p",
        text: "Para que una animación se vea fluida, la pantalla tiene que dibujar unos 60 cuadros por segundo (o más en pantallas modernas). Si cada cuadro depende de React y del hilo de JavaScript, cualquier trabajo extra lo atrasa.",
      },
      {
        type: "term",
        term: "Reanimated",
        definition: "la librería estándar de animaciones en React Native. Ejecuta las animaciones en el hilo de UI, así no dependen de lo ocupado que esté JavaScript.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como darle al pianista la partitura completa en lugar de dictarle nota por nota por teléfono. Con la partitura toca sin cortes aunque la línea se corte. Con Reanimated le das al hilo de UI la «partitura» de la animación y la toca solo.",
      },
      { type: "h2", text: "Shared values y estilos animados" },
      {
        type: "term",
        term: "Shared value",
        definition: "un valor que vive en el hilo de UI y que puede cambiar en cada cuadro sin provocar renders de React. Se lee y escribe con `.value`.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";

export function BotonAgregar({ onAgregar }: { onAgregar: () => void }) {
  const escala = useSharedValue(1);
  const estilo = useAnimatedStyle(() => ({ transform: [{ scale: escala.value }] }));

  return (
    <Pressable onPressIn={() => (escala.value = withSpring(1.1))}
      onPressOut={() => (escala.value = withSpring(1))} onPress={onAgregar}>
      <Animated.View style={estilo}><Text>Agregar al carrito</Text></Animated.View>
    </Pressable>
  );
}`,
        caption: "`withSpring` anima el valor como un resorte; `useAnimatedStyle` lo convierte en estilo.",
      },
      {
        type: "p",
        text: "`useSharedValue(1)` crea el valor. Al tocar, le asignas `withSpring(1.1)`: no salta a 1.1, sino que viaja hasta ahí con efecto de resorte. `useAnimatedStyle` recalcula el estilo en el hilo de UI en cada cuadro, y solo funciona sobre componentes `Animated`, como `Animated.View`.",
      },
      {
        type: "check",
        question: "Cambias `escala.value` 60 veces por segundo durante la animación. ¿Cuántas veces se vuelve a renderizar el componente de React?",
        options: [
          "60 veces por segundo, una por cada cambio del valor, igual que con `useState`.",
          "Ninguna: los shared values cambian en el hilo de UI sin pasar por React.",
          "Una vez por cada `withSpring`, al terminar la animación y guardar el valor final.",
        ],
        answer: 1,
        explanation: "Esa es la ventaja de los shared values: cambian sin provocar renders. Si usaras `useState`, tendrías un render por cuadro, justo lo que hace que la animación se trabe.",
      },
      { type: "h2", text: "Atajos para casos comunes" },
      {
        type: "p",
        text: "Para animaciones simples no necesitas shared values. Reanimated permite declarar **transiciones** en el estilo, como en CSS: dices qué propiedades se animan y cuánto duran, y cada cambio de esas propiedades se anima solo. Y para elementos que aparecen y desaparecen hay animaciones listas.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// Transición: al cambiar "abierto", el ancho y el color se animan solos
<Animated.View style={{
  width: abierto ? 280 : 64,
  backgroundColor: abierto ? "#6b3e26" : "#444",
  transitionProperty: ["width", "backgroundColor"],
  transitionDuration: 250,
}} />

// Entrada y salida: el aviso aparece desde abajo y se va desvaneciendo
{agregado && (
  <Animated.View entering={FadeInDown} exiting={FadeOut}><Text>¡Agregado!</Text></Animated.View>
)}`,
        caption: "Transiciones declarativas y animaciones de entrada/salida sin calcular nada a mano.",
      },
      {
        type: "compare",
        caption: "Qué herramienta usar según la animación",
        columns: ["Herramienta", "Ejemplo"],
        rows: [
          { label: "Un estilo cambia según el estado", values: ["Transición (`transitionProperty`)", "Un panel que se abre y cierra"] },
          { label: "Algo aparece o desaparece", values: ["`entering` / `exiting`", "Un aviso, una fila nueva"] },
          { label: "Control fino o ligado a un gesto", values: ["Shared value + `useAnimatedStyle`", "Un botón con resorte, arrastrar"] },
          { label: "Ilustración compleja", values: ["Lottie o Rive", "Una animación de bienvenida"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Anima `transform` y `opacity` siempre que puedas. Animar `width`, `height` o márgenes obliga a recalcular la posición de los elementos de alrededor en cada cuadro. Y respeta la preferencia de «reducir movimiento» del sistema: `useReducedMotion()` te dice si está activada.",
      },
      {
        type: "try",
        prompt: "Quieres que una tarjeta de producto «salte» un poco al agregarla a favoritos. ¿Animarías `width` y `height`, o `transform: scale`? ¿Por qué?",
        answer: "`transform: scale`. Agranda la tarjeta visualmente sin cambiar su tamaño en el layout, así no se mueven las tarjetas vecinas ni hay que recalcular nada. Animar `width` y `height` empuja a los demás elementos en cada cuadro.",
      },
      {
        type: "check",
        question: "Una usuaria activó «reducir movimiento» porque las animaciones grandes la marean. ¿Qué haces con tu animación de bienvenida a pantalla completa?",
        options: [
          "La dejas igual: es parte del diseño y ese ajuste solo aplica a las apps del sistema.",
          "Con `useReducedMotion()` la reemplazas por un fundido corto o la quitas.",
          "La haces más lenta para que se note menos, manteniendo el mismo movimiento de pantalla completa.",
        ],
        answer: 1,
        explanation: "Esa preferencia existe por razones de salud. Respetarla es parte de la accesibilidad: un fundido suave o ninguna animación cumple la misma función sin molestar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya animas valores en el hilo de UI. El paso siguiente es que la animación siga al dedo: arrastrar una tarjeta, deslizar para borrar. En la próxima lección vas a combinar Reanimated con gestos.",
      },
    ],
    keyTakeaways: [
      "Reanimated ejecuta las animaciones en el hilo de UI, independientes de JavaScript.",
      "Los shared values cambian sin renders; `useAnimatedStyle` los convierte en estilos.",
      "Para casos simples usa transiciones de estilo y animaciones `entering`/`exiting`.",
      "Anima `transform` y `opacity`, y respeta la preferencia de reducir movimiento.",
    ],
  },
  {
    slug: "react-native-gestos-que-siguen-al-dedo",
    title: "Gestos que siguen al dedo",
    summary: "Crea una tarjeta que se arrastra con el dedo con Gesture Handler y Reanimated, y avisa a React solo cuando el gesto termina.",
    skillId: "react-native",
    level: "avanzado",
    minutes: 8,
    module: "Por dentro y con fluidez",
    objective: "crear una tarjeta que se arrastra con el dedo y avisar a React solo cuando el gesto termina.",
    blocks: [
      {
        type: "p",
        text: "En la lista de pedidos quieres que el usuario deslice una tarjeta hacia el costado para archivarla, como en las apps de correo. Si la tarjeta se queda un poco atrás del dedo, se nota enseguida: el usuario está tocando la pantalla y espera que el contenido lo siga exactamente.",
      },
      {
        type: "term",
        term: "Gesture Handler",
        definition: "la librería `react-native-gesture-handler`, que reconoce gestos (arrastrar, pellizcar, mantener presionado) directamente en el lado nativo, sin esperar a JavaScript.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una marioneta con hilos cortos y directos. Si cada movimiento de tu mano tuviera que pasar por otra persona antes de llegar a la marioneta, se movería con retraso. Gesture Handler y Reanimated conectan el dedo con la tarjeta sin intermediarios.",
      },
      { type: "h2", text: "Una tarjeta que se arrastra" },
      {
        type: "code",
        lang: "tsx",
        code: `// Imports: react-native-gesture-handler, react-native-reanimated y react-native-worklets
export function TarjetaArchivable({ onArchivar, children }: Props) {
  const x = useSharedValue(0);
  const pan = usePanGesture({
    onUpdate: (e) => { x.value = e.translationX; }, // sigue al dedo, en el hilo de UI
    onDeactivate: (e) => {
      const archivar = Math.abs(e.translationX) > 120;
      x.value = withSpring(archivar ? Math.sign(e.translationX) * 500 : 0);
      if (archivar) scheduleOnRN(onArchivar); // recién ahora avisamos a React
    },
  });
  const estilo = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  return <GestureDetector gesture={pan}><Animated.View style={estilo}>{children}</Animated.View></GestureDetector>;
}`,
        caption: "`GestureDetector` y `usePanGesture` vienen de Gesture Handler; `scheduleOnRN`, de `react-native-worklets`. Solo la decisión final vuelve a JavaScript.",
      },
      {
        type: "p",
        text: "`usePanGesture` describe un gesto de arrastre. Mientras el dedo se mueve, `onUpdate` copia el desplazamiento (`translationX`) en el shared value, y la tarjeta se mueve con él. Al soltar, `onDeactivate` decide: si se arrastró más de 120, la tarjeta sale volando; si no, vuelve con un resorte.",
      },
      {
        type: "term",
        term: "Worklet",
        definition: "una función pequeña que se ejecuta en el hilo de UI. Las funciones que pasas a los gestos y a `useAnimatedStyle` se convierten en worklets automáticamente.",
      },
      {
        type: "check",
        question: "Dentro de `onUpdate`, ¿por qué no llamas a `setPosicion(e.translationX)` de un `useState`?",
        options: [
          "Porque provocaría un render de React por cada movimiento y devolvería la animación al hilo de JavaScript.",
          "Porque `useState` no acepta números negativos, y `translationX` es negativo cuando arrastras a la izquierda.",
          "Porque los gestos no tienen `translationX` en `onUpdate`: ese dato solo llega en `onEnd`, al soltar.",
        ],
        answer: 0,
        explanation: "Un render por cada movimiento del dedo es exactamente lo que hace que un gesto se trabe. El shared value se actualiza en el hilo de UI sin tocar React.",
      },
      { type: "h2", text: "Volver a React en el momento justo" },
      {
        type: "p",
        text: "Los callbacks del gesto corren en el hilo de UI, pero archivar un pedido es lógica de tu app: actualiza estado, quizás llama al servidor. `scheduleOnRN`, del paquete `react-native-worklets`, programa esa función para que corra en el hilo de JavaScript. Es el patrón general: **gestos y animación en UI, decisiones en JS**.",
      },
      {
        type: "diagram",
        caption: "Durante el arrastre nada pasa por React; solo el resultado final cruza al hilo de JS.",
        layout: "flow",
        nodes: [
          { label: "Dedo se mueve", sub: "Gesture Handler" },
          { label: "Shared value", sub: "hilo de UI, cada cuadro", highlight: true },
          { label: "Se suelta", sub: "¿pasó el umbral?" },
          { label: "scheduleOnRN", sub: "llama a onArchivar en JS" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Para que los gestos funcionen, la app tiene que estar envuelta en `GestureHandlerRootView`, normalmente en el layout raíz. Sin él, los gestos no responden. Y no leas `x.value` durante el render del componente: ese valor es para worklets y estilos animados.",
      },
      {
        type: "try",
        prompt: "Quieres que, al arrastrar, la tarjeta se vuelva más transparente cuanto más lejos va. ¿Dónde agregarías esa lógica: en un `useState`, en `onUpdate` o en `useAnimatedStyle`?",
        answer: "En `useAnimatedStyle`: calculas `opacity` a partir de `x.value`, por ejemplo con `interpolate(Math.abs(x.value), [0, 300], [1, 0.3])`. Se recalcula en el hilo de UI en cada cuadro, sin renders ni estado extra.",
      },
      {
        type: "check",
        question: "La tarjeta se arrastra perfecto, pero al soltarla pasado el umbral sale volando y el pedido nunca se archiva en la lista. ¿Qué falta revisar?",
        options: [
          "Que se llame a `onArchivar` con `scheduleOnRN` cuando se supera el umbral.",
          "Que el shared value empiece en 1, porque con 0 la tarjeta no puede salir de su lugar.",
          "Que la tarjeta no esté dentro de un `Animated.View`, que bloquea las llamadas a funciones de React.",
        ],
        answer: 0,
        explanation: "La animación vive en el hilo de UI, pero la lista es estado de React. Si nunca se avisa a JavaScript con `scheduleOnRN`, la tarjeta se va de la pantalla y el dato sigue igual.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya se siente fluida en tu teléfono. Pero ¿y en el de tus usuarios, que puede ser mucho más lento? En el módulo de producción vas a aprender a medir el rendimiento antes de optimizar.",
      },
    ],
    keyTakeaways: [
      "Gesture Handler reconoce gestos del lado nativo y Reanimated mueve la vista en el hilo de UI.",
      "Durante el gesto, actualiza un shared value, nunca estado de React.",
      "Usa `scheduleOnRN` para llamar a tu lógica de React solo cuando el gesto termina.",
      "Envuelve la app en `GestureHandlerRootView` para que los gestos funcionen.",
    ],
  },
  {
    slug: "react-native-rendimiento-medir-y-optimizar",
    title: "Rendimiento: medir antes de optimizar",
    summary: "Diagnostica una app lenta: mide en release y en un Android modesto, distingue el hilo de JS del de UI y corrige renders, arranque e imágenes.",
    skillId: "react-native",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "encontrar si una app lenta sufre en el hilo de JS o en el de UI y aplicar el arreglo adecuado.",
    blocks: [
      {
        type: "p",
        text: "Llegan reseñas de una estrella: «la app va lenta». En tu iPhone nuevo vuela. «Lenta» puede ser que tarda en abrir, que el scroll da tirones, que un botón tarda en responder o que el teléfono se calienta. Cada síntoma tiene otra causa, y adivinar es la forma más rápida de perder una semana.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como ir al médico: no te recetan nada antes de medir la fiebre y hacer análisis. Optimizar sin medir es tomar remedios al azar. Primero el diagnóstico, después el tratamiento.",
      },
      { type: "h2", text: "Medir donde sufren tus usuarios" },
      {
        type: "term",
        term: "Build de release",
        definition: "la versión de la app tal como llega a la tienda: sin las comprobaciones extra del modo desarrollo, con el código optimizado.",
      },
      {
        type: "list",
        items: [
          "**Siempre en release:** el modo desarrollo hace comprobaciones extra y puede ser varias veces más lento.",
          "**En un Android de gama media o baja:** el teléfono típico de muchos de tus usuarios.",
          "**Monitor de rendimiento:** del menú de desarrollo; muestra los cuadros por segundo del hilo de JS y del de UI.",
          "**React Native DevTools:** la tecla `j` en Metro lo abre; su perfilador muestra qué componentes se renderizan y por qué.",
        ],
      },
      {
        type: "compare",
        caption: "Qué hilo cae y qué suele causarlo",
        columns: ["Síntoma", "Causas típicas"],
        rows: [
          { label: "Cae el hilo de JS", values: ["Botones lentos, animaciones de JS a saltos", "Renders de más, cálculos pesados, logs en bucles"] },
          { label: "Cae el hilo de UI", values: ["Scroll a tirones aunque no haya lógica", "Imágenes enormes, sombras y vistas muy anidadas"] },
          { label: "Arranque lento", values: ["Pantalla de inicio eterna", "Librerías pesadas al inicio, pedidos en cadena"] },
        ],
      },
      {
        type: "check",
        question: "El monitor muestra el hilo de UI estable y el de JS cayendo cada vez que escribes en el buscador. ¿Dónde buscas el problema?",
        options: [
          "En las imágenes de la pantalla, que se vuelven a descargar cada vez que escribes una letra.",
          "En tu código React: probablemente cada tecla hace renderizar muchos componentes.",
          "En la conexión a internet, porque el buscador espera la respuesta del servidor en el hilo de UI.",
        ],
        answer: 1,
        explanation: "Si cae el hilo de JS, el trabajo de más está en tu JavaScript. Un estado que cambia con cada tecla y que leen muchos componentes es la causa más común. El perfilador te muestra cuáles se renderizan.",
      },
      { type: "h2", text: "Menos renders" },
      {
        type: "code",
        lang: "tsx",
        code: `import { create } from "zustand";

export const useCarrito = create<{ items: Record<string, number> }>(() => ({ items: {} }));

// ❌ Se vuelve a renderizar con CUALQUIER cambio del carrito
const { items } = useCarrito();

// ✅ Solo se renderiza cuando cambia la cantidad de ESTE producto
const cantidad = useCarrito((s) => s.items[productoId] ?? 0);`,
        caption: "Con un selector, cada fila se suscribe solo al dato que muestra.",
      },
      {
        type: "p",
        text: "Las soluciones son las de React web: el estado cerca de quien lo usa, selectores (funciones que eligen solo la parte del estado que necesitas), contextos divididos y memorización donde el perfilador lo justifique. **React Compiler** está soportado en proyectos de Expo y hace gran parte de esa memorización por ti.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Quita los `console.log` de producción: en React Native cada log cuesta, y dentro de una lista o un gesto puede comerse cuadros. Hay plugins de Babel que los eliminan del build de release.",
      },
      { type: "h2", text: "Arranque, imágenes y memoria" },
      {
        type: "p",
        text: "Para el arranque: muestra la primera pantalla con datos guardados y revalida después, posterga lo que no se ve (analítica, pantallas secundarias) y oculta la pantalla de inicio cuando la primera pantalla está lista, no con un temporizador.",
      },
      {
        type: "p",
        text: "Para la memoria: una foto de 12 megapíxeles ocupa decenas de megabytes una vez decodificada, aunque la muestres como avatar. Con varias en un feed, el sistema cierra tu app. Pide miniaturas del tamaño real y limpia suscripciones y temporizadores al desmontar.",
      },
      {
        type: "try",
        prompt: "Tu app tarda seis segundos en mostrar algo al abrirse: inicializa tres SDKs de analítica, pide el perfil, después los pedidos y recién ahí dibuja. Propón dos cambios.",
        answer: "Uno: dibujar la primera pantalla con los datos guardados del último uso y pedir perfil y pedidos en paralelo, en segundo plano. Dos: inicializar la analítica después de la primera pantalla. Y medir en release para confirmar la mejora.",
      },
      {
        type: "check",
        question: "Probaste una optimización en modo desarrollo en tu iPhone y «no notaste diferencia». ¿Qué conclusión sacas?",
        options: [
          "Que la optimización no sirve y hay que quitarla, porque en desarrollo se ve el rendimiento real.",
          "Ninguna todavía: hay que medir en un build de release y en un teléfono como el de tus usuarios.",
          "Que React Native es lento por naturaleza y ninguna optimización va a cambiar lo que siente el usuario.",
        ],
        answer: 1,
        explanation: "El modo desarrollo y un teléfono potente esconden los problemas y las mejoras. Solo una medición en release y en un dispositivo modesto te dice si cambió algo de verdad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En producción, herramientas como Sentry registran arranques lentos y cuadros congelados en teléfonos reales. Ahora vas a asegurarte de que la app no solo sea rápida, sino que funcione: en la próxima lección, testing.",
      },
    ],
    keyTakeaways: [
      "Mide siempre en un build de release y en un Android modesto, nunca solo en modo desarrollo.",
      "El monitor de rendimiento te dice si el problema está en el hilo de JS o en el de UI.",
      "Reduce renders con estado local, selectores, contextos divididos y React Compiler.",
      "Acelera el arranque con datos guardados y carga diferida, y dimensiona las imágenes.",
    ],
  },
  {
    slug: "react-native-testing-de-la-app",
    title: "Testing: de la función al flujo completo",
    summary: "Prueba tu app en capas: funciones con Jest, pantallas con React Native Testing Library y flujos completos en un simulador con Maestro.",
    skillId: "react-native",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir un test de componente con React Native Testing Library y un flujo end-to-end con Maestro.",
    blocks: [
      {
        type: "p",
        text: "Publicaste una versión con un error en el login. En la web lo arreglarías en minutos. En el móvil, la corrección pasa por la revisión de la tienda y los usuarios actualizan cuando quieren. Mientras tanto, nadie puede entrar. Por eso en el móvil los tests automáticos valen todavía más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control de calidad de una fábrica de autos. Prueban cada tornillo, después cada pieza armada y, al final, sacan el auto entero a dar una vuelta. No hacen solo la vuelta final: si algo falla, no sabrían qué fue.",
      },
      { type: "h2", text: "Tres niveles de tests" },
      {
        type: "diagram",
        caption: "Muchos tests rápidos abajo y pocos flujos completos arriba.",
        layout: "nested",
        root: {
          label: "Tests de la app",
          children: [
            { label: "Unitarios con Jest", sub: "funciones: validar, calcular, compactar" },
            { label: "De componentes", sub: "una pantalla en un entorno simulado", highlight: true },
            { label: "End-to-end (E2E)", sub: "la app real en un simulador" },
          ],
        },
      },
      {
        type: "term",
        term: "Test end-to-end (E2E)",
        definition: "una prueba que usa la app real, compilada, en un simulador o teléfono, tocando botones como lo haría una persona.",
      },
      {
        type: "p",
        text: "Los proyectos de Expo usan Jest con el preset `jest-expo`. Para pantallas, **React Native Testing Library** renderiza el componente en un entorno simulado y te deja buscar elementos como los ve el usuario: por su texto, su rol o su etiqueta.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `import { render, screen, userEvent } from "@testing-library/react-native";
import { FormLogin } from "./FormLogin";

test("no envía si el email está vacío", async () => {
  const user = userEvent.setup();
  const onLogin = jest.fn();
  await render(<FormLogin onLogin={onLogin} />);

  await user.press(screen.getByRole("button", { name: "Entrar" }));

  expect(await screen.findByText("Escribe tu email")).toBeOnTheScreen();
  expect(onLogin).not.toHaveBeenCalled();
});`,
        caption: "Se busca el botón por su rol y su nombre, como lo encontraría una persona o un lector de pantalla.",
      },
      {
        type: "p",
        text: "El test no mira el estado interno ni los estilos: toca «Entrar» y comprueba lo que se ve. En las versiones recientes de la librería, `render` es asíncrono y se usa con `await`. Los módulos nativos, como el almacenamiento seguro, se reemplazan con `jest.mock` porque en Jest no hay teléfono.",
      },
      {
        type: "check",
        question: "Un compañero escribe un test que revisa que el estado interno `cargando` pase a `true`. Al renombrar la variable, el test se rompe aunque la app funciona igual. ¿Qué le sugieres?",
        options: [
          "Probar lo que el usuario ve: que aparezca el indicador «Cargando…» o que el botón quede desactivado.",
          "No renombrar nunca variables que use un test, y dejar un comentario para que nadie las toque.",
          "Borrar el test, porque los tests de componentes se rompen con cualquier cambio y no vale la pena.",
        ],
        answer: 0,
        explanation: "Los tests que miran detalles internos se rompen con cualquier cambio. Los que prueban el comportamiento visible solo fallan cuando de verdad algo dejó de funcionar.",
      },
      { type: "h2", text: "Flujos completos con Maestro" },
      {
        type: "code",
        lang: "yaml",
        code: `# .maestro/pedido.yaml
appId: com.ejemplo.cafeteria
---
- launchApp:
    clearState: true
- tapOn: "Buscar"
- inputText: "capuchino"
- tapOn: "Capuchino grande"
- tapOn: "Agregar al carrito"
- tapOn: "Ver carrito"
- assertVisible: "Total: $ 2.500"`,
        caption: "Un flujo de Maestro se lee casi como instrucciones para una persona.",
      },
      {
        type: "p",
        text: "**Maestro** ejecuta pasos como estos sobre la app real en un simulador o teléfono. Detox es otra opción conocida. Estos tests son lentos y más frágiles, así que se eligen pocos: los flujos que, si fallan, cuestan dinero o usuarios.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir cien tests E2E para todo. Tardan mucho, fallan por detalles del simulador y el equipo termina ignorándolos. Prueba la lógica con tests unitarios y de componentes, y deja los E2E para el login, la compra y la función principal.",
      },
      {
        type: "try",
        prompt: "Tienes una función que compacta la cola offline, un formulario de reseña y el flujo de pago. ¿Qué tipo de test le pones a cada uno?",
        answer: "La compactación: tests unitarios con Jest, muchos casos borde y rapidísimos. El formulario: test de componente con React Native Testing Library. El pago: un flujo E2E con Maestro que corra antes de cada publicación.",
      },
      {
        type: "check",
        question: "Tu test de componente falla con «no se encontró el módulo nativo» al importar una pantalla que usa `expo-secure-store`. ¿Qué haces?",
        options: [
          "Lo simulas con `jest.mock(\"expo-secure-store\", …)`, porque en Jest no hay teléfono real.",
          "Ejecutas Jest dentro del simulador de iOS, donde sí están cargados los módulos nativos de Expo.",
          "Quitas el almacenamiento seguro de la app y guardas los datos en un archivo común para poder testear.",
        ],
        answer: 0,
        explanation: "Jest corre en tu computadora, sin la parte nativa. Los módulos nativos se reemplazan por simulaciones. La integración real con el teléfono se cubre en los tests E2E.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya está probada. Pero corre en teléfonos que no controlas, y cualquiera puede abrirla y mirar adentro. En la próxima lección vas a ver qué significa eso para tus secretos y tus tokens.",
      },
    ],
    keyTakeaways: [
      "Combina muchos tests unitarios, varios de componentes y pocos flujos E2E.",
      "React Native Testing Library busca por texto, rol y etiqueta: prueba lo que ve el usuario.",
      "Simula los módulos nativos con `jest.mock`; la integración real la cubren los E2E.",
      "Con Maestro, automatiza solo los flujos críticos: login, compra, función principal.",
    ],
  },
  {
    slug: "react-native-seguridad-secretos-y-tokens",
    title: "Seguridad: secretos, tokens e inicio de sesión",
    summary: "Asume que el teléfono no es tuyo: nada de secretos en la app, tokens en Keychain y Keystore, e inicio de sesión con OAuth y PKCE.",
    skillId: "react-native",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "mantener los secretos fuera de la app, guardar tokens en almacenamiento seguro e iniciar sesión con OAuth y PKCE.",
    blocks: [
      {
        type: "p",
        text: "Para cobrar con tarjeta, alguien del equipo pega la clave secreta del proveedor de pagos en una variable `EXPO_PUBLIC_PAGOS_KEY`. Funciona. Una semana después, alguien descarga la app de la tienda, extrae su código y encuentra la clave en un par de minutos.",
      },
      {
        type: "p",
        text: "La premisa de la seguridad móvil es incómoda: **tu app corre en un teléfono que no controlas**. Cualquiera puede descargarla, leer su código, mirar su tráfico o modificarla. La seguridad real vive en tu servidor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Publicar una app es como repartir folletos impresos. Todo lo que está en el folleto lo puede leer cualquiera, aunque lo escribas en letra chiquita o en clave. Si algo es secreto, no va en el folleto: queda en la oficina, y el folleto dice a dónde llamar.",
      },
      { type: "h2", text: "Nada de secretos en la app" },
      {
        type: "p",
        text: "Las variables con prefijo `EXPO_PUBLIC_` se copian dentro del código de la app: son públicas por definición. Ofuscar no ayuda. Si un servicio pide una clave secreta (pagos, correo, un modelo de IA), la app llama a **tu backend**, y es el backend quien usa la clave.",
      },
      {
        type: "check",
        question: "¿Cuál de estas claves puede ir dentro de la app sin problema?",
        options: [
          "La clave secreta del proveedor de pagos, siempre que la guardes en una variable de entorno de Expo.",
          "La clave pública de un SDK de mapas, restringida a tu app desde el panel del proveedor.",
          "La contraseña de la base de datos, si el código de la app se compila y queda ofuscado.",
        ],
        answer: 1,
        explanation: "Algunas claves están pensadas para el cliente y se limitan desde el panel del proveedor, como la de un SDK de mapas. Las secretas y las contraseñas siempre quedan en el servidor.",
      },
      { type: "h2", text: "Tokens en el almacenamiento seguro" },
      {
        type: "term",
        term: "Keychain y Keystore",
        definition: "los almacenes cifrados del sistema, en iOS y en Android, pensados para guardar secretos pequeños como tokens. Se usan con `expo-secure-store`.",
      },
      {
        type: "code",
        lang: "ts",
        code: `import * as SecureStore from "expo-secure-store";

const opciones = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY };
let accessToken: string | null = null; // vida corta: solo en memoria

export async function guardarSesion(t: { access: string; refresh: string }) {
  accessToken = t.access;
  await SecureStore.setItemAsync("refresh_token", t.refresh, opciones);
}

export async function cerrarSesion() {
  accessToken = null;
  await SecureStore.deleteItemAsync("refresh_token", opciones);
  // y avisar al servidor para que revoque el refresh token
}`,
        caption: "El refresh token va cifrado en el teléfono; el access token, de vida corta, solo en memoria.",
      },
      {
        type: "p",
        text: "La opción `WHEN_UNLOCKED_THIS_DEVICE_ONLY` hace que el token solo se lea con el teléfono desbloqueado y no viaje en copias de seguridad a otro equipo. Cerrar sesión borra el token local, pero también tiene que revocarlo el servidor: si alguien lo copió antes, deja de servir.",
      },
      {
        type: "term",
        term: "OAuth con PKCE",
        definition: "la forma estándar de iniciar sesión con otro proveedor (Google, Apple, tu propio servidor) desde una app, que impide que otra app robe el código de acceso a mitad de camino.",
      },
      {
        type: "p",
        text: "Para el inicio de sesión con un proveedor externo, usa OAuth con PKCE en el **navegador del sistema** (`expo-auth-session` o `expo-web-browser`), nunca un WebView propio: dentro de un WebView tu app podría leer la contraseña, y los usuarios no deberían tener que confiar en eso.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La biometría (Face ID, huella) sirve para desbloquear algo guardado en el almacenamiento seguro, no como prueba de identidad ante tu servidor. Y detectar teléfonos con root en la app es fácil de esquivar: si necesitas verificar que la app es legítima, usa App Attest (iOS) o Play Integrity (Android) verificados en el servidor.",
      },
      {
        type: "try",
        prompt: "Revisa esta lista y marca lo que está mal: (1) refresh token en AsyncStorage; (2) clave de mapas restringida en `EXPO_PUBLIC_MAPS_KEY`; (3) login de Google en un WebView propio; (4) todas las llamadas por HTTPS.",
        answer: "Mal: (1), porque AsyncStorage no está cifrado; va en `expo-secure-store`. (3), porque el login debe hacerse en el navegador del sistema con PKCE. Bien: (2), si es una clave pública restringida, y (4), que debe ser la regla siempre.",
      },
      {
        type: "check",
        question: "Un usuario reporta que le robaron el teléfono. Con tu diseño, ¿qué conviene poder hacer desde el servidor?",
        options: [
          "Nada: el token está cifrado en el teléfono, así que el ladrón no puede usarlo.",
          "Revocar sus refresh tokens para que esa sesión deje de funcionar.",
          "Borrar la app del teléfono a distancia con una orden que envía tu servidor.",
        ],
        answer: 1,
        explanation: "El cifrado protege el token, pero la sesión sigue activa en ese teléfono. Revocar los tokens en el servidor corta el acceso, sin importar lo que haya en el dispositivo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hay otra puerta de entrada que cualquiera puede tocar: los enlaces que abren tu app directamente en una pantalla. En la próxima lección vas a configurarlos y validarlos de forma segura.",
      },
    ],
    keyTakeaways: [
      "Asume que el cliente es hostil: lo que va en la app, incluso en `EXPO_PUBLIC_`, es público.",
      "Los secretos se usan desde tu backend; la app solo llama al backend.",
      "Guarda los tokens con `expo-secure-store` (Keychain/Keystore) y revócalos en el servidor al cerrar sesión.",
      "Inicia sesión con OAuth y PKCE en el navegador del sistema, nunca en un WebView propio.",
    ],
  },
  {
    slug: "react-native-deep-links-seguros",
    title: "Deep links seguros",
    summary: "Configura enlaces que abren tu app en una pantalla, elige entre esquemas y Universal/App Links y valida cada enlace que llega.",
    skillId: "react-native",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "configurar deep links, elegir entre esquemas y Universal/App Links y validar cada enlace que llega.",
    blocks: [
      {
        type: "p",
        text: "Mandas un correo de promoción: «Tu capuchino gratis te espera». Al tocar el enlace, quieres que se abra la app justo en el cupón, no en la pantalla de inicio. Eso es un deep link. El problema: cualquiera puede escribir un enlace a tu app con lo que quiera adentro.",
      },
      {
        type: "term",
        term: "Deep link",
        definition: "un enlace que abre una app directamente en una pantalla concreta, por ejemplo `https://cafeteria.ejemplo.com/producto/42`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un deep link es como una nota que alguien desliza por debajo de tu puerta diciendo «ve a la cocina y abre el cajón». Puede venir de un amigo o de un desconocido. Puedes ir a mirar, pero antes de entregar algo valioso, confirmas quién la mandó.",
      },
      { type: "h2", text: "Dos tipos de enlaces" },
      {
        type: "compare",
        caption: "Esquemas propios frente a enlaces verificados",
        columns: ["Esquema propio", "Universal Links / App Links"],
        rows: [
          { label: "Cómo se ve", values: ["`cafeteria://producto/42`", "`https://cafeteria.ejemplo.com/producto/42`"] },
          { label: "Quién puede reclamarlo", values: ["Cualquier app puede registrar el mismo esquema", "Solo tu app, verificada con tu dominio"] },
          { label: "Si la app no está instalada", values: ["No pasa nada o da error", "Se abre tu sitio web"] },
          { label: "Recomendado para", values: ["Desarrollo y casos internos", "Enlaces públicos: correos, redes, QR"] },
        ],
      },
      {
        type: "p",
        text: "Los **Universal Links** (iOS) y **App Links** (Android) se verifican con dos archivos que publicas en tu sitio: `apple-app-site-association` y `assetlinks.json`. Así el sistema sabe que tu dominio y tu app son del mismo dueño. Con Expo Router, cada pantalla ya tiene su ruta, así que el enlace llega a la pantalla correcta sin configuración extra.",
      },
      {
        type: "check",
        question: "Usas `cafeteria://login-callback` para recibir el resultado del inicio de sesión. ¿Qué riesgo hay?",
        options: [
          "Ninguno: los esquemas son exclusivos de cada app, porque el sistema no deja que dos apps registren el mismo.",
          "Otra app puede registrar el mismo esquema y recibir el enlace; por eso se usa PKCE o, mejor, un enlace verificado.",
          "Que el esquema no funciona en Android, donde solo se pueden abrir enlaces que empiecen con `https://`.",
        ],
        answer: 1,
        explanation: "Los esquemas propios no son exclusivos: cualquier app puede declarar `cafeteria://`. Con PKCE, un código interceptado no sirve, y con un enlace verificado solo tu app recibe la redirección.",
      },
      { type: "h2", text: "Validar todo lo que llega" },
      {
        type: "p",
        text: "Un deep link es entrada externa no confiable, igual que un pedido HTTP a tu servidor. La regla: una **lista de permitidos**. Aceptas solo los orígenes y las rutas que esperas, con el formato que esperas, y descartas todo lo demás.",
      },
      {
        type: "code",
        lang: "ts",
        code: `const RUTAS = [/^\\/producto\\/[0-9]{1,10}$/, /^\\/cupon\\/[A-Z0-9]{8}$/];

export function rutaSegura(enlace: string): string | null {
  let url: URL;
  try { url = new URL(enlace); } catch { return null; } // texto que ni siquiera es URL
  if (url.protocol !== "https:" || url.hostname !== "cafeteria.ejemplo.com") return null;
  return RUTAS.some((re) => re.test(url.pathname)) ? url.pathname : null;
}
// Un enlace solo abre una pantalla: cualquier acción sensible la confirma el usuario.`,
        caption: "Origen exacto, rutas con formato estricto y nada más: lo que no encaja se descarta.",
      },
      {
        type: "p",
        text: "Fíjate en que se compara el dominio completo, no si «contiene» el nombre: `cafeteria.ejemplo.com.atacante.net` contiene tu dominio y no es tuyo. Y las expresiones con `^` y `$` exigen que toda la ruta tenga el formato, no solo una parte.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca dejes que un deep link haga algo importante por sí solo: transferir dinero, cambiar el email o aceptar una invitación. Como mucho abre la pantalla y el usuario confirma. Y nunca cargues en un WebView una URL que vino en un parámetro sin validar su dominio: es una trampa de phishing dentro de tu propia app.",
      },
      {
        type: "try",
        prompt: "Llega `https://cafeteria.ejemplo.com/pagar?monto=1&confirmar=si`. ¿Qué debería hacer tu app?",
        answer: "Como mucho, abrir la pantalla de pago y mostrar los datos para que el usuario revise y confirme él mismo, con su sesión validada en el servidor. Nunca pagar automáticamente porque un parámetro dice `confirmar=si`.",
      },
      {
        type: "check",
        question: "Tu validación revisa `url.hostname.includes(\"cafeteria.ejemplo.com\")`. ¿Qué enlace malicioso pasaría?",
        options: [
          "`https://cafeteria.ejemplo.com/producto/42?ref=promo-invierno`",
          "`https://cafeteria.ejemplo.com.atacante.net/cupon/AAAAAAAA`",
          "`ftp://otro-sitio.com/cafeteria/cupon/AAAAAAAA`",
        ],
        answer: 1,
        explanation: "`includes` acepta cualquier dominio que contenga el texto, incluso uno del atacante. Hay que comparar el hostname exacto, o una lista exacta de dominios permitidos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya es segura, rápida y está probada. Llegó el momento de publicarla: en la próxima lección vas a generar los builds, subirlos a las tiendas y enviar correcciones sin esperar la revisión.",
      },
    ],
    keyTakeaways: [
      "Un deep link es entrada externa no confiable: valídalo con una lista de permitidos.",
      "Prefiere Universal Links y App Links, verificados con tu dominio, a los esquemas propios.",
      "Compara el dominio exacto y exige el formato completo de la ruta.",
      "Un enlace abre una pantalla; las acciones sensibles siempre las confirma el usuario.",
    ],
    practice: ["react-native-validar-deep-link"],
  },
  {
    slug: "react-native-publicar-con-eas-y-ota",
    title: "Publicar en las tiendas y actualizar por OTA",
    summary: "Genera builds firmados con EAS, súbelos a las tiendas de forma escalonada y envía correcciones OTA sin romper el código nativo.",
    skillId: "react-native",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "generar builds con EAS, publicarlos de forma escalonada y enviar actualizaciones OTA sin romper la app.",
    blocks: [
      {
        type: "p",
        text: "La app está lista. Para que llegue a la gente hay que compilarla, firmarla con certificados, subirla a App Store Connect y a Google Play, esperar la revisión y rezar para que no haya un error grave en miles de teléfonos. ¿Y si hay un error? ¿Otra semana de revisión?",
      },
      {
        type: "term",
        term: "EAS",
        definition: "los servicios en la nube de Expo para compilar la app (`eas build`), enviarla a las tiendas (`eas submit`) y publicar actualizaciones (`eas update`).",
      },
      { type: "h2", text: "De tu código a la tienda" },
      {
        type: "code",
        lang: "json",
        code: `{
  "build": {
    "development": { "developmentClient": true, "distribution": "internal" },
    "preview":     { "distribution": "internal", "channel": "preview" },
    "production":  { "autoIncrement": true, "channel": "production" }
  }
}`,
        caption: "`eas.json`: un perfil por etapa. `eas build --profile production` usa el último.",
      },
      {
        type: "p",
        text: "Cada perfil es una receta de build. `development` es tu development build; `preview` se reparte al equipo para probar; `production` va a las tiendas e incrementa solo el número de build. EAS guarda los certificados de iOS y la clave de firma de Android, que son lo más fácil de perder.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Prueba con tu equipo y usuarios reales: TestFlight (el programa de pruebas de Apple) y la prueba interna de Google Play.",
          "Sube los source maps a tu herramienta de errores (por ejemplo Sentry) para leer los fallos de producción.",
          "Publica de forma **escalonada**: primero a un porcentaje de usuarios.",
          "Si suben los cierres inesperados, detén el despliegue antes de que llegue a todos.",
        ],
      },
      {
        type: "term",
        term: "Source map",
        definition: "un archivo que traduce el código optimizado del build al código que escribiste, para que un error en producción diga en qué línea de tu archivo ocurrió.",
      },
      {
        type: "check",
        question: "Publicaste la versión 3.2 al 10 % de los usuarios y los cierres inesperados se triplicaron. ¿Qué haces primero?",
        options: [
          "Subes al 100 % para tener más datos del error y encontrar la causa más rápido.",
          "Detienes el despliegue escalonado y revisas los errores con los source maps.",
          "Esperas a que los usuarios desinstalen y reinstalen, que suele limpiar los cierres.",
        ],
        answer: 1,
        explanation: "La razón del despliegue escalonado es frenar a tiempo. Con los source maps ves en qué línea falla y preparas la corrección mientras el 90 % sigue con la versión estable.",
      },
      { type: "h2", text: "Actualizaciones OTA" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una consola de videojuegos: la consola es el código nativo y el juego es tu JavaScript. Puedes enviar una corrección del juego por internet, pero si el juego nuevo necesita un control que la consola no tiene, no va a funcionar.",
      },
      {
        type: "p",
        text: "Una parte de tu app es JavaScript e imágenes. Eso se puede actualizar **por el aire** (OTA) sin pasar por la tienda: con `expo-updates` y EAS Update, la app descarga el paquete nuevo y lo usa en el siguiente arranque. Cada build escucha un **canal**, como `production`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una OTA solo cambia JavaScript y recursos, nunca código nativo. Si envías código que usa una librería nativa que el build instalado no tiene, la app se cierra al arrancar. `runtimeVersion` con la política `fingerprint` hace que cada actualización llegue solo a builds con el mismo código nativo.",
      },
      {
        type: "try",
        prompt: "Clasifica: (a) corregir un texto mal escrito; (b) agregar la librería de pagos con tarjeta, que tiene código nativo; (c) arreglar un cálculo del total. ¿Cuáles van por OTA y cuáles por la tienda?",
        answer: "(a) y (c) van por OTA: son cambios de JavaScript. (b) necesita un build nuevo por la tienda, porque agrega código nativo. Si intentaras enviarla por OTA, `runtimeVersion` no coincidiría y los builds viejos no la recibirían.",
      },
      {
        type: "p",
        text: "Usa OTA para correcciones y cambios menores; las funciones grandes, por la tienda. Las reglas de Apple y Google lo permiten mientras no cambie el propósito de la app. Publica también la OTA de a poco, prueba antes en el canal de `preview` y ten a mano `eas update:rollback` para volver atrás.",
      },
      {
        type: "check",
        question: "Agregaste una librería nativa nueva y enviaste el cambio solo por OTA. Con `runtimeVersion` en modo `fingerprint`, ¿qué pasa con los usuarios que tienen el build anterior?",
        options: [
          "Reciben la OTA y la app se cierra al intentar usar la librería, porque el código nativo no está en su build.",
          "No la reciben: su build tiene otra huella nativa, así que siguen con la versión anterior hasta instalar el build nuevo.",
          "La tienda les instala la librería sola en segundo plano y después la OTA se aplica sin problemas.",
        ],
        answer: 1,
        explanation: "La huella (`fingerprint`) cambia cuando cambia el código nativo. La OTA queda asociada a la huella nueva y los builds viejos no la descargan. Eso es lo que evita el cierre al arrancar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes publicar y corregir. En la última lección vas a repasar los errores más comunes de un proyecto React Native y cómo mantenerlo actualizado año tras año.",
      },
    ],
    keyTakeaways: [
      "EAS compila, firma y envía la app a las tiendas con perfiles definidos en `eas.json`.",
      "Prueba con TestFlight y la prueba interna de Google Play, y publica de forma escalonada.",
      "Sube los source maps para entender los errores de producción.",
      "Las OTA solo cambian JavaScript y recursos; `runtimeVersion` evita enviarlas a builds incompatibles.",
    ],
  },
  {
    slug: "react-native-errores-comunes-y-actualizaciones",
    title: "Errores comunes y cómo mantener la app al día",
    summary: "Repasa los errores más frecuentes de un proyecto React Native y aprende a actualizar el SDK de Expo regenerando los proyectos nativos.",
    skillId: "react-native",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "reconocer los errores más frecuentes de un proyecto React Native y actualizar el SDK de Expo sin dolor.",
    blocks: [
      {
        type: "p",
        text: "Seis meses después de publicar, la tienda te avisa que debes compilar con una versión más nueva del SDK de Android. Abres el proyecto, actualizas tres librerías a mano, nada compila y pierdes un fin de semana. Casi todos los equipos pasan por esto una vez. La idea es que te pase lo menos posible.",
      },
      { type: "h2", text: "Los errores que más vas a ver" },
      {
        type: "compare",
        caption: "Síntoma, causa probable y arreglo",
        columns: ["Causa probable", "Arreglo"],
        rows: [
          { label: "«Text strings must be rendered within a <Text>»", values: ["Texto suelto dentro de una `View`", "Envolverlo en `Text`"] },
          { label: "Lista lenta o que se come la memoria", values: ["`FlatList` dentro de `ScrollView`, o fotos enormes", "Una sola lista y miniaturas"] },
          { label: "«Módulo nativo no encontrado»", values: ["Librería nativa en Expo Go o build viejo", "Development build nuevo"] },
          { label: "La app se cierra al pedir un permiso en iOS", values: ["Falta el texto de propósito", "Declararlo en el config plugin"] },
          { label: "Funciona en desarrollo, falla en release", values: ["Variables de entorno o código solo de desarrollo", "Probar builds de preview antes de publicar"] },
        ],
      },
      {
        type: "check",
        question: "Instalaste una librería con `npm install` y la app falla con un error de versión incompatible. ¿Qué deberías haber usado?",
        options: [
          "`npx expo install`, que elige la versión compatible con tu SDK de Expo.",
          "`npm install --force`, que ignora el conflicto e instala la versión más nueva.",
          "Descargar la librería a mano y copiarla dentro de `node_modules` del proyecto.",
        ],
        answer: 0,
        explanation: "Cada SDK de Expo está probado con versiones concretas de las librerías nativas. `npx expo install` elige esas versiones; `npm install` trae la última, que puede no ser compatible.",
      },
      { type: "h2", text: "Proyectos nativos que se regeneran" },
      {
        type: "term",
        term: "Continuous Native Generation (CNG)",
        definition: "la forma de trabajar de Expo donde las carpetas `ios/` y `android/` no se editan a mano: se generan a partir de `app.config.ts` y los config plugins.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como imprimir un documento desde el archivo original en lugar de corregir con bolígrafo la copia impresa. Si mañana cambia el formato del papel, vuelves a imprimir y no pierdes nada. Si corregiste a mano la copia, tienes que volver a hacer cada corrección.",
      },
      {
        type: "p",
        text: "Con CNG, `npx expo prebuild` crea los proyectos nativos desde tu configuración, y EAS lo hace solo al compilar. Por eso muchos equipos agregan `ios/` y `android/` al `.gitignore`. Si necesitas un cambio nativo que ningún plugin cubre, escribes un config plugin propio en lugar de editar los archivos generados.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# 1. Subir Expo a la versión nueva del SDK
npx expo install expo@latest

# 2. Alinear todas las librerías con ese SDK
npx expo install --fix

# 3. Revisar problemas conocidos de configuración y dependencias
npx expo-doctor

# 4. Probar en un development build nuevo antes de publicar
eas build --profile development --platform android`,
        caption: "Actualizar con CNG: subes Expo, alineas dependencias, diagnosticas y vuelves a compilar.",
      },
      {
        type: "p",
        text: "Expo publica varias versiones del SDK al año, cada una atada a una versión de React Native. Quedarse una o dos versiones atrás está bien; quedarse cinco convierte cada actualización en un proyecto entero. Lee las notas de cada versión: avisan qué cambió y qué hay que tocar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: editar a mano `ios/` o `android/` en un proyecto con CNG. El próximo `prebuild` regenera esas carpetas y el cambio desaparece sin aviso. Todo cambio nativo va en `app.config.ts` o en un config plugin.",
      },
      {
        type: "try",
        prompt: "Arma tu checklist antes de cada publicación con lo que viste en la ruta. Piensa en al menos cinco puntos.",
        answer: "Por ejemplo: tests unitarios y de componentes en verde; flujos E2E críticos pasando en un build de preview; probado en un Android modesto en release; sin secretos en `EXPO_PUBLIC_`; textos de permisos declarados; source maps subidos; despliegue escalonado listo para frenar.",
      },
      {
        type: "check",
        question: "Un compañero agregó un permiso editando a mano `AndroidManifest.xml` dentro de `android/`. Después de actualizar el SDK, el permiso desapareció. ¿Qué pasó?",
        options: [
          "Google Play borró el permiso al revisar la app, porque los permisos agregados a mano no pasan la revisión automática.",
          "El proyecto usa CNG: `prebuild` regeneró la carpeta `android/` y el cambio manual se perdió. Debía declararse en la configuración.",
          "El SDK nuevo ya no admite permisos en el manifiesto: ahora hay que pedirlos todos en tiempo de ejecución con código.",
        ],
        answer: 1,
        explanation: "Con CNG, `android/` es un resultado generado. Lo que se edita a mano ahí se pierde en la próxima generación. La configuración y los config plugins son la fuente de verdad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: sabes crear pantallas, navegar, manejar datos sin conexión, usar el dispositivo, animar, testear, asegurar y publicar. El mejor paso siguiente es construir una app chica de punta a punta y publicarla, aunque sea en la prueba interna de una tienda.",
      },
    ],
    keyTakeaways: [
      "La mayoría de los errores tienen causas conocidas: texto fuera de `Text`, listas anidadas, Expo Go, permisos sin texto.",
      "Instala librerías con `npx expo install` y alinéalas con `npx expo install --fix`.",
      "Con CNG, los cambios nativos van en la configuración y los config plugins, nunca en `ios/` o `android/`.",
      "Actualiza el SDK seguido: una o dos versiones de distancia, no cinco.",
    ],
  },
];

export default lessons;
