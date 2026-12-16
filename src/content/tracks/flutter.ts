import type { Track } from "../types";

const track: Track = {
  slug: "flutter",
  title: "Flutter de cero a producción",
  description:
    "Crea apps multiplataforma con Flutter 3 y Dart 3: widgets, layout, navegación con go_router, gestión de estado, red, animaciones, testing y publicación segura.",
  kind: "tecnologia",
  icon: "🦋",
  skillIds: ["flutter"],
  lessons: [
    // ───────────────────────── Fundamentos ─────────────────────────
    {
      slug: "flutter-widgets-stateless-y-stateful",
      title: "Widgets en Flutter: el modelo mental, StatelessWidget y StatefulWidget",
      summary:
        "Entiende cómo piensa Flutter: árbol de widgets, elements y render objects, StatelessWidget, StatefulWidget, su ciclo de vida y las keys.",
      skillId: "flutter",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Flutter es un toolkit de UI de Google que compila una sola base de código en Dart a Android, iOS, web, Windows, macOS y Linux. A diferencia de otros frameworks, no usa los componentes nativos de cada plataforma: dibuja cada píxel con su propio motor (Impeller, el renderizador por defecto en iOS y Android). Eso le da un rendimiento predecible y una UI idéntica en todas partes.",
        },
        { type: "h2", text: "Todo es un widget" },
        {
          type: "p",
          text: "Un **widget** es una descripción inmutable de una parte de la interfaz: un texto, un padding, una fila, una pantalla entera. La UI es una función del estado: cuando el estado cambia, Flutter vuelve a llamar a `build` y obtiene un nuevo árbol de widgets. Crear widgets es barato, porque son objetos ligeros de configuración.",
        },
        {
          type: "p",
          text: "Detrás hay otros dos árboles. Los **Elements** son las instancias vivas que mantienen la posición en el árbol y el estado; los **RenderObjects** hacen el layout y la pintura. Al reconstruir, Flutter compara el widget nuevo con el anterior en la misma posición: si tienen el mismo tipo y la misma key, reutiliza el Element y solo actualiza su configuración. Por eso reconstruir es rápido.",
        },
        {
          type: "code",
          lang: "bash",
          code: `flutter create --org com.ejemplo mi_app
cd mi_app
flutter run          # r = hot reload, R = hot restart
flutter doctor -v    # diagnostica SDKs, emuladores y licencias`,
          caption: "Hot reload inyecta el código nuevo conservando el estado; hot restart reinicia la app.",
        },
        { type: "h2", text: "StatelessWidget" },
        {
          type: "p",
          text: "Un `StatelessWidget` depende solo de su configuración (los parámetros del constructor) y de lo que herede del contexto, como el tema. No guarda datos que cambien con el tiempo. La mayoría de tus widgets deberían ser así.",
        },
        {
          type: "code",
          lang: "dart",
          code: `class TarjetaProducto extends StatelessWidget {
  const TarjetaProducto({super.key, required this.nombre, required this.precio});

  final String nombre;
  final double precio;

  @override
  Widget build(BuildContext context) {
    final tema = Theme.of(context);
    return Card(
      child: ListTile(
        title: Text(nombre, style: tema.textTheme.titleMedium),
        trailing: Text('\\$\${precio.toStringAsFixed(2)}'),
      ),
    );
  }
}`,
          caption: "Campos `final` y constructor `const`: el widget es inmutable.",
        },
        { type: "h2", text: "StatefulWidget y su ciclo de vida" },
        {
          type: "p",
          text: "Un `StatefulWidget` se divide en dos clases: el widget, inmutable, y su `State`, que vive en el Element y persiste entre reconstrucciones. Para cambiar la UI llamas a `setState`, que marca el widget como sucio y programa un nuevo `build` en el siguiente frame.",
        },
        {
          type: "code",
          lang: "dart",
          code: `class Contador extends StatefulWidget {
  const Contador({super.key, this.inicial = 0});
  final int inicial;

  @override
  State<Contador> createState() => _ContadorState();
}

class _ContadorState extends State<Contador> {
  late int _valor;

  @override
  void initState() {
    super.initState();
    _valor = widget.inicial;          // se ejecuta una vez
  }

  @override
  void didUpdateWidget(covariant Contador oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.inicial != widget.inicial) _valor = widget.inicial;
  }

  @override
  void dispose() {
    // libera controllers, suscripciones y timers aquí
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return FilledButton(
      onPressed: () => setState(() => _valor++),
      child: Text('Pulsado $_valor veces'),
    );
  }
}`,
        },
        {
          type: "list",
          items: [
            "`initState`: inicializa controllers y suscripciones. No uses `context` para heredar datos aquí; para eso está `didChangeDependencies`.",
            "`didUpdateWidget`: el padre te pasó una configuración nueva; compárala con la anterior.",
            "`build`: debe ser **puro y rápido**; puede llamarse muchas veces por segundo.",
            "`dispose`: libera todo lo que creaste. Olvidarlo produce fugas de memoria y errores de `setState() called after dispose()`.",
            "Tras un `await`, comprueba `if (!mounted) return;` antes de usar `context` o llamar a `setState`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca hagas trabajo costoso ni efectos secundarios en `build`: ni peticiones HTTP, ni crear controllers, ni lanzar timers. Como `build` se ejecuta en cada reconstrucción, ese trabajo se repetiría decenas de veces.",
        },
        { type: "h2", text: "Keys: identidad en listas" },
        {
          type: "p",
          text: "Cuando reordenas o eliminas elementos de una lista de widgets con estado, Flutter empareja por tipo y posición. Sin keys, el estado de un elemento puede quedar asociado al elemento equivocado. Dale a cada uno una `ValueKey(item.id)` para que Flutter los identifique por su dato. `GlobalKey` es más potente (acceso al estado desde fuera, mover un widget de lugar) pero también más costosa: úsala con moderación.",
        },
      ],
      keyTakeaways: [
        "Los widgets son descripciones inmutables; los Elements guardan el estado y los RenderObjects pintan.",
        "Prefiere `StatelessWidget`; usa `StatefulWidget` solo para estado local que cambia.",
        "`initState` y `dispose` gestionan recursos; `build` debe ser puro y rápido.",
        "Usa `ValueKey` en listas de widgets con estado que se reordenan o eliminan.",
      ],
    },
    {
      slug: "flutter-layout-y-restricciones",
      title: "Layout en Flutter: las restricciones bajan, los tamaños suben",
      summary:
        "Domina el algoritmo de layout de Flutter: BoxConstraints, Row, Column, Expanded, Stack y cómo resolver los errores de overflow.",
      skillId: "flutter",
      level: "principiante",
      minutes: 20,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Casi todos los problemas de layout en Flutter se explican con una frase de la documentación oficial: **las restricciones bajan, los tamaños suben y el padre decide la posición**. Si interiorizas este algoritmo, dejarás de pelear con errores de overflow y con widgets que ignoran el tamaño que les pides.",
        },
        { type: "h2", text: "El algoritmo en tres pasos" },
        {
          type: "list",
          ordered: true,
          items: [
            "El padre le pasa a cada hijo unas `BoxConstraints`: ancho mínimo y máximo, alto mínimo y máximo.",
            "El hijo elige su tamaño **dentro** de esas restricciones y se lo comunica al padre.",
            "El padre posiciona al hijo. Un widget no conoce su posición en pantalla al decidir su tamaño.",
          ],
        },
        {
          type: "p",
          text: "Unas restricciones son **tight** (estrictas) cuando el mínimo y el máximo coinciden: el hijo no tiene opción. Son **loose** (holgadas) cuando el mínimo es cero. Y son **unbounded** cuando el máximo es infinito, como el eje principal dentro de una `Column` o de una lista con scroll.",
        },
        {
          type: "code",
          lang: "dart",
          code: `// La pantalla da restricciones tight: exactamente el tamaño del dispositivo.
// Este Container NO mide 100x100: ocupa toda la pantalla.
Container(width: 100, height: 100, color: Colors.red);

// Center afloja las restricciones (mínimo 0), así que ahora sí mide 100x100.
Center(child: Container(width: 100, height: 100, color: Colors.red));

// ConstrainedBox solo puede apretar dentro de lo que recibe.
ConstrainedBox(
  constraints: const BoxConstraints(minWidth: 70, maxWidth: 150),
  child: Container(width: 1000, height: 50, color: Colors.blue), // mide 150 de ancho
);`,
          caption: "Un hijo pide un tamaño, pero las restricciones del padre tienen la última palabra.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Matemáticamente, un widget como `SizedBox` o `ConstrainedBox` combina sus restricciones con las del padre usando `enforce`: cada límite propio se acota (clamp) al rango que permite el padre. Por eso un `SizedBox(width: 1000)` dentro de un padre de 400 de ancho máximo mide 400.",
        },
        { type: "h2", text: "Row, Column y Flex" },
        {
          type: "p",
          text: "`Row` y `Column` reparten espacio en un eje principal. Primero miden a los hijos sin flex con restricciones unbounded en ese eje; después reparten el espacio sobrante entre los hijos `Expanded` o `Flexible` según su `flex`. `mainAxisAlignment` y `crossAxisAlignment` controlan la alineación, y `spacing` (desde Flutter 3.27) añade separación uniforme sin `SizedBox` intermedios.",
        },
        {
          type: "code",
          lang: "dart",
          code: `Row(
  spacing: 12,
  children: [
    const CircleAvatar(radius: 24, child: Icon(Icons.person)),
    Expanded(                         // ocupa el espacio restante
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(usuario.nombre, style: Theme.of(context).textTheme.titleMedium),
          Text(
            usuario.biografia,
            maxLines: 2,
            overflow: TextOverflow.ellipsis,   // nunca desborda
          ),
        ],
      ),
    ),
    IconButton(onPressed: onSeguir, icon: const Icon(Icons.person_add)),
  ],
)`,
        },
        { type: "h2", text: "Los errores clásicos y su causa" },
        {
          type: "list",
          items: [
            "**\"A RenderFlex overflowed by N pixels\"**: los hijos de un `Row` miden más que el espacio disponible. Envuelve el texto largo en `Expanded` o `Flexible`, o usa `maxLines` y `overflow`.",
            "**\"Vertical viewport was given unbounded height\"**: un `ListView` dentro de una `Column` recibe altura infinita. Envuélvelo en `Expanded` o dale una altura fija.",
            "**\"BoxConstraints forces an infinite width\"**: pediste `double.infinity` en un eje unbounded, por ejemplo un botón con ancho infinito dentro de un `Row`.",
            "Un `Container` que no respeta su tamaño: casi siempre su padre le impone restricciones tight. Mételo en un `Center` o `Align`.",
          ],
        },
        { type: "h2", text: "Stack, scroll y layouts adaptativos" },
        {
          type: "p",
          text: "`Stack` superpone hijos; con `Positioned` los anclas a sus bordes. Para contenido largo usa `ListView.builder`, que construye solo los elementos visibles, o `CustomScrollView` con slivers cuando combinas encabezados colapsables, rejillas y listas en un mismo scroll. `SingleChildScrollView` está bien para formularios cortos, pero construye todo su contenido de una vez.",
        },
        {
          type: "code",
          lang: "dart",
          code: `LayoutBuilder(
  builder: (context, constraints) {
    if (constraints.maxWidth >= 840) {
      return Row(children: [const MenuLateral(), Expanded(child: contenido)]);
    }
    return contenido;   // móvil: una sola columna
  },
)`,
          caption: "`LayoutBuilder` expone las restricciones del padre para decidir el diseño.",
        },
        {
          type: "p",
          text: "Para diseños adaptativos, decide según el espacio disponible (`LayoutBuilder`) o el tamaño de la ventana (`MediaQuery.sizeOf(context)`), no según si el dispositivo es un teléfono o una tablet: en escritorio y en pantallas plegables el tamaño de la ventana cambia en cualquier momento. Usa `MediaQuery.sizeOf` en lugar de `MediaQuery.of` para que tu widget solo se reconstruya cuando cambie el tamaño, y no ante cualquier otro cambio de la consulta como el teclado o el brillo.",
        },
      ],
      keyTakeaways: [
        "Las restricciones bajan, los tamaños suben y el padre posiciona.",
        "Las restricciones pueden ser tight, loose o unbounded; un hijo nunca puede salirse de ellas.",
        "Usa `Expanded`/`Flexible` en `Row` y `Column` para repartir espacio y evitar overflows.",
        "`LayoutBuilder` y `MediaQuery.sizeOf` permiten layouts adaptativos según el espacio real.",
      ],
    },
    {
      slug: "flutter-temas-y-material-3",
      title: "Temas, Material 3 y diseño consistente",
      summary:
        "Configura ThemeData con Material 3, ColorScheme desde una semilla, modo oscuro, tipografía y extensiones de tema para una UI consistente.",
      skillId: "flutter",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Un tema bien definido es la diferencia entre una app que se ve profesional y una con colores y tamaños sueltos por todas partes. Flutter centraliza el diseño en `ThemeData`, y desde Flutter 3.16 **Material 3** es el sistema por defecto.",
        },
        { type: "h2", text: "ThemeData y ColorScheme" },
        {
          type: "p",
          text: "El `ColorScheme` define los roles de color (`primary`, `onPrimary`, `surface`, `error`, etc.). Con `ColorScheme.fromSeed` generas una paleta completa y accesible a partir de un solo color de marca. Los widgets de Material leen esos roles automáticamente, así que no necesitas pintar cada botón a mano.",
        },
        {
          type: "code",
          lang: "dart",
          code: `class MiApp extends StatelessWidget {
  const MiApp({super.key});

  @override
  Widget build(BuildContext context) {
    const semilla = Color(0xFF2E7D32);
    return MaterialApp.router(
      title: 'Huerta',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: semilla),
        textTheme: Typography.material2021().black,
        inputDecorationTheme: const InputDecorationTheme(border: OutlineInputBorder()),
      ),
      darkTheme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: semilla, brightness: Brightness.dark),
      ),
      themeMode: ThemeMode.system,
      routerConfig: router,
    );
  }
}`,
          caption: "Un tema claro y uno oscuro generados desde la misma semilla; el sistema elige.",
        },
        {
          type: "p",
          text: "Prueba siempre ambos modos: un texto que se lee perfecto en claro puede desaparecer en oscuro si escribiste un color a mano.",
        },
        {
          type: "p",
          text: "Define el tema una sola vez, en un archivo propio como `lib/tema/tema_app.dart`, con funciones que construyan el tema claro y el oscuro. `themeMode: ThemeMode.system` respeta la preferencia del sistema; si ofreces un selector en ajustes, guarda la elección del usuario y pásala a `themeMode`. Para cambiar el tema de solo una parte de la pantalla, envuelve ese subárbol en un widget `Theme` con `Theme.of(context).copyWith(...)`.",
        },
        { type: "h2", text: "Leer el tema, no repetir valores" },
        {
          type: "code",
          lang: "dart",
          code: `final colores = Theme.of(context).colorScheme;
final textos = Theme.of(context).textTheme;

Container(
  padding: const EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: colores.primaryContainer,
    borderRadius: BorderRadius.circular(12),
  ),
  child: Text('Cosecha lista', style: textos.titleMedium?.copyWith(color: colores.onPrimaryContainer)),
);`,
        },
        {
          type: "p",
          text: "Usa siempre los pares de color: texto `onPrimaryContainer` sobre fondo `primaryContainer`, `onSurface` sobre `surface`. Así el contraste se mantiene correcto en modo claro y oscuro sin escribir condiciones. Para transparencias, en Flutter moderno usa `color.withValues(alpha: 0.5)`; el antiguo `withOpacity` está deprecado.",
        },
        {
          type: "p",
          text: "En Material 3, las superficies ya no se distinguen por sombras sino por tonos: `surfaceContainerLowest`, `surfaceContainerLow`, `surfaceContainer`, `surfaceContainerHigh` y `surfaceContainerHighest` dan niveles de elevación visual. Las tarjetas, menús y hojas inferiores usan estos roles por defecto, de modo que si cambias la semilla toda la jerarquía se ajusta sola.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si te encuentras escribiendo `Color(0xFF...)` o `fontSize: 17` dentro de una pantalla, detente: ese valor pertenece al tema. Un buscador de texto sobre `Color(0x` en tu proyecto es una auditoría de diseño en un segundo.",
        },
        { type: "h2", text: "Temas por componente y estados" },
        {
          type: "p",
          text: "Cada componente tiene su propio tema: `filledButtonTheme`, `cardTheme`, `appBarTheme`, `navigationBarTheme`. Para estilos que dependen del estado (presionado, deshabilitado, con foco) se usa `WidgetStateProperty`, que reemplazó a `MaterialStateProperty`.",
        },
        {
          type: "code",
          lang: "dart",
          code: `filledButtonTheme: FilledButtonThemeData(
  style: ButtonStyle(
    minimumSize: const WidgetStatePropertyAll(Size(64, 48)),   // objetivo táctil accesible
    backgroundColor: WidgetStateProperty.resolveWith((estados) {
      if (estados.contains(WidgetState.disabled)) return Colors.grey.shade400;
      return null;   // null = usa el valor por defecto del ColorScheme
    }),
  ),
),`,
        },
        { type: "h2", text: "Tokens propios con ThemeExtension" },
        {
          type: "p",
          text: "Cuando tu marca necesita valores que Material no contempla (colores de estado como \"éxito\" o \"advertencia\", espaciados, sombras), crea una `ThemeExtension`. Se registra en `ThemeData.extensions`, se lee con `Theme.of(context).extension<ColoresMarca>()` y soporta interpolación entre tema claro y oscuro gracias a `lerp`.",
        },
        {
          type: "code",
          lang: "dart",
          code: `@immutable
class ColoresMarca extends ThemeExtension<ColoresMarca> {
  const ColoresMarca({required this.exito, required this.advertencia});
  final Color exito;
  final Color advertencia;

  @override
  ColoresMarca copyWith({Color? exito, Color? advertencia}) =>
      ColoresMarca(exito: exito ?? this.exito, advertencia: advertencia ?? this.advertencia);

  @override
  ColoresMarca lerp(ColoresMarca? other, double t) {
    if (other == null) return this;
    return ColoresMarca(
      exito: Color.lerp(exito, other.exito, t)!,
      advertencia: Color.lerp(advertencia, other.advertencia, t)!,
    );
  }
}`,
        },
        { type: "h2", text: "Accesibilidad y adaptación" },
        {
          type: "list",
          items: [
            "Respeta el escalado de texto del sistema: no fijes alturas que corten el texto y prueba con `textScaler` al 200%.",
            "Mantén objetivos táctiles de al menos 48x48 dp.",
            "Usa `Semantics` o la propiedad `semanticLabel` en iconos que transmiten información.",
            "Si tu app debe sentirse nativa en iOS, considera widgets `Cupertino` o constructores `.adaptive` como `Switch.adaptive`.",
          ],
        },
      ],
      keyTakeaways: [
        "Material 3 es el sistema por defecto; genera la paleta con `ColorScheme.fromSeed`.",
        "Lee colores y tipografía del tema y usa los pares `on*` para garantizar contraste.",
        "Configura temas por componente y estilos por estado con `WidgetStateProperty`.",
        "Crea `ThemeExtension` para tokens de marca que Material no incluye.",
      ],
    },

    // ───────────────────────── Intermedio ─────────────────────────
    {
      slug: "flutter-navegacion-go-router",
      title: "Navegación con go_router: rutas, parámetros, redirecciones y deep links",
      summary:
        "Navega en Flutter con go_router: rutas anidadas, parámetros, go vs push, redirecciones por autenticación, ShellRoute y deep links.",
      skillId: "flutter",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Flutter tiene dos APIs de navegación. La imperativa, `Navigator.push` y `Navigator.pop`, maneja una **pila de rutas**: perfecta para flujos simples. La declarativa (Router) describe la pila a partir de una URL y es lo que necesitas para deep links, web y redirecciones. **go_router**, el paquete mantenido por el equipo de Flutter, envuelve la API declarativa con una configuración sencilla.",
        },
        { type: "h2", text: "La pila de Navigator" },
        {
          type: "code",
          lang: "dart",
          code: `// Apilar una pantalla y esperar un resultado
final elegido = await Navigator.of(context).push<String>(
  MaterialPageRoute(builder: (_) => const SelectorColor()),
);

// Desde SelectorColor: cerrar devolviendo un valor
Navigator.of(context).pop('verde');

// Reemplazar la pantalla actual (p.ej. tras el login)
Navigator.of(context).pushReplacement(MaterialPageRoute(builder: (_) => const Inicio()));

// Volver hasta la primera ruta
Navigator.of(context).popUntil((ruta) => ruta.isFirst);`,
        },
        { type: "h2", text: "Configurar go_router" },
        {
          type: "code",
          lang: "dart",
          code: `final router = GoRouter(
  initialLocation: '/',
  routes: [
    GoRoute(
      path: '/',
      builder: (context, state) => const InicioPage(),
      routes: [
        GoRoute(
          path: 'productos/:id',                       // → /productos/42
          builder: (context, state) {
            final id = state.pathParameters['id']!;
            final pestana = state.uri.queryParameters['tab'] ?? 'detalle';
            return ProductoPage(id: id, pestana: pestana);
          },
        ),
      ],
    ),
    GoRoute(path: '/login', builder: (context, state) => const LoginPage()),
  ],
);`,
          caption: "Las rutas hijas se apilan sobre la padre: `/productos/42` deja Inicio debajo.",
        },
        {
          type: "p",
          text: "Las rutas hijas se escriben sin barra inicial y se concatenan con la ruta padre. Cuando un usuario abre `/productos/42` desde un enlace, go_router construye la pila completa `[Inicio, Producto]`, de modo que el botón atrás lleva a Inicio en lugar de cerrar la app. Los parámetros de ruta siempre llegan como `String`: conviértelos y valídalos tú.",
        },
        { type: "h2", text: "go, push y pop" },
        {
          type: "list",
          items: [
            "`context.go('/productos/42')` **reemplaza la pila** por la que describe esa URL: aquí `[Inicio, Producto 42]`. Es lo que pasa con un deep link.",
            "`context.push('/productos/42')` **apila** la ruta encima de la actual y permite recibir un resultado con `await`.",
            "`context.pop()` quita la ruta superior; en la raíz no hay nada que quitar, así que revisa `context.canPop()`.",
            "`context.goNamed('producto', pathParameters: {'id': '42'})` navega por nombre y evita escribir rutas a mano.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Regla práctica: usa `go` para navegar entre secciones de la app (lo que cambiaría la URL en una web) y `push` para pantallas temporales de las que esperas volver, como un selector o un formulario modal.",
        },
        { type: "h2", text: "Redirecciones: proteger rutas" },
        {
          type: "code",
          lang: "dart",
          code: `GoRouter(
  refreshListenable: auth,          // un ChangeNotifier: re-evalúa al iniciar o cerrar sesión
  redirect: (context, state) {
    final logueado = auth.usuario != null;
    final enLogin = state.matchedLocation == '/login';
    if (!logueado && !enLogin) return '/login?desde=\${Uri.encodeComponent(state.uri.toString())}';
    if (logueado && enLogin) return state.uri.queryParameters['desde'] ?? '/';
    return null;                      // null = no redirigir
  },
  routes: [...],
);`,
          caption: "La redirección se evalúa en cada navegación, incluidos los deep links.",
        },
        {
          type: "p",
          text: "Cuida dos detalles. Primero, evita bucles: si redirigir a `/login` vuelve a disparar la redirección, la app se cuelga. Segundo, no confíes en la redirección del cliente como seguridad: es UX. La autorización real la hace tu backend en cada petición.",
        },
        { type: "h2", text: "ShellRoute: navegación con pestañas" },
        {
          type: "p",
          text: "Para una barra de navegación inferior que persiste entre secciones, usa `StatefulShellRoute.indexedStack`. Cada rama mantiene su propia pila y su estado (posición del scroll, formularios a medio llenar) cuando cambias de pestaña, igual que en las apps nativas.",
        },
        {
          type: "code",
          lang: "dart",
          code: `StatefulShellRoute.indexedStack(
  builder: (context, state, shell) => Scaffold(
    body: shell,
    bottomNavigationBar: NavigationBar(
      selectedIndex: shell.currentIndex,
      onDestinationSelected: shell.goBranch,
      destinations: const [
        NavigationDestination(icon: Icon(Icons.home), label: 'Inicio'),
        NavigationDestination(icon: Icon(Icons.person), label: 'Perfil'),
      ],
    ),
  ),
  branches: [
    StatefulShellBranch(routes: [GoRoute(path: '/inicio', builder: (_, __) => const InicioPage())]),
    StatefulShellBranch(routes: [GoRoute(path: '/perfil', builder: (_, __) => const PerfilPage())]),
  ],
)`,
        },
        { type: "h2", text: "Deep links y el botón atrás" },
        {
          type: "list",
          items: [
            "En Android configura App Links con un `intent-filter` y el archivo `assetlinks.json`; en iOS, Universal Links con Associated Domains y `apple-app-site-association`.",
            "Valida siempre los parámetros que llegan por URL: un deep link es entrada externa no confiable.",
            "Para interceptar el gesto atrás (por ejemplo, un formulario sin guardar), usa `PopScope` con `canPop: false`; `WillPopScope` está deprecado por el gesto predictivo de Android.",
            "Para rutas con tipos seguros, `go_router_builder` genera clases de ruta a partir de anotaciones.",
          ],
        },
      ],
      keyTakeaways: [
        "Navigator es una pila: `push`, `pop`, `pushReplacement` y `popUntil` la manipulan.",
        "`go` reemplaza la pila según la URL; `push` apila y permite devolver resultados.",
        "`redirect` con `refreshListenable` protege rutas, pero la seguridad real está en el backend.",
        "`StatefulShellRoute` conserva el estado de cada pestaña; `PopScope` controla el botón atrás.",
      ],
    },
    {
      slug: "flutter-estado-setstate-provider-riverpod",
      title: "Gestión de estado: setState, InheritedWidget, Provider y Riverpod",
      summary:
        "Elige cómo gestionar el estado en Flutter: estado local con setState, compartido con Provider y Riverpod, y cómo evitar reconstrucciones innecesarias.",
      skillId: "flutter",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "\"¿Qué solución de estado uso?\" es la pregunta más repetida en Flutter. La respuesta corta: depende del alcance del estado. Lo importante es distinguir el **estado efímero** (de un solo widget) del **estado de la app** (compartido entre pantallas o que debe sobrevivir a la navegación).",
        },
        { type: "h2", text: "Estado efímero: setState" },
        {
          type: "p",
          text: "La pestaña seleccionada, si un panel está expandido o el progreso de una animación son estados locales. `setState` dentro de un `StatefulWidget` es la herramienta correcta: simple, sin dependencias y fácil de entender. Cuando dos hermanos necesitan el mismo dato, **eleva el estado** al ancestro común y pásalo hacia abajo con callbacks.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Llamar a `setState` en la raíz de una pantalla grande reconstruye todo su subárbol. Extrae el trozo que cambia a su propio widget para que solo ese se reconstruya. Esta es la optimización más rentable en Flutter.",
        },
        { type: "h2", text: "InheritedWidget: la base de todo" },
        {
          type: "p",
          text: "Pasar datos por diez niveles de constructores es insostenible. `InheritedWidget` permite que cualquier descendiente obtenga un dato con `context.dependOnInheritedWidgetOfExactType`, y que se reconstruya cuando el dato cambia. `Theme.of(context)` y `MediaQuery.of(context)` funcionan así. Provider y Riverpod se construyeron sobre esta idea para hacerla ergonómica.",
        },
        { type: "h2", text: "Provider con ChangeNotifier" },
        {
          type: "code",
          lang: "dart",
          code: `class Carrito extends ChangeNotifier {
  final _items = <String, int>{};
  Map<String, int> get items => Map.unmodifiable(_items);
  int get unidades => _items.values.fold(0, (a, b) => a + b);

  void agregar(String id) {
    _items.update(id, (n) => n + 1, ifAbsent: () => 1);
    notifyListeners();
  }
}

// Arriba en el árbol
ChangeNotifierProvider(create: (_) => Carrito(), child: const MiApp());

// En un widget
final unidades = context.select<Carrito, int>((c) => c.unidades);  // se reconstruye solo si cambia
context.read<Carrito>().agregar('manzana');                          // en callbacks: no escucha`,
          caption: "`watch` y `select` escuchan cambios; `read` solo obtiene el objeto, para usar en callbacks.",
        },
        { type: "h2", text: "Riverpod" },
        {
          type: "p",
          text: "Riverpod, del mismo autor que Provider, resuelve sus limitaciones: los providers se declaran como variables globales inmutables (el estado vive en un `ProviderScope`), no dependen del árbol de widgets ni de `BuildContext`, detectan errores en compilación en lugar de lanzar `ProviderNotFoundException`, y manejan asincronía con `AsyncValue`. Riverpod 3 unifica la API alrededor de `Notifier` y `AsyncNotifier`.",
        },
        {
          type: "code",
          lang: "dart",
          code: `final repositorioProvider = Provider<RepositorioTareas>((ref) => RepositorioTareas(ref.watch(dioProvider)));

class TareasNotifier extends AsyncNotifier<List<Tarea>> {
  @override
  Future<List<Tarea>> build() => ref.watch(repositorioProvider).listar();

  Future<void> completar(String id) async {
    final previo = state.value ?? [];
    // Actualización optimista
    state = AsyncData([for (final t in previo) t.id == id ? t.copyWith(hecha: true) : t]);
    try {
      await ref.read(repositorioProvider).completar(id);
    } catch (e, st) {
      state = AsyncError(e, st);      // o restaura "previo" y muestra un aviso
    }
  }
}

final tareasProvider = AsyncNotifierProvider<TareasNotifier, List<Tarea>>(TareasNotifier.new);

class ListaTareas extends ConsumerWidget {
  const ListaTareas({super.key});
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final tareas = ref.watch(tareasProvider);
    return switch (tareas) {
      AsyncData(:final value) => ListView(children: [for (final t in value) TareaTile(t)]),
      AsyncError(:final error) => Center(child: Text('Error: $error')),
      _ => const Center(child: CircularProgressIndicator()),
    };
  }
}`,
          caption: "`switch` con patrones de Dart 3 sobre `AsyncValue`: cargando, error y datos, sin olvidar ningún caso.",
        },
        {
          type: "p",
          text: "Fíjate en `ref.watch` dentro de `build` del notifier: si cambia el repositorio (por ejemplo, otro usuario inicia sesión), Riverpod recalcula la lista automáticamente.",
        },
        { type: "h2", text: "Principios que aplican a cualquier solución" },
        {
          type: "list",
          items: [
            "El estado debe ser **inmutable**: crea objetos nuevos (`copyWith`) en lugar de mutar listas; así la comparación de cambios es fiable.",
            "Separa capas: widgets (presentación), notifiers o blocs (lógica de estado) y repositorios (datos). Los widgets no llaman a HTTP directamente.",
            "Escucha lo mínimo: `select` en Provider o `ref.watch(provider.select(...))` en Riverpod.",
            "En callbacks usa `read`; en `build` usa `watch`. Invertirlos causa reconstrucciones perdidas o excesivas.",
            "No elijas por moda: un equipo que domina Provider produce mejores apps que uno que adopta Riverpod a medias.",
          ],
        },
        {
          type: "p",
          text: "En proyectos grandes con flujos de eventos complejos, el patrón **BLoC** es otra opción muy extendida; lo verás en el módulo avanzado. Todas estas soluciones comparten la misma idea: la UI se deriva del estado, y el estado cambia solo a través de una API explícita.",
        },
      ],
      keyTakeaways: [
        "Usa `setState` para estado efímero y eleva el estado cuando varios widgets lo comparten.",
        "Provider y Riverpod se basan en la idea de `InheritedWidget` para compartir estado.",
        "Riverpod no depende del `BuildContext`, detecta errores en compilación y modela asincronía con `AsyncValue`.",
        "Estado inmutable, capas separadas y escuchar lo mínimo valen para cualquier librería.",
      ],
    },
    {
      slug: "flutter-async-y-red",
      title: "Asincronía y red: Future, Stream, HTTP y JSON",
      summary:
        "Maneja asincronía en Flutter con Future, async/await y Stream, consume APIs REST con http o dio, parsea JSON y gestiona errores y cancelación.",
      skillId: "flutter",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Dart ejecuta tu código en un único hilo con un **event loop**. Las operaciones de E/S (red, disco) no bloquean: devuelven un `Future` que se completa más tarde, y mientras tanto la UI sigue respondiendo. Entender este modelo evita tanto UIs congeladas como errores de concurrencia sutiles.",
        },
        { type: "h2", text: "Future y async/await" },
        {
          type: "code",
          lang: "dart",
          code: `Future<Usuario> cargarUsuario(String id) async {
  final respuesta = await http
      .get(Uri.https('api.ejemplo.com', '/usuarios/$id'))
      .timeout(const Duration(seconds: 10));
  if (respuesta.statusCode != 200) {
    throw ApiException(respuesta.statusCode, respuesta.body);
  }
  return Usuario.fromJson(jsonDecode(respuesta.body) as Map<String, dynamic>);
}

// Varias peticiones en paralelo
final (perfil, pedidos) = await (cargarUsuario(id), cargarPedidos(id)).wait;`,
          caption: "Con records de Dart 3, `(f1, f2).wait` espera futuros en paralelo con tipos distintos.",
        },
        {
          type: "list",
          items: [
            "`await` suspende la función sin bloquear el hilo; el resto del programa sigue.",
            "Envuelve en `try/catch` lo que puede fallar: `SocketException` sin red, `TimeoutException`, errores HTTP y JSON mal formado.",
            "Siempre pon un `timeout`: una petición colgada para siempre es peor que un error claro.",
            "Un `Future` que nadie espera y falla produce un error no capturado; no lances futuros \"al aire\".",
          ],
        },
        { type: "h2", text: "JSON con modelos tipados" },
        {
          type: "code",
          lang: "dart",
          code: `class Usuario {
  const Usuario({required this.id, required this.nombre, this.avatarUrl});
  final String id;
  final String nombre;
  final String? avatarUrl;

  factory Usuario.fromJson(Map<String, dynamic> json) => switch (json) {
        {'id': String id, 'nombre': String nombre} => Usuario(
            id: id,
            nombre: nombre,
            avatarUrl: json['avatar_url'] as String?,
          ),
        _ => throw FormatException('Usuario inválido: $json'),
      };
}`,
          caption: "Los patrones de mapa de Dart 3 validan la forma del JSON y extraen valores con tipo.",
        },
        {
          type: "p",
          text: "Nunca asumas que el backend devuelve exactamente lo que esperas: campos nuevos, nulos o tipos cambiados (un `id` que pasa de número a texto) son habituales entre versiones. Un `fromJson` estricto que lanza `FormatException` con un mensaje claro es mucho mejor que un `TypeError` críptico en mitad de la UI, y te permite registrar el problema y mostrar un error amable.",
        },
        {
          type: "p",
          text: "Para modelos grandes, genera el código con `json_serializable` o `freezed` en lugar de escribirlo a mano. Lo importante es convertir el JSON en clases tipadas en el borde de tu app (el repositorio), para que el resto del código nunca manipule `Map<String, dynamic>`.",
        },
        { type: "h2", text: "FutureBuilder sin trampas" },
        {
          type: "code",
          lang: "dart",
          code: `class PerfilPage extends StatefulWidget {
  const PerfilPage({super.key, required this.id});
  final String id;
  @override
  State<PerfilPage> createState() => _PerfilPageState();
}

class _PerfilPageState extends State<PerfilPage> {
  late final Future<Usuario> _usuario = cargarUsuario(widget.id);  // se crea una sola vez

  @override
  Widget build(BuildContext context) {
    return FutureBuilder<Usuario>(
      future: _usuario,
      builder: (context, snap) => switch (snap) {
        AsyncSnapshot(hasError: true) => Text('No pudimos cargar el perfil'),
        AsyncSnapshot(hasData: true, :final data?) => Text(data.nombre),
        _ => const CircularProgressIndicator(),
      },
    );
  }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un error muy común es escribir `FutureBuilder(future: cargarUsuario(id), ...)` directamente en `build`: cada reconstrucción lanza una petición nueva. Crea el `Future` una vez (en `initState`, un campo `late final` o un provider) y pásalo al builder.",
        },
        { type: "h2", text: "Streams" },
        {
          type: "p",
          text: "Un `Stream` es una secuencia de eventos asíncronos: mensajes de un WebSocket, cambios de una base de datos local, la posición GPS. Lo consumes con `await for`, con `listen` (guardando la `StreamSubscription` para cancelarla en `dispose`) o con `StreamBuilder` en la UI. Operadores como `map`, `where`, `distinct` y `asyncMap` transforman flujos, y técnicas como el **debounce** evitan lanzar una búsqueda por cada tecla.",
        },
        {
          type: "code",
          lang: "dart",
          code: `Timer? _debounce;

void onBusquedaCambia(String texto) {
  _debounce?.cancel();
  _debounce = Timer(const Duration(milliseconds: 300), () {
    if (texto.trim().length >= 2) buscar(texto.trim());
  });
}

@override
void dispose() {
  _debounce?.cancel();
  super.dispose();
}`,
          caption: "Debounce: solo se busca cuando el usuario deja de escribir durante 300 ms.",
        },
        { type: "h2", text: "Un cliente HTTP para producción" },
        {
          type: "list",
          items: [
            "Centraliza la configuración (URL base, cabeceras, timeouts) en un cliente: `dio` ofrece interceptores para autenticación, reintentos y logs.",
            "Renueva tokens en un interceptor y reintenta la petición una vez; si vuelve a fallar, cierra la sesión.",
            "Las respuestas que llegan después de salir de una pantalla deben ignorarse: comprueba `mounted` o cancela con `CancelToken`.",
            "Para búsquedas, descarta respuestas antiguas que llegan tarde (\"la última gana\"); si no, una respuesta vieja puede pisar a la nueva.",
            "Para JSON enormes, decodifica en otro isolate con `Isolate.run` para no perder frames.",
          ],
        },
      ],
      keyTakeaways: [
        "Dart usa un event loop de un solo hilo; `async/await` no bloquea la UI.",
        "Pon timeouts, captura errores de red y convierte JSON en modelos tipados en el repositorio.",
        "Crea el `Future` una sola vez; nunca dentro de `build` para un `FutureBuilder`.",
        "Cancela suscripciones y timers en `dispose` y descarta respuestas obsoletas.",
      ],
    },
    {
      slug: "flutter-formularios-y-validacion",
      title: "Formularios y validación en Flutter",
      summary:
        "Construye formularios en Flutter con Form, TextFormField, validadores, controllers, foco y teclado, con una experiencia accesible y segura.",
      skillId: "flutter",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Los formularios son donde más se nota la calidad de una app: validaciones claras, el teclado correcto para cada campo, el foco que avanza solo y un botón que no permite enviar dos veces. Flutter te da las piezas; esta lección te enseña a combinarlas bien.",
        },
        { type: "h2", text: "Form, GlobalKey y TextFormField" },
        {
          type: "code",
          lang: "dart",
          code: `class RegistroForm extends StatefulWidget {
  const RegistroForm({super.key});
  @override
  State<RegistroForm> createState() => _RegistroFormState();
}

class _RegistroFormState extends State<RegistroForm> {
  final _formKey = GlobalKey<FormState>();
  final _correo = TextEditingController();
  final _clave = TextEditingController();
  bool _enviando = false;

  @override
  void dispose() {
    _correo.dispose();
    _clave.dispose();
    super.dispose();
  }

  Future<void> _enviar() async {
    if (!_formKey.currentState!.validate()) return;
    setState(() => _enviando = true);
    try {
      await context.read<AuthRepo>().registrar(_correo.text.trim(), _clave.text);
      if (!mounted) return;
      context.go('/bienvenida');
    } on ApiException catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.mensaje)));
    } finally {
      if (mounted) setState(() => _enviando = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Form(
      key: _formKey,
      autovalidateMode: AutovalidateMode.onUserInteraction,
      child: Column(children: [
        TextFormField(
          controller: _correo,
          decoration: const InputDecoration(labelText: 'Correo'),
          keyboardType: TextInputType.emailAddress,
          textInputAction: TextInputAction.next,
          autofillHints: const [AutofillHints.email],
          validator: validarCorreo,
        ),
        TextFormField(
          controller: _clave,
          decoration: const InputDecoration(labelText: 'Contraseña'),
          obscureText: true,
          textInputAction: TextInputAction.done,
          autofillHints: const [AutofillHints.newPassword],
          onFieldSubmitted: (_) => _enviar(),
          validator: (v) => (v == null || v.length < 12) ? 'Mínimo 12 caracteres' : null,
        ),
        FilledButton(
          onPressed: _enviando ? null : _enviar,     // null deshabilita: evita doble envío
          child: _enviando ? const CircularProgressIndicator() : const Text('Crear cuenta'),
        ),
      ]),
    );
  }
}`,
        },
        {
          type: "list",
          items: [
            "Un `validator` devuelve `null` si el valor es válido, o el mensaje de error a mostrar.",
            "`validate()` ejecuta todos los validadores y muestra los errores; `save()` llama a los `onSaved`.",
            "`AutovalidateMode.onUserInteraction` valida mientras el usuario escribe, pero solo después de que tocó el campo.",
            "Cada `TextEditingController` y `FocusNode` que crees debe liberarse en `dispose`.",
            "Deshabilitar el botón mientras se envía evita peticiones duplicadas por doble toque.",
          ],
        },
        { type: "h2", text: "Validadores reutilizables y testeables" },
        {
          type: "code",
          lang: "dart",
          code: `String? validarCorreo(String? valor) {
  final v = valor?.trim() ?? '';
  if (v.isEmpty) return 'El correo es obligatorio';
  final partes = v.split('@');
  if (partes.length != 2 || partes[0].isEmpty || !partes[1].contains('.')) {
    return 'Introduce un correo válido';
  }
  return null;
}

