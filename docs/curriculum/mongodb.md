# MongoDB de cero a producción

**Para quién:** personas que programan un poco (saben qué es un objeto o un JSON) y nunca usaron MongoDB, o lo usaron copiando consultas sin entender por qué funcionaban. No hace falta experiencia previa con bases de datos: cada término se explica desde cero.  
**Al terminar vas a poder:** modelar los datos de una app real decidiendo qué embeber y qué referenciar; consultar, actualizar y borrar documentos sin las trampas típicas de arrays, tipos y filtros vacíos; crear los índices que una consulta necesita y comprobarlo con `explain`; armar reportes con el aggregation pipeline; usar MongoDB desde Node.js (driver oficial y Mongoose) con transacciones, seguridad, tests, respaldos y una configuración lista para producción.  
**Antes conviene:** Fundamentos de programación y JavaScript desde cero (objetos, arrays, `async/await`). Node.js ayuda para el módulo «Desde tu aplicación». SQL y bases de datos relacionales es útil para comparar, pero no es obligatorio.  
**Duración estimada:** 3 horas y 19 minutos (199 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `mongodb-que-es-una-base-de-documentos` Qué es MongoDB y por qué documentos | Al terminar vas a poder explicar qué es una base de documentos, cómo se organiza en bases, colecciones y documentos, y cuándo encaja MongoDB. | 7 | — |
| 2 | `mongodb-tu-entorno-docker-y-mongosh` Tu entorno: Docker y mongosh | Al terminar vas a poder levantar MongoDB en tu compu, conectarte con `mongosh` y guardar y leer tu primer documento. | 7 | — |
| 3 | `mongodb-bson-y-tipos-de-datos` BSON: los tipos que importan | Al terminar vas a poder elegir el tipo correcto para fechas, dinero, enteros e ids, y evitar el bug de mezclar tipos en un campo. | 8 | — |

### Consultar y modificar datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 4 | `mongodb-buscar-documentos` Buscar documentos: filtros, proyección y orden | Al terminar vas a poder escribir un `find` con operadores de comparación, elegir los campos que vuelven, ordenar y limitar. | 8 | — |
| 5 | `mongodb-filtros-combinados-y-campos-anidados` Filtros combinados y campos anidados | Al terminar vas a poder combinar condiciones con `$or` e `$in`, consultar subdocumentos con notación de punto y distinguir `null` de un campo ausente. | 8 | — |
| 6 | `mongodb-consultas-sobre-arrays` Consultas sobre arrays y `$elemMatch` | Al terminar vas a poder consultar arrays de valores y de subdocumentos sin caer en la trampa de las condiciones que cumplen elementos distintos. | 9 | `mongodb-filtro-de-catalogo`, `mongodb-mini-query-matcher` |
| 7 | `mongodb-actualizar-y-borrar` Actualizar y borrar sin sorpresas | Al terminar vas a poder modificar campos con operadores de actualización, descontar stock de forma atómica y borrar sin arrasar la colección. | 8 | — |
| 8 | `mongodb-arrays-upserts-y-escrituras-en-lote` Arrays, upserts y escrituras en lote | Al terminar vas a poder agregar y quitar elementos de arrays, usar upsert y `findOneAndUpdate`, y cargar miles de cambios con `bulkWrite`. | 8 | — |

### Diseñar el modelo
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `mongodb-embeber-o-referenciar` Embeber o referenciar | Al terminar vas a poder decidir, relación por relación, si embeber o referenciar, y detectar el antipatrón del array sin límite. | 9 | — |
| 10 | `mongodb-patrones-de-modelado` Patrones de modelado que se repiten | Al terminar vas a poder aplicar referencia extendida, subconjunto, valor calculado, bucket (y colecciones time series), atributos y versión de esquema. | 9 | — |
| 11 | `mongodb-validar-documentos-con-jsonschema` Validar documentos con `$jsonSchema` | Al terminar vas a poder escribir un validador, elegir nivel y acción de validación y endurecer reglas sobre datos existentes sin romper nada. | 9 | `mongodb-validador-jsonschema` |

### Consultas rápidas: índices
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `mongodb-indices-por-que-y-como` Índices: por qué y cómo, con `explain` | Al terminar vas a poder crear un índice, comprobar con `explain` si una consulta lo usa y leer COLLSCAN, IXSCAN y los documentos examinados. | 8 | — |
| 13 | `mongodb-indices-compuestos-y-regla-esr` Índices compuestos y la regla ESR | Al terminar vas a poder ordenar los campos de un índice compuesto con la regla ESR y saber qué consultas sirve por prefijo. | 8 | `mongodb-indice-compuesto-esr` |
| 14 | `mongodb-indices-especiales-y-su-costo` Índices especiales y lo que cuestan | Al terminar vas a poder usar índices únicos, TTL, parciales, multikey y de texto, y medir cuáles sobran con `$indexStats`. | 9 | — |

### Informes con el aggregation pipeline
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `mongodb-pipeline-primeros-pasos` El aggregation pipeline: filtrar, agrupar, ordenar | Al terminar vas a poder armar un pipeline con `$match`, `$group`, `$sort`, `$limit` y `$project` para responder una pregunta de negocio. | 8 | `mongodb-etapa-group` |
| 16 | `mongodb-pipeline-arrays-y-lookup` Pipeline con arrays, `$lookup` y materialización | Al terminar vas a poder desarmar arrays con `$unwind`, unir colecciones con `$lookup`, ordenar las etapas para que sean rápidas y guardar reportes con `$merge`. | 9 | `mongodb-pipeline-top-clientes` |

### Desde tu aplicación
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `mongodb-driver-oficial-de-node` El driver oficial desde Node.js | Al terminar vas a poder conectar una app Node con un único `MongoClient`, tipar colecciones con TypeScript y configurar timeouts y proyecciones. | 8 | — |
| 18 | `mongodb-mongoose-y-odms` Mongoose y otros ODMs | Al terminar vas a poder definir un modelo de Mongoose y evitar sus trampas: `lean`, `populate` en listados, `runValidators` y `autoIndex`. | 8 | — |
| 19 | `mongodb-transacciones-multidocumento` Transacciones multidocumento | Al terminar vas a poder decidir cuándo hace falta una transacción y escribirla con `withTransaction` pasando la sesión a cada operación. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `mongodb-replica-sets-y-write-concern` Replica sets, write concern y read concern | Al terminar vas a poder explicar cómo un replica set sobrevive a la caída de un servidor y elegir write concern, read concern y read preference. | 9 | — |
| 21 | `mongodb-sharding-y-clave-de-shard` Sharding y la clave de shard | Al terminar vas a poder explicar cómo el sharding reparte datos, evaluar una clave de shard y decidir si todavía no lo necesitas. | 8 | — |
| 22 | `mongodb-seguridad-e-inyeccion-nosql` Seguridad: acceso, roles e inyección NoSQL | Al terminar vas a poder cerrar el acceso de red, dar a la app un usuario de mínimo privilegio y defender tus filtros de la inyección NoSQL. | 9 | — |
| 23 | `mongodb-testing-migraciones-y-despliegue` Tests, migraciones y despliegue | Al terminar vas a poder probar tu código contra un MongoDB real y desechable, versionar índices y validadores como migraciones y desplegar con la conexión correcta. | 8 | — |
| 24 | `mongodb-rendimiento-respaldos-y-errores-comunes` Rendimiento, respaldos y errores comunes | Al terminar vas a poder encontrar consultas lentas, paginar sin `skip`, planificar respaldos que se pueden restaurar y repasar los errores típicos antes de salir a producción. | 9 | — |

## Ruta rápida
Si ya usaste MongoDB para un CRUD (sabes `find`, `updateOne` y qué es un documento), empieza en `mongodb-embeber-o-referenciar`: desde ahí la ruta cubre lo que separa un prototipo de un sistema real (modelado, validación, índices, pipeline, driver, transacciones, replicación, sharding, seguridad, tests, rendimiento y respaldos). Si alguna vez una consulta sobre un array te devolvió documentos «de más», haz antes la lección 6.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `mongodb-modelo-de-documentos-y-bson` | `mongodb-que-es-una-base-de-documentos` (modelo), `mongodb-tu-entorno-docker-y-mongosh` (entorno) y `mongodb-bson-y-tipos-de-datos` (tipos) |
| `mongodb-crud-y-operadores-de-consulta` | `mongodb-buscar-documentos`, `mongodb-filtros-combinados-y-campos-anidados`, `mongodb-consultas-sobre-arrays`, `mongodb-actualizar-y-borrar` y `mongodb-arrays-upserts-y-escrituras-en-lote` |
| `mongodb-diseno-de-esquemas-embeber-o-referenciar` | `mongodb-embeber-o-referenciar` y `mongodb-patrones-de-modelado` |
| `mongodb-indices-y-explain` | `mongodb-indices-por-que-y-como`, `mongodb-indices-compuestos-y-regla-esr` y `mongodb-indices-especiales-y-su-costo` |
| `mongodb-aggregation-pipeline` | `mongodb-pipeline-primeros-pasos` y `mongodb-pipeline-arrays-y-lookup` |
| `mongodb-validacion-de-esquemas` | `mongodb-validar-documentos-con-jsonschema` |
| `mongodb-drivers-y-odms` | `mongodb-driver-oficial-de-node` y `mongodb-mongoose-y-odms` |
| `mongodb-transacciones-y-consistencia` | `mongodb-transacciones-multidocumento` (transacciones) y `mongodb-replica-sets-y-write-concern` (write/read concern) |
| `mongodb-replica-sets-y-sharding` | `mongodb-replica-sets-y-write-concern` y `mongodb-sharding-y-clave-de-shard` |
| `mongodb-seguridad-autenticacion-roles-e-inyeccion` | `mongodb-seguridad-e-inyeccion-nosql` |
| `mongodb-rendimiento-y-operacion` | `mongodb-rendimiento-respaldos-y-errores-comunes` (y tests/despliegue en `mongodb-testing-migraciones-y-despliegue`) |

Redirecciones (`legacySlugs`): cada slug anterior apunta a la primera lección de su fila.

## Fuera de alcance
- **Atlas Search y Vector Search** (búsqueda de texto completo avanzada y búsqueda por similitud para IA): se mencionan como siguiente paso en la lección de índices especiales; la búsqueda vectorial y RAG se ven en las rutas de IA de Forja (RAG y apps con LLMs).
- **Operación de clústeres a mano** (instalar `mongod` en servidores propios, Ops Manager, configurar config servers y mongos uno por uno): hoy la mayoría de los equipos usa Atlas u operadores de Kubernetes; la ruta explica los conceptos para entender y diagnosticar, no la instalación paso a paso.
- **Change streams en profundidad**: se mencionan como forma de propagar datos duplicados; su uso detallado queda para cuando la persona ya domine el driver.
- **Drivers de otros lenguajes** (PyMongo, Java, C#, Go): las ideas son las mismas; la ruta usa Node.js porque es el ecosistema más común con MongoDB, y se nombran las equivalencias en la lección del driver.
- **Cifrado consultable (Queryable Encryption) paso a paso**: se explica qué es y cuándo considerarlo, sin la configuración de claves, que depende del proveedor.
