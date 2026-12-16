import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "flutter-01",
    skillId: "flutter",
    difficulty: 1,
    prompt: "¿Qué es un widget en Flutter?",
    options: [
      "Un componente nativo de Android o iOS envuelto por Flutter",
      "Una descripción inmutable de una parte de la interfaz",
      "Un hilo que dibuja una zona de la pantalla",
      "Un archivo de diseño en XML",
    ],
    answer: 1,
    explanation:
      "Los widgets son objetos ligeros e inmutables que describen la UI; Flutter dibuja todo con su propio motor, no con componentes nativos.",
  },
  {
    id: "flutter-02",
    skillId: "flutter",
    difficulty: 1,
    prompt: "¿Qué hace `setState` en un `StatefulWidget`?",
    options: [
      "Guarda el estado en disco",
      "Reconstruye toda la aplicación desde `main()`",
      "Marca el widget como sucio y programa un nuevo `build` en el siguiente frame",
      "Crea un nuevo objeto `State`",
    ],
    answer: 2,
    explanation:
      "`setState` ejecuta el callback, marca el Element como sucio y Flutter vuelve a llamar a `build` de ese widget.",
  },
  {
    id: "flutter-03",
    skillId: "flutter",
    difficulty: 1,
    prompt: "¿Dónde debes liberar un `TextEditingController` o un `AnimationController` que creaste en tu `State`?",
    options: ["En `dispose`", "En `build`", "En `initState`", "No hace falta liberarlos"],
    answer: 0,
    explanation:
      "Lo que creas en `initState` o como campo del `State` se libera en `dispose`; si no, hay fugas de memoria y tickers activos.",
  },
  {
    id: "flutter-04",
    skillId: "flutter",
    difficulty: 1,
    prompt: "¿Cuál es la regla básica del layout en Flutter?",
    options: [
      "Los hijos deciden su posición y el padre su tamaño",
      "Todos los widgets miden lo que piden en `width` y `height`",
      "El layout se calcula con CSS",
      "Las restricciones bajan, los tamaños suben y el padre decide la posición",
    ],
    answer: 3,
    explanation:
      "El padre pasa restricciones, el hijo elige su tamaño dentro de ellas y el padre lo posiciona.",
  },
  {
    id: "flutter-05",
    skillId: "flutter",
    difficulty: 1,
    prompt: "Un `Text` largo dentro de un `Row` provoca \"A RenderFlex overflowed\". ¿Cuál es la solución habitual?",
    options: [
      "Envolver el `Text` en `Expanded` o `Flexible` y usar `overflow: TextOverflow.ellipsis`",
      "Envolver el `Row` en un `Center`",
      "Poner el `Text` dentro de un `Stack`",
      "Darle al `Row` un ancho de `double.infinity`",
    ],
    answer: 0,
    explanation:
      "`Expanded` limita el ancho del texto al espacio restante, y `overflow` define cómo se corta.",
  },
  {
    id: "flutter-06",
    skillId: "flutter",
    difficulty: 1,
    prompt: "¿Qué genera `ColorScheme.fromSeed(seedColor: ...)`?",
    options: [
      "Un único color primario",
      "Una paleta aleatoria en cada arranque",
      "Una paleta completa de roles de Material 3 derivada de un color",
      "Un tema exclusivo para iOS",
    ],
    answer: 2,
    explanation:
      "A partir de una semilla genera todos los roles (`primary`, `onPrimary`, `surface`…) con contraste accesible, en claro u oscuro.",
  },
  {
    id: "flutter-07",
    skillId: "flutter",
    difficulty: 1,
    prompt: "¿Por qué conviene usar constructores `const` en widgets?",
    options: [
      "Porque los widgets `const` se dibujan con la GPU",
      "Porque una instancia `const` es canónica y Flutter puede saltarse su reconstrucción",
      "Porque es obligatorio en Dart 3",
      "Porque permite mutar sus campos después",
    ],
    answer: 1,
    explanation:
      "Un widget `const` es el mismo objeto en cada `build`, así que Flutter detecta que no cambió y no reconstruye ese subárbol.",
  },
  {
    id: "flutter-08",
    skillId: "flutter",
    difficulty: 2,
    prompt: "Con go_router, estás en `/perfil` y ejecutas `context.go('/productos/42')`, donde `productos/:id` es hija de `/`. ¿Cómo queda la pila?",
    options: [
      "`[Perfil, Producto 42]`",
      "`[Producto 42]` solamente",
      "`[Perfil, Inicio, Producto 42]`",
      "`[Inicio, Producto 42]`",
    ],
    answer: 3,
    explanation:
      "`go` reemplaza la pila por la que describe la URL, incluidas las rutas padre; `push` es la que apila sobre la actual.",
  },
  {
    id: "flutter-09",
    skillId: "flutter",
    difficulty: 2,
    prompt: "¿Qué problema tiene `FutureBuilder(future: api.cargarPerfil(), builder: ...)` escrito dentro de `build`?",
    options: [
      "Ninguno, es la forma recomendada",
      "Cada reconstrucción lanza una petición nueva",
      "`FutureBuilder` no acepta funciones asíncronas",
      "El resultado nunca se muestra",
    ],
    answer: 1,
    explanation:
      "El `Future` se crea en cada `build`; hay que crearlo una vez (en `initState`, un campo `late final` o un provider).",
  },
  {
    id: "flutter-10",
    skillId: "flutter",
    difficulty: 2,
    prompt: "En Provider, ¿cuándo debes usar `context.read<T>()` en lugar de `context.watch<T>()`?",
    options: [
      "En callbacks como `onPressed`, donde solo necesitas el objeto y no reconstruir",
      "Dentro de `build`, para que el widget se reconstruya con cada cambio",
      "Nunca: `read` está deprecado",
      "Solo en `dispose`",
    ],
    answer: 0,
    explanation:
      "`watch` suscribe el widget a cambios y va en `build`; `read` obtiene el valor sin escuchar y va en callbacks.",
  },
  {
    id: "flutter-11",
    skillId: "flutter",
    difficulty: 2,
    prompt: "Después de `await api.guardar()` quieres mostrar un `SnackBar`. ¿Qué debes comprobar antes de usar `context`?",
    options: [
      "Que `context` no sea nulo",
      "Que la app esté en modo release",
      "Que el widget siga montado (`if (!mounted) return;`)",
      "Que `setState` se haya llamado antes",
    ],
    answer: 2,
    explanation:
      "Durante el `await` el usuario pudo salir de la pantalla; usar el `context` de un widget desmontado provoca errores.",
  },
  {
    id: "flutter-12",
    skillId: "flutter",
    difficulty: 2,
    prompt: "¿Qué devuelve el `validator` de un `TextFormField` cuando el valor es válido?",
    options: ["`true`", "Una cadena vacía", "El propio valor", "`null`"],
    answer: 3,
    explanation:
      "El validador devuelve `null` si el valor es válido o el mensaje de error a mostrar si no lo es.",
  },
  {
    id: "flutter-13",
    skillId: "flutter",
    difficulty: 2,
    prompt: "¿Qué ventaja tiene Riverpod frente a Provider?",
    options: [
      "Los providers no dependen del `BuildContext` y los errores de provider inexistente se detectan en compilación",
      "Riverpod no necesita ningún widget en la raíz",
      "Riverpod hace que los widgets nunca se reconstruyan",
      "Riverpod solo funciona con Bloc",
    ],
    answer: 0,
    explanation:
      "En Riverpod los providers son declaraciones globales cuyo estado vive en un `ProviderScope`; no se buscan en el árbol y por eso no hay `ProviderNotFoundException`.",
  },
  {
    id: "flutter-14",
    skillId: "flutter",
    difficulty: 2,
    prompt: "En flutter_bloc, ¿dónde debes navegar o mostrar un diálogo en respuesta a un estado?",
    options: [
      "Dentro de `BlocBuilder`",
      "En un `BlocListener` (o `BlocConsumer`)",
      "Dentro del handler `on<Evento>` del bloc",
      "En el constructor del widget",
    ],
    answer: 1,
    explanation:
      "`BlocBuilder` puede ejecutarse muchas veces; los efectos de una sola vez van en `BlocListener`, y el bloc no debe conocer la UI.",
  },
  {
    id: "flutter-15",
    skillId: "flutter",
    difficulty: 2,
    prompt: "¿Dónde deberías guardar el token de sesión de un usuario en una app Flutter?",
    options: [
      "En `SharedPreferences`",
      "En una constante con `--dart-define`",
      "En `flutter_secure_storage` (Keychain / Keystore)",
      "En un archivo JSON en la carpeta de documentos",
    ],
    answer: 2,
    explanation:
      "`SharedPreferences` guarda texto plano; los secretos van en almacenamiento respaldado por Keychain o Keystore.",
  },
  {
    id: "flutter-16",
    skillId: "flutter",
    difficulty: 3,
    prompt: "La pantalla da restricciones tight de 400x800. ¿Qué tamaño tiene el `Container` en `Center(child: SizedBox(width: 1000, height: 50, child: Container()))`?",
    options: ["1000 x 50", "400 x 800", "0 x 0", "400 x 50"],
    answer: 3,
    explanation:
      "`Center` afloja a 0..400 x 0..800; `SizedBox` acota su ancho 1000 al máximo 400 y fija el alto en 50, así que el hijo recibe restricciones tight de 400x50.",
  },
  {
    id: "flutter-17",
    skillId: "flutter",
    difficulty: 3,
    prompt: "Un Bloc tiene estado `Equatable`. Un handler hace `state.items.add(x); emit(state);`. ¿Qué ocurre?",
    options: [
      "La UI se reconstruye con el nuevo item",
      "No se emite nada nuevo: el estado es el mismo objeto e igual al actual, así que la UI no se entera",
      "El bloc lanza una excepción por mutar el estado",
      "Se emiten dos estados",
    ],
    answer: 1,
    explanation:
      "Bloc no emite estados iguales al actual; al mutar y reemitir el mismo objeto no hay cambio detectable. Hay que crear un estado nuevo con `copyWith`.",
  },
  {
    id: "flutter-18",
    skillId: "flutter",
    difficulty: 3,
    prompt: "Una función `async` recorre 5 millones de elementos haciendo cálculos y la UI se congela. ¿Por qué y cómo se arregla?",
    options: [
      "`async` no crea paralelismo: el bucle bloquea el isolate principal; hay que moverlo a otro isolate con `Isolate.run`",
      "Falta un `await` dentro del bucle",
      "Hay que usar `Future.delayed` antes del bucle",
      "Hay que marcar la función como `sync*`",
    ],
    answer: 0,
    explanation:
      "El código Dart de un isolate corre en un solo hilo; solo otro isolate ejecuta en paralelo sin bloquear los frames.",
  },
  {
    id: "flutter-19",
    skillId: "flutter",
    difficulty: 3,
    prompt: "Eliminas el primer elemento de una lista de `StatefulWidget` (cada uno con un checkbox interno) sin keys, y el estado marcado aparece en el elemento equivocado. ¿Por qué?",
    options: [
      "Porque `ListView` no admite widgets con estado",
      "Porque falta llamar a `setState` en cada elemento",
      "Porque Flutter empareja Elements por tipo y posición; sin `ValueKey` el estado queda en la posición, no en el dato",
      "Porque el checkbox debe ser `const`",
    ],
    answer: 2,
    explanation:
      "Al reconciliar, Flutter reutiliza Elements del mismo tipo en la misma posición; una `ValueKey(item.id)` asocia el estado al dato.",
  },
  {
    id: "flutter-20",
    skillId: "flutter",
    difficulty: 3,
    prompt: "En un test de widgets que muestra un `CircularProgressIndicator` mientras carga, `await tester.pumpAndSettle()` falla por timeout. ¿Por qué?",
    options: [
      "Porque los tests de widgets no soportan animaciones",
      "Porque falta envolver el widget en `MaterialApp`",
      "Porque `pumpAndSettle` solo funciona en tests de integración",
      "Porque el indicador anima indefinidamente y siempre hay frames pendientes; usa `pump` con una duración",
    ],
    answer: 3,
    explanation:
      "`pumpAndSettle` espera a que no haya frames programados, cosa que nunca pasa con una animación infinita.",
  },
  {
    id: "flutter-21",
    skillId: "flutter",
    difficulty: 3,
    prompt: "Para una búsqueda que se dispara mientras el usuario escribe, ¿qué transformador de `bloc_concurrency` evita que una respuesta antigua pise a la nueva?",
    options: ["`sequential()`", "`droppable()`", "`restartable()`", "`concurrent()`"],
    answer: 2,
    explanation:
      "`restartable` cancela el procesamiento del evento anterior y se queda con el último; combinado con debounce implementa \"la última gana\".",
  },
  {
    id: "flutter-22",
    skillId: "flutter",
    difficulty: 3,
    prompt: "Compilas con `--dart-define=STRIPE_SECRET_KEY=sk_live_...` y `--obfuscate`. ¿Es seguro?",
    options: [
      "No: los valores de `--dart-define` quedan en el binario y pueden extraerse; los secretos deben quedarse en el backend",
      "Sí, porque `--obfuscate` cifra las constantes",
      "Sí, siempre que la app se publique solo en la App Store",
      "Sí, porque `String.fromEnvironment` lee la variable en tiempo de ejecución",
    ],
    answer: 0,
    explanation:
      "La ofuscación renombra símbolos pero no cifra strings, y `fromEnvironment` es una constante de compilación incrustada en la app.",
  },
];

export default questions;
