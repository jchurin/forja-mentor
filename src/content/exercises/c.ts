import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  // ── 1 ──
  {
    id: "c-promedio-y-sobre-promedio",
    skillId: "c",
    kind: "io",
    language: "c",
    title: "Promedio y valores sobre el promedio",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae `n` (1 ≤ n ≤ 100000). La segunda, `n` enteros entre -10^9 y 10^9. Imprime en una línea el promedio con **dos decimales** y, en la siguiente, cuántos valores son **estrictamente mayores** que el promedio.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
4
1 2 3 10
Salida:
4.00
1`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "La suma de 100000 valores de hasta 10^9 no cabe en un `int` de 32 bits. Acumula en `long long` y compara cada valor con el promedio de forma exacta: `x * n > suma` evita errores de redondeo de punto flotante.",
      },
    ],
    hints: [
      "Necesitas guardar los valores (o leerlos dos veces): reserva un arreglo con `malloc(n * sizeof *v)` y libéralo al final.",
      "Imprime con `printf(\"%.2f\\n\", (double)suma / n);`.",
    ],
    starterCode: String.raw`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int suma = 0;
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        suma += x;
    }
    /* tu código aquí: promedio con dos decimales y cuántos lo superan */
    return 0;
}
`,
    solution: String.raw`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1 || n <= 0) return 1;
    long long *v = malloc((size_t)n * sizeof *v);
    if (!v) return 1;

    long long suma = 0;
    for (long long i = 0; i < n; i++) {
        if (scanf("%lld", &v[i]) != 1) { free(v); return 1; }
        suma += v[i];
    }

    long long mayores = 0;
    for (long long i = 0; i < n; i++)
        if (v[i] * n > suma) mayores++;      /* comparación exacta, sin flotantes */

    printf("%.2f\n", (double)suma / (double)n);
    printf("%lld\n", mayores);
    free(v);
    return 0;
}
`,
    tests: [
      { name: "ejemplo", input: "4\n1 2 3 10\n", expected: "4.00\n1\n" },
      { name: "todos iguales", input: "3\n5 5 5\n", expected: "5.00\n0\n" },
    ],
    hiddenTests: [
      { name: "un elemento", input: "1\n-7\n", expected: "-7.00\n0\n" },
      { name: "negativos", input: "4\n-1 -2 -3 -4\n", expected: "-2.50\n2\n" },
      { name: "suma que desborda int", input: "3\n1000000000 1000000000 999999999\n", expected: "999999999.67\n2\n" },
      { name: "promedio periódico", input: "3\n1 1 2\n", expected: "1.33\n1\n" },
    ],
  },

  // ── 2 ──
  {
    id: "c-invertir-palabras",
    skillId: "c",
    kind: "io",
    language: "c",
    title: "Invertir el orden de las palabras",
    difficulty: 1,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "Cada línea de la entrada (hasta 4096 bytes) contiene palabras separadas por uno o más espacios. Para cada línea, imprime sus palabras en **orden inverso**, separadas por un único espacio y sin espacios al inicio ni al final. Las palabras no se modifican: pueden contener cualquier byte distinto de espacio, incluidos caracteres UTF-8. Una línea sin palabras produce una línea vacía.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
hola   mundo cruel
  uno
Salida:
cruel mundo hola
uno`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Lee con `fgets` y quita el salto de línea con `linea[strcspn(linea, \"\\n\")] = '\\0';`. Luego guarda punteros al inicio de cada palabra (escribiendo `'\\0'` en los espacios) y recórrelos al revés. No inviertas byte a byte: romperías los caracteres multibyte.",
      },
    ],
    hints: [
      "Con un arreglo de `char *` de tamaño 2048 alcanza: una línea de 4096 bytes tiene a lo sumo 2048 palabras.",
      "`strtok(linea, \" \")` también sirve, porque trata varios separadores seguidos como uno.",
    ],
    starterCode: String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    char linea[4100];
    while (fgets(linea, sizeof linea, stdin)) {
        linea[strcspn(linea, "\n")] = '\0';
        /* tu código aquí */
        printf("%s\n", linea);
    }
    return 0;
}
`,
    solution: String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    static char linea[4100];
    static char *palabras[2100];
    while (fgets(linea, sizeof linea, stdin)) {
        linea[strcspn(linea, "\r\n")] = '\0';
        size_t n = 0;
        for (char *tok = strtok(linea, " "); tok; tok = strtok(NULL, " "))
            palabras[n++] = tok;
        for (size_t i = n; i > 0; i--) {
            fputs(palabras[i - 1], stdout);
            if (i > 1) putchar(' ');
        }
        putchar('\n');
    }
    return 0;
}
`,
    tests: [
      { name: "ejemplo", input: "hola   mundo cruel\n  uno\n", expected: "cruel mundo hola\nuno\n" },
      { name: "frase simple", input: "el gato come pescado\n", expected: "pescado come gato el\n" },
    ],
    hiddenTests: [
      { name: "línea vacía entre otras", input: "a b\n\nc d\n", expected: "b a\n\nd c\n" },
      { name: "espacios al inicio y final", input: "   x   y   \n", expected: "y x\n" },
      { name: "unicode", input: "año café ñandú\n", expected: "ñandú café año\n" },
      { name: "sin salto final", input: "uno dos tres", expected: "tres dos uno\n" },
    ],
  },

  // ── 3 ──
  {
    id: "c-analisis-de-bits",
    skillId: "c",
    kind: "io",
    language: "c",
    title: "Análisis de bits de enteros sin signo",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae `n`. Siguen `n` enteros sin signo de 32 bits (0 ≤ x ≤ 4294967295), uno por línea. Para cada uno imprime en una línea, separados por un espacio:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "la cantidad de bits encendidos;",
          "el índice del bit encendido más alto (0 es el menos significativo), o `-1` si x es 0;",
          "`SI` si x es potencia de dos, `NO` en otro caso (0 no lo es);",
          "el valor con los 32 bits en orden inverso, en hexadecimal con 8 dígitos en mayúscula (por ejemplo `80000000`).",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3
1
12
0
Salida:
1 0 SI 80000000
2 3 NO 30000000
0 -1 NO 00000000`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Usa `uint32_t` y constantes sin signo (`1u`). Desplazar un `int` con signo hasta el bit 31 o desplazar 32 posiciones un valor de 32 bits es comportamiento indefinido. Lee con `scanf(\"%\" SCNu32, &x)` de `<inttypes.h>` o en un `unsigned long` y conviértelo.",
      },
    ],
    hints: [
      "`x & (x - 1)` apaga el bit 1 más bajo: úsalo para contar bits y para detectar potencias de dos.",
      "Para invertir: recorre 32 veces, desplazando el resultado a la izquierda e incorporando `x & 1u`, y desplazando `x` a la derecha.",
    ],
    starterCode: String.raw`#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i < n; i++) {
        uint32_t x;
        if (scanf("%" SCNu32, &x) != 1) return 1;
        /* tu código aquí */
        printf("0 -1 NO 00000000\n");
    }
    return 0;
}
`,
    solution: String.raw`#include <inttypes.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>

static int contar_bits(uint32_t x) {
    int c = 0;
    while (x) { x &= x - 1u; c++; }
    return c;
}

static int bit_mas_alto(uint32_t x) {
    int i = -1;
    while (x) { x >>= 1; i++; }
    return i;
}

static bool potencia_de_dos(uint32_t x) { return x != 0 && (x & (x - 1u)) == 0; }

static uint32_t invertir(uint32_t x) {
    uint32_t r = 0;
    for (int i = 0; i < 32; i++) {
        r = (r << 1) | (x & 1u);
        x >>= 1;
    }
    return r;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i < n; i++) {
        uint32_t x;
        if (scanf("%" SCNu32, &x) != 1) return 1;
        printf("%d %d %s %08" PRIX32 "\n", contar_bits(x), bit_mas_alto(x),
               potencia_de_dos(x) ? "SI" : "NO", invertir(x));
    }
    return 0;
}
`,
    tests: [
      { name: "ejemplo", input: "3\n1\n12\n0\n", expected: "1 0 SI 80000000\n2 3 NO 30000000\n0 -1 NO 00000000\n" },
      { name: "potencia alta", input: "1\n1024\n", expected: "1 10 SI 00200000\n" },
    ],
    hiddenTests: [
      { name: "máximo de 32 bits", input: "1\n4294967295\n", expected: "32 31 NO FFFFFFFF\n" },
      { name: "bit 31", input: "1\n2147483648\n", expected: "1 31 SI 00000001\n" },
      { name: "patrón alternado", input: "1\n2863311530\n", expected: "16 31 NO 55555555\n" },
      { name: "varios", input: "3\n3\n255\n65536\n", expected: "2 1 NO C0000000\n8 7 NO FF000000\n1 16 SI 00008000\n" },
    ],
  },

  // ── 4 ──
  {
    id: "c-compresion-rle",
    skillId: "c",
    kind: "io",
    language: "c",
    title: "Compresión RLE con buffers dinámicos",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Implementa la codificación **run-length** (RLE). Para cada línea de la entrada (solo caracteres ASCII imprimibles, de longitud arbitraria, posiblemente de cientos de miles de caracteres), imprime cada racha de caracteres iguales consecutivos como el carácter seguido de la longitud de la racha. Una línea vacía produce una línea vacía.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
aaabccdddd
xyz
Salida:
a3b1c2d4
x1y1z1`,
      },
      {
        type: "callout",
        tone: "info",
        text: "No sabes cuánto mide cada línea, así que un buffer fijo no sirve. Puedes leer carácter a carácter con `getchar()` (guardándolo en un `int` para distinguir `EOF`) y emitir cada racha al terminarla: así no necesitas guardar la línea entera.",
      },
    ],
    hints: [
      "Lleva el carácter actual y su contador; cuando llega uno distinto, un `'\\n'` o `EOF`, imprime la racha.",
      "Si la última línea no termina en `'\\n'`, igual debes imprimirla.",
    ],
    starterCode: String.raw`#include <stdio.h>

int main(void) {
    int c;
    while ((c = getchar()) != EOF) {
        /* tu código aquí */
        putchar(c);
    }
    return 0;
}
`,
    solution: String.raw`#include <stdio.h>

int main(void) {
    int c;
    int actual = EOF;
    long long cuenta = 0;
    int hay_linea = 0;

    while ((c = getchar()) != EOF) {
        if (c == '\r') continue;
        if (c == '\n') {
            if (cuenta > 0) printf("%c%lld", actual, cuenta);
            putchar('\n');
            cuenta = 0;
            actual = EOF;
            hay_linea = 0;
            continue;
        }
        hay_linea = 1;
        if (c == actual) {
            cuenta++;
        } else {
            if (cuenta > 0) printf("%c%lld", actual, cuenta);
            actual = c;
            cuenta = 1;
        }
    }
    if (hay_linea) {
        if (cuenta > 0) printf("%c%lld", actual, cuenta);
        putchar('\n');
    }
    return 0;
}
`,
    tests: [
      { name: "ejemplo", input: "aaabccdddd\nxyz\n", expected: "a3b1c2d4\nx1y1z1\n" },
      { name: "un solo carácter repetido", input: "zzzzzzzzzzzz\n", expected: "z12\n" },
    ],
    hiddenTests: [
      { name: "línea vacía en medio", input: "aa\n\nbb\n", expected: "a2\n\nb2\n" },
      { name: "sin salto final", input: "ab", expected: "a1b1\n" },
      { name: "espacios y dígitos", input: "  11a\n", expected: " 2" + "12a1\n" },
      { name: "línea muy larga", input: "q".repeat(300000) + "r\n", expected: "q300000r1\n" },
      { name: "rachas separadas del mismo carácter", input: "aabaa\n", expected: "a2b1a2\n" },
    ],
  },

  // ── 5 ──
  {
    id: "c-tabla-hash",
    skillId: "c",
    kind: "io",
    language: "c",
    title: "Tabla hash con encadenamiento y redimensionado",
    difficulty: 3,
    minutes: 35,
    prompt: [
      {
        type: "p",
        text: "Implementa un diccionario de cadenas a enteros con una **tabla hash** propia (encadenamiento con listas enlazadas y `malloc`/`free`). La primera línea trae `q`, la cantidad de comandos. Cada comando ocupa una línea:",
      },
      {
        type: "list",
        items: [
          "`SET clave valor`: inserta o reemplaza. No imprime nada.",
          "`GET clave`: imprime el valor o `NULL` si no existe.",
          "`DEL clave`: elimina la clave e imprime `1`, o imprime `0` si no existía.",
          "`LEN`: imprime la cantidad de claves almacenadas.",
        ],
      },
      {
        type: "p",
        text: "Las claves son secuencias de 1 a 63 bytes sin espacios (pueden ser UTF-8) y los valores, enteros de 64 bits con signo. Puede haber hasta 200000 comandos, así que la tabla debe **crecer** cuando el factor de carga supere un umbral (por ejemplo, 0.75) para mantener operaciones O(1) promedio.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
6
SET ana 10
SET beto -3
GET ana
SET ana 11
DEL beto
GET ana
Salida:
10
1
11`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Usa una función de hash como FNV-1a sobre `unsigned char` y una cantidad de cubetas potencia de dos para reducir con `hash & (cap - 1)`. Al redimensionar, **reubica los nodos existentes** en el nuevo arreglo en lugar de copiarlos, y libera el arreglo viejo. Con `-std=c17` no tienes `strdup`: copia las claves con `malloc` + `memcpy`.",
      },
    ],
    hints: [
      "Para borrar de una lista simplemente enlazada, recorre con un puntero a puntero (`Nodo **pp`): `*pp = (*pp)->sig;` evita casos especiales para la cabeza.",
      "Lee con `scanf(\"%7s\", cmd)` y `scanf(\"%63s %lld\", clave, &valor)` para no desbordar los buffers.",
    ],
    starterCode: String.raw`#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Nodo {
    char *clave;
    long long valor;
    struct Nodo *sig;
} Nodo;

typedef struct {
    Nodo **cubetas;
    size_t cap;
    size_t len;
} Tabla;

/* Implementa estas funciones */
static void tabla_set(Tabla *t, const char *clave, long long valor) { (void)t; (void)clave; (void)valor; }
static Nodo *tabla_get(Tabla *t, const char *clave) { (void)t; (void)clave; return NULL; }
static int tabla_del(Tabla *t, const char *clave) { (void)t; (void)clave; return 0; }

int main(void) {
    Tabla t = {0};
    int q;
    if (scanf("%d", &q) != 1) return 1;
    char cmd[8], clave[64];
    long long valor;
    for (int i = 0; i < q; i++) {
        if (scanf("%7s", cmd) != 1) break;
        if (strcmp(cmd, "SET") == 0) {
            if (scanf("%63s %lld", clave, &valor) != 2) break;
            tabla_set(&t, clave, valor);
        } else if (strcmp(cmd, "GET") == 0) {
            if (scanf("%63s", clave) != 1) break;
            Nodo *n = tabla_get(&t, clave);
            if (n) printf("%lld\n", n->valor); else puts("NULL");
        } else if (strcmp(cmd, "DEL") == 0) {
            if (scanf("%63s", clave) != 1) break;
            printf("%d\n", tabla_del(&t, clave));
        } else if (strcmp(cmd, "LEN") == 0) {
            printf("%zu\n", t.len);
        }
    }
    return 0;
}
`,
    solution: String.raw`#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Nodo {
    char *clave;
    long long valor;
    struct Nodo *sig;
} Nodo;

typedef struct {
    Nodo **cubetas;
    size_t cap;   /* siempre potencia de dos */
    size_t len;
} Tabla;

static uint64_t fnv1a(const char *s) {
    uint64_t h = 1469598103934665603ULL;
    for (const unsigned char *p = (const unsigned char *)s; *p; p++) {
        h ^= *p;
        h *= 1099511628211ULL;
    }
    return h;
}

static char *copiar(const char *s) {
    size_t n = strlen(s) + 1;
    char *c = malloc(n);
    if (c) memcpy(c, s, n);
    return c;
}

static int tabla_crecer(Tabla *t) {
    size_t nueva = t->cap ? t->cap * 2 : 16;
    Nodo **cub = calloc(nueva, sizeof *cub);
    if (!cub) return -1;
    for (size_t i = 0; i < t->cap; i++) {
        Nodo *n = t->cubetas[i];
        while (n) {
            Nodo *sig = n->sig;
            size_t j = (size_t)(fnv1a(n->clave) & (nueva - 1));
            n->sig = cub[j];
            cub[j] = n;
            n = sig;
        }
    }
    free(t->cubetas);
    t->cubetas = cub;
    t->cap = nueva;
    return 0;
}

static Nodo *tabla_get(Tabla *t, const char *clave) {
    if (t->cap == 0) return NULL;
    size_t i = (size_t)(fnv1a(clave) & (t->cap - 1));
    for (Nodo *n = t->cubetas[i]; n; n = n->sig)
        if (strcmp(n->clave, clave) == 0) return n;
    return NULL;
}

static int tabla_set(Tabla *t, const char *clave, long long valor) {
    Nodo *existente = tabla_get(t, clave);
    if (existente) { existente->valor = valor; return 0; }
    if (t->cap == 0 || (t->len + 1) * 4 > t->cap * 3) {   /* factor de carga > 0.75 */
        if (tabla_crecer(t) != 0) return -1;
    }
    Nodo *n = malloc(sizeof *n);
    if (!n) return -1;
    n->clave = copiar(clave);
    if (!n->clave) { free(n); return -1; }
    n->valor = valor;
    size_t i = (size_t)(fnv1a(clave) & (t->cap - 1));
    n->sig = t->cubetas[i];
    t->cubetas[i] = n;
    t->len++;
    return 0;
}

static int tabla_del(Tabla *t, const char *clave) {
    if (t->cap == 0) return 0;
    size_t i = (size_t)(fnv1a(clave) & (t->cap - 1));
    for (Nodo **pp = &t->cubetas[i]; *pp; pp = &(*pp)->sig) {
        if (strcmp((*pp)->clave, clave) == 0) {
            Nodo *borrar = *pp;
            *pp = borrar->sig;
            free(borrar->clave);
            free(borrar);
            t->len--;
            return 1;
        }
    }
    return 0;
}

static void tabla_liberar(Tabla *t) {
    for (size_t i = 0; i < t->cap; i++) {
        Nodo *n = t->cubetas[i];
        while (n) {
            Nodo *sig = n->sig;
            free(n->clave);
            free(n);
            n = sig;
        }
    }
    free(t->cubetas);
    *t = (Tabla){0};
}

int main(void) {
    Tabla t = {0};
    int q;
    if (scanf("%d", &q) != 1) return 1;
    char cmd[8], clave[64];
    long long valor;
    for (int i = 0; i < q; i++) {
        if (scanf("%7s", cmd) != 1) break;
        if (strcmp(cmd, "SET") == 0) {
            if (scanf("%63s %lld", clave, &valor) != 2) break;
            if (tabla_set(&t, clave, valor) != 0) { tabla_liberar(&t); return 1; }
        } else if (strcmp(cmd, "GET") == 0) {
            if (scanf("%63s", clave) != 1) break;
            Nodo *n = tabla_get(&t, clave);
            if (n) printf("%lld\n", n->valor); else puts("NULL");
        } else if (strcmp(cmd, "DEL") == 0) {
            if (scanf("%63s", clave) != 1) break;
            printf("%d\n", tabla_del(&t, clave));
        } else if (strcmp(cmd, "LEN") == 0) {
            printf("%zu\n", t.len);
        }
    }
    tabla_liberar(&t);
    return 0;
}
`,
    tests: [
      { name: "ejemplo", input: "6\nSET ana 10\nSET beto -3\nGET ana\nSET ana 11\nDEL beto\nGET ana\n", expected: "10\n1\n11\n" },
      { name: "clave inexistente", input: "4\nGET x\nDEL x\nSET x 1\nLEN\n", expected: "NULL\n0\n1\n" },
    ],
    hiddenTests: [
      {
        name: "reinsertar tras borrar",
        input: "7\nSET a 1\nDEL a\nGET a\nSET a 2\nGET a\nDEL a\nLEN\n",
        expected: "1\nNULL\n2\n1\n0\n",
      },
      {
        name: "valores extremos y unicode",
        input: "5\nSET ñandú 9223372036854775807\nSET café -9223372036854775808\nGET ñandú\nGET café\nLEN\n",
        expected: "9223372036854775807\n-9223372036854775808\n2\n",
      },
      {
        name: "muchas claves (fuerza redimensionado)",
        input:
          `${5003}\n` +
          Array.from({ length: 5000 }, (_, i) => `SET k${i} ${i * 3}`).join("\n") +
          "\nGET k0\nGET k4999\nLEN\n",
        expected: "0\n14997\n5000\n",
      },
      {
        name: "borrado masivo",
        input:
          `${2003}\n` +
          Array.from({ length: 1000 }, (_, i) => `SET c${i} ${i}`).join("\n") +
          "\n" +
          Array.from({ length: 1000 }, (_, i) => `DEL c${i * 2}`).join("\n") +
          "\nLEN\nGET c1\nGET c2\n",
        expected: Array.from({ length: 1000 }, (_, i) => (i * 2 < 1000 ? "1" : "0")).join("\n") + "\n500\n1\nNULL\n",
      },
      {
        name: "claves parecidas",
        input: "6\nSET ab 1\nSET ba 2\nSET abc 3\nGET ab\nGET ba\nGET abc\n",
        expected: "1\n2\n3\n",
      },
    ],
  },
];

export default exercises;
