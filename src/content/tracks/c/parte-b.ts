import type { Lesson } from "../../types";

/** C: final de Punteros y texto, Memoria dinámica e inicio de Tus propios tipos (lecciones 7–12). Ver docs/curriculum/c.md */
const lessons: Lesson[] = [
  {
    slug: "c-cadenas-terminadas-en-nulo",
    title: "Cadenas terminadas en nulo",
    summary: "Cómo representa C el texto, qué es el terminador nulo y cómo copiar y construir cadenas con snprintf sin desbordar el buffer.",
    skillId: "c",
    level: "principiante",
    minutes: 8,
    module: "Punteros y texto",
    objective: "copiar, comparar y construir cadenas con `snprintf` sin desbordar el buffer y sin perder el terminador.",
    blocks: [
      {
        type: "p",
        text: "Una tienda online guarda el nombre de cada cliente en `char nombre[16]`. Funciona durante meses, hasta que se registra «María Fernanda de los Ángeles». Desde ese día, el pedido de esa clienta muestra caracteres raros y a veces el programa se cae. ¿Qué cambió?",
      },
      {
        type: "p",
        text: "C no tiene un tipo «texto». Una cadena es un arreglo de `char` con un byte especial al final que marca dónde termina. Las funciones que trabajan con texto recorren la memoria hasta encontrar ese byte, y no saben cuánto mide el arreglo.",
      },
      {
        type: "term",
        term: "Terminador nulo",
        definition: "el byte de valor cero (`'\\0'`) que marca el final de una cadena en C. Ocupa lugar: la palabra «hola» necesita 5 bytes.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cinta de casete sin contador: para saber dónde termina la canción, la reproduces hasta que llega el silencio. El terminador nulo es ese silencio. Si falta, el reproductor sigue con lo que haya grabado después, aunque sea de otra canción.",
      },
      { type: "h2", text: "Arreglos, literales y tamaños" },
      {
        type: "code",
        lang: "c",
        code: `#include <string.h>

char saludo[] = "hola";        /* 5 bytes: h o l a \\0  (se puede modificar) */
const char *ciudad = "Lima";   /* apunta a un literal: no lo modifiques */
char buf[16] = "";             /* buffer vacío, todo en cero */

/* sizeof saludo == 5   (bytes del arreglo, con el terminador)
   strlen(saludo) == 4  (caracteres hasta el terminador)        */`,
        caption: "`sizeof` mide el arreglo; `strlen` cuenta caracteres hasta el `\\0`. No son lo mismo.",
      },
      {
        type: "term",
        term: "Literal de cadena",
        definition: "un texto escrito entre comillas dobles en el código, como `\"Lima\"`. Vive en memoria de solo lectura: modificarlo es comportamiento indefinido.",
      },
      {
        type: "check",
        question: "Quieres guardar una copia del texto `\"Bogotá\"` (en UTF-8 la «á» ocupa 2 bytes) en un arreglo. ¿Cuántos bytes necesitas como mínimo?",
        options: [
          "6, uno por letra, porque el terminador nulo ya viene incluido en el texto.",
          "7, porque la «á» ocupa dos bytes y el resto, uno cada letra.",
          "8: siete bytes de texto más el terminador nulo.",
        ],
        answer: 2,
        explanation: "«Bogot» son 5 bytes, la «á» suma 2 y el terminador, 1 más: 8 en total. Olvidar el byte del terminador es uno de los errores más comunes de C.",
      },
      { type: "h2", text: "Copiar sin desbordar" },
      {
        type: "p",
        text: "`strcpy(dst, src)` copia hasta encontrar el terminador, sin mirar cuánto mide `dst`. Con el nombre largo de la clienta, escribió fuera del arreglo y pisó otros datos. Hay funciones que reciben el tamaño del destino, pero no todas hacen lo que su nombre promete:",
      },
      {
        type: "compare",
        caption: "Tres formas de copiar texto a un buffer de tamaño fijo",
        columns: ["¿Respeta el tamaño?", "¿Deja el terminador?"],
        rows: [
          { label: "`strcpy(dst, src)`", values: ["No: puede desbordar", "Sí"] },
          { label: "`strncpy(dst, src, n)`", values: ["Sí", "No siempre: si `src` es largo, no lo escribe"] },
          { label: "`snprintf(dst, n, \"%s\", src)`", values: ["Sí", "Sí, siempre, y avisa si recortó"] },
        ],
      },
      {
        type: "p",
        text: "`snprintf` escribe como mucho `n - 1` caracteres más el terminador, y devuelve cuántos **habría** escrito con espacio de sobra. Si ese número es mayor o igual que el tamaño, el texto se recortó, y tú decides qué hacer:",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <stdbool.h>
#include <stdio.h>

/* Arma "base/usuario.json". Devuelve false si no entra en el buffer. */
bool armar_ruta(char *dst, size_t tam, const char *base, const char *usuario) {
    int n = snprintf(dst, tam, "%s/%s.json", base, usuario);
    return n >= 0 && (size_t)n < tam;
}

/* Uso:
   char ruta[64];
   if (!armar_ruta(ruta, sizeof ruta, "/datos", nombre)) { error: muy largo } */`,
      },
      {
        type: "list",
        items: [
          "`strcmp(a, b)` compara: devuelve 0 si son iguales. Nunca compares cadenas con `==`, que compara direcciones.",
          "`strchr` y `strstr` buscan un carácter o un texto y devuelven `NULL` si no lo encuentran.",
          "`memcpy` copia una cantidad exacta de bytes; si el origen y el destino se superponen, usa `memmove`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: `if (nombre == \"admin\")`. Compila, pero compara dos direcciones de memoria, no el texto, y casi siempre da falso. Para comparar contenido usa `strcmp(nombre, \"admin\") == 0`.",
      },
      {
        type: "try",
        prompt: "Tienes `char codigo[8];` y quieres guardar el texto `\"PEDIDO-2026\"`. ¿Qué pasa con `strcpy`? ¿Y con `snprintf(codigo, sizeof codigo, \"%s\", \"PEDIDO-2026\")`? ¿Qué devuelve esta última?",
        answer: "`strcpy` escribe 12 bytes (11 caracteres más el terminador) en un arreglo de 8: desbordamiento. `snprintf` guarda `\"PEDIDO-\"` (7 caracteres más el terminador) y devuelve 11. Como 11 >= 8, sabes que recortó y puedes rechazar el dato o avisar.",
      },
      {
        type: "check",
        question: "Usas `strncpy(nombre, entrada, sizeof nombre)` y después `printf(\"%s\", nombre)`. Con una entrada muy larga, aparece basura al final del nombre. ¿Por qué?",
        options: [
          "Porque `strncpy` no copia caracteres con acentos y los reemplaza por bytes al azar en el destino.",
          "Porque si la entrada no entra, `strncpy` no pone el terminador y `printf` sigue leyendo memoria.",
          "Porque `printf` no puede imprimir arreglos de `char` y muestra lo que encuentra en la pila.",
        ],
        answer: 1,
        explanation: "`strncpy` llena el destino hasta `n` bytes y, si el origen es más largo, no agrega `'\\0'`. Sin terminador, `printf` sigue de largo. Por eso conviene `snprintf`, que siempre termina la cadena.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El texto más peligroso es el que escribe otra persona. En la próxima lección vas a leer líneas del teclado o de un archivo de forma segura y convertir texto en números detectando errores.",
      },
    ],
    keyTakeaways: [
      "Una cadena de C es un arreglo de `char` que termina en `'\\0'`; el terminador ocupa un byte más.",
      "`sizeof` mide el arreglo y `strlen` cuenta caracteres: no los confundas.",
      "Evita `strcpy` y desconfía de `strncpy`; usa `snprintf` y revisa su valor de retorno.",
      "Compara texto con `strcmp`, nunca con `==`, y no modifiques literales de cadena.",
    ],
  },
  {
    slug: "c-leer-entrada-con-fgets-y-strtol",
    title: "Leer entrada sin riesgos: fgets y strtol",
    summary: "Cómo leer líneas con fgets, convertir texto a número detectando errores con strtol y no romper el texto con acentos al procesarlo.",
    skillId: "c",
    level: "principiante",
    minutes: 8,
    module: "Punteros y texto",
    objective: "leer líneas con `fgets`, convertir texto a número detectando errores con `strtol` y tratar bien el texto UTF-8.",
    blocks: [
      {
        type: "p",
        text: "Tu programa pide la cantidad de productos a comprar. El usuario escribe «diez». El programa usa `atoi`, que devuelve 0 sin avisar, y registra un pedido vacío. Otro usuario escribe 300 caracteres y el programa se cae. Leer lo que escribe otra persona es donde C castiga más el descuido.",
      },
      {
        type: "term",
        term: "Entrada estándar (stdin)",
        definition: "el canal por donde un programa recibe datos: el teclado, o un archivo si lo rediriges con `./programa < datos.txt`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la recepción de un hotel. Un buen recepcionista no deja pasar a nadie sin revisar: mira el documento, verifica la reserva y, si algo no cuadra, lo dice. Tu código de entrada es esa recepción: todo dato que llega de afuera se revisa antes de entrar al resto del programa.",
      },
      { type: "h2", text: "Leer una línea con límite" },
      {
        type: "p",
        text: "`fgets(buf, sizeof buf, stdin)` lee una línea, pero nunca más de `sizeof buf - 1` caracteres, y siempre agrega el terminador. Conserva el salto de línea si entra, y devuelve `NULL` cuando ya no hay más entrada. Así se lee línea por línea:",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char linea[256];
    while (fgets(linea, sizeof linea, stdin)) {   /* NULL al terminar la entrada */
        linea[strcspn(linea, "\\n")] = '\\0';        /* quita el salto de línea */
        printf("[%s]\\n", linea);
    }
    return 0;
}`,
        caption: "`strcspn` busca el primer `\\n`; si no hay, apunta al terminador y la línea queda igual.",
      },
      {
        type: "term",
        term: "EOF (fin de archivo)",
        definition: "la señal de que no hay más datos para leer. `fgets` devuelve `NULL` y `getchar` devuelve la constante `EOF`.",
      },
      {
        type: "p",
        text: "Si lees carácter por carácter con `getchar()`, guarda el resultado en un `int`, no en un `char`. `getchar` devuelve `EOF`, un valor que no es ningún carácter, y un `char` no puede distinguirlo de un byte real.",
      },
      {
        type: "check",
        question: "Una persona escribe una línea de 400 caracteres y tu buffer es `char linea[256]`. ¿Qué hace `fgets(linea, sizeof linea, stdin)`?",
        options: [
          "Escribe los 400 caracteres en `linea` y desborda el buffer, porque lee hasta el `\\n`.",
          "Lee 255 caracteres más el terminador; el resto queda para la próxima llamada.",
          "Devuelve `NULL` y descarta la línea entera, porque no cabe en el buffer que le diste.",
        ],
        answer: 1,
        explanation: "`fgets` nunca escribe más de lo que le indicas. El resto de la línea queda en la entrada: si no hay `\\n` en lo leído, sabes que la línea era más larga y puedes rechazarla o seguir leyendo.",
      },
      { type: "h2", text: "Convertir texto a número con strtol" },
      {
        type: "p",
        text: "`atoi(\"12abc\")` devuelve 12 y `atoi(\"diez\")` devuelve 0, sin forma de saber si hubo error. `strtol` te dice hasta dónde pudo leer y si el número era demasiado grande. Es más largo de escribir, pero es la diferencia entre aceptar basura y rechazarla:",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <errno.h>
#include <stdbool.h>
#include <stdlib.h>

bool leer_entero(const char *s, long *salida) {
    char *fin;
    errno = 0;
    long v = strtol(s, &fin, 10);           /* base 10 */
    if (fin == s) return false;             /* no había ningún dígito */
    if (*fin != '\\0') return false;         /* sobró texto: "12abc" */
    if (errno == ERANGE) return false;      /* demasiado grande */
    *salida = v;
    return true;
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las funciones de `<ctype.h>`, como `isdigit` o `toupper`, reciben un `int` que debe ser un `unsigned char` o `EOF`. Con texto que tiene acentos, un `char` puede ser negativo y el resultado es indefinido. Convierte siempre: `isdigit((unsigned char)c)`.",
      },
      { type: "h2", text: "Bytes no son letras" },
      {
        type: "term",
        term: "UTF-8",
        definition: "la forma más usada de guardar texto: las letras sin acento ocupan 1 byte y otras, como «ñ» o «é», ocupan 2 o más.",
      },
      {
        type: "p",
        text: "Por eso `strlen(\"año\")` vale 4 y no 3. Si inviertes un texto byte por byte, partes la «ñ» en dos y queda un carácter ilegible. Cuando tu programa procesa palabras, trátalas como bloques de bytes que no se cortan por dentro.",
      },
      {
        type: "try",
        prompt: "Quieres invertir el orden de las palabras de una línea, como «hola mundo cruel» → «cruel mundo hola», y las palabras pueden tener acentos. ¿Lo harías invirtiendo los bytes de la línea? ¿Qué harías en cambio?",
        answer: "No: invertir bytes rompería los caracteres de varios bytes y además invertiría cada palabra. Mejor: recorre la línea, guarda un puntero al inicio de cada palabra, reemplaza los espacios por `'\\0'` para cortarlas, y después imprime los punteros del último al primero. Las palabras quedan intactas.",
      },
      {
        type: "check",
        question: "Lees la edad de un formulario con `leer_entero` y llega el texto `\"25 \"` (con un espacio al final). ¿Qué pasa?",
        options: [
          "Devuelve 25, porque `strtol` ignora los espacios tanto antes como después del número.",
          "Devuelve `false`: después del número sobró un carácter y `*fin` no es el terminador.",
          "El programa se cae por un desbordamiento, porque el espacio no es un dígito válido.",
        ],
        answer: 1,
        explanation: "`strtol` ignora los espacios **antes** del número, no los de después. Si quieres aceptarlos, sáltalos antes de comprobar `*fin`. Es una decisión tuya: lo importante es que `strtol` te deja verlo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora todos los arreglos tenían un tamaño fijo, decidido al escribir el código. ¿Y si no sabes cuántos datos van a llegar? En la próxima lección vas a pedir memoria mientras el programa corre, con `malloc`.",
      },
    ],
    keyTakeaways: [
      "Lee líneas con `fgets(buf, sizeof buf, stdin)`: nunca desborda y devuelve `NULL` al final.",
      "Quita el salto de línea con `buf[strcspn(buf, \"\\n\")] = '\\0';` y guarda `getchar()` en un `int`.",
      "Convierte texto a número con `strtol`, revisando el puntero final y `errno`; evita `atoi`.",
      "Pasa `(unsigned char)c` a las funciones de `<ctype.h>` y recuerda que en UTF-8 un carácter puede ocupar varios bytes.",
    ],
    practice: ["c-invertir-palabras"],
  },
  {
    slug: "c-pila-heap-y-malloc",
    title: "La pila, el heap y malloc",
    summary: "Dónde viven tus datos en memoria, cuándo usar la pila o el heap y cómo reservar y liberar memoria con malloc, calloc y free.",
    skillId: "c",
    level: "intermedio",
    minutes: 8,
    module: "Memoria dinámica",
    objective: "decidir cuándo un dato va en la pila o en el heap y reservar y liberar memoria con `malloc`, `calloc` y `free`.",
    blocks: [
      {
        type: "p",
        text: "Tu programa lee las temperaturas de una estación meteorológica. Primero llega la cantidad, `n`, y después los `n` valores. Puede ser 10 o puede ser un millón. ¿De qué tamaño declaras el arreglo, si no lo sabes al escribir el código?",
      },
      {
        type: "p",
        text: "C tiene dos lugares principales para guardar datos mientras el programa corre. Elegir bien entre ellos decide cuánto vive cada dato y quién se encarga de borrarlo.",
      },
      {
        type: "term",
        term: "Pila (stack)",
        definition: "la memoria donde viven las variables locales de cada función. Es rápida y se libera sola al salir de la función, pero es chica, del orden de unos pocos megabytes.",
      },
      {
        type: "term",
        term: "Heap",
        definition: "una zona grande de memoria que pides mientras el programa corre, del tamaño que necesites. Lo que pides ahí vive hasta que tú lo devuelves con `free`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La pila es como la mesa de tu escritorio: pones papeles mientras trabajas en algo y, al terminar, la mesa queda limpia sola. El heap es como un depósito que alquilas: puedes guardar cajas grandes y por todo el tiempo que quieras, pero si no devuelves la llave, sigues pagando aunque ya no lo uses.",
      },
      { type: "h2", text: "Pedir y devolver memoria" },
      {
        type: "code",
        lang: "c",
        code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t n;
    if (scanf("%zu", &n) != 1 || n == 0) return 1;

    double *temps = malloc(n * sizeof *temps);   /* n doubles en el heap */
    if (temps == NULL) return 1;                 /* malloc puede fallar */

    for (size_t i = 0; i < n; i++) scanf("%lf", &temps[i]);
    /* ... usar temps como un arreglo normal ... */
    free(temps);                                 /* devolver la memoria */
    return 0;
}`,
        caption: "`sizeof *temps` es el tamaño de un elemento: si cambias el tipo de `temps`, la cuenta se ajusta sola.",
      },
      {
        type: "list",
        items: [
          "`malloc(bytes)` reserva memoria sin inicializar: contiene basura hasta que escribes.",
          "`calloc(cantidad, tamaño)` reserva memoria en cero y verifica que la multiplicación no desborde.",
          "Las dos devuelven `NULL` si no hay memoria: compruébalo siempre.",
          "`free(p)` devuelve la memoria. `free(NULL)` es válido y no hace nada.",
        ],
      },
      {
        type: "check",
        question: "Necesitas un arreglo de contadores que deben empezar todos en cero, y la cantidad llega por la entrada. ¿Qué usas?",
        options: [
          "`int contadores[n];` en la pila, porque es más rápido y empieza en cero.",
          "`calloc(n, sizeof(int))`, que reserva en el heap con todo en cero.",
          "`malloc(n)`, porque `malloc` siempre devuelve memoria en cero y lista para usar.",
        ],
        answer: 1,
        explanation: "`calloc` da memoria en cero y comprueba la multiplicación. `malloc` no inicializa, y `malloc(n)` reservaría `n` bytes, no `n` enteros. Un arreglo en la pila con un `n` que viene de afuera puede agotar la pila.",
      },
      { type: "h2", text: "Lo que vive en la pila muere con la función" },
      {
        type: "p",
        text: "Una función no puede devolver la dirección de una variable local: al terminar la función, ese lugar de la pila se reutiliza. El puntero queda apuntando a memoria que ya es de otro. Si el dato tiene que sobrevivir a la función, va al heap:",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <stdlib.h>

int *crear_mal(void) {
    int datos[3] = {1, 2, 3};
    return datos;                /* MAL: datos deja de existir al salir */
}

int *crear_bien(void) {
    int *datos = malloc(3 * sizeof *datos);
    if (datos) { datos[0] = 1; datos[1] = 2; datos[2] = 3; }
    return datos;                /* quien llama debe hacer free(datos) */
}`,
      },
      {
        type: "term",
        term: "Fuga de memoria (memory leak)",
        definition: "memoria del heap que reservaste y nunca liberaste, aunque ya no la usas. En un servidor que corre semanas, las fugas se acumulan hasta agotar la memoria.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No conviertas el resultado de `malloc` con un cast, como `(int *)malloc(...)`. En C no hace falta y puede esconder que olvidaste `#include <stdlib.h>`. Y cuidado al multiplicar: si `n` viene de afuera, `n * sizeof *p` puede desbordar; `calloc` lo verifica por ti.",
      },
      {
        type: "try",
        prompt: "Una función `char *saludo(const char *nombre)` debe devolver el texto «Hola, <nombre>». ¿Dónde reservas el resultado, de qué tamaño, y quién lo libera?",
        answer: "En el heap, porque debe sobrevivir a la función. Tamaño: `strlen(\"Hola, \") + strlen(nombre) + 1` (el `+ 1` es el terminador). Lo armas con `snprintf` y lo devuelves. Quien llama es responsable de hacer `free`, y la documentación de la función debe decirlo.",
      },
      {
        type: "check",
        question: "Un servidor procesa cada pedido con `char *buf = malloc(4096);` y al final hace `return` sin `free(buf)`. Funciona bien en las pruebas. ¿Qué pasa en producción?",
        options: [
          "Nada: el sistema libera la memoria del heap al salir de la función que la pidió.",
          "El uso de memoria crece con cada pedido hasta que el servidor se queda sin memoria.",
          "El servidor se cae en el segundo pedido, porque `malloc` no puede reservar el mismo bloque.",
        ],
        answer: 1,
        explanation: "La memoria del heap no se libera al salir de la función. Solo vuelve al sistema cuando el programa termina, y un servidor no termina: cada pedido suma 4 KB de fuga hasta que se agota la memoria.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con `malloc` necesitas saber cuánto pedir. A veces no lo sabes ni siquiera al empezar, como al leer líneas de largo desconocido. En la próxima lección vas a hacer que un buffer crezca a medida que llegan los datos.",
      },
    ],
    keyTakeaways: [
      "Las variables locales viven en la pila y desaparecen al salir de la función; nunca devuelvas su dirección.",
      "Pide memoria del tamaño que necesites con `malloc` o `calloc`, y comprueba siempre si devolvieron `NULL`.",
      "Escribe `malloc(n * sizeof *p)` y prefiere `calloc` cuando quieres ceros o la cantidad viene de afuera.",
      "Cada reserva exitosa necesita exactamente un `free`; si no, hay una fuga de memoria.",
    ],
    practice: ["c-promedio-y-sobre-promedio"],
  },
  {
    slug: "c-realloc-y-buffers-que-crecen",
    title: "realloc y buffers que crecen",
    summary: "Cómo escribir un arreglo dinámico que crece con realloc, por qué duplicar la capacidad y cómo no perder tus datos si falta memoria.",
    skillId: "c",
    level: "intermedio",
    minutes: 7,
    module: "Memoria dinámica",
    objective: "escribir un arreglo dinámico que crece con `realloc` sin perder datos si falla la memoria.",
    blocks: [
      {
        type: "p",
        text: "Estás leyendo un archivo de registros de una app de delivery, y no sabes cuántas líneas tiene: pueden ser 50 o 5 millones. Reservar un millón de lugares «por las dudas» desperdicia memoria; reservar 100 se queda corto. Necesitas un arreglo que crezca solo.",
      },
      {
        type: "p",
        text: "`realloc(p, nuevo_tamaño)` cambia el tamaño de un bloque que pediste con `malloc`. Si puede, lo agranda en el lugar; si no, reserva uno nuevo, copia los datos y libera el viejo. En los dos casos, te devuelve la dirección donde quedaron.",
      },
      {
        type: "term",
        term: "Capacidad",
        definition: "cuántos elementos caben en la memoria que ya reservaste. Es distinta de la longitud, que es cuántos usaste de verdad.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en mudarte cuando la familia crece. Si cada vez que nace alguien te mudas a una casa con exactamente un cuarto más, vives de mudanza en mudanza. Si al quedarte sin lugar te mudas a una casa del doble de tamaño, te mudas pocas veces. Duplicar la capacidad hace lo mismo con `realloc`.",
      },
      { type: "h2", text: "Un arreglo dinámico" },
      {
        type: "code",
        lang: "c",
        code: `#include <stdint.h>
#include <stdlib.h>
typedef struct { int *datos; size_t len, cap; } VecInt;   /* empieza en {0} */
int vec_agregar(VecInt *v, int x) {
    if (v->len == v->cap) {                          /* lleno: crecer */
        size_t nueva = v->cap ? v->cap * 2 : 8;
        if (nueva > SIZE_MAX / sizeof *v->datos) return -1;   /* desbordaría */
        int *tmp = realloc(v->datos, nueva * sizeof *v->datos);
        if (tmp == NULL) return -1;                  /* v->datos sigue intacto */
        v->datos = tmp;
        v->cap = nueva;
    }
    v->datos[v->len++] = x;
    return 0;
}`,
        caption: "`realloc(NULL, n)` funciona como `malloc(n)`, así que el primer crecimiento no necesita un caso aparte.",
      },
      {
        type: "p",
        text: "Todavía no viste `typedef struct`: por ahora, piensa en `VecInt` como una caja con tres datos juntos. `v->len` lee el campo `len` a través del puntero `v`. Los structs llegan en dos lecciones, con todo detalle.",
      },
      {
        type: "check",
        question: "Un compañero escribe `v->datos = realloc(v->datos, nueva);`. ¿Qué problema tiene si no hay memoria?",
        options: [
          "Ninguno: `realloc` nunca falla, porque si no hay lugar mueve los datos al disco.",
          "Si falla devuelve `NULL`, se pisa el único puntero al bloque y los datos se pierden con fuga.",
          "El programa se cierra de inmediato con un mensaje de error y libera toda la memoria reservada.",
        ],
        answer: 1,
        explanation: "Si `realloc` falla, devuelve `NULL` pero el bloque viejo sigue vivo. Asignar directo pierde la única dirección que lo apuntaba. Por eso se usa un temporal (`tmp`) y solo se reemplaza si salió bien.",
      },
      { type: "h2", text: "Por qué duplicar" },
      {
        type: "compare",
        caption: "Qué pasa al agregar un millón de elementos según cómo crezca el buffer",
        columns: ["Crecer de a 1", "Duplicar la capacidad"],
        rows: [
          { label: "Llamadas a realloc", values: ["Un millón", "Menos de 20"] },
          { label: "Datos copiados en total", values: ["Cientos de miles de millones, en el peor caso", "Menos de 2 millones"] },
          { label: "Memoria de sobra", values: ["Casi nada", "Hasta la mitad, como máximo"] },
        ],
      },
      {
        type: "p",
        text: "Duplicar hace que agregar un elemento cueste, en promedio, casi lo mismo que escribirlo: la mayoría de las veces hay lugar y no se mueve nada. Es el mismo truco que usan las listas de Python o los `vector` de C++ por dentro.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Después de un `realloc` exitoso, cualquier otro puntero que apuntara al bloque viejo queda inválido, porque los datos pudieron mudarse. Si guardaste `int *primero = &v->datos[0];` antes de agregar elementos, ya no puedes usarlo.",
      },
      {
        type: "try",
        prompt: "Escribe una función `vec_liberar(VecInt *v)` que libere la memoria y deje el vector listo para volver a usarse sin riesgos. ¿En qué valores deben quedar sus campos?",
        answer: "`free(v->datos);` y después `v->datos = NULL; v->len = 0; v->cap = 0;` (o `*v = (VecInt){0};`). Dejar el puntero en `NULL` evita usarlo por error, y un segundo `free(NULL)` no hace daño.",
      },
      {
        type: "check",
        question: "Necesitas leer líneas de cualquier longitud, de a un carácter con `getchar`, y guardarlas completas. ¿Qué estrategia te sirve?",
        options: [
          "Un `char linea[1000000]` en la pila, para que siempre alcance sin tener que pedir memoria.",
          "Un buffer en el heap que empieza chico y duplica su capacidad con `realloc` al llenarse.",
          "Llamar a `malloc` de nuevo por cada carácter que llega y guardar ahí el carácter nuevo.",
        ],
        answer: 1,
        explanation: "Un arreglo gigante en la pila puede agotarla y aun así quedarse corto. Un `malloc` por carácter es lentísimo y pierde lo anterior. Un buffer que duplica su capacidad se adapta a cualquier largo con pocas copias.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya manejas memoria dinámica. También abriste la puerta a los errores más peligrosos de C: usar memoria ya liberada, liberarla dos veces u olvidarla. En la próxima lección vas a ver cómo se previenen y qué herramientas los encuentran por ti.",
      },
    ],
    keyTakeaways: [
      "`realloc` cambia el tamaño de un bloque y puede moverlo: usa siempre la dirección que devuelve.",
      "Guarda el resultado de `realloc` en un temporal; si falla, el bloque original sigue siendo válido.",
      "Duplicar la capacidad hace que agregar elementos sea barato en promedio.",
      "Después de crecer, los punteros viejos al bloque quedan inválidos.",
    ],
    practice: ["c-compresion-rle"],
  },
  {
    slug: "c-errores-de-memoria-valgrind-y-asan",
    title: "Errores de memoria: Valgrind y AddressSanitizer",
    summary: "Fugas, use-after-free y dobles free: cómo se producen, cómo documentar quién libera cada bloque y cómo encontrarlos con ASan y Valgrind.",
    skillId: "c",
    level: "intermedio",
    minutes: 8,
    module: "Memoria dinámica",
    objective: "reconocer fugas, use-after-free y dobles `free`, documentar quién libera cada bloque y encontrarlos con ASan y Valgrind.",
    blocks: [
      {
        type: "p",
        text: "Un programa de facturación funciona perfecto en tu computadora. En el servidor, una vez por semana, se cae con «Segmentation fault» en una línea que no tiene nada raro. Tras días de búsqueda, el culpable era otra función que liberó un bloque y siguió usándolo. Los errores de memoria rara vez fallan donde está el error.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un estacionamiento. Devuelves tu lugar (haces `free`), pero te quedas con el ticket y vuelves a estacionar ahí más tarde. Mientras tanto, el lugar se lo dieron a otro auto. Chocas con alguien que no tiene nada que ver con tu error, y cuando llega el inspector, el problema parece del otro auto.",
      },
      { type: "h2", text: "Los cuatro errores clásicos" },
      {
        type: "term",
        term: "Use-after-free",
        definition: "usar un puntero después de haber liberado la memoria a la que apuntaba. Es una de las fallas de seguridad más explotadas en programas escritos en C.",
      },
      {
        type: "term",
        term: "Puntero colgante (dangling)",
        definition: "un puntero que todavía guarda una dirección, pero a memoria que ya se liberó o que dejó de existir.",
      },
      {
        type: "list",
        items: [
          "**Fuga**: pierdes el último puntero a un bloque sin liberarlo.",
          "**Use-after-free**: lees o escribes a través de un puntero colgante.",
          "**Doble free**: liberas dos veces el mismo bloque; corrompe la memoria del heap.",
          "**Desbordamiento de heap**: escribes más allá de lo reservado, como `malloc(strlen(s))` sin el `+ 1` del terminador.",
        ],
      },
      {
        type: "check",
        question: "Tienes `char *a = malloc(10); char *b = a; free(a); a = NULL;` y luego `b[0] = 'x';`. ¿Qué pasa?",
        options: [
          "Nada malo: pusiste `a` en `NULL`, así que es seguro.",
          "Es un use-after-free: `b` sigue apuntando al bloque liberado.",
          "El compilador da un error porque `a` ahora es `NULL`.",
        ],
        answer: 1,
        explanation: "Poner `a` en `NULL` protege solo a `a`. `b` es una copia de la dirección y quedó colgando. Por eso no alcanza con anular punteros: hay que tener claro quién es dueño de cada bloque.",
      },
      { type: "h2", text: "Propiedad: quién libera qué" },
      {
        type: "term",
        term: "Propiedad (ownership)",
        definition: "la responsabilidad de liberar un bloque de memoria. En cada momento, cada bloque debería tener un único dueño claro.",
      },
      {
        type: "p",
        text: "C no expresa la propiedad en los tipos, así que los equipos la acuerdan con convenciones: cada `algo_crear` tiene su `algo_destruir`, y si una función devuelve memoria nueva, su comentario dice que quien llama debe liberarla. Cuando una función usa varios recursos, se limpia todo en un solo punto de salida:",
      },
      {
        type: "code",
        lang: "c",
        code: `int procesar(const char *ruta) {
    int resultado = -1;
    char *buf = NULL;
    FILE *f = fopen(ruta, "rb");     /* abre un archivo (lección 18) */
    if (f == NULL) goto fin;

    buf = malloc(4096);
    if (buf == NULL) goto fin;
    /* ... trabajo que también puede saltar a fin ... */
    resultado = 0;
fin:
    free(buf);                /* seguro aunque sea NULL */
    if (f) fclose(f);
    return resultado;
}`,
        caption: "El `goto` a una etiqueta de limpieza es un patrón aceptado en C, por ejemplo en el núcleo de Linux.",
      },
      { type: "h2", text: "Que una herramienta los encuentre" },
      {
        type: "p",
        text: "Estos errores no siempre fallan en el momento. Por eso no se buscan a ojo: se buscan con herramientas que vigilan cada acceso a memoria y te dicen el archivo y la línea exactos.",
      },
      {
        type: "term",
        term: "AddressSanitizer (ASan)",
        definition: "una opción de gcc y clang que agrega controles a tu programa al compilar. Detiene el programa en el primer acceso inválido y muestra dónde se reservó y liberó ese bloque.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# ASan: recompila con controles; rápido, ideal para cada prueba
gcc -std=c17 -g -fsanitize=address,undefined facturas.c -o facturas
./facturas
# ==4242==ERROR: AddressSanitizer: heap-use-after-free on address ...

# Valgrind: no recompila (pero usa -g para ver líneas); más lento
gcc -std=c17 -g -O0 facturas.c -o facturas
valgrind --leak-check=full ./facturas
# ==4242== 32 bytes in 1 blocks are definitely lost ...`,
      },
      {
        type: "compare",
        caption: "Las dos herramientas más usadas",
        columns: ["AddressSanitizer", "Valgrind"],
        rows: [
          { label: "¿Recompilar?", values: ["Sí, con `-fsanitize=address`", "No"] },
          { label: "Velocidad", values: ["Unas 2 veces más lento", "Decenas de veces más lento"] },
          { label: "Uso típico", values: ["Siempre en tests y CI", "Investigar un problema puntual"] },
        ],
      },
      {
        type: "try",
        prompt: "Compila con `-fsanitize=address` un programa que haga `int *v = malloc(3 * sizeof *v); v[3] = 7; free(v);`. Antes de ejecutarlo, ¿qué tipo de error esperas que reporte ASan?",
        answer: "Un `heap-buffer-overflow`: `v[3]` está una posición después del final de un bloque de 3 enteros. ASan muestra la línea de la escritura y la línea donde se hizo el `malloc`. Sin ASan, el programa probablemente terminaría sin quejarse.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Usa ASan durante todo el desarrollo y en las pruebas automáticas, no solo cuando algo falla. Encontrar un use-after-free el día que lo escribiste toma minutos; encontrarlo en producción, semanas.",
      },
      {
        type: "check",
        question: "Tu equipo quiere detectar errores de memoria lo antes posible, sin que los tests tarden diez veces más. ¿Qué conviene?",
        options: [
          "Correr Valgrind en cada commit con todos los tests, porque es la herramienta que más errores encuentra.",
          "Compilar los tests con `-fsanitize=address,undefined` en cada commit y usar Valgrind para casos puntuales.",
          "Revisar el código con cuidado en cada pull request y no usar herramientas, que solo agregan ruido.",
        ],
        answer: 1,
        explanation: "ASan es lo bastante rápido para correr siempre y encuentra la mayoría de los errores. Valgrind es útil cuando no puedes recompilar o para analizar a fondo un caso concreto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya manejas memoria con seguridad. Ahora vas a organizar tus datos: en la próxima lección agruparás varios valores relacionados en un solo tipo con `struct`, la base de todo el modelado de datos en C.",
      },
    ],
    keyTakeaways: [
      "Fugas, use-after-free, doble free y desbordamientos son los errores de memoria clásicos; suelen fallar lejos de donde están.",
      "Cada bloque necesita un dueño claro: pares `crear`/`destruir` y documentación de quién libera.",
      "Con varios recursos, limpia en un único punto de salida con `goto`.",
      "Usa AddressSanitizer en todo el desarrollo y en CI, y Valgrind para investigar.",
    ],
  },
  {
    slug: "c-structs-y-padding",
    title: "Structs, typedef y padding",
    summary: "Cómo agrupar datos relacionados en un struct, inicializarlo con inicializadores designados, usar -> y ordenar los campos para ahorrar memoria.",
    skillId: "c",
    level: "intermedio",
    minutes: 8,
    module: "Tus propios tipos",
    objective: "modelar una entidad con un struct, inicializarla con inicializadores designados y ordenar sus campos para que ocupe menos memoria.",
    blocks: [
      {
        type: "p",
        text: "Tu programa de clientes maneja tres arreglos paralelos: `nombres`, `ids` y `saldos`. Para ordenar por saldo tienes que mover los tres a la vez, y un día alguien ordena uno y se olvida de los otros: cada cliente queda con el saldo de otro. Esos datos pertenecen juntos.",
      },
      {
        type: "term",
        term: "Struct",
        definition: "un tipo que agrupa varios datos con nombre, llamados campos, en un solo bloque. Por ejemplo, un cliente con su nombre, su id y su saldo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un struct es como una ficha de cliente en papel: tiene casilleros fijos (nombre, número, saldo) y cada ficha completa va junta. Si mueves la ficha, se mueve todo. Los arreglos paralelos son como tener los nombres en un cuaderno y los saldos en otro.",
      },
      { type: "h2", text: "Declarar, inicializar y acceder" },
      {
        type: "code",
        lang: "c",
        code: `#include <stdint.h>
#include <stdio.h>

typedef struct {
    char     nombre[32];
    uint32_t id;
    long long saldo_centavos;
} Cliente;

void imprimir(const Cliente *c) {          /* por puntero: no copia */
    printf("%u %s %lld\\n", c->id, c->nombre, c->saldo_centavos);
}

/* Uso:  Cliente a = {.id = 7, .nombre = "Lucía", .saldo_centavos = 12050};
         imprimir(&a);      a.id lee el campo;  c->id, a través de un puntero */`,
        caption: "Los campos que no nombras en el inicializador quedan en cero.",
      },
      {
        type: "term",
        term: "typedef",
        definition: "una forma de darle un nombre corto a un tipo. Con `typedef struct {...} Cliente;` escribes `Cliente` en lugar de `struct ...` cada vez.",
      },
      {
        type: "list",
        items: [
          "`a.campo` accede a un campo de un struct; `p->campo` hace lo mismo a través de un puntero (`(*p).campo`).",
          "Los **inicializadores designados** (`.id = 7`) son claros y no se rompen si alguien reordena los campos.",
          "Pasa los structs grandes por puntero (`const Cliente *`) para no copiar todos sus bytes.",
        ],
      },
      {
        type: "check",
        question: "Tienes `Cliente *p = &a;`. ¿Cuál de estas formas cambia el saldo de `a`?",
        options: [
          "`p.saldo_centavos = 0;`",
          "`p->saldo_centavos = 0;`",
          "`*p.saldo_centavos = 0;`",
        ],
        answer: 1,
        explanation: "Con un puntero se usa `->`. `p.saldo_centavos` no compila porque `p` no es un struct, y `*p.saldo_centavos` se lee como `*(p.saldo_centavos)` por la precedencia. La forma larga correcta sería `(*p).saldo_centavos`.",
      },
      { type: "h2", text: "Copiar un struct" },
      {
        type: "p",
        text: "`Cliente b = a;` copia todos los bytes de `a`, incluido el arreglo `nombre`. Pero si un struct tiene un **puntero**, se copia la dirección, no los datos: los dos structs comparten el mismo bloque. Si uno lo libera, el otro queda con un puntero colgante.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los structs no se comparan con `==`: el código no compila. Escribe una función que compare campo a campo. Y no uses `memcmp` para eso: entre los campos puede haber bytes de relleno con basura, como vas a ver ahora.",
      },
      { type: "h2", text: "Padding: los huecos invisibles" },
      {
        type: "term",
        term: "Padding (relleno)",
        definition: "bytes vacíos que el compilador agrega entre los campos de un struct para que cada uno empiece en una dirección que el procesador lee rápido.",
      },
      {
        type: "p",
        text: "Un `double` suele necesitar empezar en una dirección múltiplo de 8. Si pones un `char` antes, el compilador deja 7 bytes vacíos. Ordenar los campos de mayor a menor tamaño reduce esos huecos, algo importante si guardas millones de structs:",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <stdio.h>

struct Desordenado { char tipo; double monto; char moneda; };  /* típico: 24 bytes */
struct Ordenado    { double monto; char tipo; char moneda; };  /* típico: 16 bytes */

int main(void) {
    printf("%zu %zu\\n", sizeof(struct Desordenado), sizeof(struct Ordenado));
    return 0;
}`,
      },
      {
        type: "try",
        prompt: "Tienes 10 millones de transacciones en memoria con `struct Desordenado`. ¿Cuánta memoria ahorras al pasar a `struct Ordenado`, con los tamaños típicos de arriba?",
        answer: "8 bytes por transacción: 24 - 16. Con 10 millones son 80 millones de bytes, unos 80 MB menos, sin cambiar ningún dato. Además, caben más structs en la memoria caché del procesador, y el programa suele andar más rápido.",
      },
      {
        type: "p",
        text: "Por esa misma razón, no guardes un struct en un archivo ni lo envíes por la red con `fwrite(&c, sizeof c, 1, f)`. El relleno, el orden de los bytes y el tamaño de los tipos cambian entre plataformas. Escribe cada campo en un formato definido.",
      },
      {
        type: "check",
        question: "Un servicio en Linux envía structs crudos por la red a un dispositivo con otro procesador, y los datos llegan corridos. ¿Cuál es la causa más probable?",
        options: [
          "La red cambia los bytes en el camino si el paquete pasa por routers de otra marca.",
          "El relleno y el orden de bytes de los structs no son iguales en las dos plataformas.",
          "Los structs no pueden contener `double`, porque su tamaño cambia según la red.",
        ],
        answer: 1,
        explanation: "La disposición de un struct en memoria depende del compilador y del procesador. Para intercambiar datos entre sistemas se serializa campo a campo, con un formato y un orden de bytes acordados.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "A veces un dato puede ser de varias formas: un pago con tarjeta, en efectivo o por transferencia, cada uno con campos distintos. En la próxima lección vas a modelarlo con `enum` y `union`.",
      },
    ],
    keyTakeaways: [
      "Un struct agrupa datos que van juntos; `typedef` le da un nombre corto.",
      "Usa inicializadores designados, `.` para structs y `->` para punteros a structs.",
      "Copiar un struct con punteros comparte los bloques apuntados; compara campo a campo, nunca con `==` ni `memcmp`.",
      "El compilador agrega relleno: ordena los campos de mayor a menor y no envíes structs crudos a disco o a la red.",
    ],
  },
];

export default lessons;
