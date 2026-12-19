# Rust desde cero

**Para quién:** personas que nunca usaron Rust (y que programaron poco o nada en lenguajes compilados) y quieren escribir servicios, herramientas de consola o componentes donde importan la velocidad, el uso de memoria y la confiabilidad.  
**Al terminar vas a poder:** escribir programas en Rust moderno (edición 2024) razonando con ownership, préstamos y lifetimes sin pelear con el compilador; modelar dominios con structs, enums, `Option` y errores tipados con thiserror y anyhow; organizar un proyecto con módulos y dependencias de Cargo y usar colecciones, iteradores, traits, genéricos y closures de forma idiomática; escribir código concurrente con hilos, canales, `Arc<Mutex<T>>` y async con Tokio; testear, medir, desplegar y auditar un proyecto Rust en un equipo real.  
**Antes conviene:** Fundamentos de programación (recomendado, no obligatorio: la ruta explica cada concepto desde cero).  
**Duración estimada:** 3 horas y 32 minutos (212 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `rust-que-es-y-tu-primer-programa` Qué es Rust y tu primer programa | Al terminar vas a poder instalar Rust, crear y ejecutar un proyecto con Cargo y leer un mensaje de error del compilador. | 7 | — |
| 2 | `rust-variables-tipos-y-mutabilidad` Variables, tipos y mutabilidad | Al terminar vas a poder declarar variables con el tipo adecuado, decidir cuándo usar `mut` y evitar que un cálculo se desborde. | 8 | — |
| 3 | `rust-funciones-y-control-de-flujo` Funciones, decisiones y bucles | Al terminar vas a poder escribir funciones que reciben datos y devuelven un resultado, y controlar el programa con `if`, `for`, `while` y `loop`. | 8 | — |

### El corazón de Rust: ownership
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 4 | `rust-ownership-y-movimientos` Ownership: cada dato tiene un dueño | Al terminar vas a poder predecir cuándo un valor se mueve, se copia o se libera, y leer el error «borrow of moved value». | 9 | — |
| 5 | `rust-prestamos-y-referencias` Préstamos: usar un valor sin quedártelo | Al terminar vas a poder pasar datos a funciones con `&` y `&mut` sin moverlos y corregir los errores más comunes del borrow checker. | 9 | — |
| 6 | `rust-strings-y-slices` Textos y porciones: String, &str y slices | Al terminar vas a poder elegir entre `String` y `&str`, recibir textos y listas con slices y recorrer texto sin cortarlo en medio de un carácter. | 8 | — |

### Modelar datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 7 | `rust-structs-y-metodos` Structs y métodos: tus propios tipos | Al terminar vas a poder definir un struct con métodos, elegir el tipo de `self` adecuado y usar `#[derive]`. | 8 | — |
| 8 | `rust-enums-y-match` Enums y match: un valor, varias formas | Al terminar vas a poder modelar los estados de un proceso con un enum y tratarlos todos con `match`. | 9 | — |
| 9 | `rust-option-en-lugar-de-null` Option: un valor que puede no estar | Al terminar vas a poder trabajar con valores que pueden faltar usando `Option`, `if let`, `let else` y `?`, sin cuelgues por `unwrap`. | 8 | `rust-estadisticas-basicas` |

### Errores y proyectos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 10 | `rust-errores-con-result` Errores con Result y el operador ? | Al terminar vas a poder escribir funciones que devuelven `Result`, propagar errores con `?` y decidir cuándo un fallo merece un panic. | 9 | `rust-calculadora-rpn` |
| 11 | `rust-modulos-crates-y-cargo` Módulos, crates y dependencias con Cargo | Al terminar vas a poder organizar un proyecto en módulos, agregar y versionar dependencias y usar `check`, `fmt` y `clippy`. | 9 | — |
| 12 | `rust-errores-propios-thiserror-y-anyhow` Errores propios con thiserror y anyhow | Al terminar vas a poder definir un tipo de error propio, convertir errores ajenos con `?` y elegir entre thiserror y anyhow. | 9 | — |

### Colecciones y abstracciones
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 13 | `rust-colecciones-vec-hashmap-y-btreemap` Colecciones: Vec, HashMap y BTreeMap | Al terminar vas a poder elegir la colección adecuada y contar o agrupar datos con la API `entry`. | 9 | `rust-agrupar-anagramas`, `rust-fusionar-intervalos` |
| 14 | `rust-iteradores-sin-bucles` Iteradores: transformar datos sin bucles | Al terminar vas a poder transformar y resumir colecciones encadenando adaptadores y elegir entre `iter`, `iter_mut` e `into_iter`. | 9 | `rust-cache-lru` |
| 15 | `rust-traits-comportamiento-compartido` Traits: comportamiento compartido | Al terminar vas a poder definir un trait, implementarlo para varios tipos e integrar tus tipos con `Display` y `From`. | 9 | — |
| 16 | `rust-genericos-impl-y-dyn` Genéricos, impl Trait y dyn Trait | Al terminar vas a poder escribir funciones genéricas con bounds y decidir entre despacho estático y dinámico. | 9 | — |
| 17 | `rust-closures-y-captura` Closures: funciones que recuerdan su entorno | Al terminar vas a poder recibir closures en tus funciones, elegir entre `Fn`, `FnMut` y `FnOnce` y saber cuándo hace falta `move`. | 8 | — |
| 18 | `rust-lifetimes-cuanto-vive-un-prestamo` Lifetimes: cuánto vive un préstamo | Al terminar vas a poder leer y escribir anotaciones de lifetime en funciones y structs y resolver «missing lifetime specifier». | 9 | — |

### Concurrencia sin miedo
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `rust-smart-pointers-box-rc-y-refcell` Smart pointers: Box, Rc y RefCell | Al terminar vas a poder elegir entre `Box`, `Rc` y `RefCell` y evitar fugas por referencias circulares. | 9 | — |
| 20 | `rust-hilos-canales-y-mutex` Hilos, canales y Mutex | Al terminar vas a poder repartir trabajo entre hilos, comunicarlos con canales o compartir estado con `Arc<Mutex<T>>`, y entender `Send` y `Sync`. | 10 | — |
| 21 | `rust-async-con-tokio` Async con Tokio | Al terminar vas a poder escribir código async con Tokio que hace varias esperas a la vez, con plazos máximos, sin bloquear el runtime. | 10 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 22 | `rust-testing-unitarios-integracion-y-doc` Tests: unitarios, de integración y de documentación | Al terminar vas a poder escribir tests unitarios, de integración y de documentación con Cargo, incluidos los casos de error. | 9 | — |
| 23 | `rust-rendimiento-y-despliegue` Rendimiento y despliegue | Al terminar vas a poder medir con benchmarks y profilers, aplicar las optimizaciones más rentables y preparar el binario para un servidor. | 10 | — |
| 24 | `rust-unsafe-ffi-y-seguridad-de-dependencias` Unsafe, FFI y seguridad en producción | Al terminar vas a poder reconocer cuándo se justifica `unsafe`, auditar dependencias y evitar los errores de seguridad más comunes en Rust. | 10 | — |

## Ruta rápida
Si ya programas en otro lenguaje, las lecciones 1–3 te resultarán conocidas (salvo el detalle de los desbordamientos en `--release`). Empieza en `rust-ownership-y-movimientos`: ownership y préstamos son lo que hace distinto a Rust, y todo lo demás se apoya en ellos.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `rust-cargo-y-herramientas` | Repartida en lecciones 1 (rustup, `cargo new/run`) y 11 (Cargo.toml, Cargo.lock, semver, features, workspaces, clippy, rustfmt); perfiles en la 23 → redirige a `rust-modulos-crates-y-cargo` |
| `rust-ownership-y-borrowing` | Lecciones 4, 5 y 6 → redirige a `rust-ownership-y-movimientos` |
| `rust-structs-enums-y-pattern-matching` | Lecciones 7, 8 y 9 → redirige a `rust-enums-y-match` |
| `rust-manejo-de-errores` | Lecciones 10 y 12 → redirige a `rust-errores-con-result` |
| `rust-traits-y-genericos` | Lecciones 15 y 16 → redirige a `rust-traits-comportamiento-compartido` |
| `rust-lifetimes` | Lección 18 → redirige a `rust-lifetimes-cuanto-vive-un-prestamo` |
| `rust-colecciones-iteradores-y-closures` | Lecciones 13, 14 y 17 → redirige a `rust-colecciones-vec-hashmap-y-btreemap` |
| `rust-smart-pointers` | Lección 19 → redirige a `rust-smart-pointers-box-rc-y-refcell` |
| `rust-concurrencia-hilos-y-canales` | Lección 20 → redirige a `rust-hilos-canales-y-mutex` |
| `rust-async-y-tokio` | Lección 21 → redirige a `rust-async-con-tokio` |
| `rust-testing-y-rendimiento` | Lecciones 22 y 23 → redirige a `rust-testing-unitarios-integracion-y-doc` |
| `rust-unsafe-ffi-y-seguridad` | Lecciones 24 (unsafe, FFI, Miri, cargo audit/deny, errores de seguridad) y 23 (despliegue, tracing) → redirige a `rust-unsafe-ffi-y-seguridad-de-dependencias` |

## Fuera de alcance
- **Macros declarativas y procedurales** (`macro_rules!`, crates `syn`/`quote`): se usan sin escribirlas (`println!`, `derive`); escribirlas es un tema avanzado que no hace falta para trabajar en un equipo típico.
- **Detalles internos de async** (`Pin`, implementar `Future` a mano, `Waker`) y `async fn` en traits con `dyn`: la ruta enseña a usar Tokio, no a escribir un runtime.
- **Atómicos y ordenamientos de memoria**, `RwLock` en detalle, `Cow` y `Cell`: se mencionan o se dejan para la documentación oficial; el caso común queda cubierto con `Mutex`, canales y rayon.
- **FFI en profundidad** (`#[repr(C)]`, `bindgen`, `cbindgen`, `cxx`, exportar funciones a C con `#[unsafe(no_mangle)]`, `catch_unwind`) y `unions`: la lección 24 cubre lo esencial para reconocer y encapsular `unsafe`.
- **Frameworks web** (axum, actix-web), serialización con serde en detalle y bases de datos (sqlx): se apoyan en todo lo de esta ruta; en Forja, el diseño de APIs está en la ruta de APIs y HTTP, y el despliegue con contenedores en la de Docker.
- **Fuzzing** (`cargo fuzz`), `cargo vet`, `cargo geiger` y OpenTelemetry: se nombran herramientas vecinas (proptest, Miri, cargo audit/deny, tracing) y el resto queda como siguiente paso.