// test/validadores_test.dart
test('rechaza correos sin dominio', () {
  expect(validarCorreo('ana@'), isNotNull);
  expect(validarCorreo(' ana@ejemplo.com '), isNull);
});`,
          caption: "Funciones puras: se prueban en milisegundos, sin widgets.",
        },
        {
          type: "p",
          text: "Mantén los mensajes de error cortos, concretos y en el idioma de la app.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "La validación del cliente es para la experiencia del usuario, no para la seguridad. Cualquiera puede llamar a tu API sin pasar por la app. El backend debe validar de nuevo todo lo que recibe, y la app debe mostrar los errores que el servidor devuelva por campo.",
        },
        { type: "h2", text: "Teclado, foco y experiencia" },
        {
          type: "list",
          items: [
            "`keyboardType` muestra el teclado adecuado: numérico, email, teléfono o URL.",
            "`textInputAction: next` mueve el foco al siguiente campo automáticamente dentro de un `Form`; `done` cierra el teclado.",
            "`autofillHints` permite que el gestor de contraseñas y el autocompletado del sistema rellenen los campos; agrupa los campos en un `AutofillGroup`.",
            "`inputFormatters` como `FilteringTextInputFormatter.digitsOnly` o `LengthLimitingTextInputFormatter` restringen lo que se puede escribir.",
            "Envuelve el formulario en un `SingleChildScrollView` para que el teclado no tape los campos en pantallas pequeñas.",
          ],
        },
        { type: "h2", text: "Formularios complejos" },
        {
          type: "p",
          text: "Cuando un formulario tiene muchos pasos, campos dependientes o reglas cruzadas (fecha de fin posterior a la de inicio), saca el estado del formulario del widget y llévalo a un notifier o bloc: un objeto inmutable con los valores, los errores por campo y un indicador de envío. La UI solo pinta ese estado y envía eventos (\"cambió el correo\", \"enviar\"). Así puedes probar toda la lógica sin pantallas y restaurar un formulario a medio llenar si el sistema mata la app en segundo plano.",
        },
        {
          type: "p",
          text: "Para formularios muy grandes y dinámicos existen paquetes como `flutter_form_builder` o `reactive_forms`, pero empieza con `Form` y `TextFormField`: cubren la gran mayoría de los casos y no añaden dependencias que mantener.",
        },
      ],
      keyTakeaways: [
        "Usa `Form` con `GlobalKey<FormState>` y validadores que devuelven `null` o un mensaje.",
        "Libera controllers en `dispose`, comprueba `mounted` tras `await` y evita el doble envío.",
        "Configura `keyboardType`, `textInputAction` y `autofillHints` para una buena experiencia.",
        "La validación del cliente es UX; el servidor siempre debe validar de nuevo.",
      ],
    },

    // ───────────────────────── Avanzado ─────────────────────────
    {
      slug: "flutter-bloc-y-arquitectura",
      title: "BLoC y arquitectura por capas en Flutter",
      summary:
        "Aplica el patrón BLoC con flutter_bloc: eventos, estados inmutables, Cubit vs Bloc, transformadores y una arquitectura por capas testeable.",
      skillId: "flutter",
      level: "avanzado",
      minutes: 24,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "BLoC (Business Logic Component) separa la lógica de negocio de la UI con un contrato estricto: la UI envía **eventos** y recibe **estados**. Es muy popular en equipos grandes y en apps con flujos complejos porque hace que cada cambio de estado sea explícito, trazable y fácil de testear.",
        },
        { type: "h2", text: "Cubit: la versión simple" },
        {
          type: "code",
          lang: "dart",
          code: `class ContadorCubit extends Cubit<int> {
  ContadorCubit() : super(0);
  void incrementar() => emit(state + 1);
  void reiniciar() => emit(0);
}`,
          caption: "Un Cubit expone métodos que emiten estados nuevos; no hay eventos.",
        },
        { type: "h2", text: "Bloc: eventos, estados y handlers" },
        {
          type: "code",
          lang: "dart",
          code: `sealed class CarritoEvento {}
