import type { Track } from "../types";

const track: Track = {
  slug: "dart",
  title: "Dart 3 de cero a producción",
  description:
    "Domina Dart 3: null safety, clases y mixins, records, patrones y sealed classes, async con Futures y Streams, isolates, testing y el contexto de Flutter.",
  kind: "tecnologia",
  icon: "🎯",
  skillIds: ["dart"],
  lessons: [
    // ───────────────────────── Fundamentos ─────────────────────────
    {
      slug: "dart-tipos-y-null-safety",
      title: "Tipos y null safety en Dart 3",
      summary:
        "Instala el SDK de Dart, entiende su sistema de tipos y domina la null safety sólida: tipos anulables, ?, !, ??, late y promoción de tipos.",
      skillId: "dart",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Dart es un lenguaje creado por Google, orientado a objetos y con tipado estático, que compila tanto a código nativo (ARM, x64) como a JavaScript y WebAssembly. Es el lenguaje de **Flutter**, pero también sirve para CLIs y servidores. Su gran rasgo moderno es la **null safety sólida** (sound null safety): el compilador garantiza que una variable de tipo no anulable nunca contendrá `null`.",
        },
        { type: "h2", text: "Instalación y primer programa" },
        {
          type: "code",
          lang: "bash",
          code: `# Instala el SDK (o viene incluido con Flutter)
brew install dart          # macOS; en Linux/Windows usa el instalador oficial
dart --version             # Dart SDK version: 3.x

dart create -t console hola   # crea un proyecto de consola
cd hola
dart run                   # ejecuta en modo JIT (rápido para desarrollar)
dart analyze               # análisis estático y lints
dart format .              # formato oficial, sin discusiones
dart compile exe bin/hola.dart   # binario nativo AOT`,
        },
        { type: "h2", text: "Variables y tipos" },
        {
          type: "p",
          text: "Dart infiere tipos con `var`, pero el tipo queda fijo: una variable `var x = 1` es un `int` para siempre. `final` se asigna una sola vez en tiempo de ejecución y `const` es una constante de **tiempo de compilación**, que además se canonicaliza: dos `const [1, 2]` son el mismo objeto. Todo en Dart es un objeto, incluidos `int`, `double`, `bool` y `null`; no hay tipos primitivos separados.",
        },
        {
          type: "code",
          lang: "dart",
          code: `void main() {
  var nombre = 'Ana';          // String inferido
  final creadoEn = DateTime.now();  // se asigna una vez
  const maxIntentos = 3;       // constante de compilación
  int edad = 31;
  double precio = 19.99;
  num cualquiera = 5;          // int o double
  final poblacion = 1_000_000; // separadores de dígitos (Dart 3.6+)

  // Interpolación: $variable o \${expresion}
  print('$nombre tiene $edad años y paga \${precio * 2}');
}`,
          caption: "Prefiere final por defecto y usa var solo para variables que cambian.",
        },
        { type: "h2", text: "Null safety sólida" },
        {
          type: "p",
          text: "Por defecto, ningún tipo admite `null`. Para permitirlo, añades `?`: `String?` es 'un String o null'. El compilador no te deja usar un `String?` como si fuera `String` hasta que demuestres que no es nulo. Esto elimina en compilación la clase de errores más común de muchos lenguajes.",
        },
        {
          type: "code",
          lang: "dart",
          code: `String saludo(String? nombre) {
  // nombre.length;            // ERROR de compilación: puede ser null
  if (nombre == null) return 'Hola, invitado';
  return 'Hola, $nombre (\${nombre.length})';  // promoción: aquí ya es String
}

void main() {
  String? apodo;
  print(apodo ?? 'sin apodo');   // ?? valor por defecto
  print(apodo?.toUpperCase());   // ?. navegación segura: imprime null
  apodo ??= 'Anita';             // asigna solo si es null
  final largo = apodo!.length;   // ! afirma 'no es null' (lanza si lo es)
  print(largo);
}`,
        },
        {
          type: "list",
          items: [
            "**Promoción de tipos**: tras comprobar `x != null` o `x is String`, el compilador trata `x` como no anulable en ese flujo.",
            "La promoción funciona con variables locales y, desde Dart 3.2, con campos privados `final`; con campos públicos copia primero a una variable local.",
            "`late` declara una variable no anulable que se inicializará más tarde; si la lees antes, lanza `LateInitializationError`.",
            "`late final x = calcular();` además la inicializa de forma perezosa en el primer acceso.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "El operador `!` es una promesa al compilador: si te equivocas, obtienes un error en tiempo de ejecución. Cada `!` en un code review merece la pregunta '¿por qué estás seguro?'. Casi siempre hay una alternativa más segura con `if`, `??` o un patrón.",
        },
        { type: "h2", text: "El sistema de tipos en contexto" },
        {
          type: "p",
          text: "La jerarquía tiene a `Object?` en la cima: todo valor, incluido `null`, es un `Object?`, y todo valor no nulo es un `Object`. `dynamic` desactiva la verificación estática y debe evitarse salvo en las fronteras, como JSON recién decodificado. `Never` es el tipo de una expresión que nunca termina normalmente, como `throw`. Activa reglas estrictas en `analysis_options.yaml` (`strict-casts`, `strict-raw-types`) para que el analizador te avise de los `dynamic` implícitos.",
        },
        {
          type: "p",
          text: "Una ventaja práctica de tener tipos sólidos es el rendimiento: como el compilador sabe que un `int` nunca será `null`, puede omitir comprobaciones y generar código nativo más eficiente. La seguridad y la velocidad aquí van de la mano.",
        },
      ],
      keyTakeaways: [
        "Dart compila a nativo (AOT), JavaScript y WebAssembly, y ejecuta en JIT durante el desarrollo.",
        "Prefiere `final`; usa `const` para constantes de compilación que además se canonicalizan.",
        "Ningún tipo acepta `null` salvo que lleve `?`; el compilador lo verifica de forma sólida.",
        "Usa `??`, `?.`, `??=` y la promoción de tipos antes de recurrir a `!`.",
        "Evita `dynamic` y activa reglas estrictas del analizador.",
      ],
    },
    {
      slug: "dart-funciones-y-closures",
      title: "Funciones, parámetros y closures en Dart",
      summary:
        "Escribe funciones idiomáticas en Dart: parámetros posicionales, con nombre y required, valores por defecto, funciones flecha, closures y typedefs.",
      skillId: "dart",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En Dart las funciones son objetos de primera clase: se guardan en variables, se pasan como argumentos y se devuelven desde otras funciones. Su sistema de parámetros es especialmente expresivo y es la base de las APIs de Flutter, donde casi todo se configura con parámetros con nombre.",
        },
        { type: "h2", text: "Tipos de parámetros" },
        {
          type: "code",
          lang: "dart",
          code: `// Posicionales obligatorios
int sumar(int a, int b) => a + b;

// Posicionales opcionales entre []
String saludar(String nombre, [String? titulo]) =>
    titulo == null ? 'Hola, $nombre' : 'Hola, $titulo $nombre';

// Con nombre entre {}: opcionales salvo que lleven required
Uri construirUrl({
  required String host,
  int puerto = 443,
  String ruta = '/',
  Map<String, String>? query,
}) =>
    Uri(scheme: 'https', host: host, port: puerto, path: ruta, queryParameters: query);

void main() {
  print(sumar(2, 3));
  print(saludar('Ana', 'Dra.'));
  print(construirUrl(host: 'api.ejemplo.com', ruta: '/v1/items'));
}`,
          caption: "Los parámetros con nombre hacen las llamadas autoexplicativas.",
        },
        {
          type: "list",
          items: [
            "Usa parámetros **con nombre** cuando haya más de dos parámetros o varios del mismo tipo: `crear(activo: true, admin: false)` es imposible de confundir.",
            "`required` obliga a pasar un parámetro con nombre; sin él, debe tener un valor por defecto o ser anulable.",
            "Los valores por defecto deben ser constantes de compilación.",
            "No mezcles opcionales posicionales `[]` y con nombre `{}` en la misma función.",
          ],
        },
        { type: "h2", text: "Funciones flecha, anónimas y de orden superior" },
        {
          type: "p",
          text: "La sintaxis `=> expresion` es un atajo para `{ return expresion; }` y solo admite una expresión. Las funciones anónimas se escriben `(x) => x * 2` o `(x) { ... }` y son omnipresentes con colecciones. Una función que recibe o devuelve funciones es de **orden superior**; el tipo de una función se escribe como `int Function(int)`.",
        },
        {
          type: "code",
          lang: "dart",
          code: `typedef Validador = String? Function(String valor);

Validador minimo(int n) =>
    (valor) => valor.length < n ? 'Mínimo $n caracteres' : null;

Validador combinar(List<Validador> reglas) => (valor) {
      for (final regla in reglas) {
        final error = regla(valor);
        if (error != null) return error;
      }
      return null;
    };

void main() {
  final validarClave = combinar([
    minimo(8),
    (v) => v.contains(RegExp(r'\\d')) ? null : 'Incluye un número',
  ]);
  print(validarClave('abc'));        // Mínimo 8 caracteres
  print(validarClave('abcdefgh'));   // Incluye un número
  print(validarClave('abcdefg1'));   // null
}`,
          caption: "typedef da nombre a un tipo de función; así se construyen validadores de formularios en Flutter.",
        },
        { type: "h2", text: "Closures" },
        {
          type: "p",
          text: "Una closure es una función que captura variables de su entorno léxico y las mantiene vivas. En el ejemplo, cada función devuelta por `minimo` recuerda su propio `n`. Un detalle importante de Dart: en un `for` con `var i`, **cada iteración tiene su propia variable**, así que las closures creadas dentro de un bucle capturan valores distintos, a diferencia del `var` antiguo de JavaScript.",
        },
        {
          type: "code",
          lang: "dart",
          code: `int Function() contador() {
  var cuenta = 0;
  return () => ++cuenta;
}

void main() {
  final siguiente = contador();
  siguiente();
  print(siguiente()); // 2

  final callbacks = <void Function()>[];
  for (var i = 0; i < 3; i++) {
    callbacks.add(() => print(i));
  }
  for (final c in callbacks) {
    c(); // 0, 1, 2
  }
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Puedes pasar un método o una función existente sin envolverla: `nombres.forEach(print)` o `lista.map(int.parse)`. Se llaman **tear-offs** y el linter `unnecessary_lambdas` te sugiere usarlos.",
        },
        { type: "h2", text: "Buenas prácticas" },
        {
          type: "p",
          text: "Declara siempre los tipos de retorno y de parámetros en funciones públicas; deja la inferencia para variables locales. Mantén las funciones cortas y puras cuando puedas: es más fácil probarlas. Y aprovecha los parámetros con nombre con `required` para que añadir un parámetro nuevo no rompa silenciosamente a quienes llaman, ya que el compilador señalará cada llamada que falte actualizar.",
        },
        {"type": "h2", "text": "Errores comunes"},
        {"type": "list", "items": ["Olvidar los paréntesis al llamar: `onPressed: guardar()` ejecuta `guardar` al construir el widget y pasa su resultado; lo correcto es el tear-off `onPressed: guardar`.", "Usar `Function` como tipo genérico: pierdes la verificación de argumentos y cada llamada es dinámica. Escribe el tipo completo, como `void Function(String)`.", "Abusar de los parámetros posicionales opcionales: `crear('a', null, true)` es ilegible; con nombre queda autodocumentado."]},
      ],
      keyTakeaways: [
        "Dart tiene parámetros posicionales, opcionales `[]` y con nombre `{}`, con `required` y valores por defecto.",
        "Usa parámetros con nombre para APIs legibles, como hace Flutter.",
        "`=>` es un atajo para una sola expresión; `typedef` nombra tipos de función.",
        "Las closures capturan variables y cada iteración de un `for` tiene su propia variable.",
        "Usa tear-offs como `map(int.parse)` en lugar de lambdas innecesarias.",
      ],
    },
    {
      slug: "dart-colecciones",
      title: "Colecciones en Dart: List, Set, Map e Iterable",
      summary:
        "Usa List, Set y Map con genéricos, collection if/for, spread, métodos de Iterable y colecciones inmutables, y evita los errores típicos de rendimiento.",
      skillId: "dart",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Dart tiene tres colecciones principales en su núcleo: `List`, `Set` y `Map`, todas genéricas. Junto con la interfaz `Iterable` y una sintaxis literal muy expresiva, cubren la mayoría de las necesidades de una app o un servidor.",
        },
        { type: "h2", text: "Literales y genéricos" },
        {
          type: "code",
          lang: "dart",
          code: `void main() {
  final numeros = <int>[3, 1, 4, 1, 5];     // List<int>
  final unicos = {3, 1, 4};                  // Set<int>
  final edades = {'ana': 31, 'beto': 25};    // Map<String, int>
  final vacio = <String, double>{};          // sin tipo explícito sería un Map<dynamic, dynamic>

  numeros.add(9);
  print(numeros.length);         // 6
  print(unicos.contains(4));     // true, O(1)
  print(edades['ana']);          // 31  (tipo int?: la clave puede no existir)
  print(edades['zoe'] ?? 0);     // 0
  edades.update('beto', (e) => e + 1, ifAbsent: () => 0);
  print(vacio.isEmpty);          // true
}`,
          caption: "El acceso a un Map devuelve un tipo anulable porque la clave puede faltar.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`{}` sin tipo es un **Map**, no un Set. Para un set vacío escribe `<String>{}`. Y especifica siempre el tipo de las colecciones vacías: sin él, Dart infiere `dynamic` y pierdes la verificación estática.",
        },
        { type: "h2", text: "Collection if, for y spread" },
        {
          type: "p",
          text: "Dentro de un literal puedes usar `if`, `for` y el operador spread `...` para construir colecciones de forma declarativa. Esto es la base de cómo se escriben los árboles de widgets en Flutter, sin necesidad de variables temporales ni llamadas imperativas a `add`.",
        },
        {
          type: "code",
          lang: "dart",
          code: `List<String> menu({required bool esAdmin, List<String>? extras, String? destacado}) => [
      'Inicio',
      'Perfil',
      if (esAdmin) 'Administración',
      ...?extras,                       // spread null-aware: ignora si es null
      ?destacado,                       // elemento null-aware (Dart 3.8+): solo si no es null
      for (final n in [1, 2]) 'Atajo $n',
    ];

void main() {
  print(menu(esAdmin: true, extras: ['Ayuda']));
  // [Inicio, Perfil, Administración, Ayuda, Atajo 1, Atajo 2]
}`,
        },
        { type: "h2", text: "Iterable y evaluación perezosa" },
        {
          type: "p",
          text: "Métodos como `map`, `where`, `expand`, `skip` y `take` devuelven un `Iterable` **perezoso**: no calculan nada hasta que lo recorres. Esto ahorra trabajo, pero tiene una trampa: si recorres el mismo `Iterable` dos veces, la función se ejecuta dos veces. Cuando vayas a reutilizar el resultado, materialízalo con `toList()` o `toSet()`.",
        },
        {
          type: "code",
          lang: "dart",
          code: `final pedidos = [
  (cliente: 'ana', total: 120.0),
  (cliente: 'beto', total: 40.0),
  (cliente: 'ana', total: 60.0),
];

final grandes = pedidos.where((p) => p.total > 50).map((p) => p.cliente).toList();
final suma = pedidos.fold(0.0, (acc, p) => acc + p.total);
final hayChicos = pedidos.any((p) => p.total < 50);
final primero = pedidos.firstWhere((p) => p.total > 1000, orElse: () => (cliente: '-', total: 0));

final ordenados = [...pedidos]..sort((a, b) => b.total.compareTo(a.total));

// Agrupar con un Map
final porCliente = <String, double>{};
for (final p in pedidos) {
  porCliente.update(p.cliente, (t) => t + p.total, ifAbsent: () => p.total);
}`,
          caption: "El operador cascada .. permite ordenar una copia y devolverla en una sola expresión.",
        },
        {
          type: "list",
          items: [
            "`firstWhere` sin `orElse` lanza `StateError` si no encuentra nada; el paquete `collection` ofrece `firstWhereOrNull`.",
            "`sort` modifica la lista en su lugar y no devuelve nada; ordena una copia si necesitas conservar la original.",
            "`List.unmodifiable(lista)` y las colecciones `const` lanzan error al intentar modificarlas: úsalas para exponer estado sin riesgo.",
            "`list.contains` es O(n); para búsquedas repetidas convierte a `Set` primero.",
          ],
        },
        { type: "h2", text: "Igualdad de colecciones" },
        {
          type: "p",
          text: "Dos listas con los mismos elementos **no son iguales** con `==`, porque las colecciones comparan identidad. `[1, 2] == [1, 2]` es `false` (salvo que ambas sean `const`, que se canonicalizan). Para comparar contenido usa `ListEquality` o `DeepCollectionEquality` del paquete `collection`, o modela tus datos con records, que sí comparan por valor. Esto importa mucho en Flutter, donde decidir si el estado 'cambió' depende de la igualdad.",
        },
        {"type": "h2", "text": "Elegir la colección correcta"},
        {"type": "p", "text": "Usa `List` cuando importan el orden y las posiciones, `Set` cuando solo preguntas si un elemento está y `Map` cuando accedes por una clave. Para colas y pilas con inserciones en ambos extremos, `Queue` de `dart:collection` es más eficiente que insertar al inicio de una lista, que es O(n). Y si necesitas un mapa ordenado por clave, `SplayTreeMap` mantiene el orden en cada inserción sin tener que ordenar después."},
      ],
      keyTakeaways: [
        "Tipa siempre las colecciones vacías; `{}` sin tipo es un Map.",
        "Collection if, for y spread construyen colecciones de forma declarativa, como en Flutter.",
        "`map` y `where` son perezosos: usa `toList()` si vas a recorrer el resultado más de una vez.",
        "El acceso a un Map devuelve un tipo anulable; combina con `??`.",
        "Las listas comparan identidad con `==`; usa records o el paquete `collection` para igualdad por contenido.",
      ],
    },
    // ───────────────────────── Intermedio ─────────────────────────
    {
      slug: "dart-clases-mixins-y-extensiones",
      title: "Clases, constructores, mixins y extension methods en Dart",
      summary:
        "Modela con clases en Dart: constructores con nombre y factory, inmutabilidad, interfaces implícitas, mixins, modificadores de clase y extensiones.",
      skillId: "dart",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Dart es orientado a objetos con herencia simple, pero ofrece herramientas que hacen innecesarias las jerarquías profundas: **interfaces implícitas**, **mixins** para reutilizar comportamiento y **extension methods** para añadir métodos a tipos que no controlas. Dart 3 añadió además modificadores de clase para expresar qué se puede extender o implementar.",
        },
        { type: "h2", text: "Constructores idiomáticos" },
        {
          type: "code",
          lang: "dart",
          code: `class Dinero {
  final int centavos;
  final String moneda;

  // Constructor const con parámetros inicializadores (this.)
  const Dinero(this.centavos, {this.moneda = 'USD'});

  // Constructor con nombre
  const Dinero.cero({this.moneda = 'USD'}) : centavos = 0;

  // Factory: puede validar, cachear o devolver subtipos
  factory Dinero.desdeTexto(String texto) {
    final valor = double.tryParse(texto);
    if (valor == null || valor < 0) {
      throw FormatException('Monto inválido', texto);
    }
    return Dinero((valor * 100).round());
  }

  Dinero operator +(Dinero otro) {
    if (otro.moneda != moneda) throw ArgumentError('Monedas distintas');
    return Dinero(centavos + otro.centavos, moneda: moneda);
  }

  @override
  bool operator ==(Object other) =>
      other is Dinero && other.centavos == centavos && other.moneda == moneda;

  @override
  int get hashCode => Object.hash(centavos, moneda);

  @override
  String toString() => '$moneda \${(centavos / 100).toStringAsFixed(2)}';
}`,
          caption: "Un objeto de valor inmutable: campos final, constructor const, == y hashCode.",
        },
        {
          type: "list",
          items: [
            "Los campos `final` más un constructor `const` permiten instancias constantes, que Flutter reutiliza para evitar reconstrucciones.",
            "La **lista de inicializadores** (`: centavos = 0`) se ejecuta antes del cuerpo y es donde se asignan campos `final` calculados.",
            "Los miembros que empiezan con `_` son **privados a la librería** (el archivo), no a la clase.",
            "Los getters y setters (`int get total => ...`) permiten exponer propiedades calculadas sin romper la API.",
          ],
        },
        { type: "h2", text: "Herencia, interfaces implícitas y clases abstractas" },
        {
          type: "p",
          text: "Toda clase define implícitamente una interfaz. Con `extends` heredas implementación (una sola clase padre); con `implements` te comprometes a cumplir la interfaz de una o varias clases sin heredar código, algo muy útil para crear dobles en tests. Una clase `abstract` no se instancia y puede declarar métodos sin cuerpo.",
        },
        { type: "h2", text: "Mixins" },
        {
          type: "p",
          text: "Un `mixin` empaqueta campos y métodos para reutilizarlos en clases sin relación jerárquica. Se aplican con `with` y pueden restringirse con `on` para exigir un tipo base. En Flutter verás mixins como `SingleTickerProviderStateMixin`.",
        },
        {
          type: "code",
          lang: "dart",
          code: `mixin Auditable {
  final _eventos = <String>[];
  List<String> get eventos => List.unmodifiable(_eventos);
  void auditar(String accion) => _eventos.add('\${DateTime.now().toIso8601String()} $accion');
}

abstract class Repositorio<T> {
  Future<T?> buscar(String id);
  Future<void> guardar(T entidad);
}

class RepositorioUsuarios with Auditable implements Repositorio<String> {
  final _datos = <String, String>{};

  @override
  Future<String?> buscar(String id) async => _datos[id];

  @override
  Future<void> guardar(String usuario) async {
    _datos[usuario] = usuario;
    auditar('guardar $usuario');
  }
}`,
        },
        { type: "h2", text: "Modificadores de clase de Dart 3" },
        {
          type: "list",
          items: [
            "`final class`: no se puede extender ni implementar fuera de su librería; ideal para tipos cuya implementación quieres controlar.",
            "`interface class`: se puede implementar pero no extender fuera de la librería.",
            "`base class`: se puede extender pero no implementar, garantizando que su código siempre se ejecute.",
            "`sealed class`: jerarquía cerrada que permite `switch` exhaustivos (lo verás en la próxima lección).",
            "`mixin class`: se puede usar como clase y como mixin.",
          ],
        },
        { type: "h2", text: "Extension methods" },
        {
          type: "code",
          lang: "dart",
          code: `extension TextoUtil on String {
  String get capitalizado => isEmpty ? this : this[0].toUpperCase() + substring(1);
  bool get esEmail => RegExp(r'^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$').hasMatch(this);
}

extension SumaIterable on Iterable<int> {
  int get suma => fold(0, (a, b) => a + b);
}

void main() {
  print('dart'.capitalizado);   // Dart
  print('a@b.co'.esEmail);      // true
  print([1, 2, 3].suma);        // 6
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Las extensiones se resuelven **estáticamente** según el tipo declarado, no el tipo en tiempo de ejecución: no funcionan sobre variables `dynamic` y no pueden sobrescribir métodos que el tipo ya tiene. Son azúcar sintáctico, no monkey patching.",
        },
        {"type": "p", "text": "En proyectos reales, escribir a mano `==`, `hashCode`, `copyWith` y `toJson` para cada modelo es tedioso y propenso a errores. Por eso muchos equipos usan generación de código con `build_runner` y paquetes como `freezed` o `json_serializable`. Entiende primero lo que generan, como hiciste aquí con `Dinero`, y luego deja que la herramienta lo escriba por ti."},
      ],
      keyTakeaways: [
        "Usa campos `final`, constructores `const` y `factory` para validar o cachear.",
        "Si sobrescribes `==`, sobrescribe también `hashCode` (por ejemplo con `Object.hash`).",
        "Toda clase es una interfaz implícita; `implements` no hereda código y `extends` sí.",
        "Los mixins reutilizan comportamiento con `with`; los modificadores de Dart 3 controlan la extensibilidad.",
        "Las extensiones añaden métodos de forma estática a tipos ajenos.",
      ],
    },
    {
      slug: "dart-records-y-patrones",
      title: "Records y pattern matching en Dart 3",
      summary:
        "Usa records para devolver varios valores y patrones para desestructurar, validar JSON y escribir switch expressions con guardas en Dart 3.",
      skillId: "dart",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Dart 3 introdujo dos características que cambiaron la forma de escribir código: los **records**, tuplas tipadas e inmutables, y los **patrones**, que permiten comprobar la forma de un valor y extraer sus partes en una sola construcción. Juntos eliminan mucho código repetitivo, en especial al trabajar con JSON y con estados.",
        },
        { type: "h2", text: "Records" },
        {
          type: "p",
          text: "Un record agrupa varios valores sin necesidad de definir una clase. Puede tener campos posicionales (`$1`, `$2`) y con nombre. Su tipo es estructural: `(int, String)` es el mismo tipo en cualquier parte del programa, y dos records con los mismos valores son **iguales** con `==`, con `hashCode` coherente.",
        },
        {
          type: "code",
          lang: "dart",
          code: `(double min, double max) rango(List<double> valores) {
  var min = valores.first, max = valores.first;
  for (final v in valores) {
    if (v < min) min = v;
    if (v > max) max = v;
  }
  return (min, max);
}

({String nombre, int edad}) parsearPersona(String linea) {
  final partes = linea.split(',');
  return (nombre: partes[0].trim(), edad: int.parse(partes[1]));
}

void main() {
  final r = rango([3, 9, 1]);
  print('\${r.$1} - \${r.$2}');          // 1.0 - 9.0

  final (min, max) = rango([4, 2]);     // desestructuración
  final (:nombre, :edad) = parsearPersona('Ana, 31');
  print('$nombre $edad $min $max');

  print((1, 'a') == (1, 'a'));          // true: igualdad por valor
}`,
          caption: "Los records son perfectos para devolver varios valores sin crear una clase.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Usa records para datos locales y efímeros (resultados de funciones, claves compuestas de un Map). Cuando un concepto aparece en muchos lugares, tiene comportamiento o necesita documentación, crea una clase con nombre.",
        },
        { type: "h2", text: "Switch expressions y patrones" },
        {
          type: "p",
          text: "La nueva `switch` **expresión** devuelve un valor, no necesita `break` y el compilador exige que sea exhaustiva. Cada caso es un patrón: constantes, rangos relacionales (`>= 0`), tipos, records, listas, mapas y objetos, combinables con `||`, `&&` y guardas `when`.",
        },
        {
          type: "code",
          lang: "dart",
          code: `String clasificarTemperatura(double grados) => switch (grados) {
      < 0 => 'congelante',
      >= 0 && < 18 => 'fresco',
      >= 18 && < 28 => 'agradable',
      _ => 'caluroso',
    };

String describir(Object valor) => switch (valor) {
      int n when n.isEven => 'entero par $n',
      int n => 'entero impar $n',
      String(isEmpty: true) => 'texto vacío',
      String s => 'texto de \${s.length}',
      [] => 'lista vacía',
      [final primero, ...] => 'lista que empieza con $primero',
      (int x, int y) => 'punto ($x, $y)',
      _ => 'otra cosa',
    };`,
        },
        { type: "h2", text: "Validar JSON con patrones" },
        {
          type: "p",
          text: "Un caso de uso estrella: el JSON decodificado llega como `Object?` (mapas y listas de `dynamic`). En lugar de una cadena de `is` y casts, describes la forma esperada con un patrón de mapa. Si coincide, las variables quedan tipadas; si no, pasas al siguiente caso.",
        },
        {
          type: "code",
          lang: "dart",
          code: `import 'dart:convert';

sealed class Resultado {}
class Ok extends Resultado { final String nombre; final int edad; Ok(this.nombre, this.edad); }
class Fallo extends Resultado { final String motivo; Fallo(this.motivo); }

Resultado leerUsuario(String cuerpo) {
  final json = jsonDecode(cuerpo);
  if (json case {'nombre': String nombre, 'edad': int edad} when edad >= 0) {
    return Ok(nombre, edad);
  }
  return Fallo('Formato inesperado: $cuerpo');
}`,
          caption: "if-case comprueba la forma y extrae valores tipados en una sola línea.",
        },
        {
          type: "list",
          items: [
            "Los patrones de mapa ignoran claves extra; los de lista exigen la longitud exacta salvo que uses `...`.",
            "`_` es el comodín: coincide con cualquier cosa sin crear variable (desde Dart 3.7 también en parámetros).",
            "`final x` o `var x` dentro de un patrón captura el valor; un tipo como `int n` comprueba y captura.",
            "`case` también funciona en `for` y en declaraciones: `for (final (clave, valor) in pares)`.",
          ],
        },
        { type: "h2", text: "Patrones de objeto" },
        {
          type: "p",
          text: "El patrón `Punto(x: var x, y: 0)` llama a los getters `x` e `y` del objeto y los compara o captura. Funciona con cualquier clase sin que tengas que implementar nada, lo que hace muy natural combinar patrones con las sealed classes de la próxima lección. Si el nombre de la variable coincide con el getter, puedes abreviar: `Punto(:x, :y)`.",
        },
      ],
      keyTakeaways: [
        "Los records son tuplas tipadas e inmutables con igualdad por valor.",
        "Desestructura records con `final (a, b) = ...` y `final (:nombre) = ...`.",
        "La switch expression devuelve un valor y debe ser exhaustiva.",
        "Los patrones combinan tipos, rangos, listas, mapas y objetos con guardas `when`.",
        "`if (json case {...})` valida y tipa JSON sin casts manuales.",
      ],
    },
    {
      slug: "dart-sealed-classes",
      title: "Sealed classes y modelado de estados en Dart",
      summary:
        "Modela estados y resultados con sealed classes en Dart 3 y aprovecha los switch exhaustivos para que el compilador detecte casos olvidados.",
      skillId: "dart",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Muchos errores de software vienen de un caso que nadie manejó: el estado 'cargando' que no muestra nada, el error de red que se trata como éxito. Las **sealed classes** de Dart 3 permiten declarar un conjunto cerrado de subtipos, y el compilador usa ese conocimiento para exigir que cada `switch` contemple todos los casos.",
        },
        { type: "h2", text: "Qué significa sealed" },
        {
          type: "list",
          items: [
            "Una clase `sealed` es implícitamente abstracta: no se puede instanciar directamente.",
            "Sus subtipos directos solo pueden declararse **en la misma librería** (el mismo archivo, o sus `part`).",
            "Por eso el compilador conoce todos los subtipos y puede verificar la **exhaustividad** de un `switch`.",
            "Si añades un subtipo nuevo, cada `switch` que no lo maneje pasa a ser un error de compilación: el refactor te guía.",
          ],
        },
        {
          type: "code",
          lang: "dart",
          code: `sealed class EstadoPerfil {
  const EstadoPerfil();
}

final class Cargando extends EstadoPerfil {
  const Cargando();
}

final class Cargado extends EstadoPerfil {
  final String nombre;
  final int seguidores;
  const Cargado(this.nombre, this.seguidores);
}

final class ErrorPerfil extends EstadoPerfil {
  final String mensaje;
  final bool reintentable;
  const ErrorPerfil(this.mensaje, {this.reintentable = true});
}

String render(EstadoPerfil estado) => switch (estado) {
      Cargando() => 'Cargando...',
      Cargado(:final nombre, seguidores: 0) => '$nombre (aún sin seguidores)',
      Cargado(:final nombre, :final seguidores) => '$nombre · $seguidores seguidores',
      ErrorPerfil(:final mensaje, reintentable: true) => '$mensaje. Toca para reintentar',
      ErrorPerfil(:final mensaje) => mensaje,
    };`,
          caption: "Sin caso por defecto: si agregas un subtipo nuevo, render deja de compilar hasta que lo manejes.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita añadir un caso comodín `_` en switches sobre sealed classes. Compila, pero pierdes justamente la garantía: el día que agregues un subtipo, caerá en el comodín en silencio en lugar de avisarte.",
        },
        { type: "h2", text: "Resultados explícitos en lugar de excepciones" },
        {
          type: "p",
          text: "Un patrón muy usado es un tipo `Result` sellado con dos variantes. Obliga a quien llama a considerar el fallo, a diferencia de una excepción, que puede olvidarse. Es especialmente útil en capas de repositorio y casos de uso, donde los errores esperados (no encontrado, sin conexión, validación) forman parte del dominio.",
        },
        {
          type: "code",
          lang: "dart",
          code: `import 'dart:async';

sealed class Result<T> {
  const Result();
}

final class Success<T> extends Result<T> {
  final T value;
  const Success(this.value);
}

final class Failure<T> extends Result<T> {
  final Object error;
  const Failure(this.error);
}

Future<Result<int>> contarPedidos(String usuarioId) async {
  try {
    final total = await api.contar(usuarioId);
    return Success(total);
  } on TimeoutException catch (e) {
    return Failure(e);
  }
}

Future<void> main() async {
  final mensaje = switch (await contarPedidos('u1')) {
    Success(:final value) => 'Tienes $value pedidos',
    Failure(:final error) => 'No pudimos cargar tus pedidos ($error)',
  };
  print(mensaje);
}`,
        },
        { type: "h2", text: "Sealed frente a enum y polimorfismo" },
        {
          type: "p",
          text: "Si las variantes no llevan datos distintos, un `enum` basta; los enums de Dart son potentes (pueden tener campos, constructores y métodos) y también admiten switch exhaustivo. Usa sealed cuando cada variante tenga datos propios. Y recuerda la alternativa clásica: si la lógica pertenece a cada variante y se usa en un solo lugar, un método abstracto sobrescrito en cada subclase puede ser más claro. Sealed brilla cuando **muchas** operaciones distintas (renderizar, serializar, registrar) necesitan tratar todas las variantes.",
        },
        {
          type: "code",
          lang: "dart",
          code: `enum Plan {
  gratis(limite: 3),
  pro(limite: 50),
  empresa(limite: 1000);

  const Plan({required this.limite});
  final int limite;

  bool permite(int proyectos) => proyectos <= limite;
}`,
        },
        { type: "h2", text: "En Flutter" },
        {
          type: "p",
          text: "Las librerías de gestión de estado como Bloc o Riverpod encajan perfectamente con sealed classes: el estado de una pantalla es un tipo sellado y el widget hace un `switch` para decidir qué dibujar. El resultado es que el compilador te impide publicar una pantalla que olvide el estado de error, una de las fuentes más comunes de malas experiencias de usuario.",
        },
        {"type": "p", "text": "Un último detalle de diseño: marca los subtipos como `final class` salvo que tengas un motivo para extenderlos. Así nadie puede crear una subclase de `Cargado` en otro archivo que rompa las suposiciones de tus switches, y la jerarquía completa queda documentada en un único lugar."},
      ],
      keyTakeaways: [
        "Una `sealed class` tiene subtipos conocidos en su librería y habilita switches exhaustivos.",
        "Evita el comodín `_` en esos switches para no perder la verificación del compilador.",
        "Un `Result` sellado hace explícitos los errores esperados del dominio.",
        "Usa `enum` mejorado cuando las variantes no llevan datos propios.",
        "Sealed classes y switch encajan con Bloc o Riverpod para modelar estados de pantalla.",
      ],
    },
    {
      slug: "dart-async-future-y-stream",
      title: "Asincronía en Dart: Future, async/await y Streams",
      summary:
        "Entiende el event loop de Dart y domina Future, async/await, manejo de errores, Future.wait, Streams, async* y await for con ejemplos reales.",
      skillId: "dart",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Dart ejecuta tu código en un solo hilo por isolate, con un **event loop**. Las operaciones lentas, como red, disco o temporizadores, no bloquean: se inician y su resultado llega más tarde como un evento. Las herramientas para trabajar con ese modelo son `Future` (un valor que llegará) y `Stream` (una secuencia de valores que irán llegando).",
        },
        { type: "h2", text: "El event loop en breve" },
        {
          type: "p",
          text: "Hay dos colas: la de **microtareas** (continuaciones de futures ya completados, `scheduleMicrotask`) y la de **eventos** (E/S, temporizadores, mensajes). El loop vacía primero todas las microtareas y luego procesa un evento. Consecuencia práctica: si tu código hace un cálculo largo de forma síncrona, nada más puede ocurrir, ni siquiera redibujar la interfaz en Flutter.",
        },
        { type: "h2", text: "Future y async/await" },
        {
          type: "code",
          lang: "dart",
          code: `import 'dart:async';
import 'dart:convert';
import 'dart:io';

Future<Map<String, dynamic>> obtenerJson(Uri url) async {
  final cliente = HttpClient();
  try {
    final peticion = await cliente.getUrl(url);
    final respuesta = await peticion.close().timeout(const Duration(seconds: 5));
    if (respuesta.statusCode != 200) {
      throw HttpException('HTTP \${respuesta.statusCode}', uri: url);
    }
    final cuerpo = await respuesta.transform(utf8.decoder).join();
    return jsonDecode(cuerpo) as Map<String, dynamic>;
  } on TimeoutException {
    throw HttpException('Tiempo agotado', uri: url);
  } finally {
    cliente.close();
  }
}`,
          caption: "try/catch/finally funciona con await igual que con código síncrono.",
        },
        {
          type: "list",
          items: [
            "Una función `async` siempre devuelve un `Future`; un `return x` se envuelve en `Future.value(x)`.",
            "`await` pausa la función hasta que el future se complete, sin bloquear el hilo.",
            "Un error dentro de un future se propaga al `await` como una excepción normal.",
            "`Future.wait([a, b, c])` ejecuta en paralelo y espera a todos; con records puedes hacer `final (u, p) = await (futuroU, futuroP).wait;`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un future que nadie espera y que falla produce un **error no manejado** que puede tumbar tu programa o perderse en silencio. Activa el lint `unawaited_futures` y, cuando de verdad quieras lanzar algo sin esperar, hazlo explícito con `unawaited(tarea())` y maneja sus errores.",
        },
        { type: "h2", text: "Streams" },
        {
          type: "p",
          text: "Un `Stream` entrega varios valores a lo largo del tiempo: líneas de un archivo, mensajes de un WebSocket, cambios en una base de datos. Los consumes con `await for` o con `listen`. Los streams de **suscripción única** (como un archivo) solo admiten un oyente; los **broadcast** admiten varios, pero no guardan eventos para quien llegue tarde.",
        },
        {
          type: "code",
          lang: "dart",
          code: `import 'dart:convert';
import 'dart:io';

// Generador asíncrono: async* + yield
Stream<int> cuentaRegresiva(int desde) async* {
  for (var i = desde; i >= 0; i--) {
    await Future.delayed(const Duration(milliseconds: 100));
    yield i;
  }
}

Future<void> main() async {
  await for (final n in cuentaRegresiva(3)) {
    print(n); // 3 2 1 0
  }

  // Transformaciones como en colecciones
  final errores = File('app.log')
      .openRead()
      .transform(utf8.decoder)
      .transform(const LineSplitter())
      .where((linea) => linea.contains('ERROR'))
      .take(10);

  await for (final linea in errores) {
    print(linea);
  }
}`,
        },
        { type: "h2", text: "StreamController y cancelación" },
        {
          type: "p",
          text: "Para emitir eventos desde código imperativo usas `StreamController`. Lo importante en producción es la **gestión del ciclo de vida**: `listen` devuelve una `StreamSubscription` que debes cancelar cuando ya no la necesites (en Flutter, en `dispose`), y el controlador debe cerrarse con `close()`. Las suscripciones olvidadas son una fuente clásica de fugas de memoria y de callbacks que se ejecutan sobre pantallas ya destruidas.",
        },
        {
          type: "code",
          lang: "dart",
          code: `final controlador = StreamController<String>.broadcast();
final sub = controlador.stream.listen(print, onError: (e) => print('error: $e'));

controlador.add('hola');
controlador.addError(StateError('fallo'));
await sub.cancel();
await controlador.close();`,
        },
        {
          type: "p",
          text: "Una regla útil: si solo esperas un valor, usa `Future`; si esperas muchos o un flujo continuo, `Stream`. Y si un cálculo pesado bloquea el event loop, ni `async` ni los streams lo resuelven, porque siguen en el mismo hilo: para eso existen los isolates, que verás en el módulo avanzado.",
        },
        {"type": "h2", "text": "Errores comunes"},
        {"type": "list", "items": ["Usar `forEach` con una función `async`: no espera a cada elemento. Usa un `for` con `await` o `Future.wait` si quieres paralelismo.", "Esperar en serie operaciones independientes: tres `await` seguidos de 200 ms tardan 600 ms; con `Future.wait` tardan unos 200 ms.", "Escuchar dos veces un stream de suscripción única: lanza `StateError`. Conviértelo con `asBroadcastStream()` o reestructura el flujo."]},
      ],
      keyTakeaways: [
        "Dart usa un event loop de un solo hilo por isolate, con colas de microtareas y eventos.",
        "`async`/`await` hacen que el código asíncrono se lea como síncrono, incluido try/catch/finally.",
        "No dejes futures sin esperar: usa el lint `unawaited_futures` y `unawaited` explícito.",
        "Los streams entregan varios valores; consúmelos con `await for` y créalos con `async*`.",
        "Cancela las suscripciones y cierra los controladores para evitar fugas.",
      ],
    },
    // ───────────────────────── Avanzado ─────────────────────────
    {
      slug: "dart-isolates-y-concurrencia",
      title: "Isolates y concurrencia en Dart",
      summary:
        "Aprende cómo Dart logra paralelismo con isolates: memoria aislada, Isolate.run, puertos para comunicación, compute en Flutter y cuándo vale la pena.",
      skillId: "dart",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "`async` y `await` dan **concurrencia** (intercalar tareas que esperan), pero no **paralelismo** (ejecutar cálculos a la vez en varios núcleos). Para lo segundo, Dart usa **isolates**: unidades de ejecución con su propia memoria y su propio event loop. Entenderlos es clave para mantener una app de Flutter fluida a 60 o 120 fotogramas por segundo.",
        },
        { type: "h2", text: "Memoria aislada: sin locks, sin carreras" },
        {
          type: "p",
          text: "A diferencia de los threads de Java o C++, los isolates **no comparten memoria mutable**. Cada uno tiene su heap y su recolector de basura, y se comunican enviando mensajes. Esto elimina de raíz las condiciones de carrera y la necesidad de mutex: nunca dos isolates modifican el mismo objeto. El costo es que los datos enviados se copian, salvo algunos tipos inmutables y los objetos que transfieres explícitamente.",
        },
        { type: "h2", text: "Isolate.run: la forma simple" },
        {
          type: "code",
          lang: "dart",
          code: `import 'dart:convert';
import 'dart:io';
import 'dart:isolate';

class Pedido {
  final String id;
  final double total;
  Pedido(this.id, this.total);
  factory Pedido.fromJson(Map<String, dynamic> j) =>
      Pedido(j['id'] as String, (j['total'] as num).toDouble());
}

List<Pedido> _parsear(String cuerpo) {
  final lista = jsonDecode(cuerpo) as List<dynamic>;
  return [for (final j in lista) Pedido.fromJson(j as Map<String, dynamic>)];
}

Future<void> main() async {
  final cuerpo = await File('pedidos_grandes.json').readAsString();

  // Se ejecuta en otro isolate; el resultado vuelve copiado al principal
  final pedidos = await Isolate.run(() => _parsear(cuerpo));
  print('Procesados: \${pedidos.length}');
}`,
          caption: "Decodificar un JSON de varios megas en otro isolate evita congelar la interfaz.",
        },
        {
          type: "p",
          text: "`Isolate.run` crea un isolate, ejecuta la función, devuelve el resultado y lo destruye. En Flutter, `compute(funcion, mensaje)` hace lo mismo y además funciona en la web, donde no hay isolates reales y se ejecuta en el mismo hilo. La función que pasas debe poder enviarse: si es una closure, todo lo que capture debe ser enviable, así que evita capturar objetos con sockets, `ReceivePort` o estado de la interfaz.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Crear un isolate cuesta del orden de milisegundos y copiar mensajes grandes también tiene costo. Para tareas de microsegundos, el overhead es mayor que la ganancia. Úsalos para trabajos de decenas de milisegundos o más: parsear JSON grande, procesar imágenes, cifrar, comprimir o buscar en grandes listas.",
        },
        { type: "h2", text: "Isolates de larga vida con puertos" },
        {
          type: "p",
          text: "Si vas a enviar muchas tareas, crear un isolate por cada una es caro. En su lugar, lanzas un isolate trabajador con `Isolate.spawn` y te comunicas mediante un `ReceivePort` (donde recibes mensajes) y un `SendPort` (por donde los envías). El patrón típico es un saludo inicial en el que el trabajador te manda su propio `SendPort`.",
        },
        {
          type: "code",
          lang: "dart",
          code: `import 'dart:async';
import 'dart:isolate';

void trabajador(SendPort alPrincipal) {
  final entrada = ReceivePort();
  alPrincipal.send(entrada.sendPort);         // 1) saludo: aquí me escribes
  entrada.listen((mensaje) {
    if (mensaje == null) {
      entrada.close();                        // señal de terminar
      return;
    }
    final n = mensaje as int;
    alPrincipal.send((n, _fibonacci(n)));     // 2) respuesta como record
  });
}

int _fibonacci(int n) => n < 2 ? n : _fibonacci(n - 1) + _fibonacci(n - 2);

Future<void> main() async {
  final respuestas = ReceivePort();
  await Isolate.spawn(trabajador, respuestas.sendPort);
  final eventos = StreamIterator(respuestas);

  await eventos.moveNext();
  final alTrabajador = eventos.current as SendPort;

  for (final n in [30, 32, 35]) {
    alTrabajador.send(n);
    await eventos.moveNext();
    print(eventos.current);   // (30, 832040) ...
  }
  alTrabajador.send(null);
  respuestas.close();
}`,
        },
        { type: "h2", text: "Patrones y precauciones" },
        {
          type: "list",
          items: [
            "Las funciones de entrada de `Isolate.spawn` deben ser de nivel superior o estáticas.",
            "Los isolates no ven las variables globales del principal: cada uno tiene su copia inicializada de nuevo.",
            "En Flutter, los plugins de plataforma requieren `BackgroundIsolateBinaryMessenger.ensureInitialized` para usarse desde un isolate secundario.",
            "Para paralelizar muchos trabajos, mantén un pool del tamaño de `Platform.numberOfProcessors` en lugar de crear isolates sin límite.",
            "Gestiona errores con `onError` y `onExit` en `Isolate.spawn`; con `Isolate.run` el error se relanza en el `await`.",
          ],
        },
        {
          type: "p",
          text: "Antes de recurrir a isolates, perfila. Muchas veces el problema es un algoritmo ineficiente o un trabajo que se repite en cada fotograma, y la solución es cachear o mover el cálculo fuera del método `build`. Los isolates son la herramienta correcta cuando el trabajo es inevitable y pesado.",
        },
      ],
      keyTakeaways: [
        "`async` da concurrencia en un hilo; los isolates dan paralelismo real.",
        "Los isolates no comparten memoria mutable: se comunican copiando mensajes, sin locks.",
        "`Isolate.run` y `compute` son la forma simple para tareas puntuales y pesadas.",
        "Para muchas tareas, usa un isolate de larga vida con `SendPort` y `ReceivePort`.",
        "Crear isolates y copiar datos tiene costo: perfila y úsalos para trabajos de decenas de milisegundos o más.",
      ],
    },
    {
      slug: "dart-genericos-extension-types-y-rendimiento",
      title: "Genéricos, extension types y rendimiento en Dart",
      summary:
        "Profundiza en genéricos reificados, extension types de costo cero y el modelo de compilación JIT/AOT de Dart para escribir código rápido y seguro.",
      skillId: "dart",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "En el nivel avanzado, escribir buen Dart implica aprovechar el sistema de tipos para expresar restricciones sin costo en tiempo de ejecución y entender cómo se compila tu código para no pelear contra el runtime. En esta lección verás genéricos, extension types y las claves del rendimiento.",
        },
        { type: "h2", text: "Genéricos reificados" },
        {
          type: "p",
          text: "A diferencia de Java, los genéricos de Dart son **reificados**: el tipo concreto existe en tiempo de ejecución. Una `List<int>` sabe que es de enteros, así que `lista is List<int>` funciona y añadir un `String` a través de una referencia `List<Object>` lanza un error. Puedes acotar parámetros de tipo con `extends`.",
        },
        {
          type: "code",
          lang: "dart",
          code: `T maximo<T extends Comparable<T>>(Iterable<T> valores) {
  final it = valores.iterator;
  if (!it.moveNext()) throw StateError('Colección vacía');
  var mejor = it.current;
  while (it.moveNext()) {
    if (it.current.compareTo(mejor) > 0) mejor = it.current;
  }
  return mejor;
}

class Cache<K, V> {
  final _datos = <K, V>{};
  final int capacidad;
  Cache(this.capacidad);

  V obtener(K clave, V Function() crear) {
    final existente = _datos.remove(clave);
    final valor = existente ?? crear();
    _datos[clave] = valor;   // LinkedHashMap: reinsertar la pone al final
    if (_datos.length > capacidad) _datos.remove(_datos.keys.first);
    return valor;
  }
}

void main() {
  print(maximo([3, 9, 2]));          // 9
  print(maximo(['pera', 'uva']));    // uva
  final List<Object> lista = <int>[1, 2];
  // lista.add('x');                 // TypeError en ejecución: es List<int>
}`,
          caption: "El Map por defecto de Dart es un LinkedHashMap y conserva el orden de inserción.",
        },
        { type: "h2", text: "Extension types: abstracciones de costo cero" },
        {
          type: "p",
          text: "Desde Dart 3.3, un `extension type` envuelve un tipo existente con una interfaz nueva **solo en tiempo de compilación**: en ejecución sigue siendo el valor original, sin objeto adicional ni asignación de memoria. Son ideales para dar tipos distintos a valores que comparten representación, como identificadores, y para envolver objetos de JavaScript en la interoperabilidad web (`dart:js_interop` se basa en ellos).",
        },
        {
          type: "code",
          lang: "dart",
          code: `extension type UsuarioId(String valor) {
  UsuarioId.validado(this.valor) {
    if (!valor.startsWith('usr_')) throw FormatException('Id inválido', valor);
  }
}

extension type PedidoId(String valor) {}

void cancelarPedido(PedidoId id) => print('Cancelando \${id.valor}');

void main() {
  final usuario = UsuarioId.validado('usr_42');
  final pedido = PedidoId('ord_7');
  cancelarPedido(pedido);
  // cancelarPedido(usuario);   // error de compilación: tipos distintos
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los extension types no son una frontera de seguridad: con un cast (`valor as String` o al revés) el chequeo desaparece, porque en ejecución no existen. Úsalos para evitar errores de programación, no para validar datos no confiables.",
        },
        { type: "h2", text: "JIT, AOT y por qué importa" },
        {
          type: "list",
          items: [
            "En desarrollo, Dart usa una VM con **JIT**: compila sobre la marcha y permite el **hot reload** de Flutter en menos de un segundo.",
            "En producción móvil y de escritorio, Flutter compila **AOT** a código máquina: arranque rápido y rendimiento predecible, sin JIT.",
            "Para servidores y CLIs, `dart compile exe` genera un binario AOT autocontenido; `dart compile aot-snapshot` produce un snapshot más pequeño.",
            "En la web, `dart compile js` usa dart2js y `dart compile wasm` genera WebAssembly con GC, más rápido en navegadores modernos.",
            "Mide en modo **profile** o **release**: el modo debug es mucho más lento y engaña al perfilar.",
          ],
        },
        { type: "h2", text: "Claves de rendimiento" },
        {
          type: "p",
          text: "El recolector de basura de Dart es generacional y está optimizado para muchos objetos de vida corta, así que crear objetos pequeños es barato. Aun así, evita trabajo repetido en rutas calientes: en Flutter, no crees objetos costosos ni hagas cálculos en cada llamada a `build`. Usa constructores `const` para widgets y valores que no cambian, porque se crean una sola vez y permiten que el framework salte comparaciones.",
        },
        {
          type: "code",
          lang: "dart",
          code: `// Mal: concatenar en un bucle crea un String nuevo en cada iteración
var texto = '';
for (final linea in lineas) {
  texto += '$linea\\n';
}

// Bien: StringBuffer acumula sin copias intermedias
final buffer = StringBuffer();
for (final linea in lineas) {
  buffer.writeln(linea);
}
final resultado = buffer.toString();

// Listas de números grandes: Float64List (de dart:typed_data) usa memoria contigua sin boxing
final muestras = Float64List(1000000);`,
        },
        {
          type: "p",
          text: "Para perfilar, usa **Dart DevTools**: el perfilador de CPU muestra dónde se va el tiempo, la vista de memoria detecta fugas (objetos retenidos por suscripciones o closures) y en Flutter la vista de rendimiento marca los fotogramas que superan su presupuesto. En servidores, `package:benchmark_harness` te ayuda a escribir micro benchmarks repetibles. Y como siempre, mide antes y después de cada optimización.",
        },
      ],
      keyTakeaways: [
        "Los genéricos de Dart son reificados: el tipo existe en ejecución y se verifica.",
        "Los extension types dan seguridad de tipos sin costo en ejecución, pero no son una frontera de seguridad.",
        "Desarrollo usa JIT con hot reload; producción usa AOT nativo, JavaScript o WebAssembly.",
        "Perfila siempre en modo profile o release con DevTools.",
        "Usa `const`, `StringBuffer` y `typed_data` en rutas calientes.",
      ],
    },
    // ───────────────────────── En producción ─────────────────────────
    {
      slug: "dart-paquetes-pub-y-testing",
      title: "Paquetes con pub y testing en Dart",
      summary:
        "Gestiona dependencias con pubspec.yaml y pub, estructura un paquete, configura lints y escribe tests unitarios, asíncronos y con mocks en Dart.",
      skillId: "dart",
      level: "intermedio",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Un proyecto profesional de Dart se apoya en dos pilares: un manejo de dependencias reproducible con **pub** y una suite de tests confiable. Ambos vienen integrados en el SDK, sin herramientas externas.",
        },
        { type: "h2", text: "pubspec.yaml y pubspec.lock" },
        {
          type: "code",
          lang: "yaml",
          code: `name: inventario
description: Servicio de inventario
version: 1.2.0
publish_to: none          # una app, no un paquete público

environment:
  sdk: ^3.6.0

dependencies:
  http: ^1.2.2
  collection: ^1.19.0

dev_dependencies:
  test: ^1.25.0
  mocktail: ^1.0.4
  lints: ^5.0.0`,
          caption: "El caret ^1.2.2 acepta >=1.2.2 y <2.0.0, siguiendo versionado semántico.",
        },
        {
          type: "list",
          items: [
            "`dart pub add http` agrega la dependencia con una restricción caret; `dart pub add --dev test` la agrega a desarrollo.",
            "`dart pub get` resuelve versiones y escribe `pubspec.lock`. **Versiona el lock en aplicaciones**; en paquetes publicados no se usa para resolver.",
            "`dart pub upgrade` actualiza dentro de las restricciones; `dart pub outdated` muestra qué está desactualizado y qué bloquea las actualizaciones.",
            "Desde Dart 3.6, los **pub workspaces** permiten monorepos con una sola resolución compartida entre paquetes.",
          ],
        },
        {
          type: "p",
          text: "La estructura de un paquete es convencional: `lib/` contiene el código público (lo que se importa con `package:inventario/...`), `lib/src/` el código privado de implementación, `bin/` los ejecutables y `test/` los tests. Exporta tu API pública desde un archivo `lib/inventario.dart` y mantén lo demás en `src/` para poder cambiarlo sin romper a nadie.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Antes de agregar un paquete de pub.dev, revisa su puntuación (pub points), si es de un publicador verificado, su última actualización y sus dependencias transitivas. Cada dependencia es código que ejecutas con todos tus permisos.",
        },
        { type: "h2", text: "Lints y análisis" },
        {
          type: "p",
          text: "Incluye `package:lints/recommended.yaml` (o `flutter_lints` en Flutter) en `analysis_options.yaml` y haz que `dart analyze --fatal-infos` falle en la CI. Reglas como `unawaited_futures`, `avoid_dynamic_calls` y `prefer_final_locals` previenen errores reales. `dart fix --apply` corrige automáticamente muchas advertencias y migraciones de API.",
        },
        { type: "h2", text: "Tests con package:test" },
        {
          type: "code",
          lang: "dart",
          code: `import 'package:inventario/inventario.dart';
import 'package:mocktail/mocktail.dart';
import 'package:test/test.dart';

class MockApi extends Mock implements ApiStock {}

void main() {
  late MockApi api;
  late Inventario inventario;

  setUp(() {
    api = MockApi();
    inventario = Inventario(api);
  });

  group('reservar', () {
    test('descuenta stock cuando hay unidades', () async {
      when(() => api.stock('sku-1')).thenAnswer((_) async => 5);

      final resultado = await inventario.reservar('sku-1', 2);

      expect(resultado, equals(3));
      verify(() => api.actualizar('sku-1', 3)).called(1);
    });

    test('lanza si no alcanza el stock', () {
      when(() => api.stock('sku-1')).thenAnswer((_) async => 1);

      expect(inventario.reservar('sku-1', 2), throwsA(isA<SinStock>()));
    });
  });
}`,
          caption: "mocktail crea dobles sin generar código; setUp prepara un estado limpio por test.",
        },
        {
          type: "list",
          items: [
            "`dart test` ejecuta todo; `dart test -n 'reservar'` filtra por nombre y `--coverage=coverage` mide cobertura.",
            "Los tests asíncronos devuelven un `Future`; el runner espera a que se complete. Con `expectLater` esperas matchers asíncronos.",
            "Para streams, `emitsInOrder([1, 2, emitsDone])` verifica la secuencia completa.",
            "Controla el tiempo con `package:fake_async` en lugar de `Future.delayed` reales, para tests rápidos y deterministas.",
            "En Flutter, `flutter_test` añade `testWidgets` para probar widgets y los tests de integración corren en dispositivos reales.",
          ],
        },
        {
          type: "p",
          text: "Mockea solo en los bordes: clientes HTTP, almacenamiento, reloj. Para la lógica de dominio, prueba con objetos reales; es más simple y los tests sobreviven a los refactors. Si una clase es difícil de probar porque crea sus dependencias por dentro, inyéctalas por el constructor: es la misma regla que facilita cambiar de implementación más adelante.",
        },
        {"type": "h2", "text": "Una CI que da confianza"},
        {"type": "list", "items": ["Ejecuta en cada push `dart format --output=none --set-exit-if-changed .`, `dart analyze --fatal-infos` y `dart test`, en ese orden: lo más barato primero.", "Cachea el directorio de pub (`~/.pub-cache`) entre ejecuciones para acelerar `dart pub get`.", "Prueba contra la versión mínima del SDK que declaras en `environment` y contra la estable actual si publicas paquetes.", "Antes de publicar en pub.dev, `dart pub publish --dry-run` detecta problemas de metadatos, licencia y archivos incluidos."]},
        {"type": "p", "text": "Por último, usa la cobertura como linterna para encontrar código sin probar, no como meta. Un test que ejecuta una línea sin verificar su resultado sube el porcentaje pero no protege nada; lo que vale es que un cambio incorrecto en una regla de negocio haga fallar un test con un mensaje claro."},
      ],
      keyTakeaways: [
        "Declara dependencias en `pubspec.yaml` con restricciones caret y versiona `pubspec.lock` en apps.",
        "Organiza el código en `lib/`, `lib/src/`, `bin/` y `test/`, exportando solo la API pública.",
        "Activa lints recomendados y haz que el análisis falle en la CI.",
        "Usa `package:test` con `group`, `setUp` y matchers; mocktail para dobles en los bordes.",
        "Controla el tiempo con `fake_async` para tests asíncronos deterministas.",
      ],
    },
    {
      slug: "dart-flutter-y-produccion",
      title: "Dart en producción: Flutter, servidores y seguridad",
      summary:
        "Conoce el contexto de Dart en producción: Flutter y su modelo de widgets, Dart en el servidor, builds de release, observabilidad y seguridad.",
      skillId: "dart",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "La gran mayoría del Dart que se ejecuta en el mundo lo hace dentro de apps de **Flutter**, en iOS, Android, web y escritorio. También hay servicios backend en Dart, sobre todo en equipos que quieren compartir modelos y validaciones con su app. En esta lección verás cómo se conecta todo lo aprendido con esos contextos de producción.",
        },
        { type: "h2", text: "Flutter en lo esencial" },
        {
          type: "p",
          text: "En Flutter la interfaz es una función del estado: describes un **árbol de widgets** inmutables y el framework calcula qué cambió para redibujar lo mínimo. Por eso aparecen por todas partes los conceptos de Dart que has visto: constructores `const`, parámetros con nombre, collection if/for, sealed classes para estados y async para cargar datos.",
        },
        {
          type: "code",
          lang: "dart",
          code: `class PerfilView extends StatelessWidget {
  const PerfilView({super.key, required this.estado, required this.onReintentar});

  final EstadoPerfil estado;
  final VoidCallback onReintentar;

  @override
  Widget build(BuildContext context) => switch (estado) {
        Cargando() => const Center(child: CircularProgressIndicator()),
        Cargado(:final nombre, :final seguidores) => Column(
            children: [
              Text(nombre, style: Theme.of(context).textTheme.headlineSmall),
              if (seguidores > 0) Text('$seguidores seguidores'),
            ],
          ),
        ErrorPerfil(:final mensaje) => TextButton(onPressed: onReintentar, child: Text(mensaje)),
      };
}`,
          caption: "Un widget sin estado que dibuja cada variante de un estado sellado.",
        },
        {
          type: "list",
          items: [
            "Mantén `build` rápido y puro: nada de peticiones de red ni cálculos pesados ahí, porque se ejecuta muchas veces.",
            "Usa `const` en widgets que no dependen del estado para que Flutter los reutilice.",
            "Separa la lógica en clases testeables (Bloc, Riverpod, ChangeNotifier) y deja los widgets como presentación.",
            "Cancela suscripciones y controladores en `dispose` y verifica `context.mounted` tras un `await` antes de usar el `BuildContext`.",
          ],
        },
        { type: "h2", text: "Builds de release" },
        {
          type: "code",
          lang: "bash",
          code: `# Android: App Bundle ofuscado, con símbolos separados para desofuscar trazas
flutter build appbundle --release --obfuscate --split-debug-info=build/symbols

# iOS
flutter build ipa --release --obfuscate --split-debug-info=build/symbols

# Web con WebAssembly
flutter build web --wasm

# Servidor: binario nativo en una imagen mínima
dart compile exe bin/server.dart -o build/server`,
        },
        {
          type: "p",
          text: "Guarda los símbolos de cada versión: sin ellos no podrás leer las trazas de errores ofuscadas que lleguen de producción. Pasa la configuración por entorno con `--dart-define` o `--dart-define-from-file`, y recuerda que esos valores quedan **dentro del binario**.",
        },
        { type: "h2", text: "Seguridad" },
        {
          type: "list",
          items: [
            "**Nunca pongas secretos en la app**: claves de API privadas en `--dart-define`, en assets o en el código se extraen fácilmente del APK o del bundle web; la ofuscación no lo impide. Los secretos viven en tu backend.",
            "Guarda tokens de sesión con almacenamiento seguro de la plataforma (Keychain, Keystore mediante `flutter_secure_storage`), no en `SharedPreferences`.",
            "Valida en el servidor todo lo que llegue del cliente: un cliente Flutter puede modificarse, así que sus validaciones son solo de experiencia de usuario.",
            "No desactives la validación de certificados (`badCertificateCallback` que devuelve `true`) fuera de entornos de desarrollo controlados.",
            "Al decodificar JSON, valida forma y tipos con patrones o modelos generados; nunca confíes en casts a ciegas con `as`.",
            "Audita dependencias: revisa los paquetes de pub.dev y mantenlos actualizados, en especial los que tocan red, criptografía o almacenamiento.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "En Flutter web todo tu código Dart se entrega al navegador compilado a JavaScript o Wasm. Cualquier lógica de autorización o precio que viva solo en el cliente puede ser manipulada desde las herramientas del navegador.",
        },
        { type: "h2", text: "Dart en el servidor" },
        {
          type: "p",
          text: "Para backends, `package:shelf` ofrece un modelo de handlers y middleware similar a Express, y frameworks como Dart Frog o Serverpod añaden enrutamiento, ORM y generación de clientes. Los binarios AOT arrancan en milisegundos y ocupan poca memoria, lo que los hace muy adecuados para contenedores y entornos serverless como Cloud Run. Usa varios isolates para aprovechar todos los núcleos, ya que cada isolate atiende peticiones en su propio event loop.",
        },
        { type: "h2", text: "Observabilidad y errores" },
        {
          type: "p",
          text: "Captura todos los errores no manejados: en Flutter, configura `FlutterError.onError` y `PlatformDispatcher.instance.onError`; en servidores, envuelve el arranque en `runZonedGuarded`. Envíalos a un servicio como Sentry o Firebase Crashlytics con la versión y los símbolos correctos. Usa `package:logging` con niveles y formato estructurado, y monitorea métricas de producto como el tiempo de arranque, los fotogramas lentos y la tasa de errores por versión, para detectar regresiones antes de que lleguen a todos tus usuarios mediante lanzamientos graduales.",
        },
      ],
      keyTakeaways: [
        "En Flutter la UI es un árbol de widgets inmutables; mantén `build` rápido y usa `const`.",
        "Compila en release con ofuscación y guarda los símbolos para leer trazas de producción.",
        "Nunca incluyas secretos en la app: todo lo que va en el binario puede extraerse.",
        "Guarda tokens en almacenamiento seguro y valida todo en el servidor.",
        "Captura errores globales y envíalos a un servicio de monitoreo con la versión correcta.",
      ],
    },
  ],
};

export default track;
