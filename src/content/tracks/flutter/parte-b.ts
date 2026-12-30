import type { Lesson } from "../../types";

/** Flutter: Construir pantallas (cierre) y Navegar, formularios y datos (lecciones 9–16). Ver docs/curriculum/flutter.md */
const lessons: Lesson[] = [
  {
    slug: "flutter-temas-y-material-3",
    title: "Temas y Material 3",
    summary: "Define el diseño de tu app en un solo lugar: ThemeData, ColorScheme.fromSeed, modo oscuro, pares de color on* y temas por componente.",
    skillId: "flutter",
    level: "principiante",
    minutes: 8,
    module: "Construir pantallas",
    objective: "definir un tema claro y oscuro con `ColorScheme.fromSeed` y leer colores y textos del tema en lugar de escribirlos a mano.",
    blocks: [
      {
        type: "p",
        text: "La app de tu equipo tiene 30 pantallas y cada una escribió su verde a mano: `Color(0xFF2E7D32)` en una, `Colors.green` en otra. El área de marketing decide cambiar el color de la marca. Alguien tiene que buscar y cambiar cientos de líneas, y seguro se le escapa alguna.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el manual de marca de una empresa: dice cuál es el color principal, qué tipografía usar y cómo van los botones. Nadie elige colores por su cuenta; todos consultan el manual. En Flutter, ese manual es el tema, y cada widget lo consulta.",
      },
      {
        type: "term",
        term: "Tema (ThemeData)",
        definition: "el objeto que guarda las decisiones de diseño de toda la app: colores, tipografías y el estilo de cada componente. Se define una vez, arriba del árbol.",
      },
      { type: "h2", text: "Un tema desde un solo color" },
      {
        type: "p",
        text: "Flutter usa Material 3, el sistema de diseño de Google. Con `ColorScheme.fromSeed` le das un color semilla y genera una paleta completa y con buen contraste: el color principal, sus variantes, el fondo, el color de error. Con la misma semilla generas el modo oscuro.",
      },
      {
        type: "code",
        lang: "dart",
        code: `const semilla = Color(0xFF2E7D32); // el verde de la marca, una sola vez

MaterialApp(
  theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: semilla)),
  darkTheme: ThemeData(
    colorScheme: ColorScheme.fromSeed(seedColor: semilla, brightness: Brightness.dark),
  ),
  themeMode: ThemeMode.system, // claro u oscuro según el teléfono
  home: const InicioPage(),
);`,
      },
      {
        type: "term",
        term: "ColorScheme",
        definition: "la paleta del tema organizada por roles: `primary` para lo principal, `surface` para fondos, `error` para errores, y su pareja `on*` para el texto que va encima.",
      },
      {
        type: "check",
        question: "Marketing cambia el color de la marca. Si tu app usa `ColorScheme.fromSeed` y todas las pantallas leen el tema, ¿qué tienes que cambiar?",
        options: [
          "El color de cada botón, pantalla por pantalla, porque el tema solo define los textos.",
          "Solo la semilla: los botones, fondos y el modo oscuro se recalculan solos.",
          "Nada: Material detecta el color de la marca a partir del ícono de la app.",
        ],
        answer: 1,
        explanation: "Todo sale de la semilla: Flutter genera la paleta y los widgets de Material la leen. Cambias una línea y la app entera se actualiza, incluido el modo oscuro. Material no adivina tu marca: tú le das la semilla.",
      },
      { type: "h2", text: "Leer el tema en vez de repetir valores" },
      {
        type: "p",
        text: "Dentro de cualquier widget, `Theme.of(context)` te da el tema. Con `colorScheme` lees los colores por su rol y con `textTheme`, los estilos de texto como `titleMedium` o `bodySmall`.",
      },
      {
        type: "code",
        lang: "dart",
        code: `final colores = Theme.of(context).colorScheme;
final textos = Theme.of(context).textTheme;

Container(
  color: colores.primaryContainer, // fondo
  padding: const EdgeInsets.all(16),
  child: Text(
    'Pedido confirmado',
    style: textos.titleMedium?.copyWith(color: colores.onPrimaryContainer), // texto encima
  ),
);`,
      },
      {
        type: "p",
        text: "Fíjate en la pareja: sobre `primaryContainer` va `onPrimaryContainer`, y sobre `surface` va `onSurface`. Si respetas esos pares, el texto se lee bien en modo claro y en oscuro sin escribir ni un `if`. Para transparencias usa `colores.primary.withValues(alpha: 0.5)`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir `Colors.black` para un texto. En modo oscuro queda negro sobre casi negro y desaparece. Si te encuentras escribiendo `Color(0xFF...)` o `fontSize: 17` dentro de una pantalla, ese valor pertenece al tema.",
      },
      {
        type: "try",
        prompt: "Busca en un proyecto Flutter (o imagina el tuyo) el texto `Color(0x`. Por cada resultado, ¿qué rol del `ColorScheme` debería usar en su lugar?",
        answer: "Depende de para qué se usa: un fondo de tarjeta suele ser `surfaceContainer` o `primaryContainer`; un texto sobre el fondo, `onSurface`; un mensaje de error, `error` y `onError`. La búsqueda de `Color(0x` es una auditoría de diseño en segundos: cada resultado es un color que no se adapta al modo oscuro.",
      },
      { type: "h2", text: "Estilos por componente" },
      {
        type: "p",
        text: "Si todos los botones deben tener al menos 48 de alto, no lo configuras en cada uno: lo pones en el tema del componente, como `filledButtonTheme`, `cardTheme` o `appBarTheme`. Para tus propios valores de marca que Material no trae, como un color «éxito», existe `ThemeExtension`.",
      },
      {
        type: "code",
        lang: "dart",
        code: `ThemeData(
  colorScheme: ColorScheme.fromSeed(seedColor: semilla),
  filledButtonTheme: FilledButtonThemeData(
    style: FilledButton.styleFrom(minimumSize: const Size(64, 48)),
  ),
  cardTheme: const CardThemeData(margin: EdgeInsets.all(8)),
);`,
      },
      {
        type: "check",
        question: "Una pantalla especial necesita botones rojos, pero el resto de la app no. ¿Qué haces?",
        options: [
          "Cambias el color del botón en el tema global y lo vuelves a cambiar al salir de la pantalla.",
          "Envuelves esa pantalla en un widget `Theme` con una copia del tema ajustada.",
          "Escribes un color fijo en cada botón de toda la app, para que esa pantalla sea la excepción.",
        ],
        answer: 1,
        explanation: "Un widget `Theme` con `Theme.of(context).copyWith(...)` cambia el tema solo para su subárbol. Cambiar el global afectaría a toda la app, y los colores fijos son justo lo que el tema viene a evitar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya se ve pareja. Pero se va a usar en teléfonos chicos, tablets, pantallas plegables y por personas que agrandan la letra o usan lector de pantalla. La próxima lección es sobre pantallas que se adaptan a todo eso.",
      },
    ],
    keyTakeaways: [
      "El tema centraliza colores, tipografías y estilos de componentes de toda la app.",
      "`ColorScheme.fromSeed` genera una paleta completa (clara y oscura) desde un color de marca.",
      "Lee colores y textos con `Theme.of(context)` y respeta los pares `on*` para el contraste.",
      "Configura componentes en el tema y usa un widget `Theme` para excepciones locales.",
    ],
  },
  {
    slug: "flutter-pantallas-adaptativas-y-accesibles",
    title: "Pantallas adaptativas y accesibles",
    summary: "Adapta tus pantallas al espacio con LayoutBuilder y MediaQuery.sizeOf, respeta el área segura y la letra grande, y etiqueta para lectores de pantalla.",
    skillId: "flutter",
    level: "intermedio",
    minutes: 8,
    module: "Construir pantallas",
    objective: "adaptar una pantalla al espacio disponible con `LayoutBuilder` y `MediaQuery.sizeOf`, y revisar texto grande, áreas táctiles y lectores de pantalla.",
    blocks: [
      {
        type: "p",
        text: "Probaste tu app en tu teléfono y se ve perfecta. Una usuaria la abre en una tablet y todo queda estirado en una columna finita. Otra persona tiene la letra del sistema al doble y los textos se cortan. Un tercero usa lector de pantalla y escucha «botón, botón, botón».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el agua: toma la forma del vaso en que la pongas. Una pantalla adaptativa hace lo mismo con el espacio que recibe. No pregunta «¿esto es una tablet?», pregunta «¿cuánto lugar tengo?». Un teléfono plegable o una ventana de escritorio cambian de tamaño en cualquier momento.",
      },
      { type: "h2", text: "Decidir según el espacio disponible" },
      {
        type: "p",
        text: "`LayoutBuilder` te da las restricciones que recibe ese lugar del árbol, y con ellas eliges qué dibujar. `MediaQuery.sizeOf(context)` te da el tamaño de la ventana entera. Las dos sirven; `LayoutBuilder` es mejor cuando el widget puede estar en un panel más chico que la pantalla.",
      },
      {
        type: "code",
        lang: "dart",
        code: `LayoutBuilder(
  builder: (context, constraints) {
    if (constraints.maxWidth >= 840) {
      // ancho: lista y detalle lado a lado
      return Row(children: [
        const SizedBox(width: 360, child: ListaPedidos()),
        const Expanded(child: DetallePedido()),
      ]);
    }
    return const ListaPedidos(); // angosto: solo la lista
  },
)`,
      },
      {
        type: "term",
        term: "Punto de quiebre (breakpoint)",
        definition: "un ancho a partir del cual cambias el diseño. Material propone, por ejemplo, menos de 600 píxeles como compacto y 840 o más como expandido.",
      },
      {
        type: "check",
        question: "Tu código decide el diseño preguntando si el sistema operativo es iPad. ¿Qué problema tiene?",
        options: [
          "Ninguno: el tipo de dispositivo es lo que importa, porque cada modelo tiene un tamaño de pantalla fijo y conocido.",
          "Que falla en ventanas de escritorio, pantallas divididas y plegables, donde el espacio cambia sin cambiar el dispositivo.",
          "Que en iPad Flutter no puede dibujar dos columnas, así que hay que usar código nativo para el diseño ancho.",
        ],
        answer: 1,
        explanation: "Un iPad en pantalla dividida puede darte la mitad del ancho, y un plegable cambia de tamaño al abrirse. Lo que importa es el espacio real, no la marca del aparato. Por eso se decide con `LayoutBuilder` o `MediaQuery.sizeOf`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Usa `MediaQuery.sizeOf(context)` en lugar de `MediaQuery.of(context).size`. El primero solo redibuja tu widget cuando cambia el tamaño; el segundo lo redibuja ante cualquier cambio, como que aparezca el teclado.",
      },
      { type: "h2", text: "El área segura y el teclado" },
      {
        type: "p",
        text: "Los teléfonos modernos tienen muescas, cámaras en la pantalla y una barra de gestos abajo. `SafeArea` agrega el margen necesario para que tu contenido no quede tapado. `Scaffold` ya lo maneja para su barra superior, pero si dibujas a pantalla completa, envuelve el contenido en `SafeArea`.",
      },
      {
        type: "compare",
        caption: "Qué revisar para que la app se sienta nativa en cualquier pantalla",
        columns: ["Síntoma", "Solución"],
        rows: [
          { label: "Texto tapado por la muesca", values: ["Contenido debajo de la cámara", "`SafeArea`"] },
          { label: "Todo estirado en tablet", values: ["Una columna gigante", "`LayoutBuilder` con dos paneles o un ancho máximo"] },
          { label: "Barra inferior en pantalla ancha", values: ["Botones lejísimos entre sí", "`NavigationRail` al costado"] },
          { label: "El teclado tapa el campo", values: ["No se ve lo que escribes", "Scroll con `SingleChildScrollView`"] },
        ],
      },
      { type: "h2", text: "Accesible para todas las personas" },
      {
        type: "list",
        items: [
          "**Letra grande:** el usuario puede agrandar el texto del sistema. No fijes altos que corten texto y prueba tu app con la letra al 200%.",
          "**Áreas táctiles:** todo lo que se toca debe medir al menos 48x48. Los botones de Material ya lo cumplen; los `GestureDetector` propios, no.",
          "**Lector de pantalla:** un ícono solo no dice nada. Ponle `tooltip` a los `IconButton` o envuelve con `Semantics(label: ...)`.",
          "**Contraste:** los pares `on*` del tema ya lo cuidan.",
        ],
      },
      {
        type: "term",
        term: "Lector de pantalla",
        definition: "una función del sistema (TalkBack en Android, VoiceOver en iOS) que lee en voz alta lo que hay en pantalla para personas con poca o ninguna visión.",
      },
      {
        type: "try",
        prompt: "Activa el lector de pantalla de tu teléfono y recorre una app que uses. Después piensa: un `IconButton` con un ícono de papelera y sin `tooltip`, ¿qué escucharía la persona? ¿Cómo lo arreglas?",
        answer: "Escucharía algo como «botón», sin saber qué hace. Se arregla con `IconButton(tooltip: 'Eliminar pedido', icon: const Icon(Icons.delete), onPressed: ...)`: el `tooltip` también se usa como etiqueta para el lector. Para widgets propios, `Semantics(label: 'Eliminar pedido', button: true, child: ...)`.",
      },
      {
        type: "check",
        question: "Una tarjeta tiene `height: 80` fijo y un título de dos líneas. Con la letra del sistema al 200%, el título se corta. ¿Cuál es la mejor solución?",
        options: [
          "Ignorar la letra del sistema con un `textScaler` fijo en 1.",
          "Quitar el alto fijo y dejar que la tarjeta mida lo que necesite su contenido.",
          "Subir el alto a 160 para todas las tarjetas, así entra cualquier tamaño de letra.",
        ],
        answer: 1,
        explanation: "Si la tarjeta mide según su contenido, se adapta a cualquier tamaño de letra. Desactivar el escalado deja afuera a quien lo necesita, y un alto mayor fijo desperdicia espacio a la mayoría y puede seguir cortando.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus pantallas ya se ven bien en cualquier tamaño. Ahora hay que unirlas: pasar de la lista al detalle, volver atrás y abrir una pantalla concreta desde un enlace. Eso es la navegación.",
      },
    ],
    keyTakeaways: [
      "Decide el diseño por el espacio disponible (`LayoutBuilder`, `MediaQuery.sizeOf`), no por el tipo de dispositivo.",
      "`SafeArea` evita que la muesca o la barra de gestos tapen tu contenido.",
      "Prueba con letra grande, sin altos fijos, y con áreas táctiles de al menos 48x48.",
      "Etiqueta íconos con `tooltip` o `Semantics` para los lectores de pantalla.",
    ],
  },
  {
    slug: "flutter-navegacion-pila-y-go-router",
    title: "Navegar entre pantallas: la pila y go_router",
    summary: "Cómo funciona la pila de pantallas con Navigator, cómo configurar go_router con rutas y parámetros, y cuándo usar go o push.",
    skillId: "flutter",
    level: "intermedio",
    minutes: 9,
    module: "Navegar, formularios y datos",
    objective: "navegar con `Navigator` y go_router, elegir entre `go` y `push`, y leer parámetros de una ruta.",
    blocks: [
      {
        type: "p",
        text: "En una tienda online tocas un producto y se abre su detalle. Tocas «atrás» y vuelves a la lista. Un amigo te manda un enlace a ese producto: lo abres y la app tiene que mostrar el detalle directo, y que «atrás» te lleve al inicio, no que cierre la app.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una pila de platos. Cada pantalla nueva es un plato que pones arriba; «atrás» saca el de arriba y ves el de abajo. Solo ves el plato superior, pero los de abajo siguen ahí, tal como los dejaste.",
      },
      {
        type: "term",
        term: "Ruta",
        definition: "una pantalla dentro de la navegación. Flutter guarda las rutas abiertas en una pila: la de arriba es la que ves.",
      },
      { type: "h2", text: "La pila con Navigator" },
      {
        type: "code",
        lang: "dart",
        code: `// Apilar una pantalla y esperar lo que devuelva
final talle = await Navigator.of(context).push<String>(
  MaterialPageRoute(builder: (_) => const SelectorTalle()),
);

// Desde SelectorTalle: cerrar devolviendo un valor
Navigator.of(context).pop('M');

// Reemplazar la pantalla actual (después del login no quieres volver a él)
Navigator.of(context).pushReplacement(MaterialPageRoute(builder: (_) => const Inicio()));

// Volver hasta la primera pantalla
Navigator.of(context).popUntil((ruta) => ruta.isFirst);`,
      },
      {
        type: "list",
        items: [
          "`push` pone una pantalla encima; con `await` recibes lo que la otra devuelva con `pop`.",
          "`pop` saca la de arriba. En la última pantalla no hay nada debajo a lo que volver.",
          "`pushReplacement` cambia la de arriba por otra; `popUntil` saca pantallas hasta cumplir una condición.",
        ],
      },
      {
        type: "check",
        question: "La pila es `Inicio > Carrito > Pago`. Al pagar llamas a `pushReplacement` con la pantalla `Gracias`. ¿Qué queda y adónde lleva «atrás»?",
        options: [
          "`Inicio > Carrito > Pago > Gracias`; atrás vuelve a Pago.",
          "`Inicio > Carrito > Gracias`; atrás vuelve al Carrito.",
          "Solo `Gracias`; atrás cierra la app.",
        ],
        answer: 1,
        explanation: "`pushReplacement` cambia solo la pantalla de arriba: Pago se reemplaza por Gracias. Las de abajo siguen ahí. Así el usuario no puede volver a la pantalla de pago y pagar dos veces.",
      },
      { type: "h2", text: "Rutas por URL con go_router" },
      {
        type: "p",
        text: "`Navigator` sirve para flujos simples, pero no sabe nada de direcciones como `/productos/42`. Para enlaces, web y rutas protegidas, el estándar es **go_router**, un paquete mantenido por el equipo de Flutter. Describes las rutas una vez y navegas por dirección.",
      },
      {
        type: "code",
        lang: "dart",
        code: `final router = GoRouter(
  routes: [
    GoRoute(
      path: '/',
      builder: (context, state) => const InicioPage(),
      routes: [
        GoRoute(
          path: 'productos/:id', // hija: queda /productos/42
          builder: (context, state) => ProductoPage(id: state.pathParameters['id']!),
        ),
      ],
    ),
  ],
);
// En MaterialApp.router(routerConfig: router, ...)`,
      },
      {
        type: "term",
        term: "Parámetro de ruta",
        definition: "una parte variable de la dirección, marcada con dos puntos. En `/productos/:id`, al abrir `/productos/42`, `id` vale `'42'`.",
      },
      {
        type: "p",
        text: "Como la ruta del producto es hija de `/`, al abrir `/productos/42` go_router arma la pila completa: Inicio abajo y el producto arriba. Por eso «atrás» lleva al inicio. Los parámetros siempre llegan como texto: si esperas un número, conviértelo y valídalo.",
      },
      { type: "h2", text: "go o push" },
      {
        type: "compare",
        caption: "Las dos formas de navegar con go_router",
        columns: ["context.go('/productos/42')", "context.push('/productos/42')"],
        rows: [
          { label: "Qué hace con la pila", values: ["La reemplaza por la que describe la URL", "Apila encima de la actual"] },
          { label: "Si la pila era Inicio > Ofertas", values: ["Queda Inicio > Producto 42", "Queda Inicio > Ofertas > Producto 42"] },
          { label: "Úsalo para", values: ["Ir a otra sección, como un deep link", "Una pantalla temporal de la que esperas volver o un resultado"] },
        ],
      },
      {
        type: "try",
        prompt: "La pila es `/`. Haces `push productos`, `push detalle`, `pop` y después `go /perfil/editar`. Escribe cómo queda la pila después de cada paso.",
        answer: "`/ > productos`, luego `/ > productos > detalle`, luego `/ > productos`, y al final `/ > perfil > editar`. El `go` descarta todo lo anterior y arma la pila según la URL: la raíz y un nivel por cada parte de la dirección.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `go` para abrir un selector y esperar un resultado. `go` reemplaza la pila, así que al cerrar no hay a dónde volver con el valor. Para eso es `push`, que se puede esperar con `await`.",
      },
      {
        type: "check",
        question: "Un enlace de una campaña de mail abre `/productos/42`. Con go_router bien configurado, ¿qué pasa al tocar «atrás»?",
        options: [
          "La app se cierra, porque se abrió directo en el producto y no hay ninguna pantalla debajo.",
          "Vuelve al Inicio, porque go_router armó la pila Inicio > Producto a partir de la URL.",
          "Vuelve a la pantalla que el usuario vio la última vez que usó la app.",
        ],
        answer: 1,
        explanation: "Como la ruta del producto es hija de `/`, go_router construye toda la pila de la URL. El usuario no queda atrapado y «atrás» lo lleva a un lugar con sentido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Falta resolver tres cosas que tiene cualquier app real: impedir que alguien sin sesión entre a su perfil, una barra de pestañas que recuerde dónde estabas en cada una y avisar antes de salir de un formulario sin guardar.",
      },
    ],
    keyTakeaways: [
      "La navegación es una pila: `push` apila, `pop` saca y `pushReplacement` cambia la de arriba.",
      "go_router describe las rutas por URL y arma la pila completa al abrir un enlace.",
      "`go` reemplaza la pila según la URL; `push` apila y permite esperar un resultado.",
      "Los parámetros de ruta llegan como texto: conviértelos y valídalos.",
    ],
    practice: ["flutter-pila-de-navegacion"],
  },
  {
    slug: "flutter-go-router-redirecciones-y-pestanas",
    title: "Rutas protegidas, pestañas y botón atrás",
    summary: "Protege rutas con redirect, arma una barra de pestañas que conserva el estado con StatefulShellRoute y controla el botón atrás con PopScope.",
    skillId: "flutter",
    level: "intermedio",
    minutes: 8,
    module: "Navegar, formularios y datos",
    objective: "proteger rutas con `redirect`, armar pestañas que conservan su estado y controlar el botón atrás con `PopScope`.",
    blocks: [
      {
        type: "p",
        text: "Tu app de banco tiene tres problemas. Alguien sin sesión abre un enlace a `/cuenta` y ve la pantalla vacía. Al pasar de la pestaña «Movimientos» a «Tarjetas» y volver, la lista vuelve al principio. Y quien está a mitad de una transferencia toca «atrás» por error y pierde todo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la recepción de un edificio. Antes de que subas, el guardia revisa si tienes credencial; si no, te manda a registrarte. `redirect` es ese guardia: revisa cada navegación antes de mostrar la pantalla. Pero ojo: el guardia de la entrada no reemplaza la cerradura de cada oficina.",
      },
      { type: "h2", text: "Redirecciones: el guardia de la entrada" },
      {
        type: "code",
        lang: "dart",
        code: `GoRouter(
  refreshListenable: auth, // vuelve a evaluar cuando inicia o cierra sesión
  redirect: (context, state) {
    final logueado = auth.usuario != null;
    final enLogin = state.matchedLocation == '/login';
    if (!logueado && !enLogin) return '/login';
    if (logueado && enLogin) return '/';
    return null; // null = dejar pasar
  },
  routes: [/* ... */],
);`,
      },
      {
        type: "list",
        items: [
          "`redirect` se ejecuta en cada navegación, también al abrir un enlace.",
          "Devuelve la dirección a la que mandar al usuario, o `null` para dejarlo pasar.",
          "`refreshListenable` recibe un objeto que avisa cambios (como el estado de la sesión) y vuelve a evaluar la ruta actual.",
        ],
      },
      {
        type: "check",
        question: "Quitas la condición `!enLogin` y dejas `if (!logueado) return '/login';`. ¿Qué pasa cuando alguien sin sesión abre la app?",
        options: [
          "Va al login normalmente, porque go_router ya está en esa ruta.",
          "Entra en un bucle: el login también se redirige al login, una y otra vez.",
          "Ve la pantalla de inicio vacía, sin datos ni botón de login.",
        ],
        answer: 1,
        explanation: "La redirección también se evalúa al llegar a `/login`. Sin la condición que lo excluye, `/login` redirige a `/login` para siempre. Siempre deja una salida para la ruta de destino.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`redirect` mejora la experiencia, pero no es seguridad: alguien puede llamar a tu API sin pasar por la app. Quien decide si un usuario puede ver la cuenta es el servidor, en cada pedido. Y trata todo lo que llega por un enlace como dato no confiable: valida los parámetros.",
      },
      { type: "h2", text: "Pestañas que recuerdan dónde estabas" },
      {
        type: "p",
        text: "En las apps nativas, cada pestaña de la barra inferior tiene su propia pila y recuerda el scroll. Con go_router lo logras con `StatefulShellRoute.indexedStack`: cada rama es una pestaña con sus rutas, y todas quedan vivas mientras cambias entre ellas.",
      },
      {
        type: "code",
        lang: "dart",
        code: `StatefulShellRoute.indexedStack(
  builder: (context, state, shell) => Scaffold(
    body: shell, // la pestaña activa
    bottomNavigationBar: NavigationBar(
      selectedIndex: shell.currentIndex,
      onDestinationSelected: shell.goBranch,
      destinations: const [
        NavigationDestination(icon: Icon(Icons.list), label: 'Movimientos'),
        NavigationDestination(icon: Icon(Icons.credit_card), label: 'Tarjetas'),
      ],
    ),
  ),
  branches: [ramaMovimientos, ramaTarjetas], // StatefulShellBranch con sus GoRoute
)`,
      },
      {
        type: "term",
        term: "Shell",
        definition: "la parte de la interfaz que queda fija mientras cambia el contenido, como la barra de pestañas de abajo.",
      },
      {
        type: "try",
        prompt: "En la pestaña Movimientos entras al detalle de un pago. Cambias a Tarjetas y vuelves a Movimientos. Con `StatefulShellRoute.indexedStack`, ¿qué ves? ¿Y si cada pestaña fuera un `go` a una ruta suelta?",
        answer: "Con `StatefulShellRoute` vuelves al detalle del pago, con la lista debajo y su scroll intacto: cada rama conserva su pila. Con un `go` a rutas sueltas, cada cambio reemplaza toda la pila y vuelves al inicio de Movimientos, sin el detalle.",
      },
      { type: "h2", text: "Controlar el botón atrás" },
      {
        type: "p",
        text: "Para un formulario a medio llenar, envuelve la pantalla en `PopScope`. Con `canPop: false` el gesto o botón atrás no cierra la pantalla, y en `onPopInvokedWithResult` decides qué hacer, como preguntar si quiere descartar los cambios.",
      },
      {
        type: "code",
        lang: "dart",
        code: `PopScope(
  canPop: !_hayCambios, // sin cambios, atrás funciona normal
  onPopInvokedWithResult: (didPop, result) async {
    if (didPop) return; // ya salió: nada que hacer
    final salir = await confirmarDescartar(context); // tu diálogo
    if (salir && context.mounted) Navigator.of(context).pop();
  },
  child: formulario,
)`,
      },
      {
        type: "check",
        question: "Un compañero bloquea el botón atrás con `canPop: false` en todas las pantallas «para que nadie se salga por error». ¿Qué opinas?",
        options: [
          "Bien: así nadie pierde datos por un toque accidental, y el usuario siempre puede salir con los botones que pone la propia app.",
          "Mal: el usuario queda atrapado y la app se siente rota. Solo se bloquea donde hay algo que perder, como cambios sin guardar.",
          "Da igual, porque el sistema operativo ignora `canPop` y el gesto atrás de Android y iOS siempre cierra la pantalla.",
        ],
        answer: 1,
        explanation: "Atrás es un gesto que el usuario espera que funcione. Bloquearlo siempre frustra. `PopScope` se usa puntualmente, cuando salir tiene una consecuencia, y conviene preguntar en lugar de bloquear sin explicación.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya mencionamos los formularios varias veces. Son donde más se nota la calidad de una app: el teclado correcto, errores claros y un botón que no envía dos veces. Es lo próximo.",
      },
    ],
    keyTakeaways: [
      "`redirect` revisa cada navegación; devuelve otra dirección o `null` para dejar pasar.",
      "Evita bucles: la ruta de destino de la redirección no debe redirigirse a sí misma.",
      "`StatefulShellRoute.indexedStack` da pestañas que conservan su pila y su estado.",
      "`PopScope` controla el botón atrás; úsalo solo donde salir tiene consecuencias.",
    ],
  },
  {
    slug: "flutter-formularios-y-validacion",
    title: "Formularios y validación",
    summary: "Construye formularios con Form y TextFormField: validadores, el teclado correcto, foco que avanza, controllers liberados y sin doble envío.",
    skillId: "flutter",
    level: "intermedio",
    minutes: 9,
    module: "Navegar, formularios y datos",
    objective: "construir un formulario con `Form` y `TextFormField`, validar campos, liberar controllers y evitar el doble envío.",
    blocks: [
      {
        type: "p",
        text: "Una app de registro: el usuario escribe el correo con el teclado de letras porque no apareció el de correo, se equivoca, toca «Crear cuenta», no pasa nada, lo toca tres veces más y al final se crean tres cuentas. Cada uno de esos problemas tiene una solución concreta en Flutter.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la ventanilla de un trámite. Antes de aceptar tu formulario en papel, la persona revisa cada casilla y te marca con lápiz las que están mal. No te lo devuelve todo tachado: te dice qué casilla corregir. Un `Form` hace eso con cada campo.",
      },
      { type: "h2", text: "Form, campos y validadores" },
      {
        type: "term",
        term: "Validador",
        definition: "una función que recibe lo que escribió el usuario y devuelve `null` si está bien, o el mensaje de error a mostrar debajo del campo.",
      },
      {
        type: "code",
        lang: "dart",
        code: `final _formKey = GlobalKey<FormState>(); // campo del State

Form(
  key: _formKey,
  autovalidateMode: AutovalidateMode.onUserInteraction,
  child: TextFormField(
    controller: _correo,
    decoration: const InputDecoration(labelText: 'Correo'),
    keyboardType: TextInputType.emailAddress, // teclado con @
    autofillHints: const [AutofillHints.email],
    validator: (v) => (v == null || !v.contains('@')) ? 'Escribe un correo válido' : null,
  ),
)`,
      },
      {
        type: "list",
        items: [
          "La `GlobalKey<FormState>` te da acceso al formulario desde afuera: `_formKey.currentState!.validate()` corre todos los validadores.",
          "`onUserInteraction` muestra errores mientras escribe, pero solo después de que tocó el campo.",
          "`keyboardType` elige el teclado y `autofillHints` deja que el sistema complete datos guardados.",
        ],
      },
      {
        type: "check",
        question: "Un validador de contraseña devuelve `''` (texto vacío) cuando la contraseña es válida. ¿Qué pasa?",
        options: [
          "Funciona bien: el texto vacío no se ve, así que el campo queda sin mensaje de error.",
          "El formulario nunca es válido: cualquier valor distinto de `null` cuenta como error.",
          "Flutter lanza una excepción, porque el validador debe devolver un `bool`.",
        ],
        answer: 1,
        explanation: "Para el `Form`, solo `null` significa «válido». Un texto vacío es un error con mensaje vacío: no se ve nada, pero `validate()` devuelve `false` y el usuario no puede avanzar sin saber por qué.",
      },
      { type: "h2", text: "Enviar una sola vez" },
      {
        type: "code",
        lang: "dart",
        code: `Future<void> _enviar() async {
  if (!_formKey.currentState!.validate()) return; // muestra los errores
  setState(() => _enviando = true);
  try {
    await auth.registrar(_correo.text.trim(), _clave.text);
    if (!mounted) return;
    context.go('/bienvenida');
  } finally {
    if (mounted) setState(() => _enviando = false);
  }
}
// FilledButton(onPressed: _enviando ? null : _enviar, ...)`,
        caption: "onPressed en null deshabilita el botón mientras se envía.",
      },
      {
        type: "p",
        text: "El estado `_enviando` resuelve las tres cuentas duplicadas: mientras espera al servidor, el botón está deshabilitado. El `finally` lo vuelve a habilitar pase lo que pase, y `mounted` evita tocar una pantalla que ya no existe.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La validación en la app es para que el usuario no se equivoque, no para proteger nada. Cualquiera puede llamar a tu API sin pasar por la app. El servidor tiene que validar todo de nuevo, y la app debe mostrar los errores que el servidor devuelva, como «ese correo ya está registrado».",
      },
      { type: "h2", text: "Teclado, foco y limpieza" },
      {
        type: "list",
        items: [
          "`textInputAction: TextInputAction.next` hace que la tecla del teclado pase al siguiente campo; `done` lo cierra.",
          "`onFieldSubmitted` en el último campo puede llamar a `_enviar` para enviar desde el teclado.",
          "`inputFormatters`, como `FilteringTextInputFormatter.digitsOnly`, impiden escribir lo que no corresponde.",
          "Cada `TextEditingController` o `FocusNode` que creas se libera en `dispose`.",
        ],
      },
      {
        type: "try",
        prompt: "Piensa en un formulario de envío: nombre, teléfono, código postal y dirección. Para cada campo, elige `keyboardType` y `textInputAction`, y una regla de validación.",
        answer: "Nombre: `TextInputType.name`, `next`, obligatorio. Teléfono: `TextInputType.phone`, `next`, solo dígitos y largo mínimo. Código postal: según el país, puede tener letras (en Argentina, por ejemplo, el formato nuevo las tiene), así que no siempre conviene el teclado numérico; `next`. Dirección: `TextInputType.streetAddress`, `done`, obligatorio. El último campo envía con `onFieldSubmitted`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Escribe los validadores como funciones sueltas, fuera del widget, por ejemplo `String? validarCorreo(String? v)`. Así los reutilizas en varios formularios y los pruebas en milisegundos con un test unitario, sin abrir ninguna pantalla.",
      },
      {
        type: "check",
        question: "Un usuario toca «Crear cuenta» y la red tarda 8 segundos. Mientras tanto, vuelve atrás. Tu `_enviar` no revisa `mounted`. ¿Qué puede pasar cuando llega la respuesta?",
        options: [
          "Nada: Flutter ignora el código que queda pendiente de una pantalla que ya se cerró.",
          "Un error al llamar a `setState` o usar `context` de un `State` que ya fue destruido.",
          "La cuenta no se crea, porque la petición se cancela al volver atrás.",
        ],
        answer: 1,
        explanation: "La cuenta se crea igual en el servidor, pero el código que sigue al `await` corre sobre un `State` desechado. `setState` después de `dispose` lanza un error, y usar su `context` es inseguro. Por eso `if (!mounted) return;` después de cada `await`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu formulario llama a `auth.registrar`, que habla con un servidor. Es momento de ver cómo se pide algo a una API desde Flutter: peticiones HTTP, errores de red y cómo convertir el JSON que llega en datos con tipos.",
      },
    ],
    keyTakeaways: [
      "`Form` con una `GlobalKey<FormState>` valida todos los campos con `validate()`.",
      "Un validador devuelve `null` si el valor es válido o el mensaje de error.",
      "Deshabilita el botón mientras envías y revisa `mounted` después de cada `await`.",
      "La validación del cliente es experiencia de usuario; el servidor valida de nuevo.",
    ],
  },
  {
    slug: "flutter-red-y-json",
    title: "Pedir datos a una API: HTTP y JSON",
    summary: "Llama a una API REST desde Flutter con el paquete http, pon timeouts, maneja errores de red y convierte el JSON en modelos con tipos.",
    skillId: "flutter",
    level: "intermedio",
    minutes: 8,
    module: "Navegar, formularios y datos",
    objective: "llamar a una API REST con timeout y manejo de errores, y convertir el JSON en un modelo tipado.",
    blocks: [
      {
        type: "p",
        text: "Tu app de clima muestra la temperatura que le pide a un servidor. En el subte no hay señal y la pantalla queda cargando para siempre. Otro día el servidor cambia un campo y la app se cierra con un error rojo que nadie entiende. Hablar con una API es fácil; hacerlo bien tiene sus reglas.",
      },
      {
        type: "term",
        term: "JSON",
        definition: "el formato de texto en que la mayoría de las APIs mandan datos, con llaves y pares nombre-valor: `{\"ciudad\": \"Lima\", \"temp\": 18}`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Pedir datos a una API es como hacer un pedido por teléfono a un restaurante. No te quedas congelado al lado del teléfono: sigues con lo tuyo y te avisan cuando llega. Pero pones un límite: si en 40 minutos no llegó, llamas para reclamar. Ese límite es el timeout.",
      },
      { type: "h2", text: "Una petición bien hecha" },
      {
        type: "code",
        lang: "dart",
        code: `import 'dart:convert';
import 'package:http/http.dart' as http;

Future<Clima> cargarClima(String ciudad) async {
  final respuesta = await http
      .get(Uri.https('api.ejemplo.com', '/clima', {'ciudad': ciudad}))
      .timeout(const Duration(seconds: 10)); // nunca esperar para siempre
  if (respuesta.statusCode != 200) {
    throw ApiException(respuesta.statusCode);
  }
  return Clima.fromJson(jsonDecode(respuesta.body) as Map<String, dynamic>);
}`,
      },
      {
        type: "list",
        items: [
          "`await` espera la respuesta sin congelar la pantalla: Flutter sigue dibujando mientras tanto.",
          "`Uri.https` arma la dirección y codifica los parámetros, como una ciudad con espacios.",
          "`timeout` corta la espera con una `TimeoutException` si el servidor no responde.",
          "Un código distinto de 200 es un error del servidor: lánzalo con un tipo propio.",
        ],
      },
      {
        type: "check",
        question: "La petición no tiene `timeout` y el usuario está en un lugar con señal muy débil. ¿Qué es lo más probable?",
        options: [
          "La app se cierra al instante con un error de red, porque no hay señal suficiente.",
          "La pantalla puede quedar cargando muchísimo tiempo, sin error ni datos.",
          "Flutter reintenta solo hasta que la petición funcione.",
        ],
        answer: 1,
        explanation: "Sin un límite, la petición puede quedar esperando mucho tiempo y el usuario no sabe si esperar o salir. Con `timeout` obtienes un error claro y puedes mostrar «Sin conexión, reintenta». Flutter no reintenta por su cuenta.",
      },
      { type: "h2", text: "Del JSON a un modelo con tipos" },
      {
        type: "p",
        text: "`jsonDecode` devuelve un `Map<String, dynamic>`: un mapa donde cada valor puede ser cualquier cosa. Si lo usas así por toda la app, un error de tipeo en un nombre de campo recién aparece al ejecutar. La solución es convertirlo en una clase apenas llega.",
      },
      {
        type: "code",
        lang: "dart",
        code: `class Clima {
  const Clima({required this.ciudad, required this.temp});
  final String ciudad;
  final double temp;

  factory Clima.fromJson(Map<String, dynamic> json) => switch (json) {
        {'ciudad': String ciudad, 'temp': num temp} =>
            Clima(ciudad: ciudad, temp: temp.toDouble()),
        _ => throw FormatException('Clima inválido: $json'),
      };
}`,
        caption: "El switch con patrones comprueba que cada campo exista y tenga el tipo esperado.",
      },
      {
        type: "p",
        text: "El patrón `{'ciudad': String ciudad, 'temp': num temp}` solo coincide si el mapa tiene esos dos campos con esos tipos; si no, cae en `_` y lanza un `FormatException` con un mensaje claro. Usamos `num` porque el JSON puede mandar `18` o `18.5`. Para modelos grandes, paquetes como `json_serializable` generan este código.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca asumas que el servidor manda exactamente lo que esperas: campos nuevos, nulos o con otro tipo aparecen entre versiones. Un `fromJson` estricto falla en un solo lugar y con un mensaje claro, en vez de un `TypeError` en medio de una pantalla.",
      },
      { type: "h2", text: "Atrapar lo que puede fallar" },
      {
        type: "compare",
        caption: "Errores típicos al pedir datos y qué mostrarle al usuario",
        columns: ["Qué lo causa", "Qué mostrar"],
        rows: [
          { label: "`SocketException`", values: ["No hay internet", "«Sin conexión. Reintenta.»"] },
          { label: "`TimeoutException`", values: ["El servidor no respondió a tiempo", "«Está tardando. Reintenta.»"] },
          { label: "Tu `ApiException`", values: ["El servidor respondió con error", "Según el código: «no encontrado», «inicia sesión»…"] },
          { label: "`FormatException`", values: ["El JSON no tiene la forma esperada", "Un error genérico, y registrarlo para el equipo"] },
        ],
      },
      {
        type: "try",
        prompt: "La pantalla de perfil necesita el usuario y sus pedidos, que vienen de dos direcciones distintas. Si las pides una después de la otra, tardas el doble. ¿Cómo esperarías las dos a la vez?",
        answer: "Con records de Dart: `final (usuario, pedidos) = await (cargarUsuario(id), cargarPedidos(id)).wait;`. Las dos peticiones salen al mismo tiempo y esperas a que terminen ambas. Si una falla, el `await` lanza un error que puedes atrapar con `try/catch`.",
      },
      {
        type: "check",
        question: "¿Dónde conviene convertir el JSON en un objeto `Clima`?",
        options: [
          "En cada widget que muestra un dato del clima, así cada uno convierte solo los campos que necesita del JSON.",
          "En un solo lugar, en el borde de la app (la función que habla con la API), y el resto solo ve objetos `Clima`.",
          "No conviene convertirlo: el `Map` es más flexible y aguanta cambios en la API sin tener que tocar el modelo.",
        ],
        answer: 1,
        explanation: "Si conviertes en el borde, la validación está en un único lugar y el resto del código trabaja con tipos que el analizador revisa. Repartir `Map<String, dynamic>` por los widgets esparce los errores por toda la app.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes una función que devuelve un `Future<Clima>`. Ahora hay que mostrarlo en pantalla: un indicador mientras carga, un mensaje si falla y los datos cuando llegan, sin repetir la petición en cada redibujo.",
      },
    ],
    keyTakeaways: [
      "`await` espera la respuesta sin congelar la pantalla.",
      "Toda petición lleva `timeout`, y los códigos de error se convierten en excepciones propias.",
      "Convierte el JSON en clases con tipos en el borde de la app, con un `fromJson` estricto.",
      "Atrapa los errores de red y de formato y muestra un mensaje que el usuario entienda.",
    ],
  },
  {
    slug: "flutter-futurebuilder-streams-y-debounce",
    title: "Mostrar datos que llegan después: FutureBuilder, Stream y debounce",
    summary: "Muestra carga, error y datos con FutureBuilder sin repetir peticiones, escucha un Stream con StreamBuilder y aplica debounce a un buscador.",
    skillId: "flutter",
    level: "intermedio",
    minutes: 9,
    module: "Navegar, formularios y datos",
    objective: "mostrar carga, error y datos sin repetir peticiones, escuchar un `Stream` y aplicar debounce a una búsqueda.",
    blocks: [
      {
        type: "p",
        text: "Pusiste un buscador de productos que llama a la API en cada tecla. Alguien escribe «zapatillas» y salen 11 peticiones en dos segundos. Para peor, la respuesta de «zapa» llega después que la de «zapatillas» y pisa los resultados correctos. Y en otra pantalla, el perfil se vuelve a pedir cada vez que se redibuja.",
      },
      {
        type: "term",
        term: "Future",
        definition: "un valor que todavía no está, pero va a llegar (o va a fallar) más adelante, como la respuesta de una API.",
      },
      { type: "h2", text: "FutureBuilder sin la trampa" },
      {
        type: "p",
        text: "`FutureBuilder` dibuja según el estado de un `Future`: esperando, con error o con datos. La trampa es crear el `Future` dentro de `build`. Como `build` se repite, cada redibujo lanza una petición nueva. El `Future` se crea una vez y se guarda.",
      },
      {
        type: "code",
        lang: "dart",
        code: `class _PerfilPageState extends State<PerfilPage> {
  late final Future<Usuario> _usuario = cargarUsuario(widget.id); // una sola vez

  @override
  Widget build(BuildContext context) {
    return FutureBuilder(
      future: _usuario,
      builder: (context, snap) {
        if (snap.hasError) return const Text('No pudimos cargar el perfil');
        if (!snap.hasData) return const CircularProgressIndicator();
        return Text(snap.data!.nombre);
      },
    );
  }
}`,
      },
      {
        type: "check",
        question: "Escribes `FutureBuilder(future: cargarUsuario(id), ...)` directo en `build`, y la pantalla tiene una animación. ¿Qué pasa?",
        options: [
          "Nada raro: `FutureBuilder` recuerda la primera petición que recibió y la reutiliza en cada redibujo de la animación.",
          "Cada redibujo de la animación crea un `Future` nuevo: se repiten las peticiones y la pantalla vuelve a «cargando».",
          "La animación se detiene hasta que llegan los datos, porque `FutureBuilder` bloquea el redibujo mientras espera.",
        ],
        answer: 1,
        explanation: "`FutureBuilder` sigue al `Future` que le pasas. Si en cada `build` recibe uno nuevo, empieza de cero cada vez. Guardarlo en un campo `late final` (o en `initState`) hace que la petición salga una sola vez.",
      },
      { type: "h2", text: "Streams: datos que llegan muchas veces" },
      {
        type: "term",
        term: "Stream",
        definition: "una secuencia de valores que llegan con el tiempo, uno tras otro: mensajes de un chat, la posición GPS, cambios en una base de datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un `Future` es un paquete que llega una vez por correo. Un `Stream` es una suscripción a una revista: sigue llegando un número nuevo cada tanto hasta que la cancelas. Y si no la cancelas al mudarte, siguen llegando a una casa vacía.",
      },
      {
        type: "p",
        text: "En la interfaz, `StreamBuilder` funciona como `FutureBuilder`, pero se redibuja con cada valor nuevo. En código, te suscribes con `listen`, que devuelve una `StreamSubscription`: guárdala y cancélala en `dispose`. Los streams se transforman con `map`, `where` y `distinct`, que descarta un valor igual al anterior.",
      },
      {
        type: "check",
        question: "Una pantalla de chat hace `mensajes.listen(...)` en `initState` y nunca cancela. El usuario entra y sale del chat diez veces. ¿Qué pasa?",
        options: [
          "Nada: Flutter cancela las suscripciones al cerrar la pantalla, igual que hace con los widgets.",
          "Quedan diez suscripciones vivas recibiendo mensajes e intentando actualizar pantallas que ya no existen.",
          "El chat deja de recibir mensajes, porque un stream solo admite una suscripción a la vez.",
        ],
        answer: 1,
        explanation: "`listen` no se cancela solo. Cada visita suma una suscripción que sigue trabajando, gasta memoria y llama a `setState` sobre States destruidos. Guarda la suscripción y llama a `cancel()` en `dispose`. `StreamBuilder` lo hace por ti.",
      },
      { type: "h2", text: "Debounce: esperar a que termine de escribir" },
      {
        type: "p",
        text: "Para el buscador, la idea es no buscar en cada tecla, sino cuando el usuario hace una pausa. Cada vez que cambia el texto, cancelas el temporizador anterior y arrancas uno nuevo. Solo si pasan 300 milisegundos sin cambios, el temporizador vence y se busca.",
      },
      {
        type: "code",
        lang: "dart",
        code: `Timer? _debounce;

void _alCambiar(String texto) {
  _debounce?.cancel(); // una tecla nueva cancela la búsqueda pendiente
  _debounce = Timer(const Duration(milliseconds: 300), () {
    final q = texto.trim();
    if (q.length >= 2) _buscar(q); // muy corto: no vale la pena
  });
}

@override
void dispose() {
  _debounce?.cancel();
  super.dispose();
}`,
        caption: "Se conecta con TextField(onChanged: _alCambiar).",
      },
      {
        type: "try",
        prompt: "Con un debounce de 300 ms, alguien escribe «z» en 0 ms, «za» en 100 y «zap» en 250. En 600 ms borra la «p» y en 700 la vuelve a escribir. ¿Cuántas búsquedas salen y cuándo?",
        answer: "La primera sale a los 550 ms (250 + 300) con «zap»: las teclas anteriores se cancelaron antes de vencer. «za» en 600 se cancela en 700, porque pasaron solo 100 ms. «zap» en 700 vencería a los 1000 ms, pero es igual a la última búsqueda: si descartas repetidas (como `distinct` en un Stream), no sale. Total: una búsqueda.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Aun con debounce, una respuesta vieja puede llegar después de una nueva. Regla «la última gana»: guarda qué búsqueda es la más reciente y, cuando llega una respuesta, descártala si no es de esa búsqueda. Si no, los resultados de «zapa» pueden reemplazar a los de «zapatillas».",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora cada pantalla guarda sus propios datos. Pero el carrito de compras se ve en el detalle de producto, en la barra de arriba y en la pantalla de pago. ¿Dónde vive un dato que comparten muchas pantallas? Ese es el tema del estado compartido.",
      },
    ],
    keyTakeaways: [
      "Crea el `Future` una sola vez (campo `late final` o `initState`), nunca dentro de `build`.",
      "Un `Stream` entrega muchos valores; cancela tus suscripciones en `dispose`.",
      "Debounce: cada cambio reinicia un temporizador y solo se busca cuando hay una pausa.",
      "Descarta respuestas viejas: en una búsqueda, la última gana.",
    ],
    practice: ["flutter-debounce-busqueda"],
  },
  {
    slug: "flutter-estado-compartido-provider",
    title: "Estado compartido: elevar estado y Provider",
    summary: "Distingue estado efímero de estado de la app, eleva estado al ancestro común y compártelo con Provider y ChangeNotifier usando watch, read y select.",
    skillId: "flutter",
    level: "intermedio",
    minutes: 9,
    module: "Estado y arquitectura",
    objective: "distinguir estado efímero de estado de la app, elevar estado y compartirlo con Provider usando `watch`, `read` y `select`.",
    blocks: [
      {
        type: "p",
        text: "En una tienda, agregas un producto al carrito desde su detalle. El ícono del carrito arriba tiene que mostrar «3», y la pantalla de pago tiene que listar los tres productos. Si cada pantalla guarda su propio carrito con `setState`, cada una muestra algo distinto.",
      },
      {
        type: "compare",
        caption: "Los dos tipos de estado y dónde vive cada uno",
        columns: ["Estado efímero", "Estado de la app"],
        rows: [
          { label: "Quién lo usa", values: ["Un solo widget", "Varias pantallas"] },
          { label: "Ejemplos", values: ["Pestaña elegida, panel abierto", "Carrito, usuario con sesión, preferencias"] },
          { label: "Herramienta", values: ["`setState`", "Provider, Riverpod, BLoC"] },
        ],
      },
      { type: "h2", text: "Primer paso: elevar el estado" },
      {
        type: "p",
        text: "Si dos widgets hermanos necesitan el mismo dato, el dato sube al ancestro común, que lo pasa hacia abajo por el constructor junto con funciones para cambiarlo. Funciona bien con pocos niveles. Con diez niveles, pasar el carrito por cada constructor intermedio se vuelve imposible de mantener.",
      },
      {
        type: "term",
        term: "InheritedWidget",
        definition: "un widget que pone un dato a disposición de todos sus descendientes, sin pasarlo por cada constructor. `Theme.of(context)` funciona así.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el wifi de una casa. En lugar de tirar un cable a cada habitación (pasar el dato por constructores), pones un router en el living y cualquier dispositivo de la casa se conecta. Provider es ese router: cualquier widget de abajo puede «conectarse» al carrito.",
      },
      { type: "h2", text: "Provider con ChangeNotifier" },
      {
        type: "p",
        text: "**Provider** es un paquete que hace cómodo usar esa idea. Pones el carrito en una clase que extiende `ChangeNotifier`: cada vez que algo cambia, llama a `notifyListeners()` y los widgets que lo escuchan se redibujan.",
      },
      {
        type: "code",
        lang: "dart",
        code: `class Carrito extends ChangeNotifier {
  final _items = <String, int>{}; // id del producto → cantidad
  int get unidades => _items.values.fold(0, (a, b) => a + b);

  void agregar(String id) {
    _items.update(id, (n) => n + 1, ifAbsent: () => 1);
    notifyListeners(); // avisa a quienes escuchan
  }
}

// Arriba del árbol, una sola vez:
// ChangeNotifierProvider(create: (_) => Carrito(), child: const MiApp())`,
      },
      {
        type: "term",
        term: "ChangeNotifier",
        definition: "una clase de Flutter que guarda una lista de interesados y les avisa cuando llamas a `notifyListeners()`.",
      },
      { type: "h2", text: "Leer el carrito: watch, read y select" },
      {
        type: "code",
        lang: "dart",
        code: `// En build: escucha solo las unidades. Se redibuja si cambian.
final unidades = context.select<Carrito, int>((c) => c.unidades);

// En build: escucha todo el carrito.
final carrito = context.watch<Carrito>();

// En un callback: solo obtiene el objeto, no escucha.
onPressed: () => context.read<Carrito>().agregar(producto.id),`,
      },
      {
        type: "check",
        question: "El ícono del carrito usa `context.read<Carrito>().unidades` dentro de `build`. Agregas productos y el número no cambia. ¿Por qué?",
        options: [
          "Porque `notifyListeners` no avisa cuando cambia un número: solo cuando cambian listas o mapas dentro del modelo del carrito.",
          "Porque `read` obtiene el carrito sin suscribirse: el widget no se entera de los cambios. En `build` va `watch` o `select`.",
          "Porque falta llamar a `setState` después de agregar el producto, para que el ícono vuelva a ejecutar `build`.",
        ],
        answer: 1,
        explanation: "`read` es para callbacks: da el objeto una vez, sin escuchar. En `build` necesitas `watch` (escucha todo) o `select` (escucha una parte) para que el widget se redibuje con cada `notifyListeners`.",
      },
      {
        type: "try",
        prompt: "La pantalla de pago muestra la lista de productos, el total y un botón «Pagar». ¿Qué usarías en cada parte: `watch`, `select` o `read`?",
        answer: "La lista: `watch`, porque depende de todo el carrito. El total: `select((c) => c.total)`, así solo se redibuja si cambia el número. El botón «Pagar», dentro de `onPressed`: `read`, porque solo necesita llamar a un método al tocarlo, no redibujarse.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No mutes el estado desde afuera, por ejemplo modificando una lista pública del carrito: nadie llamaría a `notifyListeners` y la pantalla quedaría vieja. Expón los datos como solo lectura (`Map.unmodifiable`) y cámbialos solo con métodos que avisen.",
      },
      {
        type: "check",
        question: "Un equipo duda: «¿usamos Provider para todo, incluso para saber si un panel está abierto?». ¿Qué les recomiendas?",
        options: [
          "Sí, todo estado debe ir en Provider, así cualquier pantalla puede leerlo si algún día lo necesita.",
          "No: lo que usa un solo widget sigue con `setState`; Provider es para lo que comparten varias pantallas.",
          "No: Provider está deprecado y hoy se usa `setState` para todo, incluso para el carrito.",
        ],
        answer: 1,
        explanation: "Subir estado efímero a Provider agrega código y conexiones sin beneficio. La regla es usar la herramienta más simple que alcance: `setState` para lo local, estado compartido para lo que realmente se comparte.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Provider depende del árbol: si pides un provider que no está arriba, falla al ejecutar. Riverpod, del mismo autor, resuelve eso y además maneja carga y errores de datos asíncronos. Lo vas a ver en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Estado efímero con `setState`; estado de la app, compartido entre pantallas, con una solución dedicada.",
      "Elevar el estado al ancestro común es el primer paso; Provider evita pasarlo por cada constructor.",
      "`ChangeNotifier` avisa cambios con `notifyListeners()`.",
      "En `build` usa `watch` o `select`; en callbacks, `read`.",
    ],
  },
];

export default lessons;
