# SQL y bases de datos relacionales desde cero

**Para quién:** personas que nunca usaron una base de datos (o que solo copiaron algún `SELECT` sin entenderlo) y quieren guardar y consultar los datos de una app, armar reportes o trabajar en el backend de un equipo.  
**Al terminar vas a poder:** diseñar tablas con claves y restricciones que protejan los datos; escribir consultas que combinan, resumen y rankean información con `JOIN`, `GROUP BY`, CTEs y funciones de ventana; modificar datos con transacciones, upserts y sin condiciones de carrera; encontrar consultas lentas con índices y planes de ejecución; y llevar una base a producción sin inyección SQL, con migraciones seguras y tests.  
**Antes conviene:** nada. Para la lección de seguridad ayuda haber programado un poco en algún lenguaje (Fundamentos de programación, Python o JavaScript).  
**Duración estimada:** 3 horas y 19 minutos (199 minutos).

Las lecciones usan SQL estándar que funciona en PostgreSQL y SQLite, y avisan cuando algo cambia entre motores. Los ejercicios de Forja se ejecutan en SQLite.

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `sql-que-es-una-base-de-datos-relacional` Qué es una base de datos relacional | Al terminar vas a poder explicar qué problema resuelve una base de datos relacional frente a una planilla y leer una consulta SQL simple. | 8 | — |
| 2 | `sql-select-where-y-order-by` Tu primera consulta: SELECT, WHERE y ORDER BY | Al terminar vas a poder escribir una consulta que elige columnas, filtra filas con varias condiciones y ordena el resultado. | 8 | — |
| 3 | `sql-null-el-valor-desconocido` NULL: el valor desconocido | Al terminar vas a poder filtrar y mostrar datos que pueden faltar sin perder filas por culpa de `NULL`. | 8 | `sql-catalogo-filtrado-y-orden` |

### Diseñar tablas
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 4 | `sql-crear-tablas-tipos-y-claves` Crear tablas: tipos, claves y restricciones | Al terminar vas a poder crear una tabla con tipos adecuados (incluidos dinero y fechas), clave primaria y restricciones `NOT NULL`, `UNIQUE`, `CHECK` y `DEFAULT`. | 8 | — |
| 5 | `sql-relaciones-y-claves-foraneas` Relaciones entre tablas y claves foráneas | Al terminar vas a poder modelar relaciones uno a muchos y muchos a muchos con claves foráneas y elegir qué pasa al borrar. | 8 | — |
| 6 | `sql-normalizacion-un-hecho-un-lugar` Normalización: un hecho, un lugar | Al terminar vas a poder detectar datos repetidos en un diseño, llevarlo a tercera forma normal y decidir cuándo copiar a propósito. | 8 | — |

### Combinar y resumir
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 7 | `sql-inner-join-combinar-tablas` INNER JOIN: combinar tablas | Al terminar vas a poder unir dos o tres tablas por sus claves y leer el resultado fila por fila. | 8 | — |
| 8 | `sql-left-join-y-filas-sin-pareja` LEFT JOIN y las filas sin pareja | Al terminar vas a poder conservar las filas sin coincidencia con `LEFT JOIN`, ubicar bien los filtros y reconocer los demás tipos de join. | 9 | — |
| 9 | `sql-group-by-y-agregaciones` Resumir datos: GROUP BY y agregaciones | Al terminar vas a poder contar, sumar y promediar por grupo con `GROUP BY`, sabiendo cómo se comportan los `NULL`. | 8 | — |
| 10 | `sql-having-y-agregacion-condicional` HAVING y agregación condicional | Al terminar vas a poder filtrar grupos con `HAVING` y armar un reporte con varias métricas en una sola consulta usando `CASE`. | 8 | `sql-reporte-mensual-por-canal` |

### Preguntas más difíciles
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `sql-subconsultas-y-ctes` Subconsultas y CTEs: consultas por pasos | Al terminar vas a poder resolver una pregunta de varios pasos con subconsultas y CTEs con nombre. | 8 | — |
| 12 | `sql-exists-y-anti-joins` EXISTS y NOT EXISTS: ¿hay o no hay? | Al terminar vas a poder encontrar filas con o sin datos relacionados usando `EXISTS`, evitar la trampa de `NOT IN` y la multiplicación de filas. | 8 | `sql-clientes-sin-pedidos-recientes` |
| 13 | `sql-cte-recursivas-y-jerarquias` CTEs recursivas: recorrer jerarquías | Al terminar vas a poder recorrer un organigrama o un árbol de categorías con `WITH RECURSIVE` sin caer en bucles infinitos. | 9 | `sql-organigrama-recursivo` |
| 14 | `sql-funciones-de-ventana-rankings` Funciones de ventana: rankings por grupo | Al terminar vas a poder calcular rankings y totales por grupo sin perder el detalle de cada fila, y elegir entre `ROW_NUMBER`, `RANK` y `DENSE_RANK`. | 9 | `sql-top-vendedores-por-region` |
| 15 | `sql-lag-lead-y-acumulados` Comparar filas: LAG, LEAD y acumulados | Al terminar vas a poder comparar cada fila con la anterior y calcular acumulados y medias móviles con marcos de ventana. | 8 | — |

