import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  {
    id: "flutter-pila-de-navegacion",
    skillId: "flutter",
    kind: "io",
    language: "dart",
    title: "La pila de navegación: push, pop y go",
    difficulty: 1,
    minutes: 15,
    prompt: [
      { type: "p", text: "Simula la pila de rutas de una app Flutter que combina la API imperativa de `Navigator` con `context.go` de go_router. La pila empieza con la ruta raíz `/`. Después de cada operación imprime la pila de abajo hacia arriba separada por ` > `." },
      { type: "h2", text: "Operaciones" },
      { type: "list", items: [
        "`push R`: apila `R` (como `Navigator.push`).",
        "`pop`: quita la ruta superior, salvo que solo quede una (como `maybePop`: en la raíz no hace nada).",
        "`replace R`: reemplaza la ruta superior por `R` (como `pushReplacement`), aunque sea la única.",
        "`popUntil R`: quita rutas hasta que `R` quede arriba; si `R` no está, se detiene cuando queda una sola ruta.",
        "`go /a/b/c`: reemplaza toda la pila por `/` seguida de cada segmento no vacío de la URL (como una ruta anidada de go_router). `go /` deja solo `/`.",
      ] },
      { type: "p", text: "Entrada: una línea con `q` y luego `q` operaciones. Salida: `q` líneas con la pila." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
4
push productos
push detalle
pop
replace carrito
Salida:
/ > productos
/ > productos > detalle
/ > productos
/ > carrito` },
      { type: "callout", tone: "info", text: "Lee con `stdin.readLineSync()` de `dart:io`. Una `List<String>` con `add` y `removeLast` es todo lo que necesitas para modelar la pila." },
    ],
    hints: ["`partes[1].split('/').where((s) => s.isNotEmpty)` te da los segmentos de la URL.", "En `popUntil` la condición del bucle es doble: más de una ruta y la superior distinta de `R`."],
    starterCode: `import 'dart:io';

void main() {
  final q = int.parse(stdin.readLineSync()!.trim());
  final pila = <String>['/'];
  for (var i = 0; i < q; i++) {
    final partes = (stdin.readLineSync() ?? '').trim().split(' ');
    // tu código aquí: aplica la operación partes[0]
    print(pila.join(' > '));
  }
}
`,
    solution: `import 'dart:io';

void main() {
  final q = int.parse(stdin.readLineSync()!.trim());
  var pila = <String>['/'];
  for (var i = 0; i < q; i++) {
    final partes = (stdin.readLineSync() ?? '').trim().split(' ').where((s) => s.isNotEmpty).toList();
    if (partes.isEmpty) continue;
    final op = partes[0];
    if (op == 'push') {
      pila.add(partes[1]);
    } else if (op == 'pop') {
      if (pila.length > 1) pila.removeLast();
    } else if (op == 'replace') {
      pila[pila.length - 1] = partes[1];
    } else if (op == 'popUntil') {
      while (pila.length > 1 && pila.last != partes[1]) {
        pila.removeLast();
      }
    } else if (op == 'go') {
      pila = ['/', ...partes[1].split('/').where((s) => s.isNotEmpty)];
    }
    print(pila.join(' > '));
  }
}
`,
    tests: [
      { name: "push, pop y replace", input: "4\npush productos\npush detalle\npop\nreplace carrito\n", expected: "/ > productos\n/ > productos > detalle\n/ > productos\n/ > carrito\n" },
      { name: "go y popUntil", input: "4\ngo /tienda/productos/42\npopUntil tienda\npush ayuda\npopUntil inexistente\n", expected: "/ > tienda > productos > 42\n/ > tienda\n/ > tienda > ayuda\n/\n" },
    ],
    hiddenTests: [
      { name: "pop en la raíz no hace nada", input: "3\npop\npop\npush a\n", expected: "/\n/\n/ > a\n" },
      { name: "replace sobre la raíz", input: "3\nreplace login\npush registro\npopUntil /\n", expected: "login\nlogin > registro\nlogin\n" },
      { name: "go con barras extra y go a la raíz", input: "3\ngo /a//b/\npush c\ngo /\n", expected: "/ > a > b\n/ > a > b > c\n/\n" },
      { name: "popUntil de la ruta superior", input: "3\npush a\npush b\npopUntil b\n", expected: "/ > a\n/ > a > b\n/ > a > b\n" },
      { name: "rutas con acentos", input: "2\npush configuración\ngo /perfil/ñandú\n", expected: "/ > configuración\n/ > perfil > ñandú\n" },
    ],
  },
  {
    id: "flutter-restricciones-de-layout",
    skillId: "flutter",
    kind: "io",
    language: "dart",
    title: "Restricciones de layout: bajan, suben y se acotan",
    difficulty: 2,
    minutes: 25,
    prompt: [
      { type: "p", text: "Calcula cómo viajan las `BoxConstraints` por una cadena de widgets con un solo hijo cada uno, y qué tamaño termina teniendo la caja final. Es exactamente el algoritmo de Flutter: las restricciones bajan y el hijo elige su tamaño dentro de ellas." },
      { type: "h2", text: "Entrada" },
      { type: "list", items: [
        "Primera línea: las restricciones de la pantalla `minW maxW minH maxH` (enteros; los máximos pueden ser `inf`).",
        "Luego, de arriba abajo, un widget por línea. La última es siempre `caja W H`.",
      ] },
      { type: "h2", text: "Qué restricciones pasa cada widget a su hijo" },
      { type: "list", items: [
        "`center`: las afloja (mínimos a 0, máximos iguales).",
        "`padding P`: las reduce en `2P` por eje: `minW' = max(0, minW - 2P)` y `maxW' = max(minW', maxW - 2P)`; igual en el alto.",
        "`sizedbox W H`: restricciones estrictas `minW = maxW = clamp(W, minW, maxW)`, igual con `H`. Si un valor es `-`, ese eje pasa sin cambios.",
        "`limites a b c d` (un `ConstrainedBox`): cada valor se acota al rango del padre: `minW = clamp(a, minW, maxW)`, `maxW = clamp(b, minW, maxW)`, `minH = clamp(c, minH, maxH)`, `maxH = clamp(d, minH, maxH)` (usando siempre los valores **recibidos**).",
        "`caja W H`: hoja; su tamaño es `clamp(W, minW, maxW)` x `clamp(H, minH, maxH)`. `W` o `H` pueden ser `inf` (como `double.infinity`).",
      ] },
      { type: "h2", text: "Salida" },
      { type: "p", text: "Por cada widget, las restricciones que **recibe**: `nombre: w=MIN..MAX h=MIN..MAX`. Después de la caja, `tamaño: WxH`, o `error: tamaño infinito` si algún lado resulta infinito (en Flutter sería una excepción de layout). Los números se imprimen como enteros y el infinito como `inf`." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
400 400 800 800
center
padding 20
sizedbox 1000 50
caja 10 10
Salida:
center: w=400..400 h=800..800
padding: w=0..400 h=0..800
sizedbox: w=0..360 h=0..760
caja: w=360..360 h=50..50
tamaño: 360x50` },
      { type: "callout", tone: "tip", text: "Usa `double` y `double.infinity`: `double.infinity - 40` sigue siendo infinito, igual que en el motor de Flutter. Para imprimir, `v.isInfinite ? 'inf' : v.toInt().toString()`." },
    ],
    hints: ["Mantén cuatro variables (`minW`, `maxW`, `minH`, `maxH`) y actualízalas al pasar por cada widget, después de imprimir lo recibido.", "En `limites` calcula los cuatro valores nuevos antes de asignar ninguno."],
    starterCode: `import 'dart:io';

void main() {
  final lineas = <String>[];
  for (var l = stdin.readLineSync(); l != null; l = stdin.readLineSync()) {
    if (l.trim().isNotEmpty) lineas.add(l.trim());
  }
  // tu código aquí: recorre los widgets propagando las restricciones
  print(lineas.length);
}
`,
    solution: `import 'dart:io';

const inf = double.infinity;

double leer(String s) => s == 'inf' ? inf : double.parse(s);

String fmt(double v) => v.isInfinite ? 'inf' : v.toInt().toString();

double fijar(double x, double lo, double hi) => x < lo ? lo : (x > hi ? hi : x);

double mayor(double a, double b) => a > b ? a : b;

List<String> partir(String linea) => linea.split(' ').where((s) => s.isNotEmpty).toList();

void main() {
  final lineas = <String>[];
  for (var l = stdin.readLineSync(); l != null; l = stdin.readLineSync()) {
    if (l.trim().isNotEmpty) lineas.add(l.trim());
  }
  final r = partir(lineas[0]).map(leer).toList();
  var minW = r[0], maxW = r[1], minH = r[2], maxH = r[3];
  for (final linea in lineas.skip(1)) {
    final p = partir(linea);
    final nombre = p[0];
    print('$nombre: w=\${fmt(minW)}..\${fmt(maxW)} h=\${fmt(minH)}..\${fmt(maxH)}');
    if (nombre == 'center') {
      minW = 0;
      minH = 0;
    } else if (nombre == 'padding') {
      final extra = leer(p[1]) * 2;
      minW = mayor(0, minW - extra);
      maxW = mayor(minW, maxW - extra);
      minH = mayor(0, minH - extra);
      maxH = mayor(minH, maxH - extra);
    } else if (nombre == 'sizedbox') {
      if (p[1] != '-') {
        final w = fijar(leer(p[1]), minW, maxW);
        minW = w;
        maxW = w;
      }
      if (p[2] != '-') {
        final h = fijar(leer(p[2]), minH, maxH);
        minH = h;
        maxH = h;
      }
    } else if (nombre == 'limites') {
      final x = p.sublist(1, 5).map(leer).toList();
      final nuevoMinW = fijar(x[0], minW, maxW);
      final nuevoMaxW = fijar(x[1], minW, maxW);
      final nuevoMinH = fijar(x[2], minH, maxH);
      final nuevoMaxH = fijar(x[3], minH, maxH);
      minW = nuevoMinW;
      maxW = nuevoMaxW;
      minH = nuevoMinH;
      maxH = nuevoMaxH;
    } else if (nombre == 'caja') {
      final w = fijar(leer(p[1]), minW, maxW);
      final h = fijar(leer(p[2]), minH, maxH);
      if (w.isInfinite || h.isInfinite) {
        print('error: tamaño infinito');
      } else {
        print('tamaño: \${fmt(w)}x\${fmt(h)}');
      }
      return;
    }
  }
}
`,
    tests: [
      { name: "ejemplo", input: "400 400 800 800\ncenter\npadding 20\nsizedbox 1000 50\ncaja 10 10\n", expected: "center: w=400..400 h=800..800\npadding: w=0..400 h=0..800\nsizedbox: w=0..360 h=0..760\ncaja: w=360..360 h=50..50\ntamaño: 360x50\n" },
      { name: "ConstrainedBox con pantalla holgada", input: "0 400 0 800\nlimites 70 150 0 inf\ncaja 1000 50\n", expected: "limites: w=0..400 h=0..800\ncaja: w=70..150 h=0..800\ntamaño: 150x50\n" },
    ],
    hiddenTests: [
      { name: "restricciones tight ignoran el tamaño pedido", input: "390 390 844 844\ncaja 100 100\n", expected: "caja: w=390..390 h=844..844\ntamaño: 390x844\n" },
      { name: "alto infinito y SizedBox de un solo eje", input: "0 300 0 inf\nsizedbox 200 -\ncaja 50 120\n", expected: "sizedbox: w=0..300 h=0..inf\ncaja: w=200..200 h=0..inf\ntamaño: 200x120\n" },
      { name: "tamaño infinito es un error", input: "0 300 0 inf\ncaja 100 inf\n", expected: "caja: w=0..300 h=0..inf\nerror: tamaño infinito\n" },
      { name: "padding más grande que el espacio", input: "100 100 100 100\npadding 80\ncenter\ncaja 5 5\n", expected: "padding: w=100..100 h=100..100\ncenter: w=0..0 h=0..0\ncaja: w=0..0 h=0..0\ntamaño: 0x0\n" },
      { name: "infinito acotado por el padre", input: "0 inf 0 600\nlimites 0 500 100 inf\npadding 10\nsizedbox inf inf\ncaja 1 1\n", expected: "limites: w=0..inf h=0..600\npadding: w=0..500 h=100..600\nsizedbox: w=0..480 h=80..580\ncaja: w=480..480 h=580..580\ntamaño: 480x580\n" },
    ],
  },
  {
    id: "flutter-bloc-carrito",
    skillId: "flutter",
    kind: "io",
    language: "dart",
    title: "Un Bloc de carrito que no emite estados repetidos",
    difficulty: 2,
    minutes: 25,
    prompt: [
      { type: "p", text: "Implementa la lógica de un `CarritoBloc`. Recibes una secuencia de eventos; cada uno produce un estado nuevo, pero, igual que en flutter_bloc, **solo se emite si el estado es distinto del actual**. Por cada emisión imprime un resumen, y al final el número de emisiones." },
      { type: "h2", text: "Estado y eventos" },
      { type: "list", items: [
        "El estado son los productos (id, precio en centavos, cantidad) y un cupón de descuento en porcentaje (inicialmente 0).",
        "`add id precio cantidad`: si el producto no existe se agrega; si existe, suma la cantidad y conserva el precio original.",
        "`remove id`: elimina el producto (si no existe, nada cambia).",
        "`dec id`: resta una unidad; si llega a 0 el producto se elimina (si no existe, nada cambia).",
        "`coupon P`: fija el cupón en `P` por ciento.",
        "`clear`: vacía el carrito y quita el cupón.",
      ] },
      { type: "h2", text: "Salida" },
      { type: "p", text: "Por cada emisión: `estado N: unidades=U total=T`, donde `N` cuenta las emisiones desde 1, `U` es la suma de cantidades y `T` es el total con descuento en formato `pesos.centavos` con dos decimales. El descuento se calcula con enteros: `total = bruto - bruto * P ~/ 100` (redondeo hacia abajo del descuento). Al final, `emisiones: N`." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
6
add manzana 250 2
add pan 1000 1
coupon 10
coupon 10
dec manzana
remove leche
Salida:
estado 1: unidades=2 total=5.00
estado 2: unidades=3 total=15.00
estado 3: unidades=3 total=13.50
estado 4: unidades=2 total=11.25
emisiones: 4` },
      { type: "callout", tone: "warning", text: "Maneja el dinero en centavos enteros, nunca en `double`: `0.1 + 0.2` no es `0.3` en coma flotante, y en un carrito esos errores terminan en cobros incorrectos." },
    ],
    hints: ["Para saber si el estado cambió, compara una representación del estado antes y después del evento (o compara mapa y cupón por valor).", "`(centavos % 100).toString().padLeft(2, '0')` da siempre dos dígitos."],
    starterCode: `import 'dart:io';

void main() {
  final m = int.parse(stdin.readLineSync()!.trim());
  var emisiones = 0;
  for (var i = 0; i < m; i++) {
    final evento = (stdin.readLineSync() ?? '').split(' ');
    // tu código aquí: aplica el evento y emite solo si el estado cambió
  }
  print('emisiones: $emisiones');
}
`,
    solution: `import 'dart:io';

String formato(int centavos) =>
    '\${centavos ~/ 100}.\${(centavos % 100).toString().padLeft(2, '0')}';

String firma(Map<String, (int, int)> items, int cupon) =>
    '\${items.entries.map((e) => '\${e.key}:\${e.value.$1}:\${e.value.$2}').join(',')}|$cupon';

void main() {
  final m = int.parse(stdin.readLineSync()!.trim());
  final items = <String, (int, int)>{}; // id -> (precio en centavos, cantidad)
  var cupon = 0;
  var emisiones = 0;
  for (var i = 0; i < m; i++) {
    final p = (stdin.readLineSync() ?? '').split(' ').where((s) => s.isNotEmpty).toList();
    if (p.isEmpty) continue;
    final antes = firma(items, cupon);
    final op = p[0];
    if (op == 'add') {
      final actual = items[p[1]];
      final cantidad = int.parse(p[3]);
      items[p[1]] = actual == null ? (int.parse(p[2]), cantidad) : (actual.$1, actual.$2 + cantidad);
    } else if (op == 'remove') {
      items.remove(p[1]);
    } else if (op == 'dec') {
      final actual = items[p[1]];
      if (actual != null) {
        if (actual.$2 <= 1) {
          items.remove(p[1]);
        } else {
          items[p[1]] = (actual.$1, actual.$2 - 1);
        }
      }
    } else if (op == 'clear') {
      items.clear();
      cupon = 0;
    } else if (op == 'coupon') {
      cupon = int.parse(p[1]);
    }
    if (firma(items, cupon) != antes) {
      emisiones++;
      var bruto = 0;
      var unidades = 0;
      for (final (precio, cantidad) in items.values) {
        bruto += precio * cantidad;
        unidades += cantidad;
      }
      final total = bruto - bruto * cupon ~/ 100;
      print('estado $emisiones: unidades=$unidades total=\${formato(total)}');
    }
  }
  print('emisiones: $emisiones');
}
`,
    tests: [
      { name: "ejemplo", input: "6\nadd manzana 250 2\nadd pan 1000 1\ncoupon 10\ncoupon 10\ndec manzana\nremove leche\n", expected: "estado 1: unidades=2 total=5.00\nestado 2: unidades=3 total=15.00\nestado 3: unidades=3 total=13.50\nestado 4: unidades=2 total=11.25\nemisiones: 4\n" },
      { name: "clear y eventos sin efecto", input: "5\nclear\nadd cafe 1990 1\nclear\nclear\ndec cafe\n", expected: "estado 1: unidades=1 total=19.90\nestado 2: unidades=0 total=0.00\nemisiones: 2\n" },
    ],
    hiddenTests: [
      { name: "sin eventos", input: "0\n", expected: "emisiones: 0\n" },
      { name: "dec hasta eliminar y readd al precio nuevo", input: "5\nadd te 300 2\ndec te\ndec te\ndec te\nadd te 450 1\n", expected: "estado 1: unidades=2 total=6.00\nestado 2: unidades=1 total=3.00\nestado 3: unidades=0 total=0.00\nestado 4: unidades=1 total=4.50\nemisiones: 4\n" },
      { name: "add existente conserva el precio original", input: "2\nadd a 100 1\nadd a 999 2\n", expected: "estado 1: unidades=1 total=1.00\nestado 2: unidades=3 total=3.00\nemisiones: 2\n" },
      { name: "descuento con redondeo y cupón en carrito vacío", input: "4\ncoupon 15\nadd x 999 1\ncoupon 100\ncoupon 0\n", expected: "estado 1: unidades=0 total=0.00\nestado 2: unidades=1 total=8.50\nestado 3: unidades=1 total=0.00\nestado 4: unidades=1 total=9.99\nemisiones: 4\n" },
      { name: "importes grandes", input: "3\nadd tv 129999900 3\nadd cable 1 1\ncoupon 33\n", expected: "estado 1: unidades=3 total=3899997.00\nestado 2: unidades=4 total=3899997.01\nestado 3: unidades=4 total=2612998.00\nemisiones: 3\n" },
    ],
  },
  {
    id: "flutter-debounce-busqueda",
    skillId: "flutter",
    kind: "io",
    language: "dart",
    title: "Debounce de búsqueda en un TextField",
    difficulty: 2,
    minutes: 25,
    prompt: [
      { type: "p", text: "En una pantalla de búsqueda no quieres llamar a la API por cada tecla. Simula un debounce como el de `Timer` en `onChanged`: cada cambio de texto reinicia un temporizador de `D` milisegundos y la búsqueda solo se lanza cuando el temporizador vence." },
      { type: "h2", text: "Reglas" },
      { type: "list", ordered: true, items: [
        "El evento `i` (tiempo `t`) programa una búsqueda para `t + D`. Si el siguiente evento llega en un tiempo **estrictamente menor** que `t + D`, la cancela.",
        "Cuando una búsqueda vence, se usa el texto sin espacios al inicio ni al final. Se descarta si tiene menos de 2 caracteres (cuenta caracteres Unicode: en Dart usa `.runes.length`).",
        "También se descarta si es igual a la última búsqueda lanzada (como `distinct()` en un `Stream`).",
      ] },
      { type: "h2", text: "Entrada y salida" },
      { type: "p", text: "Primera línea `D`; segunda línea `n`; luego `n` líneas `t texto` con tiempos no decrecientes. El texto es todo lo que sigue al primer espacio (puede estar vacío o tener espacios). Imprime cada búsqueda lanzada como `momento: texto`, o `sin búsquedas` si no se lanzó ninguna." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
300
6
0 f
100 fl
200 flu
600 flut
1000 flutter
1200 flutter
Salida:
500: flu
900: flut
1500: flutter` },
      { type: "callout", tone: "tip", text: "En la app real esto se hace con `Timer` y `cancel()`, o con el transformador `debounce` en un Bloc. Recuerda cancelar el `Timer` en `dispose`." },
    ],
    hints: ["Un evento dispara su búsqueda si es el último o si el siguiente llega en `t + D` o después.", "Separa la línea con `indexOf(' ')`: el texto puede contener más espacios."],
    starterCode: `import 'dart:io';

void main() {
  final espera = int.parse(stdin.readLineSync()!.trim());
  final n = int.parse(stdin.readLineSync()!.trim());
  for (var i = 0; i < n; i++) {
    final linea = stdin.readLineSync() ?? '';
    // tu código aquí
  }
  print('sin búsquedas');
}
`,
    solution: `import 'dart:io';

void main() {
  final espera = int.parse(stdin.readLineSync()!.trim());
  final n = int.parse(stdin.readLineSync()!.trim());
  final tiempos = <int>[];
  final textos = <String>[];
  for (var i = 0; i < n; i++) {
    final linea = stdin.readLineSync() ?? '';
    final espacio = linea.indexOf(' ');
    if (espacio < 0) {
      tiempos.add(int.parse(linea.trim()));
      textos.add('');
    } else {
      tiempos.add(int.parse(linea.substring(0, espacio)));
      textos.add(linea.substring(espacio + 1));
    }
  }
  String? ultima;
  var hubo = false;
  for (var i = 0; i < n; i++) {
    final disparo = tiempos[i] + espera;
    // Un evento posterior antes del disparo cancela el timer (como Timer.cancel)
    if (i + 1 < n && tiempos[i + 1] < disparo) continue;
    final consulta = textos[i].trim();
    if (consulta.runes.length < 2 || consulta == ultima) continue;
    ultima = consulta;
    hubo = true;
    print('$disparo: $consulta');
  }
  if (!hubo) print('sin búsquedas');
}
`,
    tests: [
      { name: "ejemplo", input: "300\n6\n0 f\n100 fl\n200 flu\n600 flut\n1000 flutter\n1200 flutter\n", expected: "500: flu\n900: flut\n1500: flutter\n" },
      { name: "texto corto y búsqueda repetida", input: "200\n4\n0 a\n500 ab\n800 abc\n900 ab\n", expected: "700: ab\n" },
    ],
    hiddenTests: [
      { name: "sin eventos", input: "500\n0\n", expected: "sin búsquedas\n" },
      { name: "evento justo al vencer no cancela", input: "100\n2\n0 hola\n100 holas\n", expected: "100: hola\n200: holas\n" },
      { name: "unicode y espacios", input: "250\n4\n0 ñu\n400   café con leche  \n1000 é\n1500 👍\n", expected: "250: ñu\n650: café con leche\n" },
      { name: "texto vacío y solo espacios", input: "100\n3\n0\n300    \n600 go\n", expected: "700: go\n" },
      { name: "mismo instante y tiempos grandes", input: "1000\n3\n5 abc\n5 abd\n2000000000 xyz\n", expected: "1005: abd\n2000001000: xyz\n" },
    ],
  },
  {
    id: "flutter-diff-de-lista-con-keys",
    skillId: "flutter",
    kind: "io",
    language: "dart",
    title: "Reconciliar una lista con keys: cuánto se mueve",
    difficulty: 3,
    minutes: 35,
    prompt: [
      { type: "p", text: "Cuando una lista de widgets con `ValueKey` cambia, Flutter reutiliza los Elements cuyas keys siguen presentes, crea los nuevos y desmonta los que desaparecen. Calcula ese resultado y, además, el **mínimo número de elementos que hay que mover** para pasar del orden viejo al nuevo." },
      { type: "h2", text: "Entrada" },
      { type: "p", text: "Dos líneas: las keys de la lista vieja y las de la lista nueva, separadas por espacios. Cualquiera puede estar vacía. Dentro de cada lista las keys son únicas (en Flutter, keys duplicadas entre hermanos lanzan una excepción)." },
      { type: "h2", text: "Salida (cuatro líneas)" },
      { type: "list", items: [
        "`eliminados: ...` keys viejas que no están en la nueva, en el orden viejo (o `-`).",
        "`insertados: ...` keys nuevas que no estaban, en el orden nuevo (o `-`).",
        "`reutilizados: N` keys presentes en ambas.",
        "`movidos: M` mínimo de elementos reutilizados que cambian de posición relativa: `N` menos la longitud de la subsecuencia creciente más larga de sus posiciones viejas tomadas en el orden nuevo.",
      ] },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
a b c d e
b a c f e
Salida:
eliminados: d
insertados: f
reutilizados: 4
movidos: 1` },
      { type: "p", text: "Las posiciones viejas de `b a c e` son `1 0 2 4`; la subsecuencia creciente más larga mide 3 (`0 2 4` o `1 2 4`), así que basta mover un elemento." },
      { type: "callout", tone: "warning", text: "Las listas pueden tener miles de elementos: un algoritmo cuadrático puede ser lento. Usa la versión O(n log n) de la subsecuencia creciente con búsqueda binaria." },
    ],
    hints: ["Guarda en un `Map<String, int>` la posición vieja de cada key.", "Para la subsecuencia creciente, mantén una lista `colas` donde `colas[k]` es el menor final posible de una subsecuencia de largo `k + 1`."],
    starterCode: `import 'dart:io';

void main() {
  final viejas = (stdin.readLineSync() ?? '').split(' ').where((s) => s.isNotEmpty).toList();
  final nuevas = (stdin.readLineSync() ?? '').split(' ').where((s) => s.isNotEmpty).toList();
  // tu código aquí
  print('eliminados: -');
  print('insertados: -');
  print('reutilizados: 0');
  print('movidos: 0');
}
`,
    solution: `import 'dart:io';

List<String> claves(String? linea) =>
    (linea ?? '').split(' ').where((s) => s.isNotEmpty).toList();

void main() {
  final viejas = claves(stdin.readLineSync());
  final nuevas = claves(stdin.readLineSync());
  final posicion = <String, int>{};
  for (var i = 0; i < viejas.length; i++) {
    posicion[viejas[i]] = i;
  }
  final enNuevas = nuevas.toSet();
  final eliminados = viejas.where((k) => !enNuevas.contains(k)).toList();
  final insertados = nuevas.where((k) => !posicion.containsKey(k)).toList();
  // Posiciones antiguas de las claves conservadas, en el orden nuevo
  final secuencia = [for (final k in nuevas) if (posicion.containsKey(k)) posicion[k]!];

  // Subsecuencia creciente más larga en O(n log n): esos elementos no se mueven
  final colas = <int>[];
  for (final x in secuencia) {
    var lo = 0;
    var hi = colas.length;
    while (lo < hi) {
      final medio = (lo + hi) ~/ 2;
      if (colas[medio] < x) {
        lo = medio + 1;
      } else {
        hi = medio;
      }
    }
    if (lo == colas.length) {
      colas.add(x);
    } else {
      colas[lo] = x;
    }
  }
  print('eliminados: \${eliminados.isEmpty ? '-' : eliminados.join(' ')}');
  print('insertados: \${insertados.isEmpty ? '-' : insertados.join(' ')}');
  print('reutilizados: \${secuencia.length}');
  print('movidos: \${secuencia.length - colas.length}');
}
`,
    tests: [
      { name: "ejemplo", input: "a b c d e\nb a c f e\n", expected: "eliminados: d\ninsertados: f\nreutilizados: 4\nmovidos: 1\n" },
      { name: "sin cambios de orden", input: "a b c\na x b c\n", expected: "eliminados: -\ninsertados: x\nreutilizados: 3\nmovidos: 0\n" },
    ],
    hiddenTests: [
      { name: "ambas vacías", input: "\n\n", expected: "eliminados: -\ninsertados: -\nreutilizados: 0\nmovidos: 0\n" },
      { name: "lista invertida", input: "a b c d e\ne d c b a\n", expected: "eliminados: -\ninsertados: -\nreutilizados: 5\nmovidos: 4\n" },
      { name: "reemplazo total", input: "a b\nc d\n", expected: "eliminados: a b\ninsertados: c d\nreutilizados: 0\nmovidos: 0\n" },
      { name: "mover el último al frente", input: "a b c d\nd a b c\n", expected: "eliminados: -\ninsertados: -\nreutilizados: 4\nmovidos: 1\n" },
      { name: "dos mil elementos rotados", input: "k1 k2 k3 k4 k5 k6 k7 k8 k9 k10 k11 k12 k13 k14 k15 k16 k17 k18 k19 k20 k21 k22 k23 k24 k25 k26 k27 k28 k29 k30 k31 k32 k33 k34 k35 k36 k37 k38 k39 k40 k41 k42 k43 k44 k45 k46 k47 k48 k49 k50 k51 k52 k53 k54 k55 k56 k57 k58 k59 k60 k61 k62 k63 k64 k65 k66 k67 k68 k69 k70 k71 k72 k73 k74 k75 k76 k77 k78 k79 k80 k81 k82 k83 k84 k85 k86 k87 k88 k89 k90 k91 k92 k93 k94 k95 k96 k97 k98 k99 k100 k101 k102 k103 k104 k105 k106 k107 k108 k109 k110 k111 k112 k113 k114 k115 k116 k117 k118 k119 k120 k121 k122 k123 k124 k125 k126 k127 k128 k129 k130 k131 k132 k133 k134 k135 k136 k137 k138 k139 k140 k141 k142 k143 k144 k145 k146 k147 k148 k149 k150 k151 k152 k153 k154 k155 k156 k157 k158 k159 k160 k161 k162 k163 k164 k165 k166 k167 k168 k169 k170 k171 k172 k173 k174 k175 k176 k177 k178 k179 k180 k181 k182 k183 k184 k185 k186 k187 k188 k189 k190 k191 k192 k193 k194 k195 k196 k197 k198 k199 k200 k201 k202 k203 k204 k205 k206 k207 k208 k209 k210 k211 k212 k213 k214 k215 k216 k217 k218 k219 k220 k221 k222 k223 k224 k225 k226 k227 k228 k229 k230 k231 k232 k233 k234 k235 k236 k237 k238 k239 k240 k241 k242 k243 k244 k245 k246 k247 k248 k249 k250 k251 k252 k253 k254 k255 k256 k257 k258 k259 k260 k261 k262 k263 k264 k265 k266 k267 k268 k269 k270 k271 k272 k273 k274 k275 k276 k277 k278 k279 k280 k281 k282 k283 k284 k285 k286 k287 k288 k289 k290 k291 k292 k293 k294 k295 k296 k297 k298 k299 k300 k301 k302 k303 k304 k305 k306 k307 k308 k309 k310 k311 k312 k313 k314 k315 k316 k317 k318 k319 k320 k321 k322 k323 k324 k325 k326 k327 k328 k329 k330 k331 k332 k333 k334 k335 k336 k337 k338 k339 k340 k341 k342 k343 k344 k345 k346 k347 k348 k349 k350 k351 k352 k353 k354 k355 k356 k357 k358 k359 k360 k361 k362 k363 k364 k365 k366 k367 k368 k369 k370 k371 k372 k373 k374 k375 k376 k377 k378 k379 k380 k381 k382 k383 k384 k385 k386 k387 k388 k389 k390 k391 k392 k393 k394 k395 k396 k397 k398 k399 k400 k401 k402 k403 k404 k405 k406 k407 k408 k409 k410 k411 k412 k413 k414 k415 k416 k417 k418 k419 k420 k421 k422 k423 k424 k425 k426 k427 k428 k429 k430 k431 k432 k433 k434 k435 k436 k437 k438 k439 k440 k441 k442 k443 k444 k445 k446 k447 k448 k449 k450 k451 k452 k453 k454 k455 k456 k457 k458 k459 k460 k461 k462 k463 k464 k465 k466 k467 k468 k469 k470 k471 k472 k473 k474 k475 k476 k477 k478 k479 k480 k481 k482 k483 k484 k485 k486 k487 k488 k489 k490 k491 k492 k493 k494 k495 k496 k497 k498 k499 k500 k501 k502 k503 k504 k505 k506 k507 k508 k509 k510 k511 k512 k513 k514 k515 k516 k517 k518 k519 k520 k521 k522 k523 k524 k525 k526 k527 k528 k529 k530 k531 k532 k533 k534 k535 k536 k537 k538 k539 k540 k541 k542 k543 k544 k545 k546 k547 k548 k549 k550 k551 k552 k553 k554 k555 k556 k557 k558 k559 k560 k561 k562 k563 k564 k565 k566 k567 k568 k569 k570 k571 k572 k573 k574 k575 k576 k577 k578 k579 k580 k581 k582 k583 k584 k585 k586 k587 k588 k589 k590 k591 k592 k593 k594 k595 k596 k597 k598 k599 k600 k601 k602 k603 k604 k605 k606 k607 k608 k609 k610 k611 k612 k613 k614 k615 k616 k617 k618 k619 k620 k621 k622 k623 k624 k625 k626 k627 k628 k629 k630 k631 k632 k633 k634 k635 k636 k637 k638 k639 k640 k641 k642 k643 k644 k645 k646 k647 k648 k649 k650 k651 k652 k653 k654 k655 k656 k657 k658 k659 k660 k661 k662 k663 k664 k665 k666 k667 k668 k669 k670 k671 k672 k673 k674 k675 k676 k677 k678 k679 k680 k681 k682 k683 k684 k685 k686 k687 k688 k689 k690 k691 k692 k693 k694 k695 k696 k697 k698 k699 k700 k701 k702 k703 k704 k705 k706 k707 k708 k709 k710 k711 k712 k713 k714 k715 k716 k717 k718 k719 k720 k721 k722 k723 k724 k725 k726 k727 k728 k729 k730 k731 k732 k733 k734 k735 k736 k737 k738 k739 k740 k741 k742 k743 k744 k745 k746 k747 k748 k749 k750 k751 k752 k753 k754 k755 k756 k757 k758 k759 k760 k761 k762 k763 k764 k765 k766 k767 k768 k769 k770 k771 k772 k773 k774 k775 k776 k777 k778 k779 k780 k781 k782 k783 k784 k785 k786 k787 k788 k789 k790 k791 k792 k793 k794 k795 k796 k797 k798 k799 k800 k801 k802 k803 k804 k805 k806 k807 k808 k809 k810 k811 k812 k813 k814 k815 k816 k817 k818 k819 k820 k821 k822 k823 k824 k825 k826 k827 k828 k829 k830 k831 k832 k833 k834 k835 k836 k837 k838 k839 k840 k841 k842 k843 k844 k845 k846 k847 k848 k849 k850 k851 k852 k853 k854 k855 k856 k857 k858 k859 k860 k861 k862 k863 k864 k865 k866 k867 k868 k869 k870 k871 k872 k873 k874 k875 k876 k877 k878 k879 k880 k881 k882 k883 k884 k885 k886 k887 k888 k889 k890 k891 k892 k893 k894 k895 k896 k897 k898 k899 k900 k901 k902 k903 k904 k905 k906 k907 k908 k909 k910 k911 k912 k913 k914 k915 k916 k917 k918 k919 k920 k921 k922 k923 k924 k925 k926 k927 k928 k929 k930 k931 k932 k933 k934 k935 k936 k937 k938 k939 k940 k941 k942 k943 k944 k945 k946 k947 k948 k949 k950 k951 k952 k953 k954 k955 k956 k957 k958 k959 k960 k961 k962 k963 k964 k965 k966 k967 k968 k969 k970 k971 k972 k973 k974 k975 k976 k977 k978 k979 k980 k981 k982 k983 k984 k985 k986 k987 k988 k989 k990 k991 k992 k993 k994 k995 k996 k997 k998 k999 k1000 k1001 k1002 k1003 k1004 k1005 k1006 k1007 k1008 k1009 k1010 k1011 k1012 k1013 k1014 k1015 k1016 k1017 k1018 k1019 k1020 k1021 k1022 k1023 k1024 k1025 k1026 k1027 k1028 k1029 k1030 k1031 k1032 k1033 k1034 k1035 k1036 k1037 k1038 k1039 k1040 k1041 k1042 k1043 k1044 k1045 k1046 k1047 k1048 k1049 k1050 k1051 k1052 k1053 k1054 k1055 k1056 k1057 k1058 k1059 k1060 k1061 k1062 k1063 k1064 k1065 k1066 k1067 k1068 k1069 k1070 k1071 k1072 k1073 k1074 k1075 k1076 k1077 k1078 k1079 k1080 k1081 k1082 k1083 k1084 k1085 k1086 k1087 k1088 k1089 k1090 k1091 k1092 k1093 k1094 k1095 k1096 k1097 k1098 k1099 k1100 k1101 k1102 k1103 k1104 k1105 k1106 k1107 k1108 k1109 k1110 k1111 k1112 k1113 k1114 k1115 k1116 k1117 k1118 k1119 k1120 k1121 k1122 k1123 k1124 k1125 k1126 k1127 k1128 k1129 k1130 k1131 k1132 k1133 k1134 k1135 k1136 k1137 k1138 k1139 k1140 k1141 k1142 k1143 k1144 k1145 k1146 k1147 k1148 k1149 k1150 k1151 k1152 k1153 k1154 k1155 k1156 k1157 k1158 k1159 k1160 k1161 k1162 k1163 k1164 k1165 k1166 k1167 k1168 k1169 k1170 k1171 k1172 k1173 k1174 k1175 k1176 k1177 k1178 k1179 k1180 k1181 k1182 k1183 k1184 k1185 k1186 k1187 k1188 k1189 k1190 k1191 k1192 k1193 k1194 k1195 k1196 k1197 k1198 k1199 k1200 k1201 k1202 k1203 k1204 k1205 k1206 k1207 k1208 k1209 k1210 k1211 k1212 k1213 k1214 k1215 k1216 k1217 k1218 k1219 k1220 k1221 k1222 k1223 k1224 k1225 k1226 k1227 k1228 k1229 k1230 k1231 k1232 k1233 k1234 k1235 k1236 k1237 k1238 k1239 k1240 k1241 k1242 k1243 k1244 k1245 k1246 k1247 k1248 k1249 k1250 k1251 k1252 k1253 k1254 k1255 k1256 k1257 k1258 k1259 k1260 k1261 k1262 k1263 k1264 k1265 k1266 k1267 k1268 k1269 k1270 k1271 k1272 k1273 k1274 k1275 k1276 k1277 k1278 k1279 k1280 k1281 k1282 k1283 k1284 k1285 k1286 k1287 k1288 k1289 k1290 k1291 k1292 k1293 k1294 k1295 k1296 k1297 k1298 k1299 k1300 k1301 k1302 k1303 k1304 k1305 k1306 k1307 k1308 k1309 k1310 k1311 k1312 k1313 k1314 k1315 k1316 k1317 k1318 k1319 k1320 k1321 k1322 k1323 k1324 k1325 k1326 k1327 k1328 k1329 k1330 k1331 k1332 k1333 k1334 k1335 k1336 k1337 k1338 k1339 k1340 k1341 k1342 k1343 k1344 k1345 k1346 k1347 k1348 k1349 k1350 k1351 k1352 k1353 k1354 k1355 k1356 k1357 k1358 k1359 k1360 k1361 k1362 k1363 k1364 k1365 k1366 k1367 k1368 k1369 k1370 k1371 k1372 k1373 k1374 k1375 k1376 k1377 k1378 k1379 k1380 k1381 k1382 k1383 k1384 k1385 k1386 k1387 k1388 k1389 k1390 k1391 k1392 k1393 k1394 k1395 k1396 k1397 k1398 k1399 k1400 k1401 k1402 k1403 k1404 k1405 k1406 k1407 k1408 k1409 k1410 k1411 k1412 k1413 k1414 k1415 k1416 k1417 k1418 k1419 k1420 k1421 k1422 k1423 k1424 k1425 k1426 k1427 k1428 k1429 k1430 k1431 k1432 k1433 k1434 k1435 k1436 k1437 k1438 k1439 k1440 k1441 k1442 k1443 k1444 k1445 k1446 k1447 k1448 k1449 k1450 k1451 k1452 k1453 k1454 k1455 k1456 k1457 k1458 k1459 k1460 k1461 k1462 k1463 k1464 k1465 k1466 k1467 k1468 k1469 k1470 k1471 k1472 k1473 k1474 k1475 k1476 k1477 k1478 k1479 k1480 k1481 k1482 k1483 k1484 k1485 k1486 k1487 k1488 k1489 k1490 k1491 k1492 k1493 k1494 k1495 k1496 k1497 k1498 k1499 k1500 k1501 k1502 k1503 k1504 k1505 k1506 k1507 k1508 k1509 k1510 k1511 k1512 k1513 k1514 k1515 k1516 k1517 k1518 k1519 k1520 k1521 k1522 k1523 k1524 k1525 k1526 k1527 k1528 k1529 k1530 k1531 k1532 k1533 k1534 k1535 k1536 k1537 k1538 k1539 k1540 k1541 k1542 k1543 k1544 k1545 k1546 k1547 k1548 k1549 k1550 k1551 k1552 k1553 k1554 k1555 k1556 k1557 k1558 k1559 k1560 k1561 k1562 k1563 k1564 k1565 k1566 k1567 k1568 k1569 k1570 k1571 k1572 k1573 k1574 k1575 k1576 k1577 k1578 k1579 k1580 k1581 k1582 k1583 k1584 k1585 k1586 k1587 k1588 k1589 k1590 k1591 k1592 k1593 k1594 k1595 k1596 k1597 k1598 k1599 k1600 k1601 k1602 k1603 k1604 k1605 k1606 k1607 k1608 k1609 k1610 k1611 k1612 k1613 k1614 k1615 k1616 k1617 k1618 k1619 k1620 k1621 k1622 k1623 k1624 k1625 k1626 k1627 k1628 k1629 k1630 k1631 k1632 k1633 k1634 k1635 k1636 k1637 k1638 k1639 k1640 k1641 k1642 k1643 k1644 k1645 k1646 k1647 k1648 k1649 k1650 k1651 k1652 k1653 k1654 k1655 k1656 k1657 k1658 k1659 k1660 k1661 k1662 k1663 k1664 k1665 k1666 k1667 k1668 k1669 k1670 k1671 k1672 k1673 k1674 k1675 k1676 k1677 k1678 k1679 k1680 k1681 k1682 k1683 k1684 k1685 k1686 k1687 k1688 k1689 k1690 k1691 k1692 k1693 k1694 k1695 k1696 k1697 k1698 k1699 k1700 k1701 k1702 k1703 k1704 k1705 k1706 k1707 k1708 k1709 k1710 k1711 k1712 k1713 k1714 k1715 k1716 k1717 k1718 k1719 k1720 k1721 k1722 k1723 k1724 k1725 k1726 k1727 k1728 k1729 k1730 k1731 k1732 k1733 k1734 k1735 k1736 k1737 k1738 k1739 k1740 k1741 k1742 k1743 k1744 k1745 k1746 k1747 k1748 k1749 k1750 k1751 k1752 k1753 k1754 k1755 k1756 k1757 k1758 k1759 k1760 k1761 k1762 k1763 k1764 k1765 k1766 k1767 k1768 k1769 k1770 k1771 k1772 k1773 k1774 k1775 k1776 k1777 k1778 k1779 k1780 k1781 k1782 k1783 k1784 k1785 k1786 k1787 k1788 k1789 k1790 k1791 k1792 k1793 k1794 k1795 k1796 k1797 k1798 k1799 k1800 k1801 k1802 k1803 k1804 k1805 k1806 k1807 k1808 k1809 k1810 k1811 k1812 k1813 k1814 k1815 k1816 k1817 k1818 k1819 k1820 k1821 k1822 k1823 k1824 k1825 k1826 k1827 k1828 k1829 k1830 k1831 k1832 k1833 k1834 k1835 k1836 k1837 k1838 k1839 k1840 k1841 k1842 k1843 k1844 k1845 k1846 k1847 k1848 k1849 k1850 k1851 k1852 k1853 k1854 k1855 k1856 k1857 k1858 k1859 k1860 k1861 k1862 k1863 k1864 k1865 k1866 k1867 k1868 k1869 k1870 k1871 k1872 k1873 k1874 k1875 k1876 k1877 k1878 k1879 k1880 k1881 k1882 k1883 k1884 k1885 k1886 k1887 k1888 k1889 k1890 k1891 k1892 k1893 k1894 k1895 k1896 k1897 k1898 k1899 k1900 k1901 k1902 k1903 k1904 k1905 k1906 k1907 k1908 k1909 k1910 k1911 k1912 k1913 k1914 k1915 k1916 k1917 k1918 k1919 k1920 k1921 k1922 k1923 k1924 k1925 k1926 k1927 k1928 k1929 k1930 k1931 k1932 k1933 k1934 k1935 k1936 k1937 k1938 k1939 k1940 k1941 k1942 k1943 k1944 k1945 k1946 k1947 k1948 k1949 k1950 k1951 k1952 k1953 k1954 k1955 k1956 k1957 k1958 k1959 k1960 k1961 k1962 k1963 k1964 k1965 k1966 k1967 k1968 k1969 k1970 k1971 k1972 k1973 k1974 k1975 k1976 k1977 k1978 k1979 k1980 k1981 k1982 k1983 k1984 k1985 k1986 k1987 k1988 k1989 k1990 k1991 k1992 k1993 k1994 k1995 k1996 k1997 k1998 k1999 k2000\nk2 k3 k4 k5 k6 k7 k8 k9 k10 k11 k12 k13 k14 k15 k16 k17 k18 k19 k20 k21 k22 k23 k24 k25 k26 k27 k28 k29 k30 k31 k32 k33 k34 k35 k36 k37 k38 k39 k40 k41 k42 k43 k44 k45 k46 k47 k48 k49 k50 k51 k52 k53 k54 k55 k56 k57 k58 k59 k60 k61 k62 k63 k64 k65 k66 k67 k68 k69 k70 k71 k72 k73 k74 k75 k76 k77 k78 k79 k80 k81 k82 k83 k84 k85 k86 k87 k88 k89 k90 k91 k92 k93 k94 k95 k96 k97 k98 k99 k100 k101 k102 k103 k104 k105 k106 k107 k108 k109 k110 k111 k112 k113 k114 k115 k116 k117 k118 k119 k120 k121 k122 k123 k124 k125 k126 k127 k128 k129 k130 k131 k132 k133 k134 k135 k136 k137 k138 k139 k140 k141 k142 k143 k144 k145 k146 k147 k148 k149 k150 k151 k152 k153 k154 k155 k156 k157 k158 k159 k160 k161 k162 k163 k164 k165 k166 k167 k168 k169 k170 k171 k172 k173 k174 k175 k176 k177 k178 k179 k180 k181 k182 k183 k184 k185 k186 k187 k188 k189 k190 k191 k192 k193 k194 k195 k196 k197 k198 k199 k200 k201 k202 k203 k204 k205 k206 k207 k208 k209 k210 k211 k212 k213 k214 k215 k216 k217 k218 k219 k220 k221 k222 k223 k224 k225 k226 k227 k228 k229 k230 k231 k232 k233 k234 k235 k236 k237 k238 k239 k240 k241 k242 k243 k244 k245 k246 k247 k248 k249 k250 k251 k252 k253 k254 k255 k256 k257 k258 k259 k260 k261 k262 k263 k264 k265 k266 k267 k268 k269 k270 k271 k272 k273 k274 k275 k276 k277 k278 k279 k280 k281 k282 k283 k284 k285 k286 k287 k288 k289 k290 k291 k292 k293 k294 k295 k296 k297 k298 k299 k300 k301 k302 k303 k304 k305 k306 k307 k308 k309 k310 k311 k312 k313 k314 k315 k316 k317 k318 k319 k320 k321 k322 k323 k324 k325 k326 k327 k328 k329 k330 k331 k332 k333 k334 k335 k336 k337 k338 k339 k340 k341 k342 k343 k344 k345 k346 k347 k348 k349 k350 k351 k352 k353 k354 k355 k356 k357 k358 k359 k360 k361 k362 k363 k364 k365 k366 k367 k368 k369 k370 k371 k372 k373 k374 k375 k376 k377 k378 k379 k380 k381 k382 k383 k384 k385 k386 k387 k388 k389 k390 k391 k392 k393 k394 k395 k396 k397 k398 k399 k400 k401 k402 k403 k404 k405 k406 k407 k408 k409 k410 k411 k412 k413 k414 k415 k416 k417 k418 k419 k420 k421 k422 k423 k424 k425 k426 k427 k428 k429 k430 k431 k432 k433 k434 k435 k436 k437 k438 k439 k440 k441 k442 k443 k444 k445 k446 k447 k448 k449 k450 k451 k452 k453 k454 k455 k456 k457 k458 k459 k460 k461 k462 k463 k464 k465 k466 k467 k468 k469 k470 k471 k472 k473 k474 k475 k476 k477 k478 k479 k480 k481 k482 k483 k484 k485 k486 k487 k488 k489 k490 k491 k492 k493 k494 k495 k496 k497 k498 k499 k500 k501 k502 k503 k504 k505 k506 k507 k508 k509 k510 k511 k512 k513 k514 k515 k516 k517 k518 k519 k520 k521 k522 k523 k524 k525 k526 k527 k528 k529 k530 k531 k532 k533 k534 k535 k536 k537 k538 k539 k540 k541 k542 k543 k544 k545 k546 k547 k548 k549 k550 k551 k552 k553 k554 k555 k556 k557 k558 k559 k560 k561 k562 k563 k564 k565 k566 k567 k568 k569 k570 k571 k572 k573 k574 k575 k576 k577 k578 k579 k580 k581 k582 k583 k584 k585 k586 k587 k588 k589 k590 k591 k592 k593 k594 k595 k596 k597 k598 k599 k600 k601 k602 k603 k604 k605 k606 k607 k608 k609 k610 k611 k612 k613 k614 k615 k616 k617 k618 k619 k620 k621 k622 k623 k624 k625 k626 k627 k628 k629 k630 k631 k632 k633 k634 k635 k636 k637 k638 k639 k640 k641 k642 k643 k644 k645 k646 k647 k648 k649 k650 k651 k652 k653 k654 k655 k656 k657 k658 k659 k660 k661 k662 k663 k664 k665 k666 k667 k668 k669 k670 k671 k672 k673 k674 k675 k676 k677 k678 k679 k680 k681 k682 k683 k684 k685 k686 k687 k688 k689 k690 k691 k692 k693 k694 k695 k696 k697 k698 k699 k700 k701 k702 k703 k704 k705 k706 k707 k708 k709 k710 k711 k712 k713 k714 k715 k716 k717 k718 k719 k720 k721 k722 k723 k724 k725 k726 k727 k728 k729 k730 k731 k732 k733 k734 k735 k736 k737 k738 k739 k740 k741 k742 k743 k744 k745 k746 k747 k748 k749 k750 k751 k752 k753 k754 k755 k756 k757 k758 k759 k760 k761 k762 k763 k764 k765 k766 k767 k768 k769 k770 k771 k772 k773 k774 k775 k776 k777 k778 k779 k780 k781 k782 k783 k784 k785 k786 k787 k788 k789 k790 k791 k792 k793 k794 k795 k796 k797 k798 k799 k800 k801 k802 k803 k804 k805 k806 k807 k808 k809 k810 k811 k812 k813 k814 k815 k816 k817 k818 k819 k820 k821 k822 k823 k824 k825 k826 k827 k828 k829 k830 k831 k832 k833 k834 k835 k836 k837 k838 k839 k840 k841 k842 k843 k844 k845 k846 k847 k848 k849 k850 k851 k852 k853 k854 k855 k856 k857 k858 k859 k860 k861 k862 k863 k864 k865 k866 k867 k868 k869 k870 k871 k872 k873 k874 k875 k876 k877 k878 k879 k880 k881 k882 k883 k884 k885 k886 k887 k888 k889 k890 k891 k892 k893 k894 k895 k896 k897 k898 k899 k900 k901 k902 k903 k904 k905 k906 k907 k908 k909 k910 k911 k912 k913 k914 k915 k916 k917 k918 k919 k920 k921 k922 k923 k924 k925 k926 k927 k928 k929 k930 k931 k932 k933 k934 k935 k936 k937 k938 k939 k940 k941 k942 k943 k944 k945 k946 k947 k948 k949 k950 k951 k952 k953 k954 k955 k956 k957 k958 k959 k960 k961 k962 k963 k964 k965 k966 k967 k968 k969 k970 k971 k972 k973 k974 k975 k976 k977 k978 k979 k980 k981 k982 k983 k984 k985 k986 k987 k988 k989 k990 k991 k992 k993 k994 k995 k996 k997 k998 k999 k1000 k1001 k1002 k1003 k1004 k1005 k1006 k1007 k1008 k1009 k1010 k1011 k1012 k1013 k1014 k1015 k1016 k1017 k1018 k1019 k1020 k1021 k1022 k1023 k1024 k1025 k1026 k1027 k1028 k1029 k1030 k1031 k1032 k1033 k1034 k1035 k1036 k1037 k1038 k1039 k1040 k1041 k1042 k1043 k1044 k1045 k1046 k1047 k1048 k1049 k1050 k1051 k1052 k1053 k1054 k1055 k1056 k1057 k1058 k1059 k1060 k1061 k1062 k1063 k1064 k1065 k1066 k1067 k1068 k1069 k1070 k1071 k1072 k1073 k1074 k1075 k1076 k1077 k1078 k1079 k1080 k1081 k1082 k1083 k1084 k1085 k1086 k1087 k1088 k1089 k1090 k1091 k1092 k1093 k1094 k1095 k1096 k1097 k1098 k1099 k1100 k1101 k1102 k1103 k1104 k1105 k1106 k1107 k1108 k1109 k1110 k1111 k1112 k1113 k1114 k1115 k1116 k1117 k1118 k1119 k1120 k1121 k1122 k1123 k1124 k1125 k1126 k1127 k1128 k1129 k1130 k1131 k1132 k1133 k1134 k1135 k1136 k1137 k1138 k1139 k1140 k1141 k1142 k1143 k1144 k1145 k1146 k1147 k1148 k1149 k1150 k1151 k1152 k1153 k1154 k1155 k1156 k1157 k1158 k1159 k1160 k1161 k1162 k1163 k1164 k1165 k1166 k1167 k1168 k1169 k1170 k1171 k1172 k1173 k1174 k1175 k1176 k1177 k1178 k1179 k1180 k1181 k1182 k1183 k1184 k1185 k1186 k1187 k1188 k1189 k1190 k1191 k1192 k1193 k1194 k1195 k1196 k1197 k1198 k1199 k1200 k1201 k1202 k1203 k1204 k1205 k1206 k1207 k1208 k1209 k1210 k1211 k1212 k1213 k1214 k1215 k1216 k1217 k1218 k1219 k1220 k1221 k1222 k1223 k1224 k1225 k1226 k1227 k1228 k1229 k1230 k1231 k1232 k1233 k1234 k1235 k1236 k1237 k1238 k1239 k1240 k1241 k1242 k1243 k1244 k1245 k1246 k1247 k1248 k1249 k1250 k1251 k1252 k1253 k1254 k1255 k1256 k1257 k1258 k1259 k1260 k1261 k1262 k1263 k1264 k1265 k1266 k1267 k1268 k1269 k1270 k1271 k1272 k1273 k1274 k1275 k1276 k1277 k1278 k1279 k1280 k1281 k1282 k1283 k1284 k1285 k1286 k1287 k1288 k1289 k1290 k1291 k1292 k1293 k1294 k1295 k1296 k1297 k1298 k1299 k1300 k1301 k1302 k1303 k1304 k1305 k1306 k1307 k1308 k1309 k1310 k1311 k1312 k1313 k1314 k1315 k1316 k1317 k1318 k1319 k1320 k1321 k1322 k1323 k1324 k1325 k1326 k1327 k1328 k1329 k1330 k1331 k1332 k1333 k1334 k1335 k1336 k1337 k1338 k1339 k1340 k1341 k1342 k1343 k1344 k1345 k1346 k1347 k1348 k1349 k1350 k1351 k1352 k1353 k1354 k1355 k1356 k1357 k1358 k1359 k1360 k1361 k1362 k1363 k1364 k1365 k1366 k1367 k1368 k1369 k1370 k1371 k1372 k1373 k1374 k1375 k1376 k1377 k1378 k1379 k1380 k1381 k1382 k1383 k1384 k1385 k1386 k1387 k1388 k1389 k1390 k1391 k1392 k1393 k1394 k1395 k1396 k1397 k1398 k1399 k1400 k1401 k1402 k1403 k1404 k1405 k1406 k1407 k1408 k1409 k1410 k1411 k1412 k1413 k1414 k1415 k1416 k1417 k1418 k1419 k1420 k1421 k1422 k1423 k1424 k1425 k1426 k1427 k1428 k1429 k1430 k1431 k1432 k1433 k1434 k1435 k1436 k1437 k1438 k1439 k1440 k1441 k1442 k1443 k1444 k1445 k1446 k1447 k1448 k1449 k1450 k1451 k1452 k1453 k1454 k1455 k1456 k1457 k1458 k1459 k1460 k1461 k1462 k1463 k1464 k1465 k1466 k1467 k1468 k1469 k1470 k1471 k1472 k1473 k1474 k1475 k1476 k1477 k1478 k1479 k1480 k1481 k1482 k1483 k1484 k1485 k1486 k1487 k1488 k1489 k1490 k1491 k1492 k1493 k1494 k1495 k1496 k1497 k1498 k1499 k1500 k1501 k1502 k1503 k1504 k1505 k1506 k1507 k1508 k1509 k1510 k1511 k1512 k1513 k1514 k1515 k1516 k1517 k1518 k1519 k1520 k1521 k1522 k1523 k1524 k1525 k1526 k1527 k1528 k1529 k1530 k1531 k1532 k1533 k1534 k1535 k1536 k1537 k1538 k1539 k1540 k1541 k1542 k1543 k1544 k1545 k1546 k1547 k1548 k1549 k1550 k1551 k1552 k1553 k1554 k1555 k1556 k1557 k1558 k1559 k1560 k1561 k1562 k1563 k1564 k1565 k1566 k1567 k1568 k1569 k1570 k1571 k1572 k1573 k1574 k1575 k1576 k1577 k1578 k1579 k1580 k1581 k1582 k1583 k1584 k1585 k1586 k1587 k1588 k1589 k1590 k1591 k1592 k1593 k1594 k1595 k1596 k1597 k1598 k1599 k1600 k1601 k1602 k1603 k1604 k1605 k1606 k1607 k1608 k1609 k1610 k1611 k1612 k1613 k1614 k1615 k1616 k1617 k1618 k1619 k1620 k1621 k1622 k1623 k1624 k1625 k1626 k1627 k1628 k1629 k1630 k1631 k1632 k1633 k1634 k1635 k1636 k1637 k1638 k1639 k1640 k1641 k1642 k1643 k1644 k1645 k1646 k1647 k1648 k1649 k1650 k1651 k1652 k1653 k1654 k1655 k1656 k1657 k1658 k1659 k1660 k1661 k1662 k1663 k1664 k1665 k1666 k1667 k1668 k1669 k1670 k1671 k1672 k1673 k1674 k1675 k1676 k1677 k1678 k1679 k1680 k1681 k1682 k1683 k1684 k1685 k1686 k1687 k1688 k1689 k1690 k1691 k1692 k1693 k1694 k1695 k1696 k1697 k1698 k1699 k1700 k1701 k1702 k1703 k1704 k1705 k1706 k1707 k1708 k1709 k1710 k1711 k1712 k1713 k1714 k1715 k1716 k1717 k1718 k1719 k1720 k1721 k1722 k1723 k1724 k1725 k1726 k1727 k1728 k1729 k1730 k1731 k1732 k1733 k1734 k1735 k1736 k1737 k1738 k1739 k1740 k1741 k1742 k1743 k1744 k1745 k1746 k1747 k1748 k1749 k1750 k1751 k1752 k1753 k1754 k1755 k1756 k1757 k1758 k1759 k1760 k1761 k1762 k1763 k1764 k1765 k1766 k1767 k1768 k1769 k1770 k1771 k1772 k1773 k1774 k1775 k1776 k1777 k1778 k1779 k1780 k1781 k1782 k1783 k1784 k1785 k1786 k1787 k1788 k1789 k1790 k1791 k1792 k1793 k1794 k1795 k1796 k1797 k1798 k1799 k1800 k1801 k1802 k1803 k1804 k1805 k1806 k1807 k1808 k1809 k1810 k1811 k1812 k1813 k1814 k1815 k1816 k1817 k1818 k1819 k1820 k1821 k1822 k1823 k1824 k1825 k1826 k1827 k1828 k1829 k1830 k1831 k1832 k1833 k1834 k1835 k1836 k1837 k1838 k1839 k1840 k1841 k1842 k1843 k1844 k1845 k1846 k1847 k1848 k1849 k1850 k1851 k1852 k1853 k1854 k1855 k1856 k1857 k1858 k1859 k1860 k1861 k1862 k1863 k1864 k1865 k1866 k1867 k1868 k1869 k1870 k1871 k1872 k1873 k1874 k1875 k1876 k1877 k1878 k1879 k1880 k1881 k1882 k1883 k1884 k1885 k1886 k1887 k1888 k1889 k1890 k1891 k1892 k1893 k1894 k1895 k1896 k1897 k1898 k1899 k1900 k1901 k1902 k1903 k1904 k1905 k1906 k1907 k1908 k1909 k1910 k1911 k1912 k1913 k1914 k1915 k1916 k1917 k1918 k1919 k1920 k1921 k1922 k1923 k1924 k1925 k1926 k1927 k1928 k1929 k1930 k1931 k1932 k1933 k1934 k1935 k1936 k1937 k1938 k1939 k1940 k1941 k1942 k1943 k1944 k1945 k1946 k1947 k1948 k1949 k1950 k1951 k1952 k1953 k1954 k1955 k1956 k1957 k1958 k1959 k1960 k1961 k1962 k1963 k1964 k1965 k1966 k1967 k1968 k1969 k1970 k1971 k1972 k1973 k1974 k1975 k1976 k1977 k1978 k1979 k1980 k1981 k1982 k1983 k1984 k1985 k1986 k1987 k1988 k1989 k1990 k1991 k1992 k1993 k1994 k1995 k1996 k1997 k1998 k1999 k2000 k1\n", expected: "eliminados: -\ninsertados: -\nreutilizados: 2000\nmovidos: 1\n" },
    ],
  },
];

export default exercises;
