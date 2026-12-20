# SQLite desde cero

**Para quién:** personas que saben un poco de SQL (o están aprendiendo) y nunca usaron SQLite, o la usaron sin entender cómo funciona por dentro: backend con un solo servidor, apps móviles y de escritorio, herramientas de línea de comandos y tests.  
**Al terminar vas a poder:** decidir con argumentos si SQLite sirve para un proyecto; diseñar tablas `STRICT` con claves y restricciones que no dejen pasar datos inválidos; usarla desde Python y Node.js con la configuración de conexión correcta y migraciones versionadas; escribir aplicaciones concurrentes sin `SQLITE_BUSY` gracias a WAL y `BEGIN IMMEDIATE`; acelerar consultas con índices, consultar JSON y buscar texto con FTS5; y operarla en producción con tests, seguridad, backups, replicación y despliegue en un volumen persistente.  
**Antes conviene:** SQL y bases de datos relacionales (para `SELECT`, `JOIN` y `GROUP BY`) y Fundamentos de programación. La ruta explica todo lo propio de SQLite desde cero.  
**Duración estimada:** 3 horas y 1 minuto (181 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `sqlite-que-es-una-base-embebida` Qué es SQLite: una base de datos en un archivo | Al terminar vas a poder explicar en qué se diferencia SQLite de una base cliente-servidor como PostgreSQL y qué significa que sea «embebida». | 7 | — |
| 2 | `sqlite-tu-primera-base-con-la-cli` Tu primera base con la CLI `sqlite3` | Al terminar vas a poder crear una base, una tabla y consultar datos con la CLI, y usar sus comandos con punto más útiles. | 7 | — |
| 3 | `sqlite-cuando-usarla-y-cuando-no` Cuándo usar SQLite (y cuándo no) | Al terminar vas a poder decidir si SQLite encaja en un proyecto concreto y reconocer los escenarios que la ponen en riesgo. | 7 | — |

### Diseñar tablas
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 4 | `sqlite-tipos-y-afinidad` Tipos dinámicos y afinidad | Al terminar vas a poder predecir qué tipo guarda SQLite para un valor y evitar las trampas de `STRING` y `VARCHAR(n)`. | 8 | — |
| 5 | `sqlite-tablas-strict-y-restricciones` Tablas STRICT y restricciones | Al terminar vas a poder crear una tabla `STRICT` con `NOT NULL`, `CHECK` y `DEFAULT` que rechace datos inválidos, incluidos booleanos, fechas y dinero. | 8 | `sqlite-tabla-strict-de-tareas` |
| 6 | `sqlite-rowid-y-claves-primarias` rowid e INTEGER PRIMARY KEY | Al terminar vas a poder declarar una clave primaria que use el rowid, obtener el id insertado con `RETURNING` y decidir si necesitas `AUTOINCREMENT`. | 7 | `sqlite-deduplicar-con-rowid` |
| 7 | `sqlite-without-rowid-y-claves-naturales` Tablas WITHOUT ROWID y claves naturales | Al terminar vas a poder decidir cuándo una tabla `WITHOUT ROWID` ahorra trabajo y cómo combinar un id interno con un identificador público. | 7 | — |

### Desde tu aplicación
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 8 | `sqlite-desde-python-y-node` SQLite desde Python y Node.js | Al terminar vas a poder abrir una base desde Python o Node.js, ejecutar consultas con parámetros y usar sentencias preparadas. | 8 | — |
| 9 | `sqlite-pragmas-y-claves-foraneas` Pragmas y claves foráneas | Al terminar vas a poder distinguir pragmas persistentes de pragmas por conexión y activar las claves foráneas en cada conexión de tu app. | 7 | — |
| 10 | `sqlite-migraciones-con-user-version` Migraciones con user_version y ALTER TABLE | Al terminar vas a poder versionar el esquema con `user_version` y aplicar un cambio que `ALTER TABLE` no soporta reconstruyendo la tabla. | 8 | — |
| 11 | `sqlite-en-movil-navegador-y-edge` SQLite en el móvil, el navegador y el edge | Al terminar vas a poder elegir la biblioteca adecuada para usar SQLite en Android, iOS, Flutter, React Native, el navegador o el edge. | 7 | — |

### Transacciones y concurrencia
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `sqlite-transacciones-y-autocommit` Transacciones: todo o nada | Al terminar vas a poder agrupar escrituras en una transacción para que sean atómicas y mucho más rápidas, y deshacer parte con `SAVEPOINT`. | 7 | — |
| 13 | `sqlite-modo-wal` El modo WAL | Al terminar vas a poder explicar cómo WAL deja leer y escribir a la vez, activarlo con `synchronous` adecuado y vigilar sus checkpoints. | 8 | — |
| 14 | `sqlite-un-escritor-a-la-vez` Un escritor a la vez: SQLITE_BUSY y BEGIN IMMEDIATE | Al terminar vas a poder diseñar las escrituras de una app concurrente para que no fallen con `SQLITE_BUSY`. | 8 | `sqlite-pragmas-de-conexion` |

### Consultas rápidas y datos flexibles
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `sqlite-indices-y-explain-query-plan` Índices y EXPLAIN QUERY PLAN | Al terminar vas a poder leer un plan de consulta, detectar un recorrido completo y crear el índice compuesto que lo evita. | 8 | — |
| 16 | `sqlite-indices-parciales-expresion-y-cobertura` Índices parciales, de expresión y de cobertura | Al terminar vas a poder elegir un índice parcial, de expresión o de cobertura para un caso concreto y mantener las estadísticas al día. | 8 | — |
| 17 | `sqlite-json-extraer-e-indexar` JSON: extraer, filtrar e indexar | Al terminar vas a poder extraer campos de un JSON con `->>`, filtrar y agrupar por ellos e indexarlos con una columna generada. | 8 | `sqlite-ventas-desde-eventos-json` |
| 18 | `sqlite-json-each-y-construir-documentos` JSON: de arrays a filas y de filas a documentos | Al terminar vas a poder convertir arrays JSON en filas con `json_each` y construir un documento JSON por fila con `json_group_array`. | 8 | `sqlite-etiquetas-con-json-each`, `sqlite-documento-json-por-cliente` |
| 19 | `sqlite-busqueda-de-texto-con-fts5` Búsqueda de texto completo con FTS5 | Al terminar vas a poder crear un buscador con FTS5 que ignore tildes, ordene por relevancia y muestre fragmentos resaltados. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `sqlite-testing-con-bases-en-memoria` Tests con SQLite | Al terminar vas a poder escribir tests aislados con una base en memoria, probar tus migraciones y saber cuándo SQLite no sirve para testear. | 7 | — |
| 21 | `sqlite-seguridad` Seguridad: inyección, archivo, cifrado y bases no confiables | Al terminar vas a poder evitar inyección SQL, proteger el archivo de la base, decidir si cifrarla y abrir con cuidado archivos que no creaste. | 8 | — |
| 22 | `sqlite-rendimiento-y-limites` Rendimiento y límites | Al terminar vas a poder ordenar las palancas de rendimiento de SQLite por impacto y reconocer cuándo un límite real exige otra base. | 7 | — |
| 23 | `sqlite-backups-y-replicacion` Backups y replicación | Al terminar vas a poder hacer copias consistentes de una base en uso, verificarlas y replicarla de forma continua con Litestream. | 8 | — |
| 24 | `sqlite-despliegue-y-errores-comunes` Despliegue, mantenimiento y errores comunes | Al terminar vas a poder desplegar una app con SQLite en un contenedor sin perder datos, monitorizarla y evitar los errores más comunes. | 7 | — |

## Ruta rápida
Si ya usaste SQLite desde una app y conoces tablas, claves primarias y consultas, empieza en `sqlite-pragmas-y-claves-foraneas`: desde ahí aparece lo que separa un uso casual de uno profesional (configuración por conexión, migraciones, transacciones, WAL y concurrencia).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `sqlite-arquitectura-embebida` | `sqlite-que-es-una-base-embebida` (y la CLI en `sqlite-tu-primera-base-con-la-cli`, cuándo usarla en `sqlite-cuando-usarla-y-cuando-no`) |
| `sqlite-tipos-afinidad-y-tablas-strict` | `sqlite-tipos-y-afinidad` y `sqlite-tablas-strict-y-restricciones` |
| `sqlite-rowid-claves-y-without-rowid` | `sqlite-rowid-y-claves-primarias` y `sqlite-without-rowid-y-claves-naturales` |
| `sqlite-en-aplicaciones-movil-edge-y-tests` | `sqlite-desde-python-y-node`, `sqlite-en-movil-navegador-y-edge` y `sqlite-testing-con-bases-en-memoria` |
| `sqlite-indices-y-explain-query-plan` | se mantiene el slug; los índices especiales pasan a `sqlite-indices-parciales-expresion-y-cobertura` |
| `sqlite-transacciones-y-modo-wal` | `sqlite-transacciones-y-autocommit` y `sqlite-modo-wal` |
| `sqlite-pragmas-esenciales` | `sqlite-pragmas-y-claves-foraneas` (y `user_version` en `sqlite-migraciones-con-user-version`) |
| `sqlite-funciones-json` | `sqlite-json-extraer-e-indexar` y `sqlite-json-each-y-construir-documentos` |
| `sqlite-busqueda-de-texto-completo-fts5` | `sqlite-busqueda-de-texto-con-fts5` |
| `sqlite-concurrencia-y-limites` | `sqlite-un-escritor-a-la-vez` (límites en `sqlite-rendimiento-y-limites`, cambios de esquema en `sqlite-migraciones-con-user-version`) |
| `sqlite-backups-replicacion-y-operacion` | `sqlite-backups-y-replicacion` (operación y VACUUM en `sqlite-despliegue-y-errores-comunes`) |
| `sqlite-seguridad-y-buenas-practicas` | `sqlite-seguridad` (buenas prácticas en `sqlite-despliegue-y-errores-comunes`) |

## Fuera de alcance
SQL general (`JOIN`, `GROUP BY`, subconsultas, funciones de ventana): se ve en la ruta de SQL y bases de datos relacionales. Internals profundos (formato de página, VDBE, escribir extensiones o VFS en C), tablas virtuales propias, R*Tree y la extensión de sesiones: son de nicho para quien empieza. Los ORM de cada lenguaje (Room, SwiftData, Drizzle, SQLAlchemy) se mencionan pero se aprenden en las rutas de Kotlin, Swift, Node.js y Python. La configuración detallada de servicios gestionados (Cloudflare D1, Turso) cambia rápido y queda en su documentación.
