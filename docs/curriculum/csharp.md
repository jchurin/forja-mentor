# C# desde cero

**Para quién:** personas que nunca usaron C# (o que recién empiezan a programar) y quieren escribir backends, herramientas o servicios con .NET, el ecosistema que usan muchos bancos, aseguradoras y empresas grandes de Latinoamérica.  
**Al terminar vas a poder:** escribir programas en C# moderno con tipos, métodos, colecciones, clases, records e interfaces; modelar datos con nulabilidad segura y pattern matching; consultar colecciones con LINQ sin caer en la ejecución múltiple ni en consultas que traen tablas enteras; manejar errores, recursos y código asíncrono con cancelación; y trabajar en un equipo real: tests con xUnit, medición de rendimiento, seguridad específica de .NET y un pipeline de CI que publica la app en un contenedor.  
**Antes conviene:** Fundamentos de programación (recomendado, no obligatorio: la ruta explica cada concepto desde cero).  
**Duración estimada:** 3 horas y 19 minutos (199 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `csharp-que-es-y-tu-primer-programa` Qué es C# y tu primer programa | Al terminar vas a poder instalar el SDK de .NET, crear y ejecutar un programa de consola en C# y entender qué dice un error de compilación. | 7 | — |
| 2 | `csharp-variables-y-tipos` Variables y tipos: cada dato tiene su forma | Al terminar vas a poder declarar variables con el tipo correcto, convertir texto del usuario en números sin que el programa falle y mostrar montos con formato. | 8 | — |
| 3 | `csharp-decisiones-y-bucles` Decisiones y bucles | Al terminar vas a poder escribir un programa que tome decisiones con `if` y repita trabajo con `for`, `foreach` y `while`, incluso leyendo líneas hasta que se acabe la entrada. | 8 | — |
| 4 | `csharp-metodos` Métodos: escribir una vez, usar muchas | Al terminar vas a poder escribir métodos con parámetros, valor de retorno y parámetros opcionales, y llamarlos de forma clara desde tu programa. | 7 | — |
| 5 | `csharp-arrays-y-listas` Arreglos y listas | Al terminar vas a poder guardar varios datos en un arreglo o en una `List<T>`, recorrerlos y elegir cuál de los dos conviene en cada caso. | 7 | — |

### Modelar datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `csharp-clases-y-objetos` Clases y objetos | Al terminar vas a poder escribir una clase con propiedades, constructor y métodos que proteja sus propias reglas, y crear objetos a partir de ella. | 8 | — |
| 7 | `csharp-valor-y-referencia` Tipos de valor y tipos de referencia | Al terminar vas a poder predecir si un cambio en una variable afecta a otra, según su tipo sea de valor o de referencia. | 8 | — |
| 8 | `csharp-records-y-structs` Records y structs: datos que se comparan por valor | Al terminar vas a poder modelar datos inmutables con `record`, crear copias modificadas con `with` y elegir entre `class`, `record` y `struct` para un caso concreto. | 8 | — |
| 9 | `csharp-herencia-e-interfaces` Interfaces y herencia | Al terminar vas a poder definir una interfaz, implementarla en varias clases y decidir entre herencia y composición para un caso concreto. | 8 | — |
| 10 | `csharp-null-y-tipos-anulables` null sin sorpresas: tipos anulables | Al terminar vas a poder declarar qué datos pueden faltar, manejar los valores `null` con `?.`, `??` e `is null`, y evitar el `NullReferenceException`. | 8 | — |
| 11 | `csharp-pattern-matching` Pattern matching: preguntar por la forma de los datos | Al terminar vas a poder escribir expresiones `switch` con patrones de tipo, de propiedad y relacionales para decidir según la forma de un dato. | 9 | `csharp-areas-con-pattern-matching` |

### Colecciones y LINQ
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `csharp-diccionarios-y-conjuntos` Diccionarios, conjuntos y colas | Al terminar vas a poder elegir entre `Dictionary`, `HashSet`, `Queue`, `Stack` y `PriorityQueue` según lo que necesita tu programa, y usarlos sin los errores típicos. | 9 | `csharp-cola-de-prioridad-estable` |
| 13 | `csharp-genericos` Genéricos: código que funciona con cualquier tipo | Al terminar vas a poder escribir un método y una clase genéricos con restricciones, y elegir qué interfaz de colección recibir y devolver en un método. | 8 | — |
| 14 | `csharp-delegados-y-lambdas` Delegados, lambdas y eventos | Al terminar vas a poder pasar comportamiento a un método con `Func` y `Action`, escribir lambdas y predecir qué variables capturan. | 9 | — |
| 15 | `csharp-linq-primeros-pasos` LINQ: filtrar, ordenar y resumir datos | Al terminar vas a poder responder preguntas sobre una colección (totales, promedios, rankings, agrupaciones) encadenando operadores de LINQ. | 9 | `csharp-estadisticas-basicas`, `csharp-frecuencia-de-palabras` |
| 16 | `csharp-linq-ejecucion-diferida` LINQ por dentro: ejecución diferida | Al terminar vas a poder predecir cuándo se ejecuta una consulta LINQ, evitar la enumeración múltiple y reconocer cuándo un filtro llega a la base de datos. | 8 | — |

### Programas robustos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `csharp-excepciones` Excepciones: cuando algo sale mal | Al terminar vas a poder capturar excepciones concretas con `try`/`catch`, relanzarlas sin perder la traza y decidir cuándo conviene un método `Try` en lugar de una excepción. | 9 | `csharp-calculadora-rpn` |
| 18 | `csharp-using-y-recursos` using e IDisposable: liberar recursos | Al terminar vas a poder garantizar con `using` que un archivo o conexión se cierre aunque haya un error, y saber quién es responsable de liberarlo. | 7 | — |
| 19 | `csharp-async-await-y-tasks` async y await: esperar sin bloquear | Al terminar vas a poder escribir métodos `async` que esperan operaciones lentas sin bloquear, y combinar varias esperas con `Task.WhenAll`. | 9 | — |
| 20 | `csharp-cancelacion-y-concurrencia` Cancelar y limitar: concurrencia con control | Al terminar vas a poder cancelar operaciones asíncronas con `CancellationToken`, limitar cuántas corren a la vez y elegir entre `await` y paralelismo según el tipo de trabajo. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `csharp-testing-con-xunit` Tests con xUnit | Al terminar vas a poder crear un proyecto de tests, escribir tests con `[Fact]` y `[Theory]`, y diseñar clases que se puedan probar sin base de datos ni reloj real. | 9 | — |
| 22 | `csharp-rendimiento-y-memoria` Rendimiento: medir, luego optimizar | Al terminar vas a poder medir el rendimiento de dos versiones de un código con BenchmarkDotNet y aplicar las optimizaciones que más rinden en C#. | 9 | — |
| 23 | `csharp-seguridad` Seguridad en aplicaciones C# | Al terminar vas a poder reconocer y corregir en código C# la inyección SQL, el mal guardado de contraseñas, los tokens predecibles y los secretos expuestos. | 9 | — |
| 24 | `csharp-del-codigo-a-produccion` Del código a producción | Al terminar vas a poder configurar un proyecto .NET para un equipo, armar los pasos de CI y publicar la aplicación en un contenedor listo para desplegar. | 9 | — |

## Ruta rápida
Si ya programas en otro lenguaje y conoces variables, bucles, métodos, listas y clases, empieza en `csharp-valor-y-referencia` (lección 7): desde ahí aparece lo propio de C# (struct frente a class, records, nulabilidad, pattern matching, LINQ, async). Las lecciones 1–6 sirven de repaso rápido de la sintaxis y del SDK de .NET.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `csharp-clr-y-sistema-de-tipos` | SDK y compilación en la lección 1; valor/referencia, GC, `string` inmutable y `StringBuilder` en la 7 → redirige a `csharp-valor-y-referencia` |
| `csharp-clases-structs-y-records` | Lecciones 6, 8 y 9 → redirige a `csharp-records-y-structs` |
| `csharp-genericos-y-colecciones` | Lecciones 5, 12 y 13 → redirige a `csharp-genericos` |
| `csharp-linq-a-fondo` | Lecciones 15 y 16 → redirige a `csharp-linq-ejecucion-diferida` |
| `csharp-delegados-lambdas-y-eventos` | `csharp-delegados-y-lambdas` |
| `csharp-pattern-matching-y-nullable` | Lecciones 10 y 11 → redirige a `csharp-pattern-matching` |
| `csharp-excepciones-e-idisposable` | Lecciones 17 y 18 → redirige a `csharp-excepciones` |
| `csharp-async-await-y-tasks` | Se mantiene el slug (mismo tema, reescrita); cancelación y concurrencia limitada pasan a la lección 20 |
| `csharp-span-memoria-y-rendimiento` | `csharp-rendimiento-y-memoria` (Native AOT, en la lección 24) |
| `csharp-testing-con-xunit` | Se mantiene el slug (mismo tema, reescrita) |
| `csharp-seguridad-y-buenas-practicas` | `csharp-seguridad` (analizadores y auditoría de paquetes, también en la lección 24) |

## Fuera de alcance
- Detalles finos de la versión anterior que no hacen falta para empezar a trabajar: matemática genérica con `INumber<T>`, `CollectionsMarshal`, `FrozenDictionary`, `SearchValues`, `ValueTask`, `ConfigureAwait`, `IAsyncEnumerable` con `[EnumeratorCancellation]`, `Channel<T>`, el patrón completo de `Dispose(bool)` con finalizador y `SafeHandle`, fixtures de xUnit (`IClassFixture`), pruebas de mutación con Stryker.NET, `AesGcm` y la sintaxis de consulta de LINQ (`from … select`). Se pueden sumar como lecciones avanzadas más adelante.
- Novedades de C# 14 y C# 15 (.NET 11): la ruta usa C# 12/13, que compila en .NET 10 LTS y versiones posteriores.
- ASP.NET Core (APIs web, middleware, inyección de dependencias): tiene su propia ruta en Forja.
- Entity Framework Core a fondo: aparece solo para explicar `IQueryable` y las consultas parametrizadas; las bases de datos tienen sus rutas (SQL, PostgreSQL, SQL Server).
- Interfaces gráficas (WPF, MAUI) y Unity.
