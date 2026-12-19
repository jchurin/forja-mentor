# Diseño de sistemas desde cero

**Para quién:** personas que ya programan una app sencilla (un backend con una base de datos) y nunca pensaron qué
pasa cuando la usan miles o millones de personas. También para quien prepara entrevistas de diseño de sistemas y
quiere entender las ideas, no memorizar diagramas.  
**Al terminar vas a poder:**
- Convertir un pedido ambiguo («diseña un chat») en requisitos claros, estimaciones de capacidad y una API.
- Elegir cómo escalar cada parte de un sistema: servidores sin estado, balanceadores, caché, CDN, réplicas y particiones.
- Desacoplar servicios con colas y eventos sin perder ni duplicar trabajo (idempotencia, outbox, reintentos).
- Diseñar para producción: resiliencia ante fallas, observabilidad, seguridad, pruebas de carga y despliegues sin caídas.
- Defender cada decisión con la fórmula «elijo X porque priorizamos Y, a costa de Z», en una entrevista o en un documento de diseño.

**Antes conviene:** Fundamentos de programación y HTTP y APIs (`apis`). Ayuda haber usado una base de datos SQL
(SQL y bases de datos relacionales).  
**Duración estimada:** 163 minutos (unas 2 horas y 45 minutos).

Los ejemplos de código usan TypeScript y pseudocódigo corto porque la ruta es de conceptos: cada idea vale igual en
cualquier lenguaje o nube.

## Temario

### Primeros pasos: pensar como diseñador
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `diseno-sistemas-que-es-disenar-un-sistema` Qué es diseñar un sistema | … explicar qué piezas tiene un sistema web y seguir un método de cinco pasos ante un problema abierto. | 7 | — |
| 2 | `diseno-sistemas-requisitos-y-alcance` Requisitos y alcance | … separar requisitos funcionales y no funcionales y dejar explícito lo que queda fuera. | 7 | — |
| 3 | `diseno-sistemas-estimaciones-de-capacidad` Estimaciones de capacidad | … estimar pedidos por segundo y almacenamiento en orden de magnitud y sacar conclusiones de diseño. | 8 | — |
| 4 | `diseno-sistemas-latencia-y-percentiles` Latencia, throughput y percentiles | … distinguir latencia de throughput y leer el p50 y el p99 de un servicio. | 7 | — |
| 5 | `diseno-sistemas-disponibilidad-y-puntos-de-falla` Disponibilidad y puntos únicos de falla | … traducir «nueves» a tiempo de caída, definir un SLO y encontrar puntos únicos de falla. | 7 | — |

### Escalar la aplicación
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `diseno-sistemas-escalado-vertical-y-horizontal` Escalar vertical u horizontalmente | … decidir entre una máquina más grande o más máquinas y explicar por qué hacen falta servidores sin estado. | 7 | — |
| 7 | `diseno-sistemas-balanceo-de-carga` Balanceo de carga | … elegir un algoritmo de reparto y configurar health checks de liveness y readiness. | 7 | — |
| 8 | `diseno-sistemas-cache-cache-aside` Caché: guardar lo que ya calculaste | … ubicar las capas de caché y escribir el patrón cache-aside con TTL. | 7 | — |
| 9 | `diseno-sistemas-invalidacion-de-cache` Invalidar la caché sin servir datos viejos | … elegir entre TTL, borrado y claves versionadas, evitar la estampida y decidir qué no cachear. | 8 | — |
| 10 | `diseno-sistemas-cdn-y-archivos-estaticos` CDN y almacenamiento de archivos | … servir archivos estáticos y subidas desde un almacenamiento de objetos y una CDN. | 7 | — |

### Datos a escala
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `diseno-sistemas-elegir-la-base-de-datos` Elegir la base de datos | … elegir entre relacional, documental y clave-valor según los patrones de acceso. | 8 | — |
| 12 | `diseno-sistemas-replicacion` Replicación: copias de tus datos | … explicar líder-seguidores, replicación síncrona y asíncrona y el problema de leer lo que escribiste. | 7 | — |
| 13 | `diseno-sistemas-particionado` Particionado (sharding) | … elegir una clave de particionado y reconocer un shard caliente. | 8 | — |
| 14 | `diseno-sistemas-cap-y-consistencia` CAP y modelos de consistencia | … decidir si una parte del sistema debe priorizar consistencia o disponibilidad (CAP y PACELC). | 7 | — |

