import type { Lesson } from "../../types";

/** C++ (formato guiado), lecciones 1–8: primeros pasos y la biblioteca estándar. Plan: docs/curriculum/cpp.md */
const lessons: Lesson[] = [
  {
    slug: "cpp-que-es-y-tu-primer-programa",
    title: "Qué es C++ y tu primer programa",
    summary: "Qué es C++, dónde se usa y cómo un archivo de texto se convierte en un programa: el compilador, g++ y tu primer Hola mundo.",
    skillId: "cpp",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué hace un compilador, compilar tu primer programa con `g++` y leer cada una de sus partes.",
    blocks: [
      {
        type: "p",
        text: "Un videojuego tiene que dibujar la pantalla 60 veces por segundo. Un sistema de la bolsa compra y vende en millonésimas de segundo. El freno ABS de un auto corre en un chip diminuto con muy poca memoria. En los tres casos, cada instrucción y cada byte cuentan.",
      },
      {
        type: "p",
        text: "Para ese tipo de software se usa mucho **C++**: un lenguaje que te deja controlar la memoria y el procesador casi como en el nivel más bajo, pero con herramientas para escribir código ordenado. Navegadores como Chrome, motores como Unreal y bases de datos como MySQL están escritos, en gran parte, en C++.",
      },
      {
        type: "term",
        term: "Compilador",
        definition: "el programa que lee tu código (texto) y lo traduce a instrucciones que el procesador entiende directamente. En C++ los más usados son GCC (`g++`), Clang (`clang++`) y MSVC.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un libro traducido. Un intérprete simultáneo traduce mientras hablas, cada vez. Un traductor de libros trabaja una sola vez y entrega el libro listo para leer. C++ funciona como el traductor de libros: compilas una vez y obtienes un archivo que corre solo, rápido, sin traductor al lado. A cambio, si cambias una frase, hay que volver a traducir.",
      },
      { type: "h2", text: "Del texto al programa" },
      {
        type: "p",
        text: "Escribes tu código en un archivo `.cpp`. El compilador lo revisa: si encuentra un error, se detiene y te dice en qué línea. Si todo está bien, genera un **ejecutable**: un archivo con código máquina para tu sistema operativo y tu procesador.",
      },
      {
        type: "diagram",
        caption: "Compilas una vez; el ejecutable corre sin necesitar el compilador ni el código fuente.",
        layout: "flow",
        nodes: [
          { label: "hola.cpp", sub: "tu código" },
          { label: "g++", sub: "revisa y traduce", highlight: true },
          { label: "hola", sub: "ejecutable" },
          { label: "Programa corriendo" },
        ],
      },
      {
        type: "term",
        term: "Ejecutable",
        definition: "el archivo que produce el compilador y que puedes abrir como cualquier programa. Solo sirve para el sistema y el tipo de procesador para el que se compiló.",
      },
      {
        type: "check",
        question: "Compilaste tu programa en una laptop con Linux y obtuviste el ejecutable `hola`. Tu compañera usa Windows. ¿Qué necesita para correrlo?",
        options: [
          "Nada: el mismo ejecutable corre en cualquier sistema, porque C++ es un lenguaje portable.",
          "Compilar el código en Windows (o con un compilador que genere ejecutables para Windows).",
          "Instalar una máquina virtual de C++, como la de Java, que ejecute el archivo `hola` en Windows.",
        ],
        answer: 1,
        explanation: "C++ no tiene máquina virtual: el ejecutable contiene instrucciones para un sistema y un procesador concretos. Para otro sistema hay que compilar de nuevo. El código fuente sí puede ser el mismo.",
      },
      { type: "h2", text: "Tu primer programa" },
      {
        type: "code",
        lang: "cpp",
        code: `// Archivo: hola.cpp
#include <iostream>   // trae std::cout para escribir en pantalla
#include <string>

int main() {
    std::string nombre = "Ana";
    std::cout << "Hola, " << nombre << '\\n';
    return 0;         // 0 significa «terminó bien»
}`,
        caption: "Todo programa de C++ empieza a ejecutarse en la función main.",
      },
      {
        type: "list",
        items: [
          "`#include <iostream>` suma al programa una parte de la biblioteca estándar: la que escribe y lee texto.",
          "`int main()` es el punto de entrada. Devuelve un número entero al sistema: `0` es éxito.",
          "`std::` indica que `cout` y `string` vienen de la biblioteca estándar.",
          "`<<` empuja cada dato hacia la pantalla, en orden. `'\\n'` es un salto de línea.",
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `g++ -std=c++20 -Wall -Wextra hola.cpp -o hola
./hola
# Hola, Ana`,
        caption: "Compilar y ejecutar en la terminal (en Windows, el ejecutable se llama hola.exe).",
      },
      {
        type: "p",
        text: "`-std=c++20` elige la versión del lenguaje. C++ se actualiza cada tres años (C++11, 14, 17, 20, 23, 26), y en esta ruta vas a usar C++20 con algunas piezas de C++23. `-Wall -Wextra` activa las **advertencias**: avisos de cosas que compilan pero probablemente son errores. Déjalas siempre encendidas.",
      },
      {
        type: "try",
        prompt: "Si tienes un compilador a mano (o un sitio como Compiler Explorer), cambia el nombre por el tuyo, borra el `;` después de `nombre` y compila. ¿Qué pasa?",
        answer: "El compilador se niega a generar el ejecutable y muestra un error del tipo «expected ';'» con el número de línea. Ese es el gran aliado de C++: muchos errores aparecen antes de ejecutar nada. Lee siempre el primer error del listado; los siguientes suelen ser consecuencia de ese.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: cambiar el código y ejecutar el programa viejo. Si no vuelves a compilar, el ejecutable sigue siendo el anterior. Compila siempre antes de probar.",
      },
      {
        type: "check",
        question: "Tu programa compila, pero el compilador muestra «warning: unused variable 'total'». ¿Qué conviene hacer?",
        options: [
          "Nada: si compila, está bien, y las advertencias son solo sugerencias de estilo.",
          "Revisarlo: una advertencia suele señalar un error real, como un cálculo sin usar.",
          "Quitar `-Wall` de la compilación para que deje de mostrar mensajes que no son errores.",
        ],
        answer: 1,
        explanation: "Las advertencias no detienen la compilación, pero muchas veces apuntan a un bug. En equipos profesionales se suelen tratar como errores (`-Werror`) para que nadie las ignore.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes un programa que corre. En la próxima lección vas a guardar datos en variables y vas a ver algo que en C++ importa más que en otros lenguajes: qué tamaño tiene cada número y qué pasa cuando no entra.",
      },
    ],
    keyTakeaways: [
      "C++ se usa donde la velocidad y el control de la memoria importan: juegos, navegadores, sistemas embebidos, finanzas.",
      "El compilador traduce tu código una vez a un ejecutable para un sistema y un procesador concretos.",
      "Todo programa empieza en `main`; `std::cout << …` escribe en pantalla.",
      "Compila con `-std=c++20 -Wall -Wextra` y trata las advertencias como posibles errores.",
    ],
  },
  {
    slug: "cpp-variables-tipos-e-inicializacion",
    title: "Variables, tipos e inicialización",
    summary: "Tipos numéricos de C++, qué pasa cuando un número no entra, por qué inicializar con llaves y cuándo usar auto.",
    skillId: "cpp",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "elegir el tipo numérico adecuado para un dato, inicializar con llaves y evitar el desbordamiento y las variables sin valor.",
    blocks: [
      {
        type: "p",
        text: "Una app de pagos suma los montos de todas las ventas del día. Durante meses funciona bien. Un día de ofertas, el total aparece negativo: miles de millones de pesos se convirtieron en un número absurdo. Nadie tocó el código. El problema es que el total ya no entraba en el tipo de variable elegido.",
      },
      {
        type: "term",
        term: "Tipo",
        definition: "lo que le dice al compilador qué clase de dato guarda una variable (número entero, decimal, texto…) y cuánta memoria ocupa. En C++ cada variable tiene un tipo fijo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el cuentakilómetros de un auto viejo con cinco dígitos. Al pasar de 99.999 vuelve a 00.000. Cada tipo entero de C++ es un cuentakilómetros con una cantidad fija de dígitos. La diferencia peligrosa: en los enteros con signo (los que admiten negativos), pasarse no vuelve a cero de forma prolija. El estándar dice que el resultado es **indefinido** y puede pasar cualquier cosa.",
      },
      { type: "h2", text: "Los tipos que vas a usar a diario" },
      {
        type: "compare",
        caption: "Tipos básicos y para qué sirve cada uno",
        columns: ["Para qué", "Tamaño típico"],
        rows: [
          { label: "`int`", values: ["Enteros comunes: contadores, edades.", "32 bits: hasta unos 2.100 millones."] },
          { label: "`long long`", values: ["Enteros grandes: sumas de muchos valores.", "Al menos 64 bits."] },
          { label: "`double`", values: ["Decimales aproximados: distancias, promedios. No para dinero exacto.", "64 bits, unos 15 dígitos de precisión."] },
          { label: "`bool`", values: ["Verdadero o falso: `true` / `false`.", "Normalmente 1 byte."] },
          { label: "`std::size_t`", values: ["Tamaños e índices de contenedores. Sin signo: nunca negativo.", "64 bits en sistemas actuales."] },
        ],
      },
      {
        type: "p",
        text: "Los tamaños se miden en **bits** (dígitos binarios, 0 o 1): con 32 bits caben unos 4.300 millones de valores, la mitad negativos. El estándar solo garantiza mínimos: `int` tiene al menos 16 bits, aunque casi siempre son 32. Cuando el tamaño exacto importa, por ejemplo en un archivo binario o un protocolo de red, usa los tipos de `<cstdint>`: `std::int32_t`, `std::int64_t`, `std::uint8_t`.",
      },
      {
        type: "check",
        question: "Vas a sumar 200.000 montos que pueden llegar a un billón cada uno. ¿Qué tipo eliges para el total?",
        options: [
          "`int`, porque es el entero normal y crece solo cuando el número no entra.",
          "`long long` o `std::int64_t`, porque el total puede superar los 2.100 millones.",
          "`double`, porque es el número más grande y además conserva los centavos exactos.",
        ],
        answer: 1,
        explanation: "Un `int` de 32 bits se desborda enseguida. `double` admite números enormes, pero pierde precisión en los dígitos finales: mal negocio para sumas exactas. Un entero de 64 bits es lo correcto.",
      },
      { type: "h2", text: "Inicializar siempre, y con llaves" },
      {
        type: "p",
        text: "En C++, una variable local de tipo numérico declarada sin valor (`int x;`) **no vale cero**: contiene lo que hubiera en esa memoria. Leerla es un error grave. La regla es simple: dale valor siempre al declararla.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <cstdint>

int main() {
    int a = 3.7;            // compila: se trunca a 3 en silencio
    // int b{3.7};          // error de compilación: perdería datos
    long long total{0};     // inicialización con llaves
    std::int64_t monto{1'000'000'000'000};   // ' separa miles
    auto cantidad = 42;     // auto deduce int a partir del valor
    auto precio = 19.99;    // double
    const double iva{0.21}; // const: nunca cambia
    // iva = 0.10;          // error: es const
}`,
        caption: "Las llaves impiden conversiones que pierden datos.",
      },
      {
        type: "term",
        term: "Inicialización con llaves",
        definition: "darle el primer valor a una variable con `{}`, como `int x{5};`. Si el valor no entra exacto en el tipo, el compilador da error en lugar de recortarlo.",
      },
      {
        type: "p",
        text: "`auto` le pide al compilador que deduzca el tipo a partir del valor. Es cómodo y obliga a inicializar. Úsalo cuando el tipo es obvio; escribe el tipo cuando le aporta información a quien lee, como en `long long total{0}`. `const` marca algo que no cambia: si lo intentas, el compilador te frena.",
      },
      {
        type: "try",
        prompt: "Predice qué guarda cada variable: `int x = 7 / 2;`, `double y = 7 / 2;` y `double z = 7.0 / 2;`.",
        answer: "`x` vale 3 y `y` vale 3.0: en los dos casos `7 / 2` es una división entre enteros, que descarta los decimales antes de guardar. Solo `z` vale 3.5, porque `7.0` es un `double` y la división pasa a ser decimal. Es uno de los errores más comunes al calcular promedios.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con los tipos sin signo como `std::size_t`: no existen los negativos. Si una lista está vacía (`v.size()` vale 0; las listas llegan en la lección 6), `v.size() - 1` no da -1 sino un número enorme. Antes de restar a un tamaño, comprueba que no sea cero.",
      },
      {
        type: "check",
        question: "Un compañero escribió `int contador; contador++;` y en su computadora funciona. ¿Cuál es el problema?",
        options: [
          "Ninguno: en C++ los enteros sin inicializar empiezan siempre en cero, como en Java.",
          "Que `contador` no tiene valor inicial: leerlo es comportamiento indefinido, aunque aquí funcione.",
          "Que `++` no funciona con `int` y hay que escribir `contador = contador + 1` para que sea portable.",
        ],
        answer: 1,
        explanation: "Las variables locales numéricas no se inicializan solas. Que funcione en una máquina es casualidad. Escribe `int contador{0};` y el problema desaparece.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con variables y tipos ya puedes guardar datos. Ahora toca que el programa los lea del teclado o de un archivo, tome decisiones y repita trabajo: `std::cin`, `if` y los bucles.",
      },
    ],
    keyTakeaways: [
      "Cada tipo tiene un tamaño fijo; si un entero con signo se desborda, el resultado es indefinido.",
      "Usa `long long` o los tipos de `<cstdint>` cuando los valores pueden ser grandes o el tamaño importa.",
      "Inicializa siempre al declarar; las llaves impiden conversiones con pérdida.",
      "`auto` deduce el tipo y `const` impide cambios por accidente.",
    ],
  },
  {
    slug: "cpp-decisiones-bucles-y-entrada",
    title: "Decisiones, bucles y leer datos",
    summary: "Lee datos con std::cin, decide con if y switch, repite con for y while y recorre colecciones con el for de rango.",
    skillId: "cpp",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "leer datos con `std::cin`, tomar decisiones con `if` y `switch` y repetir trabajo con `for` y `while`.",
    blocks: [
      {
        type: "p",
        text: "Un supermercado exporta las ventas del día a un archivo de texto: una línea con la cantidad y después todos los montos. Quieres un programa que lo lea y diga cuál fue la venta más chica, la más grande y el total. Para eso necesitas tres cosas: leer datos, decidir y repetir.",
      },
      { type: "h2", text: "Leer con std::cin" },
      {
        type: "p",
        text: "`std::cin` es la **entrada estándar**: lo que se escribe en el teclado o lo que le pasas al programa desde un archivo. El operador `>>` lee el siguiente dato y lo convierte al tipo de la variable, saltando espacios y saltos de línea.",
      },
      {
        type: "term",
        term: "Entrada estándar",
        definition: "el canal por el que un programa recibe texto: por defecto el teclado, pero también un archivo si ejecutas `./programa < datos.txt`.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <iostream>

int main() {
    int n{0};
    std::cin >> n;                  // primer dato: la cantidad
    long long total{0};
    for (int i = 0; i < n; ++i) {   // se repite n veces
        long long monto{0};
        std::cin >> monto;
        total += monto;
    }
    std::cout << total << '\\n';
}`,
        caption: "Lee una cantidad y suma esa cantidad de montos.",
      },
      {
        type: "p",
        text: "El `for` tiene tres partes separadas por `;`: dónde empieza (`int i = 0`), mientras qué condición sigue (`i < n`) y qué hace al final de cada vuelta (`++i`, sumar uno). `total += monto` es lo mismo que `total = total + monto`.",
      },
      {
        type: "check",
        question: "El archivo dice `3` en la primera línea y después `10 20 30`. ¿Cuántas veces se ejecuta el cuerpo del `for` y qué imprime?",
        options: [
          "4 veces, porque cuenta también la primera línea; imprime 63.",
          "3 veces, con `i` valiendo 0, 1 y 2; imprime 60.",
          "3 veces, con `i` valiendo 1, 2 y 3; imprime 60.",
        ],
        answer: 1,
        explanation: "La primera lectura (`std::cin >> n`) está fuera del bucle. Después, `i` arranca en 0 y el bucle sigue mientras `i < 3`: vale 0, 1 y 2. Contar desde 0 es la costumbre en C++.",
      },
      { type: "h2", text: "Decidir con if y switch" },
      {
        type: "code",
        lang: "cpp",
        code: `if (monto < minimo) {
    minimo = monto;
} else if (monto > maximo) {
    maximo = monto;
}

char opcion{'a'};
switch (opcion) {
    case 'a': std::cout << "Alta\\n"; break;
    case 'b': std::cout << "Baja\\n"; break;
    default:  std::cout << "Opción inválida\\n";
}`,
      },
      {
        type: "p",
        text: "`if` evalúa una condición y ejecuta un bloque si es verdadera. Las comparaciones son `<`, `>`, `<=`, `>=`, `==` (igual) y `!=` (distinto); se combinan con `&&` (y), `||` (o) y `!` (no). `switch` elige entre valores fijos de un entero o un carácter.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos errores clásicos. Primero, `if (x = 5)` asigna en lugar de comparar: se escribe `==`. Segundo, olvidar `break` en un `switch` hace que se ejecute también el caso siguiente. `-Wall` te avisa de ambos: otra razón para no apagarlo.",
      },
      { type: "h2", text: "while y el for de rango" },
      {
        type: "p",
        text: "Cuando no sabes cuántos datos vienen, usa `while`: `while (std::cin >> x)` sigue leyendo mientras haya datos válidos, porque la lectura devuelve falso al llegar al final o ante algo que no es un número. Para recorrer una colección completa existe el **for de rango**: `for (int x : numeros)` visita cada elemento sin manejar índices.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <iostream>
#include <string>

int main() {
    std::string linea;
    int vacias{0};
    while (std::getline(std::cin, linea)) {   // lee línea por línea
        if (linea.empty()) ++vacias;
    }
    std::cout << vacias << " líneas vacías\\n";
}`,
        caption: "`std::getline` lee una línea entera, con espacios incluidos; `>>` se detiene en el primer espacio.",
      },
      {
        type: "try",
        prompt: "Piensa cómo encontrarías el mínimo de los montos. ¿Con qué valor inicial arrancarías la variable `minimo`?",
        answer: "Lo más seguro es usar el primer monto leído como mínimo y máximo iniciales, y comparar desde el segundo. Arrancar en 0 falla si todos los montos son positivos (el mínimo quedaría 0). Otra opción es `std::numeric_limits<long long>::max()` de `<limits>`, el mayor valor posible del tipo.",
      },
      {
        type: "check",
        question: "Necesitas leer nombres completos como «Ana María López», uno por línea. ¿Qué usas?",
        options: [
          "`std::cin >> nombre`, porque lee texto hasta el final de la línea que escribiste.",
          "`std::getline(std::cin, nombre)`, que lee la línea completa con sus espacios.",
          "Un `switch` sobre cada letra que lees, para detectar dónde termina cada nombre.",
        ],
        answer: 1,
        explanation: "`>>` corta en el primer espacio: leería solo «Ana». `getline` lee hasta el salto de línea. Ojo si mezclas ambos: después de un `>>`, el salto de línea pendiente hace que el siguiente `getline` lea una línea vacía.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si lees cientos de miles de datos, agrega al inicio de `main` la línea `std::ios::sync_with_stdio(false);`. Desconecta `cin` del sistema de entrada de C y acelera mucho la lectura. Es habitual en ejercicios con entradas grandes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes resolver el ejercicio del supermercado. Cuando el programa crece, meter todo en `main` se vuelve inmanejable. En la próxima lección vas a dividirlo en funciones y vas a ver cómo pasarles datos sin copias innecesarias.",
      },
    ],
    keyTakeaways: [
      "`std::cin >> x` lee el siguiente dato; `std::getline` lee una línea completa.",
      "`while (std::cin >> x)` lee hasta que se acaban los datos.",
      "`for` clásico para contar; for de rango para recorrer cada elemento de una colección.",
      "Compara con `==`, no con `=`, y no olvides `break` en cada caso de un `switch`.",
    ],
    practice: ["cpp-minimo-maximo-suma"],
  },
  {
    slug: "cpp-funciones-referencias-y-const",
    title: "Funciones, referencias y const",
    summary: "Divide tu programa en funciones y decide cómo pasar cada parámetro: por valor, por referencia o por referencia constante.",
    skillId: "cpp",
    level: "principiante",
    minutes: 9,
    module: "Primeros pasos",
    objective: "escribir funciones y decidir si cada parámetro conviene pasarlo por valor, por referencia o por referencia constante.",
    blocks: [
      {
        type: "p",
        text: "Tu programa de ventas calcula el IVA en tres lugares distintos. Un día cambia la fórmula y la corriges en dos lugares, pero te olvidas del tercero. Las **funciones** evitan eso: escribes el cálculo una vez, le pones nombre y lo usas donde haga falta.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <iostream>

// tipo de retorno, nombre, parámetros
double con_iva(double neto, double tasa) {
    return neto * (1 + tasa);
}

int main() {
    double precio = con_iva(100.0, 0.21);   // 121
    std::cout << precio << '\\n';
}`,
        caption: "Una función recibe parámetros y devuelve un valor con return.",
      },
      {
        type: "p",
        text: "La primera línea dice qué devuelve (`double`), cómo se llama y qué recibe. Si una función no devuelve nada, su tipo de retorno es `void`. En C++ una función tiene que estar **declarada antes** de usarse: por eso `con_iva` aparece arriba de `main`.",
      },
      { type: "h2", text: "Por valor: la función recibe una copia" },
      {
        type: "p",
        text: "Por defecto, C++ pasa **copias**. Si la función cambia su parámetro, el original no se entera. Para un `int` o un `double` es perfecto: copiarlos es gratis. Para un texto de un millón de caracteres, copiarlo en cada llamada es un desperdicio.",
      },
      {
        type: "term",
        term: "Referencia",
        definition: "un segundo nombre para una variable que ya existe. Se escribe con `&` después del tipo (`int& r = x;`). Todo lo que hagas con `r` se lo haces a `x`, sin copiar nada.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Pasar por valor es darle a alguien una fotocopia de un documento: puede rayarla y tu original queda intacto, pero fotocopiar 500 páginas lleva tiempo. Pasar por referencia es prestarle el original: no hay que copiar nada, pero puede rayarlo. Pasar por referencia constante es prestarlo dentro de un folio cerrado: lo puede leer, no escribir.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <string>

void aplicar_descuento(double& precio) {   // referencia: modifica el original
    precio *= 0.9;
}

std::size_t contar_vocales(const std::string& texto) {  // lee sin copiar
    std::size_t n{0};
    for (char c : texto)
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') ++n;
    return n;
}`,
      },
      {
        type: "check",
        question: "Escribes `void duplicar(int x) { x = x * 2; }` y llamas `duplicar(n)` con `n` valiendo 5. ¿Cuánto vale `n` después?",
        options: [
          "10, porque la función lo duplicó al recibirlo.",
          "5, porque la función trabajó sobre una copia.",
          "Da error de compilación porque `x` no se devuelve.",
        ],
        answer: 1,
        explanation: "Sin `&`, `x` es una copia de `n`. Para modificar el original haría falta `int& x`, aunque muchas veces es más claro devolver el resultado: `int duplicar(int x) { return x * 2; }`.",
      },
      { type: "h2", text: "La regla para elegir" },
      {
        type: "compare",
        caption: "Cómo pasar cada parámetro",
        columns: ["Ejemplo", "Cómo pasarlo"],
        rows: [
          { label: "Tipo barato", values: ["`int`, `double`, `char`, `bool`", "Por valor: `int x`"] },
          { label: "Tipo caro que solo lees", values: ["`std::string`, `std::vector`", "Referencia constante: `const std::string& s`"] },
          { label: "La función debe modificarlo", values: ["Un parámetro de salida", "Referencia: `double& precio` (o mejor, devolver el valor)"] },
        ],
      },
      {
        type: "term",
        term: "const",
        definition: "una promesa que el compilador hace cumplir: lo marcado como `const` no se modifica a través de ese nombre. Si lo intentas, no compila.",
      },
      {
        type: "p",
        text: "Hay un pariente de `const` que se usa mucho: `constexpr`. Indica que un valor o una función **pueden calcularse al compilar**. Así, `constexpr int segundos_por_dia = 24 * 60 * 60;` no cuesta nada al ejecutar, y `static_assert` te deja comprobar cosas en ese momento.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `constexpr int cuadrado(int x) { return x * x; }

static_assert(cuadrado(12) == 144);   // se verifica al compilar

constexpr int lado = 5;
int area[cuadrado(lado)];             // tamaño fijo calculado al compilar`,
      },
      {
        type: "try",
        prompt: "Escribe la firma (solo la primera línea) de una función que recibe la lista de nombres de una clase (`std::vector<std::string>`) y devuelve cuántos empiezan con «A».",
        answer: "`int contar_con_a(const std::vector<std::string>& nombres)`. La lista puede ser grande y la función solo la lee: referencia constante. Devuelve un `int` (o `std::size_t`) con el resultado en lugar de modificar un parámetro.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca devuelvas una referencia a una variable local: `const std::string& f() { std::string s = \"hola\"; return s; }` compila, pero `s` se destruye al salir de la función y quien la use lee memoria que ya no existe. Devuelve por valor: C++ lo hace eficiente, como verás más adelante.",
      },
      {
        type: "check",
        question: "Una función recibe un `std::vector<int>` con un millón de lecturas de un sensor y calcula el promedio. ¿Cuál es la mejor firma?",
        options: [
          "`double promedio(std::vector<int> lecturas)`",
          "`double promedio(const std::vector<int>& lecturas)`",
          "`double promedio(std::vector<int>& lecturas)`",
        ],
        answer: 1,
        explanation: "La primera copia el millón de números en cada llamada. La tercera evita la copia, pero permite modificar las lecturas por accidente y no acepta un vector `const`. La referencia constante evita la copia y deja clara la intención.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con funciones, tu programa ya se organiza mejor. El siguiente paso es repartirlo en varios archivos, como en cualquier proyecto real, y entender los errores del enlazador que desconciertan a casi todo el que empieza con C++.",
      },
    ],
    keyTakeaways: [
      "Una función se declara antes de usarse: tipo de retorno, nombre y parámetros.",
      "Por defecto C++ pasa copias: ideal para tipos baratos como `int` o `double`.",
      "Para tipos caros que solo lees, usa `const T&`; para modificar el original, `T&`.",
      "`constexpr` y `static_assert` mueven cálculos y comprobaciones al momento de compilar.",
    ],
  },
  {
    slug: "cpp-archivos-headers-y-enlazado",
    title: "Varios archivos: headers y enlazado",
    summary: "Reparte un programa en .hpp y .cpp, entiende qué hacen el preprocesador y el enlazador y resuelve undefined reference.",
    skillId: "cpp",
    level: "principiante",
    minutes: 9,
    module: "Primeros pasos",
    objective: "repartir un programa en archivos `.hpp` y `.cpp` y diagnosticar los errores `undefined reference` y `multiple definition`.",
    blocks: [
      {
        type: "p",
        text: "Tu programa de ventas ya tiene 2.000 líneas en un solo archivo. Cada cambio obliga a recompilarlo todo, dos personas no pueden trabajar sin pisarse y encontrar una función es una odisea. Los proyectos de C++ se reparten en muchos archivos, y para eso hay que entender cómo los une el compilador.",
      },
      {
        type: "term",
        term: "Header (archivo de cabecera)",
        definition: "un archivo `.hpp` (o `.h`) con las **declaraciones**: qué funciones y tipos existen y cómo se usan, sin su código. Los demás archivos lo incluyen con `#include`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el menú de un restaurante y la cocina. El menú (header) dice qué platos hay y con qué vienen. La cocina (el `.cpp`) sabe cómo prepararlos. Quienes atienden las mesas (otros archivos) solo necesitan el menú para tomar pedidos. Al final, alguien tiene que conectar cada pedido con la cocina que lo prepara: ese es el **enlazador**.",
      },
      { type: "h2", text: "Declarar en el header, definir en el .cpp" },
      {
        type: "code",
        lang: "cpp",
        code: `// precios.hpp — el «menú»
#pragma once                  // evita incluirlo dos veces en el mismo archivo
double con_iva(double neto);  // declaración: existe, recibe y devuelve double

// precios.cpp — la «cocina»
#include "precios.hpp"
double con_iva(double neto) { return neto * 1.21; }   // definición

// main.cpp
#include <iostream>
#include "precios.hpp"
int main() { std::cout << con_iva(100) << '\\n'; }`,
        caption: "Tres archivos: uno declara, otro define y otro usa.",
      },
      {
        type: "p",
        text: "Una **declaración** dice que algo existe y cuál es su tipo. Una **definición** además le da el cuerpo. Puedes declarar muchas veces, pero cada función normal se define **una sola vez** en todo el programa. Las bibliotecas propias se incluyen con comillas (`\"precios.hpp\"`) y las estándar con ángulos (`<iostream>`).",
      },
      { type: "h2", text: "Cómo se arma el ejecutable" },
      {
        type: "diagram",
        caption: "Cada .cpp se compila por separado, sin ver a los demás; el enlazador une los pedazos al final.",
        layout: "flow",
        nodes: [
          { label: "Preprocesador", sub: "pega los #include" },
          { label: "Compilador", sub: "un .cpp a la vez" },
          { label: "Archivos .o", sub: "código + lista de faltantes" },
          { label: "Enlazador", sub: "conecta lo que falta", highlight: true },
          { label: "Ejecutable" },
        ],
      },
      {
        type: "term",
        term: "Unidad de traducción",
        definition: "un `.cpp` después de que el preprocesador pegó dentro el contenido de todos sus `#include`. Es lo que el compilador procesa de una vez, sin mirar los otros `.cpp`.",
      },
      {
        type: "p",
        text: "El preprocesador copia literalmente el contenido de cada header dentro del `.cpp`. Después el compilador traduce esa unidad a un **archivo objeto** (`.o`), que dice qué define y qué necesita de afuera. Al final, el **enlazador** (linker) junta todos los `.o` y conecta cada uso con su definición.",
      },
      {
        type: "code",
        lang: "bash",
        code: `g++ -std=c++20 -Wall -c precios.cpp -o precios.o   # solo compilar
g++ -std=c++20 -Wall -c main.cpp -o main.o
g++ main.o precios.o -o ventas                      # enlazar
# Si cambias solo precios.cpp, recompilas ese archivo y vuelves a enlazar.`,
      },
      {
        type: "check",
        question: "Compilas con `g++ main.cpp -o ventas` (te olvidaste de `precios.cpp`) y aparece `undefined reference to con_iva(double)`. ¿Qué significa?",
        options: [
          "Que hay un error de sintaxis en `main.cpp`, justo en la línea donde se llama a `con_iva`.",
          "Que el compilador vio la declaración (por el header), pero el enlazador no halló la definición.",
          "Que `con_iva` está definida dos veces, una en `main.cpp` y otra en el header que incluye.",
        ],
        answer: 1,
        explanation: "`main.cpp` compiló bien gracias a la declaración del header. El error es del enlazador: nadie le pasó el código de `con_iva`. Se arregla agregando `precios.cpp` al comando (o al proyecto de CMake, como verás después).",
      },
      { type: "h2", text: "La regla de una definición" },
      {
        type: "p",
        text: "Si escribes el cuerpo de `con_iva` directamente en el header y dos `.cpp` lo incluyen, cada uno tendrá su propia copia: el enlazador protesta con `multiple definition`. Es la **regla de una definición** (ODR, por sus siglas en inglés). Las excepciones son las funciones marcadas `inline`, las clases y los templates (moldes de código que verás en la lección 15), que pueden vivir en el header si son idénticos en todos lados.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`#pragma once` evita que un header se pegue dos veces dentro del **mismo** `.cpp`, pero no evita que dos `.cpp` distintos tengan su copia de una función definida en el header. Para eso: definición en el `.cpp`, o marcarla `inline`.",
      },
      {
        type: "try",
        prompt: "Tienes una función cortita `int doble(int x) { return 2 * x; }` y quieres dejarla en el header para que el compilador pueda optimizarla mejor. ¿Qué le agregas para no romper la regla de una definición?",
        answer: "La palabra `inline`: `inline int doble(int x) { return 2 * x; }`. Le dice al enlazador que puede haber varias copias idénticas y que se quede con una. Las funciones `constexpr` y las definidas dentro de una clase son `inline` automáticamente.",
      },
      {
        type: "p",
        text: "C++20 trajo los **módulos** (`export module precios;` e `import precios;`), que reemplazan a los headers: se compilan una sola vez, en lugar de pegarse como texto en cada `.cpp`. GCC, Clang y MSVC los soportan y CMake sabe manejarlos, pero la mayoría de los proyectos todavía usa headers, así que necesitas dominar ambos.",
      },
      {
        type: "check",
        question: "Cambiaste una línea en `precios.hpp`, que incluyen 40 archivos `.cpp`. ¿Por qué tarda tanto la siguiente compilación?",
        options: [
          "Porque el enlazador es lento y vuelve a revisar todas las bibliotecas del sistema cada vez.",
          "Porque el header se pega dentro de cada uno de esos 40 `.cpp`, y todos se recompilan.",
          "Porque al tocar un header hay que reinstalar el compilador y sus bibliotecas estándar.",
        ],
        answer: 1,
        explanation: "Incluir es copiar el texto. Si el header cambia, cambian las 40 unidades de traducción. Por eso conviene que los headers incluyan solo lo necesario y que los detalles vivan en los `.cpp`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cómo se arma un programa de C++. Ahora empieza lo que hace productivo al lenguaje: la biblioteca estándar. Primero, `std::vector` y `std::string`, los dos contenedores que vas a usar en casi cada archivo.",
      },
    ],
    keyTakeaways: [
      "El header declara (el «menú»); el `.cpp` define (la «cocina»).",
      "Cada `.cpp` se compila solo; el enlazador une los archivos objeto al final.",
      "`undefined reference`: falta una definición. `multiple definition`: hay más de una.",
      "Lo que se define en un header debe ser `inline`, una clase o un template.",
    ],
  },
  {
    slug: "cpp-vector-y-string",
    title: "vector y string: tus primeros contenedores",
    summary: "Guarda listas con std::vector y texto con std::string, elige entre [] y at, usa string_view y evita la invalidación.",
    skillId: "cpp",
    level: "principiante",
    minutes: 9,
    module: "La biblioteca estándar",
    objective: "usar `std::vector` y `std::string`, elegir entre `[]` y `at` y evitar referencias que quedan colgando cuando un vector crece.",
    blocks: [
      {
        type: "p",
        text: "Tu programa necesita guardar todas las temperaturas que manda un sensor durante el día. No sabes cuántas van a llegar: pueden ser cien o cien mil. Necesitas una lista que crezca sola y que te deje acceder a cualquier elemento por su posición.",
      },
      {
        type: "term",
        term: "Contenedor",
        definition: "un objeto de la biblioteca estándar que guarda una colección de elementos del mismo tipo y se encarga de su memoria: la pide cuando hace falta y la devuelve cuando ya no.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <iostream>
#include <vector>

int main() {
    std::vector<double> temps{21.5, 22.0, 23.1};  // tipo entre < >
    temps.push_back(24.3);          // agrega al final
    std::cout << temps.size() << '\\n';   // 4
    std::cout << temps[0] << '\\n';       // 21.5 (las posiciones empiezan en 0)
    for (double t : temps) std::cout << t << ' ';
    temps.clear();                  // vacía el vector
}`,
        caption: "`std::vector<T>` es una lista de elementos de tipo T que crece sola.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una fila de casilleros numerados y pegados. Encontrar el casillero 500 es inmediato: vas directo. Cuando se llenan, el vector consigue una fila más larga en otro lugar, muda todo y libera la vieja. Esa mudanza explica su gran trampa, que verás enseguida.",
      },
      { type: "h2", text: "[] o at: velocidad o red de seguridad" },
      {
        type: "p",
        text: "`v[i]` accede sin comprobar nada: si `i` está fuera del vector, lees memoria ajena y el programa puede seguir con datos basura o caerse. `v.at(i)` comprueba la posición y, si no existe, lanza una excepción que detiene el problema. En código que recibe índices de afuera, usa `at` o valida antes.",
      },
      {
        type: "check",
        question: "Un vector tiene 3 elementos. ¿Qué pasa con `v[3]`?",
        options: [
          "Devuelve el último elemento, porque `[]` ajusta el índice al tamaño del vector.",
          "Es comportamiento indefinido: lee fuera del vector y puede pasar cualquier cosa.",
          "Lanza `std::out_of_range`, porque el vector revisa cada acceso que se hace con `[]` y avisa.",
        ],
        answer: 1,
        explanation: "Las posiciones válidas son 0, 1 y 2. `v[3]` no comprueba nada: es uno de los errores más peligrosos de C++. `v.at(3)` lanzaría `std::out_of_range` en cambio.",
      },
      { type: "h2", text: "Texto con std::string y string_view" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <string>
#include <string_view>

std::string nombre = "Ana";
nombre += " López";                    // concatenar
bool tiene = nombre.contains("López"); // C++23
auto pos = nombre.find(' ');           // posición del espacio (3)
std::string apellido = nombre.substr(pos + 1);

// string_view: mira un texto sin copiarlo (ideal para parámetros)
bool es_saludo(std::string_view s) { return s.starts_with("Hola"); }`,
      },
      {
        type: "term",
        term: "std::string_view",
        definition: "una «ventana» de solo lectura a un texto que vive en otro lado. No copia ni es dueña de los caracteres: si el texto original desaparece, la ventana queda mirando a la nada.",
      },
      {
        type: "p",
        text: "`std::string` es dueño de su texto y lo libera solo. `std::string_view` es perfecto para parámetros que solo leen: acepta un `std::string`, un literal o un pedazo de texto sin copiar. Para guardar texto dentro de un objeto o devolverlo, usa `std::string`.",
      },
      { type: "h2", text: "La trampa: invalidación" },
      {
        type: "p",
        text: "Cuando el vector se muda a una fila más grande, cualquier referencia, puntero o iterador que apuntaba a sus elementos queda apuntando a la fila vieja, ya liberada. Se dice que quedaron **invalidados**. Usarlos es comportamiento indefinido.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `std::vector<int> v{1, 2, 3};
int& primero = v[0];
v.push_back(4);         // puede mudar todo a otra zona de memoria
// primero = 10;        // MAL: referencia colgante

// Bien: borrar elementos que cumplen una condición (C++20)
std::erase_if(v, [](int x) { return x % 2 == 0; });   // v == {1, 3}

v.reserve(1000);        // pide lugar para 1000: evita mudanzas`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca agregues ni borres elementos de un vector mientras lo recorres con un for de rango. Para borrar, usa `std::erase_if`. Para agregar, junta los nuevos en otro vector y súmalos al terminar.",
      },
      {
        type: "try",
        prompt: "Vas a cargar exactamente 200.000 lecturas que ya sabes que van a llegar. ¿Qué harías antes del bucle para que sea más rápido y por qué?",
        answer: "Llamar a `lecturas.reserve(200000)`. El vector pide toda la memoria de una vez y no tiene que mudarse varias veces mientras crece. El tamaño (`size()`) sigue en cero hasta que agregues elementos; solo cambió la capacidad.",
      },
      {
        type: "check",
        question: "Una función devuelve `std::string_view` que apunta a un `std::string` creado dentro de la misma función. ¿Qué pasa al usar el resultado?",
        options: [
          "Funciona bien, porque `string_view` copia el texto al momento de crearse.",
          "Es una referencia colgante: el `std::string` se destruyó al terminar la función.",
          "El compilador convierte automáticamente el resultado en `std::string` y el texto sobrevive.",
        ],
        answer: 1,
        explanation: "`string_view` no es dueño del texto. Si lo que mira se destruye, mira memoria liberada. Para devolver texto creado en la función, devuelve `std::string`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "`vector` y `string` cubren la mayoría de los casos, pero no todos. ¿Y si necesitas buscar el precio de un producto por su nombre en un instante? En la próxima lección vas a conocer los mapas y el resto de los contenedores.",
      },
    ],
    keyTakeaways: [
      "`std::vector` es el contenedor por defecto: memoria contigua, acceso inmediato por posición.",
      "`v[i]` no comprueba límites; `v.at(i)` sí, y lanza una excepción si te pasas.",
      "`std::string` es dueño de su texto; `std::string_view` solo lo mira, ideal para parámetros.",
      "Si un vector crece, las referencias a sus elementos pueden quedar invalidadas; `reserve` ayuda.",
    ],
  },
  {
    slug: "cpp-mapas-sets-y-otros-contenedores",
    title: "Mapas, conjuntos y otros contenedores",
    summary: "Busca por clave con unordered_map y map, evita duplicados con set y conoce stack, queue, deque e iteradores.",
    skillId: "cpp",
    level: "principiante",
    minutes: 9,
    module: "La biblioteca estándar",
    objective: "elegir entre `unordered_map`, `map`, `set`, `stack`, `queue` y `deque` y consultar un mapa sin insertar elementos por error.",
    blocks: [
      {
        type: "p",
        text: "Una tienda tiene 50.000 productos y la caja necesita el precio de cada código que escanea. Recorrer un vector de 50.000 elementos en cada escaneo es lento. Necesitas algo que, dado el código, encuentre el precio de inmediato.",
      },
      {
        type: "term",
        term: "Mapa",
        definition: "un contenedor que guarda pares **clave → valor** y permite buscar el valor a partir de la clave, como «código 779… → precio 1.250».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un `std::unordered_map` es como el guardarropa de un teatro: te dan un número, y con ese número van directo a tu abrigo, sin revisar los demás. Un `std::map` es como una agenda en orden alfabético: buscar tarda un poco más, pero puedes recorrerla en orden.",
      },
      { type: "h2", text: "unordered_map y map" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <map>
#include <string>
#include <unordered_map>

std::unordered_map<std::string, int> stock;
stock["tornillo"] = 120;        // inserta o reemplaza
stock["tuerca"] += 5;           // si no existía, arranca en 0

if (auto it = stock.find("arandela"); it != stock.end()) {
    int cantidad = it->second;  // existe: it->first es la clave
}
bool hay = stock.contains("tuerca");   // C++20

std::map<int, std::string> por_edad{{30, "Ana"}, {25, "Luis"}};
for (const auto& [edad, nombre] : por_edad) { /* 25 Luis, luego 30 Ana */ }`,
        caption: "`[edad, nombre]` desarma cada par en dos variables (structured bindings).",
      },
      {
        type: "term",
        term: "Iterador",
        definition: "un objeto que señala una posición dentro de un contenedor, como un dedo sobre una lista. `find` devuelve un iterador al elemento o a `end()`, que significa «no está».",
      },
      {
        type: "check",
        question: "Quieres saber si el producto «arandela» existe, y escribes `if (stock[\"arandela\"] > 0)`. ¿Qué efecto secundario tiene?",
        options: [
          "Ninguno: `[]` solo consulta el mapa y devuelve 0 si la clave no está, sin tocar nada.",
          "Si «arandela» no existía, la inserta con valor 0: el mapa crece con cada consulta así.",
          "Lanza una excepción `std::out_of_range` si el producto no existe en el mapa.",
        ],
        answer: 1,
        explanation: "`operator[]` de un mapa inserta la clave si falta. Para consultar sin modificar usa `find`, `contains` o `at` (que lanza una excepción si la clave no está).",
      },
      { type: "h2", text: "Qué contenedor elegir" },
      {
        type: "compare",
        caption: "Los contenedores más usados y su caso típico",
        columns: ["Qué es", "Cuándo usarlo"],
        rows: [
          { label: "`std::vector`", values: ["Lista contigua", "Por defecto. Listas que recorres o accedes por posición."] },
          { label: "`unordered_map` / `unordered_set`", values: ["Tabla hash", "Buscar por clave muy rápido, sin importar el orden."] },
          { label: "`map` / `set`", values: ["Árbol ordenado", "Buscar por clave y además recorrer en orden o buscar rangos."] },
          { label: "`stack` / `queue`", values: ["Pila / cola", "Sacar el último que entró / atender en orden de llegada."] },
          { label: "`deque`", values: ["Cola de doble extremo", "Agregar y quitar rápido por los dos extremos."] },
        ],
      },
      {
        type: "p",
        text: "Un **set** guarda valores sin repetir: si insertas «ana» dos veces, queda una. Sirve para contar elementos distintos o marcar «ya visto». Una **pila** (`std::stack`) es como una pila de platos: sacas el último que pusiste. Una **cola** (`std::queue`) es como la fila del banco: atiende primero al que llegó primero.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <stack>
#include <queue>

std::stack<char> abiertos;
abiertos.push('(');
abiertos.push('[');
char ultimo = abiertos.top();   // '[': el último que entró
abiertos.pop();                 // lo quita (pop no devuelve nada)

std::queue<int> pedidos;
pedidos.push(101);
pedidos.push(102);
int siguiente = pedidos.front(); // 101: el primero que llegó`,
      },
      {
        type: "try",
        prompt: "Para revisar si una expresión como `{[()]}` tiene los paréntesis bien cerrados, ¿usarías una pila o una cola? Piensa qué tiene que pasar al leer un `)`.",
        answer: "Una pila. Cada vez que abres un delimitador lo apilas; al leer uno de cierre, tiene que coincidir con el **último** abierto, que es justo el de arriba de la pila. Si no coincide, o la pila está vacía, la expresión está mal. Al final, la pila tiene que quedar vacía.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "`std::list` (lista enlazada) casi nunca es la respuesta: por cómo usa la memoria suele ser más lenta que `vector` incluso para insertar en el medio. Su ventaja real es que sus iteradores **no se invalidan** al insertar o borrar otros elementos, y que puede mover nodos con `splice` sin copiar. Por eso aparece en cachés LRU junto a un `unordered_map`.",
      },
      {
        type: "check",
        question: "Un sistema de turnos de una clínica muestra los turnos del día en orden de hora y necesita encontrar rápido el turno de las 15:30. ¿Qué contenedor usarías, con la hora como clave?",
        options: [
          "`std::unordered_map`, porque es el más rápido y además guarda las claves en orden de hora.",
          "`std::map`, porque además de buscar por clave permite recorrer en orden de hora.",
          "`std::stack`, porque los turnos se apilan a medida que pasan las horas.",
        ],
        answer: 1,
        explanation: "`unordered_map` no mantiene orden: para mostrar los turnos ordenados tendrías que ordenar cada vez. `map` busca rápido y siempre recorre en orden de clave, que es justo lo que se necesita.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes dónde guardar los datos. En la próxima lección vas a procesarlos sin escribir bucles a mano: ordenar, filtrar y contar con los algoritmos de la biblioteca estándar y las lambdas.",
      },
    ],
    keyTakeaways: [
      "`unordered_map` busca por clave muy rápido; `map` además recorre en orden.",
      "`operator[]` en un mapa inserta si la clave falta: para consultar usa `find`, `contains` o `at`.",
      "`set` evita duplicados; `stack` saca el último que entró y `queue` el primero.",
      "Un iterador señala una posición; `end()` significa «no está».",
    ],
    practice: ["cpp-parentesis-balanceados"],
  },
  {
    slug: "cpp-algoritmos-y-lambdas",
    title: "Algoritmos y lambdas",
    summary: "Ordena, busca y cuenta con std::ranges en vez de bucles, escribe lambdas con capturas y encadena views perezosas.",
    skillId: "cpp",
    level: "intermedio",
    minutes: 10,
    module: "La biblioteca estándar",
    objective: "reemplazar bucles escritos a mano por algoritmos de `std::ranges`, escribir lambdas con capturas y encadenar views.",
    blocks: [
      {
        type: "p",
        text: "Te piden ordenar los productos por precio, encontrar el primero sin stock y contar cuántos cuestan más de 10.000. Puedes escribir tres bucles, con sus índices y sus posibles errores. O puedes usar tres algoritmos ya probados por millones de programas, que además dicen claramente lo que hacen.",
      },
      {
        type: "term",
        term: "Algoritmo",
        definition: "en C++, una función de la biblioteca estándar (`<algorithm>`) que hace una tarea común sobre una colección: ordenar, buscar, contar, copiar, transformar.",
      },
      {
        type: "term",
        term: "Lambda",
        definition: "una función sin nombre que escribes en el mismo lugar donde la usas, por ejemplo para decirle a un algoritmo qué condición buscar: `[](int x) { return x > 0; }`.",
      },
      { type: "h2", text: "Tu primera lambda" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <algorithm>
#include <vector>

std::vector<int> precios{500, 12000, 800, 15000};

int umbral = 10000;
auto caros = std::ranges::count_if(precios,
    [umbral](int p) { return p > umbral; });     // 2

auto it = std::ranges::find_if(precios, [](int p) { return p < 600; });
// *it == 500

std::ranges::sort(precios);                       // de menor a mayor
std::ranges::sort(precios, std::greater{});       // de mayor a menor`,
        caption: "`[umbral]` es la captura: lo que la lambda toma prestado del lugar donde se escribió.",
      },
      {
        type: "p",
        text: "Una lambda tiene tres partes: `[capturas]`, `(parámetros)` y `{ cuerpo }`. Los corchetes dicen qué variables de alrededor puede usar. `[umbral]` copia el valor; `[&total]` usa la variable original por referencia, para poder modificarla. `[]` vacío significa que no usa nada de afuera.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una lambda es como una nota que le dejas a alguien con instrucciones: «separa los paquetes de más de 10 kilos». La captura es lo que adjuntas a la nota: puedes adjuntar una fotocopia del dato (por valor) o una dirección donde ir a mirarlo (por referencia). Si la persona lee la nota mañana y esa dirección ya no existe, tiene un problema.",
      },
      {
        type: "check",
        question: "Quieres sumar en una variable `total` todos los precios con `std::ranges::for_each(precios, …)`. ¿Qué captura necesita la lambda?",
        options: [
          "`[total]`, para que la lambda tenga el total y lo vaya sumando en cada vuelta.",
          "`[&total]`, para modificar la variable original y no una copia.",
          "`[]`, porque la lambda ve todas las variables automáticamente.",
        ],
        answer: 1,
        explanation: "Con `[total]` la lambda tendría su propia copia y el total original no cambiaría (de hecho, el compilador ni siquiera te deja modificar una copia capturada). Con `[&total]` suma sobre la variable real. Las lambdas solo ven lo que capturan.",
      },
      { type: "h2", text: "Ordenar objetos por un campo" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <algorithm>
#include <string>
#include <vector>
struct Producto { std::string nombre; int precio; int stock; };

void ordenar(std::vector<Producto>& ps) {
    // Proyección: ordenar por el campo precio
    std::ranges::sort(ps, {}, &Producto::precio);

    // Criterio propio: más stock primero; si empatan, por nombre
    std::ranges::sort(ps, [](const Producto& a, const Producto& b) {
        if (a.stock != b.stock) return a.stock > b.stock;
        return a.nombre < b.nombre;
    });
}`,
      },
      {
        type: "p",
        text: "La **proyección** `&Producto::precio` le dice al algoritmo qué campo comparar, sin escribir una lambda. Cuando el criterio es más complejo, pasas una lambda que recibe dos elementos y devuelve `true` si el primero va antes. Esa función tiene que ser coherente: si `a` va antes que `b`, `b` no puede ir antes que `a`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un comparador con `<=` en lugar de `<` rompe esa coherencia y `sort` puede comportarse de forma indefinida, incluso leer fuera del vector. Usa siempre `<` o `>` estrictos. Y recuerda que `std::sort` no conserva el orden original de los empatados: para eso está `std::ranges::stable_sort`.",
      },
      { type: "h2", text: "Views: procesar en cadena sin copiar" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <ranges>

// Los nombres de los primeros 5 productos con stock
auto nombres = ps
    | std::views::filter([](const Producto& p) { return p.stock > 0; })
    | std::views::transform(&Producto::nombre)
    | std::views::take(5);

for (const auto& n : nombres) { /* usar n */ }
auto lista = std::ranges::to<std::vector>(nombres);   // C++23: materializar`,
      },
      {
        type: "p",
        text: "Una **view** es una forma perezosa de mirar un rango: no copia nada ni calcula hasta que la recorres. Puedes encadenar varias con `|`, como una línea de montaje. Como una view solo mira el contenedor original, no debe vivir más que él.",
      },
      {
        type: "try",
        prompt: "Tienes un `std::unordered_map<std::string, int>` con la cantidad de veces que aparece cada palabra. Quieres las 3 más frecuentes y, si empatan, en orden alfabético. ¿Qué pasos seguirías?",
        answer: "1) Copiar los pares a un `std::vector<std::pair<std::string, int>>` (el mapa no se puede ordenar). 2) Ordenar con una lambda: primero por cantidad descendente y, si empatan, por palabra ascendente. 3) Tomar los 3 primeros. Ordenar una sola vez al final es más rápido que mantener todo ordenado mientras cuentas.",
      },
      {
        type: "check",
        question: "Tienes una lista de reservas `[inicio, fin]` desordenadas y quieres fusionar las que se superponen. ¿Cuál es el primer paso que simplifica todo?",
        options: [
          "Ordenarlas por inicio: así las que se superponen quedan juntas.",
          "Guardarlas en un `std::unordered_map` con el inicio como clave, para buscarlas rápido.",
          "Recorrerlas comparando cada una con todas las demás y marcar las que se tocan.",
        ],
        answer: 0,
        explanation: "Comparar todas con todas es muy lento con muchas reservas. Después de ordenar por inicio, basta recorrer una vez: si la siguiente empieza antes de que termine la actual, se fusionan. Ordenar primero es un patrón que resuelve muchísimos problemas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con contenedores y algoritmos ya resuelves muchos problemas reales. El siguiente paso es crear tus propios tipos: clases que guardan datos y cuidan sus propias reglas, como un saldo que nunca puede ser negativo.",
      },
    ],
    keyTakeaways: [
      "Antes de escribir un bucle, busca el algoritmo: `sort`, `find_if`, `count_if`, `transform`…",
      "Una lambda es una función en el lugar; sus corchetes dicen qué captura y cómo.",
      "Ordena por un campo con proyecciones; los comparadores deben ser estrictos (`<`, no `<=`).",
      "Las views encadenan pasos sin copiar, pero no deben sobrevivir al contenedor que miran.",
    ],
    practice: ["cpp-frecuencia-de-palabras", "cpp-fusionar-intervalos"],
  },
];

export default lessons;
