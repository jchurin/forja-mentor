import type { Lesson } from "../../types";

/** Dart: Errores y asincronía, y En producción (lecciones 17–24). Ver docs/curriculum/dart.md */
const lessons: Lesson[] = [
  {
    slug: "dart-excepciones",
    title: "Excepciones: lanzar, capturar y limpiar",
    summary: "Lanza y captura excepciones en Dart con throw, on, catch y finally, distingue Exception de Error y crea tus propias excepciones.",
    skillId: "dart",
    level: "intermedio",
    minutes: 8,
    module: "Errores y asincronía",
    objective: "lanzar y capturar excepciones con `on`/`catch`/`finally`, distinguir `Exception` de `Error` y crear tus propias excepciones.",
    blocks: [
      {
        type: "p",
        text: "Tu programa importa un archivo de precios. En la línea 300 aparece `precio: abc`. ¿Qué debería pasar? ¿Se cierra todo el programa? ¿Se salta la línea y lo anota? ¿Se avisa a alguien? Las excepciones son la forma en que Dart te deja decidirlo.",
      },
      {
        type: "term",
        term: "Excepción",
        definition: "una señal que lanza el código cuando algo sale mal y no puede seguir normalmente. Viaja hacia arriba hasta que alguien la captura; si nadie lo hace, el programa se detiene.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una alarma de incendio en un edificio. Alguien la activa en el piso 5 (`throw`), y la señal sube hasta que llega a quien sabe qué hacer: el encargado del piso o, si no hay, la central (`catch`). Pase lo que pase, al final se apagan las hornallas (`finally`).",
      },
      { type: "h2", text: "throw, try, on, catch y finally" },
      {
        type: "code",
        lang: "dart",
        code: `double leerPrecio(String texto) {
  final valor = double.tryParse(texto);
  if (valor == null) throw FormatException('Precio inválido', texto);
  return valor;
}

void main() {
  try {
    print(leerPrecio('abc'));
  } on FormatException catch (e) {    // solo este tipo de excepción
    print('Línea descartada: \${e.message}');
  } finally {
    print('Importación terminada');   // se ejecuta siempre
  }
}`,
      },
      {
        type: "list",
        items: [
          "`throw` lanza la excepción y corta la función en ese punto.",
          "`on Tipo` captura solo ese tipo; `catch (e)` te da el objeto de la excepción.",
          "`catch (e, st)` además te da el stack trace: dónde ocurrió, útil para registrar.",
          "`finally` se ejecuta haya o no excepción: ideal para cerrar archivos o conexiones.",
        ],
      },
      {
        type: "check",
        question: "Dentro del `try`, la función lanza un `RangeError` en lugar de un `FormatException`. ¿Qué pasa con el código de arriba?",
        options: [
          "Lo captura el bloque `on FormatException` igual, porque los dos son errores de datos de entrada.",
          "No lo captura: sube hasta `main` y el programa se detiene, pero antes se ejecuta el `finally`.",
          "No pasa nada: el error se ignora porque no hay un `catch` que lo mencione.",
        ],
        answer: 1,
        explanation: "`on FormatException` solo atrapa ese tipo. Cualquier otro sigue subiendo. El `finally` se ejecuta de todas formas antes de que el error salga del bloque.",
      },
      { type: "h2", text: "Exception o Error: ¿qué se captura?" },
      {
        type: "p",
        text: "Dart distingue dos familias. Una `Exception` es un problema esperable que tu programa puede manejar: un formato roto, una red caída, un archivo que no está. Un `Error` es un bug: acceder a la posición 10 de una lista de 3, usar `!` sobre un `null`. Los errores se arreglan en el código, no se capturan.",
      },
      {
        type: "compare",
        caption: "Exception frente a Error",
        columns: ["Exception", "Error"],
        rows: [
          { label: "Qué significa", values: ["Algo esperable salió mal", "Hay un bug en el código"] },
          { label: "Ejemplos", values: ["`FormatException`, `TimeoutException`", "`RangeError`, `StateError`, `TypeError`"] },
          { label: "Qué haces", values: ["Capturar y decidir", "Dejar que falle y corregir el código"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: envolver todo en `try { ... } catch (e) {}` vacío. Así se esconden los bugs: el programa sigue con datos incorrectos y nadie se entera. Captura tipos concretos con `on`, y si no sabes qué hacer con una excepción, déjala subir o regístrala y relánzala con `rethrow`.",
      },
      { type: "h2", text: "Tus propias excepciones" },
      {
        type: "code",
        lang: "dart",
        code: `class SinStock implements Exception {
  final String sku;
  final int pedidas, disponibles;
  const SinStock(this.sku, this.pedidas, this.disponibles);

  @override
  String toString() => 'SinStock: $sku (pediste $pedidas, hay $disponibles)';
}

void reservar(String sku, int cantidad, int stock) {
  if (cantidad > stock) throw SinStock(sku, cantidad, stock);
}`,
        caption: "Una clase que implementa Exception y lleva los datos para decidir qué hacer.",
      },
      {
        type: "p",
        text: "Una excepción propia lleva datos útiles para quien la captura: aquí, cuántas unidades hay. La pantalla puede mostrar «Solo quedan 2» en lugar de un mensaje genérico. Recuerda la lección anterior: si el fallo es parte normal del negocio y quieres obligar a tratarlo, un `Resultado` sellado puede ser mejor.",
      },
      {
        type: "try",
        prompt: "Escribe el `try` que llama a `reservar('remera', 5, 2)` y, si lanza `SinStock`, imprime «Solo quedan N unidades» usando el dato de la excepción.",
        answer: "`try { reservar('remera', 5, 2); } on SinStock catch (e) { print('Solo quedan \${e.disponibles} unidades'); }`. Como `on SinStock` fija el tipo, `e` tiene acceso directo a sus campos.",
      },
      {
        type: "check",
        question: "Tu función de importación captura una excepción de red, la registra en el log y quiere que quien la llamó también se entere. ¿Qué escribe en el `catch`?",
        options: [
          "`return;` para terminar la función sin ruido, ya que el error está en el log.",
          "`rethrow;`, que relanza la misma excepción con su stack trace original.",
          "`throw Exception('error');`, que crea una excepción nueva.",
        ],
        answer: 1,
        explanation: "`rethrow` deja que la excepción siga subiendo sin perder dónde ocurrió. Con `return` la escondes; con una excepción nueva pierdes el tipo y el stack trace original.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Muchas de las excepciones más comunes vienen de operaciones que tardan: pedir datos a una API, leer un archivo grande. En la próxima lección ves cómo Dart espera esas operaciones sin congelar el programa: `Future`, `async` y `await`.",
      },
    ],
    keyTakeaways: [
      "`throw` lanza una excepción; `on Tipo catch (e)` captura un tipo concreto y `finally` siempre se ejecuta.",
      "Una `Exception` es un problema esperable que se maneja; un `Error` es un bug que se corrige.",
      "Nunca dejes un `catch` vacío: captura tipos concretos o relanza con `rethrow`.",
      "Tus excepciones implementan `Exception` y llevan los datos que necesita quien las captura.",
    ],
  },
  {
    slug: "dart-futures-y-async-await",
    title: "Futures y async/await",
    summary: "Cómo espera Dart sin bloquearse: el event loop, Future, async y await, manejo de errores, timeouts y varias operaciones en paralelo.",
    skillId: "dart",
    level: "intermedio",
    minutes: 9,
    module: "Errores y asincronía",
    objective: "escribir funciones asíncronas con `async`/`await`, manejar sus errores y esperar varias operaciones en paralelo.",
    blocks: [
      {
        type: "p",
        text: "Tu app pide el perfil de un usuario a un servidor. La respuesta tarda medio segundo. Si el programa se quedara quieto esperando, en ese medio segundo la pantalla no respondería a ningún toque. Dart resuelve esto con una idea: pedir algo y seguir trabajando hasta que la respuesta llegue.",
      },
      {
        type: "term",
        term: "Event loop",
        definition: "el ciclo que repite Dart todo el tiempo: toma la siguiente tarea pendiente, la ejecuta y pasa a la próxima. Las respuestas que llegan, como una descarga terminada, se anotan como tareas nuevas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mozo en un restaurante. Toma tu pedido, lo pasa a la cocina y no se queda parado frente a la cocina: atiende otras mesas. Cuando el plato está listo, lo lleva. Hay un solo mozo (un solo hilo), pero nadie espera de brazos cruzados. Un `Future` es el ticket del pedido: la promesa de que el plato llegará.",
      },
      {
        type: "term",
        term: "Future",
        definition: "un valor que todavía no está, pero llegará más tarde, o fallará. `Future<String>` es «un texto que llegará».",
      },
      { type: "h2", text: "async y await" },
      {
        type: "code",
        lang: "dart",
        code: `import 'dart:convert';
import 'package:http/http.dart' as http; // agregado con dart pub add http

Future<String> nombreDeUsuario(int id) async {
  final url = Uri.parse('https://api.ejemplo.com/usuarios/$id');
  final respuesta = await http.get(url).timeout(const Duration(seconds: 5));
  if (respuesta.statusCode != 200) {
    throw Exception('HTTP \${respuesta.statusCode}');
  }
  // Validamos la forma con un patrón, como en la lección de patrones
  if (jsonDecode(respuesta.body) case {'nombre': String nombre}) return nombre;
  throw const FormatException('Respuesta inesperada');
}`,
        caption: "Una función async siempre devuelve un Future, aunque escribas return con un String.",
      },
      {
        type: "list",
        items: [
          "`async` marca la función como asíncrona: puede usar `await` y devuelve un `Future`.",
          "`await` pausa **esta función** hasta que el `Future` termine, sin bloquear el resto del programa.",
          "`timeout` hace que el `Future` falle con `TimeoutException` si tarda demasiado.",
          "Si el `Future` falla, el error aparece en el `await` como una excepción normal.",
        ],
      },
      {
        type: "check",
        question: "Llamas `final n = nombreDeUsuario(7);` sin `await`. ¿Qué hay en `n`?",
        options: [
          "El nombre del usuario, como un `String`, porque Dart espera la respuesta por su cuenta.",
          "Un `Future<String>`: el ticket del pedido, no el plato.",
          "`null`, porque todavía no llegó la respuesta.",
        ],
        answer: 1,
        explanation: "Sin `await` obtienes el `Future` en sí. Para tener el `String` tienes que esperar con `await` dentro de una función `async`. Si intentas usar `n` como texto, el analizador te avisa.",
      },
      { type: "h2", text: "Errores y esperas en paralelo" },
      {
        type: "p",
        text: "Como el error de un `Future` aparece en el `await`, lo manejas con el mismo `try`/`on`/`finally` de la lección anterior. Lo nuevo es el tiempo: si tienes tres pedidos independientes de 200 ms cada uno, hacerlos uno detrás del otro tarda unos 600 ms. Lanzados juntos, tardan lo que el más lento.",
      },
      {
        type: "code",
        lang: "dart",
        code: `import 'dart:async'; // TimeoutException

Future<void> cargarInicio() async {
  try {
    // Los tres arrancan a la vez; esperamos a que terminen todos
    final (perfil, pedidos, ofertas) =
        await (cargarPerfil(), cargarPedidos(), cargarOfertas()).wait;
    print('$perfil, \${pedidos.length} pedidos, \${ofertas.length} ofertas');
  } on TimeoutException {
    print('El servidor tardó demasiado');
  }
}`,
        caption: "Con un record de futures y .wait obtienes cada resultado con su tipo. También existe Future.wait para listas.",
      },
      {
        type: "try",
        prompt: "Tienes `await cargarPerfil(); await cargarPedidos();` y cada uno tarda 300 ms. Los pedidos no dependen del perfil. ¿Cuánto tarda aproximadamente y cómo lo mejorarías?",
        answer: "Unos 600 ms, porque el segundo pedido no arranca hasta que termina el primero. Como son independientes, lánzalos juntos: `final (perfil, pedidos) = await (cargarPerfil(), cargarPedidos()).wait;` tarda unos 300 ms. Si el segundo necesitara datos del primero, sí tendrían que ir en orden.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: llamar a una función `async` sin `await` ni manejo de errores, como `guardarEnServidor();` suelto. Si falla, nadie se entera o el error tumba el programa. Activa el lint `unawaited_futures`, y si de verdad no quieres esperar, escríbelo explícito con `unawaited(...)` de `dart:async`.",
      },
      {
        type: "check",
        question: "Recorres una lista con `ids.forEach((id) async { await borrar(id); }); print('Listo');`. ¿Qué pasa?",
        options: [
          "Borra todos en orden y después imprime «Listo», porque cada vuelta espera su `await`.",
          "Imprime «Listo» antes de que terminen los borrados: `forEach` no espera a las funciones `async`.",
          "No compila: `forEach` no acepta funciones `async` como argumento y el analizador lo marca como error.",
        ],
        answer: 1,
        explanation: "`forEach` llama a la función y sigue sin esperar el `Future` que devuelve. Usa `for (final id in ids) { await borrar(id); }` para ir en orden, o `Future.wait` si pueden ir en paralelo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un `Future` entrega un solo valor. ¿Y si los valores siguen llegando, como mensajes de un chat o la ubicación de un repartidor? Para eso existen los streams, en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Dart usa un event loop: pide operaciones lentas y sigue trabajando hasta que llegan.",
      "Un `Future<T>` es un valor que llegará; `await` lo espera dentro de una función `async`.",
      "Los errores de un `Future` se capturan con `try`/`on` alrededor del `await`.",
      "Lanza juntas las operaciones independientes con `.wait` o `Future.wait`, y nunca dejes futures sueltos.",
    ],
  },
  {
    slug: "dart-streams",
    title: "Streams: valores que llegan con el tiempo",
    summary: "Consume streams con await for y listen, crea los tuyos con async* y StreamController, y cancela suscripciones para no dejar fugas.",
    skillId: "dart",
    level: "intermedio",
    minutes: 9,
    module: "Errores y asincronía",
    objective: "consumir un `Stream` con `await for`, crear uno con `async*` y cancelar suscripciones para no dejar fugas.",
    blocks: [
      {
        type: "p",
        text: "En una app de delivery, la posición del repartidor se actualiza cada pocos segundos hasta que llega. No es una respuesta: es una serie de respuestas que siguen llegando. Un `Future` no alcanza. Necesitas algo que entregue muchos valores a lo largo del tiempo.",
      },
      {
        type: "term",
        term: "Stream",
        definition: "una secuencia de valores que van llegando con el tiempo, como mensajes de un chat, líneas de un archivo o lecturas de un sensor. Puede terminar o no.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Si un `Future` es un paquete que te llega una vez, un `Stream` es una suscripción a una revista: los números llegan uno por uno, hasta que la suscripción termina o la cancelas. Y si te mudas sin cancelarla, siguen llegando revistas a una casa vacía.",
      },
      { type: "h2", text: "Consumir un stream con await for" },
      {
        type: "code",
        lang: "dart",
        code: `import 'dart:convert';
import 'dart:io';

Future<void> main() async {
  // stdin es un stream de bytes: lo convertimos en líneas de texto
  final lineas = stdin.transform(utf8.decoder).transform(const LineSplitter());

  var errores = 0;
  await for (final linea in lineas.where((l) => l.contains('ERROR'))) {
    errores++;
    print(linea);
  }
  print('Total de errores: $errores'); // cuando el stream termina
}`,
        caption: "Prueba con dart run < app.log: procesa el archivo a medida que lo lee.",
      },
      {
        type: "p",
        text: "`await for` espera cada valor, ejecuta el cuerpo y sigue con el próximo, hasta que el stream termina. Los streams tienen los mismos métodos que las colecciones: `where`, `map`, `take`. La diferencia es que trabajan a medida que llegan los datos, sin cargar todo en memoria.",
      },
      {
        type: "check",
        question: "Procesas un archivo de registros de 2 GB. ¿Qué ventaja tiene leerlo como stream en lugar de cargarlo entero con `readAsString`?",
        options: [
          "Ninguna: los dos cargan el archivo completo en memoria antes de procesar la primera línea.",
          "El stream procesa línea por línea y usa poca memoria, aunque el archivo sea enorme.",
          "El stream es siempre más rápido, porque reparte las líneas entre varios núcleos.",
        ],
        answer: 1,
        explanation: "Con un stream solo tienes en memoria el pedazo que estás procesando. Cargar 2 GB de una vez puede agotar la memoria. No usa varios núcleos: sigue siendo un solo hilo.",
      },
      { type: "h2", text: "Crear tus propios streams con async*" },
      {
        type: "term",
        term: "Generador asíncrono",
        definition: "una función marcada con `async*` que devuelve un `Stream` y entrega cada valor con `yield`, uno por uno.",
      },
      {
        type: "code",
        lang: "dart",
        code: `Stream<int> cuentaRegresiva(int desde) async* {
  for (var i = desde; i >= 0; i--) {
    await Future.delayed(const Duration(seconds: 1));
    yield i;                       // entrega un valor y sigue
  }
}

// Recibe un stream y entrega otro: el doble de cada valor
Stream<int> duplicar(Stream<int> entrada) async* {
  await for (final n in entrada) {
    yield n * 2;
  }
}`,
        caption: "Puedes encadenar generadores como piezas de un caño: uno lee, otro transforma.",
      },
      {
        type: "try",
        prompt: "Escribe un generador `Stream<int> acumulado(Stream<int> entrada)` que, por cada número que llega, entregue la suma de todos los recibidos hasta ese momento.",
        answer: "`Stream<int> acumulado(Stream<int> entrada) async* { var suma = 0; await for (final n in entrada) { suma += n; yield suma; } }`. Con la entrada 1, 2, 3 entrega 1, 3 y 6. Es la misma idea que necesitas para la media móvil del ejercicio.",
      },
      { type: "h2", text: "listen, StreamController y cancelar" },
      {
        type: "p",
        text: "Otra forma de consumir un stream es `listen`, que llama a una función por cada valor y devuelve una suscripción. Para emitir eventos desde código normal, como «llegó un mensaje», se usa un `StreamController`. Lo importante en los dos casos es cerrar lo que abres.",
      },
      {
        type: "code",
        lang: "dart",
        code: `final mensajes = StreamController<String>.broadcast(); // varios oyentes

final sub = mensajes.stream.listen(
  (m) => print('Nuevo: $m'),
  onError: (Object e) => print('Error: $e'),
);

mensajes.add('Hola');
await sub.cancel();      // dejar de escuchar
await mensajes.close();  // no habrá más mensajes`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico en Flutter: escuchar un stream en una pantalla y no cancelar la suscripción al salir. La pantalla ya no existe, pero la función sigue recibiendo valores: gasta memoria y puede intentar actualizar algo destruido. Cancela en `dispose` lo que abriste en `initState`.",
      },
      {
        type: "check",
        question: "Un stream de un archivo es de suscripción única. Llamas `listen` dos veces sobre el mismo stream. ¿Qué pasa?",
        options: [
          "Los dos oyentes reciben todas las líneas, cada uno desde el principio del archivo.",
          "El segundo `listen` lanza un `StateError`, porque ese stream solo admite un oyente.",
          "El segundo oyente recibe solo las líneas nuevas, a partir del momento en que se suscribe.",
        ],
        answer: 1,
        explanation: "Los streams de suscripción única, como un archivo o una respuesta HTTP, solo admiten un oyente. Si necesitas varios, usa un stream broadcast o conviértelo con `asBroadcastStream()`, sabiendo que quien llega tarde se pierde lo anterior.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Futures y streams resuelven la espera, pero todo sigue en un solo hilo. Si un cálculo tarda 2 segundos de procesador, nada más avanza mientras tanto. Para eso Dart tiene los isolates, el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un `Stream` entrega muchos valores con el tiempo; `await for` los procesa a medida que llegan.",
      "Los streams tienen `where`, `map` y `take`, y procesan datos grandes con poca memoria.",
      "Una función `async*` crea un stream y entrega cada valor con `yield`.",
      "Cancela las suscripciones y cierra los `StreamController` para no dejar fugas.",
    ],
    practice: ["dart-media-movil-con-streams"],
  },
  {
    slug: "dart-isolates",
    title: "Isolates: trabajo pesado sin congelar la app",
    summary: "Mueve cálculos pesados a otro isolate con Isolate.run o compute, entiende por qué no comparten memoria y cuándo vale la pena usarlos.",
    skillId: "dart",
    level: "avanzado",
    minutes: 8,
    module: "Errores y asincronía",
    objective: "mover un cálculo pesado a otro isolate con `Isolate.run` y decidir cuándo vale la pena.",
    blocks: [
      {
        type: "p",
        text: "Tu app descarga un JSON de 10 MB con el catálogo completo. La descarga es asíncrona y no molesta. Pero al convertir ese texto en objetos, la pantalla se congela un segundo: las animaciones se traban y los toques no responden. `await` no ayuda, porque el problema no es esperar, es calcular.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Volviendo al restaurante: el mozo puede atender muchas mesas mientras la cocina trabaja, pero si se pone a pelar 50 kilos de papas, deja de atender. La solución no es que pele más rápido: es contratar otro cocinero en otra cocina. Un isolate es esa otra cocina, con sus propios utensilios.",
      },
      {
        type: "term",
        term: "Isolate",
        definition: "una unidad de ejecución de Dart con su propia memoria y su propio event loop. Puede correr en otro núcleo del procesador, a la vez que el principal.",
      },
      { type: "h2", text: "Isolate.run: la forma simple" },
      {
        type: "code",
        lang: "dart",
        code: `import 'dart:convert';
import 'dart:isolate';

List<String> _nombres(String cuerpo) {
  final lista = jsonDecode(cuerpo) as List<dynamic>;
  // Solo los elementos con un nombre de texto; el resto se descarta
  return [for (final p in lista) if (p case {'nombre': String n}) n];
}

Future<List<String>> procesarCatalogo(String cuerpo) {
  // Se ejecuta en otro isolate; el resultado vuelve copiado
  return Isolate.run(() => _nombres(cuerpo));
}`,
        caption: "En Flutter existe compute(funcion, dato), que hace lo mismo y también funciona en la web.",
      },
      {
        type: "p",
        text: "`Isolate.run` crea un isolate, ejecuta la función, te devuelve el resultado como un `Future` y lo destruye. Mientras tanto, el isolate principal sigue libre para dibujar la pantalla. Si la función lanza una excepción, la recibes en el `await`, como con cualquier `Future`.",
      },
      {
        type: "check",
        question: "¿Cuál es la diferencia entre poner `await` delante de un cálculo pesado y usar `Isolate.run`?",
        options: [
          "Ninguna: los dos sacan el cálculo del hilo principal y lo ejecutan en otro núcleo del procesador.",
          "`await` solo espera: el cálculo sigue en el mismo hilo y lo bloquea. `Isolate.run` lo corre en otro isolate.",
          "`Isolate.run` es solo una forma más corta de escribir `await`, pensada para cálculos que tardan más de un segundo.",
        ],
        answer: 1,
        explanation: "`async`/`await` sirven para esperar cosas externas, como la red. Un cálculo de procesador ocupa el hilo igual, con o sin `await`. Solo otro isolate lo saca del hilo principal.",
      },
      { type: "h2", text: "Memoria separada: sin choques, pero con copias" },
      {
        type: "p",
        text: "Los isolates no comparten variables. Cada uno tiene su memoria, y se comunican enviándose mensajes. Eso evita de raíz un problema clásico de otros lenguajes: dos hilos modificando el mismo dato a la vez y dejándolo corrupto. El precio es que los datos que envías se copian.",
      },
      {
        type: "term",
        term: "Condición de carrera",
        definition: "un error que aparece cuando dos tareas en paralelo modifican el mismo dato al mismo tiempo y el resultado depende de cuál llegó primero.",
      },
      {
        type: "compare",
        caption: "Cuándo usar cada herramienta",
        columns: ["async/await", "Isolate.run"],
        rows: [
          { label: "Para qué", values: ["Esperar red, disco o temporizadores", "Cálculos pesados de procesador"] },
          { label: "Ejemplo", values: ["Pedir el perfil a la API", "Decodificar un JSON enorme, comprimir una imagen"] },
          { label: "Costo", values: ["Casi nulo", "Crear el isolate y copiar los datos"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: mandar a un isolate un cálculo que dura microsegundos. Crear el isolate y copiar los datos cuesta más que el cálculo. Antes de usar isolates, mide: muchas veces el problema real es un algoritmo lento o un trabajo que se repite sin necesidad.",
      },
      {
        type: "try",
        prompt: "Clasifica estas tareas: (a) pedir la lista de productos a la API, (b) aplicar un filtro a una foto de 12 megapíxeles, (c) sumar los precios de un carrito de 5 productos. ¿Cuál va en un isolate?",
        answer: "Solo la (b): es trabajo pesado de procesador. La (a) es espera de red: basta con `await`. La (c) tarda microsegundos: un isolate la haría más lenta.",
      },
      {
        type: "p",
        text: "La función que pasas a `Isolate.run` puede usar variables de afuera, pero todo lo que use se copia al otro isolate. Por eso no captures objetos que no se pueden copiar, como una conexión abierta o un `StreamController`. Si necesitas mandar muchas tareas seguidas, existe `Isolate.spawn` con puertos para mantener un isolate vivo.",
      },
      {
        type: "check",
        question: "Dentro de la función de `Isolate.run` modificas una lista global `cache` del programa. Después, en el isolate principal, miras `cache`. ¿Qué ves?",
        options: [
          "Los cambios, porque los dos isolates comparten la misma lista global.",
          "La lista sin cambios: el otro isolate trabajó sobre su propia copia.",
          "Un error de condición de carrera, porque dos isolates tocaron la misma lista.",
        ],
        answer: 1,
        explanation: "Cada isolate tiene su propia memoria, así que modificó su copia. Para traer datos de vuelta, devuélvelos como resultado de la función.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conoces el lenguaje completo. El último módulo trata de cómo se trabaja en un equipo real: dependencias, lints, tests, rendimiento, seguridad y despliegue. Empiezas por `pub`, el gestor de paquetes de Dart.",
      },
    ],
    keyTakeaways: [
      "`async`/`await` dan concurrencia en un hilo; los isolates dan paralelismo real.",
      "`Isolate.run` (o `compute` en Flutter) ejecuta una función pesada en otro isolate y devuelve un `Future`.",
      "Los isolates no comparten memoria: no hay condiciones de carrera, pero los datos se copian.",
      "Usa isolates para trabajos pesados, no para tareas de microsegundos: mide antes.",
    ],
  },
  {
    slug: "dart-paquetes-pub-y-lints",
    title: "Paquetes con pub y lints",
    summary: "Agrega dependencias con dart pub add, entiende pubspec.yaml y pubspec.lock, organiza lib/src y activa lints que fallen en la CI.",
    skillId: "dart",
    level: "intermedio",
    minutes: 8,
    module: "En producción",
    objective: "agregar dependencias con `dart pub add`, entender `pubspec.yaml` y `pubspec.lock`, organizar `lib/src` y activar lints que fallen en la CI.",
    blocks: [
      {
        type: "p",
        text: "Tu compañero clona el proyecto, lo ejecuta y falla: «no encuentro el paquete `http`». Otro día, en su máquina funciona y en el servidor no, porque se instaló una versión distinta. Los dos problemas se resuelven entendiendo dos archivos: `pubspec.yaml` y `pubspec.lock`.",
      },
      {
        type: "term",
        term: "Paquete",
        definition: "código que otra persona publicó para reutilizar, como `http` para hacer pedidos a APIs. Los paquetes de Dart se publican en `pub.dev`.",
      },
      {
        type: "term",
        term: "Dependencia",
        definition: "un paquete que tu proyecto necesita para funcionar. Se declara en `pubspec.yaml`.",
      },
      { type: "h2", text: "pubspec.yaml y pubspec.lock" },
      {
        type: "code",
        lang: "yaml",
        code: `name: inventario
publish_to: none        # es una app, no un paquete público

environment:
  sdk: ^3.8.0           # versión mínima de Dart

dependencies:           # lo que usa el programa
  http: ^1.2.2

dev_dependencies:       # solo para desarrollar y testear
  lints: ^5.0.0
  test: ^1.25.0`,
        caption: "Las líneas de dependencias las escribe dart pub add por ti, con la versión vigente.",
      },
      {
        type: "list",
        items: [
          "`dart pub add http` agrega una dependencia; `dart pub add --dev test`, una de desarrollo.",
          "`^1.2.2` acepta cualquier versión desde 1.2.2 y menor que 2.0.0: cambios que no deberían romper nada.",
          "`dart pub get` descarga todo y escribe en `pubspec.lock` la versión exacta de cada paquete.",
          "`dart pub outdated` muestra qué está desactualizado; `dart pub upgrade` actualiza dentro de los rangos.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "`pubspec.yaml` es la lista de compras («leche, cualquier marca de 1 litro»). `pubspec.lock` es el ticket del súper («leche marca X, lote 123»). Si quieres que todo el equipo cocine exactamente igual, compartes el ticket, no solo la lista.",
      },
      {
        type: "check",
        question: "En tu app, ¿qué haces con `pubspec.lock`?",
        options: [
          "Lo ignoras en git con `.gitignore`, porque se genera solo cada vez que alguien corre `dart pub get`.",
          "Lo subes al repositorio, para que todos y el servidor usen las mismas versiones exactas.",
          "Lo borras antes de cada despliegue, para que el servidor instale las versiones más nuevas.",
        ],
        answer: 1,
        explanation: "En aplicaciones, el lock se versiona: garantiza que tu máquina, la de tu equipo y la de producción instalen lo mismo. Solo en paquetes que publicas para otros no se usa para resolver versiones.",
      },
      { type: "h2", text: "Dónde va cada archivo" },
      {
        type: "diagram",
        caption: "La estructura convencional de un proyecto Dart: bin para ejecutar, lib para el código, test para las pruebas.",
        layout: "nested",
        root: {
          label: "inventario/",
          children: [
            { label: "bin/", sub: "el main que se ejecuta" },
            {
              label: "lib/",
              sub: "lo que se importa con package:",
              children: [
                { label: "inventario.dart", sub: "exporta la API pública", highlight: true },
                { label: "src/", sub: "detalles internos" },
              ],
            },
            { label: "test/", sub: "archivos que terminan en _test.dart" },
          ],
        },
      },
      {
        type: "p",
        text: "Lo que pones en `lib/src/` se considera interno. Desde `lib/inventario.dart` exportas solo lo que otros deben usar, con `export 'src/stock.dart';`. Así puedes reorganizar lo interno sin romper a quien importa tu código.",
      },
      { type: "h2", text: "Lints: reglas que el equipo comparte" },
      {
        type: "term",
        term: "Lint",
        definition: "una regla que el analizador revisa en tu código, como «no dejes futures sin esperar». No es un error del lenguaje, sino una buena práctica que el equipo decide exigir.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `# analysis_options.yaml
include: package:lints/recommended.yaml

analyzer:
  language:
    strict-casts: true        # avisa de conversiones implícitas desde dynamic

linter:
  rules:
    - unawaited_futures
    - prefer_final_locals`,
        caption: "En proyectos Flutter se usa package:flutter_lints en lugar de lints.",
      },
      {
        type: "try",
        prompt: "Piensa en el orden de los pasos de una CI para un proyecto Dart: tests, análisis y formato. ¿Cuál pondrías primero y por qué?",
        answer: "Primero `dart format --output=none --set-exit-if-changed .`, después `dart analyze --fatal-infos` y al final `dart test`. Van de lo más barato a lo más caro: si el formato o el análisis fallan, no gastas tiempo corriendo los tests.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cada paquete que agregas es código ajeno que corre con todos los permisos de tu app. Antes de sumar uno de pub.dev, mira si tiene un publicador verificado, cuándo se actualizó por última vez, su puntaje y cuántas dependencias trae con él.",
      },
      {
        type: "check",
        question: "Un compañero propone agregar un paquete para capitalizar textos que no se actualiza hace años y trae cinco dependencias. ¿Qué le dirías?",
        options: [
          "Que lo agregue: si está publicado en pub.dev, alguien ya revisó que el código y sus dependencias sean seguros.",
          "Que lo evite: para algo de una línea, un extension method propio es más simple y sin riesgo.",
          "Que lo agregue sin subir el lock, para que se actualice solo a la última versión.",
        ],
        answer: 1,
        explanation: "Estar en pub.dev no garantiza calidad ni seguridad. Para algo tan chico, cinco dependencias abandonadas son más riesgo que beneficio. Escribirlo tú, como en la lección de extensiones, lleva un minuto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El paquete `test` ya está en tus dependencias de desarrollo. En la próxima lección lo usas para escribir pruebas que verifiquen tu código, incluido el asíncrono, y para reemplazar dependencias reales por dobles.",
      },
    ],
    keyTakeaways: [
      "`pubspec.yaml` declara rangos de versiones; `pubspec.lock` fija las versiones exactas y se versiona en apps.",
      "Agrega dependencias con `dart pub add` y `dart pub add --dev`.",
      "Pon el código interno en `lib/src/` y exporta la API pública desde `lib/`.",
      "Activa lints en `analysis_options.yaml` y haz que la CI corra formato, análisis y tests.",
    ],
  },
  {
    slug: "dart-testing",
    title: "Testing con package:test",
    summary: "Escribe tests en Dart con test, group, setUp y expect, prueba código asíncrono y streams, y reemplaza dependencias con mocktail.",
    skillId: "dart",
    level: "intermedio",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests con `test`, `group` y `setUp`, probar código asíncrono y reemplazar dependencias con mocktail.",
    blocks: [
      {
        type: "p",
        text: "Cambias una línea en el cálculo de descuentos y, sin darte cuenta, los clientes del plan pro empiezan a pagar de más. Nadie lo nota hasta que llegan los reclamos. Un test que verifique ese cálculo habría fallado en tu computadora, cinco segundos después del cambio.",
      },
      {
        type: "term",
        term: "Test",
        definition: "un pedazo de código que ejecuta tu código con datos conocidos y comprueba que el resultado sea el esperado. Si no lo es, falla y te avisa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Los tests son como el control de calidad de una fábrica: cada pieza pasa por una prueba antes de salir. No hacen que la pieza sea mejor, pero evitan que salga una defectuosa. Y como son automáticos, puedes pasar todas las pruebas cada vez que cambias algo.",
      },
      { type: "h2", text: "Tu primer test" },
      {
        type: "code",
        lang: "dart",
        code: `// test/descuento_test.dart
import 'package:inventario/inventario.dart';
import 'package:test/test.dart';

void main() {
  group('precioFinal', () {
    test('aplica 10% al plan pro', () {
      expect(precioFinal(100, plan: Plan.pro), equals(90));
    });

    test('rechaza precios negativos', () {
      expect(() => precioFinal(-1, plan: Plan.gratis), throwsArgumentError);
    });
  });
}`,
        caption: "Ejecuta todos los tests con dart test.",
      },
      {
        type: "list",
        items: [
          "`test('descripción', () {...})` define una prueba; la descripción dice qué comportamiento verifica.",
          "`expect(valor, matcher)` compara: `equals`, `isTrue`, `contains`, `throwsA(isA<SinStock>())`.",
          "`group` agrupa tests relacionados; `setUp` prepara un estado limpio antes de cada uno.",
          "`dart test -n 'pro'` corre solo los tests cuyo nombre incluye «pro».",
        ],
      },
      {
        type: "check",
        question: "Para verificar que una función lanza un error, ¿por qué se escribe `expect(() => precioFinal(-1, ...), throwsArgumentError)` con `() =>`?",
        options: [
          "Por estilo: sin la flecha funciona exactamente igual, pero la guía oficial de Dart recomienda escribirla así.",
          "Porque `expect` tiene que llamar a la función para atrapar el error; sin la flecha, se lanza antes y rompe el test.",
          "Porque `precioFinal` es asíncrona, y la flecha convierte su resultado en un `Future` que `expect` puede esperar.",
        ],
        answer: 1,
        explanation: "Sin `() =>`, Dart ejecuta `precioFinal(-1)` al armar los argumentos y el error sale antes de llegar a `expect`. Con la flecha, `expect` recibe una función, la ejecuta y comprueba que lance.",
      },
      { type: "h2", text: "Código asíncrono y streams" },
      {
        type: "p",
        text: "Si el test es `async`, el runner espera a que termine. Para futures que deben fallar se usa `expectLater` con `await`. Para streams, `emitsInOrder` verifica la secuencia completa de valores.",
      },
      {
        type: "code",
        lang: "dart",
        code: `test('carga el nombre del usuario', () async {
  final nombre = await repo.nombre(7);
  expect(nombre, 'Ana');
});

test('la cuenta regresiva emite 2, 1, 0 y termina', () {
  expect(cuentaRegresiva(2), emitsInOrder([2, 1, 0, emitsDone]));
});`,
      },
      { type: "h2", text: "Dobles con mocktail" },
      {
        type: "term",
        term: "Mock",
        definition: "un objeto falso que reemplaza a una dependencia real, como una API, en un test. Le dices qué responder y después verificas cómo lo usaron.",
      },
      {
        type: "code",
        lang: "dart",
        code: `class MockApi extends Mock implements ApiStock {} // de package:mocktail

void main() {
  late MockApi api;
  setUp(() => api = MockApi());

  test('reservar descuenta stock', () async {
    when(() => api.stock('sku-1')).thenAnswer((_) async => 5);
    when(() => api.actualizar('sku-1', 3)).thenAnswer((_) async {});

    expect(await Inventario(api).reservar('sku-1', 2), 3);
    verify(() => api.actualizar('sku-1', 3)).called(1);
  });
}`,
        caption: "Inventario recibe la API por el constructor: así el test puede pasarle el mock.",
      },
      {
        type: "try",
        prompt: "Escribe el test para el caso en que la API dice que hay 1 unidad y se piden 2: `reservar` debería lanzar `SinStock`. Pista: el `Future` falla, así que usa `expectLater`.",
        answer: "`test('lanza SinStock si no alcanza', () async { when(() => api.stock('sku-1')).thenAnswer((_) async => 1); await expectLater(Inventario(api).reservar('sku-1', 2), throwsA(isA<SinStock>())); });`. También puedes verificar con `verifyNever(() => api.actualizar(any(), any()))` que no se tocó el stock.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: mockear todo, hasta la lógica de negocio. Los tests terminan probando los mocks y se rompen con cada cambio interno. Mockea solo los bordes: red, base de datos, reloj. Para la lógica, usa objetos reales. Y para el tiempo, `package:fake_async` evita tests lentos con esperas reales.",
      },
      {
        type: "check",
        question: "Tu clase `Inventario` crea su `ApiStock` por dentro con `final api = ApiStock();`. ¿Qué problema trae para testearla?",
        options: [
          "Ninguno: mocktail detecta y reemplaza automáticamente cualquier objeto que la clase cree en su interior.",
          "No puedes pasarle un mock: el test haría llamadas reales. Conviene recibir la API por el constructor.",
          "Ninguno, y los tests corren más rápido porque no hace falta crear ni configurar el mock.",
        ],
        answer: 1,
        explanation: "Mocktail no reemplaza objetos que la clase crea por su cuenta. Si `Inventario` recibe la API por el constructor, en producción le pasas la real y en el test, el mock.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus tests dicen si el código hace lo correcto. Falta saber si lo hace rápido. En la próxima lección ves cómo compila Dart para cada plataforma y cómo medir el rendimiento sin engañarte.",
      },
    ],
    keyTakeaways: [
      "Un test ejecuta tu código con datos conocidos y compara con `expect`; `dart test` los corre todos.",
      "Para errores, pasa una función a `expect`; para futures que fallan, usa `await expectLater`.",
      "`emitsInOrder` verifica streams; los tests `async` se esperan solos.",
      "Mockea solo los bordes con mocktail y recibe las dependencias por el constructor.",
    ],
  },
  {
    slug: "dart-compilacion-y-rendimiento",
    title: "Compilación y rendimiento",
    summary: "JIT, AOT, JavaScript y WebAssembly: cómo compila Dart para cada plataforma, cómo medir en el modo correcto y qué cuellos de botella evitar.",
    skillId: "dart",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "elegir el destino de compilación (JIT, AOT, JavaScript, Wasm), medir en el modo correcto y corregir los cuellos de botella más comunes.",
    blocks: [
      {
        type: "p",
        text: "Mides tu programa con `dart run` y tarda 3 segundos. Lo despliegas compilado y tarda 0,8. Otro día optimizas una función que mediste en modo desarrollo y en producción no cambia nada. Para medir bien, primero tienes que entender cómo se ejecuta Dart en cada caso.",
      },
      {
        type: "term",
        term: "JIT (just in time)",
        definition: "compilar el código mientras se ejecuta. Arranca rápido para desarrollar y permite el hot reload de Flutter, pero no es lo que corre en producción.",
      },
      {
        type: "term",
        term: "AOT (ahead of time)",
        definition: "compilar todo a código de máquina antes de ejecutar. Arranca rápido y rinde de forma estable: es lo que usan las apps publicadas y los servidores.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El JIT es como ensayar una obra leyendo el guion: puedes cambiar frases al vuelo, pero es más lento. El AOT es la función de estreno, con todo memorizado: no se cambia nada, pero sale fluida. No juzgues el estreno por cómo salió un ensayo.",
      },
      { type: "h2", text: "Un lenguaje, varios destinos" },
      {
        type: "compare",
        caption: "Cómo se compila Dart según dónde corre",
        columns: ["Comando", "Para qué"],
        rows: [
          { label: "Desarrollo", values: ["`dart run` (JIT)", "Probar cambios al instante"] },
          { label: "CLI o servidor", values: ["`dart compile exe` (AOT)", "Un ejecutable que corre solo"] },
          { label: "Web", values: ["`dart compile js` o `dart compile wasm`", "Correr en el navegador"] },
          { label: "Apps Flutter", values: ["`flutter build` (AOT en release)", "Publicar en tiendas"] },
        ],
      },
      {
        type: "check",
        question: "Quieres saber cuánto tarda tu servidor en procesar 10.000 pedidos, tal como lo hará en producción. ¿Cómo lo mides?",
        options: [
          "Con `dart run`, que es lo más cómodo y usa el mismo compilador que producción.",
          "Compilando con `dart compile exe` y midiendo el ejecutable, que es lo que correrá en producción.",
          "En modo debug, porque muestra más información sobre cada pedido y permite ver cuánto tarda cada función.",
        ],
        answer: 1,
        explanation: "Mide lo que vas a desplegar. El JIT y el modo debug tienen otro rendimiento y te pueden hacer optimizar lo que no importa. En Flutter, mide en modo `--profile`, que se comporta como release pero deja usar las herramientas.",
      },
      { type: "h2", text: "Medir antes de optimizar" },
      {
        type: "term",
        term: "Perfilar",
        definition: "medir dónde gasta tiempo y memoria un programa mientras corre, función por función, para encontrar la parte lenta de verdad.",
      },
      {
        type: "p",
        text: "Dart trae **DevTools**: un perfilador de CPU que muestra qué funciones consumen tiempo, una vista de memoria para detectar objetos que no se liberan y, en Flutter, una vista que marca los cuadros que se dibujaron tarde. Para comparar dos versiones de una función, `package:benchmark_harness` arma mediciones repetibles.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: optimizar a ojo. Reescribes una función «porque parece lenta» y el problema estaba en otro lado. Mide, cambia una cosa, vuelve a medir. Si no hay mejora medible, deja el código más simple.",
      },
      { type: "h2", text: "Cuellos de botella comunes" },
      {
        type: "code",
        lang: "dart",
        code: `// Lento: cada += crea un String nuevo y copia todo lo anterior
var reporte = '';
for (final linea in lineas) {
  reporte += '$linea\\n';
}

// Rápido: StringBuffer acumula sin copias intermedias
final buffer = StringBuffer();
for (final linea in lineas) {
  buffer.writeln(linea);
}
final resultado = buffer.toString();`,
        caption: "Con 100.000 líneas, la diferencia se nota a simple vista.",
      },
      {
        type: "list",
        items: [
          "Buscar muchas veces en una `List` grande con `contains`: conviértela antes a `Set`.",
          "Recorrer varias veces un `Iterable` perezoso: materialízalo con `toList()`.",
          "Millones de números en una `List<double>`: `Float64List` de `dart:typed_data` usa menos memoria.",
          "En Flutter, cálculos dentro de `build` o widgets sin `const`: se repiten en cada redibujo.",
        ],
      },
      {
        type: "try",
        prompt: "Tu función revisa, para cada uno de 50.000 pedidos, si su cliente está en una lista de 20.000 clientes bloqueados con `bloqueados.contains(id)`. Es lentísima. ¿Qué cambiarías?",
        answer: "Convertir la lista en un `Set` una sola vez antes del bucle: `final bloqueadosSet = bloqueados.toSet();`. En una lista, cada `contains` revisa hasta 20.000 elementos; en un `Set`, la respuesta es casi inmediata. Después, mide para confirmar la mejora.",
      },
      {
        type: "check",
        question: "Un proceso parsea un archivo enorme y la app de Flutter se traba. Ya mediste y el parseo ocupa 1,5 segundos de CPU. ¿Qué haces primero?",
        options: [
          "Agregar `await` delante del parseo, para que la interfaz siga dibujando y respondiendo mientras el parseo termina.",
          "Mover el parseo a otro isolate con `compute` o `Isolate.run`, y ver si el algoritmo se puede mejorar.",
          "Compilar en modo debug para ver mejor el problema y encontrar la línea exacta que traba la app.",
        ],
        answer: 1,
        explanation: "Es trabajo de CPU real y medido: es el caso de uso de los isolates. `await` no lo saca del hilo principal. Y vale la pena revisar el algoritmo, porque un isolate reparte el trabajo pero no lo achica.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código es correcto y rápido. La última lección cubre lo que pasa cuando sale al mundo: qué no debe ir nunca dentro de una app, cómo desplegar un servidor Dart y cómo enterarte de los errores que ocurren en producción.",
      },
    ],
    keyTakeaways: [
      "`dart run` usa JIT para desarrollar; producción usa AOT nativo, JavaScript o WebAssembly.",
      "Mide lo que vas a desplegar: un ejecutable AOT o, en Flutter, el modo profile.",
      "Perfila con DevTools antes de optimizar y vuelve a medir después de cada cambio.",
      "`StringBuffer`, `Set` para búsquedas, `toList()` y `typed_data` resuelven los cuellos de botella más comunes.",
    ],
  },
  {
    slug: "dart-seguridad-y-produccion",
    title: "Seguridad y producción",
    summary: "Evita los errores de seguridad típicos en Dart y Flutter, despliega un servidor Dart en un contenedor y captura los errores de producción.",
    skillId: "dart",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "evitar los errores de seguridad típicos de una app Dart, desplegar un binario de servidor y capturar los errores que ocurren en producción.",
    blocks: [
      {
        type: "p",
        text: "Un equipo publica su app con la clave de la API de pagos escrita en el código, «porque está compilada y nadie la ve». A la semana, alguien la extrae del instalador y empieza a usarla. Lo que viaja dentro de una app está en manos de quien la descarga.",
      },
      { type: "h2", text: "Lo que nunca va en el cliente" },
      {
        type: "term",
        term: "Secreto",
        definition: "un dato que da acceso a algo y no debe conocer nadie más: una clave de API privada, una contraseña de base de datos, un token de administrador.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una app instalada es como una carta que mandas por correo: aunque la escribas en clave, quien la recibe la tiene en sus manos y puede tomarse el tiempo de descifrarla. Los secretos se quedan en tu casa, el servidor, y la app solo pide lo que necesita.",
      },
      {
        type: "list",
        items: [
          "Nada de secretos en el código, en assets ni en `--dart-define`: esos valores quedan dentro del binario y se extraen.",
          "Tokens de sesión en almacenamiento seguro (Keychain, Keystore, con `flutter_secure_storage`), no en `SharedPreferences`.",
          "Valida todo en el servidor: una app puede modificarse, y en la web el código se lee desde el navegador.",
          "Para tokens y códigos, usa `Random.secure()` de `dart:math`, no `Random()`, que es predecible.",
        ],
      },
      {
        type: "check",
        question: "Compilas con `--obfuscate`, que vuelve ilegibles los nombres del código. ¿Ya puedes poner la clave privada de la API dentro de la app?",
        options: [
          "Sí: una vez ofuscado, nadie puede encontrar la clave, porque los nombres de variables y funciones ya no dicen nada.",
          "No: la ofuscación complica leer el código, pero los textos siguen dentro del binario y se pueden extraer.",
          "Sí, siempre que además guardes la clave en un extension type, que la oculta del binario.",
        ],
        answer: 1,
        explanation: "La ofuscación protege nombres de funciones, no secretos. Una clave escrita en el binario se encuentra con herramientas comunes. La regla no cambia: los secretos viven en el servidor.",
      },
      { type: "h2", text: "Datos de afuera y dependencias" },
      {
        type: "p",
        text: "Todo lo que llega desde fuera de tu programa puede venir mal o con malas intenciones: el JSON de una API, un formulario, un archivo. Valida la forma con patrones o con modelos con `factory`, como viste antes, y nunca confíes en un `as` a ciegas. En el servidor, arma las consultas a la base de datos con parámetros, nunca pegando textos del usuario.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: desactivar la validación de certificados con un `badCertificateCallback` que devuelve `true` «para que funcione en desarrollo», y olvidarlo ahí. Eso permite que cualquiera en la misma red lea y modifique el tráfico. Si aparece en una revisión de código, es un bloqueo.",
      },
      { type: "h2", text: "Desplegar un servidor Dart" },
      {
        type: "p",
        text: "Para backends, el paquete `shelf` ofrece handlers y middlewares al estilo de Express, y hay frameworks más completos como Dart Frog o Serverpod. Compilado con AOT, un servidor Dart es un solo ejecutable que arranca rápido y entra en una imagen de contenedor muy chica.",
      },
      {
        type: "term",
        term: "Contenedor",
        definition: "un paquete con tu programa y todo lo que necesita para correr, que se ejecuta igual en tu máquina y en la nube. Se describe en un `Dockerfile`.",
      },
      {
        type: "code",
        lang: "dockerfile",
        code: `# Etapa 1: compilar con la imagen oficial de Dart
FROM dart:stable AS build
WORKDIR /app
COPY pubspec.* ./
RUN dart pub get
COPY . .
RUN dart compile exe bin/server.dart -o bin/server

# Etapa 2: solo el ejecutable y lo mínimo para correrlo
FROM scratch
COPY --from=build /runtime/ /
COPY --from=build /app/bin/server /app/bin/server
EXPOSE 8080
CMD ["/app/bin/server"]`,
        caption: "La imagen final no trae el SDK ni el código fuente: solo el binario.",
      },
      {
        type: "p",
        text: "Lee la configuración de variables de entorno, como el puerto con `Platform.environment['PORT']`, y los secretos desde el gestor de tu plataforma, no del repositorio. Un servidor Dart atiende las peticiones en un isolate; para aprovechar varios núcleos puedes lanzar varios isolates o varias réplicas del contenedor.",
      },
      {
        type: "diagram",
        caption: "Del código al servidor: cada paso de la CI frena un problema antes de que llegue a producción.",
        layout: "flow",
        nodes: [
          { label: "Formato y lints", sub: "dart format, dart analyze" },
          { label: "Tests", sub: "dart test" },
          { label: "Compilar", sub: "dart compile exe", highlight: true },
          { label: "Imagen", sub: "docker build" },
          { label: "Desplegar", sub: "con variables de entorno" },
        ],
      },
      { type: "h2", text: "Enterarte de los errores" },
      {
        type: "p",
        text: "En producción nadie mira la terminal. Captura los errores no manejados y envíalos a un servicio de monitoreo, con la versión de la app. En un servidor, envuelve el arranque con `runZonedGuarded`. En Flutter, configura `FlutterError.onError` y `PlatformDispatcher.instance.onError`, y guarda los símbolos de cada build ofuscada para poder leer las trazas.",
      },
      {
        type: "try",
        prompt: "Haz una lista de revisión de tres puntos que aplicarías a cualquier pull request de una app Dart antes de aprobarlo, usando lo que viste en esta lección.",
        answer: "Por ejemplo: (1) ¿hay alguna clave, token o contraseña en el código, en assets o en `--dart-define`? (2) ¿Se valida la forma de los datos externos sin `as` a ciegas, y el servidor revisa lo que manda el cliente? (3) ¿Hay `catch` vacíos, futures sin esperar o certificados sin validar?",
      },
      {
        type: "check",
        question: "Tu app Flutter muestra un descuento solo a usuarios premium, y la comprobación está en el código de la app. ¿Qué riesgo hay?",
        options: [
          "Ninguno: el código compilado no se puede modificar, así que la comprobación es tan segura como en el servidor.",
          "Que alguien modifique la app o las peticiones y obtenga el descuento: el servidor debe comprobar si es premium.",
          "Que el descuento se calcule mal en algunos celulares por diferencias de redondeo entre procesadores.",
        ],
        answer: 1,
        explanation: "Todo lo que se decide solo en el cliente puede saltearse. La app puede mostrar u ocultar el descuento, pero quien aplica el precio final tiene que ser el servidor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes escribir, probar y desplegar código Dart como en un equipo real. El paso natural es la ruta de Flutter, donde todo esto se vuelve pantallas. Antes, resuelve los ejercicios que te queden pendientes para fijar lo aprendido.",
      },
    ],
    keyTakeaways: [
      "Nada de secretos en la app: todo lo que va en el binario, incluso ofuscado, se puede extraer.",
      "Valida los datos de afuera y repite en el servidor cualquier regla que importe.",
      "Un servidor Dart compilado con AOT entra en una imagen mínima con solo el binario.",
      "Captura los errores no manejados y envíalos a un servicio de monitoreo con la versión de la app.",
    ],
  },
];

export default lessons;