### Cambiar datos sin romper nada
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `sql-insert-update-delete` INSERT, UPDATE y DELETE con cuidado | Al terminar vas a poder insertar, actualizar y borrar filas de forma segura, comprobando antes qué vas a tocar. | 8 | — |
| 17 | `sql-upsert-insertar-o-actualizar` Upsert: insertar o actualizar en un paso | Al terminar vas a poder escribir un upsert con `ON CONFLICT` y explicar por qué evita duplicados que un `SELECT` previo no evita. | 8 | `sql-upsert-de-inventario` |
| 18 | `sql-transacciones-y-acid` Transacciones: todo o nada | Al terminar vas a poder agrupar cambios en una transacción, deshacerlos si algo falla y explicar qué garantiza ACID. | 8 | — |
| 19 | `sql-concurrencia-y-bloqueos` Concurrencia: cuando dos usuarios tocan lo mismo | Al terminar vas a poder reconocer una condición de carrera y elegir entre update condicional, `FOR UPDATE`, versión optimista o `SERIALIZABLE`. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `sql-indices-como-funcionan` Índices: cómo encontrar rápido | Al terminar vas a poder decidir qué índice crear para una consulta, incluido el orden de un índice compuesto. | 8 | — |
| 21 | `sql-planes-de-ejecucion-y-rendimiento` Planes de ejecución y consultas rápidas | Al terminar vas a poder leer un plan con `EXPLAIN`, detectar las causas típicas de lentitud y paginar listados grandes sin `OFFSET`. | 9 | — |
| 22 | `sql-vistas-procedimientos-y-triggers` Vistas, procedimientos y triggers | Al terminar vas a poder decidir cuándo guardar una consulta como vista, cuándo materializarla y cuándo un trigger ayuda o estorba. | 8 | — |
| 23 | `sql-inyeccion-sql-y-seguridad` Inyección SQL y seguridad de la base | Al terminar vas a poder reconocer código vulnerable a inyección SQL, corregirlo con consultas parametrizadas y aplicar mínimo privilegio. | 9 | — |
| 24 | `sql-migraciones-y-testing-en-equipo` Migraciones, tests y errores comunes en equipo | Al terminar vas a poder cambiar un esquema en producción sin cortar el servicio, testear tus consultas y evitar los errores más comunes. | 9 | — |

## Ruta rápida
Si ya escribes `SELECT` con `JOIN` y `GROUP BY` sin dudar, empieza en `sql-subconsultas-y-ctes`: desde ahí aparecen las consultas de varios pasos, las funciones de ventana, las transacciones y todo lo de producción. Si nunca diseñaste tablas, mira antes `sql-normalizacion-un-hecho-un-lugar` y `sql-null-el-valor-desconocido`.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `sql-modelo-relacional-y-normalizacion` | Lecciones 1, 4, 5 y 6 → redirige a `sql-normalizacion-un-hecho-un-lugar` |
| `sql-select-filtrado-y-ordenamiento` | Lecciones 2 y 3; la paginación por cursor, en la 21 → redirige a `sql-select-where-y-order-by` |
| `sql-joins-todos-los-tipos` | Lecciones 7, 8 y 12 → redirige a `sql-left-join-y-filas-sin-pareja` |
| `sql-consultas-joins-y-agregaciones` | Lecciones 9 y 10 → redirige a `sql-group-by-y-agregaciones` |
| `sql-subconsultas-y-cte-recursivas` | Lecciones 11 y 13 → redirige a `sql-subconsultas-y-ctes` |
| `sql-funciones-de-ventana` | Lecciones 14 y 15 → redirige a `sql-funciones-de-ventana-rankings` |
| `sql-dml-y-restricciones` | Lecciones 16 y 17; las restricciones, en la 4 y la 5 → redirige a `sql-insert-update-delete` |
| `sql-indices-y-planes-de-ejecucion` | Lecciones 20 y 21 → redirige a `sql-indices-como-funcionan` |
| `sql-indices-transacciones-y-aislamiento` | Lecciones 18 y 19 → redirige a `sql-concurrencia-y-bloqueos` |
| `sql-vistas-procedimientos-y-triggers` | Se mantiene el slug (mismo tema, reescrita) |
| `sql-patrones-de-modelado-y-migraciones` | Tipos de datos en la 4, borrado lógico en la 22, multi-tenant en la 23, migraciones en la 24 → redirige a `sql-migraciones-y-testing-en-equipo` |
| `sql-inyeccion-sql-y-seguridad` | Se mantiene el slug (mismo tema, reescrita) |

## Fuera de alcance
- Detalles propios de cada motor (replicación, `VACUUM`, configuración del servidor, tipos especiales): están en las rutas de PostgreSQL, MySQL, SQLite y SQL Server de Forja.
- `GROUPING SETS`, `ROLLUP` y `CUBE`: se nombran como herramienta de reportes con subtotales, sin práctica propia.
- Closure tables y rutas materializadas para árboles muy consultados: se mencionan en la lección de CTEs recursivas.
- Lenguajes procedurales (PL/pgSQL, T-SQL) en profundidad: la lección 22 da el criterio para decidir cuándo usarlos.
- Bases NoSQL y de búsqueda: MongoDB, Redis y Elasticsearch tienen sus propias rutas.
- Modelado analítico (esquemas en estrella, data warehouses).
