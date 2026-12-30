import type { Lesson } from "../../types";

/** Flutter: Primeros pasos y Construir pantallas (lecciones 1–8). Ver docs/curriculum/flutter.md */
const lessons: Lesson[] = [
  {
    slug: "flutter-que-es-y-tu-primera-app",
    title: "Qué es Flutter y tu primera app",
    summary: "Qué problema resuelve Flutter, cómo crear un proyecto con flutter create, ejecutarlo en un emulador y cambiarlo al instante con hot reload.",
    skillId: "flutter",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve Flutter, crear un proyecto con `flutter create`, ejecutarlo y usar hot reload.",
    blocks: [
      {
        type: "p",
        text: "Imagina que trabajas en una app de turnos para una clínica. Los pacientes usan Android y iPhone, y el equipo tiene dos personas. Escribir la app dos veces, una en Kotlin y otra en Swift, significa el doble de trabajo y el doble de errores. Flutter existe para ese problema.",
      },
      {
        type: "term",
        term: "Flutter",
        definition: "un kit de Google para crear interfaces: escribes la app una vez en Dart y funciona en Android, iOS, web y escritorio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en Flutter como una imprenta propia. Otras herramientas le piden a cada sistema que dibuje sus botones; Flutter trae su propia tinta y dibuja cada píxel él mismo. Por eso la app se ve igual en todos lados. Donde la comparación se rompe: para cosas como la cámara o los pagos, Flutter sí necesita pedirle ayuda al sistema.",
      },
      { type: "h2", text: "Tu primer proyecto" },
      {
        type: "p",
        text: "Instala el SDK de Flutter desde `flutter.dev` (trae Dart incluido) y ejecuta `flutter doctor`. Ese comando revisa tu computadora y te dice qué falta: Android Studio, un emulador, Xcode si usas Mac. Arregla lo que marque en rojo antes de seguir.",
      },
      {
        type: "code",
        lang: "bash",
        code: `flutter doctor                    # revisa qué falta instalar
flutter create --org com.clinica turnos
cd turnos
flutter run                       # compila y abre la app en el emulador`,
        caption: "`--org` define el identificador de la app en las tiendas (com.clinica.turnos).",
      },
      {
        type: "p",
        text: "El proyecto trae muchas carpetas. Las que importan hoy son dos: `lib/`, donde vive tu código Dart, y `pubspec.yaml`, donde declaras el nombre de la app y los paquetes que usa. Las carpetas `android/` e `ios/` contienen los proyectos nativos que Flutter arma por ti.",
      },
      {
        type: "check",
        question: "Ejecutas `flutter run` y aparece un error de que no hay ningún dispositivo. ¿Qué haces primero?",
        options: [
          "Reinstalar Flutter, porque la instalación está rota.",
          "Correr `flutter doctor` y abrir un emulador o conectar un teléfono.",
          "Borrar la carpeta `android/` y crear el proyecto de nuevo.",
        ],
        answer: 1,
        explanation: "`flutter run` necesita dónde abrir la app. `flutter doctor` te dice qué falta y, con un emulador abierto o un teléfono conectado, el comando ya tiene destino. Reinstalar o borrar carpetas no resuelve la falta de dispositivo.",
      },
      { type: "h2", text: "El código mínimo" },
      {
        type: "p",
        text: "Abre `lib/main.dart`, borra lo que trae y escribe esto. Es la app más chica posible: un texto centrado en una pantalla.",
      },
      {
        type: "code",
        lang: "dart",
        code: `import 'package:material_ui/material_ui.dart';

void main() => runApp(const MiApp()); // arranca la app con este widget como raíz

class MiApp extends StatelessWidget {
  const MiApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      home: Scaffold(body: Center(child: Text('Hola, clínica'))),
    );
  }
}`,
      },
      {
        type: "list",
        items: [
          "`main` es la entrada y `runApp` le entrega a Flutter el widget que ocupa toda la pantalla.",
          "`MaterialApp` configura la app (tema, navegación) y `Scaffold` arma la estructura típica de una pantalla.",
          "`Center` centra a su hijo y `Text` muestra el texto. Cada pieza va dentro de otra.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Los widgets de Material viven en el paquete `material_ui` (lo agregas con `flutter pub add material_ui`). Hasta Flutter 3.50 se importaban con `package:flutter/material.dart`, y vas a ver esa forma en muchos proyectos y tutoriales: funciona igual, pero está deprecada. `dart fix --apply --code=migrate_design_widgets` migra un proyecto viejo.",
      },
      { type: "h2", text: "Hot reload: cambiar sin reiniciar" },
      {
        type: "p",
        text: "Con la app abierta, cambia el texto y guarda el archivo (o presiona `r` en la terminal). En menos de un segundo ves el cambio, y la app no vuelve a la pantalla inicial: conserva lo que estabas viendo.",
      },
      {
        type: "term",
        term: "Hot reload",
        definition: "inyectar el código nuevo en la app que ya está corriendo, sin perder lo que había en pantalla. Con `R` (hot restart) la app arranca de cero.",
      },
      {
        type: "try",
        prompt: "Cambia `'Hola, clínica'` por tu nombre y guarda. Después cambia `Center` por `Align(alignment: Alignment.topLeft, child: ...)`. ¿Qué pasa en cada caso?",
        answer: "En los dos casos el cambio aparece casi al instante. Con `Center` el texto está en el medio; con `Align` y `topLeft` se va a la esquina superior izquierda. No hace falta volver a compilar: así se trabaja en Flutter todo el día.",
      },
      {
        type: "check",
        question: "Cambiaste el valor inicial de una variable que se asigna una sola vez al arrancar la app, guardaste y no ves el cambio. ¿Por qué?",
        options: [
          "Hot reload conserva el estado actual; para recalcular lo del arranque necesitas hot restart (`R`).",
          "Hot reload solo actualiza textos y colores; los cambios en variables necesitan reinstalar la app.",
          "El emulador tiene una versión vieja de Flutter que no aplica los cambios en variables hasta que lo actualizas.",
        ],
        answer: 0,
        explanation: "Hot reload mantiene lo que ya está en memoria y solo vuelve a dibujar. Lo que se calcula una vez al arrancar no se vuelve a ejecutar. Hot restart reinicia la app y sí lo recalcula.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En el código apareció varias veces la palabra widget. En Flutter, todo lo que ves en pantalla es un widget, y entender cómo se encajan es la base de todo lo demás. Eso es lo próximo.",
      },
    ],
    keyTakeaways: [
      "Flutter te deja escribir una sola app en Dart para Android, iOS, web y escritorio.",
      "`flutter doctor` revisa tu entorno; `flutter create` crea el proyecto y `flutter run` lo ejecuta.",
      "Tu código vive en `lib/` y las dependencias se declaran en `pubspec.yaml`.",
      "Hot reload aplica cambios al instante conservando el estado; hot restart arranca de cero.",
    ],
  },
  {
    slug: "flutter-widgets-y-el-arbol",
    title: "Todo es un widget",
    summary: "Cómo se arma una pantalla en Flutter: widgets dentro de widgets, el método build y cómo crear tu propio StatelessWidget reutilizable.",
    skillId: "flutter",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "leer un árbol de widgets, escribir un `StatelessWidget` propio y explicar qué hace `build`.",
    blocks: [
      {
        type: "p",
        text: "Mira la pantalla de una app de delivery: una barra arriba, una lista de restaurantes, cada uno con foto, nombre y precio. En Flutter, cada una de esas piezas es un widget. Y no solo lo que se ve: el espacio entre dos cosas o la alineación también son widgets.",
      },
      {
        type: "term",
        term: "Widget",
        definition: "la descripción de un pedazo de pantalla: un texto, un botón, un margen o una pantalla entera. Un widget no cambia: si algo debe verse distinto, se crea uno nuevo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como cajas de mudanza: una caja grande que dice «cocina» contiene cajas más chicas, y esas contienen los platos. Cada caja solo sabe qué tiene adentro. Una pantalla de Flutter es una caja que contiene otras cajas, hasta llegar a los textos e íconos.",
      },
      { type: "h2", text: "El árbol de widgets" },
      {
        type: "p",
        text: "Como cada widget contiene a otros, el resultado tiene forma de árbol: una raíz arriba y ramas que se abren hacia abajo. A cada widget de adentro se le dice hijo, y al de afuera, padre.",
      },
      {
        type: "diagram",
        caption: "La tarjeta de un restaurante: Card contiene un ListTile, que contiene la foto, el nombre y el precio.",
        layout: "nested",
        root: {
          label: "Card",
          sub: "la tarjeta con borde",
          children: [
            {
              label: "ListTile",
              sub: "fila con espacios para cada cosa",
              highlight: true,
              children: [
                { label: "leading: Image", sub: "la foto" },
                { label: "title: Text", sub: "el nombre" },
                { label: "trailing: Text", sub: "el precio" },
              ],
            },
          ],
        },
      },
      {
        type: "check",
        question: "Quieres agregar un espacio de 16 píxeles alrededor de un texto. En Flutter, ¿cómo se hace?",
        options: [
          "Se le pasa al `Text` una propiedad `margin: 16`, igual que a cualquier widget.",
          "Se envuelve el `Text` en otro widget, `Padding`, que agrega el espacio.",
          "Se edita el archivo de estilos de la app y se agrega el margen al texto.",
        ],
        answer: 1,
        explanation: "En Flutter casi todo se logra envolviendo: el texto no sabe de márgenes. `Padding(padding: EdgeInsets.all(16), child: Text(...))` es un widget padre que agrega el espacio. No hay CSS.",
      },
      { type: "h2", text: "Tu propio widget" },
      {
        type: "p",
        text: "Si la tarjeta de restaurante aparece en diez lugares, no la escribes diez veces. Creas tu propio widget y lo usas como cualquier otro. El tipo más simple es `StatelessWidget`: un widget que solo muestra los datos que le pasan.",
      },
      {
        type: "code",
        lang: "dart",
        code: `class TarjetaRestaurante extends StatelessWidget {
  const TarjetaRestaurante({super.key, required this.nombre, required this.envio});
  final String nombre;
  final int envio; // costo de envío en pesos
  @override
  Widget build(BuildContext context) {
    return Card(
      child: ListTile(
        leading: const Icon(Icons.restaurant),
        title: Text(nombre),
        trailing: Text('Envío \\$\$envio'),
      ),
    );
  }
}`,
        caption: "Se usa así: `TarjetaRestaurante(nombre: 'La Esquina', envio: 900)`.",
      },
      {
        type: "list",
        items: [
          "Los datos llegan por el constructor y se guardan en campos `final`: el widget no los cambia.",
          "`build` devuelve el árbol que dibuja esta pieza. Flutter lo llama cada vez que necesita pintarla.",
          "`const` delante de un widget le dice a Flutter que nunca cambia, y así puede reutilizarlo sin recrearlo.",
        ],
      },
      {
        type: "term",
        term: "BuildContext",
        definition: "la dirección de un widget dentro del árbol. Con ella, el widget puede preguntar cosas a sus ancestros, como el tema de colores o el tamaño de la pantalla.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`build` puede ejecutarse muchas veces por segundo, por ejemplo durante una animación. Nunca pidas datos a internet, crees temporizadores ni hagas cálculos pesados ahí adentro: se repetirían en cada pintada. En las próximas lecciones vas a ver dónde va ese trabajo.",
      },
      {
        type: "try",
        prompt: "Mira la pantalla de inicio de una app que uses (un banco, una red social). Elige una tarjeta o fila que se repita y describe su árbol: ¿qué widget la envuelve y qué hijos tiene?",
        answer: "Por ejemplo, un movimiento del banco: una `Card` o `ListTile` con un ícono a la izquierda (`leading`), una columna con el comercio y la fecha (`title` y `subtitle`) y el monto a la derecha (`trailing`). Si se repite, es candidata a ser tu propio `StatelessWidget`.",
      },
      {
        type: "check",
        question: "Tu widget `TarjetaRestaurante` tiene que mostrar el nombre en el color principal de la app. ¿De dónde sale ese color?",
        options: [
          "De un parámetro nuevo del constructor que todas las pantallas deben pasar.",
          "Del tema, consultándolo con `Theme.of(context)` dentro de `build`.",
          "De una variable global que se modifica al arrancar la app.",
        ],
        answer: 1,
        explanation: "El `BuildContext` permite preguntarle a los ancestros, y el tema es justamente un ancestro que todos pueden consultar. Pasarlo por constructor a cada tarjeta es repetitivo, y una variable global no se entera si cambia el modo oscuro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un `StatelessWidget` solo muestra lo que le dan. ¿Y si la pantalla tiene que cambiar cuando el usuario toca algo, como un botón de «me gusta»? Para eso existe el estado, y es el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "En Flutter todo lo visible (y también márgenes y alineaciones) es un widget.",
      "Los widgets se encajan unos dentro de otros y forman un árbol.",
      "Un `StatelessWidget` recibe datos por el constructor y los muestra en `build`.",
      "`build` puede ejecutarse muchas veces: debe ser rápido y sin efectos secundarios.",
    ],
  },
  {
    slug: "flutter-stateful-y-setstate",
    title: "Estado que cambia: StatefulWidget y setState",
    summary: "Cuándo un widget necesita estado, cómo se divide un StatefulWidget en dos clases y cómo setState vuelve a dibujar la pantalla.",
    skillId: "flutter",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "decidir cuándo un widget necesita estado y cambiar la pantalla con `setState`.",
    blocks: [
      {
        type: "p",
        text: "En una app de compras tocas el botón «+» y la cantidad pasa de 1 a 2. Parece simple, pero hay un problema: los widgets no cambian. Entonces, ¿quién recuerda que ahora hay 2 y quién avisa que hay que volver a dibujar?",
      },
      {
        type: "term",
        term: "Estado",
        definition: "los datos que pueden cambiar mientras la app está abierta y que afectan lo que se ve: una cantidad, si un panel está abierto, el texto escrito en un buscador.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un marcador de fútbol. El cartel con los nombres de los equipos no cambia (eso es el widget). El número de goles sí, y alguien lo guarda y lo actualiza cuando hay un gol (eso es el estado). Cada vez que cambia, el cartel se vuelve a mostrar con el número nuevo.",
      },
      { type: "h2", text: "Un widget en dos partes" },
      {
        type: "p",
        text: "Un `StatefulWidget` se escribe en dos clases. La primera es el widget en sí, que no cambia, igual que antes. La segunda es su `State`: un objeto que Flutter guarda aparte y que sobrevive cuando la pantalla se vuelve a dibujar.",
      },
      {
        type: "code",
        lang: "dart",
        code: `class Cantidad extends StatefulWidget {
  const Cantidad({super.key});
  @override
  State<Cantidad> createState() => _CantidadState();
}
class _CantidadState extends State<Cantidad> {
  int _unidades = 1; // el estado: vive aquí, no en el widget
  @override
  Widget build(BuildContext context) {
    return Row(children: [
      IconButton(icon: const Icon(Icons.add), onPressed: () => setState(() => _unidades++)),
      Text('$_unidades'),
    ]);
  }
}`,
      },
      {
        type: "list",
        items: [
          "`createState` crea el objeto `State` una sola vez, cuando el widget aparece en pantalla.",
          "El guion bajo de `_CantidadState` y `_unidades` los hace privados del archivo.",
          "`setState` recibe una función que cambia el dato y le avisa a Flutter que vuelva a llamar a `build`.",
        ],
      },
      {
        type: "diagram",
        caption: "Cada toque recorre el mismo ciclo: el dato cambia dentro de setState y Flutter vuelve a dibujar.",
        layout: "flow",
        nodes: [
          { label: "Toque en «+»", sub: "onPressed" },
          { label: "setState", sub: "_unidades pasa a 2", highlight: true },
          { label: "Flutter marca el widget", sub: "hay que redibujarlo" },
          { label: "build otra vez", sub: "Text('2')" },
        ],
      },
      {
        type: "check",
        question: "Escribes `onPressed: () => _unidades++` sin `setState`. Tocas el botón tres veces. ¿Qué ves?",
        options: [
          "El número sube a 4, porque la variable cambió y Flutter vigila los campos del `State`.",
          "El número sigue en 1: la variable cambió, pero nadie le avisó a Flutter que redibuje.",
          "La app se cierra con un error, porque `_unidades` no se puede cambiar fuera de `setState`.",
        ],
        answer: 1,
        explanation: "El dato sí cambia en memoria, pero Flutter no lo sabe y no vuelve a llamar a `build`. Por eso la pantalla queda vieja. Ese aviso es justamente lo que hace `setState`.",
      },
      { type: "h2", text: "¿Stateless o Stateful?" },
      {
        type: "p",
        text: "La regla es sencilla: si el widget solo muestra lo que recibe, es `StatelessWidget`. Si tiene que recordar algo propio que cambia por una acción del usuario o el paso del tiempo, es `StatefulWidget`. La mayoría de tus widgets van a ser del primer tipo.",
      },
      {
        type: "compare",
        caption: "Cómo elegir entre los dos tipos",
        columns: ["StatelessWidget", "StatefulWidget"],
        rows: [
          { label: "Qué guarda", values: ["Solo lo que recibe por el constructor", "Además, datos propios que cambian"] },
          { label: "Cómo cambia lo que se ve", values: ["Cuando el padre le pasa datos nuevos", "Con `setState` desde adentro"] },
          { label: "Ejemplos", values: ["Tarjeta de producto, título, ícono", "Contador, panel que se abre, casilla marcada"] },
        ],
      },
      {
        type: "try",
        prompt: "Para cada pieza de una app de música, decide si es stateless o stateful: la portada del álbum, el botón de reproducir/pausar, el nombre de la canción, la casilla de «me gusta».",
        answer: "La portada y el nombre solo muestran datos: stateless. El botón de reproducir/pausar y la casilla de «me gusta» cambian cuando los tocas: stateful (o reciben ese estado desde un widget de más arriba, como vas a ver más adelante).",
      },
      {
        type: "callout",
        tone: "tip",
        text: "`setState` vuelve a dibujar todo lo que devuelve ese `build`. Si un `StatefulWidget` es una pantalla entera y solo cambia un número, conviene sacar ese pedazo a su propio widget: así solo se redibuja lo que cambió.",
      },
      {
        type: "check",
        question: "Una pantalla de perfil muestra la foto y el nombre que llegan del servidor, y un botón «Seguir» que cambia a «Siguiendo» al tocarlo. ¿Cuál es el mejor diseño?",
        options: [
          "Toda la pantalla como `StatefulWidget` con `setState` para el botón.",
          "La pantalla como `StatelessWidget` y el botón como un `StatefulWidget` pequeño.",
          "Todo `StatelessWidget`; el botón cambia solo.",
        ],
        answer: 1,
        explanation: "Lo único que cambia por un toque es el botón. Si el estado vive ahí, cada toque redibuja solo el botón y no la foto ni el nombre. Un `StatelessWidget` no puede recordar el cambio por sí mismo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El `State` tiene una vida: nace cuando el widget aparece y muere cuando desaparece. En ese camino hay momentos clave para preparar cosas y para limpiarlas, y olvidarlos es una de las causas más comunes de errores en Flutter.",
      },
    ],
    keyTakeaways: [
      "El estado son los datos que cambian mientras la app está abierta y afectan lo que se ve.",
      "Un `StatefulWidget` se divide en el widget (inmutable) y su `State` (que recuerda).",
      "`setState` cambia el dato y avisa a Flutter que vuelva a llamar a `build`.",
      "Deja el estado en el widget más chico posible para redibujar solo lo necesario.",
    ],
  },
  {
    slug: "flutter-ciclo-de-vida-del-state",
    title: "El ciclo de vida de un State",
    summary: "Qué va en initState, didUpdateWidget, build y dispose, por qué hay que liberar recursos y cómo usar mounted después de un await.",
    skillId: "flutter",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "ubicar cada tarea en `initState`, `didUpdateWidget`, `build` o `dispose`, y evitar el error de usar `context` después de un `await`.",
    blocks: [
      {
        type: "p",
        text: "Tu app de delivery muestra un temporizador «tu pedido llega en 25 minutos» que baja cada segundo. El usuario sale de esa pantalla, pero el temporizador sigue corriendo de fondo, gastando batería e intentando dibujar algo que ya no existe. Pronto aparece un error rojo en la consola.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en alquilar un departamento. Al entrar, conectas la luz y el internet. Mientras vives ahí, lo usas. Al irte, das de baja los servicios; si no lo haces, siguen cobrándote. Un `State` hace lo mismo: prepara recursos al nacer y debe liberarlos al morir.",
      },
      {
        type: "term",
        term: "Ciclo de vida",
        definition: "los momentos por los que pasa un `State`, desde que aparece en pantalla hasta que se va. Flutter llama a un método distinto en cada momento.",
      },
      { type: "h2", text: "Los cuatro momentos que más usas" },
      {
        type: "diagram",
        caption: "Un State nace una vez, se redibuja muchas veces y muere una vez.",
        layout: "flow",
        nodes: [
          { label: "initState", sub: "una vez: preparar" },
          { label: "build", sub: "muchas veces: dibujar", highlight: true },
          { label: "didUpdateWidget", sub: "el padre mandó datos nuevos" },
          { label: "dispose", sub: "una vez: limpiar" },
        ],
      },
      {
        type: "code",
        lang: "dart",
        code: `class _CuentaRegresivaState extends State<CuentaRegresiva> {
  late int _segundos;
  Timer? _timer;
  @override
  void initState() {
    super.initState();
    _segundos = widget.minutos * 60; // widget.x lee los datos del widget
    _timer = Timer.periodic(const Duration(seconds: 1), (_) => setState(() => _segundos--));
  }
  @override
  void dispose() {
    _timer?.cancel(); // sin esto, el timer sigue vivo para siempre
    super.dispose();
  }
}`,
        caption: "Lo que se crea en initState se libera en dispose.",
      },
      {
        type: "list",
        items: [
          "`initState`: se ejecuta una sola vez. Aquí creas temporizadores, controllers y suscripciones.",
          "`build`: solo dibuja. Nada de crear cosas.",
          "`didUpdateWidget`: el padre te pasó datos nuevos, por ejemplo otros minutos; compara y ajusta.",
          "`dispose`: cancela, cierra y libera todo lo que creaste en `initState`.",
        ],
      },
      {
        type: "check",
        question: "Creas un `TextEditingController` (el objeto que maneja el texto de un campo) dentro de `build`. ¿Qué problema aparece?",
        options: [
          "Ninguno: `build` es el lugar indicado para crear objetos, porque Flutter guarda los que ya existían.",
          "Cada vez que se redibuja se crea un controller nuevo: el texto escrito se pierde y los viejos nunca se liberan.",
          "El campo de texto no aparece en pantalla, porque el controller todavía no está listo cuando se dibuja.",
        ],
        answer: 1,
        explanation: "`build` se repite muchas veces. Un controller creado ahí nace de nuevo en cada redibujo, vacío, y el anterior queda sin liberar. Se crea una vez en `initState` (o como campo) y se libera en `dispose`.",
      },
      { type: "h2", text: "El error de después del await" },
      {
        type: "p",
        text: "Ahora un caso muy común: tocas «Guardar», la app espera la respuesta del servidor con `await` y después muestra un mensaje. Pero mientras esperaba, el usuario volvió atrás. El `State` ya fue destruido, y usar su `context` o llamar a `setState` lanza un error.",
      },
      {
        type: "term",
        term: "mounted",
        definition: "una propiedad del `State` que vale `true` mientras el widget sigue en pantalla y `false` después de `dispose`.",
      },
      {
        type: "code",
        lang: "dart",
        code: `Future<void> _guardar() async {
  await api.guardarDireccion(_direccion); // puede tardar segundos
  if (!mounted) return; // el usuario ya se fue: no hagas nada más
  ScaffoldMessenger.of(context).showSnackBar(
    const SnackBar(content: Text('Dirección guardada')),
  );
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Regla práctica: después de cada `await` dentro de un `State`, revisa `mounted` antes de tocar `context` o `setState`. El analizador de Dart te avisa con la regla `use_build_context_synchronously` si lo olvidas: no ignores ese aviso.",
      },
      {
        type: "try",
        prompt: "Una pantalla de mapa se suscribe en `initState` a la ubicación GPS con `listen`, que devuelve una suscripción. ¿Qué tiene que pasar en `dispose`?",
        answer: "Hay que guardar la suscripción en un campo y llamar a `suscripcion.cancel()` en `dispose`, antes de `super.dispose()`. Si no, la app sigue recibiendo posiciones (y gastando batería) aunque el mapa ya no esté en pantalla.",
      },
      {
        type: "check",
        question: "Un widget `CuentaRegresiva(minutos: 25)` ya está en pantalla y el padre lo redibuja con `minutos: 40`. Tu código solo lee `widget.minutos` en `initState`. ¿Qué pasa?",
        options: [
          "El contador se reinicia solo con 40 minutos, porque Flutter vuelve a llamar a `initState` con el dato nuevo.",
          "Sigue con lo que tenía: `initState` no se vuelve a ejecutar. Hay que reaccionar en `didUpdateWidget`.",
          "Flutter crea un `State` nuevo cada vez que cambian los datos del widget, así que arranca de cero con 40.",
        ],
        answer: 1,
        explanation: "Flutter reutiliza el mismo `State` mientras el widget siga en el mismo lugar del árbol, así que `initState` no corre de nuevo. Para reaccionar al dato nuevo, compara `oldWidget.minutos` con `widget.minutos` en `didUpdateWidget`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes crear widgets con y sin estado. El siguiente paso es acomodarlos en pantalla, y ahí está la idea que más confunde a quien empieza con Flutter: cómo decide cada widget su tamaño.",
      },
    ],
    keyTakeaways: [
      "`initState` prepara una vez, `build` dibuja muchas veces y `dispose` limpia una vez.",
      "Todo timer, controller o suscripción creado en `initState` se libera en `dispose`.",
      "`didUpdateWidget` es donde reaccionas a datos nuevos del padre.",
      "Después de un `await`, revisa `mounted` antes de usar `context` o `setState`.",
    ],
  },
  {
    slug: "flutter-layout-restricciones",
    title: "Cómo decide Flutter el tamaño de cada widget",
    summary: "La regla de oro del layout en Flutter: las restricciones bajan, los tamaños suben y el padre posiciona. Con ella entiendes por qué un widget ignora tu tamaño.",
    skillId: "flutter",
    level: "principiante",
    minutes: 9,
    module: "Construir pantallas",
    objective: "predecir qué tamaño tendrá un widget aplicando «las restricciones bajan, los tamaños suben y el padre posiciona».",
    blocks: [
      {
        type: "p",
        text: "Escribes `Container(width: 100, height: 100, color: Colors.red)` esperando un cuadrado rojo chico. Ejecutas la app y la pantalla entera es roja. Le pediste 100 píxeles y no te hizo caso. No es un error de Flutter: es su regla de layout, y cuando la entiendes, deja de sorprenderte.",
      },
      {
        type: "term",
        term: "Restricciones (constraints)",
        definition: "los límites de tamaño que un padre le da a su hijo: un ancho mínimo y máximo, y un alto mínimo y máximo. El hijo tiene que elegir un tamaño dentro de ellos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una mudanza con un camión. El jefe le dice a cada ayudante: «tu caja puede medir entre 0 y 2 metros». El ayudante elige un tamaño dentro de ese rango y avisa cuánto mide. Después el jefe decide dónde ponerla en el camión. El ayudante nunca elige el lugar.",
      },
      { type: "h2", text: "La regla en tres pasos" },
      {
        type: "diagram",
        caption: "El padre manda límites hacia abajo, el hijo responde su tamaño hacia arriba y el padre lo ubica.",
        layout: "flow",
        nodes: [
          { label: "1. Restricciones bajan", sub: "padre → hijo: mín y máx" },
          { label: "2. Tamaño sube", sub: "hijo → padre: «mido esto»", highlight: true },
          { label: "3. El padre posiciona", sub: "decide dónde va el hijo" },
        ],
      },
      {
        type: "p",
        text: "La pantalla le da a la app restricciones exactas: mínimo y máximo iguales al tamaño del teléfono. Cuando el mínimo y el máximo coinciden se llaman restricciones estrictas, y el hijo no tiene opción. Por eso tu `Container` ocupó toda la pantalla: pidió 100, pero el rango permitido era solo uno.",
      },
      {
        type: "code",
        lang: "dart",
        code: `// Pantalla: restricciones estrictas. Mide toda la pantalla.
Container(width: 100, height: 100, color: Colors.red);

// Center afloja: mínimo 0, máximo la pantalla. Ahora sí mide 100x100.
Center(child: Container(width: 100, height: 100, color: Colors.red));

// El hijo pide 1000 de ancho, pero el máximo es 150: mide 150.
ConstrainedBox(
  constraints: const BoxConstraints(maxWidth: 150),
  child: Container(width: 1000, height: 50, color: Colors.blue),
);`,
        caption: "El hijo pide; las restricciones del padre tienen la última palabra.",
      },
      {
        type: "check",
        question: "Pones un `SizedBox(width: 500)` dentro de un padre que permite como máximo 300 de ancho. ¿Cuánto mide?",
        options: [
          "500, porque se lo pediste explícitamente y el tamaño fijo tiene prioridad sobre el padre.",
          "300, porque un hijo nunca puede salirse de las restricciones de su padre.",
          "0, porque el pedido es inválido y Flutter descarta el `SizedBox` sin avisar.",
        ],
        answer: 1,
        explanation: "El tamaño pedido se recorta al rango permitido. Con un máximo de 300, lo más que puede medir es 300. El pedido no se descarta: se ajusta al límite más cercano.",
      },
      { type: "h2", text: "Tres tipos de restricciones" },
      {
        type: "compare",
        caption: "Cómo se llaman según el rango que da el padre",
        columns: ["Rango", "Qué puede hacer el hijo"],
        rows: [
          { label: "Estrictas (tight)", values: ["mín = máx", "Nada: mide exactamente eso"] },
          { label: "Holgadas (loose)", values: ["mín = 0, máx = algo", "Elegir cualquier tamaño hasta el máximo"] },
          { label: "Sin límite (unbounded)", values: ["máx = infinito", "Medir lo que quiera, pero no «todo lo posible»"] },
        ],
      },
      {
        type: "p",
        text: "Las restricciones sin límite aparecen dentro de una lista con scroll o en el eje principal de una `Column`: hay espacio infinito hacia abajo. Ahí, pedir «ocupa todo el alto» no tiene sentido, y Flutter lanza un error. Lo vas a ver en detalle en las próximas lecciones.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: un widget que «no respeta» su `width` o `height`. Antes de cambiar números al azar, pregúntate qué restricciones le da su padre. Casi siempre son estrictas, y la solución es envolverlo en `Center` o `Align` para aflojarlas.",
      },
      {
        type: "try",
        prompt: "La pantalla mide 400x800. Escribes `Padding(padding: EdgeInsets.all(20), child: Center(child: SizedBox(width: 500, height: 100)))`. ¿Cuánto mide el `SizedBox`? Sigue la regla paso a paso.",
        answer: "La pantalla da 400x800 estrictos. `Padding` resta 20 por lado: le pasa 360x760 estrictos a `Center`. `Center` afloja: de 0 a 360 de ancho y de 0 a 760 de alto. El `SizedBox` pide 500x100: el ancho se recorta a 360 y el alto queda en 100. Mide 360x100.",
      },
      {
        type: "check",
        question: "Un compañero dice: «el hijo decide su posición en la pantalla con `x` e `y`». Según la regla, ¿es cierto?",
        options: [
          "Sí: cada widget sabe dónde está y se ubica solo con sus coordenadas `x` e `y`.",
          "No: el hijo solo elige su tamaño dentro del rango; quien decide dónde va es el padre.",
          "Solo es cierto dentro de una `Column`, donde cada hijo elige su posición vertical.",
        ],
        answer: 1,
        explanation: "Es el paso 3 de la regla: el padre posiciona. Por eso, para mover algo, cambias al padre (por ejemplo `Align`, o `mainAxisAlignment` en una `Row`), no al hijo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esta regla puedes razonar cualquier pantalla. Ahora la vas a aplicar a los dos widgets que más vas a usar: `Row` y `Column`, y al error más famoso de Flutter, la franja amarilla y negra del overflow.",
      },
    ],
    keyTakeaways: [
      "Las restricciones bajan del padre al hijo, el tamaño sube del hijo al padre y el padre posiciona.",
      "Un hijo nunca puede salirse del rango que le da su padre: su pedido se recorta.",
      "Las restricciones pueden ser estrictas, holgadas o sin límite.",
      "Si un widget ignora su tamaño, revisa a su padre; `Center` o `Align` aflojan las restricciones.",
    ],
    practice: ["flutter-restricciones-de-layout"],
  },
  {
    slug: "flutter-row-column-y-expanded",
    title: "Row, Column y Expanded",
    summary: "Ordena widgets en filas y columnas, reparte el espacio con Expanded y Flexible, y arregla el error RenderFlex overflowed de la franja amarilla.",
    skillId: "flutter",
    level: "principiante",
    minutes: 8,
    module: "Construir pantallas",
    objective: "repartir espacio en filas y columnas con `Expanded` y arreglar el error «RenderFlex overflowed».",
    blocks: [
      {
        type: "p",
        text: "Haces la fila de un chat: foto a la izquierda, nombre y último mensaje en el medio, hora a la derecha. Con mensajes cortos se ve perfecto. Llega un mensaje largo y aparece una franja amarilla y negra al costado, con el texto «A RenderFlex overflowed by 84 pixels».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un estante con libros. `Row` es un estante horizontal y `Column`, uno vertical. Los libros de tamaño fijo se ponen primero; si sobra lugar, lo repartes entre los libros «elásticos». Si los fijos ya no entran, se salen del estante: eso es el overflow.",
      },
      { type: "h2", text: "Filas y columnas" },
      {
        type: "p",
        text: "`Row` pone a sus hijos uno al lado del otro y `Column`, uno debajo del otro. La dirección en la que se acomodan se llama eje principal; la otra, eje cruzado. Con `mainAxisAlignment` y `crossAxisAlignment` decides cómo se alinean en cada eje, y con `spacing` dejas un espacio fijo entre hijos.",
      },
      {
        type: "code",
        lang: "dart",
        code: `Row(spacing: 12, children: [ // 12 píxeles entre cada hijo
    const CircleAvatar(child: Icon(Icons.person)),
    Expanded( // toma todo el ancho que sobra
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(chat.nombre),
          Text(chat.ultimoMensaje, maxLines: 1, overflow: TextOverflow.ellipsis),
        ],
      ),
    ),
    Text(chat.hora),
])`,
        caption: "La foto y la hora miden lo suyo; Expanded le da el resto al texto.",
      },
      {
        type: "term",
        term: "Expanded",
        definition: "un widget que, dentro de una `Row` o `Column`, hace que su hijo ocupe el espacio que sobra después de ubicar a los demás.",
      },
      {
        type: "p",
        text: "¿Por qué funciona? Una `Row` primero mide a los hijos normales sin límite de ancho: cada uno ocupa lo que necesita. Después calcula cuánto sobra y se lo da a los `Expanded`. El texto, ahora con un ancho máximo, puede cortarse con `maxLines` y puntos suspensivos en lugar de salirse.",
      },
      {
        type: "check",
        question: "En la fila del chat sacas el `Expanded` y dejas el `Column` suelto. ¿Por qué vuelve el overflow con mensajes largos?",
        options: [
          "Porque `Column` no puede ir dentro de una `Row` sin un tamaño fijo, y Flutter lo marca como overflow.",
          "Porque sin `Expanded` el texto se mide sin límite de ancho y pide todo lo que ocupa, aunque no entre.",
          "Porque `maxLines` solo funciona con textos cortos y deja pasar los mensajes que superan una línea.",
        ],
        answer: 1,
        explanation: "La `Row` mide a sus hijos normales sin tope de ancho. Un texto largo pide su ancho completo y la suma supera la pantalla. `Expanded` le pone como máximo el espacio que sobra, y ahí `maxLines` puede cortarlo.",
      },
      { type: "h2", text: "Repartir el espacio" },
      {
        type: "p",
        text: "Si pones varios `Expanded`, el espacio se reparte según su `flex`: con `flex: 2` y `flex: 1`, el primero recibe el doble. `Flexible` es parecido, pero permite que el hijo mida menos que su parte si no la necesita.",
      },
      {
        type: "compare",
        caption: "Qué hace cada opción con el espacio que sobra",
        columns: ["El hijo ocupa…", "Úsalo para…"],
        rows: [
          { label: "Sin envolver", values: ["Lo que necesita, aunque no entre", "Íconos, avatares, botones"] },
          { label: "Expanded", values: ["Toda su parte del espacio que sobra", "El texto principal, un panel que llena"] },
          { label: "Flexible", values: ["Hasta su parte, o menos si no la necesita", "Un texto que puede ser corto o largo"] },
        ],
      },
      {
        type: "try",
        prompt: "Quieres una barra con un buscador que ocupe todo el ancho posible y un botón de filtro a la derecha. ¿Qué widgets usas y a cuál envuelves en `Expanded`?",
        answer: "Una `Row` con dos hijos: el campo de búsqueda envuelto en `Expanded` y el `IconButton` de filtro sin envolver. El botón mide lo suyo y el buscador se queda con todo el ancho restante, en cualquier tamaño de pantalla.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No arregles un overflow achicando la letra o poniendo anchos fijos como `width: 230`: en otro teléfono, o con la letra grande que eligió el usuario, vuelve a romperse. La solución correcta es repartir el espacio con `Expanded` o `Flexible` y decidir qué pasa con el texto largo.",
      },
      {
        type: "check",
        question: "Una fila tiene dos botones envueltos en `Expanded(flex: 1)` y `Expanded(flex: 3)`, y la fila mide 400 de ancho sin nada más. ¿Cuánto mide cada botón?",
        options: [
          "200 y 200, porque `Expanded` siempre reparte por partes iguales y `flex` solo cambia el orden.",
          "100 y 300: el espacio se divide en 4 partes y cada uno recibe según su `flex`.",
          "Lo que necesite cada texto de los botones.",
        ],
        answer: 1,
        explanation: "La suma de los `flex` es 4, así que cada parte vale 100. El primero recibe 1 parte (100) y el segundo, 3 partes (300). `Expanded` obliga al hijo a ocupar su parte completa.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Una `Column` sirve mientras todo entre en la pantalla. Cuando hay cien mensajes o mil productos, necesitas scroll, y ahí aparecen otros widgets y otro error famoso: el de la altura infinita.",
      },
    ],
    keyTakeaways: [
      "`Row` acomoda en horizontal y `Column` en vertical; el eje principal es el de su dirección.",
      "Primero se miden los hijos normales; lo que sobra se reparte entre los `Expanded` según su `flex`.",
      "El overflow se arregla repartiendo espacio y limitando el texto, no con anchos fijos.",
      "`Flexible` permite que el hijo use menos que su parte; `Expanded` lo obliga a ocuparla.",
    ],
  },
  {
    slug: "flutter-listas-scroll-y-stack",
    title: "Listas, scroll y Stack",
    summary: "Muestra listas largas sin trabar la app con ListView.builder, entiende el error de altura infinita y superpone elementos con Stack y Positioned.",
    skillId: "flutter",
    level: "principiante",
    minutes: 8,
    module: "Construir pantallas",
    objective: "mostrar listas largas con `ListView.builder`, superponer elementos con `Stack` y resolver el error de altura infinita.",
    blocks: [
      {
        type: "p",
        text: "El catálogo de una tienda tiene 3.000 productos. Si los pones todos en una `Column`, la app intenta construir 3.000 tarjetas de golpe, aunque en pantalla solo entran 8. Se traba al abrir y, además, no se puede hacer scroll.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cinta de equipaje del aeropuerto. No hay una cinta de tres kilómetros con todas las valijas: la cinta es corta y las valijas van pasando. `ListView.builder` funciona así: solo arma las filas que se ven, y las que salen de la pantalla se descartan.",
      },
      { type: "h2", text: "Listas que construyen bajo demanda" },
      {
        type: "code",
        lang: "dart",
        code: `ListView.builder(
  itemCount: productos.length,
  itemBuilder: (context, i) {
    final p = productos[i];
    return ListTile(title: Text(p.nombre), trailing: Text(p.precioTexto));
  },
)`,
        caption: "itemBuilder se llama solo para las filas visibles (y unas pocas más).",
      },
      {
        type: "p",
        text: "`itemCount` dice cuántas filas hay, y `itemBuilder` arma la fila número `i` cuando hace falta. Mientras haces scroll, Flutter va pidiendo filas nuevas y suelta las que ya no se ven. Con `ListView.separated` agregas un separador entre filas, y con `GridView.builder`, una cuadrícula.",
      },
      {
        type: "check",
        question: "Tienes una lista de 5 opciones fijas en una pantalla de ajustes y un feed de noticias que puede tener miles. ¿Qué usas en cada caso?",
        options: [
          "`ListView.builder` en los dos, siempre, porque construir solo lo visible nunca tiene costo extra.",
          "Un `ListView` con hijos fijos (o una `Column`) para los ajustes y `ListView.builder` para el feed.",
          "Una `Column` en los dos, porque es más simple y Flutter agrega scroll solo cuando el contenido no entra.",
        ],
        answer: 1,
        explanation: "Con 5 elementos fijos, construirlos todos no cuesta nada. Con miles, construir solo los visibles es lo que mantiene la app fluida. Una `Column` con miles de hijos se traba y no tiene scroll.",
      },
      { type: "h2", text: "El error de la altura infinita" },
      {
        type: "p",
        text: "Ahora quieres un título arriba y la lista debajo, así que pones un `ListView` dentro de una `Column`. Al ejecutar aparece «Vertical viewport was given unbounded height». ¿Qué pasó? La `Column` le dice a la lista «mide lo que quieras de alto», y la lista quiere ocupar todo el alto disponible, que es infinito.",
      },
      {
        type: "code",
        lang: "dart",
        code: `Column(
  children: [
    const Text('Ofertas de hoy'),
    Expanded( // le da a la lista el alto que sobra: ahora tiene un límite
      child: ListView.builder(
        itemCount: ofertas.length,
        itemBuilder: (context, i) => OfertaTile(oferta: ofertas[i]),
      ),
    ),
  ],
)`,
        caption: "Expanded convierte «alto infinito» en «el alto que sobra».",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La solución rápida que circula por internet es `shrinkWrap: true`. Funciona, pero obliga a construir todas las filas para medir la lista, y pierdes la ventaja de `ListView.builder`. Úsala solo en listas cortas; para las largas, `Expanded`.",
      },
      {
        type: "term",
        term: "Sliver",
        definition: "una pieza de un área con scroll. `CustomScrollView` combina varios slivers, como un encabezado que se achica, una cuadrícula y una lista, en un único scroll.",
      },
      { type: "h2", text: "Superponer con Stack" },
      {
        type: "p",
        text: "A veces no quieres poner cosas una al lado de la otra, sino encima: la foto de un producto con una etiqueta «-20%» en la esquina. `Stack` apila a sus hijos uno sobre otro, y `Positioned` ancla uno de ellos a los bordes.",
      },
      {
        type: "code",
        lang: "dart",
        code: `Stack(
  children: [
    Image.network(producto.fotoUrl), // abajo
    const Positioned(top: 8, right: 8, child: Chip(label: Text('-20%'))), // encima
  ],
)`,
        caption: "El último hijo queda arriba de todo.",
      },
      {
        type: "try",
        prompt: "Diseña la pantalla de un restaurante en una app de delivery: una foto grande arriba con el botón de favorito encima, y debajo el menú con 200 platos. ¿Qué widgets combinas?",
        answer: "Una `Column` con dos partes. Arriba, un `Stack` con la foto y un `Positioned` con el botón de favorito. Abajo, un `Expanded` con un `ListView.builder` para los 200 platos. Si quieres que la foto se achique al hacer scroll, el paso siguiente es un `CustomScrollView` con slivers.",
      },
      {
        type: "check",
        question: "Un formulario de registro de 6 campos se corta en teléfonos chicos cuando aparece el teclado. ¿Qué es lo más razonable?",
        options: [
          "Envolver el formulario en un `SingleChildScrollView` para que se pueda hacer scroll.",
          "Usar `ListView.builder` con `itemCount: 6`, que es la forma de hacer scroll en Flutter.",
          "Achicar la letra del formulario hasta que los 6 campos entren arriba del teclado.",
        ],
        answer: 0,
        explanation: "`SingleChildScrollView` construye todo su contenido de una vez, cosa que con 6 campos no importa, y le agrega scroll. `ListView.builder` es para listas largas de elementos parecidos, y achicar la letra perjudica la accesibilidad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las listas traen un problema sutil: si borras o reordenas filas que tienen estado propio, Flutter puede confundirlas y mostrar el estado en la fila equivocada. La solución son las keys.",
      },
    ],
    keyTakeaways: [
      "`ListView.builder` construye solo las filas visibles: úsalo para listas largas.",
      "Una lista dentro de una `Column` necesita un alto límite: envuélvela en `Expanded`.",
      "`shrinkWrap: true` construye todas las filas; resérvalo para listas cortas.",
      "`Stack` superpone hijos y `Positioned` los ancla a los bordes.",
    ],
  },
  {
    slug: "flutter-keys-identidad-en-listas",
    title: "Keys: que cada fila siga siendo la misma",
    summary: "Por qué una lista que se reordena puede mostrar el estado en la fila equivocada, cómo empareja Flutter los widgets y cuándo usar ValueKey o GlobalKey.",
    skillId: "flutter",
    level: "intermedio",
    minutes: 8,
    module: "Construir pantallas",
    objective: "explicar por qué una lista que se reordena pierde el estado de sus filas y arreglarlo con `ValueKey`.",
    blocks: [
      {
        type: "p",
        text: "Tienes una lista de tareas y cada fila tiene una casilla con su propio estado. Marcas «Comprar pan», que es la primera. Después borras esa tarea. Ahora la casilla marcada aparece en «Pagar la luz», que antes era la segunda. Nadie la tocó.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un guardarropa sin fichas: te devuelven el abrigo según el orden de la fila. Si alguien se va de la fila, todos reciben el abrigo del de al lado. Con una ficha numerada, cada abrigo vuelve a su dueño aunque cambie el orden. La key es esa ficha.",
      },
      { type: "h2", text: "Cómo empareja Flutter los widgets" },
      {
        type: "p",
        text: "Cuando redibujas, Flutter compara el árbol nuevo con el anterior para reutilizar lo que pueda. Detrás de cada widget en pantalla hay un objeto que guarda su `State` y su lugar en el árbol. Por defecto, Flutter empareja ese objeto con el widget nuevo que tenga el mismo tipo en la misma posición.",
      },
      {
        type: "term",
        term: "Element",
        definition: "el objeto que Flutter mantiene vivo por cada widget en pantalla. Recuerda la posición en el árbol y guarda el `State`. Los widgets se recrean a cada rato; los elements se reutilizan.",
      },
      {
        type: "diagram",
        caption: "Sin keys, al borrar la primera fila, el State de la posición 1 (casilla marcada) queda con la tarea que ahora está ahí.",
        layout: "flow",
        nodes: [
          { label: "Antes", sub: "1: Pan ✔ · 2: Luz · 3: Gas" },
          { label: "Borras «Pan»", sub: "la lista nueva es Luz, Gas" },
          { label: "Empareja por posición", sub: "State 1 ✔ → Luz", highlight: true },
          { label: "Resultado", sub: "1: Luz ✔ · 2: Gas" },
        ],
      },
      {
        type: "check",
        question: "Según el diagrama, ¿por qué «Pagar la luz» aparece marcada?",
        options: [
          "Porque Flutter copió el valor de la casilla de la tarea borrada a la siguiente, para no perder lo que marcó el usuario.",
          "Porque Flutter reutilizó el State de la primera posición para el widget que ahora está primero, sin saber que es otra tarea.",
          "Porque el usuario tocó la casilla por accidente al deslizar la tarea que borró, y el toque cayó en la fila de abajo.",
        ],
        answer: 1,
        explanation: "Sin keys, Flutter solo mira tipo y posición. La primera posición sigue teniendo un widget del mismo tipo, así que reutiliza su State (con la casilla marcada). No sabe que el dato de esa fila cambió.",
      },
      { type: "h2", text: "La solución: una key por dato" },
      {
        type: "term",
        term: "Key",
        definition: "una identificación que le das a un widget para que Flutter lo empareje por identidad, no por posición.",
      },
      {
        type: "code",
        lang: "dart",
        code: `ListView.builder(
  itemCount: tareas.length,
  itemBuilder: (context, i) {
    final t = tareas[i];
    return FilaTarea(
      key: ValueKey(t.id), // la identidad sale del dato, no de la posición
      tarea: t,
    );
  },
)`,
      },
      {
        type: "p",
        text: "Con `ValueKey(t.id)`, Flutter busca en el árbol anterior el element que tenía la misma key. Si existe, lo reutiliza aunque haya cambiado de lugar; si la key desapareció, ese element se descarta; si es nueva, crea uno. Así el estado viaja con su tarea.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Usa un identificador estable del dato, como un `id` de la base. Nunca uses el índice (`ValueKey(i)`): es lo mismo que emparejar por posición. Y nunca `UniqueKey()` dentro de `build`: crea una key distinta en cada redibujo y Flutter destruye y recrea todas las filas, perdiendo su estado.",
      },
      {
        type: "compare",
        caption: "Qué key usar según el caso",
        columns: ["Cuándo", "Ojo con"],
        rows: [
          { label: "Sin key", values: ["Listas que no se reordenan ni tienen estado propio", "Borrar o mover filas con estado"] },
          { label: "ValueKey(id)", values: ["Filas con estado que se mueven, borran o insertan", "Ids repetidos entre hermanos: Flutter lanza un error"] },
          { label: "GlobalKey", values: ["Acceder al estado de un widget desde afuera, como un formulario", "Es costosa: úsala poco"] },
        ],
      },
      {
        type: "try",
        prompt: "Una lista de jugadores ordenada por puntaje tiene las keys `ana, beto, caro, dani`. Después de una partida queda `beto, ana, dani, caro`. Con `ValueKey`, ¿cuántos elements se crean de cero y cuántos se reutilizan?",
        answer: "Ninguno se crea de cero: las cuatro keys siguen presentes, así que se reutilizan los cuatro elements, con su estado, en sus nuevas posiciones. Solo cambia el orden. Sin keys, Flutter habría reutilizado por posición y el estado de cada fila quedaría con otro jugador.",
      },
      {
        type: "check",
        question: "Un compañero puso `key: UniqueKey()` en cada fila «para que no se mezclen». Ahora cada vez que la lista se redibuja, los campos de texto de las filas se vacían. ¿Por qué?",
        options: [
          "Porque `UniqueKey` solo funciona con listas que no se reordenan, y en las demás Flutter ignora la key y borra el estado de cada fila.",
          "Porque cada redibujo crea keys nuevas que no coinciden con las anteriores, y Flutter descarta todos los elements y su estado.",
          "Porque los campos de texto no admiten keys: al recibir una, Flutter los reconstruye vacíos en cada redibujo.",
        ],
        answer: 1,
        explanation: "Una `UniqueKey` nueva nunca es igual a la anterior. Para Flutter, cada fila es un widget nuevo, así que tira el element viejo (con el texto escrito) y crea uno vacío. La key tiene que salir de un dato estable, como el `id`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes armar pantallas que se acomodan y listas que no se confunden. Falta que se vean bien y de forma pareja en toda la app: colores, tipografías y modo oscuro definidos en un solo lugar, el tema.",
      },
    ],
    keyTakeaways: [
      "Flutter reutiliza elements emparejando por tipo y posición, salvo que haya keys.",
      "En listas con estado que se mueven o borran, usa `ValueKey` con un id estable del dato.",
      "Nunca uses el índice ni `UniqueKey()` en `build` como key de una fila.",
      "`GlobalKey` da acceso al estado desde afuera, pero es costosa: úsala con moderación.",
    ],
    practice: ["flutter-diff-de-lista-con-keys"],
  },
];

export default lessons;
