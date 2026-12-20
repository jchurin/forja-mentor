# Flutter desde cero

**Para quién:** personas que saben lo básico de Dart (o de otro lenguaje tipado) y nunca hicieron una app con Flutter. Quieren construir apps móviles reales para Android e iOS (y, de paso, web y escritorio) y poder sumarse a un equipo que ya trabaja con Flutter.  
**Al terminar vas a poder:** crear y ejecutar un proyecto Flutter y entender qué hace cada widget; armar pantallas que no desbordan y se adaptan a cualquier tamaño, con un tema Material 3 consistente; navegar con go_router, validar formularios y consumir una API REST con modelos tipados; elegir y aplicar una solución de estado (setState, Provider, Riverpod o BLoC) dentro de una arquitectura por capas; y llevar la app a producción con tests, buen rendimiento, código nativo cuando haga falta, firma, seguridad y publicación escalonada.  
**Antes conviene:** Dart desde cero (al menos hasta clases, null safety y `async`/`await`). La ruta explica lo de Dart que aparece, pero no enseña el lenguaje desde cero.  
**Duración estimada:** 3 horas y 22 minutos (202 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `flutter-que-es-y-tu-primera-app` Qué es Flutter y tu primera app | Al terminar vas a poder explicar qué problema resuelve Flutter, crear un proyecto con `flutter create`, ejecutarlo y usar hot reload. | 7 | — |
| 2 | `flutter-widgets-y-el-arbol` Todo es un widget | Al terminar vas a poder leer un árbol de widgets, escribir un `StatelessWidget` propio y explicar qué hace `build`. | 8 | — |
| 3 | `flutter-stateful-y-setstate` Estado que cambia: StatefulWidget y setState | Al terminar vas a poder decidir cuándo un widget necesita estado y cambiar la pantalla con `setState`. | 8 | — |
| 4 | `flutter-ciclo-de-vida-del-state` El ciclo de vida de un State | Al terminar vas a poder ubicar cada tarea en `initState`, `didUpdateWidget`, `build` o `dispose`, y evitar el error de usar `context` después de un `await`. | 8 | — |

### Construir pantallas
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `flutter-layout-restricciones` Cómo decide Flutter el tamaño de cada widget | Al terminar vas a poder predecir qué tamaño tendrá un widget aplicando «las restricciones bajan, los tamaños suben y el padre posiciona». | 9 | `flutter-restricciones-de-layout` |
| 6 | `flutter-row-column-y-expanded` Row, Column y Expanded | Al terminar vas a poder repartir espacio en filas y columnas con `Expanded` y arreglar el error «RenderFlex overflowed». | 8 | — |
| 7 | `flutter-listas-scroll-y-stack` Listas, scroll y Stack | Al terminar vas a poder mostrar listas largas con `ListView.builder`, superponer elementos con `Stack` y resolver el error de altura infinita. | 8 | — |
| 8 | `flutter-keys-identidad-en-listas` Keys: que cada fila siga siendo la misma | Al terminar vas a poder explicar por qué una lista que se reordena pierde el estado de sus filas y arreglarlo con `ValueKey`. | 8 | `flutter-diff-de-lista-con-keys` |
| 9 | `flutter-temas-y-material-3` Temas y Material 3 | Al terminar vas a poder definir un tema claro y oscuro con `ColorScheme.fromSeed` y leer colores y textos del tema en lugar de escribirlos a mano. | 8 | — |
| 10 | `flutter-pantallas-adaptativas-y-accesibles` Pantallas adaptativas y accesibles | Al terminar vas a poder adaptar una pantalla al espacio disponible con `LayoutBuilder` y `MediaQuery.sizeOf`, y revisar texto grande, áreas táctiles y lectores de pantalla. | 8 | — |

### Navegar, formularios y datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `flutter-navegacion-pila-y-go-router` Navegar entre pantallas: la pila y go_router | Al terminar vas a poder navegar con `Navigator` y go_router, elegir entre `go` y `push`, y leer parámetros de una ruta. | 9 | `flutter-pila-de-navegacion` |
| 12 | `flutter-go-router-redirecciones-y-pestanas` Rutas protegidas, pestañas y botón atrás | Al terminar vas a poder proteger rutas con `redirect`, armar pestañas que conservan su estado y controlar el botón atrás con `PopScope`. | 8 | — |
| 13 | `flutter-formularios-y-validacion` Formularios y validación | Al terminar vas a poder construir un formulario con `Form` y `TextFormField`, validar campos, liberar controllers y evitar el doble envío. | 9 | — |
| 14 | `flutter-red-y-json` Pedir datos a una API: HTTP y JSON | Al terminar vas a poder llamar a una API REST con timeout y manejo de errores, y convertir el JSON en un modelo tipado. | 8 | — |
| 15 | `flutter-futurebuilder-streams-y-debounce` Mostrar datos que llegan después: FutureBuilder, Stream y debounce | Al terminar vas a poder mostrar carga, error y datos sin repetir peticiones, escuchar un `Stream` y aplicar debounce a una búsqueda. | 9 | `flutter-debounce-busqueda` |

### Estado y arquitectura
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `flutter-estado-compartido-provider` Estado compartido: elevar estado y Provider | Al terminar vas a poder distinguir estado efímero de estado de la app, elevar estado y compartirlo con Provider usando `watch`, `read` y `select`. | 9 | — |
| 17 | `flutter-riverpod` Riverpod: estado sin depender del árbol | Al terminar vas a poder escribir un `AsyncNotifier` de Riverpod y mostrar sus estados de carga, error y datos con `switch`. | 9 | — |
| 18 | `flutter-bloc-y-cubit` BLoC y Cubit: eventos que entran, estados que salen | Al terminar vas a poder escribir un Cubit y un Bloc con estado inmutable, conectarlos con `BlocBuilder` y `BlocListener`, y elegir un transformer de eventos. | 9 | `flutter-bloc-carrito` |
| 19 | `flutter-arquitectura-por-capas` Arquitectura por capas y repositorios | Al terminar vas a poder organizar una app por funcionalidad en capas de presentación, dominio y datos, e inyectar dependencias para poder probarlas. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `flutter-animaciones` Animaciones implícitas y explícitas | Al terminar vas a poder animar un cambio con un widget `Animated*`, controlar una animación con `AnimationController` y respetar la preferencia de reducir movimiento. | 8 | — |
| 21 | `flutter-rendimiento-e-isolates` Rendimiento: frames, reconstrucciones e isolates | Al terminar vas a poder medir en modo profile con DevTools, reducir reconstrucciones y mover trabajo pesado a un isolate. | 9 | — |
| 22 | `flutter-codigo-nativo` Hablar con Android e iOS: plugins, canales, Pigeon y FFI | Al terminar vas a poder decidir entre un plugin, un `MethodChannel`, Pigeon o FFI para usar una función nativa, y llamar a una con manejo de errores. | 8 | — |
| 23 | `flutter-testing` Tests unitarios, de widgets e integración | Al terminar vas a poder escribir un test unitario y uno de widgets con `WidgetTester`, y decidir qué flujos merecen un test de integración en CI. | 9 | — |
| 24 | `flutter-release-y-seguridad` Seguridad y publicación | Al terminar vas a poder preparar un build de release seguro: entornos con `--dart-define`, sin secretos en la app, tokens en almacenamiento seguro, firma, ofuscación, monitoreo y publicación escalonada. | 10 | — |

## Ruta rápida
Si ya hiciste pantallas con Flutter (widgets, `setState`, `Row`/`Column`, `ListView`, temas), empieza en la lección 11, `flutter-navegacion-pila-y-go-router`: desde ahí aparece lo que define una app de equipo (navegación por URL, formularios, red, estado compartido, arquitectura y producción). Si te cuestan los errores de overflow, haz antes la 5 y la 6.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `flutter-widgets-stateless-y-stateful` | `flutter-widgets-y-el-arbol` (y `flutter-stateful-y-setstate`, `flutter-ciclo-de-vida-del-state`, `flutter-keys-identidad-en-listas`) |
| `flutter-layout-y-restricciones` | `flutter-layout-restricciones` (y `flutter-row-column-y-expanded`, `flutter-listas-scroll-y-stack`, `flutter-pantallas-adaptativas-y-accesibles`) |
| `flutter-temas-y-material-3` | `flutter-temas-y-material-3` (mismo slug; accesibilidad en `flutter-pantallas-adaptativas-y-accesibles`) |
| `flutter-navegacion-go-router` | `flutter-navegacion-pila-y-go-router` (y `flutter-go-router-redirecciones-y-pestanas`) |
| `flutter-estado-setstate-provider-riverpod` | `flutter-estado-compartido-provider` (y `flutter-riverpod`) |
| `flutter-async-y-red` | `flutter-red-y-json` (y `flutter-futurebuilder-streams-y-debounce`) |
| `flutter-formularios-y-validacion` | `flutter-formularios-y-validacion` (mismo slug) |
| `flutter-bloc-y-arquitectura` | `flutter-bloc-y-cubit` (y `flutter-arquitectura-por-capas`) |
| `flutter-animaciones-y-rendimiento` | `flutter-animaciones` (y `flutter-rendimiento-e-isolates`) |
| `flutter-platform-channels-e-isolates` | `flutter-codigo-nativo` (isolates en `flutter-rendimiento-e-isolates`) |
| `flutter-testing-unit-widget-integracion` | `flutter-testing` |
| `flutter-release-y-seguridad` | `flutter-release-y-seguridad` (mismo slug) |

## Fuera de alcance
- **El lenguaje Dart desde cero** (tipos, null safety, clases, records, patrones, `Future` en detalle): ruta Dart.
- **El backend** que responde a la app (APIs, autenticación del lado del servidor): rutas de HTTP y diseño de APIs y de Seguridad.
- **CI/CD en detalle** (pipelines, runners): rutas de GitHub Actions y de Docker, CI/CD y observabilidad. Aquí solo se ve qué correr en CI.
- **Bases de datos locales** (drift, sqflite, Isar), **notificaciones push**, **internacionalización** con `flutter_localizations` y **Flutter web/escritorio en profundidad**: se mencionan donde hacen falta, pero cada uno merece su propia ruta.
- **Generación de código** con `freezed`/`json_serializable` y **paquetes de diseño** de terceros: se nombran como opción; la ruta enseña primero lo que trae Flutter.
