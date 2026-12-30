import type { Lesson } from "../../types";

/** Dart: Tus propios tipos y Dart 3 moderno (lecciones 9–16). Ver docs/curriculum/dart.md */
const lessons: Lesson[] = [
  {
    slug: "dart-clases-y-constructores",
    title: "Clases y constructores",
    summary: "Crea tus propios tipos en Dart: clases con campos final, constructores con this. y con nombre, getters y miembros privados con guion bajo.",
    skillId: "dart",
    level: "principiante",
    minutes: 8,
    module: "Tus propios tipos",
    objective: "crear una clase con campos `final`, constructores con `this.` y con nombre, getters y miembros privados.",
    blocks: [
      {
        type: "p",
        text: "En tu tienda online, un producto tiene nombre, precio y stock. Hasta ahora lo guardarías en tres variables sueltas o en un `Map`, y nada impide que alguien escriba `'precio': 'caro'`. Necesitas un tipo `Producto` que agrupe esos datos y sepa sus propias reglas.",
      },
      {
        type: "term",
        term: "Clase",
        definition: "el molde con el que describes un tipo propio: qué datos tiene (campos) y qué sabe hacer (métodos).",
      },
      {
        type: "term",
        term: "Objeto (instancia)",
        definition: "cada valor concreto creado con ese molde. «Remera azul a 15» es un objeto de la clase `Producto`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una clase es como el formulario en blanco de alta de un producto; cada objeto es un formulario completo. El formulario define los casilleros y las reglas («el precio no puede ser negativo»); cada copia completa tiene sus propios datos.",
      },
      { type: "h2", text: "Tu primera clase" },
      {
        type: "code",
        lang: "dart",
        code: `class Producto {
  final String nombre;   // campos: los datos de cada objeto
  final double precio;
  int stock;

  // Constructor: this.x copia el argumento al campo x
  Producto(this.nombre, this.precio, {this.stock = 0});

  bool get disponible => stock > 0;   // getter: un dato calculado

  void vender(int unidades) => stock -= unidades; // método
}

void main() {
  final remera = Producto('Remera', 15, stock: 3);
  remera.vender(1);
  print('\${remera.nombre}: \${remera.stock} (\${remera.disponible})'); // Remera: 2 (true)
}`,
      },
      {
        type: "list",
        items: [
          "Los campos `final` se asignan una vez, en el constructor, y no cambian.",
          "El constructor lleva el nombre de la clase; `this.nombre` ahorra escribir la asignación a mano.",
          "Un getter (`get disponible`) se usa como un campo, pero se calcula cada vez.",
          "Para crear un objeto llamas al constructor como a una función: `Producto(...)`, sin `new`.",
        ],
      },
      {
        type: "check",
        question: "Intentas `remera.precio = 10;` con la clase de arriba. ¿Qué pasa?",
        options: [
          "Funciona: cualquier campo se puede cambiar desde afuera de la clase.",
          "El analizador marca error, porque `precio` es `final`.",
          "Cambia el precio de todos los productos, porque el campo es compartido.",
        ],
        answer: 1,
        explanation: "Un campo `final` solo se asigna en el constructor. Si el precio debe poder cambiar, el diseño tiene que decirlo de forma explícita, por ejemplo con un método que valide el nuevo valor.",
      },
      { type: "h2", text: "Constructores con nombre y validación" },
      {
        type: "p",
        text: "Una clase puede tener varios constructores, cada uno con su nombre: `Producto.gratis(...)`, `Producto.desdeMap(...)`. Antes del cuerpo puede ir una lista de inicializadores, después de `:`, donde se calculan campos o se comprueban reglas con `assert`.",
      },
      {
        type: "code",
        lang: "dart",
        code: `class Producto {
  final String nombre;
  final double precio;

  Producto(this.nombre, this.precio)
      : assert(precio >= 0, 'El precio no puede ser negativo');

  // Constructor con nombre: otra forma de crear el mismo tipo
  Producto.gratis(String nombre) : this(nombre, 0);
}`,
        caption: "assert se comprueba mientras desarrollas; en una build de producción se omite.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: confiar en `assert` para validar datos de usuarios. Los `assert` solo se ejecutan en desarrollo y en tests; en un binario de producción desaparecen. Para datos que vienen de afuera, lanza una excepción (lo ves en la lección siguiente con `factory`).",
      },
      { type: "h2", text: "Privado con guion bajo" },
      {
        type: "p",
        text: "En Dart no hay palabras como `private`. Un nombre que empieza con `_` es privado **del archivo**: nadie fuera de ese archivo lo puede usar. Así proteges los datos internos y expones solo lo que quieres, con getters o métodos.",
      },
      {
        type: "term",
        term: "Librería",
        definition: "en Dart, cada archivo `.dart` con su código. Lo que empieza con `_` solo se ve dentro de esa librería.",
      },
      {
        type: "try",
        prompt: "Escribe una clase `Cuenta` con un saldo privado `_saldo` que empieza en 0, un getter `saldo` para leerlo y un método `depositar(double monto)` que no acepte montos menores o iguales a 0.",
        answer: "`class Cuenta { double _saldo = 0; double get saldo => _saldo; void depositar(double monto) { if (monto <= 0) throw ArgumentError('Monto inválido'); _saldo += monto; } }`. Desde otro archivo se puede leer `cuenta.saldo`, pero no escribir `cuenta._saldo = 1000`.",
      },
      {
        type: "check",
        question: "Dos clases en el mismo archivo, `Carrito` y `Pedido`. `Pedido` accede a `carrito._items`. ¿Qué pasa?",
        options: [
          "Error: `_items` es privado de la clase `Carrito` y nadie más puede leerlo.",
          "Funciona, porque lo privado en Dart es por archivo, no por clase.",
          "Funciona solo si `Pedido` hereda de `Carrito`.",
        ],
        answer: 1,
        explanation: "La privacidad de Dart es por librería (archivo). Si quieres que `Pedido` no vea los datos internos de `Carrito`, ponlos en archivos distintos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Crea dos productos con los mismos datos y compáralos con `==`: vas a llevarte una sorpresa. En la próxima lección ves cómo hacer que dos objetos con los mismos datos sean iguales y cómo validar con un constructor `factory`.",
      },
    ],
    keyTakeaways: [
      "Una clase agrupa datos (campos) y comportamiento (métodos); cada objeto tiene sus propios datos.",
      "`this.campo` en el constructor asigna el argumento; los campos `final` no cambian después.",
      "Puedes tener constructores con nombre y una lista de inicializadores después de `:`.",
      "Lo que empieza con `_` es privado del archivo, no de la clase.",
    ],
  },
  {
    slug: "dart-igualdad-const-y-factory",
    title: "Igualdad, const y factory",
    summary: "Haz que dos objetos con los mismos datos sean iguales con == y hashCode, crea instancias const y valida datos en un constructor factory.",
    skillId: "dart",
    level: "intermedio",
    minutes: 8,
    module: "Tus propios tipos",
    objective: "hacer que dos objetos con los mismos datos sean iguales, crear instancias `const` y validar en un constructor `factory`.",
    blocks: [
      {
        type: "p",
        text: "Guardas los productos del carrito en un `Set` para no repetirlos. Una persona agrega «Remera, 15» dos veces y… aparecen dos. Para Dart son dos objetos distintos, aunque tengan los mismos datos. Para tu tienda, son el mismo producto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Dos billetes de 100 son objetos físicos distintos, pero para pagar valen lo mismo: te importa su valor, no cuál billete es. Por defecto, Dart compara objetos como si fueran personas («¿eres tú?»). Tú puedes pedirle que los compare como billetes («¿valen lo mismo?»).",
      },
      {
        type: "term",
        term: "Objeto de valor",
        definition: "un objeto que se identifica por sus datos y no cambia, como un monto de dinero o una fecha. Dos con los mismos datos se consideran iguales.",
      },
      { type: "h2", text: "== y hashCode" },
      {
        type: "code",
        lang: "dart",
        code: `class Dinero {
  final int centavos;
  final String moneda;
  const Dinero(this.centavos, this.moneda);

  @override
  bool operator ==(Object other) =>
      other is Dinero && other.centavos == centavos && other.moneda == moneda;

  @override
  int get hashCode => Object.hash(centavos, moneda);
}

void main() {
  print(Dinero(1500, 'ARS') == Dinero(1500, 'ARS')); // true
  print({Dinero(1, 'USD'), Dinero(1, 'USD')}.length); // 1
}`,
        caption: "@override indica que reemplazas un comportamiento que la clase ya traía.",
      },
      {
        type: "p",
        text: "`operator ==` define cuándo dos objetos son iguales. `hashCode` es un número que `Set` y `Map` usan para encontrar elementos rápido. La regla: si dos objetos son iguales con `==`, tienen que tener el mismo `hashCode`. `Object.hash` lo calcula a partir de los campos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: sobrescribir `==` y olvidar `hashCode`. Todo parece funcionar hasta que guardas los objetos en un `Set` o los usas como clave de un `Map`: los iguales aparecen repetidos o no se encuentran. Siempre van juntos.",
      },
      {
        type: "check",
        question: "Guardas montos como centavos `int` y no como `double` con decimales. ¿Por qué es buena idea para dinero?",
        options: [
          "Porque `int` ocupa menos memoria que `double`, y en una app con millones de montos eso es lo que más pesa.",
          "Porque los `double` no representan exacto muchos decimales: `0.1 + 0.2` no da `0.3`, y eso suma errores.",
          "Porque `double` no se puede comparar con `==` y por eso no sirve para saber si dos montos coinciden.",
        ],
        answer: 1,
        explanation: "Los `double` guardan aproximaciones binarias. Para cálculos de dinero, trabajar en la unidad mínima (centavos) con enteros evita redondeos sorpresa.",
      },
      { type: "h2", text: "Constructores const" },
      {
        type: "p",
        text: "Si todos los campos son `final` y el constructor es `const`, puedes crear objetos con `const Dinero(0, 'USD')`. Dart los crea una sola vez, antes de ejecutar, y reutiliza el mismo objeto cada vez que aparece igual. Flutter aprovecha esto para no volver a dibujar partes de la pantalla que no cambian.",
      },
      {
        type: "term",
        term: "Instancia const",
        definition: "un objeto creado antes de ejecutar el programa, que nunca cambia y que Dart comparte: todas las expresiones `const` iguales son el mismo objeto.",
      },
      { type: "h2", text: "factory: validar antes de crear" },
      {
        type: "code",
        lang: "dart",
        code: `class Dinero {
  final int centavos;
  final String moneda;
  const Dinero(this.centavos, this.moneda);

  // factory puede validar, convertir o devolver un objeto ya existente
  factory Dinero.desdeTexto(String texto, String moneda) {
    final valor = double.tryParse(texto.trim());
    if (valor == null || valor < 0) {
      throw FormatException('Monto inválido', texto);
    }
    return Dinero((valor * 100).round(), moneda);
  }
}`,
        caption: "Un factory no crea el objeto por sí solo: devuelve uno, que puede crear o reutilizar.",
      },
      {
        type: "p",
        text: "Un constructor normal siempre crea un objeto nuevo y no puede negarse. Un `factory` es una función que devuelve un objeto: puede validar y lanzar una excepción, convertir datos de otro formato o devolver uno guardado en una caché. Es el lugar natural para leer datos que vienen de afuera, como un formulario o un JSON.",
      },
      {
        type: "try",
        prompt: "Agrega a `Dinero` un método `Dinero operator +(Dinero otro)` que sume dos montos y lance un `ArgumentError` si las monedas son distintas.",
        answer: "`Dinero operator +(Dinero otro) { if (otro.moneda != moneda) throw ArgumentError('Monedas distintas'); return Dinero(centavos + otro.centavos, moneda); }`. Devuelve un objeto nuevo: los objetos de valor no se modifican, se reemplazan.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Escribir `==`, `hashCode`, `copyWith` y `toJson` a mano en cada modelo cansa. Muchos equipos usan generación de código con paquetes como `freezed` o `json_serializable`. Entender lo que hiciste aquí te permite leer lo que esas herramientas generan.",
      },
      {
        type: "check",
        question: "El usuario escribe «-50» en el campo de monto. ¿Dónde conviene rechazarlo?",
        options: [
          "En un `assert` del constructor normal, que corta el programa si el monto es negativo.",
          "En un `factory` que valida y lanza una excepción con un mensaje claro.",
          "En ningún lado: se corrige después, al mostrar el total.",
        ],
        answer: 1,
        explanation: "Los `assert` desaparecen en producción, así que no protegen datos de usuarios. El `factory` valida siempre y frena el dato malo justo en la entrada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus clases ya se comportan como valores. Lo que sigue es relacionarlas entre sí: una clase que hereda de otra, una que promete cumplir un contrato y comportamiento que se comparte con mixins.",
      },
    ],
    keyTakeaways: [
      "Por defecto `==` compara si es el mismo objeto; sobrescríbelo para comparar por datos.",
      "Si sobrescribes `==`, sobrescribe `hashCode` con `Object.hash`, o `Set` y `Map` fallarán.",
      "Un constructor `const` con campos `final` permite objetos creados una vez y compartidos.",
      "Un `factory` puede validar, convertir o reutilizar: úsalo para datos que vienen de afuera.",
    ],
  },
  {
    slug: "dart-herencia-interfaces-y-mixins",
    title: "Herencia, interfaces y mixins",
    summary: "Decide entre extends, implements y with en Dart, usa clases abstractas y mixins, y controla tus tipos con los modificadores de clase de Dart 3.",
    skillId: "dart",
    level: "intermedio",
    minutes: 9,
    module: "Tus propios tipos",
    objective: "decidir entre `extends`, `implements` y `with`, y usar los modificadores de clase de Dart 3 para controlar quién extiende tus tipos.",
    blocks: [
      {
        type: "p",
        text: "Tu app guarda pedidos en una base de datos. Para los tests quieres reemplazarla por una versión en memoria, sin tocar el resto del código. Además, quieres que varias clases registren lo que hacen sin copiar el mismo código. Son dos problemas distintos de reutilización, y Dart tiene una herramienta para cada uno.",
      },
      { type: "h2", text: "Tres formas de relacionar clases" },
      {
        type: "compare",
        caption: "extends, implements y with",
        columns: ["Qué obtienes", "Cuántas puedes usar"],
        rows: [
          { label: "extends", values: ["El código y el contrato de la clase padre", "Una sola"] },
          { label: "implements", values: ["Solo el contrato: tú escribes todo el código", "Varias"] },
          { label: "with (mixin)", values: ["Código reutilizable, sin ser «hija» de nadie", "Varios"] },
        ],
      },
      {
        type: "term",
        term: "Interfaz",
        definition: "el contrato de un tipo: qué métodos y propiedades tiene, sin decir cómo funcionan por dentro. En Dart, toda clase define una interfaz.",
      },
      {
        type: "term",
        term: "Clase abstracta",
        definition: "una clase que no se puede usar directamente para crear objetos; sirve como contrato o base y puede declarar métodos sin cuerpo.",
      },
      {
        type: "code",
        lang: "dart",
        code: `abstract class RepositorioPedidos {
  Future<void> guardar(String pedido);
  Future<List<String>> todos();
}

// En los tests: cumple el contrato, guarda en memoria
class RepositorioEnMemoria implements RepositorioPedidos {
  final _datos = <String>[];

  @override
  Future<void> guardar(String pedido) async => _datos.add(pedido);

  @override
  Future<List<String>> todos() async => List.unmodifiable(_datos);
}`,
        caption: "Future y async aparecen en el módulo de asincronía; por ahora léelos como «responde más tarde».",
      },
      {
        type: "p",
        text: "El resto de tu código solo conoce `RepositorioPedidos`. En producción le pasas la versión que habla con la base de datos; en los tests, la de memoria. Como `implements` no hereda código, el compilador te obliga a escribir cada método del contrato.",
      },
      {
        type: "check",
        question: "Quieres un doble de prueba de una clase `ClienteHttp` que nunca haga llamadas reales. ¿Qué usas?",
        options: [
          "`extends ClienteHttp`, para heredar sus métodos y evitar escribirlos de nuevo.",
          "`implements ClienteHttp`, para cumplir su contrato con tu propio código.",
          "`with ClienteHttp`, porque toda clase de Dart puede usarse como mixin.",
        ],
        answer: 1,
        explanation: "Con `extends` heredarías el código real, que haría llamadas de verdad salvo que sobrescribas todo. Con `implements` cumples el contrato y escribes cada método a tu manera. No toda clase puede usarse como mixin.",
      },
      { type: "h2", text: "Mixins: compartir comportamiento" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en accesorios que se enchufan a distintos aparatos: un cargador USB sirve para el celular, el parlante y la linterna, aunque esos aparatos no sean «parientes». Un mixin es ese accesorio: lo agregas con `with` a clases que no tienen relación entre sí.",
      },
      {
        type: "code",
        lang: "dart",
        code: `mixin Auditable {
  final _eventos = <String>[];
  List<String> get eventos => List.unmodifiable(_eventos);
  void registrar(String accion) => _eventos.add('\${DateTime.now()} $accion');
}

class Carrito with Auditable {
  void agregar(String item) => registrar('agregó $item');
}

class Sesion with Auditable {
  void cerrar() => registrar('cerró sesión');
}`,
      },
      {
        type: "p",
        text: "`Carrito` y `Sesion` no tienen nada que ver, pero los dos registran eventos con el mismo código. Un mixin puede exigir un tipo base con `on`: `mixin Reintentable on ClienteHttp` solo se puede aplicar a clases que extienden `ClienteHttp`. En Flutter vas a ver mixins como `SingleTickerProviderStateMixin`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de quien viene de Java: armar jerarquías profundas como `Animal` → `Mamifero` → `Perro` → `PerroGuardian`. Cada nivel acopla más. En Dart, prefiere interfaces pequeñas y mixins para compartir comportamiento.",
      },
      { type: "h2", text: "Modificadores de clase de Dart 3" },
      {
        type: "p",
        text: "Si escribes un paquete que otros usan, a veces quieres impedir que extiendan o implementen tus clases desde otro archivo, para poder cambiar su interior sin romperles nada. Dart 3 agregó palabras para decirlo:",
      },
      {
        type: "list",
        items: [
          "`final class`: nadie fuera de su archivo puede extenderla ni implementarla.",
          "`interface class`: se puede implementar, pero no extender desde afuera.",
          "`base class`: se puede extender, pero no implementar desde afuera.",
          "`sealed class`: un conjunto cerrado de subtipos; la verás en la lección de sealed classes.",
        ],
      },
      {
        type: "try",
        prompt: "Tienes `abstract class Notificador { void enviar(String msg); }`. Piensa qué clases escribirías para enviar por email, por SMS y una versión falsa para tests, y si usarías `extends` o `implements`.",
        answer: "Tres clases: `NotificadorEmail`, `NotificadorSms` y `NotificadorFalso`. Como `Notificador` no tiene código que reutilizar, cualquiera de las dos palabras sirve; `implements` deja claro que cada una cumple el contrato a su manera. La falsa puede guardar los mensajes en una lista para que el test los revise.",
      },
      {
        type: "check",
        question: "Publicas una clase `Configuracion` en tu paquete y quieres poder agregarle métodos en el futuro sin romper el código de nadie que la haya implementado. ¿Qué modificador te ayuda?",
        options: [
          "`final class`, porque nadie de afuera podrá implementarla ni extenderla.",
          "`mixin`, para que la usen con `with` y nadie pueda implementarla.",
          "`abstract class`, porque así nadie puede crear objetos ni agregar métodos propios.",
        ],
        answer: 0,
        explanation: "Si alguien implementa tu clase y tú le agregas un método, su código deja de compilar. `final class` impide que la implementen o extiendan desde afuera, así que agregar métodos es seguro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "¿Y si quieres agregar un método a `String`, que no es tuyo? No puedes editar su clase ni heredar de ella, pero sí puedes extenderla. Eso y los extension types son el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`extends` hereda código de una sola clase; `implements` cumple contratos sin heredar código.",
      "Toda clase define una interfaz; las clases abstractas sirven como contratos.",
      "Los mixins (`with`) comparten comportamiento entre clases sin relación.",
      "`final`, `interface`, `base` y `sealed` controlan quién puede extender o implementar tus clases.",
    ],
  },
  {
    slug: "dart-extensiones-y-extension-types",
    title: "Extensiones y extension types",
    summary: "Agrega métodos a tipos que no son tuyos con extension methods y crea tipos distintos para ids y valores sin costo en ejecución con extension types.",
    skillId: "dart",
    level: "intermedio",
    minutes: 8,
    module: "Tus propios tipos",
    objective: "agregar métodos a tipos que no son tuyos y crear tipos distintos para valores con la misma forma, sin costo en ejecución.",
    blocks: [
      {
        type: "p",
        text: "En tu app, una función `cancelarPedido(String id)` recibió por error el id de un usuario. Los dos son `String`, así que el analizador no dijo nada. Por otro lado, escribes `capitalizar(nombre)` en veinte lugares y te gustaría escribir `nombre.capitalizado`. Las dos cosas se resuelven con la palabra `extension`.",
      },
      { type: "h2", text: "Extension methods" },
      {
        type: "term",
        term: "Extension method",
        definition: "un método que agregas a un tipo existente, aunque no sea tuyo, como `String` o `List`, sin modificar su código.",
      },
      {
        type: "code",
        lang: "dart",
        code: `extension TextoUtil on String {
  String get capitalizado =>
      isEmpty ? this : this[0].toUpperCase() + substring(1);
  bool get pareceEmail => contains('@') && contains('.');
}

extension SumaEnteros on Iterable<int> {
  int get suma => fold(0, (a, b) => a + b);
}

void main() {
  print('lima'.capitalizado);  // Lima
  print([3, 4, 5].suma);       // 12
}`,
        caption: "Dentro de la extensión, this es el valor sobre el que se llama.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como ponerle una funda con botones extra a tu celular: el celular no cambia por dentro, pero tú tienes nuevos botones cuando lo usas. Igual que la funda, la extensión solo está si la importaste: en un archivo que no la importa, el método no existe.",
      },
      {
        type: "check",
        question: "Declaras `dynamic x = 'hola';` y escribes `x.capitalizado`. ¿Qué pasa?",
        options: [
          "Funciona igual, porque en ejecución `x` es un `String` y Dart busca la extensión que corresponde en ese momento.",
          "Falla al ejecutar: las extensiones se eligen por el tipo que conoce el analizador, y `dynamic` no es `String`.",
          "El analizador convierte `x` automáticamente a `String` al ver que se usa una extensión de texto.",
        ],
        answer: 1,
        explanation: "Las extensiones se resuelven antes de ejecutar, mirando el tipo declarado. Con `dynamic`, Dart busca el método en el objeto real, `String` no lo tiene, y lanza un error al ejecutar. Otra razón para evitar `dynamic`.",
      },
      { type: "h2", text: "Extension types: tipos distintos sin costo" },
      {
        type: "p",
        text: "Volvamos al id de usuario confundido con un id de pedido. Podrías crear una clase `PedidoId` que envuelva el `String`, pero eso crea un objeto extra por cada id. Desde Dart 3.3 existe una alternativa: los extension types.",
      },
      {
        type: "term",
        term: "Extension type",
        definition: "un tipo nuevo que envuelve a otro solo mientras el analizador revisa tu código; al ejecutar, sigue siendo el valor original, sin objeto adicional.",
      },
      {
        type: "code",
        lang: "dart",
        code: `extension type UsuarioId(String valor) {}

extension type PedidoId(String valor) {
  factory PedidoId.validado(String v) {
    if (!v.startsWith('ped_')) throw FormatException('Id inválido', v);
    return PedidoId(v);
  }
}

void cancelarPedido(PedidoId id) => print('Cancelando \${id.valor}');

void main() {
  cancelarPedido(PedidoId.validado('ped_42'));
  // cancelarPedido(UsuarioId('usr_7')); // error: no es un PedidoId
}`,
      },
      {
        type: "p",
        text: "Para el analizador, `UsuarioId` y `PedidoId` son tipos distintos y no se mezclan. Al ejecutar, los dos son simples `String`: no ocupan memoria extra ni hacen el programa más lento. Por eso se usan también para envolver objetos de JavaScript cuando Dart corre en la web.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los extension types no son una protección de seguridad. Como al ejecutar no existen, un cast como `valor as PedidoId` pasa sin comprobar nada. Úsalos para evitar errores de programación, no para validar datos que vienen de un usuario o de una API: eso lo haces en el `factory`.",
      },
      {
        type: "try",
        prompt: "Crea un extension type `Centavos` sobre `int` con un getter `enPesos` que devuelva el valor dividido por 100 como `double`.",
        answer: "`extension type Centavos(int valor) { double get enPesos => valor / 100; }`. Así `Centavos(1550).enPesos` da `15.5`, y una función que pide `Centavos` no acepta un `int` cualquiera por accidente.",
      },
      {
        type: "check",
        question: "Tu equipo quiere que `email.esValido` funcione sobre cualquier `String` y, aparte, que una función de pagos no acepte un monto en dólares donde espera pesos. ¿Qué herramienta va en cada caso?",
        options: [
          "Extension method para `esValido`; extension types para los montos en dólares y en pesos.",
          "Extension types para las dos cosas.",
          "Una clase que herede de `String` para el email y otra de `int` para los montos.",
        ],
        answer: 0,
        explanation: "Agregar un método a todos los `String` es justo lo que hace un extension method. Distinguir dos usos del mismo tipo base es lo que hacen los extension types. Además, `String` e `int` no se pueden heredar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora usaste `List<String>` y `Map<String, int>` sin escribir tus propios genéricos. En la próxima lección escribes una caché que sirve para cualquier tipo, y entiendes qué tienen de especial los genéricos de Dart.",
      },
    ],
    keyTakeaways: [
      "Un extension method agrega métodos a un tipo existente, solo donde importas la extensión.",
      "Las extensiones se eligen por el tipo declarado: no funcionan sobre `dynamic`.",
      "Un extension type crea un tipo distinto que al ejecutar es el valor original, sin costo.",
      "Los extension types evitan confusiones de programación, pero no validan datos: eso va en un `factory`.",
    ],
  },
  {
    slug: "dart-genericos",
    title: "Genéricos",
    summary: "Escribe clases y funciones genéricas en Dart con restricciones extends, y entiende qué significa que los genéricos sean reificados.",
    skillId: "dart",
    level: "intermedio",
    minutes: 8,
    module: "Tus propios tipos",
    objective: "escribir una clase o función genérica con restricciones y explicar qué significa que los genéricos de Dart sean reificados.",
    blocks: [
      {
        type: "p",
        text: "Escribiste una caché que guarda los últimos productos consultados. Ahora necesitas otra para usuarios y otra para cotizaciones. El código es idéntico; solo cambia el tipo. Copiarlo tres veces es pedir errores. Lo que quieres es escribirlo una vez «para cualquier tipo».",
      },
      {
        type: "term",
        term: "Parámetro de tipo",
        definition: "un nombre provisorio, como `T`, que representa un tipo que se elige al usar la clase o la función: `Cache<Producto>`, `Cache<Usuario>`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una caja organizadora con una etiqueta en blanco. La fabricas una vez; al usarla escribes en la etiqueta «tornillos» o «botones», y desde ese momento solo acepta eso. El parámetro de tipo es la etiqueta en blanco.",
      },
      { type: "h2", text: "Una clase genérica" },
      {
        type: "code",
        lang: "dart",
        code: `class Cache<K, V> {
  final int capacidad;
  final _datos = <K, V>{};
  Cache(this.capacidad);

  V obtener(K clave, V Function() crear) {
    final valor = _datos.remove(clave) ?? crear(); // si estaba, lo saca
    _datos[clave] = valor;                         // y lo pone al final
    if (_datos.length > capacidad) _datos.remove(_datos.keys.first);
    return valor;
  }
}

void main() {
  final precios = Cache<String, double>(100);
  print(precios.obtener('P1', () => 12.5)); // 12.5
}`,
        caption: "Como el Map recuerda el orden, el primero es el que hace más tiempo no se usa.",
      },
      {
        type: "p",
        text: "`K` y `V` son los tipos de la clave y del valor. Cuando escribes `Cache<String, double>`, Dart revisa que todas las claves sean `String` y todos los valores `double`. Una sola clase sirve para productos, usuarios o lo que necesites, con control completo de tipos.",
      },
      {
        type: "check",
        question: "Con `final precios = Cache<String, double>(100);`, escribes `precios.obtener(42, () => 1.0)`. ¿Qué pasa?",
        options: [
          "Funciona, porque 42 se convierte a texto automáticamente al usarlo como clave.",
          "El analizador marca error: la clave tiene que ser `String`.",
          "Funciona, pero devuelve `null` porque la clave no existe.",
        ],
        answer: 1,
        explanation: "Al elegir `K = String`, `obtener` pide un `String` como clave. El error aparece en el editor, antes de ejecutar: esa es la ventaja frente a usar `dynamic` o `Object`.",
      },
      { type: "h2", text: "Restricciones con extends" },
      {
        type: "p",
        text: "A veces tu código necesita que el tipo sepa hacer algo. Para buscar el máximo, los elementos tienen que poder compararse. Con `T extends Comparable<T>` dices «cualquier tipo, siempre que se pueda comparar consigo mismo».",
      },
      {
        type: "code",
        lang: "dart",
        code: `T maximo<T extends Comparable<T>>(List<T> valores) {
  if (valores.isEmpty) throw StateError('Lista vacía');
  var mejor = valores.first;
  for (final v in valores) {
    if (v.compareTo(mejor) > 0) mejor = v;
  }
  return mejor;
}

void main() {
  print(maximo([3, 9, 2]));         // 9
  print(maximo(['pera', 'uva']));   // uva (orden alfabético)
}`,
      },
      {
        type: "try",
        prompt: "Escribe una función genérica `T? primeroQue<T>(List<T> lista, bool Function(T) condicion)` que devuelva el primer elemento que cumple la condición, o `null` si ninguno.",
        answer: "`T? primeroQue<T>(List<T> lista, bool Function(T) condicion) { for (final x in lista) { if (condicion(x)) return x; } return null; }`. Devuelve `T?` porque puede no encontrar nada. El paquete `collection` trae una versión lista: `firstWhereOrNull`.",
      },
      { type: "h2", text: "Genéricos que existen al ejecutar" },
      {
        type: "term",
        term: "Genéricos reificados",
        definition: "genéricos cuyo tipo concreto se conserva al ejecutar: una `List<int>` sabe que es de enteros y lo comprueba.",
      },
      {
        type: "p",
        text: "En otros lenguajes, como Java, el tipo genérico se borra al compilar. En Dart no: `valor is List<int>` funciona de verdad. Eso tiene una consecuencia que sorprende. Si guardas una `List<int>` en una variable `List<Object>` e intentas agregarle un texto, el analizador no protesta, pero al ejecutar lanza un error.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico al leer JSON: `final ids = json['ids'] as List<int>;` falla al ejecutar, porque `jsonDecode` crea una `List<dynamic>`, no una `List<int>`. Convierte elemento por elemento: `(json['ids'] as List).cast<int>()` o, mejor, valida con patrones (lo ves en el próximo módulo).",
      },
      {
        type: "check",
        question: "Ejecutas `final List<Object> lista = <int>[1, 2]; lista.add('tres');`. ¿Qué pasa?",
        options: [
          "Se agrega sin problema, porque la variable dice `List<Object>` y un texto es un `Object`.",
          "El programa lanza un error al ejecutar el `add`, porque la lista sabe que es de enteros.",
          "`'tres'` se convierte en 3 al guardarse, porque la lista real es de enteros.",
        ],
        answer: 1,
        explanation: "La variable acepta la lista porque toda `List<int>` es una `List<Object>`, pero el objeto real sigue siendo una `List<int>` y rechaza un `String` al ejecutar. Por eso conviene no «subir» el tipo de colecciones que vas a modificar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con clases y genéricos ya modelas casi todo. Dart 3 agregó herramientas que ahorran mucho código para datos chicos y estados: records, patrones y sealed classes. Empiezas por los records.",
      },
    ],
    keyTakeaways: [
      "Un parámetro de tipo como `T` permite escribir una clase o función una vez para muchos tipos.",
      "`T extends Comparable<T>` restringe el tipo a los que saben hacer algo concreto.",
      "Los genéricos de Dart son reificados: el tipo existe al ejecutar y se comprueba.",
      "El JSON decodificado trae `List<dynamic>`: no lo conviertas a `List<int>` con un simple `as`.",
    ],
  },
  {
    slug: "dart-records",
    title: "Records: varios valores sin crear una clase",
    summary: "Devuelve varios valores con records de Dart 3, usa campos posicionales y con nombre, desestructúralos y decide cuándo conviene una clase.",
    skillId: "dart",
    level: "intermedio",
    minutes: 7,
    module: "Dart 3 moderno",
    objective: "devolver varios valores con un record, desestructurarlo y decidir cuándo conviene una clase.",
    blocks: [
      {
        type: "p",
        text: "Escribes una función que analiza las ventas del mes y tiene que devolver el mínimo y el máximo. Una función devuelve un solo valor. ¿Creas una clase `MinMax` solo para esto? ¿Devuelves una lista y recuerdas que la posición 0 es el mínimo? Dart 3 tiene una respuesta mejor.",
      },
      {
        type: "term",
        term: "Record",
        definition: "un valor que agrupa varios valores fijos, cada uno con su tipo, sin necesidad de crear una clase. Por ejemplo, `(1, 'a')` o `(nombre: 'Ana', edad: 31)`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un record es como una bandeja con compartimentos: cada compartimento tiene su lugar y su forma. Una lista es una pila de platos iguales. Si necesitas «un mínimo y un máximo» o «un nombre y una edad», usas la bandeja.",
      },
      { type: "h2", text: "Crear y leer records" },
      {
        type: "code",
        lang: "dart",
        code: `// Record posicional: (double, double)
(double, double) rango(List<double> valores) {
  var min = valores.first, max = valores.first;
  for (final v in valores) {
    if (v < min) min = v;
    if (v > max) max = v;
  }
  return (min, max);
}

// Record con nombre: ({String nombre, int edad})
({String nombre, int edad}) persona() => (nombre: 'Ana', edad: 31);

void main() {
  final r = rango([3, 9, 1]);
  print('\${r.$1} a \${r.$2}');   // 1.0 a 9.0
  print(persona().nombre);        // Ana
}`,
      },
      {
        type: "list",
        items: [
          "Los campos posicionales se leen con `$1`, `$2`, en orden.",
          "Los campos con nombre se leen por su nombre: `.nombre`, `.edad`.",
          "Un record no se modifica: para cambiar un dato, creas otro.",
          "Con `typedef` le das un nombre corto: `typedef Persona = ({String nombre, int edad});`.",
        ],
      },
      {
        type: "check",
        question: "Comparas `(1, 'a') == (1, 'a')`. ¿Qué devuelve?",
        options: [
          "`false`, como pasa con las listas.",
          "`true`: los records se comparan por su contenido.",
          "Un error, porque los records no se comparan.",
        ],
        answer: 1,
        explanation: "A diferencia de las listas, dos records con los mismos valores son iguales con `==` y tienen el mismo `hashCode`. Por eso sirven como clave compuesta de un `Map`, por ejemplo `(ciudad, mes)`.",
      },
      { type: "h2", text: "Desestructurar" },
      {
        type: "term",
        term: "Desestructurar",
        definition: "sacar las partes de un valor compuesto y guardarlas en variables separadas en una sola línea.",
      },
      {
        type: "code",
        lang: "dart",
        code: `final (min, max) = rango([4, 2, 7]);      // dos variables de una vez
final (:nombre, :edad) = persona();       // :nombre toma el campo nombre

// Clave compuesta en un Map: ventas por (ciudad, mes)
final ventas = <(String, int), double>{};
ventas[('Lima', 3)] = 1200;
print(ventas[('Lima', 3)]);               // 1200.0`,
      },
      {
        type: "try",
        prompt: "Escribe una función `dividir(int a, int b)` que devuelva a la vez el cociente entero y el resto como un record con nombre, y una línea que lo desestructure.",
        answer: "`({int cociente, int resto}) dividir(int a, int b) => (cociente: a ~/ b, resto: a % b);` y luego `final (:cociente, :resto) = dividir(17, 6);`, que deja `cociente = 2` y `resto = 5`.",
      },
      { type: "h2", text: "¿Record o clase?" },
      {
        type: "compare",
        caption: "Cuándo usar cada uno",
        columns: ["Record", "Clase"],
        rows: [
          { label: "Duración", values: ["Datos de paso: lo que devuelve una función", "Conceptos centrales del negocio"] },
          { label: "Comportamiento", values: ["Ninguno: solo datos", "Métodos, validaciones, getters"] },
          { label: "Igualdad", values: ["Por contenido, sin escribir nada", "La defines tú con `==` y `hashCode`"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar records para todo porque son cómodos. Si el mismo `({String nombre, double precio, int stock})` aparece en diez archivos y alguien empieza a validar precios en cada uno, ese dato pide a gritos una clase `Producto` con sus reglas en un solo lugar.",
      },
      {
        type: "check",
        question: "Una función de tu repositorio devuelve una página de resultados: la lista de pedidos y si hay más páginas. Se usa en un solo lugar. ¿Qué eliges?",
        options: [
          "Un record `({List<Pedido> pedidos, bool hayMas})`: datos de paso, sin comportamiento.",
          "Una lista donde la posición 0 son los pedidos y la 1 el `bool`, porque es lo más liviano.",
          "Dos variables globales que la función modifica y que quien llama lee después.",
        ],
        answer: 0,
        explanation: "Es el caso ideal de un record: dos datos que viajan juntos de vuelta desde una función, con nombres claros y tipos revisados. Una lista mezclaría tipos y se leería por posición.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La desestructuración que usaste es un caso pequeño de algo más poderoso: los patrones. En la próxima lección los usas para tomar decisiones con `switch` y para validar JSON sin una cadena de casts.",
      },
    ],
    keyTakeaways: [
      "Un record agrupa varios valores con tipo sin crear una clase: `(1, 'a')` o `(nombre: 'Ana')`.",
      "Los campos se leen con `$1`, `$2` o por nombre, y no se modifican.",
      "Los records se comparan por contenido, así que sirven como claves compuestas.",
      "Usa records para datos de paso; si el dato tiene reglas o se repite mucho, crea una clase.",
    ],
  },
  {
    slug: "dart-patrones-y-switch",
    title: "Patrones y switch expressions",
    summary: "Escribe switch expressions exhaustivas con patrones de tipo, rangos, listas y mapas, y valida JSON con if-case sin casts manuales.",
    skillId: "dart",
    level: "intermedio",
    minutes: 9,
    module: "Dart 3 moderno",
    objective: "escribir switch expressions exhaustivas con patrones y validar JSON con `if-case` sin casts.",
    blocks: [
      {
        type: "p",
        text: "Una API te devuelve el JSON de un usuario. Debería traer un `nombre` de texto y una `edad` numérica, pero a veces falta un campo o llega con otro tipo. Comprobarlo a mano son diez líneas de `if`, `is` y `as`. Con patrones, es una.",
      },
      {
        type: "term",
        term: "Patrón",
        definition: "una descripción de la forma que esperas en un valor, como «un mapa con un nombre de texto». Si el valor la cumple, Dart te da sus partes en variables.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un patrón es como esos juguetes de encastre para niños: la pieza solo entra por el agujero con su forma. Si la estrella entra en el agujero de estrella, sigues; si no, pruebas el siguiente. Y, a diferencia del juguete, cuando encaja te devuelve las partes ya separadas.",
      },
      { type: "h2", text: "Switch expressions" },
      {
        type: "code",
        lang: "dart",
        code: `String clima(double grados) => switch (grados) {
      < 0 => 'helada',
      >= 0 && < 18 => 'fresco',
      >= 18 && < 28 => 'agradable',
      _ => 'caluroso',              // _ = cualquier otro caso
    };

String describir(Object valor) => switch (valor) {
      int n when n.isEven => 'entero par $n',   // when: condición extra
      int n => 'entero impar $n',
      String(isEmpty: true) => 'texto vacío',
      [final primero, ...] => 'lista que empieza con $primero',
      _ => 'otra cosa',
    };`,
      },
      {
        type: "list",
        items: [
          "La switch expression **devuelve un valor**, no necesita `break` y cada caso se escribe `patrón => resultado`.",
          "Los casos se prueban en orden; gana el primero que encaja.",
          "`when` agrega una condición extra a un caso.",
          "Tiene que ser exhaustiva: si algún valor posible no encaja en ningún caso, no compila.",
        ],
      },
      {
        type: "term",
        term: "Exhaustivo",
        definition: "que cubre todos los casos posibles. Dart comprueba que tu `switch` no deje ningún valor sin respuesta.",
      },
      {
        type: "check",
        question: "En `describir`, ¿qué devuelve `describir(7)`?",
        options: [
          "«entero par 7», porque es el primer caso con `int` y el `when` solo se revisa después.",
          "«entero impar 7»: el primer caso no encaja por el `when`, así que pasa al siguiente.",
          "«otra cosa», porque 7 no es par y el caso `int n` exige un número par.",
        ],
        answer: 1,
        explanation: "El primer caso pide un `int` **y** que sea par. 7 es `int` pero impar, así que ese caso no encaja y Dart prueba el siguiente, `int n`, que sí.",
      },
      { type: "h2", text: "Validar JSON con if-case" },
      {
        type: "p",
        text: "`jsonDecode` devuelve datos sin tipo preciso. Con `if (json case patrón)` describes la forma esperada. Si encaja, las variables quedan con su tipo correcto dentro del `if`. Si no, entras al camino del error.",
      },
      {
        type: "code",
        lang: "dart",
        code: `import 'dart:convert';

String leerUsuario(String cuerpo) {
  final json = jsonDecode(cuerpo);
  if (json case {'nombre': String nombre, 'edad': int edad} when edad >= 0) {
    return '$nombre tiene $edad años';   // nombre es String, edad es int
  }
  return 'Formato inesperado';
}

void main() {
  print(leerUsuario('{"nombre": "Ana", "edad": 31}')); // Ana tiene 31 años
  print(leerUsuario('{"nombre": "Ana"}'));             // Formato inesperado
}`,
      },
      {
        type: "try",
        prompt: "¿Qué imprimiría `leerUsuario('{\"nombre\": \"Ana\", \"edad\": \"31\", \"pais\": \"PE\"}')`? Fíjate en el tipo de la edad y en la clave extra.",
        answer: "«Formato inesperado». La edad llega como texto `\"31\"`, no como número, así que `int edad` no encaja. La clave extra `pais` no molesta: los patrones de mapa ignoran las claves que no mencionas.",
      },
      { type: "h2", text: "Patrones de lista en el día a día" },
      {
        type: "p",
        text: "Los patrones también sirven fuera del `switch`. Al cortar una línea de texto puedes exigir la cantidad exacta de partes y nombrarlas de una vez. Un patrón de lista sin `...` exige el largo exacto; con `...` acepta el resto.",
      },
      {
        type: "code",
        lang: "dart",
        code: `void procesar(String linea) {
  // 'ana,31,Lima' → tres partes con nombre, o error
  switch (linea.split(',').map((p) => p.trim()).toList()) {
    case [final nombre, final edad, final ciudad]:
      print('$nombre ($edad) vive en \${ciudad.toLowerCase()}');
    default:
      print('Línea inválida: $linea');
  }
}`,
        caption: "Esta es la forma de sentencia del switch: case con dos puntos, sin =>.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `final [a, b, c] = partes;` fuera de un `switch` o `if-case` sin estar seguro del largo. Si la lista no tiene exactamente tres elementos, el programa lanza un error. Con datos que vienen de afuera, usa `switch` o `if-case`, que te dejan manejar el caso inválido.",
      },
      {
        type: "check",
        question: "Recibes líneas `producto,precio` de un archivo que a veces trae líneas rotas como `remera` o `gorra,10,extra`. ¿Qué enfoque es más seguro?",
        options: [
          "`final [nombre, precio] = linea.split(',');` directamente, porque el patrón descarta lo que sobra.",
          "Un `switch` con el caso `[final nombre, final precio]` y un `default` que registre la línea rota.",
          "Leer siempre `partes[0]` y `partes[1]` sin comprobar el largo, porque el archivo lo generamos nosotros.",
        ],
        answer: 1,
        explanation: "El patrón de lista exige exactamente dos partes; las líneas rotas caen en el `default` en lugar de cerrar el programa. Las otras dos opciones fallan con un error en cuanto llega una línea inesperada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los patrones muestran todo su poder combinados con un tipo que tiene un conjunto cerrado de variantes, como los estados de una pantalla: cargando, con datos o con error. Eso son las sealed classes, en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un patrón describe una forma y, si el valor encaja, te da sus partes en variables con tipo.",
      "La switch expression devuelve un valor, prueba los casos en orden y tiene que ser exhaustiva.",
      "`if (json case {...})` valida la forma del JSON y tipa sus valores sin casts.",
      "Con datos de afuera, usa `switch` o `if-case` para manejar el caso inválido en lugar de desestructurar a ciegas.",
    ],
    practice: ["dart-agrupar-personas-con-records"],
  },
  {
    slug: "dart-enums-y-sealed-classes",
    title: "Enums y sealed classes",
    summary: "Modela estados y resultados con enums y sealed classes en Dart 3 y deja que el switch exhaustivo detecte el caso que olvidaste.",
    skillId: "dart",
    level: "intermedio",
    minutes: 9,
    module: "Dart 3 moderno",
    objective: "modelar los estados de una pantalla o un resultado con `enum` o `sealed class` y dejar que el compilador detecte el caso olvidado.",
    blocks: [
      {
        type: "p",
        text: "Abres el perfil de un usuario en una app y la pantalla queda en blanco para siempre. El código manejaba «cargando» y «listo», pero nadie pensó en «falló la conexión». Es uno de los errores más comunes en apps, y Dart puede impedir que llegue a producción.",
      },
      { type: "h2", text: "Enums: opciones fijas" },
      {
        type: "term",
        term: "Enum",
        definition: "un tipo con una lista cerrada de valores posibles, como los planes de una suscripción: gratis, pro o empresa.",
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
}

String precio(Plan plan) => switch (plan) {
      Plan.gratis => 'Gratis',
      Plan.pro => '10 USD',
      Plan.empresa => 'A medida',
    }; // sin _: si agregas un plan, esto deja de compilar`,
        caption: "Los enums de Dart pueden tener campos, constructor y métodos.",
      },
      {
        type: "check",
        question: "Agregas `Plan.estudiante` al enum. ¿Qué pasa con la función `precio`?",
        options: [
          "Devuelve `null` para estudiantes, porque el `switch` no tiene un caso escrito para ese plan nuevo.",
          "Deja de compilar hasta que agregues el caso de estudiante: el `switch` ya no es exhaustivo.",
          "Usa el precio del primer caso, «Gratis», porque es el que Dart toma por defecto.",
        ],
        answer: 1,
        explanation: "Dart sabe todos los valores del enum. Si un `switch` sin comodín no cubre uno, marca error. Así cada lugar que debe decidir algo sobre el nuevo plan aparece en tu editor.",
      },
      { type: "h2", text: "Sealed classes: estados con datos distintos" },
      {
        type: "p",
        text: "Un enum sirve si las opciones no llevan datos propios. Pero «cargado» trae el nombre del usuario y «error» trae un mensaje. Para eso existe la `sealed class`: una familia cerrada de clases, cada una con sus datos.",
      },
      {
        type: "term",
        term: "Sealed class",
        definition: "una clase base cuyos subtipos solo se pueden declarar en su mismo archivo. Así Dart conoce la lista completa y puede exigir que un `switch` los cubra todos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el semáforo de un pedido: «preparando», «en camino» con el nombre del repartidor, «entregado» con la hora. Son estados distintos con datos distintos, y no hay otros. Una sealed class es esa lista cerrada escrita en código, y el compilador es el inspector que revisa que cada pantalla contemple todos.",
      },
      {
        type: "code",
        lang: "dart",
        code: `sealed class EstadoPerfil {}

final class Cargando extends EstadoPerfil {}
final class Cargado extends EstadoPerfil {
  final String nombre;
  Cargado(this.nombre);
}
final class ConError extends EstadoPerfil {
  final String mensaje;
  ConError(this.mensaje);
}

String pantalla(EstadoPerfil estado) => switch (estado) {
      Cargando() => 'Cargando…',
      Cargado(:final nombre) => 'Hola, $nombre',
      ConError(:final mensaje) => '$mensaje. Toca para reintentar',
    };`,
        caption: "Cargado(:final nombre) es un patrón de objeto: comprueba el tipo y saca el campo.",
      },
      {
        type: "p",
        text: "Si mañana agregas `SinConexion`, la función `pantalla` deja de compilar hasta que decidas qué mostrar. El error de la pantalla en blanco se convierte en un error del editor, que es donde quieres encontrarlo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: agregar un caso comodín `_ =>` en un `switch` sobre una sealed class «por las dudas». Compila, pero apaga la protección: el día que sumes un estado nuevo, caerá en el comodín en silencio.",
      },
      { type: "h2", text: "Un resultado que obliga a mirar el error" },
      {
        type: "p",
        text: "El mismo truco sirve para funciones que pueden fallar de formas esperadas, como «no encontrado» o «sin stock». En lugar de lanzar una excepción que alguien puede olvidar capturar, devuelves un `Resultado` sellado con dos variantes. Quien llama tiene que tratar las dos.",
      },
      {
        type: "code",
        lang: "dart",
        code: `sealed class Resultado<T> {}
final class Exito<T> extends Resultado<T> {
  final T valor;
  Exito(this.valor);
}
final class Fallo<T> extends Resultado<T> {
  final String motivo;
  Fallo(this.motivo);
}

String mensaje(Resultado<int> r) => switch (r) {
      Exito(:final valor) => 'Tienes $valor pedidos',
      Fallo(:final motivo) => 'No pudimos cargar tus pedidos: $motivo',
    };`,
      },
      {
        type: "try",
        prompt: "Modela con una sealed class las figuras `Circulo(radio)` y `Rectangulo(ancho, alto)`, y escribe `double area(Figura f)` con una switch expression.",
        answer: "`sealed class Figura {}`, `final class Circulo extends Figura { final double radio; Circulo(this.radio); }` y lo mismo para `Rectangulo`. Luego: `double area(Figura f) => switch (f) { Circulo(:final radio) => pi * radio * radio, Rectangulo(:final ancho, :final alto) => ancho * alto };`, con `pi` de `dart:math`.",
      },
      {
        type: "check",
        question: "Los estados de un pago son: pendiente, aprobado (con número de operación) y rechazado (con motivo). ¿Qué modelo conviene?",
        options: [
          "Un `enum` con tres valores, y el número de operación y el motivo en variables aparte.",
          "Una `sealed class` con tres subtipos, cada uno con sus propios datos.",
          "Un `String` con valores como «aprobado:123».",
        ],
        answer: 1,
        explanation: "Cada estado lleva datos distintos, que es justo lo que resuelve una sealed class. Con un enum y variables sueltas podrías tener un «rechazado» con número de operación. Con un `String`, el compilador no revisa nada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los fallos esperados se modelan con un resultado. Pero hay fallos inesperados: un archivo que no existe, un dato con formato roto. Para esos están las excepciones, el tema que abre el próximo módulo.",
      },
    ],
    keyTakeaways: [
      "Un `enum` es una lista cerrada de valores y puede tener campos y métodos.",
      "Una `sealed class` es una familia cerrada de subtipos, cada uno con sus datos.",
      "Un `switch` sin comodín sobre un enum o una sealed class te avisa si olvidas un caso.",
      "Un `Resultado` sellado obliga a quien llama a tratar el éxito y el fallo.",
    ],
    practice: ["dart-figuras-con-sealed-classes"],
  },
];

export default lessons;
