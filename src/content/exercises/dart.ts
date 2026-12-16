import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  {
    id: "dart-suma-de-enteros-validos",
    skillId: "dart",
    kind: "io",
    language: "dart",
    title: "Sumar solo los enteros válidos",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "Lee líneas hasta el final de la entrada. Quita los espacios de los extremos de cada línea e ignora las que queden vacías. Una línea es **válida** si es un entero escrito como un `-` opcional seguido de uno o más dígitos (`+5`, `0x10`, `3.5` o `12abc` no son válidos).",
      },
      {
        type: "p",
        text: "Imprime tres líneas: `suma: S` con la suma de los enteros válidos, `validos: V` y `invalidos: I`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
10
20
abc
-5
Salida:
suma: 25
validos: 3
invalidos: 1`,
      },
      {
        type: "callout",
        tone: "info",
        text: "`stdin.readLineSync()` devuelve `String?`: es `null` al llegar al final de la entrada. La null safety te obliga a comprobarlo antes de usar la línea, y después de ese `if` el compilador la promociona a `String`.",
      },
    ],
    hints: [
      "Un `RegExp(r'^-?\\d+$')` describe exactamente el formato válido; luego convierte con `int.parse`.",
      "Usa un `while (true)` con `break` cuando la línea sea `null`.",
    ],
    starterCode: `import 'dart:io';

void main() {
  var suma = 0;
  var validos = 0;
  var invalidos = 0;

  while (true) {
    final linea = stdin.readLineSync();
    if (linea == null) break;
    // tu código aquí
  }

  print('suma: $suma');
  print('validos: $validos');
  print('invalidos: $invalidos');
}
`,
    solution: `import 'dart:io';

void main() {
  final entero = RegExp(r'^-?\\d+$');
  var suma = 0;
  var validos = 0;
  var invalidos = 0;

  while (true) {
    final linea = stdin.readLineSync();
    if (linea == null) break;
    final texto = linea.trim();
    if (texto.isEmpty) continue;

    if (entero.hasMatch(texto)) {
      suma += int.parse(texto);
      validos++;
    } else {
      invalidos++;
    }
  }

  print('suma: $suma');
  print('validos: $validos');
  print('invalidos: $invalidos');
}
`,
    tests: [
      { name: "ejemplo", input: "10\n20\nabc\n-5\n", expected: "suma: 25\nvalidos: 3\ninvalidos: 1\n" },
      { name: "sin válidos", input: "1.5\nx\n", expected: "suma: 0\nvalidos: 0\ninvalidos: 2\n" },
    ],
    hiddenTests: [
      { name: "entrada vacía", input: "", expected: "suma: 0\nvalidos: 0\ninvalidos: 0\n" },
      { name: "espacios y líneas vacías", input: "  7  \n\n\n3\n", expected: "suma: 10\nvalidos: 2\ninvalidos: 0\n" },
      { name: "formatos engañosos", input: "+5\n0x10\n12abc\n-0\n", expected: "suma: 0\nvalidos: 1\ninvalidos: 3\n" },
      { name: "números grandes", input: "9000000000000000000\n-9000000000000000000\n123\n", expected: "suma: 123\nvalidos: 3\ninvalidos: 0\n" },
      { name: "negativos", input: "-1\n-2\n-3\n", expected: "suma: -6\nvalidos: 3\ninvalidos: 0\n" },
    ],
  },
  {
    id: "dart-estadisticas-basicas",
    skillId: "dart",
    kind: "io",
    language: "dart",
    title: "Mínimo, máximo y promedio",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae `n`. La segunda, `n` enteros separados por uno o más espacios. Imprime `min: X`, `max: Y` y `promedio: Z`, donde `Z` lleva **exactamente dos decimales**. Si `n` es 0, imprime solo `sin datos` (la segunda línea puede faltar).",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
5
3 1 4 1 5
Salida:
min: 1
max: 5
promedio: 2.80`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "En Dart, `/` entre enteros siempre devuelve un `double` (y `~/` hace la división entera). Formatea con `toStringAsFixed(2)`.",
      },
    ],
    hints: [
      "`linea.trim().split(RegExp(r'\\s+'))` separa por cualquier cantidad de espacios.",
      "`reduce` sirve para el mínimo y el máximo; `fold<int>(0, ...)` para la suma.",
    ],
    starterCode: `import 'dart:io';

void main() {
  final n = int.parse(stdin.readLineSync()!.trim());
  final linea = stdin.readLineSync() ?? '';

  // tu código aquí
  print('sin datos');
}
`,
    solution: `import 'dart:io';

void main() {
  final n = int.parse(stdin.readLineSync()!.trim());
  if (n == 0) {
    print('sin datos');
    return;
  }

  final linea = stdin.readLineSync() ?? '';
  final numeros = linea.trim().split(RegExp(r'\\s+')).take(n).map(int.parse).toList();

  final minimo = numeros.reduce((a, b) => a < b ? a : b);
  final maximo = numeros.reduce((a, b) => a > b ? a : b);
  final suma = numeros.fold<int>(0, (acc, x) => acc + x);

  print('min: $minimo');
  print('max: $maximo');
  print('promedio: \${(suma / n).toStringAsFixed(2)}');
}
`,
    tests: [
      { name: "ejemplo", input: "5\n3 1 4 1 5\n", expected: "min: 1\nmax: 5\npromedio: 2.80\n" },
      { name: "un negativo", input: "1\n-7\n", expected: "min: -7\nmax: -7\npromedio: -7.00\n" },
    ],
    hiddenTests: [
      { name: "sin datos", input: "0\n", expected: "sin datos\n" },
      { name: "todos negativos", input: "3\n-2 -9 -4\n", expected: "min: -9\nmax: -2\npromedio: -5.00\n" },
      { name: "promedio periódico", input: "3\n1 2 2\n", expected: "min: 1\nmax: 2\npromedio: 1.67\n" },
      {
        name: "valores grandes",
        input: "4\n1000000000 1000000000 1000000000 1000000001\n",
        expected: "min: 1000000000\nmax: 1000000001\npromedio: 1000000000.25\n",
      },
      { name: "espacios extra", input: "4\n  10   20 30  40 \n", expected: "min: 10\nmax: 40\npromedio: 25.00\n" },
    ],
  },
  {
    id: "dart-figuras-con-sealed-classes",
    skillId: "dart",
    kind: "io",
    language: "dart",
    title: "Áreas de figuras con sealed classes y switch",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Cada línea de la entrada describe una figura: `circulo R`, `rectangulo ANCHO ALTO` o `triangulo BASE ALTURA`. Las medidas son números (enteros o decimales) **mayores que 0**. Las líneas vacías se ignoran, pero cuentan para la numeración.",
      },
      {
        type: "list",
        items: [
          "Para cada figura válida imprime `nombre: AREA` con dos decimales (el área del círculo es `pi * r * r` con `pi` de `dart:math`; la del triángulo, `base * altura / 2`).",
          "Si la línea es inválida (figura desconocida, cantidad incorrecta de medidas, un valor que no es número o que no es positivo) imprime `linea N: invalida`, donde `N` es el número de línea empezando en 1.",
          "Al final imprime `total: T` (suma de las áreas válidas, dos decimales) y `figuras: K`.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
circulo 5
rectangulo 3 4
triangulo 6 2.5
Salida:
circulo: 78.54
rectangulo: 12.00
triangulo: 7.50
total: 98.04
figuras: 3`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Modela `Figura` como `sealed class` con tres subtipos y calcula el área con una switch expression exhaustiva. Para parsear, un patrón sobre un record como `('circulo', [final double r])` valida el nombre y la cantidad de medidas a la vez.",
      },
    ],
    hints: [
      "`double.tryParse` devuelve `null` si el texto no es un número; también acepta `NaN` e `Infinity`, así que comprueba `isFinite` y `> 0`.",
      "Un patrón `final double r` no coincide con `null`, así que una lista de `double?` con algún `null` no encajará en los casos válidos.",
    ],
    starterCode: `import 'dart:io';
import 'dart:math';

sealed class Figura {
  const Figura();
}

final class Circulo extends Figura {
  final double radio;
  const Circulo(this.radio);
}

final class Rectangulo extends Figura {
  final double ancho;
  final double alto;
  const Rectangulo(this.ancho, this.alto);
}

final class Triangulo extends Figura {
  final double base;
  final double altura;
  const Triangulo(this.base, this.altura);
}

double area(Figura f) => switch (f) {
      Circulo() => 0.0, // tu código aquí
      Rectangulo() => 0.0,
      Triangulo() => 0.0,
    };

String nombre(Figura f) => switch (f) {
      Circulo() => 'circulo',
      Rectangulo() => 'rectangulo',
      Triangulo() => 'triangulo',
    };

Figura? parsear(String linea) {
  // tu código aquí
  return null;
}

void main() {
  var numero = 0;
  var total = 0.0;
  var cantidad = 0;

  while (true) {
    final linea = stdin.readLineSync();
    if (linea == null) break;
    numero++;
    if (linea.trim().isEmpty) continue;

    final figura = parsear(linea);
    if (figura == null) {
      print('linea $numero: invalida');
      continue;
    }
    final a = area(figura);
    total += a;
    cantidad++;
    print('\${nombre(figura)}: \${a.toStringAsFixed(2)}');
  }

  print('total: \${total.toStringAsFixed(2)}');
  print('figuras: $cantidad');
}
`,
    solution: `import 'dart:io';
import 'dart:math';

sealed class Figura {
  const Figura();
}

final class Circulo extends Figura {
  final double radio;
  const Circulo(this.radio);
}

final class Rectangulo extends Figura {
  final double ancho;
  final double alto;
  const Rectangulo(this.ancho, this.alto);
}

final class Triangulo extends Figura {
  final double base;
  final double altura;
  const Triangulo(this.base, this.altura);
}

double area(Figura f) => switch (f) {
      Circulo(:final radio) => pi * radio * radio,
      Rectangulo(:final ancho, :final alto) => ancho * alto,
      Triangulo(:final base, :final altura) => base * altura / 2,
    };

String nombre(Figura f) => switch (f) {
      Circulo() => 'circulo',
      Rectangulo() => 'rectangulo',
      Triangulo() => 'triangulo',
    };

double? medida(String texto) {
  final valor = double.tryParse(texto);
  if (valor == null || !valor.isFinite || valor <= 0) return null;
  return valor;
}

Figura? parsear(String linea) {
  final partes = linea.trim().split(RegExp(r'\\s+'));
  final medidas = partes.skip(1).map(medida).toList();

  return switch ((partes.first, medidas)) {
    ('circulo', [final double r]) => Circulo(r),
    ('rectangulo', [final double a, final double b]) => Rectangulo(a, b),
    ('triangulo', [final double b, final double h]) => Triangulo(b, h),
    _ => null,
  };
}

void main() {
  var numero = 0;
  var total = 0.0;
  var cantidad = 0;

  while (true) {
    final linea = stdin.readLineSync();
    if (linea == null) break;
    numero++;
    if (linea.trim().isEmpty) continue;

    final figura = parsear(linea);
    if (figura == null) {
      print('linea $numero: invalida');
      continue;
    }
    final a = area(figura);
    total += a;
    cantidad++;
    print('\${nombre(figura)}: \${a.toStringAsFixed(2)}');
  }

  print('total: \${total.toStringAsFixed(2)}');
  print('figuras: $cantidad');
}
`,
    tests: [
      {
        name: "ejemplo",
        input: "circulo 5\nrectangulo 3 4\ntriangulo 6 2.5\n",
        expected: "circulo: 78.54\nrectangulo: 12.00\ntriangulo: 7.50\ntotal: 98.04\nfiguras: 3\n",
      },
      { name: "figura desconocida", input: "hexagono 3\ncirculo 1\n", expected: "linea 1: invalida\ncirculo: 3.14\ntotal: 3.14\nfiguras: 1\n" },
    ],
    hiddenTests: [
      { name: "entrada vacía", input: "", expected: "total: 0.00\nfiguras: 0\n" },
      {
        name: "medidas inválidas",
        input: "circulo -1\nrectangulo 2\ncirculo abc\ntriangulo 0 5\nrectangulo 2 3 4\n",
        expected: "linea 1: invalida\nlinea 2: invalida\nlinea 3: invalida\nlinea 4: invalida\nlinea 5: invalida\ntotal: 0.00\nfiguras: 0\n",
      },
      {
        name: "líneas vacías cuentan",
        input: "\nrectangulo 1.5 2\n\ncuadrado 2\n",
        expected: "rectangulo: 3.00\nlinea 4: invalida\ntotal: 3.00\nfiguras: 1\n",
      },
      {
        name: "áreas grandes",
        input: "circulo 1000\ntriangulo 3 3\n",
        expected: "circulo: 3141592.65\ntriangulo: 4.50\ntotal: 3141597.15\nfiguras: 2\n",
      },
      {
        name: "redondeo de círculos",
        input: "circulo 0.5\ncirculo 2\n",
        expected: "circulo: 0.79\ncirculo: 12.57\ntotal: 13.35\nfiguras: 2\n",
      },
    ],
  },
  {
    id: "dart-agrupar-personas-con-records",
    skillId: "dart",
    kind: "io",
    language: "dart",
    title: "Agrupar personas por ciudad con records",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae `n`. Siguen `n` líneas con el formato `nombre,edad,ciudad`. Quita los espacios de los extremos de cada campo y normaliza la ciudad a minúsculas (el nombre se conserva tal cual).",
      },
      {
        type: "p",
        text: "Para cada ciudad, en orden alfabético, imprime `ciudad personas=N promedio=P mayor=NOMBRE`, donde `P` es la edad promedio con **un decimal** y `NOMBRE` la persona de mayor edad (si hay empate, la de nombre alfabéticamente menor). Si `n` es 0, imprime `sin personas`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
4
ana,31,Bogota
beto,25,lima
caro,30,bogota
dani,40,Lima
Salida:
bogota personas=2 promedio=30.5 mayor=ana
lima personas=2 promedio=32.5 mayor=dani`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Representa cada persona con un record con nombre: `typedef Persona = ({String nombre, int edad, String ciudad});`. Para separar los campos puedes desestructurar con un patrón de lista: `final [nombre, edad, ciudad] = partes;`.",
      },
    ],
    hints: [
      "`(porCiudad[p.ciudad] ??= []).add(p)` agrupa en un `Map<String, List<Persona>>` en una línea.",
      "Ordena las claves con `porCiudad.keys.toList()..sort()`.",
    ],
    starterCode: `import 'dart:io';

typedef Persona = ({String nombre, int edad, String ciudad});

Persona parsear(String linea) {
  // tu código aquí
  return (nombre: '', edad: 0, ciudad: '');
}

void main() {
  final n = int.parse(stdin.readLineSync()!.trim());
  final personas = [for (var i = 0; i < n; i++) parsear(stdin.readLineSync()!)];

  // tu código aquí
  print('sin personas');
}
`,
    solution: `import 'dart:io';

typedef Persona = ({String nombre, int edad, String ciudad});

Persona parsear(String linea) {
  final [nombre, edad, ciudad] = linea.split(',').map((campo) => campo.trim()).toList();
  return (nombre: nombre, edad: int.parse(edad), ciudad: ciudad.toLowerCase());
}

Persona mayorDe(Persona a, Persona b) {
  if (a.edad != b.edad) return a.edad > b.edad ? a : b;
  return a.nombre.compareTo(b.nombre) <= 0 ? a : b;
}

void main() {
  final n = int.parse(stdin.readLineSync()!.trim());
  final personas = [for (var i = 0; i < n; i++) parsear(stdin.readLineSync()!)];

  if (personas.isEmpty) {
    print('sin personas');
    return;
  }

  final porCiudad = <String, List<Persona>>{};
  for (final p in personas) {
    (porCiudad[p.ciudad] ??= []).add(p);
  }

  final ciudades = porCiudad.keys.toList()..sort();
  for (final ciudad in ciudades) {
    final grupo = porCiudad[ciudad]!;
    final suma = grupo.fold<int>(0, (acc, p) => acc + p.edad);
    final promedio = (suma / grupo.length).toStringAsFixed(1);
    final mayor = grupo.reduce(mayorDe);
    print('$ciudad personas=\${grupo.length} promedio=$promedio mayor=\${mayor.nombre}');
  }
}
`,
    tests: [
      {
        name: "ejemplo",
        input: "4\nana,31,Bogota\nbeto,25,lima\ncaro,30,bogota\ndani,40,Lima\n",
        expected: "bogota personas=2 promedio=30.5 mayor=ana\nlima personas=2 promedio=32.5 mayor=dani\n",
      },
      { name: "una persona", input: "1\nzoe,19,quito\n", expected: "quito personas=1 promedio=19.0 mayor=zoe\n" },
    ],
    hiddenTests: [
      { name: "sin personas", input: "0\n", expected: "sin personas\n" },
      {
        name: "empate en la mayor edad",
        input: "3\nmaria,50,cali\nluis,50,cali\nana,20,cali\n",
        expected: "cali personas=3 promedio=40.0 mayor=luis\n",
      },
      {
        name: "espacios, mayúsculas y unicode",
        input: "2\n  Ana María , 33 ,  Santiago \npedro,27,SANTIAGO\n",
        expected: "santiago personas=2 promedio=30.0 mayor=Ana María\n",
      },
      {
        name: "varias ciudades en orden",
        input: "5\na,10,z\nb,11,m\nc,12,m\nd,13,a\ne,14,m\n",
        expected: "a personas=1 promedio=13.0 mayor=d\nm personas=3 promedio=12.3 mayor=e\nz personas=1 promedio=10.0 mayor=a\n",
      },
      { name: "promedio con redondeo", input: "3\nx,1,c\ny,2,c\nw,2,c\n", expected: "c personas=3 promedio=1.7 mayor=w\n" },
    ],
  },
  {
    id: "dart-media-movil-con-streams",
    skillId: "dart",
    kind: "io",
    language: "dart",
    title: "Media móvil con Streams y async*",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae el tamaño de ventana `k` (al menos 1). Cada línea siguiente trae un entero (puede ser negativo); ignora las líneas vacías. Calcula la **media móvil**: cada vez que haya `k` valores en la ventana, imprime el promedio de los últimos `k` con **dos decimales**, uno por línea.",
      },
      {
        type: "p",
        text: "Al final imprime `ventanas: N` con la cantidad de promedios emitidos y, solo si `N > 0`, `maximo: M` con el mayor promedio (dos decimales).",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3
1
2
3
4
10
Salida:
2.00
3.00
5.67
ventanas: 3
maximo: 5.67`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Resuélvelo como un pipeline de streams: un generador `async*` que emite los números de la entrada, otro `async*` que recibe ese `Stream<int>` y emite promedios, y un `main` asíncrono que los consume con `await for`. Así es como se procesan datos que llegan con el tiempo, como mediciones de un sensor o mensajes de un WebSocket.",
      },
    ],
    hints: [
      "Mantén la suma de la ventana: al entrar un valor súmalo y, si la ventana supera `k`, resta el que sale. Un `ListQueue` de `dart:collection` quita el primero en O(1).",
      "Calcula el promedio con la suma entera dividida entre `k` para evitar errores acumulados de punto flotante.",
    ],
    starterCode: `import 'dart:io';

Stream<int> leerNumeros() async* {
  while (true) {
    final linea = stdin.readLineSync();
    if (linea == null) break;
    final texto = linea.trim();
    if (texto.isEmpty) continue;
    yield int.parse(texto);
  }
}

Stream<double> mediaMovil(Stream<int> valores, int k) async* {
  // tu código aquí
}

void main() async {
  final k = int.parse(stdin.readLineSync()!.trim());
  var ventanas = 0;

  await for (final promedio in mediaMovil(leerNumeros(), k)) {
    // tu código aquí
  }

  print('ventanas: $ventanas');
}
`,
    solution: `import 'dart:collection';
import 'dart:io';

Stream<int> leerNumeros() async* {
  while (true) {
    final linea = stdin.readLineSync();
    if (linea == null) break;
    final texto = linea.trim();
    if (texto.isEmpty) continue;
    yield int.parse(texto);
  }
}

Stream<double> mediaMovil(Stream<int> valores, int k) async* {
  final ventana = ListQueue<int>();
  var suma = 0;
  await for (final v in valores) {
    ventana.addLast(v);
    suma += v;
    if (ventana.length > k) suma -= ventana.removeFirst();
    if (ventana.length == k) yield suma / k;
  }
}

void main() async {
  final k = int.parse(stdin.readLineSync()!.trim());
  var ventanas = 0;
  double? maximo;

  await for (final promedio in mediaMovil(leerNumeros(), k)) {
    ventanas++;
    if (maximo == null || promedio > maximo) maximo = promedio;
    print(promedio.toStringAsFixed(2));
  }

  print('ventanas: $ventanas');
  if (maximo != null) print('maximo: \${maximo.toStringAsFixed(2)}');
}
`,
    tests: [
      { name: "ejemplo", input: "3\n1\n2\n3\n4\n10\n", expected: "2.00\n3.00\n5.67\nventanas: 3\nmaximo: 5.67\n" },
      { name: "menos valores que k", input: "2\n5\n", expected: "ventanas: 0\n" },
    ],
    hiddenTests: [
      { name: "ventana de 1", input: "1\n-3\n7\n0\n", expected: "-3.00\n7.00\n0.00\nventanas: 3\nmaximo: 7.00\n" },
      { name: "negativos", input: "2\n-1\n-2\n-4\n", expected: "-1.50\n-3.00\nventanas: 2\nmaximo: -1.50\n" },
      { name: "sin números", input: "4\n", expected: "ventanas: 0\n" },
      { name: "líneas vacías", input: "4\n10\n\n20\n30\n\n40\n50\n", expected: "25.00\n35.00\nventanas: 2\nmaximo: 35.00\n" },
      {
        name: "valores grandes",
        input: "3\n1000000000\n2000000000\n3000000001\n",
        expected: "2000000000.33\nventanas: 1\nmaximo: 2000000000.33\n",
      },
    ],
  },
];

export default exercises;
