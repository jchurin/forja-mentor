# Java desde cero

**Para quién:** personas que nunca usaron Java (o que recién empiezan a programar) y quieren escribir el backend de una app, trabajar en un equipo que mantiene servicios Java o prepararse para frameworks como Spring.  
**Al terminar vas a poder:** escribir programas en Java moderno (21/25) con clases, interfaces, records, tipos sellados y pattern matching; procesar datos con colecciones, lambdas y streams; organizar un proyecto con Maven o Gradle y manejar errores, archivos y recursos sin fugas; escribir código concurrente correcto con hilos virtuales; testear con JUnit y Mockito, medir rendimiento, evitar los riesgos de seguridad propios del ecosistema y llevar un servicio a producción en un contenedor.  
**Antes conviene:** Fundamentos de programación (recomendado, no obligatorio: la ruta explica cada concepto desde cero).  
**Duración estimada:** 3 horas y 14 minutos (194 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `java-que-es-y-tu-primer-programa` Qué es Java y tu primer programa | Al terminar vas a poder explicar qué hacen el JDK, `javac` y la JVM, y ejecutar tu primer programa. | 7 | — |
| 2 | `java-variables-y-tipos` Variables y tipos: primitivos y referencias | Al terminar vas a poder declarar variables con el tipo adecuado, usar `var` y evitar las trampas de la división entera, el desbordamiento y el dinero en `double`. | 8 | — |
| 3 | `java-strings-y-texto` Texto en Java: String, comparación y text blocks | Al terminar vas a poder comparar textos sin errores, armar mensajes con `formatted` y escribir textos largos con text blocks. | 7 | — |
| 4 | `java-decisiones-y-bucles` Decisiones y bucles: if, switch y for | Al terminar vas a poder tomar decisiones con `if` y `switch` moderno, usar enums y repetir trabajo con `for` y `while`. | 8 | — |
| 5 | `java-metodos` Métodos: dividir el programa en piezas | Al terminar vas a poder escribir métodos con parámetros y valor de retorno, y predecir qué pasa con los argumentos que les pasas. | 7 | — |

### Pensar en objetos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `java-clases-y-objetos` Clases y objetos: datos que se cuidan solos | Al terminar vas a poder escribir una clase con campos privados, un constructor que valida y métodos con significado de negocio. | 8 | — |
| 7 | `java-interfaces-herencia-y-composicion` Interfaces, herencia y composición | Al terminar vas a poder definir una interfaz, implementarla de varias formas y decidir entre herencia y composición. | 9 | — |
| 8 | `java-records-e-igualdad` Records e igualdad: equals y hashCode | Al terminar vas a poder modelar datos con `record`, validar en su constructor compacto y explicar cuándo dos objetos son «iguales». | 8 | — |
| 9 | `java-sealed-y-pattern-matching` Tipos sellados y pattern matching | Al terminar vas a poder modelar variantes cerradas con `sealed` y procesarlas con un `switch` exhaustivo. | 8 | `java-figuras-sealed-records` |

### Trabajar con datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 10 | `java-colecciones-list-set-map` Colecciones: List, Set y Map | Al terminar vas a poder elegir entre `List`, `Set` y `Map`, crear colecciones inmutables y contar con `merge`. | 8 | — |
| 11 | `java-lambdas-y-referencias-a-metodos` Lambdas: pasar comportamiento como dato | Al terminar vas a poder escribir lambdas y referencias a métodos y reconocer las interfaces funcionales más usadas. | 7 | — |
| 12 | `java-ordenar-colas-y-mapas-ordenados` Ordenar, colas y mapas con orden | Al terminar vas a poder ordenar con `Comparator`, usar `ArrayDeque` y `PriorityQueue`, y elegir entre `HashMap`, `LinkedHashMap` y `TreeMap`. | 8 | `java-frecuencia-de-palabras`, `java-cache-lru` |
| 13 | `java-streams` Streams: transformar colecciones paso a paso | Al terminar vas a poder filtrar, transformar y agrupar datos con streams, usar `Optional` y saber cuándo un `for` es mejor. | 9 | `java-streams-resumen-de-ventas` |
| 14 | `java-genericos` Genéricos: código que sirve para cualquier tipo | Al terminar vas a poder leer y escribir clases y métodos genéricos, con cotas y comodines (`extends` y `super`). | 8 | — |

### Proyectos reales
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `java-excepciones` Excepciones: cuando algo sale mal | Al terminar vas a poder distinguir excepciones verificadas y no verificadas, crear las tuyas y envolver errores sin perder la causa. | 8 | — |
| 16 | `java-archivos-y-try-with-resources` Archivos y try-with-resources | Al terminar vas a poder leer y escribir archivos con `Path` y `Files`, cerrar recursos con try-with-resources y procesar archivos grandes línea por línea. | 7 | — |
| 17 | `java-maven-gradle-y-dependencias` Maven, Gradle y dependencias | Al terminar vas a poder leer la estructura de un proyecto Java, agregar dependencias con el scope correcto y diagnosticar conflictos de versiones. | 9 | `java-orden-de-build-de-modulos` |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `java-concurrencia-y-estado-compartido` Concurrencia: varios hilos, un mismo dato | Al terminar vas a poder detectar una condición de carrera y corregirla con clases atómicas, `ConcurrentHashMap` o un `ExecutorService`. | 9 | — |
| 19 | `java-hilos-virtuales-y-completablefuture` Hilos virtuales y tareas en paralelo | Al terminar vas a poder atender miles de tareas de espera con hilos virtuales y combinar llamadas en paralelo con `CompletableFuture`. | 9 | — |
| 20 | `java-memoria-y-garbage-collection` Memoria de la JVM y garbage collection | Al terminar vas a poder explicar qué hace el recolector de basura, reconocer una fuga de memoria y configurar la memoria en un contenedor. | 8 | — |
| 21 | `java-testing-junit-y-mockito` Tests con JUnit y Mockito | Al terminar vas a poder escribir tests con JUnit, AssertJ y Mockito, incluidos tests parametrizados y dobles de prueba. | 9 | — |
| 22 | `java-rendimiento-medir-y-optimizar` Rendimiento: medir antes de optimizar | Al terminar vas a poder explicar el warm-up del JIT, medir con JMH y JFR y aplicar las optimizaciones que más rinden. | 8 | — |
| 23 | `java-seguridad` Seguridad en Java | Al terminar vas a poder corregir inyección SQL, guardar contraseñas y generar tokens de forma segura y evitar la deserialización peligrosa. | 8 | — |
| 24 | `java-despliegue-y-errores-comunes` Del código a producción | Al terminar vas a poder empaquetar un servicio Java en un contenedor, configurar la JVM para producción y reconocer los errores de despliegue más comunes. | 9 | — |

## Ruta rápida
Si ya programaste en Java o en otro lenguaje con clases (C#, Kotlin, TypeScript), empieza en `java-records-e-igualdad`: desde ahí aparece el Java moderno (records, tipos sellados, pattern matching, streams) que cambia la forma de escribir código respecto del Java clásico.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `java-jvm-jdk-y-jit` | Lección 1 (JDK, `javac`, JVM); el JIT y el warm-up, en la 22; `--release` y el classpath, en la 24 → redirige a `java-que-es-y-tu-primer-programa` |
| `java-tipos-variables-y-control-de-flujo` | Lecciones 2, 3 y 4 → redirige a `java-variables-y-tipos` |
| `java-clases-objetos-y-poo` | Lecciones 6, 7 y 8 → redirige a `java-clases-y-objetos` |
| `java-maven-gradle-y-estructura-de-proyecto` | `java-maven-gradle-y-dependencias` |
| `java-interfaces-records-y-sealed` | Lecciones 7, 8 y 9 → redirige a `java-sealed-y-pattern-matching` |
| `java-genericos-y-colecciones` | Lecciones 10, 12 y 14 → redirige a `java-colecciones-list-set-map` |
| `java-streams-y-lambdas` | Lecciones 11 y 13 → redirige a `java-streams` |
| `java-excepciones-e-io` | Lecciones 15 y 16 → redirige a `java-excepciones` |
| `java-concurrencia-e-hilos-virtuales` | Lecciones 18 y 19 → redirige a `java-concurrencia-y-estado-compartido` |
| `java-memoria-y-garbage-collection` | Se mantiene el slug (mismo tema, reescrita) |
| `java-testing-junit-5-y-mockito` | `java-testing-junit-y-mockito` (JUnit 6 mantiene la API Jupiter) |
| `java-rendimiento-y-seguridad` | Lecciones 22 y 23 → redirige a `java-rendimiento-medir-y-optimizar` |

## Fuera de alcance
- Frameworks: Spring y Spring Boot tienen su propia ruta en Forja; acá solo se nombran donde ayudan (por ejemplo, Spring Security Crypto para contraseñas).
- El sistema de módulos de Java (JPMS, `module-info.java`): se usa poco en aplicaciones; la ruta se queda con paquetes y módulos de Maven/Gradle.
- Reflexión, anotaciones propias y procesadores de anotaciones: se mencionan como causa de errores en GraalVM Native Image, sin lección propia.
- Programación reactiva (Reactor, RxJava): los hilos virtuales cubren la mayoría de los casos de E/S en código nuevo.
- Ajuste fino de recolectores (flags de G1 y ZGC más allá de lo básico) y JNI/Panama: temas de especialistas.
- Interfaces gráficas de escritorio (Swing, JavaFX) y Android: Kotlin y su ruta cubren mobile.
