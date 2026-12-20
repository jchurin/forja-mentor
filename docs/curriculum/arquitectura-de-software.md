# Arquitectura de software desde cero

**Para quién:** personas que ya programan (idealmente en TypeScript o JavaScript) y escribieron apps pequeñas, pero
nunca pensaron en cómo organizar el código para que siga siendo fácil de cambiar cuando crece y lo tocan varias
personas.  
**Al terminar vas a poder:**
- Detectar acoplamiento y responsabilidades mezcladas en un código real y separarlas aplicando SOLID con criterio.
- Reconocer cuándo usar Strategy, Factory, Adapter, Decorator, Observer y Repository, y escribirlos en TypeScript moderno.
- Organizar una aplicación en capas o con puertos y adaptadores, cablearla en una raíz de composición y modelar su dominio.
- Decidir entre monolito modular y microservicios según el equipo, el dominio y la madurez operativa.
- Trabajar en un equipo real: proteger las fronteras con tests y reglas automáticas, validar en los bordes, cuidar el
  rendimiento, registrar decisiones en ADR y evolucionar un sistema sin reescribirlo.

**Antes conviene:** Fundamentos de programación y TypeScript (los ejemplos usan clases, interfaces y funciones).
Ayuda haber hecho HTTP y APIs y Testing.  
**Duración estimada:** 160 minutos (unas 2 horas y 40 minutos).

Los ejemplos están en TypeScript porque es legible para quien viene de casi cualquier lenguaje, pero cada idea se
explica sin atarla al lenguaje: vale igual para Java, C#, Python o Go.

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `arquitectura-que-es-la-arquitectura` Qué es la arquitectura de software | Al terminar vas a poder explicar qué es la arquitectura de un sistema y distinguir una decisión de arquitectura de una de detalle. | 6 | — |
| 2 | `arquitectura-acoplamiento-y-cohesion` Acoplamiento y cohesión | … reconocer en un código cuándo dos partes están demasiado acopladas y cuándo un módulo tiene poca cohesión. | 7 | — |

### Principios SOLID
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 3 | `arquitectura-responsabilidad-unica` Responsabilidad única | … separar una clase que cambia por varios motivos en piezas que cambian por uno solo. | 7 | — |
| 4 | `arquitectura-abierto-cerrado` Abierto a extender, cerrado a modificar | … reemplazar un `switch` que crece con cada caso nuevo por implementaciones intercambiables. | 7 | — |
| 5 | `arquitectura-sustitucion-de-liskov` Sustitución de Liskov y composición | … detectar una herencia que rompe expectativas y reemplazarla por composición. | 7 | — |
| 6 | `arquitectura-segregacion-de-interfaces` Interfaces pequeñas | … dividir una interfaz demasiado grande en interfaces que cada cliente usa completas. | 6 | — |
| 7 | `arquitectura-inversion-de-dependencias` Inversión e inyección de dependencias | … hacer que la lógica de negocio dependa de una interfaz propia y recibir la implementación desde afuera. | 8 | — |

### Patrones de diseño
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 8 | `arquitectura-patron-strategy-y-factory` Strategy y Factory | … elegir un comportamiento en tiempo de ejecución con Strategy y centralizar su creación con una Factory. | 7 | — |
| 9 | `arquitectura-patron-adapter-y-decorator` Adapter y Decorator | … envolver una librería externa con un adaptador y sumar caché o reintentos con un decorador. | 8 | — |
| 10 | `arquitectura-patron-observer-y-eventos` Observer y eventos | … desacoplar quien avisa que algo pasó de quienes reaccionan, usando eventos. | 7 | — |
| 11 | `arquitectura-patron-repository` Repository | … esconder el acceso a datos detrás de una interfaz con lenguaje del negocio. | 7 | — |

