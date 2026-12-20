# Ruby desde cero

**Para quién:** personas que nunca usaron Ruby (o que recién empiezan a programar) y quieren escribir scripts, herramientas y backends con Ruby, o sumarse a un equipo que mantiene una aplicación Ruby on Rails.  
**Al terminar vas a poder:**
- escribir Ruby idiomático: objetos que reciben mensajes, bloques, `Enumerable`, hashes con símbolos y pattern matching;
- modelar un dominio con clases, módulos, objetos de valor (`Data`) y una jerarquía de excepciones propia;
- organizar un proyecto con Bundler, leer la «magia» de una gem o de Rails (metaprogramación) y elegir entre threads, fibers, procesos y Ractors;
- testear con Minitest y RSpec, evitar las vulnerabilidades típicas de Ruby y Rails y medir antes de optimizar;
- desplegar una app Ruby y reconocer los errores más comunes de principiante.

**Antes conviene:** Fundamentos de programación (recomendado, no obligatorio). Para la última parte ayudan Git y colaboración, y SQL y bases de datos relacionales.  
**Duración estimada:** 3 horas y 9 minutos (189 minutos).

Versión de referencia: Ruby 4.0 (diciembre de 2025). Todo lo que se enseña funciona desde Ruby 3.4, salvo donde se indica.

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `ruby-que-es-y-primer-programa` Qué es Ruby y tu primer programa | Al terminar vas a poder instalar Ruby con un gestor de versiones, probar código en `irb` y ejecutar tu primer archivo `.rb`. | 7 | — |
| 2 | `ruby-objetos-y-mensajes` Todo es un objeto que recibe mensajes | Al terminar vas a poder explicar qué significa «enviar un mensaje», leer `1 + 2` como `1.+(2)` e interpretar los métodos con `?` y `!`. | 7 | — |
| 3 | `ruby-texto-numeros-y-entrada` Texto, números y leer la entrada | Al terminar vas a poder leer datos de la entrada, convertirlos en números sin sorpresas y mostrar resultados con interpolación y `format`. | 8 | — |
| 4 | `ruby-decisiones-nil-y-verdad` Decisiones: if, case y la verdad según Ruby | Al terminar vas a poder decidir con `if`, `unless` y `case`, predecir qué valores son verdaderos y manejar `nil` con `&.` y `\|\|`. | 7 | — |
| 5 | `ruby-metodos-y-argumentos` Métodos y argumentos | Al terminar vas a poder escribir métodos con valores por defecto y argumentos con nombre, aprovechar el retorno implícito y nombrar con las convenciones de Ruby. | 7 | — |

### Colecciones y bloques
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `ruby-arrays-y-referencias` Arrays: listas y referencias | Al terminar vas a poder crear, leer y modificar arrays y predecir cuándo dos variables apuntan al mismo objeto. | 7 | — |
| 7 | `ruby-hashes-y-simbolos` Hashes y símbolos | Al terminar vas a poder guardar datos por clave en un hash, elegir entre símbolos y cadenas como claves y evitar la trampa de `Hash.new([])`. | 8 | — |
| 8 | `ruby-bloques-y-yield` Bloques y yield | Al terminar vas a poder pasar un bloque a un método, escribir métodos que reciben bloques con `yield` y explicar qué es una closure. | 8 | — |
| 9 | `ruby-enumerable-transformar-colecciones` Enumerable: transformar colecciones | Al terminar vas a poder filtrar, transformar, buscar y ordenar colecciones con `map`, `select`, `sum`, `sort_by` y `filter_map`, sin bucles manuales. | 8 | — |
| 10 | `ruby-agrupar-contar-y-acumular` Agrupar, contar y acumular | Al terminar vas a poder resumir datos con `tally`, `group_by`, `each_with_object` y `reduce`, y ordenar por varios criterios. | 8 | `ruby-frecuencia-de-palabras`, `ruby-resumen-por-categoria` |
| 11 | `ruby-rangos-set-y-lazy` Rangos, Set y evaluación perezosa | Al terminar vas a poder usar rangos y `Set`, cortar secuencias con `slice_when` y procesar datos enormes con `lazy`. | 8 | `ruby-rangos-compactos` |
| 12 | `ruby-procs-y-lambdas` Procs y lambdas: bloques que se guardan | Al terminar vas a poder guardar comportamiento en una lambda, usar `&:metodo` y explicar en qué se diferencian lambdas y procs. | 7 | — |

### Objetos y datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 13 | `ruby-clases-y-objetos` Clases y objetos | Al terminar vas a poder escribir una clase con `initialize`, `attr_reader`, métodos privados y `Comparable`. | 8 | `ruby-cache-lru` |
| 14 | `ruby-modulos-mixins-y-herencia` Módulos, mixins y herencia | Al terminar vas a poder compartir comportamiento con `include`, `extend` y `prepend`, usar `super` sin sorpresas y leer `ancestors`. | 8 | — |
| 15 | `ruby-excepciones-y-errores` Excepciones: cuando algo sale mal | Al terminar vas a poder rescatar errores con `rescue` y `ensure`, crear excepciones propias y reintentar con límite. | 8 | — |
| 16 | `ruby-pattern-matching-case-in` Pattern matching con case/in | Al terminar vas a poder validar y desestructurar hashes, arrays y objetos `Data` con `case/in`, guardas y pin. | 9 | `ruby-comandos-con-pattern-matching` |