final class ProductoAgregado extends CarritoEvento {
  ProductoAgregado(this.id, this.precioCentavos);
  final String id;
  final int precioCentavos;
}
final class ProductoQuitado extends CarritoEvento {
  ProductoQuitado(this.id);
  final String id;
}
final class CarritoVaciado extends CarritoEvento {}

final class CarritoEstado extends Equatable {
  const CarritoEstado({this.items = const {}, this.cupon = 0});
  final Map<String, (int precio, int cantidad)> items;
  final int cupon;

  int get total {
    final bruto = items.values.fold(0, (acc, it) => acc + it.$1 * it.$2);
    return bruto - bruto * cupon ~/ 100;
  }

  CarritoEstado copyWith({Map<String, (int, int)>? items, int? cupon}) =>
      CarritoEstado(items: items ?? this.items, cupon: cupon ?? this.cupon);

  @override
  List<Object?> get props => [items, cupon];
}

class CarritoBloc extends Bloc<CarritoEvento, CarritoEstado> {
  CarritoBloc() : super(const CarritoEstado()) {
    on<ProductoAgregado>((e, emit) {
      final actual = state.items[e.id];
      emit(state.copyWith(items: {
        ...state.items,
        e.id: (actual?.$1 ?? e.precioCentavos, (actual?.$2 ?? 0) + 1),
      }));
    });
    on<ProductoQuitado>((e, emit) {
      emit(state.copyWith(items: {...state.items}..remove(e.id)));
    });
    on<CarritoVaciado>((e, emit) => emit(const CarritoEstado()));
  }
}`,
          caption: "Eventos como clases `sealed`, estado inmutable con `Equatable` y precios en centavos.",
        },
        {
          type: "p",
          text: "Observa que los handlers nunca modifican `state.items` directamente: construyen un mapa nuevo con el operador spread. Si mutaras el mapa existente y emitieras el mismo objeto, `Equatable` lo consideraría igual al estado anterior y la UI no se enteraría del cambio.",
        },
        {
          type: "p",
          text: "Detalles importantes: el estado es inmutable y se compara por valor gracias a `Equatable`; **un Bloc no emite un estado igual al actual**, así que la UI no se reconstruye si nada cambió. Los importes se manejan en centavos enteros, nunca en `double`, para evitar errores de redondeo. Y como `CarritoEvento` es `sealed`, el compilador avisa si un `switch` olvida algún evento.",
        },
        { type: "h2", text: "Conectar con la UI" },
        {
          type: "list",
          items: [
            "`BlocProvider` crea el bloc y lo cierra automáticamente al salir del árbol.",
            "`BlocBuilder` reconstruye ante nuevos estados; con `buildWhen` filtras cuándo.",
            "`BlocSelector` escucha solo una parte del estado, como el total.",
            "`BlocListener` ejecuta efectos de una sola vez (navegar, mostrar un `SnackBar`) sin reconstruir.",
            "`context.read<CarritoBloc>().add(ProductoAgregado('p1', 1250))` envía un evento.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "No navegues ni muestres diálogos dentro de `BlocBuilder`: `build` puede ejecutarse muchas veces. Los efectos de una sola vez van en `BlocListener` (o `BlocConsumer`, que combina ambos).",
        },
        { type: "h2", text: "Concurrencia de eventos con transformers" },
        {
          type: "p",
          text: "Desde flutter_bloc 8, los eventos de un mismo handler se procesan **en paralelo** por defecto. El paquete `bloc_concurrency` ofrece transformadores: `sequential()` procesa en orden, `droppable()` ignora eventos mientras uno está en curso (ideal para un botón \"pagar\") y `restartable()` cancela el anterior y procesa el último (ideal para búsquedas). Combinado con un debounce, `restartable` implementa la búsqueda \"la última gana\".",
        },
        {
          type: "code",
          lang: "dart",
          code: `on<BusquedaCambiada>(
  (evento, emit) async {
    emit(const BusquedaCargando());
    final resultados = await _repo.buscar(evento.texto);
    emit(BusquedaExitosa(resultados));
  },
  transformer: (eventos, mapper) => restartable<BusquedaCambiada>().call(
    eventos.debounce(const Duration(milliseconds: 300)),   // con stream_transform
    mapper,
  ),
);`,
        },
        { type: "h2", text: "Arquitectura por capas" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Presentación**: widgets y blocs/cubits. No conocen HTTP ni bases de datos.",
            "**Dominio** (opcional en apps medianas): entidades y casos de uso puros en Dart.",
            "**Datos**: repositorios que combinan fuentes (API, caché local) y convierten DTOs en modelos.",
          ],
        },
        {
          type: "p",
          text: "Organiza el código **por funcionalidad** (`features/carrito/`, `features/perfil/`), cada una con sus capas, en lugar de carpetas globales `blocs/` y `widgets/`. Inyecta dependencias por constructor (`CarritoBloc(repo)`) y provéelas con `RepositoryProvider`, Riverpod o `get_it`, para poder sustituirlas por fakes en los tests. Y no sobrediseñes: una app de cinco pantallas no necesita casos de uso para cada método del repositorio.",
        },
      ],
      keyTakeaways: [
        "BLoC separa UI y lógica: la UI envía eventos y recibe estados inmutables.",
        "Cubit expone métodos; Bloc procesa eventos con handlers y transformers.",
        "Un Bloc no emite estados iguales al actual: usa `Equatable` para comparar por valor.",
        "Efectos de una sola vez en `BlocListener`; organiza por funcionalidad e inyecta dependencias.",
      ],
    },
    {
      slug: "flutter-animaciones-y-rendimiento",
      title: "Animaciones y rendimiento: 60/120 fps sin sorpresas",
      summary:
        "Crea animaciones implícitas y explícitas en Flutter y optimiza el rendimiento: const, rebuilds, RepaintBoundary, listas y DevTools.",
      skillId: "flutter",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Flutter apunta a dibujar cada frame en menos de 16 ms (60 Hz) o 8 ms (120 Hz). Si un frame tarda más, el usuario percibe saltos, conocidos como **jank**. Las animaciones son lo primero que delata un problema de rendimiento, así que tiene sentido aprender ambas cosas juntas.",
        },
        { type: "h2", text: "Animaciones implícitas" },
        {
          type: "p",
          text: "Los widgets `Animated*` animan automáticamente cuando cambia una propiedad: `AnimatedContainer`, `AnimatedOpacity`, `AnimatedAlign`, `AnimatedSwitcher`. Tú cambias el valor con `setState` y Flutter interpola. Para cualquier propiedad sin widget propio, `TweenAnimationBuilder` anima entre dos valores.",
        },
        {
          type: "code",
          lang: "dart",
          code: `AnimatedContainer(
  duration: const Duration(milliseconds: 250),
  curve: Curves.easeOutCubic,
  height: expandido ? 240 : 72,
  decoration: BoxDecoration(
    color: expandido ? colores.primaryContainer : colores.surfaceContainerHighest,
    borderRadius: BorderRadius.circular(expandido ? 24 : 12),
  ),
  child: contenido,
)`,
        },
        { type: "h2", text: "Animaciones explícitas" },
        {
          type: "p",
          text: "Cuando necesitas repetir, invertir, encadenar o controlar una animación con gestos, usa un `AnimationController`. Requiere un `TickerProvider` (el mixin `SingleTickerProviderStateMixin`), que sincroniza la animación con los frames y la pausa cuando el widget no es visible.",
        },
        {
          type: "code",
          lang: "dart",
          code: `class Latido extends StatefulWidget {
  const Latido({super.key, required this.child});
  final Widget child;
  @override
  State<Latido> createState() => _LatidoState();
}

