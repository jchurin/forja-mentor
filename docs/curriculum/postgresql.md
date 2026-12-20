# PostgreSQL desde cero

**Para quién:** personas que nunca usaron PostgreSQL (o que solo se conectaron alguna vez a una base que armó otro) y quieren usarlo como base de datos de una app real: instalarlo, diseñar tablas, consultarlas y mantenerlo sano cuando hay muchos usuarios.  
**Al terminar vas a poder:**
- levantar PostgreSQL con Docker, conectarte con `psql` y organizar bases, esquemas y tablas;
- diseñar tablas con los tipos correctos (dinero, fechas, `jsonb`, rangos) y restricciones que protejan los datos;
- escribir consultas con `JOIN`, agregaciones, funciones de ventana, CTEs recursivas y upserts con `RETURNING`;
- encontrar consultas lentas con `EXPLAIN ANALYZE` y `pg_stat_statements`, y elegir el índice adecuado;
- operar en producción: transacciones y bloqueos, VACUUM, roles y Row-Level Security, pooling, backups, particiones, tests y migraciones sin caídas.

**Antes conviene:** SQL y bases de datos relacionales desde cero (la ruta explica lo esencial de cada consulta, pero ahí está más despacio). Para las últimas lecciones ayuda haber programado un poco (Fundamentos de programación, Python o JavaScript) y conocer Docker.  
**Duración estimada:** 3 horas y 17 minutos (197 minutos).

Las lecciones usan PostgreSQL 18 (la versión 19 salió en noviembre de 2026; todo lo que se ve acá funciona igual en ella) y avisan cuando algo depende de la versión.

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `postgresql-que-es-y-por-que-elegirlo` Qué es PostgreSQL y por qué tantos equipos lo eligen | Al terminar vas a poder explicar qué es un servidor de base de datos y cuándo elegir PostgreSQL frente a una planilla o SQLite. | 7 | — |
| 2 | `postgresql-instalar-con-docker-y-psql` Tu primer PostgreSQL: Docker y psql | Al terminar vas a poder levantar PostgreSQL con Docker, conectarte con `psql` y moverte con sus meta-comandos. | 8 | — |
| 3 | `postgresql-bases-esquemas-y-tablas` Bases, esquemas y tablas | Al terminar vas a poder crear una base, un esquema y una tabla, y entender por qué a veces «la tabla no existe». | 8 | — |

### Diseñar tablas que no se rompen
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 4 | `postgresql-tipos-de-datos-esenciales` Tipos de datos: dinero, fechas e identificadores | Al terminar vas a poder elegir el tipo correcto para ids, dinero, texto y fechas. | 8 | — |
| 5 | `postgresql-restricciones-que-protegen-tus-datos` Restricciones que protegen tus datos | Al terminar vas a poder escribir `NOT NULL`, `UNIQUE`, `CHECK` y claves foráneas, y decidir qué pasa al borrar. | 8 | — |
| 6 | `postgresql-jsonb-datos-flexibles` JSONB: datos con forma variable | Al terminar vas a poder guardar y consultar atributos variables con `jsonb` y decidir cuándo no usarlo. | 8 | — |
| 7 | `postgresql-arrays-rangos-y-extensiones` Arrays, rangos y reservas que no se pisan | Al terminar vas a poder usar arrays y rangos, e impedir reservas solapadas con una restricción de exclusión. | 8 | — |

### Consultar y modificar datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 8 | `postgresql-joins-y-agregaciones` Combinar y resumir: JOIN, GROUP BY y FILTER | Al terminar vas a poder responder preguntas de negocio que combinan tablas y suman por grupo. | 9 | `postgresql-ingresos-por-categoria` |
| 9 | `postgresql-insert-returning-y-upsert` Escribir datos: RETURNING y upsert | Al terminar vas a poder insertar, actualizar y hacer upserts con `ON CONFLICT`, recibiendo de vuelta lo que cambió. | 8 | — |
| 10 | `postgresql-ctes-y-consultas-recursivas` CTEs y consultas recursivas | Al terminar vas a poder dividir una consulta en pasos con `WITH` y recorrer un árbol con `WITH RECURSIVE`. | 9 | `postgresql-arbol-de-categorias` |
| 11 | `postgresql-funciones-de-ventana-y-distinct-on` Rankings: funciones de ventana y DISTINCT ON | Al terminar vas a poder calcular rankings por grupo y quedarte con «el último de cada uno». | 9 | `postgresql-top-salarios-por-departamento` |

### Rápido aunque crezca
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `postgresql-por-dentro-procesos-memoria-y-wal` Por dentro: procesos, memoria y WAL | Al terminar vas a poder explicar por qué las conexiones son caras y cómo PostgreSQL no pierde datos si se corta la luz. | 8 | — |
| 13 | `postgresql-indices-btree` Índices B-tree: encontrar sin leer todo | Al terminar vas a poder crear un índice, elegir el orden de columnas de uno compuesto y hacerlo sin frenar producción. | 8 | — |
| 14 | `postgresql-indices-gin-gist-brin-y-parciales` Más índices: GIN, GiST, BRIN, parciales y de expresión | Al terminar vas a poder elegir el tipo de índice según la consulta: JSONB, texto, rangos o tablas enormes. | 9 | `postgresql-indices-jsonb-y-parcial` |
| 15 | `postgresql-explain-analyze-leer-planes` EXPLAIN ANALYZE: por qué una consulta es lenta | Al terminar vas a poder leer un plan, comparar filas estimadas y reales, y encontrar las consultas que más cuestan. | 9 | — |

