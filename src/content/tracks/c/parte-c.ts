import type { Lesson } from "../../types";

/** C: final de Tus propios tipos, Preprocesador y bits, e inicio de Hablar con el sistema (lecciones 13–18). Ver docs/curriculum/c.md */
const lessons: Lesson[] = [
  {
    slug: "c-enums-y-unions-etiquetadas",
    title: "Enums y unions etiquetadas",
    summary: "Cómo dar nombre a un conjunto de opciones con enum y representar un dato que puede tener varias formas con una union etiquetada.",
    skillId: "c",
    level: "intermedio",
    minutes: 7,
    module: "Tus propios tipos",
    objective: "representar un valor que puede ser de varios tipos con un `enum` y una `union`, y dejar que el compilador te avise si olvidas un caso.",
    blocks: [
      {
        type: "p",
        text: "Una app de cobros acepta tres medios de pago. Con tarjeta guardas los últimos cuatro dígitos y las cuotas; con transferencia, el número de operación; en efectivo, nada. Si pones todos los campos en un mismo struct, cada pago carga datos que no usa y nada impide leer «cuotas» en un pago en efectivo.",
      },
      {
        type: "term",
        term: "Enum",
        definition: "un tipo que da nombre a un conjunto de constantes enteras, como `PAGO_TARJETA`, `PAGO_TRANSFERENCIA` y `PAGO_EFECTIVO`, para no usar números mágicos.",
      },
      { type: "h2", text: "Nombrar las opciones con enum" },
      {
        type: "p",
        text: "Un `enum` convierte los números sueltos en nombres que se leen. Por dentro siguen siendo enteros: el primero vale 0, el siguiente 1, y así. En C no es un tipo estricto, ya que puedes asignarle cualquier `int`, pero los nombres hacen que el código se explique solo.",
      },
      {
        type: "term",
        term: "Union",
        definition: "un tipo cuyos campos comparten la misma memoria: ocupa lo que su campo más grande, y solo uno de ellos tiene un valor válido a la vez.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un casillero de equipaje con una etiqueta colgada. El casillero (la union) tiene lugar para una sola cosa: una valija, una mochila o una bicicleta plegada. La etiqueta (el enum) dice qué hay adentro. Sin etiqueta, abres el casillero esperando una valija y te encuentras una bicicleta.",
      },
      {
        type: "term",
        term: "Union etiquetada",
        definition: "un struct que combina un `enum` (la etiqueta, que dice qué campo está activo) con una `union` (los datos). Es la forma de C de decir «esto es A, o B, o C».",
      },
      { type: "h2", text: "Un pago con varias formas" },
      {
        type: "code",
        lang: "c",
        code: `typedef enum { PAGO_TARJETA, PAGO_TRANSFERENCIA, PAGO_EFECTIVO } MedioPago;

typedef struct {
    MedioPago medio;                  /* la etiqueta */
    long long monto_centavos;
    union {                           /* solo uno es válido, según medio */
        struct { char ultimos4[5]; int cuotas; } tarjeta;
        struct { char operacion[24]; } transferencia;
    };                                /* union anónima (C11) */
} Pago;

/* Uso:  Pago p = {.medio = PAGO_TARJETA, .monto_centavos = 150000,
                   .tarjeta = {.ultimos4 = "4821", .cuotas = 3}};       */`,
        caption: "El efectivo no necesita datos extra: su caso simplemente no usa la union.",
      },
      {
        type: "diagram",
        caption: "La union reserva lugar para el campo más grande; la etiqueta dice cuál de los dos está escrito.",
        layout: "nested",
        root: {
          label: "Pago",
          children: [
            { label: "medio", sub: "etiqueta: PAGO_TARJETA", highlight: true },
            { label: "monto_centavos", sub: "siempre presente" },
            {
              label: "union",
              sub: "misma memoria para ambos",
              children: [
                { label: "tarjeta", sub: "válido ahora", highlight: true },
                { label: "transferencia", sub: "no leer" },
              ],
            },
          ],
        },
      },
      {
        type: "check",
        question: "Un pago tiene `medio = PAGO_TRANSFERENCIA` y alguien lee `p.tarjeta.cuotas`. ¿Qué obtiene?",
        options: [
          "0, porque los campos de la union que no se usan quedan siempre en cero.",
          "Bytes del número de operación leídos como un `int`: un valor sin sentido.",
          "Un error de compilación, porque `cuotas` no corresponde a ese medio de pago.",
        ],
        answer: 1,
        explanation: "Los dos campos comparten memoria, así que `cuotas` lee bytes que escribió `operacion`. C no lo impide: por eso se consulta siempre la etiqueta antes de leer la union.",
      },
      { type: "h2", text: "Que el compilador cuide los casos" },
      {
        type: "p",
        text: "El patrón natural para recorrer una union etiquetada es un `switch` sobre la etiqueta. Si no pones `default`, `-Wall` activa `-Wswitch`, que avisa cuando falta un caso del `enum`. Así, el día que agregues `PAGO_BILLETERA`, el compilador te muestra cada lugar que hay que actualizar:",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <stdio.h>

void describir(const Pago *p) {
    switch (p->medio) {
    case PAGO_TARJETA:
        printf("Tarjeta ...%s en %d cuotas\\n", p->tarjeta.ultimos4, p->tarjeta.cuotas);
        break;
    case PAGO_TRANSFERENCIA:
        printf("Transferencia %s\\n", p->transferencia.operacion);
        break;
    case PAGO_EFECTIVO:
        puts("Efectivo");
        break;
    }   /* sin default: -Wswitch avisa si agregas un medio y no lo tratas */
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: olvidar el `break` al final de un `case`. La ejecución «cae» al caso siguiente y un pago con tarjeta imprime también «Transferencia». gcc avisa con `-Wimplicit-fallthrough`, que viene en `-Wextra`.",
      },
      {
        type: "try",
        prompt: "Agrega un medio `PAGO_BILLETERA` al `enum`, con un campo `char alias[32]` en la union, y compila `describir` con `-Wall` sin cambiar el `switch`. ¿Qué te dice gcc? ¿Qué pasaría si el `switch` tuviera un `default`?",
        answer: "gcc avisa que el valor `PAGO_BILLETERA` no se trata en el `switch`. Con un `default`, el aviso desaparece y el nuevo medio caería ahí en silencio, quizás con un mensaje genérico. Por eso, al recorrer un `enum` propio, conviene listar todos los casos sin `default`.",
      },
      {
        type: "check",
        question: "Tu equipo modela un mensaje de chat que puede ser texto, imagen o ubicación, cada uno con datos distintos. ¿Qué diseño conviene en C?",
        options: [
          "Un struct con todos los campos posibles y comentarios que digan cuáles usar en cada caso.",
          "Un struct con un `enum` de tipo de mensaje y una `union` con los datos de cada tipo.",
          "Tres structs distintos y una variable global que indique cuál se está usando en cada momento.",
        ],
        answer: 1,
        explanation: "La union etiquetada guarda solo lo necesario y la etiqueta viaja con el dato. Con un `switch` sin `default`, el compilador avisa si agregas un tipo de mensaje y te olvidas de tratarlo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes elegir qué hacer según el tipo de un dato. A veces lo que quieres es pasarle a una función **qué hacer**, como el criterio para ordenar una lista. En la próxima lección vas a ver los punteros a función.",
      },
    ],
    keyTakeaways: [
      "Un `enum` da nombres a un conjunto de opciones; por dentro son enteros.",
      "Una `union` guarda un solo campo a la vez en la misma memoria.",
      "Combina `enum` y `union` en una union etiquetada y consulta la etiqueta antes de leer.",
      "Recorre la etiqueta con un `switch` sin `default` para que `-Wswitch` te avise de casos olvidados.",
    ],
  },
  {
    slug: "c-punteros-a-funcion-y-callbacks",
    title: "Punteros a función y callbacks",
    summary: "Cómo pasar comportamiento a una función con un puntero a función, ordenar cualquier arreglo con qsort y armar tablas de acciones.",
    skillId: "c",
    level: "intermedio",
    minutes: 7,
    module: "Tus propios tipos",
    objective: "pasar comportamiento a una función con un puntero a función, por ejemplo un comparador para `qsort`.",
    blocks: [
      {
        type: "p",
        text: "Tu catálogo de productos tiene que ordenarse por precio, por nombre o por stock, según lo que elija el usuario. Escribir tres funciones de ordenamiento casi idénticas es pedir bugs. Lo único que cambia entre ellas es cómo se comparan dos productos.",
      },
      {
        type: "term",
        term: "Puntero a función",
        definition: "una variable que guarda la dirección de una función. Permite pasar una función como argumento a otra o guardarla para llamarla después.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en dejarle a la niñera una tarjeta con instrucciones: «si llora, llama a este número». No le explicas cómo cuidar niños, solo le das qué hacer en un momento concreto. Un puntero a función es esa tarjeta: la otra función decide **cuándo** llamarla; tú decides **qué** hace.",
      },
      {
        type: "term",
        term: "Callback",
        definition: "una función que le pasas a otra para que la llame en el momento adecuado, como el comparador que le das a una función de ordenamiento.",
      },
      { type: "h2", text: "Ordenar cualquier cosa con qsort" },
      {
        type: "p",
        text: "`qsort`, de `<stdlib.h>`, ordena arreglos de cualquier tipo. No sabe qué es un producto: le das el arreglo, la cantidad, el tamaño de cada elemento y un comparador. El comparador recibe dos punteros genéricos y devuelve un número negativo, cero o positivo:",
      },
      {
        type: "term",
        term: "void *",
        definition: "un puntero genérico: guarda una dirección sin decir qué tipo hay ahí. Antes de usar el dato, lo conviertes al tipo de puntero correcto.",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <stdlib.h>
#include <string.h>

typedef struct { char nombre[32]; long long precio; int stock; } Producto;

int por_precio(const void *a, const void *b) {
    const Producto *x = a, *y = b;              /* de void * al tipo real */
    return (x->precio > y->precio) - (x->precio < y->precio);   /* -1, 0 o 1 */
}
int por_nombre(const void *a, const void *b) {
    const Producto *x = a, *y = b;
    return strcmp(x->nombre, y->nombre);
}

/* Uso:  qsort(productos, n, sizeof productos[0], por_precio);  */`,
        caption: "El nombre de la función, sin paréntesis, es su dirección: `por_precio` se pasa, no se llama.",
      },
      {
        type: "check",
        question: "Un compañero escribe el comparador como `return x->precio - y->precio;`, con precios `long long`, y el resultado se devuelve como `int`. ¿Qué riesgo hay?",
        options: [
          "Ninguno: es la forma estándar de comparar y funciona con cualquier tamaño de número.",
          "La resta puede desbordar o no caber en un `int`, y el signo sale mal: el orden queda roto.",
          "`qsort` no acepta números negativos, así que los precios en baja quedarían descartados.",
        ],
        answer: 1,
        explanation: "Con valores grandes, la resta de `long long` recortada a `int` puede cambiar de signo, y con `int` cerca de los extremos la resta desborda. La forma `(x > y) - (x < y)` da siempre -1, 0 o 1 sin cuentas peligrosas.",
      },
      { type: "h2", text: "Leer la sintaxis sin sufrir" },
      {
        type: "p",
        text: "La sintaxis de los punteros a función asusta: `int (*cmp)(const void *, const void *)` se lee «`cmp` es un puntero a una función que recibe dos `const void *` y devuelve `int`». Con un `typedef` queda legible, y puedes armar tablas de funciones:",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <stdio.h>

typedef void (*Accion)(const char *arg);        /* el tipo «función de acción» */

static void crear(const char *a)  { printf("creando %s\\n", a); }
static void borrar(const char *a) { printf("borrando %s\\n", a); }

typedef struct { const char *nombre; Accion fn; } Comando;

static const Comando comandos[] = { {"crear", crear}, {"borrar", borrar} };

/* Para ejecutar un comando, recorres la tabla, comparas el nombre
   con strcmp y llamas a comandos[i].fn(argumento).               */`,
        caption: "Una tabla de comandos reemplaza una larga cadena de `if` y es fácil de extender.",
      },
      {
        type: "compare",
        caption: "Elegir qué hacer: dos enfoques",
        columns: ["Cadena de if/switch", "Tabla con punteros a función"],
        rows: [
          { label: "Agregar un caso", values: ["Tocar la función central", "Agregar una fila a la tabla"] },
          { label: "Legibilidad con 3 casos", values: ["Muy clara", "Algo más indirecta"] },
          { label: "Legibilidad con 30 casos", values: ["Difícil de seguir", "Igual de clara"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si declaras mal el tipo del callback y lo conviertes con un cast para que compile, llamarlo es comportamiento indefinido. Nunca «arregles» un aviso de tipos de función con un cast: corrige la firma de la función.",
      },
      {
        type: "try",
        prompt: "Escribe un comparador `por_stock_desc` para ordenar los productos del que tiene **más** stock al que tiene menos. ¿Qué cambias respecto de `por_precio`?",
        answer: "Inviertes la comparación: `return (x->stock < y->stock) - (x->stock > y->stock);`. Con eso, el de más stock da negativo y queda primero. Otra forma es llamar al comparador ascendente con los argumentos intercambiados.",
      },
      {
        type: "check",
        question: "Una biblioteca de C ofrece `void recorrer(const Lista *l, void (*visitar)(int valor))`. ¿Qué tienes que pasar como segundo argumento?",
        options: [
          "El resultado de llamar a tu función, por ejemplo `imprimir(5)`, para que `recorrer` lo reciba.",
          "El nombre de una función tuya que recibe un `int` y no devuelve nada, como `imprimir`.",
          "Un puntero a un `int` donde `recorrer` irá dejando cada valor que visita de la lista.",
        ],
        answer: 1,
        explanation: "`recorrer` quiere la función en sí, para llamarla con cada valor. Si escribes `imprimir(5)`, pasas lo que devuelve la llamada (`void`), y no compila.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes structs, unions y callbacks. En la próxima lección vas a juntarlo todo para diseñar un módulo como los de las bibliotecas profesionales: con una API clara y detalles internos que nadie de afuera puede tocar.",
      },
    ],
    keyTakeaways: [
      "Un puntero a función guarda la dirección de una función para llamarla después.",
      "`qsort` ordena cualquier arreglo con un comparador que devuelve negativo, cero o positivo.",
      "Compara con `(x > y) - (x < y)` en lugar de restar, para evitar desbordamientos.",
      "Usa `typedef` para que los tipos de función se lean, y no los fuerces con casts.",
    ],
  },
  {
    slug: "c-modulos-tipos-opacos-y-static",
    title: "Módulos en C: tipos opacos y static",
    summary: "Cómo diseñar un módulo en C con una API pública en el header, detalles privados con static y tipos opacos con pares crear y destruir.",
    skillId: "c",
    level: "intermedio",
    minutes: 8,
    module: "Tus propios tipos",
    objective: "diseñar un módulo con una API pública en un header, detalles privados con `static` y pares `crear`/`destruir`.",
    blocks: [
      {
        type: "p",
        text: "Escribiste una cola de pedidos que usa media empresa. Para hacerla más rápida, cambias un campo interno del struct. Al día siguiente, tres equipos tienen el build roto: su código leía ese campo directamente. Nunca debieron poder verlo.",
      },
      {
        type: "p",
        text: "C no tiene clases ni `private`, pero tiene dos herramientas que logran lo mismo: los tipos opacos y `static`. Con ellas armas módulos que el resto del equipo usa solo por su API pública.",
      },
      {
        type: "term",
        term: "API",
        definition: "el conjunto de funciones y tipos que un módulo ofrece a los demás: lo que está en su header. Todo lo demás es detalle interno que puede cambiar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cajero automático. Tienes una pantalla y unos botones: «sacar», «consultar saldo». No puedes abrir la máquina y tocar los billetes. El banco puede cambiar todo por dentro sin que aprendas nada nuevo. Un tipo opaco es eso: la pantalla es el header, la máquina es el `.c`.",
      },
      { type: "h2", text: "Tipos opacos" },
      {
        type: "term",
        term: "Tipo opaco",
        definition: "un struct que el header solo nombra, sin mostrar sus campos. Quien lo usa maneja punteros y llama funciones; solo el `.c` del módulo conoce su interior.",
      },
      {
        type: "code",
        lang: "c",
        code: `/* cola.h: lo público */
#ifndef COLA_H
#define COLA_H
#include <stdbool.h>
#include <stddef.h>

typedef struct Cola Cola;              /* existe, pero no se ven sus campos */

Cola  *cola_crear(size_t capacidad);   /* NULL si no hay memoria */
bool   cola_agregar(Cola *c, int pedido);
bool   cola_sacar(Cola *c, int *pedido);
size_t cola_largo(const Cola *c);
void   cola_destruir(Cola *c);         /* acepta NULL */
#endif`,
        caption: "Quien incluye cola.h no puede escribir `c->datos`: el compilador no sabe qué campos hay.",
      },
      {
        type: "check",
        question: "Otro equipo tiene un `Cola *c` y escribe `printf(\"%zu\", c->largo);`. ¿Qué pasa?",
        options: [
          "Funciona, porque el struct tiene un campo `largo` y `c` es un puntero válido a él.",
          "No compila: fuera de `cola.c` el struct está incompleto y sus campos no existen.",
          "Compila pero imprime basura, porque el campo se lee desde otra unidad de compilación.",
        ],
        answer: 1,
        explanation: "Para el resto del programa, `struct Cola` es un tipo incompleto: se pueden tener punteros a él, pero no acceder a sus campos ni crearlo en la pila. Tienen que usar `cola_largo(c)`, que es justo lo que querías.",
      },
      { type: "h2", text: "static: lo que no sale del archivo" },
      {
        type: "term",
        term: "static (en un archivo)",
        definition: "delante de una función o variable global, hace que solo sea visible dentro de ese `.c`. Otros archivos no pueden llamarla, y su nombre no choca con otros iguales.",
      },
      {
        type: "code",
        lang: "c",
        code: `/* cola.c: lo privado */
#include <stdlib.h>
#include "cola.h"
struct Cola { int *datos; size_t inicio, largo, cap; };   /* solo aquí */
static bool llena(const Cola *c) { return c->largo == c->cap; }   /* privada */

Cola *cola_crear(size_t capacidad) {
    Cola *c = malloc(sizeof *c);
    if (c == NULL) return NULL;
    c->datos = malloc(capacidad * sizeof *c->datos);
    if (c->datos == NULL) { free(c); return NULL; }
    c->inicio = c->largo = 0; c->cap = capacidad;
    return c;
}`,
      },
      {
        type: "list",
        items: [
          "Cada `x_crear` tiene su `x_destruir`, y `x_destruir(NULL)` no hace nada, como `free`.",
          "Todas las funciones públicas llevan el prefijo del módulo (`cola_`): C no tiene espacios de nombres.",
          "Todo lo que no está en el header se marca `static`.",
          "Las funciones que pueden fallar lo dicen en su retorno (`bool`, `NULL`) y no imprimen ni terminan el programa.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Que el módulo no llame a `exit` ni imprima errores por su cuenta. Devuelve un código y deja que quien lo usa decida: un servidor quizás reintente, y una herramienta de línea de comandos quizás termine con un mensaje.",
      },
      {
        type: "term",
        term: "Tabla hash",
        definition: "una estructura que guarda pares clave-valor en un arreglo: una cuenta sobre la clave (el hash) dice en qué posición va, así buscar es casi instantáneo aunque haya millones de claves.",
      },
      {
        type: "try",
        prompt: "Diseña el header de un diccionario de texto a número (una tabla hash) siguiendo este estilo. ¿Qué funciones pondrías y qué devolvería cada una si algo falla o la clave no existe?",
        answer: "Por ejemplo: `typedef struct Dicc Dicc;`, `Dicc *dicc_crear(void);` (NULL si no hay memoria), `bool dicc_poner(Dicc *d, const char *clave, long long valor);` (false si falla la memoria), `bool dicc_buscar(const Dicc *d, const char *clave, long long *valor);` (false si no existe), `bool dicc_borrar(Dicc *d, const char *clave);`, `size_t dicc_largo(const Dicc *d);` y `void dicc_destruir(Dicc *d);`. Dentro del `.c`, la función de hash y el redimensionado quedan `static`.",
      },
      {
        type: "check",
        question: "Dos archivos, `clientes.c` y `pedidos.c`, tienen cada uno una función auxiliar `int validar(int id)`. Al enlazar aparece `multiple definition of 'validar'`. ¿Cuál es la mejor corrección?",
        options: [
          "Renombrar una de las dos a `validar2` y actualizar sus llamadas.",
          "Marcar ambas `static`, ya que son detalles internos de cada archivo.",
          "Moverlas a un header compartido entre los dos.",
        ],
        answer: 1,
        explanation: "Si son auxiliares internas, `static` las deja visibles solo en su archivo y el choque desaparece. Renombrar funciona, pero no resuelve que estén expuestas sin necesidad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Antes de compilar tu código, otro programa ya lo leyó y lo modificó: el preprocesador. Lo usaste con `#include` y las guardas de inclusión. En la próxima lección vas a ver qué más hace y por qué sus macros tienen trampas famosas.",
      },
    ],
    keyTakeaways: [
      "Un módulo expone su API en el header y esconde el resto en su `.c`.",
      "Con un tipo opaco, quien usa el módulo solo maneja punteros y funciones; puedes cambiar el interior sin romper a nadie.",
      "Marca `static` toda función y variable global que no sea parte de la API.",
      "Usa prefijos, pares `crear`/`destruir` y errores en el valor de retorno.",
    ],
    practice: ["c-tabla-hash"],
  },
  {
    slug: "c-preprocesador-y-macros",
    title: "El preprocesador y las macros",
    summary: "Qué hace el preprocesador antes de compilar, cómo escribir macros sin sus trampas clásicas y cómo compilar código distinto según la plataforma.",
    skillId: "c",
    level: "intermedio",
    minutes: 8,
    module: "Preprocesador y bits",
    objective: "escribir macros sin sus trampas clásicas, compilar código según la plataforma y decidir cuándo una función `static inline` es mejor.",
    blocks: [
      {
        type: "p",
        text: "Alguien del equipo define `#define CUADRADO(x) x * x` para calcular áreas. `CUADRADO(3)` da 9, perfecto. Pero `CUADRADO(1 + 2)` da 5. No hay ningún error de compilación: la macro hizo exactamente lo que dice, y eso es el problema.",
      },
      {
        type: "term",
        term: "Preprocesador",
        definition: "el programa que lee tu código antes del compilador y reemplaza texto: pega los `#include`, expande las macros y quita o deja partes según condiciones.",
      },
      {
        type: "term",
        term: "Macro",
        definition: "un nombre definido con `#define` que el preprocesador reemplaza por un texto en todos los lugares donde aparece, sin entender tipos ni variables.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El preprocesador es como la función «buscar y reemplazar» de un procesador de texto. No entiende el significado de lo que reemplaza: si le pides cambiar «sol» por «luna», también cambia «soldado» por «lunadado». Una macro reemplaza texto con la misma ceguera.",
      },
      { type: "h2", text: "Las trampas de las macros con parámetros" },
      {
        type: "code",
        lang: "c",
        code: `#define CUADRADO_MAL(x) x * x
#define CUADRADO(x) ((x) * (x))         /* paréntesis en cada uso y en el total */

int a = CUADRADO_MAL(1 + 2);   /* se expande a 1 + 2 * 1 + 2 = 5 */
int b = CUADRADO(1 + 2);       /* ((1 + 2) * (1 + 2)) = 9 */

int i = 3;
int c = CUADRADO(i++);         /* ¡i++ aparece dos veces! comportamiento indefinido */

/* Mejor: una función. Tiene tipos, evalúa una vez y se ve en el depurador. */
static inline int cuadrado(int x) { return x * x; }`,
        caption: "Si una función alcanza, usa una función: `static inline` es tan rápida como una macro.",
      },
      {
        type: "check",
        question: "Tienes `#define DOBLE(x) (x) + (x)` y calculas `int r = 10 * DOBLE(2);`. ¿Cuánto vale `r`?",
        options: [
          "40, porque el doble de 2 es 4.",
          "22, porque se expande a `10 * (2) + (2)`.",
          "No compila, porque una macro no puede usarse dentro de una cuenta.",
        ],
        answer: 1,
        explanation: "Faltan los paréntesis alrededor de todo el resultado. La expansión es `10 * (2) + (2)`, que da 22. La versión segura es `#define DOBLE(x) ((x) + (x))`, o mejor una función.",
      },
      {
        type: "p",
        text: "Las macros siguen siendo útiles para lo que una función no puede hacer: usar `__FILE__` y `__LINE__` (el archivo y la línea donde se escribió la macro) o convertir una expresión en texto con `#`. Si una macro tiene varias sentencias, se envuelve en `do { ... } while (0)` para que se comporte como una sola dentro de un `if`.",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <stdio.h>
#include <stdlib.h>

#define VERIFICAR(cond)                                                 \\
    do {                                                                \\
        if (!(cond)) {                                                  \\
            fprintf(stderr, "%s:%d: falló %s\\n", __FILE__, __LINE__, #cond); \\
            abort();                                                    \\
        }                                                               \\
    } while (0)

/* Uso:  VERIFICAR(saldo >= 0);  → "cobros.c:42: falló saldo >= 0"     */`,
        caption: "La barra invertida al final de la línea continúa la macro en la siguiente.",
      },
      { type: "h2", text: "Compilar según la plataforma" },
      {
        type: "term",
        term: "Compilación condicional",
        definition: "partes del código que el preprocesador deja o quita antes de compilar, según una condición, con `#if`, `#ifdef`, `#else` y `#endif`.",
      },
      {
        type: "p",
        text: "Con `#if defined(_WIN32)` puedes incluir un código para Windows y otro para Linux. Con `#ifndef NDEBUG` activas mensajes de depuración que desaparecen en la versión final. `NDEBUG` es especial: si está definida, `assert` de `<assert.h>` no hace nada.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca pongas algo que tenga efectos dentro de un `assert`, como `assert(conectar() == 0)`. En la versión final se compila con `-DNDEBUG` y la línea entera desaparece: el programa ya no se conecta. Llama primero y verifica después: `int r = conectar(); assert(r == 0);`.",
      },
      {
        type: "p",
        text: "Otro uso frecuente: con `-std=c17`, gcc oculta funciones de POSIX como `strdup` o `getline`. Defines `_POSIX_C_SOURCE` antes del primer `#include` (o mejor, con `-D_POSIX_C_SOURCE=200809L` al compilar) y vuelven a aparecer. Para ver qué hizo el preprocesador con tu archivo, usa `gcc -E archivo.c`.",
      },
      {
        type: "try",
        prompt: "Compilas con `-std=c17` y gcc dice «implicit declaration of function 'strdup'». Tienes `#include <string.h>`. ¿Qué está pasando y cómo lo arreglas?",
        answer: "`strdup` es de POSIX, no del estándar C17 (llegó al estándar recién en C23), y con `-std=c17` gcc no la declara. Agrega `-D_POSIX_C_SOURCE=200809L` a la compilación o `#define _POSIX_C_SOURCE 200809L` antes de todos los `#include`. Sin la declaración, no uses la función: las versiones recientes de gcc ya lo tratan como error.",
      },
      {
        type: "check",
        question: "Necesitas una constante para el tamaño máximo de un nombre y una forma de registrar errores con archivo y línea. ¿Qué conviene usar para cada cosa?",
        options: [
          "Macros para las dos, porque se expanden en línea y son más rápidas que una función o una constante.",
          "Una constante (`enum` o `#define`) para el tamaño y una macro para el registro, por `__FILE__` y `__LINE__`.",
          "Funciones para las dos, porque las macros están prohibidas en C moderno y los compiladores las rechazan.",
        ],
        answer: 1,
        explanation: "Para el tamaño sirve `enum { NOMBRE_MAX = 64 };` o un `#define` simple. El registro necesita el archivo y la línea del lugar donde se usa, algo que solo una macro puede capturar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Existen técnicas más avanzadas, como las X-macros o `_Generic`, que vas a reconocer en bibliotecas grandes. Pero ahora toca bajar todavía más cerca de la máquina: en la próxima lección vas a trabajar con los bits uno por uno.",
      },
    ],
    keyTakeaways: [
      "El preprocesador reemplaza texto antes de compilar y no entiende tipos.",
      "En macros con parámetros, pon paréntesis en cada parámetro y en el total, y no pases argumentos con efectos como `i++`.",
      "Prefiere `static inline` y constantes; usa macros para `__FILE__`, `__LINE__` y compilación condicional.",
      "Nunca pongas efectos dentro de `assert`: desaparece con `NDEBUG`.",
    ],
  },
  {
    slug: "c-manipulacion-de-bits",
    title: "Manipulación de bits y orden de bytes",
    summary: "Cómo encender, apagar y probar bits con máscaras, desplazar sin comportamiento indefinido y leer enteros de un buffer sin depender del endianness.",
    skillId: "c",
    level: "intermedio",
    minutes: 8,
    module: "Preprocesador y bits",
    objective: "encender, apagar y probar bits con máscaras, desplazar sin comportamiento indefinido y leer enteros de un buffer sin depender del endianness.",
    blocks: [
      {
        type: "p",
        text: "Un sistema de permisos guarda si cada usuario puede leer, escribir o publicar. Con tres `bool` por usuario funciona, pero ahora hay 30 permisos y millones de usuarios. Además, el dispositivo con el que hablas por red manda 32 permisos empaquetados en un solo número. Vas a tener que trabajar con los bits uno por uno.",
      },
      {
        type: "term",
        term: "Bit",
        definition: "la unidad mínima de información: vale 0 o 1. Un `uint32_t` tiene 32 bits, numerados del 0 (el de la derecha, el menos significativo) al 31.",
      },
      {
        type: "term",
        term: "Máscara",
        definition: "un número con unos en las posiciones que te interesan y ceros en el resto. Se combina con los operadores de bits para leer o cambiar solo esas posiciones.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un tablero de interruptores de luz numerados. Cada interruptor es un bit. Una máscara es una plantilla de cartón con agujeros solo sobre los interruptores que quieres tocar: los demás quedan tapados y no cambian.",
      },
      { type: "h2", text: "Encender, apagar, alternar y probar" },
      {
        type: "code",
        lang: "c",
        code: `#include <stdbool.h>
#include <stdint.h>

enum {                               /* cada permiso es un bit distinto */
    PERM_LEER     = 1u << 0,         /* ...0001 */
    PERM_ESCRIBIR = 1u << 1,         /* ...0010 */
    PERM_PUBLICAR = 1u << 2,         /* ...0100 */
};

static inline uint32_t encender(uint32_t f, uint32_t m) { return f | m; }
static inline uint32_t apagar(uint32_t f, uint32_t m)   { return f & ~m; }
static inline uint32_t alternar(uint32_t f, uint32_t m) { return f ^ m; }
static inline bool     tiene(uint32_t f, uint32_t m)    { return (f & m) == m; }

/* Uso:  uint32_t p = PERM_LEER | PERM_ESCRIBIR;  p = apagar(p, PERM_ESCRIBIR); */`,
        caption: "`|` enciende, `& ~` apaga, `^` alterna y `&` prueba. `1u << n` es un número con solo el bit `n` encendido.",
      },
      {
        type: "compare",
        caption: "Qué hace cada operador con `f = 0110` y la máscara `m = 0011`",
        columns: ["Resultado", "Para qué se usa"],
        rows: [
          { label: "`f | m` (OR)", values: ["0111", "Encender los bits de la máscara"] },
          { label: "`f & ~m` (AND con NOT)", values: ["0100", "Apagar los bits de la máscara"] },
          { label: "`f ^ m` (XOR)", values: ["0101", "Invertir los bits de la máscara"] },
          { label: "`f & m` (AND)", values: ["0010", "Ver cuáles de la máscara están encendidos"] },
        ],
      },
      {
        type: "check",
        question: "Un usuario tiene `p = PERM_LEER | PERM_PUBLICAR`. ¿Qué devuelve `tiene(p, PERM_LEER | PERM_ESCRIBIR)`?",
        options: [
          "`true`, porque `tiene` devuelve verdadero si está encendido al menos uno de los dos permisos.",
          "`false`, porque `tiene` exige todos los bits de la máscara y falta escribir.",
          "Depende del orden de los bits: si `PERM_LEER` es el bit más bajo, da `true`.",
        ],
        answer: 1,
        explanation: "`(p & m) == m` comprueba que estén todos. Si quisieras saber si tiene **alguno**, la condición sería `(p & m) != 0`. Es un error común confundir las dos.",
      },
      { type: "h2", text: "Desplazar sin comportamiento indefinido" },
      {
        type: "p",
        text: "Haz las operaciones de bits siempre con tipos **sin signo** y constantes con `u`. Con signo hay trampas: `1 << 31` desborda un `int` de 32 bits, y desplazar un negativo a la izquierda es comportamiento indefinido. Además, desplazar por el ancho del tipo o más, como `x << 32` con un `uint32_t`, es indefinido en cualquier caso.",
      },
      {
        type: "p",
        text: "Algunos trucos que vas a ver en código real: `x & (x - 1)` apaga el bit encendido más bajo, así que `x != 0 && (x & (x - 1)) == 0` dice si `x` es potencia de 2. Para contar bits encendidos, gcc y clang ofrecen `__builtin_popcount`, y C23 agrega `<stdbit.h>` con `stdc_count_ones`.",
      },
      {
        type: "try",
        prompt: "Escribe una expresión que devuelva el bit número `n` (0 o 1) de un `uint32_t x`, para `n` entre 0 y 31. ¿Qué pasa si alguien te pasa `n = 32`?",
        answer: "`(x >> n) & 1u`. Con `n = 32`, el desplazamiento es comportamiento indefinido: en x86 suele dar el bit 0, pero no hay garantía. Valida antes: `if (n >= 32) return 0;` o documenta que `n` debe ser menor que 32.",
      },
      { type: "h2", text: "El orden de los bytes" },
      {
        type: "term",
        term: "Endianness",
        definition: "el orden en que se guardan en memoria los bytes de un número de varios bytes. Los procesadores x86 y casi todos los ARM ponen primero el menos significativo (little-endian); los protocolos de red, el más significativo (big-endian).",
      },
      {
        type: "p",
        text: "Si lees un entero de un paquete de red copiando sus 4 bytes en un `uint32_t`, en tu computadora sale al revés. La forma portable es armarlo byte por byte con desplazamientos: funciona igual en cualquier procesador, y el compilador lo convierte en una sola instrucción.",
      },
      {
        type: "code",
        lang: "c",
        code: `#include <stdint.h>

/* Lee 4 bytes en orden de red (big-endian), sin importar el procesador. */
static inline uint32_t leer_be32(const unsigned char *p) {
    return ((uint32_t)p[0] << 24) | ((uint32_t)p[1] << 16) |
           ((uint32_t)p[2] << 8)  |  (uint32_t)p[3];
}`,
        caption: "El cast a `uint32_t` antes de desplazar es clave: sin él, `p[0]` se promueve a `int` y `<< 24` puede desbordar.",
      },
      {
        type: "check",
        question: "Un paquete trae los bytes `00 00 01 2C` y, en orden de red, representan el número 300. Haces `memcpy(&v, buf, 4)` en una laptop x86. ¿Qué valor tiene `v`?",
        options: [
          "300, porque `memcpy` copia los bytes tal cual y el procesador los lee en el mismo orden.",
          "Un número enorme (unos 738 millones): x86 lee el primer byte como el menos significativo.",
          "0, porque los primeros bytes son cero y `memcpy` se detiene al encontrar un byte nulo.",
        ],
        answer: 1,
        explanation: "En little-endian, `00 00 01 2C` se interpreta como `0x2C010000`, más de 738 millones. Por eso los datos binarios externos se leen byte por byte, con `leer_be32` o con `ntohl` de POSIX.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya trabajas con bytes sueltos. Ahora toca hablar con el sistema operativo: en la próxima lección vas a abrir, leer y escribir archivos, y a informar bien los errores cuando algo falla.",
      },
    ],
    keyTakeaways: [
      "Manipula bits con tipos sin signo y constantes con sufijo `u`.",
      "`|` enciende, `& ~` apaga, `^` alterna y `&` prueba; distingue «tiene todos» de «tiene alguno».",
      "Desplazar por el ancho del tipo o más, o desplazar negativos, es comportamiento indefinido.",
      "Lee enteros de buffers externos byte por byte para no depender del endianness.",
    ],
    practice: ["c-analisis-de-bits"],
  },
  {
    slug: "c-archivos-con-stdio-y-errno",
    title: "Archivos con stdio y errores con errno",
    summary: "Cómo leer y escribir archivos con fopen, fgets y fclose, informar errores con errno y por qué while (!feof(f)) procesa datos de más.",
    skillId: "c",
    level: "intermedio",
    minutes: 8,
    module: "Hablar con el sistema",
    objective: "leer y escribir archivos con `fopen`, `fgets` y `fclose`, informar errores con `errno` y evitar la trampa de `while (!feof(f))`.",
    blocks: [
      {
        type: "p",
        text: "Un programa nocturno exporta las ventas del día a un archivo CSV. Una mañana, el archivo está cortado a la mitad y el programa terminó con código 0, como si todo hubiera salido bien. El disco se había llenado, y nadie revisó si la escritura funcionó.",
      },
      {
        type: "term",
        term: "FILE *",
        definition: "el tipo que usa `<stdio.h>` para representar un archivo abierto. Lo obtienes con `fopen` y lo pasas a las funciones de lectura y escritura hasta cerrarlo con `fclose`.",
      },
      {
        type: "term",
        term: "errno",
        definition: "una variable global que las funciones de la biblioteca llenan con el código del último error, como «archivo no encontrado» o «disco lleno». `strerror(errno)` lo traduce a texto.",
      },
      { type: "h2", text: "Abrir, leer, escribir y cerrar" },
      {
        type: "code",
        lang: "c",
        code: `#include <stdio.h>

int copiar(const char *origen, const char *destino) {
    FILE *in = fopen(origen, "r");
    if (in == NULL) { perror(origen); return -1; }      /* "ventas.csv: No such file..." */
    FILE *out = fopen(destino, "w");
    if (out == NULL) { perror(destino); fclose(in); return -1; }
    char linea[1024];
    while (fgets(linea, sizeof linea, in)) fputs(linea, out);

    int error = ferror(in) || ferror(out);
    fclose(in);
    if (fclose(out) != 0) error = 1;          /* aquí aparece el disco lleno */
    return error ? -1 : 0;
}`,
        caption: "`perror(nombre)` imprime el nombre y el texto de `errno`, como `fprintf(stderr, \"%s: %s\\n\", nombre, strerror(errno))`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Escribir con `stdio` es como mandar cartas por el correo. Tú dejas cada carta en el buzón (`fputs`), pero el cartero las junta y las lleva de a muchas. Recién al cerrar el buzón (`fclose`) sabes si todas llegaron. Si no revisas lo que pasa al cerrar, no te enteras de que una se perdió.",
      },
      {
        type: "term",
        term: "Buffer de salida",
        definition: "la memoria donde `stdio` junta lo que escribes antes de mandarlo al disco o a la pantalla, para hacer pocas escrituras grandes en lugar de muchas chicas.",
      },
      {
        type: "check",
        question: "Tu programa hace `fprintf` de un millón de líneas y todas devuelven bien, pero el disco se llena a la mitad. ¿Dónde es más probable detectar el error?",
        options: [
          "En el primer `fprintf` que falle, porque cada llamada escribe directo al disco y avisa enseguida.",
          "Al revisar `ferror(out)` y el retorno de `fclose(out)`, cuando se vacía lo que quedaba en el buffer.",
          "No se puede detectar desde C: hay que mirar el espacio libre con otra herramienta del sistema.",
        ],
        answer: 1,
        explanation: "Por el buffer, muchas escrituras «salen bien» porque solo copian a memoria. El error aparece al vaciar el buffer, a veces recién en `fclose`. Por eso, en archivos de escritura, el retorno de `fclose` importa.",
      },
      { type: "h2", text: "errno: leerlo en el momento justo" },
      {
        type: "p",
        text: "Las funciones avisan que fallaron con su valor de retorno: `NULL`, `-1` o `EOF`. Recién entonces `errno` dice por qué. Léelo enseguida: cualquier otra llamada, incluso un `printf`, puede cambiarlo. Si lo necesitas después, guárdalo en una variable.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca escribas `while (!feof(f))` para leer un archivo. `feof` se vuelve verdadero recién **después** de una lectura que falló, así que el bucle da una vuelta de más y procesa la última línea dos veces o datos basura. Itera sobre el resultado de la lectura: `while (fgets(...))` o `while ((c = fgetc(f)) != EOF)`.",
      },
      {
        type: "try",
        prompt: "Un archivo tiene tres líneas: «a», «b», «c». Con `while (!feof(f)) { fgets(linea, sizeof linea, f); printf(\"%s\", linea); }`, ¿cuántas veces se imprime algo? Recórrelo a mano.",
        answer: "Cuatro: imprime «a», «b» y «c», y `feof` sigue siendo falso porque ninguna lectura falló todavía. En la cuarta vuelta `fgets` falla, devuelve `NULL` y no toca `linea`, que todavía tiene «c»: se imprime «c» dos veces. Con `while (fgets(...))` el bucle termina justo a tiempo.",
      },
      { type: "h2", text: "La salida estándar también tiene buffer" },
      {
        type: "p",
        text: "`stdout` muestra cada línea al instante si escribe en una terminal, pero junta mucho más si lo rediriges a un archivo. `stderr` no tiene buffer. Por eso, con `./programa > log.txt`, los errores pueden aparecer antes que mensajes que se escribieron primero. Usa `fflush(stdout)` cuando algo deba salir ya.",
      },
      {
        type: "p",
        text: "Los modos de `fopen` son `\"r\"` (leer), `\"w\"` (crear o vaciar) y `\"a\"` (agregar al final); suma `b` para datos binarios. En binario, `fread` y `fwrite` devuelven cuántos elementos transfirieron: compáralos con lo que pediste. Y para guardar un archivo importante sin dejarlo a medias, escribe en un temporal y luego reemplaza el original con `rename`: así nadie ve nunca un archivo cortado.",
      },
      {
        type: "check",
        question: "Un servicio escribe los mensajes normales con `printf` y los errores con `fprintf(stderr, ...)`. En la terminal se ven en orden; redirigidos a un archivo, aparecen mezclados. ¿Por qué?",
        options: [
          "El sistema de archivos reordena las líneas al guardarlas, según en qué bloque de disco caiga cada una.",
          "Redirigido, `stdout` junta texto antes de escribir y `stderr` escribe al instante: los errores se adelantan.",
          "`fprintf` y `printf` usan relojes distintos para marcar las líneas, y el archivo las ordena por hora.",
        ],
        answer: 1,
        explanation: "En la terminal, `stdout` vacía por cada línea; en un archivo, por bloques grandes. `stderr` nunca espera. Si el orden importa, usa `fflush(stdout)` o manda todo por el mismo canal.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "`stdio` funciona en cualquier sistema. Debajo, en Linux y macOS, hay una capa más simple y más poderosa: las llamadas de POSIX. En la próxima lección vas a usar descriptores de archivo y a lanzar otros programas desde C.",
      },
    ],
    keyTakeaways: [
      "Comprueba cada `fopen` y explica el error con `strerror(errno)`, leído justo después del fallo.",
      "En archivos de escritura, revisa `ferror` y el retorno de `fclose`: ahí aparecen errores como el disco lleno.",
      "Itera sobre el resultado de la lectura, nunca con `while (!feof(f))`.",
      "`stdout` tiene buffer y `stderr` no; usa `fflush` cuando el orden importa.",
    ],
  },
];

export default lessons;
