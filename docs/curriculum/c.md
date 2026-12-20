# C desde cero: programación de sistemas

**Para quién:** personas que nunca programaron en C (aunque sepan lo básico de programación en otro lenguaje) y quieren entender cómo funcionan los programas cerca de la máquina: herramientas de línea de comandos, sistemas embebidos, bibliotecas, partes del sistema operativo o del intérprete de su lenguaje favorito.  
**Al terminar vas a poder:** compilar y organizar un proyecto en C con headers, `make` y modos debug/release; manejar punteros, arreglos, cadenas y memoria dinámica sin fugas ni desbordamientos; modelar datos con structs, unions etiquetadas, tipos opacos y callbacks; leer y escribir archivos con `stdio` y con las llamadas POSIX; y llevar código C a producción con sanitizers, tests, fuzzing, depuración con gdb, hardening del compilador y un despliegue que no sorprende.  
**Antes conviene:** Fundamentos de programación (la ruta explica cada concepto de C desde cero, pero no qué es una variable o un bucle por primera vez). Saber moverte en una terminal de Linux ayuda.  
**Duración estimada:** 3 horas y 9 minutos (189 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `c-que-es-c-y-tu-primer-programa` Qué es C y tu primer programa | Al terminar vas a poder explicar para qué se usa C hoy, escribir un programa con `main`, una función y un bucle, y compilarlo con `gcc` y advertencias activadas. | 7 | — |
| 2 | `c-variables-tipos-y-tamanos` Variables, tipos y tamaños | Al terminar vas a poder elegir el tipo entero adecuado (`int`, `long long`, `size_t`, `uint32_t`) e imprimir cada uno con el especificador correcto de `printf`. | 8 | — |
| 3 | `c-conversiones-y-desbordamientos` Conversiones y desbordamientos | Al terminar vas a poder predecir qué pasa al mezclar tipos con y sin signo y evitar desbordamientos en sumas y multiplicaciones. | 8 | — |
| 4 | `c-compilar-enlazar-y-headers` Compilar, enlazar y usar headers | Al terminar vas a poder repartir un programa en varios archivos con headers y entender los errores `undefined reference` y `multiple definition`. | 8 | — |

### Punteros y texto
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `c-punteros-direcciones-y-valor` Punteros: direcciones y paso por valor | Al terminar vas a poder usar `&` y `*` para que una función modifique variables del llamador y proteger los datos con `const`. | 8 | — |
| 6 | `c-arreglos-y-aritmetica-de-punteros` Arreglos y aritmética de punteros | Al terminar vas a poder recorrer un arreglo con índices o punteros, pasarlo a una función junto con su tamaño y evitar la trampa de `sizeof`. | 8 | — |
| 7 | `c-cadenas-terminadas-en-nulo` Cadenas terminadas en nulo | Al terminar vas a poder copiar, comparar y construir cadenas con `snprintf` sin desbordar el buffer y sin perder el terminador. | 8 | — |
| 8 | `c-leer-entrada-con-fgets-y-strtol` Leer entrada sin riesgos: fgets y strtol | Al terminar vas a poder leer líneas con `fgets`, convertir texto a número detectando errores con `strtol` y tratar bien el texto UTF-8. | 8 | `c-invertir-palabras` |

### Memoria dinámica
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `c-pila-heap-y-malloc` La pila, el heap y malloc | Al terminar vas a poder decidir cuándo un dato va en la pila o en el heap y reservar y liberar memoria con `malloc`, `calloc` y `free`. | 8 | `c-promedio-y-sobre-promedio` |
| 10 | `c-realloc-y-buffers-que-crecen` realloc y buffers que crecen | Al terminar vas a poder escribir un arreglo dinámico que crece con `realloc` sin perder datos si falla la memoria. | 7 | `c-compresion-rle` |
| 11 | `c-errores-de-memoria-valgrind-y-asan` Errores de memoria: Valgrind y AddressSanitizer | Al terminar vas a poder reconocer fugas, use-after-free y dobles `free`, documentar quién libera cada bloque y encontrarlos con ASan y Valgrind. | 8 | — |

### Tus propios tipos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `c-structs-y-padding` Structs, typedef y padding | Al terminar vas a poder modelar una entidad con un struct, inicializarla con inicializadores designados y ordenar sus campos para que ocupe menos memoria. | 8 | — |
| 13 | `c-enums-y-unions-etiquetadas` Enums y unions etiquetadas | Al terminar vas a poder representar un valor que puede ser de varios tipos con un `enum` y una `union`, y dejar que el compilador te avise si olvidas un caso. | 7 | — |
| 14 | `c-punteros-a-funcion-y-callbacks` Punteros a función y callbacks | Al terminar vas a poder pasar comportamiento a una función con un puntero a función, por ejemplo un comparador para `qsort`. | 7 | — |
| 15 | `c-modulos-tipos-opacos-y-static` Módulos en C: tipos opacos y static | Al terminar vas a poder diseñar un módulo con una API pública en un header, detalles privados con `static` y pares `crear`/`destruir`. | 8 | `c-tabla-hash` |

### Preprocesador y bits
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `c-preprocesador-y-macros` El preprocesador y las macros | Al terminar vas a poder escribir macros sin sus trampas clásicas, compilar código según la plataforma y decidir cuándo una función `static inline` es mejor. | 8 | — |
| 17 | `c-manipulacion-de-bits` Manipulación de bits y orden de bytes | Al terminar vas a poder encender, apagar y probar bits con máscaras, desplazar sin comportamiento indefinido y leer enteros de un buffer sin depender del endianness. | 8 | `c-analisis-de-bits` |

### Hablar con el sistema
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `c-archivos-con-stdio-y-errno` Archivos con stdio y errores con errno | Al terminar vas a poder leer y escribir archivos con `fopen`, `fgets` y `fclose`, informar errores con `errno` y evitar la trampa de `while (!feof(f))`. | 8 | — |
| 19 | `c-posix-descriptores-y-procesos` POSIX: descriptores y procesos | Al terminar vas a poder usar `open`, `read` y `write` manejando escrituras parciales, y lanzar otro programa con `fork`, `exec` y `waitpid`. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `c-comportamiento-indefinido` Comportamiento indefinido y sanitizers | Al terminar vas a poder reconocer los casos de comportamiento indefinido más comunes, explicar por qué el optimizador puede borrar tus chequeos y detectarlos con UBSan. | 8 | — |
| 21 | `c-make-y-depuracion-con-gdb` Construir con make y depurar con gdb | Al terminar vas a poder escribir un Makefile con modos debug y release y encontrar la línea de un fallo con `gdb` y un backtrace. | 9 | — |
| 22 | `c-testing-y-fuzzing` Tests y fuzzing en C | Al terminar vas a poder escribir tests unitarios para un módulo en C, correrlos con sanitizers en CI y encontrar casos borde con un fuzzer. | 8 | — |
| 23 | `c-codificacion-segura` Codificación segura y hardening | Al terminar vas a poder corregir desbordamientos de buffer y format strings, evitar la inyección de comandos y activar las protecciones del compilador. | 8 | — |
| 24 | `c-rendimiento-y-despliegue` Rendimiento, despliegue y errores comunes | Al terminar vas a poder medir antes de optimizar, entregar un binario con sus dependencias bajo control y analizar un fallo de producción con un core dump. | 8 | — |

## Ruta rápida
Si ya programaste en C o C++ y te manejas con punteros, arreglos y cadenas, empieza en `c-pila-heap-y-malloc`: desde ahí aparece lo que separa el código C de ejercicio del código C de un equipo real (propiedad de la memoria, herramientas de detección, diseño de módulos, POSIX, comportamiento indefinido y producción). Si ves un error de enlace que no entiendes, vuelve a la lección 4; si una conversión entre `int` y `size_t` te sorprende, a la 3.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `c-compilacion-y-enlazado` | Lecciones 1, 4 y 24 (bibliotecas estáticas y dinámicas) → redirige a `c-compilar-enlazar-y-headers` |
| `c-tipos-y-promocion-entera` | Lecciones 2 y 3 → redirige a `c-conversiones-y-desbordamientos` |
| `c-punteros-y-arreglos` | Lecciones 5, 6 y 14 (punteros a función) → redirige a `c-punteros-direcciones-y-valor` |
| `c-cadenas-de-caracteres` | Lecciones 7 y 8 → redirige a `c-cadenas-terminadas-en-nulo` |
| `c-memoria-dinamica-malloc-free-valgrind` | Lecciones 9, 10 y 11 → redirige a `c-pila-heap-y-malloc` |
| `c-structs-unions-y-enums` | Lecciones 12, 13 y 15 (tipos opacos) → redirige a `c-structs-y-padding` |
| `c-preprocesador-y-macros` | Se mantiene el slug (mismo tema, reescrita) |
| `c-archivos-y-entrada-salida-posix` | Lecciones 18 y 19 → redirige a `c-archivos-con-stdio-y-errno` |
| `c-manipulacion-de-bits` | Se mantiene el slug (incluye endianness) |
| `c-comportamiento-indefinido` | Se mantiene el slug (incluye UBSan y análisis estático) |
| `c-make-y-depuracion-con-gdb` | Se mantiene el slug; core dumps pasan a la lección 24 |
| `c-codificacion-segura` | Se mantiene el slug (mismo tema, reescrita) |

## Fuera de alcance
- Hilos (`pthreads`, `<threads.h>`) y atómicos de C11: se nombran en la lección de comportamiento indefinido (data races) sin enseñarse; la ruta de C++ cubre concurrencia en detalle.
- Sockets y programación de red: la lección 19 deja la base (descriptores, `read`/`write` parciales) pero no arma un servidor.
- Señales en profundidad (`sigaction`, funciones async-signal-safe): solo una mención en la lección 19.
- X-macros y `_Generic`: aparecen como mención breve en la lección 16.
- CMake y Meson: se presentan como el paso siguiente a `make` en la lección 21, sin enseñar su sintaxis.
- Programación de microcontroladores (registros mapeados en memoria, `volatile`, interrupciones): la lección 17 da la base de bits que se usa ahí.
- Novedades de C23 más allá de las útiles en el día a día (`bool` como palabra clave, `nullptr`, `<stdckdint.h>`, `<stdbit.h>`, `memset_explicit`): la ruta usa C17 en los ejemplos y menciona C23 donde cambia algo práctico.