### Muchos usuarios a la vez
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `postgresql-transacciones-y-aislamiento` Transacciones y niveles de aislamiento | Al terminar vas a poder agrupar cambios en una transacción y elegir el nivel de aislamiento según el riesgo. | 9 | — |
| 17 | `postgresql-mvcc-y-vacuum` MVCC y VACUUM: versiones de filas | Al terminar vas a poder explicar por qué una tabla crece aunque borres filas y qué hace autovacuum. | 8 | — |
| 18 | `postgresql-bloqueos-y-migraciones-sin-caidas` Bloqueos y migraciones sin caídas | Al terminar vas a poder reservar filas con `FOR UPDATE`, armar una cola con `SKIP LOCKED` y cambiar una tabla grande sin detener la app. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `postgresql-roles-permisos-y-acceso` Roles, permisos y quién puede conectarse | Al terminar vas a poder crear un rol para tu app con solo los permisos que necesita y cerrar el acceso por red. | 8 | — |
| 20 | `postgresql-row-level-security` Row-Level Security: cada cliente ve lo suyo | Al terminar vas a poder aislar los datos de cada cliente de un SaaS con políticas de RLS. | 9 | `postgresql-rls-multi-tenant` |
| 21 | `postgresql-conexiones-y-pgbouncer` Conexiones y pooling con PgBouncer | Al terminar vas a poder dimensionar el pool de conexiones y saber qué cambia al poner PgBouncer en el medio. | 7 | — |
| 22 | `postgresql-backups-y-replicas` Backups, réplicas y recuperación | Al terminar vas a poder elegir entre `pg_dump` y backups físicos, explicar PITR y para qué sirve una réplica. | 8 | — |
| 23 | `postgresql-particionamiento-de-tablas-grandes` Particionamiento de tablas grandes | Al terminar vas a poder partir una tabla por fecha y borrar meses viejos en un segundo. | 7 | — |
| 24 | `postgresql-tests-migraciones-y-errores-comunes` Trabajar en equipo: tests, migraciones y errores comunes | Al terminar vas a poder probar tu SQL contra un PostgreSQL real, versionar cambios de esquema y evitar los errores más típicos. | 8 | — |

## Ruta rápida
Si ya usas PostgreSQL a diario y escribes `JOIN`, `GROUP BY` y CTEs sin dudar, empieza por **`postgresql-por-dentro-procesos-memoria-y-wal`** (lección 12): desde ahí viene todo lo que separa «usar» PostgreSQL de operarlo en producción (índices, planes, concurrencia, VACUUM, seguridad, pooling y backups).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `postgresql-arquitectura-procesos-y-wal` | `postgresql-por-dentro-procesos-memoria-y-wal` (pooling en `postgresql-conexiones-y-pgbouncer`) |
| `postgresql-tipos-de-datos-jsonb-arrays-rangos` | `postgresql-tipos-de-datos-esenciales`, `postgresql-jsonb-datos-flexibles`, `postgresql-arrays-rangos-y-extensiones` |
| `postgresql-restricciones-e-integridad` | `postgresql-restricciones-que-protegen-tus-datos` (exclusión en `postgresql-arrays-rangos-y-extensiones`, `NOT VALID` en `postgresql-bloqueos-y-migraciones-sin-caidas`) |
| `postgresql-indices-btree-gin-gist-brin` | `postgresql-indices-btree` y `postgresql-indices-gin-gist-brin-y-parciales` |
| `postgresql-explain-analyze-planes` | `postgresql-explain-analyze-leer-planes` |
| `postgresql-ctes-y-funciones-de-ventana` | `postgresql-ctes-y-consultas-recursivas` y `postgresql-funciones-de-ventana-y-distinct-on` |
| `postgresql-transacciones-y-niveles-de-aislamiento` | `postgresql-transacciones-y-aislamiento` |
| `postgresql-mvcc-y-vacuum` | Se mantiene el mismo slug: la lección nueva cubre exactamente el mismo tema |
| `postgresql-bloqueos-y-concurrencia` | `postgresql-bloqueos-y-migraciones-sin-caidas` |
| `postgresql-particionamiento-y-extensiones` | `postgresql-particionamiento-de-tablas-grandes` (extensiones en `postgresql-arrays-rangos-y-extensiones`, `pg_trgm` en `postgresql-indices-gin-gist-brin-y-parciales`, `pg_stat_statements` en `postgresql-explain-analyze-leer-planes`) |
| `postgresql-replicacion-y-backups` | `postgresql-backups-y-replicas` |
| `postgresql-seguridad-roles-rls-y-pooling` | `postgresql-roles-permisos-y-acceso`, `postgresql-row-level-security`, `postgresql-conexiones-y-pgbouncer` |

## Fuera de alcance
- **Programar dentro de la base** (funciones en PL/pgSQL, triggers y procedimientos): se mencionan, pero su uso a fondo queda para más adelante; lo básico de vistas y triggers está en la ruta de SQL.
- **Replicación lógica, Patroni y armado propio de alta disponibilidad**: se explica qué son, pero en la mayoría de los equipos lo resuelve un servicio gestionado.
- **Ajuste fino de configuración** (`shared_buffers`, `work_mem`, checkpoints) más allá de entender qué hace cada pieza.
- **PostGIS y pgvector a fondo**: se presentan como extensiones; la búsqueda por similitud con embeddings se ve en la ruta de RAG.
- **ORMs concretos** (Prisma, SQLAlchemy, Django ORM…): cada uno está en la ruta de su lenguaje o framework.
