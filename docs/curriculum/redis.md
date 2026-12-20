# Redis desde cero

**Para quién:** personas que programan (idealmente en JavaScript o Node.js) y nunca usaron Redis ni otra base de datos en memoria.  
**Al terminar vas a poder:** elegir la estructura de datos de Redis adecuada para un problema (contador, perfil, cola, ranking, visitantes únicos); usar Redis desde tu app como caché con TTL, invalidación y protección contra estampidas; coordinar procesos con operaciones atómicas, scripts, colas con streams, rate limiting y locks; y operar Redis en producción con persistencia, alta disponibilidad, seguridad, métricas y tests.  
**Antes conviene:** Fundamentos de programación, JavaScript (o Node.js) y, para instalarlo en local, la primera parte de Docker.  
**Duración estimada:** 3 horas (185 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `redis-que-es-y-por-que-es-rapido` Qué es Redis y por qué es tan rápido | Al terminar vas a poder explicar qué problema resuelve Redis, por qué responde tan rápido y para qué datos no conviene usarlo. | 7 | — |
| 2 | `redis-primeros-comandos` Instala Redis y habla con él | Al terminar vas a poder levantar Redis en tu computadora, guardar y leer claves con `redis-cli` y nombrarlas con una convención clara. | 8 | — |

### Los tipos de datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 3 | `redis-strings-y-contadores` Strings y contadores atómicos | Al terminar vas a poder guardar valores simples y construir un contador que no pierde sumas aunque muchos usuarios escriban a la vez. | 7 | — |
| 4 | `redis-hashes-objetos-con-campos` Hashes: objetos con campos | Al terminar vas a poder modelar un objeto (un usuario, un carrito) como hash y decidir cuándo conviene un hash y cuándo JSON en un string. | 7 | — |
| 5 | `redis-listas-colas-y-ultimos-n` Listas: colas y «los últimos N» | Al terminar vas a poder usar una lista para guardar los últimos N eventos y como cola simple de trabajos. | 7 | — |
| 6 | `redis-sets-pertenencia-y-conjuntos` Sets: ¿está o no está? | Al terminar vas a poder usar un set para registrar elementos únicos y calcular intersecciones como «amigos en común». | 7 | — |
| 7 | `redis-sorted-sets-rankings` Sorted sets: rankings y orden por tiempo | Al terminar vas a poder construir un ranking con sorted sets y usar timestamps como score para trabajar con ventanas de tiempo. | 8 | `redis-leaderboard-sorted-set` |
| 8 | `redis-bitmaps-e-hyperloglog` Contar millones con poca memoria | Al terminar vas a poder elegir entre set, sorted set, bitmap e HyperLogLog según la pregunta que necesitas responder. | 7 | — |

### Redis en tu aplicación
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `redis-clientes-desde-tu-app` Conectar tu app a Redis | Al terminar vas a poder conectar una app de Node.js a Redis con un único cliente reutilizable y agrupar comandos con pipelining. | 7 | — |
| 10 | `redis-expiracion-con-ttl` Expiración: datos con fecha de vencimiento | Al terminar vas a poder darle un tiempo de vida a una clave, leer su TTL y evitar el error típico que vuelve eterna una sesión. | 8 | `redis-comandos-sesion-de-usuario`, `redis-mini-interprete-de-comandos` |
| 11 | `redis-memoria-llena-y-eviction` Cuando se llena la memoria: eviction | Al terminar vas a poder elegir la política de `maxmemory` correcta para una caché y para datos que no se pueden perder. | 7 | `redis-cache-lru-con-ttl` |
| 12 | `redis-cache-aside` Tu primera caché: cache-aside | Al terminar vas a poder implementar cache-aside, invalidar al escribir y comparar este patrón con write-through y write-behind. | 8 | — |
| 13 | `redis-estampida-de-cache` La estampida: cuando expira la clave más leída | Al terminar vas a poder explicar qué es una estampida de caché y proteger una clave popular con un lock, jitter o stale-while-revalidate. | 8 | — |

### Operaciones atómicas y mensajería
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 14 | `redis-transacciones-multi-y-watch` Transacciones: MULTI, EXEC y WATCH | Al terminar vas a poder agrupar comandos con `MULTI/EXEC`, saber qué no garantiza y usar `WATCH` para «leer, decidir y escribir». | 8 | — |
| 15 | `redis-scripts-lua-y-functions` Scripts Lua y Functions | Al terminar vas a poder leer y escribir un script Lua corto que lee, decide y escribe de forma atómica en el servidor. | 8 | — |
| 16 | `redis-pub-sub` Pub/Sub: avisos en tiempo real | Al terminar vas a poder publicar y recibir mensajes con Pub/Sub y decidir cuándo perder un mensaje es aceptable. | 7 | — |
| 17 | `redis-streams-y-consumer-groups` Streams: colas que no pierden mensajes | Al terminar vas a poder armar una cola fiable con streams y consumer groups: leer, confirmar y rescatar mensajes de un worker caído. | 9 | `redis-comandos-streams-consumer-group` |
| 18 | `redis-rate-limiting` Rate limiting: frenar a quien pide demasiado | Al terminar vas a poder implementar un límite de peticiones de ventana fija y de ventana deslizante, y elegir entre ellos. | 8 | `redis-rate-limiter-ventana-deslizante` |
| 19 | `redis-locks-distribuidos` Locks distribuidos sin sorpresas | Al terminar vas a poder adquirir y liberar un lock de forma segura y explicar cuándo un lock de Redis no alcanza. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `redis-persistencia-snapshots-y-aof` Persistencia: que un reinicio no borre todo | Al terminar vas a poder elegir entre RDB, AOF o ambos según cuántos datos puedes perder, y planear backups que funcionen. | 8 | — |
| 21 | `redis-alta-disponibilidad-y-cluster` Réplicas, Sentinel y Cluster | Al terminar vas a poder decidir si un proyecto necesita réplicas con Sentinel o Redis Cluster, y diseñar claves que funcionen en un clúster. | 9 | — |
| 22 | `redis-seguridad-red-acl-y-tls` Seguridad: red, usuarios y TLS | Al terminar vas a poder proteger un Redis con red privada, un usuario ACL por servicio y TLS, y conectar tu app de forma segura. | 8 | — |
| 23 | `redis-memoria-y-observabilidad` Rendimiento: memoria, latencia y métricas | Al terminar vas a poder encontrar big keys, hot keys y comandos lentos, y elegir las métricas que conviene vigilar. | 8 | — |
| 24 | `redis-testing-despliegue-y-errores-comunes` Tests, despliegue y errores comunes | Al terminar vas a poder testear código que usa Redis contra un Redis real, elegir cómo desplegarlo y revisar una lista de errores típicos antes de salir a producción. | 8 | — |

## Ruta rápida
Si ya usaste Redis como caché simple (`GET`/`SET` con expiración) desde una app, empieza en `redis-cache-aside`: desde ahí se cubren los patrones de caché, la atomicidad, la mensajería y la operación en producción, que es donde suelen aparecer los problemas reales. Si dudas con algún tipo de dato, vuelve al módulo «Los tipos de datos».

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `redis-modelo-mental-e-instalacion` | `redis-que-es-y-por-que-es-rapido` (modelo mental) y `redis-primeros-comandos` (instalación, claves); clientes en `redis-clientes-desde-tu-app` |
| `redis-strings-hashes-y-listas` | `redis-strings-y-contadores`, `redis-hashes-objetos-con-campos`, `redis-listas-colas-y-ultimos-n` |
| `redis-sets-sorted-sets-y-probabilisticos` | `redis-sets-pertenencia-y-conjuntos`, `redis-sorted-sets-rankings`, `redis-bitmaps-e-hyperloglog` |
| `redis-expiracion-y-politicas-de-eviction` | `redis-expiracion-con-ttl`, `redis-memoria-llena-y-eviction` |
| `redis-patrones-de-cache` | `redis-cache-aside`, `redis-estampida-de-cache` |
| `redis-pub-sub-y-streams` | `redis-pub-sub`, `redis-streams-y-consumer-groups` |
| `redis-transacciones-y-scripts-lua` | `redis-transacciones-multi-y-watch` (incluye pipelining), `redis-scripts-lua-y-functions` |
| `redis-persistencia-rdb-y-aof` | `redis-persistencia-snapshots-y-aof` |
| `redis-replicacion-sentinel-y-cluster` | `redis-alta-disponibilidad-y-cluster` |
| `redis-rate-limiting-y-locks-distribuidos` | `redis-rate-limiting`, `redis-locks-distribuidos` |
| `redis-optimizacion-de-memoria-y-observabilidad` | `redis-memoria-y-observabilidad` |
| `redis-seguridad-acl-tls-y-modo-protegido` | `redis-seguridad-red-acl-y-tls` |

## Fuera de alcance
- **Redis Query Engine, búsqueda vectorial, JSON y series temporales** (incluidos en Redis 8): se mencionan, pero merecen su propia ruta. Para búsqueda vectorial aplicada, mira la ruta de RAG.
- **Operar Redis Cluster a mano** (resharding, reparación de nodos): en la mayoría de los equipos lo hace un servicio gestionado; la ruta explica lo necesario para diseñar claves y entender errores.
- **Kafka y colas dedicadas**: se compara con streams para saber cuándo dar el salto, sin enseñarlo.
- **Clientes de otros lenguajes en detalle**: los ejemplos usan Node.js (`node-redis` 5); los conceptos y comandos son los mismos en Python, Java o Go.
