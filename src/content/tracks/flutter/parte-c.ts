import type { Lesson } from "../../types";

/** Flutter: Estado y arquitectura (cierre) y En producción (lecciones 17–24). Ver docs/curriculum/flutter.md */
const lessons: Lesson[] = [
  {
    slug: "flutter-riverpod",
    title: "Riverpod: estado sin depender del árbol",
    summary: "Declara providers con Riverpod, carga datos con AsyncNotifier y muestra carga, error y datos con un switch sobre AsyncValue.",
    skillId: "flutter",
    level: "intermedio",
    minutes: 9,
    module: "Estado y arquitectura",
    objective: "escribir un `AsyncNotifier` de Riverpod y mostrar sus estados de carga, error y datos con `switch`.",
    blocks: [
      {
        type: "p",
        text: "Con Provider, tu compañera movió una pantalla a otra rama del árbol y la app explotó al abrirla: «ProviderNotFoundException». El carrito estaba más abajo de lo que creía. Además, cada pantalla que carga datos repite el mismo código de «cargando, error o datos». Riverpod nació para resolver justo eso.",
      },
      {
        type: "term",
        term: "Provider (en Riverpod)",
        definition: "una variable global que describe cómo obtener un valor: un repositorio, una lista de tareas, el usuario actual. El valor en sí se guarda en un `ProviderScope`, no en la variable.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el catálogo de una biblioteca. La ficha dice qué libro es y dónde pedirlo (el provider). El libro está guardado en el depósito (el `ProviderScope`). Cualquiera puede pedirlo por su ficha, sin importar en qué sala esté. Con Provider clásico, en cambio, solo encontrabas el libro si estaba en una sala por encima de la tuya.",
      },
      { type: "h2", text: "Datos que se cargan solos" },
      {
        type: "p",
        text: "Para datos que vienen de una API, Riverpod tiene `AsyncNotifier`. En su método `build` cargas los datos; mientras tanto, Riverpod marca el estado como «cargando», y si falla, como «error». Lo envuelves todo una vez con `ProviderScope` en `main`: `runApp(const ProviderScope(child: MiApp()))`.",
      },
      {
        type: "code",
        lang: "dart",
        code: `final repoProvider = Provider((ref) => RepositorioTareas());

class TareasNotifier extends AsyncNotifier<List<Tarea>> {
  @override
  Future<List<Tarea>> build() => ref.watch(repoProvider).listar(); // carga inicial

  Future<void> completar(String id) async {
    await ref.read(repoProvider).completar(id);
    ref.invalidateSelf(); // vuelve a cargar la lista
  }
}

final tareasProvider =
    AsyncNotifierProvider<TareasNotifier, List<Tarea>>(TareasNotifier.new);`,
      },
      {
        type: "list",
        items: [
          "`ref` es tu acceso a otros providers: `watch` para depender de ellos, `read` para usarlos una vez.",
          "Como `build` hace `ref.watch(repoProvider)`, si el repositorio cambia, la lista se recalcula sola.",
          "`invalidateSelf` descarta el valor actual y vuelve a ejecutar `build`.",
        ],
      },
      {
        type: "check",
        question: "Dentro del método `completar` (un callback, no `build`), ¿por qué se usa `ref.read(repoProvider)` y no `ref.watch`?",
        options: [
          "Porque `watch` es más lento: recalcula el provider cada vez que se llama, aunque nada haya cambiado.",
          "Porque en un método que corre una vez solo necesitas el valor actual; `watch` es para declarar dependencias en `build`.",
          "Porque `read` no puede fallar: si el provider tiene un error, devuelve el último valor bueno que tenía guardado en memoria.",
        ],
        answer: 1,
        explanation: "Es la misma regla que en Provider: `watch` en `build` para quedar suscrito y recalcular ante cambios; `read` en métodos y callbacks para obtener el valor una vez. Usar `watch` fuera de `build` no tiene sentido.",
      },
      { type: "h2", text: "Mostrar los tres estados" },
      {
        type: "term",
        term: "AsyncValue",
        definition: "el valor de un provider asíncrono. Puede ser `AsyncLoading` (cargando), `AsyncError` (falló) o `AsyncData` (con datos), y el compilador te obliga a contemplar los tres.",
      },
      {
        type: "code",
        lang: "dart",
        code: `class ListaTareas extends ConsumerWidget {
  const ListaTareas({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return switch (ref.watch(tareasProvider)) {
      AsyncData(:final value) => ListView(children: [for (final t in value) TareaTile(t)]),
      AsyncError() => const Center(child: Text('No pudimos cargar tus tareas')),
      _ => const Center(child: CircularProgressIndicator()),
    };
  }
}`,
        caption: "ConsumerWidget agrega el parámetro ref a build.",
      },
      {
        type: "p",
        text: "El `switch` con patrones de Dart 3 revisa qué tipo de `AsyncValue` llegó. `AsyncData(:final value)` saca la lista directamente. Para llamar a un método del notifier desde un botón: `ref.read(tareasProvider.notifier).completar(t.id)`.",
      },
      {
        type: "compare",
        caption: "Provider clásico frente a Riverpod",
        columns: ["Provider", "Riverpod"],
        rows: [
          { label: "Dónde se declara", values: ["En el árbol de widgets", "Como variable global; el estado vive en `ProviderScope`"] },
          { label: "Si falta el provider", values: ["Error al ejecutar", "No puede faltar: se crea al pedirlo"] },
          { label: "Datos asíncronos", values: ["Los manejas tú", "`AsyncValue` con carga, error y datos"] },
          { label: "Necesita `BuildContext`", values: ["Sí", "No: usa `ref`"] },
        ],
      },
      {
        type: "try",
        prompt: "Agregas un botón «Actualizar» a la lista de tareas. ¿Qué escribes en su `onPressed` para volver a pedir las tareas al servidor?",
        answer: "`ref.invalidate(tareasProvider)`. Riverpod descarta el valor actual y vuelve a ejecutar `build` del notifier, que pide la lista de nuevo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No elijas por moda. Riverpod, Provider y BLoC resuelven el mismo problema. Un equipo que domina Provider hace mejores apps que uno que adopta Riverpod a medias. Si llegas a un proyecto existente, aprende y sigue lo que ya usa.",
      },
      {
        type: "check",
        question: "El usuario cierra sesión y entra otra persona. La lista de tareas debe mostrar las del nuevo usuario. Si `repoProvider` depende del usuario actual con `ref.watch`, ¿qué tienes que hacer?",
        options: [
          "Reiniciar la app para borrar los datos viejos, porque los providers guardan su valor mientras el proceso esté vivo.",
          "Nada especial: al cambiar el usuario cambia el repositorio, y `tareasProvider`, que lo observa, se recalcula solo.",
          "Llamar a `setState` en todas las pantallas que muestran tareas, para que vuelvan a pedir la lista.",
        ],
        answer: 1,
        explanation: "Esa es la ventaja de declarar dependencias con `ref.watch`: Riverpod sabe qué depende de qué. Cuando cambia el de abajo, recalcula los de arriba. No hace falta reiniciar ni avisar pantalla por pantalla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Muchos equipos grandes prefieren una regla más estricta: la interfaz manda eventos y recibe estados, nada más. Ese es el patrón BLoC, otra opción muy usada en empresas, y el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "En Riverpod los providers son variables globales y el estado vive en un `ProviderScope`.",
      "`AsyncNotifier` carga datos en `build` y expone su estado como `AsyncValue`.",
      "Un `switch` sobre `AsyncValue` muestra carga, error y datos sin olvidar ningún caso.",
      "`ref.watch` declara dependencias que se recalculan solas; `ref.read`, para usar una vez.",
    ],
  },
  {
    slug: "flutter-bloc-y-cubit",
    title: "BLoC y Cubit: eventos que entran, estados que salen",
    summary: "Escribe un Cubit y un Bloc con estado inmutable y Equatable, conéctalos con BlocBuilder y BlocListener, y controla eventos con transformers.",
    skillId: "flutter",
    level: "avanzado",
    minutes: 9,
    module: "Estado y arquitectura",
    objective: "escribir un Cubit y un Bloc con estado inmutable, conectarlos con `BlocBuilder` y `BlocListener`, y elegir un transformer de eventos.",
    blocks: [
      {
        type: "p",
        text: "En la app de un banco con veinte desarrolladores, cada uno cambiaba el saldo a su manera: uno desde un botón, otro desde una notificación. Cuando el saldo se mostró mal, nadie sabía qué lo había cambiado. El patrón BLoC impone una regla: la interfaz solo envía eventos y solo recibe estados.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la cocina de un restaurante. El mozo no cocina: entrega una comanda (el evento). La cocina la procesa y entrega un plato (el estado nuevo). Cada cambio queda registrado en una comanda, así que siempre puedes saber qué se pidió y en qué orden.",
      },
      {
        type: "term",
        term: "BLoC",
        definition: "Business Logic Component: un objeto que recibe eventos, aplica la lógica del negocio y emite estados nuevos. Lo implementa el paquete `flutter_bloc`.",
      },
      { type: "h2", text: "Cubit: la versión simple" },
      {
        type: "p",
        text: "Un Cubit no usa eventos: expone métodos que emiten estados nuevos con `emit`. Es ideal cuando la lógica es directa.",
      },
      {
        type: "code",
        lang: "dart",
        code: `class ContadorCubit extends Cubit<int> {
  ContadorCubit() : super(0); // estado inicial
  void incrementar() => emit(state + 1);
}`,
      },
      { type: "h2", text: "Bloc: eventos y estados inmutables" },
      {
        type: "code",
        lang: "dart",
        code: `sealed class CarritoEvento {}
final class Agregado extends CarritoEvento { Agregado(this.id, this.precio); final String id; final int precio; }
final class Vaciado extends CarritoEvento {}
class CarritoBloc extends Bloc<CarritoEvento, CarritoEstado> {
  CarritoBloc() : super(const CarritoEstado()) {
    on<Agregado>((e, emit) {
      final actual = state.items[e.id];
      emit(state.copyWith(items: {
        ...state.items, // mapa nuevo: nunca se modifica el anterior
        e.id: (precio: actual?.precio ?? e.precio, cantidad: (actual?.cantidad ?? 0) + 1),
      }));
    });
    on<Vaciado>((e, emit) => emit(const CarritoEstado()));
  }
}`,
        caption: "Los eventos son clases sealed: el compilador conoce todos los casos.",
      },
      {
        type: "p",
        text: "`CarritoEstado` es una clase inmutable que extiende `Equatable`: dos estados con los mismos datos se consideran iguales. Y un Bloc **no emite un estado igual al actual**, así que si un evento no cambia nada, la pantalla no se redibuja. Los precios van en centavos enteros, nunca en `double`, para no tener errores de redondeo.",
      },
      {
        type: "check",
        question: "Un compañero hace `state.items[e.id] = ...` (modifica el mapa existente) y después `emit(state)`. La pantalla no se actualiza. ¿Por qué?",
        options: [
          "Porque `emit` solo acepta estados nuevos creados con `const`, y un mapa modificado no lo es.",
          "Porque emitió el mismo objeto: para el Bloc es igual al estado actual y no lo emite.",
          "Porque los mapas no se pueden usar en un estado de Bloc: hay que usar listas.",
        ],
        answer: 1,
        explanation: "Si modificas el estado en el lugar, el «nuevo» y el «actual» son el mismo objeto, así que el Bloc los ve iguales y no avisa a nadie. Por eso se construye un mapa nuevo con `...state.items` y un estado nuevo con `copyWith`.",
      },
      { type: "h2", text: "Conectar con la pantalla" },
      {
        type: "list",
        items: [
          "`BlocProvider` crea el Bloc para un subárbol y lo cierra al salir.",
          "`BlocBuilder` redibuja ante cada estado nuevo; `BlocSelector` escucha solo una parte, como el total.",
          "`BlocListener` ejecuta acciones de una sola vez, como navegar o mostrar un mensaje, sin redibujar.",
          "Para enviar un evento: `context.read<CarritoBloc>().add(Agregado('p1', 1250))`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "No navegues ni muestres diálogos dentro de `BlocBuilder`: su `builder` puede ejecutarse muchas veces y abrirías el diálogo varias veces. Las acciones de una sola vez van en `BlocListener` (o en `BlocConsumer`, que combina los dos).",
      },
      {
        type: "term",
        term: "Transformer",
        definition: "una regla que decide cómo procesa un Bloc varios eventos del mismo tipo que llegan seguidos: en paralelo, en orden, ignorando o cancelando.",
      },
      {
        type: "compare",
        caption: "Transformers del paquete bloc_concurrency (por defecto, los eventos se procesan en paralelo)",
        columns: ["Qué hace", "Ideal para"],
        rows: [
          { label: "sequential()", values: ["Procesa uno por vez, en orden", "Operaciones que dependen de la anterior"] },
          { label: "droppable()", values: ["Ignora eventos mientras uno está en curso", "El botón «Pagar»: evita pagos duplicados"] },
          { label: "restartable()", values: ["Cancela el anterior y procesa el último", "Una búsqueda: la última gana"] },
        ],
      },
      {
        type: "try",
        prompt: "El carrito tiene un producto de 1250 centavos con cantidad 1. Llegan estos eventos: quitar un producto que no existe, agregar el mismo producto, vaciar, vaciar otra vez. ¿Cuántos estados nuevos emite el Bloc?",
        answer: "Dos. Quitar algo que no existe deja el estado igual: no se emite. Agregar cambia la cantidad a 2: se emite. Vaciar deja el carrito vacío: se emite. Vaciar otra vez produce un estado igual al actual: no se emite.",
      },
      {
        type: "check",
        question: "El usuario toca «Pagar» tres veces rápido y se generan tres pagos. ¿Qué transformer le pones al evento de pago?",
        options: ["`restartable()`", "`droppable()`", "Ninguno: el comportamiento por defecto ya lo evita."],
        answer: 1,
        explanation: "`droppable` ignora los toques que llegan mientras el primer pago está en curso. `restartable` cancelaría el primero para procesar el último, y en un pago eso es peligroso. Por defecto se procesan en paralelo, que es justo el problema.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Provider, Riverpod o BLoC son la capa que maneja el estado. Pero ¿dónde va el código que habla con la API? ¿Y cómo organizas las carpetas de una app con cuarenta pantallas? Eso es arquitectura.",
      },
    ],
    keyTakeaways: [
      "BLoC separa interfaz y lógica: entran eventos, salen estados inmutables.",
      "Cubit expone métodos con `emit`; Bloc procesa eventos con `on<Evento>`.",
      "Un Bloc no emite estados iguales al actual: construye siempre un estado nuevo.",
      "Acciones de una vez en `BlocListener`; elige `droppable` o `restartable` según el evento.",
    ],
    practice: ["flutter-bloc-carrito"],
  },
  {
    slug: "flutter-arquitectura-por-capas",
    title: "Arquitectura por capas y repositorios",
    summary: "Organiza una app Flutter por funcionalidad, separa interfaz, lógica y datos con repositorios, e inyecta dependencias para poder probar cada parte.",
    skillId: "flutter",
    level: "avanzado",
    minutes: 8,
    module: "Estado y arquitectura",
    objective: "organizar una app por funcionalidad en capas de presentación, dominio y datos, e inyectar dependencias para poder probarlas.",
    blocks: [
      {
        type: "p",
        text: "Llegas a un proyecto donde las pantallas llaman a `http.get` directamente, parsean el JSON ahí mismo y guardan el resultado con `setState`. Hay que cambiar de API, agregar caché sin conexión y escribir tests. Cada cambio toca treinta pantallas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. El salón (la interfaz) atiende a la gente, la cocina (la lógica) prepara los platos y el depósito (los datos) consigue los ingredientes. El mozo no va al mercado. Si cambias de proveedor, el salón ni se entera.",
      },
      { type: "h2", text: "Tres capas" },
      {
        type: "diagram",
        caption: "Cada capa solo habla con la de abajo. La interfaz nunca toca HTTP.",
        layout: "flow",
        nodes: [
          { label: "Presentación", sub: "widgets + notifier, bloc o ViewModel" },
          { label: "Dominio (opcional)", sub: "reglas y casos de uso" },
          { label: "Datos", sub: "repositorios", highlight: true },
          { label: "Fuentes", sub: "API, base local, caché" },
        ],
      },
      {
        type: "term",
        term: "Repositorio",
        definition: "una clase que es la única puerta a un tipo de dato. Decide de dónde sacarlo (API, caché) y entrega modelos con tipos, sin que la interfaz sepa cómo los consiguió.",
      },
      {
        type: "code",
        lang: "dart",
        code: `abstract interface class RepositorioPedidos {
  Future<List<Pedido>> misPedidos();
}

class RepositorioPedidosApi implements RepositorioPedidos {
  RepositorioPedidosApi(this._cliente); // la dependencia llega por constructor
  final ApiCliente _cliente;

  @override
  Future<List<Pedido>> misPedidos() async {
    final json = await _cliente.get('/pedidos'); // List<dynamic>
    return [for (final p in json) Pedido.fromJson(p as Map<String, dynamic>)];
  }
}`,
      },
      {
        type: "p",
        text: "La guía oficial de arquitectura de Flutter propone algo muy parecido: una capa de interfaz con vistas y ViewModels, y una capa de datos con repositorios y servicios. La capa de dominio es opcional: en una app de cinco pantallas, crear un caso de uso por cada método solo agrega archivos.",
      },
      {
        type: "check",
        question: "Agregas una caché para que «Mis pedidos» funcione sin conexión. Con esta arquitectura, ¿qué cambias?",
        options: [
          "Cada pantalla que muestra pedidos, para que primero busque en la caché y después en la API.",
          "Solo el repositorio: decide si responde desde la caché o desde la API, y la interfaz no cambia.",
          "El bloc o notifier de cada pantalla, que es quien decide de dónde salen los datos.",
        ],
        answer: 1,
        explanation: "El repositorio es la única puerta a los pedidos. Si él decide de dónde salen, el resto de la app recibe la misma `List<Pedido>` de siempre. Por eso existe esa capa.",
      },
      { type: "h2", text: "Inyectar dependencias" },
      {
        type: "term",
        term: "Inyección de dependencias",
        definition: "darle a una clase las piezas que necesita desde afuera (por el constructor), en lugar de que las cree ella. Así puedes darle piezas falsas en un test.",
      },
      {
        type: "p",
        text: "El bloc recibe el repositorio por constructor: `PedidosBloc(repo)`. En la app le pasas el real; en un test, uno falso que devuelve datos fijos. Para hacer llegar las dependencias a los widgets se usan `RepositoryProvider` de flutter_bloc, los providers de Riverpod o un paquete como `get_it`.",
      },
      {
        type: "try",
        prompt: "Escribe (o piensa) una clase `RepositorioPedidosFalso` para tests que implemente `RepositorioPedidos`. ¿Qué devolvería `misPedidos`?",
        answer: "Por ejemplo: `class RepositorioPedidosFalso implements RepositorioPedidos { @override Future<List<Pedido>> misPedidos() async => [Pedido(id: '1', total: 4500)]; }`. Devuelve datos fijos al instante, sin red. Con eso pruebas el bloc o la pantalla en milisegundos y siempre con el mismo resultado.",
      },
      { type: "h2", text: "Carpetas por funcionalidad" },
      {
        type: "compare",
        caption: "Dos formas de organizar las carpetas",
        columns: ["Por tipo de archivo", "Por funcionalidad"],
        rows: [
          { label: "Estructura", values: ["`blocs/`, `widgets/`, `repos/` globales", "`features/pedidos/`, `features/perfil/`, cada una con sus capas"] },
          { label: "Para cambiar «pedidos»", values: ["Saltas entre cinco carpetas", "Todo está en una"] },
          { label: "En apps grandes", values: ["Carpetas con cientos de archivos", "Cada equipo es dueño de sus features"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "No sobrediseñes. Interfaces para todo, casos de uso de una línea y diez carpetas por pantalla hacen lento al equipo sin beneficio. Empieza con repositorios y estado separado de los widgets; agrega capas cuando un problema real lo pida.",
      },
      {
        type: "check",
        question: "Un bloc crea su propio repositorio adentro: `final repo = RepositorioPedidosApi(ApiCliente());`. ¿Qué problema trae para los tests?",
        options: [
          "Ninguno: el test puede usar la API real, y así además prueba que el servidor responde bien en cada corrida.",
          "No hay forma de darle un repositorio falso: cada test haría peticiones reales, lentas y que pueden fallar.",
          "El bloc no compila, porque una clase no puede crear sus propias dependencias en Dart.",
        ],
        answer: 1,
        explanation: "Si la clase crea sus dependencias, el test no puede reemplazarlas. Los tests dependerían de la red y del servidor. Recibir el repositorio por constructor resuelve eso.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes una app bien organizada. En el último módulo la vas a llevar a producción. Empezamos por lo que hace que una app se sienta nativa y cuidada: las animaciones.",
      },
    ],
    keyTakeaways: [
      "Separa presentación, dominio (opcional) y datos; la interfaz nunca llama a HTTP.",
      "El repositorio es la única puerta a cada tipo de dato y entrega modelos con tipos.",
      "Inyecta dependencias por constructor para poder usar piezas falsas en los tests.",
      "Organiza por funcionalidad y agrega capas solo cuando un problema real lo pide.",
    ],
  },
  {
    slug: "flutter-animaciones",
    title: "Animaciones implícitas y explícitas",
    summary: "Anima cambios con widgets Animated*, controla animaciones con AnimationController, transiciones con Hero y respeta la preferencia de reducir movimiento.",
    skillId: "flutter",
    level: "intermedio",
    minutes: 8,
    module: "En producción",
    objective: "animar un cambio con un widget `Animated*`, controlar una animación con `AnimationController` y respetar la preferencia de reducir movimiento.",
    blocks: [
      {
        type: "p",
        text: "Tocas una tarjeta de pedido y se expande de golpe: de 72 a 240 píxeles en un frame. Funciona, pero se siente brusco, como una página web vieja. Las apps nativas animan casi todo: lo que aparece, lo que se agranda, lo que cambia de color.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un dimmer de luz. Una animación implícita es como un dimmer automático: le dices «quiero 80%» y llega suave solo. Una animación explícita es girar tú la perilla: decides cuándo empieza, si va y vuelve, o si se detiene a la mitad.",
      },
      { type: "h2", text: "Implícitas: cambias el valor, Flutter anima" },
      {
        type: "code",
        lang: "dart",
        code: `AnimatedContainer(
  duration: const Duration(milliseconds: 250),
  curve: Curves.easeOutCubic,
  height: expandido ? 240 : 72, // cambias expandido con setState
  decoration: BoxDecoration(
    color: expandido ? colores.primaryContainer : colores.surfaceContainer,
    borderRadius: BorderRadius.circular(expandido ? 24 : 12),
  ),
  child: contenido,
)`,
      },
      {
        type: "term",
        term: "Curva",
        definition: "la forma en que avanza una animación en el tiempo: pareja, que arranca rápido y frena, o que rebota. `Curves.easeOutCubic` arranca rápido y frena suave.",
      },
      {
        type: "p",
        text: "Hay un `Animated*` para casi todo: `AnimatedOpacity`, `AnimatedAlign`, `AnimatedPadding`. `AnimatedSwitcher` anima el cambio de un widget por otro, como un ícono de «play» que pasa a «pausa». Para cualquier otra propiedad, `TweenAnimationBuilder` anima entre dos valores.",
      },
      {
        type: "check",
        question: "Quieres que un mensaje de «Guardado» aparezca suave y desaparezca suave cuando cambia un booleano. ¿Qué es lo más simple?",
        options: [
          "Un `AnimationController` con su `dispose`, que es lo único que anima la opacidad.",
          "Un `AnimatedOpacity` cuya `opacity` depende del booleano.",
          "Cambiar la opacidad en un `Timer` cada 16 ms.",
        ],
        answer: 1,
        explanation: "Es un cambio de un valor a otro disparado por el estado: el caso ideal de una animación implícita. Un controller funciona pero es más código, y un `Timer` manual reinventa lo que Flutter ya hace sincronizado con los frames.",
      },
      { type: "h2", text: "Explícitas: tú controlas el tiempo" },
      {
        type: "p",
        text: "Para una animación que se repite, que va y vuelve o que sigue al dedo, necesitas un `AnimationController`. Él avanza de 0 a 1 en cada frame. Requiere `vsync`, que lo sincroniza con la pantalla y lo pausa cuando no se ve; lo da el mixin `SingleTickerProviderStateMixin`.",
      },
      {
        type: "code",
        lang: "dart",
        code: `class _LatidoState extends State<Latido> with SingleTickerProviderStateMixin {
  late final _ctrl = AnimationController(vsync: this, duration: const Duration(milliseconds: 900))
    ..repeat(reverse: true); // va y vuelve para siempre
  late final _escala = Tween(begin: 1.0, end: 1.15).animate(_ctrl);

  @override
  void dispose() {
    _ctrl.dispose(); // sin esto, sigue corriendo
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => ScaleTransition(scale: _escala, child: widget.child);
}`,
        caption: "ScaleTransition repinta en cada frame sin reconstruir al hijo.",
      },
      {
        type: "compare",
        caption: "Qué tipo de animación elegir",
        columns: ["Implícita (Animated*)", "Explícita (AnimationController)"],
        rows: [
          { label: "Cuándo", values: ["Ir de un valor a otro al cambiar el estado", "Repetir, invertir, encadenar o seguir un gesto"] },
          { label: "Código", values: ["Una propiedad y una duración", "Controller, vsync y dispose"] },
          { label: "Ejemplo", values: ["Tarjeta que se expande", "Indicador que late mientras graba audio"] },
        ],
      },
      {
        type: "try",
        prompt: "Al tocar la foto de un producto en la lista, quieres que «vuele» y se agrande hasta su lugar en la pantalla de detalle. Busca qué widget de Flutter hace eso. Pista: tiene nombre de superhéroe.",
        answer: "`Hero`. Envuelves la foto en `Hero(tag: producto.id, child: ...)` en la lista y en el detalle, con el mismo `tag`. Al navegar, Flutter anima la foto de un lugar al otro. El `tag` tiene que ser único en cada pantalla, como el id del producto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Algunas personas activan «reducir movimiento» porque las animaciones les causan mareo. `MediaQuery.disableAnimationsOf(context)` te dice si está activo: en ese caso, acorta o elimina las animaciones decorativas. Y mantén las duraciones cortas: en Material suelen ir de 150 a 300 ms.",
      },
      {
        type: "check",
        question: "Un `AnimationController` con `repeat()` está en una pantalla y te olvidaste de `dispose`. ¿Qué pasa al salir de ella?",
        options: [
          "Nada: Flutter detiene el controller solo al cerrar la pantalla, igual que con los widgets.",
          "Queda corriendo y Flutter muestra un error de que un Ticker sigue activo al destruir el State.",
          "La animación se reinicia en la próxima pantalla que abras, porque el controller queda guardado como global.",
        ],
        answer: 1,
        explanation: "El controller no se libera solo. Si el `State` muere sin `dispose`, el ticker sigue vivo y Flutter lo reporta. Es la misma regla que con timers y controllers de texto: lo que creas, lo liberas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las animaciones son lo primero que delata una app lenta: si un frame tarda de más, se nota el salto. La próxima lección es sobre rendimiento: cómo medir, qué optimizar y cuándo mover trabajo a otro hilo.",
      },
    ],
    keyTakeaways: [
      "Animación implícita (`Animated*`): cambias un valor y Flutter anima la transición.",
      "Animación explícita: un `AnimationController` con `vsync` que siempre liberas en `dispose`.",
      "`Hero` anima un elemento compartido entre dos pantallas.",
      "Respeta «reducir movimiento» con `MediaQuery.disableAnimationsOf` y usa duraciones cortas.",
    ],
  },
  {
    slug: "flutter-rendimiento-e-isolates",
    title: "Rendimiento: frames, reconstrucciones e isolates",
    summary: "Qué es el jank, cómo medir en modo profile con DevTools, cómo reducir reconstrucciones y por qué el trabajo pesado va a un isolate.",
    skillId: "flutter",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "medir en modo profile con DevTools, reducir reconstrucciones y mover trabajo pesado a un isolate.",
    blocks: [
      {
        type: "p",
        text: "El catálogo de tu tienda «se traba» al hacer scroll en teléfonos de gama media, y al abrir la app se congela un segundo mientras procesa los 5.000 productos. En tu teléfono nuevo todo va bien, así que nadie lo había notado. Muchos de tus usuarios no tienen ese teléfono.",
      },
      {
        type: "term",
        term: "Jank",
        definition: "los saltos o tirones que ves cuando un frame tarda más de lo que permite la pantalla: unos 16 ms a 60 Hz, u 8 ms a 120 Hz.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un libro de dibujos animados que pasas con el pulgar. Si una página está pegada y tarda en pasar, la animación se corta. Cada frame es una página: Flutter tiene que preparar cada una a tiempo, decenas de veces por segundo.",
      },
      { type: "h2", text: "Primero medir" },
      {
        type: "code",
        lang: "bash",
        code: `flutter run --profile   # en un teléfono real, nunca en el emulador
# Luego abre DevTools (el enlace que imprime la terminal) → pestaña Performance`,
      },
      {
        type: "p",
        text: "El modo debug es mucho más lento a propósito, para darte hot reload y ayudas. Medir ahí te hace optimizar cosas que no son problema. En DevTools, cada frame lento se separa en dos hilos (líneas de trabajo que corren a la vez): si tarda el de interfaz, sobra trabajo en `build` o layout; si tarda el de raster, la pintura es costosa.",
      },
      {
        type: "check",
        question: "Tu app se ve lenta en el emulador en modo debug. ¿Qué haces antes de optimizar?",
        options: [
          "Optimizar todo lo que parezca pesado, por las dudas, empezando por las imágenes, las listas y las animaciones.",
          "Medir en modo profile en un teléfono real con DevTools para ver qué frames son lentos y por qué.",
          "Pasar la app a modo release y no medir, porque en release todo funciona más rápido de por sí.",
        ],
        answer: 1,
        explanation: "Debug y emulador no representan lo que vive el usuario. El modo profile en un teléfono real da números confiables, y DevTools te dice dónde está el problema. Sin medir, optimizas a ciegas.",
      },
      { type: "h2", text: "Reconstruir menos" },
      {
        type: "list",
        items: [
          "Pon `const` en todo widget que no cambia: Flutter reutiliza la misma instancia y se saltea su reconstrucción.",
          "Extrae partes de una pantalla a widgets propios, no a métodos `_buildAlgo()`: un widget se puede redibujar por separado.",
          "Escucha lo mínimo: `select`, `BlocSelector` o un `ValueListenableBuilder` para un solo dato.",
          "En listas largas, `ListView.builder`; si las filas miden lo mismo, `itemExtent` evita medir cada una.",
        ],
      },
      {
        type: "p",
        text: "Las imágenes son otra causa típica. Una foto de 4000 píxeles mostrada en una miniatura de 80 ocupa en memoria como si fuera enorme. Con `Image.network(url, cacheWidth: 160)` Flutter la decodifica al tamaño que necesitas (el doble para pantallas de alta densidad).",
      },
      {
        type: "try",
        prompt: "En DevTools activas el contador de reconstrucciones y ves que, al tocar «me gusta» en una publicación, se reconstruye la pantalla entera del feed. ¿Qué cambiarías?",
        answer: "Sacar el botón de «me gusta» a su propio widget con su estado, o hacer que escuche solo ese dato con `select` o `BlocSelector`. Así, al tocarlo se redibuja el botón y no toda la lista. Después vuelves a medir para confirmar que mejoró.",
      },
      { type: "h2", text: "Trabajo pesado: a otro isolate" },
      {
        type: "term",
        term: "Isolate",
        definition: "un hilo de ejecución de Dart con su propia memoria. Tu app corre en el isolate principal; puedes crear otros para trabajar en paralelo sin congelar la pantalla.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`async` no es paralelismo. Una función `async` con un bucle que procesa 5.000 productos sigue corriendo en el isolate principal y congela la interfaz mientras tanto. `async` sirve para esperar (red, disco); para calcular mucho, hace falta otro isolate.",
      },
      {
        type: "code",
        lang: "dart",
        code: `Future<List<Producto>> parsearCatalogo(String jsonGrande) {
  return Isolate.run(() {
    // corre en otro isolate: la pantalla sigue fluida
    final lista = jsonDecode(jsonGrande) as List<dynamic>;
    return [for (final p in lista) Producto.fromJson(p as Map<String, dynamic>)];
  });
}`,
        caption: "Isolate.run ejecuta la función en otro isolate y devuelve el resultado.",
      },
      {
        type: "p",
        text: "Los isolates no comparten memoria: los datos se copian al ir y al volver. Por eso conviene para trabajos que tardan bastante (decodificar un JSON grande, comprimir una imagen), no para cosas de un milisegundo. Lo que le pases debe poder copiarse: textos, números, listas y mapas.",
      },
      {
        type: "check",
        question: "¿En cuál de estos casos conviene `Isolate.run`?",
        options: [
          "Esperar la respuesta de una API lenta, para que la espera no congele la pantalla.",
          "Decodificar y convertir un JSON de varios megas con miles de productos.",
          "Sumar los precios de un carrito de 5 productos cada vez que cambia.",
        ],
        answer: 1,
        explanation: "Esperar la red no usa CPU: con `await` alcanza. Sumar 5 precios es instantáneo y copiar datos a otro isolate costaría más. Procesar un JSON enorme sí ocupa la CPU un buen rato: ahí un isolate evita el congelamiento.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "A veces lo lento o lo imposible no está en Dart: necesitas un SDK de pagos nativo o un sensor que Flutter no expone. La próxima lección es sobre cómo hablar con el código de Android e iOS.",
      },
    ],
    keyTakeaways: [
      "El jank aparece cuando un frame no llega a tiempo (unos 16 ms a 60 Hz).",
      "Mide siempre en modo profile, en un teléfono real, con DevTools.",
      "`const`, widgets extraídos, escuchar lo mínimo e imágenes al tamaño justo reducen el trabajo.",
      "`async` no es paralelismo: el cálculo pesado va a otro isolate con `Isolate.run`.",
    ],
  },
  {
    slug: "flutter-codigo-nativo",
    title: "Hablar con Android e iOS: plugins, canales, Pigeon y FFI",
    summary: "Cuándo usar un plugin, un MethodChannel, Pigeon o FFI para acceder a funciones nativas de Android e iOS, y cómo llamar a una con manejo de errores.",
    skillId: "flutter",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "decidir entre un plugin, un `MethodChannel`, Pigeon o FFI para usar una función nativa, y llamar a una con manejo de errores.",
    blocks: [
      {
        type: "p",
        text: "El banco con el que trabajas te da un SDK para leer tarjetas por NFC, pero solo existe en Kotlin para Android y en Swift para iOS. Flutter no lo trae. Tu app en Dart necesita usarlo. ¿Cómo cruzas de un mundo al otro?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en dos personas que hablan idiomas distintos y se comunican por un intercomunicador. Dart manda un mensaje con un nombre («nivelBateria»), el lado nativo lo recibe, hace el trabajo y responde. Ninguno entiende el idioma del otro, pero los dos conocen el canal y los mensajes.",
      },
      { type: "h2", text: "Primero: ¿ya existe un plugin?" },
      {
        type: "term",
        term: "Plugin",
        definition: "un paquete de pub.dev que ya trae el código nativo de Android e iOS y te ofrece una API en Dart. Por ejemplo, la cámara, la ubicación o el almacenamiento seguro.",
      },
      {
        type: "p",
        text: "Antes de escribir código nativo, busca en pub.dev. Mira que esté mantenido: actualizaciones recientes, soporte para las plataformas que necesitas y su puntaje. Un plugin bien mantenido te ahorra semanas. Si no existe o no sirve, Flutter te da varios puentes.",
      },
      { type: "h2", text: "MethodChannel: mensajes con nombre" },
      {
        type: "code",
        lang: "dart",
        code: `const _canal = MethodChannel('com.ejemplo.app/bateria');

Future<int?> nivelBateria() async {
  try {
    return await _canal.invokeMethod<int>('nivel');
  } on PlatformException catch (e) {
    debugPrint('Falló en la plataforma: \${e.message}');
    return null;
  } on MissingPluginException {
    return null; // esta plataforma no lo implementa (por ejemplo, web)
  }
}`,
      },
      {
        type: "code",
        lang: "kotlin",
        code: `// android/app/src/main/kotlin/.../MainActivity.kt
class MainActivity : FlutterActivity() {
    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        MethodChannel(flutterEngine.dartExecutor.binaryMessenger, "com.ejemplo.app/bateria")
            .setMethodCallHandler { call, result ->
                if (call.method == "nivel") {
                    val bm = getSystemService(BATTERY_SERVICE) as BatteryManager
                    result.success(bm.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY))
                } else result.notImplemented()
            }
    }
}`,
        caption: "El nombre del canal y del método deben coincidir exactamente en los dos lados.",
      },
      {
        type: "list",
        items: [
          "Las llamadas son asíncronas: en Dart siempre devuelven un `Future`.",
          "Se envían tipos simples: números, textos, listas, mapas y bytes.",
          "El lado nativo debe llamar a `result` exactamente una vez; si lo olvida, el `Future` de Dart espera para siempre.",
          "`EventChannel` es la versión para un flujo de datos, como un sensor: llega a Dart como `Stream`.",
        ],
      },
      {
        type: "check",
        question: "En iOS escribiste el canal como `com.ejemplo.app/Bateria` (con mayúscula). Llamas a `nivelBateria()` en un iPhone. ¿Qué pasa?",
        options: [
          "Funciona: los nombres de los canales no distinguen mayúsculas de minúsculas en ninguna plataforma.",
          "Dart recibe un `MissingPluginException`, porque nadie escucha en ese canal con ese nombre exacto.",
          "La app no compila en iOS, porque Xcode detecta que el canal no coincide con el de Dart.",
        ],
        answer: 1,
        explanation: "Los nombres se comparan exactos, como un texto cualquiera. Para el lado de Dart no hay nadie escuchando y llega `MissingPluginException`. Este tipo de error de tipeo es justamente lo que resuelve Pigeon.",
      },
      { type: "h2", text: "Pigeon y FFI" },
      {
        type: "p",
        text: "Escribir nombres como texto y convertir mapas a mano en tres lenguajes es frágil. **Pigeon** genera el código de Dart, Kotlin y Swift a partir de una definición en Dart con clases y métodos tipados. Si cambias un método, los tres lados se regeneran juntos. Es la opción recomendada para integraciones no triviales.",
      },
      {
        type: "term",
        term: "FFI",
        definition: "Foreign Function Interface: la forma de llamar desde Dart a funciones de una biblioteca escrita en C (o en otro lenguaje que exponga una interfaz de C), sin mensajes de por medio.",
      },
      {
        type: "compare",
        caption: "Qué puente elegir",
        columns: ["Cómo funciona", "Úsalo para"],
        rows: [
          { label: "Plugin de pub.dev", values: ["Alguien ya hizo el puente", "Cámara, ubicación, notificaciones, almacenamiento seguro"] },
          { label: "MethodChannel", values: ["Mensajes con nombre, asíncronos", "Una o dos llamadas simples a una API del sistema"] },
          { label: "Pigeon", values: ["Genera canales con tipos en los tres lenguajes", "Integrar un SDK nativo con varias funciones"] },
          { label: "FFI", values: ["Llamada directa y síncrona a C", "Bibliotecas de cálculo, criptografía o códecs"] },
        ],
      },
      {
        type: "try",
        prompt: "Para el SDK de NFC del banco, con diez métodos y varias clases de datos (tarjeta, resultado, error), ¿qué puente usarías y por qué?",
        answer: "Pigeon. Con diez métodos y clases de datos, un `MethodChannel` a mano obliga a escribir y mantener nombres y conversiones en Dart, Kotlin y Swift, y cualquier error de tipeo aparece recién al ejecutar. Pigeon genera los tres lados con tipos desde una sola definición.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los handlers nativos corren en el hilo principal de la plataforma. Si el trabajo es lento, como leer una tarjeta o procesar un archivo, muévelo a un hilo de fondo en Kotlin o Swift y llama a `result` al terminar. Si no, congelas la app igual que con un bucle pesado en Dart.",
      },
      {
        type: "check",
        question: "Tu app necesita guardar el token de sesión cifrado en el Keychain de iOS y el Keystore de Android. ¿Qué haces primero?",
        options: [
          "Escribir un `MethodChannel` propio con código en Kotlin y Swift, para controlar exactamente cómo se cifra.",
          "Buscar un plugin mantenido en pub.dev, como `flutter_secure_storage`, que ya resuelve eso en ambas plataformas.",
          "Llamar al Keychain y al Keystore con FFI, que es la forma directa de usar APIs del sistema.",
        ],
        answer: 1,
        explanation: "Es una necesidad común y ya existe un plugin probado por miles de apps. Escribir tu propio canal cuesta tiempo y agrega errores posibles en tres lenguajes. FFI es para bibliotecas en C, no para APIs del sistema como el Keychain.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cuanto más crece la app, más fácil es romper algo sin darte cuenta. Antes de publicar, necesitas una red de seguridad que revise todo en cada cambio: los tests.",
      },
    ],
    keyTakeaways: [
      "Antes de escribir código nativo, busca un plugin mantenido en pub.dev.",
      "`MethodChannel` manda mensajes con nombre; el nativo responde con `result` una sola vez.",
      "Pigeon genera canales con tipos en Dart, Kotlin y Swift; FFI llama a C de forma directa.",
      "Atrapa `PlatformException` y `MissingPluginException`, y no bloquees el hilo principal nativo.",
    ],
  },
  {
    slug: "flutter-testing",
    title: "Tests unitarios, de widgets e integración",
    summary: "Prueba una app Flutter con tests unitarios, de widgets con WidgetTester y fakes, golden tests e integration_test, y qué correr en cada cambio en CI.",
    skillId: "flutter",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir un test unitario y uno de widgets con `WidgetTester`, y decidir qué flujos merecen un test de integración en CI.",
    blocks: [
      {
        type: "p",
        text: "Un compañero cambió el redondeo del descuento y, sin querer, el carrito empezó a cobrar un peso de más. Nadie lo notó hasta que llegaron reclamos. Un test de tres líneas lo habría detectado antes de publicar, en el mismo momento en que hizo el cambio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los controles de una fábrica de autos. Revisan cada pieza por separado (muchos, rápidos), después cada parte armada, como el tablero (bastantes), y al final manejan el auto completo en una pista (pocos, lentos). En Flutter son los tests unitarios, de widgets y de integración.",
      },
      { type: "h2", text: "Tests unitarios: la lógica sola" },
      {
        type: "code",
        lang: "dart",
        code: `import 'package:flutter_test/flutter_test.dart';

void main() {
  test('aplica el cupón redondeando hacia abajo', () {
    const carrito = CarritoEstado(items: {'a': (precio: 999, cantidad: 1)}, cupon: 10);
    expect(carrito.total, 900); // 999 - 99
  });

  test('un carrito vacío vale 0', () {
    expect(const CarritoEstado().total, 0);
  });
}`,
        caption: "Archivos en test/, terminados en _test.dart. Se corren con flutter test.",
      },
      {
        type: "p",
        text: "Nombra cada test por el comportamiento que espera, no por cómo está hecho: dentro de un año, «aplica el cupón redondeando hacia abajo» explica la regla mejor que cualquier comentario. Y prueba los bordes: carrito vacío, cupón del 100%, cantidades enormes.",
      },
      {
        type: "term",
        term: "Fake y mock",
        definition: "piezas falsas que reemplazan a las reales en un test. Un fake es una implementación simple escrita a mano; un mock se configura en el test, por ejemplo con el paquete `mocktail`.",
      },
      { type: "h2", text: "Tests de widgets: la pantalla sin teléfono" },
      {
        type: "code",
        lang: "dart",
        code: `testWidgets('muestra un error si el correo no tiene @', (tester) async {
  await tester.pumpWidget(const MaterialApp(home: Scaffold(body: RegistroForm())));

  await tester.enterText(find.widgetWithText(TextFormField, 'Correo'), 'ana');
  await tester.tap(find.text('Crear cuenta'));
  await tester.pump(); // procesa el frame después del toque

  expect(find.text('Escribe un correo válido'), findsOneWidget);
});`,
      },
      {
        type: "list",
        items: [
          "`pumpWidget` dibuja el widget en un entorno de prueba, sin emulador, en milisegundos.",
          "`find` busca widgets por texto, tipo o key; `tap` y `enterText` simulan al usuario.",
          "`pump()` avanza un frame; `pumpAndSettle()` repite hasta que terminen las animaciones.",
          "Envuelve el widget con lo que necesite: `MaterialApp`, providers con fakes, un router de prueba.",
        ],
      },
      {
        type: "check",
        question: "Tu test usa `pumpAndSettle()` en una pantalla que muestra un `CircularProgressIndicator` mientras carga, y el test nunca termina. ¿Por qué?",
        options: [
          "Porque `pumpAndSettle` no funciona con `MaterialApp` y hay que envolver la pantalla en un widget más simple.",
          "Porque el indicador anima sin fin: siempre hay un frame pendiente y `pumpAndSettle` espera hasta que vence su límite.",
          "Porque el test hace una petición real a la API, y en el entorno de tests la red nunca responde ni da error por tiempo.",
        ],
        answer: 1,
        explanation: "`pumpAndSettle` espera a que no queden animaciones. Un indicador de carga gira sin fin, así que nunca «se asienta». En esos casos usa `pump(const Duration(...))` para avanzar un tiempo concreto.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Los tests de widgets no salen a internet: cualquier petición HTTP real falla. Eso es una ventaja: te obliga a inyectar un repositorio falso, y los tests quedan rápidos y siempre con el mismo resultado. Para blocs, el paquete `bloc_test` declara eventos y estados esperados en pocas líneas.",
      },
      { type: "h2", text: "Golden e integración" },
      {
        type: "compare",
        caption: "Tipos de test y cuántos tener",
        columns: ["Qué prueba", "Cuántos"],
        rows: [
          { label: "Unitario", values: ["Una función o clase de lógica", "Muchos: son instantáneos"] },
          { label: "De widgets", values: ["Una pantalla o componente, con fakes", "Bastantes"] },
          { label: "Golden", values: ["Que un widget se vea igual que una imagen guardada", "Para componentes visuales clave"] },
          { label: "Integración", values: ["La app completa en un dispositivo real o emulador", "Pocos: login, compra, alta"] },
        ],
      },
      {
        type: "p",
        text: "Los tests de integración usan el paquete `integration_test` con la misma API de `WidgetTester`, pero corren la app entera. Son lentos y más frágiles: apúntalos a un servidor de pruebas, nunca a producción, y espera a que aparezca un widget en vez de usar esperas fijas.",
      },
      {
        type: "try",
        prompt: "Para una app de delivery, elige qué probarías con cada tipo de test: el cálculo del costo de envío, la tarjeta de un restaurante, el flujo completo de hacer un pedido.",
        answer: "El costo de envío: unitario, con varios casos (distancia cero, mínimo, recargo nocturno). La tarjeta del restaurante: de widgets (que muestre nombre y precio) y quizás un golden. El flujo de pedido: un test de integración, porque es crítico y recorre varias pantallas.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# En cada pull request (CI)
flutter analyze
dart format --output=none --set-exit-if-changed .
flutter test --coverage`,
        caption: "Análisis, formato y tests: si algo falla, el cambio no entra.",
      },
      {
        type: "check",
        question: "Generas los golden tests en tu Mac y en el CI (que corre en Linux) fallan aunque nada cambió. ¿Cuál es la causa más probable?",
        options: [
          "Los golden tests no se pueden correr en CI, porque necesitan una pantalla física para dibujar.",
          "Las fuentes se dibujan distinto en cada sistema: hay que generar y comparar los goldens en el mismo sistema.",
          "Falta `pumpAndSettle` en el CI, que corre más rápido y compara antes de que termine de dibujar.",
        ],
        answer: 1,
        explanation: "El renderizado de texto varía entre sistemas operativos, y unos píxeles de diferencia hacen fallar la comparación. La práctica común es generar y verificar los goldens en el mismo entorno, normalmente el de CI.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con tests que te cuidan la espalda, falta el último paso: publicar. Y publicar bien implica separar entornos, no dejar secretos en la app, proteger los datos del usuario y vigilar los errores en vivo.",
      },
    ],
    keyTakeaways: [
      "Muchos tests unitarios, bastantes de widgets y pocos de integración.",
      "Los tests de widgets corren sin emulador; usa fakes en lugar de la red real.",
      "`pump` avanza un frame; no uses `pumpAndSettle` con animaciones infinitas.",
      "En cada cambio, CI corre `flutter analyze`, el formato y `flutter test`.",
    ],
  },
  {
    slug: "flutter-release-y-seguridad",
    title: "Seguridad y publicación",
    summary: "Publica una app Flutter segura: entornos con dart-define, ningún secreto en el binario, tokens en almacenamiento seguro, firma, ofuscación y monitoreo.",
    skillId: "flutter",
    level: "avanzado",
    minutes: 10,
    module: "En producción",
    objective: "preparar un build de release seguro: entornos con `--dart-define`, sin secretos en la app, tokens en almacenamiento seguro, firma, ofuscación, monitoreo y publicación escalonada.",
    blocks: [
      {
        type: "p",
        text: "Una app de pagos guardaba la clave de su proveedor dentro del código y el token del usuario en `SharedPreferences`. Alguien descargó la app, la desarmó con una herramienta gratuita y encontró la clave en minutos. Publicar no es solo `flutter build`: hay que asumir que **todo lo que viaja dentro de la app puede ser leído**.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Tu app es como un folleto que repartes en la calle: cualquiera puede leerlo de punta a punta. No escribirías en un folleto la combinación de la caja fuerte. Los secretos se quedan en tu servidor, que es la oficina con llave.",
      },
      { type: "h2", text: "Entornos sin tocar el código" },
      {
        type: "code",
        lang: "bash",
        code: `# Desarrollo contra el servidor de pruebas
flutter run --flavor staging --dart-define-from-file=config/staging.json

# Release de Android, ofuscado y con símbolos aparte
flutter build appbundle --release --flavor prod \\
  --dart-define-from-file=config/prod.json \\
  --obfuscate --split-debug-info=build/simbolos`,
      },
      {
        type: "p",
        text: "En el código lees esos valores con `const apiUrl = String.fromEnvironment('API_URL');`. Son constantes de compilación: cada build lleva la configuración de su entorno. Los flavors, además, permiten tener la app de pruebas y la de producción instaladas a la vez con nombres distintos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`--dart-define` no oculta nada: los valores quedan dentro del binario. Sirve para la URL de la API, no para claves privadas, secretos de pagos ni credenciales. Si una llamada necesita un secreto, la hace tu backend.",
      },
      {
        type: "check",
        question: "Tu app usa una API de mapas que cobra por uso. ¿Dónde pones la clave?",
        options: [
          "En `--dart-define`, que la cifra dentro del binario de la app y así nadie puede extraerla aunque descompile el paquete.",
          "Si la API la exige en el cliente, en la app pero restringida a tu app y con límite de uso; las claves con poder real, solo en tu servidor.",
          "En un archivo `.env` dentro de `assets/`, que se empaqueta aparte del código y el sistema no deja leer a otras apps.",
        ],
        answer: 1,
        explanation: "Todo lo que va en la app se puede extraer, incluidos `--dart-define` y los assets. Algunas claves de cliente (como las de mapas) están pensadas para eso: se limitan a tu app y a un uso máximo en la consola del proveedor. Las que dan acceso real se quedan en el backend.",
      },
      { type: "h2", text: "Datos del usuario en el teléfono" },
      {
        type: "term",
        term: "Almacenamiento seguro",
        definition: "un lugar del sistema donde guardar datos cifrados: el Keychain en iOS y el Keystore en Android. Se usa desde Flutter con el paquete `flutter_secure_storage`.",
      },
      {
        type: "code",
        lang: "dart",
        code: `const _seguro = FlutterSecureStorage();

Future<void> guardarSesion(String token) =>
    _seguro.write(key: 'token', value: token); // cifrado por el sistema

Future<void> cerrarSesion() => _seguro.deleteAll();`,
        caption: "SharedPreferences guarda en texto plano: sirve para preferencias, no para tokens.",
      },
      {
        type: "list",
        items: [
          "Solo HTTPS. Android e iOS bloquean el tráfico sin cifrar por defecto: no lo desactives.",
          "En apps de alto riesgo (banca, salud), el certificate pinning acepta solo el certificado de tu servidor; planifica cómo rotarlo.",
          "Valida todo en el servidor: una app modificada puede saltarse cualquier control local.",
          "Pide solo los permisos que usas y explica para qué, como exige iOS en cada permiso.",
        ],
      },
      { type: "h2", text: "Firmar, ofuscar y publicar" },
      {
        type: "term",
        term: "Firma",
        definition: "un sello digital que prueba que la app la publicaste tú. Las tiendas rechazan actualizaciones firmadas con otra clave.",
      },
      {
        type: "p",
        text: "En Android generas una clave de subida, la guardas fuera del repositorio y activas Play App Signing para que Google custodie la clave final. En iOS, los certificados y perfiles se manejan con la firma automática de Xcode o con herramientas como fastlane en CI. Sube el número tras el `+` en `version: 1.4.0+42` en cada publicación.",
      },
      {
        type: "p",
        text: "`--obfuscate` renombra los símbolos de Dart y dificulta, pero no impide, entender la app desarmada. Los archivos de `--split-debug-info` sirven para traducir los errores a nombres legibles: guárdalos por versión y súbelos a tu herramienta de reportes, como Crashlytics o Sentry.",
      },
      {
        type: "compare",
        caption: "Errores comunes antes de publicar y cómo evitarlos",
        columns: ["Qué pasa", "Cómo evitarlo"],
        rows: [
          { label: "Solo probaste en debug", values: ["En release algo falla que en debug andaba", "Probar el build de release en un teléfono real"] },
          { label: "Perdiste la clave de firma", values: ["No puedes actualizar la app", "Play App Signing y una copia segura de la clave de subida"] },
          { label: "No guardaste los símbolos", values: ["Los crashes ofuscados son ilegibles", "Subir los símbolos en cada release"] },
          { label: "Lanzaste al 100% de golpe", values: ["Un error llega a todos a la vez", "Publicación escalonada y vigilar los crashes"] },
        ],
      },
      {
        type: "try",
        prompt: "Antes de publicar, ¿cómo te enteras de los errores que les pasan a los usuarios en sus teléfonos? Piensa qué tendría que capturar la app y adónde mandarlo.",
        answer: "Capturar los errores globales: `FlutterError.onError` para los del framework y `PlatformDispatcher.instance.onError` para los asíncronos no atrapados. Mandarlos a Crashlytics o Sentry con la versión y el entorno. Y publicar de forma escalonada (staged rollout en Play, phased release en App Store), mirando la tasa de crashes antes de llegar a todos.",
      },
      {
        type: "check",
        question: "Publicas la versión 2.0 al 10% de los usuarios y la tasa de crashes se triplica. ¿Qué haces?",
        options: [
          "Pasarla al 100% para tener más datos y entender mejor qué está causando los crashes.",
          "Detener el lanzamiento, revisar los reportes (con los símbolos para leerlos) y publicar una corrección.",
          "Esperar a que los usuarios lo reporten por mail, para saber qué pasos hacen fallar la app.",
        ],
        answer: 1,
        explanation: "Para eso existe el lanzamiento escalonado: el problema afecta a pocos y puedes frenarlo. Con los símbolos guardados, los reportes muestran dónde falló el código y puedes corregirlo antes de llegar a todos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: sabes construir, organizar, probar y publicar una app Flutter como en un equipo real. Practica con los ejercicios de la habilidad y, si quieres profundizar en el lenguaje, la ruta de Dart cubre isolates, patrones y rendimiento en detalle.",
      },
    ],
    keyTakeaways: [
      "Todo lo que va dentro de la app se puede extraer: los secretos viven en el servidor.",
      "Separa entornos con flavors y `--dart-define`; tokens en `flutter_secure_storage`, nunca en `SharedPreferences`.",
      "Firma con claves protegidas, ofusca y guarda los símbolos para leer los crashes.",
      "Prueba el build de release y publica de forma escalonada vigilando los errores.",
    ],
  },
];

export default lessons;
