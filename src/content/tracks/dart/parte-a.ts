import type { Lesson } from "../../types";

/** Dart: Primeros pasos y Funciones y colecciones (lecciones 1–8). Ver docs/curriculum/dart.md */
const lessons: Lesson[] = [
  {
    slug: "dart-que-es-y-tu-primer-programa",
    title: "Qué es Dart y tu primer programa",
    summary: "Dónde se usa Dart, cómo crear un proyecto con dart create y cómo ejecutarlo con dart run, paso a paso y sin experiencia previa.",
    skillId: "dart",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar dónde se usa Dart, crear un proyecto con `dart create` y ejecutarlo con `dart run`.",
    blocks: [
      {
        type: "p",
        text: "Imagina que trabajas en una app de delivery. El equipo quiere la misma app en Android, en iPhone y en la web, y no tiene gente para escribirla tres veces en tres lenguajes distintos. Esa es la situación en la que muchos equipos eligen Flutter, y Flutter se programa en un lenguaje: Dart.",
      },
      {
        type: "p",
        text: "Dart es un lenguaje creado por Google. Con el mismo código puedes hacer apps móviles y de escritorio con Flutter, páginas web, herramientas de línea de comandos y servidores. En esta ruta aprendes el lenguaje en sí; Flutter tiene su propia ruta.",
      },
      {
        type: "term",
        term: "SDK",
        definition: "el paquete de herramientas que instalas para programar en un lenguaje: el que ejecuta tu código, el que lo revisa, el que le da formato y más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en Dart como una receta escrita una sola vez que distintas cocinas saben preparar: la del celular, la del navegador y la del servidor. Cada cocina la adapta a sus utensilios, pero tú escribes la receta una vez. Donde la comparación se rompe: algunas recetas usan ingredientes que solo hay en una cocina, como leer archivos del disco, que el navegador no permite.",
      },
      { type: "h2", text: "Tu primer proyecto" },
      {
        type: "p",
        text: "Instala el SDK de Dart desde `dart.dev` (si instalas Flutter, ya viene incluido) y comprueba en la terminal que quedó listo con `dart --version`. Después crea un proyecto y ejecútalo:",
      },
      {
        type: "code",
        lang: "bash",
        code: `dart create hola   # crea la carpeta hola con un proyecto de consola
cd hola
dart run           # ejecuta el programa: Hello world: 42!`,
        caption: "dart create arma la estructura del proyecto; dart run lo ejecuta.",
      },
      {
        type: "p",
        text: "El comando crea varias carpetas. La que importa hoy es `bin/`: ahí está `hola.dart`, el archivo que se ejecuta. Ábrelo, borra su contenido y escribe esto:",
      },
      {
        type: "code",
        lang: "dart",
        code: `// Todo programa Dart empieza en la función main
void main() {
  final nombre = 'Lucía';
  print('Hola, $nombre'); // imprime: Hola, Lucía
}`,
        caption: "Ejecútalo otra vez con dart run.",
      },
      {
        type: "list",
        items: [
          "`void main()` es la puerta de entrada: Dart ejecuta lo que está entre sus llaves.",
          "`final nombre = 'Lucía';` guarda un texto. Los textos van entre comillas simples, por costumbre.",
          "`print` muestra algo en la terminal, y `$nombre` mete el valor de la variable dentro del texto.",
          "Cada instrucción termina en punto y coma `;`. Si te olvidas uno, Dart te avisa antes de ejecutar.",
        ],
      },
      {
        type: "check",
        question: "Escribes un programa y te olvidas el `;` al final de una línea. ¿Qué pasa cuando ejecutas `dart run`?",
        options: [
          "El programa corre normalmente; el punto y coma es opcional.",
          "Dart muestra un error que señala la línea y no ejecuta el programa.",
          "El programa se ejecuta hasta esa línea y después se detiene.",
        ],
        answer: 1,
        explanation: "Dart revisa todo el archivo antes de ejecutarlo. Un error de sintaxis como el `;` faltante se detecta en esa revisión, con el número de línea, y el programa no llega a arrancar.",
      },
      { type: "h2", text: "Las herramientas que vas a usar todos los días" },
      {
        type: "p",
        text: "El SDK trae más que `dart run`. Dos comandos te acompañan desde el primer día: uno revisa tu código buscando errores y malas prácticas, y otro lo ordena con el formato oficial para que todo el equipo escriba igual.",
      },
      {
        type: "term",
        term: "Analizador",
        definition: "la herramienta que lee tu código sin ejecutarlo y te avisa de errores y posibles problemas. Es la que subraya en rojo en tu editor.",
      },
      {
        type: "compare",
        caption: "Los comandos básicos del SDK de Dart",
        columns: ["Qué hace", "Cuándo usarlo"],
        rows: [
          { label: "dart run", values: ["Ejecuta el programa", "Mientras programas, a cada rato"] },
          { label: "dart analyze", values: ["Busca errores sin ejecutar", "Antes de guardar un cambio"] },
          { label: "dart format .", values: ["Ordena espacios y saltos de línea", "Antes de compartir tu código"] },
          { label: "dart compile exe", values: ["Crea un ejecutable que corre solo", "Cuando quieres distribuir el programa"] },
        ],
      },
      {
        type: "try",
        prompt: "Cambia el programa para que imprima dos líneas: tu nombre y la ciudad donde vives, cada una guardada en su propia variable. Ejecútalo con `dart run` y después corre `dart format .`.",
        answer: "Por ejemplo: `final nombre = 'Lucía';`, `final ciudad = 'Lima';`, `print('Me llamo $nombre');` y `print('Vivo en $ciudad');`. Si `dart format` cambia algo, solo mueve espacios o saltos de línea: nunca cambia lo que hace el programa.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Instala la extensión oficial de Dart en tu editor (VS Code o Android Studio). Te muestra los errores del analizador mientras escribes y puede aplicar `dart format` cada vez que guardas.",
      },
      {
        type: "check",
        question: "Tu compañera dice que su código «funciona» porque `dart run` imprime bien, pero el editor le marca varias advertencias amarillas. ¿Qué le recomendarías?",
        options: [
          "Ignorarlas: si el programa corre y la salida es correcta, el código está bien.",
          "Correr `dart analyze` y leer las advertencias: suelen anticipar errores reales.",
          "Correr `dart format .`, que reescribe el código y elimina las advertencias del analizador.",
        ],
        answer: 1,
        explanation: "Que un programa corra hoy no significa que esté bien. El analizador detecta problemas que aparecen con otros datos o más adelante. `dart format` solo ordena el texto; no corrige advertencias.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes un proyecto que corre. En la próxima lección vas a ver cómo guarda Dart los datos: la diferencia entre `var`, `final` y `const`, y los tipos básicos para números, textos y verdadero o falso.",
      },
    ],
    keyTakeaways: [
      "Dart es el lenguaje de Flutter y también sirve para la web, la terminal y servidores.",
      "`dart create` arma un proyecto y `dart run` ejecuta el archivo de `bin/`.",
      "Todo programa empieza en `void main()` y cada instrucción termina en `;`.",
      "`dart analyze` busca errores sin ejecutar y `dart format` ordena el código con el estilo oficial.",
    ],
  },
  {
    slug: "dart-variables-y-tipos",
    title: "Variables y tipos: var, final y const",
    summary: "Cómo guarda Dart los datos: var, final y const, los tipos int, double, String y bool, y cómo meter valores dentro de un texto.",
    skillId: "dart",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "declarar variables con `var`, `final` y `const`, elegir entre `int`, `double`, `String` y `bool` e interpolar valores en un texto.",
    blocks: [
      {
        type: "p",
        text: "Estás programando el carrito de una tienda online. Necesitas guardar el nombre del producto, el precio, cuántas unidades lleva la persona y si tiene envío gratis. Algunos de esos datos cambian mientras compra; otros no deberían cambiar nunca. ¿Cómo le dices eso a Dart?",
      },
      {
        type: "term",
        term: "Tipo",
        definition: "la clase de dato que guarda una variable: un número entero, un número con decimales, un texto, un verdadero o falso. Define qué puedes hacer con ese dato.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en cajas con etiqueta. La etiqueta dice qué puede entrar: «solo números enteros», «solo texto». Una vez etiquetada, la caja no acepta otra cosa. Dart revisa las etiquetas antes de ejecutar, así que si intentas guardar un texto en una caja de números, te avisa en el editor.",
      },
      { type: "h2", text: "Los cuatro tipos que vas a usar siempre" },
      {
        type: "code",
        lang: "dart",
        code: `void main() {
  String producto = 'Zapatillas';
  double precio = 59.90;
  int unidades = 2;
  bool envioGratis = true;

  print('$unidades x $producto = \${precio * unidades}');
  // 2 x Zapatillas = 119.8
}`,
        caption: "El tipo va antes del nombre de la variable.",
      },
      {
        type: "list",
        items: [
          "`int`: números enteros, como unidades o una edad.",
          "`double`: números con decimales, como un peso o una temperatura.",
          "`String`: texto, entre comillas simples o dobles.",
          "`bool`: solo `true` (verdadero) o `false` (falso).",
        ],
      },
      {
        type: "p",
        text: "Para meter un valor dentro de un texto usas `$variable`. Si es una cuenta o algo más largo, va entre llaves: `\${precio * unidades}`. Esto se llama interpolación y es mucho más cómodo que pegar textos con `+`.",
      },
      {
        type: "check",
        question: "Quieres imprimir «Total: 120» a partir de `final total = 120;`. ¿Qué línea lo hace?",
        options: [
          "`print('Total: total');`",
          "`print('Total: $total');`",
          "`print('Total: ' total);`",
        ],
        answer: 1,
        explanation: "El `$` le dice a Dart que reemplace el nombre por el valor de la variable. Sin `$`, imprime literalmente la palabra «total». La tercera opción ni siquiera compila.",
      },
      { type: "h2", text: "var, final y const: ¿puede cambiar?" },
      {
        type: "p",
        text: "No siempre hace falta escribir el tipo. Si usas `var`, `final` o `const`, Dart lo deduce del valor inicial. Ojo: deducir no es lo mismo que no tener tipo. `var unidades = 2;` es un `int` para siempre.",
      },
      {
        type: "term",
        term: "Inferencia de tipos",
        definition: "cuando el lenguaje deduce el tipo de una variable mirando el valor que le asignas, sin que lo escribas.",
      },
      {
        type: "code",
        lang: "dart",
        code: `void main() {
  var unidades = 1;          // puede cambiar
  unidades = 3;              // bien

  final pedidoId = 'A-1043'; // se asigna una sola vez
  // pedidoId = 'B-1';       // error: final no se reasigna

  const ivaPorcentaje = 21;  // fijo desde antes de ejecutar
  const maximo = 1_000;      // el _ separa dígitos para leer mejor
  print(unidades * ivaPorcentaje / 100); // 0.63
}`,
      },
      {
        type: "compare",
        caption: "Cuándo usar cada forma",
        columns: ["¿Puede cambiar?", "Ejemplo típico"],
        rows: [
          { label: "var", values: ["Sí", "Un contador, el total del carrito"] },
          { label: "final", values: ["No; se calcula al ejecutar", "El id de un pedido, la hora actual"] },
          { label: "const", values: ["No; se conoce antes de ejecutar", "Un porcentaje fijo, un límite"] },
        ],
      },
      {
        type: "p",
        text: "La regla del equipo suele ser: usa `final` por defecto y cambia a `var` solo si la variable de verdad necesita cambiar. Así, quien lee tu código sabe de un vistazo qué valores se mueven y cuáles no.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: `const ahora = DateTime.now();` no compila. `const` exige un valor que se conozca antes de ejecutar, y la hora actual solo se sabe al ejecutar. Para eso es `final`.",
      },
      { type: "h2", text: "Dividir números: / y ~/" },
      {
        type: "p",
        text: "En Dart, `/` siempre devuelve un `double`, incluso entre enteros: `7 / 2` da `3.5`. Si quieres la división entera, usa `~/`: `7 ~/ 2` da `3`. Y el resto se obtiene con `%`: `7 % 2` da `1`. Para mostrar un `double` con dos decimales, usa `toStringAsFixed(2)`.",
      },
      {
        type: "try",
        prompt: "Tienes 17 empanadas y cajas de 6. ¿Qué expresiones de Dart te dicen cuántas cajas llenas armas y cuántas empanadas sobran? ¿Y cómo muestras el promedio por caja, `17 / 3`, con dos decimales?",
        answer: "`17 ~/ 6` da 2 cajas llenas y `17 % 6` da 5 empanadas sueltas. El promedio se muestra con `(17 / 3).toStringAsFixed(2)`, que devuelve el texto `5.67`.",
      },
      {
        type: "check",
        question: "Un compañero escribe `int promedio = total / cantidad;` con dos variables `int`. El editor marca error. ¿Por qué?",
        options: [
          "Porque `/` devuelve un `double` y no se puede guardar en una variable `int`.",
          "Porque en Dart no se pueden dividir dos variables; hay que dividir números escritos a mano.",
          "Porque falta escribir `const` delante, ya que el resultado no cambia.",
        ],
        answer: 0,
        explanation: "`/` siempre da un `double`. O guardas el resultado en un `double`, o usas `~/` si de verdad quieres descartar los decimales.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hay un valor especial que todavía no apareció: `null`, que significa «no hay nada». Es la causa de muchísimos errores en otros lenguajes, y Dart tiene un sistema entero para que no te pase. Lo ves en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Los tipos básicos son `int`, `double`, `String` y `bool`; una variable no cambia de tipo.",
      "Usa `final` por defecto, `var` si el valor cambia y `const` para valores fijos conocidos antes de ejecutar.",
      "Con `$variable` y `\${expresión}` metes valores dentro de un texto.",
      "`/` siempre da `double`; `~/` hace la división entera y `%` da el resto.",
    ],
  },
  {
    slug: "dart-null-safety",
    title: "Null safety: cuando un valor puede faltar",
    summary: "Qué es null, por qué Dart no lo permite por defecto y cómo manejar valores que pueden faltar con ?, ??, ?. y la promoción de tipos.",
    skillId: "dart",
    level: "principiante",
    minutes: 9,
    module: "Primeros pasos",
    objective: "decidir cuándo un tipo lleva `?` y manejar valores ausentes con `??`, `?.` y la promoción de tipos, sin recurrir a `!`.",
    blocks: [
      {
        type: "p",
        text: "En una app de turnos médicos, cada paciente tiene nombre, pero no todos cargaron su teléfono. Si el código intenta mandar un SMS a un teléfono que no existe, en muchos lenguajes la app se cierra de golpe. Ese tipo de error es tan común que tiene fama propia.",
      },
      {
        type: "term",
        term: "null",
        definition: "un valor especial que significa «aquí no hay nada». Por ejemplo, el teléfono de alguien que no lo cargó.",
      },
      {
        type: "p",
        text: "Dart lo resuelve con una regla simple: **por defecto, ninguna variable puede ser `null`**. Si un dato puede faltar, lo dices en el tipo, agregando `?`. Desde ese momento, el analizador no te deja usarlo sin antes comprobar que está.",
      },
      {
        type: "term",
        term: "Null safety",
        definition: "el sistema de Dart que distingue en el tipo los valores que pueden faltar de los que no, y te obliga a manejar el caso «falta» antes de ejecutar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un formulario con campos obligatorios y opcionales. Un `String` es un campo obligatorio: siempre tiene algo. Un `String?` es un campo opcional: puede venir vacío. Antes de usar un campo opcional, tienes que mirar si lo completaron. Dart es el empleado que no te deja seguir hasta que lo mires.",
      },
      { type: "h2", text: "Comprobar antes de usar" },
      {
        type: "code",
        lang: "dart",
        code: `void avisar(String nombre, String? telefono) {
  // telefono.length;  // error: telefono puede ser null
  if (telefono == null) {
    print('$nombre no tiene teléfono cargado');
    return;
  }
  // Aquí Dart ya sabe que telefono es un String
  print('Enviando SMS a $telefono (\${telefono.length} dígitos)');
}`,
        caption: "Después del if, telefono deja de ser String? y pasa a ser String.",
      },
      {
        type: "term",
        term: "Promoción de tipos",
        definition: "cuando Dart, después de una comprobación como `if (x == null) return;`, pasa a tratar la variable como no nula en el resto del código.",
      },
      {
        type: "check",
        question: "En el ejemplo, ¿por qué `telefono.length` funciona en la última línea pero no en la primera?",
        options: [
          "Porque en la última línea el teléfono ya se cargó en la base de datos y dejó de ser `null`.",
          "Porque el `if` con `return` garantiza que, si llegamos ahí, `telefono` no es `null`.",
          "Porque `print` acepta valores nulos y lo demás no.",
        ],
        answer: 1,
        explanation: "Si `telefono` fuera `null`, la función habría terminado en el `return`. Dart sigue ese razonamiento y promociona `telefono` a `String` después del `if`.",
      },
      { type: "h2", text: "Atajos para valores que pueden faltar" },
      {
        type: "code",
        lang: "dart",
        code: `void main() {
  String? apodo;                      // vale null por ahora

  print(apodo ?? 'sin apodo');        // ?? da un valor de reemplazo
  print(apodo?.toUpperCase());        // ?. solo llama si no es null: imprime null
  apodo ??= 'Lu';                     // asigna solo si es null

  final cantidad = int.tryParse('12a'); // int?: null si el texto no es un número
  print(cantidad ?? 0);               // 0
}`,
      },
      {
        type: "list",
        items: [
          "`a ?? b`: usa `a`, y si es `null`, usa `b`.",
          "`a?.metodo()`: llama al método solo si `a` no es `null`; si lo es, todo da `null`.",
          "`a ??= b`: asigna `b` solo si `a` está vacía.",
          "`int.tryParse(texto)`: convierte un texto en número y devuelve `null` si no puede.",
        ],
      },
      {
        type: "try",
        prompt: "Tienes `String? ciudad` que viene de un formulario. Escribe una sola línea que imprima la ciudad en mayúsculas o, si falta, el texto «SIN CIUDAD».",
        answer: "`print(ciudad?.toUpperCase() ?? 'SIN CIUDAD');`. Si `ciudad` es `null`, `?.` devuelve `null` y `??` lo reemplaza. Si tiene valor, se imprime en mayúsculas.",
      },
      { type: "h2", text: "El signo ! y la palabra late" },
      {
        type: "p",
        text: "A veces vas a ver `telefono!`. El `!` le dice a Dart «confía en mí, no es `null`». Si te equivocas, el programa se cae en ese momento con un error. Es una promesa sin red de seguridad.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: llenar el código de `!` para que el editor deje de marcar errores. Cada `!` es un posible cierre de la app. Antes de escribirlo, pregúntate si un `if`, un `??` o un `?.` resuelve lo mismo de forma segura.",
      },
      {
        type: "p",
        text: "También existe `late`: declara una variable que no es nula pero que se completará más tarde, por ejemplo después de leer un archivo de configuración. Si la lees antes de asignarla, el programa falla. Úsala poco y solo cuando estés seguro del orden.",
      },
      {
        type: "check",
        question: "Lees la entrada con `stdin.readLineSync()`, que devuelve `String?` (es `null` cuando ya no hay más líneas). ¿Cuál es la forma más segura de procesar una línea?",
        options: [
          "`final linea = stdin.readLineSync()!;` y usarla directamente.",
          "`final linea = stdin.readLineSync(); if (linea == null) break;` y después usarla.",
          "Declarar `late String linea;` para que el analizador no proteste y asignarla después.",
        ],
        answer: 1,
        explanation: "Al llegar al final de la entrada, la función devuelve `null`. Con `!` el programa se cae justo ahí; con `late` el problema solo se esconde. Comprobar con `if` maneja el caso real y promociona `linea` a `String`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes guardar datos y protegerte de los que faltan. Ahora toca tomar decisiones y repetir acciones: `if`, bucles y las herramientas para limpiar y validar texto, como lo que escribe una persona en un formulario.",
      },
    ],
    keyTakeaways: [
      "En Dart ninguna variable puede ser `null` salvo que su tipo lleve `?`.",
      "Después de comprobar `if (x == null) return;`, Dart trata `x` como no nula: es la promoción de tipos.",
      "Usa `??`, `?.` y `??=` para manejar valores ausentes de forma segura.",
      "`!` y `late` son promesas sin red: si fallan, el programa se cae. Úsalos poco.",
    ],
  },
  {
    slug: "dart-decisiones-bucles-y-texto",
    title: "Decisiones, bucles y texto",
    summary: "Controla el flujo con if, for y while, lee la entrada línea por línea y limpia y valida texto con trim, split y expresiones regulares.",
    skillId: "dart",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "leer la entrada línea por línea, limpiar y validar texto, y controlar el flujo con `if`, `for`, `while`, `break` y `continue`.",
    blocks: [
      {
        type: "p",
        text: "Te pasan un archivo con los montos de las ventas del día, uno por línea. Algunas líneas están vacías, otras tienen espacios de más y alguna dice «error». Tu programa tiene que recorrer todas, descartar las malas y sumar las buenas. Para eso necesitas decidir y repetir.",
      },
      { type: "h2", text: "Decidir con if y else" },
      {
        type: "code",
        lang: "dart",
        code: `void main() {
  final total = 85.0;

  if (total >= 100) {
    print('Envío gratis');
  } else if (total >= 50) {
    print('Envío con descuento');
  } else {
    print('Envío normal');
  }

  final etiqueta = total > 0 ? 'con compra' : 'sin compra'; // if en una línea
  print(etiqueta);
}`,
        caption: "La condición va entre paréntesis y tiene que ser un bool.",
      },
      {
        type: "p",
        text: "Las condiciones se combinan con `&&` (y), `||` (o) y `!` (no). Por ejemplo, `edad >= 18 && tieneDni`. Para decisiones simples entre dos valores, el operador `condición ? a : b` ahorra líneas.",
      },
      {
        type: "callout",
        tone: "info",
        text: "En Dart, la condición de un `if` tiene que ser un `bool` de verdad. `if (texto)` o `if (cantidad)` no compilan, a diferencia de JavaScript. Escribe lo que preguntas: `if (texto.isNotEmpty)` o `if (cantidad > 0)`.",
      },
      {
        type: "check",
        question: "Un cliente gasta exactamente 100. Con el código de arriba, ¿qué se imprime?",
        options: [
          "Envío con descuento, porque 100 también cumple `>= 50` y esa es la condición más general.",
          "Envío gratis, porque se evalúa la primera condición que se cumple y se salta el resto.",
          "Las dos frases, una debajo de la otra, porque 100 cumple ambas condiciones.",
        ],
        answer: 1,
        explanation: "Una cadena de `if`/`else if` se detiene en la primera condición verdadera. 100 cumple `>= 100`, así que imprime «Envío gratis» y no revisa las demás.",
      },
      { type: "h2", text: "Repetir con for y while" },
      {
        type: "term",
        term: "Bucle",
        definition: "un bloque de código que se repite: una vez por cada elemento de una lista, o mientras se cumpla una condición.",
      },
      {
        type: "code",
        lang: "dart",
        code: `import 'dart:io';

void main() {
  var suma = 0.0;
  while (true) {
    final linea = stdin.readLineSync(); // null cuando no hay más líneas
    if (linea == null) break;           // break: sale del bucle
    final texto = linea.trim();         // quita espacios de los extremos
    if (texto.isEmpty) continue;        // continue: pasa a la siguiente vuelta
    final monto = double.tryParse(texto);
    if (monto == null) continue;        // «error» y similares se descartan
    suma += monto;
  }
  print('Total: \${suma.toStringAsFixed(2)}');
}`,
        caption: "Ejecútalo con dart run < ventas.txt para que lea un archivo como entrada.",
      },
      {
        type: "list",
        items: [
          "`while (condición)` repite mientras la condición sea verdadera; `while (true)` repite hasta un `break`.",
          "`for (var i = 0; i < 5; i++)` repite contando de 0 a 4.",
          "`for (final x in lista)` recorre cada elemento de una lista.",
          "`break` corta el bucle; `continue` salta a la siguiente vuelta.",
        ],
      },
      {
        type: "try",
        prompt: "Escribe un `for` que imprima la tabla del 7, del 7 × 1 al 7 × 10, con el formato «7 x 3 = 21».",
        answer: "`for (var i = 1; i <= 10; i++) { print('7 x $i = \${7 * i}'); }`. La variable `i` empieza en 1, el bucle sigue mientras `i <= 10` y `i++` le suma 1 en cada vuelta.",
      },
      { type: "h2", text: "Limpiar y validar texto" },
      {
        type: "p",
        text: "Los textos que llegan de afuera casi nunca vienen limpios. Los métodos de `String` resuelven la mayoría de los casos: `trim()` quita espacios de los extremos, `toLowerCase()` pasa a minúsculas, `split(',')` corta en partes y `contains('x')` pregunta si aparece algo.",
      },
      {
        type: "p",
        text: "Para formatos estrictos, como «un signo menos opcional y solo dígitos», se usa una expresión regular. Es más precisa que `int.tryParse`, que acepta cosas como `+5` y hasta números hexadecimales como `0x10`.",
      },
      {
        type: "term",
        term: "Expresión regular",
        definition: "un patrón que describe la forma de un texto, por ejemplo «solo dígitos». Sirve para comprobar si un texto la cumple.",
      },
      {
        type: "code",
        lang: "dart",
        code: `final soloEntero = RegExp(r'^-?\\d+$'); // r'...': texto crudo, sin escapes
print(soloEntero.hasMatch('-42'));  // true
print(soloEntero.hasMatch('+5'));   // false
print(soloEntero.hasMatch('0x10')); // false
print(int.tryParse('0x10'));        // 16: tryParse es más permisivo`,
        caption: "^ marca el inicio, -? un menos opcional, \\d+ uno o más dígitos y $ el final.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: comparar el texto sin limpiarlo. `' 42 '` no es igual a `'42'` y tampoco cumple `^-?\\d+$`. Aplica `trim()` antes de validar, y decide si las líneas vacías se ignoran o cuentan como inválidas.",
      },
      {
        type: "check",
        question: "Una línea de la entrada es `'  12abc '`. Después de `trim()`, ¿qué devuelve `int.tryParse` y qué hace tu bucle del ejemplo de ventas?",
        options: [
          "Devuelve 12 y lo suma, porque toma los dígitos del principio.",
          "Devuelve `null` y la línea se descarta con `continue`.",
          "Lanza un error y el programa se detiene.",
        ],
        answer: 1,
        explanation: "`tryParse` exige que todo el texto sea un número; si no, devuelve `null` sin lanzar error. El `if (monto == null) continue;` descarta la línea y el bucle sigue.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto ya puedes resolver el primer ejercicio: sumar solo los enteros válidos de una entrada. Después vas a ordenar tu código en funciones, y ahí Dart tiene algo que lo distingue: los parámetros con nombre.",
      },
    ],
    keyTakeaways: [
      "La condición de un `if` tiene que ser un `bool`; una cadena de `else if` se detiene en la primera verdadera.",
      "`while (true)` con `break` es la forma típica de leer la entrada hasta que `readLineSync` devuelva `null`.",
      "`trim`, `split`, `toLowerCase` y `contains` limpian texto; `RegExp` valida formatos estrictos.",
      "`int.tryParse` y `double.tryParse` devuelven `null` en lugar de fallar, pero son más permisivos que una expresión regular.",
    ],
    practice: ["dart-suma-de-enteros-validos"],
  },
  {
    slug: "dart-funciones-y-parametros",
    title: "Funciones y parámetros con nombre",
    summary: "Escribe funciones en Dart con parámetros posicionales, con nombre, required y valores por defecto, y elige cuál conviene en cada caso.",
    skillId: "dart",
    level: "principiante",
    minutes: 8,
    module: "Funciones y colecciones",
    objective: "escribir funciones con parámetros posicionales, con nombre, `required` y valores por defecto, y elegir cuál conviene.",
    blocks: [
      {
        type: "p",
        text: "Lee esta línea: `crearUsuario('Ana', true, false, 3)`. ¿Qué significa `true`? ¿Y el `3`? Para saberlo tienes que abrir la función. Ahora lee esta otra: `crearUsuario(nombre: 'Ana', activo: true, admin: false, intentos: 3)`. Se entiende sola. Esa es la idea central de esta lección.",
      },
      {
        type: "term",
        term: "Función",
        definition: "un bloque de código con nombre que recibe datos (parámetros), hace algo y puede devolver un resultado. Se escribe una vez y se usa muchas veces.",
      },
      { type: "h2", text: "Una función básica" },
      {
        type: "code",
        lang: "dart",
        code: `// tipo de retorno, nombre y parámetros con su tipo
double precioConIva(double precio, double iva) {
  return precio * (1 + iva / 100);
}

// Si el cuerpo es una sola expresión, puedes usar =>
double descuento(double precio) => precio * 0.9;

void main() {
  print(precioConIva(100, 21)); // 121.0
  print(descuento(50));         // 45.0
}`,
        caption: "void significa que la función no devuelve nada.",
      },
      {
        type: "p",
        text: "El tipo antes del nombre (`double`) dice qué devuelve la función. La flecha `=>` es un atajo para funciones de una sola expresión: `=> x` equivale a `{ return x; }`. En funciones que otros van a usar, escribe siempre los tipos: son documentación que el analizador verifica.",
      },
      {
        type: "check",
        question: "Ves `int doble(int n) => n * 2;`. ¿Qué devuelve `doble(4)`?",
        options: [
          "Nada, porque no tiene `return` y la función devuelve `null`.",
          "8, porque `=>` devuelve el valor de la expresión.",
          "Un error, porque falta abrir llaves alrededor del cuerpo.",
        ],
        answer: 1,
        explanation: "La flecha incluye el `return` de forma implícita. Es la forma más común de escribir funciones cortas en Dart.",
      },
      { type: "h2", text: "Parámetros con nombre" },
      {
        type: "p",
        text: "Los parámetros entre llaves `{}` se pasan por nombre. Son opcionales, salvo que lleven `required`. Si un parámetro opcional no tiene valor por defecto, su tipo tiene que admitir `null`, porque puede no venir.",
      },
      {
        type: "code",
        lang: "dart",
        code: `String armarEnvio({
  required String direccion,   // obligatorio
  int dias = 3,                // opcional con valor por defecto
  String? notas,               // opcional; null si no lo pasan
}) {
  final extra = notas == null ? '' : ' ($notas)';
  return 'A $direccion en $dias días$extra';
}

void main() {
  print(armarEnvio(direccion: 'Av. Siempre Viva 742'));
  print(armarEnvio(notas: 'tocar timbre', direccion: 'Calle 9', dias: 1));
}`,
        caption: "Con parámetros con nombre, el orden en que los pasas no importa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Los parámetros posicionales son como dar instrucciones por orden: «primero, segundo, tercero». Los parámetros con nombre son como llenar un formulario con etiquetas: no importa en qué orden completes los campos, cada dato queda en su casillero. Flutter usa este estilo en casi todo.",
      },
      {
        type: "compare",
        caption: "Qué tipo de parámetro usar",
        columns: ["Cómo se escribe", "Cuándo conviene"],
        rows: [
          { label: "Posicional", values: ["`f(int a, int b)`", "Uno o dos datos de significado obvio"] },
          { label: "Posicional opcional", values: ["`f(int a, [int? b])`", "Rara vez; un dato extra muy evidente"] },
          { label: "Con nombre", values: ["`f({required int a, int b = 0})`", "Tres o más datos, o varios del mismo tipo"] },
        ],
      },
      {
        type: "try",
        prompt: "Reescribe la firma de `crearUsuario(String nombre, bool activo, bool admin, int intentos)` con parámetros con nombre: el nombre obligatorio, `activo` por defecto `true`, `admin` por defecto `false` e `intentos` por defecto 3.",
        answer: "`void crearUsuario({required String nombre, bool activo = true, bool admin = false, int intentos = 3})`. Ahora la llamada mínima es `crearUsuario(nombre: 'Ana')` y nadie puede confundir `activo` con `admin`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: dos `bool` seguidos como posicionales. `enviar(true, false)` compila igual si inviertes el orden, y nadie lo nota hasta que falla en producción. Con nombre, el error es imposible.",
      },
      {
        type: "check",
        question: "Agregas un parámetro `required String moneda` a una función que se usa en veinte lugares. ¿Qué pasa?",
        options: [
          "Nada; las llamadas viejas siguen funcionando igual y reciben una moneda vacía por defecto.",
          "El analizador marca error en cada llamada que no pasa `moneda`, y sabes qué actualizar.",
          "El programa compila, pero falla al ejecutar cada llamada que no pasa `moneda`.",
        ],
        answer: 1,
        explanation: "`required` convierte un olvido en un error visible antes de ejecutar. Es una de las razones por las que los equipos prefieren parámetros con nombre.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En Dart, una función también es un valor: se guarda en una variable y se pasa a otra función. Eso abre la puerta a uno de los conceptos más útiles del lenguaje, las closures, que ves en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Una función declara qué devuelve, su nombre y sus parámetros con tipo; `=>` abrevia las de una sola expresión.",
      "Los parámetros entre `{}` se pasan por nombre, en cualquier orden.",
      "`required` vuelve obligatorio un parámetro con nombre; los demás necesitan valor por defecto o tipo con `?`.",
      "Prefiere parámetros con nombre cuando hay tres o más datos o varios del mismo tipo.",
    ],
  },
  {
    slug: "dart-funciones-como-valores-y-closures",
    title: "Funciones como valores y closures",
    summary: "Pasa funciones como argumentos, nombra su tipo con typedef, usa tear-offs y entiende qué recuerda una closure, con ejemplos de validación.",
    skillId: "dart",
    level: "principiante",
    minutes: 8,
    module: "Funciones y colecciones",
    objective: "pasar funciones como argumentos, nombrar su tipo con `typedef` y predecir qué recuerda una closure.",
    blocks: [
      {
        type: "p",
        text: "Estás armando el formulario de registro de una app. La contraseña tiene que tener al menos 8 caracteres, el usuario al menos 3, y los dos no pueden tener espacios. Podrías escribir una función distinta para cada campo, o escribir reglas pequeñas y combinarlas como piezas. Dart hace fácil lo segundo.",
      },
      { type: "h2", text: "Una función es un valor más" },
      {
        type: "p",
        text: "En Dart puedes guardar una función en una variable, pasarla a otra función o devolverla. El tipo de una función se escribe como `bool Function(String)`: «una función que recibe un `String` y devuelve un `bool`».",
      },
      {
        type: "code",
        lang: "dart",
        code: `bool sinEspacios(String v) => !v.contains(' ');

// Recibe una lista de reglas y un valor; devuelve si cumple todas
bool cumpleTodas(List<bool Function(String)> reglas, String valor) {
  for (final regla in reglas) {
    if (!regla(valor)) return false;
  }
  return true;
}

void main() {
  print(cumpleTodas([sinEspacios, (v) => v.length >= 8], 'clave segura')); // false
}`,
        caption: "(v) => v.length >= 8 es una función anónima: no tiene nombre.",
      },
      {
        type: "term",
        term: "Función anónima",
        definition: "una función sin nombre que escribes justo donde la necesitas, como `(v) => v.length >= 8`. También se le dice lambda.",
      },
      {
        type: "check",
        question: "En `cumpleTodas([sinEspacios, ...], valor)`, ¿por qué `sinEspacios` va sin paréntesis?",
        options: [
          "Porque es un error de tipeo; debería ser `sinEspacios()`, y el analizador no lo detecta.",
          "Porque se pasa la función misma para que `cumpleTodas` la llame después; con paréntesis iría su resultado.",
          "Porque las funciones de una sola línea, escritas con `=>`, no llevan paréntesis cuando van dentro de una lista.",
        ],
        answer: 1,
        explanation: "Sin paréntesis pasas la función como valor; con paréntesis la ejecutas en ese momento. Pasar una función existente sin envolverla se llama tear-off.",
      },
      {
        type: "term",
        term: "Tear-off",
        definition: "usar el nombre de una función o método sin paréntesis para pasarlo como valor, por ejemplo `lista.forEach(print)` o `textos.map(int.parse)`.",
      },
      { type: "h2", text: "Closures: funciones que recuerdan" },
      {
        type: "p",
        text: "Si una función crea otra función, la de adentro puede usar las variables de la de afuera, incluso después de que la de afuera terminó. A eso se le llama closure. Con esto puedes fabricar reglas a medida.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una máquina de sellos. Configuras la máquina con «mínimo 8» y te da un sello que siempre aplica esa regla. Configuras otra con «mínimo 3» y te da otro sello. Cada sello recuerda su propio número, aunque la máquina ya se haya apagado.",
      },
      {
        type: "code",
        lang: "dart",
        code: `typedef Regla = String? Function(String valor); // null = sin error

Regla minimo(int n) {
  return (valor) => valor.length < n ? 'Mínimo $n caracteres' : null;
}

void main() {
  final paraClave = minimo(8);   // recuerda n = 8
  final paraUsuario = minimo(3); // recuerda n = 3
  print(paraClave('abc'));       // Mínimo 8 caracteres
  print(paraUsuario('abc'));     // null: está bien
}`,
        caption: "typedef le da un nombre corto a un tipo de función largo.",
      },
      {
        type: "p",
        text: "Cada llamada a `minimo` crea una función nueva que guarda su propio `n`. Así funcionan los validadores de formularios en Flutter: el campo recibe una función que devuelve un mensaje de error o `null` si todo está bien.",
      },
      {
        type: "try",
        prompt: "Escribe `Regla prohibe(String letra)` que devuelva una regla con el error «No uses $letra» si el valor contiene esa letra, o `null` si no. Después úsala para crear una regla que prohíba espacios.",
        answer: "`Regla prohibe(String letra) => (valor) => valor.contains(letra) ? 'No uses $letra' : null;` y luego `final sinEspacios = prohibe(' ');`. La función interna recuerda `letra` gracias a la closure.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico en Flutter: escribir `onPressed: guardar()` en lugar de `onPressed: guardar`. Con paréntesis, `guardar` se ejecuta al dibujar la pantalla y el botón recibe su resultado. Sin paréntesis, recibe la función para ejecutarla al tocarlo.",
      },
      {
        type: "check",
        question: "Creas tres funciones en un bucle `for (var i = 0; i < 3; i++) { fs.add(() => print(i)); }` y después llamas a cada una. ¿Qué se imprime en Dart?",
        options: [
          "3, 3 y 3, porque todas las funciones comparten la misma variable `i`.",
          "0, 1 y 2, porque en Dart cada vuelta del `for` tiene su propia `i`.",
          "Un error, porque `i` ya no existe cuando el bucle terminó.",
        ],
        answer: 1,
        explanation: "Dart crea una variable nueva en cada vuelta de un `for` con `var`, así que cada closure recuerda su propio valor. En el JavaScript antiguo con `var` pasaba lo contrario, por eso la pregunta confunde a quien viene de ahí.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las funciones como valores brillan sobre todo con colecciones: filtrar, transformar y sumar listas en una línea. Antes de eso, necesitas conocer las tres colecciones de Dart: `List`, `Set` y `Map`.",
      },
    ],
    keyTakeaways: [
      "En Dart una función es un valor: se guarda, se pasa y se devuelve.",
      "El tipo de una función se escribe `R Function(A)`; `typedef` le da un nombre corto.",
      "Sin paréntesis pasas la función (tear-off); con paréntesis la ejecutas.",
      "Una closure recuerda las variables del lugar donde se creó; cada vuelta de un `for` tiene su propia variable.",
    ],
  },
  {
    slug: "dart-list-set-y-map",
    title: "List, Set y Map",
    summary: "Las tres colecciones de Dart: cuándo usar List, Set o Map, cómo tiparlas y cómo leer un Map sin romper la null safety.",
    skillId: "dart",
    level: "principiante",
    minutes: 8,
    module: "Funciones y colecciones",
    objective: "elegir entre `List`, `Set` y `Map` para un problema, tiparlas bien y leer un `Map` sin romper la null safety.",
    blocks: [
      {
        type: "p",
        text: "Una app de delivery guarda los platos de un pedido en orden, las categorías que ya mostró sin repetir y el precio de cada producto según su código. Son tres problemas distintos y Dart tiene una colección para cada uno.",
      },
      {
        type: "term",
        term: "Colección",
        definition: "un valor que agrupa muchos valores, como una lista de compras. En Dart las principales son `List`, `Set` y `Map`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una `List` es una fila numerada de casilleros: importa el orden y puede haber repetidos. Un `Set` es una bolsa de figuritas sin repetidas: solo importa si tienes una o no. Un `Map` es una agenda de contactos: buscas por nombre (la clave) y encuentras el teléfono (el valor).",
      },
      { type: "h2", text: "Las tres en código" },
      {
        type: "code",
        lang: "dart",
        code: `void main() {
  final platos = <String>['Pizza', 'Empanada', 'Pizza'];  // List
  final vistas = <String>{'bebidas', 'postres'};          // Set
  final precios = <String, double>{'P1': 12.5, 'E2': 3.0}; // Map

  platos.add('Flan');
  print(platos[0]);                // Pizza: la posición empieza en 0
  print(platos.length);            // 4
  vistas.add('bebidas');           // ya estaba: no se agrega
  print(vistas.length);            // 2
  precios['F3'] = 4.2;             // agrega o reemplaza
}`,
        caption: "El tipo va entre < y >: <String> o <String, double>.",
      },
      {
        type: "term",
        term: "Genérico",
        definition: "un tipo que lleva otro tipo adentro entre `<` y `>`, como `List<String>`: «una lista de textos». Así Dart sabe qué hay dentro.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: `final vacia = {};` crea un **Map**, no un Set, y sin tipo queda como `Map<dynamic, dynamic>`, que desactiva los controles del analizador. Escribe siempre el tipo de las colecciones vacías: `<String>{}` para un Set, `<String, int>{}` para un Map.",
      },
      {
        type: "check",
        question: "Tienes los emails de 10.000 personas suscritas y, cada vez que alguien se registra, preguntas si su email ya estaba. ¿Qué colección conviene?",
        options: [
          "Una `List<String>`, porque guarda los emails en orden de registro y `contains` los encuentra.",
          "Un `Set<String>`, porque responde «¿está?» muy rápido y no admite repetidos.",
          "Un `Map<int, String>` con un número para cada email, para buscarlo por posición.",
        ],
        answer: 1,
        explanation: "`contains` en una lista revisa elemento por elemento: con 10.000 emails es lento. Un `Set` responde casi al instante sin importar el tamaño y, además, evita duplicados.",
      },
      { type: "h2", text: "Leer un Map con null safety" },
      {
        type: "p",
        text: "Cuando pides `precios['X9']`, la clave puede no existir. Por eso el resultado es `double?`, no `double`. Es la null safety de la lección 3 aplicada a colecciones: Dart te obliga a pensar qué haces si la clave falta.",
      },
      {
        type: "code",
        lang: "dart",
        code: `final precios = <String, double>{'P1': 12.5};
final contador = <String, int>{};

final p = precios['X9'] ?? 0;          // 0.0 si no existe
print(precios.containsKey('P1'));      // true

// Contar apariciones: suma 1 o empieza en 1
for (final plato in ['Pizza', 'Flan', 'Pizza']) {
  contador[plato] = (contador[plato] ?? 0) + 1;
}
print(contador);                       // {Pizza: 2, Flan: 1}`,
      },
      {
        type: "try",
        prompt: "Con `final stock = <String, int>{'remera': 4};`, escribe cómo restar 1 al stock de «remera» y cómo mostrar el stock de «gorra» como 0 si no existe.",
        answer: "Para restar: `stock['remera'] = (stock['remera'] ?? 0) - 1;`. Para mostrar: `print(stock['gorra'] ?? 0);`. También existe `stock.update('remera', (n) => n - 1)`, que lanza un error si la clave no existe salvo que pases `ifAbsent`.",
      },
      { type: "h2", text: "Recorrer y elegir" },
      {
        type: "p",
        text: "Una lista o un set se recorre con `for (final x in coleccion)`. Un mapa, con `for (final MapEntry(:key, :value) in mapa.entries)` o con `mapa.forEach`. Un detalle útil: el `Map` de Dart recuerda el orden en que agregaste las claves.",
      },
      {
        type: "compare",
        caption: "Qué colección elegir",
        columns: ["Pregunta que responde", "Ejemplo"],
        rows: [
          { label: "List", values: ["¿Qué hay en la posición 3?", "Los platos de un pedido, en orden"] },
          { label: "Set", values: ["¿Esto ya está?", "Emails suscritos, etiquetas sin repetir"] },
          { label: "Map", values: ["¿Qué valor tiene esta clave?", "Precio por código, stock por producto"] },
        ],
      },
      {
        type: "check",
        question: "Lees una línea con números separados por espacios, como `'3  1 4'` (con dos espacios entre el 3 y el 1). ¿Qué problema tiene `linea.split(' ')`?",
        options: [
          "Ninguno: `split` ignora los espacios repetidos y siempre devuelve `['3', '1', '4']`.",
          "Deja un texto vacío entre los dos espacios, que hay que descartar antes de convertir.",
          "No compila, porque `split` solo acepta comas o saltos de línea como separador, no espacios.",
        ],
        answer: 1,
        explanation: "`split(' ')` corta en cada espacio, así que dos espacios seguidos dejan un `''` en el medio. Descártalo con `where((p) => p.isNotEmpty)` o corta con `split(RegExp(r'\\s+'))` después de `trim()`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes resolver el ejercicio de mínimo, máximo y promedio. En la próxima lección vas a construir colecciones con `if` y `for` adentro y a transformarlas en una línea con `map`, `where` y `fold`.",
      },
    ],
    keyTakeaways: [
      "`List` guarda en orden y admite repetidos; `Set` no repite y responde «¿está?» rápido; `Map` busca por clave.",
      "Escribe el tipo de las colecciones vacías: `{}` sin tipo es un `Map<dynamic, dynamic>`.",
      "Leer un `Map` devuelve un tipo con `?`, porque la clave puede faltar: combínalo con `??`.",
      "El `Map` de Dart conserva el orden en que agregaste las claves.",
    ],
    practice: ["dart-estadisticas-basicas"],
  },
  {
    slug: "dart-transformar-colecciones",
    title: "Construir y transformar colecciones",
    summary: "Construye listas con collection if, for y spread, y transforma datos con map, where, fold y sort sin caer en la trampa de la evaluación perezosa.",
    skillId: "dart",
    level: "principiante",
    minutes: 9,
    module: "Funciones y colecciones",
    objective: "construir colecciones con collection `if`/`for` y spread, y transformarlas con `map`, `where`, `fold` y `sort` sin caer en la trampa de la evaluación perezosa.",
    blocks: [
      {
        type: "p",
        text: "Tienes la lista de pedidos del día y te piden tres cosas: los nombres de los clientes que gastaron más de 50, el total facturado y la lista ordenada de mayor a menor. Con bucles son quince líneas. Con las herramientas de esta lección son tres.",
      },
      { type: "h2", text: "Construir con if, for y spread" },
      {
        type: "p",
        text: "Dentro de los corchetes de una lista puedes poner `if` y `for`. Así describes qué contiene la lista en lugar de ir agregando elementos uno por uno. Es exactamente como se arman las pantallas en Flutter.",
      },
      {
        type: "code",
        lang: "dart",
        code: `List<String> menu({required bool esAdmin, List<String>? extras}) => [
      'Inicio',
      if (esAdmin) 'Administración',   // solo si se cumple
      ...?extras,                      // agrega todos, si extras no es null
      for (final n in [1, 2]) 'Atajo $n',
    ];

void main() {
  print(menu(esAdmin: false, extras: ['Ayuda']));
  // [Inicio, Ayuda, Atajo 1, Atajo 2]
}`,
      },
      {
        type: "term",
        term: "Spread (`...`)",
        definition: "el operador que «desparrama» los elementos de una colección dentro de otra. `...?` hace lo mismo pero ignora la colección si es `null`.",
      },
      {
        type: "check",
        question: "¿Qué lista produce `[0, if (false) 1, ...[2, 3], for (final x in [4]) x * 10]`?",
        options: [
          "`[0, 1, 2, 3, 40]`",
          "`[0, 2, 3, 40]`",
          "`[0, [2, 3], 40]`",
        ],
        answer: 1,
        explanation: "El `if (false)` no agrega nada, el spread suelta 2 y 3 sueltos (no como una lista adentro) y el `for` agrega 4 × 10.",
      },
      { type: "h2", text: "Transformar con map, where y fold" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una línea de producción. `where` es el control de calidad que deja pasar solo algunas piezas; `map` es la máquina que transforma cada pieza en otra cosa; `fold` es la caja del final que junta todo en un solo resultado, como un total.",
      },
      {
        type: "code",
        lang: "dart",
        code: `final pedidos = [
  (cliente: 'Ana', total: 120.0),
  (cliente: 'Beto', total: 40.0),
  (cliente: 'Caro', total: 60.0),
];

final grandes = pedidos.where((p) => p.total > 50).map((p) => p.cliente).toList();
final suma = pedidos.fold(0.0, (acumulado, p) => acumulado + p.total);
final ordenados = [...pedidos]..sort((a, b) => b.total.compareTo(a.total));

print(grandes);                  // [Ana, Caro]
print(suma);                     // 220.0
print(ordenados.first.cliente);  // Ana`,
        caption: "Cada pedido es un record: lo vas a ver a fondo en el módulo de Dart moderno.",
      },
      {
        type: "list",
        items: [
          "`where(condición)` deja pasar los elementos que la cumplen.",
          "`map(función)` transforma cada elemento.",
          "`fold(inicial, función)` va acumulando hasta dar un solo valor.",
          "`any` y `every` preguntan si alguno o todos cumplen algo; `firstWhere` busca el primero.",
        ],
      },
      {
        type: "p",
        text: "`sort` ordena la lista original y no devuelve nada. Por eso el ejemplo copia primero con `[...pedidos]` y usa `..`, el operador cascada, que aplica `sort` y devuelve la lista copiada. `compareTo` devuelve negativo, cero o positivo, y `b` antes de `a` ordena de mayor a menor.",
      },
      {
        type: "try",
        prompt: "Con la misma lista `pedidos`, escribe una línea que diga si algún pedido es menor a 50 y otra que calcule el promedio de los totales.",
        answer: "`final hayChicos = pedidos.any((p) => p.total < 50);` da `true`. El promedio: `final promedio = pedidos.fold(0.0, (a, p) => a + p.total) / pedidos.length;`, que da 73.33… Ojo: si la lista está vacía, dividirías por cero y obtendrías `NaN`.",
      },
      { type: "h2", text: "La trampa de lo perezoso" },
      {
        type: "term",
        term: "Evaluación perezosa",
        definition: "cuando un cálculo no se hace al escribirlo, sino recién cuando alguien pide el resultado, y se repite cada vez que lo vuelve a pedir.",
      },
      {
        type: "p",
        text: "`map` y `where` no devuelven una lista: devuelven un `Iterable`, una receta que se ejecuta al recorrerla. Si la recorres dos veces, la función corre dos veces. Si esa función es lenta o tiene efectos, como llamar a una API, lo vas a notar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: guardar `final caros = productos.where(...)` y recorrerlo en tres lugares distintos. El filtro se ejecuta tres veces. Si vas a reutilizar el resultado, materialízalo con `.toList()` o `.toSet()`.",
      },
      {
        type: "check",
        question: "Comparas dos listas con `==`: `[1, 2] == [1, 2]`. ¿Qué devuelve y por qué?",
        options: [
          "`true`, porque tienen los mismos elementos en el mismo orden.",
          "`false`, porque `==` en listas compara si son el mismo objeto, no su contenido.",
          "Un error, porque las listas no se pueden comparar con `==`; hay que usar `compareTo`.",
        ],
        answer: 1,
        explanation: "Las colecciones de Dart comparan identidad: dos listas distintas con el mismo contenido no son iguales. Para comparar contenido usa `ListEquality` del paquete `collection`, o datos que comparan por valor, como los records.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora usaste los tipos que trae Dart. En el próximo módulo vas a crear los tuyos con clases, para que un `Producto` o un `Pedido` tengan sus propios datos y reglas.",
      },
    ],
    keyTakeaways: [
      "Con `if`, `for` y `...` dentro de un literal describes qué contiene una colección.",
      "`where` filtra, `map` transforma y `fold` acumula un solo resultado.",
      "`map` y `where` son perezosos: usa `toList()` si vas a recorrer el resultado más de una vez.",
      "`sort` modifica la lista original; ordena una copia si necesitas conservarla.",
    ],
  },
];

export default lessons;
