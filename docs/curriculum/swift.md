# Swift desde cero

**Para quién:** personas que nunca usaron Swift (aunque sepan algo de programación en otro lenguaje) y quieren escribir apps para iPhone, iPad y Mac, o herramientas y servicios en Swift, como lo hacen los equipos que trabajan con el lenguaje.  
**Al terminar vas a poder:** crear un proyecto con Swift Package Manager y leer código Swift con soltura; modelar datos con optionals, colecciones, structs, clases, enums, protocolos y genéricos; manejar errores con `throws` y evitar fugas de memoria con ARC; escribir código concurrente seguro con `async/await`, actors y `Sendable` en el modo Swift 6; construir pantallas con SwiftUI y `@Observable`, y llevar una app a producción con tests, controles de seguridad, medición de rendimiento y publicación por TestFlight.  
**Antes conviene:** Fundamentos de programación (recomendado: la ruta explica cada concepto de Swift desde cero, pero no qué es una variable o un bucle por primera vez).  
**Duración estimada:** 3 horas y 18 minutos (198 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `swift-que-es-y-tu-primer-programa` Qué es Swift y tu primer programa | Al terminar vas a poder explicar dónde se usa Swift, crear un proyecto con `swift package init` y ejecutarlo con `swift run`. | 7 | — |
| 2 | `swift-constantes-variables-y-tipos` Constantes, variables y tipos | Al terminar vas a poder elegir entre `let` y `var`, leer el tipo que Swift infiere y convertir números de forma explícita. | 7 | — |
| 3 | `swift-decisiones-bucles-y-rangos` Decisiones, bucles y rangos | Al terminar vas a poder controlar el flujo con `if`, un `switch` exhaustivo y bucles `for-in` sobre rangos. | 7 | — |
| 4 | `swift-funciones-y-etiquetas` Funciones y etiquetas de argumento | Al terminar vas a poder escribir funciones con etiquetas legibles, valores por defecto y parámetros `inout`. | 7 | — |

### Valores que pueden faltar
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `swift-opcionales-if-let` Optionals: la caja que puede estar vacía | Al terminar vas a poder reconocer un optional, abrirlo con `if let` y darle un valor por defecto con `??`. | 8 | `swift-tokens-validos` |
| 6 | `swift-guard-y-encadenamiento-opcional` guard, encadenamiento y el peligro de `!` | Al terminar vas a poder validar datos al principio de una función con `guard`, encadenar accesos con `?.` y evitar cierres por `!`. | 8 | — |

### Colecciones y texto
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 7 | `swift-arrays-y-sets` Arrays y sets | Al terminar vas a poder guardar listas con `Array`, evitar el cierre por índice fuera de rango y usar `Set` para buscar rápido sin repetidos. | 7 | — |
| 8 | `swift-diccionarios` Diccionarios: buscar por clave | Al terminar vas a poder contar y buscar datos con un diccionario, manejar claves ausentes y recorrerlo en orden. | 7 | — |
| 9 | `swift-closures-map-filter-y-reduce` Closures: map, filter y reduce | Al terminar vas a poder pasar código como valor y transformar colecciones con `map`, `filter`, `reduce`, `sorted` y `compactMap`. | 9 | `swift-orden-de-tareas-topologico` |
| 10 | `swift-strings-y-caracteres` Strings y caracteres | Al terminar vas a poder recorrer, comparar y transformar texto con acentos y emojis sin romperlo. | 8 | `swift-palindromos-unicode`, `swift-agrupar-anagramas` |

### Tus propios tipos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `swift-structs-tipos-de-valor` Structs: tipos de valor | Al terminar vas a poder modelar datos con un `struct`, agregarle métodos `mutating` y predecir qué pasa al copiarlo. | 8 | — |
| 12 | `swift-clases-y-referencias` Clases: tipos de referencia | Al terminar vas a poder explicar en qué se diferencia una clase de un struct y decidir cuál usar en cada caso. | 8 | — |
| 13 | `swift-enums-con-valores-asociados` Enums con valores asociados | Al terminar vas a poder modelar estados que se excluyen con un `enum` y manejarlos todos con un `switch` exhaustivo. | 8 | `swift-inventario-con-enums` |
| 14 | `swift-protocolos-contratos-y-extensiones` Protocolos y extensiones | Al terminar vas a poder definir un protocolo, hacer que varios tipos lo cumplan y agregar comportamiento con extensiones. | 9 | — |
| 15 | `swift-genericos-some-y-any` Genéricos, some y any | Al terminar vas a poder escribir una función genérica con restricciones y elegir entre `some` y `any`. | 9 | — |

### Cuando algo falla
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `swift-errores-throws-y-do-catch` Errores: throws, try y do-catch | Al terminar vas a poder lanzar errores con datos, capturarlos con `do-catch`, limpiar con `defer` y elegir entre optional, `throws` y `Result`. | 9 | — |
| 17 | `swift-arc-y-ciclos-de-referencias` ARC y ciclos de referencias | Al terminar vas a poder explicar cómo Swift libera memoria, detectar un ciclo de referencias y romperlo con `weak` o `[weak self]`. | 9 | — |

### Concurrencia
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `swift-async-await-y-tareas` async/await y tareas | Al terminar vas a poder llamar a una función asíncrona sin congelar la app, lanzar trabajo en paralelo con `async let` y cancelar una tarea. | 9 | — |
| 19 | `swift-actors-y-sendable` Actors, MainActor y Sendable | Al terminar vas a poder proteger estado compartido con un `actor`, decidir qué código va en el `MainActor` y entender los errores de concurrencia del modo Swift 6. | 9 | — |

### Apps con SwiftUI
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `swift-swiftui-vistas-y-estado` SwiftUI: vistas y estado | Al terminar vas a poder armar una pantalla con vistas y modificadores y hacerla reaccionar con `@State` y `@Binding`. | 9 | — |
| 21 | `swift-swiftui-modelos-y-listas` SwiftUI: modelos, listas y carga de datos | Al terminar vas a poder compartir un modelo `@Observable` entre pantallas, mostrar una lista y cargar datos con `.task`. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 22 | `swift-paquetes-y-testing` Paquetes y tests con Swift Testing | Al terminar vas a poder organizar código en un paquete con `Package.swift` y escribir tests con `@Test`, `#expect` y dobles de prueba. | 9 | — |
| 23 | `swift-seguridad-en-apps` Seguridad en apps Swift | Al terminar vas a poder guardar secretos en el Keychain, validar datos externos y registrar sin filtrar datos personales. | 9 | — |
| 24 | `swift-rendimiento-y-publicacion` Rendimiento, publicación y errores comunes | Al terminar vas a poder medir con Instruments, publicar una versión por TestFlight, leer un informe de fallos y evitar los errores más comunes. | 9 | — |

## Ruta rápida
Si ya programas en otro lenguaje, empieza en `swift-opcionales-if-let`: las lecciones 1–4 cubren sintaxis que vas a reconocer, y desde los optionals aparece lo propio de Swift (ausencia explícita, tipos de valor, enums con datos, protocolos, ARC y la concurrencia comprobada por el compilador). Si ves etiquetas de argumento como `saludar(a:)` y te confunden, vuelve a la lección 4.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `swift-introduccion-y-herramientas` | Lecciones 1, 2, 3 y 4 → redirige a `swift-que-es-y-tu-primer-programa` |
| `swift-opcionales` | Lecciones 5 y 6 → redirige a `swift-opcionales-if-let` |
| `swift-structs-clases-y-enums` | Lecciones 11, 12 y 13 → redirige a `swift-structs-tipos-de-valor` |
| `swift-protocolos-y-extensiones` | Lección 14 (`some`/`any`, en la 15) → redirige a `swift-protocolos-contratos-y-extensiones` |
| `swift-closures-y-colecciones` | Lecciones 7, 8, 9 y 10 (captura y `@escaping`, en la 17) → redirige a `swift-closures-map-filter-y-reduce` |
| `swift-manejo-de-errores` | Lección 16 → redirige a `swift-errores-throws-y-do-catch` |
| `swift-swiftui-fundamentos` | Lecciones 20 y 21 → redirige a `swift-swiftui-vistas-y-estado` |
| `swift-genericos-y-tipos-asociados` | Lección 15 (rendimiento de genéricos, en la 24) → redirige a `swift-genericos-some-y-any` |
| `swift-arc-y-gestion-de-memoria` | Lección 17 → redirige a `swift-arc-y-ciclos-de-referencias` |
| `swift-concurrencia-async-await-y-actors` | Lecciones 18 y 19 → redirige a `swift-async-await-y-tareas` |
| `swift-testing-y-swift-package-manager` | Lecciones 22 y 24 (tests en CI) → redirige a `swift-paquetes-y-testing` |
| `swift-seguridad-y-produccion` | Lecciones 23 y 24 (logs, fallos y diagnóstico) → redirige a `swift-seguridad-en-apps` |

## Fuera de alcance
- UIKit, AppKit e interoperabilidad con Objective-C y C++: se nombran como contexto; las apps nuevas se construyen con SwiftUI.
- Navegación compleja en SwiftUI (`NavigationStack` con rutas tipadas), animaciones, persistencia con SwiftData o Core Data y widgets: la ruta se queda en vistas, estado, listas y carga de datos.
- Detalles finos de la concurrencia: `TaskGroup` se nombra en la lección 18; `@concurrent`, `nonisolated(unsafe)`, `Mutex` del módulo `Synchronization`, `AsyncSequence` propias y ejecutores personalizados quedan fuera.
- Macros propias, property wrappers propios, result builders y `@inlinable`: se usan (por ejemplo `@Observable`, `@Test`), pero no se enseña a escribirlos.
- Combine: el código nuevo usa `async/await` y Observation.
- Swift en servidores (Vapor, Hummingbird) y en otras plataformas: se mencionan; la ruta se centra en el lenguaje y en apps de Apple.
- Firma de código, perfiles de aprovisionamiento y revisión de la App Store en detalle: la lección 24 da el flujo general de TestFlight.