### El ecosistema y Ruby avanzado
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `ruby-gems-y-bundler` Gems y Bundler | Al terminar vas a poder declarar dependencias en un `Gemfile`, explicar para qué sirve `Gemfile.lock` y actualizar gems sin romper el proyecto. | 8 | — |
| 18 | `ruby-metaprogramacion-con-criterio` Metaprogramación con criterio | Al terminar vas a poder leer y escribir código que define métodos con `define_method`, entender `method_missing` y decidir cuándo no usar esta magia. | 9 | — |
| 19 | `ruby-threads-y-el-gvl` Threads y el GVL | Al terminar vas a poder decidir cuándo los threads aceleran un programa Ruby y proteger el estado compartido con `Mutex` y `Queue`. | 8 | — |
| 20 | `ruby-fibers-procesos-y-ractors` Fibers, procesos y Ractors | Al terminar vas a poder elegir entre fibers, procesos y Ractors según el tipo de trabajo y explicar sus límites. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `ruby-testing-minitest-y-rspec` Tests con Minitest y RSpec | Al terminar vas a poder escribir tests con Minitest y RSpec, usar dobles solo en los bordes y reproducir un test intermitente con la semilla. | 9 | — |
| 22 | `ruby-seguridad-especifica` Seguridad en Ruby y Rails | Al terminar vas a poder detectar y corregir inyección SQL, inyección de comandos, deserialización insegura y `send` con datos del usuario. | 8 | — |
| 23 | `ruby-rendimiento-medir-y-yjit` Rendimiento: medir, YJIT y N+1 | Al terminar vas a poder medir con `benchmark-ips` y un perfilador, activar YJIT y eliminar consultas N+1. | 8 | — |
| 24 | `ruby-despliegue-y-errores-comunes` Del código a producción | Al terminar vas a poder describir cómo se despliega una app Ruby (Puma, contenedores, CI) y evitar los errores más comunes de un equipo nuevo en Ruby. | 8 | — |

## Ruta rápida
Si ya programas en otro lenguaje, empieza en `ruby-bloques-y-yield`: los bloques y `Enumerable` son lo que más distingue a Ruby, y desde ahí el resto de la ruta (objetos, pattern matching, ecosistema y producción) se apoya en ellos. Antes, repasa en 5 minutos las lecciones 4 (solo `false` y `nil` son falsos) y 7 (símbolos frente a cadenas).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `ruby-todo-es-un-objeto` | Lecciones 1, 2, 3 y 4 → redirige a `ruby-objetos-y-mensajes` |
| `ruby-bloques-procs-y-lambdas` | Lecciones 8 y 12 → redirige a `ruby-bloques-y-yield` |
| `ruby-hashes-simbolos-y-colecciones` | Lecciones 6, 7 y 11 → redirige a `ruby-hashes-y-simbolos` |
| `ruby-enumerable-a-fondo` | Lecciones 9, 10 y 11 → redirige a `ruby-enumerable-transformar-colecciones` |
| `ruby-clases-modulos-y-mixins` | Lecciones 13 y 14 → redirige a `ruby-clases-y-objetos` |
| `ruby-excepciones-y-manejo-de-errores` | `ruby-excepciones-y-errores` |
| `ruby-gems-y-bundler` | Se mantiene el slug (mismo tema, reescrita) |
| `ruby-metaprogramacion` | `ruby-metaprogramacion-con-criterio` |
| `ruby-pattern-matching` | `ruby-pattern-matching-case-in` (con `Data.define`) |
| `ruby-concurrencia-fibers-y-ractors` | Lecciones 19 y 20 → redirige a `ruby-threads-y-el-gvl` |
| `ruby-testing-con-rspec-y-minitest` | `ruby-testing-minitest-y-rspec` |
| `ruby-rails-rendimiento-y-seguridad` | Lecciones 22, 23 y 24 → redirige a `ruby-rendimiento-medir-y-yjit` |

## Fuera de alcance
- **Ruby on Rails a fondo** (modelos, controladores, vistas, migraciones): Forja todavía no tiene una ruta de Rails. Aquí aparece como contexto en seguridad, rendimiento y despliegue, que es donde el código Ruby se pone a prueba.
- **Refinements, `instance_eval` y DSL propios**: se nombran en metaprogramación, pero escribirlos es tarea de autores de librerías.
- **Extensiones en C y Ruby::Box** (aislamiento experimental de Ruby 4.0): demasiado específicos para empezar.
- **Tipos estáticos (RBS, Sorbet)**: útiles en equipos grandes, pero opcionales; se mencionan en la última lección.
