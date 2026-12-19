# Kotlin desde cero

**Para quién:** personas que nunca usaron Kotlin (o que recién empiezan a programar) y quieren escribir apps Android, servicios backend con Ktor o Spring, o sumarse a un equipo que ya tiene código Kotlin o Java.  
**Al terminar vas a poder:** escribir programas en Kotlin 2 con tipos seguros frente a `null`, funciones, lambdas y extensiones; modelar un dominio con clases, data classes y jerarquías `sealed`; procesar datos con colecciones y secuencias; organizar un proyecto con Gradle y convivir con código Java; escribir código concurrente con coroutines y Flow sin tareas huérfanas; testear con kotlin.test, MockK y `runTest`, proteger un servicio y llevarlo a producción en un contenedor.  
**Antes conviene:** Fundamentos de programación (recomendado, no obligatorio: la ruta explica cada concepto desde cero).  
**Duración estimada:** 3 horas y 19 minutos (199 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `kotlin-que-es-y-tu-primer-programa` Qué es Kotlin y tu primer programa | Al terminar vas a poder explicar dónde se ejecuta Kotlin, qué herramientas usa un equipo y correr tu primer `fun main`. | 7 | — |
| 2 | `kotlin-val-var-y-tipos` val, var y tipos básicos | Al terminar vas a poder declarar valores con `val` y `var`, elegir el tipo numérico adecuado y armar textos con plantillas. | 8 | — |
| 3 | `kotlin-if-when-y-bucles` Decisiones y bucles: if, when y rangos | Al terminar vas a poder tomar decisiones con `if` y `when` usados como expresiones y repetir trabajo con `for`, rangos y `while`. | 8 | — |
| 4 | `kotlin-funciones` Funciones: parámetros por defecto y con nombre | Al terminar vas a poder escribir funciones con valores por defecto, argumentos con nombre y cuerpo de una sola expresión. | 7 | — |
| 5 | `kotlin-null-safety` Null safety: cuando un valor puede faltar | Al terminar vas a poder manejar valores que pueden faltar con `?`, `?.`, `?:` y smart casts, y leer entrada sin que el programa se caiga. | 9 | `kotlin-lecturas-validas` |

### Modelar con clases
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `kotlin-clases-y-propiedades` Clases y propiedades | Al terminar vas a poder escribir una clase con constructor primario, validación en `init`, propiedades protegidas, interfaces y `companion object`. | 8 | — |
| 7 | `kotlin-data-classes` Data classes: valores con igualdad | Al terminar vas a poder modelar datos con `data class`, crear versiones modificadas con `copy` y explicar la diferencia entre `==` y `===`. | 7 | — |
| 8 | `kotlin-sealed-enum-y-object` Alternativas cerradas: sealed, enum y object | Al terminar vas a poder elegir entre `sealed`, `enum` y `object` para modelar casos fijos y procesarlos con un `when` exhaustivo. | 9 | — |

### Trabajar con datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `kotlin-lambdas-y-funciones-de-orden-superior` Lambdas: pasar comportamiento como dato | Al terminar vas a poder escribir lambdas, usar `it`, la lambda final fuera de paréntesis y referencias a funciones. | 8 | — |
| 10 | `kotlin-colecciones-list-set-map` Colecciones: List, Set y Map | Al terminar vas a poder elegir entre `List`, `Set` y `Map`, distinguir solo lectura de mutable y exponer colecciones de forma segura. | 8 | — |
| 11 | `kotlin-operaciones-de-colecciones` Transformar colecciones: map, filter y groupBy | Al terminar vas a poder filtrar, transformar, agrupar, contar y ordenar datos con las operaciones de la biblioteca estándar. | 9 | `kotlin-totales-por-cliente`, `kotlin-frecuencia-de-palabras` |
| 12 | `kotlin-funciones-de-extension` Funciones de extensión | Al terminar vas a poder agregar funciones a tipos existentes y explicar por qué se resuelven según el tipo declarado. | 7 | — |
| 13 | `kotlin-scope-functions` Scope functions: let, apply, also, run y with | Al terminar vas a poder elegir la scope function adecuada según cómo te refieres al objeto y qué devuelve. | 7 | — |

### Proyectos reales
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 14 | `kotlin-errores-y-excepciones` Errores: excepciones, require y resultados | Al terminar vas a poder fallar rápido con `require` y `check`, cerrar recursos con `use` y modelar errores esperados como valores. | 9 | `kotlin-calculadora-rpn-sealed` |
| 15 | `kotlin-genericos-y-varianza` Genéricos y varianza: in, out y reified | Al terminar vas a poder escribir funciones y clases genéricas, leer firmas con `in` y `out` y usar `reified` para conocer el tipo. | 9 | — |
| 16 | `kotlin-gradle-y-dependencias` Gradle: construir el proyecto y sumar librerías | Al terminar vas a poder leer un `build.gradle.kts`, agregar dependencias con un version catalog y fijar la versión de la JDK. | 8 | — |
| 17 | `kotlin-interop-con-java` Kotlin y Java en el mismo proyecto | Al terminar vas a poder usar librerías Java desde Kotlin sin perder la seguridad frente a `null` y exponer código Kotlin cómodo para Java. | 8 | — |

### Concurrencia con coroutines
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `kotlin-coroutines-suspend-launch-async` Coroutines: esperar sin bloquear | Al terminar vas a poder escribir funciones `suspend` y ejecutar trabajo en paralelo con `launch`, `async` y `await`. | 9 | — |
| 19 | `kotlin-concurrencia-estructurada-y-cancelacion` Concurrencia estructurada, dispatchers y cancelación | Al terminar vas a poder ligar coroutines a un scope, elegir dispatcher, poner límites de tiempo y cancelar sin tragarte la `CancellationException`. | 9 | — |
| 20 | `kotlin-flow-y-stateflow` Flow y StateFlow: datos que llegan con el tiempo | Al terminar vas a poder crear y transformar un `Flow`, y exponer estado de pantalla con `StateFlow`. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `kotlin-testing-con-kotlin-test-y-mockk` Tests con kotlin.test, MockK y runTest | Al terminar vas a poder escribir tests legibles, reemplazar dependencias con fakes o MockK y probar coroutines con tiempo virtual. | 9 | — |
| 22 | `kotlin-seguridad` Seguridad en Kotlin: Ktor y Android | Al terminar vas a poder validar entradas con tipos seguros, evitar inyecciones, manejar secretos y reconocer los riesgos propios de Android. | 9 | — |
| 23 | `kotlin-rendimiento-y-secuencias` Rendimiento: secuencias, boxing y medir | Al terminar vas a poder decidir cuándo usar `Sequence`, evitar el boxing en código intensivo y medir con JMH antes de optimizar. | 9 | `kotlin-ruta-mas-corta-dijkstra` |
| 24 | `kotlin-despliegue-y-errores-comunes` Del código a producción | Al terminar vas a poder empaquetar un servicio Ktor en un contenedor, configurarlo para producción y reconocer los errores más comunes de un equipo Kotlin. | 9 | — |

## Ruta rápida
Si ya programaste en Java, C# o TypeScript, empieza en `kotlin-null-safety`: la sintaxis básica se entiende sola y la diferencia más importante de Kotlin (los tipos anulables) aparece ahí; desde allí la ruta sigue con data classes, `sealed`, colecciones funcionales y coroutines.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `kotlin-introduccion-y-herramientas` | Lecciones 1, 2 y 3 (herramientas, `val`/`var`, expresiones, entrada estándar en la 5) → redirige a `kotlin-que-es-y-tu-primer-programa` |
| `kotlin-tipos-y-null-safety` | Lección 5; `Any`/`Unit`/`Nothing` en las 4 y 14; `lateinit` y `lazy` en la 6; tipos de plataforma en la 17 → redirige a `kotlin-null-safety` |
| `kotlin-funciones-lambdas-y-extensiones` | Lecciones 4, 9 y 12; `inline`, `reified` y retornos no locales en las 9, 15 y 23 → redirige a `kotlin-lambdas-y-funciones-de-orden-superior` |
| `kotlin-clases-data-sealed-y-object` | Lecciones 6, 7 y 8; las `value class`, en la 22 (seguridad) y la 23 (rendimiento) → redirige a `kotlin-clases-y-propiedades` |
| `kotlin-colecciones-y-secuencias` | Lecciones 10 y 11; secuencias y arrays primitivos en la 23 → redirige a `kotlin-colecciones-list-set-map` |
| `kotlin-scope-functions-y-excepciones` | Lecciones 13 y 14 → redirige a `kotlin-scope-functions` |
| `kotlin-interop-java-y-gradle-kotlin-dsl` | Lecciones 16 y 17 → redirige a `kotlin-interop-con-java` |
| `kotlin-genericos-y-varianza` | Se mantiene el slug (mismo tema, reescrita) |
| `kotlin-coroutines-y-flow` | Lecciones 18, 19 y 20 → redirige a `kotlin-coroutines-suspend-launch-async` |
| `kotlin-rendimiento-e-internals` | `kotlin-rendimiento-y-secuencias` |
| `kotlin-testing-con-kotlin-test-y-mockk` | Se mantiene el slug (mismo tema, reescrita); `testApplication` de Ktor también aparece en la 24 |
| `kotlin-seguridad-y-produccion-ktor-android` | Lección 22; observabilidad, health checks y apagado ordenado en la 24 → redirige a `kotlin-seguridad` |

## Fuera de alcance
- Desarrollo Android completo (Activities, Jetpack Compose, ViewModel en detalle): la ruta usa Android como ejemplo donde ayuda, pero no enseña a construir una app de pantalla en pantalla.
- Kotlin Multiplatform y Compose Multiplatform: se nombran en la lección 1; compartir código entre plataformas merece su propia ruta.
- Spring Boot: tiene su propia ruta en Forja (Spring con Kotlin funciona igual; solo se nombra).
- Ktor en profundidad (routing avanzado, WebSockets, cliente HTTP): se usa lo necesario para testing, seguridad y despliegue.
- Metaprogramación: plugins del compilador, KSP propios, reflexión y DSL con receptores avanzados (`@DslMarker`).
- Canales (`Channel`), `select` y actores de coroutines: Flow cubre la mayoría de los casos de un equipo de producto.
