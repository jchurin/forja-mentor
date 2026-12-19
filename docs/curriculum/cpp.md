# C++ desde cero

**Para quién:** personas que nunca usaron C++ (con nociones básicas de programación en cualquier lenguaje) y quieren
trabajar en un equipo que mantiene software de sistemas, motores de juegos, embebidos, finanzas de baja latencia o
bibliotecas de alto rendimiento.  
**Al terminar vas a poder:** escribir programas en C++20/23 que compilan sin advertencias, con la biblioteca estándar
(contenedores, algoritmos, rangos) en lugar de bucles y memoria a mano; modelar recursos con clases, RAII, punteros
inteligentes y semántica de movimiento sin fugas ni dobles liberaciones; escribir código genérico con templates y
concepts y manejar errores con excepciones, `std::optional` y `std::expected`; escribir código concurrente sin data
races; organizar un proyecto con CMake, testearlo con GoogleTest, cazar errores de memoria con sanitizers, medir su
rendimiento y llevarlo a producción con un binario endurecido.  
**Antes conviene:** Fundamentos de programación (recomendado: la ruta explica cada concepto de C++ desde cero, pero
supone que sabes qué es una variable, un `if` y un bucle).  
**Duración estimada:** 3 horas y 26 minutos (206 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `cpp-que-es-y-tu-primer-programa` Qué es C++ y tu primer programa | Al terminar vas a poder explicar qué hace un compilador, compilar tu primer programa con `g++` y leer sus partes. | 7 | — |
| 2 | `cpp-variables-tipos-e-inicializacion` Variables, tipos e inicialización | Al terminar vas a poder elegir el tipo numérico adecuado, inicializar con llaves y evitar el desbordamiento y las variables sin valor. | 8 | — |
| 3 | `cpp-decisiones-bucles-y-entrada` Decisiones, bucles y leer datos | Al terminar vas a poder leer datos con `std::cin`, decidir con `if` y `switch` y repetir con `for` y `while`. | 8 | `cpp-minimo-maximo-suma` |
| 4 | `cpp-funciones-referencias-y-const` Funciones, referencias y const | Al terminar vas a poder escribir funciones y decidir si cada parámetro va por valor, por referencia o por referencia constante. | 9 | — |
| 5 | `cpp-archivos-headers-y-enlazado` Varios archivos: headers y enlazado | Al terminar vas a poder repartir un programa en `.hpp` y `.cpp` y diagnosticar `undefined reference` y `multiple definition`. | 9 | — |

### La biblioteca estándar
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `cpp-vector-y-string` vector y string: tus primeros contenedores | Al terminar vas a poder usar `std::vector` y `std::string`, elegir entre `[]` y `at` y evitar la invalidación al crecer. | 9 | — |
| 7 | `cpp-mapas-sets-y-otros-contenedores` Mapas, conjuntos y otros contenedores | Al terminar vas a poder elegir entre `unordered_map`, `map`, `set`, `stack`, `queue` y `deque` y consultar un mapa sin insertar por error. | 9 | `cpp-parentesis-balanceados` |
| 8 | `cpp-algoritmos-y-lambdas` Algoritmos y lambdas | Al terminar vas a poder reemplazar bucles por algoritmos de `std::ranges`, escribir lambdas con capturas y encadenar views. | 10 | `cpp-frecuencia-de-palabras`, `cpp-fusionar-intervalos` |

### Objetos y recursos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `cpp-clases-y-encapsulamiento` Clases: datos que cuidan sus reglas | Al terminar vas a poder escribir una clase con constructor que valida, lista de inicialización, `explicit` y métodos `const`. | 9 | `cpp-cache-lru` |
| 10 | `cpp-raii-y-destructores` RAII: el destructor que nunca se olvida | Al terminar vas a poder envolver un recurso en una clase RAII y explicar por qué no se fuga aunque haya un error. | 8 | — |
| 11 | `cpp-punteros-y-memoria-dinamica` Punteros, el stack y el heap | Al terminar vas a poder leer código con punteros, distinguir stack de heap y explicar por qué `new`/`delete` a mano es peligroso. | 9 | — |
| 12 | `cpp-punteros-inteligentes` Punteros inteligentes: unique_ptr, shared_ptr y weak_ptr | Al terminar vas a poder elegir el puntero inteligente adecuado y leer la propiedad en la firma de una función. | 9 | — |
| 13 | `cpp-copia-movimiento-y-regla-de-cero` Copiar o mover: move semantics y la regla de cero | Al terminar vas a poder explicar qué hace `std::move`, devolver objetos grandes por valor y aplicar la regla de cero, tres y cinco. | 10 | — |
| 14 | `cpp-herencia-y-polimorfismo` Herencia y polimorfismo | Al terminar vas a poder diseñar una interfaz con funciones `virtual`, usar `override` y evitar el error del destructor no virtual. | 8 | — |

### Código genérico y errores
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `cpp-templates-y-concepts` Templates y concepts | Al terminar vas a poder escribir una función o clase genérica y restringirla con un concept para obtener errores claros. | 9 | — |
| 16 | `cpp-errores-excepciones-optional-expected` Manejar errores: excepciones, optional y expected | Al terminar vas a poder elegir entre excepción, `std::optional` y `std::expected` para cada error y dar garantías de excepción. | 10 | — |

### Concurrencia
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `cpp-hilos-y-mutex` Hilos y mutex: varios trabajos a la vez | Al terminar vas a poder lanzar hilos con `std::jthread`, reconocer una data race y protegerla con `std::scoped_lock`. | 9 | — |
| 18 | `cpp-atomics-y-condition-variables` Atomics, condition variables y el modelo de memoria | Al terminar vas a poder usar `std::atomic` para contadores y banderas, esperar eventos con `condition_variable` y explicar acquire/release. | 10 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `cpp-comportamiento-indefinido` Comportamiento indefinido: cuando el compilador deja de protegerte | Al terminar vas a poder reconocer los comportamientos indefinidos más comunes y explicar por qué un programa con UB puede romperse solo con `-O2`. | 9 | — |
| 20 | `cpp-cmake-y-dependencias` CMake y dependencias | Al terminar vas a poder describir un proyecto con targets de CMake, usar presets y sumar una dependencia con vcpkg o FetchContent. | 9 | — |
| 21 | `cpp-testing-con-googletest` Tests con GoogleTest y CTest | Al terminar vas a poder escribir tests con GoogleTest, integrarlos con CTest y diseñar código fácil de testear. | 9 | — |
| 22 | `cpp-sanitizers-y-seguridad` Sanitizers y seguridad de memoria | Al terminar vas a poder cazar errores de memoria con ASan, UBSan y TSan, y escribir código que no los permite por construcción. | 9 | — |
| 23 | `cpp-rendimiento-medir-y-optimizar` Rendimiento: medir antes de optimizar | Al terminar vas a poder medir con un profiler y un benchmark, y aplicar las optimizaciones que más rinden en C++: memoria contigua, menos copias y menos asignaciones. | 9 | — |
| 24 | `cpp-despliegue-y-errores-comunes` Del código a producción y errores comunes | Al terminar vas a poder generar un binario de release endurecido, decidir entre enlazado estático y dinámico y reconocer los errores más comunes en equipos C++. | 9 | — |

## Ruta rápida
Si ya programaste en C, en C++ «clásico» (anterior a C++11) o en otro lenguaje compilado, empieza en
`cpp-raii-y-destructores`: desde ahí aparece lo que define al C++ moderno (RAII, punteros inteligentes, movimiento,
concepts, `std::expected`, `std::jthread`) y lo que cambia la forma de escribirlo respecto del C++ antiguo.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `cpp-modelo-de-compilacion` | Lecciones 1 (compilar) y 5 (headers, enlazador, ODR, módulos) → redirige a `cpp-archivos-headers-y-enlazado` |
| `cpp-tipos-referencias-y-const` | Lecciones 2 (tipos, llaves, `<cstdint>`), 4 (referencias, `const`, `constexpr`) y 6 (`string_view`) → redirige a `cpp-funciones-referencias-y-const` |
| `cpp-clases-raii-regla-de-cero` | Lecciones 9 (clases), 10 (RAII), 13 (regla de cero/tres/cinco) y 14 (herencia) → redirige a `cpp-raii-y-destructores` |
| `cpp-punteros-inteligentes` | Se mantiene el slug (mismo tema, reescrita); los punteros crudos, en la 11 |
| `cpp-move-semantics` | `cpp-copia-movimiento-y-regla-de-cero` |
| `cpp-templates-y-concepts` | Se mantiene el slug (mismo tema, reescrita) |
| `cpp-stl-contenedores-algoritmos-rangos` | Lecciones 6, 7 y 8 → redirige a `cpp-vector-y-string` |
| `cpp-lambdas-y-manejo-de-errores` | Lambdas en la 8; errores en la 16 → redirige a `cpp-errores-excepciones-optional-expected` |
| `cpp-concurrencia-threads-atomics-mutex` | Lecciones 17 y 18 → redirige a `cpp-hilos-y-mutex` |
| `cpp-modelo-de-memoria-y-comportamiento-indefinido` | Modelo de memoria en la 18; UB en la 19 → redirige a `cpp-comportamiento-indefinido` |
| `cpp-cmake-y-testing` | Lecciones 20 y 21 → redirige a `cpp-cmake-y-dependencias` |
| `cpp-sanitizers-y-seguridad` | Se mantiene el slug (mismo tema, reescrita); hardening del binario, en la 24 |

## Fuera de alcance
- C puro (`malloc`, `printf`, cadenas con `\0`): tiene su propia ruta en Forja; acá solo se nombra lo que C++ reemplaza.
- Metaprogramación avanzada (SFINAE, especialización parcial compleja, `<type_traits>` a fondo) y reflexión estática
  de C++26: temas de autores de bibliotecas; la ruta enseña a consumir templates y escribir los sencillos con concepts.
- Corrutinas (`co_await`) y programación asíncrona con Asio, estructuras lock-free y órdenes de memoria más allá de
  acquire/release: se nombran como siguiente paso en la lección 18.
- Contracts de C++26 (`pre`, `post`, `contract_assert`): el soporte en compiladores todavía está llegando; se
  menciona en la lección 19 sin lección propia.
- Interfaces gráficas (Qt), motores de juegos (Unreal) y desarrollo embebido específico: cada uno es un mundo propio
  que se apoya en lo que enseña esta ruta.
- Operadores sobrecargados en profundidad (`operator<=>`, `operator<<` propio): se usan en ejemplos sin lección propia.
- Detalles de la ruta anterior que quedaron solo nombrados o fuera: perfect forwarding (`std::forward`), fold
  expressions, especialización de templates, `consteval`/`constinit`, deleters propios en `unique_ptr`,
  `std::function` frente a `std::move_only_function`, MemorySanitizer y medición de cobertura (`gcovr`, `llvm-cov`).
  Son temas de segunda pasada; la ruta da las bases para leerlos en la documentación.