class _LatidoState extends State<Latido> with SingleTickerProviderStateMixin {
  late final AnimationController _ctrl =
      AnimationController(vsync: this, duration: const Duration(milliseconds: 900))
        ..repeat(reverse: true);
  late final Animation<double> _escala =
      Tween(begin: 1.0, end: 1.15).chain(CurveTween(curve: Curves.easeInOut)).animate(_ctrl);

  @override
  void dispose() {
    _ctrl.dispose();   // imprescindible: si no, el ticker sigue corriendo
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ScaleTransition(scale: _escala, child: widget.child);   // no reconstruye el hijo
  }
}`,
          caption: "Los widgets `*Transition` y `AnimatedBuilder` repintan sin reconstruir el subárbol.",
        },
        {
          type: "p",
          text: "Las curvas importan tanto como la duración. `Curves.easeOutCubic` funciona bien para elementos que entran, `easeInCubic` para los que salen, y las duraciones típicas de Material están entre 150 y 300 ms. Respeta también la preferencia de reducir movimiento del sistema: `MediaQuery.disableAnimationsOf(context)` te dice si debes acortar o eliminar animaciones decorativas.",
        },
        {
          type: "p",
          text: "Para transiciones entre pantallas, `Hero` anima un elemento compartido, y el paquete `animations` ofrece patrones de Material como container transform. Para animaciones de diseñadores, Rive o Lottie reproducen archivos exportados con buen rendimiento.",
        },
        {
          type: "p",
          text: "Elige el tipo de animación con una pregunta simple: si solo necesitas ir de un valor a otro cuando cambia el estado, implícita; si necesitas controlar el tiempo tú mismo, explícita.",
        },
        { type: "h2", text: "Evitar reconstrucciones innecesarias" },
        {
          type: "list",
          items: [
            "Usa constructores **`const`** siempre que puedas: un widget `const` es la misma instancia y Flutter se salta su reconstrucción. Activa las reglas de lint que lo recuerdan.",
            "Extrae subárboles a widgets propios en lugar de métodos `_buildAlgo()`: un widget separado tiene su propio Element y puede reconstruirse por separado.",
            "Escucha lo mínimo: `select` en Provider, `BlocSelector`, `ValueListenableBuilder` con un `ValueNotifier` puntual.",
            "Pasa el subárbol estático como `child` a `AnimatedBuilder` para que no se reconstruya en cada tick.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Mide siempre en **modo profile** (`flutter run --profile`) en un dispositivo real, nunca en debug: el modo debug es mucho más lento por diseño y te hará optimizar cosas que no son problema.",
        },
        { type: "h2", text: "Pintura, listas e imágenes" },
        {
          type: "list",
          items: [
            "`RepaintBoundary` aísla una zona que se repinta mucho (un indicador animado) para que no arrastre al resto de la pantalla.",
            "`Opacity` con valores intermedios y `saveLayer` (algunos `ClipRRect`, sombras complejas) son costosos; prefiere `FadeTransition` o colores con alfa.",
            "Usa `ListView.builder` con `itemExtent` o `prototypeItem` cuando las filas miden lo mismo: el scroll calcula posiciones sin medir cada fila.",
            "Decodifica imágenes al tamaño en que se muestran con `cacheWidth`/`cacheHeight`; una foto de 4000 px en una miniatura de 80 px desperdicia memoria.",
            "El trabajo de CPU pesado (parsear JSON grande, comprimir imágenes) va a otro isolate.",
          ],
        },
        { type: "h2", text: "DevTools" },
        {
          type: "p",
          text: "Flutter DevTools incluye el **Performance view** para ver frames lentos separados en hilo de UI y de raster, el **CPU profiler**, el contador de reconstrucciones del inspector de widgets y la vista de memoria para detectar fugas. Un frame lento en el hilo de UI suele significar demasiado trabajo en `build` o layout; uno lento en raster apunta a efectos de pintura costosos. Diagnostica primero, optimiza después.",
        },
      ],
      keyTakeaways: [
        "Usa animaciones implícitas para cambios simples y `AnimationController` para control total.",
        "Libera siempre los `AnimationController` en `dispose`.",
        "`const`, widgets extraídos y escuchar lo mínimo reducen las reconstrucciones.",
        "Mide en modo profile con DevTools antes de optimizar.",
      ],
    },
    {
      slug: "flutter-platform-channels-e-isolates",
      title: "Platform channels, Pigeon, FFI e isolates",
      summary:
        "Integra Flutter con código nativo mediante MethodChannel, EventChannel, Pigeon y FFI, y ejecuta trabajo pesado en isolates sin bloquear la UI.",
      skillId: "flutter",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Tarde o temprano necesitarás algo que Flutter no ofrece: un SDK nativo de pagos, un sensor específico o una API del sistema recién publicada. Antes de escribir código nativo, busca en pub.dev un plugin mantenido; si no existe o no se ajusta, Flutter te da varios puentes hacia la plataforma.",
        },
        { type: "h2", text: "MethodChannel: llamadas asíncronas" },
        {
          type: "p",
          text: "Un `MethodChannel` envía mensajes con nombre entre Dart y el código de la plataforma (Kotlin/Java en Android, Swift/Objective-C en iOS). Los argumentos se serializan con el `StandardMessageCodec`: tipos básicos, listas, mapas y bytes. Todas las llamadas son asíncronas.",
        },
        {
          type: "code",
          lang: "dart",
          code: `class Bateria {
  static const _canal = MethodChannel('com.ejemplo.app/bateria');

  Future<int?> nivel() async {
    try {
      return await _canal.invokeMethod<int>('nivel');
    } on PlatformException catch (e) {
      debugPrint('No disponible: \${e.message}');
      return null;
    } on MissingPluginException {
      return null;   // plataforma sin implementación (p.ej. web)
    }
  }
}`,
        },
        {
          type: "code",
          lang: "kotlin",
          code: `class MainActivity : FlutterActivity() {
    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        MethodChannel(flutterEngine.dartExecutor.binaryMessenger, "com.ejemplo.app/bateria")
            .setMethodCallHandler { call, result ->
                if (call.method == "nivel") {
                    val bm = getSystemService(BATTERY_SERVICE) as BatteryManager
                    result.success(bm.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY))
                } else {
                    result.notImplemented()
                }
            }
    }
}`,
          caption: "El lado Android: el nombre del canal y del método deben coincidir exactamente.",
        },
        {
          type: "p",
          text: "En iOS el patrón es el mismo: en el `AppDelegate` creas un `FlutterMethodChannel` con el mismo nombre y registras un handler con `setMethodCallHandler`. Usa un prefijo de dominio inverso en el nombre del canal para evitar colisiones con plugins de terceros.",
        },
        {
          type: "list",
          items: [
            "`EventChannel` transmite un `Stream` desde la plataforma hacia Dart (sensores, cambios de conectividad).",
            "`BasicMessageChannel` envía mensajes simples en ambos sentidos con un codec a elección.",
            "Los handlers nativos se ejecutan en el hilo principal de la plataforma: el trabajo lento debe ir a un hilo de fondo y responder con `result` al terminar.",
            "Llama a `result` **exactamente una vez** por invocación; olvidarlo deja el `Future` de Dart esperando para siempre.",
          ],
        },
        { type: "h2", text: "Pigeon: canales con tipos" },
        {
          type: "p",
          text: "Escribir nombres de métodos como strings y castear mapas a mano es frágil. **Pigeon** genera el código de ambos lados a partir de una definición en Dart, con clases y métodos tipados. Es la forma recomendada para cualquier integración nativa no trivial.",
        },
        {
          type: "code",
          lang: "dart",
          code: `// pigeons/pagos.dart