### Organizar una aplicación
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `arquitectura-capas-de-una-aplicacion` Las capas de una aplicación | … ubicar cada pieza de código en presentación, aplicación, dominio o infraestructura. | 7 | — |
| 13 | `arquitectura-hexagonal-puertos-y-adaptadores` Arquitectura hexagonal y limpia | … aplicar la regla de dependencias con puertos y adaptadores para que el dominio no dependa de nada externo. | 8 | — |
| 14 | `arquitectura-raiz-de-composicion` La raíz de composición y las carpetas | … cablear toda la aplicación en un solo lugar y organizar las carpetas por funcionalidad. | 7 | — |
| 15 | `arquitectura-modelar-el-dominio` Modelar el dominio | … escribir entidades y objetos de valor que protegen sus reglas y usar el lenguaje del negocio en el código. | 8 | — |

### Cuando el sistema crece
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `arquitectura-monolito-modular` Monolito y monolito modular | … explicar las ventajas reales de un monolito y dividirlo en módulos con fronteras estrictas. | 8 | — |
| 17 | `arquitectura-microservicios-y-sus-costos` Microservicios y lo que cuestan | … decidir si un equipo necesita microservicios y reconocer un monolito distribuido. | 8 | — |

### En un equipo real
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `arquitectura-testear-la-arquitectura` Testear la arquitectura | … elegir qué probar en cada capa y hacer que una herramienta impida romper las fronteras. | 8 | — |
| 19 | `arquitectura-seguridad-fronteras-de-confianza` Seguridad en las fronteras | … decidir dónde validar datos y dónde comprobar permisos en una app con capas. | 7 | — |
| 20 | `arquitectura-rendimiento-y-abstracciones` Rendimiento sin romper el diseño | … detectar cuándo una abstracción esconde un problema de rendimiento (como N+1) y resolverlo sin romper capas. | 7 | — |
| 21 | `arquitectura-decisiones-y-adr` Decidir y dejarlo por escrito: ADR | … comparar opciones por atributos de calidad y registrar la decisión en un ADR corto. | 7 | — |
| 22 | `arquitectura-errores-comunes-y-evolucion` Errores comunes y cómo evolucionar | … reconocer los errores de arquitectura más comunes y mejorar un sistema de a poco, sin reescribirlo. | 8 | — |

## Ruta rápida
Si ya conoces SOLID y los patrones clásicos, empieza en `arquitectura-capas-de-una-aplicacion`: desde ahí se arma la
estructura completa de una aplicación (capas, puertos y adaptadores, raíz de composición, dominio) y siguen las
decisiones de equipo y de producción.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `principios-solid-con-ejemplos` | Dividida en lecciones 3 a 7; redirige a `arquitectura-responsabilidad-unica`. El "usar SOLID con criterio" quedó en la 22. |
| `arquitectura-en-capas-y-arquitectura-limpia` | Dividida en 12, 13 y 14; redirige a `arquitectura-hexagonal-puertos-y-adaptadores`. |
| `patrones-de-diseno-que-si-vas-a-usar` | Dividida en 8 a 11; redirige a `arquitectura-patron-strategy-y-factory`. Builder, Middleware y Singleton se mencionan en la 8 y la 9. |
| `monolito-vs-microservicios` | Dividida en 16 y 17; redirige a `arquitectura-monolito-modular`. |

Temas nuevos respecto de la versión anterior: acoplamiento y cohesión, composición sobre herencia, modelado del
dominio (entidades, objetos de valor, contextos), testing de fronteras, seguridad y rendimiento en la arquitectura,
atributos de calidad y ADR, deuda técnica y el patrón estrangulador.

## Fuera de alcance
- **Escalar sistemas distribuidos** (balanceo, caché distribuida, réplicas, colas a escala): ruta Diseño de sistemas.
- **Domain-Driven Design completo** (agregados en profundidad, mapas de contextos, event sourcing, CQRS): se
  presentan las ideas base en la lección 15; el resto requiere una ruta propia.
- **Orquestación e infraestructura** para desplegar microservicios: rutas Docker, Kubernetes y AWS.
- **Técnicas de testing** en sí (dobles de prueba, integración, e2e): ruta Testing.
- **Ejercicios de código:** la habilidad no tiene ejercicios todavía, así que ninguna lección tiene `practice`.
