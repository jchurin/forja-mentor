# Fundamentos de programación

**Para quién:** personas que nunca programaron, o que copiaron código de tutoriales sin entender del todo qué hacía. No hace falta saber ningún lenguaje: los ejemplos están en Python, el lenguaje más fácil de leer para empezar.  
**Al terminar vas a poder:** escribir programas pequeños con variables, condicionales, bucles y funciones bien separadas; leer un mensaje de error y depurar con método; elegir la estructura de datos adecuada (lista, diccionario, conjunto, pila, cola, árbol, grafo o heap) según las operaciones que más vas a repetir; estimar con Big O si un algoritmo va a aguantar cuando crezcan los datos y usar búsqueda binaria, ordenamiento, BFS/DFS y memoización; trabajar en un equipo real con código legible, pruebas automáticas, mediciones de rendimiento, entradas validadas y un proyecto que funciona en otra computadora.  
**Antes conviene:** nada.  
**Duración estimada:** 3 horas 45 minutos (225 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `programacion-que-es-programar` Qué es programar (y por qué la computadora no adivina) | Al terminar vas a poder explicar qué es un programa en términos de entrada, proceso y salida, y por qué hay que darle a la computadora instrucciones sin huecos. | 6 | — |
| 2 | `programacion-como-piensa-un-programador` Cómo piensa un programador | Al terminar vas a poder pasar de un enunciado a un plan en pasos, probándolo a mano con un caso normal, uno vacío y uno extremo antes de escribir código. | 7 | — |
| 3 | `programacion-variables-y-tipos` Variables y tipos de datos | Al terminar vas a poder guardar datos en variables con buenos nombres, decir de qué tipo es cada valor y convertir texto en número cuando hace falta. | 8 | — |
| 4 | `programacion-condicionales` Condicionales: que el programa decida | Al terminar vas a poder escribir un `if`/`elif`/`else` con condiciones combinadas y comprobar que los valores frontera caen en el caso correcto. | 7 | — |
| 5 | `programacion-bucles` Bucles: repetir sin copiar y pegar | Al terminar vas a poder recorrer una lista con `for`, repetir con `while` hasta que algo cambie y evitar el bucle infinito. | 7 | — |

### Organizar el código
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `programacion-funciones` Funciones: ponerle nombre a un trabajo | Al terminar vas a poder escribir una función con parámetros y valor de retorno, y explicar su contrato: qué recibe y qué devuelve. | 7 | — |
| 7 | `programacion-funciones-puras-y-efectos` Calcular o hacer: funciones puras y efectos | Al terminar vas a poder distinguir una función pura de una con efectos secundarios y separar la lógica de lo que toca el mundo exterior. | 7 | — |
| 8 | `programacion-descomponer-problemas` Descomponer un problema grande | Al terminar vas a poder dividir un problema en pasos de alto nivel y convertir cada paso en una función pequeña con nombre propio. | 8 | — |
| 9 | `programacion-errores-y-excepciones` Errores y excepciones | Al terminar vas a poder leer un mensaje de error de Python, lanzar una excepción cuando la entrada es inválida y capturarla solo donde puedes hacer algo útil. | 8 | — |
| 10 | `programacion-depurar-con-metodo` Depurar con método | Al terminar vas a poder encontrar un error siguiendo un método: reproducirlo, formular una hipótesis, aislar la causa y comprobar el arreglo. | 7 | — |

### Pensar en algoritmos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `algoritmos-big-o-como-crece-el-trabajo` Big O: cómo crece el trabajo | Al terminar vas a poder explicar qué mide Big O y ordenar de más rápido a más lento O(1), O(log n), O(n), O(n log n) y O(n²). | 8 | — |
| 12 | `algoritmos-big-o-a-ojo` Calcular Big O a ojo | Al terminar vas a poder estimar la complejidad de una función corta mirando sus bucles y detectar operaciones ocultas que cuestan O(n). | 7 | — |
| 13 | `algoritmos-recursion` Recursión: una función que se llama a sí misma | Al terminar vas a poder escribir una función recursiva con su caso base y explicar qué pasa en la pila de llamadas cuando falta. | 8 | — |
| 14 | `algoritmos-busqueda-lineal-y-binaria` Búsqueda lineal y binaria | Al terminar vas a poder elegir entre búsqueda lineal y binaria y escribir una búsqueda binaria sin errores de límites. | 8 | — |
| 15 | `algoritmos-ordenamiento` Ordenar: cómo funciona y cómo usarlo bien | Al terminar vas a poder explicar las ideas de inserción, merge sort y quicksort, y ordenar datos reales con `sorted` y una clave. | 8 | — |

### Estructuras de datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `estructuras-datos-listas-y-arrays` Listas y arrays: datos en fila | Al terminar vas a poder decir qué operaciones de una lista son rápidas y cuáles lentas, y elegir una lista cuando el orden y la posición importan. | 7 | — |
| 17 | `estructuras-datos-diccionarios-y-conjuntos` Diccionarios y conjuntos: encontrar al instante | Al terminar vas a poder usar un diccionario para buscar, contar y agrupar por clave, y un conjunto para saber si algo ya apareció. | 8 | — |
| 18 | `estructuras-datos-pilas-y-colas` Pilas y colas: en qué orden se atiende | Al terminar vas a poder elegir entre una pila (último en entrar, primero en salir) y una cola (primero en entrar, primero en salir) para un caso concreto. | 8 | — |
| 19 | `estructuras-datos-arboles` Árboles: datos con jerarquía | Al terminar vas a poder reconocer datos con forma de árbol y recorrer uno con una función recursiva. | 7 | — |
| 20 | `estructuras-datos-arboles-binarios-de-busqueda` Árboles binarios de búsqueda | Al terminar vas a poder buscar un valor en un árbol binario de búsqueda y explicar por qué se vuelve lento si se desequilibra. | 7 | — |
| 21 | `estructuras-datos-grafos` Grafos: redes de relaciones | Al terminar vas a poder representar un grafo con una lista de adyacencia y decir si es dirigido, ponderado o tiene ciclos. | 7 | — |
| 22 | `estructuras-datos-heaps-y-colas-de-prioridad` Heaps: lo más urgente primero | Al terminar vas a poder usar una cola de prioridad con `heapq` para atender siempre el elemento más urgente y obtener los k mayores de una lista. | 7 | — |

### Algoritmos para problemas reales
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 23 | `algoritmos-recorridos-bfs-y-dfs` Recorrer un grafo: BFS y DFS | Al terminar vas a poder elegir entre BFS y DFS, encontrar el camino con menos saltos y reconocer problemas reales que son grafos. | 9 | — |
| 24 | `algoritmos-memoizacion-y-programacion-dinamica` Recordar resultados: memoización y programación dinámica | Al terminar vas a poder detectar cálculos repetidos y evitarlos guardando resultados con un diccionario o `functools.cache`. | 8 | — |

### En un equipo real
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 25 | `programacion-codigo-legible` Código que otros pueden leer | Al terminar vas a poder mejorar un fragmento de código con mejores nombres, funciones cortas, sugerencias de tipo y comentarios que explican el porqué. | 7 | — |
| 26 | `programacion-pruebas-automaticas` Pruebas automáticas | Al terminar vas a poder escribir pruebas con `pytest` que cubran un caso normal, uno vacío y uno extremo, y explicar por qué se corren en cada cambio. | 8 | — |
| 27 | `algoritmos-rendimiento-medir-antes-de-optimizar` Rendimiento: medir antes de optimizar | Al terminar vas a poder medir cuánto tarda un fragmento de código, encontrar el cuello de botella con un perfilador y decidir si vale la pena optimizarlo. | 7 | — |
| 28 | `programacion-seguridad-no-confies-en-la-entrada` Seguridad: no confíes en la entrada | Al terminar vas a poder validar los datos que llegan de afuera, evitar la inyección con consultas parametrizadas y sacar los secretos del código. | 8 | — |
| 29 | `programacion-que-funcione-en-otra-computadora` Que funcione en otra computadora | Al terminar vas a poder preparar un proyecto para que otra persona o un servidor lo ejecute igual: entorno virtual, dependencias fijadas, configuración por variables de entorno y Git. | 8 | — |
| 30 | `programacion-errores-comunes` Los errores más comunes (y cómo evitarlos) | Al terminar vas a poder reconocer y evitar cinco errores clásicos: el «uno de más», la lista compartida sin querer, el dinero con decimales flotantes, modificar mientras recorres y olvidar `None`. | 8 | — |

## Ruta rápida
Si ya programas en algún lenguaje y manejas variables, bucles, funciones y excepciones, empieza en `algoritmos-big-o-como-crece-el-trabajo`: desde ahí la ruta se dedica a eficiencia, estructuras de datos y algoritmos, y termina con las prácticas de un equipo profesional.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `que-es-programar-y-como-piensa-un-programador` | `programacion-como-piensa-un-programador` (y `programacion-que-es-programar`) |
| `variables-tipos-y-control-de-flujo` | `programacion-variables-y-tipos` (y `programacion-condicionales`, `programacion-bucles`) |
| `funciones-y-descomposicion-de-problemas` | `programacion-funciones` (y `programacion-funciones-puras-y-efectos`, `programacion-descomponer-problemas`) |
| `estructuras-de-datos-esenciales-arrays-hash-maps-pilas-colas` | `estructuras-datos-listas-y-arrays` (y `estructuras-datos-diccionarios-y-conjuntos`, `estructuras-datos-pilas-y-colas`) |
| `arboles-y-grafos-en-la-practica` | `estructuras-datos-arboles` (y `estructuras-datos-arboles-binarios-de-busqueda`, `estructuras-datos-grafos`, `algoritmos-recorridos-bfs-y-dfs`) |
| `complejidad-big-o-busqueda-y-ordenamiento` | `algoritmos-big-o-como-crece-el-trabajo` (y `algoritmos-big-o-a-ojo`, `algoritmos-busqueda-lineal-y-binaria`, `algoritmos-ordenamiento`) |

## Fuera de alcance
- Programación orientada a objetos (clases, herencia) y patrones de diseño: se ven en la ruta de cada lenguaje y en Arquitectura de software.
- Algoritmos avanzados de grafos (Dijkstra paso a paso, árboles de expansión mínima) y estructuras como tries o árboles B: se mencionan, pero no se implementan; son material de entrevistas técnicas más que del día a día.
- Concurrencia, hilos y programación asíncrona: dependen mucho del lenguaje; se ven en las rutas de Python, JavaScript, Go, etc.
- Git en profundidad (ramas, revisiones, conflictos): ruta Git y colaboración. Pruebas en profundidad: ruta de Testing. Seguridad en profundidad: ruta de Seguridad.
- Sintaxis de un lenguaje concreto más allá de lo necesario: esta ruta enseña ideas que sirven en cualquier lenguaje; para dominar uno, sigue su ruta.