import 'package:pigeon/pigeon.dart';

class SolicitudPago {
  SolicitudPago({required this.montoCentavos, required this.moneda});
  int montoCentavos;
  String moneda;
}

@HostApi()
abstract class PagosApi {
  @async
  String iniciarPago(SolicitudPago solicitud);   // devuelve el ID de la transacción
}`,
          caption: "`dart run pigeon --input pigeons/pagos.dart` genera Dart, Kotlin y Swift tipados.",
        },
        { type: "h2", text: "FFI: llamar a C directamente" },
        {
          type: "p",
          text: "`dart:ffi` llama a funciones de bibliotecas en C (o Rust con interfaz C) de forma **síncrona** y sin serialización, ideal para librerías de cálculo, criptografía o códecs. `ffigen` genera los bindings desde los headers, y las assets nativas (native assets) automatizan la compilación del código nativo junto con la app.",
        },
        { type: "h2", text: "Isolates: paralelismo real" },
        {
          type: "p",
          text: "Un isolate es un hilo con su propia memoria; no comparte objetos mutables con otros isolates, así que no hay condiciones de carrera clásicas. Se comunican enviando mensajes. Úsalos para trabajo de CPU que dure más de unos pocos milisegundos: parsear un JSON de varios megas, procesar imágenes, cifrar archivos.",
        },
        {
          type: "code",
          lang: "dart",
          code: `Future<List<Producto>> parsearCatalogo(String jsonGrande) {
  return Isolate.run(() {
    final lista = jsonDecode(jsonGrande) as List<dynamic>;
    return [for (final p in lista) Producto.fromJson(p as Map<String, dynamic>)];
  });
}`,
          caption: "`Isolate.run` (o `compute` de Flutter) ejecuta la función en otro isolate y devuelve el resultado.",
        },
        {
          type: "p",
          text: "La función que pasas a `Isolate.run` solo debería capturar datos que puedan copiarse: strings, números, listas y mapas. Si captura sin querer un objeto con un `Socket` o un `ReceivePort`, el envío falla en tiempo de ejecución.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`async/await` **no** es paralelismo: un bucle pesado dentro de una función `async` sigue bloqueando el isolate principal y congela la UI. Solo los isolates ejecutan código Dart en paralelo.",
        },
        {
          type: "list",
          items: [
            "Lanzar un isolate tiene un costo de arranque: para tareas muy cortas no compensa.",
            "Los datos se copian entre isolates (salvo transferencias optimizadas como `TransferableTypedData`), así que enviar estructuras enormes también cuesta.",
            "Para trabajos recurrentes, mantén un isolate de larga vida y comunícate con `SendPort` y `ReceivePort`.",
            "Desde Flutter 3.7 los isolates de fondo pueden usar plugins registrando `BackgroundIsolateBinaryMessenger`.",
          ],
        },
      ],
      keyTakeaways: [
        "Busca un plugin mantenido antes de escribir código nativo propio.",
        "`MethodChannel` y `EventChannel` comunican Dart y plataforma; Pigeon añade tipos seguros.",
        "FFI llama a C de forma síncrona y sin serialización.",
        "`async` no es paralelismo: usa `Isolate.run` o `compute` para trabajo de CPU pesado.",
      ],
    },

    // ───────────────────────── En producción ─────────────────────────
    {
      slug: "flutter-testing-unit-widget-integracion",
      title: "Testing en Flutter: unitarios, de widgets, golden e integración",
      summary:
        "Prueba apps Flutter con tests unitarios, de widgets con WidgetTester, golden tests, mocks e integration_test, y automatízalos en CI.",
      skillId: "flutter",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Flutter tiene uno de los ecosistemas de testing más completos del desarrollo móvil. Los tests de widgets en particular son una ventaja enorme: verifican la UI real sin emulador, en milisegundos. Una estrategia sana combina muchos tests unitarios, bastantes de widgets y pocos de integración.",
        },
        { type: "h2", text: "Tests unitarios" },
        {
          type: "code",
          lang: "dart",
          code: `import 'package:test/test.dart';

