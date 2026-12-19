# Dart desde cero

**Para quién:** personas que nunca usaron Dart (aunque sepan algo de programación en otro lenguaje) y quieren escribir código Dart moderno: la base de las apps de Flutter, herramientas de línea de comandos y servicios de backend.  
**Al terminar vas a poder:** crear, ejecutar y organizar un proyecto Dart con `dart create`, `pub` y lints; escribir código con null safety, funciones con parámetros con nombre y colecciones declarativas; modelar datos con clases, mixins, genéricos, records, patrones y sealed classes; manejar errores y trabajo asíncrono con `Future`, `Stream` e isolates; y llevar el código a producción con tests, perfiles de rendimiento, compilación AOT y prácticas de seguridad.  
**Antes conviene:** Fundamentos de programación (recomendado: la ruta explica cada concepto de Dart desde cero, pero no qué es una variable o un bucle por primera vez).  
**Duración estimada:** 3 horas y 19 minutos (199 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `dart-que-es-y-tu-primer-programa` Qué es Dart y tu primer programa | Al terminar vas a poder explicar dónde se usa Dart, crear un proyecto con `dart create` y ejecutarlo con `dart run`. | 7 | — |
| 2 | `dart-variables-y-tipos` Variables y tipos: var, final y const | Al terminar vas a poder declarar variables con `var`, `final` y `const`, elegir entre `int`, `double`, `String` y `bool` e interpolar valores en un texto. | 8 | — |
| 3 | `dart-null-safety` Null safety: cuando un valor puede faltar | Al terminar vas a poder decidir cuándo un tipo lleva `?` y manejar valores ausentes con `??`, `?.` y la promoción de tipos, sin recurrir a `!`. | 9 | — |
| 4 | `dart-decisiones-bucles-y-texto` Decisiones, bucles y texto | Al terminar vas a poder leer la entrada línea por línea, limpiar y validar texto, y controlar el flujo con `if`, `for`, `while`, `break` y `continue`. | 8 | `dart-suma-de-enteros-validos` |

### Funciones y colecciones
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `dart-funciones-y-parametros` Funciones y parámetros con nombre | Al terminar vas a poder escribir funciones con parámetros posicionales, con nombre, `required` y valores por defecto, y elegir cuál conviene. | 8 | — |
| 6 | `dart-funciones-como-valores-y-closures` Funciones como valores y closures | Al terminar vas a poder pasar funciones como argumentos, nombrar su tipo con `typedef` y predecir qué recuerda una closure. | 8 | — |
| 7 | `dart-list-set-y-map` List, Set y Map | Al terminar vas a poder elegir entre `List`, `Set` y `Map` para un problema, tiparlas bien y leer un `Map` sin romper la null safety. | 8 | `dart-estadisticas-basicas` |
| 8 | `dart-transformar-colecciones` Construir y transformar colecciones | Al terminar vas a poder construir colecciones con collection `if`/`for` y spread, y transformarlas con `map`, `where`, `fold` y `sort` sin caer en la trampa de la evaluación perezosa. | 9 | — |

### Tus propios tipos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `dart-clases-y-constructores` Clases y constructores | Al terminar vas a poder crear una clase con campos `final`, constructores con `this.` y con nombre, getters y miembros privados. | 8 | — |
| 10 | `dart-igualdad-const-y-factory` Igualdad, const y factory | Al terminar vas a poder hacer que dos objetos con los mismos datos sean iguales, crear instancias `const` y validar en un constructor `factory`. | 8 | — |
| 11 | `dart-herencia-interfaces-y-mixins` Herencia, interfaces y mixins | Al terminar vas a poder decidir entre `extends`, `implements` y `with`, y usar los modificadores de clase de Dart 3 para controlar quién extiende tus tipos. | 9 | — |
| 12 | `dart-extensiones-y-extension-types` Extensiones y extension types | Al terminar vas a poder agregar métodos a tipos que no son tuyos y crear tipos distintos para valores con la misma forma, sin costo en ejecución. | 8 | — |
| 13 | `dart-genericos` Genéricos | Al terminar vas a poder escribir una clase o función genérica con restricciones y explicar qué significa que los genéricos de Dart sean reificados. | 8 | — |

### Dart 3 moderno
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 14 | `dart-records` Records: varios valores sin crear una clase | Al terminar vas a poder devolver varios valores con un record, desestructurarlo y decidir cuándo conviene una clase. | 7 | — |
| 15 | `dart-patrones-y-switch` Patrones y switch expressions | Al terminar vas a poder escribir switch expressions exhaustivas con patrones y validar JSON con `if-case` sin casts. | 9 | `dart-agrupar-personas-con-records` |
| 16 | `dart-enums-y-sealed-classes` Enums y sealed classes | Al terminar vas a poder modelar los estados de una pantalla o un resultado con `enum` o `sealed class` y dejar que el compilador detecte el caso olvidado. | 9 | `dart-figuras-con-sealed-classes` |

### Errores y asincronía
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `dart-excepciones` Excepciones: lanzar, capturar y limpiar | Al terminar vas a poder lanzar y capturar excepciones con `on`/`catch`/`finally`, distinguir `Exception` de `Error` y crear tus propias excepciones. | 8 | — |
| 18 | `dart-futures-y-async-await` Futures y async/await | Al terminar vas a poder escribir funciones asíncronas con `async`/`await`, manejar sus errores y esperar varias operaciones en paralelo. | 9 | — |
| 19 | `dart-streams` Streams: valores que llegan con el tiempo | Al terminar vas a poder consumir un `Stream` con `await for`, crear uno con `async*` y cancelar suscripciones para no dejar fugas. | 9 | `dart-media-movil-con-streams` |
| 20 | `dart-isolates` Isolates: trabajo pesado sin congelar la app | Al terminar vas a poder mover un cálculo pesado a otro isolate con `Isolate.run` y decidir cuándo vale la pena. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `dart-paquetes-pub-y-lints` Paquetes con pub y lints | Al terminar vas a poder agregar dependencias con `dart pub add`, entender `pubspec.yaml` y `pubspec.lock`, organizar `lib/src` y activar lints que fallen en la CI. | 8 | — |
| 22 | `dart-testing` Testing con package:test | Al terminar vas a poder escribir tests con `test`, `group` y `setUp`, probar código asíncrono y reemplazar dependencias con mocktail. | 9 | — |
| 23 | `dart-compilacion-y-rendimiento` Compilación y rendimiento | Al terminar vas a poder elegir el destino de compilación (JIT, AOT, JavaScript, Wasm), medir en el modo correcto y corregir los cuellos de botella más comunes. | 8 | — |
| 24 | `dart-seguridad-y-produccion` Seguridad y producción | Al terminar vas a poder evitar los errores de seguridad típicos de una app Dart, desplegar un binario de servidor y capturar los errores que ocurren en producción. | 9 | — |

## Ruta rápida
Si ya programas en otro lenguaje tipado (Java, Kotlin, C#, TypeScript), empieza en `dart-null-safety`: las lecciones 1 y 2 cubren sintaxis que vas a reconocer enseguida, y desde la null safety aparece lo propio de Dart (parámetros con nombre, collection `if`/`for`, mixins, records, patrones, sealed classes e isolates). Si en algún momento ves `dart create` o `pubspec.yaml` y no sabes qué son, vuelve a las lecciones 1 y 21.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `dart-tipos-y-null-safety` | Lecciones 1, 2 y 3 → redirige a `dart-null-safety` |
| `dart-funciones-y-closures` | Lecciones 5 y 6 → redirige a `dart-funciones-y-parametros` |
| `dart-colecciones` | Lecciones 7 y 8 → redirige a `dart-list-set-y-map` |
| `dart-clases-mixins-y-extensiones` | Lecciones 9, 10, 11 y 12 → redirige a `dart-clases-y-constructores` |
| `dart-records-y-patrones` | Lecciones 14 y 15 → redirige a `dart-patrones-y-switch` |
| `dart-sealed-classes` | Lección 16 (y el tipo `Result`, en la 17) → redirige a `dart-enums-y-sealed-classes` |
| `dart-async-future-y-stream` | Lecciones 18 y 19 → redirige a `dart-futures-y-async-await` |
| `dart-isolates-y-concurrencia` | Lección 20 → redirige a `dart-isolates` |
| `dart-genericos-extension-types-y-rendimiento` | Lecciones 12, 13 y 23 → redirige a `dart-genericos` |
| `dart-paquetes-pub-y-testing` | Lecciones 21 y 22 → redirige a `dart-testing` |
| `dart-flutter-y-produccion` | Lecciones 23 y 24 → redirige a `dart-seguridad-y-produccion` |

## Fuera de alcance
- **Flutter** (widgets, estado, navegación, builds de apps móviles): tiene su propia ruta en Forja. Aquí solo aparece cuando un concepto de Dart cambia algo en Flutter (`const`, `compute`, `dispose`, secretos en el binario).
- Isolates de larga vida con `SendPort`/`ReceivePort` y pools de isolates: la lección 20 los nombra como paso siguiente y se centra en `Isolate.run`.
- Generación de código con `build_runner` (`freezed`, `json_serializable`): se mencionan en la lección 10 como herramienta del día a día, sin enseñar su configuración.
- Interoperabilidad con JavaScript (`dart:js_interop`) y con C (`dart:ffi`), y frameworks de servidor como Dart Frog o Serverpod: se nombran en las lecciones 12 y 24.
- Pub workspaces (monorepos) y publicación de paquetes en pub.dev: solo se mencionan en la lección 21.
