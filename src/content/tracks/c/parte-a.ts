import type { Lesson } from "../../types";

/** C: Primeros pasos y el inicio de Punteros y texto (lecciones 1–6). Ver docs/curriculum/c.md */
const lessons: Lesson[] = [
  {
    slug: "c-que-es-c-y-tu-primer-programa",
    title: "Qué es C y tu primer programa",
    summary: "Para qué se usa C hoy, cómo escribir tu primer programa con una función y un bucle, y cómo compilarlo con gcc y las advertencias activadas.",
    skillId: "c",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar para qué se usa C hoy, escribir un programa con `main`, una función y un bucle, y compilarlo con `gcc` y advertencias activadas.",
    blocks: [
      {
        type: "p",
        text: "Cada vez que usas el celular, un cajero automático o la app de tu banco, hay código en C trabajando debajo. El núcleo de Linux, el intérprete de Python, la base de datos SQLite y el firmware de una lavadora están escritos en C. ¿Por qué un lenguaje de 1972 sigue en todas partes?",
      },
      {
        type: "p",
        text: "Porque C es pequeño, muy rápido y te deja controlar la memoria de la computadora casi byte por byte. Ese control es su gran ventaja y también su gran riesgo: C no te protege de tus errores. En esta ruta vas a aprender a aprovechar lo primero sin caer en lo segundo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en manejar un auto con caja manual y sin asistencias. Tienes control total: eliges cada cambio y aprovechas al máximo el motor. Pero si te equivocas, nadie corrige por ti. Lenguajes como Python son un auto automático con sensores de estacionamiento; C es el manual. La analogía se rompe en algo: en C, un error a veces no se nota en el momento, sino días después.",
      },
      {
        type: "term",
        term: "Compilador",
        definition: "el programa que traduce tu código C, antes de ejecutarlo, al idioma de la máquina. El más usado en Linux es `gcc`; otro muy común es `clang`.",
      },
      { type: "h2", text: "Tu primer programa" },
      {
        type: "p",
        text: "Crea un archivo `cuadrados.c` con este contenido. Imprime los cuadrados de 1 a 3 usando una función propia:",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <stdio.h>          /* trae printf */

int cuadrado(int x) {       /* recibe un int y devuelve un int */
    return x * x;
}

int main(void) {            /* aquí empieza el programa */
    for (int i = 1; i <= 3; i++) {
        printf("%d al cuadrado es %d\\n", i, cuadrado(i));
    }
    return 0;               /* 0 = todo salió bien */
}`,
        caption: "Compílalo con gcc -std=c17 -Wall -Wextra cuadrados.c -o cuadrados y ejecútalo con ./cuadrados.",
      },
      {
        type: "list",
        items: [
          "`#include <stdio.h>` incluye las declaraciones de entrada y salida, como `printf`.",
          "`int cuadrado(int x)` declara el tipo de lo que recibe y de lo que devuelve: en C todo tiene tipo.",
          "`printf` usa una plantilla: cada `%d` se reemplaza por un entero, en orden. `\\n` es el salto de línea.",
          "`int main(void)` es la puerta de entrada; `void` dice que no recibe nada.",
        ],
      },
      {
        type: "term",
        term: "Código de salida",
        definition: "el número que devuelve `main` al terminar. El sistema y otros programas lo leen: `0` significa éxito y cualquier otro valor, que algo falló.",
      },
      {
        type: "diagram",
        caption: "Escribes el código una vez, gcc lo traduce a un ejecutable y ese archivo es el que corres, sin volver a compilar.",
        layout: "flow",
        nodes: [
          { label: "cuadrados.c", sub: "tu código" },
          { label: "gcc", sub: "compila y avisa", highlight: true },
          { label: "cuadrados", sub: "ejecutable" },
          { label: "./cuadrados", sub: "lo ejecutas" },
        ],
      },
      {
        type: "check",
        question: "Cambias `printf` en tu programa para mostrar otro texto, guardas el archivo y ejecutas `./cuadrados` otra vez. Sigue mostrando el texto viejo. ¿Por qué?",
        options: [
          "Porque C guarda en caché la salida de los programas y la reutiliza mientras el archivo exista.",
          "Porque el ejecutable es el resultado de la última compilación: tienes que volver a compilar.",
          "Porque `printf` solo toma el texto nuevo cuando reinicias la terminal o abres otra sesión.",
        ],
        answer: 1,
        explanation: "En C ejecutas el binario, no el archivo `.c`. Cada cambio en el código necesita una nueva compilación para llegar al ejecutable.",
      },
      { type: "h2", text: "Las advertencias son tus aliadas" },
      {
        type: "p",
        text: "El compilador de C acepta muchas cosas que casi seguro son errores. Por eso, en cualquier equipo serio se compila siempre con `-Wall -Wextra`: le pides que avise de todo lo sospechoso. `-std=c17` fija la versión del lenguaje, para que el código se comporte igual en todas las máquinas del equipo.",
      },
      {
        type: "term",
        term: "Advertencia (warning)",
        definition: "un aviso del compilador que no impide crear el ejecutable, pero señala código que probablemente está mal.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: ignorar las advertencias porque «igual compila». En C, una advertencia como «variable sin inicializar» o «formato no coincide» suele ser un bug real. Trátalas como errores; muchos equipos usan `-Werror` para que el build falle.",
      },
      {
        type: "try",
        prompt: "Cambia `printf(\"%d al cuadrado es %d\\n\", i, cuadrado(i));` por `printf(\"%d al cuadrado es %d\\n\", i);` (falta un valor) y compila con `-Wall`. ¿Qué te dice gcc? ¿Qué imprime el programa?",
        answer: "gcc advierte que el formato espera más argumentos de los que pasaste. El programa igual se crea, pero el segundo `%d` imprime basura: lee un valor que nunca pasaste. Es un primer ejemplo de algo que C deja pasar y que solo la advertencia te muestra.",
      },
      {
        type: "check",
        question: "Un compañero dice: «no uso `-Wall` porque llena la pantalla de avisos». ¿Qué le responderías?",
        options: [
          "Que tiene razón: las advertencias son sugerencias de estilo y el programa compila igual sin atenderlas.",
          "Que esos avisos suelen ser bugs reales y conviene corregirlos hasta que el build quede limpio.",
          "Que alcanza con ejecutar el programa una vez: si la salida es la esperada, los avisos no importan.",
        ],
        answer: 1,
        explanation: "En C muchos errores no se notan al ejecutar una vez: aparecen con otra entrada, otra máquina u otro nivel de optimización. Las advertencias los muestran antes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En C no existe un tipo «número» genérico: tienes que elegir cuántos bytes ocupa cada dato y si puede ser negativo. En la próxima lección vas a ver los tipos de C y por qué elegir mal uno puede romper el saldo de una cuenta bancaria.",
      },
    ],
    keyTakeaways: [
      "C es pequeño, rápido y cercano al hardware: por eso sigue en sistemas operativos, bases de datos y dispositivos.",
      "Un programa empieza en `main`, y su valor de retorno es el código de salida (0 es éxito).",
      "Compilas el `.c` a un ejecutable con `gcc`; cada cambio requiere volver a compilar.",
      "Compila siempre con `-std=c17 -Wall -Wextra` y trata las advertencias como errores.",
    ],
  },
  {
    slug: "c-variables-tipos-y-tamanos",
    title: "Variables, tipos y tamaños",
    summary: "Cuántos bytes ocupa cada tipo de C, cuándo usar int, long long, size_t o uint32_t, y cómo imprimir cada uno con printf sin equivocarte.",
    skillId: "c",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "elegir el tipo entero adecuado (`int`, `long long`, `size_t`, `uint32_t`) e imprimir cada uno con el especificador correcto de `printf`.",
    blocks: [
      {
        type: "p",
        text: "Una billetera virtual guarda los saldos en centavos para no tener problemas de redondeo. Un día, la suma de todos los saldos del sistema da un número negativo. Nadie perdió dinero: el problema es que el total se guardó en un tipo demasiado chico para un número tan grande.",
      },
      {
        type: "p",
        text: "En C, cada variable tiene un tipo fijo, y el tipo decide cuántos bytes ocupa en memoria. Más bytes permiten guardar números más grandes. Elegir el tipo es una decisión que tomas tú, no el lenguaje.",
      },
      {
        type: "term",
        term: "Byte",
        definition: "la unidad básica de memoria: 8 bits, es decir, 8 casillas que valen 0 o 1. Con un byte puedes representar 256 valores distintos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el cuentakilómetros de un auto viejo con seis ruedas de dígitos. Puede marcar hasta 999.999; un kilómetro más y vuelve a 000.000. Un tipo de C es igual: tiene una cantidad fija de dígitos (bits) y, si te pasas, el número no crece, sino que se rompe.",
      },
      { type: "h2", text: "Los tipos enteros de todos los días" },
      {
        type: "p",
        text: "El estándar de C solo fija tamaños mínimos, y cada plataforma elige el resto. Esto confunde al principio, así que conviene ver los valores típicos de una computadora con Linux de 64 bits, que es donde vas a trabajar casi siempre:",
      },
      {
        type: "compare",
        caption: "Tamaños típicos en Linux de 64 bits (en Windows, `long` es de 4 bytes)",
        columns: ["Tamaño típico", "Para qué usarlo"],
        rows: [
          { label: "`char`", values: ["1 byte", "Caracteres de texto y bytes"] },
          { label: "`int`", values: ["4 bytes (hasta unos 2.100 millones)", "Contadores y números chicos"] },
          { label: "`long long`", values: ["8 bytes (hasta unos 9 trillones)", "Totales, centavos, tiempos"] },
          { label: "`size_t`", values: ["8 bytes, sin signo", "Tamaños e índices de memoria"] },
          { label: "`double`", values: ["8 bytes, con decimales", "Medidas y cálculos científicos"] },
        ],
      },
      {
        type: "term",
        term: "Sin signo (unsigned)",
        definition: "un tipo que no admite negativos y usa todos sus bits para números positivos. `unsigned int` llega al doble que `int`, pero nunca baja de cero.",
      },
      {
        type: "p",
        text: "Cuando el tamaño exacto importa, como en un archivo binario o un protocolo de red, incluye `<stdint.h>`. Ahí están `int32_t`, `uint8_t` o `uint64_t`: el número dice los bits y la `u` inicial, que es sin signo. Son iguales en todas las plataformas.",
      },
      {
        type: "check",
        question: "Tienes que guardar la suma de los saldos en centavos de un millón de clientes, y cada saldo puede llegar a 10 millones de centavos. ¿Qué tipo eliges para el total?",
        options: [
          "`int`, porque es el tipo entero de siempre.",
          "`long long` (o `int64_t`), porque el total puede pasar de 2.100 millones.",
          "`double`, porque los números grandes se guardan con decimales y así no hay desbordamiento.",
        ],
        answer: 1,
        explanation: "El total puede llegar a 10 billones de centavos: no cabe en un `int` de 4 bytes. Un entero de 8 bytes alcanza de sobra y, a diferencia de `double`, no pierde precisión en los centavos.",
      },
      { type: "h2", text: "Imprimir cada tipo con su especificador" },
      {
        type: "p",
        text: "`printf` no sabe qué tipo le pasaste: confía en la plantilla. Si la plantilla dice `%d` y le das un `long long`, imprime basura. Por eso cada tipo tiene su especificador:",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <inttypes.h>   /* incluye stdint.h y las macros PRI... */
#include <stdio.h>

int main(void) {
    int       pedidos = 42;
    long long centavos = 1234567890123LL;   /* LL: literal de 8 bytes */
    size_t    tam = sizeof(long long);      /* sizeof da el tamaño en bytes */
    uint32_t  id = 4000000000u;

    printf("%d %lld %zu\\n", pedidos, centavos, tam);
    printf("id: %" PRIu32 "\\n", id);        /* PRIu32 = el formato de uint32_t */
    return 0;
}`,
        caption: "`%d` para int, `%lld` para long long, `%zu` para size_t y las macros de <inttypes.h> para los tipos de ancho fijo.",
      },
      {
        type: "term",
        term: "Especificador de formato",
        definition: "el código con `%` dentro de la plantilla de `printf` (o `scanf`) que indica qué tipo de dato va en ese lugar: `%d`, `%lld`, `%zu`, `%f`, `%s`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En C, una variable local sin valor inicial contiene basura: lo que haya quedado en esa memoria. `int total;` seguido de `total += x;` da resultados al azar. Inicializa siempre al declarar: `int total = 0;`. Con `-Wall`, gcc suele avisarte.",
      },
      {
        type: "try",
        prompt: "Escribe un programa que imprima `sizeof` de `char`, `int`, `long`, `long long` y `size_t` con `%zu`. Compáralo con lo que esperabas. ¿Por qué el resultado de `long` podría ser distinto en la computadora de un compañero con Windows?",
        answer: "En Linux de 64 bits verás 1, 4, 8, 8 y 8. En Windows de 64 bits, `long` da 4: cada plataforma elige el tamaño mientras respete el mínimo del estándar. Por eso, cuando el tamaño importa, se usan `int64_t` y compañía.",
      },
      {
        type: "check",
        question: "Un compañero imprime un `size_t` con `printf(\"%d\", n)`. En su computadora funciona. ¿Qué le dirías?",
        options: [
          "Que está bien, porque `size_t` es un entero y `%d` imprime cualquier entero sin problema.",
          "Que use `%zu`: `size_t` puede no medir lo mismo que `int`, y el formato equivocado es un error.",
          "Que lo convierta siempre a `double` antes de imprimirlo y use `%f`, que acepta cualquier número.",
        ],
        answer: 1,
        explanation: "Pasar un tipo que no coincide con el especificador es un error en C, aunque a veces imprima bien por casualidad. `%zu` es el formato de `size_t` y `-Wall` te avisa del descuido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes elegir tipos. Pero C convierte tipos a escondidas cuando los mezclas en una cuenta, y algunas de esas conversiones dan resultados sorprendentes. En la próxima lección vas a ver por qué, en C, `-1` puede ser mayor que `1`.",
      },
    ],
    keyTakeaways: [
      "El tipo decide cuántos bytes ocupa una variable y qué valores puede guardar.",
      "Usa `long long` o `int64_t` para totales grandes, `size_t` para tamaños e índices y `<stdint.h>` cuando el ancho exacto importa.",
      "Cada tipo necesita su especificador en `printf`: `%d`, `%lld`, `%zu` o las macros `PRI...`.",
      "Inicializa siempre las variables locales: sin valor inicial contienen basura.",
    ],
  },
  {
    slug: "c-conversiones-y-desbordamientos",
    title: "Conversiones y desbordamientos",
    summary: "Qué hace C cuando mezclas tipos en una cuenta, por qué -1 puede ser mayor que 1 y cómo evitar desbordamientos en sumas y multiplicaciones.",
    skillId: "c",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "predecir qué pasa al mezclar tipos con y sin signo y evitar desbordamientos en sumas y multiplicaciones.",
    blocks: [
      {
        type: "p",
        text: "Una app de fotos calcula cuántos bytes necesita una imagen: ancho por alto por 4. Con una foto de 40.000 por 30.000 píxeles, el resultado sale negativo y el programa reserva un espacio diminuto. Nadie escribió un número negativo: lo produjo la cuenta.",
      },
      {
        type: "p",
        text: "C tiene reglas para decidir en qué tipo se hace cada operación. Las aplica en silencio, sin avisarte. Conocerlas es lo que separa a quien escribe C que funciona de quien escribe C que «a veces» funciona.",
      },
      {
        type: "term",
        term: "Desbordamiento (overflow)",
        definition: "lo que pasa cuando el resultado de una cuenta no cabe en el tipo donde se calcula. El número no crece: da la vuelta o, en tipos con signo, el programa queda en un estado sin reglas.",
      },
      {
        type: "term",
        term: "Comportamiento indefinido",
        definition: "una situación en la que el estándar de C no dice qué debe pasar. El programa puede funcionar, dar basura o fallar, y puede cambiar al usar otro compilador. Lo verás a fondo al final de la ruta.",
      },
      { type: "h2", text: "Con signo y sin signo no se mezclan" },
      {
        type: "p",
        text: "Cuando una operación recibe un tipo con signo y uno sin signo del mismo tamaño o mayor, C convierte el que tiene signo a sin signo. Un `-1` se transforma en el número positivo más grande del tipo. Mira lo que provoca:",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <stdio.h>
#include <string.h>

int main(void) {
    int saldo = -1;
    unsigned int limite = 1;
    if (saldo < limite) puts("menor");
    else puts("¡mayor!");             /* se imprime esto: -1 pasó a 4294967295 */

    const char *s = "";
    /* strlen devuelve size_t (sin signo): 0 - 1 da un número enorme */
    if (strlen(s) - 1 > 10) puts("¡la cadena vacía parece larguísima!");
    return 0;
}`,
        caption: "Dos trampas reales: comparar int con unsigned y restar a un tamaño sin signo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un reloj de agujas: si a las 0 horas restas 1, no llegas a «-1 horas», llegas a las 11. Los tipos sin signo funcionan así, dando la vuelta. La diferencia es que el reloj de un `size_t` tiene más de 18 trillones de marcas, así que «-1» se vuelve un número gigantesco.",
      },
      {
        type: "check",
        question: "Escribes `if (strlen(nombre) - 1 >= 0)` para saber si `nombre` tiene al menos un carácter. ¿Qué pasa con un nombre vacío?",
        options: [
          "La condición es falsa, porque 0 - 1 da -1 y -1 no es mayor ni igual que 0.",
          "Es siempre verdadera: el resultado es sin signo y nunca es menor que 0.",
          "El programa no compila, porque no se puede restar un número al resultado de `strlen`.",
        ],
        answer: 1,
        explanation: "`strlen` devuelve `size_t`, que es sin signo. `0 - 1` da la vuelta al valor máximo y cualquier sin signo es `>= 0`. Reformula sin restar: `strlen(nombre) >= 1`.",
      },
      { type: "h2", text: "Los tipos chicos se agrandan antes de operar" },
      {
        type: "p",
        text: "Antes de una cuenta, los tipos más chicos que `int` (como `char`, `short` o `uint8_t`) se convierten a `int`. Por eso sumar dos `uint8_t` de valor 200 da 400 y no da la vuelta en 255. Solo se recorta si guardas el resultado de vuelta en un `uint8_t`.",
      },
      {
        type: "term",
        term: "Promoción entera",
        definition: "la regla por la que C convierte a `int` los tipos enteros más chicos que `int` antes de operar con ellos.",
      },
      { type: "h2", text: "Haz la cuenta en el tipo grande" },
      {
        type: "p",
        text: "Volvamos a la foto. Si `ancho` y `alto` son `int`, la multiplicación se hace en `int` y desborda **antes** de guardarse en una variable grande. La solución es convertir un operando al tipo grande antes de multiplicar:",
      },
      {
        type: "code",
        lang: "c",
        code: `int ancho = 40000, alto = 30000;

long long mal  = ancho * alto * 4;              /* se calcula en int: desborda */
long long bien = (long long)ancho * alto * 4;   /* se calcula en long long */

/* Con números de dinero: centavos en enteros, nunca double */
long long precio_centavos = 1999;               /* $19,99 */`,
        caption: "El tipo de la variable de destino no importa: la cuenta se hace con los tipos de los operandos.",
      },
      {
        type: "p",
        text: "Desbordar un tipo sin signo está definido: da la vuelta. Desbordar uno con signo, como `int`, es comportamiento indefinido. Y los `double` tienen su propia trampa: `0.1 + 0.2` no da exactamente `0.3`, por eso el dinero se guarda en centavos enteros.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Compila con `-Wconversion -Wsign-compare` además de `-Wall -Wextra`. El compilador te mostrará cada lugar donde mezclas signos o pierdes datos al convertir, que es justo donde viven estos bugs.",
      },
      {
        type: "try",
        prompt: "¿Qué imprime este código? `unsigned char a = 250, b = 10; int suma = a + b; unsigned char r = a + b; printf(\"%d %d\\n\", suma, r);` Piensa en la promoción entera antes de probarlo.",
        answer: "Imprime `260 4`. La suma se hace en `int` (promoción entera), así que `suma` vale 260. Al guardarla en un `unsigned char`, que solo llega a 255, se recorta módulo 256: 260 - 256 = 4.",
      },
      {
        type: "check",
        question: "Tienes `int segundos = 3000000;` y necesitas los milisegundos en un `long long`. ¿Cuál es la forma correcta?",
        options: [
          "`long long ms = segundos * 1000;`",
          "`long long ms = (long long)segundos * 1000;`",
          "`long long ms = (long long)(segundos * 1000);`",
        ],
        answer: 1,
        explanation: "La primera y la tercera multiplican en `int` y desbordan (3.000 millones no cabe en un `int`); la conversión de la tercera llega tarde. Hay que convertir un operando antes de la multiplicación.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora todo tu programa vivía en un archivo. Los proyectos reales tienen decenas. En la próxima lección vas a ver qué hace gcc por dentro y cómo repartir el código en varios archivos con headers.",
      },
    ],
    keyTakeaways: [
      "Al mezclar con signo y sin signo, el negativo se convierte en un número enorme: no compares `int` con `size_t` sin pensar.",
      "Los tipos más chicos que `int` se promueven a `int` antes de operar.",
      "La cuenta se hace en el tipo de los operandos: convierte uno al tipo grande antes de multiplicar.",
      "Desbordar sin signo da la vuelta; desbordar con signo es comportamiento indefinido.",
      "Guarda dinero en centavos enteros y activa `-Wconversion -Wsign-compare`.",
    ],
  },
  {
    slug: "c-compilar-enlazar-y-headers",
    title: "Compilar, enlazar y usar headers",
    summary: "Qué hace gcc por dentro, cómo repartir un programa en varios archivos con headers y qué significan undefined reference y multiple definition.",
    skillId: "c",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "repartir un programa en varios archivos con headers y entender los errores `undefined reference` y `multiple definition`.",
    blocks: [
      {
        type: "p",
        text: "Tu programa de facturación creció a 3.000 líneas en un solo archivo. Cada cambio obliga a recompilar todo, y dos personas no pueden trabajar a la vez sin pisarse. Es hora de repartirlo en archivos: `main.c`, `impuestos.c`, `clientes.c`. ¿Cómo sabe `main.c` que existe una función escrita en otro archivo?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una obra con varios equipos. Cada equipo construye su parte por separado siguiendo los planos (los headers), y al final alguien une todo y verifica que cada caño que sale de una pared entre en el caño de la siguiente. En C, cada `.c` se compila solo y el **enlazador** hace esa unión final.",
      },
      { type: "h2", text: "Las etapas de gcc" },
      {
        type: "p",
        text: "Cuando escribes `gcc main.c impuestos.c -o app`, en realidad corren cuatro programas en fila. Conocerlos te ayuda a leer los errores, porque cada etapa se queja de cosas distintas:",
      },
      {
        type: "diagram",
        caption: "Cada .c pasa solo por las tres primeras etapas; recién el enlazador ve todos los archivos juntos.",
        layout: "flow",
        nodes: [
          { label: "Preprocesador", sub: "pega los #include" },
          { label: "Compilador", sub: "revisa tipos" },
          { label: "Ensamblador", sub: "genera el .o" },
          { label: "Enlazador", sub: "une los .o", highlight: true },
          { label: "Ejecutable", sub: "app" },
        ],
      },
      {
        type: "term",
        term: "Archivo objeto (.o)",
        definition: "el resultado de compilar un solo `.c`: código máquina con una lista de lo que ese archivo define y de lo que necesita de otros.",
      },
      {
        type: "term",
        term: "Enlazador (linker)",
        definition: "el programa que une los archivos objeto y las bibliotecas en un ejecutable, conectando cada uso de una función con el lugar donde está definida.",
      },
      { type: "h2", text: "Headers: los planos compartidos" },
      {
        type: "p",
        text: "El compilador revisa cada llamada a una función: necesita saber qué recibe y qué devuelve. Por eso, quien escribe `impuestos.c` publica sus **prototipos** en `impuestos.h`, y cualquier archivo que use esas funciones lo incluye:",
      },
      {
        type: "code",
        lang: "c",
        code: `/* impuestos.h: lo público */
#ifndef IMPUESTOS_H        /* guarda de inclusión: evita pegarlo dos veces */
#define IMPUESTOS_H
long long con_iva(long long centavos);   /* prototipo: solo la firma */

#endif

/* impuestos.c: la definición */
#include "impuestos.h"
long long con_iva(long long centavos) { return centavos * 121 / 100; }

/* main.c: el uso */
#include <stdio.h>
#include "impuestos.h"
int main(void) { printf("%lld\\n", con_iva(10000)); return 0; }`,
        caption: "Compila con: gcc -std=c17 -Wall -Wextra main.c impuestos.c -o app",
      },
      {
        type: "term",
        term: "Prototipo",
        definition: "la declaración de una función sin su cuerpo: nombre, tipo de retorno y parámetros. Le permite al compilador revisar las llamadas aunque la función esté en otro archivo.",
      },
      {
        type: "check",
        question: "Compilas y ves `undefined reference to 'con_iva'`. El header está incluido y el compilador no se quejó. ¿Qué es lo más probable?",
        options: [
          "Falta el `#include \"impuestos.h\"` en `main.c`, así que gcc no conoce la función.",
          "No pasaste `impuestos.c` a gcc, así que el enlazador no encuentra la definición.",
          "El prototipo tiene una falta de ortografía en el tipo de retorno de `con_iva`.",
        ],
        answer: 1,
        explanation: "`undefined reference` lo da el enlazador: el prototipo existía (por eso compiló), pero nadie aportó la definición. Pasa lo mismo al usar `sqrt` sin `-lm`: falta enlazar la biblioteca matemática.",
      },
      { type: "h2", text: "Una definición, en un solo lugar" },
      {
        type: "p",
        text: "En un header van declaraciones, nunca definiciones. Si pones `int contador = 0;` en un `.h` y lo incluyen dos `.c`, el enlazador encuentra dos `contador` y falla con `multiple definition`. Lo correcto: en el header, `extern int contador;` (existe en algún lugar) y la definición en un único `.c`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Hasta C17, `int f();` no significa «sin parámetros», sino «parámetros sin especificar»: el compilador no revisa las llamadas. Escribe siempre `int f(void);`. En C23, que las versiones recientes de gcc ya usan por defecto, las dos formas significan lo mismo, pero `(void)` funciona en todas.",
      },
      {
        type: "try",
        prompt: "Tienes `main.c` y `clientes.c`, y `clientes.c` define `int total_clientes = 0;`. Necesitas leer esa variable desde `main.c`. ¿Qué escribes y dónde?",
        answer: "En un `clientes.h` escribes `extern int total_clientes;` y lo incluyes en `main.c` (y en `clientes.c`, para que el compilador verifique que coinciden). La definición `int total_clientes = 0;` queda solo en `clientes.c`. Mejor todavía: expón una función `int clientes_total(void);` y deja la variable oculta, como verás más adelante.",
      },
      {
        type: "check",
        question: "Ves `multiple definition of 'tasa_iva'` al enlazar. En `config.h` tienes `double tasa_iva = 0.21;`, y lo incluyen `main.c` y `ventas.c`. ¿Cómo lo arreglas?",
        options: [
          "Agregas una guarda de inclusión `#ifndef CONFIG_H` al header para que se incluya una sola vez.",
          "Dejas `extern double tasa_iva;` en el header y defines la variable en un único `.c`.",
          "Incluyes `config.h` solo en `main.c` y copias la misma línea de la variable en `ventas.c`.",
        ],
        answer: 1,
        explanation: "La guarda evita pegar el header dos veces en el mismo `.c`, pero cada `.c` se compila por separado y los dos tendrían su definición. Copiar la línea da el mismo error. La salida es declarar con `extern` y definir una vez.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes organizar un programa en archivos. Ahora toca lo que hace a C distinto de casi todos los lenguajes que conoces: los punteros. En la próxima lección vas a ver por qué una función que intercambia dos números no funciona… y cómo arreglarla.",
      },
    ],
    keyTakeaways: [
      "Cada `.c` se compila por separado a un `.o`; el enlazador los une en el ejecutable.",
      "Los headers llevan prototipos y `extern`, con guarda de inclusión; las definiciones van en un único `.c`.",
      "`undefined reference` es falta de definición (o de biblioteca, como `-lm`); `multiple definition` es una definición repetida.",
      "Declara las funciones sin parámetros como `f(void)`.",
    ],
  },
  {
    slug: "c-punteros-direcciones-y-valor",
    title: "Punteros: direcciones y paso por valor",
    summary: "Qué es un puntero, por qué C pasa todo por valor, cómo usar & y * para modificar variables del llamador y cómo protegerlas con const.",
    skillId: "c",
    level: "principiante",
    minutes: 8,
    module: "Punteros y texto",
    objective: "usar `&` y `*` para que una función modifique variables del llamador y proteger los datos con `const`.",
    blocks: [
      {
        type: "p",
        text: "Escribes una función `intercambiar(a, b)` para ordenar dos precios. Dentro de la función los valores se intercambian, pero al volver a `main` siguen igual que antes. No hay error de compilación ni advertencia. ¿Qué pasó?",
      },
      {
        type: "p",
        text: "C pasa **todos** los argumentos por valor: la función recibe una copia. Cambiar la copia no cambia el original. Para que una función modifique tus variables, tienes que darle algo distinto: la dirección donde viven.",
      },
      {
        type: "term",
        term: "Dirección de memoria",
        definition: "el número que identifica un lugar en la memoria de la computadora, como el número de una casa en una calle. Cada variable vive en una dirección.",
      },
      {
        type: "term",
        term: "Puntero",
        definition: "una variable que guarda una dirección de memoria. Su tipo dice qué hay en esa dirección: un `int *` apunta a un `int`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Si le pasas a un pintor una foto de tu casa, puede pintar la foto, pero tu casa queda igual: eso es pasar por valor. Si le pasas la dirección, va y pinta la casa de verdad: eso es pasar un puntero. La analogía tiene un límite: con la dirección, el pintor podría equivocarse de casa, y en C nadie se lo impide.",
      },
      { type: "h2", text: "& da la dirección, * llega al dato" },
      {
        type: "code",
        lang: "c",
        code: `#include <stdio.h>

void intercambiar(int *a, int *b) {   /* recibe direcciones */
    int tmp = *a;                     /* *a: el int que vive en esa dirección */
    *a = *b;
    *b = tmp;
}
int main(void) {
    int x = 10, y = 20;
    int *p = &x;              /* &x: la dirección de x */
    *p = 15;                  /* escribe en x a través del puntero */
    intercambiar(&x, &y);
    printf("%d %d\\n", x, y);  /* 20 15 */
    return 0;
}`,
        caption: "`&` obtiene la dirección de una variable; `*` delante de un puntero accede al dato que hay ahí.",
      },
      {
        type: "term",
        term: "Desreferenciar",
        definition: "usar `*` delante de un puntero para leer o escribir el dato que está en la dirección que guarda.",
      },
      {
        type: "diagram",
        caption: "`p` no contiene 15: contiene la dirección de `x`. Al escribir `*p = 15`, el valor cambia en `x`.",
        layout: "nested",
        root: {
          label: "Memoria",
          children: [
            { label: "x", sub: "dirección 1000 · vale 15", highlight: true },
            { label: "y", sub: "dirección 1004 · vale 20" },
            { label: "p", sub: "dirección 1008 · vale 1000" },
          ],
        },
      },
      {
        type: "check",
        question: "Tienes `int n = 5; int *p = &n;` y después ejecutas `*p = 9;`. ¿Cuánto vale `n`?",
        options: [
          "5, porque el puntero guarda una copia de `n`.",
          "9, porque `*p` escribe en la variable a la que apunta `p`, que es `n`.",
          "Depende del compilador: algunos copian el valor al crear `p` y otros guardan la dirección.",
        ],
        answer: 1,
        explanation: "`p` guarda la dirección de `n`; `*p = 9` escribe en esa dirección. El puntero no es una copia del valor, sino una forma de llegar al original.",
      },
      { type: "h2", text: "Devolver varios resultados" },
      {
        type: "p",
        text: "Una función de C devuelve un solo valor. Cuando necesitas más, el patrón es devolver un código de éxito o error y escribir los resultados en punteros que te pasa quien llama. Lo vas a ver en toda la biblioteca estándar.",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <stdbool.h>

/* Devuelve false si no se puede dividir; si se puede, escribe los resultados. */
bool dividir(int a, int b, int *cociente, int *resto) {
    if (b == 0) return false;
    *cociente = a / b;
    *resto = a % b;
    return true;
}

/* Uso:  int q, r;  if (dividir(17, 5, &q, &r)) ...  q = 3, r = 2 */`,
      },
      {
        type: "term",
        term: "NULL",
        definition: "el valor de un puntero que no apunta a nada. Desreferenciar un puntero `NULL` hace que el programa falle, casi siempre con «Segmentation fault».",
      },
      {
        type: "p",
        text: "Si una función solo lee a través de un puntero, decláralo `const`: `void mostrar(const int *p)`. Le dice a quien lee que la función no va a modificar el dato, y el compilador da error si alguien lo intenta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: declarar `int *p;` sin inicializarlo y escribir `*p = 3;`. El puntero contiene basura, así que escribes en una dirección al azar. Inicializa siempre: `int *p = NULL;` o `int *p = &algo;`, y comprueba `if (p != NULL)` antes de usar un puntero que podría estar vacío.",
      },
      {
        type: "try",
        prompt: "Escribe la firma de una función `min_max` que recibe tres enteros y devuelve el menor y el mayor. ¿Cómo la llamarías desde `main`?",
        answer: "Una opción: `void min_max(int a, int b, int c, int *menor, int *mayor);`. Desde `main`: `int mn, mx; min_max(4, 9, 1, &mn, &mx);`. Después de la llamada, `mn` vale 1 y `mx` vale 9.",
      },
      {
        type: "check",
        question: "Una función tiene la firma `void imprimir_saldo(const long long *saldo)`. ¿Qué te dice?",
        options: [
          "Que el saldo no puede cambiar nunca en todo el programa, ni dentro ni fuera de la función.",
          "Que la función lee el saldo a través del puntero, pero no lo modifica.",
          "Que el puntero no puede ser `NULL` al llamar a la función.",
        ],
        answer: 1,
        explanation: "`const` delante del tipo apuntado promete que la función no escribirá a través de ese puntero. El saldo puede cambiar en otras partes del programa, y `const` no impide que el puntero sea `NULL`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los punteros brillan con los arreglos: listas de datos contiguos en memoria. En la próxima lección vas a ver que un arreglo y un puntero se parecen mucho, y la trampa con `sizeof` que causa muchísimos bugs.",
      },
    ],
    keyTakeaways: [
      "C pasa todos los argumentos por valor: la función recibe copias.",
      "`&x` da la dirección de `x`; `*p` accede al dato al que apunta `p`.",
      "Para devolver varios resultados, la función recibe punteros y devuelve un código de éxito.",
      "Inicializa los punteros (o a `NULL`), compruébalos antes de usarlos y marca `const` lo que solo se lee.",
    ],
  },
  {
    slug: "c-arreglos-y-aritmetica-de-punteros",
    title: "Arreglos y aritmética de punteros",
    summary: "Cómo se guarda un arreglo en memoria, por qué decae a puntero al pasarlo a una función y cómo recorrerlo sin salirte de sus límites.",
    skillId: "c",
    level: "principiante",
    minutes: 8,
    module: "Punteros y texto",
    objective: "recorrer un arreglo con índices o punteros, pasarlo a una función junto con su tamaño y evitar la trampa de `sizeof`.",
    blocks: [
      {
        type: "p",
        text: "Guardas las ventas de los 7 días de la semana en un arreglo y escribes una función que calcula el promedio. Dentro de la función, `sizeof ventas / sizeof ventas[0]` da 2 en lugar de 7. El promedio sale mal y no hay ningún error. ¿De dónde sale ese 2?",
      },
      {
        type: "term",
        term: "Arreglo",
        definition: "una fila de elementos del mismo tipo, uno pegado al otro en memoria. `int ventas[7]` reserva lugar para 7 enteros seguidos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una fila de casilleros numerados en un gimnasio. Si sabes dónde está el primero y el tamaño de cada uno, llegas a cualquier otro contando. Eso es un arreglo en C. Pero los casilleros no tienen un cartel que diga cuántos hay: si sigues contando, abres el casillero de otra persona.",
      },
      { type: "h2", text: "Un arreglo se convierte en puntero" },
      {
        type: "p",
        text: "En casi cualquier expresión, el nombre de un arreglo se convierte en un puntero a su primer elemento. Por eso `ventas[i]` es exactamente `*(ventas + i)`. Y por eso, al pasar un arreglo a una función, lo que llega es solo un puntero: el tamaño se pierde en el camino.",
      },
      {
        type: "term",
        term: "Decaimiento (decay)",
        definition: "la conversión automática del nombre de un arreglo a un puntero a su primer elemento, que ocurre al pasarlo a una función y en casi todas las expresiones.",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <stddef.h>

/* const int v[] es lo mismo que const int *v: llega un puntero */
double promedio(const int v[], size_t n) {
    long long suma = 0;
    for (size_t i = 0; i < n; i++) suma += v[i];
    return n ? (double)suma / n : 0.0;
}

void ejemplo(void) {
    int ventas[7] = {120, 80, 95, 130, 160, 210, 190};
    size_t n = sizeof ventas / sizeof ventas[0];   /* 7: aquí sí es el arreglo */
    double p = promedio(ventas, n);                /* el tamaño viaja aparte */
    (void)p;
}`,
        caption: "La regla de C: toda función que recibe un arreglo recibe también su tamaño.",
      },
      {
        type: "check",
        question: "Dentro de `promedio`, alguien escribe `size_t n = sizeof v / sizeof v[0];` en lugar de recibir `n`. En una computadora de 64 bits, ¿qué obtiene?",
        options: [
          "7, porque `v` es el arreglo de ventas.",
          "2, porque `sizeof v` mide un puntero (8 bytes) y cada `int` mide 4.",
          "Un error de compilación, porque `sizeof` no se puede usar con un parámetro.",
        ],
        answer: 1,
        explanation: "Dentro de la función `v` es un puntero, así que `sizeof v` da 8. Divide por 4 y da 2: el misterio del principio. gcc suele advertirlo con `-Wall`, pero el código compila.",
      },
      { type: "h2", text: "Moverse con punteros" },
      {
        type: "p",
        text: "Sumar 1 a un puntero no avanza un byte, sino un elemento: si `p` apunta a un `int`, `p + 1` apunta al siguiente `int`, cuatro bytes después. Esto permite recorrer un arreglo con un puntero:",
      },
      {
        type: "code",
        lang: "c",
        code: `int datos[5] = {3, 1, 4, 1, 5};
const int *fin = datos + 5;          /* una posición después del último */

for (const int *p = datos; p != fin; p++) {
    printf("%d ", *p);               /* 3 1 4 1 5 */
}`,
      },
      {
        type: "list",
        items: [
          "Formar el puntero «uno después del final» está permitido para comparar, pero nunca para leer.",
          "Restar dos punteros del mismo arreglo da la distancia en elementos.",
          "Leer o escribir fuera del arreglo es comportamiento indefinido: C no lo revisa.",
        ],
      },
      {
        type: "term",
        term: "Desbordamiento de buffer",
        definition: "escribir o leer fuera de los límites de un arreglo. Puede pisar otras variables y es la causa de muchísimas fallas de seguridad.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En C los índices van de `0` a `n - 1`. Escribir `for (int i = 0; i <= n; i++)` lee una posición de más. El programa puede seguir como si nada, imprimir basura o romperse días después, en otra parte del código. Por eso este error es tan difícil de rastrear.",
      },
      {
        type: "p",
        text: "Un caso que vas a ver siempre: `int main(int argc, char *argv[])`. `argv` es un arreglo de punteros a texto, uno por cada argumento de la línea de comandos, y `argc` dice cuántos hay. De nuevo, el tamaño viaja aparte.",
      },
      {
        type: "try",
        prompt: "Escribe una función `int maximo(const int *v, size_t n)` que devuelva el mayor elemento. ¿Qué haces si `n` es 0?",
        answer: "Empiezas con `int m = v[0];` y recorres desde `i = 1` hasta `i < n`, actualizando `m`. Si `n` es 0, `v[0]` no existe: la función debe documentar que exige `n > 0`, o cambiar la firma a `bool maximo(const int *v, size_t n, int *salida)` y devolver `false` con un arreglo vacío.",
      },
      {
        type: "check",
        question: "Un programa lee 10 números en `int notas[10]` con `for (int i = 1; i <= 10; i++) scanf(\"%d\", &notas[i]);`. ¿Cuál es el problema?",
        options: [
          "Ninguno: los arreglos de C empiezan en 1, así que `notas[10]` es el último.",
          "Escribe en `notas[10]`, fuera del arreglo, y nunca usa `notas[0]`.",
          "`scanf` no puede escribir en arreglos: hay que leer en una variable y copiarla.",
        ],
        answer: 1,
        explanation: "Los índices válidos son 0 a 9. Con `i = 10` escribe una posición después del final: un desbordamiento de buffer que C no detiene. El bucle correcto es `for (int i = 0; i < 10; i++)`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En C, el texto es un arreglo de caracteres con un detalle extra: un byte especial que marca dónde termina. En la próxima lección vas a ver cómo funcionan las cadenas y cómo copiarlas sin desbordar el buffer.",
      },
    ],
    keyTakeaways: [
      "Un arreglo es una fila de elementos contiguos; `v[i]` equivale a `*(v + i)`.",
      "Al pasarlo a una función decae a puntero y pierde su tamaño: pásalo siempre como parámetro aparte.",
      "Sumar 1 a un puntero avanza un elemento, no un byte.",
      "Los índices van de 0 a n - 1; salirte es un desbordamiento de buffer que C no detecta.",
    ],
  },
];

export default lessons;