void main() {
  group('CarritoEstado.total', () {
    test('suma precio por cantidad', () {
      const estado = CarritoEstado(items: {'a': (1250, 2), 'b': (500, 1)});
      expect(estado.total, 3000);
    });

    test('aplica el cupón redondeando hacia abajo', () {
      const estado = CarritoEstado(items: {'a': (999, 1)}, cupon: 10);
      expect(estado.total, 900);   // 999 - 99
    });
  });
}`,
          caption: "La lógica pura en Dart se prueba sin Flutter: rápida y determinista.",
        },
        {
          type: "p",
          text: "Nombra los tests describiendo el comportamiento esperado, no la implementación: \"aplica el cupón redondeando hacia abajo\" sirve como documentación viva cuando alguien cambie la regla de redondeo dentro de un año. Y cubre los casos borde de verdad: carrito vacío, cupón del 100%, cantidades enormes.",
        },
        {
          type: "p",
          text: "Para blocs, `bloc_test` declara el estado inicial, los eventos y los estados esperados en orden. Para dependencias externas usa fakes o `mocktail`, que no necesita generación de código. Inyectar dependencias por constructor es lo que hace todo esto posible.",
        },
        {
          type: "code",
          lang: "dart",
          code: `class RepoMock extends Mock implements RepositorioProductos {}

