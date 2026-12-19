# MySQL desde cero

**Para quién:** personas que nunca usaron MySQL (o que solo copiaron alguna consulta de un tutorial) y van a trabajar en una app web, una API o un equipo de backend que guarda sus datos en MySQL.  
**Al terminar vas a poder:** levantar MySQL y diseñar tablas con los tipos, charsets y claves correctos; escribir consultas con `JOIN`, CTEs y funciones de ventana, y modificar datos con upserts y transacciones sin condiciones de carrera; diagnosticar consultas lentas con índices compuestos, `EXPLAIN` y el slow query log; entender bloqueos y deadlocks de InnoDB y escribir código que los reintente; y llevar MySQL a producción con cuentas de mínimo privilegio, conexiones seguras, migraciones sin cortes, backups probados y réplicas.  
**Antes conviene:** "SQL y bases de datos relacionales desde cero" (SELECT, WHERE y GROUP BY se repasan rápido, no se enseñan desde cero). Para levantar MySQL en tu computadora ayuda "Docker desde cero", aunque no es obligatorio.  
**Duración estimada:** 3 horas y 14 minutos (194 minutos).

Las lecciones usan las versiones LTS vigentes a fines de 2026 (MySQL 8.4 y 9.7): todo lo que se enseña funciona en ambas y se avisa cuando algo cambia entre versiones. Los ejercicios de Forja se ejecutan en un motor SQL estándar; cada enunciado aclara las diferencias con MySQL.

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `mysql-que-es-mysql` Qué es MySQL y cómo funciona por dentro | Al terminar vas a poder explicar qué es un servidor de base de datos, cómo se reparten el trabajo la capa SQL y el motor InnoDB, y qué versión de MySQL elegir. | 7 | — |
| 2 | `mysql-instalar-y-conectarte` Tu propio MySQL en minutos con Docker | Al terminar vas a poder levantar un servidor MySQL en un contenedor, conectarte con el cliente `mysql` y no perder los datos al reiniciarlo. | 7 | — |
| 3 | `mysql-tu-primera-base-y-tabla` Tu primera base de datos y tu primera tabla | Al terminar vas a poder crear una base y una tabla, cargar filas, consultarlas e inspeccionar su estructura con `SHOW` y `DESCRIBE`. | 7 | — |

### Diseñar tablas
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 4 | `mysql-numeros-dinero-y-fechas` Números, dinero y fechas | Al terminar vas a poder elegir entre `INT`, `BIGINT`, `DECIMAL` y `FLOAT`, y entre `DATETIME` y `TIMESTAMP`, guardando las fechas en UTC. | 8 | — |
| 5 | `mysql-texto-utf8mb4-y-collations` Texto sin sorpresas: utf8mb4 y collations | Al terminar vas a poder configurar `utf8mb4`, elegir una collation y predecir qué textos MySQL considera iguales. | 8 | — |
| 6 | `mysql-claves-y-restricciones` Claves y restricciones: que la base cuide tus datos | Al terminar vas a poder definir clave primaria, claves foráneas con su `ON DELETE` y restricciones `CHECK`, e interpretar sus errores. | 8 | — |
| 7 | `mysql-json-y-columnas-generadas` JSON en MySQL: flexible, pero indexable | Al terminar vas a poder decidir cuándo usar una columna `JSON`, consultarla y hacerla rápida con columnas generadas e índices multivalor. | 8 | — |

### Consultar y modificar
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 8 | `mysql-joins-y-anti-joins` Combinar tablas: JOIN y las filas sin pareja | Al terminar vas a poder unir tablas, encontrar filas sin pareja con `LEFT JOIN` o `NOT EXISTS` y evitar las trampas de `NOT IN` y del filtro en el `WHERE`. | 8 | `mysql-clientes-sin-pedidos-pagados` |
| 9 | `mysql-ctes-y-lateral` Consultas por pasos: CTEs, recursión y LATERAL | Al terminar vas a poder dividir una consulta en pasos con `WITH`, generar series con una CTE recursiva y pedir "los N últimos por grupo" con `LATERAL`. | 8 | — |
| 10 | `mysql-funciones-de-ventana` Funciones de ventana: rankings y acumulados | Al terminar vas a poder numerar, rankear y acumular por grupo con `OVER (PARTITION BY … ORDER BY …)` y elegir el marco correcto. | 8 | `mysql-gasto-acumulado-por-cliente` |
| 11 | `mysql-modificar-datos-y-upsert` Modificar datos sin sustos: UPDATE, DELETE y upsert | Al terminar vas a poder actualizar y borrar de forma segura, escribir un upsert con `ON DUPLICATE KEY UPDATE` y limpiar duplicados con un `DELETE` con join. | 8 | `mysql-eliminar-suscriptores-duplicados` |

### Índices y consultas rápidas
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `mysql-indice-clustered-y-clave-primaria` La tabla es un índice: cómo guarda InnoDB tus filas | Al terminar vas a poder explicar el índice clustered y los secundarios, y elegir una clave primaria que no castigue el rendimiento. | 8 | — |
| 13 | `mysql-indices-compuestos-y-cubrientes` Índices compuestos y cubrientes | Al terminar vas a poder diseñar un índice compuesto con la regla del prefijo izquierdo y hacerlo cubriente para la consulta más frecuente. | 8 | — |
| 14 | `mysql-explain-y-consultas-lentas` EXPLAIN: preguntarle a MySQL cómo piensa | Al terminar vas a poder leer un `EXPLAIN`, encontrar las consultas que más tiempo consumen y arreglar los patrones lentos típicos. | 9 | `mysql-indice-compuesto-cubriente` |

