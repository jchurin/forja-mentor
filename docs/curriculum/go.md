# Go desde cero

**Para quién:** personas que nunca usaron Go (aunque sepan algo de programación en otro lenguaje) y quieren escribir herramientas de línea de comandos, APIs y servicios de backend como los que usan los equipos que trabajan con Go.  
**Al terminar vas a poder:** crear y organizar un proyecto Go con módulos y paquetes; modelar datos con slices, mapas, structs, interfaces y genéricos; manejar errores de forma idiomática con `%w`, `errors.Is` y `errors.As`; escribir código concurrente seguro con goroutines, canales, mutex y `context`; construir una API HTTP con la biblioteca estándar y llevarla a producción con tests, perfiles de rendimiento, controles de seguridad y un contenedor mínimo.  
**Antes conviene:** Fundamentos de programación (recomendado: la ruta explica cada concepto de Go desde cero, pero no qué es una variable o un bucle por primera vez).  
**Duración estimada:** 3 horas y 17 minutos (197 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `go-que-es-y-tu-primer-programa` Qué es Go y tu primer programa | Al terminar vas a poder explicar qué problema resuelve Go, ejecutar un programa con `go run` y compilarlo a un binario con `go build`. | 7 | — |
| 2 | `go-modulos-y-paquetes` Módulos y paquetes | Al terminar vas a poder crear un módulo, agregar una dependencia, repartir el código en paquetes y decidir qué se exporta. | 8 | — |
| 3 | `go-variables-tipos-y-valor-cero` Variables, tipos y el valor cero | Al terminar vas a poder declarar variables y constantes, convertir entre tipos de forma explícita y predecir el valor cero de cada tipo. | 8 | — |
| 4 | `go-decisiones-bucles-y-funciones` Decisiones, bucles y funciones | Al terminar vas a poder escribir funciones que devuelven varios valores y controlar el flujo con `if`, `switch` y el único bucle de Go, `for`. | 8 | — |

### Colecciones y texto
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `go-strings-bytes-y-runas` Strings, bytes y runas | Al terminar vas a poder recorrer texto con acentos y emojis sin romperlo y construir strings largos de forma eficiente. | 7 | `go-invertir-por-runas` |
| 6 | `go-slices-len-cap-y-append` Slices: len, cap y append | Al terminar vas a poder usar slices con `append`, predecir cuándo dos slices comparten datos y preasignar memoria con `make`. | 9 | — |
| 7 | `go-mapas` Mapas: buscar por clave | Al terminar vas a poder contar y buscar datos con un mapa, distinguir una clave ausente de un valor cero y recorrerlo en orden. | 8 | `go-frecuencia-de-palabras` |

### Tus propios tipos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 8 | `go-structs-y-metodos` Structs y métodos | Al terminar vas a poder modelar una entidad con un struct, agregarle métodos y validar sus datos con una función constructora. | 8 | — |
| 9 | `go-punteros-y-receptores` Punteros y receptores | Al terminar vas a poder decidir si un método recibe el valor o un puntero y evitar el pánico por puntero `nil`. | 8 | — |
| 10 | `go-interfaces-implicitas` Interfaces implícitas | Al terminar vas a poder definir una interfaz pequeña desde quien la usa, recuperar el tipo concreto con un type switch y esquivar la trampa del `nil`. | 9 | `go-planificador-de-tareas` |
| 11 | `go-composicion-con-embedding` Composición con embedding | Al terminar vas a poder reutilizar comportamiento incrustando un tipo dentro de otro y envolver una interfaz para agregarle comportamiento sin herencia. | 7 | — |
| 12 | `go-genericos-e-iteradores` Genéricos e iteradores | Al terminar vas a poder escribir una función genérica con restricciones, decidir cuándo no hace falta y recorrer colecciones con iteradores. | 9 | — |

### Cuando algo falla
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 13 | `go-errores-como-valores-y-defer` Errores como valores y defer | Al terminar vas a poder devolver y revisar errores con `if err != nil`, definir errores centinela y liberar recursos con `defer`. | 8 | — |
| 14 | `go-envolver-errores-is-y-as` Envolver errores: %w, errors.Is y errors.As | Al terminar vas a poder agregar contexto a un error sin perder la causa y decidir qué hacer según esa causa, no según el texto. | 9 | `go-banco-con-errores-centinela` |

### Concurrencia
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `go-goroutines-y-waitgroup` Goroutines y WaitGroup | Al terminar vas a poder lanzar trabajo concurrente con goroutines, esperar a que termine con `sync.WaitGroup` y explicar qué es una fuga de goroutines. | 8 | — |
| 16 | `go-canales-y-select` Canales y select | Al terminar vas a poder pasar datos entre goroutines con canales, cerrarlos bien y esperar varias cosas a la vez con `select`. | 9 | `go-worker-pool-collatz` |
| 17 | `go-mutex-atomicos-y-data-races` Mutex, atómicos y data races | Al terminar vas a poder detectar una data race con `-race` y proteger estado compartido con `sync.Mutex` o tipos atómicos. | 8 | — |
| 18 | `go-context-cancelacion-y-plazos` context: cancelación y plazos | Al terminar vas a poder ponerle un plazo a una operación con `context`, propagarlo y detener el trabajo cuando ya nadie espera la respuesta. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `go-api-http-con-net-http` Tu primera API con net/http | Al terminar vas a poder crear una API JSON con rutas por método y parámetros usando solo la biblioteca estándar. | 9 | — |
| 20 | `go-middlewares-timeouts-y-apagado` Middlewares, timeouts y apagado elegante | Al terminar vas a poder envolver handlers con middlewares, configurar timeouts del servidor y del cliente y apagar sin cortar peticiones. | 9 | — |
| 21 | `go-testing-tablas-httptest-y-fuzzing` Testing: tablas, httptest y fuzzing | Al terminar vas a poder escribir tests de tabla, probar un handler con `httptest` y encontrar casos borde con fuzzing. | 9 | — |
| 22 | `go-rendimiento-benchmarks-y-pprof` Rendimiento: benchmarks y pprof | Al terminar vas a poder medir con un benchmark, encontrar el cuello de botella con pprof y ajustar la memoria del runtime en un contenedor. | 8 | — |
| 23 | `go-seguridad` Seguridad en Go | Al terminar vas a poder reconocer y corregir los usos peligrosos más comunes: SQL armado a mano, HTML sin escapar, rutas de usuarios, aleatoriedad insegura y dependencias vulnerables. | 8 | — |
| 24 | `go-del-codigo-a-produccion` Del código a producción | Al terminar vas a poder compilar un binario estático, empaquetarlo en una imagen mínima, armar los controles de CI y evitar los errores más comunes. | 8 | — |

## Ruta rápida
Si ya programas en otro lenguaje y tienes Go instalado, empieza en `go-slices-len-cap-y-append`: las lecciones 1–5 cubren sintaxis que vas a reconocer, y desde slices aparece lo propio de Go (aliasing, valor cero, interfaces implícitas, errores como valores y concurrencia). Si en algún momento ves `go.mod` o `internal/` y no sabes qué son, vuelve a la lección 2.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `go-toolchain-y-modulos` | Lecciones 1, 2 y 24 → redirige a `go-modulos-y-paquetes` |
| `go-tipos-variables-y-funciones` | Lecciones 3, 4, 5 y 13 (defer) → redirige a `go-variables-tipos-y-valor-cero` |
| `go-slices-y-mapas-por-dentro` | Lecciones 6 y 7 → redirige a `go-slices-len-cap-y-append` |
| `go-structs-metodos-y-punteros` | Lecciones 8 y 9 (struct tags, en la 19) → redirige a `go-structs-y-metodos` |
| `go-interfaces-y-embedding` | Lecciones 10 y 11 → redirige a `go-interfaces-implicitas` |
| `go-manejo-de-errores` | Lecciones 13 y 14 → redirige a `go-errores-como-valores-y-defer` |
| `go-servicios-http-con-net-http` | Lecciones 19 y 20 → redirige a `go-api-http-con-net-http` |
| `go-genericos-e-iteradores` | Se mantiene el slug (mismo tema, reescrita) |
| `go-goroutines-canales-y-select` | Lecciones 15 y 16 → redirige a `go-goroutines-y-waitgroup` |
| `go-sync-y-context` | Lecciones 17 y 18 → redirige a `go-mutex-atomicos-y-data-races` |
| `go-testing-benchmarks-fuzzing-y-pprof` | Lecciones 21 y 22 → redirige a `go-testing-tablas-httptest-y-fuzzing` |
| `go-seguridad-y-produccion` | Lecciones 23 y 24 → redirige a `go-seguridad` |

## Fuera de alcance
- Detalles internos del scheduler (modelo G-M-P, preempción) y de la implementación de mapas: se nombran solo cuando cambian una decisión práctica.
- `GOTOOLCHAIN`, la directiva `toolchain`, `go work` y monorepos con varios módulos: no se cubren; la lección 24 solo pide fijar la versión de Go en `go.mod`.
- PGO (optimización guiada por perfil), `sync.Pool` y análisis de escape: aparecen como pasos siguientes en la lección 22.
- Criptografía a bajo nivel, FIPS 140-3 y TLS a mano: la lección 23 se limita a usar bien la biblioteca estándar y `bcrypt`/`argon2` para contraseñas.
- Patrones avanzados de concurrencia (pipelines de varias etapas, `errgroup`, semáforos), `sync.Once`/`OnceValue` y las variantes avanzadas de `context` (`WithCancelCause`, `WithoutCancel`, `AfterFunc`): `errgroup` se nombra en la lección 16; el resto queda fuera.
- Acceso a bases de datos con `database/sql` y ORMs: la ruta de SQL y la de PostgreSQL cubren el lado de la base; aquí solo se muestran consultas con placeholders.
- `cgo`, `unsafe`, reflexión y generación de código con `go generate`.