blocTest<BusquedaBloc, BusquedaEstado>(
  'emite cargando y luego resultados',
  build: () {
    final repo = RepoMock();
    when(() => repo.buscar('té')).thenAnswer((_) async => [Producto(id: '1', nombre: 'Té verde')]);
    return BusquedaBloc(repo);
  },
  act: (bloc) => bloc.add(BusquedaCambiada('té')),
  wait: const Duration(milliseconds: 350),   // supera el debounce
  expect: () => [isA<BusquedaCargando>(), isA<BusquedaExitosa>()],
);`,
        },
        { type: "h2", text: "Tests de widgets" },
        {
          type: "code",
          lang: "dart",
          code: `testWidgets('el contador incrementa al pulsar', (tester) async {
  await tester.pumpWidget(const MaterialApp(home: Scaffold(body: Contador())));

  expect(find.text('Pulsado 0 veces'), findsOneWidget);
  await tester.tap(find.byType(FilledButton));
  await tester.pump();                       // procesa el frame tras setState

  expect(find.text('Pulsado 1 veces'), findsOneWidget);
});

testWidgets('muestra error si el correo es inválido', (tester) async {
  await tester.pumpWidget(const MaterialApp(home: Scaffold(body: RegistroForm())));
  await tester.enterText(find.widgetWithText(TextFormField, 'Correo'), 'ana@');
  await tester.tap(find.text('Crear cuenta'));
  await tester.pumpAndSettle();              // espera a que terminen animaciones
  expect(find.text('Introduce un correo válido'), findsOneWidget);
});`,
        },
        {
          type: "list",
          items: [
            "`pump()` avanza un frame; `pump(duración)` avanza el reloj simulado; `pumpAndSettle()` repite hasta que no haya frames pendientes.",
            "`pumpAndSettle` nunca termina con animaciones infinitas (un indicador de carga): usa `pump` con duración en esos casos.",
            "Busca widgets con `find.text`, `find.byType`, `find.byKey` o `find.bySemanticsLabel`; las keys estables hacen los tests menos frágiles.",
            "Envuelve el widget con lo que necesite: `MaterialApp`, providers con fakes, un `GoRouter` de prueba.",
            "Los tests de widgets no hacen peticiones HTTP reales: cualquier llamada devuelve 400; usa fakes.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Los **golden tests** (`matchesGoldenFile`) comparan una captura del widget con una imagen de referencia y detectan regresiones visuales. Genera los goldens siempre en el mismo sistema operativo (por ejemplo en CI con Linux), porque el renderizado de fuentes varía entre plataformas.",
        },
        { type: "h2", text: "Tests de integración" },
        {
          type: "p",
          text: "El paquete `integration_test` ejecuta la app completa en un emulador, dispositivo real o navegador, con la misma API de `WidgetTester`. Úsalos para los flujos críticos: login, compra, onboarding. Son lentos y más frágiles, así que mantenlos pocos y estables. Para interactuar con diálogos nativos del sistema (permisos, notificaciones), herramientas como Patrol amplían lo que integration_test puede tocar.",
        },
        {
          type: "p",
          text: "Para que sean confiables, apunta los tests de integración a un backend de pruebas con datos sembrados o a un servidor simulado, nunca a producción, y evita esperas fijas: espera a que aparezca un widget concreto.",
        },
        {
          type: "code",
          lang: "bash",
          code: `flutter test --coverage                         # unitarios y de widgets
