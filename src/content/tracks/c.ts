import type { Track } from "../types";

const track: Track = {
  slug: "c",
  title: "C para programación de sistemas",
  description:
    "Domina C17 desde la compilación hasta la producción: punteros, memoria manual, el preprocesador, bits, comportamiento indefinido, make, gdb, POSIX y código seguro.",
  kind: "tecnologia",
  icon: "🔧",
  skillIds: ["c"],
  lessons: [
    // ───────────────────────────── FUNDAMENTOS ─────────────────────────────
    {
      slug: "c-compilacion-y-enlazado",
      title: "Cómo se compila y enlaza un programa en C",
      summary:
        "Del archivo .c al ejecutable: preprocesador, compilador, ensamblador y enlazador, headers, símbolos, bibliotecas estáticas y dinámicas.",
      skillId: "c",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "C es el lenguaje con el que se escribieron Unix, Linux, la mayoría de los sistemas embebidos y los intérpretes de Python, Ruby o PHP. Es pequeño, rápido y cercano al hardware, y por eso mismo te exige entender qué ocurre entre tu archivo fuente y el binario. Esta lección te da ese mapa mental, que vas a usar cada vez que veas un error de compilación o de enlace.",
        },
        { type: "h2", text: "Las etapas de la construcción" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Preprocesador** (`cpp`): expande `#include`, `#define` y las directivas condicionales. Produce una unidad de traducción en texto plano.",
            "**Compilador** (`cc1`): verifica tipos y genera ensamblador optimizado para la arquitectura.",
            "**Ensamblador** (`as`): convierte ese ensamblador en un archivo objeto `.o` con código máquina y una tabla de símbolos.",
            "**Enlazador** (`ld`): une los objetos con las bibliotecas (`libc`, `libm`…) y resuelve cada referencia a un símbolo externo.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `gcc -std=c17 -E main.c -o main.i       # solo preprocesar
gcc -std=c17 -S main.c -o main.s       # generar ensamblador
gcc -std=c17 -c main.c -o main.o       # compilar a objeto
gcc -std=c17 -c pila.c -o pila.o
gcc main.o pila.o -o app -lm           # enlazar (-lm: biblioteca matemática)

nm pila.o                              # ver símbolos: T = definido, U = indefinido
gcc -std=c17 -Wall -Wextra -Wpedantic -g -O2 main.c pila.c -o app`,
          caption: "`-Wall -Wextra` debería estar siempre activado; `-g` añade información de depuración para gdb.",
        },
        { type: "h2", text: "Headers, declaraciones y definiciones" },
        {
          type: "p",
          text: "Cada `.c` se compila de forma independiente, sin ver los demás. Para usar una función definida en otro archivo, el compilador necesita su **prototipo** (declaración). El patrón es poner las declaraciones públicas en un `.h` y las definiciones en el `.c` correspondiente. Las funciones y variables internas se marcan `static` para que no sean visibles fuera de su archivo (enlace interno).",
        },
        {
          type: "code",
          lang: "c",
          code: `/* pila.h */
#ifndef PILA_H
#define PILA_H

#include <stdbool.h>
#include <stddef.h>

typedef struct Pila Pila;           /* tipo opaco: los usuarios no ven los campos */

Pila *pila_crear(size_t capacidad);
bool  pila_push(Pila *p, int valor);
bool  pila_pop(Pila *p, int *salida);
void  pila_destruir(Pila *p);

#endif

/* pila.c */
#include <stdlib.h>
#include "pila.h"

struct Pila { int *datos; size_t n, cap; };

static bool llena(const Pila *p) { return p->n == p->cap; }   /* privado */

Pila *pila_crear(size_t capacidad) {
    Pila *p = malloc(sizeof *p);
    if (!p) return NULL;
    p->datos = malloc(capacidad * sizeof *p->datos);
    if (!p->datos) { free(p); return NULL; }
    p->n = 0;
    p->cap = capacidad;
    return p;
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si defines una variable global en un header (`int contador = 0;`) y lo incluyen dos `.c`, el enlazador falla con `multiple definition` (GCC 10+ usa `-fno-common` por defecto). Declárala con `extern int contador;` en el header y defínela en un único `.c`.",
        },
        {
          type: "p",
          text: "Un detalle histórico que aún muerde: en C anterior a C23, una declaración `int f();` significa “función con argumentos no especificados”, no “sin argumentos”. Escribe siempre `int f(void);`. Llamar a una función sin prototipo visible hace que el compilador asuma tipos y puede pasar argumentos incorrectos sin aviso; GCC 14 ya trata la declaración implícita de funciones como error, y conviene compilar con `-Wstrict-prototypes -Wmissing-prototypes` para detectar el resto.",
        },
        { type: "h2", text: "Bibliotecas estáticas y dinámicas" },
        {
          type: "p",
          text: "Una biblioteca **estática** (`libpila.a`) es un archivo de objetos que el enlazador copia dentro del ejecutable: más grande, pero autocontenido. Una biblioteca **dinámica** (`libpila.so` en Linux, `.dylib` en macOS, `.dll` en Windows) se carga en tiempo de ejecución y se comparte entre procesos; actualizarla corrige todos los programas a la vez, pero introduce dependencias de versión.",
        },
        {
          type: "code",
          lang: "bash",
          code: `ar rcs libpila.a pila.o                       # estática
gcc -fPIC -shared pila.c -o libpila.so        # dinámica
gcc main.c -L. -lpila -o app                  # enlazar contra ella
ldd ./app                                     # ver dependencias dinámicas`,
        },
        {
          type: "list",
          items: [
            "El orden importa con bibliotecas estáticas: pon `-lpila` **después** de los objetos que la usan.",
            "`undefined reference to 'sqrt'` suele significar que falta `-lm`.",
            "Usa `-std=c17` (o `-std=c23` si tu equipo ya adoptó C23) para no depender de extensiones de GNU sin darte cuenta.",
          ],
        },
      ],
      keyTakeaways: [
        "Cada `.c` es una unidad de traducción; el enlazador resuelve los símbolos entre ellas.",
        "Headers con prototipos y guardas de inclusión; definiciones en un único `.c`.",
        "`static` en funciones de archivo oculta detalles de implementación.",
        "Estáticas se copian en el binario; dinámicas se cargan al ejecutar.",
      ],
    },
    {
      slug: "c-tipos-y-promocion-entera",
      title: "Tipos en C, promoción entera y conversiones",
      summary:
        "Tamaños de los tipos, stdint.h, promociones enteras, conversiones aritméticas usuales y las trampas de mezclar signed y unsigned en C.",
      skillId: "c",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Muchos bugs de C no vienen de punteros, sino de aritmética: un `char` que se vuelve negativo, una comparación entre `int` y `size_t` que da el resultado opuesto o una multiplicación que desborda antes de asignarse a una variable grande. Entender las reglas de conversión es indispensable para escribir C correcto.",
        },
        { type: "h2", text: "Los tipos y sus tamaños" },
        {
          type: "p",
          text: "El estándar fija mínimos, no tamaños exactos: `char` tiene al menos 8 bits, `short` e `int` al menos 16, `long` al menos 32 y `long long` al menos 64. En Linux x86-64, `int` es de 32 bits y `long` de 64, pero en Windows de 64 bits `long` sigue siendo de 32. Si necesitas un ancho exacto, incluye `<stdint.h>`.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>

int main(void) {
    int32_t  temperatura = -40;
    uint64_t bytes = 5000000000u;
    size_t   n = sizeof(int);            /* size_t: tamaños e índices */

    printf("%zu\\n", n);                  /* %zu para size_t */
    printf("%" PRId32 " %" PRIu64 "\\n", temperatura, bytes);
    return 0;
}`,
          caption: "Las macros de `<inttypes.h>` dan el especificador correcto de `printf` para cada tipo de ancho fijo.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Que `char` sea con o sin signo depende de la plataforma (con signo en x86, sin signo en ARM Linux). Para bytes crudos usa `unsigned char` o `uint8_t`, y antes de pasar un `char` a funciones de `<ctype.h>` como `isdigit`, conviértelo a `unsigned char`.",
        },
        { type: "h2", text: "Promoción entera" },
        {
          type: "p",
          text: "En casi cualquier expresión, los tipos más pequeños que `int` (`char`, `short`, `_Bool`, campos de bits) se **promueven** a `int` antes de operar. Por eso sumar dos `uint8_t` no da la vuelta en 255: el cálculo ocurre en `int` y solo se trunca si lo asignas de vuelta a un `uint8_t`.",
        },
        {
          type: "code",
          lang: "c",
          code: `uint8_t a = 200, b = 100;
int suma = a + b;          /* 300: se calculó en int */
uint8_t r = a + b;         /* 44: 300 truncado módulo 256 */

uint8_t x = 0xF0;
int y = ~x;                /* ¡-241, no 0x0F! ~ se aplica al int promovido */`,
        },
        { type: "h2", text: "Conversiones aritméticas usuales" },
        {
          type: "p",
          text: "Cuando un operador binario recibe dos tipos distintos, ambos se convierten a un tipo común. La regla que más duele: si uno es sin signo y de rango igual o mayor que el otro, el con signo **se convierte a sin signo**. Un `-1` se transforma en el valor máximo del tipo sin signo.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <stdio.h>
#include <string.h>

int main(void) {
    int i = -1;
    unsigned int u = 1;
    if (i < u) puts("menor");
    else       puts("¡mayor!");   /* se imprime esto: -1 se convirtió en 4294967295 */

    const char *s = "";
    /* strlen devuelve size_t: con cadena vacía, strlen(s) - 1 es SIZE_MAX, no -1 */
    if (strlen(s) - 1 > 10) puts("¡la cadena vacía parece larguísima!");
    if (strlen(s) > 11) puts("así no pasa");   /* reformula sin restar */
    return 0;
}`,
        },
        {
          type: "list",
          items: [
            "Compila con `-Wconversion -Wsign-compare` para que el compilador señale estas mezclas.",
            "No compares tamaños (`size_t`) con enteros que pueden ser negativos; valida el signo primero.",
            "Haz las multiplicaciones en el tipo ancho: `(uint64_t)ancho * alto`, no `ancho * alto` con `int`.",
            "El desbordamiento de tipos **sin signo** está definido (aritmética módulo 2^N); el de tipos **con signo** es comportamiento indefinido.",
          ],
        },
        { type: "h2", text: "Flotantes y booleanos" },
        {
          type: "p",
          text: "`float` y `double` siguen normalmente IEEE 754: `0.1 + 0.2 != 0.3`, así que compara con una tolerancia y nunca guardes dinero en flotantes (usa enteros de centavos). Desde C99 tienes `_Bool` y, con `<stdbool.h>`, los nombres `bool`, `true` y `false`; en C23 pasan a ser palabras clave del lenguaje. Cualquier valor distinto de cero es verdadero en una condición.",
        },
        {
          type: "p",
          text: "Por último, los literales también tienen tipo: `5000000000` es `long` o `long long` según la plataforma, `'a'` es un `int` en C (no un `char`) y `1u << 31` es válido mientras que `1 << 31` desborda un `int` de 32 bits. Agrega los sufijos `u`, `l`, `ll` o `ull` cuando el tipo del literal importe.",
        },
      ],
      keyTakeaways: [
        "Usa `<stdint.h>` cuando el ancho importa y `size_t` para tamaños.",
        "Los tipos menores que `int` se promueven a `int` antes de operar.",
        "Mezclar con signo y sin signo convierte el negativo en un número enorme.",
        "Desbordar sin signo está definido; con signo es comportamiento indefinido.",
        "Activa `-Wconversion` y `-Wsign-compare`.",
      ],
    },
    {
      slug: "c-punteros-y-arreglos",
      title: "Punteros y arreglos en C",
      summary:
        "Direcciones, desreferencia, aritmética de punteros, el decaimiento de arreglos, punteros a punteros y punteros a función explicados con ejemplos.",
      skillId: "c",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Un **puntero** es una variable cuyo valor es una dirección de memoria. En C los usas para todo: pasar datos sin copiarlos, devolver varios resultados, recorrer arreglos, construir estructuras dinámicas y llamar funciones de forma indirecta. Dominarlos es dominar C.",
        },
        { type: "h2", text: "Dirección y desreferencia" },
        {
          type: "code",
          lang: "c",
          code: `#include <stdio.h>

void dividir(int a, int b, int *cociente, int *resto) {
    *cociente = a / b;      /* escribir a través del puntero */
    *resto = a % b;
}

int main(void) {
    int x = 10;
    int *p = &x;            /* & obtiene la dirección */
    *p = 20;                /* * accede al objeto apuntado: x ahora vale 20 */

    int q, r;
    dividir(17, 5, &q, &r); /* C pasa todo por valor: pasamos direcciones */
    printf("%d %d %d\\n", x, q, r);   /* 20 3 2 */

    int *nulo = NULL;
    if (nulo != NULL) printf("%d\\n", *nulo);   /* comprueba antes de desreferenciar */
    return 0;
}`,
        },
        {
          type: "p",
          text: "C pasa **todos** los argumentos por valor. Cuando una función necesita modificar una variable del llamador, recibe su dirección. Los punteros a `const` (`const int *p`) documentan que la función solo lee, y el compilador lo hace cumplir.",
        },
        { type: "h2", text: "Arreglos y su decaimiento" },
        {
          type: "p",
          text: "Un arreglo es un bloque contiguo de elementos del mismo tipo. En casi cualquier expresión, el nombre de un arreglo **decae** a un puntero a su primer elemento. Por eso `a[i]` es exactamente `*(a + i)`, y por eso una función que recibe un arreglo en realidad recibe un puntero y pierde su tamaño.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <stddef.h>

int sumar(const int *v, size_t n) {          /* igual a: const int v[] */
    int total = 0;
    for (size_t i = 0; i < n; i++) total += v[i];
    return total;
}

void ejemplo(void) {
    int datos[5] = {1, 2, 3, 4, 5};
    size_t n = sizeof datos / sizeof datos[0];   /* 5: solo funciona con el arreglo real */
    int s = sumar(datos, n);

    int *p = datos;          /* decaimiento: &datos[0] */
    p += 2;                  /* aritmética: avanza 2 * sizeof(int) bytes */
    int tercero = *p;        /* 3 */
    (void)s; (void)tercero;
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Dentro de una función que recibe `int v[]`, `sizeof v` devuelve el tamaño de un **puntero** (8 en 64 bits), no del arreglo. Por eso las APIs de C siempre reciben el tamaño como un parámetro aparte. Olvidarlo es el origen de muchísimos desbordamientos de buffer.",
        },
        { type: "h2", text: "Reglas de la aritmética de punteros" },
        {
          type: "list",
          items: [
            "Sumar `n` a un puntero avanza `n` elementos, no `n` bytes.",
            "Restar dos punteros del mismo arreglo da un `ptrdiff_t` con la distancia en elementos.",
            "Es válido formar un puntero **una posición después** del final (para comparar), pero no desreferenciarlo.",
            "Formar punteros fuera de ese rango, o comparar punteros de objetos distintos con `<`, es comportamiento indefinido.",
            "`void *` es el puntero genérico: se convierte implícitamente a cualquier puntero a objeto, pero no admite aritmética en C estándar.",
          ],
        },
        { type: "h2", text: "Punteros a punteros y arreglos 2D" },
        {
          type: "p",
          text: "Un `char **argv` es un puntero a un arreglo de punteros a cadenas. Un arreglo bidimensional real (`int m[3][4]`) es en cambio un único bloque contiguo; al pasarlo a una función decae a `int (*)[4]`, un puntero a filas de 4 enteros. No son intercambiables.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <stdio.h>

void imprimir_matriz(size_t filas, size_t cols, const int m[filas][cols]) {  /* VLA en parámetro */
    for (size_t i = 0; i < filas; i++) {
        for (size_t j = 0; j < cols; j++) printf("%d ", m[i][j]);
        putchar('\\n');
    }
}

int main(int argc, char **argv) {
    for (int i = 0; i < argc; i++) printf("arg %d: %s\\n", i, argv[i]);
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    imprimir_matriz(2, 3, m);
    return 0;
}`,
        },
        { type: "h2", text: "Punteros a función" },
        {
          type: "p",
          text: "Las funciones también tienen dirección. Un puntero a función permite pasar comportamiento como parámetro; `qsort` de la biblioteca estándar es el ejemplo clásico: recibe un comparador `int (*)(const void *, const void *)`. Un `typedef` vuelve legible la sintaxis: `typedef int (*Comparador)(const void *, const void *);`.",
        },
      ],
      keyTakeaways: [
        "C pasa todo por valor; los punteros permiten modificar datos del llamador.",
        "Los arreglos decaen a punteros y pierden su tamaño: pásalo siempre aparte.",
        "La aritmética de punteros avanza en elementos y solo es válida dentro del arreglo (más uno).",
        "`T **` no es lo mismo que `T [N][M]`.",
        "Los punteros a función habilitan callbacks como el comparador de `qsort`.",
      ],
    },
    {
      slug: "c-cadenas-de-caracteres",
      title: "Cadenas de caracteres en C sin desbordamientos",
      summary:
        "Cómo funcionan las cadenas terminadas en nulo, string.h, snprintf, la lectura segura con fgets y los errores de tamaño más comunes en C.",
      skillId: "c",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "C no tiene un tipo cadena. Una cadena es un arreglo de `char` terminado en un byte nulo (`'\\0'`). Todas las funciones de `<string.h>` recorren la memoria hasta encontrar ese terminador, y no conocen el tamaño del buffer. Esa decisión de diseño de 1972 explica a la vez la simplicidad de C y una gran parte de sus vulnerabilidades.",
        },
        { type: "h2", text: "Literales, arreglos y punteros" },
        {
          type: "code",
          lang: "c",
          code: `char saludo[] = "hola";      /* arreglo de 5 bytes: h o l a \\0 (modificable) */
const char *lit = "mundo";    /* puntero a un literal: ¡no lo modifiques! */
char buf[16] = {0};           /* buffer inicializado a ceros */

/* sizeof saludo == 5, strlen(saludo) == 4 */`,
          caption: "Modificar un literal de cadena es comportamiento indefinido; declara esos punteros como `const char *`.",
        },
        { type: "h2", text: "Funciones de string.h y sus contratos" },
        {
          type: "list",
          items: [
            "`strlen(s)`: cuenta bytes hasta el nulo. Es O(n): no la llames en la condición de un bucle sobre la misma cadena.",
            "`strcmp(a, b)`: devuelve negativo, cero o positivo. Compara bytes, no reglas lingüísticas.",
            "`strchr`, `strstr`, `strspn`: búsqueda; devuelven `NULL` si no encuentran.",
            "`memcpy`, `memmove`, `memset`: trabajan con un tamaño explícito. `memcpy` exige que las regiones no se solapen; si pueden hacerlo, usa `memmove`.",
            "`strcpy` y `strcat`: no reciben el tamaño del destino. Evítalas en código nuevo.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "`strncpy` **no** es una versión segura de `strcpy`: si el origen es igual o más largo que `n`, no escribe el terminador, y si es más corto rellena con ceros todo el resto. Para copiar o concatenar con límite usa `snprintf(dst, sizeof dst, \"%s\", src)` y comprueba su valor de retorno, o funciones como `strlcpy` donde estén disponibles.",
        },
        { type: "h2", text: "Construir cadenas con snprintf" },
        {
          type: "p",
          text: "`snprintf` escribe como mucho `n - 1` caracteres más el terminador y devuelve cuántos **habría** escrito con espacio infinito. Comparar ese valor con el tamaño del buffer te dice si hubo truncamiento, algo que debes tratar como un error en rutas, consultas o mensajes de protocolo.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <stdbool.h>
#include <stdio.h>

bool ruta_de_usuario(char *dst, size_t tam, const char *base, const char *usuario) {
    int n = snprintf(dst, tam, "%s/%s/perfil.json", base, usuario);
    return n >= 0 && (size_t)n < tam;     /* false si hubo error o truncamiento */
}

int main(void) {
    char ruta[32];
    if (!ruta_de_usuario(ruta, sizeof ruta, "/var/datos", "ana")) {
        fputs("ruta demasiado larga\\n", stderr);
        return 1;
    }
    puts(ruta);
    return 0;
}`,
        },
        { type: "h2", text: "Leer líneas de forma segura" },
        {
          type: "p",
          text: "`gets` fue eliminada del estándar en C11 porque es imposible usarla sin riesgo. Usa `fgets(buf, sizeof buf, stdin)`, que lee como máximo `tam - 1` bytes, conserva el `'\\n'` si cabe y devuelve `NULL` al final de la entrada. Para quitar el salto de línea, `buf[strcspn(buf, \"\\n\")] = '\\0';` funciona incluso si no hay salto. En POSIX, `getline` reserva memoria dinámica para líneas de cualquier largo.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <ctype.h>
#include <stdio.h>
#include <string.h>

int main(void) {
    char linea[256];
    while (fgets(linea, sizeof linea, stdin)) {
        linea[strcspn(linea, "\\n")] = '\\0';
        size_t vocales = 0;
        for (size_t i = 0; linea[i] != '\\0'; i++) {
            int c = tolower((unsigned char)linea[i]);   /* cast obligatorio para ctype */
            if (strchr("aeiou", c)) vocales++;
        }
        printf("%zu\\n", vocales);
    }
    return 0;
}`,
        },
        {
          type: "p",
          text: "Para convertir texto a números evita `atoi`, que no informa errores: `atoi(\"12abc\")` devuelve 12 y `atoi(\"abc\")` devuelve 0 sin distinguirlo de un cero real. Usa `strtol` con un puntero final y `errno`: pon `errno = 0` antes de llamar, comprueba que el puntero final avanzó, que apunta al terminador (o al resto esperado) y que `errno` no quedó en `ERANGE`. Es más verboso, pero es la diferencia entre aceptar entrada inválida en silencio o rechazarla.",
        },
        { type: "h2", text: "Cadenas y Unicode" },
        {
          type: "p",
          text: "En sistemas modernos el texto casi siempre está en **UTF-8**, donde un carácter como `ñ` ocupa dos bytes. `strlen(\"ñ\")` vale 2, invertir una cadena byte a byte rompe los caracteres multibyte y `toupper` no sabe nada de acentos. Si tu programa manipula texto humano, trata las cadenas como secuencias de bytes opacas o usa una biblioteca como ICU; si solo procesa ASCII, documenta y valida esa suposición.",
        },
      ],
      keyTakeaways: [
        "Una cadena de C es un arreglo de `char` terminado en `'\\0'`; el tamaño del buffer no viaja con ella.",
        "Evita `strcpy`, `strcat` y `gets`; usa `snprintf` y `fgets` comprobando sus retornos.",
        "`strncpy` puede dejar la cadena sin terminador.",
        "Convierte a `unsigned char` antes de llamar a funciones de `<ctype.h>`.",
        "En UTF-8, bytes no son caracteres.",
      ],
    },
    // ───────────────────────────── INTERMEDIO ─────────────────────────────
    {
      slug: "c-memoria-dinamica-malloc-free-valgrind",
      title: "Memoria dinámica en C: malloc, free y Valgrind",
      summary:
        "Pila frente a heap, malloc, calloc, realloc y free sin fugas, patrones de propiedad y cómo detectar errores con Valgrind y AddressSanitizer.",
      skillId: "c",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "En C tú decides cuánto vive cada dato. Las variables locales viven en la **pila** y desaparecen al salir de la función. Cuando necesitas memoria cuyo tamaño solo conoces en ejecución o que debe sobrevivir a la función que la crea, la pides al **heap** con `malloc` y la devuelves con `free`. Sin recolector de basura, cada `malloc` exitoso necesita exactamente un `free`.",
        },
        { type: "h2", text: "La familia malloc" },
        {
          type: "list",
          items: [
            "`malloc(n)`: reserva `n` bytes sin inicializar. Devuelve `NULL` si falla.",
            "`calloc(cant, tam)`: reserva `cant * tam` bytes a cero y detecta el desbordamiento de la multiplicación.",
            "`realloc(p, n)`: cambia el tamaño; puede mover el bloque. Si falla devuelve `NULL` y el bloque original **sigue siendo válido**.",
            "`free(p)`: libera. `free(NULL)` es válido y no hace nada.",
          ],
        },
        {
          type: "code",
          lang: "c",
          code: `#include <stdint.h>
#include <stdlib.h>

typedef struct {
    int *datos;
    size_t len, cap;
} VecInt;

int vec_push(VecInt *v, int x) {
    if (v->len == v->cap) {
        size_t nueva = v->cap ? v->cap * 2 : 8;
        if (nueva > SIZE_MAX / sizeof *v->datos) return -1;      /* evita desbordar el tamaño */
        int *tmp = realloc(v->datos, nueva * sizeof *v->datos);  /* nunca: v->datos = realloc(...) */
        if (!tmp) return -1;                                     /* v->datos sigue intacto */
        v->datos = tmp;
        v->cap = nueva;
    }
    v->datos[v->len++] = x;
    return 0;
}

void vec_liberar(VecInt *v) {
    free(v->datos);
    *v = (VecInt){0};      /* evita punteros colgantes y dobles free */
}`,
          caption: "Un vector dinámico con crecimiento geométrico: el patrón más usado en C.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Escribe `malloc(n * sizeof *p)` en lugar de `malloc(n * sizeof(int))`: si cambias el tipo de `p`, el tamaño se ajusta solo. Y no conviertas el resultado de `malloc` con un cast en C: es innecesario y puede ocultar que olvidaste incluir `<stdlib.h>`.",
        },
        { type: "h2", text: "Los errores clásicos" },
        {
          type: "list",
          items: [
            "**Fuga de memoria**: perder el último puntero a un bloque sin liberarlo.",
            "**Use-after-free**: usar un puntero después de `free`. Es una de las vulnerabilidades más explotadas.",
            "**Doble free**: liberar dos veces el mismo bloque; corrompe el asignador.",
            "**Desbordamiento de heap**: escribir más allá del tamaño reservado, a menudo por olvidar el byte del terminador (`malloc(strlen(s))` en vez de `strlen(s) + 1`).",
            "**Retornar la dirección de una variable local**: la pila se reutiliza y el puntero queda colgando.",
          ],
        },
        { type: "h2", text: "Propiedad: quién libera qué" },
        {
          type: "p",
          text: "C no expresa la propiedad en los tipos, así que debes hacerlo en la documentación y en los nombres. Una convención extendida: cada `xxx_crear` tiene su `xxx_destruir`; las funciones que devuelven memoria nueva lo dicen (“el llamador debe liberar con `free`”); y en funciones con varios recursos se usa un único punto de salida con `goto` para la limpieza, el patrón que verás en el kernel de Linux.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <stdio.h>
#include <stdlib.h>

int procesar(const char *ruta) {
    int resultado = -1;
    char *buf = NULL;
    FILE *f = fopen(ruta, "rb");
    if (!f) goto fin;

    buf = malloc(4096);
    if (!buf) goto fin;

    if (fread(buf, 1, 4096, f) == 0 && ferror(f)) goto fin;
    /* ... trabajo ... */
    resultado = 0;

fin:
    free(buf);              /* seguro aunque sea NULL */
    if (f) fclose(f);
    return resultado;
}`,
        },
        { type: "h2", text: "Detectar errores: Valgrind y ASan" },
        {
          type: "p",
          text: "**Valgrind** ejecuta tu programa en una CPU virtual y reporta lecturas de memoria no inicializada, accesos inválidos, dobles free y fugas, sin recompilar (aunque con `-g` verás líneas exactas). Es lento, unas 20 a 50 veces. **AddressSanitizer** (`-fsanitize=address`) requiere recompilar pero es mucho más rápido y detecta también desbordamientos en la pila y en globales. Usa ambos: ASan en cada ejecución de tests y Valgrind para investigar.",
        },
        {
          type: "code",
          lang: "bash",
          code: `gcc -std=c17 -g -O0 vec.c -o vec
valgrind --leak-check=full --show-leak-kinds=all --track-origins=yes ./vec

# ==4242== 32 bytes in 1 blocks are definitely lost in loss record 1 of 1
# ==4242==    at 0x4848899: malloc (vg_replace_malloc.c:381)
# ==4242==    by 0x109186: vec_push (vec.c:14)

gcc -std=c17 -g -fsanitize=address,undefined vec.c -o vec_asan && ./vec_asan`,
        },
      ],
      keyTakeaways: [
        "Cada `malloc`, `calloc` o `realloc` exitoso necesita exactamente un `free`.",
        "Asigna el resultado de `realloc` a un temporal: si falla, el bloque original sigue vivo.",
        "Comprueba desbordamientos al calcular tamaños y recuerda el byte del terminador.",
        "Documenta la propiedad y usa limpieza centralizada con `goto` cuando hay varios recursos.",
        "Valgrind y AddressSanitizer encuentran fugas, use-after-free y desbordamientos.",
      ],
    },
    {
      slug: "c-structs-unions-y-enums",
      title: "Structs, unions y enums en C",
      summary:
        "Modela datos con structs, entiende el padding y la alineación, usa unions etiquetadas y enums, y diseña tipos opacos para APIs estables.",
      skillId: "c",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Las `struct` agrupan datos relacionados, las `union` permiten que varios tipos compartan la misma memoria y los `enum` dan nombre a un conjunto de constantes enteras. Con estas tres herramientas, más los punteros, se construye todo el modelado de datos en C: desde paquetes de red hasta el árbol de sintaxis de un compilador.",
        },
        { type: "h2", text: "Structs e inicializadores designados" },
        {
          type: "code",
          lang: "c",
          code: `#include <stdio.h>
#include <stdint.h>

typedef struct {
    char     nombre[32];
    uint32_t id;
    double   saldo;
} Cliente;

void imprimir(const Cliente *c) {                 /* pasar por puntero: sin copiar */
    printf("%u %s %.2f\\n", c->id, c->nombre, c->saldo);   /* -> accede vía puntero */
}

int main(void) {
    Cliente a = {.id = 7, .nombre = "Lucía", .saldo = 120.5};   /* lo omitido queda en 0 */
    Cliente b = a;                                               /* copia campo a campo */
    b.id = 8;
    imprimir(&a);
    imprimir(&b);
    return 0;
}`,
          caption: "Los inicializadores designados (C99) son legibles y resistentes a reordenar campos.",
        },
        {
          type: "p",
          text: "Asignar structs copia todos sus bytes, incluidos los arreglos internos. Pero si la struct contiene **punteros**, solo se copia la dirección: ambos objetos compartirán el mismo bloque, y liberarlo desde uno deja colgando al otro. Las structs no se pueden comparar con `==`; escribe una función de comparación campo a campo.",
        },
        { type: "h2", text: "Padding y alineación" },
        {
          type: "p",
          text: "Cada tipo tiene una alineación (un `double` suele requerir direcciones múltiplo de 8). El compilador inserta bytes de **relleno** entre campos y al final para respetarla. Reordenar los campos de mayor a menor alineación reduce el tamaño, algo importante cuando tienes millones de elementos.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <stddef.h>
#include <stdio.h>

struct Mala  { char a; double b; char c; };   /* típicamente 24 bytes */
struct Buena { double b; char a; char c; };   /* típicamente 16 bytes */

int main(void) {
    printf("%zu %zu\\n", sizeof(struct Mala), sizeof(struct Buena));
    printf("offset de b: %zu\\n", offsetof(struct Mala, b));   /* 8 */
    _Static_assert(sizeof(struct Buena) <= 16, "Buena creció");
    return 0;
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "No escribas structs a disco o a la red con `fwrite(&s, sizeof s, 1, f)` esperando portabilidad: el padding, el orden de bytes (endianness) y el tamaño de los tipos cambian entre plataformas, y los bytes de relleno pueden filtrar datos sensibles de la memoria. Serializa campo a campo con un formato definido.",
        },
        { type: "h2", text: "Enums" },
        {
          type: "p",
          text: "Un `enum` define constantes enteras con nombre. En C no es un tipo fuerte: puedes asignar cualquier `int` a una variable `enum`. Aun así mejora la legibilidad y permite que `-Wswitch` avise cuando un `switch` olvida un caso. C23 permite fijar el tipo subyacente: `enum Color : uint8_t { ROJO, VERDE };`.",
        },
        { type: "h2", text: "Unions etiquetadas" },
        {
          type: "p",
          text: "Una `union` reserva espacio para el mayor de sus miembros, y solo uno está “activo” a la vez. Por sí sola es peligrosa, porque nada indica cuál es; combinada con un `enum` que actúa de etiqueta forma una **unión etiquetada** (tagged union), el equivalente en C de los tipos suma de otros lenguajes.",
        },
        {
          type: "code",
          lang: "c",
          code: `typedef enum { VAL_ENTERO, VAL_REAL, VAL_TEXTO } TipoValor;

typedef struct {
    TipoValor tipo;
    union {
        long        entero;
        double      real;
        const char *texto;
    };                      /* union anónima (C11) */
} Valor;

void mostrar(const Valor *v) {
    switch (v->tipo) {
    case VAL_ENTERO: printf("%ld\\n", v->entero); break;
    case VAL_REAL:   printf("%g\\n", v->real);    break;
    case VAL_TEXTO:  printf("%s\\n", v->texto);   break;
    }                       /* sin default: -Wswitch avisa si agregas un tipo */
}`,
        },
        { type: "h2", text: "Tipos opacos y miembros flexibles" },
        {
          type: "list",
          items: [
            "**Tipo opaco**: declara `typedef struct Conexion Conexion;` en el header y define los campos solo en el `.c`. Los usuarios manejan punteros, y puedes cambiar la estructura interna sin romper la ABI.",
            "**Miembro de arreglo flexible**: `struct Mensaje { size_t len; char datos[]; };` reservado con `malloc(sizeof(struct Mensaje) + len)` guarda cabecera y datos en un solo bloque.",
            "**Campos de bits** (`unsigned activo : 1;`) ahorran espacio, pero su disposición depende de la implementación: no los uses para mapear formatos binarios externos.",
          ],
        },
      ],
      keyTakeaways: [
        "Pasa structs grandes por puntero y usa inicializadores designados.",
        "Copiar una struct con punteros comparte los bloques apuntados.",
        "Ordena campos por alineación y nunca serialices structs crudas.",
        "Una union solo es segura con una etiqueta que diga qué miembro está activo.",
        "Los tipos opacos dan encapsulación y estabilidad de ABI en C.",
      ],
    },
    {
      slug: "c-preprocesador-y-macros",
      title: "El preprocesador de C: macros, includes y compilación condicional",
      summary:
        "Usa #define, macros con parámetros, compilación condicional, X-macros y _Generic sin caer en las trampas clásicas del preprocesador de C.",
      skillId: "c",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El preprocesador corre antes del compilador y trabaja con texto (técnicamente con tokens), sin saber nada de tipos ni de alcance. Es poderoso: permite configurar el código por plataforma, generar código repetitivo y escribir aserciones. También es la fuente de errores difíciles de leer, así que la regla es usarlo para lo que el lenguaje no puede hacer de otra forma.",
        },
        { type: "h2", text: "Directivas básicas" },
        {
          type: "list",
          items: [
            "`#include <x.h>` busca en las rutas del sistema; `#include \"x.h\"` busca primero junto al archivo actual.",
            "`#define NOMBRE valor` define una macro objeto; `#undef` la elimina.",
            "`#if`, `#ifdef`, `#elif`, `#else`, `#endif` compilan código según condiciones.",
            "`#error \"mensaje\"` detiene la compilación con un mensaje; útil para configuraciones no soportadas.",
            "Macros predefinidas: `__FILE__`, `__LINE__`, `__func__` (identificador, no macro), `__STDC_VERSION__`.",
          ],
        },
        { type: "h2", text: "Macros con parámetros y sus trampas" },
        {
          type: "code",
          lang: "c",
          code: `#define CUADRADO_MAL(x) x * x
#define CUADRADO(x) ((x) * (x))

int a = CUADRADO_MAL(1 + 2);   /* 1 + 2 * 1 + 2 = 5, no 9 */
int b = CUADRADO(1 + 2);       /* 9 */

int i = 3;
int c = CUADRADO(i++);         /* ¡i se incrementa dos veces! comportamiento indefinido */

/* Mejor: una función inline, con tipos y evaluación única */
static inline int cuadrado(int x) { return x * x; }`,
          caption: "Paréntesis alrededor de cada parámetro y del resultado completo, siempre.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Antes de escribir una macro con parámetros, pregúntate si sirve una función `static inline` o una constante `enum`/`const`. Las funciones respetan tipos, evalúan cada argumento una vez y aparecen en el depurador. Reserva las macros para lo que necesita `__FILE__`/`__LINE__`, generación de código o compilación condicional.",
        },
        { type: "h2", text: "Macros de varias sentencias" },
        {
          type: "p",
          text: "Una macro que expande a varias sentencias debe envolverse en `do { ... } while (0)`. Así se comporta como una sola sentencia y funciona bien dentro de un `if` sin llaves seguido de `else`.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <stdio.h>
#include <stdlib.h>

#define VERIFICAR(cond, msg)                                              \\
    do {                                                                  \\
        if (!(cond)) {                                                    \\
            fprintf(stderr, "%s:%d: %s: %s\\n", __FILE__, __LINE__, #cond, msg); \\
            abort();                                                      \\
        }                                                                 \\
    } while (0)

#define CONCAT(a, b) a##b         /* ## pega tokens */
#define TEXTO(x) #x               /* # convierte en cadena */

int main(void) {
    int CONCAT(valor, 1) = 10;    /* int valor1 = 10; */
    VERIFICAR(valor1 > 0, "valor1 debe ser positivo");
    puts(TEXTO(hola mundo));      /* "hola mundo" */
    return 0;
}`,
        },
        { type: "h2", text: "Compilación condicional" },
        {
          type: "code",
          lang: "c",
          code: `#if defined(_WIN32)
#  include <windows.h>
#  define SEPARADOR '\\\\'
#elif defined(__linux__) || defined(__APPLE__)
#  include <unistd.h>
#  define SEPARADOR '/'
#else
#  error "plataforma no soportada"
#endif

#ifndef NDEBUG
#  define LOG_DEBUG(...) fprintf(stderr, __VA_ARGS__)
#else
#  define LOG_DEBUG(...) ((void)0)
#endif`,
        },
        {
          type: "p",
          text: "`NDEBUG` es especial: si está definida, `assert()` de `<assert.h>` no hace nada. Por eso nunca pongas efectos secundarios dentro de un `assert` (`assert(inicializar() == 0)` desaparece en release). Para verificaciones en tiempo de compilación usa `_Static_assert` (o `static_assert` en C23).",
        },
        {
          type: "p",
          text: "Las macros también controlan qué partes de la biblioteca estándar ves. Con `-std=c17`, GCC oculta las funciones POSIX y GNU de los headers; defines `_POSIX_C_SOURCE 200809L` (o `_GNU_SOURCE`) **antes del primer `#include`** para habilitarlas. Es una fuente frecuente de errores del tipo “implicit declaration of function `strdup`” al pasar de `-std=gnu17` a `-std=c17`. Lo ideal es definirlas en la línea de compilación (`-D_POSIX_C_SOURCE=200809L`) para que sean coherentes en todo el proyecto.",
        },
        { type: "h2", text: "X-macros y _Generic" },
        {
          type: "p",
          text: "Las **X-macros** mantienen sincronizadas listas que deben coincidir, como un `enum` y su tabla de nombres. `_Generic` (C11) elige una expresión según el tipo de su argumento, lo que permite macros “sobrecargadas” con verificación de tipos.",
        },
        {
          type: "code",
          lang: "c",
          code: `#define COLORES(X) X(ROJO) X(VERDE) X(AZUL)

#define COMO_ENUM(n) COLOR_##n,
#define COMO_TEXTO(n) #n,
typedef enum { COLORES(COMO_ENUM) COLOR_TOTAL } Color;
static const char *const nombres_color[] = { COLORES(COMO_TEXTO) };

#define VALOR_ABS(x) _Generic((x), int: abs, long: labs, double: fabs)(x)`,
        },
        {
          type: "p",
          text: "Para depurar una macro, mira su expansión con `gcc -E archivo.c | less` o, para una sola expresión, con la opción `-dD`. Ver el texto expandido resuelve la mayoría de los misterios en segundos.",
        },
      ],
      keyTakeaways: [
        "El preprocesador sustituye texto antes de compilar y no entiende tipos.",
        "Pon paréntesis en parámetros y resultado; cuidado con argumentos con efectos secundarios.",
        "Macros de varias sentencias dentro de `do { ... } while (0)`.",
        "Prefiere `static inline` y `_Static_assert` cuando el lenguaje lo permite.",
        "Nunca pongas efectos secundarios dentro de `assert`.",
      ],
    },
    {
      slug: "c-archivos-y-entrada-salida-posix",
      title: "Archivos y entrada/salida en C: stdio y llamadas POSIX",
      summary:
        "Lee y escribe archivos con stdio, maneja errores con errno, entiende el buffering y usa open, read, write y los descriptores de POSIX.",
      skillId: "c",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "C ofrece dos niveles de E/S. La biblioteca estándar `<stdio.h>` es portable y tiene buffering: `FILE *`, `fopen`, `fgets`, `fprintf`. Debajo, en sistemas tipo Unix, están las llamadas al sistema **POSIX**: descriptores de archivo enteros, `open`, `read`, `write` y `close`. Un programador de sistemas necesita los dos.",
        },
        { type: "h2", text: "stdio: archivos con buffering" },
        {
          type: "code",
          lang: "c",
          code: `#include <errno.h>
#include <stdio.h>
#include <string.h>

int copiar_texto(const char *origen, const char *destino) {
    FILE *in = fopen(origen, "r");
    if (!in) {
        fprintf(stderr, "no se pudo abrir %s: %s\\n", origen, strerror(errno));
        return -1;
    }
    FILE *out = fopen(destino, "w");
    if (!out) { fclose(in); return -1; }

    char linea[1024];
    while (fgets(linea, sizeof linea, in)) {
        if (fputs(linea, out) == EOF) break;
    }
    int error = ferror(in) || ferror(out);
    fclose(in);
    if (fclose(out) != 0) error = 1;   /* fclose vacía el buffer: ¡puede fallar! */
    return error ? -1 : 0;
}`,
          caption: "Comprueba el retorno de `fclose` en archivos de escritura: ahí se detectan disco lleno y errores de red.",
        },
        {
          type: "list",
          items: [
            "Modos: `\"r\"` leer, `\"w\"` truncar o crear, `\"a\"` agregar, `\"+\"` lectura y escritura, `\"b\"` binario (relevante en Windows). C11 añadió `\"x\"` para fallar si el archivo existe.",
            "Para binario usa `fread`/`fwrite`, que devuelven la cantidad de elementos transferidos; compáralos con lo pedido.",
            "Distingue fin de archivo de error con `feof` y `ferror` **después** de que una lectura falle, no antes.",
            "`fseek`/`ftell` posicionan; para archivos grandes en POSIX usa `fseeko`/`ftello` con `off_t`.",
          ],
        },
        { type: "h2", text: "errno y el manejo de errores" },
        {
          type: "p",
          text: "Muchas funciones de la biblioteca y del sistema indican fallo con un valor de retorno (`NULL`, `-1`, `EOF`) y dejan la causa en `errno`. Solo es significativo **inmediatamente después** de un fallo: cualquier llamada posterior, incluso `printf`, puede cambiarlo. Guárdalo en una variable local si necesitas usarlo más tarde, y tradúcelo con `strerror` o `perror`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca uses `while (!feof(f))` como condición de un bucle de lectura: `feof` solo se vuelve verdadero **después** de una lectura fallida, así que procesarías la última línea dos veces o datos basura. El patrón correcto es iterar sobre el retorno de la lectura: `while (fgets(...))` o `while ((c = fgetc(f)) != EOF)`, con `c` de tipo `int`.",
        },
        { type: "h2", text: "Buffering" },
        {
          type: "p",
          text: "`stdout` tiene buffer de línea si está conectado a una terminal y buffer completo si está redirigido a un archivo o tubería; `stderr` no tiene buffer. Por eso los mensajes pueden aparecer en orden distinto según cómo ejecutes el programa. Usa `fflush(stdout)` cuando necesites que algo salga ya, y recuerda que un programa que termina con `_exit` o por una señal pierde lo que quedaba en el buffer.",
        },
        { type: "h2", text: "POSIX: descriptores de archivo" },
        {
          type: "p",
          text: "En Unix todo es un archivo: archivos regulares, tuberías, sockets y terminales se manejan con un **descriptor**, un entero pequeño. `0`, `1` y `2` son la entrada, la salida y el error estándar. Las llamadas al sistema no tienen buffer en espacio de usuario, y `read` y `write` pueden transferir **menos** bytes de los pedidos, así que hay que iterar.",
        },
        {
          type: "code",
          lang: "c",
          code: `#define _POSIX_C_SOURCE 200809L
#include <errno.h>
#include <fcntl.h>
#include <sys/types.h>
#include <unistd.h>

/* Escribe todo el buffer, reintentando escrituras parciales e interrupciones. */
ssize_t escribir_todo(int fd, const void *buf, size_t n) {
    const char *p = buf;
    size_t restante = n;
    while (restante > 0) {
        ssize_t w = write(fd, p, restante);
        if (w < 0) {
            if (errno == EINTR) continue;   /* interrumpida por una señal */
            return -1;
        }
        p += w;
        restante -= (size_t)w;
    }
    return (ssize_t)n;
}

int guardar(const char *ruta, const char *datos, size_t n) {
    int fd = open(ruta, O_WRONLY | O_CREAT | O_TRUNC | O_CLOEXEC, 0640);
    if (fd < 0) return -1;
    int ok = escribir_todo(fd, datos, n) == (ssize_t)n && fsync(fd) == 0;
    if (close(fd) != 0) ok = 0;
    return ok ? 0 : -1;
}`,
          caption: "`_POSIX_C_SOURCE` habilita las declaraciones POSIX al compilar con `-std=c17`.",
        },
        { type: "h2", text: "Procesos y otros básicos de POSIX" },
        {
          type: "list",
          items: [
            "`fork()` duplica el proceso; `execvp()` reemplaza la imagen por otro programa; `waitpid()` recoge el estado del hijo y evita procesos zombie.",
            "`pipe()` crea un par de descriptores conectados; combinado con `dup2()` así implementa el shell las tuberías `|`.",
            "Las señales (`SIGINT`, `SIGTERM`) se manejan con `sigaction`; dentro del manejador solo puedes llamar funciones async-signal-safe, por eso lo habitual es solo activar una bandera `volatile sig_atomic_t`.",
            "Para escrituras atómicas de archivos de configuración, escribe a un archivo temporal, haz `fsync` y luego `rename()` sobre el original.",
          ],
        },
      ],
      keyTakeaways: [
        "stdio es portable y con buffer; POSIX expone descriptores y llamadas al sistema.",
        "Comprueba cada retorno, incluido `fclose`, y lee `errno` justo después del fallo.",
        "Itera sobre el resultado de la lectura, nunca con `while (!feof(f))`.",
        "`read` y `write` pueden ser parciales o interrumpirse con `EINTR`: reintenta.",
        "`fork`, `exec`, `waitpid`, `pipe` y `dup2` son la base de los procesos en Unix.",
      ],
    },
    // ───────────────────────────── AVANZADO ─────────────────────────────
    {
      slug: "c-manipulacion-de-bits",
      title: "Manipulación de bits en C",
      summary:
        "Operadores de bits, máscaras, banderas, desplazamientos seguros, endianness y trucos útiles para protocolos, drivers y estructuras compactas en C.",
      skillId: "c",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Trabajar a nivel de bits es cotidiano en programación de sistemas: registros de hardware, banderas de permisos, protocolos de red, compresión, criptografía y estructuras como los bitsets o los filtros de Bloom. C te da operadores directos para ello, con algunas reglas que conviene respetar para no caer en comportamiento indefinido.",
        },
        { type: "h2", text: "Los operadores" },
        {
          type: "list",
          items: [
            "`a & b` (AND): bit a 1 si ambos lo están. Sirve para **probar** y **limpiar** bits con una máscara.",
            "`a | b` (OR): bit a 1 si alguno lo está. Sirve para **encender** bits.",
            "`a ^ b` (XOR): bit a 1 si difieren. Sirve para **alternar** bits.",
            "`~a` (NOT): invierte todos los bits.",
            "`a << n` y `a >> n`: desplazan. Un desplazamiento a la izquierda de 1 equivale a multiplicar por 2 en sin signo.",
          ],
        },
        {
          type: "code",
          lang: "c",
          code: `#include <stdint.h>
#include <stdbool.h>

#define PERM_LEER     (1u << 0)
#define PERM_ESCRIBIR (1u << 1)
#define PERM_EJECUTAR (1u << 2)

static inline uint32_t encender(uint32_t f, uint32_t m) { return f | m; }
static inline uint32_t apagar(uint32_t f, uint32_t m)   { return f & ~m; }
static inline uint32_t alternar(uint32_t f, uint32_t m) { return f ^ m; }
static inline bool     tiene(uint32_t f, uint32_t m)    { return (f & m) == m; }

/* uso:
   uint32_t p = PERM_LEER | PERM_ESCRIBIR;
   p = apagar(p, PERM_ESCRIBIR);
   if (tiene(p, PERM_LEER)) ...               */`,
          caption: "Banderas como potencias de dos: se combinan con `|` y se prueban con `&`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Haz la manipulación de bits con tipos **sin signo**. Desplazar a la izquierda un valor con signo negativo, o hacer que `1 << 31` desborde un `int` de 32 bits, es comportamiento indefinido; desplazar a la derecha un negativo es definido por la implementación. Además, desplazar por una cantidad mayor o igual al ancho del tipo (`x << 32` con `uint32_t`) es UB en cualquier caso.",
        },
        { type: "h2", text: "Extraer y empaquetar campos" },
        {
          type: "p",
          text: "Muchos formatos binarios empaquetan varios campos en un entero. Para extraer un campo de `ancho` bits que empieza en `pos`, desplazas a la derecha y aplicas una máscara. Para escribirlo, limpias el rango y haces OR con el valor desplazado.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <stdint.h>

static inline uint32_t mascara(unsigned ancho) {
    return ancho >= 32 ? UINT32_MAX : ((UINT32_C(1) << ancho) - 1u);   /* evita x << 32 */
}

static inline uint32_t leer_campo(uint32_t x, unsigned pos, unsigned ancho) {
    return (x >> pos) & mascara(ancho);
}

static inline uint32_t escribir_campo(uint32_t x, unsigned pos, unsigned ancho, uint32_t v) {
    uint32_t m = mascara(ancho) << pos;
    return (x & ~m) | ((v << pos) & m);
}

/* Color RGB565: 5 bits rojo, 6 verde, 5 azul */
static inline uint16_t rgb565(unsigned r, unsigned g, unsigned b) {
    return (uint16_t)(((r >> 3) << 11) | ((g >> 2) << 5) | (b >> 3));
}`,
        },
        { type: "h2", text: "Trucos clásicos" },
        {
          type: "list",
          items: [
            "`x & (x - 1)` apaga el bit 1 menos significativo; `x != 0 && (x & (x - 1)) == 0` dice si `x` es potencia de 2.",
            "`x & -x` (en sin signo) aísla el bit 1 menos significativo.",
            "Contar bits encendidos: `__builtin_popcount` en GCC/Clang, o `stdc_count_ones` de `<stdbit.h>` en C23.",
            "`(x + 7u) & ~7u` redondea hacia arriba al múltiplo de 8 más cercano: útil para alinear tamaños.",
            "XOR de todos los elementos encuentra el único número que no está repetido en una lista de pares.",
          ],
        },
        { type: "h2", text: "Endianness y bytes en la red" },
        {
          type: "p",
          text: "El **orden de bytes** define cómo se guarda un entero multibyte en memoria: x86 y la mayoría de ARM son little-endian (byte menos significativo primero) y los protocolos de red usan big-endian. La forma portable de leer un entero de un buffer es construirlo byte a byte con desplazamientos: funciona igual en cualquier arquitectura y evita accesos desalineados y violaciones de aliasing.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <stdint.h>

static inline uint32_t leer_be32(const unsigned char *p) {
    return ((uint32_t)p[0] << 24) | ((uint32_t)p[1] << 16) |
           ((uint32_t)p[2] << 8)  |  (uint32_t)p[3];
}

static inline void escribir_be32(unsigned char *p, uint32_t v) {
    p[0] = (unsigned char)(v >> 24);
    p[1] = (unsigned char)(v >> 16);
    p[2] = (unsigned char)(v >> 8);
    p[3] = (unsigned char)v;
}`,
          caption: "Fíjate en el cast a `uint32_t` antes de desplazar: sin él, `p[0]` se promueve a `int` y `<< 24` puede desbordar.",
        },
        {
          type: "p",
          text: "Las funciones POSIX `htonl`, `ntohl`, `htons` y `ntohs` convierten entre orden del host y de red, y los compiladores reconocen el patrón byte a byte de arriba y lo convierten en una sola instrucción `bswap` o `movbe`. Escribe el código claro: el optimizador se encarga del rendimiento.",
        },
      ],
      keyTakeaways: [
        "Manipula bits con tipos sin signo y constantes con sufijo `u`.",
        "`|` enciende, `& ~` apaga, `^` alterna y `&` prueba.",
        "Desplazar por el ancho del tipo o más es comportamiento indefinido.",
        "Lee enteros de buffers byte a byte para ser independiente del endianness.",
      ],
    },
    {
      slug: "c-comportamiento-indefinido",
      title: "Comportamiento indefinido en C: qué es y cómo evitarlo",
      summary:
        "Los casos de comportamiento indefinido más comunes en C, cómo los explota el optimizador y las herramientas para detectarlos antes de producción.",
      skillId: "c",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "El estándar de C enumera más de doscientas situaciones de **comportamiento indefinido** (UB): casos en los que no impone ningún requisito al programa. No significa “el programa falla” ni “hace lo que haría el hardware”: significa que cualquier resultado es conforme, incluido que todo parezca funcionar hasta que cambias de compilador, de nivel de optimización o de máquina.",
        },
        { type: "h2", text: "Por qué existe" },
        {
          type: "p",
          text: "C se diseñó para ser eficiente en hardware muy distinto. Dejar ciertos casos indefinidos permite al compilador generar el código más rápido sin chequeos: no necesita comprobar límites, ni desbordamientos, ni nulos. Los optimizadores modernos van más allá y **asumen** que el UB no ocurre, y a partir de esa suposición eliminan código, reordenan operaciones o simplifican condiciones.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <limits.h>
#include <stdio.h>

int main(void) {
    /* 1) Desbordamiento con signo: el bucle puede volverse infinito con -O2 */
    for (int i = INT_MAX - 2; i > 0; i++) printf("%d\\n", i);

    /* 2) Fuera de límites: puede leer otra variable, basura o abortar */
    int a[4] = {0};
    int x = a[4];

    /* 3) Variable sin inicializar */
    int y;
    if (y > 0) puts("¿?");

    /* 4) Orden de evaluación: modificar i dos veces sin punto de secuencia */
    int i = 0;
    i = i++ + 1;
    (void)x;
    return 0;
}`,
          caption: "Cuatro clásicos. Ninguno es un error de compilación garantizado; algunos generan advertencias con `-Wall`.",
        },
        { type: "h2", text: "El catálogo que debes conocer" },
        {
          type: "list",
          items: [
            "Desbordamiento aritmético de enteros con signo, división por cero y `INT_MIN / -1`.",
            "Desplazamientos negativos o mayores o iguales al ancho del tipo.",
            "Acceso fuera de los límites de un arreglo y aritmética de punteros fuera del objeto.",
            "Desreferenciar `NULL`, usar memoria liberada, doble `free`.",
            "Leer variables automáticas no inicializadas.",
            "Violar el **strict aliasing**: acceder a un objeto a través de un puntero a un tipo incompatible (excepto `char`/`unsigned char`).",
            "Modificar un objeto dos veces, o leerlo y modificarlo, sin un punto de secuencia intermedio.",
            "Modificar un literal de cadena o un objeto `const`.",
            "Data races entre hilos (C11 `<threads.h>` o pthreads) sin sincronización.",
            "Llegar al final de una función no `void` y usar su valor de retorno.",
          ],
        },
        { type: "h2", text: "Cuando el optimizador borra tus chequeos" },
        {
          type: "p",
          text: "Un caso real que causó vulnerabilidades en el kernel de Linux: se desreferenciaba un puntero y **después** se comprobaba si era nulo. Como desreferenciar `NULL` es UB, el compilador dedujo que el puntero no podía ser nulo y eliminó el chequeo. Lo mismo pasa con verificaciones de desbordamiento escritas con la operación que desborda.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <limits.h>
#include <stdbool.h>

/* MAL: si a + b desborda ya hubo UB; el compilador puede eliminar la condición */
bool suma_ok_mal(int a, int b) { return a + b >= a; }

/* BIEN: comprobar antes de operar */
bool suma_segura(int a, int b, int *res) {
    if ((b > 0 && a > INT_MAX - b) || (b < 0 && a < INT_MIN - b)) return false;
    *res = a + b;
    return true;
}

/* BIEN (GCC/Clang, y C23 con <stdckdint.h>: ckd_add) */
bool suma_builtin(int a, int b, int *res) { return !__builtin_add_overflow(a, b, res); }`,
        },
        {
          type: "callout",
          tone: "info",
          text: "C23 estandarizó `<stdckdint.h>` con `ckd_add`, `ckd_sub` y `ckd_mul`, que devuelven `true` si la operación desbordó. Si tu compilador lo soporta, es la forma más clara y portable de hacer aritmética verificada.",
        },
        { type: "h2", text: "Strict aliasing y type punning" },
        {
          type: "p",
          text: "Leer los bits de un `float` con `*(uint32_t *)&f` viola el aliasing estricto. La forma correcta en C es `memcpy(&u, &f, sizeof u)`, que los compiladores optimizan a una simple instrucción; leer otro miembro de una `union` también está permitido en C (no en C++). Algunos proyectos, como el kernel, compilan con `-fno-strict-aliasing` para desactivar esa optimización.",
        },
        { type: "h2", text: "Tu kit de defensa" },
        {
          type: "list",
          items: [
            "Advertencias: `-Wall -Wextra -Wpedantic -Wshadow -Wconversion -Wnull-dereference` y `-Werror` en CI.",
            "UndefinedBehaviorSanitizer: `-fsanitize=undefined` detecta desbordamientos, desplazamientos inválidos, desalineación y más, con archivo y línea.",
            "AddressSanitizer y Valgrind para errores de memoria.",
            "Análisis estático: `gcc -fanalyzer`, `clang --analyze`, cppcheck o herramientas comerciales.",
            "Guías como SEI CERT C y MISRA C para equipos de sistemas críticos.",
          ],
        },
      ],
      keyTakeaways: [
        "UB significa que el estándar no impone nada: cualquier resultado es posible.",
        "El optimizador asume que no hay UB y puede eliminar tus chequeos.",
        "Verifica el desbordamiento antes de operar o usa `ckd_add`/`__builtin_add_overflow`.",
        "Usa `memcpy` para reinterpretar bits sin violar el aliasing estricto.",
        "UBSan, ASan y `-fanalyzer` convierten UB silencioso en errores visibles.",
      ],
    },
    // ───────────────────────────── EN PRODUCCIÓN ─────────────────────────────
    {
      slug: "c-make-y-depuracion-con-gdb",
      title: "Construir con make y depurar con gdb",
      summary:
        "Escribe un Makefile con dependencias automáticas y modos debug y release, y depura programas en C con gdb: breakpoints, backtraces y core dumps.",
      skillId: "c",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "En proyectos de C vas a encontrar `make` en todas partes: desde el kernel de Linux hasta firmware de microcontroladores. Aunque CMake o Meson son comunes en proyectos grandes, entender `make` es imprescindible. Y cuando el programa falla, `gdb` es la herramienta que te deja detenerlo, inspeccionarlo y entender qué pasó.",
        },
        { type: "h2", text: "Cómo piensa make" },
        {
          type: "p",
          text: "Un `Makefile` describe **objetivos**, sus **dependencias** y la **receta** para construirlos. `make` compara fechas de modificación: solo reconstruye un objetivo si alguna dependencia es más nueva. Así, al cambiar un `.c`, solo se recompila ese archivo y se vuelve a enlazar.",
        },
        {
          type: "code",
          lang: "makefile",
          code: `CC      ?= gcc
CFLAGS  ?= -std=c17 -Wall -Wextra -Wpedantic -Wconversion
CPPFLAGS += -Iinclude -MMD -MP          # -MMD genera dependencias de headers (.d)
LDLIBS  += -lm

SRC := $(wildcard src/*.c)
OBJ := $(SRC:src/%.c=build/%.o)
BIN := build/inventario

.PHONY: all debug release clean test

all: debug

debug:   CFLAGS += -g -O0 -fsanitize=address,undefined
debug:   LDFLAGS += -fsanitize=address,undefined
debug:   $(BIN)

release: CFLAGS += -O2 -DNDEBUG -D_FORTIFY_SOURCE=3 -fstack-protector-strong
release: $(BIN)

$(BIN): $(OBJ)
\t$(CC) $(LDFLAGS) $^ $(LDLIBS) -o $@

build/%.o: src/%.c | build
\t$(CC) $(CPPFLAGS) $(CFLAGS) -c $< -o $@

build:
\tmkdir -p $@

test: debug
\t./tests/run.sh $(BIN)

clean:
\trm -rf build

-include $(OBJ:.o=.d)`,
          caption: "Las recetas deben empezar con un carácter de tabulación real, no con espacios.",
        },
        {
          type: "list",
          items: [
            "`$@` es el objetivo, `$<` la primera dependencia y `$^` todas las dependencias.",
            "`-MMD -MP` hace que el compilador escriba qué headers usa cada `.c`; con `-include` make recompila cuando cambia un header.",
            "`.PHONY` marca objetivos que no son archivos, como `clean` o `test`.",
            "`make -j$(nproc)` compila en paralelo; un Makefile con dependencias correctas lo soporta sin problemas.",
            "Para CI y proyectos multiplataforma, CMake o Meson generan estos archivos por ti.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si olvidas las dependencias de headers, cambiar una struct en un `.h` no recompila los `.c` que la usan. El resultado son objetos con tamaños de struct distintos enlazados juntos: corrupción de memoria imposible de entender. Usa `-MMD -MP` o un `make clean` ante la duda.",
        },
        { type: "h2", text: "Depurar con gdb" },
        {
          type: "p",
          text: "Compila con `-g` (y preferiblemente `-O0` u `-Og`) para que gdb pueda mapear instrucciones a líneas y variables. Luego ejecuta el programa bajo gdb, pon **breakpoints**, avanza paso a paso e inspecciona el estado.",
        },
        {
          type: "code",
          lang: "bash",
          code: `gcc -std=c17 -g -Og inventario.c -o inventario
gdb --args ./inventario datos.csv

(gdb) break procesar_linea          # breakpoint en una función
(gdb) break inventario.c:42 if n > 100   # condicional
(gdb) run
(gdb) next                          # siguiente línea (sin entrar en funciones)
(gdb) step                          # entrar en la función
(gdb) print *item                   # inspeccionar una struct
(gdb) print arr[0]@10               # 10 elementos de un arreglo
(gdb) watch total                   # detener cuando cambie la variable
(gdb) backtrace                     # pila de llamadas tras un fallo
(gdb) frame 2                       # moverse a otro marco
(gdb) info locals
(gdb) continue`,
        },
        { type: "h2", text: "Core dumps y fallos en producción" },
        {
          type: "p",
          text: "Cuando un programa en producción muere por `SIGSEGV`, el sistema puede guardar un **core dump**: una foto de la memoria del proceso. Con `ulimit -c unlimited` (o `coredumpctl` en sistemas con systemd) lo obtienes, y con `gdb ./programa core` ves el backtrace exacto del fallo. Conserva los binarios con símbolos de depuración (o archivos de símbolos separados con `objcopy --only-keep-debug`) de cada versión desplegada.",
        },
        {
          type: "list",
          items: [
            "`gdb -p <pid>` se adjunta a un proceso que está colgado para ver dónde está bloqueado.",
            "`thread apply all bt` muestra la pila de todos los hilos: indispensable para deadlocks.",
            "rr (record and replay) graba una ejecución y permite depurar hacia atrás, ideal para fallos intermitentes.",
            "`strace` muestra las llamadas al sistema y `ltrace` las llamadas a bibliotecas: muchas veces revelan el problema sin abrir el depurador.",
          ],
        },
        {
          type: "p",
          text: "Un buen flujo de trabajo combina todo: `make debug` con sanitizers para desarrollo diario, `make test` en CI con la misma configuración y `make release` con hardening y símbolos separados para producción. Cuando algo falla, el informe del sanitizer o el backtrace de gdb deberían ser tu primer paso, antes de llenar el código de `printf`.",
        },
      ],
      keyTakeaways: [
        "make reconstruye solo lo que cambió según objetivos, dependencias y fechas.",
        "Genera dependencias de headers con `-MMD -MP` para evitar binarios inconsistentes.",
        "Separa modos debug (sanitizers, `-g`) y release (optimización y hardening).",
        "En gdb: `break`, `run`, `next`, `step`, `print`, `watch` y `backtrace` cubren casi todo.",
        "Guarda símbolos de cada versión para analizar core dumps de producción.",
      ],
    },
    {
      slug: "c-codificacion-segura",
      title: "Codificación segura en C: buffer overflows, format strings y hardening",
      summary:
        "Cómo se explotan los desbordamientos de buffer y las cadenas de formato, cómo prevenirlos en C y qué mitigaciones activar en producción.",
      skillId: "c",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Una gran parte de las vulnerabilidades críticas de las últimas décadas en sistemas operativos, navegadores y dispositivos de red se deben a errores de memoria en código C o C++. Como programador de C, tu código suele estar justo en la frontera con datos no confiables: paquetes de red, archivos, argumentos. Esta lección cubre las clases de errores más importantes, cómo se previenen y las defensas en profundidad.",
        },
        { type: "h2", text: "Desbordamiento de buffer" },
        {
          type: "p",
          text: "Ocurre cuando escribes más datos de los que caben en un buffer. En la pila, el desbordamiento puede sobrescribir la dirección de retorno de la función y desviar la ejecución hacia código del atacante. En el heap, puede corromper metadatos del asignador u otros objetos, como punteros a función.",
        },
        {
          type: "code",
          lang: "c",
          code: `#include <stdio.h>
#include <string.h>

/* VULNERABLE: confía en que el nombre cabe */
void saludar_mal(const char *nombre) {
    char buf[32];
    strcpy(buf, nombre);                 /* nombre de 100 bytes = desbordamiento */
    printf("Hola, %s\\n", buf);
}

/* SEGURO: el tamaño viaja con el buffer y se valida */
int saludar(const char *nombre) {
    char buf[32];
    size_t n = strnlen(nombre, sizeof buf);
    if (n == sizeof buf) return -1;      /* demasiado largo: rechazar, no truncar en silencio */
    memcpy(buf, nombre, n + 1);
    printf("Hola, %s\\n", buf);
    return 0;
}`,
        },
        {
          type: "list",
          items: [
            "Valida longitudes e índices que vienen de afuera **antes** de usarlos, y decide explícitamente si truncas o rechazas.",
            "Cuidado con el error de uno (off-by-one): `buf[sizeof buf]` ya está fuera; reserva espacio para el `'\\0'`.",
            "Calcula tamaños con chequeo de desbordamiento: `n * sizeof(T)` con `n` controlado por el atacante puede dar la vuelta y producir un buffer diminuto.",
            "No uses `alloca` ni VLAs con tamaños controlados por la entrada: pueden saltarse la página de guarda de la pila.",
          ],
        },
        { type: "h2", text: "Vulnerabilidades de format string" },
        {
          type: "p",
          text: "`printf(entrada)` trata la entrada del usuario como cadena de formato. Un atacante puede usar `%x` para leer la pila, `%s` para leer memoria arbitraria y `%n` para **escribir** en memoria. La corrección es trivial: el formato siempre debe ser una constante.",
        },
        {
          type: "code",
          lang: "c",
          code: `void registrar(const char *mensaje_usuario) {
    printf(mensaje_usuario);          /* VULNERABLE */
    printf("%s", mensaje_usuario);    /* correcto */
    syslog(LOG_INFO, "%s", mensaje_usuario);   /* lo mismo vale para syslog, fprintf, snprintf... */
}

/* Tus propias funciones variádicas: pide al compilador que verifique el formato */
void log_error(const char *fmt, ...) __attribute__((format(printf, 1, 2)));`,
          caption: "`-Wformat=2 -Werror=format-security` convierte el primer caso en error de compilación.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los errores de enteros suelen ser la puerta de entrada a los de memoria: un tamaño negativo convertido a `size_t`, una suma que desborda antes del `malloc` o una resta sin signo que da la vuelta. Valida rangos con tipos sin signo y usa aritmética verificada (`ckd_add`, `__builtin_mul_overflow`) al calcular tamaños.",
        },
        { type: "h2", text: "Otras clases de errores" },
        {
          type: "list",
          items: [
            "**Use-after-free y doble free**: anula los punteros después de liberar y define claramente quién es el dueño de cada bloque.",
            "**TOCTOU** (time-of-check to time-of-use): comprobar un archivo con `access()` y luego abrirlo deja una ventana para cambiarlo. Abre primero y verifica sobre el descriptor (`fstat`), usando `O_NOFOLLOW` cuando corresponda.",
            "**Inyección de comandos**: no construyas comandos para `system()` con datos del usuario; usa `execve` con un arreglo de argumentos.",
            "**Fugas de información**: borra secretos con `explicit_bzero` o `memset_s` (un `memset` final puede eliminarse por el optimizador) y no envíes structs con padding sin inicializar.",
          ],
        },
        { type: "h2", text: "Mitigaciones del compilador y del sistema" },
        {
          type: "code",
          lang: "bash",
          code: `gcc -std=c17 -O2 \\
    -Wall -Wextra -Wformat=2 -Werror=format-security -Wconversion \\
    -D_FORTIFY_SOURCE=3 \\
    -fstack-protector-strong -fstack-clash-protection \\
    -fcf-protection=full \\
    -fPIE -pie -Wl,-z,relro,-z,now -Wl,-z,noexecstack \\
    servidor.c -o servidor

checksec --file=servidor    # verificar qué protecciones tiene el binario`,
        },
        {
          type: "p",
          text: "Los **canarios de pila** detectan sobrescrituras de la dirección de retorno, `_FORTIFY_SOURCE` agrega chequeos de tamaño en `memcpy`, `strcpy` o `sprintf` cuando el compilador conoce el destino, **ASLR** con PIE aleatoriza direcciones, **NX** impide ejecutar datos y **RELRO** protege la tabla de símbolos dinámicos. Ninguna es infalible, pero juntas encarecen mucho la explotación.",
        },
        {
          type: "p",
          text: "Completa la estrategia con fuzzing continuo de todo parser de entradas (libFuzzer o AFL++ con ASan), revisión de código con listas como SEI CERT C, privilegios mínimos en tiempo de ejecución (usuarios dedicados, `seccomp`, contenedores) y actualizaciones rápidas de dependencias como OpenSSL o zlib.",
        },
      ],
      keyTakeaways: [
        "Valida longitudes e índices externos antes de copiar; rechaza en lugar de truncar sin avisar.",
        "El formato de `printf` siempre debe ser una constante.",
        "Los desbordamientos de enteros en cálculos de tamaño llevan a desbordamientos de buffer.",
        "Activa `_FORTIFY_SOURCE`, stack protector, PIE, RELRO y NX en producción.",
        "Fuzzing con sanitizers y privilegios mínimos completan la defensa.",
      ],
    },
  ],
};

export default track;