### Comunicación entre servicios
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `diseno-sistemas-disenar-la-api` Diseñar la API del sistema | … definir las operaciones principales, paginar con cursor y elegir entre REST, WebSocket y gRPC. | 7 | — |
| 16 | `diseno-sistemas-colas-y-eventos` Colas, eventos y trabajo asíncrono | … sacar trabajo del camino crítico y elegir entre cola de trabajo, pub/sub y log de eventos. | 7 | — |
| 17 | `diseno-sistemas-entrega-e-idempotencia` Garantías de entrega e idempotencia | … escribir un consumidor idempotente y usar outbox y dead letter queues. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `diseno-sistemas-resiliencia` Resiliencia: timeouts, reintentos y circuit breakers | … evitar que la falla de un servicio tumbe a los demás. | 8 | — |
| 19 | `diseno-sistemas-observabilidad` Observabilidad: métricas, logs y trazas | … elegir qué medir en un sistema distribuido y alertar por síntomas. | 7 | — |
| 20 | `diseno-sistemas-seguridad-en-el-diseno` Seguridad en el diseño | … ubicar autenticación, rate limiting, cifrado y secretos en un diagrama. | 7 | — |
| 21 | `diseno-sistemas-pruebas-de-carga-y-despliegues` Pruebas de carga y despliegues sin caídas | … verificar la capacidad con una prueba de carga y desplegar con canary y migraciones compatibles. | 8 | — |
| 22 | `diseno-sistemas-caso-practico-acortador-de-urls` Caso práctico: un acortador de URLs | … aplicar el método completo a un problema clásico y evitar los errores comunes. | 9 | — |

## Ruta rápida
Si ya trabajaste con servidores detrás de un balanceador y usaste caché, empieza en
**`diseno-sistemas-elegir-la-base-de-datos`** (lección 11): desde ahí la ruta se ocupa de lo que más cuesta a escala
(datos distribuidos, consistencia, colas y producción). Si preparas una entrevista, repasa antes las lecciones 1–3.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `diseno-de-sistemas-como-abordar-un-problema` | `diseno-sistemas-que-es-disenar-un-sistema` (método), más requisitos (2), estimaciones (3) y API (15) |
| `diseno-de-sistemas-escalabilidad-y-balanceo-de-carga` | `diseno-sistemas-escalado-vertical-y-horizontal` y `diseno-sistemas-balanceo-de-carga` |
| `diseno-de-sistemas-cache` | `diseno-sistemas-cache-cache-aside` e `diseno-sistemas-invalidacion-de-cache` |
| `diseno-de-sistemas-bases-de-datos-a-escala` | `diseno-sistemas-replicacion`, `diseno-sistemas-particionado` y `diseno-sistemas-cap-y-consistencia` |
| `diseno-de-sistemas-colas-y-eventos` | `diseno-sistemas-colas-y-eventos` y `diseno-sistemas-entrega-e-idempotencia` |
| `diseno-de-sistemas-caso-practico-acortador-de-urls` | `diseno-sistemas-caso-practico-acortador-de-urls` |

Temas nuevos respecto de la versión anterior: latencia y percentiles, disponibilidad y SLO, CDN y almacenamiento de
objetos, elección de base de datos, diseño de API, resiliencia, observabilidad, seguridad, pruebas de carga y
despliegues.

## Fuera de alcance
- **Arquitectura interna del código** (capas, módulos, microservicios frente a monolito como organización del
  equipo): ruta Arquitectura de software.
- **Detalles de un proveedor de nube** (servicios concretos, precios): rutas AWS, Azure y GCP.
- **Algoritmos de consenso por dentro** (Raft, Paxos) y bases de datos de búsqueda o series temporales: se nombran
  solo como herramientas; son temas de especialización.
- **Kubernetes y orquestación**: ruta Kubernetes.