flutter test integration_test/ -d emulator-5554  # integración en un dispositivo
flutter analyze && dart format --set-exit-if-changed .`,
        },
        { type: "h2", text: "En CI" },
        {
          type: "p",
          text: "Ejecuta en cada pull request `flutter analyze` con reglas estrictas (`flutter_lints` o `very_good_analysis`), `dart format`, los tests con cobertura y, en la rama principal, los tests de integración en una granja de dispositivos como Firebase Test Lab. Fija la versión de Flutter del equipo con FVM o la versión declarada en el workflow, para que todos compilen con el mismo SDK.",
        },
      ],
      keyTakeaways: [
        "Combina muchos tests unitarios, bastantes de widgets y pocos de integración.",
        "`pump`, `pumpAndSettle` y los finders permiten probar la UI real sin emulador.",
        "`bloc_test` y `mocktail` prueban la lógica de estado con dependencias simuladas.",
        "Usa golden tests en un SO fijo e `integration_test` para flujos críticos en CI.",
      ],
    },
    {
      slug: "flutter-release-y-seguridad",
      title: "Release y seguridad: firmar, ofuscar, proteger datos y publicar",
      summary:
        "Publica apps Flutter con seguridad: flavors, dart-define, firma, ofuscación, almacenamiento seguro, red segura, monitoreo y tiendas.",
      skillId: "flutter",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Publicar una app es mucho más que `flutter build`. Hay que separar entornos, firmar correctamente, proteger datos en el dispositivo, asegurar la red, monitorear errores y cumplir las políticas de cada tienda. Y hay que asumir una verdad incómoda: **todo lo que viaja dentro de la app puede ser extraído por un atacante**.",
        },
        { type: "h2", text: "Entornos: flavors y dart-define" },
        {
          type: "code",
          lang: "bash",
          code: `# Configuración por entorno sin tocar el código
flutter run --flavor staging --dart-define-from-file=config/staging.json

# Release de Android (App Bundle) con símbolos separados y ofuscación
flutter build appbundle --release --flavor prod \\
  --dart-define-from-file=config/prod.json \\
  --obfuscate --split-debug-info=build/symbols

# Release de iOS
flutter build ipa --release --flavor prod --dart-define-from-file=config/prod.json`,
        },
        {
          type: "code",
          lang: "dart",
          code: `const apiBaseUrl = String.fromEnvironment('API_BASE_URL');
const sentryDsn = String.fromEnvironment('SENTRY_DSN');

void main() {
  assert(apiBaseUrl.isNotEmpty, 'Falta API_BASE_URL');
  runApp(const MiApp());
}`,
          caption: "Los valores de `--dart-define` son constantes de compilación.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`--dart-define` **no oculta secretos**: los valores quedan en el binario y se extraen con herramientas básicas. Nunca incluyas claves privadas de APIs, secretos de pagos ni credenciales de servicios en la app. Si una llamada requiere un secreto, hazla desde tu backend.",
        },
        { type: "h2", text: "Firma y ofuscación" },
        {
          type: "list",
          items: [
            "Android: genera un keystore de subida, configúralo en `key.properties` fuera del control de versiones y activa Play App Signing para que Google custodie la clave de firma final.",
            "iOS: gestiona certificados y perfiles con la firma automática de Xcode o con fastlane `match` en CI.",
            "`--obfuscate` renombra símbolos de Dart y dificulta la ingeniería inversa, pero no la impide. Guarda los archivos de `--split-debug-info` para poder desofuscar los stack traces.",
            "Sube los símbolos a tu herramienta de crash reporting (Crashlytics, Sentry) en cada release.",
            "Incrementa `version: 1.4.0+42` en `pubspec.yaml`: el número tras el `+` es el build number y debe crecer siempre.",
          ],
        },
        { type: "h2", text: "Datos en el dispositivo" },
        {
          type: "p",
          text: "`SharedPreferences` guarda datos en texto plano: sirve para preferencias, no para tokens. Los tokens de sesión y otros secretos van en `flutter_secure_storage`, que usa Keychain en iOS y almacenamiento respaldado por el Keystore en Android. Para bases de datos locales con datos sensibles, usa cifrado (por ejemplo SQLCipher) y considera qué pasa si el teléfono se pierde.",
        },
        {
          type: "code",
          lang: "dart",
          code: `const _storage = FlutterSecureStorage();

Future<void> guardarSesion(String accessToken, String refreshToken) async {
  await _storage.write(key: 'access_token', value: accessToken);
  await _storage.write(key: 'refresh_token', value: refreshToken);
}

Future<void> cerrarSesion() => _storage.deleteAll();`,
        },
        { type: "h2", text: "Red segura" },
        {
          type: "list",
          items: [
            "Solo HTTPS: Android bloquea el tráfico en texto claro por defecto desde la API 28 e iOS aplica App Transport Security; no los desactives.",
            "Para apps de alto riesgo (banca, salud), el **certificate pinning** evita ataques de intermediario incluso con certificados instalados por el usuario; planifica la rotación de certificados para no dejar la app sin conexión.",
            "Valida en el backend todo lo que envía la app: un cliente modificado puede saltarse cualquier comprobación local.",
            "Para detectar dispositivos o apps manipulados, usa Play Integrity y App Attest (o Firebase App Check) y verifica el resultado en el servidor.",
          ],
        },
        { type: "h2", text: "Observabilidad y lanzamiento" },
        {
          type: "p",
          text: "Captura todos los errores: `FlutterError.onError` para errores del framework y `PlatformDispatcher.instance.onError` para errores asíncronos no capturados, y envíalos a Crashlytics o Sentry junto con la versión y el entorno. Publica de forma escalonada (staged rollout en Play, phased release en App Store) y vigila la tasa de crashes antes de llegar al 100%. Para correcciones urgentes sin pasar por revisión, existen soluciones de actualización de código como Shorebird, siempre dentro de las políticas de cada tienda.",
        },
        {
          type: "list",
          items: [
            "Declara solo los permisos que uses y explica su motivo (en iOS, los textos `NS...UsageDescription` son obligatorios).",
            "Completa la sección de seguridad de datos en Play y las etiquetas de privacidad en App Store de forma veraz.",
            "Mantén Flutter y los paquetes actualizados; revisa `flutter pub outdated` y los avisos de seguridad de tus dependencias.",
            "Prueba el build de release antes de publicarlo: la ofuscación, el tree shaking y las diferencias entre modo debug y release pueden romper cosas que en debug funcionaban.",
          ],
        },
      ],
      keyTakeaways: [
        "Separa entornos con flavors y `--dart-define`, pero nunca guardes secretos en la app.",
        "Firma con claves protegidas, ofusca y conserva los símbolos para desofuscar crashes.",
        "Tokens en `flutter_secure_storage`, solo HTTPS y validación siempre en el backend.",
        "Captura errores globales, publica de forma escalonada y vigila la tasa de crashes.",
      ],
    },
  ],
};

export default track;