### Concurrencia
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `mysql-transacciones-y-autocommit` Transacciones: todo o nada | Al terminar vas a poder agrupar cambios en una transacción desde SQL y desde tu app, y saber qué sentencias hacen commit sin avisar. | 8 | — |
| 16 | `mysql-mvcc-y-aislamiento` Qué ve cada transacción: MVCC y aislamiento | Al terminar vas a poder predecir qué lee una transacción en `REPEATABLE READ`, evitar actualizaciones perdidas con `FOR UPDATE` y decidir cuándo usar `READ COMMITTED`. | 9 | — |
| 17 | `mysql-bloqueos-y-deadlocks` Bloqueos y deadlocks en InnoDB | Al terminar vas a poder explicar por qué un `UPDATE` sin índice bloquea casi toda la tabla, diagnosticar esperas y reintentar deadlocks correctamente. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `mysql-usuarios-roles-y-privilegios` Usuarios, roles y mínimo privilegio | Al terminar vas a poder crear cuentas `usuario@host` con conexión cifrada, agrupar permisos en roles y darle a cada servicio solo lo que necesita. | 8 | `mysql-usuarios-minimo-privilegio` |
| 19 | `mysql-conexion-segura-desde-tu-app` Conectar tu app de forma segura | Al terminar vas a poder conectar una app con un pool, consultas parametrizadas y TLS, y endurecer la configuración del servidor. | 8 | — |
| 20 | `mysql-rendimiento-del-servidor` InnoDB por dentro: memoria, disco y conexiones | Al terminar vas a poder explicar buffer pool, redo log y durabilidad, y ajustar los parámetros que importan midiendo antes y después. | 9 | — |
| 21 | `mysql-migraciones-sin-cortes-y-testing` Migraciones sin cortes y tests con MySQL real | Al terminar vas a poder cambiar el esquema de una tabla grande sin congelar la app y testear tu código contra un MySQL real. | 8 | — |
| 22 | `mysql-backups-y-recuperacion` Backups y recuperación a un punto en el tiempo | Al terminar vas a poder elegir entre backups lógicos y físicos, recuperar datos hasta justo antes de un error y probar que tus backups sirven. | 9 | — |
| 23 | `mysql-replicacion-y-gtid` Réplicas, GTID y alta disponibilidad | Al terminar vas a poder explicar cómo replica MySQL, configurar una réplica con GTID y evitar el error de leer de una réplica atrasada. | 9 | — |
| 24 | `mysql-errores-comunes` Los errores más comunes con MySQL (y cómo evitarlos) | Al terminar vas a poder reconocer por sus síntomas los errores típicos de un equipo con MySQL y saber qué lección los resuelve. | 7 | — |

## Ruta rápida
Si ya trabajas con SQL en otro motor (por ejemplo PostgreSQL o SQL Server), empieza en `mysql-texto-utf8mb4-y-collations`: desde ahí aparecen las particularidades de MySQL (charsets, collations, upserts con `ON DUPLICATE KEY UPDATE`, el índice clustered de InnoDB, `REPEATABLE READ` por defecto y sus bloqueos). Si ya usas MySQL a diario y lo que te falta es producción, salta a `mysql-indice-clustered-y-clave-primaria`.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `mysql-arquitectura-e-innodb` | Capas y motores en la 1; buffer pool, redo log y durabilidad en la 20 → redirige a `mysql-que-es-mysql` |
| `mysql-tipos-de-datos-y-utf8mb4` | Lecciones 4, 5 y 7 → redirige a `mysql-texto-utf8mb4-y-collations` |
| `mysql-indices-clustered-y-secundarios` | Lecciones 12 y 13 → redirige a `mysql-indice-clustered-y-clave-primaria` |
| `mysql-explain-y-optimizacion-de-consultas` | Lección 14 → redirige a `mysql-explain-y-consultas-lentas` |
| `mysql-joins-ctes-y-funciones-de-ventana` | Lecciones 8, 9 y 10 → redirige a `mysql-joins-y-anti-joins` |
| `mysql-transacciones-y-aislamiento` | Lecciones 15 y 16 → redirige a `mysql-mvcc-y-aislamiento` |
| `mysql-bloqueos-y-deadlocks` | Se mantiene el slug (mismo tema, reescrita); el upsert pasó a la 11 y los metadata locks a la 21 |
| `mysql-replicacion-y-gtid` | Se mantiene el slug (mismo tema, reescrita) |
| `mysql-ajuste-de-rendimiento` | Lección 20 → redirige a `mysql-rendimiento-del-servidor` |
| `mysql-backups-y-recuperacion` | Se mantiene el slug (mismo tema, reescrita) |
| `mysql-usuarios-privilegios-y-seguridad` | Lecciones 18 y 19 → redirige a `mysql-usuarios-roles-y-privilegios` |

## Fuera de alcance
- SQL desde cero (`SELECT`, `WHERE`, `GROUP BY`, normalización): está en la ruta "SQL y bases de datos relacionales desde cero"; aquí se repasa solo lo necesario.
- Administración avanzada de Group Replication e InnoDB Cluster (configuración, recuperación de miembros, ClusterSet): se presentan para saber cuándo usarlos, no para operarlos. En equipos reales suele resolverse con un servicio gestionado.
- Cifrado en reposo con keyring, auditoría y funciones de MySQL Enterprise: dependen de la edición y del proveedor; se mencionan como opciones.
- Particionado de tablas, procedimientos almacenados, triggers y eventos programados: son menos frecuentes en apps modernas; los conceptos generales de vistas y triggers están en la ruta de SQL.
- Parámetros finos del servidor más allá de memoria, redo log y conexiones: sin mediciones propias no tiene sentido tocarlos.
- MariaDB: es un pariente de MySQL con diferencias que crecen versión a versión; se menciona solo para no confundirlos.
